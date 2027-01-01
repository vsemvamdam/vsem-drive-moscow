import {readFileSync,writeFileSync,existsSync,mkdirSync} from 'node:fs'
import {trial} from '../src/pilot.ts'
import {World,terrainSampler,dist,angle} from '../src/world.ts'
import {walk} from '../src/car.ts'
const load=n=>JSON.parse(readFileSync('public/data/'+n+'.json'))
const t=load('terrain'),raw=readFileSync('public/data/terrain.bin')
const data={t,...load('roads'),...load('buildings'),...load('yards'),...load('parked'),...existsSync('public/data/green.json')?load('green'):{}}
const w=new World(data,terrainSampler(t,raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength)))
const hints=JSON.parse(readFileSync('data/area/pilot-hints.json'))
const rows=[],verbose=!!process.argv[2]
mkdirSync('reports/tracks',{recursive:true})
for(const strict of [false,true]){
 w.strict=strict
 for(const y of data.yards)for(const e of y.entries){
  if(verbose&&!e.id.startsWith(process.argv[2]))continue
  const hint=hints[e.id]
  let r=trial(w,e)
  if(!r.ok&&hint&&e[strict?'strict':'free']){
   let path=e.path.slice()
   path[hint.index]=hint.point
   const fixed=trial(w,{...e,path},hint.l,hint.v,hint.rad)
   if(fixed.ok)r={...fixed,hint}
  }
  if(!r.ok&&e[strict?'strict':'free']){
   for(const [l,v,rad] of [[4.7,2.25,0],[3.25,2.05,0],[5.3,2,0],[3.65,1.72,0],[4.25,1.75,0],[2.3,1.85,4.2],[2.1,1.5,5.4],[3,2.1,4.5],[2.75,2,3.5],[4.9,1.4,3],[6.2,1.6,0]]){
    const alt=trial(w,e,l,v,rad)
    if(verbose)console.log('trying',l,v,rad,alt.reason,alt.distance)
    if(alt.ok||alt.distance>r.distance)r=alt
    if(r.ok)break
   }
  }
  if(!r.ok||verbose)console.log(strict?'city':'free',r.id,r.reason,r.distance,Math.round(r.final.x),Math.round(r.final.z),!!r.stop)
  if(!verbose){
   const {trace,...record}=r
   writeFileSync('reports/tracks/'+(strict?'city-':'free-')+e.id+'.json',JSON.stringify(trace))
   rows.push({...record,allowed:e[strict?'strict':'free'],street:e.street})
  }
 }
 const ok=rows.filter(r=>r.strict===strict&&r.ok),allowed=ok.filter(r=>r.allowed)
 console.log('OK',ok.length,'permitted',allowed.length,'yards',new Set(allowed.map(r=>r.id.split('-')[0])).size)
}
if(!verbose){
 const points=data.yards.find(y=>y.id==='D22').walk.path
 const [x,z]=points[0],p={x,z,y:w.ground(x,z),a:0}
 let walkLog=[]
 for(const goal of points.slice(1)){
  const length=dist([p.x,p.z],goal)
  for(let i=0;i<length*80&&dist([p.x,p.z],goal)>.06;i++){p.a=angle([p.x,p.z],goal);walk(w,p,1.6,0,1/90)}
  walkLog.push({goal,pose:{...p},error:dist([p.x,p.z],goal)})
  if(walkLog.at(-1).error>1)break
 }
 writeFileSync('reports/walk.json',JSON.stringify(walkLog,null,2))
 writeFileSync('reports/trials.json',JSON.stringify(rows,null,2))
 writeFileSync('public/data/trials.json',JSON.stringify(rows.map(({id,strict,ok,reason,allowed,stop,L,limit})=>({id,strict,ok,reason,allowed,stop,L,limit}))))
}
