import {readFileSync,writeFileSync,existsSync,mkdirSync} from 'node:fs'
import {Worker,isMainThread,parentPort,workerData} from 'node:worker_threads'
import {availableParallelism,totalmem} from 'node:os'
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
const entries=data.yards.flatMap(y=>y.entries)
function one(index){
  const strict=index>=entries.length,e=entries[index%entries.length]
  w.strict=strict
  if(verbose&&!e.id.startsWith(process.argv[2]))return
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
   return {...record,allowed:e[strict?'strict':'free'],street:e.street}
  }
}
// Independent worlds per worker. Index by entry and mode so the reports
// retain their original order even when a difficult route takes longer.
const jobs=entries.length*2
if(!isMainThread){
 const cursor=new Int32Array(workerData)
 for(let i=Atomics.add(cursor,0,1);i<jobs;i=Atomics.add(cursor,0,1)){
  parentPort.postMessage([i,one(i)])
 }
}else if(!verbose&&process.env.VSEM_TRIALS_SERIAL!=='1'&&availableParallelism()>3&&totalmem()>8*1024**3){
 const count=Math.min(12,Math.floor(availableParallelism()/2),Math.floor(totalmem()/(2*1024**3)))
 const cursor=new SharedArrayBuffer(4)
 await Promise.all(Array.from({length:count},()=>new Promise((resolve,reject)=>{
  const worker=new Worker(new URL(import.meta.url),{workerData:cursor})
  worker.on('message',([i,row])=>{rows[i]=row})
  worker.once('error',reject)
  worker.once('exit',code=>code?reject(new Error('Trial worker exit '+code)):resolve())
 })))
}else{
 for(let i=0;i<jobs;i++){
  const row=one(i)
  if(row)rows.push(row)
 }
}
if(isMainThread&&!verbose){
 if(rows.filter(Boolean).length!==jobs)throw new Error('Missing trial results')
 for(const strict of [false,true]){
 const ok=rows.filter(r=>r.strict===strict&&r.ok),allowed=ok.filter(r=>r.allowed)
 console.log('OK',ok.length,'permitted',allowed.length,'yards',new Set(allowed.map(r=>r.id.split('-')[0])).size)
 }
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
