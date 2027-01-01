"""Extract complete OSM footprints, sections, passage clearances and facade survey tasks."""
from collections import Counter, defaultdict
from pathlib import Path
from math import atan2, degrees
import csv, json, re
from shapely import Polygon, LineString, Point, union_all, make_valid, set_precision, STRtree
from shapely.ops import polygonize, nearest_points
from shapely import prepare
from shapely.geometry.polygon import orient
from geo import area, xy, ll

ROOT = Path(__file__).resolve().parents[1]
REPORTS = ROOT / 'reports'
DATA = ROOT / 'public/data'
SCOPE = area.buffer(220)
EDGE = area.buffer(30)
for region in (area, SCOPE, EDGE):
    prepare(region)

def number(val, default=None):
    match = re.match(r'\s*(-?\d+(?:[.,]\d+)?)', str(val))
    return float(match.group(1).replace(',', '.')) if match else default

def point(x, z):
    return [round(x,3),round(z,3)]

def points(ring):
    return [point(x,z) for x,z in ring.coords[:-1]]

def pieces(geometry):
    if geometry.is_empty: return
    if geometry.geom_type=='Polygon':
        if geometry.area > 0.01:
            yield orient(geometry)
    elif hasattr(geometry,'geoms'):
        for g in geometry.geoms:
            yield from pieces(g)

def zone(g):
    return 'core' if area.intersects(g) else ('edge' if EDGE.intersects(g) else 'context')

def is_building(t):
    return any(t.get(key, 'no')!='no' for key in ['building','building:part'])

def address(t):
    return ', '.join(s for s in (t.get('addr:street') or t.get('addr:place'), t.get('addr:housenumber')) if s)

def load():
    raw=json.loads((ROOT / 'data/raw/osm.json').read_text(encoding='utf-8-sig'))
    els=raw['elements']
    nodes={e['id']:xy(e['lon'],e['lat']) for e in els if e['type']=='node'}
    ways={e['id']:e for e in els if e['type']=='way'}
    relations=[e for e in els if e['type']=='relation']
    return raw, nodes, ways, relations

def extract(nodes, ways, relations, issues):
    """Do not instantiate building relations of type building. Their outline is a member."""
    result=[]
    outer_members=set()
    ownership={}
    def push(ident, tags, poly):
        valid=set_precision(make_valid(poly),0.001)
        if valid.is_empty or not valid.intersects(SCOPE): return
        if not poly.is_valid: issues.append([ident,'corrected geometry',poly.area])
        result.append((ident,tags,valid))
    for rel in relations:
        t=rel.get('tags',{})
        mid='r'+str(rel['id'])
        members=rel.get('members',[])
        if t.get('type')=='building':
            owners=[m['type'][0]+str(m['ref']) for m in members if m.get('role')=='outline']
            if len(owners)==1:
                ownership.update({m['type'][0]+str(m['ref']):owners[0] for m in members if m.get('role')=='part'})
            continue
        if t.get('type')!='multipolygon':continue
        outer=[m['ref'] for m in members if m['type']=='way' and m.get('role','') in ('','outer')]
        inner=[m['ref'] for m in members if m['type']=='way' and m.get('role')=='inner']
        if not is_building(t):
            if len(outer)!=1 or t.keys()-{'type','source','name'}: continue
            t=ways.get(outer[0],{}).get('tags',{})|t
            if not is_building(t):continue
        try:
            def shape(ids):
                segments=[LineString([nodes[n] for n in ways[i]['nodes']]) for i in ids]
                return union_all(list(polygonize(segments)))
            poly=shape(outer).difference(shape(inner))
            if poly.is_empty:
                issues.append([mid,'cannot polygonize',outer])
                continue
            push(mid,t,poly)
            outer_members.update(i for i in outer if ('building:part' in ways[i].get('tags',{}))==('building:part' in t))
        except KeyError as e:
            issues.append([mid,'incomplete relation',e.args[0]])
    for i,e in ways.items():
        t=e.get('tags',{})
        if not is_building(t) or i in outer_members:continue
        mid='w'+str(i)
        ids=e['nodes']
        if len(ids)<4 or ids[0]!=ids[-1]:
            issues.append([mid,'open contour',''])
            continue
        try:
            push(mid,t,Polygon([nodes[n] for n in ids]))
        except KeyError as err:
            issues.append([mid,'incomplete way',err.args[0]])
    return result,ownership

