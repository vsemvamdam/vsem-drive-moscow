"""Delineate candidate crowns only at local peaks of the dated CHMv2 raster.
This is not a census. No seed creates or moves any root, even in woods.
"""
from geo import area,root,xy,local
import shapely as sh, numpy as np, rasterio as rio
from scipy.ndimage import gaussian_filter, maximum_filter, label
from shapely.ops import polygonize
from pyproj import Transformer
import json,math
from collections import Counter
raw=root/'data/raw'
dest=root/'public/data'
rep=root/'reports'
def load(f):return json.loads(f.read_text('utf8'))
def save(f,x):f.write_text(json.dumps(x,separators=(',',':'),ensure_ascii=False,allow_nan=False),'utf8')
def record(g):
    return dict(ring=np.round(g.exterior.coords,3).tolist(),holes=[np.round(r.coords,3).tolist() for r in g.interiors])
scope=area.buffer(205)
original=sh.Polygon([xy(*p) for p in load(root/'data/area/south.geojson')['geometry']['coordinates'][0]])
def north_area():
    data=load(root/'data/area/north.geojson')
    feature=data.get('geometry',data)
    return sh.Polygon([xy(*p) for p in feature['coordinates'][0]])
def district_area():
    return sh.Polygon([xy(*p) for p in load(root/'data/area/district.geojson')['geometry']['coordinates'][0]])
def stable_id(t,r,c):
    # Stable across crop expansion. Old IDs refer to the previous pixel-space
    # origin in EPSG:3857. N and W encode negative rows and columns.
    row=r+round((t.f-7514942.265714112)/t.e)
    col=c+round((t.c-4168246.1115187267)/t.a)
    return 'CHM-'+(str(row) if row>=0 else 'N'+str(-row))+'-'+(str(col) if col>=0 else 'W'+str(-col))
def dates_for(pts):
    from geo import ll
    xy=sh.get_coordinates(pts)
    ll_t=Transformer.from_crs(local,'EPSG:4326',always_xy=True)
    lon,lat=ll_t.transform(xy[:,0],-xy[:,1])
    ll_pts=sh.points(lon,lat)
    bounds=sh.box(lon.min(),lat.min(),lon.max(),lat.max())
    dates=np.full(len(pts),'',dtype='<U10')
    for tile in ('1203101010','1201323232'):
        for feature in load(raw/('green-'+tile+'.geojson'))['features']:
            geom=sh.make_valid(sh.geometry.shape(feature['geometry']))
            if not geom.intersects(bounds):continue
            selected=sh.intersects(geom,ll_pts)
            dates[selected]=feature['properties']['acq_date']
    if (dates=='').any():raise ValueError('Uncovered CHM dates: '+str((dates=='').sum()))
    return dates.tolist()

def zone(g):
    return 'core' if area.intersects(g) else 'context'
def collect():
    E=load(raw/'osm.json')['elements']
    loc={e['id']:xy(e['lon'],e['lat']) for e in E if e['type']=='node'}
    ways={e['id']:sh.LineString([loc[n] for n in e['nodes']]) for e in E if e['type']=='way' and len(e['nodes'])>1}
    def shape(e):
        if e['type']=='node':return sh.Point(loc[e['id']])
        if e['type']=='way':return ways[e['id']]
        def polygons(inner):
            return sh.union_all(list(polygonize([ways[m['ref']] for m in e['members'] if m['type']=='way' and (m['role']=='inner')==inner])))
        return polygons(False).difference(polygons(True))
    out=dict(trees=[],shrubs=[],hedges=[],woods=[],rows=[],forest_approx=[])
    for e in E:
        t=e.get('tags',{})
        n=t.get('natural')
        if not (n in ('tree','shrub','scrub','tree_row','wood') or t.get('barrier')=='hedge' or t.get('landuse')=='forest'):continue
        g=shape(e)
        if not g.intersects(scope):continue
        tag=dict(id=e['type'][0]+str(e['id']),source='OSM',zone=zone(g),date=e.get('timestamp','')[:10],leaf=t.get('leaf_type',''),observed=None,error=None)
        if g.geom_type=='Point':
            out['trees' if n=='tree' else 'shrubs'].append(dict(**tag,p=[g.x,g.y],estimated=False,height=9,crown=3.1,radius=.15,dimensions='estimate'))
        elif n=='tree_row' or t.get('barrier')=='hedge':
            out['rows' if n=='tree_row' else 'hedges'].append(dict(**tag,pts=np.round(g.coords,3).tolist(),coreLength=round(g.intersection(area).length,2)))
        else:
            if g.geom_type=='LineString' and g.is_ring:g=sh.Polygon(g)
            for part in sh.get_parts(g.intersection(scope)):
                if part.geom_type=='Polygon' and part.area>1:out['woods'].append(dict(**tag,**record(part)))
    return out
