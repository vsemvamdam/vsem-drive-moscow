import type {Street} from './street-kit.ts'

type Tools=Parameters<NonNullable<Street['detail']>>[0]
type Draw=Parameters<Tools['span']>[3]
type Put=Parameters<Draw>[2]
const white='#f2f1e7',iron='#37393a',aluminium='#abb2b3',yellow='#efc039'
const sand='#d3b78f',sienna='#c29066',orange='#de8c55',ivory='#dccfb3'
const first='w45751135',third='w48673212',fourth='w44169070',sixth='w44169072',eighth='w44169067'

function windowFrame(p:Put,x:number,y:number,w:number,h:number,d=.26,c=white,n=2){
 p(x,y,d,w,h,.085,'glass')
 for(let i=0;i<=n;i++)p(x+(i/n-.5)*w,y,d+.06,.065,h,.07,c)
 for(const k of [-.5,.27,.5])p(x,y+h*k,d+.065,w+.065,.068,.08,c)
 p(x,y-h*.5-.065,d+.09,w+.2,.075,.26,c)
}
function plinth(p:Put,L:number,wall:string,base:string,h:number,top:number){
 p(L/2,top/2-.15,.088,L,top+.3,.16,wall)
 p(L/2,(h-.69)/2,.17,L,h+.69,.1,base)
 p(L/2,h,.2,L,.095,.15,'#e6dcc7')
}
function ac(p:Put,x:number,y:number){
 p(x,y,.39,.86,.59,.51,'#dedad1')
 p(x-.1,y,.66,.49,.48,.05,'#656a68')
 for(let i=-2;i<=2;i++)p(x-.1,y+.087*i,.7,.5,.027,.035,aluminium)
}
function drain(p:Put,x:number,H:number){
 p(x,H/2+.08,.35,.135,H-.25,.16,'#cdccc1')
 for(let y=.5;y<H;y+=2.82)p(x,y,.35,.19,.061,.21,'#827d76')
 p(x,.24,.45,.16,.25,.32,'#babeb9')
}
function hoop(p:Put,x:number,y:number,d:number,r:number,c:string,t:number,depth:number,n=12,full=false){
 const step=(full?2:1)*Math.PI/n
 for(let j=0;j<n;j++){
  const a=(j+.5)*step
  p(x+r*Math.cos(a),y+r*Math.sin(a),d,2*r*Math.tan(step/2)+.01,t,depth,c,a-Math.PI/2)
 }
}
function awning(p:Put,x:number,y:number,r:number,d:number,c:string){
 hoop(p,x,y,d*.5+.1,r,c,.09,d,16)
 for(const z of [.23,d+.1])hoop(p,x,y,z,r,iron,.105,.058,16)
 for(const s of [-1,1])p(x+s*r,y,d*.5+.1,.1,.105,d,iron)
}
function steps(p:Put,x:number,n:number,w:number,c:string,mark=false){
 const h=.145*n
 for(let j=0;j<n;j++){
  const reach=1.13+j*.32
  p(x,h-.145*j-.0725,.33+reach/2,w,.145,reach,'#908982')
  if(mark)p(x,h-.145*j-.018,.34+reach,w,.038,.074,yellow)
 }
 windowFrame(p,x,1.08+h,1.49,2.16,.32,c)
 for(const s of [-1,1]){
  p(x+s*.11,.99+h,.47,.05,.47,.075,aluminium)
  p(x+s*.385,.15+h,.43,.74,.3,.09,c)
  if(n<3)continue
  const side=x+s*(w*.5-.06)
  for(let i=0;i<n;i++){
   p(side,h+.44-i*.145,1.43+i*.32,.05,.9,.05,aluminium)
   if(i<n-1)for(const y of [.45,.91])p(side,y+h-(i+.5)*.145,1.59+i*.32,.366,.055,.056,aluminium,-.425,-Math.PI/2)
  }
 }
}
function bars(p:Put,x:number,y:number,w:number,h:number,d:number,n:number){
 for(let i=0;i<=n;i++)p(x+(i/n-.5)*w,y,d,.03,h,.033,iron)
 for(const s of [-1,1])p(x,y+s*h*.48,d,w+.05,.048,.048,iron)
}
// A local frame on each of the three faces keeps the glazing flush with the bay.
function bay(p:Put,x:number,H:number,c:string,top:string,grilles:boolean){
 const side=Math.hypot(1.29,.97)
 for(const y of [.07,H-.07]){
  for(let k=0;k<6;k++)p(x,y,.18+k*.19,4.47-.49*k,.14,.21,c)
 }
 for(const s of [-1,0,1]){
  const width=s?side:1.91,angle=s*Math.atan2(.97,1.29)
  const face:Put=(u,y,d,w,h,t,col,r)=>p(x+s*1.595+u*Math.cos(angle)+d*Math.sin(angle),y,
   (s ? .675 : 1.16)+d*Math.cos(angle)-u*Math.sin(angle),w,h,t,col,r,angle)
  face(0,H/2,0,width+.025,H,.21,c)
  face(0,H-1.36,.01,width+.035,2.72,.22,top)
  face(0,.21,.02,width+.04,.76,.22,grilles?'#5a4039':'#85423b')
  for(let j=0;j<5;j++){
   windowFrame(face,0,1.86+j*2.75,width-.5,1.56,.15,white,2)
   if(j===0&&grilles)bars(face,0,1.86,width-.34,1.63,.32,7)
  }
  for(const y of [.65,3.26,H-.1])face(0,y,.13,width+.12,.12,.25,'#eee0c8')
 }
}
function gas(p:Put,start:number,end:number,bays:number[]=[]){
 let prev=start
 for(const x of bays){
  p((prev+x-2.58)/2,3.5,.43,x-2.58-prev,.09,.095,yellow)
  for(const s of [-1,1])p(x+s*2.58,3.5,.98,.095,.09,1.12,yellow)
  p(x,3.5,1.52,5.23,.09,.095,yellow)
  prev=x+2.58
 }
 p((prev+end)/2,3.5,.43,end-prev,.09,.095,yellow)
 p(start,1.87,.43,.095,3.33,.095,yellow)
 for(let u=start;u<end;u+=3.1)if(bays.every(x=>Math.abs(u-x)>2.62))p(u,3.5,.295,.052,.14,.32,'#766453')
}
// Space freestanding fixtures from the recorded kerb line and follow the ground under each post.
function at(box:Tools['box'],x:number,z:number,a:number):Put{
 return (u,y,d,w,h,t,c,r,da=0)=>box(x+Math.cos(a)*u+Math.sin(a)*d,z-Math.sin(a)*u+Math.cos(a)*d,y,w,h,t,a+da,c,r)
}
const basement:Draw=(L,H,p,label)=>{
 plinth(p,L,sand,'#594644',.99,3.17)
 const spacing=L/24
 for(let i=0;i<24;i++){
  const x=spacing*(i+.5)
  if(i!==5){
   windowFrame(p,x,1.99,1.54,1.56)
   if(i%2===0||i<6)windowFrame(p,x,.49,1.12,.46,.29)
  }
  for(const y of [2.87,5.68,8.42]){
   p(x,y,.17,1.86,.145,.138,'#9e5d43')
   if(i<9)for(let k=-3;k<=3;k++)p(x+k*.22,y,.25,.014,.14,.023,'#d7aa82')
  }
 }
 drain(p,.45,H)
 for(const [x,y] of [[3.2,4.09],[10.25,6.98],[16.27,4.31],[22.81,3.87],[30,6.44]])ac(p,x,y)
 const blue='#185395',entry=6.85
 awning(p,entry,1.88,1.16,4.34,'#959996')
 p(entry,1,.29,2.33,2,.18,'#26282b')
 for(const s of [-1,1]){
  const side=entry+1.16*s
  p(side,.89,2.32,.11,2.01,4.3,blue)
  for(let j=0;j<4;j++){
   const d=.84+j*1.025
   p(side,.99,d,.15,1.63,.98,j%2?'#2367a9':'#034e87')
   for(const h of [.5,.64,1.4])p(side,h,d,.17,.035,.72,white)
   p(side,1.09,d,.18,.3,.34,'#87b2db')
  }
  for(const d of [.35,2.44,4.42])p(side,.94,d,.19,1.94,.102,aluminium)
 }
 // The upper landing and lips of the descending stair end at grade.
 p(entry,.036,2.54,2.13,.076,3.7,'#3b3937')
 for(let j=0;j<5;j++)p(entry,.09+j*.05,2.91+j*.32,2.12,.072,.327,'#85827c')
 const oz=spacing*5.5
 steps(p,oz,2,2.73,white)
 awning(p,oz,2.57,1.02,1.59,'#e1e4df')
 for(const side of [-1,1])p(oz+.67*side,3.37,1.64,.067,.56,.071,iron)
 p(oz,3.68,1.69,3.63,.86,.22,'#185add')
 label(oz,3.68,1.817,3.54,.79,'OZON','#1559d9',white)
}
function perimeter(box:Tools['box']){
 // The 58 m boundary runs obliquely to the office wall.
 const p=at(box,923.6,-1859.4,.85)
 const brick='#a64f3b',mortar='#c38365'
 const piers=[-1.4,2.6,6.6,10.6,14.6,18.6,24.6,28.6,32.6,36.6,40.6,44.6,48.6,52.6,56.6]
 for(const x of piers){
  p(x,1.28,0,.51,2.78,.53,brick)
  for(let j=0;j<11;j++)p(x,.23+j*.21,0,.52,.022,.54,mortar)
  p(x,2.6,0,.62,.125,.64,'#7d4538')
  p(x,2.72,0,.65,.105,.69,'#5d5753')
 }
 for(let i=1;i<piers.length;i++){
  const x=(piers[i-1]+piers[i])/2,w=piers[i]-piers[i-1]-.45,gate=i===6
  if(gate){
   for(const s of [-1,1]){
    p(x+.062*s,1.26,.06,.097,2.4,.1,iron)
    p(x+w*s*.25,1.25,.05,w*.54,.075,.072,iron,s*.38)
   }
  }else p(x,.07,0,w,.38,.36,brick)
  bars(p,x,1.35,w,2.22,0,gate?26:17)
  for(const y of [.62,2.08]){
   p(x,y,.02,w,.053,.062,iron)
   const n=gate?9:6
   for(let j=0;j<n;j++)hoop(p,x+w*((j+.5)/n-.5),y+(y>1?.161:-.161),.05,.151,iron,.025,.034,9,true)
  }
 }
}
function shelter(box:Tools['box']){
 const p=at(box,911,-1814,-2.30124)
 p(0,2.66,.76,6.72,.16,2.43,'#deded6')
 p(0,2.75,.76,6.77,.056,2.49,white)
 p(0,2.57,1.93,6.71,.065,.11,iron)
 for(let j=-2;j<=2;j++){
  const x=j*1.18
  p(x,1.41,0,1.11,2.18,.052,'glass')
  p(x,1.41,.04,1.1,.055,.038,white)
 }
 for(let j=0;j<6;j++)p((j-2.5)*1.18,1.28,0,.075,2.61,.085,iron)
 for(const s of [-1,1]){
  p(s*2.95,1.41,.59,.049,2.19,1.16,'glass')
  p(s*2.95,1.29,1.19,.082,2.64,.084,iron)
  const bin=s*3.76
  p(bin,.42,.6,.49,.86,.51,'#555957')
  p(bin,.85,.6,.52,.06,.54,aluminium)
  p(bin,.89,.6,.42,.036,.43,'#282925')
 }
 for(let j=0;j<4;j++)p(0,.51,.26+j*.116,4.08,.08,.103,'#93684c')
 for(const x of [-1.79,0,1.79])p(x,.23,.44,.085,.53,.43,iron)
}
function residential(p:Put,L:number,H:number,four:boolean){
 const c=four?sienna:orange
 const projections=four?[9.4,21.1,33.2,45.1,56.8,68.6,78.3]:[17.4,27.95]
 const door=four?84.5:22.6
 plinth(p,L,c,four?'#51382e':'#813d37',.69,H)
 if(four){
  p(L/2,H-1.36,.155,L,2.72,.118,'#efeae0')
  p(L/2,H-2.73,.22,L,.13,.24,white)
 }else{
  for(let i=0;i<3;i++)p(L/2,.12+i*.198,.245,L,.14,.106,'#9d4f43')
  for(let i=0;i<L;i+=1.35)p(i,.31,.305,.028,.58,.034,'#70352e')
 }
 const cols=four?[2.6,5.4,13.65,16.9,25.15,28.95,37.45,40.65,49.35,52.51,60.94,64.4,73.59,84.5]:
  [1.97,5.08,8.16,11.28,14.02,22.6,31.92]
 for(const x of cols)for(let j=0;j<5;j++){
  if(x===door&&j===0)continue
  const y=1.84+2.75*j
  windowFrame(p,x,y,1.61,1.57,.29)
  if(four&&!j)bars(p,x,y,1.81,1.71,.43,9)
 }
 for(const x of projections)bay(p,x,H,c,four?'#efeae0':c,four)
 if(four){
  gas(p,1.1,L-.6,projections)
  steps(p,door,3,2.6,iron)
  p(door,1.49,.55,1.46,2.11,.079,'#393331')
  p(door+.47,1.54,.636,.055,.42,.076,aluminium)
 }else{
  gas(p,.45,14.98)
  steps(p,door,2,2.54,'#9e3229')
  windowFrame(p,door,2.7,1.62,.42,.34,white,2)
  p(door-1.34,1.83,.35,.69,.46,.07,'#e3dabb')
 }
}
function ramp(p:Put,x:number){
 const len=6.03,fall=.725,a=-Math.atan2(fall,len)
 const deck=Math.hypot(len,fall)
 p(x+len/2,.334,1.02,deck,.071,1.27,'#8e9497',a)
 for(const d of [.43,1.6]){
  for(const h of [.06,.57,.94])p(x+len/2,fall/2+h,d,deck,.052,.053,aluminium,a)
  for(let i=0;i<=6;i++)p(x+len*i/6,fall*(1-i/6)+.46,d,.048,.93,.051,aluminium)
 }
 for(let j=1;j<6;j++)p(x+len*j/6,fall*(1-j/6)/2-.024,1.03,.078,fall*(1-j/6),1.12,iron)
}
function rack(p:Put,x:number){
 for(let i=0;i<5;i++){
  const u=x+i*.65
  p(u,.83,1.87,.054,.054,.69,iron)
  for(const d of [1.53,2.21])p(u,.415,d,.054,.87,.054,iron)
 }
}
const cafe:Draw=(L,H,p,label)=>{
 plinth(p,L,ivory,'#773e3a',.69,3.54)
 const step=L/15,entrance=2.5*step,second=6.5*step
 for(let i=0;i<15;i++){
  const x=(i+.5)*step
  if(i!==2&&i!==6){
   const arch=i%2===0||i>8,w=i<6?2.31:1.89
   const height=arch?1.55:1.86
   p(x,1.76,.237,w+.27,height+.33,.12,white)
   windowFrame(p,x,1.76,w,height,.328,white,i<6?3:2)
   if(arch){
    const top=1.76+height/2
    for(let j=-6;j<=6;j++){
     const k=j/6.5,h=.38*Math.sqrt(1-k*k)
     p(x+k*w/2,top+h/2,.31,w/13+.009,h,.09,'glass')
     const a=-Math.atan(.76*k/w/Math.sqrt(1-k*k))
     p(x+k*w/2,top+h,.368,w/13/Math.cos(a)+.015,.142,.159,white,a)
    }
   }
  }
  for(let j=1;j<5;j++){
   if(![1,3,5,7,10,12].includes(i))continue
   const deep=i===3||i===7||i===12
   const w=deep?2.28:1.59,d=deep ? .9 : .34,y=2.738*j+1.046
   p(x,y,d/2,w,.107,d,'#b4a792')
   for(const sign of [-1,1]){
    const edge=x+sign*w/2
    p(edge,y+.44,d/2,.046,.87,.043,iron)
    if(deep)p(edge,y-.2,d*.44,.064,.06,.92,iron,.43,-Math.PI/2)
   }
   bars(p,x,y+.46,w,.88,d,deep?12:8)
   for(const side of [-1,1])p(x+side*w/2,y+.892,d/2,.046,.054,d,iron)
  }
 }
 drain(p,.99,H)
 drain(p,27.13,H)
 drain(p,L-.54,H)
 gas(p,.32,5.41)
 for(const [x,y] of [[3.07,4.9],[10.1,6.42],[13.42,4.26],[19.63,7.88],[23.24,4.08],[32.89,6.61]])ac(p,x,y)
 const coffee='#65382b'
 p(3.66,3.21,.42,5.26,.8,.25,coffee)
 label(3.66,3.21,.566,5.18,.79,'КОФЕЙНЯ',coffee,'#ffdd50')
 steps(p,entrance,5,2.63,white,true)
 awning(p,entrance,2.98,1.1,1.91,'#3c332f')
 ramp(p,entrance+1.31)
 p(14.75,3.24,.42,9.18,.81,.26,white)
 label(12.51,3.24,.568,4.72,.79,'ПРОДУКТЫ',white,'#b53931')
 label(17.07,3.24,.568,4.39,.79,'ФАСОЛЬ',white,'#358439')
 steps(p,second,3,3.04,white)
 p(second,2.92,1.35,3.86,.18,2.75,white)
 p(second,3.035,1.36,3.97,.074,2.79,'#6c6864')
 for(const side of [-1,1]){
  const x=second+1.65*side
  p(x,1.46,2.47,.202,2.92,.202,white)
  p(x,.13,2.47,.31,.27,.31,'#8d7d73')
 }
 rack(p,24.01)
 label(L-1.68,3.25,.47,1.78,.47,'8 к. 1','#225695',white)
}

