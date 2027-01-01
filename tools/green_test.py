"""Verify ALL renderable root coordinates against OSM nodes or exact CHM peaks.
Run with the raw cache present, independently of the browser or the overlay.
"""
from green import *
import copy
from scipy.spatial import cKDTree
from geo import ll
source=collect()
data=load(dest/'green.json')
assert data['forest_approx']==[], 'No forest zone is confirmed for this release'
assert data['shrubs']==source['shrubs'] and data['hedges']==source['hedges']
assert data['rows']==source['rows'] and data['woods']==source['woods']
osm={q['id']:q['p'] for q in source['trees']}
chm,rc,pts=peaks()
peak_xy=sh.get_coordinates(pts)
dates=dates_for(pts)
with rio.open(raw/'green-1201323232.tif') as src:transform=src.transform
indices={stable_id(transform,*ij):i for i,ij in enumerate(rc)}
assert len(indices)==len(rc)
peaks_by_id={key:[round(pts[i].x,3),round(pts[i].y,3)] for key,i in indices.items()}
for q in data['trees']:
    if q['estimated']:
        idx=indices[q['id']]
        r,c=rc[idx]
        assert q['height']==int(chm[int(r),int(c)]) and q['date']==dates[idx]
def check(trees):
    seen=set()
    for t in trees:
        id=t['id']
        if id in seen:raise AssertionError('Duplicate '+id)
        seen.add(id)
        if t.get('procedural'):raise AssertionError('Unapproved procedural tree '+id)
        if t['source']=='OSM' and not t['estimated']:
            p=osm.get(id)
        elif t['source']=='CHMv2' and t['estimated']:
            p=peaks_by_id.get(id)
        else:raise AssertionError('Unknown source '+id)
        if not p or t['p']!=p:raise AssertionError('Displaced or unknown root '+id)
    assert not (set(osm)-seen)
check(data['trees'])
# Negative controls: fail if unnoticed position drift or fabricated points can pass.
for key in ['move-osm','move-chm','procedural','invented']:
    trees=list(data['trees'])
    i={'move-osm':0,'move-chm':-1,'procedural':1,'invented':-2}[key]
    trees[i]=copy.deepcopy(trees[i])
    if key=='procedural':trees[i]['procedural']=True
    elif key=='invented':trees[i]['id']='CHM-0-0'
    else:trees[i]['p'][0]+=.0001
    try:check(trees)
    except AssertionError:continue
    raise AssertionError('Negative control failed '+key)
physical=sh.points([i['p'] for i in data['trees'] if i['estimated']])
for kind,polys in exclusion().items():
    assert len(sh.STRtree(polys).query(physical,predicate='dwithin',distance=.25)[0])==0,kind
roads=load(dest/'roads.json')['roads']
# Check confirmed OSM points independently of the estimated road widths.
conflicts=[]
osm_keys=list(osm)
osm_pts=sh.points([osm[key] for key in osm_keys])
osm_index=sh.STRtree(osm_pts)
footways=[]
for r in roads:
    if r.get('tunnel'):continue
    road=sh.LineString(r['pts'])
    clearance=r['width']*.5+(.16 if r['drive'] else 0.)
    for i in sorted(osm_index.query(road,predicate='dwithin',distance=clearance)):
        distance=road.distance(osm_pts[i])
        issue=dict(id=osm_keys[i],way=r['id'],distance=round(distance,3),width=r['width'])
        if r['drive']:conflicts.append(issue)
        elif distance<clearance:footways.append(dict(**issue,action='original OSM coordinates retained'))
# Nearest peak distances diagnose possible differences only. They are not matches to surveyed stems.
near=cKDTree(peak_xy)
diag=[]
for key,p in osm.items():
    d,i=near.query(p)
    diag.append(dict(id=key,nearest_m=round(float(d),2),row=int(rc[i][0]),col=int(rc[i][1])))
ds=[v['nearest_m'] for v in diag]
test=dict(road_conflicts=conflicts,checked=len(data['trees']),negative_controls=4,source_shift=0,procedural=0,peak_nearest=diag,nearest_median_m=round(float(np.median(ds)),2),nearest_p95_m=round(float(np.percentile(ds,95)),2),matched_field_stems=0,warning='Distances to nearest pre-filter peaks do not estimate stem accuracy')
save(rep/'green-tests.json',test)
print({k:v for k,v in test.items() if k not in ('peak_nearest','road_conflicts')})

import hashlib
baseline=load(root/'data/area/green-baseline.json')
by_id={t['id']:t['p'] for t in data['trees']}
positions=[[key,by_id[key]] for key in baseline['ids']]
assert hashlib.sha256(json.dumps(positions,separators=(',',':')).encode()).hexdigest()==baseline['sha256']
test.update(baseline_checked=len(positions),missing_or_moved=0)
# Frozen position digest of all 25,569 roots in release 1.2, including its
# 205 m context strip. The test needs neither git nor the previous raw grid.
previous=original.union(north_area()).union(district_area()).buffer(205)
previous_points=sh.points(list(by_id.values()))
subset=sorted([item['id'],item['p']] for i in np.flatnonzero(sh.intersects(previous,previous_points))
              for item in [data['trees'][i]])
digest=hashlib.sha256(json.dumps(subset,separators=(',',':')).encode()).hexdigest()
assert len(subset)==25569 and digest=='1ff5142496df4724582f085433d8d008709e63298eb7a4f16d433ece65196e05'
test['previous_release']={'version':'1.2','checked':len(subset),'missing_or_moved':0,'sha256':digest}
zones={v['id']:v['zone'] for v in data['trees']}
for issue in conflicts+footways:issue['zone']=zones[issue['id']]
test['footway_conflicts']=footways
solids=load(dest/'buildings.json')['buildings']
build_index=sh.STRtree([sh.make_valid(sh.Polygon(b['ring'],b['holes'])) for b in solids])
test['building_conflicts']=[]
for key,kind in data['greenStats']['conflicts']:
    if kind!='building':continue
    point=sh.Point(by_id[key])
    for j in build_index.query(point,predicate='dwithin',distance=.16):
        b=solids[j]
        test['building_conflicts'].append(dict(id=key,zone=zones[key],p=by_id[key],building=b['id'],
            kind=b['kind'],buildingEdit=b['date'],inside=bool(point.within(build_index.geometries[j])),
            action='Keep both OSM positions pending field verification'))
print('Road conflicts',len(conflicts),'footway conflicts',len(footways))
if (dest/'parked.json').is_file():
    places=load(dest/'parked.json')['parked']
    if places:
        d=cKDTree(list(by_id.values())).query([v['p'] for v in places])[0]
        test.update(parked=len(places),nearest_parking_center_m=round(float(d.min()),3))
save(rep/'green-tests.json',test)
from green_map import coverage
coverage(data)
