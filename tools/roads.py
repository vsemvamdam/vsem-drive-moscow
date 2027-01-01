"""Offline extraction. Run .venv/Scripts/python tools/roads.py from project root.

OSM way node ids remain authoritative. Crossing lines do not imply junctions.
Coordinates are local east/south metres, elevation relative to terrain.
"""
import collections
import csv
import json
import math
import re
from pathlib import Path

from shapely import LineString, Point, Polygon, make_valid, union_all

from geo import xy, area

ROOT = Path(__file__).resolve().parents[1]
REPORT = ROOT / "reports"
OUT = ROOT / "public" / "data" / "roads.json"
OSM = ROOT / "data" / "raw" / "osm.json"
ROAD_KINDS = set("motorway trunk primary secondary tertiary unclassified residential living_street service road track busway".split())
ROAD_KINDS.update(k + "_link" for k in ("motorway","trunk","primary","secondary","tertiary"))
WALK_KINDS = set("footway cycleway path pedestrian steps bridleway corridor".split())
HARD_LIMIT = {"no", "private", "permit", "agricultural", "forestry", "military", "delivery", "customers"}
ACCESS_TAGS = ("motorcar","motor_vehicle","vehicle","access")
DENY_NODES = set("block bollard cycle_barrier jersey_barrier planter boulder debris sump bus_trap tank_trap log".split())
GATES = set("gate swing_gate lift_gate sliding_gate chain yes entrance toll_booth".split())
BARRIERS = set("fence wall retaining_wall guard_rail handrail cable_barrier city_wall jersey_barrier block railing ditch".split())
MAIN = {"primary","secondary","trunk","motorway","tertiary"}
def fnum(value, default=0):
    match = re.match(r'\s*(-?\d+(?:[.,]\d+)?)', str(value))
    return float(match.group(1).replace(",", ".")) if match else default

def attribute(tags, key, default=""):
    return tags.get(key + ":ru", tags.get(key, default))

def permission(tags):
    return next((tags[k] for k in ACCESS_TAGS if k in tags), "")

def direction(tags):
    value = tags.get("oneway:motor_vehicle", tags.get("oneway", ""))
    if value in ("no","0","false"): return 0
    if value in ("-1","reverse"): return -1
    if value in ("1","true","yes") or tags.get("junction") in ("roundabout","circular") or tags.get("highway")=="motorway": return 1
    return 0

def width_lanes(tags):
    """Separate observed width and lane count from indicative section by class."""
    hw = tags["highway"]
    base = hw.removesuffix("_link")
    lanes = int(fnum(tags.get("lanes"))) or int(fnum(tags.get("lanes:forward"))+fnum(tags.get("lanes:backward")))
    source = "OSM lanes" if lanes else "class estimate"
    if not lanes:
        lanes = 2 if hw in MAIN and not direction(tags) else 1
        if hw == 'residential' and not direction(tags): lanes = 2
    lanes = max(1, min(12,lanes))
    size = fnum(tags.get("width")) or fnum(tags.get("est_width"))
    if 0.3 <= size <= 45:
        source = "OSM width" if fnum(tags.get("width")) else "OSM est_width"
    elif hw in WALK_KINDS:
        size = {"steps":1.85, "path":1.1, "cycleway":2.2, "pedestrian":4, "footway":2}.get(hw,1.55)
    elif base in MAIN:
        size = max(4.0, (3.48 if base in ("trunk","motorway") else 3.28)*lanes+.38)
    elif hw in ("service","living_street","track"):
        size = max(3.05*lanes, {"driveway":3.55,"parking_aisle":4.8,"alley":3.55}.get(tags.get("service"), 4.4 if hw != "track" else 3.5))
    else:
        size = max(4.1, 3.15*lanes+.25)
    return round(size,2),lanes,source

def rounded(p):
    return [round(float(p[0]),3),round(float(p[1]),3)]

def parts(geom,kind):
    if geom.is_empty: return
    if geom.geom_type == kind:
        yield geom
    elif hasattr(geom, 'geoms'):
        for g in geom.geoms: yield from parts(g,kind)

def dump(path,obj):
    path.write_text(json.dumps(obj,ensure_ascii=False,separators=(",",":"),allow_nan=False),encoding="utf-8")

