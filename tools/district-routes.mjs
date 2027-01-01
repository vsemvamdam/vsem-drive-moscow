import {readFileSync,writeFileSync} from 'node:fs'
import {World,terrainSampler,dist,inside,near} from '../src/world.ts'
import {observedTrees} from '../src/streets-2026.ts'
import {Car,startPose} from '../src/car.ts'
import {navigate} from '../src/navigate.ts'
import assert from 'node:assert/strict'
const read=n=>readFileSync(new URL('../public/data/'+n,import.meta.url))
const layer=n=>JSON.parse(read(n+'.json'))
const t=layer('terrain'),raw=read('terrain.bin')
const data={t,...layer('roads'),...layer('buildings'),...layer('yards'),...layer('green'),...layer('parked')}
const world=new World(data,terrainSampler(t,raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength)))
const destinations=[
 ['Берзарина, 30Б',[409.0765,-1748.5801],'w114448326',1.79],
 ['Маршала Василевского',[148.1067,-3706.1107],'w23202399',2.31],
 ['Щукино',[83,-3771],'w23202399',2.31],
 ['Волоколамское шоссе',[2596,-3696],'w24403647',1.84],
 ['улица Гризодубовой',[3725,-1097],'w24403586',2.08697],
 ['Хорошёвское шоссе',[4803,-101],'w24746919',-1.20661],
 ['Авиационная улица',[-1082,-4029],'w27680440',1.77050],
 ['Ходынский бульвар',[4665,-1703],'w132517311',.62700]
]
const report={origin:startPose(world),cases:[],streetTrees:observedTrees.length}
for(const tree of observedTrees){
 const [x,z]=tree.p
 for(const {r,a,b} of world.lines.get(x,z)){
  if(!r.drive||r.bridge||r.tunnel||r.layer)continue
  assert(near(x,z,a,b)>r.width*.5+tree.radius,tree.id+' на проезде '+r.id)
 }
}
for(const strict of [false,true]){
 world.strict=strict
 for(const [name,target,road,heading] of destinations){
  const goal=world.spawn(target,road,heading,110,true)
  assert(goal,'Нет точки старта на '+road)
  const position=[goal.x,goal.z]
  assert(inside(...position,t.aoi),name)
  assert.equal(world.sample(...position,goal.y).seg?.r.id,road,name)
  assert.equal(world.check(goal),'',name)
  const borderM=Math.min(...t.aoi.map((p,i)=>near(...position,p,t.aoi[(i+1)%t.aoi.length])))
  const car=new Car(world,{...goal})
  for(let i=0;i<400;i++){
   car.tick(1,0,false)
   assert(!car.block&&!car.grass&&inside(car.p.x,car.p.z,t.aoi),name+' на шаге '+i)
  }
  const drivenM=dist(position,[car.p.x,car.p.z])
  assert(drivenM>20,name)
  const path=navigate(world,report.origin,goal)
  const metres=path.reduce((length,p,i)=>length+(i?dist(p,path[i-1]):0),0)
  const outside=path.filter(p=>!inside(...p,t.aoi))
  const offsets=outside.map(([x,z])=>Math.min(...t.aoi.map((p,i)=>near(x,z,p,t.aoi[(i+1)%t.aoi.length]))))
  const result={name,strict,road,goal,borderM:+borderM.toFixed(2),drivenM:+drivenM.toFixed(2),metres:+metres.toFixed(2),nodes:path.length,outside:outside.length,maxNodeOffset:+Math.max(0,...offsets).toFixed(2)}
  report.cases.push(result)
  console.log(name,strict,result.metres,result.nodes,result.outside)
 }
}
assert(report.cases.every(r=>r.metres>0&&r.nodes>1))
report.arches=[]
for(const gate of data.barriers.filter(b=>['n1426167589','n10912501915'].includes(b.id))){
 const [x,z]=gate.pts[0],dx=Math.abs(gate.dx),dz=Math.abs(gate.dz)
 for(const strict of [false,true]){
  world.strict=strict
  const start={x:x-8*dx,z:z-8*dz,a:Math.atan2(dx,-dz),y:0}
  start.y=world.sample(start.x,start.z,world.ground(start.x,start.z)).y
  const car=new Car(world,{...start})
  for(let i=0;i<332&&!car.block;i++)car.tick(1,0,false)
  const distance=dist([car.p.x,car.p.z],[start.x,start.z])
  if(strict)assert(car.block.includes(gate.id)&&distance<8)
  else assert(!car.block&&!car.grass&&distance>16)
  report.arches.push({id:gate.id,strict,drivenM:+distance.toFixed(2),block:car.block||null})
 }
}

assert.equal(report.arches.length,4)
writeFileSync('reports/district/routes.json',JSON.stringify(report,null,2)+'\n')
