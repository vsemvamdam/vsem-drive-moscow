import {sampleDrive} from '../src/pilot.ts'
import {readFileSync} from 'node:fs'
import {World,terrainSampler,angle,at} from '../src/world.ts'
import {Car,startPose} from '../src/car.ts'
const load=n=>JSON.parse(readFileSync('public/data/'+n+'.json'))
const t=load('terrain'),raw=readFileSync('public/data/terrain.bin')
const data={t,...load('roads'),...load('buildings'),...load('green'),...load('yards'),...load('parked')}
let w=new World(data,terrainSampler(t,raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength)))
let c=new Car(w,startPose(w))
let driver=sampleDrive(c)
for(let i=0;i<10000;i++){let msg=driver.next();if(msg){console.log(msg,c.p,i);if(msg!=='Поездка завершена')process.exit(1);break}}
c=new Car(w,startPose(w))
for(let i=0;i<700;i++){c.tick(.52,0,false);if(c.block)break}
console.log(c.p,c.block,c.v)
console.log(data.roads.filter(r=>r.drive&&r.nodes.includes("2077552757")).map(r=>[r.id,r.access,r.pts]))
