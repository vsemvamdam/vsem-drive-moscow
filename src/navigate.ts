import {accessible,gate,dist,near,at} from './world.ts'
import type {P,World,Pose} from './world.ts'
type Leg={id:string,r:any,i:number,p:P,cost:number}
type State={id:string,k:string,cost:number,path:P[],last:string}
export function navigate(w:World,start:Pose,goal:Pose){
 const graph=new Map<string,Leg[]>()
 const locked=new Set(w.data.barriers.filter((b:any)=>b.node&&((gate(b)&&(w.strict||!b.virtual))||['bollard','block','jersey_barrier'].includes(b.kind))).map((b:any)=>b.node))
 const current=w.sample(start.x,start.z,start.y).seg,target=w.sample(goal.x,goal.z,goal.y).seg
 if(!current||!target)return []
 const first=at(start),end=at(goal)
 function link(id:string,next:string,a:P,b:P,r:any,i:number){
  if(locked.has(id)||locked.has(next))return
  if(!graph.has(id))graph.set(id,[])
  graph.get(id)!.push({id:next,p:b,r,i,cost:dist(a,b)*(r.kind==='service'?1.2:1)})
 }
 for(const r of w.data.roads){
  if(!accessible(r,w.strict))continue
  for(let i=1;i<r.pts.length;i++){
   const a=r.pts[i-1],b=r.pts[i],s=r.nodes[i-1],t=r.nodes[i]
   const forward=!w.strict||r.oneway!==-1,back=!w.strict||r.oneway!==1
   if(forward)link(s,t,a,b,r,i)
   if(back)link(t,s,b,a,r,i)
   const src=r===current.r&&i===current.i,dst=r===target.r&&i===target.i
   if(src){if(forward)link('@',t,first,b,r,i);if(back)link('@',s,first,a,r,i)}
   if(dst){if(forward)link(s,'!',a,end,r,i);if(back)link(t,'!',b,end,r,i)}
   if(src&&dst&&(dist(first,a)<dist(end,a)?forward:back))link('@','!',first,end,r,i)
  }
 }
 const queue:State[]=[{id:'@',k:'@',path:[first],cost:0,last:''}],costs=new Map<string,number>()
 while(queue.length){
  queue.sort((a,b)=>b.cost-a.cost)
  const state=queue.pop()!
  if(state.id==='!')return state.path
  if((costs.get(state.k)??Infinity)<state.cost)continue
  for(const leg of graph.get(state.id)||[]){
   const base=leg.r.baseId
   if(w.strict&&w.data.restrictions.some((s:any)=>s.via===state.id&&state.last===s.from&&(s.rule.startsWith('only_')?s.to!==base:s.to===base)))continue
   const cost=state.cost+leg.cost,k=leg.id+'_'+base
   if((costs.get(k)??Infinity)<=cost)continue
   costs.set(k,cost)
   queue.push({id:leg.id,k,path:[...state.path,leg.p],cost,last:base})
  }
 }
 return []
}
