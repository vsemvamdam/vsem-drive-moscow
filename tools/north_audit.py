"""Check AOI continuity, directed links along Marshal Zhukov Avenue and OSM anchors.
Run in expansion after terrain.py, roads.py and buildings.py. No rendering required.
"""
import hashlib,json,math
from collections import Counter
from itertools import pairwise
import networkx as nx
import shapely as sh
from geo import root,area,xy,ll,origin
from roads import ground_sampler

dest=root/'public/data'
raw=root/'data/raw'
reports=root/'reports'
def read(file):
    return json.loads(file.read_text('utf8'))
def feature(name):
    return sh.geometry.shape(read(root/f'data/area/{name}.geojson')['geometry'])
south=feature('south')
north=feature('north')
combined=feature('user-aoi')
(reports/'north-rings.json').write_text(json.dumps({k:[xy(*p) for p in g.exterior.coords] for k,g in [('north',north),('south',south)]},separators=(',',':')),'utf8')
assert combined.is_valid and combined.geom_type=='Polygon' and not combined.interiors
expected=south.union(north).union(feature('district')).union(feature('extension'))
assert sh.equals(combined,expected)
assert abs(xy(*origin)[0])+abs(xy(*origin)[1])<1e-6
for p in combined.exterior.coords:
    assert math.dist(p,ll(*xy(*p)))<1e-10

source=read(raw/'osm.json')
nodes={e['id']:(e['lon'],e['lat']) for e in source['elements'] if e['type']=='node'}
missing=[]
for a in read(reports/'georeference.json')['control_points']:
    if a['node'] not in nodes:missing.append(a['node']);continue
    assert math.dist(nodes[a['node']],a['wgs84'])<1e-8

# One northern junction used for calibration lies beyond the final 300 m
# extraction margin. Resolve it directly in the same source PBF.
if missing:
    import os, osmium as o
    os.chdir(raw)  # relative path for pyosmium on Windows
    outside={n.id:(n.location.lon,n.location.lat)
             for n in o.FileProcessor('Moscow.osm.pbf',o.osm.NODE).with_filter(o.filter.IdFilter(missing))}
    for a in read(reports/'georeference.json')['control_points']:
        if a['node'] in missing: assert math.dist(outside[a['node']],a['wgs84'])<1e-8


terrain=read(dest/'terrain.json')
x,z,w,h,s=[terrain[k] for k in ('x0','z0','w','h','step')]
coverage=sh.box(x,z,x+(w-1)*s,z+(h-1)*s)
assert coverage.covers(area.buffer(350))
assert (dest/'terrain.bin').stat().st_size==3*w*h
net=read(dest/'roads.json')
g=ground_sampler()
roads=net['roads']
assert all(coverage.covers(sh.LineString(r['pts'])) for r in roads)
positions={}
drive=nx.DiGraph()
for r in roads:
    for n,p,dy in zip(r['nodes'],r['pts'],r['offset']):
        assert positions.setdefault(n,(*p,dy))==(*p,dy)
    if r['name']!='проспект Маршала Жукова' or r['kind']!='primary':continue
    assert r['drive'] and r['zone']=='core'
    assert not r['access'] in {'no','private'}
    for (a,p),(b,q) in pairwise(zip(r['nodes'],r['pts'])):
        if r['oneway']!=-1: drive.add_edge(a,b,metres=math.dist(p,q),way=r['id'])
        if r['oneway']!=1: drive.add_edge(b,a,metres=math.dist(p,q),way=r['id'])

routes=[]
for nodeset in nx.weakly_connected_components(drive):
    sub=drive.subgraph(nodeset)
    seq=list(nx.topological_sort(sub))
    assert len(seq)>1 and all(sub.has_edge(a,b) for a,b in pairwise(seq))
    ways=list(dict.fromkeys(sub[a][b]['way'] for a,b in pairwise(seq)))
    triples=[(sub[a][b]['way'],b,sub[b][c]['way']) for a,b,c in zip(seq,seq[1:],seq[2:])]
    blocked=[]
    for r in net['restrictions']:
        for a,n,b in triples:
            if r['via']!=n or a!=r['from']:continue
            if r['rule'].startswith('no_') and b==r['to'] or r['rule'].startswith('only_') and b!=r['to']:
                blocked.append(r['id'])
    assert not blocked
    assert not any(b.get('node') in nodeset and b['kind'] in {'gate','block','lift_gate','bollard'} for b in net['barriers'])
    pts=[positions[n][:2] for n in seq]
    path=sh.LineString(pts)
    width=abs(pts[-1][0]-pts[0][0])
    assert width>1750
    assert area.buffer(210.01).covers(path)
    grade=[]
    for a,b in pairwise(seq):
        p,q=positions[a],positions[b]
        grade.append(abs(g(p)+p[2]-g(q)-q[2])/sub[a][b]['metres'])
    routes.append(dict(direction='east' if pts[0][0]<pts[-1][0] else 'west',start_xz=pts[0],end_xz=pts[-1],
        ways=ways,points=len(seq),length_m=round(path.length,2),length_in_red_union_m=round(path.intersection(area).length,2),
        peak_node_to_node_grade_percent=round(max(grade)*100,2)))
assert len(routes)==2
assert {x['direction'] for x in routes}=={'east','west'}
summary=dict(osm=source['osm3s'],osm_sha256=hashlib.sha256((raw/'Moscow.osm.pbf').read_bytes()).hexdigest(),
    counts=Counter(e['type'] for e in source['elements']),controls_checked_in_full_pbf=missing,all_controls_match=True,
    wgs84_origin=origin,combined_geom_valid=combined.is_valid,combined_equals_union=combined.equals(expected),
    terrain_extent=coverage.bounds,terrain_step=s,all_road_vertices_covered=True,
    principal_carriageways=routes,
    scope='Geometry, same-node offsets, directed adjacency and direct node turn restrictions. No traffic simulation or surveyed heights.')
print(json.dumps(summary,ensure_ascii=False,indent=2))
(reports/'north-audit.json').write_text(json.dumps(summary,ensure_ascii=False,indent=2)+'\n','utf8')
