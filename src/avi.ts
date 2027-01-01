import type {Street} from './street-kit.ts'

export const avi:Street={
 facades:{
  w40686999:{style:'panel',colors:['#d9d4c9']},
  w40687000:{style:'russet',colors:['#c66944']},
  w40687003:{style:'russet',colors:['#c96943']},
  w40687004:{style:'russet',colors:['#d77c4c']},
  w107575781:{style:'glass',colors:['#5a6264']},
  w40686975:{style:'panel',colors:['#eaeae5','#bdd584','#c8db99']},
  w112957608:{style:'graphite',colors:['#454749']},
  w107575788:{style:'panel',colors:['#efe1b9']}
 },
 trees:[
  [-1032,-4034,12,3.25],
  [-1026.4,-4034.4,10.2,3.4],
  [-1018.1,-4036.5,13.4,3.7],
  [-984,-4045,11.1,3.9],
  [-977,-4037,9.2,3.3],
  [-916,-4049,11.6,3.3],
  [-898,-4044,9.2,2.3],
  [-850,-4045,14,2.3],
  [-1034.2,-4035,1.8,1.74],
  [-1030.2,-4035.6,1.55,1.7],
  [-1028.2,-4035.4,1.73,1.46],
  [-1024,-4035.32,1.96,1.74],
  [-1022,-4035.1,1.74,1.6],
  [-1020,-4035.4,1.48,1.6],
  [-778.5,-4017,11,3.9],
  [-747,-4011.1,8.7,2.7],
  [-682,-4021,8.3,2.9]
 ],
 detail({span,box}){
  // На торце 74 к1 решётки стоят в плоскости окон нижнего этажа.
  span('w40686999',2,1,(length,height,put,label)=>{
   const bays=Math.round(length/3.12),pitch=length/bays,y=.56+(height-.56)/12*.54
   put(length/2,.03,.04,length,1.51,.11,'#625850')
   for(let x=.44;x<length;x+=.44)put(x,.12,.102,.012,1.3,.012,'#918881')
   for(const v of [-.53,-.27,-.01,.25,.51,.77])put(length/2,v,.102,length,.017,.012,'#958b80')
   for(let i=0;i<bays;i++){
    const x=(i+.5)*pitch
    for(let j=-4;j<=4;j++)put(x+j*pitch*.058,y,.116,.025,1.54,.034,'#4b4b46')
    for(const v of [-.74,0,.74])put(x,y+v,.132,pitch*.51,.036,.032,'#414440')
   }
   label(length-.8,3.01,.12,1.35,.45,'74 к1','#15406b','#f6f7f8')
  })
  // Белая ограда заканчивается перед проездом между 74 и 72.
  const rail=(x:number,y:number,w:number,h:number,roll=0)=>
   box(x,-4032.74-(x+1038)*.062,y,w,h,.053,.062,'#f3f1e9',roll)
  for(let i=0;i<=12;i++){
   const x=-1038+2.12*i
   rail(x,.48,.081,1.1)
   if(i===12)break
   for(const y of [.19,.94])rail(x+1.06,y,2.12,.055)
   for(const a of [-.342,.342])rail(x+1.06,.56,2.23,.041,a)
  }

  // Светлые обрамления застеклённых лоджий на выступающих частях корпусов.
  function loggia(id:string,a:number,b:number){
   span(id,a,b,(width,height,put)=>{
    const step=(height-.56)/17
    for(const x of [.1,width-.1])put(x,height/2+1.9,.115,.2,height-3.8,.3,'#f3efe4')
    for(let i=1;i<17;i++){
     const y=.56+i*step
     put(width/2,y+.48,.113,width,.94,.22,'#e1ded3')
     put(width/2,y+1.99,.065,width-.32,2.05,.12,'glass')
     const n=Math.round(width/1.25)
     for(let j=1;j<n;j++)put(width*j/n,y+1.99,.148,.065,2.09,.082,'#d8dedd')
     put(width/2,y+2.98,.14,width,.145,.27,'#f4eee2')
    }
   })
  }
  loggia('w40687004',4,3)
  loggia('w40687003',10,9)
  loggia('w40687003',5,4)
  loggia('w40687000',32,31)
  loggia('w40687000',25,24)

  span('w40687000',30,29,(length,height,put)=>{
   for(const i of [2,5,8]){
    const y=.56+(height-.56)*i/17+.5,x=length*.5
    put(x,y,.22,.87,.65,.42,'#e2e0d7')
    put(x+.09,y,.441,.55,.51,.03,'#7a8587')
    for(let j=-3;j<=3;j++)put(x+.09,y+j*.063,.46,.54,.024,.025,'#cccfc7')
   }
  })
  span('w40687000',32,31,(width,_height,put,label)=>{
   const x=width/2
   put(x,1.10,.14,width,5.21,.27,'#d7cbb9')
   put(x,1.79,.302,2.15,2.43,.1,'#535453')
   for(const s of [-1,1]){
    put(x+s*.49,1.84,.375,.88,2.17,.08,'glass')
    put(x+s*.12,1.65,.464,.035,.42,.091,'#d7d8d5')
   }
   put(x,3.04,.56,width,.135,1.13,'#796c5c')
   label(x,3.38,.309,width-.12,.41,'МАНИКЮР И ПЕДИКЮР','#837566','#ffffff')
   // На склоне земля у входа на 1,25 м ниже отметки в центре здания.
   for(let i=0;i<11;i++){
    const top=.6-i*.17
    put(x,(top-1.44)/2,.59+.283*i,2.57,top+1.44,.307,'#b3aa9d')
    if(i%5===0)for(const dx of [-1.24,1.24])put(x+dx,top+.47,.59+.283*i,.046,.96,.046,'#77736c')
   }
   // Наклон поручней идёт по глубине пролёта, поперёк плоскости фасада.
   box(-870.084,-4045.264,2.038,3.36,.057,.057,-1.5045,'#77736c',-.541)
   box(-867.610,-4045.429,1.875,3.36,.057,.057,-1.5045,'#77736c',-.541)
  })
  // Кирпичные столбы вдоль уже нанесённой на карту секции ограды 72 к1.
  for(let i=0;i<=10;i++){
   if(i<10)for(const y of [.32,1.79])box(-879.55+4.5*i,-4037.226-.333*i,y,4.57,.06,.09,.074,'#272726')
   const x=-881.8+4.5*i,z=-4037.06-.074*(x+881.8)
   box(x,z,1.03,.45,2.13,.45,.074,'#dbc6ab')
   box(x,z,2.12,.54,.13,.54,.074,'#efe3cd')
   for(let j=-2;j<=2;j++){
    const w=.32*Math.sqrt(1-j*j/6.25)
    box(x,z,2.34+j*.063,w,.064,w,.074,'#f2edde')
   }
  }
  const white='#f8f7f2'
  function dixy(a:number,b:number){
   span('w107575781',a,b,(length,height,put,label)=>{
    const n=Math.round(length/1.49),pitch=length/n
    put(length/2,1.41,.054,length,2.81,.102,'glass')
    for(let i=0;i<=n;i++)put(i*pitch,1.44,.14,.074,2.89,.093,'#acb9b8')
    put(length/2,2.29,.148,length,.072,.111,'#c1cac6')
    put(length/2,-.25,.141,length,.85,.16,'#716e64')
    put(length/2,height-.5,.18,length,.99,.42,'#f56817')
    put(length/2,height,.14,length,.093,.55,'#b1ac9e')
    label(length*.46,height-.49,.402,4.16,.86,'ДИКСИ 24','#f56817',white)
    const x=a===4?length/2:length-3.3
    const color=a===4?'#d7dedb':'#6d37bc'
    put(x,1.29,.224,3.03,2.58,.13,color)
    for(const dx of [-.67,.67])put(x+dx,1.22,.302,1.24,2.33,.044,'glass')
    if(a===2)label(x,2.76,.413,2.44,.59,'OZON','#6445da',white)
   })
  }
  dixy(4,2)
  dixy(2,1)

  function serviceHouse(a:number,b:number){
   span('w112957608',a,b,(length,height,put)=>{
    put(length/2,(height-.58)/2,.06,length,height+.58,.12,'#494b4e')
    const bays=Math.round(length/1.46)
    for(let i=0;i<=bays;i++)put(length*i/bays,1.24,.128,.021,2.48,.022,'#353639')
    put(length/2,height-1,.142,length,1.37,.07,'glass')
    for(const y of [height-.32,height-1.68])put(length/2,y,.22,length,.14,.19,white)
    for(let i=0;i<=bays;i++)put(length*i/bays,height-1,.19,.086,1.42,.094,white)
    if(a!==3)return
    // Перила и тёмный приямок. Земля под ним остаётся сплошной.
    const x=length*.55
    put(x,-.069,1.04,5.3,.40,1.86,'#383937')
    for(const dx of [-2.54,-1.27,0,1.27,2.54])put(x+dx,.53,1.98,.054,1.08,.063,white)
    for(const y of [.4,.73,1.05])put(x,y,1.98,5.16,.057,.062,white)
    for(let i=0;i<3;i++)put(x+2.34-i*.29,.091+i*.035,1.04,.29,.115+i*.07,1.73,'#787774')
   })
  }
  serviceHouse(3,2)
  serviceHouse(0,3)

  // У дома 63 чередование цветных панелей продолжается на противоположных крыльях.
  for(const [a,b] of [[2,1],[22,21],[21,20],[3,2]]){
   span('w107575788',a,b,(length,height,put)=>{
    const n=Math.round(length/3.12),pitch=length/n,rise=(height-.56)/26
    for(let j=1;j<26;j++)for(let i=j%2;i<n;i+=2){
     const x=(i+.5)*pitch,y=.56+j*rise
     put(x,y+.12,.04,pitch-.035,1.4,.08,'#aad8ca')
     for(const dx of [-.39,.39])put(x+pitch*dx,y+rise*.54,.04,pitch*.206,rise-1.4,.08,'#aad8ca')
     if((i*11+j*7+a)%29===0){
      put(x,y+.36,.257,.87,.61,.42,'#f2efde')
      put(x+.091,y+.36,.48,.49,.44,.04,'#787b76')
     }
    }
   })
  }
  span('w107575788',22,21,(width,_height,put,label)=>{
   const mint='#a6d2cc',yellow='#ffdc39',ink='#35322c'
   put(width/2,2.24,.18,width,4.5,.35,mint)
   put(width/2,.16,1.24,width,2.67,2.48,mint)
   put(width/2,1.49,1.26,width,.14,2.55,white)
   put(width/2,4.55,.46,width,.21,1.06,white)
   const texts=['ИНТЕЛЛЕКТУАЛЬНАЯ ГИМНАСТИКА','ЛОГОПЕД ДЕФЕКТОЛОГ','ВСЕСТОРОННЕЕ РАЗВИТИЕ','ЦЕНТР КОСМЕТОЛОГИИ']
   const panels=[[3.24,6.1],[9.06,4.73],[14.51,5.84],[21.91,6.87]]
   panels.forEach(([x,w],i)=>{
    label(x,4.1,.408,w,.64,texts[i],i===3?'#694657':yellow,i===3?white:ink)
    for(const dx of [-1,0,1]){
     const u=x+dx*w*.297
     put(u,2.68,.4,w*.276,2.21,.09,i===3?white:dx?'#73b964':yellow)
     put(u,2.92,.457,w*.245,1.51,.046,'glass')
     put(u,2.79,.491,.06,1.76,.045,white)
    }
   })
   for(let j=-3;j<=3;j++)put(6.51,4.18+j*.049,.479,.33*Math.sqrt(1-j*j/12.25),.05,.08,'#ffef80')
   put(6.51,3.96,.479,.14,.16,.08,ink)
   for(let i=-1;i<=1;i++)put(6.51+i*.194,4.421-Math.abs(i)*.061,.49,.031,.091,.063,'#ffdb43',-i*.75)
   for(let i=0;i<16;i++)put(.2+i*1.36,2.02,2.41,.052,.97,.055,white)
   for(const h of [1.82,2.13,2.47])put(10.39,h,2.41,20.45,.046,.056,white)
   // Уличный тротуар опускается к западному углу дома.
   for(let i=0;i<14;i++){
    const h=1.55-i*.172,x=20.9+i*.293
    put(x,(h-1.18)/2,3.35,.296,h+1.18,1.68,mint)
    put(x,h,3.35,.31,.04,1.69,white)
    put(x,h+.49,4.17,.05,1,.05,white)
   }
   put(22.8,1.43,4.17,4.53,.064,.063,white,-.531)
   put(22.39,4.57,1.48,5.86,.16,2.71,white)
  })
 }
}
