import type {Street} from './street-kit.ts'

type Span=Parameters<NonNullable<Street['detail']>>[0]['span']
type Put=Parameters<Parameters<Span>[3]>[2]
const white='#eae9e2',iron='#353b42',glass='glass',orange='#ff650e',steel='#a4a6a7'
const terracotta='#bd674a',cream='#e9e5dc',navy='#1d4164'

// Размеры переплётов, крылец и выносов оценены по проёмам.
function windowBay(p:Put,x:number,y:number,w:number,h:number,d:number,frame:string,n=2){
 p(x,y,d,w,h,.106,frame)
 p(x,y,d+.064,w-.127,h-.128,.072,glass)
 for(let j=1;j<n;j++)p(x-w/2+w*j/n,y,d+.112,.057,h,.066,frame)
 p(x,y-h/2,d+.045,w+.047,.072,.22,frame)
}
function glazing(p:Put,x:number,w:number,base:number,h:number,d:number,frame=iron){
 const n=Math.max(1,Math.round(w/1.71))
 for(let j=0;j<n;j++){
  const u=x+w*(j+.5)/n
  windowBay(p,u,base+h*.5,w/n+.009,h,d,frame,1)
  p(u,base+h*.82,d+.11,w/n,.056,.046,frame)
 }
}
function door(p:Put,x:number,y:number,d:number,col=steel){
 p(x,y+1.18,d,2.09,2.36,.14,col)
 for(const j of [-1,1]){
  p(x+j*.495,y+1.18,d+.071,.921,2.206,.074,glass)
  p(x+j*.119,y+1.03,d+.182,.038,.57,.054,white)
  p(x+j*.495,y+.12,d+.128,.917,.19,.032,col)
 }
}
function stoop(p:Put,x:number,y:number,d:number,w:number,n:number){
 p(x,y-.55,d+.44,w,1.1,1.02,'#797b80')
 for(let i=0;i<n;i++)p(x,y-.11-i*.15,d+1.095+i*.289,w,.205,.291,i%2?'#aea9a1':'#99918e')
 for(const s of [-1,1]){
  const u=x+s*(w*.5-.058)
  for(let i=0;i<=n;i+=2)p(u,y+.442-i*.15,d+1.002+i*.29,.038,.981,.045,steel)
  for(let i=0;i<n;i++)p(u,y+.92-i*.15,d+1.11+i*.289,.065,.149,.294,steel)
 }
}
function balconies(p:Put,centers:number[],n:number,h:number,w:number,col:string,lo=1){
 for(let k=lo;k<n;k++)for(const x of centers){
  const base=k*h/n
  p(x,base,.52,w+.21,.14,1.104,cream)
  p(x,base+.484,1.04,w,.947,.121,col)
  windowBay(p,x,base+1.785,w,1.718,1.041,(k+Math.floor(x))%3?white:iron,4)
  for(const s of [-1,1]){
   p(x+s*w*.49,base+.46,.52,.086,.95,1.06,col)
   p(x+s*w*.49,base+1.75,.52,.072,1.66,1,glass)
  }
  p(x,base+2.66,.56,w+.13,.097,1.15,steel)
 }
}
function ac(p:Put,x:number,y:number,d:number){
 p(x,y,d,.85,.537,.414,'#dddcd4')
 p(x-.103,y,d+.211,.47,.442,.031,'#65696b')
 for(let i=-3;i<=3;i++)p(x-.103,y+i*.062,d+.231,.475,.012,.017,steel)
}