def grid():
    with rio.open(raw/'green-1201323232.tif') as north,rio.open(raw/'green-1203101010.tif') as south:
        assert abs(north.bounds.bottom-south.bounds.top)<.00001 and north.width==south.width
        assert abs(north.bounds.left-south.bounds.left)<.00001
        return np.vstack([north.read(1),south.read(1)]),north.transform,Transformer.from_crs(north.crs,local,always_xy=True)
def peaks():
    chm,t,forward=grid()
    d=gaussian_filter(chm.astype(np.float32),1.32)
    peaks=(maximum_filter(d,size=11)==d)&(d>4.3)&(chm>=5)&(chm<=33)
    labs,n=label(peaks)
    # Connected plateaus can have multiple equally valid pixels. Sorting the
    # entire raster (scipy.maximum_position) changes the tie on larger crops.
    # Prefer the previous exact peak where still valid, else use row order.
    rows=np.argwhere(peaks)
    groups=labs[tuple(rows.T)]
    _,first=np.unique(groups,return_index=True)
    rc=rows[first]
    for key in load(root/'data/area/green-plateaus.json')['ids']:
        i,j=map(int,key.split('-')[1:])
        r=i-round((t.f-7514942.265714112)/t.e)
        c=j-round((t.c-4168246.1115187267)/t.a)
        if 0<=r<chm.shape[0] and 0<=c<chm.shape[1] and peaks[r,c]:
            group=labs[r,c]-1
            if d[r,c]==d[tuple(rc[group])]:rc[group]=[r,c]

    r,c=rc.T
    x,y=forward.transform(*(t*(c+.5,r+.5)))
    pts=sh.points(x,-y)
    valid=np.where(sh.contains(scope,pts))[0]
    return chm,rc[valid],pts[valid]
def exclusion():
    terrain=load(dest/'terrain.json')
    road=load(dest/'roads.json')
    blocks=load(dest/'buildings.json')['buildings']
    def poly(b):return sh.make_valid(sh.Polygon(b.get('ring') or b.get('pts'),b.get('holes',[])))
    walls=[poly(b) for b in blocks]
    pavement=[sh.LineString(b['pts']).buffer(b['width']*.5+(.0 if b['drive'] else -.08),quad_segs=4) for b in road['roads'] if not b.get('tunnel')]
    paving=[poly(b) for b in road['parking']+road['sites'] if len(b['pts'])>=3]
    water=[poly(b) for b in terrain['water']]
    return dict(building=walls,road=pavement,paving=paving,water=water)
def radii(chm,rc):
    # Estimate lateral canopy extent from height on 16 radial samples, at ~0.67 m ground pixels.
    theta=np.arange(16)*math.pi/8
    inc=np.arange(1,10)[:,None]
    dr=np.rint(inc*np.sin(theta)).astype(int)
    dc=np.rint(inc*np.cos(theta)).astype(int)
    r,c=rc.T
    a=chm[(r[:,None,None]+dr).clip(0,len(chm)-1),(c[:,None,None]+dc).clip(0,chm.shape[1]-1)]
    h=chm[r,c]
    widths=np.sum(np.cumprod(a>=h[:,None,None]*.54,axis=1),axis=1)
    return np.minimum(np.median(widths,axis=1)*.673+.25,np.minimum(.31*h,4.85)).clip(1.15,None)