def ordered_parts(nodes, loc, scope, intersections):
    """Trim at AOI buffer without merging close parallel edges. Synthetic end ids are negative."""
    pts = [loc[n] for n in nodes]
    if len(pts) < 2: return
    if scope.covers(LineString(pts)):
        yield nodes
        return
    active = []
    for a,b in zip(nodes, nodes[1:]):
        if a == b: continue
        for seg in parts(LineString([loc[a],loc[b]]).intersection(scope), "LineString"):
            use = []
            for c in (seg.coords[0],seg.coords[-1]):
                if math.dist(c,loc[a]) < .01: n=a
                elif math.dist(c,loc[b]) < .01: n=b
                else:
                    n=-(len(intersections)+1)
                    intersections.add(n)
                    loc[n]=c
                use.append(n)
            if active and active[-1] != use[0]:
                if len(active)>1: yield active
                active=[]
            if not active: active.append(use[0])
            if use[1]!=active[-1]: active.append(use[1])
    if len(active)>1: yield active

def get_tags(element):
    return element.get("tags", {})


def extract(src):
    items = src['elements']
    loc = {e["id"]:xy(e["lon"],e["lat"]) for e in items if e["type"]=="node"}
    scope = area.buffer(210)
    roads, parking, barriers, sites = [],[],[],[]
    intersections = set()
    road_nodes = collections.defaultdict(list)
    def coordlist(ids): return [rounded(loc[n]) for n in ids]
    for e in items:
        if e["type"]!="way": continue
        t = get_tags(e)
        hw = t.get('highway')
        ids = e["nodes"]
        if len(ids)<2: continue
        wid = "w"+str(e["id"])
        if not (hw or "barrier" in t or t.get("amenity") in ("parking","parking_space") or t.get("leisure") in ("playground","pitch") or t.get("area:highway")): continue
        line = LineString([loc[n] for n in ids])
        if not line.intersects(scope): continue
        if ids[0]==ids[-1] and len(ids)>3:
            if t.get('amenity') in ('parking','parking_space') and t.get("parking","surface") not in ("underground","multi-storey","rooftop") and fnum(t.get("layer"))==0:
                parking.append(dict(id=wid,pts=coordlist(ids),access=permission(t),kind=t.get("parking",t["amenity"]),surface=t.get("surface","")))
            if t.get("leisure") in ("playground","pitch") or t.get("area:highway") in ("pedestrian","footway","service") or (hw in ROAD_KINDS | WALK_KINDS and t.get("area")=="yes"):
                sites.append(dict(id=wid,pts=coordlist(ids),kind=t.get("leisure") or t.get("area:highway") or hw,surface=t.get("surface",""),sport=t.get("sport","")))
        if hw not in ROAD_KINDS | WALK_KINDS or t.get('area')=='yes' or t.get('indoor')=='yes': continue
        width,lanes,widthsrc = width_lanes(t)
        bridge = t.get('bridge','no')!='no'
        passage = t.get("tunnel")=="building_passage" or t.get("covered","no")!="no"
        tunnel = t.get('tunnel','no') not in ("building_passage","no")
        for idx,span in enumerate(ordered_parts(ids,loc,scope,intersections)):
            coords = coordlist(span)
            if LineString(coords).length < .03: continue
            r = dict(id=wid+("#"+str(idx) if idx else ""),baseId=wid,pts=coords,nodes=list(map(str,span)),
                     name=attribute(t,'name'),kind=hw,service=t.get('service',''),
                     width=width,lanes=lanes,widthSource=widthsrc,drive=hw in ROAD_KINDS,
                     oneway=direction(t),access=permission(t),surface=t.get('surface',''),
                     layer=int(fnum(t.get("layer"),1 if bridge else -1 if tunnel else 0)),
                     bridge=bridge,tunnel=tunnel,passage=passage,
                     sourceTime=e.get('timestamp',''),zone='core' if area.intersects(LineString(coords)) else 'context')
            for tag in ("maxspeed","sidewalk","crossing","junction","turn:lanes","maxheight","maxwidth","access:conditional","motor_vehicle:conditional","crossing:markings"):
                if tag in t: r[tag]=t[tag]
            roads.append(r)
            for j,n in enumerate(span): road_nodes[n].append((r,j))
    valid = {r['baseId'] for r in roads}
    restrictions = []
    for e in items:
        tags=get_tags(e)
        if tags.get("type")!="restriction" or e["type"]!="relation":continue
        members=e["members"]
        via=next((str(m["ref"]) for m in members if m["role"]=="via" and m["type"]=="node"),"")
        viaways=['w'+str(m["ref"]) for m in members if m["role"]=="via" and m["type"]=="way"]
        paths={role:['w'+str(m['ref']) for m in members if m["role"]==role and m['type']=="way"] for role in ("from","to")}
        for origin in paths['from']:
            for target in paths['to']:
                if origin in valid and target in valid:
                    restrictions.append({"id":"r"+str(e['id']),"from":origin,"to":target,"via":via,"viaWays":viaways,
                                    "rule":tags.get("restriction:motorcar",tags.get("restriction:motor_vehicle",tags.get("restriction",""))),
                                    "except":tags.get("except","")})
    *surfaces, restricted = osm_areas(items,loc,scope)
    for item in surfaces:
        if item.pop("isParking"):
            if item["kind"] not in ("multi-storey","underground","rooftop"):parking.append(item)
        else:sites.append(item)
    for r in roads:
        r["restrictedZone"]=r["kind"]=="service" and restricted.covers(LineString(r["pts"]).interpolate(.5,normalized=True))
    barriers,crossings = obstacles(items,loc,scope,road_nodes,restricted)
    levels(roads)
    return dict(roads=roads,barriers=barriers,parking=parking,sites=sites,restrictions=restrictions,crossings=crossings,
                osm=src.get("osm3s",{}),edgeNodes=list(map(str,sorted(intersections))))


