import {observedTrees,mallId} from './streets-2026.ts'
import {prepareDecks,roadway} from './grading.ts'
export type P=[number,number]
export type Pose={x:number,z:number,y:number,a:number}
// The footprint is retained on the survey map. Three street views show open
// grass at the site. Keep the source geometry available for a future recheck.
export const disputed='w48673226'
// The 2019 canopy estimates overlap the young street planting at 5k1 and
// the open foreground of the playground at 7k2. Keep the raw source intact.
const replacedCanopies=new Set(['CHM-171-1575','CHM-157-1586','CHM-55-1613'])
export function streetTrees(trees:any[]){
 return [...trees.filter(t=>!replacedCanopies.has(t.id)),...roadside2026]
}
export const roadside2026=[
 ...observedTrees,
 {id:'aviation-1',p:[-1036.6,-4004.2] as P,height:6.1,radius:.12,crown:2.64,estimated:true},
 {id:'aviation-2',p:[-1031.3,-4004.4] as P,height:6.6,radius:.12,crown:2.9,estimated:true},
 {id:'aviation-3',p:[-1025.7,-4004.8] as P,height:6.3,radius:.11,crown:2.5,estimated:true},
 {id:'berzarina-west',p:[593.1,-1716.5] as P,height:7.5,radius:.12,crown:3.01,estimated:true},
 {id:'berzarina-east',p:[596.7,-1716.9] as P,height:6.1,radius:.11,crown:2.4,estimated:true}
]
export function streetEdges(edges:any[]){
 return edges.map(b=>{
   // Granite parapets around the metro stairs between the two shopping centres.
   if(b.kind==='wall'&&/^w(46019636[689]|46019637[012]|14281663(6[5-9]|7[0-4]))$/.test(b.id))return {...b,height:.76,style:'granite'}
   // Невысокие парапеты лестницы и борта вдоль открытого въезда в тоннель.
   if(['w725350096','w1427792840','w1427792841','w189893268','w762096406'].includes(b.id))return {...b,height:.87,style:'granite'}
   if(b.id==='w1376132572')return {...b,height:5.4}
   if(['w1081401328','w1081401329','w114449204'].includes(b.id))return {...b,kind:'fence',height:1.45}
   return b
 })
}
export const clamp=(v:number,lo:number,hi:number)=>Math.max(lo,Math.min(hi,v))
export const lerp=(v:number,w:number,t:number)=>v+(w-v)*t
export const dist=(a:P,b:P)=>Math.hypot(a[0]-b[0],a[1]-b[1])
export const at=(p:Pose,f=0,r=0):P=>[p.x+Math.sin(p.a)*f+Math.cos(p.a)*r,p.z-Math.cos(p.a)*f+Math.sin(p.a)*r]
export const angle=(a:P,b:P)=>Math.atan2(b[0]-a[0],a[1]-b[1])
export const wrap=(r:number)=>Math.atan2(Math.sin(r),Math.cos(r))
export function fraction(x:number,z:number,a:P,b:P){
 const dx=b[0]-a[0], dz=b[1]-a[1]
 return clamp(((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1),0,1)
}
export function near(x:number,z:number,a:P,b:P){
 const t=fraction(x,z,a,b)
 return Math.hypot(x-lerp(a[0],b[0],t),z-lerp(a[1],b[1],t))
}
export function inside(x:number,z:number,ring:P[]){
 let inside=false
 for(let i=0,j=ring.length-1;i<ring.length;j=i++){
  let a=ring[i],b=ring[j]
  if((a[1]>z)!=(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])inside=!inside
 }
 return inside
}
export const covers=(p:any,x:number,z:number)=>inside(x,z,p.ring||p.pts)&&!p.holes?.some((h:P[])=>inside(x,z,h))
export function terrainSampler(t:any,bin:ArrayBuffer){
 const v=new Int16Array(bin,0,t.w*t.h)
 return (x:number,z:number)=>{
  const u=clamp((x-t.x0)/t.step,0,t.w-1.001),s=clamp((z-t.z0)/t.step,0,t.h-1.001)
  const i=Math.floor(u)+t.w*Math.floor(s),a=u%1,b=s%1
  return .01*lerp(lerp(v[i],v[i+1],a),lerp(v[i+t.w],v[i+t.w+1],a),b)
 }
}
const key=(x:number,z:number)=>Math.floor(x/24)*1000+Math.floor(z/24)
const empty:any[]=[]
class Index {
 db=new Map<number,any[]>()
 add(ps:P[],entry:any,margin=3){
  const xs=ps.map(p=>p[0]),zs=ps.map(p=>p[1])
  for(let x=Math.floor((Math.min(...xs)-margin)/24);x<=Math.floor((Math.max(...xs)+margin)/24);x++)
  for(let z=Math.floor((Math.min(...zs)-margin)/24);z<=Math.floor((Math.max(...zs)+margin)/24);z++){
   const k=x*1000+z
   if(!this.db.has(k))this.db.set(k,[])
   this.db.get(k)!.push(entry)
  }
 }
 get(x:number,z:number){return this.db.get(key(x,z))||empty}
}
export const gate=(b:any)=>['gate','lift_gate','swing_gate','chain'].includes(b.kind)
// Confirmed residential drives inside the two arches at 79 s1. Only the
// fictional free-exploration mode opens this loop. Keep OSM access unchanged.
const aviationLoop=new Set(['w1173763912','w1174404717','w1173763925','w1173763923','w1174404706'])
export const accessible=(r:any,strict:boolean)=>r.drive&&!r.restrictedZone&&
 !['no','military','emergency','permit'].includes(r.access)&&
 (r.access!=='private'||!strict&&aviationLoop.has(r.id))&&
 !(strict&&['customers','delivery','agricultural'].includes(r.access))
export class World {
 ground:(x:number,z:number)=>number
 data:any
 walls=new Index(); lines=new Index(); parking=new Index(); land=new Index()
 strict=false;parked=true
 constructor(data:any,ground:(x:number,z:number)=>number){
  this.data=data;this.ground=ground;prepareDecks(data.roads)
  for(const r of data.roads)for(let i=1;i<r.pts.length;i++){
   const a=r.pts[i-1],b=r.pts[i]
   this.lines.add([a,b],{a,b,r,i,angle:angle(a,b)},r.width*.5+8)
  }
  for(const b of data.buildings){
   if(b.id===disputed)continue
   const origin=b.origin||b.ring[0], y=ground(...origin as P)
   this.walls.add(b.ring,{id:b.id,b,y,y0:b.base>0?y+b.base:-1e3,y1:y+(b.id===mallId?22.2:b.id==='w217146556'?6.52:b.height)})
  }
  for(const b of data.barriers){
   let pts=b.pts,rad=b.radius||.1
   if(gate(b)&&pts.length===1){
    let [x,z]=pts[0],dx=(b.dz||0)*b.width*.5,dz=-(b.dx??1)*b.width*.5
    pts=[[x-dx,z-dz],[x+dx,z+dz]]
    for(const p of pts)this.walls.add([p],{id:b.id,a:p,c:p,rad,layer:b.layer})
   }
   for(let i=pts.length===1?0:1;i<pts.length;i++){
    let a=pts[Math.max(0,i-1)],c=pts[i]
    this.walls.add([a,c],{id:b.id,a,c,rad,layer:b.layer,gate:gate(b)?b:null})
   }
  }
  for(const p of data.parking)this.parking.add(p.pts,p)
  for(const p of data.t.grass)this.land.add(p.ring,p)
  for(const p of data.t.pitches)this.land.add(p.ring,p)
  for(const p of data.t.water)this.land.add(p.ring,{...p,water:true})
  for(const car of data.parked||[]){
   const p={x:car.p[0],z:car.p[1],y:0,a:car.a}
   const a=at(p,-1.36),c=at(p,1.36)
   this.walls.add([a,c],{a,c,rad:.91,id:car.id,layer:0,parked:true})
  }
  for(const tree of streetTrees(data.trees||[])){
   const a=tree.p
   this.walls.add([a],{a,c:a,rad:tree.radius||.16,id:tree.id,layer:0})
  }
 }
 hit(x:number,z:number,y:number,r=.26,foot=false,h=foot?1.78:1.5){
  const gy=this.ground(x,z)
  for(const w of this.walls.get(x,z)){
   if(w.b){
    if(y+h<w.y0||y>w.y1||y<gy-3)continue
    const b=w.b
    if(covers(b,x,z))return w.id
    for(const ring of [b.ring,...(b.holes||[])]){
     for(let i=0,j=ring.length-1;i<ring.length;j=i++)
      if(near(x,z,ring[i],ring[j])<r)return w.id
    }
   }else{
    if(w.parked&&!this.parked)continue
    if(Math.abs(gy+(w.layer||0)*6-y)>3)continue
    if(w.gate&&(!this.strict&&w.gate.virtual||foot&&!w.gate.restricted&&w.gate.foot!=='no'))continue
    if(near(x,z,w.a,w.c)<w.rad+r)return w.id
   }
  }
  return ''
 }
 sample(x:number,z:number,y?:number,foot=false){
  const base=this.ground(x,z)
  let best=Infinity,seg:any=null,height=base,distance=Infinity
  for(const e of this.lines.get(x,z)){
   const {a,b,r,i}=e
   if(!r.drive&&!foot)continue
   const t=fraction(x,z,a,b)
   const d=Math.hypot(x-lerp(a[0],b[0],t),z-lerp(a[1],b[1],t))
   const diff=d-r.width*.5
   const ry=roadway(r,i,t,x,z,this.ground,.06,base)
   const dy=y===undefined?0:Math.abs(ry-y)
   const score=Math.max(diff,0)*3+d/(r.width+.1)+dy*1.8+(accessible(r,this.strict)||foot?0:2)
   if(score<best){best=score;seg=e;height=ry;distance=diff}
  }
  if(distance>(foot?.6:.25)){
   if(this.parking.get(x,z).some(p=>p.access!=='no'&&p.access!=='private'&&covers(p,x,z)))return {y:base+.04,seg:null,off:false,parking:true}
   return {y:base,seg:null,off:!foot||this.land.get(x,z).some(p=>p.water&&covers(p,x,z))}
  }
  return {y:height,seg,off:!foot&&!accessible(seg.r,this.strict)}
 }
 check(p:Pose){
  for(let k of [-1.46,-.5,.5,1.46]){
   const [x,z]=at(p,k)
   const hit=this.hit(x,z,p.y,.89)
   if(hit)return hit
  }
  return ''
 }
 spawn(target:P,roadId='',heading?:number,max=180,onlyPublic=false):Pose|null{
  let opts:{p:Pose,score:number}[]=[]
  for(const r of this.data.roads){
   if(!accessible(r,this.strict)||roadId&&r.id!==roadId||r.tunnel||onlyPublic&&r.kind==='service')continue
   for(let i=1;i<r.pts.length;i++){
    const a=r.pts[i-1],b=r.pts[i],l=dist(a,b)
    if(l<.1||near(...target,a,b)>max)continue
    let t=fraction(...target,a,b)
    t=l>6?clamp(t,3/l,1-3/l):.5
    let dir=angle(a,b)
    if(r.oneway===-1||!r.oneway&&heading!==undefined&&Math.abs(wrap(dir-heading))>Math.PI/2)dir+=Math.PI

    let x=lerp(a[0],b[0],t),z=lerp(a[1],b[1],t)
    const lane=!r.oneway&&r.width>=5.5?r.width*.5-r.width/(2*(r.lanes||2)):0
    x+=lane*Math.cos(dir);z+=lane*Math.sin(dir)
    opts.push({p:{x,z,a:dir,y:roadway(r,i,t,x,z,this.ground,.06)},score:Math.hypot(x-target[0],z-target[1])})
   }
  }
  for(const {p} of opts.sort((a,b)=>a.score-b.score)){
   if(this.check(p))continue
   if(![-1.35,0,1.35].every(k=>!this.sample(...at(p,k),p.y).off))continue
   if(this.data.barriers.some((b:any)=>gate(b)&&b.restricted&&dist(b.pts[0],[p.x,p.z])<4))continue
   return p
  }
  return null
 }
}
