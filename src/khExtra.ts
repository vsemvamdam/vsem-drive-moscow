import type {Street} from './street-kit.ts'
import {type Tools,type Put,type Row,frame,steps} from './frontage.ts'

type Label=Parameters<Row>[3]
const cream='#f2f0e6',metal='#9da2a2',coal='#343638',charcoal='#24272b'
function board(p:Put,l:Label,u:number,y:number,d:number,w:number,h:number,name:string,bg:string,fg=cream){
 p(u,y,d-.095,w+.056,h+.052,.186,bg)
 l(u,y,d+.008,w,h,name,bg,fg)
}
function shopDoor(p:Put,u:number,w:number,d:number,stepCount=1,trim=coal){
 const base=.155*stepCount
 frame(p,u,base+1.079,d,w,2.158,2,trim,true)
 for(const k of [-1,1]){
  p(u+.118*k,base+1.08,d+.186,.042,.54,.044,metal)
  for(const y of [.841,1.319])p(u+.118*k,base+y,d+.143,.037,.04,.118,metal)
 }
 if(stepCount)steps(p,u,w+.62,stepCount,d+.37)
}
function ledge(p:Put,u:number,y:number,w:number,d:number,c:string){
 p(u,y,d/2,w,.152,d,c)
 p(u,y-.096,d-.04,w,.094,.079,coal)
 for(const k of [-1,1])p(u+k*(w/2-.25),y-.143,d*.45,.09,.133,d*.85,metal)
}
function loggia(p:Put,u:number,y:number,w:number,c:string,glazed:boolean,trim=cream){
 const d=.89
 p(u,y,d*.51,w+.049,.122,d+.063,metal)
 for(const k of [-1,1]){
  p(u+k*(w*.5-.045),y+.53,d/2,.09,1.02,d,c)
  if(glazed)p(u+k*(w*.5-.04),y+1.839,d/2,.078,1.59,d,'glass')
 }
 p(u,y+.54,d,w,.994,.105,c)
 p(u,y+1.064,d,w+.05,.078,.164,trim)
 if(glazed){
  frame(p,u,y+1.864,d,w,1.57,Math.ceil(w/.91),trim)
  p(u,y+2.67,d*.5,w+.09,.088,d+.18,metal)
 }
}

