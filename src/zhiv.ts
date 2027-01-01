import type {Street} from './street-kit.ts'
type Span=Parameters<NonNullable<Street['detail']>>[0]['span']
type Put=Parameters<Parameters<Span>[3]>[2]
type Sign=Parameters<Parameters<Span>[3]>[3]
const white='#f6f2e7',glass='glass',iron='#383d42',silver='#b8bab8'

function glazing(p:Put,x:number,y:number,d:number,w:number,h:number,frame:string,n:number){
 p(x,y,d,w,h,.182,frame)
 p(x,y,d+.115,w-.149,h-.146,.091,glass)
 for(let j=1;j<n;j++)p(x-w*.5+w*j/n,y,d+.184,.067,h,.103,frame)
 p(x,y-h*.5,d+.093,w+.06,.129,.287,frame)
}
function porch(p:Put,x:number,y:number,w:number,n:number,frame:string){
 p(x,y-.624,.781,w,1.24,1.572,'#827e78')
 for(let j=0;j<n;j++){
  p(x,y-.086-j*.156,1.704+j*.311,w,.204,.32,'#a5a29d')
  p(x,y-.034-j*.156,1.864+j*.311,w,.047,.019,'#c4c0b6')
 }
 for(const u of [x-w*.5+.056,x+w*.5-.056]){
  for(let j=0;j<n;j++){
   if(j%2===0||j===n-1)p(u,y+.454-j*.156,1.696+j*.31,.051,.997,.056,frame)
   p(u,y+.949-j*.156,1.686+j*.31,.059,.122,.322,frame)
  }
  p(u,y+.48,.379,.056,.963,.054,frame)
  p(u,y+.953,.985,.059,.053,1.381,frame)
 }
}
function bay(p:Put,u:number,y:number,w:number,h:number,d:number,c:string,frame:string){
 p(u,y+.476,d*.5,w,.976,d,c)
 p(u,y+.026,d*.5,w+.136,.123,d+.134,silver)
 glazing(p,u,y+.938+(h-.95)*.5,d-.059,w,h-.954,frame,Math.max(2,Math.round(w/.76)))
 for(const x of [u-w/2,u+w/2])p(x,y+h*.5,d*.5,.084,h,d,frame)
 p(u,y+h,d*.5,w+.116,.077,d+.189,frame)
}


// Центральный вход и витрины заведений. Высота порога задаётся от отметки
// центра здания, поскольку тротуар вдоль дома 24 заметно поднимается.
function entry(p:Put,x:number,y:number,d:number,w:number,h:number,c:string){
 const bw=w/2
 p(x,y+h*.5,d,w,h,.182,c)
 for(const s of [-1,1]){
  p(x+s*bw/2,y+h*.5,d+.086,bw-.138,h-.186,.066,glass)
  p(x+s*bw/2,y+h*.153,d+.137,bw-.087,h*.084,.063,c)
  p(x+s*.137,y+h*.448,d+.235,.039,.433,.05,silver)
  for(const dy of [-.194,.194])p(x+s*.137,y+h*.448+dy,d+.181,.041,.049,.117,silver)
 }
}
function windowRow(p:Put,left:number,right:number,y:number,top:number,d:number,c:string,n:number){
 const pitch=(right-left)/n
 for(let j=0;j<n;j++){
  const x=left+pitch*(j+.5)
  glazing(p,x,(y+top)/2,d,pitch,top-y,c,1)
  p(x,top-.419,d+.187,pitch,.065,.084,c)
 }
}
function board(p:Put,label:Sign,x:number,y:number,d:number,w:number,h:number,text:string,bg:string,fg=white){
 p(x,y,d,w,h,.135,bg)
 label(x,y,d+.074,w,h,text,bg,fg)
}
function ac(p:Put,x:number,y:number,d:number){
 p(x,y,d,.867,.514,.357,'#e1e0d9')
 p(x-.119,y,d+.181,.422,.393,.035,'#626866')
 for(let j=-3;j<=3;j++)p(x-.119,y+.05*j,d+.21,.409,.011,.016,silver)
 for(const s of [-1,1])p(x+s*.29,y-.279,d-.054,.042,.048,.482,iron)
}
function openRail(p:Put,x:number,y:number,w:number,d:number,c:string){
 p(x,y,d*.5,w,.134,d+.017,'#ccc6bf')
 for(const t of [.149,1.027])p(x,y+t,d,w,.066,.066,c)
 for(const s of [-1,1]){
  p(x+s*w*.49,y+1.028,d*.5,.066,.066,d,c)
  p(x+s*w*.49,y+.55,d*.493,.07,.973,.064,c)
 }
 const n=Math.ceil(w/.128)
 for(let j=0;j<=n;j++)p(x+w*(j/n-.5),y+.533,d,.026,.99,.028,c)
}

