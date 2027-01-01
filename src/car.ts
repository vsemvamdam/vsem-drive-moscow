import {clamp,lerp,at,wrap,World} from './world.ts'
import type {Pose,P} from './world.ts'
// Dimensions in metres. Ackermann bicycle model about the rear axle.
export const chassis={length:4.41,width:1.764,wheelbase:2.635,track:1.51,eye:1.18,turn:5.2}
export const step=1/90
const wb=chassis.wheelbase, steerLimit=Math.atan(wb/(Math.sqrt(chassis.turn**2-wb**2)-.755))
export class Car{
 w:World;p:Pose;prev:Pose;safe:Pose;v=0;steer=0;pitch=0;roll=0;vertical=0;travel=0;block='';cooldown=0;gear=1;shift=0;last:any;turnNode='';from='';maxDelta=0;grass=0;lift=0;contacts:number[]=[]
 constructor(world:World,p:Pose){
  this.w=world;this.p={...p};this.prev={...p};this.safe={...p}
 }
 pose(alpha:number){
  const p=this.p,q=this.prev
  return {x:lerp(q.x,p.x,alpha),z:lerp(q.z,p.z,alpha),y:lerp(q.y,p.y,alpha),a:lerp(q.a,p.a,alpha)}
 }
 stop(reason:string){
  this.v=0;this.block=reason;this.cooldown=.55
 }
 tick(gas:number,turn:number,brake:boolean,dt=step){
  const p=this.p;this.prev={...p}
  this.cooldown-=dt;if(this.cooldown<0)this.block=''
  const speed=Math.abs(this.v),lim=steerLimit/(1+.008*speed*speed)
  const rate=turn===0?1.7:1.32
  this.steer+=clamp(lim*turn-this.steer,-rate*dt,rate*dt)
  if(brake||gas*this.v<0){
   this.v=Math.sign(this.v)*Math.max(0,speed-(brake?9.6:6.3)*dt)
   this.shift=0
  }else if(gas&&Math.sign(gas)!==this.gear){
   this.shift+=dt
   if(this.shift>.22){this.gear=Math.sign(gas);this.shift=0}
  }else{
   this.shift=0
   const pull=(this.gear<0?1.65:2.65)*Math.abs(gas)
   this.v=this.gear*clamp(speed+dt*(pull-(gas?.12:.74)-speed*speed*.008),0,this.gear<0?4:18)
  }
  if(!this.v)return
  const d=this.v*dt,da=d*Math.tan(this.steer)/wb
  const q={...p,a:p.a+da}
  const [rx,rz]=at(p,-wb/2)
  q.x=rx+Math.sin(p.a+da*.5)*d+Math.sin(q.a)*wb*.5
  q.z=rz-Math.cos(p.a+da*.5)*d-Math.cos(q.a)*wb*.5
  const mid=this.w.sample(q.x,q.z,p.y)
  if(mid.off)return this.stop('За пределами проезда')
  const e=mid.seg
  if(e&&this.w.strict){
   if(e.r.oneway&&Math.cos(q.a-e.angle)*e.r.oneway*this.gear<-.55)return this.stop('Одностороннее движение')
   if(this.last&&this.last.r.baseId!==e.r.baseId){
    const prev=this.last.r,via=prev.nodes.find((n:string)=>e.r.nodes.includes(n))
    if(via&&this.w.data.restrictions.some((s:any)=>s.from===prev.baseId&&s.via===via&&(s.rule.startsWith('only_')?s.to!==e.r.baseId:s.to===e.r.baseId)))return this.stop('Запрет поворота')
   }
  }
  let heights:number[]=[],worst=0,grass=false
  for(const f of [wb*.5,-wb*.5])for(const r of [-.755,.755]){
   const [x,z]=at(q,f,r),s=this.w.sample(x,z,p.y)
   if(s.off)return this.stop('Край проезда')
   worst=Math.max(worst,Math.abs(s.y-p.y))
   if(Math.abs(s.y-this.w.ground(x,z))<.3&&this.w.land.get(x,z).length&&s.parking!==true&&(!s.seg||!s.seg.r.drive))grass=true
   heights.push(s.y)
  }
  if(worst>1.12)return this.stop('Разрыв по высоте')
  const hit=this.w.check(q)
  if(hit)return this.stop('Препятствие '+hit)
  const [fl,fr,rl,rr]=heights,target=(fl+fr+rl+rr)*.25
  this.vertical+=((target-p.y)*265-28*this.vertical)*dt
  q.y=p.y+this.vertical*dt
  this.maxDelta=Math.max(this.maxDelta,Math.abs(q.y-p.y))
  this.pitch=lerp(this.pitch,Math.atan((fl+fr-rl-rr)/(2*wb)),.105)
  this.roll=lerp(this.roll,Math.atan((fr+rr-fl-rl)/3.02)-clamp(da*this.v*.34,-.055,.055),.11)
  this.contacts=heights
  if(grass)this.grass++
  this.p=q;this.last=e
  this.travel+=Math.abs(d)
  if(this.travel>6&&e&&!e.r.tunnel&&Math.abs(this.steer)<.22){
   this.safe={...q};this.travel=0
  }
 }
}
export function walk(w:World,p:Pose,f:number,r:number,dt:number){
 const [x,z]=at(p,f*dt,r*dt)
 for(const [u,v] of [[x,z],[x,p.z],[p.x,z]]){
  const s=w.sample(u,v,p.y,true)
  if(s.off||Math.abs(p.y-s.y)>.34||w.hit(u,v,s.y,.26,true)||u< -1300||u>870||v< -920||v>995)continue
  p.x=u;p.z=v;p.y=s.y;return
 }
}
export function startPose(w:World){
 return w.spawn([-165,65],'w75783290',-.72)??w.spawn([-189,38],'',-.72)!
}