function shopping(span:Span){
 span('r1795493',0,8,(l,_h,p,label)=>{
  // Ассортида. Оранжевый карниз и увеличенный портал на правом крыле.
  p(l/2,1.77,.044,l,4.793,.157,iron)
  p(l/2,3.91,.23,l,.241,.493,orange)
  p(.16,1.727,.213,.309,4.43,.438,orange)
  p(l-.16,1.96,.213,.309,3.861,.438,orange)
  for(let i=1;i<27;i++)p(i*l/27,3.241,.168,.021,1.16,.105,'#191e25')
  for(let i=0;i<6;i++){
   const w=(l-.59)/6,u=.295+i*w
   const base=-.562+i*.128
   glazing(p,u,w,base,2.701-base,.165,'#32383f')
   p(u+w/2,base-.069,.312,w,.213,.771,steel)
  }
  for(const x of [11.47,21.94,27.3,34.8])door(p,x,-.58+x*.019,.42,iron)
  p(27.3,2.65,.472,4.52,.359,.593,orange)
  for(const s of [-1,1])p(27.3+s*2.074,1.243,.472,.392,2.564,.593,orange)
  label(3.86,3.393,.287,5.421,.708,'ВИНЛАБ',iron,white)
  label(3.86,2.92,.287,5.421,.309,'СУПЕРМАРКЕТ НАПИТКОВ',iron,'#b0e35d')
  label(12.176,3.29,.272,3.18,.702,'ТАБАК',iron,'#ff553a')
  label(15.03,3.27,.272,2.42,.633,'ПИВНОЙ',iron,'#f8d83c')
  label(22.9,3.232,.272,3.24,.604,'✚ АПТЕКА',iron,'#24be55')
  label(27.3,3.335,.451,4.77,.84,'АССОРТИДА',iron,orange)
  for(let j=0;j<11;j++){
   const x=1.572+j*3.37
   p(x,4.052,.443,.054,.052,.68,iron)
   p(x,4.049,.795,.358,.105,.169,iron)
   p(x,3.984,.792,.299,.025,.141,white)
  }
 })
 span('r1795493',8,7,(l,_h,p)=>{
  p(l/2,1.91,.083,l,3.91,.188,iron)
  glazing(p,.22,l*.55,.233,2.52,.19)
  p(l-.17,1.98,.21,.335,3.8,.43,orange)
  p(l/2,3.91,.2,l,.24,.45,steel)
 })
 span('r1795492',4,3,(l,h,p)=>{
  balconies(p,[l*.318,l*.686],9,h,2.87,'#a3a5a3',2)
  for(const f of [3,6,7])ac(p,l*.854,h*f/9+.6,.27)
 })
 span('r1795492',3,1,(l,h,p)=>balconies(p,[l*.38,l*.634],9,h,2.811,steel,2))

 span('w105574265',1,0,(l,_h,p,label)=>{
  const yellow='#f7ca11',stone='#ad845e'
  p(l/2,3.513,.067,l,8.053,.168,stone)
  p(l/2,7.569,.208,l,.166,.459,iron)
  p(3.332,5.626,.208,6.667,2.356,.237,'#2451a9')
  for(let j=0;j<3;j++)p(1.666+j*1.666,5.614,.334,.025,2.36,.035,navy)
  windowBay(p,6.7+(l-6.7)/2,5.621,l-6.7,2.298,.252,iron,17)
  glazing(p,0,6.97,-.352,3.41,.354,steel)
  door(p,4.222,-.34,.617,white)
  p(3.4,3.736,.434,7,1.271,.717,'#8e989d')
  p(3.4,4.364,.78,7,.13,1.603,iron)
  glazing(p,7,l-7,.369,2.831,.364,iron)
  p(14.18,.815,.548,14.32,.921,.154,yellow)
  for(let j=0;j<9;j++)p(7.211+j*1.742,.81,.664,.047,.977,.069,iron)
  p(14.21,3.909,.492,14.57,1.365,1.053,yellow)
  p(14.21,3.211,.64,14.58,.092,1.306,iron)
  label(14.21,3.862,1.037,8.22,.861,'кафе   •   пиццерия',yellow,iron)
  p(l-3.383,3.879,.973,6.773,1.746,2.021,yellow)
  label(l-3.383,3.903,2.004,6.051,1.206,'Алло! Пицца',yellow,iron)
  door(p,l-3.707,.438,.697)
  stoop(p,l-3.71,.449,.705,5.326,3)
  for(const x of [7.23,21.34,27.57])p(x,1.569,.819,.083,3.684,.112,iron)
 })
 span('w105574265',2,1,(l,_h,p)=>{
  p(l/2,3.6,.047,l,8.21,.126,'#b48e6b')
  p(l-4,1.27,.133,8,3.7,.113,'#d9c5b3')
  p(l-3.505,3.517,.128,7,.916,.177,steel)
  windowBay(p,l-3.45,5.434,6.857,2.888,.141,iron,14)
  for(let i=0;i<6;i++)p(l-3.45,4.31+.438*i,.279,6.83,.029,.033,iron)
  ac(p,l-3.02,2.391,.463)
  for(const x of [3.384,4.117])p(x,4.29,.29,.028,6.73,.045,iron)
  for(let j=0;j<21;j++)p(3.75,1.1+j*.31,.288,.754,.035,.038,iron)
 })
 span('w130688436',3,2,(l,_h,p,label)=>fashion(l,p,label,true))
 span('w130688436',2,1,(l,_h,p,label)=>fashion(l,p,label,false))
 span('w27546315',1,0,(l,h,p)=>balconies(p,[l*.327,l*.683],9,h,2.89,'#c6b9a4',2))
 span('w27546315',0,5,(l,h,p)=>balconies(p,[l*.386,l*.64],9,h,2.772,'#cdc2a6',2))
}
function fashion(l:number,p:Put,label:Parameters<Parameters<Span>[3]>[3],front:boolean){
 const red='#bf2634'
 p(l/2,1.832,.062,l,4.912,.191,'#af845e')
 glazing(p,0,l,-.107,3.275,.176,white)
 p(l/2,.38,.28,l,.923,.055,'#946749')
 const n=Math.round(l/1.535)
 for(let j=0;j<=n;j++)p(l*j/n,1.583,.335,.068,3.437,.094,white)
 for(const y of [.84,2.16])p(l/2,y,.331,l,.069,.067,white)
 p(l/2,3.175,1.035,l,.162,2.17,white)
 p(l/2,3.756,1.862,l,1.176,.487,red)
 p(l/2,-.371,.989,l,.524,2.192,'#aea99f')
 const count=front?8:6
 for(let j=0;j<count;j++){
  const x=(j+.5)*l/count
  p(x,1.481,1.892,.084,3.194,.093,'#495363')
  if(j%2===0){
   p(x,4.414,2.34,.035,.06,.934,iron)
   p(x,4.428,2.777,.391,.124,.161,red)
  }
 }
 label(front?l*.56:5.82,3.782,2.127,front?13:10.86,.927,'МИР ОДЕЖДЫ И ОБУВИ',red,white)
 if(front){
  for(const x of [3.378,l-3.377])door(p,x,-.11,.428,white)
  for(let i=0;i<3;i++)p(l-3.378,-.19-.12*i,2.34+i*.29,3.219,.151,.31,'#9d9d99')
 }
}

