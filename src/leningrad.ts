import type {Street} from './street-kit.ts'

type Tools=Parameters<NonNullable<Street['detail']>>[0]
type Draw=Parameters<Tools['span']>[3]
type Put=Parameters<Draw>[2]
type Label=Parameters<Draw>[3]
const silver='#c4c5bf',steel='#787f80',ivory='#f4f2eb',rubber='#292d30'
const graphite='#3c3b39',orange='#ee5813',marine='#124cb1',sky='#34b8f4'
const red='#bd1c2d',stone='#7f7975',yellow='#efc132',green='#61893f'

// Один фасад может состоять из нескольких разновысотных частей OSM.
// Уровни низа привязаны к отметке рельефа рядом с каждым входом.
function tileFront(colour:string,ac:boolean):Draw{
 return (w,h,p)=>{
  const lo=3.67,hi=h-.14
  p(w/2,(lo+hi)/2,.186,w,hi-lo,.205,colour)
  const cols=Math.round(w/.38),rows=Math.round((hi-lo)/.38)
  for(let i=0;i<=cols;i++)p(w*i/cols,(lo+hi)/2,.292,.012,hi-lo,.014,'#9a8f78')
  for(let i=0;i<=rows;i++)p(w/2,lo+(hi-lo)*i/rows,.301,w,.013,.021,'#9f9377')
  p(w*.5,hi,.248,w+.35,.183,.531,'#8f8365')
  p(w*.5,lo+.07,.281,w+.18,.224,.552,'#c7b997')
  const count=8,step=w/count
  for(let i=0;i<count;i++){
   const u=step*(i+.5)
   for(let j=0;j<8;j++){
    const y=lo+(hi-lo)*(j+.51)/8
    const width=i===2||i===5?1.28:1.64
    p(u,y,.318,width+.178,1.71,.096,'#ac966e')
    p(u,y,.375,width,1.59,.104,ivory)
    p(u,y,.431,width-.138,1.45,.046,'glass')
    p(u-.18,y,.463,.063,1.52,.063,ivory)
    p(u,y-.829,.479,width+.132,.06,.326,silver)
    if((i+j)%3===1)p(u-.18,y+.318,.463,width/2-.23,.062,.057,ivory)
    if(ac&&(i*3+5*j)%11===4){
     const x=u-.04
     p(x,y-1.109,.604,.808,.48,.41,'#dfdcd2')
     p(x-.064,y-1.109,.817,.51,.414,.027,'#545453')
     for(let k=0;k<5;k++)p(x-.064,y-1.266+k*.077,.847,.516,.023,.033,silver)
    }
   }
  }
 }
}
function strip(p:Put,l:Label,x:number,y:number,w:number,h:number,d:number,name:string,bg:string,fg=ivory){
 p(x,y,d,w,h,.088,bg)
 l(x,y,d+.052,w,h,name,bg,fg)
}
function windowWall(p:Put,w:number,base:number,top:number,border:string,tint:string,spacing:number){
 const n=Math.round(w/spacing),pitch=w/n
 const lo=base+.32,height=top-lo
 p(w/2,(base+top)/2-.285,.167,w,top-base+.57,.384,tint)
 p(w/2,base+.064,.322,w,.63,.222,stone)
 p(w/2,top-.074,.412,w,.157,.424,border)
 for(let i=0;i<=n;i++){
  const u=i*pitch
  if(i<n)p(u+pitch/2,(lo+top)*.5,.421,pitch-.037,height,.084,'glass')
  p(u,(lo+top)*.5,.506,i%4===0?.146:.071,height,.141,border)
  p(u+.041,(lo+top)*.5,.576,.023,height,.024,steel)
 }
 for(const y of [lo,base+2.51,top-.075])p(w*.5,y,.533,w,.081,.165,border)
 p(w/2,lo-.056,.504,w,.072,.377,silver)
}
function entrance(p:Put,x:number,floor:number,c:string,d=.7){
 p(x,floor+1.198,d,2.328,2.396,.137,c)
 for(const s of [-1,1]){
  p(x+s*.557,floor+1.192,d+.092,1.02,2.186,.079,'glass')
  p(x+s*.557,floor+1.108,d+.17,1.07,.052,.069,c)
  p(x+s*.18,floor+1.151,d+.223,.059,.596,.044,silver)
  p(x+s*.557,floor+.187,d+.133,1.053,.172,.054,steel)
 }
 p(x,floor+.027,d+.127,2.56,.055,.463,silver)
}
function landing(p:Put,x:number,floor:number,width:number,depth:number,risers:number){
 p(x,floor-.6,depth*.5,width,1.19,depth,stone)
 p(x,floor-.04,depth*.5,width+.061,.075,depth+.042,silver)
 for(let i=0;i<risers;i++){
  const z=depth+.175+.35*i,y=floor-(i+1)*.157
  p(x,y-.465,z,width,.93,.35,stone)
  p(x,y-.012,z,width,.048,.35,frameGrey)
  p(x,y+.013,z+.151,width,.023,.059,yellow)
 }
 for(const s of [-1,1]){
  const u=x+s*(width/2-.11)
  for(const j of [0,.5,1])p(u,floor+.42-risers*j*.157,depth+.35*risers*j,.048,.992,.048,silver)
  for(const y of [.565,.906])p(u,floor+y-risers*.0785,depth+.175*risers,.384*risers,.047,.047,silver,Math.atan(.157/.35),Math.PI/2)
 }
}
const frameGrey='#9da1a0'
function planters(p:Put,u:number,d:number,y:number,width:number){
 for(let j=0;j<5;j++)p(u,y+.08+j*.116,d,width,.093,.494,'#885132')
 for(const x of [u-width/2+.16,u+width/2-.16])p(x,y+.285,d+.25,.071,.58,.057,'#443936')
 for(let i=0;i<14;i++){
  const x=u-width*.46+i*width*.071
  p(x,y+.651+(i%3)*.04,d+.041*Math.cos(i),.209,.339,.292,i%2?'#405327':'#57732e',Math.sin(i)*.41)
  if(i%4!==0)p(x,y+.879+.047*Math.cos(i),d+.055,.116,.127,.116,['#ad2347','#d0b5c8','#c93f4b'][i%3],i)
 }
}
const kotleta:Draw=(w,h,p,l)=>{
 const y=-1.53,roof=3.57
 windowWall(p,w,y,roof, silver, graphite,1.57)
 p(w/2,roof-.586,.831,w,1.252,1.198,graphite)
 for(const x of [.23,w-.229])p(x,y+2.26,.69,.494,5.72,1.366,graphite)
 p(w/2,roof+.023,.843,w+.24,.144,1.524,steel)
 for(let i=1;i<=8;i++)p(i*w/9,roof-.59,1.439,.018,1.168,.015,rubber)
 strip(p,l,w-10.031,roof-.52,5.53,1.041,1.468,'К О Т Л Е Т А',graphite,'#f1362b')
 for(let i=0;i<10;i++){
  const a=i*.1
  p(w-8.02+.641*a,roof-.19+.31*a,1.546,.078,.21*Math.sin(Math.PI*(a+.05)),.081,green,.321)
 }
 strip(p,l,w-4.609,roof-.55,4.92,.728,1.468,'РЕСТОРАН   БАР',graphite)
 strip(p,l,w-1.038,roof-.536,1.583,.569,1.472,'77 к4','#284488')
 entrance(p,w-7.258,y,silver)
 landing(p,w-7.258,y,3.57,1.74,2)
 for(let i=0;i<7;i++)p(1.65+3.24*i,roof-1.231,1.276,.21,.054,.207,'#eee5c9')
}
const terrace:Draw=(w,h,p)=>{
 const lo=-1.604
 windowWall(p,w,lo,3.396,silver,graphite,1.55)
 p(w/2,2.95,.471,w,1.234,.29,graphite)
 for(let i=0;i<4;i++){
  const x=1.67+i*3.51
  for(const d of [.893,4.341]){
   p(x,lo+1.412,d,.111,3.14,.111,steel)
   p(x,lo+2.842,d,.182,.111,.191,steel)
  }
  if(i<3)planters(p,x+1.754,4.343,lo,3.297)
 }
 p(6.938,lo-.142,2.61,10.76,.341,3.994,'#625146')
 for(let i=0;i<=19;i++){
  const d=.737+.207*i,t=lo+3.394-i*.027
  p(6.938,t,d,10.907,.092,.218,i%2?'#debca8':'#e8c7b6')
 }
 p(6.938,lo+2.777,4.752,10.92,.243,.075,'#d3a78b')
 for(let i=0;i<3;i++){
  const x=3.423+i*3.51
  p(x,lo+.62,2.534,.97,.071,.86,'#987253')
  p(x,lo+.28,2.534,.081,.633,.081,steel)
  for(const s of [-1,1]){
   p(x+s*.854,lo+.391,2.54,.51,.11,.472,'#786656')
   p(x+s*1.106,lo+.664,2.54,.071,.543,.47,'#866857')
  }
 }
}
function cylinder(p:Put,u:number,y:number,d:number,r:number,h:number,c:string){
 for(let i=0;i<6;i++)p(u,y,d,r*1.9318,h,r*.5176,c,0,i*Math.PI/6)
}
function circle(p:Put,x:number,y:number,r:number,d:number,c:string){
 for(let i=0;i<13;i++){
  const t=(i-6)/6.5
  p(x,y+t*r,d,2*r*Math.sqrt(1-t*t),2*r/13+.005,.048,c)
 }
}
const dixy:Draw=(w,h,p,l)=>{
 const lo=-1.02
 windowWall(p,w,lo,3.54,silver,'#63574c',1.406)
 p(w/2,2.776,.595,w,1.34,.452,orange)
 p(w/2,3.542,.539,w+.045,.236,.837,silver)
 strip(p,l,7.49,2.777,6.18,1.206,.827,'Д И К С И',ivory,orange)
 for(const x of [4.391,10.589])circle(p,x,2.78,.6,.853,ivory)
 for(const x of [.458,4.571,9.238,13.693])p(x,.309,.563,.226,3.933,.417,silver)
 p(w/2,4.64,.19,w,2.139,.398,frameGrey)
 for(let i=0;i<=12;i++)p(i*w/12,4.599,.392,.024,2.164,.063,steel)
 p(w/2,5.722,.191,w+.074,.097,.476,'#737776')
 const door=w-3.749
 entrance(p,door,lo,silver)
 landing(p,door,lo,6.36,2.87,4)
 // Козырёк заворачивает на короткую сторону у проезда.
 p(door,2.201,2.614,7.651,.396,4.773,silver)
 p(door,2.73,4.941,7.67,1.172,.237,orange)
 strip(p,l,door-.604,2.744,4.33,1.103,5.071,'ДИКСИ',orange,ivory)
 const disk=door+2.767
 circle(p,disk,2.74,.499,5.128,ivory)
 circle(p,disk,2.74,.432,5.176,orange)
 l(disk,2.737,5.21,.757,.495,'24',orange,ivory)
 for(const s of [-1,1]){
  const x=door+s*3.672
  p(x,2.742,2.683,.209,1.191,4.659,orange)
  cylinder(p,x,.006,4.408,.142,4.527,silver)
  cylinder(p,x,-1.336,4.408,.185,1.171,steel)
  p(x,2.076,4.4,.443,.168,.437,steel)
 }
 for(let i=0;i<4;i++)p(door-2.66+1.769*i,1.987,4,.221,.063,.214,ivory)
}
function arch(p:Put,u:number,d:number,y:number){
 const r=3.865
 for(const s of [-1,1])p(u+s*r,y+.79,d,.39,2.164,.457,ivory)
 for(let i=0;i<36;i++){
  const a0=i*Math.PI/36,a1=(i+1)*Math.PI/36
  const x0=r*Math.cos(a0),x1=r*Math.cos(a1)
  const y0=1.91+1.295*Math.sin(a0),y1=1.91+1.295*Math.sin(a1)
  const angle=Math.atan2(y0-y1,x0-x1)
  p(u+(x0+x1)/2,y+(y0+y1)/2,d,Math.hypot(x0-x1,y0-y1)+.035,.517,.486,ivory,angle)
  if(i>2&&i<33){
   const a=i%2?.126:-.126
   p(u+(x0+x1)/2,y+(y0+y1)/2,d+.252,Math.hypot(x0-x1,y0-y1+2*a)+.017,.082,.036,yellow,Math.atan2(y0-y1+2*a,x0-x1))
  }
 }
}
function logo(p:Put,u:number,y:number,d:number){
 for(let j=0;j<3;j++)p(u-j*.088,y+.197-j*.191,d,.843,.132,.055,sky,0)
}
function bank(p:Put,l:Label,w:number,lo:number,part:'left'|'right'){
 const right=part==='right',top=3.65,base=lo+.477
 windowWall(p,w,base,top, silver,'#527974',1.587)
 p(w/2,top-.657,.536,w,1.174,.541,marine)
 p(w/2,top-.019,.426,w,.173,.873,frameGrey)
 p(w/2,lo+.096,.439,w,1.347,.227,'#576469')
 const u=right?3.23:w-3.387
 if(right){
  strip(p,l,u,2.949,3.851,1.021,.827,'Б А Н К',marine)
  logo(p,u+2.675,2.945,.846)
 }else{
  strip(p,l,u,2.949,3.61,1.065,.827,'В Т Б',marine)
  logo(p,u-2.255,2.945,.846)
 }
 for(const x of right?[2.88,6.39]:[w-4.94,w-8.423]){
  p(x,base+1.389,.603,1.322,1.957,.102,silver)
  p(x,base+1.389,.665,1.225,1.853,.041,marine)
  strip(p,l,x,base+1.942,1.082,.37,.694,'ВТБ',marine)
  for(let i=0;i<5;i++)p(x,base+.847+i*.141,.703,.863-.098*(i%2),.06,.024,i%3?ivory:sky)
 }
 for(let i=0;i<Math.floor(w/5);i++){
  p(1.313+5*i,.854,.603,.157,3.477,.276,frameGrey)
 }
}
const bankExtension:Draw=(w,h,p,l)=>{
 const base=-.373
 bank(p,l,w,-.918,'right')
 p(w/2,4.658,.135,w,2.116,.41,'#a8a9a2')
 p(w/2,5.721,.185,w+.108,.11,.601,'#727370')
 for(let i=0;i<35;i++)p(i*w/35,4.663,.345,.027,2.068,.063,steel)
 // Остекление между корпусами хорошо видно лишь в начале пролёта.
 for(let i=0;i<5;i++)p(.62+i*2.084,1.12,.536,1.956,2.436,.08,'glass')
 entrance(p,.03,base,silver,.733)
 landing(p,1.87,base,6.27,2.353,4)
 for(const x of [1.821,4.237]){
  for(const i of [0,1])p(x,base+.451,2.347+i*1.447,.06,.932,.057,silver)
  for(const y of [.526,.938])p(x,base+y-.301,3.097,1.637,.048,.048,silver,.436,Math.PI/2)
 }
 const length=7.72
 const incline=-Math.atan(.605/length)
 p(8.817,base-.851,1.535,length+.16,1.036,1.65,stone,incline)
 p(8.818,base-.303,1.534,length+.156,.073,1.721,frameGrey,incline)
 for(const d of [.785,2.297]){
  for(let i=0;i<7;i++)p(5.017+i*length/6,base+.457-.605*i/6,d,.051,.926,.051,silver)
  for(const y of [.537,.926])p(8.877,base+y-.311,d,length+.17,.055,.061,silver,incline)
 }
}
const store:Draw=(w,h,p)=>{
 const y=-.027
 windowWall(p,w,y,3.91,frameGrey,'#465549',1.47)
 p(w/2,3.264,.624,w,1.107,.451,red)
 p(w/2,2.671,.642,w,.112,.449,ivory)
 p(w/2,3.891,.57,w,.169,.644,frameGrey)
 // Зелёная полоса прилавков и мелкие цветовые акценты у окна.
 for(let i=0;i<12;i++){
  const u=(i+.51)*w/12
  p(u,y+.609,.523,w/12-.19,.427,.044,'#397031')
  p(u,y+.82,.557,w/12-.195,.043,.04,'#7e9256')
  for(let j=0;j<7;j++)p(u+(j-3)*.194,y+.904+(j%2)*.056,.53,.17,.128,.114,['#7f4937','#65782f','#a89744'][i%3],j/5)
 }
 for(let i=0;i<=5;i++){
  const x=i*(w-.342)/5+.171
  p(x,1.207,.637,.332,2.939,.296,ivory)
  p(x,.101,.671,.36,.501,.351,frameGrey)
 }
 entrance(p,2.345,y,silver,.813)
 const x=11.12
 p(x,1.363,4.431,.071,3.683,.087,steel)
 p(x,2.859,4.483,.718,.797,.081,ivory)
 p(x,2.258,4.483,.703,.382,.081,ivory)
 const u=x+.002
 p(u,2.859,4.573,.648,.731,.143,'#204993')
}
export const leningrad:Street={
 facades:{
  w762648861:{style:'riverBase',colors:['#d7c293']},
  w762648862:{style:'riverBase',colors:['#d2be91']},
  w762648865:{style:'riverBase',colors:['#d2b984']},
  w762648868:{style:'riverBase',colors:['#dac498']}
 },
 trees:[
  [2546.37,-3651.72,10.66,3.54],[2541.71,-3645.71,12.85,4.27],
  [2539.42,-3637.15,9.52,3.05],[2540.13,-3626.32,12.4,4.34]
 ],
 detail({span}){
  span('w28782616',2,1,tileFront('#d7bd89',false))
  span('w28782616',2,1,kotleta)
  span('w28782616',1,0,terrace)
  span('w762648863',2,1,(w,h,p)=>{
   windowWall(p,w,-1.864,3.617,silver,graphite,1.569)
   p(w/2,4.631,.18,w,2.171,.406,'#565650')
   p(w/2,5.689,.286,w+.176,.106,.604,steel)
   for(let i=0;i<10;i++)p(i*w/10,4.693,.396,.024,1.976,.043,graphite)
  })
  span('w48299421-p2',13,12,tileFront('#d8c69f',true))
  span('w48299421',7,6,(w,h,p,l)=>{
   windowWall(p,w,-1.056,3.61,silver,graphite,1.51)
   p(w/2,2.804,.596,w,1.304,.455,orange)
   p(w/2,3.556,.455,w,.219,.727,frameGrey)
   for(let i=0;i<8;i++)p(i*w/8,2.789,.825,.026,1.327,.029,'#bc4917')
   strip(p,l,w-7.746,2.784,6.43,1.163,.85,'Д И К С И',orange)
  })
  span('w762648864',0,3,dixy)
  span('w762648864',0,3,(w,h,p)=>arch(p,w+4.865,.67,-1.619))
  span('w48299423-p2',2,1,tileFront('#d5bc80',false))
  span('w48299423',3,2,(w,h,p,l)=>{
   bank(p,l,w,-.918,'left')
   p(w/2,-1.228,.347,w,.931,.234,stone)
   p(w-1.27,-.715,1.199,2.626,.677,2.358,stone)
  })
  span('w762648867',0,3,bankExtension)
  span('w28782618',12,11,(w,h,p,l)=>{
   store(w,h,p,l)
   l(11.12,2.859,4.65,.623,.738,'P','#204993',ivory)
  })
  span('w762648869',2,1,(w,h,p)=>{
   windowWall(p,w,.186,3.921,frameGrey,'#465549',1.482)
   p(w/2,3.264,.624,w,1.107,.451,red)
   p(w/2,2.671,.642,w,.112,.449,ivory)
   p(w/2,4.832,.169,w,1.753,.352,frameGrey)
   p(w/2,5.714,.137,w,.092,.599,steel)
   for(let j=0;j<=4;j++)p(j*w/4,1.343,.662,.339,2.677,.324,ivory)
  })
 }
}
