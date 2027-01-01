"""Coverage by 100 m cells and a map of sampled crowns across the district."""
from green import *
from geo import ll
from shapely.ops import transform
from pyproj import Transformer
import xml.etree.ElementTree as ET

def coverage(data):
    # Clip each source image footprint in WGS84 before projecting long edges.
    ll_area=transform(ll,area)
    def project(lon,lat):
        x,y=forward.transform(lon,lat)
        return x,-np.array(y)
    forward=Transformer.from_crs('EPSG:4326',local,always_xy=True)
    scenes={}
    for tile in ('1203101010','1201323232'):
        for item in load(raw/f'green-{tile}.geojson')['features']:
            geom=sh.make_valid(sh.geometry.shape(item['geometry']))
            clipped=geom.intersection(ll_area)
            if clipped.area>0:
                day=item['properties']['acq_date']
                scenes.setdefault(day,[]).append(transform(project,clipped))
    foot={day:sh.union_all(geoms) for day,geoms in scenes.items()}
    assert area.difference(sh.union_all(list(foot.values()))).area<1
    st=data['greenStats']
    zones=st['zones']
    x0,z0,x1,z1=area.bounds
    left,top=100*math.floor(x0/100),100*math.floor(z0/100)
    right,bottom=100*math.ceil(x1/100),100*math.ceil(z1/100)
    by_cell={}
    for t in data['trees']:
        if t['zone']=='core':
            x,z=t['p']
            by_cell.setdefault((math.floor(x/100),math.floor(z/100)),[]).append(t)
    cells=[]
    for x in range(left,right,100):
        for z in range(top,bottom,100):
            g=area.intersection(sh.box(x,z,x+100,z+100))
            if g.area<.0001:continue
            i,j=x//100,z//100
            hits=by_cell.get((i,j),[])
            cells.append(dict(i=i,j=j,m2=round(g.area,4),osm=sum(not t['estimated'] for t in hits),
                peaks=sum(t['estimated'] for t in hits),canopy={d:round(s.intersection(g).area,2) for d,s in foot.items() if s.intersects(g)},stems2026=None))
    assert abs(sum(c['m2'] for c in cells)-area.area)<.1
    assert sum(c['osm']+c['peaks'] for c in cells)==zones['combined']['all']
    save(rep/'green-cells.json',cells)
    print('coverage', len(cells), 'cells')

    def path(points):
        return 'M'+' L'.join(f'{x:.1f} {z:.1f}' for x,z in points)
    def poly(d):
        return path(d['ring'])+'Z'+''.join(path(h)+'Z' for h in d['holes'])
    def text(x,y,txt,size=30,color='#c2d6d7'):
        return f'<text x="{x}" y="{y}" font-size="{size}" fill="{color}">{txt}</text>'
    shape=path(area.exterior.coords)+'Z'
    view=f'{left-65} {top-175} {right-left+1040} {bottom-top+345}'
    out=[f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{view}" font-family="Segoe UI,Arial,sans-serif"><rect x="{left-65}" y="{top-175}" width="{right-left+1040}" height="{bottom-top+345}" fill="#101d29"/>',
        text(left,top-73,'Москва · от Щукина и Карамышевской набережной до Ходынки и Беговой',59,'#f5f9fb'),
        text(left,top-17,'Оценка по высотам крон 2019 года и карте на 26 декабря 2026 года',31),
        f'<defs><clipPath id="area"><path d="{shape}"/></clipPath></defs>',
        '<g clip-path="url(#area)" fill-rule="evenodd">',f'<path d="{shape}" fill="#20363f"/>']
    for g in load(dest/'terrain.json')['water']:out.append(f'<path d="{poly(g)}" fill="#1b5073"/>')
    for g in data['woods']:out.append(f'<path d="{poly(g)}" fill="#295443"/>')
    for g in load(dest/'buildings.json')['buildings']:out.append(f'<path d="{poly(g)}" fill="#576976"/>')
    for g in load(dest/'roads.json')['roads']:out.append(f'<path d="{path(g["pts"])}" fill="none" stroke="#879a9c" stroke-width="{g["width"]}" stroke-linecap="round"/>')
    for x in range(left,right,100):out.append(f'<path d="M{x} {top}v{bottom-top}" stroke="#ffffff" opacity=".13"/>')
    for z in range(top,bottom,100):out.append(f'<path d="M{left} {z}h{right-left}" stroke="#ffffff" opacity=".13"/>')
    for g in data['rows']:out.append(f'<path d="{path(g["pts"])}" stroke="#e3a95c" stroke-width="4" fill="none"/>')
    for g in data['hedges']:out.append(f'<path d="{path(g["pts"])}" stroke="#8cce63" stroke-width="5" fill="none"/>')
    for r,c,x,z,reason in load(rep/'green-excluded.json')['candidates']:
        out.append(f'<path d="M{x-2} {z-2}l4 4m0 -4l-4 4" stroke="#eb8b76" fill="none"><title>{reason}</title></path>')
    for t in data['trees']:
        x,z=t['p']
        if t['zone']!='core':continue
        color='#93da95' if t['date']=='2019-05-16' else '#7eddf0'
        if t['estimated']:out.append(f'<circle cx="{x}" cy="{z}" r="2.6" fill="{color}"><title>{t["id"]}, {t["date"]}, {t["height"]} м</title></circle>')
        elif any(t['id']==c[0] and c[1]=='building' for c in st['conflicts']):
            out.append(f'<circle cx="{x}" cy="{z}" r="6" fill="#ff8622" stroke="#fef5df" stroke-width="2"><title>{t["id"]} · проверить положение стройки и дерева</title></circle>')
        else:out.append(f'<circle cx="{x}" cy="{z}" r="5" fill="#ffd25c" stroke="#001924" stroke-width="1.5"><title>{t["id"]}</title></circle>')
    out.extend(['</g>',f'<path d="{shape}" fill="none" stroke="#add5d6" stroke-width="1.6"/>'])
    for g in [original,north_area(),district_area()]:out.append(f'<path d="{path(g.exterior.coords)}Z" fill="none" stroke="#dce2f3" stroke-width="1.6" stroke-dasharray="9 9"/>')
    counts=zones['combined']['acquisitions']
    legend=[
        (f"Сводка  ·  {area.area/1e6:.3f} км²".replace('.',','),'#f5fafc'),
        (f"●  {st['osm_points_core']} точек деревьев OSM",'#ffd25c'),
        (f"●  {counts['2019-05-16']} оценки по кронам 16.05.2019",'#93da95'),
        (f"●  {counts['2019-06-04']} оценки по кронам 04.06.2019",'#7eddf0'),
        ('×   Исключённые кандидаты','#eb8b76'),
        ('▬  Линейный ряд без отдельных стволов','#e3a95c'),
        ('▩   Древесный покров по OSM','#73ad91'),
        ('',''),('Точки внутри контуров','#f5fafc'),
        (f"В прежней границе    {zones['prior_district']['all']}",'#c2d6d7'),
        (f"В расширении    {zones['east']['all']}",'#c2d6d7'),
        ('●  Проверить контур стройки','#ff8622'),
        (f"Всего без повторов    {zones['combined']['all']}",'#c2d6d7'),
        ('',''),('Границы проверки','#f5fafc'),
        (f"Изгороди OSM   {st['hedge_m']} м",'#c2d6d7'),
        ('Лесная маска пуста. Сетка 100 м.','#c2d6d7'),
        ('Местоположения стволов по кронам','#c2d6d7'),
        ('приблизительны. Наземной сверки с','#c2d6d7'),
        ('состоянием на 2026 год нет.','#c2d6d7')]
    for j,(title,color) in enumerate(legend):
        if title:out.append(text(right+45,top+135+j*65,title,43 if j in (0,8,14) else 33,color))
    out.extend([text(left,bottom+52,'© OpenStreetMap contributors · ODbL 1.0 · База 26.12.2026'),text(left,bottom+106,'WRI / Meta CHMv2 · CC BY 4.0 · Vantor · Отбор локальных максимумов высот по съёмке 2019 года'),'</svg>'])
    xml=''.join(out)
    ET.fromstring(xml)
    (rep/'green-coverage.svg').write_text(xml,'utf8')
