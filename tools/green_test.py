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
for r in roads:
    if r['drive'] and not r.get('tunnel'):
        road=sh.LineString(r['pts'])
        for key,v in osm.items():
            distance=road.distance(sh.Point(v))
            if distance<=r['width']*.5+.16:
                conflicts.append(dict(id=key,way=r['id'],distance=round(distance,3),width=r['width']))
# Nearest peak distances diagnose possible differences only. They are not matches to surveyed stems.
near=cKDTree(peak_xy)
diag=[]
for key,p in osm.items():
    d,i=near.query(p)
    diag.append(dict(id=key,nearest_m=round(float(d),2),row=int(rc[i][0]),col=int(rc[i][1])))
ds=[v['nearest_m'] for v in diag]
test=dict(road_conflicts=conflicts,checked=len(data['trees']),negative_controls=4,source_shift=0,procedural=0,peak_nearest=diag,nearest_median_m=round(float(np.median(ds)),2),nearest_p95_m=round(float(np.percentile(ds,95)),2),matched_field_stems=0,warning='Distances to nearest pre-filter peaks do not estimate stem accuracy')
save(rep/'green-tests.json',test)
print(test)

import hashlib
baseline=load(root/'data/area/green-baseline.json')
by_id={t['id']:t['p'] for t in data['trees']}
positions=[[key,by_id[key]] for key in baseline['ids']]
assert hashlib.sha256(json.dumps(positions,separators=(',',':')).encode()).hexdigest()==baseline['sha256']
test.update(baseline_checked=len(positions),missing_or_moved=0)
test['footway_conflicts']=[]
for key,p in osm.items():
    for r in roads:
        if r['drive'] or r.get('tunnel'):continue
        d=sh.Point(*p).distance(sh.LineString(r['pts']))
        if d<r['width']*.5:
            test['footway_conflicts'].append(dict(id=key,way=r['id'],distance=round(d,3),width=r['width'],action='original OSM coordinates retained'))
if (dest/'parked.json').is_file():
    places=load(dest/'parked.json')['parked']
    if places:
        d=cKDTree(list(by_id.values())).query([v['p'] for v in places])[0]
        test.update(parked=len(places),nearest_parking_center_m=round(float(d.min()),3))
save(rep/'green-tests.json',test)
from green_map import coverage
coverage(data)
