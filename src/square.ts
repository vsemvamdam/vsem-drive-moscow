import type {Street} from './street-kit.ts'
const ivory='#ede5d2',stone='#b8a586',iron='#393434',ochre='#deba70'
export const square:Street={
 facades:{
  w43653907:{style:'russet',colors:['#bc955e']},
  w42747325:{style:'limestone',colors:[ochre]}
 },
 trees:[[1601.8,-2409.5,14.2,4.3],[1621.1,-2404.4,14,4.9],[1629.8,-2417,13.1,4.5],[1635.7,-2423.6,13.6,4.34],
        [1577.2,-2385,13.3,4.2],[1571.4,-2390.7,15.4,4.4],[1565,-2396.2,15.1,4.3],[1558.7,-2402.3,14.1,4.34],[1550.1,-2410,13.2,4.4]],
 detail({span,box}){
  // A continuous pavement on both sides of the metro entrance.
  const paving=(x:number,z:number,x2:number,z2:number,depth:number,color:string)=>{
   const length=Math.hypot(x2-x,z2-z),dx=(x2-x)/length,dz=(z2-z)/length
   const n=Math.ceil(length/1.58),m=Math.ceil(depth/1.58)
   for(let i=0;i<n;i++)for(let j=0;j<m;j++){
    const u=length*(i+.5)/n,d=depth*(j+.5)/m
    box(x+dx*u-dz*d,z+dz*u+dx*d,.007,length/n+.004,.144,depth/m+.004,-Math.atan2(dz,dx),color)
   }
  }
  paving(1642.32,-2319.76,1607.63,-2351.68,10.43,'#928987')
  paving(1634.61,-2382.49,1682.27,-2338.71,9.02,'#b09b85')
  paving(1583.3,-2432.41,1614.21,-2403.87,6.53,'#a39d90')
  // Metro exit outside building 16, with the red M and exit number.
  span('w43653906',5,3,(_len,_height,put,label)=>{
   const x=58.3,d=6.96
   put(x,2.78,d,4.61,.24,2.78,'#a09179')
   put(x,2.51,d+1.38,4.61,.34,.18,ivory)
   for(const s of [-1,1]){
    put(x+s*2.19,1.08,d,.22,3.25,2.63,stone)
    put(x+s*2.19,1.38,d,.23,2.48,2.33,'glass')
   }
   put(x,1.06,d-1.22,4.21,3.22,.12,'#373432')
   put(x-2.74,1.71,d+1.19,.085,4.65,.085,iron)
   put(x-2.74,3.81,d+1.19,1.11,.82,.13,'#f2efdf')
   label(x-2.74,3.81,d+1.29,1.07,.78,'М  3','#f2efdf','#cf1125')
  })
  const bank='w43653907'
  for(const [i,j] of [[16,13],[1,16]]){
   span(bank,i,j,(len,h,put,label)=>{
    put(len/2,1.61,.23,len,4.45,.47,'#b9a58a')
    put(len/2,10.31,.13,len,.24,.42,ivory)
    put(len/2,14.33,.24,len,.32,.53,ivory)
    for(let x=.24;x<len;x+=.68)put(x,14.04,.22,.17,.29,.32,ivory)
    for(let y=.21;y<3.8;y+=.54)put(len/2,y,.47,len,.015,.016,stone)
    if(i===1){
     for(const [a,b,name,bg,fg] of [
      [.02,.31,'РУССКИЙ СТАНДАРТ','#b8232c',ivory],
      [.32,.56,'ОБУВЬ','#913331',ivory],
      [.57,.78,'FRANCESCO DONNI','#6c3a33',ivory],
      [.79,.995,'ЦВЕТЫ МОСЦВЕТОК','#d4b98b','#ad1118']
     ] as const){
      const w=(b-a)*len,u=(a+b)*len/2
      put(u,1.63,.47,w-.38,2.76,.16,'glass')
      put(u,3.49,.5,w,.66,.21,bg)
      label(u,3.49,.618,w,.66,name,bg,fg)
      for(let k=a*len;k<b*len;k+=1.44)put(k,1.61,.61,.07,2.81,.08,ivory)
      put(u,.095,1.15,w,.19,1.28,stone)
     }
     label(len-1.3,4.65,.18,.96,.42,'18','#25549a',ivory)
     for(const x of [6,10.8]){
      put(x,1.43,7.1,.1,2.86,.11,iron)
      put(x,.27,7.1,.19,.54,.21,stone)
     }
     put(8.4,2.86,7.63,5.1,.17,1.58,'#a1a6a8')
     put(8.4,.62,7.45,3.46,.16,.57,'#70503d')
     put(6.7,1.48,7.1,1.08,2.33,.09,'glass')
    }else{
     for(const x of [len*.41,len*.72]){
      put(x,2.46,.48,2.11,2.72,.21,'glass')
      put(x,3.91,.56,3.16,.87,.29,x<len*.5?'#6e2532':iron)
      if(x>len*.5)label(x,3.91,.72,3.15,.78,'SURF COFFEE','#18191b',ivory)
      for(let k=0;k<9;k++)put(x,1.5-k*.175,.66+k*.33,2.29,.23,.38,x<len*.5?'#855439':stone)
      for(const s of [-1,1])for(let k=0;k<9;k+=2)put(x+s*1.09,2.02-k*.175,.66+k*.33,.059,1.04,.066,iron)
     }
     for(let k=0;k<3;k++){
      const u=1.8+k*2.8
      put(u,1.53,4,.073,3.12,.085,iron)
      put(u,.64,4,1.32,.12,.74,'#997556')
      for(let e=0;e<5;e++)put(u,2.63+e*.09,4,2.84-e*.47,.091,2.84-e*.47,ivory)
     }
    }
   })
  }
  // Ochre corner building. Three entrance axes align with mapped door nodes.
  const manor='w42747325'
  span(manor,15,11,(len,h,put,label)=>{
   put(len/2,.09,.12,len,.94,.24,'#856250')
   for(const y of [3.24,7.83,7.99])put(len/2,y,.17,len,.165,.38,ivory)
   for(const x of [len/6,len/2,len*5/6]){
    put(x,1.65,.17,2.16,3.29,.35,ivory)
    put(x,1.12,.37,1.34,2.22,.13,'#502a27')
    for(const s of [-1,1]){
     put(x+s*1.05,1.68,.37,.22,3.44,.24,ivory)
     put(x+s*.68,3.59,.35,1.61,.14,.36,ivory,-s*.35)
    }
    put(x,5.75,.096,1.78,4.74,.25,ivory)
    for(const y of [4.53,6.64]){
     put(x,y,.24,1.12,1.36,.09,'glass')
     put(x,y,.3,.049,1.36,.04,iron)
     put(x,y+.25,.3,1.1,.051,.04,iron)
    }
   }
   for(const u of [len*.26,len*.42,len*.58,len*.74]){
    put(u,5.94,.5,1.83,.19,1.18,ivory)
    for(let i=-6;i<7;i++)put(u+i*.14,6.41,1.05,.028,.88,.041,iron)
    put(u,6.89,1.05,1.83,.079,.074,iron)
   }
   label(2.4,2.96,.26,2.5,.41,'KDL','#922d39',ivory)
  })
  for(let i=16;i<21;i++)span(manor,i,i-1,(len,h,put)=>{
   put(.08,5.61,.27,.39,4.64,.4,ivory)
   put(len*.5,7.95,.29,len+.17,.51,.66,ivory)
   put(len*.5,3.08,.69,len+.48,.54,1.38,iron)
   put(len*.5,1.47,.24,len-.1,2.81,.52,'glass')
  })
  for(const [x,z] of [[1586,-2371],[1584.4,-2367.6]]){
   box(x,z,1.49,.078,3,.08,0,ivory)
   box(x,z,.75,1.37,.12,.81,.74,stone)
   for(let j=0;j<5;j++)box(x,z,2.6+j*.13,3-j*.52,.13,3-j*.52,.74,ivory)
  }
 }
}