def associates(raw,nodes,ways):
    doors,nums,arches,street=[],[],[],[]
    for e in raw['elements']:
        if e['type']!='node':continue
        t=e.get('tags',{})
        if not (t.get('entrance','no')!='no' or t.get('building')=='entrance' or t.get('addr:housenumber')):continue
        p=Point(nodes[e['id']])
        if not SCOPE.covers(p):continue
        ident='n'+str(e['id'])
        if t.get('entrance','no')!='no' or t.get('building')=='entrance':
            doors.append((ident,t,p))
        if t.get('addr:housenumber'):nums.append((ident,t,p))
    for i,e in ways.items():
        t=e.get('tags',{})
        if not t.get('highway'):continue
        try:
            line=LineString([nodes[n] for n in e['nodes']])
        except KeyError:
            continue
        if not SCOPE.intersects(line):continue
        family=t['highway']
        if t.get('tunnel')=='building_passage' or t.get('covered')=='yes':
            width=number(t.get('width'),2 if family in ('steps','pedestrian','path','footway','cycleway') else 4.4)
            clearance=number(t.get('maxheight:physical') or t.get('maxheight'),3.6)
            arches.append(('w'+str(i),line,width,clearance,t))
        if family in ('footway','pedestrian','residential','service','living_street','unclassified','path','tertiary','secondary') and t.get('access') not in ('no','private') and not t.get('tunnel'):
            street.append(line)
    return doors,nums,arches,street


def resolve_parts(features,ownership,issues):
    outlines={i:(t,g) for i,t,g in features if 'building' in t and ('building:part' not in t or t.get('addr:housenumber'))}
    sections=defaultdict(list)
    # Composite outline containing untagged components. Treat those as sections.
    for i in ['r1759218','r1759220','r1759227','r1759243']:
        if i in outlines and 'r1759244' in outlines and outlines['r1759244'][1].covers(outlines[i][1]):
            del outlines[i]
            ownership[i]='r1759244'
    # Existing outlines can be indexed once. Later isolated parts also
    # become eligible owners in the same extraction order.
    owner_ids=list(outlines)
    index=STRtree([outlines[k][1] for k in owner_ids])
    isolated=[]
    for i,t,g in features:
        if i in outlines:continue
        owner=ownership.get(i)
        if not owner in outlines:
            close=[owner_ids[k] for k in index.query(g,predicate='intersects')]
            close.extend(k for k in isolated if outlines[k][1].intersects(g))
            candidates=[(g.intersection(s).area/g.area, -s.area, j) for j in close for s in [outlines[j][1]]]
            owner=max(candidates)[2] if candidates and max(candidates)[0]>.9 else None
        if owner:
            sections[owner].append((i,t,g))
        else:
            issues.append([i,'isolated part',''])
            outlines[i]=(t,g)
            isolated.append(i)
    return outlines,sections

def floors(tags):
    return number(tags.get('building:levels') or tags.get('levels'))

