import type {Street} from './street-kit.ts'
import {type Tools,type Put,type Row,frame,ac,steps} from './frontage.ts'

type Span=Tools['span']
type Label=Parameters<Row>[3]
const milk='#ecebe3',ink='#302e32',slate='#65707a',brass='#b79353',light='#ffde92',sage='#465736',sand='#c6b294',rose='#ac8483',green='#287742',wine='#72312e'

// For shops the thin panes trigger the street layer's illuminated interior shader.
function bay(p:Put,x:number,w:number,h:number,c=ink,door=false,floor=.15,d=.25){
 const y=(floor+h)/2
 frame(p,x,y,d,w,h-floor,Math.max(2,Math.round(w/1.24)),c,true)
 p(x,floor-.05,d,w+.15,.1,.35,slate)
 if(door){
  for(const k of [-1,1])p(x+k*.11,floor+1,d+.18,.04,.58,.055,'#bcb9a9')
  p(x,floor+.015,d+.49,1.74,.03,.74,ink)
 }
}
function board(p:Put,l:Label,x:number,y:number,w:number,h:number,text:string,bg:string,fg=milk,d=.48){
 p(x,y,d-.1,w+.06,h+.06,.18,bg)
 l(x,y,d,w,h,text,bg,fg)
}
function crown(p:Put,x:number,y:number,d:number,r:number,c:string,t=.2,w=.1){
 for(let j=0;j<14;j++){
  const a=Math.PI*(j+.5)/14
  p(x+r*Math.cos(a),y+r*Math.sin(a),d,w,(r+w*.6)*.227,t,c,a)
 }
}
function arch(p:Put,x:number,b:number,y:number,r:number,c=milk,d=.24){
 frame(p,x,(b+y)/2,d,r*2,y-b,2,c)
 for(let i=-5;i<=5;i++){
  const u=i*r/5.5,h=Math.sqrt(r*r-u*u)
  p(x+u,y+h/2,d,r*.184,h,.14,'glass')
 }
 crown(p,x,y,d+.07,r,c,.14)
 p(x,y+r/2,d+.09,.05,r,.09,c)
 p(x,b-.08,d,2*r+.35,.16,.47,c)
}
function shade(p:Put,x:number,y:number,r:number,d:number,c:string){
 crown(p,x,y,d/2,r,c,d,.13)
 for(const k of [-1,1]){
  p(x+k*r,y/2,d-.1,.12,y,.12,brass)
  p(x+k*r,y-.1,d/2,.16,.15,d,brass)
 }
 crown(p,x,y,d,r,brass,.1,.069)
}
function planter(p:Put,x:number,d:number,w:number,h=.55){
 p(x,h*.5,d,w,h,.63,'#5b5045')
 p(x,h+.2,d,w+.07,.46,.7,sage)
 for(let u=-w*.4;u<w*.45;u+=.32)p(x+u,h+.46,d,.15,.12,.2,Math.round(u*3)%2?milk:'#da6a75')
}
function railing(p:Put,x:number,y:number,d:number,w:number,c=ink){
 for(let i=0;i<=Math.ceil(w/.23);i++)p(x-w/2+w*i/Math.ceil(w/.23),y+.49,d,.033,.98,.035,c)
 for(const h of [.1,.97])p(x,y+h,d,w,.055,.06,c)
}
function hotel(span:Span){
 // The two mapped doors are at the end of the projection and at the café.
 span('r1882846',11,4,(L,H,p,l)=>{
  const mint='#c4d4c8'
  p(L/2,1.98,.04,L,4.2,.13,mint)
  p(L/2,.25,.15,L,.53,.2,slate)
  for(const y of [4,10.3,16.6,H-3.22]){
   p(L/2,y,.2,L,.19,.51,milk)
   p(L/2,y+.13,.26,L,.083,.56,'#938d80')
  }
  for(let x=.35;x<L;x+=.66)p(x,16.35,.25,.24,.35,.36,milk)
  for(let x=2;x<L-1;x+=4.18){
   if(x<23||x>43)arch(p,x,.87,2.69,.72)
   crown(p,x,12.47,.143,.76,sand,.22,.15)
   ac(p,x+1.19,x%4>1?14.8:8.9)
  }
  for(let x=8;x<L-3;x+=12.55){
   p(x,10.26,.61,3.25,.19,1.25,milk)
   railing(p,x,10.34,1.2,3.15)
   for(const k of [-1,1])p(x+k*1.52,10.8,.59,.07,.95,1.16,slate)
  }
  board(p,l,2.4,3.32,3,.42,'МНЁВНИКИ   3 к2','#243e79')
  p(7.5,1.24,.4,1.16,2.45,.19,ink)
  shade(p,7.5,2.37,.67,.82,ink)
  const x=39.8
  for(const k of [-1,1]){
   p(x+k*2.53,2.62,3.02,.14,3.35,6,'glass')
   for(const d of [1.5,3,4.5,5.93])p(x+k*2.53,2.62,d,.15,3.35,.11,brass)
  }
  bay(p,x,4.94,4.09,brass,true,.93,5.95)
  frame(p,x,2.31,6.12,2.32,2.76,3,brass,true)
  shade(p,x,4.2,2.52,6.29,ink)
  for(let j=-9;j<=9;j++){
   const h=Math.sqrt(2.52**2-(j*.265)**2)
   p(x+j*.265,4.15+h*.5,6.28,.27,h,.12,ink)
  }
  board(p,l,x,4.78,4.67,.53,'MOSCOW HOLIDAY HOTEL',ink,light,6.4)
  for(const k of [-1,1])for(const s of [-1,1])p(x+k*.33+s*.154,5.62,6.38,.077,.79,.068,brass,s*.45)
  steps(p,x,5.3,6,6.5)
  for(let i=0;i<6;i++)p(x,(6-i)*.155+.015,6.66+i*.32,5.16,.05,.31,ink)
  for(const k of [-1,1])for(const front of [0,1]){
   const u=x+k*2.61,z=front?8.32:6.59,y=front?.15:.94
   p(u,y+1.1,z,.114,2.2,.114,brass)
   p(u,y+2.47,z,.34,.56,.34,light)
   for(const h of [2.2,2.79])p(u,y+h,z,.46,.1,.46,brass)
   p(u,y+2.94,z,.19,.23,.19,brass)
  }
  const cafe=26.82
  shade(p,cafe,3,2.09,3.05,ink)
  bay(p,cafe,3.52,3.3,ink,true,.62)
  steps(p,cafe,3.75,4,1.44)
  for(const u of [24.46,30.12]){
   p(u,1.57,6,.11,3.14,.11,milk)
   for(let i=0;i<9;i++)p(u,2.94+i*.104,6,5.46-i*.59,.112,5.46-i*.59,i%2?'#e5e3dc':milk)
   for(const k of [-1,1]){
    planter(p,u+k*1.4,8.6,2.6,.76)
    for(let j=0;j<6;j++)p(u+k*1.4+(j-2.5)*.468,.45,8.95,.052,.87,.057,milk)
    p(u+k*1.4,.89,8.95,2.68,.063,.066,milk)
    p(u+k,1,6,1.48,.09,.79,sand)
    p(u+k,.5,6,.15,1,.15,ink)
   }
  }
  planter(p,15,2.36,8)
  planter(p,46,2.36,5)
 },true)
 span('r1882847-p1',1,10,(L,_H,p,l)=>{
  p(L/2,1.78,.04,L,3.78,.15,rose)
  p(L/2,.23,.13,L,.5,.17,'#c4c7c6')
  p(L/2,3.72,.16,L,.16,.27,milk)
  for(let i=0;i<6;i++){
   const x=10.3+i*3.28
   arch(p,x,.64,2.6,.65)
   p(x,.21,.52,1.65,.21,.88,'#694345')
   if(i%3===0)ac(p,x+1.03,2.57,.17)
  }
  for(const x of [7.28,29.3]){
   p(x,1.23,.27,1.12,2.44,.21,'#47332a')
   for(const h of [.6,1.66])p(x,h,.4,.91,.8,.06,'#58423a')
   p(x+.42,1.09,.47,.055,.38,.065,brass)
  }
  for(let j=0;j<13;j++)p(5.09,.16+j*.19,.25,2.45,.183,.21,'#939292')
  crown(p,5.09,2.41,.34,1.22,rose,.33,.2)
  shade(p,7.28,2.58,1.18,2.26,ink)
  shade(p,1.58,2.42,1.29,1.95,'#884a2e')
  bay(p,1.58,1.64,2.56,ink,true)
  board(p,l,1.58,3.31,2.76,.35,'Сувениры и цветы','#68625c')
  board(p,l,L-1.72,3.1,2.96,.42,'МНЁВНИКИ   3 к1','#26386f')
  for(const x of [3,10.96,22.38,L-.19])p(x,9.6,.25,.105,19.2,.12,slate)
  for(const y of [10.2,16.6,22.45])p(L/2,y,.16,L,.24,.44,milk)
  for(let j=0;j<8;j++)ac(p,2+j*4,4.36+(j%3)*3.17,.12)
 },true)
 span('r1284290',12,11,(L,_H,p)=>{
  for(let x=2;x<L-1;x+=3.52){
   arch(p,x,7.1,8.42,.68)
   if(Math.abs(x-L/2)>3){
    p(x,3.19,.07,1.69,.66,.14,'#b8c9d5')
    ac(p,x+1.05,4.22)
   }
  }
  bay(p,L/2,4.65,2.65,milk,true)
  p(L/2,2.92,1.07,6.1,.35,2.24,milk)
  for(const k of [-1,1])p(L/2+2.7*k,1.35,1.85,.3,2.7,.3,milk)
 })
}

