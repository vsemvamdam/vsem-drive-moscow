"""Download the new OSM database into a dated folder without mixing snapshots."""
from geo import root
import requests,osmium,hashlib,json,datetime,subprocess,sys,shutil
from pathlib import Path
from tempfile import TemporaryDirectory
base='https://download.bbbike.org/osm/bbbike/Moscow/'
folder=root/'data/snapshots'
folder.mkdir(exist_ok=True)
name='Moscow.osm.pbf'
with TemporaryDirectory(dir=folder) as td:
    tmp=Path(td)
    verify=requests.get(base+'CHECKSUM.txt',timeout=35)
    verify.raise_for_status()
    expected=next(line.split()[0] for line in verify.text.splitlines() if line.endswith(' '+name))
    with requests.get(base+name,stream=True,timeout=90) as f:
        f.raise_for_status()
        with (tmp/name).open('wb') as out:
            for chunk in f.iter_content(1024*1024):out.write(chunk)
    with (tmp/name).open('rb') as inp:
        actual=hashlib.file_digest(inp,'md5').hexdigest()
    if actual!=expected:raise RuntimeError('Checksum mismatch')
    timestamp=osmium.FileProcessor(str(tmp/name)).header.get('osmosis_replication_timestamp')
    if not timestamp:raise RuntimeError('No date in PBF')
    key=timestamp[:10]+'-'+actual[:10]
    dest=folder/key
    if not dest.exists():
        (tmp/'CHECKSUM.txt').write_text(verify.text,'utf8')
        (tmp/'source.json').write_text(json.dumps(dict(url=base+name,base=timestamp,md5=actual,retrieved=datetime.datetime.now(datetime.timezone.utc).isoformat()),indent=2),'utf8')
        subprocess.run([sys.executable,str(root/'tools/osm_extract.py')],check=True,env={**__import__('os').environ,'VSEM_SNAPSHOT':str(tmp)})
        tmp.rename(dest)
    print('Prepared snapshot:',dest,'Active 2026 build unchanged.')
