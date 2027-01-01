"""Build incremental 128 m contact-shading sources. Coordinates in metres, X east, Z south."""
from pathlib import Path
from collections import defaultdict, Counter
import math, json, hashlib

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "public" / "data"
OUT = DATA / "cells"
OUT.mkdir(exist_ok=True)
SIZE = 128

def get(name):
    return json.loads((DATA / f"{name}.json").read_text("utf8"))

def encode(obj):
    return json.dumps(obj, ensure_ascii=False, allow_nan=False, separators=(",",":")).encode("utf8")

def save(path, body):
    if path.exists() and path.read_bytes() == body:
        return False
    tmp = path.with_suffix(".tmp")
    tmp.write_bytes(body)
    tmp.replace(path)
    return True

# One object per physical source, replicated only to cover kernel overlap.
# Rendering clips to pixel centres of its cell, so a boundary never darkens twice.
cells = defaultdict(list)
totals = Counter()
def item(kind, identifier, a, b, radius, density):
    totals[kind] += 1
    x, z = a
    u, v = b
    p = [identifier, x, z, u, v, round(radius,3), density]
    for i in range(math.floor((min(x,u)-radius)/SIZE), math.floor((max(x,u)+radius)/SIZE)+1):
        for j in range(math.floor((min(z,v)-radius)/SIZE), math.floor((max(z,v)+radius)/SIZE)+1):
            cells[f"{i}_{j}"].append(p)

for t in get("green")["trees"]:
    item("trunk",t["id"],t["p"],t["p"],max(.85,t["radius"]*6),.53)
    item("crown",t["id"],t["p"],t["p"],max(1,t["crown"]*1.12),.17)
for b in get("buildings")["buildings"]:
    if b["base"]>0 or b["height"]<1:
        continue
    for ring in [b["ring"], *b["holes"]]:
        for a,end in zip(ring, ring[1:]+ring[:1]):
            if a != end:
                item("plinth",b["id"],a,end,2.3,.39)
    for door in b["doors"]:
        item("door",b["id"],door["p"],door["p"],1.9,.47)
roads = get("roads")
for b in roads["barriers"]:
    if b.get("layer") or b["kind"] in ("bridge_pier","chain","retaining_wall"):
        continue
    ps, key, kind = b["pts"], b["id"], b["kind"]
    if len(ps)>1:
        for a,end in zip(ps,ps[1:]):
            item("wall",key,a,end,.84 if kind=="fence" else 1.2,.24 if kind=="fence" else .36)
    elif kind in ("gate","lift_gate"):
        for sign in [-1,1]:
            d=sign*b["width"]*.5
            p=[ps[0][0]-b["dz"]*d,ps[0][1]+b["dx"]*d]
            item("gatepost",key,p,p,.74,.38)
    elif kind=="bench":
        x,z = ps[0]
        item("bench",key,[x,z-.71],[x,z+.71],.88,.42)
    else:
        item("furniture",key,ps[0],ps[0],min(1.6,.6+b.get("radius",.1)),.39)

catalog={}
changed=[]
for key,pts in sorted(cells.items()):
    body = encode(pts)
    digest = hashlib.sha256(body).hexdigest()
    catalog[key] = [digest[:16],len(pts)]
    if save(OUT/(key+".json"),body):
        changed.append(key)
save(OUT/"index.json",encode({"size":SIZE,"format":1,"cells":catalog}))
stats={"cell_size_m":SIZE,"occupied":len(cells),"changed":changed,"unchanged":len(cells)-len(changed),
       "sources":totals,"source_records_with_bleed":sum(map(len,cells.values())),
       "payload_bytes":sum((OUT/(key+".json")).stat().st_size for key in cells),
       "note":"Approximate contact shading. Geometry, vegetation positions and collisions remain in the primary data."}
(ROOT/"reports/cells-build.json").write_text(json.dumps(stats,ensure_ascii=False,indent=2),"utf8")
print("Contact shading:",len(cells),"occupied cells,",len(changed),"modified,",stats["payload_bytes"],"bytes")

