import type {Street} from './street-kit.ts'
import {frame,steps,ac,type Put,type Row,type Tools} from './frontage.ts'

type Label=Parameters<Row>[3]
type Span=Tools['span']
const milk='#f3eee3',stone='#b1a086',wine='#744039',russet='#a6442b',sand='#e1b066',iron='#282c32',bronze='#69443a',gold='#efbc45'
const station='w35013322',strip='w99854635',west='w392066725',avenue='w28943918-p1'
function board(p:Put,l:Label,u:number,y:number,w:number,h:number,name:string,c:string,txt=milk,d=.42){
 p(u,y,d,w,h,.18,c)
 l(u,y,d+.1,w-.05,h-.04,name,c,txt)
}
function arch(p:Put,u:number,y:number,d:number,r:number,w:number,c:string){
 for(let i=0;i<18;i++){
  const a=Math.PI*(i+.5)/18
  p(u+r*Math.cos(a),y+r*Math.sin(a),d,w,(r+w*.54)*.179,.22,c,a)
 }
}
function shop(p:Put,l:Label,u:number,w:number,name:string,c:string,txt=milk,y=3.13){
 const x=u-w*.5+1
 p(u,y*.5,.18,w+.12,y,.11,iron)
 frame(p,u,1.44,.27,w-.16,2.43,Math.max(2,Math.round(w/1.35)),milk,true)
 frame(p,x,1.27,.39,1.32,2.41,2,milk,true)
 for(const a of [-.11,.11])p(x+a,1.14,.55,.034,.61,.05,stone)
 p(x,.075,.51,1.7,.15,1.02,stone)
 p(u,2.74,.44,w,.08,.47,iron)
 p(u,2.69,.62,w-.14,.049,.083,'#ffe5ab')
 board(p,l,u,y,w,.69,name,c,txt)
}
function rustication(p:Put,L:number,c:string){
 p(L/2,3.46,.024,L,7.26,.205,c)
 for(let y=.38;y<7;y+=.49)p(L/2,y,.13,L,.042,.06,'#4e302c')
 for(let i=1.4;i<L;i+=3.18)frame(p,i,5.19,.216,1.59,1.93,2)
 p(L/2,7.07,.21,L,.21,.44,stone)
}
function bay(p:Put,u:number){
 for(const j of [-1,1]){
  p(u+j*2.28,11,.27,.51,7.95,.49,russet)
  p(u+j*2.28,14.84,.34,.76,.23,.54,wine)
 }
 arch(p,u,14.98,.37,2.28,.51,russet)
 for(const y of [8.12,11.03,13.94]){
  p(u,y,.57,4.23,.17,1.12,stone)
  for(let i=-9;i<=9;i++)p(u+i*.212,y+.55,1.02,.04,.99,.06,iron)
  p(u,y+1.06,1.02,4.1,.079,.097,iron)
 }
}
function blocks(span:Span){
 span(west,2,1,(L,H,p,l)=>{
  rustication(p,L,wine)
  for(const u of [2,5.2,8.4,11.6,20.4,23.6,26.8,30,46.47,74,77.2,80.4,83.6,86.8,90,93.2,101,104.2,107.4,110.6]){
   frame(p,u,1.7,.217,1.94,1.98,2,milk,true)
   p(u,.63,.27,2.14,.124,.36,stone)
  }
  for(const u of [16,43,70,97]){
   bay(p,u)
   p(u,1.83,.21,3.05,3.65,.19,'#502c25')
   for(const j of [-1,1]){
    p(u+j*.59,1.55,.34,1.11,2.81,.17,bronze)
    frame(p,u+j*.59,1.95,.49,.84,1.54,2,stone)
    p(u+j*.16,1.12,.58,.038,.62,.068,gold)
   }
   p(u,3.52,.54,3.49,.21,1.13,wine)
   p(u,3.39,.81,2.04,.057,.31,'#ffe8bb')
   steps(p,u,3.3,2,.63)
  }
  p(L/2,3.8,.38,L,.096,.095,gold)
  for(const u of [29,46.31,69.8,82.39]){
   p(u,2.11,.389,.092,3.42,.096,gold)
   for(const h of [.68,2.32,3.43])p(u,h,.378,.15,.058,.161,bronze)
  }
  for(const u of [13,24,35,46,51,63,74,80,97,107])ac(p,u,6.64,.09)
  shop(p,l,36.4,7.12,'САЛОН КРАСОТЫ','#473437')
  board(p,l,50.6,3.12,5.63,.51,'ОБУВНАЯ МАСТЕРСКАЯ   КЛЮЧИ',wine)
  frame(p,50.6,1.56,.33,4.69,2.21,4,stone,true)
  shop(p,l,56.8,5.43,'OZON','#1648f5')
  frame(p,61.5,1.47,.32,2.42,2.58,2)
  p(61.04,1.67,.493,.75,1.12,.042,'#c11d31')
  shop(p,l,65.81,4.32,'WB','#b61d94')
 },true)
 span(avenue,7,2,(L,H,p,l)=>{
  rustication(p,L,'#723830')
  for(let u=1.49;u<96;u+=3.18){
   if((u>65&&u<70.1)||(u>72.82&&u<86.33)||(u>86.54&&u<90.3))continue
   frame(p,u,1.75,.216,1.98,2.16,2,milk,true)
   p(u,.63,.28,2.18,.118,.33,stone)
  }
  for(const u of [16,43,70,97])bay(p,u)
  for(const u of [6.2,22.4,45.9,57.8,83,109])ac(p,u,6.7,.14)
  shop(p,l,78.2,7.6,'ГОРЗДРАВ','#288647')
  for(const r of [0,1])p(83.27,3.14,.536,r?.36:1.25,r?1.25:.36,.15,'#4ded6c')
  shop(p,l,101.3,5.7,'Vaffel','#483429')
  shop(p,l,109.3,7.48,'ВкусВилл','#268449')
  for(const u of [68,88,118])frame(p,u,1.72,.28,3.31,2.19,3,milk,true)
  // Two separate ground-floor volumes already leave the passage open.
  arch(p,L+.98,3.5,.31,1.29,.28,stone)
 },true)
}
function shops(span:Span){
 span(strip,1,0,(L,H,p,l)=>{
  const apricot='#e89062',green='#41804c',navy='#323b51'
  p(L/2,1.92,.021,L,4.22,.194,apricot)
  p(L/2,.255,.158,L,.54,.12,iron)
  p(L/2,3.92,.174,L,.16,.19,milk)
  for(const [u,r] of [[3,2.72],[7.3,1.49],[12,3.12],[17,1.63],[22.38,3.59],[28,1.87],[34,3.97],[40.13,1.97]]){
   for(let i=-9;i<=9;i++){
    const a=i/9.5,h=r*.63*Math.sqrt(1-a*a)
    p(u+r*a,3.82+h/2,.024,r/9.47,h,.226,apricot)
   }
   for(let j=0;j<22;j++){
    const a=(j+.5)*Math.PI/22,dx=-r*Math.sin(a),dy=.63*r*Math.cos(a)
    p(u+r*Math.cos(a),3.82+.63*r*Math.sin(a),.174,.158,Math.hypot(dx,dy)*.152,.17,milk,Math.atan2(-dx,dy))
   }
  }
  shop(p,l,16.91,6.71,'ПЕЧКА-КОНДИТЕРСКАЯ',navy,'#ffb35e')
  shop(p,l,23.75,6.48,'ФРУКТСТОР',milk,green)
  p(23.79,2.55,1.089,6.61,.16,1.68,green)
  p(23.79,2.41,1.869,6.61,.23,.112,green)
  for(const j of [0,1,2]){
   const y=.52+j*.376,d=1.47-j*.27
   p(24.05,y,d,3.42,.26,.48,'#805a35')
   for(let i=-6;i<=6;i++)p(24.05+.26*i,y+.176,d,.211,.141,.322,['#e0bf39','#ca4226','#96ad41'][(i+6+j)%3])
  }
  shop(p,l,31.46,8.32,'SEDELICE COFFEE','#514c44','#f0cb74')
  board(p,l,31.46,3.93,7.35,.56,'FRENCH BAKERY','#514c44','#f0cb74')
  shop(p,l,38.62,5.36,'ВЫПЕКАЕМ НА МЕСТЕ','#594639','#f6c073')
 })
 span(strip,3,2,(L,H,p)=>{
  p(L/2,1.84,.02,L,3.96,.19,'#284b4a')
  for(let u=.21;u<L;u+=.46)p(u,1.87,.14,.05,3.72,.052,'#365a56')
  p(L/2,3.55,.29,L,.38,.34,'#a5a8a3')
  for(const u of [3,8,9,21,25,26,32,33,37])ac(p,u,2.86,.16)
 })
 span('w1018823574',0,8,(L,H,p,l)=>{
  p(8.8,1.77,.014,5.58,3.76,.138,'#d9c6a5')
  frame(p,8.47,1.27,.127,1.15,2.52,1)
  p(8.47,1.48,.246,.16,.16,.062,gold)
  board(p,l,8.47,2.8,2.48,.49,'МАНИКЮР    ПЕДИКЮР',milk,'#cc5983',.32)
  ac(p,10.26,2.67,.078)
  p(8.81,3.23,.192,5.43,.077,.082,gold)
 })
}
function fire(span:Span){
 const clay='#bf683d',red='#bb2925',tin='#929493'
 span(station,7,2,(L,H,p,l)=>{
  p(L/2,4.51,.034,L,9.36,.174,clay)
  p(L/2,.24,.192,L,.49,.18,wine)
  p(L/2,9.1,.31,L+.43,.29,.69,bronze)
  for(let i=0;i<4;i++){
   const u=2.2+i*4.2
   p(u,1.87,.22,3.94,3.84,.184,iron)
   for(const k of [-1,1]){
    const a=u+k*.913
    p(a,1.77,.376,1.795,3.55,.192,red)
    frame(p,a,2.38,.518,1.55,1.27,2,iron)
    for(const x of [.23,.66,1.09,1.52])p(u+k*x,.87,.508,.08,1.58,.07,'#95221e')
    p(u+k*.15,1.21,.591,.055,.32,.095,iron)
   }
   p(u,3.83,.47,.76,.17,.52,'#e6dfcc')
   p(u,3.83,.75,.61,.11,.051,'#ffe4ae')
  }
  for(const u of [2.1,6.3,10.5,14.7,19,22.18])for(const y of [5.15,7.58])frame(p,u,y,.208,2.52,1.68,3)
  for(const u of [.19,8.45,17.16,L-.16])p(u,4.47,.31,.116,8.89,.13,tin)
  frame(p,19.48,1.68,.181,2.46,1.69,3)
  board(p,l,22.66,2.72,1.07,.57,'71А','#16599b')
  // Planters and timber seats beyond the fire engine aprons.
  for(const u of [30.18,32.42,34.65]){
   p(u,.327,2.16,1.54,.68,1.55,'#666b6c')
   p(u,.699,2.16,1.64,.095,1.65,tin)
   p(u,.76,2.16,1.39,.06,1.37,'#4a3729')
   for(let i=0;i<4;i++)p(u,.46,3.02+i*.094,1.78,.08,.08,'#845036')
  }
  for(let i=0;i<=33;i++)p(L+.44+i*.165,1.2,.09,.043,2.41,.061,iron)
  for(const y of [.41,1.68,2.12])p(L+3.14,y,.071,5.59,.072,.084,iron)
 })
 span(station,2,0,(L,H,p)=>{
  p(L/2,4.52,.03,L,9.34,.185,clay)
  for(let u=2.1;u<L-1;u+=3.7)frame(p,u,6.11,.182,.82,.87,1,stone)
 })
 span('w558223472',1,0,(L,H,p)=>{
  const m=L/2
  p(m,H+.29,-3.3,L+.79,.58,7.51,bronze)
  p(m,H+1.75,-3.3,3.77,2.81,3.76,russet)
  for(let x=-3;x<=3;x+=1.5)for(const d of [-6.26,-.32])p(m+x,H+1.78,d,.13,2.56,.13,iron)
  for(const d of [-6.26,-.32])p(m,H+1.57,d,6.14,.09,.08,iron)
  p(m,H+3.18,-3.3,L+.88,.21,7.61,iron)
  p(m,H+4.68,-3.3,.073,3.02,.071,tin)
  for(const y of [10.16,12.74])for(const u of [1.56,L-1.56])frame(p,u,y,.24,1.08,1.84,2,milk)
 })
}
function chapel(span:Span){
 const ochre='#d6ad68',slate='#394658'
 function niche(p:Put,u:number,y:number,r:number,h:number,d:number){
  frame(p,u,y-h*.5,d,2*r,h,2,iron)
  for(let i=-5;i<=5;i++){
   const dx=i*r/5.5,H=Math.sqrt(r*r-dx*dx)
   p(u+dx,y+H*.5,d,r/5.47,H,.14,'glass')
  }
  arch(p,u,y,d+.093,r+.107,.236,milk)
  for(const k of [-1,1])p(u+k*(r+.107),y-h*.5,d+.09,.227,h,.22,milk)
  for(let i=-3;i<=3;i++)p(u+i*r*.25,y-h*.5,d+.178,.021,h,.043,iron)
  p(u,y-h,d+.17,2*r+.42,.14,.29,milk)
 }
 span('w48125186',13,12,(L,H,p)=>{
  const center=L/2,m=L-4.61
  // Only the two visible tiers. The top of the sanctuary is out of shot.
  p(center,5.02,-9.91,L,10.25,20.02,'#e2bf83')
  for(const y of [.3,.57,.77,9.87,10.18])p(center,y,.246,L+.41,.157,.591,milk)
  for(const u of [.38,L-.38])p(u,5,.213,.78,9.93,.433,milk)
  for(const u of [2.37,6.91,m-3.92,m,m+3.06]){
   if(u!==m)niche(p,u,4.27,1.08,2.81,.23)
   niche(p,u,8.24,1.19,2.58,.23)
  }
  p(m,3.32,.264,3.44,4.68,.214,iron)
  p(m,3.17,.45,2.93,4.34,.16,bronze)
  for(const k of [-1,1])p(m+k*1.78,3.32,.27,.24,4.65,.347,milk)
  // Shallow curved canopy with flanking brackets.
  for(let i=-9;i<=9;i++){
   const x=i*.25
   p(m+x,5.86-x*x*.062,1.04,.27,.142,2.11,iron,Math.atan(-.124*x))
  }
  for(const j of [-1,1]){
   p(m+j*2.04,5.14,.47,.069,1.16,.087,iron)
   p(m+j*2.04,5.47,1.04,.069,.081,1.76,iron)
  }
  steps(p,m,3.92,7,1.3)
  for(const k of [-1,1]){
   const u=m+k*2.31
   p(u,1.94,2.08,.103,3.89,.103,iron)
   p(u,.45,2.08,.25,.91,.241,iron)
   p(u,3.23,2.08,1.17,.082,.089,iron)
   for(const s of [-1,0,1]){
    const x=u+s*.53,y=s?3.58:4.03
    p(x,y,2.08,.34,.57,.35,'#efe8d2')
    for(const j of [-1,1])p(x,y+j*.295,2.08,j===1?.52:.38,.086,.45,iron)
    p(x,y+.43,2.08,.068,.246,.066,iron)
   }
  }
 })
 span('r9157358',13,12,(L,H,p)=>{
  const m=L*.5
  p(m,3.19,.02,L,6.65,.211,ochre)
  p(m,.28,.14,L,.28,.37,milk)
  for(let i=0;i<18;i++){
   const d=5.68-i*.308
   for(const j of [-1,1])p(m,H+i*.152,-5.68+d*j,L+.28,.19,.349,slate)
  }
  for(const u of [2.5,6.4,10.1,22,26.3,L-2.16]){
   niche(p,u,2.42,.584,1.61,.251)
   p(u,5.78,-.54,2.06,2.94,1.57,ochre)
   frame(p,u,5.62,.343,1.19,1.92,2)
   p(u,7.25,-.59,2.36,.18,2.34,slate)
  }
  p(m,3.12,.89,5.81,6.53,2.02,ochre)
  niche(p,m,5.02,.98,1.85,2.09)
  frame(p,m,1.42,2.13,1.92,2.71,2,bronze)
  p(m,2.96,2.66,3.15,.18,1.74,iron)
  for(const j of [-1,1]){
   p(m+j*1.32,1.47,3.35,.11,2.91,.115,iron)
   frame(p,m+j*4.06,3.19,.381,1.41,2.26,2,bronze)
   steps(p,m+j*4.06,1.91,13,.87)
   p(m+j*4.06,4.59,1.51,2.21,.18,3.14,iron)
  }
 })
 span('r9157358',12,11,(L,H,p)=>{
  p(L/2,2.11,.019,L,4.29,.171,ochre)
  p(L/2,4.11,.248,L,.18,.49,milk)
  frame(p,.95,1.38,.225,1.48,2.73,1,bronze)
 })
 span('r9157358',11,10,(L,H,p,l)=>{
  p(L/2,2.12,.014,L,4.32,.187,ochre)
  for(const h of [.33,3.85,4.11])p(L/2,h,.248,L,.169,.48,milk)
  for(const u of [.97,2.58]){
   p(u,2.08,.18,1.44,2.36,.15,milk)
   p(u,2.08,.282,1.17,2.11,.12,'#e1d9ca')
   for(const y of [.88,3.28])p(u,y,.319,1.52,.151,.28,milk)
  }
  board(p,l,3.85,3.02,1.09,.53,'73','#354767')
 })
}
function yard(span:Span){
 span('w31560272',9,6,(L,H,p)=>{
  const m=L/2
  p(m,1.52,.021,L,3.62,.167,sand)
  p(m,.26,.137,L,.63,.097,wine)
  p(m,3.27,.266,L,.083,.081,gold)
  for(let i=0;i<7;i++){
   const u=L*(i+.5)/7
   if(i===3)continue
   frame(p,u,1.89,.192,1.87,1.84,3)
   for(let j=-5;j<=5;j++)p(u+j*.165,1.87,.336,.029,1.79,.03,iron)
  }
  p(m,1.24,.163,1.55,2.47,.26,bronze)
  p(m,2.57,.66,2.81,.15,1.41,iron)
  for(const j of [-1,1])p(m+j*1.26,1.72,.26,.68,.54,.08,j<0?milk:'#3c627b')
  for(const u of [4.67,L-4.67])for(let i=0;i<8;i++){
   const y=3.26+i*2.98
   p(u,y,.62,3.21,.14,1.34,stone)
   p(u,y+.54,1.24,3.18,1.05,.14,i%3?milk:'#888782')
   for(const j of [-1,1])p(u+1.54*j,y+.54,.61,.11,1.06,1.22,milk)
  }
 })
 span('w31560273',0,8,(L,H,p,l)=>{
  const u=L-3.5
  for(let i=0;i<9;i++){
   const y=3.27+i*2.86
   p(u,y+.57,.61,4.6,1.14,1.28,'#949591')
   frame(p,u,y+1.93,1.17,4.51,1.61,5)
  }
  p(u-4.39,1.17,1.38,.08,2.4,.08,iron)
  board(p,l,u-4.39,2.11,1.13,.49,'ДЕТИ',gold,iron,1.38)
 })
}

