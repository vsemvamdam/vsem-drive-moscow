"""Use pinned offline inputs. Manual edits stored separately and applied at launch."""
import sys,subprocess,os,time
from pathlib import Path
root=Path(__file__).resolve().parents[1]
t=time.perf_counter()
def run(*args):
    print('>',*args,flush=True)
    subprocess.run(args,check=True,cwd=root,env={**os.environ,'PYTHONUTF8':'1'})
if '--client' in sys.argv or not (root/'data/raw/osm.json').exists():
    print('Using prepared public/data layers')
    run('npm.cmd' if os.name=='nt' else 'npm','run','check')
    run('npm.cmd' if os.name=='nt' else 'npm','run','build')
    sys.exit(0)
if '--cells' not in sys.argv:
    for script in ['district','extension','osm_validate','terrain','buildings','roads','north_audit','yards','facade_audit','green','parked','green_test','footprints','survey']:
        run(sys.executable,'tools/'+script+'.py')
    run('node','tools/survey-atlas.mjs')
    run('node','tools/car-asset.mjs')
    run('node','tools/trials.mjs')
    run('node','tools/access.mjs')
    run('node','tools/north-cross.mjs')
run(sys.executable,'tools/cells.py')
run('npm.cmd' if os.name=='nt' else 'npm','run','check')
run('npm.cmd' if os.name=='nt' else 'npm','run','build')
print('Elapsed',round(time.perf_counter()-t,2),'s')
