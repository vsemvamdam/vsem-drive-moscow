"""Build the next rounds of street inspection from the local survey and footprints.

Only cameras are reused. No candidate changes a building's inspection status.
Run after survey.py, then survey-atlas.mjs. All distances are in the local
metric projection used in public/data/buildings.json.
"""
from collections import Counter, defaultdict
from urllib.parse import urlencode
import csv
import json
import math
import re

from shapely import LineString, Point, Polygon, STRtree

from geo import ll, root


def read(name):
    return json.loads((root / 'public/data' / (name + '.json')).read_text('utf8'))


def direction(p, q):
    return round(math.degrees(math.atan2(q[0] - p[0], p[1] - q[1])) % 360, 3)


def link(view):
    lon, lat = view['lon'], view['lat']
    return 'https://yandex.ru/maps/213/moscow/?' + urlencode({
        'l': 'stv,sta', 'z': 17, 'panorama[full]': 'true',
        'panorama[point]': f'{lon},{lat}',
        'panorama[direction]': f"{view['yaw']},{view['pitch']}",
        'panorama[span]': f"{view['fov']},60",
    })


def targets(parts, shops):
    # Each retail point is a projection, never evidence of a tenant.
    for part in parts:
        if part['base'] > 2.5:
            continue
        ring = part['ring']
        for i, a in enumerate(ring):
            b = ring[i-1]
            width = math.dist(a, b)
            if width < 1.4:
                continue
            dx, dz = (b[0]-a[0])/width, (b[1]-a[1])/width
            samples = [(width/2, '')] if width >= 2.8 else []
            samples.extend(shops.get((part['id'], i), []))
            if width >= 24:
                samples.extend([(width*.21, ''), (width*.79, '')])
            for u, label in samples:
                if 0 < u < width:
                    yield (a[0]+u*dx, a[1]+u*dz), (-dz, dx), width, label, part['id'], i


class CameraSearch:
    def __init__(self, parts, views):
        solids = [Polygon(b['ring'], b['holes']) for b in parts
                  if b['base'] <= 2.5 <= b['height']]
        self.walls = STRtree(solids)
        plants = [t for t in read('green')['trees'] if t['height'] >= 3.5]
        self.trunks = STRtree([Point(t['p']) for t in plants])
        self.radii = [min(1.9, float(t['crown']) * .52) for t in plants]
        best = {}
        for v in sorted(views, key=lambda v: (-v['year'], v['id'])):
            best.setdefault(tuple(v['p']), v)
        self.views = list(best.values())
        self.index = STRtree([Point(v['p']) for v in self.views])

    def options(self, samples):
        for q, normal, width, name, part, edge in samples:
            for i in self.index.query(Point(q), predicate='dwithin', distance=75):
                v = self.views[i]
                p = v['p']
                distance = math.dist(p, q)
                if distance < 5:
                    continue
                cosine = sum(n*(a-b) for n, a, b in zip(normal, p, q))/distance
                if cosine < .45:
                    continue
                # Stop just short of the wall. Keep other wings of the target
                # in the index so that they can hide a recessed facade.
                end = [b + (a-b)*.12/distance for a,b in zip(p,q)]
                sight = LineString([p, end])
                if self.walls.query(sight, predicate='intersects').size:
                    continue
                trees = sum(1 for j in self.trunks.query(sight, predicate='dwithin', distance=1.9)
                            if self.trunks.geometries[j].distance(sight) < self.radii[j])
                apparent = min(width, 12)*cosine/distance
                if apparent < .045:
                    continue
                score = min(apparent, .5)*cosine / (1 + trees*.9)
                camera = dict(v, yaw=direction(p, q), fov=106, pitch=4 if name else 9)
                key = (v['year'], bool(name), score, -distance, v['id'], part, edge)
                yield key, camera, name, part, edge, distance, trees


def principal_axis(group):
    # Keep each street on one team, proceeding along the street where possible.
    x,z = [sum(q['p'][i] for q in group)/len(group) for i in range(2)]
    a = sum((q['p'][0]-x)**2-(q['p'][1]-z)**2 for q in group)
    b = sum(2*(q['p'][0]-x)*(q['p'][1]-z) for q in group)
    phi = math.atan2(b,a)/2
    return math.cos(phi), math.sin(phi)


def safe(value):
    if isinstance(value, str) and value.lstrip().startswith(('=', '-', '+', '@')):
        return "'" + value
    return value


