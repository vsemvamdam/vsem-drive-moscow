"""Register a hand-drawn outline to OSM streets. Only the ink and transform are retained."""
from geo import root,xy,ll
from shapely.geometry import shape,Polygon,mapping
from pyproj import Transformer
import shapely as sh
import numpy as np
import json,sys
from scipy import ndimage as nd
from scipy.optimize import minimize
folder=root/'data/area'
def load(file):return json.loads(file.read_text('utf8'))
def save(file,x):file.write_text(json.dumps(x,ensure_ascii=False,indent=2)+'\n','utf8')
proj=Transformer.from_crs(4326,3395,always_xy=True)
trace=folder/'district-trace.json'
if len(sys.argv)>1:
    from PIL import Image
    from rasterio.features import shapes
    img=np.asarray(Image.open(sys.argv[1]).convert('RGB'))
    assert img.shape[:2]==(1916,3191)
    r,g,b=img.transpose(2,0,1)
    labels,_=nd.label((r>220)&(g<40)&(b<40),np.ones((3,3)))
    red=labels==np.argmax(np.bincount(labels.ravel())[1:])+1
    solid=nd.binary_fill_holes(red)
    print('pixels',red.sum(),solid.sum())
    assert solid.sum()>680000
    poly=max((shape(g) for g,v in shapes(solid.astype('uint8'),mask=solid)),key=lambda g:g.area)
    width=red.sum()/poly.simplify(1.).length
    ring=poly.buffer(-width*.5).simplify(1.12)
    db=load(root/'data/raw/osm.json')['elements']
    nodes={e['id']:e for e in db if e['type']=='node'}
    ref=np.array(proj.transform(37.4543115,55.7891179))
    pts=[]
    for e in db:
        tags=e.get('tags',{})
        if e['type']!='way' or not tags.get('name') or tags.get('highway') not in ('primary','secondary','tertiary','residential','unclassified','trunk'):continue
        u=np.array([proj.transform(nodes[n]['lon'],nodes[n]['lat']) for n in e['nodes']])
        line=sh.LineString((u-ref)*[1,-1])
        if line.length>0:pts.extend(sh.get_coordinates(sh.line_interpolate_point(line,np.arange(0,line.length,15))))
    x,y=np.array(pts).T
    keep=(abs(x-2200)<4600)&(abs(y)<4650)
    x,y=x[keep],y[keep]
    # Fit a single scale and translation. Use broad then narrow kernels to tolerate
    # labels, occluded roads, and the cartographic merging of divided roadways.
    roads=((abs(r.astype(int)-201)<=4)&(abs(g.astype(int)-207)<=4)&(abs(b.astype(int)-219)<=4))|((abs(r.astype(int)-173)<=4)&(abs(g.astype(int)-182)<=4)&(abs(b.astype(int)-199)<=4))
    def fit(valid):
        k=np.array([138,1218,1203])
        a=x[valid]*.001;b=y[valid]*.001
        for sigma in [10,4,1.45]:
            raster=nd.gaussian_filter(roads.astype(float),sigma)
            def score(p):
                return -nd.map_coordinates(raster,[b*p[0]+p[2]-.5,a*p[0]+p[1]-.5],order=1).mean()
            k=minimize(score,k,method='Powell',bounds=((132,147),(1198,1235),(1183,1223)),options={'xtol':.0003}).x
        return k
    full=fit(np.ones(len(x),bool))
    scale=full[0]/1000.
    residuals=[]
    for mask in [x<2400,x>=2400,y<0,y>=0]:
        part=fit(mask)
        diff=np.hypot((part[0]-full[0])*x[mask]*.001+part[1]-full[1],(part[0]-full[0])*y[mask]*.001+part[2]-full[2])
        residuals.append(dict(samples=int(mask.sum()),median_shift_px=round(float(np.median(diff)),3)))
    print(full,residuals)
    save(trace,dict(size=[3191,1916],ink_width=float(width),ring=np.round(ring.exterior.coords,3).tolist(),reference=ref.tolist(),px_origin=full[1:].tolist(),scale=scale,street_samples=len(x),regional_fits=residuals))
t=load(trace)
a=(np.array(t['ring'])-t['px_origin'])/[t['scale'],-t['scale']]+t['reference']
lon,lat=proj.transform(*a.T,direction='INVERSE')
new=Polygon(np.round(np.c_[lon,lat],8))
south=load(folder/'south.geojson')
old=shape(south['geometry']).union(shape(load(folder/'north.geojson')['geometry']))
union=old.union(new)
assert new.is_valid and union.is_valid and union.geom_type=='Polygon' and not union.interiors
def metric(g):return sh.transform(g,xy,interleaved=False)
for name,geom,source in [('district',new,'Red outline 3191x1916'),('user-aoi',union,'Union of south, north and district')]:
    save(folder/(name+'.geojson'),dict(type='Feature',properties=dict(south['properties'],source=source),bbox=geom.bounds,geometry=mapping(geom)))
report=dict(size=t['size'],projection='EPSG:3395',ground_m_per_pixel=float(np.cos(np.deg2rad(55.79))/t['scale']),samples=t['street_samples'],regional_fits=t['regional_fits'],old_m2=metric(old).area,outline_m2=metric(new).area,union_m2=metric(union).area,added_m2=metric(union).area-metric(old).area,union_xz=metric(union).bounds,bbox=union.bounds,valid=union.is_valid,retained=old.difference(union).area<1e-14 and new.difference(union).area<1e-14,holes=len(union.interiors))
print(report)
assert report['retained']
save(root/'reports/district.json',report)
