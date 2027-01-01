import type {Street} from './street-kit.ts'

type Row=Parameters<Parameters<NonNullable<Street['detail']>>[0]['span']>[3]
type Panel=Parameters<Row>[2]
type Sign=Parameters<Row>[3]
const cream='#ede2cd', linen='#f4f3ed', coffee='#633d33', steel='#adb1b4', maroon='#733931', ash='#363b40'
const ochre='#d6a961', stone='#bca47f', red='#cd3023'
function glass(p:Panel,x:number,y:number,d:number,w:number,h:number,n:number,c=ash){
 p(x,y,d,w,h,.1,'glass')
 for(let i=0;i<=n;i++)p(x-w/2+i*w/n,y,d+.07,.078,h,.09,c)
 for(const t of [-1,1])p(x,y+h*t/2,d+.07,w,.09,.09,c)
}
function nameplate(p:Panel,l:Sign,x:number,y:number,w:number,h:number,s:string,c:string,f=linen,d=.51){
 p(x,y,d,w,h,.17,c)
 l(x,y,d+.09,w,h,s,c,f)
}
function arch(p:Panel,x:number,y:number,r:number,c:string,frame:string){
 // Wide stone moulding, radial glazing bars and a small concentric fanlight.
 const n=16
 for(let k=0;k<n;k++){
  const a=(k+.5)*Math.PI/n
  p(x+r*Math.cos(a),y+r*Math.sin(a),.29,r*.208,.26,.28,c,a-Math.PI/2)
  const h=r*Math.sin(a)
  p(x+r*Math.cos(a),y+h/2,.18,r*Math.PI/n*Math.sin(a)+.021,h,.14,'glass')
  p(x+.48*r*Math.cos(a),y+.48*r*Math.sin(a),.32,r*.104,.074,.09,frame,a-Math.PI/2)
  if(k===4||k===8||k===12){
   const b=k*Math.PI/n
   p(x+.74*r*Math.cos(b),y+.74*r*Math.sin(b),.34,.52*r,.075,.11,frame,b)
  }
 }
}
function balconies(p:Panel,x:number,y:number,count:number,pitch:number,face:string){
 for(let j=0;j<count;j++){
  const f=y+j*pitch
  p(x,f,.57,2.73,.2,1.15,cream)
  p(x,f+.52,1.1,2.7,.93,.14,face)
  p(x,f+1.02,1.13,2.74,.074,.1,ash)
  for(const s of [-1,1])p(x+s*1.3,f+.52,.55,.11,.91,1.11,face)
  if(j%3===1)glass(p,x,f+1.88,1.09,2.61,1.68,3,linen)
 }
}
function railing(p:Panel,w:number,d:number,offset=0){
 const rail:Panel=(u,...rest)=>p(offset+u,...rest)
 rail(w/2,.19,d,w,.38,.27,stone)
 for(const y of [.47,1.74])rail(w/2,y,d,w,.08,.1,ash)
 for(let x=.2;x<w;x+=.33)rail(x,1.09,d,.046,1.48,.046,ash)
}
function arcade(n:number,market:boolean):Row{
 return (L,_,p,l)=>{
  const w=L/n,r=w*(market ? .402 : .375)
  for(let i=0;i<n*3;i++)p((i+.5)*w/3,-.154,1.21,w/3-.008,.47,2.42,i%4?'#ada79f':'#a8a39e')
  p(L/2,1.76,.029,L,3.62,.11,cream)
  p(L/2,.31,.16,L,.7,.23,market?maroon:'#a53627')
  p(L/2,6.1,.13,L,.058,.067,ochre)
  for(let i=0;i<n;i++){
   const x=w*(i+.5),c=market?linen:maroon
   glass(p,x,2.04,.21,2*r,2.92,3,c)
   arch(p,x,3.5,r,linen,c)
   if(market&&i>10)p(x,3.45,.38,2*r,.099,.1,'#e37228')
   if(i===1||i===n-2)balconies(p,x,9,3,3.15,market?'#bfa667':linen)
   if(market&&(i===9||i===10||i===11)){
    const f=i===11?'#72518d':linen
    glass(p,x,1.25,.41,1.75,2.5,2,f)
    p(x+.15,1.1,.53,.042,.5,.083,steel)
    if(i===9)nameplate(p,l,x,3.04,3.4,.67,'ВкусВилл',ash,'#7fc844')
    if(i===10){
     for(const s of [-1,1]){
      p(x+s*.99,1.5,.48,.21,3,.42,linen)
      p(x+s*.74,3.28,.53,1.57,.13,.46,linen,-s*.2)
     }
     nameplate(p,l,x,2.91,1.91,.54,'OZON','#2657ad')
     nameplate(p,l,x+1.41,2.91,.69,.55,'WB','#993db4')
    }
    if(i===11)nameplate(p,l,x,3.03,2.75,.66,'ДИКСИ','#e87027')
   }
  }
  if(market){
   const x=L*.924
   p(x,2.55,4.62,5.8,.16,1.65,steel)
   glass(p,x,1.28,3.85,5.5,2.42,4)
   p(x,.47,4.3,3.87,.14,.42,coffee)
   p(x-2.6,1.25,4.43,.13,2.44,1.24,ash)
  }else{
   p(w*3,1.35,.32,1.57,2.7,.15,maroon)
   for(const t of [5.5,6.5])p(w*t,.24,.74,3,.18,1.18,maroon)
  }
 }
}

