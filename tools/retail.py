"""Approximate exterior storefronts from the same OpenStreetMap snapshot as the map.

Only the public trading name and category survive extraction. The facade and
display width are estimates for the optional street layer, not survey evidence.
"""
import json
import math
import re
from collections import Counter, defaultdict
from contextlib import chdir
from dataclasses import dataclass

import osmium
from shapely import Geometry, LineString, Point, Polygon, STRtree, make_valid, prepare, union_all
from shapely.ops import nearest_points

from geo import area, ll, root, xy

DATA = root / 'public/data'
KEYS = ('shop', 'amenity', 'craft')
AMENITIES = {
    'cafe', 'fast_food', 'restaurant', 'ice_cream', 'pub', 'bar', 'pharmacy',
    'veterinary_pharmacy', 'car_wash', 'bicycle_repair_station', 'car_rental',
    'internet_cafe', 'hookah_lounge', 'bank', 'bureau_de_change',
}
CRAFTS = {
    'electronics_repair', 'photographer', 'tailor', 'key_cutter', 'jeweller',
    'photographic_laboratory', 'dressmaker', 'shoemaker', 'watchmaker',
    'laundry', 'locksmith', 'bookbinder', 'clockmaker', 'upholsterer',
}
NO_SHOP = {'office', 'no', 'none', 'vacant', 'closed', 'abandoned', 'disused', 'construction', 'proposed'}
CONTACT = re.compile(r'@|https?://|www\.|\.(?:com|ru|рф|net|org)\b|(?:\d[\s().+-]*){7}|[\x00-\x1f<>]', re.I)


def category(t):
    shop = (t.get('shop') or '').partition(';')[0]
    if shop and shop not in NO_SHOP:
        return shop
    if t.get('amenity') in AMENITIES:
        return t['amenity']
    if t.get('craft') in CRAFTS:
        return t['craft']


def ground_shop(t):
    # OSM level is zero-based. Russian addr:floor is one-based.
    return (all(t.get(k) in (None, 'no') for k in
                ('office', 'disused', 'abandoned', 'demolished', 'construction', 'indoor'))
            and t.get('access') not in ('private', 'no')
            and t.get('location') not in ('underground', 'indoor')
            and t.get('layer', '0') == '0'
            and t.get('level', '0') == '0'
            and t.get('addr:floor', '1') == '1'
            and t.get('floor', '1') in ('0', '1')
            and t.get('min_level', '0') == '0'
            and t.get('building:min_level', '0') == '0')


@dataclass
class Place:
    id: str
    name: str
    kind: str
    shape: Geometry
    number: str


def read_osm(snapshot, stats):
    def coords(ring):
        return [xy(pt.lon, pt.lat) for pt in ring]

    prepare(area)
    west, north, east, south = area.bounds
    left, top = ll(west - 50, north - 50)
    right, bottom = ll(east + 50, south + 50)
    with chdir(root / 'data/raw'):
        stream = (osmium.FileProcessor('Moscow.osm.pbf')
                  .with_areas(osmium.filter.KeyFilter(*KEYS))
                  .with_filter(osmium.filter.KeyFilter(*KEYS)))
        if stream.header.get('osmosis_replication_timestamp') != snapshot:
            raise ValueError('OSM and generated buildings have different snapshot dates')
        for obj in stream:
            if not (obj.is_node() or obj.is_area()):
                continue
            t = obj.tags
            kind = category(t)
            if not kind or not re.fullmatch(r'[a-z][a-z_-]*', kind):
                continue
            if obj.is_node():
                loc = obj.location
            else:
                rings = list(obj.outer_rings())
                if not rings:
                    continue
                loc = rings[0][0].location
            if not (left <= loc.lon <= right and bottom <= loc.lat <= top):
                continue
            if obj.is_node():
                # Round to the same millimetre grid as buildings.py. A shop
                # mapped on an entrance node then touches that exact vertex.
                ident = 'n'+str(obj.id)
                shape = Point(*(round(v, 3) for v in xy(loc.lon, loc.lat)))
            else:
                ident = ('w' if obj.from_way() else 'r')+str(obj.orig_id())
                shape = union_all([make_valid(Polygon(coords(ring),
                      [coords(hole) for hole in obj.inner_rings(ring)])) for ring in rings])
                if shape.area < 1:
                    continue
            if not area.covers(shape.representative_point()):
                continue
            name = (t.get('name') or t.get('name:ru') or '').strip()
            if not name or len(name) > 70 or CONTACT.search(name):
                stats['no public name'] += 1
                continue
            if not ground_shop(t):
                stats['floor or access'] += 1
                continue
            yield Place(ident, name, kind, shape, t.get('addr:housenumber', ''))

# Manually modelled shopping centre and detached structure absent in the survey.
EXCLUDED = {'w27811019', 'w48673226'}
NOT_SHOPS = {'office', 'construction', 'roof', 'ruins', 'kindergarten', 'school',
             'hospital', 'clinic', 'industrial', 'university', 'parking', 'garages'}
