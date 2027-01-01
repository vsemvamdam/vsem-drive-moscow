import type {Street} from './street-kit.ts'

const ivory='#f4f1e9',rose='#df548d',steel='#787e7d'

export const bir:Street={
 facades:{
  w27729412:{style:'facade',colors:['#d9cf98']},
  w27729413:{style:'facade',colors:['#e8d8a5']},
  w27729426:{style:'russet',colors:['#c4b49b']},
  w27729427:{style:'russet',colors:['#c7b79d']},
  w27811018:{style:'ivory',colors:['#deb362']},
  w27811017:{style:'ivory',colors:['#dfc699']},
  w85514249:{style:'ivory',colors:['#c38580']}
 },
 // Estimated canopy and trunk positions, leaving the drive and footways clear.
 trees:[
  [1239.4,-2737.2,15,4.4],[1248.6,-2736.7,16,4.6],[1254.6,-2722.7,14,4.1],
  [1283.5,-2695.7,14,3.8],[1293.8,-2686.3,16,4.2],[1303,-2686,13,3.8],
  [1309.4,-2672.1,15,4.2],[1324.9,-2658,14,4],[1335.3,-2648.6,15,4.3],
  [1275.5,-2662.6,14,4],[1244.3,-2690.7,15,4.5],[1233.4,-2707.4,15,4.7],
  [1226.1,-2720,16,4.3],[1213.3,-2726.9,14,4.1],
  // Low planting in the front garden at 37.
  [1263.8,-2675.1,1.6,1.45],[1262.4,-2676.4,1.8,1.6],[1260.9,-2677.9,1.7,1.55],
  [1259.3,-2679.1,1.5,1.42],[1257.8,-2680.4,1.55,1.5],[1256.4,-2681.8,1.85,1.5],
  [1254.9,-2683.1,1.7,1.6],[1253.4,-2684.5,1.5,1.48],
  [1128.1,-2846.3,5.3,2.1],[1133.1,-2839.9,1.7,1.45],[1136,-2837.2,1.85,1.6],
  [1139,-2834.6,1.53,1.57],[1142,-2831.9,5.4,2],[1145,-2829.3,1.7,1.6],
  [1148,-2826.6,1.6,1.48],[1151,-2824,1.67,1.5],[1154,-2821.3,5.7,2.3],
  [1157,-2818.7,1.53,1.51],[1160,-2816,1.62,1.56],[1163,-2813.3,1.71,1.48],
  [1166,-2810.7,5.45,2.2],[1171.9,-2805.4,1.7,1.6],[1174.9,-2802.7,1.65,1.5],
  [1193.4,-2793.4,5.84,2.3]
 ],
 detail({span,box}){
  // The source rings of the two towers are rectangular. An arc in the local
  // facade plane supplies the curved curtain wall, without moving the footprint.
  for(const [id,start,end] of [['w27811018',2,1],['w27811018',1,4],
                               ['w27811017',4,2],['w27811017',2,1]] as const){
   span(id,start,end,(w,h,put)=>{
    const left=id==='w27811018',stone='#f2ead8',frame='#107b8c'
    const top=6.5,heads=Math.round(w/4.36),bay=w/heads
    put(w/2,2.92,.098,w,7.13,.23,stone)
    put(w/2,.21,.22,w,.76,.37,'#a59a8a')
    for(let i=1;i<=12;i++)put(w/2,.35+i*.47,.222,w,.028,.038,'#b4aa9c')
    put(w/2,top-.11,.26,w,.31,.59,ivory)
    for(let i=0;i<heads;i++){
     const x=(i+.5)*bay,r=bay*.286
     put(x,2.56,.265,r*2,2.87,.08,'glass')
     for(let j=0;j<12;j++){
      const a=Math.PI*j/12,b=Math.PI*(j+1)/12
      const dx=r*(Math.cos(a)-Math.cos(b)),dy=r*(Math.sin(b)-Math.sin(a))
      const u=x-r*Math.cos(a)+dx/2,dh=r*Math.sin(a)+dy/2
      put(u,4+dh*.5,.265,dx+.004,dh+.025,.08,'glass')
      put(u,4+dh,.345,Math.hypot(dx,dy)+.037,.175,.18,ivory,Math.atan2(dy,dx))
     }
     for(const s of [-1,1])put(x+s*r,2.54,.345,.18,2.92,.18,ivory)
     for(const s of [-.5,0,.5])put(x+s*r,2.56,.32,.068,2.86,.056,'#766a5d')
     put(x,4,.32,r*2,.082,.068,'#766a5d')
     put(x,1.11,.35,2*r+.42,.18,.37,ivory)
    }
    const radius=w*.404,angle=.876,panes=12,rise=(h-top)/20
    const arc=(a:number)=>[w/2+radius*Math.sin(a),.29+radius*(Math.cos(a)-Math.cos(angle))]
    for(let i=0;i<panes;i++){
     const a=angle*(2*i/panes-1),b=a+2*angle/panes
     const [x,z]=arc(a),[next,nz]=arc(b),yaw=(a+b)*.5
     const length=Math.hypot(next-x,nz-z),u=(x+next)*.5,d=(z+nz)*.5
     put(u,(top+h)/2,d,length+.014,h-top,.12,'glass',0,yaw)
     for(let level=0;level<=20;level++){
      const y=top+rise*level
      put(u,y,d,length+.047,.274,.33,stone,0,yaw)
      put(u,y+.196,d,length+.033,.113,.185,left||i%3===1?frame:'#924c5c',0,yaw)
     }
     put(x,(h+top)/2,z,.135,h-top,.21,left||i%3===1?frame:'#974c5d',0,a)
    }
    const [x,z]=arc(angle)
    put(x,(h+top)/2,z,.135,h-top,.21,frame,0,angle)
    for(const s of [-1,1])put(w/2+s*(x-w/2),(h+top)/2,.12,.18,h-top,.39,frame)
    if(!left&&start===2){
     // Stepped parapet and central rooftop lantern. Heights are estimates.
     for(const [width,depth,y,rise] of [[21.2,17.8,0,1.65],[13.2,12.3,1.65,1.75],[6.4,6.4,3.4,2.3]]){
      put(w/2,h+y+rise/2,-12.6,width,rise,depth,'#e1c9a2')
      put(w/2,h+y+rise,-12.6,width+.52,.19,depth+.52,stone)
     }
     for(const s of [-1,1]){
      put(w/2+s*3.2,h+4.5,-12.6,.12,1.68,5.48,'glass')
      put(w/2,h+4.5,-12.6+3.2*s,5.48,1.68,.12,'glass')
     }
    }
   })
  }
  for(const [a,b] of [[8,7],[7,6],[6,5]])span('w85514249',a,b,(w,h,put)=>{
   put(w*.5,h-.47,.12,w,.92,.33,'#d18e87')
   put(w*.5,h,.21,w,.19,.5,ivory)
   put(w*.5,h+.94,.15,w,.15,.35,ivory)
   const n=Math.round(w/.39)
   for(let j=0;j<n;j++){
    const x=w*(j+.5)/n
    put(x,h+.46,.15,.104,.84,.144,ivory)
    put(x,h+.32,.15,.179,.32,.186,ivory)
   }
  })
  // Existing OSM fence along the pavement, w94711901.
  {
   const x=1123.695,z=-2845.921,dx=73.358,dz=65.091,yaw=-Math.atan2(dz,dx)
   const count=42,w=Math.hypot(dx,dz)/count,black='#212120',gold='#d6ad53'
   for(let i=0;i<=count;i++){
    const a=x+dx*i/count,b=z+dz*i/count
    box(a,b,.96,.113,1.98,.113,yaw,black)
    box(a,b,1.97,.158,.105,.158,yaw,gold)
    box(a,b,2.08,.072,.185,.072,yaw,gold)
    if(i===count)continue
    for(const y of [.19,1.63])box(a+dx/count*.5,b+dz/count*.5,y,w,.068,.077,yaw,black)
    for(let j=1;j<8;j++){
     const px=a+dx/count*j/8,pz=b+dz/count*j/8
     box(px,pz,.91,.03,1.7,.03,yaw,black)
     box(px,pz,1.8,.067,.148,.067,yaw,gold)
    }
   }
  }
  // Keep the original window openings and frame them in terracotta on the ground floor.
  for(const [start,end] of [[5,4],[4,3],[3,2]]){
   span('w27729412',start,end,(w,h,put)=>{
    const wall='#853e2e',n=Math.max(1,Math.round(w/3.13)),pitch=w/n
    const sill=1.37,rise=(h-sill)/6,base=sill+rise*.236,top=sill+rise*.84
    put(w/2,(base-1.43)/2,.026,w,base+1.43,.07,wall)
    put(w/2,(top+sill+rise)/2,.026,w,sill+rise-top,.07,wall)
    for(let i=0;i<=n;i++){
     const half=i===0||i===n
     put(i*pitch+(i===0?.103:i===n?-.103:0)*pitch,(top+base)*.5,.026,pitch*(half?.206:.412),top-base,.07,wall)
    }
    put(w/2,sill+rise,.085,w,.14,.22,'#b87e5b')
   })
  }
  span('w27729412',3,2,(w,h,put)=>{
   const x=w*.5,base=1.37+2*(h-1.37)/6
   put(x,base,.62,3.58,.16,1.28,'#b3aa98')
   put(x,base+.52,1.16,3.44,.93,.15,ivory)
   put(x,base+1.68,1.16,3.44,1.39,.1,'glass')
   for(const dy of [1,2.34])put(x,base+dy,1.23,3.49,.085,.11,ivory)
   for(let j=-2;j<=2;j++)put(x+j*.845,base+1.68,1.23,.071,1.42,.11,ivory)
   for(const s of [-1,1]){
    put(x+s*1.68,base+.52,.57,.1,.93,1.15,ivory)
    put(x+s*1.68,base+1.68,.57,.1,1.36,1.15,'glass')
   }
   put(x,base+2.41,.61,3.58,.11,1.46,ivory)
  })
  for(const [start,end] of [[4,2],[2,17]])span('w27729413',start,end,(w,_h,put)=>{
   put(w/2,-.25,.014,w,2.1,.094,'#36353a')
   put(w/2,.79,.055,w,.08,.18,'#56545a')
  })
  span('w27729413',2,1,(_w,_h,put,label)=>{
   const x=4.2
   put(x,1.8,.13,2.45,2.33,.24,'glass')
   for(const dx of [-1.18,0,1.18])put(x+dx,1.8,.29,.088,2.33,.12,ivory)
   put(x,2.98,.3,2.45,.09,.1,ivory)
   put(x,3.15,1.28,4.5,.21,2.66,rose)
   put(x,3.11,2.58,4.55,.39,.14,rose)
   label(x,3.17,2.69,3.58,.36,'Подружка',rose,ivory)
   label(x+3.8,3.16,.19,3.6,.57,'косметика','#e8d8a5',ivory)
   put(19.6,3.03,.99,4.15,.41,2.09,'#36353a')
   label(19.6,3.03,2.06,3.06,.38,'Суши стор','#36353a',ivory)
   for(let i=0;i<4;i++)put(x,.57-i*.145,.86+i*.31,3.72,.16,1.74,'#998d81')
   for(const s of [-1,1]){
    const u=x+s*1.78
    for(let i=0;i<4;i++)put(u,1.1-i*.145,1.68+i*.31,.05,.94,.05,steel)
    for(let i=0;i<12;i++)put(u,1.57-i*.048,1.68+i*.103,.061,.087,.13,steel)
    put(u,1.57,.88,.06,.07,1.62,steel)
    for(const [z,y] of [[1.68,1.8],[2.62,1.37]]){
     for(let i=-2;i<=2;i++){
      const r=.43*Math.sqrt(1-(i/2.49)**2)
      put(u,y+i*.085,z,r,.088,r,rose)
     }
    }
   }
  })
  // White surrounds follow the window pitch of the brick elevation.
  for(const [id,start,end] of [['w27729426',5,4],['w27729427',1,0],['w27729427',2,1]] as const){
   span(id,start,end,(w,h,put)=>{
    const centre=id==='w27729426',side=start===2,base=centre?'#54352d':'#652f32'
    const n=Math.round(w/3.26),pitch=w/n,rise=(h-.56)/5
    const arch=(x:number,y:number,rx:number,ry:number,depth:number,c:string,count:number,filled=false)=>{
     for(let i=0;i<count;i++){
      const a=Math.PI*i/count,b=Math.PI*(i+1)/count
      const dx=rx*(Math.cos(a)-Math.cos(b)),dy=ry*(Math.sin(b)-Math.sin(a))
      const u=x-rx*Math.cos(a)+dx*.5,v=ry*Math.sin(a)+dy*.5
      if(filled)put(u,y+v/2,depth/2,dx+.003,v+.1,depth,c)
      else put(u,y+v,depth/2,Math.hypot(dx,dy)+.035,.146,depth,c,Math.atan2(dy,dx))
     }
    }
    put(w/2,-.04,.032,w,1.43,.091,base)
    put(w/2,1.34,.043,w,.18,.17,ivory)
    put(w/2,.56+rise*3,.07,w,.19,.23,ivory)
    put(w/2,h-.17,.15,w,.31,.41,ivory)
    const teeth=Math.round(w/.46)
    for(let i=0;i<teeth;i++)put((i+.5)*w/teeth,h-.424,.097,.205,.26,.29,ivory)
    for(const s of [-1,1]){
     for(let i=0;i<24;i++){
      const length=i%2?.46:.71
      put(s===1?w-length/2:length/2,.93+i*.609,.055,length,.56,.157,ivory)
     }
    }
    for(let i=0;i<n;i++){
     const x=(i+.5)*pitch,r=pitch*.244
     if(!centre&&!side&&i===0){
      put(x,1.22,.105,r*2,2.62,.21,'#3f3834')
      arch(x,2.51,r+.31,.57,1.71,'#80392c',17)
      for(const s of [-1,1])put(x+s*r,1.35,.18,.098,2.49,.21,ivory)
      continue
     }
     arch(x,2.58,r,.74,.169,ivory,10)
     for(const s of [-1,1])put(x+s*r,1.97,.069,.156,1.29,.149,ivory)
     if(!centre){
      for(const v of [-.5,0,.5])put(x+v*r,2.16,.048,.026,1.55,.045,'#524947')
      put(x,2.15,.04,r*1.77,.034,.044,'#524947')
     }
     if(centre&&(i===2||i===5||i===n-3||i===n-6)){
      for(const j of [1,2,3,4]){
       const y=.64+rise*j
       put(x,y,.42,2.28,.135,.92,'#877d72')
       put(x,y+.99,.86,2.22,.063,.078,'#292628')
       for(let k=-5;k<=5;k++)put(x+.216*k,y+.54,.86,.035,.9,.044,'#292628')
       for(const s of [-1,1])put(x+s*1.08,y+.99,.43,.059,.063,.87,'#292628')
      }
     }
    }
    if(centre){
     arch(w/2,h,3.69,2.14,.82,'#c4b49b',43,true)
     arch(w/2,h,3.73,2.18,.93,ivory,29)
     for(const s of [-1,1]){
      const x=w/2+3.66*s
      put(x,h+.38,.24,.39,.79,.52,ivory)
      put(x,h+1.16,.24,.095,1.16,.095,'#615850')
     }
    }
   })
  }
  // The two metal grilles follow the existing fence segments beside the open drive.
  for(const [x,z,dx,dz] of [[1272.18,-2724.035,4.862,3.706],[1279.64,-2715.297,4.467,4.062]]){
   const yaw=-Math.atan2(dz,dx),w=Math.hypot(dx,dz),bars=Math.round(w/.152)
   for(let i=0;i<=bars;i++){
    const post=i===0||i===bars||i===Math.round(bars*.5),size=post?.105:.025
    box(x+dx*i/bars,z+dz*i/bars,1.02,size,post?2.16:1.85,size,yaw,steel)
   }
   for(const y of [.16,1.55,1.92])box(x+dx/2,z+dz/2,y,w,.061,.058,yaw,steel)
  }
  for(const [x,z] of [[1273.4,-2721.8],[1275,-2720.6]]){
   box(x,z,.17,1.5,.34,.55,-.65,'#b03223')
   box(x,z,.5,1.48,.42,.33,-.65,'#d43d28')
  }
 }
}