// Фронт 49-го дома составлен из трёх секций с общим горизонтальным
// ритмом. Перепад тротуара по длине фасада составляет около двух метров.
function mosaic(span:Span){
 const palette=['#958b89','#a9ae79','#99b873','#c7635b','#b45442','#b6babe','#868b9b','#794439']
 const segments:[string,number,number,number,number,number][]=[
  ['r6322087',5,3,21,2.22,1.39],['r6322090',4,2,23,1.39,.56],['r6322089',6,4,25,.56,.18]
 ]
 segments.forEach(([id,a,b,n,left,right],k)=>span(id,a,b,(l,h,p,label)=>{
  const low=5.84,mid=(left+right)/2
  const pitch=(h-low-.18)/(n-1),bays=8,dx=l/bays
  p(l/2,(h+low)/2,.091,l,h-low,.21,'#dedfd9')
  for(let i=0;i<n-1;i++){
   for(let j=0;j<bays;j++){
    if(j===3||j===4)continue
    const base=low+i*pitch,x=(j+.5)*dx
    const c=palette[(i*3+j*3+Math.floor(j/2)+Math.floor(i*.68)+2*k)%palette.length]
    p(x,base+pitch/2,.228,dx-.038,pitch-.031,.055,c)
    const shift=(j%2?.19:-.23),t=(i+j*2+k)%7
    if(t<3){
     p(x,base+pitch*.843,.273,dx-.038,pitch*.28,.046,palette[(j*2+i+k)%palette.length])
    }else if(t===4)p(x+dx*.38,base+pitch/2,.273,dx*.197,pitch,.046,'#d4d4cf')
    windowBay(p,x+shift,base+pitch*.475,dx*(t===2?.82:.56),pitch*.518,.328,'#38404c',t===2?3:2)
    if((j*7+i*11)%43===4)ac(p,x+shift,base+.358,.497)
   }
  }
  // Вертикальные экраны. За ламелями виден затенённый проём.
  p(l/2,(low+h)*.5,.235,dx*2,h-low,.085,'#434859')
  for(let j=0;j<=30;j++)p(l/2-dx+2*dx*j/30,(low+h)*.5,.448,.107,h-low,.248,'#b2b6bf')
  for(let j=0;j<=n-1;j++)p(l/2,low+j*pitch,.57,dx*2,.121,.08,'#bcbfc5')
  const plinth='#282d38'
  p(l/2,(mid+low-.99)/2,.132,l,low-mid+.99,.271,plinth)
  for(let j=0;j<15;j++){
   const x=l*(j+.5)/15,y=left+(right-left)*(j+.5)/15
   windowBay(p,x,(y+low-.085)*.5,l/15,low-.175-y,.305,'#41454c',1)
   p(x,low-1.33,.418,l/15,.053,.088,'#59616a')
   p(x,y+.021,.392,l/15,.221,.197,'#4a5157')
  }
  const board=(pos:number,len:number,txt:string,bg:string,fg:string)=>{
   const x=l*pos
   p(x,low-.611,.55,len,.919,.251,bg)
   label(x,low-.611,.692,len,.878,txt,bg,fg)
  }
  for(const pos of k===1?[.128,.521,.738]:[.288,.838]){
   const y=left+(right-left)*pos
   door(p,pos*l,y,.513,iron)
   p(pos*l,y-.031,.758,2.713,.157,1.412,steel)
  }
  if(k===0){
   board(.868,5.447,'ТАБАК','#332e33',white)
  }else if(k===1){
   p(l*.116,low-.563,.491,l*.231,.833,.257,iron)
   board(.675,5.55,'РЕСТОРАН · БАР',navy,white)
   board(.884,6.827,'МОРЕ',navy,white)
   for(const y of [low-1.078,low-.046])p(l*.781,y,.59,l*.426,.065,.302,'#49b2cb')
   for(const x of [.657,.883])p(l*x,3.824,1.02,5.718,.153,1.847,'#315a77')
  }else{
   board(.115,5.831,'✚  АПТЕКА  ✚','#254738','#5cf794')
   p(l*.121,low-1.213,.882,5.822,.076,1.272,'#427560')
  }
 }))
 span('r6322087',0,5,(l,h,p)=>{
  p(l/2,3.479,.09,l,5.24,.223,'#e9e6da')
  const dy=(h-5.84)/20
  for(let i=0;i<20;i++)for(let j=0;j<4;j++){
   const x=l*(j+.5)/4
   p(x,5.84+(i+.5)*dy,.123,l/4-.039,dy-.024,.24,palette[(i*2+Math.floor(i/3)+j)%palette.length])
   if(j>0)windowBay(p,x,5.84+(i+.51)*dy,1.51,1.69,.31,iron)
  }
 })
}
function clinic(span:Span){
 span('r1759213',23,22,(l,_h,p,label)=>{
  const brick='#ac6246'
  p(l/2,2.133,.067,l,6.122,.181,brick)
  for(let i=0;i<17;i++){
   const y=i*.319
   p(l/2,y,.166,l,.084,.027,i%2?'#d5a585':'#e0d6be')
   p(l/2,y+.146,.16,l,.088,.023,'#894638')
  }
  for(let f=0;f<19;f++)for(let i=0;i<3;i++)
   p(l/2,5.316+3.338*f+i*.22,.109,l,.073,.154,i===0?'#73382e':cream)
  for(const x of [1.496,4.338,7.685,10.693,13.997,17.643,22.996,25.557,28.677]){
   windowBay(p,x,2.554,x>11?1.296:1.506,2.462,.246,iron)
   if(x>11){
    p(x,2.302,.378,1.177,1.831,.047,'#556e62')
    p(x,2.232,.41,.851,.79,.021,'#e2d3be')
    p(x-.183,2.192,.436,.328,.479,.024,'#99aa93')
   }
  }
  const doc=20.769,blue='#258ccc'
  p(doc,1.697,.332,1.672,2.946,.412,'#282930')
  p(doc-.557,1.748,.571,.044,.385,.055,steel)
  p(doc+.267,2.31,.558,.477,.296,.021,navy)
  for(let i=-14;i<=14;i++){
   const v=1.119*Math.sqrt(1-(i/14.5)**2)
   p(doc+i*.108,3.048+v/2,.744,.111,v,1.306,blue)
  }
  label(doc,3.542,1.416,2.421,.547,'✚ СЕМЕЙНЫЙ ДОКТОР',blue,white)
  label(11.668,4.259,.317,8.845,.57,'СЕМЕЙНЫЙ ДОКТОР',brick,'#79daf9')
  p(doc,.204,.744,2.733,.238,1.575,'#83817c')
  for(const x of [15.826,24.285,27.113])ac(p,x,3.246,.424)
  for(const y of [3.953,4.636])p(26.209,y,.594,9.041,.079,.109,'#773d33')
  for(let i=0;i<11;i++)p(22.057+i*.797,4.307,.599,1.043,.053,.068,'#803d36',i%2?.73:-.73)
  p(26.268,3.836,.663,4.163,.506,.132,'#252027')
  label(26.268,3.836,.743,4.147,.503,'else   ◆','#252027','#f5b5d9')
 })
}

