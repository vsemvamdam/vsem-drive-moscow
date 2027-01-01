import type {Street} from './street-kit.ts'
import {type Tools,type Put,ac,frame,steps} from './frontage.ts'

type Span=Tools['span']
// Идентификаторы относятся к видимым частям зданий из OSM.
const one='r3554496',two='r3554478',three='r3554484',four='r3554476',annex='r3554497'
const pale='#f4f2e8',nickel='#bdbdb7',steel='#939ca0',slate='#505558'
const stone='#969594',joint='#767779',black='#303437',windowWhite='#e9e9e1'

// Три коротких корпуса имеют одинаковую разбивку граней.
// Крайний длинный корпус состоит из двух секций с перемычкой.
function bay(span:Span,id:string,start:number,round:boolean){
 span(id,start,start-1,(L,H,p)=>{
  const arc=round?.861:.765,n=round?6:3,r=(L*.327)/Math.sin(arc)
  const da=2*arc/n,w=2*r*Math.sin(da/2)
  const rise=(H-3.4)/16
  for(let i=0;i<n;i++){
   const angle=-arc+da*(i+.5)
   const x=L/2+r*Math.cos(da/2)*Math.sin(angle)
   const z=.123+r*(Math.cos(da/2)*Math.cos(angle)-Math.cos(arc))
   const rim=(y:number,h:number,d:number,c:string,t:number)=>{
    p(x+d*Math.sin(angle),y,z+d*Math.cos(angle),w+.025,h,t,c,0,angle)
   }
   for(let floor=0;floor<16;floor++){
    const y=3.4+floor*rise
    rim(y+.498,.99,0,'#de8246',.178)
    rim(y+1.972,1.962,0,'glass',.137)
    rim(y+rise-.115,.234,0,windowWhite,.203)
    rim(y+1.026,.109,.036,pale,.199)
    if(!round)rim(y+2.426,.06,.082,windowWhite,.061)
   }
   rim(3.42,.218,.018,nickel,.277)
  }
  for(let i=0;i<=n;i++){
   const a=-arc+i*da,x=L/2+(r+.091)*Math.sin(a),d=.127+(r+.091)*Math.cos(a)-r*Math.cos(arc)
   p(x,(H+3.4)/2,d,.084,H-3.4,.122,pale,0,a)
  }
 })
}
function lodge(span:Span,id:string,start:number,end:number,at:number){
 span(id,start,end,(L,H,p)=>{
  const u=L*at,w=Math.min(3.521,L*.467),rise=(H-3.4)/16
  for(const s of [-1,1]){
   p(u+s*(w/2-.051),(H+3.4)/2,.337,.119,H-3.4,.664,pale)
   p(u+s*(w/2-.137),(H+3.4)/2,.631,.094,H-3.4,.107,nickel)
  }
  for(let i=0;i<16;i++){
   const y=3.4+i*rise
   p(u,y+.551,.584,w,1.111,.208,pale)
   p(u,y+.071,.334,w+.117,.144,.726,nickel)
   p(u,y+1.121,.598,w+.093,.101,.276,steel)
   frame(p,u,y+2.05,.527,w-.236,1.804,4,i%5===3?nickel:windowWhite)
   p(u,y+rise-.099,.567,w-.151,.193,.197,pale)
  }
 })
}
// Швы торцевых панелей проходят на уровне межэтажных перекрытий.
function sideWall(span:Span,id:string,i:number,j:number,grid:string){
 span(id,i,j,(L,H,p)=>{
  const rise=(H-3.4)/16,c=id===two?'#d67338':'#d98042'
  p(L/2,(H+3.396)/2,.092,L,H-3.396,.226,c)
  for(let k=0;k<=16;k++){
   const y=3.391+rise*k
   p(L/2,y,.212,L,.114,.051,grid)
   p(L/2,y-.083,.216,L,.032,.039,'#ac6137')
  }
  for(let k=1;k<4;k++)p(k*L/4,(H+3.4)/2,.213,.126,H-3.4,.059,grid)
  p(L/2,H-.062,.161,L+.087,.143,.364,windowWhite)
 })
}
function splitUnits(span:Span,id:string,i:number,j:number,at:number,floors:number[]){
 span(id,i,j,(L,H,p)=>{
  for(const floor of floors){
   const u=L*at,y=3.4+(floor-1)*(H-3.4)/16+.47
   ac(p,u,y,.129)
   for(const k of [-1,1])p(u+.27*k,y-.282,.322,.042,.052,.597,slate)
   p(u+.38,y+.286,.246,.043,.658,.054,nickel)
  }
 })
}
function towers(span:Span){
 for(const id of [two,three,four]){
  bay(span,id,5,id===three)
  lodge(span,id,8,6,.724)
  lodge(span,id,3,1,.28)
  sideWall(span,id,22,21,id===two?'#edb664':'#f2cf9e')
 }
 splitUnits(span,two,8,6,.225,[1,3,6,10])
 splitUnits(span,two,3,1,.75,[1,2,5,8,14])
 splitUnits(span,four,8,6,.234,[1,3,4,9])
 splitUnits(span,four,3,1,.761,[1,2,3,6,12])
 for(const i of [15,5])bay(span,one,i,false)
 lodge(span,one,13,11,.707)
 lodge(span,one,8,6,.293)
}

