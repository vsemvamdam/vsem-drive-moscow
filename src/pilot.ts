import {Car,step,chassis} from './car.ts'
import {at,dist,angle,wrap,clamp,lerp,fraction,inside} from './world.ts'
import type {Pose,P,World} from './world.ts'
const rear=(p:Pose)=>at(p,-chassis.wheelbase*.5)
export function track(car:Car,path:P[],reverse:boolean,L=3.9,limit=2.72){
 const ps=path.filter((v,i)=>!i||dist(v,path[i-1])>.02)
 let lengths=[0]
 for(let i=1;i<ps.length;i++)lengths.push(lengths[i-1]+dist(ps[i-1],ps[i]))
 const len=lengths.at(-1)!
 let station=0,index=1,steps=0,reason='',done=false,total=0
 function next(){
  if(done||reason)return
  const p=car.p,point=rear(p)
  let best=Infinity,progress=station
  for(let i=Math.max(1,index-1);i<ps.length&&lengths[i-1]<station+7;i++){
   const a=ps[i-1],b=ps[i],t=fraction(...point,a,b)
   const score=Math.hypot(point[0]-lerp(a[0],b[0],t),point[1]-lerp(a[1],b[1],t))
   if(score<best){best=score;index=i;progress=lerp(lengths[i-1],lengths[i],t)}
  }
  station=Math.max(progress,station)
  const look=Math.min(station+L,len)
  let j=index
  while(lengths[j]<look&&j<ps.length-1)j++
  const a=ps[j-1],b=ps[j],t=clamp((look-lengths[j-1])/(lengths[j]-lengths[j-1]||1),0,1)
  const dest:P=[lerp(a[0],b[0],t),lerp(a[1],b[1],t)]
  const delta=wrap(angle(point,dest)-p.a-(reverse?Math.PI:0))
  const steer=Math.atan(2*chassis.wheelbase*Math.sin(delta)/Math.max(.85,dist(point,dest)))*(reverse?-1:1)
  const v=Math.abs(car.v),sgn=reverse?-1:1
  const remain=len-station-(reverse?0:1.32)
  const brake=remain<v*v/18.5+.08
  const gas=sgn*clamp((limit-v)*.76+.07,0,.85)
  car.tick(gas,clamp(steer*(1+.008*v*v)/.614,-1,1),brake)
  steps++;total+=Math.abs(car.v)*step
  if(car.block)reason=car.block
  else if(brake&&!car.v)done=true
  else if(best>5||steps>(len/Math.max(1,limit)*2+10)/step)reason='Сбой ведения'
 }
 return {next,get done(){return done},get reason(){return reason},get station(){return station},get total(){return total}}
}
// Smooth only the pilot's aim. Wheel and body constraints still use the original surface.
function approach(path:P[],radius:number){
 const pts=[path[0]]
 for(let i=1;i<path.length-1;i++){
  const a=path[i-1],p=path[i],b=path[i+1]
  const turn=wrap(angle(p,b)-angle(a,p))
  if(Math.abs(turn)<.29){pts.push(p);continue}
  const d=Math.min(dist(a,p)*.92,dist(p,b)*.92,Math.abs(Math.tan(turn/2))*radius)
  const u=d/dist(p,a),v=d/dist(p,b)
  for(let j=0;j<=8;j++){
   const s=j/8,f=u*(1-s)**2,g=v*s*s
   pts.push([p[0]+(a[0]-p[0])*f+(b[0]-p[0])*g,p[1]+(a[1]-p[1])*f+(b[1]-p[1])*g])
  }
 }
 pts.push(path.at(-1)!)
 return pts
}
export function sampleDrive(car:Car){
 const entry=car.w.data.yards.find((y:any)=>y.id==='D11').entries[0]
 const history:P[]=[]
 const route:P[]=[at(car.p),...entry.path]
 let ctrl=track(car,route,false,3.9,3.1),reverse=false,i=0
 return {
  route,
  next(){
   if(!reverse&&i++%5===0)history.push(rear(car.p))
   ctrl.next()
   if(ctrl.reason)return ctrl.reason
   if(!ctrl.done)return ''
   if(reverse)return 'Поездка завершена'
   ctrl=track(car,[rear(car.p),...history.reverse()],true,2.35,2.7);reverse=true
   return ''
  },
  get reverse(){return reverse}
 }
}
export function trial(w:World,entry:any,L=3.9,limit=2.72,radius=0){
 const path=entry.path as P[],[x,z]=path[0],a=angle(path[0],path[1])
 const initial={x,z,a,y:w.sample(x,z).y}
 const car=new Car(w,initial), trace:Pose[]=[],history:P[]=[]
 let backTarget=path[0]
 const street=w.data.roads.find((r:any)=>r.id===entry.street)
 let reason=w.check(initial),stop:Pose|null=null,run=0
 const add=()=>trace.push({...car.p})
 let grass=0,lost=0
 function execute(points:P[],rev:boolean){
  const ctrl=track(car,radius&&!rev?approach(points,radius):points,rev,rev?(street?.oneway?L:2.35):L,limit)
  let i=0
  while(!ctrl.done&&!ctrl.reason&&!reason){
   if(i%18===0)add()
   if(i%5===0&&!rev)history.push(rear(car.p))
   ctrl.next()
   if(i%4===0&&car.v){
    const {x,z,y}=car.p
    if(car.contacts.length!==4||Math.max(...car.contacts.map(h=>Math.abs(h-y)))>1.12)lost++
    if(w.land.get(x,z).some(g=>!g.water&&inside(x,z,g.ring)&&!g.holes.some((h:P[])=>inside(x,z,h))))grass++
   }
   i++
  }
  add();run+=ctrl.total
  if(ctrl.reason)reason=ctrl.reason
 }
 execute(path,false)
 if(!reason&&dist(at(car.p),path.at(-1)!)>2)reason='Не достигнута точка'
 if(!reason){
  stop={...car.p}
  if(entry.exit)execute(entry.exit,false)
  else if(street?.oneway&&street.pts[street.nodes.indexOf(entry.node)+street.oneway]){
   const next=street.pts[street.nodes.indexOf(entry.node)+street.oneway],p=entry.p
   const ratio=Math.min(1,8/dist(next,p))
   backTarget=[lerp(p[0],next[0],ratio),lerp(p[1],next[1],ratio)]
   const i=path.findIndex(v=>dist(v,p)<.09)
   execute([rear(car.p),...path.slice(i,-1).reverse(),backTarget],true)
  }else execute([rear(car.p),...history.reverse()],true)
 }
 if(!reason&&dist(at(car.p),entry.exit?.at(-1)||backTarget)>2.5)reason='Нет возврата'
 return {id:entry.id,strict:w.strict,ok:!reason&&!lost&&!grass,reason:reason||(lost?'Контакт колёс':grass?'Пересечение газона на карте':''),distance:+run.toFixed(2),L,limit,radius,stop,final:car.p,maxDelta:car.maxDelta,grass,lost,trace}
}