function storefronts(span:Span){
 span('r10004461',9,8,(L,H,p,l)=>{
  const brick='#514443',black='#242225',graphite='#4a4041'
  p(L/2,2,.045,L,4.19,.13,brick)
  p(L/2,3.64,-1.97,L,1.01,4.04,brick)
  p(L/2,.135,.146,L,.275,.17,graphite)
  const n=16,w=L/n
  for(let i=0;i<n;i++){
   const x=w*(i+.5),door=[2,6,8,9,11].includes(i)
   bay(p,x,door?1.85:1.46,2.53,black,door,door?.035:.33)
   p(x,2.65,.21,2.03,.09,.28,black)
   for(const s of [-1,1])p(x+s*1.07,2.82,.22,.11,.13,.39,'#2a2525',s*.36)
  }
  p(L/2,4.15,.03,L,.18,.37,slate)
  for(let i=0;i<26;i++){
   const x=(i+.5)*L/26
   p(x,4.97,.03,L/26-.04,1.48,.138,'glass')
   p(x-L/52,4.97,.03,.043,1.48,.149,'#a0a9ad')
  }
  p(L/2,5.71,.058,L,.046,.132,'#a4b1ba')
  for(const x of [16,34]){
   for(let i=0;i<23;i++){
    const a=2*i*Math.PI/23
    p(x+1.29*Math.sin(a),5.43,-2+1.29*Math.cos(a),.16,2.49,.14,'#764c3b',0,a)
   }
  }
  board(p,l,25.2,3.59,5.21,.63,'moxie nails',graphite)
  board(p,l,25.2,3.14,5.14,.27,'СТУДИЯ МАНИКЮРА',graphite)
  for(const s of [-1,1])p(22.54+s*.11,3.54,.41,.21,.53,.11,milk,-s*.91)
  board(p,l,31.42,3.61,4.67,.69,'CarPrice',graphite)
  board(p,l,31.99,3.06,5.74,.42,'купим любое авто',graphite)
  p(34.24,3.58,.47,1.1,.34,.16,'#74b943')
  p(34.24,3.81,.47,.72,.24,.14,'#74b943')
  for(const s of [-1,1])p(34.24+s*.34,3.39,.5,.21,.2,.2,ink)
  for(const x of [39.29,49.55]){
   board(p,l,x,3.43,3.88,.72,'ВИНЛАБ',graphite)
   for(let j=-1;j<=1;j++){
    p(x-2.46+.28*j,3.38,.38,.19,.26,.11,['#be3160',milk,'#bcce64'][j+1],-j*.36)
    p(x-2.46+.33*j,3.61,.39,.06,.24,.09,milk,-j*.36)
   }
  }
  board(p,l,44,3.4,5.42,.37,'СУПЕРМАРКЕТ НАПИТКОВ',graphite,'#c1ce85')
  for(const x of [24.91,30.02]){
   for(let j=0;j<16;j++){
    const a=j*Math.PI/8
    p(x+.45*Math.sin(a),.64,2.8+.45*Math.cos(a),.12,1.27,.08,'#795948',0,a)
   }
  }
 },true)
 // The stepped annex in front of the rounded residential bays.
 span('r4136362',3,2,(L,H,p,l)=>{
  p(L/2,H/2-.09,.037,L,H+.18,.215,wine)
  for(let i=0;i<6;i++){
   const x=(i+.5)*L/6
   bay(p,x,L/6-.35,3.77,milk,i===2,i===2?.62:.86)
   if(i!==2)p(x,.47,.22,4.41,.64,.32,'#563230')
  }
  steps(p,12.06,4.82,4,1)
  p(L/2,3.64,.81,L,.22,1.69,ink)
  for(let x=1;x<L;x+=2.1)p(x,3.51,1.31,.45,.053,.33,light)
  for(const x of [9.84,14.35])p(x,1.99,1.45,.17,3.09,.17,milk)
  board(p,l,4.15,4.34,6.43,.77,'ПЛИТКА',wine)
  board(p,l,14.51,4.34,11.34,.91,'Atlas Concorde',wine)
  board(p,l,L-4.26,4.34,6.9,.77,'МОЗАИКА',wine)
  p(21,.54,1.01,12.85,.97,.88,sage)
 },true)
 for(const i of [5,7,9,11])span('r4136362',i,i-1,(L,H,p,l)=>{
  p(L/2,H/2,.04,L,H,.2,wine)
  bay(p,L/2,L-.5,3.7,milk,false,.88)
  p(L/2,.52,1.03,L-.1,.92,.84,sage)
  if(i===5)board(p,l,L/2,4.27,5.68,.81,'ART@WORK',wine)
 },true)
 for(const id of ['r4136360','r4136358','r4136363']){
  const mid=id==='r4136358'?7:6
  for(let edge=mid-1;edge<=mid+1;edge++)span(id,edge,edge-1,(L,H,p)=>{
   for(let y=5.94;y<H-1;y+=3.18){
    p(L/2,y,.33,L-.08,1,.65,sand)
    frame(p,L/2,y+1.51,.54,L-.31,1.95,3,y>23?milk:'#bdb1a0')
   }
  })
 }
 span('w27526462',0,3,(L,H,p)=>{
  p(L/2,.37,.07,L,.93,.23,ink)
  const w=L/9
  for(let i=0;i<9;i++){
   const x=w*(i+.5),door=i===1||i===7
   bay(p,x,w-.36,3.61,milk,door,door?.465:.81)
   frame(p,x,4.62,.23,w-.36,1.44,4,milk)
   if([0,3,4,8].includes(i))ac(p,x,5.79,.1)
   if(door)steps(p,x,w-.11,3,1.22)
  }
  p(L/2,3.73,.78,L,.19,1.65,ink)
  for(let j=0;j<10;j++)p(w*j,2.81,.172,.27,5.77,.27,'#9f7051')
  for(let j=0;j<9;j++)p(4.55+j*.42,.03+j*.05,2.7,.43,.088,1.32,slate)
  for(let j=0;j<9;j++)p(4.55+j*.42,.081+j*.05,3.4,.43,.1,.09,'#e4b943')
  planter(p,35.32,1.31,1.81)
  planter(p,43.97,1.31,1.91)
  p(L/2,H-.18,.21,L,.29,.48,slate)
 },true)
 span('r4136351',7,6,(L,H,p)=>{
  p(L/2,2.54,.12,L,5.19,.28,'#423931')
  bay(p,L/2,L-.66,3.79,ink,true,.49)
  p(L/2,.18,1.36,L,.5,2.86,'#735341')
  p(L/2,3.9,1.41,L,.24,3.1,ink)
  railing(p,L/2,.41,2.77,L)
  for(let i=0;i<=4;i++){
   const x=.24+(L-.48)*i/4
   p(x,2.04,2.77,.126,3.61,.14,ink)
   for(let j=-3;j<=3;j++)p(x+j*.102,2.08,2.58+.063*Math.cos(j*3.14),.11+Math.abs(j)*.02,3.32,.11,j%2?'#842e2c':'#a33734')
   if(i<4){
    p(x+2.14,1.2,1.47,1.21,.06,.79,sand)
    p(x+2.14,.8,1.47,.12,.82,.12,slate)
   }
  }
  for(let i=0;i<16;i++)p(.65+i*1.14,3.747,2.54,.21,.07,.21,light)
  p(L/2,H-.11,.13,L,.2,.43,ink)
 },true)
 // Entrance positions match the two mapped doors on the north wall.
 span('r1285762',9,6,(L,H,p,l)=>{
  const clay='#ad7150',dark='#392e2f',lemon='#ffdb55'
  p(L/2,H/2,.06,L,H+.12,.19,clay)
  for(let i=0;i<12;i++){
   const u=L*(i+.5)/12
   bay(p,u,L/12-.33,3.23,ink,i===4||i===7,i===4||i===7?.465:.65)
   frame(p,u,5.58,.23,L/12-.49,1.86,3,'#dbdbcf')
   if(i%3!==2)ac(p,u+1,6.91,.15)
  }
  for(const x of [18.61,30.94]){
   bay(p,x,2.38,3,ink,true,.465,.52)
   steps(p,x,4.2,3,1.11)
   for(const s of [-1,1]){
    p(x+s*2.4,.42,2.16,.49,.84,.49,slate)
    p(x+s*2.4,.85,2.16,.53,.092,.55,ink)
   }
  }
  p(L/2,3.21,.76,L,.19,1.63,dark)
  p(L/2,3.88,.27,L,1.19,.33,dark)
  board(p,l,6.89,3.91,7.67,.71,'Здравсити',dark,milk,.57)
  board(p,l,14.38,3.91,6.16,.72,'АПТЕКА',dark,milk,.57)
  for(const k of [0,1])p(2.04,3.91,.61,k?.98:.32,k?.32:.98,.14,'#42cd67')
  board(p,l,24.78,3.87,11.17,1.02,'МАГНОЛИЯ',dark,lemon,.57)
  board(p,l,33.73,3.89,6.22,.61,'СУПЕРМАРКЕТ',dark,lemon,.57)
  board(p,l,37.95,3.89,1.67,.98,'24',dark,lemon,.57)
  board(p,l,43.63,3.89,6.94,.73,'ЦВЕТЫ 24',dark,milk,.57)
  p(L/2,H-.12,.23,L,.21,.59,'#86543c')
 },true)
 span('r1285749',1,6,(L,H,p,l)=>{
  const moss='#496636',tile=['#918f8c','#ddd8c9','#b4a99b',milk]
  for(let j=0;j<4;j++){
   for(let i=0;i<16;i++)p((i+.5)*L/16,4.76+j*.74,.07,L/16-.022,.72,.16,tile[(3*j+Math.floor(i/3)+i)%4])
  }
  for(let i=0;i<12;i++){
   const x=(i+.5)*L/12
   frame(p,x,5.83,.24,L/12-.59,1.77,3,slate)
   bay(p,x,L/12-.23,3.13,ink,i%3===0)
  }
  p(L/2,3.76,.52,L,1.25,1.23,moss)
  p(L/2,4.39,.53,L,.083,1.31,milk)
  for(let x=1;x<L;x+=1.66)p(x,3.095,.91,.27,.055,.26,light)
  for(const [u,w,name] of [[3.62,6.16,'lamoda'],[9,3.94,'ЦВЕТЫ'],[14.52,6.71,'Букет Букетыч'],[22.08,6.24,'КОФЕЙНЯ'],[30.26,8.96,'УНИВЕРСАМ'],[44.14,5.78,'МЕДЕВА']] as const)
   board(p,l,u,3.78,w,.73,name,moss,milk,1.32)
  const x=38.42
  bay(p,x,4.43,3.12,ink,true,.066,.65)
  for(const k of [-1,1])p(x+k*2.24,1.53,.36,.13,3.11,.62,'glass')
  p(x,3.76,.88,5.68,1.34,1.26,moss)
  board(p,l,x,3.76,4.94,.95,'ДИКСИ',moss,'#ffba60',1.56)
  for(const k of [0,1])p(47.43,3.78,1.26,k?.87:.28,k?.28:.87,.21,milk)
  const door=10.1
  bay(p,door,2.31,3,ink,true,.03,.54)
  for(const k of [-1,1]){
   planter(p,door+k*1.75,1.52,.94)
   for(let i=0;i<13;i++){
    const a=.58*Math.max(i-9,0)
    p(door+k*(1.34-.32*a),.74+i*.193,.82,.34,.3,.39,sage)
    p(door+k*(1.34-.32*a),.79+i*.193,1.07,.24,.21,.23,i%3?'#f5dcc8':'#bb5774')
   }
  }
  for(let i=-3;i<=3;i++)p(door+i*.23,3.01,1.03,.25,.25,.36,i%3?'#fbd2c9':milk)
  p(L/2,H-.1,.13,L,.19,.49,slate)
 },true)
}

