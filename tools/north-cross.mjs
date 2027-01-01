/**
 * Headless integration run, fixed 90 Hz. Run tools/north_audit.py first.
 * No state injection after initial pose. The game itself checks all four
 * tyres, the body, deck height, obstructions, access and turn restrictions.
 */
import {readFileSync,writeFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {Car,step,chassis} from '../src/car.ts'
import {World,terrainSampler,inside,dist,at,covers} from '../src/world.ts'
import {northStart,northDrive,northWays} from '../src/north-drive.ts'

const sha256={}
const read=p=>{
 const buf=readFileSync(new URL('../'+p,import.meta.url))
 sha256[p]=createHash('sha256').update(buf).digest('hex')
 return buf
}
const load=n=>JSON.parse(read('public/data/'+n+'.json'))
const t=load('terrain'),raw=read('public/data/terrain.bin')
const regions=JSON.parse(read('reports/north-rings.json'))
const data={t,...load('roads'),...load('buildings'),...load('yards'),...load('green'),...load('parked')}
const w=new World(data,terrainSampler(t,raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength)))
const round=x=>+x.toFixed(5)
function zone({x,z}){
 const s=inside(x,z,regions.south),n=inside(x,z,regions.north)
 return s?(n?'overlap':'south'):(n?'north':'context')
}
const runs=[]
for(const strict of [true,false]){
 w.strict=strict
 const start=northStart(w),car=new Car(w,start),drive=northDrive(car)
 let reason=w.check(start),steps=0,last='',lost=0,off=0,maxD=0,maxV=0,maxIntegrationError=0
 let greenOverlap=0,minLift=Infinity,greenGround=0
 const ways=[],trace=[],transitions=[],greenWays=new Set()
 const capture=()=>{
  const {x,y,z,a}=car.p
  trace.push([steps,round(x),round(y),round(z),round(a),round(car.v),last])
 }
 const checkZone=()=>{
  const region=zone(car.p)
  if(transitions.at(-1)?.region!==region)transitions.push({region,steps,distanceM:round(drive.total),point:at(car.p),id:last})
 }
 last=w.sample(start.x,start.z,start.y).seg?.r.id
 capture()
 checkZone()
 while(!reason&&steps<60000){
  const previous=at(car.p),rear=at(car.p,-chassis.wheelbase*.5)
  reason=drive.next()
  const {x,z,y}=car.p
  steps++
  maxD=Math.max(maxD,dist(previous,[x,z]))
  const moved=dist(rear,at(car.p,-chassis.wheelbase*.5))
  maxIntegrationError=Math.max(maxIntegrationError,Math.abs(moved-Math.abs(car.v)*step))
  maxV=Math.max(maxV,Math.abs(car.v))
  if(car.contacts.length!==4||Math.max(...car.contacts.map(h=>Math.abs(h-y)))>1.12)lost++
  if(!car.last?.r.drive)off++
  last=car.last?.r.id
  if(w.land.get(x,z).some(g=>!g.water&&covers(g,x,z))){
   const lift=y-w.ground(x,z)
   greenOverlap++
   minLift=Math.min(minLift,lift)
   greenWays.add(last)
   if(lift<.3)greenGround++
  }
  const changed=ways.at(-1)!==last
  if(changed)ways.push(last)
  if(steps%18===0||changed||reason)capture()
  checkZone()
 }
 const targetDelta=dist(at(car.p),drive.route.at(-1))
 const elevated=ways.includes('w47753129')&&ways.includes('w75400224')
 const allWays=northWays.every(n=>ways.includes('w'+Math.abs(n)))
 const ok=reason==='Поездка завершена'&&start&&zone(start)==='south'&&zone(car.p)==='north'&&
  targetDelta<.5&&car.v===0&&elevated&&allWays&&!off&&!lost&&!car.grass&&!greenGround&&maxIntegrationError<1e-8&&!transitions.some(t=>t.region==='context')
 const report={strict,ok,reason,steps,durationSec:round(steps*step),distanceM:round(drive.total),
  start:{...start,id:ways[0]},finish:{...car.p,id:last},targetErrorM:round(targetDelta),
  peakKph:round(maxV*3.6),peakStepM:round(maxD),maxRearAxleIntegrationErrorM:maxIntegrationError,maxVerticalStepM:round(car.maxDelta),
  missingContacts:lost,groundGrass:greenGround,offRoad:off,wheelGrass:car.grass,
  projectedGreen:{steps:greenOverlap,minLiftM:greenOverlap?round(minLift):null,ids:[...greenWays]},
  elevated,allWays,transitions,ways}
 console.log(JSON.stringify({...report,ways:undefined}))
 runs.push({...report,trace})
}
const out={ok:runs.every(r=>r.ok),stepSeconds:step,
 route:'Карамышевский проезд → южный дублёр → разворот → эстакада через проспект Маршала Жукова → Живописная улица',
 enabled:{trees:data.trees.length,parked:data.parked.length,yards:data.yards.length,barriers:data.barriers.length,buildings:data.buildings.length},
 obstacleNote:'Projected green polygons below the elevated road are reported separately from ground contact.',
 intendedWays:northWays.map(id=>'w'+Math.abs(id)),sha256,
 traceColumns:['step','x_m','y_m','z_m','yaw_rad','speed_mps','sampled_way_id'],runs}
writeFileSync(new URL('../reports/north-cross.json',import.meta.url),JSON.stringify(out)+'\n')
if(!out.ok)process.exitCode=1

