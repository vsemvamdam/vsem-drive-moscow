"""Local metric frame. X east, Z south. WGS84 azimuthal equidistant."""
import json
from pathlib import Path
from pyproj import Transformer, CRS
from shapely.geometry import Polygon

root = Path(__file__).resolve().parents[1]
origin = (37.46554,55.77336)
local = CRS.from_proj4(f"+proj=aeqd +lat_0={origin[1]} +lon_0={origin[0]} +datum=WGS84 +units=m +no_defs")
_forward = Transformer.from_crs("EPSG:4326",local,always_xy=True)
_inverse = Transformer.from_crs(local,"EPSG:4326",always_xy=True)

def xy(lon,lat):
    x,y = _forward.transform(lon,lat)
    return x, -y

def ll(x,z):
    return _inverse.transform(x,-z)

aoi = json.loads((root/'data/area/user-aoi.geojson').read_text("utf8"))
area = Polygon([xy(*p) for p in aoi['geometry']['coordinates'][0]])