function homes(span:Span){
 span('w27528595',4,3,(l,h,p)=>{
  balconies(p,[l*.367,l*.658],9,h,3.142,'#ab8f81')
  p(l*.5,.162,.125,l,1.286,.219,'#934831')
  p(13.736,3.403,.721,8.257,.245,1.571,'#bdbab1')
  p(13.736,1.729,.208,2.282,3.016,.354,'#cec7b6')
  p(13.354,1.717,.446,1.164,2.261,.125,'#383631')
  p(14.344,2.026,.421,.545,.73,.064,'#544a38')
  for(let j=0;j<3;j++)p(13.352,.452-j*.157,.743+j*.374,2.572,.235,.439,j===0?'#f5be26':'#aa8557')
  for(const d of [1.953,3.075]){
   p(6.164,.961,d,7.261,.048,.054,steel,.076)
   for(let j=0;j<7;j++)p(2.786+j*1.127,.211+j*.086,d,.048,1.518,.058,steel)
  }
  p(6.164,.043,2.518,7.266,.205,1.239,'#bcb6ae',.076)
 })
 span('w27528595',3,2,(l,h,p)=>balconies(p,[.32*l,.699*l],9,h,2.84,'#af8270'))
 span('w27539889',2,1,(l,h,p,label)=>{
  balconies(p,[.184*l,.817*l],5,h,2.85,steel)
  label(l/2,2.986,.23,1.676,.356,'ТУХАЧЕВСКОГО  47',navy,white)
 })
 span('w27539926',1,0,(l,h,p)=>{
  balconies(p,[7,14.2,25.2,32,43.6,50.5,61.7,68.7],5,h,2.57,'#c8c6bf')
  p(l*.5,-.151,.176,l,1.005,.357,'#813d35')
 })
 for(const [a,b] of [[10,8],[19,17],[28,26],[37,35]])span('w130688284',a,b,(l,h,p)=>{
  p(l*.5,h*.5,.08,l,h,.213,'#aaaeb3')
  for(let n=1;n<17;n++)for(let j=0;j<2;j++){
   const x=l*(j+.5)/2
   windowBay(p,x,1.52+n*3.135,l*.49,1.945,.26,'#dee0dc',3)
  }
  p(l/2,h-.46,.39,l+.37,.769,.807,'#6b6061')
  p(l/2,3.082,.989,l,.209,2.024,'#dbd9da')
  door(p,l/2,.34,.324)
 })
 span('w27527988',7,5,(l,h,p)=>{
  p(l/2,h*.5,.094,l,h,.214,terracotta)
  p(l/2,h-2.583,.214,l,.761,.174,cream)
  for(const x of [l*.362,l*.448,l*.508])p(x,h*.52,.21,.197,h*.937,.195,cream)
  for(let n=0;n<15;n++){
   windowBay(p,l*.853,1.863+n*3.099,1.677,1.746,.253,white)
   windowBay(p,l*.931,1.863+n*3.099,1.421,1.746,.253,white)
  }
 })
}