def spec(pid,parent,part,t,peers):
    level=floors(t)
    lo=number(t.get('building:min_level'),0)
    kind=t.get('building:part')
    if kind in (None,'yes'):
        kind=t.get('building') or parent.get('building') or 'yes'
    if pid=='w1450636830':
        kind='school'
        level=level or 3 # Probable 2022 school report, see buildings-sources.md
    if '2/44' in parent.get('addr:housenumber','') and 'Саляма' in address(parent): kind='hospital'
    if pid=='r6574622' and level and level>1: kind='apartments'
    if pid=='r6572565' or pid=='r6572566':
        if level and level>1: kind='apartments'
    year=number(parent.get('start_date') or t.get('start_date'))
    h_per_level=(4.45 if kind=='school' else 3.8 if kind in ('hospital','office','commercial','retail') else
                 2.85 if year and year<1985 else 3.18 if kind=='apartments' else 3.25)
    ceiling=number(parent.get('height'))
    maxlevel=max([floors(pt) or 0 for _,pt,_ in peers] + [floors(parent) or 0])
    if pid in ('r6575531','r6575532'):
        # Towers and their greenhouse crowns share the same level datum.
        h_per_level=3.18
    if ceiling and maxlevel and 2.5<ceiling/maxlevel<5.5:
        h_per_level=ceiling/maxlevel
    if pid in ('r10017968','r10017969','r10017970'):
        # Towers rise from a mapped 14 m plinth with voids in the outlines at ground level.
        h_per_level=14/2
    base=number(t.get('min_height'),lo*h_per_level)
    rawh=number(t.get('height'))
    h=rawh or h_per_level*max(1,level or 1)
    method='height' if rawh else ('estimated from levels' if level else 'temporary envelope')
    if kind=='roof' or t.get('amenity')=='fuel':
        base=number(t.get('min_height'),3.8)
        h=max(h,base+.45)
        method='estimated canopy'
    if pid=='w52450066':
        h=6.4
        method='estimated plinth under church model'
    return dict(kind=kind,height=round(max(h,base+.2),3),base=round(base,3),levels=level,minLevel=lo,
        heightMethod=method,roof=t.get('roof:shape',''),roofH=number(t.get('roof:height')),roofColor=t.get('roof:colour',''),
        series=t.get('design:ref') or parent.get('design:ref',''),year=year,
        color=t.get('building:colour') or parent.get('building:colour',''),
        material=t.get('building:material') or parent.get('building:material',''))

def divide(pid,parent,g,parts,issues):
    """Cut the parent by the XY projection of its sections. Avoid projected duplicates."""
    footprint=g.difference(union_all([s for _,_,s in parts]))
    if pid in ('r6566123','r6578046'): footprint=g # self-tagged lower block
    # Ignore thin slivers where an outline and its parts have different surveying density.
    entries=[e for e in parts if not e[1].get('_other') and e[1].get('parking')!='underground']
    if footprint.area>.08: entries.append((pid,parent,footprint))
    specs=[(i,s,spec(pid,parent,i,t,entries)) for i,t,s in entries]
    # Clip overlapping vertical intervals. Base-top continuity matters for tall tiered houses.
    for i,s,attr in specs:
        for j,above,upper in specs:
            if i==j or upper['base']<=attr['base'] or upper['base']>=attr['height']:continue
            if s.intersection(above).area>0.5:
                issues.append([i,'overlap with upper section, cap below',j])
                attr['height']=upper['base']
                attr['levels']=upper['minLevel']
                attr['heightMethod']='capped at upper section'
        yield i,s,attr

def carve(g,attr,arches):
    passages=[]
    for ident,line,width,h,t in arches:
        if attr['base']>=h or not g.intersects(line) or g.intersection(line).length<.08:continue
        passages.append((ident,line.buffer(width/2,cap_style='square'),h))
    if not passages:
        yield g,attr,[]
        return
    ceiling=max(h for i,p,h in passages)
    cuts=[i for i,p,h in passages]
    below=g.difference(union_all([p for i,p,h in passages]))
    # Long upper sections stay intact. Lower blocks are split only below the passage.
    if not below.is_empty:
        yield below,attr|dict(height=min(ceiling,attr['height']),cut='lower'),cuts
    if attr['height']>ceiling+.1:
        yield g,attr|dict(base=ceiling,cut='upper'),cuts