def osm_areas(items,loc,scope):
    from shapely.ops import polygonize
    ways = {e["id"]:e for e in items if e["type"]=="way"}
    restricted = []
    for e in items:
        if e["type"]=="node": continue
        tags=get_tags(e)
        restricted_zone=tags.get('amenity') in ('hospital','police','kindergarten','school','fire_station') or tags.get('landuse') in ('military','industrial') or 'military' in tags
        if not (restricted_zone or (e['type']=='relation' and (tags.get("amenity")=="parking" or tags.get("area:highway")))):continue
        if e['type']=='way':
            if len(e["nodes"])<4 or e["nodes"][0]!=e["nodes"][-1]:continue
            geo=make_valid(Polygon([loc[n] for n in e["nodes"]]))
        else:
            loops=collections.defaultdict(list)
            for m in e['members']:
                if m['type']=='way' and m['ref'] in ways:
                    pts=[loc[n] for n in ways[m['ref']]['nodes']]
                    if len(pts)>1: loops['inner' if m["role"]=="inner" else "outer"].append(LineString(pts))
            geo=union_all(list(polygonize(loops["outer"]))).difference(union_all(list(polygonize(loops["inner"]))))
        if not geo.intersects(scope): continue
        if restricted_zone:
            restricted.append(geo.buffer(1))
        else:
            for i,g in enumerate(parts(geo.intersection(scope),"Polygon")):
                if g.area < 1: continue
                yield dict(id='r'+str(e['id'])+((f'#{i}') if i else ''),kind=tags.get("area:highway") or tags.get("parking","parking"),pts=[rounded(p) for p in g.exterior.coords],holes=[[rounded(p) for p in h.coords] for h in g.interiors],access=permission(tags),surface=tags.get('surface',''),isParking=tags.get("amenity")=="parking")
    yield union_all(restricted)

