"""Independent plan comparison. No ML roof geometry is used to alter OSM walls."""
import json,csv,hashlib,gzip,datetime,re,collections
import numpy as np
import shapely as sh
from geo import root,area,xy
pub=root/'public/data'
raw=root/'data/raw'
rep=root/'reports'
scope=area.buffer(30)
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
            if not re.search(rb'37\.(?:4[3-9]|5[0-2])',line) or not re.search(rb'55\.(?:7[56789]|8[012])',line):continue
            g=sh.geometry.shape(json.loads(line)['geometry'])
            if not sh.box(37.43,55.75,37.53,55.83).intersects(g):continue
            geom=sh.make_valid(sh.transform(g,xy,interleaved=False))
            if scope.intersects(geom):ms[key+'-'+str(i+1)]=geom
buildings=json.loads((pub/'buildings.json').read_text('utf8'))['buildings']
groups=collections.defaultdict(list)
for b in buildings:
    groups[b['parent']].append(sh.make_valid(sh.Polygon(b['ring'],b['holes'])))
geom={k:sh.union_all(geoms) for k,geoms in groups.items()}
all_osm=sh.union_all(list(geom.values()))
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
paths=['<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1450 -4600 4540 5600"><rect x="-1450" y="-4600" width="4540" height="5600" fill="#14232c"/>']
for obj,col,sw in [(area,'#7ed4b5',2),(all_osm.intersection(scope),'#f9c55b',1.6),(sh.union_all(list(ms.values())).intersection(scope),'#72bffb',1.2)]:
    for p in sh.get_parts(obj):
        if p.geom_type!='Polygon':continue
        pts=' '.join(f'{x:.2f},{z:.2f}' for x,z in p.exterior.coords)
        paths.append(f'<polygon points="{pts}" stroke="{col}" stroke-width="{sw}" fill="none"/>')
for k,g in ms.items():
    if area.intersects(g) and g.area>10 and g.intersection(all_osm).area/g.area<.1:
        for part in sh.get_parts(g):
            if part.geom_type!='Polygon':continue
            p=part.representative_point()
            unmatched.append(dict(id='ML-'+k,ring=np.round(part.exterior.coords,2).tolist(),p=[p.x,p.y],date='2026-11-12'))
            paths.append(f'<circle cx="{p.x}" cy="{p.y}" r="4" fill="#ff806f"/>')
paths.append('<g font-family="Segoe UI" font-size="24"><text x="-1000" y="458" fill="#f9c55b">OSM · секции модели 26.12.2026</text><text x="-1000" y="495" fill="#72bffb">Microsoft · автоматическое выделение зданий</text><text x="-1000" y="532" fill="#ff806f">Сверить на месте · пересечение менее 10%</text><text x="-1000" y="700" fill="#e4ecef">© OpenStreetMap contributors · ODbL 1.0   /   Microsoft Global ML Building Footprints · CDLA-Permissive-2.0</text></g></svg>')
(rep/'plan-match.svg').write_text(''.join(paths),'utf8')
log.update(total=len(rows),independent_shapes=sum(1 for g in ms.values() if g.intersects(area)),summary=collections.Counter(r['status'] for r in rows),unmatched=len(unmatched))
(rep/'plan-match.json').write_text(json.dumps(log,ensure_ascii=False,indent=2),'utf8')
(pub/'check.json').write_text(json.dumps(dict(missing=unmatched,overlap={r['id']:r['iou'] for r in rows}),separators=(',',':')),'utf8')
print(log['summary'],log['independent_shapes'],log['unmatched'])
