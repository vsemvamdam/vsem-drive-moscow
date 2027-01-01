"""Register the user-drawn boundary in EPSG:3395, then reuse the game's AEQD.
Usage: python tools/north.py [path-to-screenshot.png]. The screenshot is optional
after the first run. The stored trace contains the user's ink coordinates only.
"""
from geo import xy,ll,root
import numpy as np
from scipy import ndimage as nd
from scipy.optimize import least_squares
from shapely.geometry import shape, Polygon, mapping
import shapely
def transform(fn,g):
    return shapely.transform(g,fn,interleaved=False)
from pyproj import Transformer
import json,sys
folder=root/'data/area'
def save(path,data):
    path.write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n',encoding='utf8')
def read(path):
    return json.loads(path.read_text('utf8'))

# OSM node ID, longitude, latitude, hand-picked x,y in the 3204 x 1834 image.
# OSM coordinates from the cached Moscow BBBike extract (ODbL).
controls=[
 (1215762062,37.4475379,55.7891214,666,881),  # Кобзона / Паршина
 (266299365,37.4482697,55.7890761,693,884), # Новикова-Прибоя / Паршина
 (266299037,37.4543115,55.7891179,913,884), # Живописная / Паршина
 (251301804,37.4545483,55.7918138,918,709), # Живописная / Берзарина
 (251471488,37.4658894,55.7894635,1332,858), # Глаголева / Паршина
 (251471363,37.463973,55.7855389,1262,1109), # Тухачевского / Глаголева
 (251299874,37.4787573,55.7889593,1796,896), # Берзарина / Расплетина
 (303510398,37.4832521,55.793104,1962,628), # Соколовского / Расплетина
 (251300085,37.4832525,55.7918937,1962,705), # Вершинина / Расплетина
 (251300083,37.4810693,55.7903617,1881,802), # Ротмистрова / Расплетина
 (251650471,37.4659136,55.7960683,1333,436), # Максимова / Рогова
 (251301783,37.4534155,55.7960893,878,436), # Живописная / Рогова
 (253313949,37.4716172,55.7843325,1539,1187), # Карбышева запад / Тухачевского
 (253314004,37.4728643,55.7841279,1585,1203), # Карбышева восток / Тухачевского
 (367829875,37.4813297,55.7829531,1891,1277), # Народного Ополчения / Тухачевского
 (251300662,37.4809432,55.7827028,1876,1295),
 (251301831,37.4544964,55.7790639,917,1528), # Живописная / Жукова
 (302718403,37.4602009,55.778141,1127,1586), # Глаголева / Жукова
 (303947406,37.4692232,55.7766988,1455,1679), # Карбышева / Жукова
 (303947407,37.4679066,55.7769095,1407,1663),
 (268825938,37.4489425,55.7796436,718,1495)] # Новикова-Прибоя / Жукова
proj=Transformer.from_crs(4326,3395,always_xy=True)
p=np.array([r[3:] for r in controls])
u=np.array([proj.transform(*r[1:3]) for r in controls])*[1,-1]
center=u.mean(0)
def residual(a):
    return (p-(u-center)*a[0]-a[1:]).ravel()
fit=least_squares(residual,[.325,*p.mean(0)],loss='soft_l1',f_scale=1.5)
scale=fit.x[0]; offset=fit.x[1:]-center*scale
error=np.linalg.norm(residual(fit.x).reshape((-1,2)),axis=1)
mpp=float(np.cos(np.deg2rad(55.786))/scale)
trace=folder/'north-trace.json'
if len(sys.argv)>1:
    from PIL import Image
    from rasterio.features import shapes
    a=np.asarray(Image.open(sys.argv[1]).convert('RGB'))
    assert a.shape[:2]==(1834,3204)
    r,g,b=a.transpose(2,0,1)
    l,num=nd.label((r>220)&(g<40)&(b<40),np.ones((3,3)))
    red=l==np.argmax(np.bincount(l.ravel())[1:])+1
    interior=nd.binary_fill_holes(red)
    assert interior.sum()>1e6
    poly=max((shape(g) for g,v in shapes(interior.astype('uint8'),mask=interior)),key=lambda g:g.area)
    # Half stroke correction and sub-ink-width simplification.
    width=red.sum()/poly.simplify(1.).length
    ring=poly.buffer(-width*.5).simplify(1.85)
    save(trace,dict(width_px=width,ring=np.round(ring.exterior.coords,3).tolist()))
ink=read(trace)
east,south=((np.asarray(ink['ring'])-offset)/scale).T
lon,lat=proj.transform(east,-south,direction='INVERSE')
new=Polygon(np.round(np.c_[lon,lat],8))
olddata=read(folder/'south.geojson')
old=shape(olddata['geometry'])
old_m=transform(xy,old); new_m=transform(xy,new)
merged=old.union(new)
print('m/px',mpp,'rms',np.sqrt((error**2).mean()),'max',error.max(),'stroke',ink['width_px'])
print('N',new.bounds,new_m.bounds,new_m.area)
print('S',old.bounds,old_m.bounds,old_m.area)
print('touch',new_m.intersection(old_m).area,merged.geom_type)
assert merged.is_valid and merged.geom_type=='Polygon' and not merged.interiors
merged_m=transform(xy,merged)
for file,geom,source in [('north',new,'Red outline on 3204x1834 user screenshot'),('user-aoi',merged,'Union of south.geojson and north.geojson')]:
    props=dict(olddata['properties'],source=source)
    save(folder/(file+'.geojson'),dict(type='Feature',properties=props,bbox=geom.bounds,geometry=mapping(geom)))
save(root/'reports/georeference.json',dict(
    size_px=[3204,1834],projection='EPSG:3395 (east, -north) to image (x,y)',
    fit='isotropic scale and translation, robust soft L1 with f_scale 1.5 px',
    pixels_per_projected_metre=scale,offset_px=offset.tolist(),ground_metres_per_px_approx=mpp,
    rms_px=float(np.sqrt((error**2).mean())),rms_ground_m_approx=float(np.sqrt((error**2).mean())*mpp),
    max_px=float(error.max()),ink_width_px=ink['width_px'],
    control_points=[dict(node=r[0],wgs84=r[1:3],pixel=r[3:],error_px=round(float(e),3)) for r,e in zip(controls,error)],
    north_xz=new_m.bounds,south_xz=old_m.bounds,union_xz=merged_m.bounds,union_wgs84=merged.bounds,
    north_m2=new_m.area,south_m2=old_m.area,intersection_m2=new_m.intersection(old_m).area,
    union_m2=merged_m.area,merged_geometry=merged.geom_type,holes=len(merged.interiors)))
print('combined',merged.bounds,merged_m.bounds,'bbox300',transform(ll,merged_m.buffer(300)).bounds)
