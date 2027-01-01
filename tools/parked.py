"""Illustrative occupancy on mapped parking pads; never treated as observed vehicles."""
import json, math
from pathlib import Path
from shapely import Polygon,Point,LineString,STRtree,make_valid
from geo import root,area

folder=root/'public/data'
def read(name):return json.loads((folder/(name+'.json')).read_text('utf8'))
d=read('roads')
busy=[];drive=[]
for r in d['roads']:
    if r['bridge'] or r['tunnel']:continue
    line=LineString(r['pts'])
    busy.append(line.buffer(r['width']*.5+.3))
    if r['drive']:drive.append(line)
for b in d['barriers']:
    busy.append((LineString(b['pts']) if len(b['pts'])>1 else Point(b['pts'][0])).buffer(b.get('radius',.2)+.35))
for b in read('buildings')['buildings']:
    if b['base']<2:busy.append(make_valid(Polygon(b['ring'],b['holes'])).buffer(.65))
for y in read('yards')['yards']:
    for entry in y['entries']:
        for path in [entry['path'],entry.get('exit')]:
            if path:busy.append(LineString(path).buffer(2.1))
    busy.append(Point(y['p']).buffer(2.3))
if (folder/'green.json').exists():
    for tree in read('green')['trees']:busy.append(Point(tree['p']).buffer(.45))
for p in d['sites']:
    if p.get('kind') in ['playground','pitch']:busy.append(make_valid(Polygon(p['pts'])))
obstacles=STRtree(busy)
lanes=STRtree(drive)
placements=[];cars=[]
# A vehicle's circumscribed radius is 2.45 m. With the 0.35 m clearance
# only placements from this 6 m cell or its immediate neighbours can overlap.
cells={}
def cell(x,z):return math.floor(x/6),math.floor(z/6)
for lot in d['parking']:
    pad=make_valid(Polygon(lot['pts'],lot.get('holes')))
    if pad.is_empty or not area.intersects(pad) or lot['access'] in ['no','private']:continue
    box=pad.minimum_rotated_rectangle
    if box.geom_type!='Polygon' or box.area==0:continue
    pts=list(box.exterior.coords)
    i=max([0,1],key=lambda j:math.dist(pts[j],pts[j+1]))
    length=math.dist(pts[i],pts[i+1])
    width=math.dist(pts[i+1],pts[i+2])
    parallel=width<4.75
    spacing=5.95 if parallel else 2.79
    count=int(length//spacing)
    depth=1.16 if parallel else 2.48
    if width<depth*1.8 or not count:continue
    ux,uz=[(b-a)/length for a,b in zip(pts[i],pts[i+1])]
    vx,vz=[(b-a)/width for a,b in zip(pts[i+1],pts[i+2])]
    total=0
    for j in [0,1] if width>depth*2+6 else [0]:
        for k in range(count):
            index=sum(map(ord,lot['id']))*13+k*5+j*2
            if index%7 in (2,4) or total>=11:continue
            u=length*(k+.5)/count
            v=width/2 if width<depth*2+.9 else (width-depth if j else depth)
            x=pts[i][0]+ux*u+vx*v
            z=pts[i][1]+uz*u+vz*v
            angle=math.atan2(ux,-uz) if parallel else math.atan2(vx,-vz)
            if index%4==0:angle+=math.pi
            s,c=math.sin(angle),math.cos(angle)
            corners=[(x+s*f+c*r,z-c*f+s*r) for f,r in [(-2.23,-1.01),(2.23,-1.01),(2.23,1.01),(-2.23,1.01)]]
            body=Polygon(corners)
            if not pad.covers(body):continue
            if not len(lanes.query(Point(x,z),predicate='dwithin',distance=11)):continue
            if len(obstacles.query(body,predicate='intersects')):continue
            cx,cz=cell(x,z)
            if any(body.distance(other)<.35 for dx in (-1,0,1) for dz in (-1,0,1)
                   for other in cells.get((cx+dx,cz+dz),())):continue
            cells.setdefault((cx,cz),[]).append(body)
            placements.append(dict(id=f"P-{lot['id']}-{j}-{k}",p=[round(x,3),round(z,3)],a=round(angle,6),source=lot['id'],paint=index%11))
            cars.append(body)
            total+=1
assert all(len(obstacles.query(x,predicate='intersects'))==0 for x in cars)
parked=STRtree(cars)
assert all(len(parked.query(x,predicate='dwithin',distance=.349999))==1 for x in cars)
meta=dict(status='illustrative',parkingPads=len(set(x['source'] for x in placements)),cars=len(cars),obstacleConflicts=0,
          basis='Mapped OSM parking polygons, 2026-12-26. Occupancy, orientation and vehicle appearance are illustrative.')
(folder/'parked.json').write_text(json.dumps(dict(parked=placements,parkedMeta=meta),separators=(',',':')),'utf8')
(root/'reports/parked.json').write_text(json.dumps(meta,indent=2),'utf8')
print(meta)
