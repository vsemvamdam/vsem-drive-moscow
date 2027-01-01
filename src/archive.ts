import type {Street} from './street-kit.ts'

type Tools=Parameters<NonNullable<Street['detail']>>[0]
const white='#f7f6f1',iron='#272c2c'

// Берзарина, 26 к1. С проезда видны северный фасад и западный торец.
// Ширина ворот, шаг профиля и габариты лестницы оценены по высоте корпуса.
function workshop({span}:Tools){
 function sheet(a:number,b:number,front:boolean){
  span('w96711050',a,b,(w,h,put)=>{
   put(w/2,(h-.34)/2,.09,w,h+.34,.2,'#a1a6a7')
   const ribs=Math.ceil(w/.183)
   for(let i=0;i<ribs;i++){
    const x=(i+.5)*w/ribs
    put(x,h/2,.208,.062,h,.044,'#8e9497')
   }
   put(w/2,-.07,.224,w,.60,.15,'#65696b')
   put(w/2,h-.09,.174,w+.12,.18,.35,'#666d70')
   put(w/2,h-1.26,.244,w-.6,1.17,.08,'#445054')
   put(w/2,h-1.26,.295,w-.74,.995,.041,'glass')
   const panes=Math.round((w-.7)/1.4)
   for(let i=0;i<=panes;i++)put(.35+i*(w-.7)/panes,h-1.26,.325,.076,1.16,.072,'#bbc0be')
   for(const y of [h-1.81,h-.71])put(w/2,y,.319,w-.5,.077,.143,'#c5c9c9')
   if(!front)return

   for(const x of [w*.569,w*.815]){
    const width=5.3
    put(x,2.06,.29,width+.29,4.24,.16,'#51575a')
    for(let i=0;i<8;i++)put(x,.222+i*.511,.39,width,.489,.079,'#919799')
    for(const dx of [-1.8,-.6,.6,1.8]){
     put(x+dx,2.266,.442,.9,.345,.076,'#404446')
     put(x+dx,2.266,.486,.77,.244,.029,'glass')
    }
    put(x,4.21,.41,width+.39,.094,.39,'#6e7579')
   }
   const door=w*.303
   put(door,1.24,.27,1.4,2.48,.16,'#555a5f')
   put(door,1.2,.367,1.23,2.35,.072,'#8b9194')
   put(door+.45,1.06,.454,.038,.25,.093,iron)

   const pipe=1.05,ladder=2.61
   put(pipe,h/2,.43,.26,h+.64,.26,'#747d82')
   for(let j=0;j<4;j++)put(pipe,.62+1.77*j,.37,.32,.08,.43,'#4a5358')
   for(const dx of [-.306,.306]){
    put(ladder+dx,h*.5+.77,.58,.055,h-.09,.067,iron)
    for(let j=1;j<=4;j++)put(ladder+dx,1.571*j,.397,.07,.087,.38,iron)
   }
   for(let i=0;i<=17;i++)put(ladder,1.1+i*.307,.58,.64,.037,.05,iron)
   // Край ограды на востоке двора. Вход и оба въезда остаются свободными.
   for(let i=0;i<=39;i++)put(.5+i*.16,1.06,3.44,i%13===0?.084:.028,2.19,.054,iron)
   for(const y of [.49,1.9])put(3.62,y,3.44,6.3,.071,.078,iron)
  })
 }
 sheet(3,2,true)
 sheet(2,1,false)
}