def obstacles(items,loc,scope,road_nodes,restricted):
    barriers,crossings=[],[]

    voids = {}
    for e in items:
        if e['type']!='node': continue
        t=get_tags(e)
        if not t: continue
        n=e["id"]
        p=loc[n]
        hw=t.get('highway','')
        kind=t.get('barrier','')
        if kind not in GATES|DENY_NODES:
            if hw in ('street_lamp','traffic_signals','bus_stop','crossing','stop','give_way'):kind=hw
            elif t.get('amenity') in ('bench','waste_basket','waste_disposal','bicycle_parking'):kind=t["amenity"]
            elif t.get("traffic_calming")=="bump":kind="bump"
            else:continue
        if not scope.covers(Point(p)): continue
        links=road_nodes.get(n,[])
        dx,dz=1.,0.
        drive=False
        span=1.55
        layer=0
        index=0
        rid=""
        if links:
            road,index=max(links,key=lambda r:(r[0]["drive"],r[0]["width"]))
            before=road['pts'][max(0,index-1)]
            after=road['pts'][min(len(road['pts'])-1,index+1)]
            dist=math.dist(before,after)
            if dist>.001: dx,dz=(after[0]-before[0])/dist,(after[1]-before[1])/dist
            span=road["width"]
            drive=road["drive"]
            layer=road["layer"]
            rid=road['id']
        width=fnum(t.get("maxwidth"),fnum(t.get('width'),span))
        access=permission(t)
        entry=dict(id='n'+str(n),node=str(n),kind=kind,pts=[rounded(p)],dx=round(dx,5),dz=round(dz,5),layer=layer,width=width,
                   drive=drive,rid=rid,i=index,access=access,name=attribute(t,'name'))
        if kind in ("bump","crossing","traffic_signals","stop","give_way"):
            if drive:
                entry["markings"]=t.get("crossing:markings",t.get("crossing",""))
                crossings.append(entry)
            continue
        if kind in GATES:
            entry['virtual']=drive and not restricted.intersects(Point(p)) and access not in ('no','military','permit') and width >= 2.15
            entry['restricted']=restricted.intersects(Point(p))
            entry['foot']=t.get("foot","")
            voids[n]=Point(p).buffer(width/2+.02)
            if kind=="entrance": continue
        entry["radius"]={'bench':.78,'waste_disposal':.85,'bicycle_parking':.78,'waste_basket':.25,'bus_stop':.08,'block':.3,'jersey_barrier':.35}.get(kind,.11)
        barriers.append(entry)
    for e in items:
        if e['type']!='way':continue
        t=get_tags(e)
        kind=t.get('barrier','')
        if kind not in BARRIERS|{'chain'}:continue
        pts=[loc[n] for n in e["nodes"]]
        if len(pts)<2:continue
        line=LineString(pts)
        if not scope.intersects(line): continue
        line=line.intersection(scope)
        for n in e['nodes']:
            if n in voids: line=line.difference(voids[n])
        for i,g in enumerate(parts(line,"LineString")):
            if g.length<.04:continue
            barriers.append(dict(id='w'+str(e['id'])+('#'+str(i) if i else ''),kind=kind,pts=[rounded(p) for p in g.coords],
                                 layer=int(fnum(t.get('layer'))),access=permission(t),radius=.13 if kind in ('wall','retaining_wall') else .065,
                                 height=fnum(t.get('height'),{'guard_rail':.75,'handrail':1.05,'wall':1.9,'retaining_wall':.72,'chain':.72}.get(kind,1.7)),style=t.get("fence_type","")))
    return barriers,crossings

def levels(roads):
    """Relative deck profiles. Multi-source minimal gradient extension to approaches.
    No vertical transitions at geometric crossings, only links via shared OSM nodes."""
    import heapq
    lengths=collections.defaultdict(list)
    seeds={}
    for r in roads:
        pts=r['pts']
        for j,(a,b) in enumerate(zip(r['nodes'],r['nodes'][1:])):
            cost=math.dist(pts[j],pts[j+1]) * (.064 if r["drive"] else .30 if r['kind']=='steps' else .085)
            lengths[a].append((b,cost))
            lengths[b].append((a,cost))
        h=6.2 if r["bridge"] else (-6.3 if r['drive'] else -3.4) if r['tunnel'] else 0
        if r['bridge'] and r['baseId'] in ('w24403438','w479614036','w479614037'):h=4.
        if h:
            for n in r['nodes']:seeds[n]=h
    offsets=seeds.copy()
    todo=[(-abs(h),n) for n,h in seeds.items()]
    heapq.heapify(todo)
    while todo:
        neg,n=heapq.heappop(todo)
        if -neg<abs(offsets[n]):continue
        for dst,cost in lengths[n]:
            rem=-neg-cost
            if dst in seeds or rem<=abs(offsets.get(dst,0)):continue
            offsets[dst]=math.copysign(rem,offsets[n])
            heapq.heappush(todo,(-rem,dst))
    for r in roads:r["offset"]=[round(offsets.get(n,0),3) for n in r['nodes']]



def ground_sampler():
    import numpy as np
    meta=json.loads((OUT.parent/'terrain.json').read_text('utf8'))
    w,h=meta['w'],meta['h']
    grid=np.fromfile(OUT.parent/'terrain.bin',dtype='<i2',count=w*h).reshape(h,w)*.01
    def g(p):
        u=max(0,min(w-1.001,(p[0]-meta['x0'])/meta['step']))
        v=max(0,min(h-1.001,(p[1]-meta['z0'])/meta['step']))
        i,j=int(u),int(v)
        top=(1-u+i)*grid[j,i]+(u-i)*grid[j,i+1]
        bottom=(1-u+i)*grid[j+1,i]+(u-i)*grid[j+1,i+1]
        return float(top*(1-v+j)+bottom*(v-j))
    return g

