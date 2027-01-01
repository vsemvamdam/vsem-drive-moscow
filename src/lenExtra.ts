import type {Street} from './street-kit.ts'
import {frame,ac,steps,type Tools,type Put,type Row} from './frontage.ts'

type Span=Tools['span']
type Label=Parameters<Row>[3]
const ivory='#f5f1e6',bronze='#66514a',iron='#2f3337',aluminium='#9ea3a2',stone='#b5a597'
function sign(p:Put,l:Label,u:number,y:number,w:number,h:number,text:string,bg:string,fg=ivory,d=.44){
 p(u,y,d,w,h,.183,bg)
 l(u,y,d+.102,w-.041,h-.031,text,bg,fg)
}
function entry(p:Put,u:number,w:number,c=iron,n=0,d=.285){
 const lift=n*.155
 frame(p,u,lift+1.208,d,w,2.382,2,c,true)
 for(const j of [-1,1]){
  p(u+j*.14,lift+1.14,d+.18,.042,.745,.067,aluminium)
  p(u+j*w*.25,lift+.153,d+.105,w*.46,.19,.058,c)
 }
 if(n)steps(p,u,w+.63,n,.78)
 else p(u,.069,.43,w+.24,.093,.82,stone)
}
function display(p:Put,u:number,w:number,h:number,c=iron,sill=.33){
 frame(p,u,(h+sill)*.5,.241,w-.13,h-sill,Math.max(2,Math.round(w/1.36)),c,true)
 p(u,sill-.035,.267,w,.108,.42,c)
 p(u,h+.037,.363,w,.118,.56,c)
 p(u,h-.044,.57,w-.18,.045,.098,'#ffe6bf')
}

