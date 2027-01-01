import type {Street} from './street-kit.ts'
import {type Tools,type Put,frame,ac,steps} from './frontage.ts'

const shell='#e3dfd2',stone='#635f5a',steel='#aaaead',black='#242b30',white='#fffdf5'
const podium='r2138177'

// Southern arc. Each pair of storeys follows its own narrowing footprint.
// The central recess has a separate return at the western red band.
const floors:[number,number,number,number?][]=[
 [78,19,41,36],[80,19,41,35],[79,17,39,32],[76,3,24,17],
 [75,3,23,16],[74,20,38,32],[71,2,17,13],[70,3,16,13],
 [69,11,22,20],[44,3,12,11],[35,1,7],[84,3,5]
]
function ribbons(span:Tools['span']){
 floors.forEach(([id,first,last,red],i)=>{
  for(let e=first;e<=last;e++){
   if(i<6&&red&&(e===red-1||e===red+1))continue
   span('r21381'+id,e,e-1,(w,h,p)=>{
    if(e===red){
     p(w/2,h-3.24,.1,w,6.48,.19,'#a03027')
     for(let j=1;j<=3;j++)p(j*w/4,h-3.24,.21,.045,6.48,.05,'#78241e')
     return
    }
    for(let r=0;r<(i===11?1:2);r++){
     const y=h-r*3.24,n=Math.max(1,Math.round(w/1.45))
     p(w/2,y-1.97,.09,w+.04,2.52,.16,'glass')
     p(w/2,y-.56,.18,w+.06,1.12,.32,shell)
     p(w/2,y-1.11,.34,w+.06,.065,.093,'#bab4a9')
     p(w/2,y-2.68,.19,w,.07,.07,'#504f4c')
     for(let j=0;j<n;j++){
      p(w*(j+.04)/n,y-2.17,.205,j%4===0?.17:.058,2.13,.086,j%4===0?'#928f86':black)
      if(j%2===0)p(w*j/n,y-.56,.35,.024,1.1,.03,'#adaba7')
     }
    }
   })
  }
 })
}

function rail(p:Put,u:number,base:number,d:number,len:number,slope=0){
 const n=Math.ceil(len/1.38)
 for(let i=0;i<=n;i++){
  const x=len*(i/n-.5)
  p(u+x,base+.507+x*slope,d,.052,1.03,.052,steel)
 }
 for(const k of [.32,.62,1.02])p(u,base+k,d,len*Math.hypot(1,slope),.054,.055,steel,Math.atan(slope))
}

function landings(span:Tools['span']){
 for(let i=44;i>=28;i--){
  span(podium,i,i-1,(w,h,p)=>{
   p(w/2,3.17,.06,w,6.6,.1,stone)
   p(w/2,.14,.23,w,.5,.41,'#43413d')
   for(const y of [1.66,4.95])frame(p,w/2,y,.22,w-.13,2.43,Math.ceil(w/1.48),'#414648',true)
   p(w/2,3.57,1.03,w+.09,.23,2.15,'#b5b0a4')
   p(w/2,3.48,2.12,w+.06,.11,.075,black)
   p(w/2,6.32,.26,w+.08,.29,.55,shell)
   if(i!==43)rail(p,w/2,3.68,2.05,w)
   for(let k=1;k<w;k+=2.42)p(k,3.436,1.55,.26,.034,.18,'#fff0c8')
   for(let k=.12;k<w;k+=4.55)p(k,1.68,.5,.24,3.58,.37,'#958d81')
  },true)
 }
 // Switchback stair in front of the west end of the arcade.
 span(podium,43,42,(w,h,p)=>{
  for(let i=0;i<24;i++){
   const up=i>=12,t=i%12,dx=up?-1:1
   const x=3.1+dx*(t-5.5)*.315,y=(i+1)*3.68/24,d=up?2.79:4.42
   p(x,y-.103,d,.343,.207,1.57,'#a49f98')
   p(x,y,d,.32,.035,1.58,shell)
   if(!t)for(const railZ of [d-.74,d+.74])rail(p,3.1,y+.843,railZ,3.78,dx*3.68/7.56)
  }
  p(5.8,1.73,3.605,1.62,.22,3.2,steel)
  p(.7,3.57,2.785,1.12,.22,1.56,steel)
  rail(p,6.03,1.84,5.16,1.3)
  rail(p,w*.59,3.68,2.05,w*.81)
  for(const d of [2.12,5.06])p(6.4,.9,d,.19,1.92,.23,steel)
 },true)
}

function parasol(p:Put,u:number,d:number){
 p(u,1.36,d,.07,2.72,.07,'#95816a')
 p(u,.1,d,.6,.17,.6,'#484742')
 for(let i=0;i<8;i++){
  const r=1.61-.19*i
  p(u,2.54+.057*i,d,r*2,.072,r*2,'#fcf7e3',0,.16)
 }
 p(u,2.466,d,3.23,.16,3.23,shell,0,.16)
 p(u,.82,d,1.28,.095,.79,'#876952')
 for(const k of [-1,1]){
  p(u+.84*k,.43,d,.45,.12,.55,'#684d36')
  p(u+1.04*k,.62,d,.08,.58,.55,'#805e45')
  for(const a of [-.15,.15])p(u+.84*k+a,.22,d,.041,.43,.41,black)
 }
}