// Хорошёвское шоссе, 3. Глубина центрального пролёта читается за счёт
// выдвинутых боковых крыльев. Размеры привязаны к трём участкам контура.
function school({span,box}:Tools){
 function wing(a:number,b:number,front:number,center=false){
  span('r17679465',a,b,(w,h,put)=>{
   const end=h-1.54,base=.56,step=(end-base)/5
   const milk='#ece8dc',sand='#c5aa86',shade='#a18465'
   const count=center?5:4,pitch=w/count
   put(w/2,(end-.54)/2,front/2,w,end+.54,front,milk)
   put(w/2,.02,front,w,1.12,.14,'#9d9180')
   for(let j=0;j<5;j++){
    const y=base+j*step
    if(j>0){
     put(w/2,y-.09,front+.058,w,.34,.176,sand)
     put(w/2,y-.31,front+.078,w,.077,.156,shade)
     put(w/2,y+.103,front+.09,w,.072,.235,'#ded2bf')
    }
    for(let i=0;i<count;i++){
     const x=(i+.5)*pitch
     const door=center&&i===2&&j<2
     const opening=door?2.19:1.71,height=door?3.05:2.32
     const sill=door?y:y+.955,mid=sill+height/2
     put(x,mid,front+.035,opening+.36,height+.32,.08,'#cbc5b8')
     put(x,mid,front+.113,opening,height,.102,'glass')
     for(const s of [-1,1]){
      put(x+s*(opening/2+.04),mid,front+.148,.133,height+.25,.24,white)
      put(x+s*(opening/2+.04),mid,front+.271,.059,height+.2,.037,'#efe9dc')
     }
     put(x,sill+height+.054,front+.181,opening+.29,.134,.33,white)
     put(x,sill-.049,front+.185,opening+.38,.128,.43,'#e7e0d6')
     put(x,mid,front+.194,.085,height,.07,white)
     put(x,sill+height-.6,front+.194,opening,.074,.07,white)
     if(door)for(const s of [-1,1])put(x+s*.109,sill+1.04,front+.24,.039,.396,.127,iron)
    }
   }
   // Карниз с двумя горизонтальными тягами и частым рядом зубцов.
   put(w/2,end-.15,front+.19,w,.37,.61,sand)
   put(w/2,end-.38,front+.11,w,.124,.37,shade)
   put(w/2,end-.7,front+.09,w,.092,.31,sand)
   const teeth=Math.round(w/.39)
   for(let i=0;i<teeth;i++)put(w*(i+.5)/teeth,end-.54,front+.197,.216,.255,.34,'#dac5a5')
   if(!center)return

   const x=w/2,balcony=base+step,rail=balcony+.58
   for(let i=0;i<5;i++){
    const rise=.112*(5-i)
    put(x,rise*.5-.04,front+.48+i*.32,4.21,rise+.08,.36,'#b8b0a4')
   }
   put(x,balcony-.19,front+.945,5.38,.354,1.94,'#d4bd9f')
   put(x,balcony-.364,front+.914,5.44,.078,1.84,shade)
   for(const s of [-1,1]){
    for(let i=0;i<5;i++){
     const depth=1.4-i*.25
     put(x+s*1.91,balcony-.46-i*.165,front+depth/2,.254,.167,depth,shade)
    }
    for(let i=0;i<10;i++)put(x+s*2.58,rail,front+.29+i*.171,.036,1.15,.041,iron)
    put(x+s*2.58,balcony+1.16,front+1,.074,.067,1.87,iron)
   }
   for(let i=0;i<=30;i++)put(x+5.16*(i/30-.5),rail,front+1.84,.037,1.15,.039,iron)
   for(const dy of [.14,.96,1.16])put(x,balcony+dy,front+1.84,5.23,.054,.066,iron)
  })
 }
 wing(0,9,1.87)
 wing(8,7,.205,true)
 wing(6,5,1.39)

 // Совмещаем столбы и цоколь с существующей оградой w332122466#1.
 // Разрыв у входа между двумя участками ограды сохраняется.
 const n=14,dx=53.036/n,dz=19.914/n,len=Math.hypot(dx,dz),angle=-Math.atan2(dz,dx)
 for(let i=0;i<=n;i++){
  const x=4770.929+dx*i,z=-83.281+dz*i
  box(x,z,.89,.384,1.89,.384,angle,'#994734')
  box(x,z,1.87,.48,.13,.48,angle,'#c09e84')
  box(x,z,1.971,.422,.079,.42,angle,'#756d60')
  if(i===n)continue
  box(x+dx/2,z+dz/2,.124,len,.49,.316,angle,'#94887d')
  for(const y of [.43,1.56])box(x+dx/2,z+dz/2,y,len,.062,.094,angle,iron)
 }
}

// Хорошёвское шоссе, 24, участок edge вне основного контура.
// Съёмка Яндекс Панорам 2025, 37.542002, 55.774267, азимут 27.51°,
// наклон 27.23°, поле зрения 111.412415°. Низ закрыт листвой.
function apartments({span}:Tools){
 span('w34869660',2,1,(w,h,put)=>{
  const n=Math.round(w/3.24),pitch=w/n,rise=(h-.56)/16
  const concrete='#e6e5dd'
  for(let i=0;i<16;i++){
   const y=.56+rise*i
   put(w/2,y+.09,.05,w,1.19,.106,concrete)
   if(i===15)put(w/2,h-.21,.06,w,.42,.126,white)
   if(!i)continue
   for(let j=1;j+3<=n;j+=6){
    const mid=(j+1.5)*pitch,width=pitch*3-.14
    put(mid,y+.076,.606,width+.16,.144,1.33,white)
    put(mid,y+.546,1.178,width,.836,.127,'#c6bdac')
    put(mid,y+1.79,1.164,width,1.65,.093,'glass')
    put(mid,y+1.005,1.23,width,.076,.156,white)
    put(mid,y+rise-.102,1.196,width,.209,.18,white)
    for(let p=0;p<=9;p++){
     const x=mid+width*(p/9-.5),post=p%3===0
     put(x,y+(post?1.42:1.832),1.218,post?.117:.062,post?2.703:1.65,.119,white)
    }
    for(const dx of [-width/2,width/2]){
     put(mid+dx,y+.55,.628,.131,.961,1.24,concrete)
     put(mid+dx,y+1.816,.627,.082,1.627,1.18,'glass')
     put(mid+dx,y+1.846,.596,.113,1.723,.074,white)
    }
   }
  }
 })
}

export const archive:Street={
 facades:{
  w96711050:{style:'service',colors:['#999ea1']},
  r17679463:{style:'hospital',colors:['#ece8dc']},
  w34869660:{style:'hospital',colors:['#459ac3']}
 },
 // Дополняем разрывы существующего ряда деревьев перед домом 24.
 trees:[
  [4779,-144.6,10.5,3.55],[4785,-141.4,10,3.25],[4791,-139.1,9.8,3.33],
  [4803,-134.6,10.6,3.3],[4808.9,-132.4,10.2,3.26],
  [4815.4,-129.9,10.7,3.64],[4821.7,-127.1,10.4,3.48]
 ],
 detail(tools){
  workshop(tools)
  school(tools)
  apartments(tools)
 }
}