function flats(p:Put,length:number,height:number,columns:number[],levels:number,first:number,wall:string,balcony:string,trim:string){
 const step=(height-first-.209)/(levels-1)
 p(length/2,height-.131,.11,length,.189,.269,trim)
 for(const x of columns){
  for(let k=1;k<levels;k++){
   const y=first+step*(k-1)
   const screen=(Math.trunc(3*x)+3*k)%13
   const frame=screen%4===0?iron:white
   const width=Math.min(3.13,length*.108)
   if(screen===4||screen===8){
    openRail(p,x,y,width,1.041,trim)
    glazing(p,x,y+1.081,.093,width*.7,2.069,frame,3)
   }else bay(p,x,y,width,step-.029,1.048,screen===3?wall:balcony,frame)
  }
 }
}
function tower(span:Span,id:string,plinth:string,main:string,balcony:string,frame:string){
 span(id,0,3,(l,h,p)=>{
  p(l*.5,.124,.047,l,1.179,.134,plinth)
  flats(p,l,h,[l*.321,l*.679],12,3.479,main,balcony,frame)
  const x=l*.5
  p(x,1.667,.101,4.591,2.984,.245,main)
  p(x,3.057,.961,4.982,.219,2.189,frame)
  p(x,3.201,1.919,5.097,.131,.219,silver)
  for(const s of [-1,1])p(x+s*2.215,1.607,1.738,.106,2.911,.116,frame)
  entry(p,x,.478,.359,2.064,2.417,frame)
  porch(p,x,.486,4.328,2,frame)
 })
}


