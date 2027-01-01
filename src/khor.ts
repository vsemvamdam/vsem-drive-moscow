import type {Street} from './street-kit.ts'

type Kit=Parameters<NonNullable<Street['detail']>>[0]
type Row=Parameters<Kit['span']>[3]
type Put=Parameters<Row>[2]
type Label=Parameters<Row>[3]
const white='#f6f3e9',silver='#abb4b8',slate='#494c51',black='#212128',red='#c7192e'
const cocoa='#715951',sand='#d6b57d',bone='#d9d8cd'
const pane=(p:Put,x:number,y:number,d:number,w:number,h:number,n:number,c=slate)=>{
 p(x,y,d,w,h,.095,'glass')
 for(let i=0;i<=n;i++)p(x+w*(i/n-.5),y,d+.065,.065,h,.082,c)
 for(const k of [-.5,.24,.5])p(x,y+h*k,d+.07,w,.077,.099,c)
}
function door(p:Put,x:number,y:number,d:number,w=1.5,c=slate){
 pane(p,x,y+1.105,d,w,2.21,2,c)
 p(x+.14,y+1,d+.15,.053,.48,.072,silver)
 p(x-.14,y+1,d+.15,.053,.48,.072,silver)
}
function steps(p:Put,x:number,w:number,n:number,d=.63){
 for(let j=0;j<n;j++){
  const y=(n-j)*.16
  p(x,y-.43,d+j*.29,w,.86,.308,'#777471')
  p(x,y-.011,d+j*.29+.14,w,.039,.03,'#bcbab3')
  if(n>=3)for(const s of [-1,1]){
   p(x+s*(w*.5-.1),y+.89,d+j*.29,.075,.07,.31,silver)
   if(!j||j===n-1)p(x+s*(w*.5-.1),y+.45,d+j*.29,.055,.91,.052,silver)
  }
 }
}
function board(p:Put,l:Label,x:number,y:number,w:number,h:number,name:string,bg:string,fg=white,d=.65){
 p(x,y,d-.117,w,h,.225,bg)
 l(x,y,d+.013,w-.039,h-.026,name,bg,fg)
}
type Shop=[number,string,string,string?]
function retail(p:Put,l:Label,start:number,shops:Shop[],n=2){
 for(const [end,name,bg,fg] of shops){
  const x=(start+end)*.5,w=end-start-.038,b=n*.16
  p(x,1.36,.16,w,4.25,.34,slate)
  pane(p,x,b+1.135,.389,w-.16,2.27,Math.ceil(w/1.3),black)
  door(p,x,b,.527,Math.min(1.43,w*.66),black)
  board(p,l,x,b+2.65,w,.687,name,bg,fg,.683)
  steps(p,x,Math.min(w,2.3),n,.77)
  start=end
 }
}
function cooler(p:Put,x:number,y:number,d=.36){
 p(x,y,d,.84,.56,.39,bone)
 p(x-.1,y,d+.21,.45,.44,.07,'#5a5b58')
 for(const t of [-1,1])p(x-.1,y,d+.25,.044,.46,.04,silver,t*.76)
}
function balcony(p:Put,x:number,y:number,w:number,c=bone){
 p(x,y+.49,.54,w,.96,1.08,c)
 pane(p,x,y+1.735,1.026,w,1.51,Math.round(w/.81),c)
 for(const t of [-1,1])p(x+t*(w*.5-.042),y+1.72,.53,.079,1.5,1.024,'glass')
 p(x,y+2.53,.56,w+.1,.13,1.19,c)
}
function arch(p:Put,x:number,y:number,r:number,d:number,c:string,n=14){
 for(let j=0;j<n;j++){
  const a=(j+.5)*Math.PI/n
  p(x+r*Math.cos(a),y+r*Math.sin(a),d,.16,r*Math.PI/n+.045,.18,c,a)
 }
}
function gable(p:Put,x:number,y:number,w:number,c=white){
 for(let i=0;i<10;i++)p(x,y+w*.018*i,.37,w*(1-i*.1),w*.019,.72,bone)
 for(const t of [-1,1])p(x+t*w*.25,y+w*.094,.48,w*.55,.19,.88,c,-t*.347)
 p(x,y,.41,w+.5,.23,.95,c)
}
function blocks({span}:Kit){
 const flats=(color:string,shops:(p:Put,l:Label)=>void):Row=>(w,h,p,l)=>{
  p(w/2,1.37,.077,w,4.17,.205,color)
  p(w/2,3.52,.18,w,.19,.5,bone)
  for(let j=1;j<8;j++){
   const y=3.61+(j-1)*(h-6.61)/7
   for(let i=0;i<18;i++)p((i+.5)*w/18,y+.295,.11,w/18-.35,.54,.113,bone)
   for(const t of [2,6,11,15])if(j>1)balcony(p,(t+.5)*w/18,y,2.79,(j+t)%3?silver:bone)
   cooler(p,(j%3===0?10:4)*w/18,y+.94)
  }
  p(w/2,h-3,.11,w,.22,.38,silver)
  shops(p,l)
 }
 span('w28045664',6,4,flats('#814e48',(p,l)=>{
  retail(p,l,15,[[20,'NAIL BAR','#ce6299'],[24.3,'КОФЕ',black]],3)
  retail(p,l,24.3,[[31.4,'СМЕШНЫЕ ЦЕНЫ',white,'#e8a819']],1)
  retail(p,l,31.4,[[36,'ЛОМБАРД','#5b2530'],[43.7,'ПРОСТОЦВЕТЫ','#551e2b']],3)
 }))
 span('w28045665',12,4,flats('#804d44',(p,l)=>{
  retail(p,l,5,[[13,'бейджанс',black,'#edc97e'],[20.6,'ФИЛЬТР',black]],4)
  for(let j=0;j<5;j++)p(16.8,3.01-j*.056,.76+j*.21,5,.097,.24,'#3f5889')
  p(16.8,2.72,1.66,5,.22,.1,'#283e73')
 }))
 span('w28045666',5,3,flats('#ab9182',(p,l)=>{
  retail(p,l,38,[[43,'OZON','#125bda'],[47,'WB','#a72690']],4)
  p(42.5,3.77,.87,9.37,.17,1.71,'#494c47')
  p(42.5,3.67,1.69,9.34,.19,.09,'#668451')
 }))
 span('w125159164',17,16,(w,h,p,l)=>{
  p(w/2,h/2-.45,.09,w,h+.91,.2,slate)
  for(const y of [1.58,4.76])pane(p,7.36,y,.31,14.72,3.09,10,silver)
  for(const y of [.07,3.15,h-.11])p(7.4,y,.45,14.85,.21,.24,silver)
  for(let j=0;j<9;j++)p(17.41,j*.72+.36,.24,5.22,.68,.24,'#5a5c64')
  door(p,16.98,.16,.44,2.42,silver)
  steps(p,17,3,1)
  board(p,l,17.4,2.96,5.1,.96,'ВТБ БАНК','#003b92')
  for(let i=0;i<3;i++)p(15.43,3.17-i*.198,.697,.76,.115,.065,'#00b7ed',.123)
  board(p,l,17.4,4.76,4.95,.92,'ПОНЧИКИ!',black,'#efc059')
  board(p,l,17.4,4.08,4.95,.4,'ВЫПЕКАЕМ НА МЕСТЕ',black)
 })
 for(let i=14;i>=8;i--)span('w125159164',i,i-1,(w,h,p)=>{
  for(const y of [1.58,4.76])pane(p,w*.5,y,.27,w,3.07,1,silver)
  p(w*.5,h-.09,.41,w,.18,.19,silver)
 })
 span('r3008050',5,4,(w,h,p,l)=>{
  p(w/2,1.5,.09,w,4.29,.19,'#bd904b')
  retail(p,l,16.55,[[19.39,'МИЛТИ',black],[21.65,'МосТАБАК','#792426'],[24.57,'bodro coffee',black],[28.05,'ШАУРМА','#f2c149',black],[31.54,'Coral','#103576']],1)
  p(16.92,2.81,.732,.28,.28,.08,'#7dbc64',.75)
  p(28.51,2.81,.732,.285,.285,.08,'#f9883b',.71)
  for(let i=0;i<13;i++){
   const c=i%2?white:'#efbf45',x=24.75+i*.262
   for(let j=0;j<5;j++)p(x,2.53-j*.047,.76+j*.162,.262,.09,.188,c)
   p(x,2.24,1.44,.26,.17,.051,c)
  }
  for(let i=0;i<24;i++)p((i+.5)*w/24,6.06,.25,2.44,.12,.13,slate,(i%2?1:-1)*.415)
  p(w/2,h-.14,.2,w,.25,.61,bone)
 })
}

