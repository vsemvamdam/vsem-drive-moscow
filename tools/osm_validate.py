"""Validate geographical inputs, write reproducible metadata, generate working zones."""
import json,hashlib
from collections import Counter
from itertools import combinations
from datetime import datetime,timezone
from email.utils import parsedate_to_datetime
import shapely as sh
from shapely.ops import polygonize_full
from shapely.geometry import mapping
from pyproj import Geod
from geo import root,area,xy,ll,aoi
from osm_extract import raw,bbox

def save(file,data):file.write_text(json.dumps(data,ensure_ascii=False,indent=2),encoding='utf8')
def digest(file,algorithm="sha256"):
    with file.open("rb") as fp:return hashlib.file_digest(fp,algorithm).hexdigest()
def run():
    folder=root/'data/area'
    polygons=[("selection",area),("boundary_30",area.buffer(30).difference(area.buffer(-30))),("context_200",area.buffer(200).difference(area))]
    out=[]
    for label,g in polygons:
        p=sh.Polygon([ll(*pt) for pt in g.exterior.coords],[[ll(*pt) for pt in r.coords] for r in g.interiors])
        out.append(dict(type="Feature",properties=dict(zone=label),geometry=mapping(sh.orient_polygons(p))))
    save(folder/'zones.geojson',dict(type="FeatureCollection",features=out))
    points=aoi["geometry"]["coordinates"][0]
    geod=Geod(ellps="WGS84")
    assert sh.Polygon(points).is_valid and area.is_valid and points[0]==points[-1]
    assert list(sh.Polygon(points).bounds)==aoi["bbox"]
    assert all(sh.box(*bbox).covers(sh.geometry.shape(f["geometry"])) for f in out)
    back=max(geod.inv(*p,*ll(*xy(*p)))[2] for p in points)
    distortion=max(abs(geod.inv(*u,*v)[2]-sh.Point(xy(*u)).distance(sh.Point(xy(*v)))) for u,v in combinations(points,2))
    assert back<0.001 and distortion<0.01
    osm=json.load(open(raw/"osm.json",encoding="utf8"))
    assert "remark" not in osm
    data=osm["elements"]
    db={(e["type"],e["id"]):e for e in data}
    assert len(db)==len(data)
    nodes={e["id"]:xy(e["lon"],e["lat"]) for e in data if e["type"]=="node"}
    ways={e["id"]:sh.LineString([nodes[n] for n in e["nodes"]]) for e in data if e["type"]=="way"}
    unresolved=[]
    warnings=[]
    landmarks=[]
    for obj in data:
        t=obj.get("tags",{})
        key=obj["type"]
        if key=="node": continue
        if key=="way": geom=ways[obj["id"]]
        if key=="relation":
            assert all((m["type"],m["ref"]) in db for m in obj["members"])
            if t.get("type")!="multipolygon":continue
            lines=[ways[m["ref"]] for m in obj["members"] if m["type"]=="way" and m["role"] in ("outer","inner","")]
            geom,*other=polygonize_full(lines)
            if geom.is_empty or any(not p.is_empty for p in other):
                unresolved.append(obj["id"])
                linework=sh.union_all(lines)
                warnings.append(dict(relation=obj["id"],distance_to_selection_m=round(linework.distance(area),2) if lines else None,
                                     category=next((k for k in ("building:part","building","area:highway","landuse") if k in t),"other"),
                                     polygonized=not geom.is_empty,member_count=len(lines),remaining_metres=round(sum(g.length for g in other),3)))
        street=t.get("addr:street","")
        no=t.get("addr:housenumber","")
        if no in {"Карамышевская набережная":["15","48 к1","48 к2","48 к3","56"],"улица Народного Ополчения":["7А","9А","13"],"улица Саляма Адиля":["2/44","2/44 с4"]}.get(street,[]):
            landmarks.append(dict(address=street+' '+no,id=key+'/'+str(obj["id"]),inside=geom.intersects(area),centroid_lonlat=ll(*geom.centroid.coords[0]),edit=obj.get("timestamp")))
    pbf=raw/'Moscow.osm.pbf'
    md5=next(row.split()[0] for row in (raw/'CHECKSUM.txt').read_text().splitlines() if row.endswith(" Moscow.osm.pbf"))
    assert digest(pbf,"md5")==md5
    head=(raw/'moscow.head').read_text().splitlines()
    date=parsedate_to_datetime(next(line[6:] for line in head if line.lower().startswith("date: ")))
    report=dict(
        source="https://download.bbbike.org/osm/bbbike/Moscow/Moscow.osm.pbf",
        license="© OpenStreetMap contributors · ODbL 1.0 · https://www.openstreetmap.org/copyright · https://opendatacommons.org/licenses/odbl/1-0/",
        attempts=["https://overpass-api.de/api/interpreter HTTP 406","https://overpass.private.coffee/api/interpreter HTTP 504"],
        target="2026-12-31T20:59:59Z",base=osm["osm3s"]["timestamp_osm_base"],download=date.isoformat(),observation_date=None,
        precision="Дата базы и время правки объектов не датируют съёмку. Независимая точность координат не установлена.",
        input_sha256=digest(pbf),input_verified_md5=md5,selection_sha256=digest(folder/"user-aoi.geojson"),output_sha256=digest(raw/"osm.json"),
        valid=True,vertices=len(points)-1,orientation="CCW" if sh.Polygon(points).exterior.is_ccw else "CW",area_m2=area.area,area_geodesic_m2=abs(geod.geometry_area_perimeter(sh.Polygon(points))[0]),local_bounds=area.bounds,raw_bbox=bbox,full_200m_covered=True,
        max_roundtrip_m=back,max_distance_distortion_m=distortion,zero_missing_references=True,counts=Counter(e["type"] for e in data),ring_warnings=unresolved,ring_warning_detail=warnings,landmarks=landmarks,auxiliary_reference_tests=[dict(lonlat=p,inside=area.contains(sh.Point(xy(*p)))) for p in [(37.45676,55.77610),(37.47092,55.77156)]])
    save(root/'reports/osm.json',report)
    print(json.dumps(report,ensure_ascii=False,indent=2))
if __name__=="__main__":run()