const seven='w46842951',nine='w27639938',highRise='r3553066'
const market='w85434221',grocery='w28103356',orangeHouse='w28103355'
function medallion(p:Put,l:Label,u:number,y:number,d:number,r:number,text:string,c:string){
 for(let i=0;i<26;i++){
  const a=(i+.5)*Math.PI/13
  p(u+r*.81*Math.cos(a),y+r*.81*Math.sin(a),d-.115,.39*r,.251*r,.16,c,a)
 }
 p(u,y,d-.131,r*1.45,r*1.45,.181,c)
 l(u,y,d,r*1.369,r*1.37,text,c,cream)
}
function salon2m(span:Tools['span']){
 span(seven,4,2,(L,H,p,l)=>{
  const base='#a74234',stone='#d8bb82'
  p(L/2,1.51,.044,L,3.68,.19,stone)
  p(L/2,.47,.183,L,1.36,.158,base)
  p(L/2,1.159,.201,L,.091,.221,'#c15840')
  for(let i=0;i<11;i++){
   const u=(i+.5)*L/11
   if(u<19||u>27.63)frame(p,u,2.064,.277,1.67,1.64,2)
  }
  for(const u of [15.01,20.73,26.41,31.23]){
   for(let i=0;i<3;i++)loggia(p,u,3.09+i*2.774,2.66,'#e5cd98',i!==1)
  }
  p(L/2,H-.22,.177,L,.189,.374,cream)
  const mid=23.67
  p(mid,2.109,.263,8.273,2.621,.237,charcoal)
  frame(p,22.335,1.989,.432,5.344,2.27,4,metal,true)
  shopDoor(p,26.376,1.83,.56,5,metal)
  for(const s of [-1,1])p(26.376+s*1.085,1.944,.25,.21,2.416,.592,coal)
  p(23.62,3.455,.659,7.97,.659,.614,charcoal)
  board(p,l,22.998,3.454,1.088,6.762,.764,'салон красоты','#1d1a1d')
  medallion(p,l,26.941,3.468,1.133,.471,'2М','#1d1a1d')
  // Подстриженная изгородь вдоль правого края тротуара.
  for(let i=0;i<14;i++){
   const x=28.318+i*.394,y=.767+.058*Math.sin(i*.97)
   p(x,y,3.73,.408,y*2,.89,i%3===1?'#405930':'#445f34')
   p(x,y*2,3.731,.41,.104,.878,'#566b3f')
  }
 },true)
}
function flowers(p:Put,u:number){
 // Три оттенка лепестков и выступающие соцветия по дуге портала.
 const red=['#b3182a','#861523','#da3545','#ae1721','#9d1b35']
 function blossom(x:number,y:number,i:number){
  const a=i*2.4,d=.875+.04*Math.sin(i)
  p(x,y,d,.254,.213,.185,red[i%5]!,a)
  for(let n=0;n<3;n++){
   const t=a+n*2.094
   p(x+.087*Math.cos(t),y+.089*Math.sin(t),d+.063,.145,.142,.109,red[(n+i)%5]!,t)
  }
 }
 for(let i=0;i<19;i++){
  const a=i*Math.PI/18,r=1.018+.039*Math.cos(i*3.71)
  blossom(u+r*Math.cos(a),1.97+r*.902*Math.sin(a),i)
 }
 for(const k of [-1,1])for(let i=0;i<10;i++)blossom(u+k*1.025+.044*Math.cos(i),.231+.171*i,i+(k+1)*5)
}
function inSalon(span:Tools['span']){
 span(nine,4,3,(L,H,p,l)=>{
  const ochre='#c69554',brick='#9e493d',frieze='#28262a'
  p(L/2,1.43,.061,L,3.63,.169,ochre)
  p(L/2,.269,.149,L,.933,.13,brick)
  p(L/2,H-.159,.185,L,.193,.347,cream)
  for(const x of [5.38,8.43,24.88,27.93]){
   for(let j=0;j<4;j++){
    loggia(p,x,3.28+j*2.691,2.904,j%2?'#ddac52':'#dcb163',true)
    for(let i=0;i<13;i++)p(x-1.284+i*.214,3.81+j*2.691,.949,.021,.965,.042,'#c0934a')
   }
  }
  p(4.82,1.835,.189,9.64,2.977,.163,cream)
  frame(p,4.82,1.573,.369,8.935,2.027,7,cream,true)
  shopDoor(p,7.013,1.577,.519)
  // На белом фризе читается цвет букв, но не само название.
  p(4.76,2.965,.334,9.265,.628,.143,cream)
  p(4.76,2.655,.422,9.235,.059,.082,'#4b963e')
  p(19.47,1.571,.247,19.374,3.439,.169,frieze)
  for(let i=0;i<5;i++){
   const u=11.358+i*3.365
   frame(p,u,1.498,.426,3.162,1.996,2,coal,true)
   p(u,.39,.425,3.246,.291,.168,frieze)
  }
  for(const [u,w,text] of [[12.59,5.6,'РЕСНИЦЫ БРОВИ'],[18.305,5.824,'ОКРАШИВАНИЯ'],[23.877,5.327,'САЛОН КРАСОТЫ']] as const)
   board(p,l,u,2.9,.532,w,.624,text,frieze)
  p(27.937,1.782,.458,2.632,3.724,.315,charcoal)
  shopDoor(p,27.937,1.632,.676,1,charcoal)
  board(p,l,27.937,3.354,1.147,2.644,.567,'IN SALON',charcoal)
  flowers(p,27.937)
  p(31.53,1.72,.224,4.52,2.94,.16,cream)
  p(31.53,.41,.319,4.52,1.146,.127,brick)
  frame(p,31.541,1.732,.418,4.167,1.675,3,metal,true)
  board(p,l,31.595,2.952,.626,4.248,.725,'АКВАФОР','#195dad')
 },true)
}
function apartmentTops(span:Tools['span']){
 // На №46 и №50 к1 видны верхние этажи. Зелень скрывает нижние ярусы.
 for(const [start,end] of [[13,12],[9,8],[5,4]] as const){
  span(highRise,start,end,(L,H,p)=>{
   for(let i=0;i<Math.floor(L/6);i++){
    const x=(i+.5)*6.099
    for(let k=6;k<17;k++){
     const y=k*H/17
     p(x,y+1.53,.415,3.32,3.16,.839,cream)
     frame(p,x,y+1.64,.897,2.71,1.662,3,cream)
     for(const s of [-1,1])p(x+s*1.659,y+1.54,.408,.098,3.11,.821,'#d8d9d5')
     p(x,y+.32,.856,3.32,.614,.132,cream)
     p(x,y+.012,.904,3.36,.062,.136,'#aeb1ae')
    }
   }
  })
 }
 for(const j of [11,7])span(highRise,j,j-1,(L,H,p)=>{
  for(let k=6;k<17;k++){
   const y=k*H/17
   p(L/2,y+.521,.076,L-.16,1.046,.19,k%3===1?'#a0a1a1':'#bd6046')
  }
 })
 span(orangeHouse,2,1,(L,H,p)=>{
  for(let k=7;k<17;k++){
   const y=k*H/17
   for(let i=0;i<6;i++){
    const u=L*(i+.56)/6
    p(u,y+1.559,.068,3.153,3.164,.214,'#e88436')
    frame(p,u,y+1.686,.205,1.684,1.696,2)
   }
  }
 })
}
function marketFront(span:Tools['span']){
 span(market,6,5,(L,H,p,l)=>{
  const tile='#939896',green='#4dba46',deep='#137336',red='#df2434'
  p(L/2,H*.46,.06,L,H+.561,.17,tile)
  // Квадратные плитки с узкими швами вместо сплошной окраски.
  for(let x=.04;x<L;x+=.66)p(x,1.61,.159,.022,3.325,.021,'#6e7778')
  for(let i=0;i<6;i++)p(L/2,i*.66,.158,L,.022,.018,'#6e7778')
  p(L/2,.133,.208,L,.52,.184,'#686d70')
  p(L/2,H-.062,.272,L,.189,.418,metal)
  const u=25.99
  p(u,1.486,.391,10.2,2.93,.515,deep)
  frame(p,u,1.354,.706,9.706,2.271,8,deep,true)
  shopDoor(p,u,2.79,.872,1,green)
  for(const k of [-1,1]){
   p(u+k*4.819,1.414,.686,.226,2.826,.304,green)
   p(u+k*1.679,1.384,.759,.209,2.469,.324,green)
  }
  p(28.482,2.99,.754,30.19,.92,.49,green)
  for(const y of [2.53,3.475])p(28.482,y,.756,30.214,.067,.51,deep)
  medallion(p,l,u-.539,3.091,1.251,.69,'5',red)
  p(u-.271,3.837,1.211,.467,.154,.116,deep,.565)
  p(u-.217,3.856,1.276,.356,.045,.049,cream,.536)
  for(const [x,w] of [[34.219,2.79],[37.563,2.79],[40.981,2.79]]){
   p(x,1.525,.259,w,1.724,.189,coal)
   p(x,1.525,.36,w-.141,1.573,.063,'#c7cbc7')
   p(x,1.969,.406,w-.201,.267,.042,deep)
  }
 },true)
}
function azbuka(span:Tools['span']){
 span(grocery,1,0,(L,H,p,l)=>{
  const panel='#92989a',green='#124f39',entry=51.93
  p(L/2,H/2-.15,.057,L,H+.39,.194,panel)
  for(let x=1.19;x<L;x+=2.13)p(x,H/2,.152,.021,H,.036,'#747a7e')
  for(const y of [.18,2.94,H-.03])p(L/2,y,.198,L,.055,.134,metal)
  p(L/2,.12,.215,L,.66,.151,'#53585a')
  p(entry,1.654,.521,13.176,2.908,.976,green)
  frame(p,entry,1.627,1.039,12.817,2.201,10,coal,true)
  shopDoor(p,entry,3.32,1.156,3,metal)
  for(const s of [-1,1]){
   p(entry+s*6.56,1.571,.632,.09,2.154,1.119,'glass')
   for(let j=0;j<3;j++)p(entry+s*6.56,1.571,.191+j*.484,.09,2.238,.09,metal)
   p(entry+s*4.665,.183,1.541,5.043,.598,3.133,'#888986')
   for(let i=0;i<5;i++)p(entry+s*(2.37+i*1.133),.903,2.901,.068,.907,.063,metal)
   for(const y of [.743,1.063,1.351])p(entry+s*4.665,y,2.895,5.101,.063,.076,metal)
  }
  ledge(p,entry,2.83,13.85,1.909,green)
  board(p,l,entry,3.413,1.923,13.837,1.062,'АЗБУКА ВКУСА',green)
  const x=63.27
  // Подсветка знака через материал вывесок. Название аптеки не читается.
  for(const k of [0,1])p(x,3.011,.316,k?1.403:.566,k?.566:1.403,.218,'#156927')
  p(x,3.011,.459,.426,1.243,.072,'#4bfb45')
  l(x,3.011,.507,1.213,.421,'✚','#4bfb45','#abff96')
 },true)
}

