"""Index confirmed street-side observations separately from geometric sightlines."""
import csv, json, math, re
from geo import root, xy
from urllib.parse import urlencode
data, reports = root / 'public/data', root / 'reports'
area = root / 'data/area'
primary = area / 'survey-2026.json'
years = (2026, 2025)

def collect(sources):
    """Read the original survey once. Street supplements may contain fallback views."""
    notes = dict(year=years[0], views=[], disputed=[], unavailable=[])
    ids = set()
    for path in sources:
        survey = json.loads(path.read_text('utf-8-sig'))
        year = int(path.stem.rsplit('-', 1)[-1])
        if year not in years or survey.get('year') != year:
            raise ValueError(f'{path.name}: invalid survey year')
        for view in survey['views']:
            key = view['id']
            shot = view.setdefault('year', year)
            if not re.fullmatch(r'[a-zA-Z0-9_-]+', key) or key in ids:
                raise ValueError(f'{path.name}: invalid or duplicate view ID {key}')
            if shot not in years or not isinstance(shot, int):
                raise ValueError(f'{path.name}: invalid year for {key}')
            if not view['houses'] or not all(isinstance(v, str) and v.strip() for v in view['houses'].values()):
                raise ValueError(f'{path.name}: missing observations for {key}')
            if (not all(math.isfinite(view[k]) for k in ('lon', 'lat', 'yaw', 'pitch', 'fov'))
                    or not (-180 <= view['lon'] <= 180 and -90 <= view['lat'] <= 90
                            and -90 <= view['pitch'] <= 90 and 0 < view['fov'] <= 360)):
                raise ValueError(f'{path.name}: invalid camera for {key}')
            back = view.get('cameraBack', 0)
            if not isinstance(back, (int, float)) or not -10 <= back <= 35:
                raise ValueError(f'{path.name}: invalid camera distance for {key}')
            ids.add(key)
            notes['views'].append(view)
        for point in survey.get('unavailable', []):
            if not point['latest'] < year:
                raise ValueError(f'{path.name}: invalid last available year')
            point['year'] = year
            notes['unavailable'].append(point)
        for conflict in survey.get('disputed', []):
            conflict.setdefault('year', year)
            notes['disputed'].append(conflict)
    notes['views'].sort(key=lambda v: -v['year'])
    return notes

supplements = [p for year in years for p in sorted(area.glob(f'*-{year}.json')) if p != primary]
notes = collect([primary, *supplements])
buildings = json.loads((data/'buildings.json').read_text('utf8'))['buildings']
names = {b['parent']: b['address'] or b.get('name') or '' for b in buildings if b['zone']=='core'}
records = {k:dict(total=0,open=0,seen=[],points=[]) for k in sorted(names)}
def locate(v):
    v['p'] = [round(x,3) for x in xy(v['lon'],v['lat'])]
    return v
def link(v):
    return 'https://yandex.ru/maps/213/moscow/?'+urlencode(dict(l='stv,sta',z='17',**{
        'panorama[point]':f"{v['lon']},{v['lat']}", 'panorama[direction]':f"{v['yaw']},{v['pitch']}",
        'panorama[span]':f"{v['fov']},60", 'panorama[full]':'true'}))
views={}
for v in notes['views']:
    views[v['id']]=locate(v)
    for key in v['houses']:
        if key not in records:
            raise ValueError(f"{v['id']}: unknown building {key}")
        records[key]['seen'].append(v['id'])
for v in notes['unavailable']:
    locate(v)
with (reports/'buildings-facade-tasks.csv').open(encoding='utf-8-sig') as f:
    for row in csv.DictReader(f,delimiter=';'):
        r=records.get(row['parent'])
        if r is None: continue
        r['total']+=1
        if not row['fromLon']: continue
        r['open']+=1
        score=float(row['length'])+15*(row['entrance']=='True')
        r['points'].append((score,dict(lon=float(row['fromLon']),lat=float(row['fromLat']),
            yaw=float(row['azimuth']),pitch=8,fov=100)))
by_year = {}
for year in years:
    observed = [v for v in views.values() if v['year'] == year]
    if observed:
        by_year[year] = dict(views=len(observed), partial=len({k for v in observed for k in v['houses']}))
notes['years'] = sorted(by_year)
with (reports/'survey.csv').open('w',encoding='utf-8-sig',newline='') as f:
    disputes={v['id']:v['reason'] for v in notes['disputed']}
    w=csv.writer(f,delimiter=';')
    w.writerow(['OSM','Адрес','Участки стен','С расчётным обзором','Сверка','Наблюдения','Ссылки на точки наблюдения (проверьте год)','Расчётный ракурс (покрытие неизвестно)','Годы съёмки'])
    for key,r in records.items():
        possible,r['points']=r['points'],[]
        for _,v in sorted(possible,key=lambda p:-p[0]):
            if all(abs((v['yaw']-m['yaw']+180)%360-180)>48 for m in r['points']):
                r['points'].append(locate(v))
            if len(r['points'])>=4:break
        w.writerow([key,names[key],r['total'],r['open'],'Частично' if r['seen'] else 'Расхождение' if key in disputes else 'Нет подтверждения',
              ' / '.join(f"{views[i]['year']} · {views[i]['houses'][key]}" for i in r['seen']) or disputes.get(key,''),
              ' '.join(link(views[i]) for i in r['seen']),link(r['points'][0]) if r['points'] else '',
              ', '.join(map(str, sorted({views[i]['year'] for i in r['seen']})))])
partial=sum(bool(r['seen']) for r in records.values())
stats=dict(year=notes['year'],years=notes['years'],byYear=by_year,buildings=len(records),views=len(views),partial=partial,full=0,
    unchecked=len(records)-partial,withoutPathView=sum(not r['open'] for r in records.values()),
    segments=sum(r['total'] for r in records.values()),withLineOfSight=sum(r['open'] for r in records.values()),
    disputed=notes['disputed'],unavailable=notes['unavailable'])
print(stats)
(reports/'survey.json').write_text(json.dumps(stats,indent=2)+'\n','utf8')
(data/'survey.json').write_text(json.dumps(dict(**notes,records=records,stats=stats),
    ensure_ascii=False,separators=(',',':')),'utf8')
