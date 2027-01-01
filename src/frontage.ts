import type {Street} from './street-kit.ts'

export type Tools=Parameters<NonNullable<Street['detail']>>[0]
export type Row=Parameters<Tools['span']>[3]
export type Put=Parameters<Row>[2]
const white='#f3f1e7',tin='#9a9b95',coal='#323639',glass='glass'
export function frame(p:Put,u:number,y:number,d:number,w:number,h:number,n:number,c=white,shop=false){
 p(u,y,d,w,h,shop?.094:.14,glass)
 for(let i=0;i<=n;i++)p(u-w/2+w*i/n,y,d+.084,.063,h,.066,c)
 for(const k of [-.5,.5,.23])p(u,y+h*k,d+.087,w+.09,.064,.083,c)
}
export function ac(p:Put,u:number,y:number,d=0){
 p(u,y,d+.32,.8,.52,.48,'#dad8c8')
 p(u-.085,y,d+.58,.43,.42,.04,'#666862')
 for(let i=-1;i<=1;i++)p(u-.085,y+i*.11,d+.61,.44,.025,.04,tin)
}
export function steps(p:Put,u:number,w:number,n:number,d:number){
 const h=.155*n
 p(u,h/2,d/2,w,h,d,tin)
 for(let i=0;i<n;i++){
  const z=d+(i+.5)*.32,y=h-i*.155
  p(u,y/2,z,w,y,.326,'#868481')
  p(u,y,z,w,.045,.33,'#b4b1a9')
  for(const t of [-1,1]){
   const a=u+t*(w/2-.1)
   if(i%2===0)p(a,y+.44,z,.048,.92,.052,coal)
   for(const r of [.51,.94])p(a,y+r,z,.05,.064,.345,tin)
  }
 }
}