const shopping='w346915112',corner='r3008050',restaurant='r3008048'
const supermarket='w27651222',apartments70='w159492534',apartments72='r2135139'
// Грани эркера стыкуются с передней секцией под 45°.
function bay(p:Put,u:number,y:number,trim:string,shield:string){
 const side=.776,front=2.47,diagonal=side*Math.SQRT2
 for(const t of [-1,0,1]){
  const x=u+t*(front+side)/2,d=t?side*.5:side,w=t?diagonal:front,a=t*Math.PI*.25
  p(x,y+.509,d,w,1.013,.143,shield,0,a)
  p(x,y+2.003,d,w,1.93,.127,'glass',0,a)
  for(const h of [.065,1.033,2.981])p(x,y+h,d,w+.083,.11,.221,trim,0,a)
  const n=t?1:3
  for(let j=0;j<=n;j++){
   const offset=(j/n-.5)*w
   p(x+offset*Math.cos(a),y+2,d-offset*Math.sin(a),.063,1.934,.171,trim,0,a)
  }
 }
}
function redPanels(span:Tools['span']){
 span(apartments70,0,15,(L,H,p)=>{
  const unit=H/17
  for(let j=2;j<17;j++){
   const y=j*unit
   for(const [i,u] of [5.12,L*.5,L-5.12].entries())bay(p,u,y,(i+j)%4?cream:'#604638',cream)
   for(const u of [L*.297,L*.703])for(const t of [-1,1]){
    const x=u+t*1.562
    p(x,y+unit/2,.072,3.113,unit-.019,.169,(j+(t>0?1:0))%2?'#ab4336':cream)
    frame(p,x,y+1.573,.247,1.651,1.657,2)
   }
  }
 })
 span(apartments72,2,1,(L,H,p)=>{
  const unit=H/17
  for(let j=3;j<17;j++){
   const y=j*unit
   bay(p,4.214,y,j%4===2?'#675349':cream,'#b0a599')
   for(const x of [10.612,27.126,L-10.245]){
    p(x,y+unit/2,.073,3.075,unit-.019,.178,'#bc9344')
    frame(p,x,y+1.58,.221,1.616,1.69,2)
   }
  }
 })
}
function perekrestok(span:Tools['span']){
 span(supermarket,7,6,(L,H,p,l)=>{
  const wall='#cecfcc',bark='#79452c',green='#096749',lime='#a7df1e'
  p(L/2,H/2-.27,.059,L,H+.584,.186,wall)
  for(let x=1.25;x<L;x+=1.618)p(x,H/2,.163,.027,H,.024,'#9c9e9d')
  p(L/2,H-.117,.232,L,.16,.3,metal)
  p(L/2,.112,.191,L,.57,.168,'#6b6864')
  p(17.46,1.84,.226,12.34,3.733,.191,'#493933')
  for(let i=0;i<63;i++)p(11.42+i*.194,1.875,.342,.129,3.671,.168,i%3===0?'#8f5b36':bark)
  frame(p,31.729,1.367,.413,16.977,2.337,13,coal,true)
  for(const u of [23.238,26.47,29.82,33.092,36.36,40.21])p(u,1.412,.534,.125,2.537,.173,coal)
  p(21.12,1.596,.412,5.01,3.531,.39,charcoal)
  shopDoor(p,21.12,3.215,.685,1,charcoal)
  for(const t of [-1,1])p(21.12+t*2.178,1.546,.717,.619,3.357,.694,lime)
  p(21.12,3.027,.71,4.981,.62,.709,lime)
  board(p,l,32.99,3.133,.684,11.198,1.091,'Перекрёсток',wall,green)
  for(let i=0;i<3;i++){
   const a=(i+.5)*Math.PI/2
   p(26.67+.299*Math.cos(a),3.121+.299*Math.sin(a),.568,.501,.37,.163,i===2?lime:green,a)
   p(26.67+.371*Math.cos(a),3.121+.371*Math.sin(a),.574,.245,.249,.164,i===2?lime:green,a+.785)
  }
 },true)
}
function stoneCourses(p:Put,width:number,rows:number,d:number,start=0){
 const colors=['#918f88','#a5a5a2','#767978','#858984','#a9a8a5','#737270']
 for(let j=0;j<rows;j++){
  let x=0
  for(let i=0;x<width-.016;i++){
   const w=Math.min(width-x,(i===0&&j%2)?.383:.716+.165*Math.sin(7*i+31*j))
   p(start+x+w/2,.163+j*.329,d,Math.max(.012,w-.012),.318,.126,colors[(3*i+17*j+i*j)%6]!)
   x+=w
  }
 }
}
// Высота и вылет ламелей меняются непрерывно на стыке граней.
function fins(p:Put,width:number,height:number,phase:number,clearance:number){
 const count=Math.round(width/.765),spacing=width/count
 for(let i=0;i<count;i++){
  const u=(i+.5)*spacing
  const wave=Math.sin((phase+u)*.245),projection=.49+.5*(1+wave)+.156*Math.sin((i+.5)*Math.PI)
  const bottom=clearance+.726*(1-wave)
  p(u,(height+bottom)*.5,.22+projection/2,.183,height-bottom,projection,'#f6f5ee')
  p(u,(height+bottom)*.5,.23+projection,.108,height-bottom,.031,'#fffffc')
 }
}
function railing(p:Put,x:number,y:number,d:number,w:number,posts:number){
 for(const dy of [.32,.96])p(x,y+dy,d,w,.061,.067,charcoal)
 for(let i=0;i<=posts;i++)p(x-w/2+w*i/posts,y+.48,d,.067,.986,.061,charcoal)
}
function mallNorth(span:Tools['span']){
 const pearl='#e7e5d8',onyx='#232933'
 for(const i of [23,22,21,20,19,18,17,16]){
  span(shopping,i,i-1,(L,H,p,l)=>{
   p(L/2,H/2-.14,.067,L,H+.381,.166,pearl)
   for(let j=0;j<6;j++)p(L/2,6.61+1.41*j,.166,L,.028,.044,'#c7c8bc')
   p(L/2,.114,.113,L,.523,.183,'#747976')
   stoneCourses(p,L,3,.231)
   if(i===21)return
   const n=Math.ceil(L/1.64)
   for(const y of [2.329,5.083])frame(p,L/2,y,.328,L-.11,2.618,n,onyx,true)
   for(const h of [1.032,3.663,6.414,H-.088])p(L/2,h,.372,L,.159,.382,pearl)
   fins(p,L,H,({23:0,22:28.81,20:51.8,19:88.62,18:93.16,17:97.84,16:102.28} as Record<number,number>)[i]!,i===20?6.735:5.096)
   if(i===22){
    const x=13.66
    p(x,2.081,.422,3.89,2.634,.272,cream)
    shopDoor(p,x,3.409,.65,6,cream)
    for(const k of [-1,1])p(x+1.327*k,2.111,.787,.041,1.89,.11,cream)
    ledge(p,x,3.523,4.431,1.74,cream)
   }
   if(i===20){
    const x=6.94,blue='#153c7b',red='#c83243'
    p(x,5.177,.551,9.74,3.086,.151,'#10182a')
    p(x,5.177,.641,9.594,2.942,.074,blue)
    for(let j=0;j<4;j++)p(x-3.967+j*.197,5.187,.757,.117,2.819,.058,red,.362)
    p(x+3.678,5.962,.727,1.248,1.244,.08,red,.785)
    l(x+.357,5.476,.812,6.324,1.134,'ПЕРВЫЙ НА ОЛИМПЕ',blue,cream)
    l(x+.338,4.309,.82,5.797,.583,'В КИНО С 9 ОКТЯБРЯ',red,cream)
    // Низкая дуговая ограда у клумбы.
    for(let j=0;j<11;j++){
     const u=11.027+j*1.464
     p(u,.282,6.014,.055,.658,.064,coal)
     for(let k=0;k<8;k++){
      const a=(k+.5)*Math.PI/8
      p(u+.732+.729*Math.cos(a),.172+.392*Math.sin(a),6.014,.045,.289,.042,coal,Math.atan2(.729*Math.sin(a),.392*Math.cos(a)))
     }
    }
    for(let j=0;j<58;j++){
     const c=['#d4a135','#db5944','#b83453'][j%3]!
     p(12.58+j*.179,.204+.05*Math.cos(j),5.15+.337*Math.sin(2.9*j),.193,.199,.24,c,j*.29)
    }
   }
  },true)
 }
}
function mallWest(span:Tools['span']){
 span(shopping,5,4,(L,H,p,l)=>{
  const u=23.808,shadow='#1b2229',stone='#929697'
  p(L/2,H/2-.223,.07,L,H+.626,.19,'#ebe9df')
  frame(p,L/2,2.776,.313,L-.143,5.779,Math.ceil(L/1.46),shadow)
  for(const k of [-1,0,1])shopDoor(p,u+k*2.546,2.37,.548,0,charcoal)
  p(L/2,5.835,1.777,L,.487,3.665,cream)
  p(L/2,5.58,3.554,L,.134,.136,metal)
  for(let j=0;j<10;j++)p(u-5.815+j*1.274,5.57,1.627,.34,.061,.341,'#fffcef')
  p(u,4.321,.568,9.07,1.68,.266,shadow)
  l(u,4.33,.719,6.536,1.718,'ХОРОШО!',shadow,cream)
  // Красное кольцо и восьмилепестковый цветок на месте первых двух «О».
  for(const [i,x] of [u-1.537,u-.016].entries()){
   p(x,4.33,.759,.838,.974,.052,shadow)
   if(!i)for(let j=0;j<23;j++){
    const a=2*Math.PI*j/23
    p(x+.335*Math.cos(a),4.33+.354*Math.sin(a),.819,.165,.131,.081,'#e4413a',a)
   }
   else for(let j=0;j<8;j++){
    const a=2*Math.PI*j/8
    p(x+.311*Math.cos(a),4.33+.313*Math.sin(a),.821,.218,.213,.089,cream,a+.785)
   }
  }
  // Подпорная стенка и наклонное ограждение вдоль правой части входа.
  p(u-4.34,1.07,3.851,12.7,2.752,.29,stone)
  stoneCourses(p,12.698,7,4.01,u-10.69)
  p(u-4.34,2.424,3.876,12.806,.11,.426,charcoal)
  railing(p,u-4.34,2.469,3.867,12.656,12)
  const start=u+2.011
  for(let i=0;i<36;i++){
   const x=start+(i+.5)*.353,y=2.438-(i+.5)*.0642
   p(x,(y-.25)/2,3.862,.355,y+.25,.288,stone)
   p(x,y,3.862,.374,.084,.386,charcoal,-.18)
   p(x,y+.935,3.857,.37,.063,.082,charcoal,-.18)
   if(i%3===0)p(x,y+.49,3.862,.064,.926,.062,charcoal)
  }
 },true)
}

