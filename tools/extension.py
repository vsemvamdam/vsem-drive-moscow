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
trace=folder/'extension-trace.json'
if len(sys.argv)>1:
    from PIL import Image
    from rasterio.features import shapes
    img=np.asarray(Image.open(sys.argv[1]).convert('RGB'))
    assert img.shape[:2]==(1829,3179)
    r,g,b=img.transpose(2,0,1)
    labels,_=nd.label((r>220)&(g<40)&(b<40),np.ones((3,3)))
    red=labels==np.argmax(np.bincount(labels.ravel())[1:])+1
    # The leftmost southern bend remains fully visible. Only the Zvenigorodskoe
    # to Begovaya section exits the screenshot. Close it just four pixels below
    # the image, continuing each visible tangent to meet the short closing line.
    left,right=np.split(np.flatnonzero(red[-1]),[np.argmax(np.diff(np.flatnonzero(red[-1])))+1])
    assert 1900<left.mean()<1930 and 2090<right.mean()<2100
    red=np.pad(red,((0,4),(0,0)))
    for i in range(1,5):
        x=int(left.mean()+4*i)
        y=int(right.mean()-.7*i)
        red[1828+i,x-6:x+7]=True
        red[1828+i,y-2:y+4]=True
    red[-1,x:y]=True
    solid=nd.binary_fill_holes(red)
    print('pixels',red.sum(),solid.sum())
    assert solid.sum()>2450000
    poly=max((shape(g) for g,v in shapes(solid.astype('uint8'),mask=solid)),key=lambda g:g.area)
    width=red.sum()/poly.simplify(1.).length
    # The two crossing pen tips can leave a tiny detached island after shrinking the stroke.
    ring=max(sh.get_parts(poly.buffer(-width*.5)),key=lambda p:p.area).simplify(1.12)
    assert ring.area>2400000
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
    keep=(abs(x-5700)<8150)&(abs(y+800)<4850)
    x,y=x[keep],y[keep]
    # Fit a single scale and translation. Use broad then narrow kernels to tolerate
    # labels, occluded roads, and the cartographic merging of divided roadways.
    roads=((abs(r.astype(int)-201)<=4)&(abs(g.astype(int)-207)<=4)&(abs(b.astype(int)-219)<=4))|((abs(r.astype(int)-173)<=4)&(abs(g.astype(int)-182)<=4)&(abs(b.astype(int)-199)<=4))
    rasters=[nd.gaussian_filter(roads.astype(np.float32),sigma) for sigma in [10,4,1.45]]
    def fit(valid):
        k=np.array([173.1,479,1078])
        a=x[valid]*.001;b=y[valid]*.001
        for raster in rasters:
            def score(p):
                return -nd.map_coordinates(raster,[b*p[0]+p[2]-.5,a*p[0]+p[1]-.5],order=1).mean()
            k=minimize(score,k,method='Powell',bounds=((169,178),(464,495),(1060,1094)),options={'xtol':.0003}).x
        return k
    full=fit(np.ones(len(x),bool))
    scale=full[0]/1000.
    residuals=[]
    for mask in [x<5700,x>=5700,y<0,y>=0]:
        part=fit(mask)
        diff=np.hypot((part[0]-full[0])*x[mask]*.001+part[1]-full[1],(part[0]-full[0])*y[mask]*.001+part[2]-full[2])
        residuals.append(dict(samples=int(mask.sum()),median_shift_px=round(float(np.median(diff)),3)))
    print(full,residuals)
    save(trace,dict(size=[3179,1829],ink_width=float(width),ring=np.round(ring.exterior.coords,3).tolist(),reference=ref.tolist(),px_origin=full[1:].tolist(),scale=scale,street_samples=len(x),regional_fits=residuals))
t=load(trace)
a=(np.array(t['ring'])-t['px_origin'])/[t['scale'],-t['scale']]+t['reference']
lon,lat=proj.transform(*a.T,direction='INVERSE')
new=Polygon(np.round(np.c_[lon,lat],8))
south=load(folder/'south.geojson')
old=sh.union_all([shape(load(folder/(name+'.geojson'))['geometry']) for name in ('south','north','district')])
merged=old.union(new)
# Fill any enclosed slivers between overlapping strokes.
union=Polygon(merged.exterior)
assert new.is_valid and union.is_valid and union.geom_type=='Polygon' and not union.interiors
def metric(g):return sh.transform(g,xy,interleaved=False)
for name,geom,source in [('extension',new,'Red outline 3179x1829, short closure at the south edge'),('user-aoi',union,'Union of south, north, district and extension')]:
    save(folder/(name+'.geojson'),dict(type='Feature',properties=dict(south['properties'],source=source),bbox=geom.bounds,geometry=mapping(geom)))
report=dict(closure="Southern edge cut between pixels 1916 and 2097. Endpoints extended by four rows and joined with a straight line.",filled_gaps_m2=metric(union).area-metric(merged).area,size=t['size'],projection='EPSG:3395',ground_m_per_pixel=float(np.cos(np.deg2rad(55.79))/t['scale']),samples=t['street_samples'],regional_fits=t['regional_fits'],old_m2=metric(old).area,outline_m2=metric(new).area,union_m2=metric(union).area,added_m2=metric(union).area-metric(old).area,union_xz=metric(union).bounds,bbox=union.bounds,valid=union.is_valid,retained=old.difference(union).area<1e-14 and new.difference(union).area<1e-14,holes=len(union.interiors))
print(report)
assert report['retained']
save(root/'reports/extension.json',report)