function retailEast(span:Span){
 for(const i of [0,1]){
  const orange='#b66941'
  span(i?'r3813782':'r3813780',i?6:1,i?5:0,(L,H,p,l)=>{
   const n=7,w=L/n
   p(L/2,H/2-.04,.064,L,H+.19,.195,orange)
   for(let j=0;j<n;j++){
    const x=w*(j+.5)
    bay(p,x,w-.39,2.43,ink,j===4,j===4?.065:.24)
    if(j===4){
     for(const k of [-1,1]){
      p(x+k*1.33,.42,.74,.048,.83,1.12,slate)
      p(x+k*1.33,.89,.74,.066,.072,1.13,milk)
      p(x+k*1.8,.125,1.08,.44,.25,.43,'#ecbf27')
      p(x+k*1.8,.265,1.08,.24,.084,.23,'#efca32')
     }
    }
   }
   p(L/2,2.84,.31,L,.68,.42,orange)
   p(L/2,H+.09,.5,L,.14,1.02,ink)
   if(i)board(p,l,L*.48,2.84,7.2,.64,'nativa',green,milk,.64)
   else{
    board(p,l,12,2.84,11.15,.64,'ВкусВилл Кафе',green,milk,.64)
    board(p,l,23.67,2.84,5.58,.61,'ТАБАК','#362b26',milk,.64)
   }
  },true)
 }
 for(const edge of [7,9,12])span('r3111778',edge,edge-1,(L,H,p)=>{
  p(L/2,2.1,.127,L,4.25,.255,'#8c3530')
  for(let y=4.56;y<H-1.65;y+=3.18){
   const depth=edge===9?1.05:.68
   p(L/2,y,.43,L-.08,.41,depth+.18,milk)
   frame(p,L/2,y+1.41,depth-.08,L-.83,2.35,4,milk)
   for(const k of [-1,1])p(L/2+k*(L/2-.29),y+1.56,.34,.42,3.19,depth-.1,'#83a8b9')
   p(L/2,y-.31,.44,L-.07,.22,depth-.11,'#5c89a6')
  }
 })
 span('r1380085',0,36,(L,H,p,l)=>{
  const brown='#583a33'
  p(L/2,H/2,.07,L,H+.21,.18,milk)
  const w=L/20
  for(let i=0;i<20;i++){
   const x=(i+.5)*w
   bay(p,x,w-.71,2.48,brown,i===10||i===11)
   p(x,2.82,.23,w-.66,.65,.29,brown)
   for(let j=0;j<4;j++)p(i*w,1.57,.22+j*.116,.78-j*.155,3.23,.17,milk)
  }
  p(L/2,H+.05,.43,L,.14,.9,milk)
  board(p,l,L*.525,2.84,3.94,.65,'OZON','#1a60dd',milk,.54)
  // Stepped green crowns follow the narrow conifers under the windows.
  for(const x of [32,34.5,37.1,52.48,54.91]){
   p(x,.51,1.52,.12,1.02,.12,'#6a4435')
   for(let j=0;j<9;j++)p(x,.63+j*.27,1.52,1.15-j*.117,.35,1.15-j*.117,j%2?'#315332':'#395e36',0,j*.57)
  }
 },true)
 for(const e of [17,23,37,43,49,55,63])span('r1380126',e,e-1,(L,H,p)=>{
  for(let y=3.4;y<H-1.12;y+=3.18){
   p(L/2,y,.146,L,.116,.28,milk)
   for(let x=1.33;x<L-.68;x+=3.51){
    frame(p,x,y+1.44,.21,1.66,2.54,2,'#623831')
    p(x,y+.53,.34,1.73,.87,.09,wine)
    for(let j=-4;j<=4;j++)p(x+j*.17,y+.51,.42,.04,.88,.041,'#4b2523')
    if((Math.floor(y)+Math.floor(x))%4===0)ac(p,x+1.36,y+1.85)
   }
  }
 })
 span('r1881578',0,5,(L,H,p,l)=>{
  const blue='#234d7b',rock='#aaa9a6'
  p(L/2,5.56,.09,L,11.38,.23,rock)
  for(let i=0;i<8;i++){
   const w=L/8,x=w*(i+.5)
   bay(p,x,w-.42,3.28,slate,i===4,i===4?.465:.83)
   for(const y of [6.11,9.69])frame(p,x,y,.25,w-.49,2.41,3,milk)
   p(x,8.14,.28,w-.088,.59,.22,'#918f90')
   p(x,13.36,.71,w-.14,3.15,1.31,rock)
   frame(p,x,13.25,1.4,w-.24,2.92,4,slate)
  }
  steps(p,20.05,4.65,3,1.32)
  p(20.05,3.28,1.42,6.16,.29,2.85,blue)
  for(const x of [17.33,22.77])p(x,1.59,2.42,.16,3.22,.17,slate)
  p(L/2,3.92,.27,L,1.08,.41,blue)
  board(p,l,6.2,3.93,11.85,.88,'ШИНЫ  ДИСКИ  АКБ',blue,milk,.64)
  board(p,l,17.63,3.93,10.21,.79,'АВТОЗАПЧАСТИ',blue,milk,.64)
  board(p,l,29.04,3.93,10.16,.83,'ШКОЛА НОСОВА','#323b4b',milk,.64)
  p(L/2,H-.14,.66,L,.28,1.61,slate)
  for(const x of [2,7,12,27,32]){
   p(x,1.85,.43,1.64,2.24,.08,green)
   p(x,1.56,.5,1.64,.75,.1,'#ef882c')
   p(x,2.42,.5,1.21,.11,.12,milk)
  }
  for(const x of [17.75,20.13,22.51]){
   p(x,4.37,2.29,.063,2.32,.064,slate)
   p(x+.58,5.01,2.29,1.13,.73,.042,x===20.13?milk:blue)
  }
  for(let i=0;i<14;i++){
   if(i===7||i===8)continue
   const x=1.25+i*2.52
   p(x,1.1,5.54,.093,2.2,.093,slate)
   for(let j=0;j<8;j++)p(x,.28+j*.231,5.54,2.51,.13,.052,'#abb1af')
   p(x,.14,5.54,1.03,.28,.53,'#798587')
  }
 },true)
}
function estates(span:Span){
 span('w24743931',1,0,(L,H,p)=>{
  for(let j=0;j<5;j++)p(L/2,j*2.79+.35,.062,L,.076,.14,sand)
  for(let x=4.2;x<L-1.7;x+=7.91){
   p(x-3.39,H/2,.12,.109,H,.16,slate)
   for(let i=1;i<5;i++){
    const y=i*2.79+.23
    p(x,y,.61,3.27,.166,1.21,milk)
    p(x,y+.51,1.18,3.12,.97,.12,'#dfa344')
    if((i+Math.round(x))%4!==0)frame(p,x,y+1.79,1.07,3.11,1.52,4,milk)
    else railing(p,x,y,1.26,3.16,'#936f41')
    if(i===1||i===4)ac(p,x+2.34,y+.25)
   }
  }
  p(L/2,2.69,.32,L,.082,.091,'#e6b932')
  for(let i=0;i<22;i++){
   const x=(i+.5)*L/22
   p(x,1.12,4.12,L/22-.044,2.07,.083,'#989b9b')
   p(x,1.05,4.25,.12,2.11,.19,slate)
   if(i%3===0)p(x,2.24,4.16,.21,.19,.22,'#df2923')
  }
 })
 span('w185488347',7,4,(L,H,p)=>{
  const orange='#e2a03e'
  p(L/2,1.64,.062,L,3.32,.16,orange)
  p(L/2,.37,.14,L,.72,.21,'#7c6a58')
  p(L/2,H-.03,.28,L+.35,.19,.69,slate)
  for(const x of [3.32,9.8]){
   p(x,1.49,.21,2.46,2.16,.15,'#888785')
   p(x,1.49,.32,.067,2.16,.061,ink)
   p(x+.22,1.45,.35,.214,.073,.07,slate)
   steps(p,x,2.83,3,.64)
  }
  for(const x of [1.09,6.67,13.4]){
   p(x,2.11,.21,1.24,.8,.17,ink)
   for(let i=0;i<6;i++)p(x,1.79+i*.13,.31,1.21,.073,.085,'#74493b')
  }
  railing(p,L/2,.06,3.95,L)
  railing(p,L/2,1.01,3.95,L)
 },true)
 span('r1284238',6,4,(L,H,p)=>{
  const blue='#476e95'
  for(let x=.1;x<L-1.13;x+=1.36)for(let y=.69;y<H-.74;y+=1.36){
   const k=Math.round(x*2+y*3)
   if(k%9===0||k%13===0)p(x+.58,y,.025,1.33,1.33,.08,k%9===0?'#8eabbf':'#9c9e9e')
  }
  for(let x=3;x<L-2;x+=5.21)for(let i=0;i<5;i++)frame(p,x,2.36+i*4.35,.148,3.56,2.26,3,milk)
  bay(p,L*.53,4.36,3.19,slate,true,.465,.44)
  steps(p,L*.53,5.3,3,1.82)
  p(L*.53,3.61,1.32,7.6,.56,3.04,blue)
  for(const k of [-1,1])p(L*.53+k*3.46,1.78,2.62,.18,3.56,.18,slate)
  for(const x of [9,12,15]){
   p(x,3.8,4.21,.091,7.61,.091,slate)
   p(x+.9,6.75,4.21,1.83,1.23,.07,x===12?milk:blue)
  }
  for(let x=0;x<L-.5;x+=2.39){
   p(x,2.15,15,.119,4.35,.13,slate)
   for(let j=0;j<4;j++)p(x+1.2,.26+j*1.19,15,2.39,.054,.066,slate)
  }
 })
 span('w27526474',2,1,(L,H,p)=>{
  for(let x=6;x<L;x+=10.26){
   for(let y=3.36;y<H-2.4;y+=2.85){
    p(x,y,.57,3.53,.18,1.2,milk)
    p(x,y+.56,1.13,3.44,1,.13,'#e27734')
    if((Math.round(x+y)%4)!==0)frame(p,x,y+1.79,1.05,3.31,1.53,4,milk)
   }
  }
 })
 for(const [id,edge,seam,col] of [
  ['w27526484',2,'#b66031','#df893d'],['w27526485',4,'#586871','#a7bcc2'],['w27526486',2,'#52705e','#86a59a']
 ] as const)span(id,edge,edge===4?2:1,(L,H,p)=>{
  const blue=edge===4
  p(L/2,.45,.083,L,.98,.19,blue||id==='w27526484'?wine:seam)
  for(let y=2.86;y<H;y+=2.85){
   p(L/2,y,.064,L,blue?.084:.23,.14,seam)
   for(let x=1.86;x<L-1;x+=3.59){
    p(x-1.66,y-1.42,.067,.091,2.85,.14,seam)
    p(x,y-2.52,.099,1.81,.54,.157,col)
    frame(p,x,y-1.34,.185,1.61,1.55,2,milk)
   }
   if(blue){
    for(const x of [3.62,L-3.61]){
     p(x,y+.51,.67,3.33,1.03,1.32,col)
     frame(p,x,y+1.77,1.24,3.23,1.52,4,milk)
    }
   }
  }
  if(blue){
   const x=L/2
   p(x,2.96,.48,L,.087,.09,'#dfae43')
   p(x,1.56,.39,1.71,2.25,.21,'#96352c')
   p(x,2.76,1,3.22,.16,2.04,slate)
   steps(p,x,2.91,3,1.23)
   for(let j=0;j<16;j++){
    const y=.464-.027*j,u=x+1.65+j*.33
    p(u,y/2,1.05,.34,y,1.18,slate)
    p(u,y+.87,1.61,.35,.066,.056,milk)
    if(!(j%3))p(u,y+.43,1.61,.061,.87,.069,slate)
   }
  }
 })
 span('w83116894',1,0,(L,H,p)=>{
  p(L/2,.85,.055,L,1.77,.14,'#b29b78')
  p(L/2,H,.22,L+.36,.17,.55,'#464745')
  for(let i=0;i<2;i++)p(L-1.46-i*2.83,1.62,.175,2.79,3.26,.19,'#206060')
  for(const x of [L-4.31,L-1.44])p(x,1.74,.31,.37,.064,.089,ink)
  for(let x=.11;x<L;x+=2.5)p(x,.038,2.81,.078,.047,4.94,milk)
 },true)
}