DOORS = {'main': 2.4, 'shop': 3.2, 'yes': 1.4, 'entrance': 1.4, 'secondary': 1.0}
WALK = {'footway', 'pedestrian', 'living_street', 'path', 'steps'}
STREET = {'primary', 'secondary', 'tertiary', 'residential', 'unclassified'}
MIN_WIDTH = 1.8
MARGIN = .3
MAX_SHIFT = 1.6
MAX_DEPTH = 7.5


@dataclass
class Edge:
    building: str
    index: int
    a: tuple
    dx: float
    dz: float
    length: float

    def at(self, u, out=0):
        return self.a[0]+self.dx*u-self.dz*out, self.a[1]+self.dz*u+self.dx*out

    def project(self, pt):
        x, z = pt[0]-self.a[0], pt[1]-self.a[1]
        return x*self.dx+z*self.dz, z*self.dx-x*self.dz

    def strip(self, u, width):
        left, right = u-width/2, u+width/2
        return Polygon([self.at(left, .03), self.at(right, .03),
                        self.at(right, .85), self.at(left, .85)])


def edges(b):
    # The projected coordinates have positive Z south. Reverse each exterior
    # edge so the local +Z normal points out into the street.
    ring = b['ring']
    for i, (x, z) in enumerate(ring):
        dx, dz = ring[i-1][0]-x, ring[i-1][1]-z
        w = math.hypot(dx, dz)
        if w >= MIN_WIDTH + 2*MARGIN:
            yield Edge(b['id'], i, (x, z), dx/w, dz/w, w)


def walkable(r):
    return (r['kind'] in WALK | STREET and not r['tunnel'] and not r['bridge']
            and not r.get('restrictedZone') and r['access'] not in ('no', 'private', 'permit')
            and r['layer'] == 0 and len(r['pts']) > 1)


class Scene:
    def __init__(self, buildings, roads, malls):
        self.buildings = [b for b in buildings if b['base'] == 0 and b['height'] >= 2.6]
        self.shapes = [Polygon(b['ring'], b['holes']) for b in self.buildings]
        self.solids = STRtree(self.shapes)
        self.footprints = {b['id']:g for b, g in zip(self.buildings, self.shapes)}
        self.by_source = defaultdict(list)
        self.malls = malls
        for i, b in enumerate(self.buildings):
            for ident in {b['parent'], b['osm']}:
                self.by_source[ident].append(i)
        self.roads = [r for r in roads if walkable(r)]
        self.lines = [LineString(r['pts']) for r in self.roads]
        self.paths = STRtree(self.lines)

    def hosts(self, place):
        whole = not isinstance(place.shape, Point)
        # Only a POI inside the footprint or a whole building mapped as the
        # business itself. Never attach a free-standing node to the next house.
        if whole:
            hits = self.by_source.get(place.id, [])
        else:
            hits = self.solids.query(place.shape, predicate='intersects')
        for i in sorted(hits):
            b = self.buildings[i]
            if b['zone'] != 'core' or b['parent'] in EXCLUDED or b['kind'] in NOT_SHOPS:
                continue
            # Interior tenants in malls have no reliable link to an exterior wall.
            if not whole and (b['parent'] in self.malls or b['osm'] in self.malls):
                continue
            if place.number and b['house'] and place.number != b['house']:
                continue
            yield b

    def visibility(self, edge, u):
        # Search only in front of the sign. A road behind another building is
        # not an exterior view, even if it happens to be the nearest line.
        eye = Point(edge.at(u, .14))
        target = Point(edge.at(u, 10))
        candidates = []
        for i in self.paths.query(target, predicate='dwithin', distance=31):
            line, road = self.lines[i], self.roads[i]
            q = nearest_points(target, line)[1]
            delta, out = edge.project(q.coords[0])
            if out < 2:
                continue
            distance = math.hypot(delta-u, out)
            facing = out/distance
            if facing < .46:
                continue
            score = facing*1.7 + (1.6 if road['kind'] in STREET else .3) - distance*.032
            candidates.append((score, q))
        for score, point in sorted(candidates, key=lambda e:-e[0]):
            ray = LineString([eye, point])
            if not len(self.solids.query(ray, predicate='intersects')):
                return score
        return None

    def options(self, place, host):
        result = []
        whole = not isinstance(place.shape, Point)
        footprint = self.footprints[host['id']]
        nearest = 0 if whole else footprint.exterior.distance(place.shape)
        for edge in edges(host):
            doors = []
            for d in host['doors']:
                if d['kind'] not in DOORS:
                    continue
                at, depth = edge.project(d['p'])
                if -.15 <= at <= edge.length+.15 and abs(depth) < .45:
                    doors.append((at, DOORS[d['kind']]))
            if whole:
                # Use a mapped entrance, never a mall centroid.
                if not doors:
                    continue
                anchor, bonus = max(doors, key=lambda d:d[1])
                depth = 0
            else:
                anchor, depth = edge.project(place.shape.coords[0])
                if not (-MAX_DEPTH <= depth <= .001 and -.35 <= anchor <= edge.length+.35):
                    continue
                bonus = max([0]+[gain-abs(at-anchor)*.45 for at, gain in doors])
                if -depth > nearest+2.5 or (depth < -5 and not bonus):
                    continue
            lo = MARGIN + MIN_WIDTH/2
            u = max(lo, min(edge.length-lo, anchor))
            shift = abs(u-anchor)
            if shift > MAX_SHIFT:
                continue
            if not whole and not footprint.covers(LineString([place.shape, edge.at(u, -.03)])):
                continue
            if len(self.solids.query(edge.strip(u, MIN_WIDTH), predicate='intersects')):
                continue
            view = self.visibility(edge, u)
            if view is None:
                continue
            # Prefer nearby doors and a public street view at corners.
            score = view + bonus - abs(depth) - shift*.7
            result.append((score, edge, anchor))
        return result