function ozon(span:Span){
 span('w95528228',8,7,(l,h,p,label)=>{
  const rock='#999993'
  p(l/2,3.557,.067,l,8.185,.253,rock)
  for(let i=0;i<14;i++)p(l/2,.132+.536*i,.206,l,.021,.037,'#666a68')
  for(let i=1;i<27;i++)p(i*l/27,4.134,.206,.021,6.374,.04,'#757775')
  for(const x of [5.313,8.693,14.547,17.365,19.931,26.341,29.21]){
   windowBay(p,x,2.927,1.691,1.698,.319,white,3)
   for(let k=-5;k<=5;k++)p(x+k*.138,2.914,.441,.018,1.582,.026,white)
   windowBay(p,x,6.429,1.673,1.637,.32,white)
  }
  for(const x of [5.127,16.863,17.742,18.62])ac(p,x,4.198,.541)
  const center=11.574
  door(p,center,1.597,.372)
  stoop(p,center,1.59,.19,2.663,5)
  p(8.394,4.503,.404,2.912,.567,.263,'#514f66')
  label(8.394,4.503,.547,2.905,.56,'OZON','#514f66','#fafbff')
  label(14.631,4.449,.452,2.896,.477,'Продукты','#a5a571',white)
  p(22.788,2.794,.521,3.698,2.946,.855,'#27242d')
  stoop(p,22.788,1.246,.678,3.461,7)
  for(let i=1;i<17;i++){
   const y=1.346+i*(h-1.697)/17
   for(const [x,w] of [[4.593,5.639],[17.461,4.622],[23.254,6.843],[29.083,3.177]]){
    p(x,y+.44,.659,w,.915,1.378,'#ba7952')
    p(x,y+.039,.693,w+.155,.189,1.49,white)
    windowBay(p,x,y+1.9,w,1.97,1.397,white,Math.round(w/1.133))
    for(const s of [-1,1])p(x+s*w*.496,y+1.93,.715,.079,1.986,1.362,glass)
   }
   p(center,y+.47,.443,2.54,.906,.951,white)
   windowBay(p,center,y+1.912,2.496,1.983,.978,white,3)
   if(i%4===2)ac(p,16.041,y+.427,1.581)
  }
 })
}

