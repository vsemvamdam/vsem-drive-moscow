"""Crop only the two WRI/Meta CHMv2 tiles needed for the AOI, preserving metadata."""
from geo import root,aoi,area,ll
import rasterio as rio
from rasterio.warp import transform_bounds
from rasterio.windows import Window,from_bounds
from shapely.geometry import shape
import shapely as sh
import hashlib,json,requests,datetime
folder=root/'data/raw'
bucket='https://dataforgood-fb-data.s3.amazonaws.com/forests/v2/global/dinov3_global_chm_v2_ml3'
a=shape(aoi['geometry'])
# Include the 205 m context band and enough padding for all convolution kernels.
points=[ll(x,z) for x,z in area.buffer(226).envelope.exterior.coords]
xs,ys=zip(*points)
# Stable tile windows for the embankment, Shchukino and Khodynka releases.
west,south,east,north=min(37.435,*xs),min(55.762,*ys),max(37.56,*xs),max(55.825,*ys)
bbox=west,south,east,north
print('Requested bounds',bbox,flush=True)

log=[]
for key in ('1203101010','1201323232'):
    url=f'{bucket}/chm/{key}.tif'
    metaurl=f'{bucket}/metadata/{key}.geojson'
    meta=folder/f'green-{key}.geojson'
    out=folder/f'green-{key}.tif'
    if not meta.is_file():
        r=requests.get(metaurl,timeout=30)
        r.raise_for_status()
        meta.write_bytes(r.content)
    dates=[]
    for item in json.loads(meta.read_text('utf8'))['features']:
        g=sh.make_valid(shape(item['geometry']))
        if g.intersects(a):
            dates.append(dict(date=item['properties']['acq_date'],fraction=g.intersection(a).area/a.area))
    print(key,dates,flush=True)
    usable=False
    if out.is_file():
        with rio.open(out) as src:
            w,s,e,n=transform_bounds(src.crs,'EPSG:4326',*src.bounds)
            usable=w<west+.00002 and e>east-.00002 and (s<south+.00002 if key=='1203101010' else n>north-.00002)
    if not usable:
        # Only fetch the range of TIFF blocks intersecting the study area.
        from PIL import Image
        import math
        tmp=folder/f'green-{key}.tiles.tmp'
        session=requests.Session()
        session.mount('https://',requests.adapters.HTTPAdapter(max_retries=3))
        def bytes_in(a,b):
            r=session.get(url,headers={'Range':f'bytes={a}-{b}'},timeout=60)
            r.raise_for_status()
            if r.status_code!=206 or len(r.content)!=b-a+1:raise IOError('No byte range support')
            return r.content
        tmp.write_bytes(bytes_in(0,262143))
        with rio.open(tmp) as tif:
            bounds=transform_bounds('EPSG:4326',tif.crs,*bbox)
            crop=from_bounds(*bounds,tif.transform).round_offsets().round_lengths().intersection(Window(0,0,tif.width,tif.height))
        Image.MAX_IMAGE_PIXELS=2**31
        with Image.open(tmp) as pic:
            assert pic.size==(32768,32768)
            tile,rows,offset,size=[pic.tag_v2[t] for t in (322,323,324,325)]
        with tmp.open('r+b') as out_file:
            for r in range(int(crop.row_off//rows),math.ceil((crop.row_off+crop.height)/rows)):
                i=r*(32768//tile)+int(crop.col_off//tile)
                j=r*(32768//tile)+math.ceil((crop.col_off+crop.width)/tile)-1
                out_file.seek(offset[i])
                out_file.write(bytes_in(offset[i],offset[j]+size[j]-1))
        with rio.open(tmp) as src:
            extent=transform_bounds('EPSG:4326',src.crs,*bbox)
            win=from_bounds(*extent,src.transform).round_offsets().round_lengths().intersection(Window(0,0,src.width,src.height))
            print('Download',src.width,src.height,src.bounds,src.crs,src.res,win,src.nodata,flush=True)
            data=src.read(1,window=win)
            with rio.open(out.with_suffix('.stage'),'w',driver='GTiff',width=int(win.width),height=int(win.height),count=1,dtype=data.dtype,crs=src.crs,transform=src.window_transform(win),nodata=src.nodata,compress='deflate') as dst:
                dst.write(data,1)
        out.with_suffix('.stage').replace(out)
        tmp.unlink()
    with rio.open(out) as src:
        arr=src.read(1)
        print(src.bounds,arr.shape,arr.min(),arr.max(),arr.mean(),flush=True)
    log.append(dict(source=url,requested_bbox=bbox,metadata=metaurl,access_utc=datetime.datetime.fromtimestamp(out.stat().st_mtime,datetime.timezone.utc).isoformat(),observations=dates,window_sha256=hashlib.sha256(out.read_bytes()).hexdigest(),metadata_sha256=hashlib.sha256(meta.read_bytes()).hexdigest(),license='https://creativecommons.org/licenses/by/4.0/',attribution='Meta and World Resources Institute (WRI) – 2026. Version 2 High Resolution Canopy Height Maps (CHMv2). Source imagery for CHM © 2016 Vantor. https://registry.opendata.aws/dataforgood-fb-forestsv2/'))
(root/'reports/green-source.json').write_text(json.dumps(log,indent=2,ensure_ascii=False),'utf8')
