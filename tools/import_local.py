"""Index observations in a private folder. Raw imagery and EXIF never enter dist."""
import argparse,hashlib,json,subprocess,re,datetime,shutil
from pathlib import Path
import numpy as np
import rasterio,laspy
from pyproj import Transformer
from PIL import Image
import shapely as sh
def transform(f,g):
    return sh.transform(g,f,interleaved=False)
from geo import root,xy,ll,local,area
def from_gps(file):
    def coord(seq,sign):return (float(seq[0])+float(seq[1])/60+float(seq[2])/3600)*(-1 if sign in ('W','S') else 1)
    if file.suffix.lower() in {'.mp4','.mov','.mkv','.webm','.avi'}:
        if not shutil.which('ffprobe'):return None
        proc=subprocess.run(['ffprobe','-v','error','-show_entries','format_tags','-of','json',str(file)],capture_output=True)
        tags=json.loads(proc.stdout or b'{}').get('format',{}).get('tags',{})
        for key,value in tags.items():
            if 'location' in key.lower():
                m=re.match(r'([+-][0-9.]+)([+-][0-9.]+)',value)
                if m:return float(m[2]),float(m[1])
        return None
    with Image.open(file) as im:
        gps=im.getexif().get_ifd(34853)
        if 2 in gps and 4 in gps:return coord(gps[4],gps[3]),coord(gps[2],gps[1])
def local_transform(crs):
    f=Transformer.from_crs(crs,local,always_xy=True)
    def project(x,y,z=None):
        a,b=f.transform(x,y)
        return a,-np.asarray(b)
    return project
def index(file,at=None,controls=None,crs=None):
    file=file.resolve(strict=True)
    with file.open('rb') as stream:sha=hashlib.file_digest(stream,'sha256').hexdigest()
    kind=file.suffix.lower()
    meta=dict(sha256=sha,source=str(file),kind=kind,imported=datetime.datetime.now(datetime.timezone.utc).isoformat(),status='awaiting review')
    affine=None
    if controls:
        gcps=json.loads(controls.read_text('utf8'))
        mat=np.array([[u,v,1] for u,v,lo,la in gcps])
        obs=np.array([xy(lo,la) for u,v,lo,la in gcps])
        co,res,rank,_=np.linalg.lstsq(mat,obs,rcond=None)
        if rank<3:raise ValueError('Нужно не менее трёх неколлинеарных пар точек')
        meta.update(affine=co.tolist(),fit_rmse_m=float(np.sqrt(np.mean(np.sum((mat@co-obs)**2,axis=1)))),controls=gcps)
        def affine(x,y,z=None):
            u,v=np.asarray(x),np.asarray(y)
            return u*co[0,0]+v*co[1,0]+co[2,0],u*co[0,1]+v*co[1,1]+co[2,1]
    geoms=[]
    if kind in {'.json','.geojson'}:
        obj=json.loads(file.read_text('utf-8-sig'))
        for feature in obj.get('features',[obj]):
            raw=feature.get('geometry',feature)
            if raw:geoms.append(transform(affine or local_transform(crs or 4326),sh.make_valid(sh.geometry.shape(raw))))
    elif kind in {'.tif','.tiff'}:
        with rasterio.open(file) as src:
            meta.update(crs=str(src.crs),size=[src.width,src.height],bands=src.count)
            if affine:geoms.append(transform(affine,sh.box(0,0,src.width,src.height)))
            elif src.crs or crs:geoms.append(transform(local_transform(crs or src.crs),sh.box(*src.bounds)))
    elif kind in {'.las','.laz'}:
        with laspy.open(file) as f:
            h=f.header
            ref=crs or h.parse_crs()
            meta.update(count=h.point_count,crs=str(ref),elevations=[float(h.mins[2]),float(h.maxs[2])])
            if ref or affine:geoms.append(transform(affine or local_transform(ref),sh.box(*h.mins[:2],*h.maxs[:2])))
    elif kind in {'.jpg','.jpeg','.png','.webp','.mp4','.mov','.mkv','.webm','.avi'}:
        coords=at or from_gps(file)
        if coords:geoms=[sh.Point(*xy(*coords))]
        elif controls:geoms=[sh.Point(*o) for o in obs]
    else:raise ValueError('Формат не поддерживается')
    if not geoms and at:geoms=[sh.Point(*xy(*at))]
    if not geoms:raise ValueError('Нет привязки. Задайте --at ДОЛГОТА ШИРОТА или --controls points.json')
    visible=sh.union_all(geoms).intersection(area.buffer(230))
    if visible.is_empty:raise ValueError('Нет пересечения с районом')
    meta['geometry']=sh.geometry.mapping(visible)
    return meta
if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('file',type=Path);p.add_argument('--at',type=float,nargs=2);p.add_argument('--controls',type=Path)
    p.add_argument('--crs');p.add_argument('--dry-run',action='store_true')
    a=p.parse_args();data=index(a.file,a.at,a.controls,a.crs)
    dest=root/'data/private';key=data['sha256'][:16]
    if not a.dry_run:
        dest.mkdir(exist_ok=True)
        (dest/(key+'.json')).write_text(json.dumps(data,ensure_ascii=False),'utf8')
        # Only an anonymous marker is served locally, on the verification map.
        markers=[]
        for item in dest.glob('*.json'):
            v=json.loads(item.read_text('utf8'))
            pt=sh.geometry.shape(v['geometry']).representative_point()
            markers.append(dict(id=item.stem,p=[pt.x,pt.y],kind=v['kind']))
        manual=root/'data/manual'
        manual.mkdir(exist_ok=True)
        edits=manual/'edits.json'
        obj=json.loads(edits.read_text('utf8')) if edits.exists() else {}
        obj['localObservationMarkers']=markers
        tmp=manual/'obs.tmp'
        tmp.write_text(json.dumps(obj,ensure_ascii=False,indent=2),'utf8')
        tmp.replace(edits)
    print(key,data['kind'],data['geometry']['type'],data['status'])
