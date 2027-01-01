import type {Street} from './street-kit.ts'

type Draw = Parameters<Parameters<NonNullable<Street['detail']>>[0]['span']>[3]
type Put = Parameters<Draw>[2]
const ivory='#f4efe5',plum='#793d39',iron='#453d38',steel='#a6a6a0',blue='#274786',gas='#d6a747'
const bay=(p:Put,x:number,y:number,w:number,h:number,c=ivory,z=.27,n=2)=>{
 p(x,y,z,w,h,.1,'glass')
 for(let i=0;i<=n;i++) p(x+w*(i/n-.5),y,z+.08,.065,h,.07,c)
 for(const f of [-.5,.26,.5]) p(x,y+h*f,z+.08,w+.08,.075,.07,c)
}
function arc(p:Put,x:number,y:number,r:number,c=ivory,z=.39,width=.18,rise=r,thickness=.19){
 const step=Math.PI/12
 for(let i=0;i<12;i++){
  const a=(i+.5)*step,dx=r*Math.sin(a),dy=rise*Math.cos(a)
  p(x+r*Math.cos(a),y+rise*Math.sin(a),z,Math.hypot(dx,dy)*step+.04,width,thickness,c,Math.atan2(-dy,dx))
 }
}
function unit(p:Put,x:number,y:number){
 p(x,y,.41,.82,.52,.54,'#dad7c9')
 p(x-.14,y,.7,.43,.43,.06,'#636566')
 for(let i=-2;i<=2;i++)p(x-.14,y+.075*i,.74,.41,.016,.025,steel)
}
function wall(p:Put,L:number,c:string,b=plum,h=1){
 p(L/2,2.17,.065,L,4.65,.17,c)
 p(L/2,h*.5-.14,.17,L,h+.28,.1,b)
 p(L/2,h,.205,L,.106,.21,b)
}
function bars(p:Put,x:number,y:number,w:number,h:number,c=iron){
 for(let i=-3;i<=3;i++)p(x+i*w/7,y,.48,.026,h,.047,c)
 for(const side of [-1,1])p(x,y+side*h*.42,.49,w,.042,.06,c)
}
function opening(p:Put,x:number,h:number,grill=false,frame=ivory,round=true){
 p(x,h+1.24,.2,2,2.42,.13,ivory)
 if(round){
  p(x,h+2.45,.22,1.62,.38,.13,ivory)
  arc(p,x,h+2.43,.86,ivory,.28,.28,.34)
 }
 bay(p,x,h+1.41,1.44,1.77,frame,.31)
 p(x,h+.48,.37,1.63,.1,.35,ivory)
 if(grill)bars(p,x,h+1.41,1.44,1.77)
}
function flights(p:Put,x:number,n:number,w:number,rails=false){
 for(let i=0;i<n;i++)p(x,(n-i-.5)*.15,1.06+.15*i,w,.15,1.8+.3*i,'#938d87')
 if(rails)for(const s of [-1,1]){
  const u=x+s*(w/2-.08)
  for(let i=0;i<=n;i++)p(u,(n-i)*.15+.45,1.78+.3*i,.05,.9,.05,steel)
  for(let i=0;i<n;i++)p(u,(n-i)*.15+.87,1.93+.3*i,.06,.07,.36,steel)
 }
}
function balconies(p:Put,xs:number[],shade:string,enclosed=false,y0=6.78){
 for(const x of xs)for(let j=0;j<3;j++){
  const y=y0+3.18*j
  p(x,y,.64,3.12,.18,1.32,ivory)
  for(const s of [-1,0,1])p(x+s*1.17,y-.26,.46,.19,.39,.73,ivory)
  if(!enclosed&&j===0){
   barsFront(p,x,y,3,1.24)
   continue
  }
  p(x,y+.55,1.25,3.07,.97,.095,j===1?ivory:shade)
  p(x,y+1.07,1.25,3.1,.08,.15,iron)
  if(enclosed&&j!==1)bay(p,x,y+2.04,3,1.9,j?iron:ivory,1.25,4)
 }
}
function barsFront(p:Put,x:number,y:number,w:number,d:number){
 for(let i=-6;i<=6;i++)p(x+i*w/12,y+.51,d,.04,.98,.04,iron)
 for(const h of [.18,.98])p(x,y+h,d,w,.06,.066,iron)
}
function passage(p:Put,x:number,r:number){
 for(const side of [-1,1])p(x+side*r,1.48,.24,.28,3,.42,ivory)
 arc(p,x,2.98,r,ivory,.24,.28,1.58,.42)
 arc(p,x,2.98,r+.16,ivory,.33,.11,1.7,.25)
}
function guards(p:Put,xs:number[],d:number){
 for(const x of xs)for(let i=0;i<6;i++){
  const a=Math.PI*i/3
  p(x+.28*Math.sin(a),.65,d+.28*Math.cos(a),.25,1.3,.056,'#a68151',0,a)
 }
}
function rustication(p:Put,L:number,c:string,light:string){
 for(let x=2.91;x<L-1;x+=3.1)for(let j=0;j<9;j++){
  const y=.62+.45*j
  p(x,y,.186,.76,.39,.081,c)
  for(const s of [-1,1])p(x+s*.17,y+.04,.237,.41,.17,.045,light,-s*.41)
 }
}
export const pes2:Street={
 facades:{
  w48239640:{style:'ivory',colors:['#e0cb92']},
  w546415119:{style:'ivory',colors:['#ddc690']},
  w546415122:{style:'ivory',colors:['#d8bb7d']},
  w35014597:{style:'ivory',colors:['#eae1c6']},
  w27931756:{style:'ivory',colors:['#d5a77b']},
  w35014503:{style:'ivory',colors:['#d7bfa3']},
  w546416294:{style:'ivory',colors:['#c4af88']},
  w27931752:{style:'ivory',colors:['#d9b68b']},
  w546416293:{style:'ivory',colors:['#c8b697']},
  w27931749:{style:'ivory',colors:['#cbb58c']},
  w48239643:{style:'ivory',colors:['#c9a372']},
  w672721381:{style:'ivory',colors:['#d8bd91']}
 },
 estimatedRetail:{w27931756:[8],w35014503:[3],w35014597:[3],w48239640:[1],w48239643:[4]},
 trees:[
  [3320.5,-2359.66,7,2.1],[3317.47,-2361.23,4,1.6],[3311.56,-2363.92,2,1.1],[3173.16,-2561.23,15,4.4],
  [3095.11,-2601.45,13,3.9],[3104.98,-2596.58,11,3.4],[3104.14,-2482.23,17,4.4],[3097.85,-2484.56,14,3.9],
  [3092.95,-2486.59,16,4.1],[3088.53,-2488.97,13,3.9],[3133.16,-2446.87,5,1.4],[3131.2,-2447.65,5,1.5],
  [3128.79,-2448.86,5,1.5],[3127.19,-2449.7,4,1.2],[3125.2,-2450.39,6,1.7],[3102.59,-2460.58,5,1.9],
  [3046.53,-2488.25,7,1.9],[3044.42,-2489.18,4,1.45],[3042.86,-2489.86,5,1.5],[3041.03,-2490.66,10,3.2],
  [3039.11,-2491.51,5,1.6],[3173.13,-2215.27,13,3.8],[3174.71,-2216.91,2,1.5],[3181.75,-2219.85,10,2.8],
  [3182.95,-2219.39,2,1.9],[3184.92,-2219.79,2,1.6],[3186.63,-2220.33,3,1.75],[3188.4,-2220.04,13,3.8],
  [3190.07,-2221.4,2,1.6],[3035.62,-2171.76,14,4.1]
 ],
 detail({span}){
  // 2-я Песчаная, три крыла у восточного конца бульвара.
  for(const [id,i,j,x,c] of [
   ['w48239640',0,15,17.5,'#e0cb92'],
   ['w546415119',4,3,25.2,'#ddc690'],
   ['w546415122',9,8,28.2,'#d8bb7d']
  ] as const)span(id,i,j,(L,H,p,l)=>{
   const shop=id==='w546415119',south=id==='w546415122'
   wall(p,L,c,plum,south ? .34 : .72)
   for(let u=x-8*3.03;u<L-1;u+=3.03){
    if(u<1.2||Math.abs(u-x)<1)continue
    opening(p,u,south ? .42 : .78,shop||Math.round(u)%3===0,ivory,Math.round(u)%4!==0)
    if(!south){
     p(u,.08,.62,1.61,.17,1.12,plum)
     p(u,.18,.63,1.4,.04,.86,iron)
    }
   }
   for(const u of [x-9.1,x-3.02,x+4.6,x+10.6])unit(p,u,shop?4.83:5.39)
   for(const u of [x-11,x+4.5])p(u,5.96,.51,.13,12,.15,steel)
   if(shop||south)p(L/2,3.56,.53,L,.065,.073,gas)
   balconies(p,[x-12.1,x-6.06,x,x+6.06,x+12.1],'#993f3d',true)
   if(shop){
    const burgundy='#854539'
    p(x,1.89,.28,3.6,3.93,.31,burgundy)
    for(const s of [-1,1]){
     p(x+s*1.56,1.83,.53,.32,3.67,.38,'#693431')
     p(x+s*1.05,1.41,.66,.11,2.83,.12,'#634334')
     for(let k=0;k<6;k++)p(x+s*(.75+.095*k),2.71+.2*Math.cos(k*2),.72,.22,.37,.21,k%2?'#c66d96':'#efabc0',s*.52)
    }
    p(x,3.92,.66,3.94,.14,1.24,ivory)
    p(x,4.85,1.18,3.94,.12,.22,ivory)
    for(let k=-6;k<=6;k++)p(x+.3*k,4.39,1.17,.122,.91,.15,ivory)
    bay(p,x,1.35,1.63,2.44,ivory,.52)
    flights(p,x,1,3.6)
    l(x,2.86,.86,1.9,.38,'ЦВЕТЫ',burgundy,ivory)
    for(const [u,name] of [[x-9.1,'ШАРИКИ'],[x-6.06,'ЦВЕТЫ']] as const)
     l(u,.52,.45,1.48,.31,name,plum,ivory)
    p(x+5.7,.84,1.09,5.5,1.86,2.01,burgundy)
    p(x+5.7,1.82,1.1,5.71,.13,2.31,'#71332e')
    for(const u of [x+4.4,x+7]){
     bay(p,u,.68,1.12,1.04,iron,2.14)
     for(let k=-3;k<=3;k++)p(u+.15*k,.68,2.29,.03,1.03,.04,iron)
    }
    l(x+4.43,1.52,2.12,1.33,.33,'АТЕЛЬЕ',burgundy,ivory)
    for(const u of [x-4.5,x+3.8,x+4.7])unit(p,u,2.8)
   }else if(south){
    p(x,1.51,.24,3.6,3.14,.26,ivory)
    p(x,3.16,.49,3.83,.16,.95,ivory)
    for(const s of [-1,1]){
     p(x+s*1.56,1.58,.45,.27,3.08,.22,ivory)
     p(x+s*.43,1.19,.42,.84,2.38,.16,'#7f4031')
     for(let t=0;t<3;t++)p(x+s*.43,.46+t*.73,.52,.62,.54,.07,'#904e3c')
    }
    p(x,3.88,1.12,3.53,1,.11,'#a68461')
    bay(p,x,5.38,3.56,2.05,ivory,1.12,4)
    p(x+4.6,2.67,.56,.068,1.81,.078,gas)
   }else{
    p(x,1.85,.21,2.14,3.11,.12,ivory)
    bay(p,x,1.85,1.63,2.36)
    flights(p,x,4,3.18,true)
    arc(p,x,3.35,.99,steel,.82,.093,.72,1.67)
   }
  },true)

  // Чередование узких и арочных пролётов на противоположных сторонах бульвара.
  for(const [id,i,j,wallColor,relief] of [
   ['w35014597',2,1,'#e9dec2','#d3c6a1'],
   ['w27931756',7,6,'#d5a77b','#b78662']
  ] as const)span(id,i,j,(L,H,p,l)=>{
   const drug=id==='w35014597'
   wall(p,L,wallColor,drug?'#968878':'#804c43',.37)
   rustication(p,L,relief,wallColor)
   const start=drug?1.65:1.31,entrances=drug?[13]:[12,19]
   for(let i=0;i<(L-start-1)/3.1;i++){
    const x=start+i*3.1,arched=drug?i%2===1:i%2===0,w=arched?2.11:1.54
    const door=entrances.includes(i)
    for(const side of [-1,1])p(x+side*(w/2+.08),2,.35,.18,3.39,.19,ivory)
    p(x,.34,.36,w+.33,.16,.24,ivory)
    if(arched){
     for(let k=-5;k<=5;k++){
      const t=k/5.5,h=w*.5*Math.sqrt(1-t*t)
      p(x+t*w/2,3.54+h/2,.3,w/11+.006,h,.095,'glass')
     }
     arc(p,x,3.53,w/2+.08,ivory,.413,.2)
    }else p(x,3.64,.37,w+.33,.21,.27,ivory)
    if(door){
     p(x,1.78,.32,w,3.52,.21,ivory)
     p(x,1.42,.45,1.43,2.51,.145,drug?'#6b4333':'#3f3531')
     p(x+.46,1.37,.54,.13,.07,.055,steel)
     flights(p,x,1,2.68)
     if(!drug){
      arc(p,x,2.88,1.15,'#241f20',1.09,.096,.4,1.98)
      for(const s of [-1,1]){
       p(x+s*1.1,2.37,.5,.068,1.09,.09,iron)
       arc(p,x+s*.91,2.48,.216,iron,.66,.041)
      }
     }
    }else{
     bay(p,x,1.99,w,3.11,drug?ivory:iron,.31,drug?2:3)
     if(!drug){
      bars(p,x,1.33,w,1.75)
      p(x,2.46,.49,w,.56,.08,'#564e45')
     }
    }
   }
   balconies(p,drug?[10.95,29.55,41.95,54.35,66.75]:[7.51,16.81,26.11,35.41,44.71,50.91,60.21],drug?'#a84437':iron,false,7.34)
   for(const x of drug?[30,36.15,44.15,57]:[9,23,46.15,52.45,58.65])p(x,6.7,.56,.13,13.4,.17,steel)
   p(L/2,4.87,.4,L,.066,.071,gas)
   if(drug){
    const x=35.75
    for(const u of [32,37.33])for(const y of [3.76,4.44])unit(p,u,y)
    l(x,3.05,.63,2.4,.38,'АПТЕКА   ГОРЗДРАВ','#344635',ivory)
    for(const [u,y] of [[x,1.94],[x+3.18,4.21],[x,3.05]]){
     const size=y===3.05 ? .22 : .55
     p(u,y,.7,size,.33*size,.09,'#2ec259')
     p(u,y,.71,.33*size,size,.09,'#2ec259')
    }
    p(39.9,2.98,.45,.061,3.77,.08,gas)
   }else{
    for(const x of [41.6,44.7,48,51,54,57.1,63.4])
     for(const h of [2.32,3.15,4.03])unit(p,x,h)
    l(65.53,2.92,.57,1.2,.31,'4',blue,ivory)
   }
  },true)
  span('w35014503',4,3,(L,H,p)=>{
   wall(p,L,'#d7bfa3','#963d30',1.03)
   for(let i=0;i<11;i++){
    const x=1.6+i*3.48
    p(x,2.01,.21,2.26,2.02,.13,ivory)
    arc(p,x,3.07,.995,ivory,.35,.26)
    bay(p,x,2.48,1.6,1.42,'#8a502e',.32)
    for(let k=-4;k<=4;k++){
     const h=.81*Math.sqrt(1-(k/4.5)**2)
     p(x+k*.18,3.17+h*.5,.316,.187,h,.11,'glass')
    }
    p(x,1.72,.38,1.84,.13,.39,ivory)
    for(const dir of [1,-1])arc(p,x,1.373,.173,ivory,.34,.062,dir*.173)
    if(i%3!==1)bars(p,x,2.62,1.64,1.74,'#734733')
   }
   balconies(p,[5.08,15.52,25.96,32.92],plum)
  },true)
  span('w546416294',1,0,(L,H,p,l)=>{
   wall(p,L,'#c4af88','#935946',1.79)
   for(let i=0;i<5;i++){
    const u=1.28+2.73*i
    opening(p,u,1.86,false,ivory,i%2===0)
    if(i!==2)bay(p,u,.96,1.21,1.11)
   }
   for(let k=0;k<11;k++)p(.19,2.06+k*.34,.34,.54+(k%2)*.18,.31,.18,ivory)
   p(6.74,1.46,.28,2.24,2.92,.18,ivory)
   bay(p,6.74,1.65,1.42,2.3,'#694637',.43)
   flights(p,6.74,4,3.67,true)
   p(6.74,2.97,.77,2.56,.16,1.46,ivory)
   l(9.72,1.62,.45,2.37,.38,'ЗЕФИР','#482e30',ivory)
   balconies(p,[1.28,6.74,12.2],plum,true,5.02)
   // Низкая ограда вдоль дорожки бульвара.
   for(let i=0;i<12;i++){
    const u=i*2.4-8
    p(u,.34,23.2,.067,.75,.067,iron)
    for(const y of [.19,.65])p(u+1.2,y,23.2,2.43,.043,.046,iron)
    for(let k=1;k<6;k++)p(u+k*.4,.43,23.2,.029,.46,.034,iron)
   }
  },true)
  span('w27931752-p1',3,2,(L,H,p,l)=>{
   wall(p,L,'#d9b68b','#74413b',1.43)
   rustication(p,L,'#bc9064','#edd1ad')
   const x=30.46
   for(let i=-9;i<=9;i++){
    if(i===0)continue
    const u=x+3.02*i
    opening(p,u,1.51,i%3!==0,ivory,false)
    if(i%3!==1)bay(p,u,.64,1.21,.87)
   }
   p(x,2.16,.28,3.27,4.43,.18,ivory)
   p(x,1.98,.42,1.74,2.86,.14,'#483838')
   p(x,3.93,.52,3.62,.19,.82,ivory)
   flights(p,x,4,2.37)
   for(const side of [-1,1]){
    p(x+side*1.26,.48,1.51,.37,.93,2.69,'#704641')
    p(x+side*1.18,1.98,.46,.23,2.93,.24,ivory)
   }
   p(x-10.52,2.58,.34,.68,1.14,.14,'#4b4541')
   for(const k of [15.22,24.43,54.33])p(k,6.28,.41,.108,12.57,.14,steel)
   l(56,3.64,.59,3.11,.42,'2-я ПЕСЧАНАЯ   6',blue,ivory)
   balconies(p,[3.28,12.34,21.4,27.44,33.48,42.54,51.6,57.64],'#e3dfd4',true,7.12)
   guards(p,[21,23.1,25.8,27.6,29.7,54.5],5.45)
   passage(p,L+2.18,2.17)
   for(let j=0;j<19;j++)p(L+.16+j*.226,1.52,-.19,.032,3.05,.054,iron)
   for(const y of [.23,2.84])p(L+2.18,y,-.19,4.22,.058,.057,iron)
  },true)
  span('w27931752',4,3,(L,H,p)=>wall(p,L,'#d9b68b','#74413b',1.43),true)
  span('w546416293',3,2,(L,H,p,l)=>{
   wall(p,L,'#c8b697','#9f3027',1.97)
   for(const x of [1.95,5.06,8.17,11.28])opening(p,x,2.03,false,ivory,false)
   p(8.17,.91,.28,1.53,1.83,.21,iron)
   p(8.17,1.95,.9,2.46,.084,1.82,ivory)
   for(let i=-9;i<=9;i++)p(8.17+.126*i,2,.89,.039,.04,1.83,steel)
   for(const s of [-1,1])p(8.17+s*1.21,1.29,.35,.74,.74,.13,blue)
   l(9.38,1.29,.43,.72,.22,'ОДС № 1',blue,ivory)
   l(6.67,3.68,.46,2.25,.39,'2-я ПЕСЧАНАЯ  6',blue,ivory)
  },true)
  span('w27931749',0,8,(L,H,p,l)=>{
   wall(p,L,'#cbb58c',plum,1.68)
   for(let j=0;j<11;j++){
    const x=1.78+j*3.04
    opening(p,x,1.71,j>2&&j<7,j>2&&j<7?iron:ivory)
    bay(p,x,.99,1.33,.73,iron)
    for(let k=0;k<7;k++)p(x,.12+.1*k,1.03-.099*k,1.51,.14,.18,'#a96359')
   }
   for(const x of [14.02,19.76,26.32])unit(p,x,3.29)
   for(const x of [2.91,23.15])p(x,5,.44,.13,10,.12,steel)
   p(L/2,1.96,.52,L,.052,.066,gas)
   l(14.18,4.52,.54,6.8,.45,'КИТАЙСКОЙ МЕДИЦИНЫ','#cfb792','#30753b')
   l(19.42,4.52,.54,2.98,.45,'ХуанДи','#cfb792','#30753b')
   balconies(p,[4.82,13.94,23.06,29.14],plum,true)
   guards(p,[17,19.3,21,23,25.1],5.4)
  },true)
  // 3-я Песчаная, фасады, обращённые к стадиону.
  span('w48239643',5,4,(L,H,p,l)=>{
   wall(p,L,'#c9a372',plum,.96)
   const x=31.84
   for(let j=-9;j<=14;j++){
    if(!j)continue
    const u=x+j*3.16
    opening(p,u,1.02,j%3===1)
    if(j%2===0)bay(p,u,.53,1.36,.56,iron)
   }
   p(x,2.14,.25,3.41,2.47,.18,ivory)
   p(x,1.2,.37,1.31,2.48,.15,'#57372e')
   p(x-.51,1.03,.51,.24,.063,.12,steel)
   l(x,2.04,.48,1.14,.52,'WB','#64333a','#ef66bc')
   l(x-1.13,1.4,.41,.48,.39,'WB','#91276f',ivory)
   p(L/2,3.71,.48,L,.058,.061,gas)
   balconies(p,[x-9.48,x,x+12.64,x+25.28],'#f3e9df',true,3.79)
  },true)
  span('w672721381',1,0,(L,H,p,l)=>{
   wall(p,L,'#d8bd91','#797b70',1.43)
   for(const x of [1.88,4.38,6.88,9.38,11.88]){
    opening(p,x,1.53,true,ivory,false)
    for(const s of [-1,1])arc(p,x+s*.225,2.96,.19,'#91693e',.53,.032,.25,.041)
   }
   for(let i=0;i<10;i++)p(L-.3,1.7+i*.37,.24,i%2 ? .68 : .88,.35,.16,ivory)
   p(6.88,.56,.24,2.59,1.21,.14,'#d6c29e')
   p(6.88,.48,.34,1.39,.96,.15,'#33373a')
   p(L/2,1.48,.41,L,.069,.065,gas)
   l(5.59,3.83,.45,1.88,.34,'3-я ПЕСЧАНАЯ  5',blue,ivory)
   passage(p,L+2.21,2.2)
  },true)
  span('w672721381-p1',1,0,(L,H,p)=>{
   wall(p,L,'#d8bd91','#797b70',1.43)
   opening(p,1.82,1.54)
   p(L/2,1.48,.41,L,.069,.065,gas)
  },true)
  span('w672721381-p1',14,13,(L,H,p)=>{
   wall(p,L,'#d8bd91','#797b70',1.43)
   for(let i=0;i<18;i++)opening(p,1.78+3.13*i,1.53)
   p(L/2,1.48,.41,L,.069,.065,gas)
  },true)
 }
}