export const ras:Street={
 facades:{
  [first]:{style:'russet',colors:[sand]},
  [third]:{style:'russet',colors:['#ad4e41']},
  [fourth]:{style:'ivory',colors:[sienna]},
  [sixth]:{style:'ivory',colors:[orange]},
  [eighth]:{style:'russet',colors:[ivory]}
 },
 trees:[
  [870.4,-1792.7,14,4.1],[877.9,-1802.8,15,4.3],[885.6,-1810,13,3.8],[889.5,-1815.9,15,4.3],
  [896.2,-1822,14,4.1],[902,-1830.2,16,4.6],[909.4,-1837,12,3.5],[915.3,-1843.8,14,4.1],[919.2,-1849.7,13,3.8],
  [918.7,-1865.2,16,4.6],[920.5,-1873.1,14,4.1],[926.1,-1874.8,13,3.8],[925.7,-1881.8,15,4.3],
  [932.8,-1882.2,14,4.1],[933.8,-1889.3,12,3.5],[942.2,-1891.2,15,4.3],[942.6,-1897.6,16,4.6],
  [968.6,-1869.8,13,3.8],[959.8,-1861.5,10,2.9],[954,-1852,12,3.5],[937.3,-1840.1,13,3.8],
  [932,-1834.1,15,4.3],[925.9,-1827.4,13,3.8],[921.3,-1822.2,14,4.1],
  [1006.9,-1914.1,14,4.1],[1003.6,-1909,12,3.5],[997.5,-1903.8,13,3.8],[986.2,-1892.6,14,4.1],
  [1029.7,-1946.8,5,1.4],[1023.3,-1939.2,4.5,1.3]
 ],
 paving:[
  [first,1,0,4.72,9.1,0,6.65,'concrete'],
  [first,1,0,15.75,20.94,0,6.65,'paving_stones'],
  [fourth,5,3,82.45,86.62,0,5.61,'concrete'],
  [fourth,5,3,83.9,92.2,5.09,13.34,'paving_stones'],
  [sixth,3,2,20.42,24.78,0,7.74,'concrete'],
  [sixth,3,2,.2,33.74,8.37,11.98,'asphalt'],
  [eighth,1,0,.1,27.13,0,5.55,'paving_stones']
 ],
 detail({span,box}){
  span(first,1,0,basement,true)
  span(third,3,2,(L,H,p)=>{
   p(L/2,H-.11,.18,L+.26,.41,.85,'#3b5a80')
   p(L/2,H+.13,-.79,L+.26,.14,2.41,'#405e88')
  })
  perimeter(box)
  span(fourth,5,3,(L,H,p)=>residential(p,L,H,true),true)
  shelter(box)
  span(sixth,3,2,(L,H,p)=>residential(p,L,H,false),true)
  span(eighth,1,0,cafe,true)
 }
}
