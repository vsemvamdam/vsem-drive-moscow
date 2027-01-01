"""OSM bank + DEM-derived smoothed relief. All coordinates in local metres."""
import json,hashlib,datetime
from pathlib import Path
import shapely as sh, rasterio, requests
from shapely.ops import polygonize
import numpy as np
from scipy.ndimage import gaussian_filter, percentile_filter, distance_transform_edt, map_coordinates
from geo import area,root,xy,ll
raw=root/'data/raw'
dest=root/'public/data'
tile='Copernicus_DSM_COG_10_N55_00_E037_00_DEM'
url=f'https://copernicus-dem-30m.s3.amazonaws.com/{tile}/{tile}.tif'
if not (raw/'dem.tif').exists():
    res=requests.get(url,timeout=60)
    res.raise_for_status()
    (raw/'dem.tif').write_bytes(res.content)
els=json.loads((raw/'osm.json').read_text('utf8'))['elements']
loc={e['id']:xy(e['lon'],e['lat']) for e in els if e['type']=='node'}
ways={e['id']:sh.LineString([loc[n] for n in e['nodes']]) for e in els if e['type']=='way' and len(e['nodes'])>1}
def poly(e):
    if e['type']=='way':
        l=ways.get(e['id'])
        return sh.make_valid(sh.Polygon(l)) if l and l.is_ring else sh.Polygon()
    if e['type']!='relation':return sh.Polygon()
    def collect(inner):
        return sh.union_all(list(polygonize([ways[m['ref']] for m in e['members'] if m['type']=='way' and (m['role']=='inner')==inner])))
    return collect(False).difference(collect(True))
def pts(r):
    return np.round(r.coords,2).tolist()
def rings(p):
    return [dict(ring=pts(g.exterior),holes=[pts(h) for h in g.interiors]) for g in sh.get_parts(p) if g.geom_type=='Polygon' and g.area>1]
scope=area.buffer(350)
waters=[];grass=[]; paved=[]; woodland=[]; sand=[]; sport=[]
for e in els:
    t=e.get('tags',{})
    group=None
    if t.get('natural')=='water' or t.get('waterway')=='riverbank':group=waters
    elif t.get('natural') in ('wood','scrub') or t.get('landuse')=='forest':group=woodland
    elif t.get('natural') in ('sand','beach'):group=sand
    elif t.get('leisure') in ('playground','pitch'):group=sport
    elif t.get('landuse')=='grass' or t.get('leisure') in ('park','garden') or t.get('natural')=='grassland':group=grass
    elif t.get('amenity')=='parking' or t.get('area:highway') or t.get('surface') in ('asphalt','paving_stones') and t.get('area')=='yes':group=paved
    if group is None:continue
    geom=poly(e).intersection(scope)
    if geom.area:
        group.append(geom)
        if group is waters: print('water',e['id'],round(geom.area),np.round(geom.bounds))
water=sh.union_all(waters)
# Keep the phase of the previous grid unchanged across extensions.
step=4
west,north,east,south=scope.bounds
x0=-1650+min(0,int(np.floor((west+1650)/step)))*step
z0=-4860+min(0,int(np.floor((north+4860)/step)))*step
w=int(np.ceil((max(east,3310)-x0)/step))+1
h=int(np.ceil((max(south,1120)-z0)/step))+1
assert sh.box(x0,z0,x0+(w-1)*step,z0+(h-1)*step).covers(scope)
x,z=np.meshgrid(x0+np.arange(w)*step,z0+np.arange(h)*step)
lon,lat=ll(x,z)
with rasterio.open(raw/'dem.tif') as src:
    col,row=~src.transform*(lon,lat)
    img=src.read(1)
    r,c=int(row.min())-10,int(col.min())-10
    assert r>=0 and c>=0 and row.max()+10<img.shape[0] and col.max()+10<img.shape[1]
    part=img[r:int(row.max())+10,c:int(col.max())+10]
    if src.nodata is not None:assert not np.any(part==src.nodata)
    low=percentile_filter(part,percentile=22,size=4,origin=-1)
    smooth=gaussian_filter(low,1.6)
    ground=map_coordinates(smooth,[row-r-1,col-c-1],order=3)-124.
wet=sh.contains_xy(water,x,z)
distance=distance_transform_edt(~wet)*step
# Prevent DSM roof returns from creating cliffs at the waterline
y=np.minimum(np.maximum(ground,1.6),.21*distance)
y=np.where(wet,-.85,y)
y=gaussian_filter(y,1.35)
y=np.where(wet,np.minimum(y,-.15),np.maximum(y,.18))
colors=np.full(x.shape,0,dtype='u1')
for ix,group in enumerate([grass,woodland,sand,paved,sport],1):
    g=sh.union_all(group)
    colors[sh.contains_xy(g,x,z)]=ix
colors[wet]=6
meta=dict(x0=x0,z0=z0,w=w,h=h,step=step,water=rings(water),grass=rings(sh.union_all(grass)),pitches=rings(sh.union_all(sport)),aoi=pts(area.exterior),date='2026-12-26',season='лето',datum='EGM2008 − 124 m (approx.)')
dest.mkdir(exist_ok=True,parents=True)
(dest/'terrain.json').write_text(json.dumps(meta,separators=(',',':')),'utf8')
(dest/'terrain.bin').write_bytes(np.rint(y*100).astype('<i2').tobytes()+colors.tobytes())
log=dict(source=url,checksum=hashlib.sha256((raw/'dem.tif').read_bytes()).hexdigest(),retrieved=datetime.datetime.fromtimestamp((raw/'dem.tif').stat().st_mtime,datetime.timezone.utc).isoformat(),license='Copernicus DEM GLO-30, see NOTICE.md',bounds=[x0,z0,int(x.max()),int(z.max())],metres=[round(y.min(),2),round(y.max(),2)],water_m2=round(water.area),status='estimated, filtered DSM, no surveyed road heights')
print(log)
(root/'reports/terrain.json').write_text(json.dumps(log,indent=2),'utf8')