// Медцентр. Сектора следуют реальному плану скругления. Карниз и
// ограждение продолжаются над стыками панелей, витражи стоят в откосах.
function medical(span:Span){
 const red='#d92626',gold='#e9a62a',black='#26282b'
 const upper=['#d6d8d6','#dfe0df','#d9dddb','#e3e3df']
 const marble=['#a6a6a3','#969a9c','#a1a3a5','#b0b1af','#a8a9aa']
 for(let k=0;k<14;k++)span('w66860779',k,(k+13)%14,(l,height,p,label)=>{
  const h=height+2.178,mid=l*.5
  p(mid,(h-.531)*.5,.092,l+.069,h+.571,.23,'#686c71')
  const n=Math.max(1,Math.round(l/1.12))
  const pitch=l/n
  for(let j=0;j<n;j++){
   const u=(j+.5)*pitch
   for(let r=0;r<5;r++)p(u,.164+r*.621,.241,pitch-.013,.61,.081,marble[(k*3+r*4+j*7)%marble.length])
   for(let r=0;r<7;r++)p(u,3.428+r*.787,.246,pitch-.014,.772,.084,upper[(k+j*3+r)%4])
  }
  // Два уровня остекления. Над верхними окнами — глухой аттик.
  const window=(x:number,w:number,panes=3)=>{
   for(const y of [1.441,4.455]){
    const hh=y<3?1.554:1.457
    p(x,y,.293,w+.2,hh+.179,.125,iron)
    glazing(p,x,y,.321,w,hh,white,panes)
    p(x,y+.394,.484,w,.071,.066,white)
    p(x,y-hh*.5-.087,.416,w+.202,.104,.328,'#b9bab7')
    for(const side of [-1,1])p(x+side*(w/2+.047),y,.396,.064,hh+.17,.228,white)
   }
  }
  if(k===2){
   window(l*.246,1.206,2)
   window(l*.739,1.206,2)
   board(p,label,l*.237,3.014,.394,1.945,.374,'ЖИВОПИСНАЯ  14','#1f4e92')
  }else if(k===7)window(mid,.772,1)
  else if([0,12,9].includes(k))window(mid,Math.min(1.907,l-.191))
  else if(k===3||k===4)for(const u of [.19,.5,.813])window(u*l,1.941)
  p(mid,-.153,.264,l+.121,.716,.152,'#4d5155')
  p(mid,3.017,.291,l+.107,.064,.078,'#b2b5b6')
  p(mid,6.276,.384,l+.219,.146,.426,'#4b5055')
  p(mid,h-.061,.489,l+.308,.246,.883,black)
  p(mid,h+.088,.521,l+.32,.074,.992,'#5b6268')
  for(const y of [.251,.556,.857])p(mid,h+y,.243,l+.129,.033,.044,black)
  const bars=Math.ceil(l/.851)
  for(let j=0;j<=bars;j++)p(j*l/bars,h+.472,.244,.045,.841,.043,black)
  if(k===0){
   const c='#d0d1ce'
   p(mid,2.965,.362,3.042,1.17,.126,c)
   label(mid,3.259,.434,2.981,.548,'МЕДИЦИНСКИЙ',c,red)
   label(mid,2.692,.434,2.063,.534,'ЦЕНТР',c,red)
  }
  if(k===13){
   // Латунный диск с ободком и накладным красным крестом.
   for(let i=-16;i<=16;i++){
    const r=Math.sqrt(1-(i/16.5)**2)
    p(mid+i*.041,2.998,.39,.0415,1.354*r,.154,gold)
   }
   for(let i=0;i<36;i++){
    const a=i*Math.PI/18
    p(mid+.624*Math.sin(a),2.998+.624*Math.cos(a),.474,.115,.033,.042,'#fff2a9',-a)
   }
   p(mid,2.991,.504,.921,.293,.104,red)
   p(mid,2.991,.502,.287,.929,.102,red)
  }
  if(k===12)board(p,label,mid,2.974,.397,2.971,.693,'Диагностика','#d4d5d1','#e2431c')
  // Белая ограда по внешней дуге, с двумя диагоналями в каждом пролёте.
  if([2,1,0,13,12,11,10,9,8].includes(k)){
   const radius=2.586
   // Выносы торцов до пересечения смежных секций на расстоянии 2,586 м.
   const offsets=[.318,-.852,.04,0,0,0,0,.149,.318,.444,.361,.404,.325,.555]
   const a=offsets[k],b=offsets[(k+13)%14]
   const count=k===2?3:2
   const step=(l+a+b)/count
   const base=-.356
   for(let i=0;i<count;i++){
    const u=-a+step*(i+.5)
    for(const y of [.13,.714])p(u,base+y,radius,step,.057,.062,white)
    p(u-step*.5,base+.368,radius,.07,.876,.072,white)
    for(const s of [-1,1])p(u,base+.423,radius+s*.016,Math.hypot(step,.551),.042,.047,white,s*Math.atan2(.551,step))
   }
  }
 })
}
function restaurant(span:Span){
 const pine='#204c3b',green='#285d4c',oak='#694633',copper='#80553a',lace='#1f2524'
 // Зелёный фронтон над верандой. Скатам даны отдельные коньки и торцевые доски.
 span('w37974245',2,1,(l,h,p,label)=>{
  p(l*.5,.124,.143,l,1.622,.318,oak)
  for(let j=0;j<5;j++)p(l*.5,-.4+j*.284,.33,l,.016,.048,copper)
  p(l*.5,2.227,.063,l,2.92,.149,pine)
  windowRow(p,.18,l-.18,.82,2.73,.178,green,10)
  p(l*.5,h-.251,1.563,l+.387,.678,3.368,pine)
  p(l*.5,h+.094,1.61,l+.62,.099,3.434,green)
  p(l*.5,.636,1.403,l,.357,2.977,oak)
  p(l*.5,.418,2.786,l,1.928,.198,'#5a3525')
  for(let i=0;i<84;i++)p((i+.5)*l/84,.27,2.91,l/84-.027,1.808,.075,i%3===0?oak:copper)
  for(let i=0;i<7;i++)p(.19+(l-.38)*i/6,1.777,2.653,.144,2.579,.166,pine)
  for(const y of [1.23,1.793])p(l*.5,y,2.997,l,.053,.061,lace)
  for(let i=0;i<=79;i++)p(l*i/79,1.514,2.979,.028,.591,.039,lace)
  for(let i=0;i<6;i++){
   const u=.19+(l-.38)*(i+.5)/6
   p(u,1.69,3.07,2.235,.265,.383,oak)
   for(let j=0;j<11;j++){
    const x=u+(j-5)*.194,y=1.864+.068*Math.cos(3*j+i)
    p(x,y,3.1,.234,.244,.174,j%2?'#406334':'#62773d',.56*Math.cos(i+j))
    p(x,y+.061,3.202,.126,.141,.119,['#d24b55','#faf3e4','#f6b4c5','#9d2845'][(i+j)%4],j*.78)
   }
  }
  const x=l*.544,width=8.861,rise=2.188,angle=Math.atan2(rise,width/2)
  for(let j=0;j<36;j++){
   const dy=rise/36
   p(x,h+.136+dy*(j+.5),3.001,width*(1-j/36),dy+.003,.332,pine)
  }
  for(const s of [-1,1]){
   const length=Math.hypot(width*.5,rise)+.344
   p(x+s*width/4,h+.153+rise*.5,1.469,length,.209,3.845,green,-s*angle)
   p(x+s*width/4,h+.124+rise*.5,3.403,length,.11,.125,'#c1a97a',-s*angle)
  }
  board(p,label,x,h+.833,3.258,3.649,1.037,'Чеми',pine,'#fff7dd')
  board(p,label,x,h-.198,3.262,5.569,.587,'Грузинский ресторан',pine,white)
 })
 span('w37974245',1,0,(l,h,p)=>{
  p(l*.5,.248,.123,l,1.882,.284,oak)
  windowRow(p,0,l,.938,h-.212,.194,pine,7)
  p(l*.5,h-.111,.3,l,.557,.634,pine)
  for(const d of [.994,2.733])p(-d,1.741,.077,.103,2.621,.118,green)
  p(-1.432,.291,.137,2.96,1.971,.14,copper)
  p(-1.432,1.786,.082,2.96,.065,.064,lace)
 })
}


