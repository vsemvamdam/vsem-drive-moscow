"""Prepare an Overpass-compatible local subset from Moscow.osm.pbf."""
from pathlib import Path
import osmium as o
import json,os,sys
from geo import root
raw=Path(os.environ.get('VSEM_SNAPSHOT',root/'data/raw'))
os.chdir(raw)
filename='Moscow.osm.pbf'
bbox=37.437,55.760,37.523,55.822
s,w,r={},{},{}
typ={'n':'node','w':'way','r':'relation'}
def item(x,**props):
    v=dict(type=typ[x.type_str()],id=x.id,**props)
    if len(x.tags):
        v['tags']=dict(x.tags)
    if x.version:
        v['version']=x.version
    if x.timestamp.year > 1970:
        v['timestamp']=x.timestamp.isoformat().replace('+00:00','Z')
    return v
def add(x):
    if x.is_node():
        s[x.id]=item(x,lat=x.location.lat,lon=x.location.lon)
    elif x.is_way():
        w[x.id]=item(x,nodes=[p.ref for p in x.nodes])
    else:
        r[x.id]=item(x,members=[dict(type=typ[m.type],role=m.role,ref=m.ref) for m in x.members])

class Extract(o.SimpleHandler):
    def node(self,x):
        if bbox[0]<=x.location.lon<=bbox[2] and bbox[1]<=x.location.lat<=bbox[3]:
            add(x)
    def way(self,x):
        if any(n.ref in s for n in x.nodes):
            add(x)
    def relation(self,x):
        if x.tags.get("type") not in ("building","restriction","multipolygon","site"):
            return
        if x.tags.get('boundary') or x.tags.get('type')=="site" and 'building' not in x.tags:return
        if any((m.type=="w" and m.ref in w) or (m.type=='n' and m.ref in s) for m in x.members):
            add(x)

def missing():
    need={k:set() for k in typ.values()}
    for rel in r.values():
        for m in rel["members"]:need[m["type"]].add(m["ref"])
    for a in w.values():need["node"].update(a["nodes"])
    for key, db in zip(typ.values(),(s,w,r)):need[key].difference_update(db)
    return need

def finish():
    for _ in range(5):
        need=missing()
        print('in',len(s),len(w),len(r),'need',list(map(len,need.values())),flush=True)
        if not any(need.values()):break
        for key,flag in zip(typ.values(),(o.osm.NODE,o.osm.WAY,o.osm.RELATION)):
            if need[key]:
                for obj in o.FileProcessor(filename,flag).with_filter(o.filter.IdFilter(list(need[key]))):
                    add(obj)
    snap=o.FileProcessor(filename).header.get('osmosis_replication_timestamp')
    out=dict(version=0.6,generator="VSEM Drive / pyosmium",osm3s=dict(timestamp_osm_base=snap,copyright="© OpenStreetMap contributors, ODbL 1.0"),elements=[*s.values(),*w.values(),*r.values()])
    Path('osm.tmp').write_text(json.dumps(out,ensure_ascii=False,separators=(',',':')),encoding='utf8')
    os.replace('osm.tmp','osm.json')
if __name__=='__main__':
    Extract().apply_file(filename)
    finish()
