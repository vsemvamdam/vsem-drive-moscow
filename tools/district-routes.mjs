import {readFileSync,writeFileSync} from 'node:fs'
import {World,terrainSampler,dist,inside,near} from '../src/world.ts'
import {startPose} from '../src/car.ts'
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
 ['Волоколамское шоссе',[2596,-3696],'w24403647',1.84]
]
const report={origin:startPose(world),cases:[]}
for(const strict of [false,true]){
 world.strict=strict
 for(const [name,target,road,heading] of destinations){
  const goal=world.spawn(target,road,heading,110,true)??world.spawn(target,'',heading,150,true)
  assert(goal)
  const path=navigate(world,report.origin,goal)
  const metres=path.reduce((length,p,i)=>length+(i?dist(p,path[i-1]):0),0)
  const outside=path.filter(p=>!inside(...p,t.aoi))
  const offsets=outside.map(([x,z])=>Math.min(...t.aoi.map((p,i)=>near(x,z,p,t.aoi[(i+1)%t.aoi.length]))))
  const result={name,strict,goal,metres:+metres.toFixed(2),nodes:path.length,outside:outside.length,maxNodeOffset:+Math.max(0,...offsets).toFixed(2)}
  assert(inside(goal.x,goal.z,t.aoi))
  report.cases.push(result)
  console.log(name,strict,result.metres,result.nodes,result.outside)
 }
}
writeFileSync('reports/district/routes.json',JSON.stringify(report,null,2))
assert(report.cases.every(r=>r.metres>0&&r.nodes>1))