def allocate(options, scene, stats):
    # Midpoints between adjoining POIs set the available space before labels
    # are fitted. A crowded wall produces smaller signs or omissions, never a
    # relocation to another wall. Width and centre are quantised to 10 cm.
    groups = defaultdict(list)
    for score, edge, anchor, place in options:
        groups[edge.building, edge.index].append((score, edge, anchor, place))
    output, strips = [], []
    for key in sorted(groups):
        ordered = sorted(groups[key], key=lambda x:(x[2], -x[0], x[3].id))
        for i, (_, e, anchor, place) in enumerate(ordered):
            left = MARGIN if i == 0 else (ordered[i-1][2]+anchor)/2 + MARGIN/2
            right = e.length-MARGIN if i+1 == len(ordered) else (ordered[i+1][2]+anchor)/2 - MARGIN/2
            desired = min(7.8, max(3.2, 1.2+.34*len(place.name)))
            for n in range(int(min(desired, right-left)*10), int(MIN_WIDTH*10)-1, -1):
                width = n/10
                low, high = math.ceil((left+width/2)*10), math.floor((right-width/2)*10)
                if low > high:
                    continue
                u = min(high, max(low, round(anchor*10)))/10
                if abs(u-anchor) > MAX_SHIFT or len(place.name) > width*9:
                    continue
                bar = e.strip(u, width)
                if not area.covers(Point(e.at(u))) or len(scene.solids.query(bar, predicate='intersects')):
                    continue
                # Recheck the actual centre after snapping to decimetres. A
                # tiny move can hide the sign behind a corner or an annex.
                if isinstance(place.shape, Point) and not scene.footprints[e.building].covers(
                        LineString([place.shape, e.at(u, -.03)])):
                    continue
                if scene.visibility(e, u) is None:
                    continue
                output.append(dict(id=place.id, name=place.name, type=place.kind,
                                   building=e.building, edge=e.index, u=u, width=width))
                strips.append(bar)
                break
            else:
                stats['crowded or obstructed'] += 1
    # Detect overlaps at concave corners or across distinct building parts.
    index = STRtree(strips)
    keep = set()
    for i, strip in enumerate(strips):
        if any(j in keep for j in index.query(strip, predicate='intersects')):
            stats['corner collision'] += 1
        else:
            keep.add(i)
    return [item for i, item in enumerate(output) if i in keep]


def build():
    raw = json.loads((DATA/'buildings.json').read_text('utf8'))
    roads = json.loads((DATA/'roads.json').read_text('utf8'))
    snapshot = raw['source']['timestamp_osm_base']
    if roads['osm']['timestamp_osm_base'] != snapshot:
        raise ValueError('Roads and buildings have different snapshot dates')
    stats = Counter()
    places = list(read_osm(snapshot, stats))
    scene = Scene(raw['buildings'], roads['roads'], {p.id for p in places if p.kind == 'mall'})
    candidates = {}
    for place in places:
        hosts = list(scene.hosts(place))
        if not hosts or len({b['parent'] for b in hosts}) > 1:
            stats['no unambiguous host'] += 1
            continue
        options = [o for b in hosts for o in scene.options(place, b)]
        if not options:
            stats['no visible frontage'] += 1
            continue
        score, edge, anchor = max(options, key=lambda o:o[0])
        key = hosts[0]['parent'], ' '.join(place.name.casefold().split())
        if key in candidates:
            stats['duplicate'] += 1
            if candidates[key][0] >= score:
                continue
        candidates[key] = score, edge, anchor, place
    out = allocate(candidates.values(), scene, stats)
    assert len({r['id'] for r in out}) == len(out)
    parts = {r['building'] for r in out}
    parents = {b['parent'] for b in scene.buildings if b['id'] in parts}
    assert parents.isdisjoint(EXCLUDED)
    assert all(b['zone'] == 'core' and b['base'] == 0 for b in scene.buildings if b['id'] in parts)
    print(snapshot, len(places), 'eligible,', len(out), 'fronts,',
          len(parts), 'building parts,', len(parents), 'buildings')
    print(stats)
    print(Counter(r['type'] for r in out).most_common(20))
    (DATA/'retail.json').write_text(json.dumps(out, ensure_ascii=False, separators=(',', ':'))+'\n', 'utf8')


if __name__ == '__main__':
    build()