function greyBase(p:Put,L:number,tile=false){
 p(L/2,1.42,.086,L,3.919,.239,stone)
 p(L/2,.077,.206,L,.626,.148,'#616465')
 p(L/2,3.337,.238,L+.055,.177,.416,steel)
 if(tile){
  for(let i=1;i<6;i++)p(L/2,.346+i*.482,.214,L,.014,.021,joint)
  for(let u=.529;u<L;u+=.85)p(u,1.824,.214,.017,2.934,.021,joint)
 }
}
function display(p:Put,x:number,w:number,c=slate){
 p(x,1.512,.256,w+.206,2.05,.176,joint)
 frame(p,x,1.534,.367,w,1.891,Math.ceil(w/1.29),c,true)
 p(x,.553,.349,w+.226,.088,.373,steel)
}
function glazedDoor(p:Put,u:number,n:number,w=1.493,d=.486){
 const base=n*.155
 frame(p,u,base+1.068,d,w,2.136,2,slate,true)
 for(const k of [-1,1]){
  p(u+k*.154,base+1.131,d+.179,.046,.478,.056,nickel)
  for(const h of [.928,1.334])p(u+k*.154,base+h,d+.134,.042,.037,.139,nickel)
 }
 if(n)steps(p,u,w+.54,n,d+.33)
}
function rail(p:Put,a:number,b:number,d:number,y0:number,y1:number){
 const m=(a+b)/2,length=Math.hypot(b-a,y1-y0),angle=Math.atan2(y1-y0,b-a)
 for(const h of [.536,.944])p(m,(y0+y1)/2+h,d,length,.061,.064,nickel,angle)
 const count=Math.ceil(length/1.348)
 for(let j=0;j<=count;j++){
  const u=a+(b-a)*j/count,y=y0+(y1-y0)*j/count
  p(u,y+.461,d,.055,.927,.061,steel)
  p(u,y+.029,d,.157,.059,.137,slate)
 }
}
function reveals(span:Span){
 // Завернуть цоколь в узкие простенки между выступами фасада.
 for(const id of [one,two,three,four]){
  const corners=id===one?[4,6,9,11,14,16]:[1,4,6,9]
  for(const i of corners)span(id,i,i-1,(L,H,p)=>greyBase(p,L,id===two),true)
 }
}
function shops(span:Span){
 // Очерёдность читается со стороны улицы слева направо.
 function tenant(start:number,end:number,name:string,bg:string,fg:string){
  span(one,start,end,(L,H,p,l)=>{
   greyBase(p,L)
   display(p,L*.333,L*.528)
   glazedDoor(p,L*.778,2)
   const x=L/2,w=L*.803
   p(x,2.936,.359,w+.047,.675,.22,bg)
   l(x,2.936,.487,w,.623,name,bg,fg)
   p(x,2.57,.356,w+.095,.044,.271,slate)
  },true)
 }
 tenant(13,11,'OZON','#1157d1',pale)
 tenant(8,6,'WILDBERRIES','#872796',pale)
 tenant(5,4,'ЦВЕТЫ','#535359',pale)
 span(one,3,1,(L,H,p)=>{
  greyBase(p,L)
  display(p,L*.247,L*.371)
  glazedDoor(p,L*.616,2,1.645)
  const u=L*.59,w=4.337,yellow='#eeb73a'
  p(u,2.934,.986,w,.163,1.788,yellow)
  p(u,2.801,1.873,w,.246,.121,'#f4bd3e')
  for(const k of [-1,1]){
   p(u+k*(w*.5-.169),2.762,1.071,.067,.131,1.343,slate)
   p(u+k*(w*.5-.169),2.791,.413,.162,.329,.256,steel)
  }
 },true)
 for(const [id,i,j] of [[one,10,9],[one,18,16],['r3554485',2,1]] as const)
  span(id,i,j,(L,H,p)=>{greyBase(p,L);display(p,L/2,L*.704)},true)
}