function shops(span:Span){
 // Северный край находится на 1,33 м ниже южного. Подиум идёт
 // горизонтально, крайняя лестница опускается к отметке тротуара.
 const wine='#80382d',red='#bd292a',brick='#c29b67'
 span('w27541219',1,0,(l,h,p,label)=>{
  const grade=(x:number)=>-1.071+x*.0211-.000046*x*x
  const first=3.658,threshold=.711
  p(l*.5,-.241,.182,l,2.133,.416,wine)
  for(let j=0;j<12;j++){
   const w=l/12,x=w*(j+.5)
   p(x,-.276,.407,w-.059,1.919,.039,j%3?'#8d3930':'#743429')
   p(x,threshold+.034,.511,w,.112,.446,'#aaa199')
  }
  p(l*.5,2.132,.093,l,3.047,.214,'#3a3330')
  windowRow(p,0,l,.81,2.986,.331,white,46)
  for(let i=0;i<11;i++)p(l*i/10,2.021,.513,.226,2.645,.28,'#ab7855')
  p(l*.5,3.282,.37,l,.761,.669,wine)
  p(l*.5,3.737,.456,l+.347,.153,1.012,'#d5d1bf')
  p(l*.5,3.827,.946,l+.462,.076,.212,'#735c4d')
  // Неясные надписи под листвой оставлены без текста.
  p(8.182,3.221,.74,12.361,.752,.136,red)
  board(p,label,21.066,3.251,.809,4.325,.712,'ВИП ТАБАК','#144b94')
  board(p,label,29.192,3.233,.804,7.996,.804,'ЕРМОЛИНО','#c71c29')
  const pharmacy=(x:number)=>{
   p(x,3.222,.763,1.372,1.024,.169,'#285b42')
   p(x,3.222,.894,1.093,.349,.148,'#32d561')
   p(x,3.222,.893,.353,.983,.147,'#32d561')
   p(x,3.222,.972,.893,.109,.022,'#a9ffab')
   p(x,3.222,.971,.119,.748,.023,'#a9ffab')
  }
  pharmacy(39.119)
  pharmacy(55.762)
  for(const x of [7.061,20.772,28.725,39.247,56.615]){
   entry(p,x,threshold,.596,2.27,2.263,white)
   p(x,2.972,.996,2.864,.113,2.012,'#9f765b')
   if(x<32){
    const steps=Math.max(3,Math.ceil((threshold-grade(x))/.167))
    porch(p,x,threshold,3.17,steps,'#645750')
    p(x,threshold-.061,.824,3.147,.073,1.527,'#d6b25c')
   }
  }
  // Выступающая площадка и широкие ступени с жёлтой кромкой.
  const gold='#eabd47'
  p(48.007,threshold-.803,1.149,22.336,1.578,2.31,'#827063')
  p(48.007,threshold-.053,1.162,22.426,.108,2.43,'#c0b398')
  for(let i=0;i<7;i++){
   const y=threshold-.087-i*.148,d=2.509+i*.308
   p(48.007,y,d,22.44,.178,.331,'#a2917e')
   p(48.007,y+.033,d+.155,22.456,.122,.043,gold)
   p(48.007,y+.093,d+.104,22.445,.021,.131,gold)
  }
  for(const x of [36.823,43.75,52.286,59.174]){
   for(const d of [1.014,2.145])p(x,threshold+.484,d,.054,.991,.062,silver)
   p(x,threshold+.971,1.623,.059,.066,1.362,silver)
   for(let j=0;j<=6;j++)p(x,threshold+.382-.148*j,2.481+.308*j,.062,.969,.063,silver)
   for(const y of [.491,.893])p(x,threshold+y-.451,3.367,2.322,.066,.069,silver,Math.atan2(.148,.308),Math.PI/2)
  }
  flats(p,l,h,[3.777,11.335,18.923,26.218,34.077,41.669,49.192,56.741,64.384,71.954],9,first,brick,wine,white)
  const pitch=(h-first-.209)/8
  for(let j=0;j<8;j++){
   const y=first+j*pitch
   for(const x of [3.777,11.335,18.923,26.218,34.077,41.669,49.192,56.741,64.384,71.954]){
    p(x,y+.493,1.12,3.144,.809,.047,wine)
    p(x,y+.922,1.119,3.214,.053,.063,white)
   }
   if(j%2===1)ac(p,7.049+j*6.123,y+.626,.278)
  }
 })
}
function residential(span:Span){
 const panels='#d8dad7',brown='#7b5b49',pipe='#efc12f'
 tower(span,'w32203095',brown,panels,white,white)
 span('w32203095',0,3,(l,h,p)=>{
  for(const y of [.443,.702,.961])p(l*.5,y,.209,l,.218,.215,brown)
  // П-образная газовая труба, проходящая над проёмом.
  for(const x of [l*.229,l*.771]){
   p(x,1.731,.527,.099,3.572,.103,pipe)
   for(const y of [.664,2.598])p(x,y,.334,.124,.115,.436,iron)
  }
  p(l*.5,3.513,.522,l*.542+.099,.095,.117,pipe)
  const pitch=(h-3.688)/11
  for(const x of [l*.321,l*.679]){
   for(let k=0;k<11;k++){
    const base=3.479+pitch*k
    p(x,base+.473,1.116,2.997,.886,.113,'#d4d5cd')
    for(let j=-9;j<=9;j++)p(x+j*.149,base+.48,1.192,.034,.843,.054,white)
   }
  }
 })
 span('w32203096',0,3,(l,_h,p)=>{
  for(const left of [0,l*.58]){
   const len=l*.42
   p(left+len*.5,1.497,.079,len,3.366,.237,'#786d62')
   for(let j=0;j<4;j++)glazing(p,left+(j+.5)*len*.25,1.836,.21,1.574,1.676,white,2)
  }
 })
 span('w37943626',1,0,(l,h,p)=>{
  p(l/2,.059,.089,l,1.212,.243,'#753d36')
  p(l/2,.669,.146,l,.132,.209,'#ddd9cc')
  p(l/2,h-.195,.111,l,.314,.352,'#e4dbbf')
  for(let i=1;i<5;i++)p(l*.2*i,h*.5,.078,.082,h-.255,.091,'#d5aa60')
 })
 span('w27541220',1,0,(l,h,p)=>{
  p(l/2,.069,.101,l,1.241,.239,'#938275')
  p(l/2,.649,.175,l,.186,.239,'#f2e5c5')
  p(l/2,h-.424,.118,l,.591,.329,'#eee1be')
  flats(p,l,h,[4.391,14.411,23.814,33.461,42.322,52.024,61.54,71.077],5,3.227,'#e9d4a0','#f1ede3',white)
 })
}
export const zhiv:Street={
 facades:{
  w66860779:{style:'limestone',colors:['#cacbca']},
  w37974245:{style:'service',colors:['#234f3e']},
  w27541219:{style:'russet',colors:['#ca9f68']},
  w32203095:{style:'hospital',colors:['#d8dad7']},
  w37943626:{style:'hospital',colors:['#e7bd6b']},
  w32203096:{style:'hospital',colors:['#cdc9be']},
  w27541220:{style:'hospital',colors:['#e4bb67']}
 },
 trees:[
  [-690,-1701,13,3.6],[-686.5,-1693,10.9,3.1],[-690.9,-1686.8,14.7,4.2],
  [-687.6,-1680.8,12.1,3.4],[-689.2,-1669.8,14.1,4.1],[-686.8,-1663.6,10.4,3.1],
  [-689.6,-1657.6,12.9,3.9],[-691.7,-1652.8,14.2,4.5],[-687.1,-1647.8,11.4,3.3],
  [-690.4,-1639.8,13.8,4],[-687.6,-1633.7,14.7,3.5],[-691.6,-1628.7,12.3,3.4],
  [-723,-1675.7,14,3.7],[-726.5,-1669.8,10.1,3.2],[-722.6,-1664,12.4,3.7],
  [-725,-1653,14,3.9],[-722,-1645,13.1,3.8],[-729,-1639.3,10.2,3.2],
  [-694.2,-1575,14.1,4.1],[-691.7,-1569,12.1,3.7],[-694.4,-1563.7,11.7,3.4],
  [-693.6,-1559.1,15.1,4.7],[-692.7,-1552.9,12.7,3.3],[-694.8,-1548.8,13.9,3.6],
  [-692.9,-1541.1,12,3.6],[-694.2,-1535.9,14.7,4.3],[-692.8,-1530,11.5,3.1],
  [-695.8,-1525,14.4,3.7],[-692.9,-1519.4,15.3,4.1],[-694.5,-1514.3,10.4,3.3],
  [-693.5,-1508.2,14,4.4],[-696.4,-1502.1,12.4,3.8],
  [-725.9,-1558.3,13.3,4.6],[-729.2,-1553,11.2,3],[-726.2,-1548.9,16.1,4],
  [-722.4,-1541.9,10.4,3.1],[-728.41,-1535.09,13.8,4.3],[-728.2,-1529.22,12.5,3.3],
  [-728.7,-1525.9,16.4,4.8],[-673.8,-1492,16.5,3.8],[-675.5,-1486.7,12.9,3.3],
  [-674.1,-1478,14.6,4.1],[-676.9,-1470.3,13.4,3.5],[-675.3,-1466,13.7,3.1],
  [-674.6,-1458.8,15.6,4.3],[-677.1,-1452.8,14.3,3.9],[-675.3,-1441,14.1,3.5],
  [-676.3,-1432,13.3,4],[-673.7,-1424.6,16.1,3.7],[-675.2,-1419.2,12.4,3.4]
 ],
 detail({span,box}){
  medical(span)
  restaurant(span)
  shops(span)
  residential(span)
  box(-681.6,-1451.2,3.672,.102,7.409,.102,0,'#545c5f')
  box(-682.184,-1451.2,7.392,1.263,.076,.078,0,'#626665',-.23)
  box(-683.173,-1451.2,7.546,.839,.135,.281,0,iron)
  box(-683.173,-1451.2,7.468,.674,.052,.233,0,white)
 }
}