def write_table(name,rows):
    if not rows:return
    with (REPORTS / ('buildings-'+name+'.csv')).open('w',encoding='utf-8-sig',newline='') as f:
        out=csv.DictWriter(f, fieldnames=rows[0].keys(), delimiter=';')
        out.writeheader()
        out.writerows(rows)

def produce():
    raw,nodes,ways,rels=load()
    issues=[]
    features,ownership=extract(nodes,ways,rels,issues)
    doors,nums,arches,street=associates(raw,nodes,ways)
    outlines,sections=resolve_parts(features,ownership,issues)
    if 'r1392920' in outlines:
        for i in ['r1392919','r1392922']:
            if i in outlines:sections['r1392920'].append((i,{'_other':True},outlines[i][1]))
    dates={e['type'][0]+str(e['id']):e.get('timestamp','') for e in raw['elements']}
    snapshot=raw['osm3s']['timestamp_osm_base']
    for pid in ('r6575531','r6575532','r6566123','r7565015','w523731664'):
        if pid in outlines:
            issues.append([pid,'floor count needs reconciliation','see buildings-sources.md'])
    entries=[]
    assigned_doors=set()
    door_index=STRtree([p for _,_,p in doors])
    arch_index=STRtree([a[1] for a in arches])
    outline_ids=list(outlines)
    outline_index=STRtree([outlines[k][1] for k in outline_ids])
    objects=[]
    registry=[]
    used=set()
    for pid,(t,poly) in sorted(outlines.items()):
        z=zone(poly)
        addr=address(t)
        identification={'r14468985':'Wellton Gold','w523731664':'Хорошкола · гимназия','w1450636830':'Хорошкола · прогимназия',
                        'r7565015':'ГКБ № 67 · перинатальный центр','r1317304':'ГКБ № 67 · корпус А','r1317306':'ГКБ № 67 · корпус Б'}
        knownName=identification.get(pid,t.get('name',''))
        origin=point(*poly.centroid.coords[0])
        fragments=[]
        for i,shape,attr in divide(pid,t,poly,sections[pid],issues):
            if t.get('parking')=='underground':continue
            candidates=[arches[k] for k in sorted(arch_index.query(shape))]
            for mass,specs,cuts in carve(shape,attr,candidates):
                for j,g in enumerate(pieces(mass)):
                    name=i
                    k=1
                    while name in used:
                        name=i+'-p'+str(k)
                        k+=1
                    used.add(name)
                    obj=dict(id=name,parent=pid,osm=i,date=dates.get(i,''),zone=z,origin=origin,address=addr,
                             name=knownName,house=t.get('addr:housenumber',''),
                             ring=points(g.exterior),holes=[points(h) for h in g.interiors],doors=[],
                             passages=cuts,levelsConflict=pid in ('r6575531','r6575532','r6566123','r7565015','w523731664'),
                             facade='estimated' if specs['levels'] else 'unknown',**specs)
                    fragments.append((obj,g))
                    objects.append(obj)
        for n in sorted(door_index.query(poly,predicate='dwithin',distance=.7)):
            did,dt,p=doors[n]
            if did in assigned_doors:continue
            candidates=[(g.boundary.distance(p),i) for i,(obj,g) in enumerate(fragments) if obj['base']<.5]
            if candidates and min(candidates)[0]<.7:
                distance,idx=min(candidates)
                ob=fragments[idx][0]
                ob['doors'].append(dict(id=did,p=point(*p.coords[0]),ref=dt.get('ref',''),kind=dt.get('entrance','yes')))
                assigned_doors.add(did)
                entries.append(dict(id=did,parent=pid,part=ob['id'],address=addr,kind=dt.get('entrance','yes'),
                                    ref=dt.get('ref',''),distance=round(distance,3),date=dates.get(did,'')))
        levels=sorted({obj['levels'] for obj,g in fragments if obj['levels']})
        registry.append(dict(id=pid,zone=z,address=addr,addressSource='OSM' if t.get('addr:housenumber') else 'нет данных',
                    name=knownName,kind=t.get('building',''),footprint='OSM',area=round(poly.area,1),
                    levels=','.join(str(int(l)) for l in levels),outlineLevels=floors(t),
                    levelsSource='оценка, школа 2022' if pid=='w1450636830' else ('OSM' if levels else 'нет данных'),
                    parts=','.join(obj['id'] for obj,g in fragments),heightTagged=t.get('height',''),
                    entrances=sum(len(obj['doors']) for obj,g in fragments),
                    series=t.get('design:ref',''),material=t.get('building:material',''),color=t.get('building:colour',''),
                    facade='нет полной сверки',osmEdit=dates[pid],snapshot=snapshot,
                    note='подземный' if t.get('parking')=='underground' else ''))
    for did,dt,p in doors:
        if did not in assigned_doors:issues.append([did,'unmatched entrance',point(*p.coords[0])])
    addresses=[]
    for nid,nt,p in nums:
        hits=[outline_ids[k] for k in sorted(outline_index.query(p,predicate='dwithin',distance=.1))
              if outlines[outline_ids[k]][1].distance(p)<.1]
        status='нет контура' if not hits else 'конфликт'
        if any(outlines[i][0].get('addr:housenumber','').replace('c','с')==nt.get('addr:housenumber','').replace('c','с') for i in hits):
            status='совпадает номер'
        addresses.append(dict(id=nid,zone=zone(p),address=address(nt),candidates=','.join(hits),status=status))
    duplicates=Counter(row['address'] for row in registry if row['address'])
    for addr,count in duplicates.items():
        if count>1: issues.append([addr,'more than one outline',[row['id'] for row in registry if row['address']==addr]])
    shapes=[Polygon(obj['ring'],obj['holes']) for obj in objects]
    shape_index=STRtree(shapes)
    for i,line,width,h,t in arches:
        for k in sorted(shape_index.query(line)):
            obj,g=objects[k],shapes[k]
            if obj['base']>1.9:continue
            if g.intersection(line).length>.01:issues.append([i,'passage collision',obj['id']])
    for ob in objects:
        assert Polygon(ob['ring'],ob['holes']).is_valid and ob['height']>ob['base'],ob['id']
    stats={z:dict(outlines=len(rows),aboveGround=sum(bool(v['parts']) for v in rows),addresses=sum(bool(v['address']) for v in rows),
                  levels=sum(bool(v['levels']) for v in rows),entrances=sum(v['entrances'] for v in rows),
                  volumes=sum(ob['zone']==z for ob in objects),fullFacadeVerification=0)
           for z in ('core','edge','context') for rows in [[v for v in registry if v['zone']==z]]}
    pack=dict(source=raw['osm3s'],buildings=objects,summary=stats)
    output=DATA/'buildings.json'
    tmp=output.with_suffix('.tmp')
    tmp.write_text(json.dumps(pack,ensure_ascii=False,separators=(',',':')),encoding='utf8')
    tmp.replace(output)
    write_table('register',registry)
    write_table('entrances',entries)
    write_table('address-nodes',addresses)
    write_table('sections',[{k:v for k,v in ob.items() if k in ('id','parent','osm','date','zone','address','levels','height','base','heightMethod','facade','kind','passages')} for ob in objects])
    write_table('passages',[dict(id=i,zone=zone(line),kind=t['highway'],width=width,height=h,widthOSM=t.get('width',''),
                                 heightOSM=t.get('maxheight',''),length=round(line.length,1),buildings=','.join(outline_ids[k] for k in sorted(outline_index.query(line)) if line.intersection(outlines[outline_ids[k]][1]).length>.08)) for i,line,width,h,t in arches])
    (REPORTS/'buildings-issues.json').write_text(json.dumps(dict(summary=stats,issues=issues),ensure_ascii=False,indent=2),encoding='utf8')
    print(stats,Counter(x[1] for x in issues))
    survey_tasks(objects,ways,nodes)
    return objects,street

