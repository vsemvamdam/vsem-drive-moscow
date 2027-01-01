import { track } from './pilot.ts'
import { angle,at,dist } from './world.ts'
import type { P,World,Pose } from './world.ts'
import type { Car } from './car.ts'

// Карамышевский проезд → южный дублёр → разворот и эстакада → Живописная.
// Signed IDs select forward or reverse order along the OSM way.
export const northWays = [1172044964,-24424682,157471716,1241633691,157471708,
 430017842,362901432,362901438,47753129,75400224,185786749,430017843,
 132386416,114452844,123306748,1085993252,-420328835,-420328834,-1052528290,-525003051]

export function northPath(w:World):P[]{
 const path:P[]=[]
 for(const id of northWays){
  const way=w.data.roads.find((r:any)=>r.id==='w'+Math.abs(id))
  if(!way||way.oneway*Math.sign(id)<0)throw Error('Участок недоступен '+id)
  let pts=way.pts.slice() as P[]
  if(id===1172044964)pts=pts.slice(1)
  if(id===-24424682)pts=pts.slice(0,way.nodes.indexOf('304929000')+1)
  if(id<0)pts.reverse()
  const lane=way.oneway?0:1.55
  for(let i=0;i<pts.length;i++){
   const [x,z]=pts[i],a=angle(pts[Math.max(i-1,0)],pts[Math.min(i+1,pts.length-1)])
   const p=at({x,z,a,y:0},0,lane)
   if(!path.length||dist(path[path.length-1],p)>3)path.push(p)
  }
 }
 return path
}
export function northStart(w:World):Pose{
 const p=northPath(w),[x,z]=p[0]
 return {x,z,a:angle(p[0],p[1]),y:w.sample(x,z).y}
}
export function northDrive(car:Car,L=5.35,speed=9.1){
 const route=northPath(car.w)
 const ctrl=track(car,route,false,L,speed)
 return {route,reverse:false,next(){
  ctrl.next()
  return ctrl.reason||(ctrl.done?'Поездка завершена':'')
 },get total(){return ctrl.total},get station(){return ctrl.station}}
}