function restaurantFront(span:Tools['span']){
 span(restaurant,1,5,(L,H,p,l)=>{
  const graphite='#383c3e',wood='#9c562d',dark='#221e1d'
  p(L/2,H*.51,.069,L,H+.64,.215,graphite)
  p(L/2,H+.41,.219,L+.204,.159,.445,'#383939')
  for(const y of [2.769,3.988])p(L/2,y,.204,L,.153,.244,wood)
  frame(p,L/2,1.308,.286,L-.171,2.675,17,charcoal,true)
  shopDoor(p,8.461,2.097,.467,1,charcoal)
  for(const [start,end] of [[.192,4.311],[10.07,13.616],[20.73,24.392]]){
   p((start+end)/2,1.362,.407,end-start,2.718,.143,wood)
   for(let j=0;j<9;j++)p((start+end)/2,.28*j+.198,.483,end-start,.026,.023,'#764322')
  }
  for(const x of [5.34,25.696]){
   p(x,2.009,.562,2.553,4.312,.673,dark)
   for(let i=0;i<13;i++){
    const u=x-1.131+i*.19
    p(u,2.065,.938,.105,4.243,.219,i%3?'#b26433':'#97532a')
    p(u+.02,2.065,1.054,.078,4.231,.019,'#be7743')
   }
  }
  ledge(p,15.562,2.697,17.851,1.889,graphite)
  p(15.562,2.748,1.916,17.852,.187,.125,wood)
  board(p,l,12.016,3.391,.482,9.825,.916,'ВКУСНО — И ТОЧКА',graphite)
  // Открытая терраса. Навес из восьми секций с наклонными рёбрами.
  const x=1.277,d=4.697
  p(x,1.571,d,.084,3.177,.084,dark)
  for(let k=0;k<8;k++){
   const a=Math.PI*k/4
   for(let j=0;j<8;j++){
    const r=(.5+j)*.206
    p(x+r*Math.cos(a),3.173-r*.235,d-r*Math.sin(a),.231,.064,r*.838+.101,'#df7a26',-.228,a)
   }
   const b=a+Math.PI/8
   p(x+.871*Math.cos(b),2.908,d-.871*Math.sin(b),1.846,.036,.039,'#8e552c',-.214,b)
   p(x+1.644*Math.cos(a),2.702,d-1.644*Math.sin(a),.06,.185,1.371,'#c15d21',0,a)
  }
  for(const s of [-1,1]){
   const a=x+s*.866
   p(a,.377,d,.118,.76,.12,charcoal)
   p(a,.781,d,.996,.084,.782,wood)
   for(const t of [-1,1]){
    const b=d+t*.646
    p(a,.461,b,.413,.075,.392,wood)
    p(a,.706,b+t*.185,.414,.492,.063,dark)
    for(const k of [-1,1])p(a+k*.164,.21,b,.051,.48,.057,coal)
   }
  }
 },true)
}
// Витрины середины дома уже учтены в khor. Здесь только угол у террасы.
function bankCorner(span:Tools['span']){
 for(const i of [5,4]){
  span(corner,i,i-1,(L,H,p,l)=>{
   const w=i===5?10.329:L,u=i===5?L-w/2:w/2
   const peach='#e1b190',ochre='#d49551'
   p(u,1.522,.241,w,3.852,.161,ochre)
   for(const y of [3.407,9.59,12.972,H-.247]){
    p(u,y,.162,w,.292,.311,peach)
    p(u,y+.176,.203,w,.067,.372,cream)
   }
   const bays=i===5?3:6
   for(let j=0;j<bays;j++){
    const x=u+w*((j+.5)/bays-.5)
    frame(p,x,1.548,.431,2.177,1.958,2,coal,true)
    frame(p,x,11.125,.214,1.475,1.657,2)
    for(const s of [-1,1])p(x+s*.951,10.848,.255,.166,2.029,.212,peach)
    for(let k=0;k<14;k++){
     const a=(k+.5)*Math.PI/14
     p(x+.958*Math.cos(a),11.825+.782*Math.sin(a),.256,.182,.238,.167,peach,Math.atan2(.958*Math.sin(a),.782*Math.cos(a)))
    }
   }
   const center=i===5?L-4.856:4.735
   board(p,l,center,2.953,.576,7.092,.762,'Альфа-Банк',ochre,'#c41f24')
   const emblem=center-3.948
   p(emblem,2.658,.579,.538,.062,.066,'#c41f24')
   p(emblem,2.891,.579,.278,.048,.066,'#c41f24')
   for(const s of [-1,1])p(emblem+s*.102,2.995,.579,.102,.521,.066,'#c41f24',s*.365)
  },true)
 }
}