def survey_tasks(objects,ways,nodes):
    """Generate sight lines to the visible side of each elevation from mapped footways."""
    public=[]
    restricted=[]
    for key,way in ways.items():
        t=way.get('tags',{})
        if len(way['nodes'])<2: continue
        if t.get('highway') in ('footway','pedestrian','path','living_street') and not t.get('tunnel') and t.get('foot') not in ('no','private') and t.get('access','yes') in ('yes','permissive','public'):
            public.append(('w'+str(key),LineString([nodes[n] for n in way['nodes']])))
        elif len(way['nodes'])>3 and way['nodes'][0]==way['nodes'][-1] and (t.get('amenity') in ('school','hospital','kindergarten') or t.get('access') in ('private','no') or t.get('landuse') in ('military','industrial')):
            restricted.append(make_valid(Polygon([nodes[n] for n in way['nodes']])))
    if not public:return
    restricted=union_all(restricted)
    prepare(restricted)
    paths=STRtree([line for k,line in public])
    solids=[Polygon(o['ring'],o['holes']) for o in objects]
    blocks=STRtree(solids)
    jobs=[]
    for obj,g in zip(objects,solids):
        if obj['zone']=='context':continue
        for idx,ring in enumerate([g.exterior,*g.interiors]):
            for j,((ax,az),(bx,bz)) in enumerate(zip(ring.coords,ring.coords[1:])):
                length=((bx-ax)**2+(bz-az)**2)**.5
                x,z=(ax+bx)/2,(az+bz)/2
                dx,dz=(bz-az)/length,(ax-bx)/length
                tip=Point(x+dx*.08,z+dz*.08)
                if any(objects[i]['base']<=obj['base'] and objects[i]['height']>=obj['height']-.05 for i in blocks.query(tip,predicate='within')):continue
                expected=Point(x+dx*16,z+dz*16)
                candidates=[]
                for i in paths.query(expected,predicate='dwithin',distance=49):
                    wid,line=public[i]
                    q=nearest_points(expected,line)[1]
                    dist=q.distance(tip)
                    if dist<2 or restricted.intersects(q):continue
                    facing=((q.x-x)*dx+(q.y-z)*dz)/dist
                    if facing<.28:continue
                    candidates.append((q.distance(expected)+(1-facing)*12,wid,q))
                best=None
                for _,wid,q in sorted(candidates,key=lambda row:row[:2]):
                    ray=LineString([tip,q])
                    if any(objects[i]['base']<2 for i in blocks.query(ray,predicate='intersects')):continue
                    best=(wid,q)
                    break
                lon,lat=ll(x,z)
                if best:
                    wid,q=best
                    longitude,latitude=ll(q.x,q.y)
                    azimuth=round(degrees(atan2(x-q.x,q.y-z))%360,1)
                else:
                    wid='';longitude=latitude=azimuth=''
                jobs.append(dict(face=f"{obj['id']}/{idx}/{j}",parent=obj['parent'],address=obj['address'],length=round(length,2),
                    entrance=any(Point(d['p']).distance(LineString([(ax,az),(bx,bz)]))<.5 for d in obj['doors']),
                    targetLon=round(lon,7),targetLat=round(lat,7),path=wid,fromLon=round(longitude,7) if wid else '',
                    fromLat=round(latitude,7) if wid else '',azimuth=azimuth,
                    task='сверить окна, отделку, низ и верх' if wid else 'искать доступную точку съёмки'))
    write_table('facade-tasks',jobs)
    print('Facades',len(jobs),'candidate views',sum(bool(row['path']) for row in jobs))

if __name__=='__main__':
    produce()