function church(span:Span){
 span('w964943668',1,0,(L,H,p)=>{
  const marble='#eee8dc',cream='#dbccae',iron='#4a4a4b',gold='#eac360'
  p(L/2,H/2-.11,.084,L,H+.23,.26,marble)
  p(L/2,.38,.29,L,.8,.51,'#aaa18f')
  for(let i=0;i<7;i++){
   const x=(i+.5)*L/7
   arch(p,x,.58,2.95,1.26,cream,.38)
   crown(p,x,2.97,.49,1.47,marble,.57,.27)
   for(const k of [-1,1]){
    p(x+k*1.48,1.72,.53,.44,2.85,.81,marble)
    p(x+k*1.48,2.96,.61,.65,.15,.93,cream)
    p(x+k*1.48,.53,.61,.62,1.07,.94,cream)
   }
   if(i===0||i===3||i===5){
    p(x,1.7,.57,1.94,2.33,.14,'#50362c')
    for(const s of [-1,1]){
     p(x+s*.508,1.74,.69,.81,1.93,.13,'#6c4431')
     p(x+s*.16,1.62,.8,.059,.32,.09,gold)
    }
    steps(p,x,2.58,4,1.26)
   }
  }
  for(const y of [4.36,5.47])p(L/2,y,.49,L+.18,.17,1.01,cream)
  for(let j=0;j<19;j++){
   const x=(j+.5)*L/19
   p(x,4.93,.36,1.17,.78,.37,cream)
   p(x,4.93,.58,.92,.56,.18,marble)
  }
  const nave=16.8
  for(let j=0;j<3;j++){
   const x=nave+(j-1)*2.41
   arch(p,x,6.87,j===1?11.08:10.34,.83,'#604536',.32)
   crown(p,x,j===1?11.08:10.34,.47,1.09,cream,.39,.29)
  }
  for(const k of [-1,1]){
   arch(p,nave+k*5.91,6.76,9.13,.74,cream,.33)
   p(nave+k*7.54,9,.42,.81,6.94,.87,marble)
  }
  for(let j=0;j<19;j++){
   const h=4.16*(1-Math.abs(j-9)/10)
   p(nave+(j-9)*.87,12.29+h/2,.12,.879,h,.63,marble)
  }
  for(const k of [-1,1]){
   p(nave+k*4.21,14.43,.46,9.53,.33,.84,cream,-k*.448)
   p(nave+k*4.22,14.71,-3.12,9.66,.25,8.68,iron,-k*.448)
  }
  crown(p,nave,9.88,.43,4.18,cream,.34,.22)
  crown(p,nave,9.88,.49,4.51,cream,.24,.15)
  // Faceted drums with a curved outline built in horizontal courses.
  function cupola(x:number,z:number,b:number,k:number){
   const n=18
   for(let j=0;j<n;j++){
    const a=j*2*Math.PI/n
    const ring=(y:number,r:number,h:number,c:string,t:number)=>{
     p(x+k*r*Math.sin(a),b+k*y,z+k*r*Math.cos(a),k*(r+t/2)*.355,k*h,k*t,c,0,a)
    }
    ring(2.26,2.82,4.62,marble,.36)
    ring(.18,3,.44,cream,.46)
    ring(4.41,3,.46,cream,.42)
    ring(4.78,3.17,.29,iron,.56)
    if(j%2===0){
     ring(2.25,3.01,2.91,'glass',.154)
     ring(3.83,3.06,.15,cream,.23)
    }
    const radii=[2.96,3.27,3.46,3.5,3.46,3.31,3.03,2.67,2.23,1.79,1.3,.91,.62,.38]
    radii.forEach((r,i)=>ring(5.09+i*.326,r,.35,i%4?'#494847':'#57534d',.43))
   }
   p(x,b+9.83*k,z,.53*k,.69*k,.53*k,gold)
   p(x,b+11.62*k,z,.138*k,3.4*k,.151*k,gold)
   p(x,b+12.18*k,z,1.84*k,.144*k,.18*k,gold)
   p(x,b+12.93*k,z,.85*k,.116*k,.16*k,gold)
   p(x,b+10.91*k,z,1.09*k,.123*k,.17*k,gold,.27)
  }
  cupola(nave,-8.65,14.67,1)
  p(4,10.67,-1.64,6.38,10.41,4.62,marble)
  arch(p,4,9.52,12.95,1.67,cream,.84)
  p(4,12.74,1.06,.15,2,.13,iron)
  for(let i=0;i<6;i++)p(4,12.52-i*.22,1.16,.66+i*.183,.22,.39,'#856645')
  p(4,15.26,-1.42,6.86,.33,5.37,cream)
  for(const k of [-1,1])p(4+k*1.71,16.44,-1.48,4.17,.32,5.49,iron,-k*.55)
  cupola(4,-1.33,16.77,.5)
  for(const x of [4.5,21.5]){
   railing(p,x,.18,6.74,8.83)
   railing(p,x,1.13,6.74,8.83)
   for(const k of [-1,1])p(x+4.38*k,1.14,6.74,.23,2.31,.26,ink)
  }
  // Road-facing glazed bus shelter, independent of the church wall.
  const u=6.9,z=20.12
  for(let j=0;j<4;j++){
   const x=u-3+j*2
   p(x,1.36,z,.091,2.72,.091,slate)
   if(j<3)p(x+1,1.36,z,1.89,2.53,.13,'glass')
  }
  for(const k of [-1,1])p(u+3*k,1.36,z+.94,.117,2.51,1.79,'glass')
  p(u,2.77,z+1.06,6.68,.22,2.42,sand)
  p(u,.57,z+.54,3.98,.12,.51,'#795138')
  for(const k of [-1,1])p(u+k*1.85,.27,z+.54,.092,.56,.44,slate)
 })
}