def decks(d,ground):
    # OSM supplies the span, not the elevation. Estimate a common flat deck above
    # both carriageways and foot paths. Do not follow the water in the DSM.
    families=[
        ('w708783520 w708783522',6.2),
        ('w157471597 w554814011 w275507602 w275507606',6.2),
        ('w24403438 w479614036 w479614037',7.5),
        ('w23264929 w142460623 w142460628',6.2)
    ]
    heights={}
    for names,clearance in families:
        members=[r for r in d['roads'] if r['bridge'] and r['baseId'] in names.split()]
        if not members:continue
        h=max(ground(p) for r in members for p in r["pts"])+clearance
        for r in members:
            pts=[r['pts'][0]]; ids=[r['nodes'][0]]
            for i,(a,b) in enumerate(zip(r["pts"],r["pts"][1:]),start=1):
                count=math.ceil(math.dist(a,b)/3.8)
                for j in range(1,count):
                    pts.append(rounded([x+j/count*(y-x) for x,y in zip(a,b)]))
                    ids.append(f"{r['id']}@{i}.{j}")
                pts.append(b);ids.append(r["nodes"][i])
            r["pts"],r["nodes"]=pts,ids
            r["offset"]=[0]*len(ids)
            r["deckEstimate"]=round(h,3)
            heights.update({n:round(h-ground(p),3) for n,p in zip(ids,pts)})
    for r in d['roads']:
        r['offset']=[heights.get(n,o) for n,o in zip(r['nodes'],r['offset'])]
    byid={r["id"]:r for r in d['roads']}
    for s in d['crossings']+d['barriers']:
        if s.get("rid"):s["i"]=byid[s["rid"]]["nodes"].index(s["node"])

def curbs(d):
    """Keep cuts throughout all linked service roads. Lower at walking routes.
    Mapped kerbs and parking take precedence over synthetic outlines.
    """
    from shapely.ops import linemerge
    drive=[]; walk=[]; projected=[]; ends=[]
    for r in d["roads"]:
        ln=LineString(r["pts"])
        footprint=ln.buffer(r["width"]/2,quad_segs=4)
        if any(abs(y)>.2 for y in r['offset']):
            if not r["bridge"] and not r["tunnel"]:
                projected.append(footprint.buffer(.58,quad_segs=3))
            continue
        if not r["drive"]:walk.append(footprint);continue
        if r["kind"]=="track": continue
        drive.append(footprint)
        for e in (0,-1):ends.append(Point(r['pts'][e]).buffer(r['width']/2,quad_segs=4))
    for s in d['sites']:
        poly=make_valid(Polygon(s["pts"],s.get("holes")))
        if s["kind"] in ROAD_KINDS:drive.append(poly)
        if s["kind"] in WALK_KINDS:walk.append(poly)
    parking=[make_valid(Polygon(s["pts"],s.get("holes"))) for s in d["parking"]]
    # A compact fillet closes the inner corners at joins. Keep physical islands.
    paved=union_all(drive+parking,grid_size=.012)
    smoothed=paved.buffer(1.15,quad_segs=3).buffer(-1.15,quad_segs=3)
    corners=smoothed.difference(paved,grid_size=.012)
    d['fills']=[]
    for g in parts(corners,"Polygon"):
        if .10<g.area<25 and not g.interiors:
            d['fills'].append([rounded(p)for p in g.exterior.coords])
    for g in ends:
        d['fills'].append([rounded(p) for p in g.exterior.coords])
    curbline=smoothed.boundary.difference(union_all(projected+walk,grid_size=.012))
    if curbline.geom_type=="MultiLineString":curbline=linemerge(curbline)
    d['curbs']=[]
    for g in parts(curbline,"LineString"):
        if g.length<.5:continue
        coords=list(g.simplify(.078).coords)
        # Split distant portions for spatial batches without changing end points.
        for k in range(0,len(coords)-1,22):d["curbs"].append([rounded(p)for p in coords[k:k+23]])