export const khExtra:Street={
 facades:{
  [seven]:{style:'brick',colors:['#d8bb82']},
  [nine]:{style:'brick',colors:['#c69554']},
  r3553037:{style:'panel',colors:['#e2e1db']},
  [market]:{style:'glass',colors:['#939896']},
  [orangeHouse]:{style:'panel',colors:['#f0efe8']},
  w453985177:{style:'panel',colors:['#cecfc9']},
  w453985179:{style:'panel',colors:['#e6e2d9']},
  r2135135:{style:'panel',colors:['#999184']},
  [shopping]:{style:'limestone',colors:['#e7e5d8']},
  [restaurant]:{style:'graphite',colors:['#383c3e']}
 },
 estimatedRetail:{[highRise]:[13],[apartments72]:[7]},
 paving:[
  [seven,4,2,18.57,28.02,0,4.68,'concrete'],
  [nine,4,3,0,33.81,0,3.91,'paving_stones'],
  [market,6,5,0,66.12,0,4.82,'paving_stones'],
  [market,6,5,22.39,29.91,4.82,9.22,'paving_stones'],
  [grocery,1,0,1,84.92,0,5.18,'paving_stones'],
  [grocery,1,0,48.64,55.12,5.18,11.25,'paving_stones'],
  [supermarket,7,6,0,67.19,0,4.92,'paving_stones'],
  [shopping,22,21,0,22.95,0,6.55,'paving_stones'],
  [shopping,20,19,0,11,0,6.55,'paving_stones'],
  [shopping,5,4,15.1,38.4,0,5.61,'concrete'],
  [restaurant,1,5,-1.47,26.98,0,6.7,'paving_stones']
 ],
 trees:[
  [4525.37,-177.25,10.43,3.47],[4514.1,-181.73,11.72,3.38],[4510.9,-182.76,8.38,2.61],[4429.65,-212.23,9.04,2.76],
  [4426.71,-216.3,12.91,3.66],[4416.53,-218.29,10.73,3.14],[4414.17,-221.14,9.62,3.22],[4392.41,-299.4,12.11,3.87],
  [4396.94,-296.28,15.31,4.43],[4401.84,-296.01,13.47,4.21],[4404.47,-293.38,15.64,4.77],[4408.81,-294.3,11.63,4.1],
  [4411.86,-290.32,14.23,4.66],[4415.44,-289.19,13.86,4.31],[4419.97,-287.06,15.18,5.17],[4425.03,-286.13,14.27,4.12],
  [4429.74,-285.8,13.7,3.94],[4433.33,-282.34,14.98,4.23],[4438.14,-281.33,10.73,3.86],[4310.52,-323.07,11.83,3.27],
  [4316.61,-319.83,12.04,3.41],[4323.49,-317.95,8.58,2.31],[4333.9,-312.23,10.62,3.1],[4341.4,-310.93,12.31,3.49],
  [4350.81,-307.56,10.57,2.91],[4355.29,-304.38,11.16,3.22],[4362.53,-301.72,10.65,3.08],[4311.56,-321.18,1.51,1.11],
  [4313.28,-320.65,1.3,1.13],[4315.22,-319.96,1.54,1.02],[4319.13,-318.51,1.91,1.32],[4320.73,-317.43,1.62,1.16],
  [4336.18,-312.03,1.86,1.37],[4338.39,-311.15,1.78,1.34],[4342.17,-309.78,1.47,1.24],[4347.67,-307.06,1.61,0.98],
  [4351.71,-306.0,1.44,1.08],[4193.79,-373.16,11.22,3.21],[4199.19,-370.95,13.89,3.46],[4202.59,-369.55,12.53,3.55],
  [4207.42,-367.56,12.79,3.54],[4212.83,-365.31,12.27,3.15],[4216.02,-363.99,13.29,3.99],[4220.8,-362.05,13.69,3.8],
  [4225.92,-359.93,12.81,3.88],[4230.84,-357.91,10.7,3.27],[4243.83,-352.49,11.49,3.99],[4248.79,-350.45,12.92,3.74],
  [4253.91,-348.33,13.61,3.29],[4258.97,-346.26,11.92,3.16],[4263.05,-344.57,11.83,3.87],[4266.98,-342.95,13.77,3.42],
  [3724.74,-554.2,5.46,1.18],[3730.87,-545.2,4.91,1.02],[3736.35,-543,5.87,1.21],[3756.98,-541.78,5.42,1.17],
  [3762.65,-539.69,4.76,1.36],[3769.86,-530.26,5.62,1.27],[3777.28,-527.4,4.95,1.14],[3682.88,-591.07,12.71,3.48],
  [3687.93,-588.9,14.12,4.19],[3694.64,-587.0,14.73,4.02],[3699.27,-584.83,12.63,3.62],[3704.18,-583.55,15.73,4.81],
  [3709.06,-581.01,14.52,4.1],[3714.23,-578.82,12.31,3.98],[3720.38,-576.76,13.21,3.41],[3725.42,-575.21,14.42,4.21],
  [3679.22,-497.04,8.91,2.45],[3670.21,-498.73,10.32,3.32],[3665.99,-499.32,9.07,3.08]
 ],
 detail({span}){
  salon2m(span)
  inSalon(span)
  apartmentTops(span)
  marketFront(span)
  azbuka(span)
  redPanels(span)
  perekrestok(span)
  mallNorth(span)
  mallWest(span)
  restaurantFront(span)
  bankCorner(span)
 }
}