export const vasil:Street={
 estimatedRetail:{w108202131:[1,32,33],w41756203:[30,31,32],w41756202:[3,6,12,17],w99177205:[30]},
 facades:{
  r8118914:{style:'recess',colors:['#ba754b']},
  w27810699:{style:'brick',colors:['#ad735a']},
  w27800666:{style:'hospital',colors:['#dec79b']},
  r18644615:{style:'brick',colors:['#b96647']},
  w105724358:{style:'recess',colors:['#937962']},
  w27810676:{style:'hospital',colors:['#efe2a7']},
  r18644622:{style:'recess',colors:['#d7bc94']},
  w113555872:{style:'hospital',colors:['#f2c737']},
  w27810677:{style:'hospital',colors:[cream]},
  w109392307:{style:'recess',colors:['#c6a37f']},
  w108202131:{style:'recess',colors:['#ada49b']},
  w41756203:{style:'recess',colors:['#8f816e']},
  w41756202:{style:'brick',colors:['#e2b570']},
  w524217470:{style:'brick',colors:['#b3a180']},
  w27830662:{style:'brick',colors:['#b7a07e']},
  w99177205:{style:'brick',colors:['#c6b590']},
  w28944069:{style:'brick',colors:['#bb8a64']}
 },
 trees:[
  [-19,-3919,14,4],
  [-9,-3917,12,4],
  [1,-3910,16,5],
  [8,-3910,12,4],
  [16,-3912,14,5],
  [22,-3916,9,3],
  [27,-3906,14,5],
  [821,-3956,10,3],
  [935,-3964,16,5],
  [943,-3960,13,4],
  [952,-3968,14,4],
  [960,-3962,9,3],
  [971,-3969,12,3.7],
  [978,-3968,13,4],
  [1043,-3943,14,5],
  [1058,-3921,13,3.5],
  [1072,-3924,9,2.5],
  [1094,-3925,14,3.7],
  [1132,-4049,12,4],
  [1135,-4007,14,4],
  [1136,-4025,13,4],
  [-23,-3829,11,3],
  [-63,-3860,10,3],
  [-45,-3844,6,2],
  [338,-3425,14,4],
  [342,-3430,13,4],
  [346,-3435,13,3.8],
  [353,-3443,11,3],
  [357,-3449,14,4],
  [363,-3457,16,4],
  [495,-3305,11,3],
  [501,-3314,14,4],
  [510,-3324,12,3.7],
  [517,-3336,14,4],
  [601,-3259,14,4],
  [603,-3253,11,3.5],
  [600,-3224,14,4],
  [600,-3215,13,5],
  [603,-3206,13,4]
 ],
 detail({span}){
  span('w487017183',8,7,arcade(16,true),true)
  span('w99177205',32,31,arcade(17,false),true)
  span('w524217470',4,3,(L,_,p)=>{
   p(L/2,.55,.16,L,1.16,.24,maroon)
   p(L/2,1.69,.27,L,.072,.082,ochre)
   for(const t of [.13,.26,.42,.57,.74,.86])balconies(p,L*t,3.35,4,2.86,'#637660')
  })
  span('w28944069',7,6,(L,_,p)=>{
   const x=L*.519
   p(L/2,1.23,.11,L,2.6,.18,maroon)
   p(x,11.2,.28,24,.89,.54,'#ae5939')
   for(const s of [-9,-4,2,7,11]){
    p(x+s,6.6,.21,.82,8.32,.34,'#a95438')
    for(const y of [2.72,10.6])p(x+s,y,.25,1.12,.25,.46,coffee)
   }
   for(const i of [0,1,2]){
    const u=x-1+i*5
    if(i===0)glass(p,u,1.55,.31,3.3,3.1,3,coffee)
    else{
     p(u,1.55,.28,3.3,3.1,.15,maroon)
     p(u,1.75,.4,1.15,1.8,.12,i===1?'#875968':'#43626b')
     for(const s of [-1,1])p(u+s*.51,2.95,.44,1.1,.12,.15,coffee,-s*.31)
    }
    arch(p,u,3.1,1.74,maroon,coffee)
    balconies(p,u,14,3,3.05,stone)
   }
   p(x-1,2.87,.51,3.2,.58,.17,'#a6adb7')
  })
  span('w41756202',5,4,(L,_,p)=>{
   for(const t of [.25,.75])p(L*t,2,.09,L/2,4,.17,t>.5?linen:ochre)
   for(let i=0;i<26;i++){
    const x=(i+.5)*L/26
    glass(p,x,1.83,.21,2.36,2.61,2,linen)
    p(x,21,.18,.26,2.6,.33,cream)
    if([1,2,5,8,11,15,18,21,24].includes(i))balconies(p,x,7.12,5,3.02,linen)
   }
   p(L/2,22.2,.24,L,.3,.49,cream)
   for(let i=0;i<5;i++){
    const x=L*.57+i*3.18
    p(x,.47,8,2.09,.14,.48,coffee)
    p(x,.81,7.8,2.09,.46,.1,coffee)
    for(const side of [-1,1])p(x+side*.78,.23,8,.1,.51,.41,ash)
   }
  })
  // Витрины находятся на самостоятельном контуре стилобата перед башней.
  for(const i of [31,30,29,28,27,26,25]){
   span('w108202131',i,i-1,(L,_,p,l)=>{
    const x=L/2,c='#63504a'
    p(x,2.81,.116,L,6.64,.19,'#787672')
    if(i>=28){
     const top=i===31?9.62:i===30?10.71:9.11
     p(x,(top+3.93)/2,.25,L,top-3.93,.32,'#c2b9ac')
     for(let n=.73;n<L;n+=.73)p(n,(top+3.93)/2,.426,.024,top-3.93,.036,steel)
     for(let y=4.3;y<top;y+=.73)p(x,y,.43,L,.027,.04,steel)
     for(let j=1;j<=Math.floor(L/2.6);j++)glass(p,j*L/(Math.floor(L/2.6)+1),5.03,.49,1.28,1.83,1)
    }
    if(i===29)nameplate(p,l,x,6.67,8.55,.78,'МЕДИЦИНСКИЙ ЦЕНТР','#aca397',linen,.61)
    if(i>=28||i===25)glass(p,x,1.49,.33,L,3.08,Math.ceil(L/1.18))
    p(x,3.67,.53,L+.42,1.78,1.47,linen)
    p(x,3.67,1.32,L+.33,1.04,.16,c)
    if(i===30)nameplate(p,l,x,3.65,6.83,.99,'Пятёрочка','#11604a',linen,1.45)
    if(i===29){
     nameplate(p,l,x-.94,3.66,5.88,.85,'МЯСНИЦКИЙ РЯД','#363539',linen,1.45)
     p(x-.94,3.23,1.52,5.77,.078,.11,'#439aa8')
     p(x-4.23,3.67,1.46,.69,.74,.23,'#c2212f')
    }
    if(i===27||i===25){
     nameplate(p,l,x,3.67,3.42,.82,'СБЕР',c,'#8fda59',1.48)
     for(let n=0;n<12;n++){
      const a=n*Math.PI/6
      p(x-2.11+.39*Math.cos(a),3.67+.39*Math.sin(a),1.49,.23,.113,.18,n<6?'#409da8':'#b8d853',a+Math.PI/2)
     }
    }
   })
  }

  // Торговый комплекс «Щука» вдоль изгиба Новощукинской.
  for(const start of [20,19,18,17,16]){
   span('r8118914',start,start-1,(L,H,p,l)=>{
    const x=L/2
    if(start===20){
     glass(p,x,H*.5,.21,L,H-.34,10,steel)
     for(const y of [4.7,9.3,13.85,18.4,22.93,26.91]){
      p(x,y,.43,L+.11,.22,.68,steel)
      p(x,y-.48,.32,L,.09,.17,linen)
     }
     for(const u of [L*.17,L*.67])p(u,H*.5,.37,.24,H,.49,steel)
     p(x,4.51,1.47,L,.39,2.91,ash)
     glass(p,x,1.92,.49,9,3.9,8,steel)
    }else{
     p(x,H/2,.085,L,H,.18,'#ad6041')
     p(x,H-3.5,.23,L,6.8,.39,'#d89150')
     for(const y of [5.2,6.1,11.4,12.3,16.63,20.63,22.92,H-.29]){
      p(x,y,.43,L,.15,.43,coffee)
      p(x,y+.13,.37,L,.069,.38,stone)
     }
     glass(p,x,18.59,.35,L,3.46,Math.round(L/2.4),ash)
     glass(p,x,2.41,.35,L,4.7,Math.round(L/1.78))
     p(x,4.84,1.05,L,.31,2.1,ash)
     if(start===19){
      for(let i=0;i<4;i++){
       const u=L*(i+.5)/4
       p(u,H+1.1,.01,.16,2.25,.23,steel)
      }
      nameplate(p,l,L*.5,H+1.51,L-.5,3.61,'Щ У К А','#ddc2a0','#d91a19')
     }
    }
    p(x,H-.05,.22,L,.29,.49,steel)
   })
  }
  span('r8118914',4,3,(L,H,p)=>{
   p(L/2,H/2,.08,L,H,.18,'#728395')
   for(let x=.5;x<L;x+=4)p(x,H/2,.17,.048,H,.064,'#414c58')
   glass(p,L*.28,11.29,.22,L*.43,2.64,25,steel)
   for(let j=0;j<5;j++){
    const x=L*.37+j*8.1
    p(x,2.12,.26,4.31,4.3,.19,'#555c63')
    for(let k=0;k<14;k++)p(x,.19+.29*k,.35,4.21,.039,.08,steel)
    p(x,5.29,.19,5.55,1.33,.14,ash)
    for(let k=0;k<8;k++)p(x,4.72+.16*k,.29,5.57,.066,.12,steel)
    p(x,6.24,1.31,7.9,.25,2.62,linen)
    for(const t of [-2,0,2])p(x+t,6.09,2.12,.41,.083,.35,'#ffe9b1')
   }
  })
  span('w27810699',1,0,(L,_,p)=>{
   railing(p,L-13,5.35,6.25)
   railing(p,4.18,5.35,L-4.18)
   p(L/2,.51,.15,L,1.12,.19,cream)
   for(const t of [.13,.22,.37,.67,.87])p(t*L,.47,3.06,5,.89,1.24,'#456436')
  })
  span('w27800666',0,8,(L,H,p)=>{
   const x=L*.33
   p(L/2,H/2,.08,L,H,.19,cream)
   for(let i=0;i<8;i++){
    const u=L*(i+.5)/8
    if(Math.abs(u-x)<3.5)continue
    p(u,H/2,.22,3.37,H,.24,'#d2ac68')
    for(const y of [1.92,5.13,8.4,11.48])glass(p,u,y,.46,2.85,2.13,3,linen)
   }
   for(const y of [3.42,6.69,9.91,H])p(L/2,y,.41,L,.32,1.02,cream)
   glass(p,x,6.97,.72,5.9,6.96,5,linen)
   arch((u,y,d,...a)=>p(u,y,d+.61,...a),x,10.35,2.95,cream,linen)
   for(const s of [-1,1]){
    p(x+s*3.23,5.15,.63,.48,10.3,.72,ochre)
    p(x+s*2.45,1.89,.76,.54,.91,.096,'#386296')
    p(x+s*6,.41,1.4,5,.84,1.15,'#597443')
   }
   glass(p,x,1.67,.77,3.88,3,4,linen)
   for(let j=-5;j<=5;j++){
    const t=j*.233
    p(x+2.58*Math.sin(t),3.25,.74+1.26*Math.cos(t),.67,.26,2.1,ochre,0,t)
   }
   for(let i=0;i<3;i++)p(x,.22-.081*i,1.13+.43*i,4.37,.32,.48,steel)
  })
  span('r18644617',4,3,(L,H,p)=>{
   p(L/2,1.72,.15,L,3.57,.33,coffee)
   for(let i=0;i<8;i++){
    const x=(i+.5)*L/8
    p(i*L/8,H/2,.21,.51,H,.21,cream)
    glass(p,x,1.84,.37,1.34,2.73,2)
   }
   for(const t of [.22,.54,.82])balconies(p,t*L,3.31,15,3.17,ash)
   p(L/2,H,.21,L,.32,.56,cream)
  })
  span('w105724358',21,20,(L,H,p)=>{
   for(let j=0;j<22;j++)p(L/2,H*j/22,.13,L,.16,.28,cream)
   for(let i=0;i<=5;i++)p(i*L/5,H/2,.14,.18,H,.31,linen)
   balconies(p,L*.68,3.3,21,3.16,cream)
  })
  span('w27810676',1,0,(L,_,p)=>{
   railing(p,L*.22,3.88)
   railing(p,L*.6,3.88,L*.4)
   const x=L*.31
   p(x,2,.16,6,4,.39,linen)
   glass(p,x,1.52,.42,3.75,2.9,4,linen)
   p(x,3.91,.88,6.67,.31,1.81,cream)
   for(const t of [1.43,3.73]){
    p(t,3.05,3.4,.08,6.12,.08,steel)
    p(t+.68,5.45,3.42,1.35,.94,.06,'#27529a')
   }
  })
  span('r18644619',6,5,(L,H,p,l)=>{
   for(let i=0;i<6;i++){
    const x=L*(i+.5)/6
    p(i*L/6,H/2,.16,.68,H,.34,'#d4bd97')
    for(let j=0;j<6;j++)glass(p,x,6.33+j*3.16,.22,2.62,2.57,2)
   }
   glass(p,L/2,1.88,.21,L,3.69,16)
   p(L/2,3.94,.22,L,.94,.46,ash)
   nameplate(p,l,L*.34,3.88,12,.94,'СУПЕРМАРКЕТ У ДОМА',ash)
   nameplate(p,l,L*.81,3.88,5.7,.95,'АПТЕКА',ash)
   for(const t of [.24,.96])p(L*.66,3.93,.55,t,1.17-t,.09,'#55cd55')
  })
  // Над галереей проходит дополнительный витражный ярус.
  span('r18644620',2,0,(L,_,p,l)=>{
   for(let i=0;i<6;i++){
    const x=(i+.5)*L/6
    glass(p,x,1.58,.26,L/6-.2,3.08,5)
    p(x,5.37,.04,L/6,3.08,.14,ash)
    glass(p,x,5.41,.23,L/6-.2,2.83,5)
    p(x,3.55,.34,L/6,.92,.68,ash)
    p(x,6.98,.69,L/6,.24,1.52,cream)
    p(x-L/12,3.47,.51,.44,6.94,.99,stone)
    for(let j=0;j<14;j++)p(x+(j-6.5)*L/84,6.81,.74,.086,.21,1.52,linen)
   }
   nameplate(p,l,L/12,3.53,7.23,.82,'ФИТНЕС РЕСУРС',ash,linen,.76)
   nameplate(p,l,L*.25,3.53,4.39,.82,'LUCCIO',ash,'#ecc78d',.76)
   for(const x of [L*.24,L*.37]){
    p(x,1.25,3.21,.09,2.5,.11,coffee)
    for(const t of [-1,1])p(x+.96*t,2.31,3.21,2,.1,2.81,cream,-.19*t)
    p(x,.82,3.23,1.5,.09,.85,stone)
    p(x,.36,5,3.41,.66,.69,coffee)
    p(x,.83,5,3.27,.36,.63,'#45663c')
   }
   for(let j=0;j<4;j++){
    const x=L*.65+j*1.13
    for(const s of [-1,1])p(x,.39,3+s*.51,.076,.78,.076,steel)
    p(x,.79,3,.076,.076,1.1,steel)
   }
  })
  span('w113555872',12,11,(L,H,p)=>{
   const step=L/11
   p(L/2,H/2,.06,L,H,.16,'#e7bb34')
   for(let i=0;i<11;i++)for(let j=0;j<8;j++){
    const x=step*(i+.5)
    glass(p,x,2.03+3.31*j+(i===3?1.48:0),.23,i===3?1.22:1.96,1.61,2,linen)
   }
   p(L*.66,2.96,1.08,10.63,.27,2.11,'#dea828')
   glass(p,L*.66,1.41,.53,4.47,2.71,4,linen)
   railing(p,L*.57,6.42)
   railing(p,L*.25,6.42,L*.75)
  })
  span('w27810677',3,2,(L,_,p)=>{
   p(L/2,.71,.18,L,1.52,.22,maroon)
   for(const x of [1.5,L-2])p(x,3.17,.33,.14,6.42,.21,steel)
   p(L/2,6.33,.29,L,.18,.29,steel)
  })
  span('w109392307-p1',4,3,(L,_,p)=>{
   p(L/2,2.91,.13,L,5.93,.28,coffee)
   glass(p,L/2,2.41,.27,L-.85,4.66,46)
   p(L/2,5.87,.38,L,.34,.78,cream)
   for(const t of [.15,.32,.73])p(t*L,4.13,.46,5,.72,.25,red)
   const x=L/2
   glass(p,x,9.9,.41,7.86,8.12,5,coffee)
   arch((u,y,d,...a)=>p(u,y,d+.37,...a),x,13.96,4,'#955740',coffee)
   for(const s of [-1,1])p(x+s*4.01,9.83,.57,.51,8.38,.72,cream)
   for(let j=-6;j<=6;j++)p(x+.61*j,5.19,.93+1.23*Math.cos(j*.23),.67,.34,2.13,cream)
  })
 }
}