const flowers='w130980300',annex='r7932046',kiosk='w340947241'
function florist(span:Span){
 span(flowers,1,0,(L,H,p,l)=>{
  const m=39.75,walnut='#482d22',trim='#70452e',mahogany='#391f19'
  p(m,2.2,.043,9.8,4.56,.158,'#b3a693')
  p(m,.242,.164,9.8,.55,.114,'#746a62')
  for(let i=0;i<7;i++){
   p(m,.54+i*.465,.139,9.8,.042,.054,'#817667')
   for(const j of [-1,1])for(const x of [2.72,4.09])p(m+j*(x+.51*(i%2)),.767+i*.465,.143,.032,.441,.052,'#817667')
  }
  p(m,4.14,.17,9.8,.97,.19,'#caba9e')
  for(const y of [3.61,3.75,4.54])p(m,y,.227,9.8,.062,.25,stone)
  p(m,1.96,.26,4.05,3.98,.181,mahogany)
  entry(p,m,1.91,walnut,0,.454)
  for(const j of [-1,1]){
   const x=m+1.79*j
   frame(p,m+1.296*j,1.47,.424,.553,2.47,1,trim,true)
   p(x,1.61,.46,.38,3.22,.412,walnut)
   for(const y of [.26,.45,2.87,3.09])p(x,y,.53,.493,.107,.447,trim)
   for(let i=-2;i<=2;i++)p(x+i*.055,1.63,.682,.021,2.16,.045,trim)
   p(x,2.64,.915,.06,.058,.626,iron)
   p(x,2.59,1.18,.243,.073,.247,bronze)
   for(let i=-3;i<=3;i++){
    const w=.395*Math.sqrt(1-(i/3.5)**2)
    p(x,2.356+i*.05,1.18,w,.058,w,'#ffe8af')
   }
   for(const k of [-1,1]){
    p(x+k*.153,2.35,1.31,.021,.341,.024,iron,k*.117)
    p(x+k*.199,2.35,1.16,.018,.292,.029,iron)
    p(x+k*.116,1.76,1.18,.019,.781,.025,bronze,k*.268)
   }
   p(x,2.15,1.18,.211,.064,.236,iron)
   p(x,1.213,1.18,.421,.301,.405,'#bf5b25')
   p(x,1.338,1.18,.495,.095,.484,'#e7752f')
   for(let i=0;i<9;i++){
    const a=i*2.39
    p(x+.21*Math.cos(a),1.44+.076*Math.sin(a),1.18+.196*Math.sin(a),.145,.28,.208,i%2?'#557730':'#739243',a)
   }
   const c=m+j*2.57
   p(c,3.73,.426,.1,.114,.561,iron)
   p(c,3.62,.716,.247,.187,.429,ivory)
   p(c,3.62,.941,.148,.142,.048,iron)
  }
  for(const [y,w,h,d,c] of [[3.206,4.42,.12,.72,trim],[4.04,4.39,.15,.75,trim],[4.19,4.62,.15,.89,walnut],[4.32,4.87,.084,.99,trim]] as const)p(m,y,d/2,w,h,d,c)
  for(let i=-13;i<=13;i++)p(m+i*.152,4.082,.853,.096,.118,.126,mahogany)
  sign(p,l,m,3.604,4.08,.669,'ЦВЕТЫ & ПОДАРКИ',walnut,ivory,.64)
 },true)
}
function courtyard({span,box}:Tools){
 function block(id:string,a:number,b:number,floors:number,color:string){
  span(id,a,b,(L,H,p)=>{
   p(L/2,H*.5,.018,L,H+.1,.145,color)
   p(L/2,.378,.113,L,.83,.127,'#807d79')
   p(L/2,H-.116,.241,L+.22,.21,.51,aluminium)
   const n=floors===3?6:4
   for(let i=0;i<n;i++)for(let j=0;j<floors;j++){
    const u=L*(i+.5)/n,y=2.24+H*j/floors
    frame(p,u,y,.176,1.86,1.773,2,iron)
    p(u,y-.94,.249,2.06,.086,.39,aluminium)
    if((i+2*j)%5===2)ac(p,u+1.238,y-.55,.128)
   }
   for(const u of [.18,L-.18])p(u,H*.5,.264,.112,H,.122,aluminium)
  })
 }
 block(annex,4,3,3,'#e6e3dc')
 block('r7932047',2,1,2,'#d3bea1')
 // OSM playground w509422155. Orient the ladder, fence and arched bars along its west edge.
 const yaw=1.1547,dx=Math.cos(yaw),dz=-Math.sin(yaw),blue='#2565a6',yellow='#e7b537'
 const part:Put=(u,y,d,w,h,t,c,r=0)=>box(3345.5+dx*u-dz*d,-3278.7+dz*u+dx*d,y,w,h,t,yaw,c,r)
 for(let i=0;i<=8;i++){
  const u=i*2.16
  part(u,.48,13.49,.129,.997,.126,ivory)
  if(i===8)break
  for(const y of [.27,.786])part(u+1.08,y,13.5,2.16,.053,.057,'#277040')
  for(let j=1;j<9;j++)part(u+j*.24,.535,13.5,.029,.53,.036,'#277040')
 }
 part(8.64,.069,15.91,16.86,.086,3.84,'#ae5643')
 for(const j of [-1,1])part(3.26+j*.512,1.126,15.42,.076,2.23,.077,blue)
 for(let i=0;i<8;i++)part(3.26,.36+i*.261,15.42,1.04,.056,.057,blue)
 for(let i=0;i<15;i++){
  const a=i*Math.PI/14,u=9.38+2.29*Math.cos(a),y=.175+1.48*Math.sin(a)
  part(u,y,15.91,.063,.073,1.02,yellow)
  if(i===14)break
  const b=(i+1)*Math.PI/14,v=9.38+2.29*Math.cos(b),h=.175+1.48*Math.sin(b)
  for(const d of [15.4,16.42])part((u+v)*.5,(y+h)*.5,d,.02+Math.hypot(u-v,y-h),.086,.078,yellow,Math.atan2(y-h,u-v))
 }
}

