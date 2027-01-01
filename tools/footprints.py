"""Independent plan comparison. No ML roof geometry is used to alter OSM walls."""
import json,csv,hashlib,gzip,datetime,re,collections
import numpy as np
import shapely as sh
from geo import root,area,xy,ll
pub=root/'public/data'
raw=root/'data/raw'
rep=root/'reports'
scope=area.buffer(30)
# Derive the quick prefilter from the local area. One hundredth of a degree
# of slack at the sides also includes buildings crossing the study boundary.
west,south,east,north=sh.transform(scope.envelope,ll,interleaved=False).bounds
extent=sh.box(west-.01,south-.01,east+.01,north+.01)
def spans(a,b):
    return re.compile(('(?:'+'|'.join(re.escape(f'{v/100:.2f}') for v in range(int(a*100)-1,int(b*100)+2))+')').encode())
lon_re=spans(west,east)
lat_re=spans(south,north)
src='https://bfppub.blob.core.windows.net/%24web/2026-11-12/dataset-links.csv'
log={'source':src,'license':'CDLA-Permissive-2.0','publication':'2026-11-12','imagery':'2014–2024 global range, date at site unknown','tiles':[]}
ms={}
for row in csv.DictReader((raw/'ml-index.csv').open(encoding='utf-8-sig')):
    key=row['QuadKey']
    if key not in ('120132323','120310101') or row['Location']!='Russia':continue
    f=raw/('ml-'+key+'.gz')
    meta={'url':row['Url'],'retrieved':datetime.datetime.fromtimestamp(f.stat().st_mtime,datetime.timezone.utc).isoformat(),'sha256':hashlib.sha256(f.read_bytes()).hexdigest()}
    log['tiles'].append(meta)
    with gzip.open(f) as stream:
        for i,line in enumerate(stream):
            if not lon_re.search(line) or not lat_re.search(line):continue
            g=sh.geometry.shape(json.loads(line)['geometry'])
            if not extent.intersects(g):continue
            geom=sh.make_valid(sh.transform(g,xy,interleaved=False))
            if scope.intersects(geom):ms[key+'-'+str(i+1)]=geom
buildings=json.loads((pub/'buildings.json').read_text('utf8'))['buildings']
groups=collections.defaultdict(list)
for b in buildings:
    groups[b['parent']].append(sh.make_valid(sh.Polygon(b['ring'],b['holes'])))
geom={k:sh.union_all(geoms) for k,geoms in groups.items()}
shapes=list(geom.values())
osm_index=sh.STRtree(shapes)
all_osm=sh.union_all(shapes)
index=sh.STRtree(list(ms.values()))
ids=list(ms)
rows=[]
for obj in csv.DictReader((rep/'buildings-register.csv').open(encoding='utf-8-sig'),delimiter=';'):
    if obj['zone']!='core':continue
    k=obj['id']
    g=geom.get(k,sh.Polygon())
    overlaps=[ids[j] for j in index.query(g,predicate='intersects')]
    best=0.;match=''
    for o in overlaps:
        score=ms[o].intersection(g).area/ms[o].union(g).area
        if score>best:match=o;best=score
    rows.append(dict(id=k,address=obj['address'],kind=obj['kind'],best_ml=match,iou=round(best,4),
        status='перекрытие ≥ 50%' if best>=.5 else 'слабое перекрытие' if best>0 else 'нет перекрытия'))
with (rep/'plan-match.csv').open('w',encoding='utf-8-sig',newline='') as stream:
    wr=csv.DictWriter(stream,fieldnames=list(rows[0]),delimiter=';');wr.writeheader();wr.writerows(rows)
unmatched=[]
x0,z0,x1,z1=scope.buffer(100).bounds
w,h=x1-x0,z1-z0+270
paths=[f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x0} {z0} {w} {h}"><rect x="{x0}" y="{z0}" width="{w}" height="{h}" fill="#14232c"/>']
for obj,col,sw in [(area,'#7ed4b5',2),(all_osm.intersection(scope),'#f9c55b',1.6),(sh.union_all(list(ms.values())).intersection(scope),'#72bffb',1.2)]:
    for p in sh.get_parts(obj):
        if p.geom_type!='Polygon':continue
        pts=' '.join(f'{x:.2f},{z:.2f}' for x,z in p.exterior.coords)
        paths.append(f'<polygon points="{pts}" stroke="{col}" stroke-width="{sw}" fill="none"/>')
for k,g in ms.items():
    if not area.intersects(g) or g.area<=10:continue
    neighbors=osm_index.query(g,predicate='intersects')
    covered=sh.union_all([g.intersection(shapes[i]) for i in neighbors]).area
    if covered/g.area<.1:
        for part in sh.get_parts(g):
            if part.geom_type!='Polygon':continue
            p=part.representative_point()
            unmatched.append(dict(id='ML-'+k,ring=np.round(part.exterior.coords,2).tolist(),p=[p.x,p.y],date='2026-11-12'))
            paths.append(f'<circle cx="{p.x}" cy="{p.y}" r="4" fill="#ff806f"/>')
paths.append(f'<g transform="translate({x0+108} {z1})" font-family="Segoe UI" font-size="38"><text y="0" fill="#f9c55b">OSM · секции модели 26.12.2026</text><text y="60" fill="#72bffb">Microsoft · автоматическое выделение зданий</text><text y="120" fill="#ff806f">Сверить на месте · пересечение менее 10%</text><text y="205" fill="#e4ecef">© OpenStreetMap contributors · ODbL 1.0   /   Microsoft Global ML Building Footprints · CDLA-Permissive-2.0</text></g></svg>')
(rep/'plan-match.svg').write_text(''.join(paths),'utf8')
log.update(total=len(rows),independent_shapes=sum(1 for g in ms.values() if g.intersects(area)),summary=collections.Counter(r['status'] for r in rows),unmatched=len(unmatched))
(rep/'plan-match.json').write_text(json.dumps(log,ensure_ascii=False,indent=2),'utf8')
(pub/'check.json').write_text(json.dumps(dict(missing=unmatched,overlap={r['id']:r['iou'] for r in rows}),separators=(',',':')),'utf8')
print(log['summary'],log['independent_shapes'],log['unmatched'])