export const tukh:Street={
 facades:{
  r3218195:{style:'hospital',colors:['#dedbd1']},
  w105574265:{style:'service',colors:['#ba9877']},
  w238737962:{style:'hospital',colors:['#dbaf68']},
  w27528595:{style:'hospital',colors:['#e4e5df']},
  w130688284:{style:'russet',colors:[terracotta]},
  w27527988:{style:'russet',colors:[terracotta]},
  r1759213:{style:'river',colors:['#af6746']},
  r6286738:{style:'ivory',colors:['#b3b4b9','#a5b071','#d46e5a']},
  w27539889:{style:'hospital',colors:['#e3e1d9']},
  w27539926:{style:'hospital',colors:['#deded9']},
  w95528228:{style:'apricot',colors:['#c38963']}
 },
 trees:[
  [418.9,-1302.9,16.5,5.2],[424.6,-1311,13.8,4.2],[432.5,-1292.9,14.1,4.7],
  [439.7,-1303.4,11.5,3.8],[458.9,-1281.1,14.1,4.1],[468.6,-1267,16.8,5.3],
  [471.3,-1260.6,13.8,4.3],[521.8,-1268.2,13.8,3.7],[524.1,-1275.8,14.6,4.2],
  [544.5,-1245.9,6.2,2.6],[540.8,-1233.4,6.6,2.4],[539.1,-1228.1,5.4,2.2],
  [481.9,-1171.9,7.8,2.5],[488.1,-1170.8,6.1,1.9],[504.8,-1165,9.3,2.6],
  [511.2,-1150.2,9.1,2.4],[531,-1146.1,6.1,2],[554,-1137.6,6.1,1.9],
  [576.8,-1132.2,6.9,2.1],[595.3,-1127.4,5.7,1.7],
  [352.4,-1149.3,3.7,1.41],[353.9,-1152.5,3.2,1.279],
  [12.3,-1263.9,12.5,4.1],[22.4,-1276.7,13.1,4.7],[38.4,-1289.4,12.1,3.8],
  [55.7,-1286.4,15.1,4.5],[72.1,-1282.5,12.7,3.7],[86.8,-1279.2,13.1,4.4]
 ],
 detail({span}){shopping(span);mosaic(span);clinic(span);homes(span);ozon(span)}
}