function arcade(span:Span){
 const cladding='#393c3e',yellow='#dea433',matte='#1e2023'
 function side(edge:number,end:number,front:boolean){
  span(kiosk,edge,end,(L,H,p,l)=>{
   p(L/2,H*.49,.021,L,H+.12,.169,cladding)
   p(L/2,.223,.149,L,.484,.141,matte)
   p(L/2,H-.242,.227,L,.868,.41,cladding)
   p(L/2,H+.228,.283,L+.08,.094,.614,matte)
   const n=front?9:4
   for(let i=0;i<n;i++){
    const u=L*(i+.5)/n
    display(p,u,L/n-.108,2.47,matte)
    if(front?[1,4,7].includes(i):i===2)entry(p,u,1.51,matte,0,.427)
    p(L*i/n+.051,1.281,.351,.11,2.63,.147,i%3===1?yellow:matte)
   }
   if(!front)return
   sign(p,l,2.31,3.007,3.61,.642,'ГРИЛЬ',cladding)
   sign(p,l,6.83,3.007,3.94,.642,'ТАНДЫР',cladding)
   p(4.524,3.024,.524,.427,.427,.098,'#ce2b22',.784)
   p(4.524,3.024,.594,.181,.181,.058,ivory,.784)
   // The middle tenant has a red sign. Its caption is not discernible.
   p(12.82,3.046,.477,3.266,.301,.143,'#b52d2d')
   sign(p,l,24.371,3.009,7.15,.651,'ПРОДУКТЫ',cladding,'#8bc850')
   // Pedestrian crossing sign at the corner. The metal fence is in the base map.
   const s=.733,d=3.38
   p(s,1.505,d,.082,3.07,.083,aluminium)
   p(s,2.758,d,.911,.912,.077,'#d8df3a')
   p(s,2.758,d+.071,.697,.696,.033,'#1757a1')
   for(let i=0;i<16;i++)p(s,2.502+.033*i,d+.092,.581-.0345*i,.034,.021,ivory)
   p(s,2.816,d+.121,.052,.058,.028,iron)
   p(s,2.726,d+.12,.048,.142,.026,iron,-.312)
   for(const j of [-1,1])p(s+.036*j,2.614,d+.122,.026,.133,.025,iron,.611*j)
  })
 }
 side(3,2,true)
 side(4,3,false)
}

function grid(span:Span,id:string,a:number,b:number,tone:string,rib:string,n:number,step:number,base=4.32){
 // A single uninterrupted reflective pane behind relief mullions and horizontal spandrels.
 span(id,a,b,(L,H,p)=>{
  if(H<=base+.42)return
  p(L*.5,(H+base)*.5,.12,L-.062,H-base,.119,'glass')
  for(let i=0;i<=n;i++)p(i*L/n,(H+base)*.5,.237,.185,H-base,.207,rib)
  for(let y=base;y<H-.5;y+=step){
   p(L/2,y+.32,.213,L,.667,.119,tone)
   p(L/2,y+.042,.305,L,.164,.208,rib)
  }
  p(L/2,H-.183,.294,L+.15,.4,.31,rib)
 })
}
function residential(span:Span){
 const limestone='#d2c4a7',charcoal='#35393e'
 for(const [id,a,b,n] of [['r9967492',7,6,7],['r9967504',4,3,7],['r9967495-p2',0,6,3],['r9967495-p2',1,0,6]] as const){
  grid(span,id,a,b,'#5f7588',ivory,n,3.671,id==='r9967495-p2'?3.76:4.58)
 }
 for(const [id,a,b,n] of [['r9967492',7,6,5],['r9967495',1,0,3],['r9967495-p1',3,2,6],['r9967504',4,3,5]] as const){
  span(id,a,b,(L,H,p)=>{
   const h=Math.min(4.571,H-.044)
   p(L/2,h*.5,.034,L,h,.168,limestone)
   p(L/2,.421,.158,L,.87,.144,charcoal)
   p(L/2,h-.139,.231,L,.277,.448,limestone)
   for(let i=0;i<n;i++){
    const u=L*(i+.5)/n,w=L/n
    p(u,.566,.207,w-.57,.79,.094,'#3d464f')
    display(p,u,w-.52,h-.382,ivory,.962)
    p(u-w/2+.025,h*.5,.233,.566,h,.377,limestone)
    for(let y=.597;y<h-.3;y+=.58)p(u-w/2+.025,y,.427,.571,.026,.056,'#9f988a')
   }
   if(id!=='r9967492')return
   entry(p,4.85,2.373,ivory,1,.413)
   p(4.85,3.29,1.537,4.664,.302,3.28,'#72787a')
   p(4.85,3.449,1.537,4.728,.063,3.371,aluminium)
   for(const u of [3.42,4.85,6.28])p(u,3.123,2.672,.38,.041,.316,'#ffe9bd')
   for(const [u,w] of [[1.09,2.1],[15.21,15.31]]){
    p(u,.199,2.83,w,.412,.884,'#807e72')
    p(u,.71,2.83,w,.733,.848,'#405b2a')
    p(u,1.055,2.83,w,.169,.836,'#62853d')
   }
  })
 }
}

