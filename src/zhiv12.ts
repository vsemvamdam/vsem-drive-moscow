import {type Put,type Tools,frame,ac} from './frontage.ts'
import type {Street} from './street-kit.ts'

const iron='#646968',cream='#e9e7df',white='#faf9f3',steel='#879295',ink='#3c4245',sill='#b3b4ae'
const annex='w305513234',first='w186373200',second='w27546283'
type Span=Tools['span']

// The observed frontage is the short west wall. The two shops on the long
// south wall remain switchable with the other unconfirmed map entries.
function awning(p:Put,L:number,outerLeft=0,outerRight=0,depth=1.54){
 const x=(L+outerRight-outerLeft)/2,w=L+outerLeft+outerRight
 p(x,3.504,depth/2,w,.472,depth,white)
 p(x,3.214,depth/2,w,.101,depth,'#d1d1c8')
 p(x,3.782,depth/2,w,.092,depth+.018,'#b73735')
 p(x,3.845,depth/2,w,.045,depth+.009,'#deded8')
 p(x,3.149,depth-.04,w,.048,.086,'#adafab')
}
function flowers(p:Put,x:number,d:number){
 const pot='#b5aea1',leaf='#44623b'
 p(x,.09,d,.85,.18,.83,pot)
 p(x,.31,d,.71,.37,.69,'#988d81')
 for(let j=0;j<3;j++)p(x,.502+.084*j,d,1.02+.086*j,.091,.75+.078*j,pot)
 p(x,.763,d,1.18,.14,.86,leaf)
 const colors=['#fc7895','#d42765','#f04e97','#f9acbe']
 for(let j=0;j<18;j++){
  const a=2*Math.PI*j/18,u=x+.573*Math.sin(a),v=d+.395*Math.cos(a)
  const h=.78+.083*Math.cos(5*a)
  p(u,h,v,.244,.25,.189,leaf,.31*Math.sin(a),a)
  p(u,h+.09,v+.052,.172,.144,.193,colors[j%4],a,.71*a)
  p((u+x)*.5,h+.183,(v+d)*.5,.183,.161,.163,colors[(j+2)%4],a+.7,a)
 }
}
function windowBay(p:Put,u:number,w:number,door=false){
 const bottom=door?.088:.64,h=2.754-bottom
 // Deep reveals with a white transom, metal kick plate and pull handles.
 p(u,(bottom+2.754)/2,.109,w+.29,h+.224,.25,'#c5a578')
 frame(p,u,bottom+h/2,.266,w,h,door?2:3,white,true)
 for(const k of [-1,1])p(u+k*(w/2+.062),bottom+h/2,.339,.133,h+.22,.114,cream)
 p(u,2.808,.366,w+.284,.114,.196,cream)
 if(door){
  p(u,.234,.387,w,.29,.081,white)
  for(const k of [-1,1])p(u+k*.142,1.184,.448,.045,.61,.056,'#596469')
  p(u,.066,.738,w+.34,.12,1.124,sill)
  p(u,.121,.79,w+.01,.038,.765,'#55554e')
 }else{
  p(u,bottom-.083,.357,w+.404,.144,.553,cream)
  p(u,1.099,.372,w,.061,.072,white)
 }
}
function pharmacy(span:Span){
 const sand='#d7b47b',green='#208449'
 span(annex,9,8,(L,_H,p)=>{
  p(L/2,1.615,.021,L,3.37,.124,sand)
  p(L/2,.196,.081,L,.463,.147,'#9f8b76')
  for(let j=0;j<24;j++)p(L/2,.532+.106*j,.093,L,.012,.028,'#c5a678')
  for(const u of [3.68,9.82,19.74])windowBay(p,u,1.61,true)
  for(const u of [7.13,16.54])windowBay(p,u,2.498)
  flowers(p,1.194,1.44)
  p(L/2,.029,3.822,L,.057,.219,sill)
  for(let i=0;i<=8;i++){
   const x=.664+i*2.594
   p(x,.016,6.49,.076,.03,4.873,'#d7d7cf')
   if(i<8)p(x+1.297,.069,4.6,1.73,.14,.141,sill)
  }
 },true)
 // A common roof datum keeps the red top trim continuous on sloping ground.
 span(annex,9,8,(L,_H,p,l)=>{
  awning(p,L,1.54,1.54)
  for(const u of [1.38,3.68,7.13,9.82,13.3,16.54,19.74]){
   p(u,3.135,1.18,.47,.075,.298,ink)
   p(u,3.09,1.18,.364,.035,.203,'#ffe5b6')
  }
  for(let j=0;j<12;j++)p(L*j/12,3.501,1.554,.022,.473,.04,'#d7d8d3')
  p(3.859,3.49,1.59,4.543,.472,.103,white)
  l(3.859,3.49,1.655,4.466,.484,'АПТЕКА',white,green)
  for(const k of [0,1])p(1.062,3.492,1.63,k?.482:.153,k?.153:.482,.127,green)
  // Only the colours of these plaques and the gold lettering were legible.
  for(const [u,w,tint] of [
   [7.167,2.86,'#854a9b'],[10.38,2.53,'#bd9142'],[13.86,3.23,'#347a4b'],
   [16.91,2.28,'#f6f5ed'],[19.944,3.246,'#b74543']
  ] as const){
   p(u,3.484,1.563,w+.11,.452,.082,'#cbccc8')
   p(u,3.484,1.631,w,w===2.53?.229:.39,.084,tint)
  }
 })
 span(annex,10,9,(L,_H,p)=>{
  p(L/2,1.629,.034,L,3.654,.158,sand)
  p(L/2,.164,.116,L,.416,.155,'#9f8b76')
  for(let j=0;j<24;j++)p(L/2,.532+.106*j,.114,L,.011,.031,'#c5a678')
 },true)
 // The shallow step on the back wall has both an inside and an outside
 // corner. At the inside corner shorten the return by the depth of the canopy.
 for(const [a,b,extension] of [[10,9,0],[8,7,0],[6,5,.6],[5,4,.51],[4,3,1.12],[3,2,1.54],[2,1,0]] as const){
  span(annex,a,b,(L,_H,p)=>awning(p,L,0,extension))
 }
 span(annex,7,6,(L,_H,p)=>awning(p,L,-1.54,1.54))
}
function glazing(p:Put,u:number,y:number,w:number,d:number,tone:string,panes:number){
 p(u,y,d,w,1.662,.13,'glass')
 for(let i=0;i<=panes;i++)p(u-w/2+w*i/panes,y,d+.073,.061,1.731,.065,tone)
 for(const dy of [-.84,.43,.84])p(u,y+dy,d+.091,w+.081,.061,.078,tone)
}
function tower(p:Put,L:number,H:number,annexed:boolean){
 const stone='#c8c3b6',shadow='#626563'
 const slots=annexed?[.195,.805]:[.126,.341,.659,.874]
 const w=annexed?5.49:4.773,floor=H/12
 for(let j=0;j<=12;j++)p(L/2,j*floor,.045,L,.063,.116,'#a9a69c')
 for(let i=0;i<slots.length;i++){
  const u=L*slots[i]
  for(const s of [-1,1]){
   const lift=annexed?3.77:.14
   p(u+s*(w*.5+.086),(lift+H)/2,.439,.173,H-lift,.87,stone)
  }
  for(let j=annexed?2:1;j<12;j++){
   const y=j*floor
   p(u,y,.527,w+.288,.171,1.11,cream)
   p(u,y+.523,1.016,w,.941,.156,white)
   p(u,y+.195,1.104,w,.084,.052,'#c8c9c0')
   const dark=(3*i+j)%9===3
   const tint=(i+2*j)%6===1?steel:cream
   if(!dark)glazing(p,u,y+1.873,w-.134,.95,tint,i%2?5:6)
   else{
    p(u,y+1.8,.17,w-.134,1.713,.167,shadow)
    glazing(p,u,y+1.865,w-.36,.343,iron,4)
    p(u,y+.596,1.143,w-.06,.724,.076,'#585c59')
    for(let k=0;k<14;k++)p(u-w*.48+k*w*.96/13,y+.53,1.194,.031,.847,.03,steel)
   }
   if(j===11)p(u,H-.117,.462,w+.344,.257,1.132,white)
  }
 }
 for(let j=annexed?2:1;j<12;j++){
  const x=L/2,y=j*floor
  if(annexed){
   for(const s of [-1,1])frame(p,x+1.891*s,y+1.461,.136,1.87,1.61,2,cream)
   if(j%3!==1)ac(p,x+(j%2?3.431:-3.431),y+.627,.115)
  }else{
   frame(p,x,y+1.464,.15,1.847,1.68,2,white)
   if(j%3!==0)ac(p,x+(j%2?1.603:-1.603),y+.828,.142)
  }
 }
 p(L/2,H-.113,.167,L,.193,.438,sill)
}
export const zhiv12:Street={
 facades:{
  w642976402:{style:'slab',colors:['#cdc8bc']},
  w27546283:{style:'slab',colors:['#cbc6b9']}
 },
 estimatedRetail:{w305513234:[8]},
 paving:[
  [annex,9,8,-.32,22.45,0,3.83,'paving_stones'],
  [annex,9,8,.015,22.158,3.83,9.86,'asphalt']
 ],
 trees:[[-601,-1214,9.32,2.81],[-597,-1212,10.07,3.25],[-592,-1210,9.45,2.73]],
 detail({span}){
  pharmacy(span)
  span(first,3,0,(L,H,p)=>tower(p,L,H,true))
  span(second,3,2,(L,H,p)=>tower(p,L,H,false))
 }
}
