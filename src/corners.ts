import type {Street} from './street-kit.ts'
import {ac,frame} from './frontage.ts'

const frost='#d6dce1',rim='#adb5ba',blue='#8fb0c2'
export const corners:Street={
 facades:{
  w83116580:{style:'garage',colors:['#dddcd8']},
  r1284269:{style:'panel',colors:[frost,blue]},
  w27633735:{style:'brick',colors:['#ab9f84']}
 },
 // Only the rear of the long block is visible from the courtyard.
 estimatedRetail:{r1284273:[10,13,14],'r1284273-p1':[6],w27633735:[3,9]},
 trees:[
  [1743,-58,11,3.3],[1742,-53,10.3,3.65],[1745.1,-51,11.6,3.1],
  [1753,-46,9.7,3.07],[1756,-41,12,3.48],[1756.73,-35.05,10,3.6],
  [1741,-45,8,2.15],[1748,-51,10,2.85],[1740.8,-48.2,2.2,1.6],
  [1561.6,-2307.58,10,3.16],[1566.5,-2311.6,2.07,1.42],[1568.2,-2310.08,1.5,.95],
  [1569.99,-2308.4,1.8,1],[1569.85,-2300.23,2,1.4],[1555,-2304,11.4,2.82]
 ],
 detail({span}){
  // Whitewashed utility building with small patches of missing paint.
  span('w83116580',2,1,(w,h,p)=>{
   p(w/2,h/2-.23,.102,w,h+.48,.19,'#e4e2dd')
   p(w/2,h,.178,w+.14,.108,.35,'#747577')
   for(let j=0;j<4;j++){
    const u=[.42,1.78,2.04,4.27][j],y=[1.31,1.25,1.08,.43][j]
    for(let i=0;i<7;i++)p(u+i*.049,y+Math.sin(i+j*4)*.04,.206,.089,.12+.069*Math.cos(i),.023,i%3?'#abaaa6':'#959490',.4*i)
   }
   p(w-.92,h-.44,.219,.75,.25,.04,'#deb634')
   for(let j=0;j<5;j++)p(w-.92,h-.44,.247,.262,.25,.026,'#2d4974',j*.31)
   p(w-.92,h-.44,.266,.268,.045,.018,frost)
   for(let j=0;j<2;j++)p(.09,1.64+j*.154,.22,.143,.048,.031,'#953533')
  },true)
  // Alternating recessed windows and glazed balconies on the north elevation.
  for(const e of [26,27,28,32,33])span('r1284313-p2',e,e-1,(w,h,p)=>{
   const level=(h-3.6)/9
   p(w/2,(h+3.6)/2,.071,w,h-3.6,.134,e===26||e===32?blue:frost)
   for(let f=0;f<9;f++){
    const y=3.6+level*f
    p(w/2,y+.027,.143,w,.041,.038,rim)
    p(w*.48,y+level*.5,.142,.027,level,.036,rim)
    if(e===26||e===32){
     p(w*.38,y+.57,.29,w*.7,1.07,.39,blue)
     frame(p,w*.38,y+2.05,.47,w*.694,1.83,5,f%5===1?'#675952':'#eceef1')
     p(w*.38,y+1.077,.53,w*.72,.11,.16,frost)
     if(f%3===1)ac(p,w*.16,y+.55,.53)
    }else {
     frame(p,w*.25,y+1.77,.21,w*.35,1.56,3)
     frame(p,w*.73,y+1.77,.21,.78,.81,1)
     if(f%4===0)ac(p,w*.34,y+.68,.18)
    }
   }
  })
  span('r1284313-p1',0,29,(w,h,p)=>{
   p(w/2,h*.45,.067,w,h+.48,.128,'#e5e3dc')
   p(w/2,.218,.136,w,.56,.08,'#8d8282')
   p(1.46,1.12,.154,1.24,2.21,.103,'#482b25')
   p(1.46,2.39,.54,2.03,.156,1.09,'#939293')
   p(1.81,1.17,.223,.054,.29,.055,rim)
   frame(p,w-.98,1.86,.188,1.45,1.54,2)
  },true)
  // Only the visible corner behind the row of trees on Sokolovskogo.
  for(const e of [12,11,10,9])span('w27633735',e,e-1,(w,h,p)=>{
   p(w/2,.45,.081,w,1.43,.17,'#56504a')
   p(w/2,3.13,.115,w,.16,.26,'#cabca3')
   p(w/2,h-.29,.116,w,.25,.39,'#e3dac5')
   if(w<4)return
   for(let f=1;f<=3;f++){
    const y=f*h/4
    if(e===9){
     frame(p,w-2,y+1.72,.21,1.54,1.81,2)
     frame(p,w-5.16,y+1.72,.2,1.62,1.82,2)
     p(w-8.28,y+.51,.61,2.55,1.15,1.27,'#817c72')
     p(w-8.28,y+.03,.7,2.75,.173,1.45,'#dad6cb')
     frame(p,w-8.28,y+1.98,1.18,2.53,1.84,4,rim)
     p(w-8.28,y+2.96,.69,2.67,.125,1.41,'#b2aa96')
    }else for(const u of [.21,.5,.79])frame(p,u*w,y+1.61,.194,1.38,1.8,2)
   }
  })
 }
}