def main():
    base = root / 'reports'
    html = (base/'survey-atlas.html').read_text('utf8')
    atlas = json.loads(re.search(r'<script type="application/json" id="data">(.*?)</script>', html)[1])
    survey = read('survey')
    todo = {k for k,r in survey['records'].items() if not r['seen']}
    assert todo == {r['id'] for r in atlas['rows'] if not r['seen']}
    conflicts = {d['id'] for d in atlas['disputed']}
    parts = read('buildings')['buildings']
    buildings = defaultdict(list)
    for b in parts:
        buildings[b['parent']].append(b)
    retail = defaultdict(list)
    for s in read('retail'):
        retail[s['building'], s['edge']].append((s['u'], s['name']))
    roads = [r for r in read('roads')['roads'] if r.get('name') and r['drive']
             and not r.get('tunnel') and len(r['pts']) >= 2]
    road_index = STRtree([LineString(r['pts']) for r in roads])
    search = CameraSearch(parts, survey['views'])
    # A map marker or a view of a neighbouring building is insufficient.
    cameras = {v['id']: tuple(v['p']) for v in survey['views']}
    rejected = defaultdict(dict)
    for item in json.loads((root/'data/area/survey-obstructions.json').read_text('utf8')):
        rejected[item['building']][cameras[item['camera']]] = item['reason']
    groups = defaultdict(list)
    for r in atlas['rows']:
        k, address = r['id'], r['address']
        if k not in todo:
            continue
        p = buildings[k][0]['origin']
        assigned = ',' in address
        street = address.split(',')[0] if assigned else roads[road_index.nearest(Point(p))]['name']
        shops = ', '.join(dict.fromkeys(s['name'] for s in r.get('shops', [])))
        points = r['points']
        fallback = link(points[0]) if points else 'https://yandex.ru/maps/213/moscow/?' + urlencode({
            'z':18, 'll':','.join(f'{v:.7f}' for v in ll(*p))})
        state = 'Расхождение' if k in conflicts else 'Нет подтверждения'
        info = ['']*8
        skip = rejected.get(k, {})
        options = search.options(targets(buildings[k], retail))
        candidate = max((c for c in options if tuple(c[1]['p']) not in skip),
                        key=lambda c:c[0], default=None)
        if candidate:
            _, cam, name, part, edge, distance, trees = candidate
            info = [cam['year'], cam['id'], part, edge, name, round(distance, 1), trees, link(cam)]
        groups[street].append(dict(p=p, shops=bool(shops), preferred=info[0] or 0, count=len(points),
            data=[street, 'Из адреса' if assigned else 'Ближайшая к объекту', k, address, shops,
                  state, len(points), fallback, *info, ' '.join(skip.values())]))

    def priority(street):
        return (-sum(q['shops'] for q in groups[street]), -len(groups[street]), street)

    out = []
    weights = [0]*4
    for street in sorted(groups, key=priority):
        lane = weights.index(min(weights))
        group = groups[street]
        dx, dz = principal_axis(group)
        group.sort(key=lambda q: (not q['shops'], -q['preferred'], not q['count'],
                                  q['p'][0]*dx + q['p'][1]*dz, q['data'][2]))
        for q in group:
            weights[lane] += 1 + q['count']*.45 + 3*q['shops']
            out.append([lane+1, *q['data']])
    out.sort(key=lambda r: (r[0], not r[5], -(r[9] or 0), not r[7]))
    assert len(out) == len(todo) and {r[3] for r in out} == todo
    header = ['Группа', 'Улица для поиска', 'Привязка улицы', 'OSM', 'Адрес или название из реестра',
              'Возможные витрины по OSM', 'Статус', 'Расчётные ракурсы', 'Ракурс с дорожки или карта',
              'Год соседнего кадра', 'Исходная точка', 'Секция', 'Грань', 'Предполагаемая витрина',
              'До стены, м', 'Возможные помехи от деревьев', 'Новый ракурс для проверки в Яндекс Картах',
              'Почему пропущен предыдущий ракурс']
    version = json.loads((root/'package.json').read_text('utf8'))['version'].rsplit('.',1)[0]
    filename = base / f'queue-{version}.csv'
    with filename.open('w', newline='', encoding='utf-8-sig') as f:
        writer = csv.writer(f, delimiter=';')
        writer.writerow(header)
        for row in out:
            writer.writerow(list(map(safe, row)))
    print(len(groups), 'streets,', len(out), 'objects', Counter(r[0] for r in out))
    print('Nearby cameras', Counter(r[9] for r in out), 'shop views', Counter(r[9] for r in out if r[13]))


if __name__ == '__main__':
    main()