const hotel='w35024970',wing='w104727986'
function plaza(span:Span){
 const spruce='#285653',teal='#25665f',bright='#2d79a6',slate='#657885'
 span(wing,24,23,(L,H,p)=>{
  p(L/2,H*.5,.015,L,H+.063,.124,'#527e65')
  for(const y of [.27,3.23,H-.18])p(L*.5,y,.214,L,.322,.372,aluminium)
  for(let j=0;j<2;j++)for(let i=0;i<13;i++){
   const x=L*(i+.5)/13
   frame(p,x,1.85+j*3.15,.169,2.67,1.68,3,'#454d4d')
   p(x,.95+j*3.15,.235,2.93,.131,.396,'#74837a')
  }
 })
 span(hotel,0,3,(L,H,p)=>{
  p(L/2,H*.5,.027,L,H+.079,.166,spruce)
  p(L/2,.32,.183,L,.689,.123,iron)
  for(let j=0;j<12;j++){
   const y=j*H/12
   frame(p,L/2,y+1.94,.227,L-.48,2.204,32,spruce,j===0)
   p(L*.5,y+.38,.294,L,.872,.275,teal)
   p(L*.5,y+.839,.314,L,.113,.297,'#40756a')
   p(L*.5,y+.046,.309,L,.117,.327,'#194842')
  }
  for(let u=.34;u<L;u+=3.41)p(u,H*.5,.349,.157,H,.196,'#3e7d73')
  const m=41.423
  p(m,1.883,.53,7.24,3.96,.243,spruce)
  for(const u of [m-2.18,m,m+2.18])entry(p,u,1.96,aluminium,0,.781)
  // The map includes the entrance roof w570357656. Trim its exposed front and returns.
  p(m,5.15,10.915,8.087,2.74,.186,bright)
  for(const j of [-1,1]){
   p(m+3.936*j,5.15,5.49,.174,2.74,10.98,bright)
   p(m+3.485*j,1.899,9.88,.237,3.87,.237,aluminium)
   for(let i=0;i<9;i++)p(m+j*3.938,5.15,.7+1.13*i,.204,2.54,.046,slate)
  }
  for(let i=0;i<21;i++){
   const x=m-3.73+i*.374
   p(x,5.15,11.035,.077,2.481,.076,i%4===0?'#8ad1e0':'#4c99b6')
  }
  p(m,3.817,11.014,8.13,.095,.181,'#b5d9ed')
  for(let i=-3;i<=3;i++)p(m+i*1.09,3.786,9.484,.336,.052,.411,'#fff3c9')
 })
 grid(span,'r9967494',7,6,slate,'#a6b6c2',7,3.69,7.62)
 grid(span,'r9967503',11,10,'#69554d','#4d3931',7,3.67,7.62)
 for(const [a,b] of [[8,7],[4,3]])grid(span,'r9967488',a,b,'#3e474e','#272d33',7,3.65,12.97)
}