function classic({span}:Kit){
 span('w28046146',1,6,(w,h,p,l)=>{
  p(w/2,3.69,.1,w,8.93,.25,'#e2d1b7')
  p(w/2,.47,.21,w,2.34,.24,'#908a83')
  for(const y of [1.68,4.81,7.96,8.19])p(w/2,y,.31,w+.21,.16,.61,white)
  for(let i=0;i<12;i++){
   const x=(i+.5)*w/12
   pane(p,x,.92,.405,1.99,.91,2,white)
   for(const y of [3.12,6.21]){
    pane(p,x,y,.401,1.62,1.95,2,white)
    p(x,y+1.073,.447,2,.13,.37,white)
   }
   if(i%2===0)p(x-w/24+.14,4.75,.285,.37,6.54,.37,white)
  }
  for(const x of [5.39,16.17,26.91]){
   p(x,5.23,.79,2.75,.19,1.35,white)
   for(let j=-6;j<=6;j++)p(x+j*.196,5.78,1.396,.046,.94,.053,black)
   for(const y of [5.37,6.23])p(x,y,1.397,2.51,.079,.08,black)
   for(const t of [-1,1])p(x+t*.93,4.94,.79,.27,.44,.82,white)
  }
  arch(p,10.76,6.51,1.53,.64,white)
  gable(p,10.76,8.28,7.64)
  arch(p,10.76,8.83,.254,.872,slate,8)
  p(10.76,8.79,.88,.52,.28,.13,slate)
  board(p,l,2.39,1.49,4.19,.45,'СОЛЯРИЙ МАНИКЮР',slate)
  board(p,l,6.52,1.49,3.92,.45,'РЕМОНТ ТЕЛЕФОНОВ',slate,'#f4d02e')
  door(p,8.91,1.76,.61)
  p(8.91,1.33,1.28,2.36,.83,1.78,slate)
  arch(p,8.91,3.89,1.08,1.22,cocoa)
  for(let j=0;j<11;j++)p(7.58-j*.29,1.32-j*.16,1.31,.31,.88,1.58,slate)
  for(const d of [.56,2.04]){
   for(const x of [4.71,6.16,7.61])p(x,.99+(x-6.16)*.552,d,.055,1.11,.057,silver)
   p(6.19,1.82,d,3.56,.08,.08,silver,.503)
  }
  door(p,14.12,.16,.54)
  board(p,l,14.12,2.68,3.45,.58,'ЦВЕТЫ','#333032')
  for(const s of [-1,1])for(let j=0;j<10;j++)p(14.12+s*(1.35+j%2*.14),.39+j*.255,.738,.32,.31,.31,j%3?'#d88398':'#f6b8cc',j*.71)
 })
 for(const [id,i,j] of [['r2131980',6,3],['r2131976',2,7]] as const)span(id,i,j,(w,h,p,l)=>{
  for(const y of [3.1,6.19,h-.21,h-.04])p(w/2,y,.16,w,.149,.43,white)
  for(let k=0;k<12;k++){
   const x=w*(k+.5)/12
   for(const y of [2.83,6,9.21])p(x,y,.16,2.27,.145,.44,white)
   if(k%4===1){
    for(let t=-4;t<=4;t++)p(x+t*.31,6.77,1.13,.11,.83,.13,white)
    for(const y of [6.3,7.23])p(x,y,.86,2.83,.164,y<7?1.6:.67,white)
    p(x,h+.49,.12,1.7,1.01,.55,'#835649')
    pane(p,x,h+.43,.46,.93,.62,2,white)
   }
  }
  if(id==='r2131976')retail(p,l,2,[[6.6,'ТАБАК','#302b2b']],1)
 })
 span('r2131987-p2',2,0,(w,h,p)=>{
  // Keep the whole carriageway clear below the connecting storeys.
  p(w/2,8.04,.13,w,8.81,.29,'#e4bd76')
  pane(p,w/2,7.68,.38,w-1.1,6.77,8,white)
  for(let i=0;i<=4;i++){
   const x=.87+i*(w-1.74)*.25
   p(x,8.04,.58,.49,8.29,.76,white)
   for(const y of [4.18,11.87])p(x,y,.61,.86,.37,.93,white)
  }
  arch(p,w/2,9.73,2.11,.99,white)
  for(const y of [3.83,7.36,h-.4])p(w/2,y,.45,w,.31,1.08,white)
  gable(p,w/2,h-.14,w+.58)
 })
 span('r2131983',5,4,(w,h,p,l)=>{
  p(w/2,1.68,.135,w,4.9,.312,'#969da2')
  for(let j=0;j<31;j++)p((j+.5)*w/31,2.18,.31,.031,4,.05,'#70777b')
  pane(p,21.4,1.66,.35,35.74,1.84,22,silver)
  for(const x of [7,11.4,14.3])cooler(p,x,.84,.65)
  door(p,16,.64,.57,2.38)
  steps(p,16,4.2,4,.75)
  board(p,l,7.75,3.47,13.5,1.09,'ГОРОДСКАЯ СТОМАТОЛОГИЯ',white,'#9c2334')
  board(p,l,17.87,3.47,6.67,1.09,'ДЕНТО-ЭЛЬ',white,'#23508f')
  board(p,l,27.74,3.47,13,1.09,'СЕТЬ СЕМЕЙНЫХ МЕДИЦИНСКИХ ЦЕНТРОВ',white,'#9c2334')
  board(p,l,39.3,3.22,10,.66,'СЕМЕЙНАЯ',white,'#275a93')
  board(p,l,39.3,3.78,10,.46,'КЛИНИКА',white,red)
  p(35.17,3.45,.735,.59,.59,.09,red,.785)
  p(47.31,1.75,.29,5.69,4.5,.29,slate)
 })
 for(const [id,i,j] of [['r2131982',2,16],['r2131989',1,0]] as const)span(id,i,j,(w,h,p)=>{
  for(let y=6.4;y<h-2;y+=3.18){
   for(const x of [3.25,w-3.25])balcony(p,x,y,4.71)
   pane(p,w/2,y+1.47,.23,w*.29,2.36,4,silver)
  }
 })
}
function west({span}:Kit){
 span('w28875029',6,4,(w,h,p)=>{
  p(w/2,.26,.136,w,2.24,.293,'#8a8984')
  p(w/2,h,.165,w+.2,.3,.65,white)
  for(let j=0;j<=12;j++){
   const x=.17+j*(w-.34)/12
   p(x,2.78,.16,.48,3.73,.34,white)
   p(x,4.59,.2,.76,.29,.46,white)
   if(j%3===1)cooler(p,x+1.11,3.48)
  }
  const u=19.75
  p(u,2.26,.24,4.23,3.01,.34,'#433c3a')
  p(u,2.11,.43,2.65,2.82,.22,'#71594e')
  p(u,2.11,.59,.086,2.82,.05,black)
  for(let i=0;i<15;i++){
   const a=(i+.5)*Math.PI/15
   p(u+2.1*Math.cos(a),3.09+1.18*Math.sin(a),.98,.18,.53,2.13,slate,a)
  }
  steps(p,u,4.29,5)
 })
 span('r2131977',2,1,(w,h,p)=>{
  p(w/2,h-.095,.14,w,.26,.63,'#79746d')
  p(w/2,h*.49,.099,w,h,.2,'#c4baa3')
  for(let i=0;i<12;i++){
   const x=(i+.5)*w/12
   for(let j=0;j<4;j++){
    const y=1.86+j*3.18
    pane(p,x,y,.28,2.33,1.85,3,(i+j)%5===0?white:slate)
    if(j===0||j===3&&i%3===1)for(let s=-5;s<=5;s++)p(x+s*.193,y,.431,.03,1.91,.035,slate)
    if(j>0&&(i*2+j*3)%7===1)cooler(p,x-1.04,y-1.11,.51)
   }
  }
  for(let i=0;i<=4;i++){
   const x=.15+i*(w-.3)*.25
   p(x,h*.5,.39,.144,h,.17,silver)
   for(let j=0;j<4;j++)p(x,1+3.18*j,.39,.21,.095,.22,slate)
  }
  for(let j=0;j<=132;j++)p(j*w/132,.88,4.27,j%12===0?.129:.036,2.49,.067,silver)
  for(const y of [.25,1.83])p(w/2,y,4.27,w,.085,.088,bone)
 })
 for(const id of ['w28875011','w28875012'])span(id,3,2,(w,h,p,l)=>{
  p(w/2,h*.5-.3,.111,w,h+.62,.236,bone)
  for(let j=0;j<12;j++){
   const y=j*h/12
   for(const x of [w*.33,w*.65])pane(p,x,y+1.54,.29,1.28,1.47,2,white)
   p(w/2,y,.239,w,.066,.063,silver)
   if(j%3===1)cooler(p,w*.69,y+.388,.43)
   if(id==='w28875011')p(.12,y+1.4,.26,.25,1.76,.1,'#ae3841')
  }
  for(let i=1;i<9;i++)p(w*i/9,h*.5,.24,.023,h,.032,silver)
  if(id==='w28875011')board(p,l,w*.5,3.56,1.96,.39,'39 к1','#244a90')
 })
 for(const [id,market] of [['w28875009',true],['w28875010',false]] as const)span(id,0,3,(w,h,p,l)=>{
  p(w/2,.14,.102,w,1.45,.249,'#774638')
  p(w/2,h,.15,w+.37,.24,.65,slate)
  for(let i=0;i<3;i++){
   const x=w*(i+.5)/3
   for(const y of [5.79,8.64,11.49])balcony(p,x,y,2.75,(i+y)%2<1?silver:bone)
   p(x,h+.62,-1,.49,1.31,.57,slate)
   cooler(p,x-1.83,4.15)
  }
  if(market){
   p(w/2,1.43,.15,w,3.5,.32,'#886e6b')
   for(const x of [16.4,30.7]){
    pane(p,x,1.61,.397,12.31,2.41,9,black)
    p(x,2.98,.41,12.55,.25,.51,slate)
   }
   board(p,l,30.69,2.68,5.52,.6,'БАЛЕТМАРКЕТ',black)
   door(p,33.04,.32,.56,1.56,black)
   steps(p,33.04,2.11,2,.8)
  }else{
   for(const x of [12.7,16,19.3,22.6]){
    p(x,1.78,.176,2.21,1.95,.19,'#573d35')
    pane(p,x,1.78,.36,2.069,1.81,2,slate)
   }
  }
 })
}