function shortBlocks(span:Span){
 for(const id of [two,three,four]){
  for(const [i,j] of [[10,9],[8,6],[5,4],[3,1],[0,22],[22,21]]){
   span(id,i,j,(L,H,p)=>{
    greyBase(p,L,id===two)
    if(i===22||i===10||i===0)return
    if(id===three&&i===3){
     display(p,L*.286,2.86)
     glazedDoor(p,L*.741,3)
     // Видна синяя надпись, но название на ней не читается.
     p(L*.286,2.858,.316,3.045,.378,.106,'#28588a')
    }else{
     display(p,L*.26,L*.348)
     display(p,L*.741,L*.348)
    }
    if(id===two){
     p(L/2,.036,.948,L-.062,.406,1.956,'#8b8b87')
     rail(p,.125,L-.125,1.756,.217,.217)
    }
   },true)
  }
 }
 // Спуск и горизонтальная площадка крыльца 1 к3.
 span(three,3,1,(L,H,p)=>{
  const top=.465,len=5.403,a=.688,b=a+len,z=1.894
  p(b+.311,.177,1.249,1.879,.557,2.523,stone)
  const t=Math.atan2(top-.057,len)
  p((a+b)/2,top/2,z,Math.hypot(len,top-.057),.117,1.328,steel,t)
  for(let i=0;i<14;i++){
   const y=(i+.5)*(top-.057)/14
   p(a+len*(i+.5)/14,y/2-.048,z,len/14+.01,y+.098,1.208,joint)
  }
  for(const s of [-1,1]){
   const d=z+s*.631
   rail(p,a,b,d,.069,top)
   p((a+b)/2,top/2+.095,d,len,.124,.067,slate,t)
  }
  rail(p,b,b+1.236,z+.631,top,top)
 },true)
}
// Двухэтажная часть дома 1А и низкая пристройка на стороне парковки.
function lowWing(span:Span){
 const midnight='#4b4b4c'
 function row(id:string,i:number,j:number,upper:boolean){
  span(id,i,j,(L,H,p)=>{
   if(i!==13)p(L/2,1.466,.096,L,3.608,.225,midnight)
   if(i!==13)p(L/2,.179,.236,L,.581,.115,black)
   const n=Math.max(1,Math.round(L/2.569)),pitch=L/n
   for(let k=0;k<n;k++){
    const x=(k+.5)*pitch,w=pitch*.773
    if(i!==13)frame(p,x,1.72,.315,w,1.988,2,black,true)
    if(upper){
     frame(p,x,5.187,.151,w,1.954,2,windowWhite)
     if(i===13&&k<2||i===15&&k===0){
      p(x,5.187,.327,w+.101,1.994,.149,'#777672')
      for(let m=0;m<12;m++)p(x,4.286+m*.163,.412,w+.084,.025,.037,steel)
     }
    }
   }
   for(const h of upper?(i===13?[6.347]:[3.222,6.347]):[3.242])p(L/2,h,.231,L,.278,.441,pale)
   p(L/2,H-.128,.142,L,.158,.337,nickel)
  },true)
 }
 for(const i of [6,8,9,10,13,14,15])row(annex,i,i-1,true)
 row('r3554480',0,5,false)
 row('r3554480',1,0,false)
}

function shelter({box}:Tools){
 // Продольная ось остановки следует изгибу тротуара, а не линии домов.
 const x=4191.68,z=-960.354,a=.311,c=Math.cos(a),s=Math.sin(a)
 const part=(u:number,y:number,d:number,w:number,h:number,t:number,col:string)=>{
  box(x+c*u+s*d,z-s*u+c*d,y,w,h,t,a,col)
 }
 for(const x of [-2.465,-.819,.819,2.465]){
  part(x,1.269,.453,.086,2.614,.094,slate)
  part(x,.099,.453,.165,.202,.165,black)
 }
 for(const x of [-1.644,0,1.644]){
  part(x,1.358,.463,1.569,2.187,.132,'glass')
  for(const y of [.275,2.419])part(x,y,.464,1.626,.049,.131,steel)
 }
 for(const y of [.912,.98])part(0,y,.412,4.864,.026,.043,nickel)
 part(0,2.649,-.297,5.261,.144,1.952,'#c7c9c7')
 part(0,2.627,-1.231,5.256,.176,.096,slate)
 part(0,2.572,-.686,3.166,.057,.105,pale)
 part(-2.405,1.345,-.152,.132,2.227,1.197,'glass')
 part(-2.399,1.273,-.776,.086,2.574,.119,slate)
 for(const x of [-1.296,1.296])part(x,.23,.03,.11,.48,.119,slate)
 for(const d of [-.15,.005,.16])part(0,.483,d,3.12,.082,.128,'#88786b')
}