export const mne:Street={
 facades:{
  r3281813:{style:'panel',colors:['#dbc8ac','#d7d7cd']},
  w27526462:{style:'brick',colors:['#bc8c62']},
  r4136357:{style:'slab',colors:['#ded7c9']},
  w24743931:{style:'panel',colors:['#d6b062']},
  r1285762:{style:'brick',colors:['#b27c58']},
  r1881578:{style:'service',colors:['#aaa9a6']},
  w185488347:{style:'service',colors:['#e2a03e']},
  r1285749:{style:'service',colors:['#b7b3a8']},
  r1284259:{style:'school',colors:['#e0dfd9']},
  r3813773:{style:'tower',colors:['#d5d8d9','#809eb4']},
  w964943668:{style:'facade',colors:['#eee8dc']},
  w27526474:{style:'panel',colors:['#ddd7ca']},
  r1380108:{style:'slab',colors:['#895946']},
  w27526484:{style:'panel',colors:['#e6bd65']},
  w27526485:{style:'panel',colors:['#b0c7d4']},
  w27526486:{style:'panel',colors:['#a7bcac']},
  w83116894:{style:'brick',colors:['#c8baa1']},
  r10004460:{style:'brick',colors:['#635251','#503f3e']},
  r1882847:{style:'facade',colors:['#e3dfd4']},
  r1882846:{style:'facade',colors:['#e7e3d8']},
  r1284290:{style:'facade',colors:['#e1e5e5']}
 },
 estimatedRetail:{r4136361:[9],r4136366:[6],r1380123:[7,8],r10004461:[15]},
 paving:[
  ['r1882846',11,4,0,76.8,0,10.1,'paving_stones'],
  ['r1882847-p1',1,10,0,32.25,0,6.8,'asphalt'],
  ['r10004461',9,8,0,64.18,0,5.25,'paving_stones'],
  ['r1380085',0,36,0,86.72,0,2.59,'concrete'],
  ['r4136362',3,2,0,28.91,0,4.3,'paving_stones'],
  ['w27526462',0,3,0,47.1,0,3.7,'concrete'],
  ['r4136351',7,6,0,18.52,0,3.36,'concrete'],
  ['r1285762',9,6,0,48.27,0,4.1,'concrete'],
  ['r1285749',1,6,0,48.43,0,3.44,'concrete'],
  ['r3813780',1,0,0,29.15,0,1.54,'concrete'],
  ['r3813782',6,5,0,25.69,0,1.54,'concrete'],
  ['r1881578',0,5,0,35.66,0,6.7,'concrete'],
  ['w964943668',1,0,0,25.8,0,3.3,'paving_stones'],
  ['w964943668',1,0,2.74,11.03,19.71,23.15,'concrete'],
  ['w83116894',1,0,0,12.88,0,5.26,'asphalt']
 ],
 trees:[
  [836,-95.8,8,2.62],[1045.6,-52,8.4,3],[1168,-93,8.7,2.83],[1187,-89,10,3.54],
  [1232,-89,12,3.9],[1245.38,-86.08,10.4,3.43],[1262,-82,12.8,4.03],[1277.22,-78.1,11,3.25],
  [1487,3,5.8,1.78],[1492,5,5.3,1.42],[1509,10,4.69,1.39],[1516,12,5.5,1.67],
  [1528,-45,11.2,3.8],[1544,-42,10.23,3.53],[1582,-31,12.1,4.16],
  [1714,-71,10.6,3.6],[1720,-72,12.2,3.7],[1728,-77,11.4,3.58],
  [1762,-94,12.2,3.74],[1761,-76,10,3.26],[1760,-70,9,2.64],
  [1808,-71,3.27,1.16],[1810,-102,10,3.38],[1819,-101,12.4,4.38],
  [2127,-67,11.4,3.43],[2121,-64,4.65,1.43],[2116,-61,12.6,3.56],
  [2103,-46,11.2,3.23],[2095,-39,12.5,3.93],[2087,-31,10.82,3.21]
 ],
 detail({span}){hotel(span);storefronts(span);retailEast(span);estates(span);church(span)}
}