function east({span}:Kit){
 function arcade(p:Put,x:number,y:number,w:number){
  const r=w*.47
  pane(p,x,y+1.35,.406,w,2.66,3,black)
  for(let j=0;j<11;j++){
   const dx=(j-5)*w/11,hh=Math.sqrt(Math.max(.02,r*r-dx*dx))
   p(x+dx,y+2.65+hh*.5,.416,w/11+.015,hh,.079,'glass')
  }
  arch(p,x,y+2.65,r,.51,cocoa)
  p(x,y+2.65+r,.61,.36,.44,.25,'#8b6e61')
 }
 span('w1268828685',3,2,(w,h,p,l)=>{
  p(w/2,h*.5-.38,.09,w,h+.8,.196,'#ddbe85')
  for(let j=0;j<10;j++)p(w/2,j*.55-.29,.211,w,.536,.25,cocoa)
  for(const y of [4.61,4.85,8.89,9.15,h-.38,h-.17])p(w/2,y,.3,w+.27,.21,.866,y<5?cocoa:white)
  for(let i=0;i<4;i++){
   const x=5.86+i*4.29
   arcade(p,x,.15,2.83)
   for(const y of [6.81,11.29,15.3]){
    p(x,y,.21,3.44,3.59,.19,white)
    pane(p,x,y,.399,2.93,3.14,3,black)
   }
   p(x,13.37,.29,2.35,.76,.19,white)
  }
  door(p,10.16,.16,.61,1.75,black)
  door(p,14.44,.16,.61,1.75,black)
  board(p,l,10.03,3.96,5.74,.78,'АПТЕКА',black,white,.844)
  board(p,l,12.22,3.96,1.11,.59,'36,6','#244bb2',white,.906)
  for(const side of [true,false])p(7.84,3.96,.91,side?.634:.21,side?.21:.634,.09,'#38c447')
  board(p,l,15.51,3.96,5.11,.78,'кофейня ДРИНКИТ',black,'#f9dc92',.844)
  board(p,l,3.04,4.67,5.93,.59,'БЦ ДИНАСТИЯ PLAZA',cocoa,white,.912)
  p(3.04,4.41,.44,6.44,.19,1.06,cocoa)
  for(let i=0;i<4;i++)p(.47+i*.88,11.94,.35,.29,13.23,.41,white)
  arch(p,1.82,10.81,1.19,.55,white)
  arch(p,1.82,15.96,1.62,.54,white)
 })
 span('r17735284',43,28,(w,h,p,l)=>{
  for(let j=0;j<11;j++)p(w/2,j*.49-.82,.079,w,.47,.449,cocoa)
  for(let i=0;i<24;i++){
   const x=(i+.5)*w/24
   arcade(p,x,.17,2.86)
   p(x+1.87,3.06,.557,.219,.57,.273,black)
   p(x+1.87,3.09,.701,.134,.345,.063,'#f6dc9b')
  }
  p(w*.5,4.38,.37,w,.24,.9,'#91786b')
  for(const x of [15.9,25,34.07,43.13])door(p,x,.16,.57,1.77,black)
  board(p,l,20.43,3.19,2.64,.57,'MONÉ',black,white,.729)
  board(p,l,29.51,3.19,2.72,.54,'ЦВЕТЫ',black,white,.729)
  for(const t of [-1,1])for(let i=0;i<11;i++)p(29.51+t*(1.43+.143*Math.sin(i)),.36+.283*i,.695,.33,.344,.28,i%3?'#951d38':'#e1a39b',i)
 })
 // White interlocking frames and round reliefs on the dark vertical bays.
 for(const [id,i,j] of [['r17735280',12,11],['r17735283',0,23],['r17735283',20,19]] as const)span(id,i,j,(w,h,p)=>{
  p(w/2,18.72,.184,w,29.44,.423,'#352f30')
  for(const t of [-1,1])for(const f of [.29,.397])p(w*(.5+t*f),18.81,.434,.177,29.43,.191,white)
  for(let k=0;k<4;k++){
   const x=w/2,y=7.81+7.11*k
   for(const t of [-1,1]){
    p(x,y+t*2.12,.47,w*.65,.17,.17,white)
    p(x,y+t*2.69,.514,w*.48,.18,.21,white)
    p(x,y+t*3.33,.522,.95,2.59,.274,white)
   }
   for(let q=0;q<12;q++)p(x,y,.49,2.3,.56,.234,white,q*Math.PI/12)
   arch(p,x,y,.944,.628,bone)
   for(let q=0;q<12;q++)p(x,y,.681,1.5,.39,.124,bone,q*Math.PI/12)
  }
  p(w/2,17.03,.542,w+.48,.29,.77,cocoa)
  p(w/2,h-.22,.27,w,.29,.64,cocoa)
 })
 span('w27651221',2,1,(w,h,p)=>{
  p(w/2,1.49,.128,w,4.7,.299,'#989ea4')
  p(w/2,3.47,.26,w,1.03,.341,white)
  for(let i=0;i<22;i++)p(w*(i+.5)/22,1.41,.289,.039,3.01,.06,silver)
  pane(p,w-6.42,1.68,.417,6.18,2.36,4,slate)
  door(p,w-6.36,.16,.56,1.83)
 })
 span('w27651221',0,9,(w,h,p,l)=>{
  p(w/2,1.44,.127,w,4.83,.31,'#9a9ca1')
  p(w/2,3.53,.27,w,1.08,.37,white)
  board(p,l,4.07,3.49,3.25,.71,'ЦВЕТЫ',white,'#aa3477')
  board(p,l,9.06,3.49,2.51,.71,'ГРИЛЬ',white,'#801725')
  pane(p,8.09,1.43,.37,4.99,2.54,3,red)
  door(p,8.55,.16,.54,1.58,red)
  p(8.55,2.81,1.04,3.71,.146,1.57,white)
  p(8.55,2.63,1.78,3.71,.26,.07,bone)
 })
 span('w27651220',2,1,(w,h,p)=>{
  for(const u of [.17,.5,.83]){
   const x=u*w
   for(const t of [-1,1])p(x+t*3.21,h/2,.203,1.11,h,.23,red)
   for(let j=0;j<17;j++){
    p(x,j*3.18+.56,.17,1.27,1.07,.24,red)
    for(const t of [-1,1])p(x+t*2.26,j*3.18+.56,.17,1.29,1.07,.24,red)
   }
  }
  for(const u of [.063,.333,.666,.937])for(let j=1;j<17;j++)balcony(p,w*u,j*3.18,u<.1||u>.9?5.12:7.33,j%3?silver:bone)
 })
 for(const [i,j] of [[3,2],[7,6]])span('w431163355',i,j,(w,h,p)=>{
  p(w/2,8.43,.111,w,18.69,.238,'#748085')
  for(let k=0;k<9;k++){
   const x=w*(.5+k)/9
   if(k===1||k===7)p(x,6.68,.24,1.11,11.39,.23,['#bb4531','#e0b83f','#3375ae'][k%3])
   else for(const y of [2.39,6.66,10.97])pane(p,x,y,.34,w/14,3.15,2,black)
   p(x,14.88,.29,w/10,1.26,.23,['#dc914b','#347bb8','#bd423d'][k%3])
  }
  for(let t=0;t<w;t+=.235)p(t,1.32,3.4,.062,3.39,.08,silver)
  p(w/2,2.88,3.4,w,.095,.088,silver)
 })
 for(const [id,n] of [['w136288500',3],['w27639926',4]] as const){
  for(let k=0;k<n;k++)span(id,7+k*5,5+k*5,(w,h,p)=>{
   p(w/2,1.31,.123,w,4.15,.279,'#868580')
   p(w/2,3.25,.31,w,.26,.95,bone)
   for(const x of [.19,.81]){
    const u=w*x
    p(u,h*.53,.113,w*.319,h*.94,.241,'#e6e5de')
    for(let j=1;j<17;j++){
     const y=1.72+j*3.18
     pane(p,u,y,.28,1.72,1.53,3,white)
     if((k+j*3+Math.round(x*9))%5===0)cooler(p,u+.61,y-1.173,.466)
    }
   }
   for(const t of [-1,1])p(w/2+t*2.58,1.57,.783,.442,3.17,1.56,bone)
   p(w/2,3.16,.961,6.4,.253,2.1,bone)
   door(p,w/2,.161,.376,2.38,cocoa)
  })
 }
 span('w27639939',8,7,(w,h,p)=>{
  for(let i=0;i<5;i++)p(w/2,i*.38-.52,.15,w,.365,.345,'#999992')
  for(const x of [10.22,31.06]){
   p(x,5,.195,4.06,9.54,.441,'#e4d6c7')
   for(const y of [4.67,7.98])pane(p,x,y,.54,1.76,2.31,3,cocoa)
   for(let j=0;j<6;j++)for(const t of [-1,1])p(x+t*1.59,.24+j*.465,.51,1.26,.428,.197,white)
   p(x,1.15,.521,1.86,2.32,.17,'#863c33')
   p(x,2.76,.522,4.32,.19,.389,white)
  }
  gable(p,10.22,h+.144,5.09)
  arch(p,10.22,8.04,1.037,.721,white)
  steps(p,18.23,5.72,5,.78)
  door(p,18.23,.8,.58,1.43,'#8f2f2e')
  p(18.23,3.48,.64,3.96,.22,.24,'#ae3138')
  p(5,3.34,.57,3.76,.35,.264,'#ebc038')
  pane(p,14.41,2.08,.336,2.69,2.33,2,slate)
  for(let i=0;i<30;i++)p(13.37+i%6*.41,1.23+Math.floor(i/6)*.396,.456,.328,.353,.079,['#dfbc34','#a43236','#849f51'][i*7%3],i)
 })
}
export const khor:Street={
 facades:{
  w28045664:{style:'russet',colors:['#c8aaa1']},w28045665:{style:'russet',colors:['#d2c29d']},
  w28045666:{style:'russet',colors:['#d0c8b7']},w125159164:{style:'glass',colors:['#61707c']},
  r3008050:{style:'russet',colors:['#ddd8c8']},r2131965:{style:'ivory',colors:['#ecc784']},
  w28046146:{style:'ivory',colors:['#e4d5b4']},r2132127:{style:'russet',colors:['#b7a876']},
  w28875029:{style:'hospital',colors:['#e4e2db']},r2131968:{style:'russet',colors:['#c3b698']},
  w28875011:{style:'hospital',colors:['#dedcda']},w28875012:{style:'hospital',colors:['#e1ded8']},
  w28875009:{style:'russet',colors:['#ac8a62']},w28875010:{style:'russet',colors:['#ae774f']},
  w1268828685:{style:'ivory',colors:['#dfbd83']},r17735275:{style:'ivory',colors:['#b89c85']},
  w27651220:{style:'hospital',colors:['#e1e1de']},w27651221:{style:'graphite',colors:['#979d9e']},
  w431163355:{style:'hospital',colors:['#727d81']},w27639939:{style:'ivory',colors:['#e3d6c3']},
  w136288500:{style:'hospital',colors:['#d7c490']},w27639926:{style:'hospital',colors:['#d8c798']}
 },
 trees:[
  [3169,-479,14,4.8],[3176,-482,12,4],[3111,-494,13,4],[3129,-499,14,5],[3138,-500,13,4.6],[3148,-506,14,4],
  [3052,-506,12,4],[3064,-507,14,4.5],[3070,-509,13,4],[3422,-497,11,3.9],[3464,-504,13,4],
  [3473,-528,14,5],[3484,-529,14,4.5],[3498,-535,12,4],[3519,-539,13,4.7],
  [3407,-437,14,3.8],[3401,-436,14,3.6],[3395,-435,14,3.3],[3384,-431,14,3.7],[3377,-429,15,4.2],[3372,-427,14,4],
  [3343,-467,8,3],[3356,-472,12,4],[3371,-478,9,3.1],[3380,-481,7,2.5],
  [2980,-472,16,4.6],[2973,-468,14,3.9],[2966,-470,15,4.3],[2915,-482,15,4],[2902,-480,13,3.6],[2929,-484,15,4.6],
  [2853,-477,15,4],[2842,-475,14,3.9],[2833,-475,15,4],[2828,-470,11,4],[2817,-469,16,4.4],
  [2788,-462,15,5],[2779,-454,14,4.3],[2773,-451,13,4.5],[2763,-452,16,4.5],[2757,-451,15,4.6],
  [3757,-470,11,3.6],[3804,-517,12,4.5],[3811,-514,13,4.4],[3842,-502,7,3.4],
  [4050,-350,13,4],[4060,-345,14,4],[4077,-339,12,3.8],[4084,-337,13,4],
  [4113,-323,12,4],[4153,-300,10,3.6],[4169,-301,12,4.4],[4190,-286,11,4],
  [4284,-255,10,3.1],[4308,-246,12,4],[4316,-243,9,3.4],[4335,-229,11,3.95],
  [3959,-405,13,4],[3964,-401,12,4]
 ],
 detail(kit){
  blocks(kit)
  east(kit)
  west(kit)
  classic(kit)
 }
}