const hedgeRuns=[
 [4154,-952.53,4164.53,-954.32],[4164.53,-954.32,4181.25,-956.95],
 [4181.25,-956.95,4187.83,-959.08],[4195.65,-961.63,4207.23,-966.35],
 [4207.23,-966.35,4224.34,-973.64],[4229,-976.04,4248.12,-985.91],
 [4251.14,-988.01,4261.84,-995.32],[4261.84,-995.32,4266,-998.34]
]
// Кусты вдоль стриженой кромки образуют живую верхушку.
function shrubs():[number,number,number,number][]{
 const plants:[number,number,number,number][]=[]
 const cm=(m:number)=>Math.round(m*100)/100
 for(const [x,z,u,v] of hedgeRuns){
  const n=Math.ceil(Math.hypot(u-x,v-z)/1.625)
  for(let i=0;i<n;i++){
   const k=(i+.5)/n,X=x+(u-x)*k,Z=z+(v-z)*k
   plants.push([cm(X),cm(Z),cm(.943+.063*Math.cos(4*X)),cm(.78+.052*Math.sin(X))])
  }
 }
 return plants
}
function clippedHedge({box}:Tools){
 for(const [x,z,u,v] of hedgeRuns){
  const length=Math.hypot(u-x,v-z),n=Math.ceil(length/1.45),a=-Math.atan2(v-z,u-x)
  for(let i=0;i<n;i++){
   const k=(i+.5)/n,X=x+(u-x)*k,Z=z+(v-z)*k,h=.75+.048*Math.cos(7*X)
   box(X,Z,h*.44,length/n+.08,h,.765,a,i%3?'#365129':'#405831')
   box(X,Z,h*.915,length/n+.06,.155,.687,a,i%3?'#54713b':'#597741')
  }
 }
}

export const grizEast:Street={
 facades:{
  r3554466:{style:'russet',colors:['#d77640']},
  r3554490:{style:'russet',colors:['#d67338']},
  r3554482:{style:'russet',colors:['#d97d40']},
  r3554477:{style:'russet',colors:['#d98042']},
  r3554464:{style:'russet',colors:['#ca713e']}
 },
 paving:[
  [one,15,14,-.2,7.25,0,4.341,'paving_stones'],
  [one,13,11,-.18,8.231,0,5.302,'paving_stones'],
  [one,10,9,-.38,5.342,0,6.861,'paving_stones'],
  [one,8,6,-.41,8.221,0,5.263,'paving_stones'],
  [one,5,4,-.121,7.195,0,4.22,'paving_stones'],
  [one,3,1,-.307,7.421,0,5.231,'paving_stones'],
  [one,8,1,-8.623,28.573,5.291,9.662,'asphalt'],
  [two,8,1,-.18,21.949,0,4.156,'concrete'],
  [three,8,1,-.16,21.81,0,4.561,'concrete'],
  [four,8,1,0,21.728,0,2.631,'concrete']
 ],
 trees:[
  [4155,-944.25,10.7,3.73],
  [4159.76,-945.91,11.94,4.42],
  [4163.9,-941.47,9.31,4.98],
  [4167.3,-946.77,13.7,4.82],
  [4172.01,-942.18,10.55,3.96],
  [4176.7,-945.38,10.42,4.13],
  [4180.15,-941.96,12.39,3.79],
  [4185.97,-944.84,11.48,3.94],
  [4188.32,-939.65,9.28,3.68],
  [4163.43,-950.41,10.06,3.28],
  [4171.06,-950.82,12.37,4.48],
  [4182.55,-950.92,12.69,3.81],
  [4222.37,-965,11.37,4.1],
  [4228.3,-967.85,12.56,4.45],
  [4235.18,-967.42,12.98,4.38],
  [4241.28,-969.39,12.75,5.46],
  [4245,-969.44,11.49,4.13],
  [4253,-984,10.75,3.15],
  [4256,-985.4,11.22,3.42],
  [4263.55,-982.3,11.9,3.24],
  [4268.7,-979.9,10.34,3.08],
  [4274.6,-979.3,12.12,3.54],
  [4286.5,-976.1,10.61,3.09],
  [4295,-974.66,11.88,3.34],
  ...shrubs()
 ],
 detail(tools){
  towers(tools.span)
  reveals(tools.span)
  shops(tools.span)
  shortBlocks(tools.span)
  lowWing(tools.span)
  shelter(tools)
  clippedHedge(tools)
 }
}