function business(span:Span){
 const id='w1282953785',dark='#1b2329',navy='#263f56',pitch=3.51
 // The map only records a temporary single-storey envelope here. The survey
 // shows six glazed bands with a smaller top floor behind the wide cornice.
 for(const [a,b] of [[1,0],[0,3],[3,2],[2,1]]){
  span(id,a,b,(L,H,p)=>{
   if(a===1){
    for(let i=0;i<20;i++){
     const u=L*(i+.5)/20
     p(u,1.111,3.177,L/20-.035,2.239,.112,'#285882')
     p(u-L/40,1.162,3.224,.098,2.419,.168,aluminium)
    }
    for(let i=0;i<6;i++){
     const u=L-2.12-i*2.37
     p(u,.514,4.078,2.09,1.028,.492,'#b9302a')
     p(u,.788,4.343,1.891,.116,.047,ivory)
     p(u+1.139,.645,4.081,.12,1.33,.135,'#cb352e')
    }
    p(L*.5,10.53,-17.08,L-.12,21.06,34.24,navy)
    p(L*.5,22.34,-17.08,L-4.34,2.84,29.98,dark)
    p(L*.5,23.89,-17.08,L-3.86,.27,30.46,iron)
   }
   const n=Math.round(L/1.77)
   p(L*.5,10.51,.189,L-.05,20.97,.117,'glass')
   for(let j=0;j<6;j++){
    p(L*.5,j*pitch+.517,.293,L,1.041,.154,navy)
    p(L*.5,j*pitch+1.016,.381,L,.103,.116,dark)
   }
   for(let i=0;i<=n;i++)p(L*i/n,10.54,.39,.101,21.05,.178,dark)
   p(L*.5,20.93,.412,L+.86,.931,1.093,dark)
   frame(p,L*.5,22.513,-1.976,L-4.42,1.94,Math.round(n*.65),iron)
  })
 }
}

export const lenExtra:Street={
 facades:{
  w1282953785:{style:'glass',colors:['#22394d']},r9967488:{style:'graphite',colors:['#40474d']},
  [flowers]:{style:'ivory',colors:['#d2c3a9']},r7932048:{style:'facade',colors:['#e6e3dc']},
  [kiosk]:{style:'service',colors:['#3d4143']},r13078920:{style:'tower',colors:['#ccbfa8']},
  [hotel]:{style:'glass',colors:['#316a65']},[wing]:{style:'facade',colors:['#517c64']},
  r13078919:{style:'tower',colors:['#7f919d']}
 },
 paving:[
  [flowers,1,0,33.78,46.26,0,2.9,'paving_stones'],
  [kiosk,3,2,-.5,29.58,0,2.98,'paving_stones'],[kiosk,4,3,0,13.03,0,2.95,'paving_stones'],
  ['r9967492',7,6,0,23.29,0,3.42,'paving_stones'],['r9967495',1,0,0,12.8,0,3.42,'paving_stones'],
  [hotel,0,3,36.42,46.34,0,11.48,'paving_stones']
 ],
 trees:[
  [3347.99,-3279.92,12.21,2.55],[3350.11,-3285.09,13.82,2.91],[3352.08,-3289.91,11.37,2.36],[3353.82,-3294.09,13.93,2.83],
  [4737.57,-2350.74,10.7,2.94],[4735.02,-2347.66,11.41,3.38],[4732.47,-2344.58,12.21,3.6],[4729.91,-2341.5,10.77,2.61],[4727.36,-2338.43,12.05,3.11],
  [4743.72,-2320.47,5.1,1.54],[4738.78,-2314.26,5.22,1.49],[4736.73,-2311.69,5.15,1.35],
  [4734.8,-2309.27,4.91,1.53],[4732.83,-2306.79,5.39,1.63],[4730.88,-2304.35,5.27,1.37],
  [4884.73,-2363.44,8.58,1.92],[4870.75,-2384.38,9.34,2.11],[4873.2,-2387.54,9.71,2.17],[4875.65,-2390.7,8.37,1.98]
 ],
 detail(t){florist(t.span);courtyard(t);arcade(t.span);residential(t.span);plaza(t.span);business(t.span)}
}
