import {griz} from '../src/griz.ts'
import {khExtra} from '../src/khExtra.ts'
import {lenExtra} from '../src/lenExtra.ts'
import {zorge} from '../src/zorge.ts'
import {grizWest} from '../src/grizWest.ts'
import {grizEast} from '../src/grizEast.ts'
import {corners} from '../src/corners.ts'
import {malinovsky} from '../src/malinovsky.ts'
import {nov16} from '../src/nov16.ts'
import {zhiv12} from '../src/zhiv12.ts'
import {readFileSync} from 'node:fs'
import {boch} from '../src/boch.ts'
import {alab} from '../src/alab.ts'
import {kuMore} from '../src/kuMore.ts'
import {zhMore} from '../src/zhMore.ts'
import {glag} from '../src/glag.ts'
import {khPlus} from '../src/khPlus.ts'
import {lenPlus} from '../src/lenPlus.ts'
import {mne} from '../src/mne.ts'
import {streets} from '../src/streets-2026.ts'
import {inside} from '../src/world.ts'
import assert from 'node:assert/strict'
const all=JSON.parse(readFileSync('public/data/buildings.json')).buildings
const byId=new Map(all.map(b=>[b.id,b]))
const views=JSON.parse(readFileSync('public/data/survey.json')).views
function verify(group,prefix,viewCount,objectCount,labelCount,shared=[]){
 const added=views.filter(v=>prefix.test(v.id))
 assert.equal(added.length,viewCount)
 assert.equal(new Set(added.map(v=>[v.lon,v.lat,v.yaw,v.pitch,v.fov,v.year].join('/'))).size,viewCount)
 assert(added.every(v=>[2025,2026].includes(v.year)))
 const prev=new Set(views.filter(v=>!added.includes(v)).flatMap(v=>Object.keys(v.houses)))
 const ids=new Set(added.flatMap(v=>Object.keys(v.houses)))
 assert.equal(ids.size,objectCount)
 assert.deepEqual([...prev.intersection(ids)].sort(),shared)
 const rendered=new Set()
 let count=0
 const labels=[],overlap=[]
 for(const street of group){
  assert(streets.includes(street))
  for(const id of Object.keys(street.facades??{}))rendered.add(byId.get(id)?.parent||id)
  const box=(x,z,y,w,h,t)=>{assert([x,z,y,w,h,t].every(Number.isFinite)&&Math.min(w,h,t)>0); count++}
  const sign=(x,z,y,w,h,a,s)=>{assert([x,z,y,w,h,a].every(Number.isFinite)&&Math.min(w,h)>0);labels.push(s)}
  const span=(id,i,j,draw)=>{
   const b=byId.get(id)
   assert(b,id)
   rendered.add(b.parent)
   const [x,z]=b.ring[i],dx=b.ring[j][0]-x,dz=b.ring[j][1]-z,L=Math.hypot(dx,dz),a=-Math.atan2(dz,dx)
   assert(L>.05,id)
   draw(L,b.height,box,(u,y,d,w,h,s)=>{
    const X=x+(u*dx-d*dz)/L,Z=z+(u*dz+d*dx)/L
    sign(X,Z,y,w,h,a,s)
    // A reversed edge places the lettering behind the wall.
    if(inside(X,Z,b.ring)&&!b.holes?.some(ring=>inside(X,Z,ring)))overlap.push([id,s])
   })
  }
  street.detail?.({box,sign,span})
 }
 assert.deepEqual([...ids.difference(rendered)],[],'Missing facade or detail')
 assert.deepEqual(overlap,[],'Sign inside footprint')
 assert.equal(labels.length,labelCount)
 console.log('OK',ids.size,'buildings,',count,'parts,',labels.length,'signs')
}
verify([boch,alab,kuMore,zhMore],/^(?:alab|panf|boch|kumore|zhmore)-/,130,109,173)
const current=[glag,khPlus,lenPlus,mne]
verify(current,/^(?:glag|khplus|lplus|mne)-/,60,57,87)

const additions=[griz,khExtra,lenExtra,zorge,grizWest,grizEast,corners,malinovsky,nov16,zhiv12]
verify(additions,/^(?:griz|lex|khex|zorge|nov|avx|mal|zhivx|mer|mnx)-/,46,48,52,['r3008050'])

const plants=[...current,...additions].flatMap(street=>street.trees||[])
const ground=all.filter(b=>b.base<1)
assert.equal(plants.length,564)
for(const [x,z] of plants){
 for(const b of ground){
  if(!inside(x,z,b.ring)||b.holes?.some(r=>inside(x,z,r)))continue
  assert.fail('Tree at '+x+','+z+' inside '+b.id)
 }
}