def piers(d,ground):
    # Supports are illustrative, not measured. Keep vehicle and walking corridors clear.
    from shapely import STRtree
    avoid=[]
    for r in d["roads"]:
        if not r["bridge"] and not r["tunnel"]:avoid.append(LineString(r["pts"]).buffer(r["width"]/2+.3))
    idx=STRtree(avoid)
    for r in d["roads"]:
        if not r["bridge"] or not r["drive"]:continue
        line=LineString(r["pts"])
        for k,t in enumerate(range(26,int(line.length)-12,46)):
            for delta in (0,-5,5,-11,11,-17,17):
                p=line.interpolate(t+delta)
                if idx.query(p.buffer(1.9),predicate='intersects').size:continue
                a=line.interpolate(t+delta-.5)
                b=line.interpolate(t+delta+.5)
                height=r.get("deckEstimate", ground((p.x,p.y))+r["offset"][0])-ground((p.x,p.y))-.72
                d["barriers"].append(dict(id=f"support-{r['id']}-{k}",kind="bridge_pier",pts=[rounded((p.x,p.y))],dx=round(b.x-a.x,4),dz=round(b.y-a.y,4),
                                     radius=1.42,width=r["width"],access="",layer=0,height=round(height,3),status="estimated",source=r["baseId"]))
                break

def audit(d,ground):
    import networkx as nx
    graph=nx.MultiDiGraph()
    stats={}
    levels={}
    for r in d['roads']:
        pts=r["pts"]
        assert len(pts)==len(r['nodes'])==len(r['offset']) and len(pts)>=2
        assert 0<r["width"]<50
        for n,off in zip(r["nodes"],r["offset"]):
            assert levels.setdefault(n,off)==off,(n,off,r['id'])
        if not r['drive']:continue
        for j,(a,b) in enumerate(zip(r["nodes"],r["nodes"][1:])):
            length=math.dist(pts[j],pts[j+1])
            if r["oneway"]!=-1:graph.add_edge(a,b,road=r['id'],length=length)
            if r["oneway"]!=1:graph.add_edge(b,a,road=r['id'],length=length)
    assert len(set(r["id"] for r in d["roads"]))==len(d["roads"])
    for zone in ('core','context'):
        roads=[r for r in d['roads'] if r['zone']==zone]
        path=[r for r in roads if r["drive"]]
        stats[zone]=dict(ways=len(roads),driveWays=len(path),footWays=len(roads)-len(path),archedCarLinks=sum(r['passage'] for r in path),
                         driveKm=round(sum(LineString(r['pts']).length for r in path)/1000,3),
                         driveKmInside=round(sum(LineString(r['pts']).intersection(area).length for r in path)/1000,3),
                         widthSource=collections.Counter(r["widthSource"]for r in path),
                         access=collections.Counter(r['access'] or "untagged" for r in path),
                         restrictedZone=sum(r.get("restrictedZone",False)for r in path))
    stats['graph']=dict(nodes=graph.number_of_nodes(),directedArcs=graph.number_of_edges(),weakComponents=nx.number_weakly_connected_components(graph),
                        largestWeakComponent=max(len(c) for c in nx.weakly_connected_components(graph)),restrictions=len(d["restrictions"]),
                        note="Geometric links only. Apply access, gates and turn restrictions at runtime.")
    stats['parking']=len(d["parking"])
    stats['curb_km']=round(sum(LineString(pts).length for pts in d['curbs'])/1000,2)
    stats['obstacles']=collections.Counter(s["kind"] for s in d["barriers"])
    stats['virtualGates']=sum(bool(s.get('virtual')) for s in d['barriers'])
    stats['clippedEnds']=len(d["edgeNodes"])
    stats['source']=d["osm"]
    stats['limitations']="Map snapshot, not observation date. Relative elevations, markings, fillets, piers, inferred widths and kerb profiles are estimates. Untagged access and fence openings need field checks."
    print(json.dumps(stats,ensure_ascii=True))
    (REPORT/"roads-audit.json").write_text(json.dumps(stats,ensure_ascii=False,indent=2),encoding='utf8')
    with (REPORT/'roads.csv').open('w',encoding='utf-8-sig',newline='') as stream:
        columns=['id','sourceTime','zone','name','kind','drive','service','width','widthSource','lanes','surface','access','oneway','layer','bridge','tunnel','passage','restrictedZone','deckEstimate']
        writer=csv.DictWriter(stream,columns,extrasaction='ignore')
        writer.writeheader()
        writer.writerows(d["roads"])
    with (REPORT/'roads-graph.csv').open('w',encoding='utf-8-sig',newline='') as stream:
        writer=csv.writer(stream)
        writer.writerow(['from','to','way','metres'])
        for a,b,data in graph.edges(data=True):writer.writerow([a,b,data['road'],round(data['length'],3)])

if __name__=="__main__":
    network=extract(json.loads(OSM.read_text('utf8')))
    g=ground_sampler()
    decks(network,g)
    curbs(network)
    piers(network,g)
    audit(network,g)
    path=OUT.with_suffix(".tmp")
    dump(path,network)
    path.replace(OUT)