function courts(span:Span){
 const cream='#e0ccae',basalt='#666467',cornice='#f0e3cc',oldWhite='#ede9da'
 span('w130980303',5,4,(L,H,p)=>{
  p(L/2,H*.5,.019,L,H+.08,.152,cream)
  p(L/2,1.42,.121,L,3.16,.117,basalt)
  for(const y of [3.09,5.89,9.08,H-.41,H-.09])p(L/2,y,.23,L,.145,.37,cornice)
  for(let x=.12;x<L;x+=.44)p(x,H-.23,.314,.16,.27,.26,cornice)
  for(let i=0;i<7;i++){
   const u=L*(i+.5)/7
   for(const y of [4.47,7.53,10.68,12.87])frame(p,u,y,.196,i%3===0?1.41:1.81,y>12.7?1.31:1.74,i%3===0?2:3,oldWhite)
   if(i===1||i===3)continue
   p(u,1.17,.205,2.23,2.3,.133,cornice)
   frame(p,u,1.14,.32,1.89,2.15,3,bronze,true)
  }
  for(const u of [4.61,10.89]){
   p(u,1.25,.24,2.11,2.61,.14,oldWhite)
   frame(p,u,1.22,.35,1.84,2.4,2,bronze,true)
   for(const k of [-1,1])p(u+k*.14,1.27,.486,.041,.48,.041,stone)
  }
  // The board is visible across the road. The lettering is too small to read.
  p(4.61,2.74,.381,2.84,.49,.16,'#723342')
  p(4.61,2.55,.46,2.83,.046,.15,oldWhite)
  for(const u of [.19,8.79,15.95])p(u,6.91,.39,.122,13.88,.112,'#898881')
 })
 span('w130980302',2,0,(L,H,p)=>{
  const m=L/2
  p(m,H*.5,.03,L,H+.04,.156,cream)
  for(let y=.54;y<H;y+=.57)p(m,y,.11,L,.023,.032,'#b5a285')
  for(const y of [.44,3.87,9.66,15.46,H-.2])p(m,y,.207,L,.168,.364,cornice)
  for(let i=0;i<7;i++){
   const u=L*(i+.5)/7
   for(let j=0;j<5;j++){
    const y=2.21+j*2.95
    if(j===0&&i===3)continue
    frame(p,u,y,.211,1.45,1.86,2,oldWhite)
    p(u,y-.954,.318,1.68,.078,.44,stone)
    if(j<2||(i!==1&&i!==5))continue
    p(u,y-1.07,.624,2.58,.174,1.31,cornice)
    p(u,y-.26,1.22,2.61,.136,.178,cornice)
    for(let t=-6;t<=6;t++){
     p(u+t*.2,y-.657,1.21,.084,.76,.1,cornice)
     p(u+t*.2,y-.71,1.21,.129,.231,.134,cornice)
    }
   }
  }
  ac(p,2.45,5.84,.13)
  p(m,2.14,.224,2.13,2.83,.187,'#3c3028')
  for(const k of [-1,1]){
   p(m+k*.51,2.06,.355,.94,2.38,.14,'#603e2f')
   p(m+k*.122,2.03,.45,.044,.47,.04,gold)
   p(m+k*1.29,2.17,.352,.38,2.76,.47,cornice)
   for(const y of [1,3.39])p(m+k*1.29,y,.374,.55,.18,.522,oldWhite)
   p(m+k*1.86,1.9,.32,.51,.52,.124,'#45474b')
  }
  p(m,3.64,.391,3.42,.279,.842,cornice)
  p(m,3.81,.444,3.64,.127,.93,stone)
  steps(p,m,3.41,5,1.18)
 })
 span('w130980302',4,3,(L,H,p)=>{
  // Only the corner was visible from here. Leave the map-based shops beyond it toggleable.
  p(1.98,2.54,.052,3.96,5.27,.12,'#cdb795')
  p(1.98,.53,.142,3.96,1.17,.153,'#704e40')
  for(const y of [.43,.88,1.12,2.13,3.21,4.23])p(1.98,y,.128,3.96,.043,.078,'#917c64')
  p(.34,6.78,.293,.156,13.62,.149,'#8c8e88')
  p(2.48,.89,.266,1.36,1.76,.12,iron)
  p(2.48,1.99,.214,1.36,.18,.286,stone)
  arch(p,2.48,2,.284,.677,.189,cornice)
  arch(p,2.48,2,.255,.817,.078,stone)
  ac(p,3.47,3.76,.15)
 })
 const shed='w509499156',blue='#346b8c'
 for(const [a,b] of [[1,0],[0,5],[5,4],[4,3],[3,2],[2,1]]){
  span(shed,a,b,(L,H,p)=>{
   p(L/2,H*.5,.021,L,H+.15,.146,'#c7cbd0')
   p(L/2,H,.14,L+.19,.25,.289,blue)
   p(L/2,.13,.12,L,.276,.123,'#777771')
   for(let u=.06;u<L;u+=.143)p(u,H,.278,.043,.218,.057,'#5083a4')
   if(a!==0)return
   p(2.08,1.42,.147,1.13,2.84,.102,iron)
   p(2.08,1.401,.217,1.063,2.79,.072,'#568ab0')
   p(1.69,1.24,.304,.148,.048,.092,iron)
   p(1.12,2.52,.165,.618,.44,.101,'#204785')
   for(const [u,y,w,h] of [[.51,.65,.78,.5],[.51,2.36,.77,.66],[2.08,2.48,.77,.37]]){
    p(u,y,.27,w,h,.056,u>1?blue:'#787e82')
    for(let j=-3;j<=3;j++)p(u,y+h*j*.124,.31,w-.05,.023,.051,u>1?'#86a6bb':'#a0a2a2')
   }
   for(let i=0;i<9;i++)p(2.08,1.66+i*.04,.281,.416-.044*i,.041,.031,gold)
   p(2.08,1.82,.329,.039,.18,.035,iron,-.38)
  })
 }
}
export const lenPlus:Street={
 facades:{
  [west]:{style:'russet',colors:['#d2aa76']},w28943918:{style:'russet',colors:['#cfaa78']},
  w31560272:{style:'brick',colors:['#dbc28a']},w31560273:{style:'brick',colors:['#d8c497']},
  [strip]:{style:'service',colors:['#e79c6f']},w1018823574:{style:'ochre',colors:['#e3cbac']},
  [station]:{style:'ochre',colors:['#c87443']},
  w130980303:{style:'ochre',colors:['#dec8a8']},w130980302:{style:'ochre',colors:['#d7c3a6']},
  w509499156:{style:'service',colors:['#c7cbd0']},
  r9157357:{style:'ochre',colors:['#e0b970']},w48125186:{style:'ochre',colors:['#e5c182']}
 },
 estimatedRetail:{w130980302:[4],w554535559:[3],w28943918:[5,7],'w28943918-p2':[5],w1018823574:[7]},
 paving:[
  ['w130980303',5,4,0,21.8,0,2.46,'paving_stones'],['w130980302',2,0,9.24,13.61,0,4.6,'concrete'],
  [strip,1,0,1,42.1,0,3.68,'paving_stones'],[station,7,2,0,17.68,0,5.5,'concrete'],
  [avenue,7,2,0,122.9,0,4.16,'paving_stones'],[west,2,1,0,113.8,0,3.23,'paving_stones'],
  ['w48125186',13,12,0,19,0,4.36,'paving_stones'],['r9157358',13,12,0,32,0,5.91,'paving_stones']
 ],
 trees:[
  [3204,-3354,12,3.94],[3190,-3357,10,3.47],[3237,-3330,13,3.91],[3241,-3344,12,4.36],
  [3238.78,-3340.63,2.41,1.43],[3238,-3339,1.99,1.52],[3247,-3347,13,3.95],
  [2896,-3553,11,3.9],[2904,-3549,13,3.8],[2912,-3546,13,3.9],[2919,-3542,11,3.58],
  [2927,-3538,11,3.35],[2934,-3535,14,4.11],[2943,-3531,12,3.6],[2956,-3525,11,3.32],
  [2965,-3521,12.8,3.8],[2978,-3515,13,4.1],[2991,-3509,11,3.4],[3004,-3503,12,3.77],
  [2960,-3345,12,3.52],[2963,-3352,11,3.18],[2967,-3359,13,3.65],[2971,-3366,10,3.14],[2974,-3373,12,3.89],
  [2918,-3359,11,3.37],[2911,-3348,12,3.71],[2913,-3354,10,2.78],[2908,-3388,13,4.11],[2898,-3392,14,4.35],
  [2901.28,-3378.3,12,3.93],[2909,-3375,11,3.71],[3093,-3460,1.66,.98],[3095,-3459,1.54,.85],[3097,-3458,1.67,.88]
 ],
 detail({span}){blocks(span);shops(span);fire(span);chapel(span);yard(span);courts(span)}
}
