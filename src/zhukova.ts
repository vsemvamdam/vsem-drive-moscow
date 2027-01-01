import type {Street} from './street-kit.ts'

type Tools=Parameters<NonNullable<Street['detail']>>[0]
type Draw=Parameters<Tools['span']>[3]
type Put=Parameters<Draw>[2]
type Label=Parameters<Draw>[3]
type Ad=[string,string,string?]
const white='#f3f1eb', dark='#242a2c', gold='#c2a44f', frame='#abaca9', green='#459039'
const beige='#d4bd94',teal='#42695f', pewter='#797d81',stone='#797470'
const red='#b22429', navy='#293f77'

function grid(p:Put,x:number,w:number,lo:number,hi:number,n:number,rows:number,c:string,d=.38){
 const h=hi-lo,y=(lo+hi)/2
 p(x,y,d,w,h,.095,'glass')
 for(let i=0;i<=n;i++)p(x-w/2+i*w/n,y,d+.067,.055,h,.076,c)
 for(let i=0;i<=rows;i++)p(x,lo+h*i/rows,d+.077,w,.071,.082,c)
}
function sign(p:Put,l:Label,x:number,y:number,w:number,h:number,[t,c,f=white]:Ad,d=.69){
 p(x,y,d,w,h,.135,c)
 l(x,y,d+.075,w,h,t,c,f)
}
function directory(p:Put,l:Label,x:number,w:number,lo:number,hi:number,ads:Ad[]){
 const step=(hi-lo)/ads.length
 ads.forEach((ad,i)=>sign(p,l,x,hi-step*(i+.5),w,step-.03,ad,.58))
}
function door(p:Put,x:number,y:number,w:number,c:string,d=.57){
 const h=2.21
 p(x,y+h/2,d,w,h,.16,c)
 p(x,y+h/2,d+.09,w-.205,h-.22,.045,'glass')
 p(x,y+h/2,d+.12,.076,h-.1,.055,c)
 for(const s of [-1,1])p(x+s*.14,y+1.1,d+.19,.035,.56,.05,'#d6d2c7')
 p(x,y+.09,d+.21,w,.13,.4,pewter)
}
function steps(p:Put,x:number,w:number,y:number,n:number,start=.73){
 for(let i=0;i<n;i++){
  const d=start+.34*(n-i)
  p(x,y-.16*(n-i)-.48,d/2,w,1,d,stone)
  p(x,y-.16*(n-i)+.014,d,w,.032,.045,'#dfba54')
 }
 for(const s of [-1,1]){
  const u=x+s*(w/2-.12)
  for(const i of [0,n*.5,n])p(u,y-.16*i+.43,start+.34*i,.047,.94,.047,frame)
  for(const a of [.43,.89])p(u,y-.08*n+a,start+.17*n,.378*n,.048,.048,frame,Math.atan(.16/.34),Math.PI/2)
 }
}
function disc(p:Put,x:number,y:number,r:number,d:number,c:string){
 for(let i=0;i<10;i++){
  const u=(i-4.5)*r/5
  p(x,y+u,d,Math.sqrt(r*r-u*u)*2,r*.201,.053,c)
 }
}
const market23:Draw=(w,h,p,l)=>{
 const amber='#c79b17',brown='#625042'
 p(w/2,3.58,.118,w+.03,8.14,.32,amber)
 p(w/2,.19,.249,w,1.47,.22,stone)
 p(w/2,4.32,.316,w-10,6.82,.12,brown)
 grid(p,w/2,w-11,1.01,7.39,24,5,'#787063',.397)
 for(const x of [4.1,w-4.1]){
  disc(p,x,5.33,.717,.385,brown)
  disc(p,x,5.33,.631,.45,'#daddd8')
  p(x,8.18,.23,.12,1.38,.15,pewter)
  p(x+.14,8.38,.22,.14,.91,.125,dark)
 }
 p(w/2,7.57,.4,w,.19,.33,'#625956')
 p(w/2,7.16,.36,w-10.5,.06,.17,stone)
 sign(p,l,2.66,7.04,5.18,.62,['ТОРГОВЫЙ ЦЕНТР',dark,'#eec646'])
 sign(p,l,2.68,6.39,4.26,.56,["R O S T I C’S",amber,'#9b1821'])
 sign(p,l,w-2.5,7.04,4.91,.68,['Чижик',amber,dark])
 sign(p,l,w-1.65,3.26,2.85,.48,['ПР-Т МАРШАЛА ЖУКОВА   23',navy])
 sign(p,l,3.23,3.22,3.5,.49,['ВХОД НА 2 ЭТАЖ',dark])
 sign(p,l,3.23,2.8,3.5,.35,['ТКАНИ   ОДЕЖДА   ОБУВЬ',dark])
 door(p,3.23,.49,1.79,dark)
 door(p,w-2.33,.49,1.91,'#1c8b8a')
 steps(p,3.23,4.4,.51,5)
 steps(p,w-2.33,4.52,.53,4)
 steps(p,24.19,16.6,.61,5)
 door(p,20.95,.59,2.06,dark)
 door(p,27.3,.59,2.09,red)
 p(24,3.28,.511,3.06,6.53,.105,amber)
 directory(p,l,24,3.06,1.98,7.19,[
  ['ЕРМОЛИНО','#ac272e'],['ЛИГА  ЛОМБАРД','#842428'],['ФЕРМЕР','#4b2e22'],
  ['Я Маркет',dark,'#efce39'],['МАНИКЮР  СТРИЖКИ','#493829'],['САМСА KG',navy,'#ffd890'],
  ['ДОМ БЫТА',navy],['АПТЕКА ВИТА',red],['НОВОЕ ВРЕМЯ','#7c2025'],
  ['ПИВНОЙ ДВОРИК','#554116','#fbdf36'],["ROSTIC’S",'#5c4834'],['ЛОМБАРД',amber,'#900d12']])
 for(const x of [9,14]){
  for(const s of [-1,1])p(x+s*.97,.05,3.38,.12,.66,.53,dark)
  for(let j=0;j<5;j++){
   p(x,.39,3.19+j*.104,2.54,.067,.091,'#824838')
   p(x,.48+j*.081,3.13,2.54,.068,.07,'#884939')
  }
 }
 for(const x of [11.51,34])p(x,.18,3.24,.49,.83,.49,'#414647')
}
const pavilion52:Draw=(w,h,p,l)=>{
 const pale='#cabb8c',jade='#7fa878',slab='#898880'
 p(w/2,3.4,.128,w,8.5,.361,pale)
 p(w/2,.11,.277,w,1.65,.173,slab)
 for(let i=0;i<=21;i++)p(i*w/21,.15,.37,.031,1.35,.053,stone)
 grid(p,w/2,w-9,.836,7.41,48,4,gold)
 for(let i=-14;i<14;i++){
  const u=(i+.5)*1.18,s=.012
  p(w*.5+u,2.98+s*u*u,.52,1.18*Math.hypot(1,2*u*s)+.02,.063,.057,gold,Math.atan(2*u*s))
 }
 p(w/2,7.89,.281,w,.91,.53,pale)
 for(let i=0;i<50;i++)p(.4+i*(w-.8)/49,7.87,.56,.022,.85,.023,stone)
 for(const x of [7.15,w-7.15]){
  grid(p,x,5.49,-.31,2.44,6,1,gold,.52)
  door(p,x,.01,1.89,gold,.67)
  p(x,2.71,1.08,5.91,.59,1.71,'#e2d5b4')
  p(x,.06,.97,5.9,.21,1.56,stone)
  p(x,.01,1.88,6.33,.19,.41,frame)
  p(x+(x<20?3.3:-3.3),.31,1.63,.38,.84,.41,'#19523f')
 }
 for(const x of [2.28,w-2.28]){
  p(x,4.21,.387,4.62,6.55,.164,dark)
  for(const s of [-1,1])p(x+s*2.17,3.84,.43,.28,7.2,.28,'#b7b6b3')
 }
 directory(p,l,2.28,4.1,.99,7.49,[['ВКУСВИЛЛ','#348475'],['ЛЕПНИНА   kale','#d58877'],['SOFIA',white,red],['vivart mebel',white,dark],['Лайт','#2498d2'],['АТЕЛЬЕ  •  OZON','#ce4a37']])
 directory(p,l,w-2.28,4.1,.99,7.49,[['АПТЕКА  Столички',white,green],['КАМИНЫ  ДЫМОХОДЫ',navy],['ATV-PARTS',white,dark],['ГлассЛайн',white,dark],['ПЛИТКА','#912537'],['torex   стальные двери',white,dark]])
 sign(p,l,13.11,7.86,9.1,.81,['ВКУСВИЛЛ  КАФЕ','#525453','#42ac64'])
 sign(p,l,22.29,7.86,9.2,.81,['ЦВЕТЫ  МОСЦВЕТОК',red])
 sign(p,l,31.48,7.86,9.1,.81,['АптекА  Столички',white,green])
 sign(p,l,40.51,7.86,8.8,.81,['ОБОИ    ◈    ПАРКЕТ','#38383a','#f4d278'])
 for(const x of [.27,w-.27])for(let j=0;j<4;j++)p(x,6.69-j*1.62,.64,.48,1.6,.04,j%2?pale:jade)
}
const dns27:Draw=(w,h,p,l)=>{
 const orange='#cf4027'
 p(w/2,3.55,.09,w,8.2,.42,white)
 p(w/2,2.22,.235,w,3.98,.182,'#c9c5bb')
 p(w/2,2.94,.29,w,1.14,.2,'#929ca6')
 p(w/2,3.86,.36,w+.16,.96,.248,orange)
 grid(p,w/2,w-8.35,4.44,7.22,32,2,'#879099')
 grid(p,w-12.11,14.3,.22,3.01,12,1,frame)
 p(w-12.11,2.49,.49,14.33,.077,.056,frame)
 for(let i=1;i<39;i++)p(i*w/39,2.21,.502,.017,4.28,.036,'#8f6f64')
 for(let j=0;j<12;j++)p(w-11.11+j*.2,5.91,.493,.045,2.51,.025,'#baaf96')
 sign(p,l,w-12,3.87,5.4,.78,['⑤ Пятёрочка',red])
 sign(p,l,w-2.13,5.96,3.61,1.13,['DNS',white,'#dc480d'])
 sign(p,l,w-2.13,5.21,3.61,.34,['ЦИФРОВАЯ ТЕХНИКА',white,'#dc480d'])
 sign(p,l,w-11,7.15,8.37,.62,['ЧАЙХАНА','#272821'])
 p(w-2.3,1.68,.47,4.76,3.24,.33,green)
 door(p,w-2.63,.18,1.84,white,.803)
 p(w-2.3,2.78,1.57,5.16,.87,2.57,green)
 for(const x of [w-.21,w-4.68])p(x,1.18,2.72,.14,2.81,.14,green)
 door(p,1.91,.17,1.9,dark)
 sign(p,l,1.98,3.11,4.03,.7,['DNS',orange])
 p(w*.46,.015,1.56,w*.69,.17,1.83,'#596e31')
 p(21.6,1.86,6,.098,4.13,.098,pewter)
 p(21.6,2.24,6.1,.42,.98,.27,dark)
 disc(p,21.6,2.49,.147,6.257,'#ba2919')
 disc(p,21.6,2.01,.147,6.257,'#224238')
}
const center60:Draw=(w,h,p,l)=>{
 const royal='#1a43a1',acid='#4fba22'
 p(w/2,3.4,.09,w,8.34,.42,'#cdced0')
 p(w/2,7.41,.31,w,.21,.18,acid)
 grid(p,3.08,1.71,4.35,6.78,1,1,dark)
 for(let i=0;i<8;i++)p(2.23,3.75+i*.49,.309,4.4,.021,.04,pewter)
 for(let i=0;i<5;i++)l(1.18,4.31+i*.59,.38,.82,.61,'ИНХУК'[i],'#d7d6d6',royal)
 door(p,3.58,.07,1.81,acid)
 p(2.63,3.34,1.11,5.53,.92,1.88,royal)
 sign(p,l,2.63,3.34,5.5,.91,['КD   КУХОННЫЙ ДВОР',royal],2.077)
 steps(p,3.12,4.1,.07,3)
 grid(p,16.23,22.12,.41,7.61,13,2,dark)
 for(let j=0;j<=6;j++)p(16.23,.41+j*.56,.504,22.14,.044,.17,frame)
 p(16.23,4.16,.54,22.14,.26,.09,'#303743')
 sign(p,l,8.56,3.14,4.17,.64,['✚  АПТЕКИ ГОРЗДРАВ','#375d53'])
 sign(p,l,16.06,3.17,4.26,.91,['FiX price','#26394b'])
 sign(p,l,20.52,3.17,4.52,.79,['⑤  Пятёрочка','#484845'])
 sign(p,l,24.99,3.17,4.17,.69,['БЕТХОВЕН   ЗООМАГАЗИН','#872126'])
}
const sport42:Draw=(w,h,p,l)=>{
 p(w/2,3.49,.12,w,8.27,.31,'#cf9778')
 p(w/2,7.48,.35,w,.22,.41,'#c6997b')
 p(w*.57,1.3,.266,w*.86,3.77,.17,'#a4a6a9')
 for(let i=0;i<17;i++)p(6.18+i*2.1,1.3,.39,.026,3.57,.046,pewter)
 for(let i=0;i<5;i++)p(w*.57,.36+i*.68,.395,w*.856,.027,.055,pewter)
 for(const x of [4.05,w-3.6])for(let i=0;i<3;i++)for(let j=0;j<5;j++)p(x+i*.46,4.79+j*.42,.299,.372,.293,.066,'#47312c')
 grid(p,w*.5,w-11,3.62,6.97,22,1,'#513f38')
 p(w*.5,5.28,.52,5.47,3.28,.084,'#74312c')
 p(w*.56,3.18,.55,w*.88,.84,.67,'#414551')
 for(const x of [7.96,12.86,17.78]){
  grid(p,x,4.38,.39,2.72,4,2,'#7f868d',.57)
  disc(p,x,1.67,.59,.69,'#edaf1d');disc(p,x,1.67,.34,.758,navy)
  for(const s of [-1,1])p(x+s*.29,1.034,.706,.7,.176,.068,green,s*.48)
 }
 door(p,3.71,-.19,2.41,'#664835')
 sign(p,l,2.89,3.21,5.75,.96,['С У Д А Р Ь',navy],.913)
 sign(p,l,8.02,3.21,4.21,.87,['супер','#414551','#44c76c'],.913)
 sign(p,l,12.12,3.21,4,.87,['лента','#414551'],.913)
 sign(p,l,17.29,3.21,6.3,.87,['с доставкой','#414551','#44c76c'],.913)
 sign(p,l,29.35,5.54,8.93,1.23,['О Л И М П','#33383c'])
 for(let i=0;i<4;i++)p(25.87+i*2.29,4.05,.604,2.31,.47,.06,i%2?'#d85620':'#2a59a1',i%2?.23:-.23)
 door(p,w-1.59,-.23,1.31,'#8f939a')
}
function tower(span:Tools['span'],id:string,start:number){
 // Девять граней скруглённой части со стороны проспекта.
 for(let i=0;i<8;i++){
  const v=(start+i)%39
  span(id,(v+1)%39,v,(w,h,p)=>{
   const bay=i!==3&&i!==4
   p(w/2,30,.135,w+.035,48.1,.277,bay?'#59896e':beige)
   p(w/2,h+.45,.12,w+.031,.96,.282,'#467455')
   for(let floor=0;floor<16;floor++){
    const y=7.45+floor*2.91
    if(bay){
     p(w/2,y,.31,w+.02,1.79,.095,'glass')
     for(const u of [.03,w/2,w-.03])p(u,y,.39,.063,1.82,.059,'#234c40')
     p(w/2,y+.43,.379,w,.061,.066,teal)
     p(w/2,y-.94,.348,w+.061,.125,.13,teal)
     p(w/2,y-1.37,.33,.053,.79,.068,teal)
     if((i===2||i===6)&&floor%4===1){
      p(w/2,y-.47,.535,.75,.47,.41,'#c2c3bc')
      p(w/2,y-.47,.761,.38,.37,.046,'#666464')
     }
    }else{
     p(w/2,y,.31,1.29,1.56,.093,white)
     p(w/2,y,.389,1.15,1.43,.068,'glass')
     p(w/2,y,.429,.053,1.43,.077,white)
     p(w/2,y-.802,.423,1.45,.09,.254,frame)
    }
   }
  })
 }
}
function wave(p:Put,w:number){
 // Каркас козырька. Рёбра по обеим кромкам, связи и стекло между ними.
 const n=54,len=w/n
 for(let i=0;i<n;i++){
  const u=len*(i+.5),a=(i+.5)*Math.PI/9
  const dy=.385*Math.sin(Math.PI/9)*Math.sin(a)
  const y=7.18-.39*Math.cos(a)
  const r=Math.atan2(dy,len)
  const ww=Math.hypot(len,dy)+.018
  for(const d of [.55,1.81,3.18])p(u,y,d,ww,.094,.104,'#49474a',r)
  p(u,y-.05,1.85,ww,.056,2.65,'glass',r)
  if(i%2===0)p(u,y+.019,1.86,.083,.079,2.72,'#46484a')
 }
 for(let i=0;i<=3;i++){
  const u=.21+(w-.42)*i/3
  for(let k=0;k<4;k++)p(u,2.877,2.74,.557,8.18,.283,'#b6b5af',0,k*Math.PI/4)
  p(u,-.719,2.74,.68,.76,.67,stone)
 }
}
function wing38(left:boolean):Draw{
 return (w,h,p,l)=>{
  p(w/2,2.79,.146,w,8.31,.355,'#565454')
  grid(p,w/2,w-.05,-.39,6.62,Math.round(w/1.53),3,frame)
  p(w/2,2.64,.484,w,1.04,.36,'#999890')
  wave(p,w)
  const ads:Ad[]=left?[['ПЛИТКА',dark],['◆',dark,gold],['САНТЕХНИКА',dark]]:[
    ['КЛИНИКА ✚ АПТЕКА',white,'#198559'],['СТОМАТОЛОГИЯ   ИМПЛАНТОЛОГИЯ',white,'#aa2332'],['Шоколадница','#502d2b']]
  const step=w/4
  ads.forEach((ad,i)=>{
   const x=step*(i+(left?.5:1.5))
   door(p,x,-.45,1.97,frame)
   sign(p,l,x,2.62,step-.28,.79,ad,.707)
   steps(p,x,2.71,-.4,4)
  })
 }
}
function balconies(p:Put,x:number,floor:number,c:string,closed:boolean){
 p(x,floor+.85,.3,2.12,2.05,.143,white)
 p(x,floor+.85,.4,1.88,1.88,.11,'glass')
 p(x,floor+.85,.476,.063,1.92,.071,white)
 p(x,floor,.835,3.05,.144,1.53,'#979689')
 p(x,floor+.57,1.58,2.99,.926,.076,c)
 for(let i=0;i<14;i++)p(x-1.41+i*.217,floor+.57,1.628,.019,.897,.02,'#c4a143')
 for(const s of [-1,1])p(x+s*1.466,floor+.57,.89,.073,.926,1.41,c)
 if(closed){
  grid(p,x,2.98,floor+1.04,floor+2.64,4,1,'#68615a',1.555)
  p(x,floor+2.67,.841,3,.101,1.556,stone)
  for(const s of [-1,1])p(x+s*1.47,floor+1.849,.89,.061,1.58,1.39,'glass')
 }
}
function endWall(p:Put,w:number,y:number,pale:boolean){
 const facade=pale?'#dddcd6':'#e1c98f'
 p(w/2,6.51,.08,w+.05,15.46,.33,facade)
 p(w/2,14.11,.247,w+.53,.208,.8,'#4e4945')
 p(w/2,y+.31,.303,w,.881,.183,'#904336')
 for(let j=0;j<5;j++){
  const floor=j*2.918+.29
  p(w/2,floor+.21,.253,w,.065,.086,'#b8a994')
  if(j>0)for(const x of [2.347,w-2.347])balconies(p,x,floor,pale?'#d0cdc7':'#b09b64',pale||j===4)
  else for(const x of [2.347,w-2.347])grid(p,x,1.86,.716,2.291,3,1,white)
 }
}
const tower30:Draw=(w,h,p,l)=>{
 p(w/2,3,.11,w,8.27,.315,'#dcc8a0')
 p(w/2,7.026,.187,w,.27,.438,'#817d73')
 for(let i=0;i<18;i++){
  const x=1.59+i*(w-3.18)/17
  if((x>17.6&&x<32)||(x>44.6&&x<51.1))continue
  for(const y of [.17,3.39]){
   grid(p,x,1.37,y,y+2.19,2,1,'#544d42')
   p(x,y+.026,.381,1.62,.094,.277,'#69645d')
  }
 }
 for(let j=0;j<=14;j++)p(11.3+2.47*j,1.44,2.22,.46,4.48,.674,'#728d77')
 p(28.55,3.43,2.21,35.19,.86,.812,'#798f7d')
 for(const [mid,r,lo,hi] of [[24.76,6.23,3.55,11.07],[47.22,3.1,-.41,10.29]]){
  const n=16,dt=2.42/n,a=r/Math.sin(1.21),dx=2*a*Math.sin(dt/2)
  for(let j=0;j<n;j++){
   const theta=(j+.5)*dt-1.21,x=mid+a*Math.sin(theta),d=.29+a*(Math.cos(theta)-Math.cos(1.21))
   const y=(hi+lo)*.5
   p(x,y,d,dx+.022,hi-lo,.16,'glass',0,theta)
   p(x,y,d+.11,.071,hi-lo,.096,'#437368',0,theta)
   for(const t of [lo,lo+(hi-lo)*.43,hi-1.16,hi])p(x,t,d+.12,dx+.06,t===hi?.23:.083,.108,teal,0,theta)
   p(x,hi,d*.5,dx+.22,.18,d+.26,pewter)
  }
 }
 door(p,24.62,-.211,1.94,teal)
 steps(p,24.62,7.3,-.19,3)
 sign(p,l,w-1.43,3.33,2.66,.44,['ПР-Т МАРШАЛА ЖУКОВА   30',navy])
}
export const zhukova:Street={
 facades:{
  r1881580:{style:'glass',colors:['#c69931']},
  r16238923:{style:'russet',colors:['#c29f78']},
  w139758133:{style:'riverBase',colors:['#dddeda']},
  w27527430:{style:'russet',colors:['#ba8963']},
  r1759224:{style:'limestone',colors:['#d1b489']},
  r1759215:{style:'limestone',colors:['#d1b489']},
  w45736784:{style:'russet',colors:['#d29d80']},
  w27559435:{style:'glass',colors:['#bfa975']},
  w27541260:{style:'riverBase',colors:['#dad9d3']},
  w45098671:{style:'glass',colors:['#bac5b2']}
 },
 trees:[
  [1294.1,-216,9,3.6],[1294.71,-210.46,11,4.16],
  [1080,-204,10.7,3.43],[1076,-211,8.79,3.04],
  [608,-315,9.4,3.06],[611,-319,7.4,2.54],[545.13,-323.43,12,3.14],
  [358.13,-375.5,10.45,2.88],[354.5,-381.3,9.43,3.62],[425.4,-367.8,12,4.51],
  [270,-389,15,3.29],[267,-388,7,2.64],[325.45,-386.41,10.63,3.99],
  [-118.31,-500.36,9.41,3.44],[-122,-503,8.61,3.15],
  [-292,-545,8.51,3.14],[-297,-541,9.2,3.19],
  ...Array.from({length:14},(_,i):[number,number,number,number]=>[1091+2.05*i,-210.18-.094*i,1.45+.23*(i%3),.78])
 ],
 detail({span}){
  span('r1881580',12,7,market23)
  span('w139758133',0,3,dns27)
  span('w27559435',2,1,pavilion52)
  span('w27559435',3,2,(w,h,p,l)=>{
   for(let j=0;j<5;j++)p(w*.5,.28+j*1.593,.142,w,1.58,.366,j%2?'#779769':'#cebc88')
   for(let j=0;j<7;j++)p(.26+j*2,3.69,.332,.026,7.18,.044,pewter)
   sign(p,l,w*.55,6.57,7.2,.74,['ВКУСВИЛЛ','#779769','#1d623d'])
  })
  span('w45098671',1,0,center60)
  span('w45098671',5,4,(w,h,p,l)=>{
   grid(p,3.131,4.61,.041,7.54,3,3,teal)
   p(3.171,1.71,.567,4.61,3.64,.756,green)
   door(p,3.18,-.08,1.83,green,1.021)
   for(let j=0;j<13;j++){
    const a=(j-6)*.147
    p(3.18+3.44*Math.sin(a),1.17+3.44*Math.cos(a),1.72,.532,.096,3.32,'#299764',-a)
    p(3.18+3.44*Math.sin(a),1.17+3.44*Math.cos(a),3.41,.55,.12,.115,teal,-a)
   }
   for(const x of [.54,5.82])p(x,1.69,3.23,.12,4.06,.123,green)
   for(const x of [2.13,4.18]){
    p(x,3.07,2.32,.03,1.91,.033,teal)
    disc(p,x,2.96,.257,2.366,'#a33a42')
    disc(p,x,2.74,.154,2.426,'#687b35')
   }
  })
  span('w45736784',1,0,sport42)
  span('r1759229',20,19,wing38(true))
  span('r1759229',16,15,wing38(false))
  span('r1759229',18,17,(w,h,p)=>{
   grid(p,w/2,w,-.57,8.5,5,4,frame)
   p(w/2,3.22,.482,w+.09,.67,.326,pewter)
   p(w/2,8.52,.453,w+.2,.14,.23,frame)
   door(p,w/2,-.47,2.16,frame)
   p(w/2,2.333,1.39,3.94,.22,2.04,frame)
   steps(p,w/2,5.79,-.46,5)
  })
  for(const [a,b] of [[19,18],[17,16]])span('r1759229',a,b,(w,h,p)=>grid(p,w*.5,w,-.66,8.43,4,4,frame))
  span('r1759234',16,15,tower30)
  tower(span,'r1759214',3)
  tower(span,'r1759231',32)
  span('w27541260',0,7,(w,h,p)=>endWall(p,w,-1.45,true))
  span('w27527430',8,7,(w,h,p)=>endWall(p,w,-.89,false))
  span('r16238923',2,1,(w,h,p,l)=>{
   const yellow='#e0b419'
   p(w/2,12.417,.23,w+.37,.23,.639,'#4a4645')
   for(let i=0;i<8;i++){
    const x=(i+.5)*w/8
    for(let j=1;j<5;j++)balconies(p,x,.278+j*2.37,i===1&&j===4?'#aba196':yellow,(i+j)%5===0||i===4&&j===2)
    p(x+4.42,6.22,.368,.117,12.34,.118,frame)
    p(x,.98,5.62,w/8,2.538,.074,'#15337e')
    p(x,1.35,5.697,.391,.514,.033,white)
    disc(p,x,1.35,.138,5.76,red)
    for(let j=0;j<22;j++)p(x-w/16+j*w/176,.94,5.66,.037,2.44,.032,'#24478c')
   }
   p(63,1.31,9.19,.087,3.41,.085,pewter)
   p(63,3.14,9.22,.68,.96,.078,navy)
   p(63,3.19,9.29,.51,.668,.077,white)
   p(63,3.28,9.36,.402,.222,.056,dark)
   sign(p,l,w*.52,6.71,1.62,.456,['25 к1',navy])
  })
 }
}