def make():
    data=collect()
    chm,rc,pts=peaks()
    dates=dates_for(pts)
    with rio.open(raw/'green-1201323232.tif') as src: transform=src.transform
    roofs=exclusion()
    valid=np.ones(len(pts),bool)
    tagged=np.array([sh.Point(b['p']) for b in data['trees']])
    reasons=['']*len(pts)
    conflicts=[]
    margins=dict(building=2.6,road=1.35,paving=1.1,water=1.5,OSM=4.2)
    for name,geoms in list(roofs.items())+[('OSM',tagged)]:
        tree=sh.STRtree(geoms)
        idx=np.unique(tree.query(pts,predicate='dwithin',distance=margins[name])[0])
        for i in idx:
            if valid[i]:reasons[i]=name
        valid[idx]=False
        if name!='OSM':
            for i in np.unique(tree.query(tagged,predicate='dwithin',distance=.16)[0]):conflicts.append([data['trees'][i]['id'],name])
    core=sh.contains(area,pts)
    radius=radii(chm,rc)
    osm_count=len(data['trees'])
    excluded=[]
    for i,(r,c) in enumerate(rc):
        p=pts[i]
        if not valid[i]:
            if core[i]:excluded.append([int(r),int(c),round(p.x,3),round(p.y,3),reasons[i]])
            continue
        h=int(chm[r,c])
        data['trees'].append(dict(id=stable_id(transform,int(r),int(c)),source='CHMv2',zone='core' if core[i] else 'context',date=dates[i],estimated=True,p=[round(p.x,3),round(p.y,3)],height=h,crown=round(float(radius[i]),2),radius=round(min(.26,.015*h),3),error=None))
    stats=dict(core_m2=round(area.area,1),osm_points_core=sum(b['zone']=='core' and not b['estimated'] for b in data['trees']),independent_trunks_confirmed=0,estimated_core=int(np.sum(valid&core)),estimated_context=int(np.sum(valid&~core)),shrubs=len(data['shrubs']),hedge_m=round(sum(b['coreLength'] for b in data['hedges']),2),tree_row_m=round(sum(b['coreLength'] for b in data['rows']),2),forest_approx_m2=0,procedural=0,rejected_core=dict(Counter(x[-1] for x in excluded)),conflicts=conflicts,dated_field_survey_m2=0,control_n=0,median_m=None,p95_m=None,clearance_m=margins)
    north=north_area()
    previous=original.union(north).union(district_area())
    roots=sh.points([t['p'] for t in data['trees']])
    def totals(region):
        sh.prepare(region)
        listed=[data['trees'][i] for i in np.flatnonzero(sh.intersects(region,roots))]
        return dict(m2=round(region.area,1),osm=sum(not t['estimated'] for t in listed),
                    candidates=sum(t['estimated'] for t in listed),all=len(listed),
                    acquisitions=dict(Counter(t['date'] for t in listed if t['estimated'])))
    stats['zones']={k:totals(g) for k,g in dict(original=original,north=north,
        overlap=north.intersection(original),added=area.difference(original),
        extension=previous.difference(north.union(original)),
        prior_district=previous,east=area.difference(previous),
        combined=area,with_context=scope).items()}
    stats['osm_snapshot']=load(raw/'osm.json')['osm3s']['timestamp_osm_base']
    stats['excluded_by_source']=dict(Counter(r for r in reasons if r))
    data['greenStats']=stats
    save(dest/'green.json',data)
    save(rep/'green-audit.json',stats)
    save(rep/'green-excluded.json',dict(fields=['row','col','x','z','reason'],candidates=excluded))
    print({k:v for k,v in stats.items() if k!='conflicts'},flush=True)
if __name__=='__main__': make()
