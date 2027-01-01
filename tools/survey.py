"""Index confirmed street-side observations separately from geometric sightlines."""
import csv, json
from geo import root, xy
from urllib.parse import urlencode
data, reports = root / 'public/data', root / 'reports'
notes = json.loads((root/'data/area/survey-2026.json').read_text('utf8'))
assert notes['year'] == 2026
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
    assert v['id'] not in views and v['houses']
    views[v['id']]=locate(v)
    for key in v['houses']:
        assert key in records, key
        records[key]['seen'].append(v['id'])
for v in notes['unavailable']:
    assert v['latest']<notes['year']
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
with (reports/'survey.csv').open('w',encoding='utf-8-sig',newline='') as f:
    disputes={v['id']:v['reason'] for v in notes['disputed']}
    w=csv.writer(f,delimiter=';')
    w.writerow(['OSM','Адрес','Участки стен','С расчётным обзором','Сверка 2026','Наблюдения','Ссылки на точки наблюдения (проверьте год)','Расчётный ракурс (покрытие неизвестно)'])
    for key,r in records.items():
        possible,r['points']=r['points'],[]
        for _,v in sorted(possible,key=lambda p:-p[0]):
            if all(abs((v['yaw']-m['yaw']+180)%360-180)>48 for m in r['points']):
                r['points'].append(locate(v))
            if len(r['points'])>=4:break
        w.writerow([key,names[key],r['total'],r['open'],'Частично' if r['seen'] else 'Расхождение' if key in disputes else 'Нет подтверждения',
              ' / '.join(views[i]['houses'][key] for i in r['seen']) or disputes.get(key,''),
              ' '.join(link(views[i]) for i in r['seen']),link(r['points'][0]) if r['points'] else ''])
partial=sum(bool(r['seen']) for r in records.values())
stats=dict(year=notes['year'],buildings=len(records),views=len(views),partial=partial,full=0,
    unchecked=len(records)-partial,withoutPathView=sum(not r['open'] for r in records.values()),
    segments=sum(r['total'] for r in records.values()),withLineOfSight=sum(r['open'] for r in records.values()),
    disputed=notes['disputed'],unavailable=notes['unavailable'])
print(stats)
(reports/'survey.json').write_text(json.dumps(stats,indent=2)+'\n','utf8')
(data/'survey.json').write_text(json.dumps(dict(**notes,records=records,stats=stats),
    ensure_ascii=False,separators=(',',':')),'utf8')