function shops(span:Tools['span']){
 span(podium,42,41,(w,h,p,l)=>{
  steps(p,w*.52,3.9,3,1.21)
  frame(p,w*.52,1.56,.66,3.55,2.22,4,'#ad281c',true)
  for(const side of [-1,1])p(w*.52+side*1.84,1.62,.77,.22,2.47,.22,'#c92722')
  p(w*.52,2.98,.75,6.34,.93,.33,'#b52f22')
  l(w*.52-.85,2.99,.93,4.49,.83,'EUROSPAR',white,'#c12b22')
  l(w*.52+2.2,2.99,.93,1.62,.68,'Express',white,'#16714b')
  for(let i=0;i<9;i++)p(w*.52+2.12+i*.23,.223-i*.022,1.21,.24,.454-i*.044,1.24,steel)
 },true)
 span(podium,41,40,(w,h,p,l)=>{
  l(2.89,3,.82,4.21,.79,'Изи Паб','#282423','#f4daa2')
  p(2.89,2.53,1.1,4.39,.11,1.36,'#322a28')
  steps(p,3,3,3,1.16)
  frame(p,3,1.43,.66,1.9,2.02,2,black,true)
  l(9.6,3,.82,5.35,.8,'ЛАБОРАТОРИЯ',white,'#325875')
  frame(p,9.6,1.43,.65,2.3,2.18,2,'#e3e6e5',true)
 },true)
 span(podium,39,38,(w,h,p,l)=>{
  for(const x of [2.56,7.02]){
   p(x,2.92,.65,4.33,.9,.31,'#f3f5ea')
   l(x,2.93,.813,4.18,.83,'ВкусВилл','#f8f8ee','#208345')
  }
  steps(p,4.9,3.6,3,1.75)
  for(let i=0;i<3;i++)p(4.9,.436-.155*i,2.074+.32*i,3.58,.059,.047,'#ffc92e')
  frame(p,4.9,1.49,.77,2.06,2.06,2,white,true)
  for(const k of [-1,1]){
   const x=4.9+k*1.06
   p(x,1.51,.88,.11,2.09,.12,white)
   for(let a=0;a<4;a++)p(4.9+k*.48,1.49,.89,.195,.195,.037,'#ffda21',a*.39)
   for(let a=0;a<6;a++)p(x+k*(.3+.133*a),1.52,.482,.131,1.94,.08,a%2?'#408b52':'#358146')
  }
  for(const u of [9.15,10.21])ac(p,u,.59,.48)
 },true)
 span(podium,38,37,(w,h,p,l)=>{
  l(w/2,5.82,.63,6.69,.9,'C O L I Z E U M','#191f2a','#f1efdd')
  for(const u of [2.06,5.82])parasol(p,u,3.65)
  for(let i=0;i<8;i++){
   p(.45+i*.93,.32,5.71,.89,.64,.53,'#705549')
   p(.45+i*.93,.82,5.71,.91,.51,.59,i%2?'#586031':'#475c36')
  }
 },true)
 span(podium,37,36,(w,h,p,l)=>{
  const x=2.78
  steps(p,x,4.13,4,1.33)
  for(const side of [-1,1])p(x+side*1.65,1.77,.92,.46,2.42,.79,'#17181b')
  p(x,3.02,.88,3.78,.87,.91,'#121418')
  frame(p,x,1.603,.79,2.73,1.97,2,black,true)
  for(const a of [-.16,.16])p(x+a,1.56,.959,.031,.81,.057,steel)
  l(x,3.02,1.35,3.66,.794,'EIN  BEAUTY','#14171a','#faf8eb')
  for(const [i,name] of ['nail&nail','cosmetology','brow&make'].entries()){
   const u=6.08+3.14*i
   frame(p,u,1.56,.627,2.91,2.2,2,black,true)
   p(u,2.99,.7,3.13,.77,.32,black)
   l(u,2.99,.87,3.05,.7,name,black,white)
  }
  p(9.15,.256,1.76,9.77,.226,1.36,'#979597',-.063)
  rail(p,9.15,.367,2.38,9.77,-.063)
  rail(p,9.15,.367,1.12,9.77,-.063)
  for(const u of [14.21,15.37])ac(p,u,.58,1.15)
 },true)
 span(podium,36,35,(w,h,p,l)=>{
  l(3.3,2.98,.81,5.09,.73,'СТУДИЯ КРАСОТЫ','#333032','#e6c67b')
  for(let i=0;i<5;i++)ac(p,1.08+i*1.1,.54,1.28)
  for(let i=0;i<32;i++){
   const u=.23+.29*i,d=2.61+Math.sin(i*5)*.23
   p(u,.21,d,.31,.32,.34,i%3?'#485626':'#6a762d')
   p(u,.41+.05*Math.sin(i),d,.16,.158,.18,i%4?'#c42732':'#ed6048',i*.3)
  }
 },true)
}

export const griz:Street={
 facades:{r2138189:{style:'ivory',colors:[shell,'#dedad1']}},
 paving:[[podium,43,41,0,20,0,5.5,'concrete'],[podium,41,39,0,19.8,0,3.1,'paving_stones'],
  [podium,39,37,0,20.5,0,5.62,'paving_stones'],[podium,37,36,0,16.8,0,2.7,'concrete']],
 trees:[[4110,-1010.1,2.1,1.13],[4113,-1010.3,1.77,1.12],[4131,-1013.2,1.7,.88],
  [4133,-1013.3,1.81,.79],[4149,-1014.4,1.73,1.05],[4154,-1015.8,1.52,.86],
  [4155.6,-1016,1.66,1.13],[4183,-1020.7,1.48,.89],[4186,-1021.3,1.51,.86],[4189,-1022,1.71,.88]],
 detail({span}){ribbons(span);landings(span);shops(span)}
}
