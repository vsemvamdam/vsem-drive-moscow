import type {Street} from './street-kit.ts'
import {ac,frame,steps} from './frontage.ts'
import type {Put,Row,Tools} from './frontage.ts'

type Label=Parameters<Row>[3]
const white='#f5f2e6',ivory='#e6dac1',zinc='#989da1',iron='#343335',umber='#71584a',teal='#1e6c54',red='#ba362c'

// Shop openings are centred on the local building edge. The shallow glass
// surface picks up the reflections of the trees and the opposite buildings.
function board(p:Put,l:Label,x:number,y:number,w:number,h:number,text:string,bg=iron,fg=white,d=.61){
 p(x,y,d-.1,w,h,.19,bg)
 l(x,y,d+.009,w-.035,h-.02,text,bg,fg)
}
function crown(p:Put,x:number,y:number,d:number,r:number,t:number,c:string,n=13){
 const step=Math.PI/n
 for(let j=0;j<n;j++){
  const a=(j+.5)*step
  p(x+r*Math.cos(a),y+r*Math.sin(a),d,step*(r+t/2)*1.03,t,.14,c,a-Math.PI/2)
 }
}
function arch(p:Put,x:number,bottom:number,height:number,w:number,d=.3,c=white){
 const r=w*.5,top=bottom+height-r,t=Math.min(.27,r*.19)
 frame(p,x,(bottom+top)/2,d,w,top-bottom,w>2.5?3:2,c,true)
 const n=w>2.5?10:6
 for(let i=0;i<n;i++){
  const v=(i+.5)/n*2-1,h=r*Math.sqrt(1-v*v)
  p(x+v*r,top+h/2,d,w/n+.003,h,.107,'glass')
 }
 for(const s of [-1,1])p(x+s*(r+t*.48),(bottom+top)/2,d+.09,t,top-bottom+.03,.21,c)
 p(x,top+r*.49,d+.088,.069,r,.062,c)
 crown(p,x,top,d+.11,r+t*.38,t*1.37,c)
}
function balcony(p:Put,x:number,y:number,w:number,c:string,glazed:boolean){
 p(x,y,.68,w+.24,.15,1.46,ivory)
 for(const s of [-1,1]){
  p(x+s*w*.38,y-.24,.48,.24,.39,.98,ivory)
  p(x+s*w*.49,y+.47,.69,.068,.91,1.35,c)
 }
 if(c===iron){
  for(let i=0;i<=9;i++)p(x+w*(i/9-.5),y+.45,1.31,.036,.93,.055,c)
  for(const h of [.2,.88])p(x,y+h,1.32,w+.08,.066,.08,c)
 }else p(x,y+.48,1.31,w,.89,.108,c)
 if(glazed)frame(p,x,y+1.77,1.28,w,1.65,4,c===iron?iron:white)
}
function course(p:Put,w:number,y:number,c=white){
 p(w/2,y,.18,w+.14,.16,.42,c)
 p(w/2,y+.15,.21,w+.27,.14,.62,c)
}
function inlet(p:Put,x:number,y=.32,w=1.6,c=iron){
 frame(p,x,y+1.13,.37,w,2.26,2,c,true)
 p(x-.17,y+1.03,.51,.056,.57,.056,zinc)
}
function tube(p:Put,w:number,y:number){
 p(w*.5,y,.46,w,.069,.062,'#dcb353')
 for(const s of [.22,w-.22])p(s,y/2,.46,.069,y,.062,'#dcb353')
}
function signCross(p:Put,x:number,y:number){
 for(const s of [0,1])p(x,y,.59,s?.92:.3,s?.3:.92,.2,teal)
}
function shopRow({span}:Tools){
 span('w157600486',6,5,(w,h,p,l)=>{
  const c='#d2bc96',mid=w/2
  p(mid,2.66,.094,w,6.89,.2,c)
  p(mid,.15,.21,w,.62,.22,umber)
  course(p,w,6.02,'#a28964')
  for(let i=0;i<19;i++){
   const x=(i+.5)*w/19
   for(const y of [8.12,11.11])frame(p,x,y,.14,1.48,1.88,2,'#e0d0ad')
   if([1,4,8,9,12,13,15,17].includes(i))ac(p,x+1,6.94)
   if(i%4===1)for(let j=0;j<3;j++)balcony(p,x,12.93+6.2*j,2.16,iron,i===17&&j===1)
  }
  // Dark mullions span two floors, interrupted by the three shop entrances.
  for(let i=0;i<10;i++){
   const x=14.15+i*3.36
   frame(p,x,1.82,.245,3.33,2.9,2,iron,true)
   frame(p,x,4.73,.25,3.33,2.26,1,iron,true)
  }
  for(const x of [16.46,34.31,39.66]){
   inlet(p,x,.45,2.52,iron);steps(p,x,3.53,3,1.21)
  }
  for(const x of [4,8.22,48.5,52.05,56.3])inlet(p,x,.31,1.94,x===56.3?white:iron)
  board(p,l,6.57,3.19,8.22,.66,'ГРУЗИНСКОЕ КАФЕ')
  for(const x of [2.67,5.57,7.37,10.21])for(let i=0;i<9;i++)p(x,.61+i*.27,.604,.083,.09,.12,'#ffdf99')
  p(16.46,3.21,.88,4.32,.12,1.77,'#715045')
  crown(p,16.46,3.18,1.7,1.64,.19,'#a55235')
  board(p,l,16.46,3.14,4.75,.56,'САЛОН КРАСОТЫ',umber,white,1.84)
  for(const [x,label] of [[24.23,'GRINTOSA'],[27.59,'ТКАНИ'],[30.95,'ИТАЛИИ'],[37.67,'АТЕЛЬЕ']] as const)
   board(p,l,x,3.38,3.36,.68,label,'#202032')
  board(p,l,34.31,3.38,3.36,.91,'GRINTOSA','#191b2a',white,1.11)
  board(p,l,34.31,2.79,3.36,.38,'ТКАНИ','#191b2a',white,1.11)
  board(p,l,42.71,3.38,6.72,.69,'Showroom   COCOON   trends')
  board(p,l,50.13,3.09,7.55,.79,'GROOMING  HALL','#4e4944','#f8bf6f')
  steps(p,4,3,2,1.3);steps(p,48.5,2.5,2,1.41)
  for(const y of [h-1,15.08])course(p,w,y,'#b09264')
 },true)
 span('w157600487',12,9,(w,_h,p,l)=>{
  p(w/2,1.74,.093,w,4.59,.2,ivory)
  frame(p,w/2,1.81,.21,1.49,1.57,2)
  board(p,l,3.28,3.57,5.67,.62,'ТЕКСТИЛЬ ДЛЯ ДОМА','#702f3c')
  board(p,l,11.32,3.51,7.67,.56,'TIME TO GROW | КОСМЕТИКА ДЛЯ РОСТА ВОЛОС','#354340')
  for(const x of [3.41,10.98]){
   inlet(p,x,.47,1.56);steps(p,x,2.02,3,1.22)
   p(x,2.99,.74,1.94,.1,1.52,iron)
  }
  for(let i=0;i<51;i++){
   const x=10.98+(i<16?-1.28:i<35?(i-25)*.14:1.28),y=i<16?.46+i*.17:i<35?3.11:.46+(50-i)*.17
   p(x+.076*Math.cos(i*3),y,.84,.27,.26,.29,['#b9521a','#c67922','#873515','#a32416'][i%4],i*.41)
  }
  for(const x of [12.77,14.02]){
   p(x,.49,2.12,.08,.92,.08,iron)
   for(let i=0;i<6;i++)p(x,1.16,2.12,.44,.39,.24,white,i*.52)
  }
  for(let y of [3.95,9.9,15.86]){
   course(p,w,y,'#ad9066')
   for(let x of [4,7.83,11.65]){
    p(x,y+.84,.32,1.66,.044,.08,iron)
    for(let i=-4;i<5;i++)p(x+i*.2,y+.48,.32,.038,.71,.042,iron)
   }
  }
 },true)
 span('w28046127',2,0,(w,h,p,l)=>{
  p(w/2,.42,.12,w,2.6,.27,'#6a4a45')
  board(p,l,12.4,1.22,5.85,.55,'NAILS & BEAUTY','#532f2d')
  for(let x=2.6;x<w-1;x+=3.65){
   for(let j=0;j<4;j++)p(x,.88-j*.093,.243+j*.195,2.39,.099,.221,'#dee0d8')
   if(x%11<4)ac(p,x+1.12,1.04)
  }
  for(const y of [6.17,h-.44])course(p,w,y,'#b19877')
 },true)
}

// Six three-sided bays project above the retail arcade at Nos. 15 and 19.
function bay(p:Put,x:number,y:number,h:number,c:string){
 const floors=Math.max(1,Math.round(h/3.05)),step=h/floors
 p(x,y+h/2,.82,3.28,h,1.68,c)
 for(const s of [-1,1])p(x+2.13*s,y+h/2,.81,1.92,h,.21,c,0,s*1.006)
 for(let i=0;i<floors;i++){
  const top=y+step*(i+.5),arched=i%3===2
  if(arched)arch(p,x,top-.98,2.18,1.42,1.774)
  else frame(p,x,top,1.791,1.58,1.86,2,i%4?white:iron)
  for(const s of [-1,1]){
   const angle=s*1.006
   p(x+2.27*s,top,.942,1.074,1.76,.126,'glass',0,angle)
   p(x+2.34*s,top-.9,1.005,1.22,.077,.176,white,0,angle)
   p(x+2.36*s,top+.44,1.011,1.12,.062,.062,white,0,angle)
  }
  if(i===0||i%3===1||i===floors-1){
   const base=top+step/2-.077
   p(x,base,1.695,3.43,.22,.343,white)
   for(const s of [-1,1])p(x+2.235*s,base,.876,2.12,.22,.372,white,0,s*1.006)
  }
 }
}
function arcade({span}:Tools,id:string,a:number,b:number,food:boolean){
 span(id,a,b,(w,h,p,l)=>{
  const step=w/8,c=food?'#e0c691':'#d7c399'
  p(w/2,2.34,.094,w,6.01,.213,c)
  p(w/2,.046,.211,w,.79,.35,'#6c625a')
  for(const y of [5.46,12.71,19.1,h-.34])course(p,w,y,white)
  for(let i=0;i<8;i++){
   const x=step*(i+.5)
   for(const s of [-1,1])arch(p,x+s*step*.244,.34,4.75,3.43)
   arch(p,x,.294,4.743,1.682)
   if(i===1||i===3||i===5||i===6){
    inlet(p,x,.31,1.5);steps(p,x,2.18,2,1.25)
   }
   if(i===0||i===3||i===6||i===7)ac(p,x+step*.444,3.202)
   for(let f=0;f<7;f++){
    if((f*3+i)%6===3)ac(p,x-.98,6.73+3.105*f)
    if(i===0||i===2||i===5||i===7){
     if(f>0)balcony(p,x,6.168+f*3.1,2.53,(f+i)%3===0?iron:'#ccb88e',(f+i)%4===2)
    }
   }
  }
  for(const r of [1,2,3.445,4.55,6,7])bay(p,r*step,5.48,h-6.7,c)
  if(food){
   for(const x of [step*5.256,step*5.744,step*6.256,step*6.744,step*7.256]){
    p(x,3.24,.492,3.48,.59,.137,white)
    if(x>step*7)board(p,l,x,3.241,3.47,.52,'ГАЛЕРЕЯ ЕДЫ',white,'#a5203d')
   }
   for(let i=0;i<4;i++)p(step*6.51+.18*Math.sin(i*1.57),3.018+.18*Math.cos(i*1.57),.552,.26,.276,.113,'#7da945',.7)
   for(let i=0;i<3;i++){
    const x=w*.48+i*5
    p(x,.53,13,.633,1.08,.617,'#4f8c73')
    p(x,1.106,13,.797,.114,.79,'#679583')
   }
  }else{
   board(p,l,step*1.5,3.11,2.91,.6,'БИМ','#b73335')
   for(const s of [-1,1])p(step*1.5+1.33*s,1.66,.511,.195,3.05,.335,red)
   for(const x of [step*3.5,step*6.5]){
    const c=x>w/2?white:iron
    p(x,2.88,1.35,3.07,.16,2.64,c)
    for(const s of [-1,1])p(x+s*1.411,1.46,2.49,.084,2.9,.084,c)
   }
   // A gently sloping, railed approach to the northern porch.
   const toe=6.5*step-9
   p(toe+4,.168,2.4,8.23,.169,1.56,zinc,.037)
   for(const side of [1.72,3.09]){
    for(let i=0;i<9;i++)p(toe+i,.52+i*.038,side,.052,1.001,.05,zinc)
    for(const y of [.52,1.07])p(toe+4,y+.15,side,8.05,.047,.052,zinc,.037)
   }
  }
 },true)
}
function wings({span}:Tools){
 const corners:[string,number,number,string][]=[
  ['r2131970',6,5,'15-1'],['r2131972',3,2,'15-3'],
  ['w546413219',0,5,'19-1'],['w24968400',1,0,'19-3']
 ]
 for(const [id,i,j,part] of corners)span(id,i,j,(w,h,p,l)=>{
  const x=w*.5,k=part==='15-1',north=part.endsWith('3')
  p(x,2.243,.097,w,5.743,.211,north?'#c8bfaf':'#dfcda6')
  p(x,.117,.157,w,.65,.337,umber)
  for(const y of [5.18,14.687,h-.41])course(p,w,y)
  for(const dx of [.18,.5,.82]){
   if(part==='19-3')frame(p,w*dx,2.33,.32,1.84,2.44,2,white,true)
   else arch(p,w*dx,.51,4.25,1.974)
  }
  for(let f=0;f<5;f++)balcony(p,x,8.21+f*3.092,3.66,north?iron:k?'#acc988':'#c1b9a3',north?part==='15-3'&&f%2===1:f!==3&&f!==0)
  if(k){
   inlet(p,x*.36,.304);steps(p,x*.36,2.06,2,1)
   crown(p,x*.36,2.5,1.31,.895,.141,iron)
   p(x*.36,2.88,.786,1.82,.181,1.45,iron)
   tube(p,w,3.14)
  }else if(part==='19-1'){
   board(p,l,x*.77,3.01,w*.73,.672,'МАГНИТ',red)
   const u=w*.832
   inlet(p,u,.31,1.674);steps(p,u,3.29,2,1.49)
   for(const s of [-1,1])p(u+s*1.3,1.72,.491,.211,3.18,.284,red)
   p(u,3.23,.5,2.824,.265,.28,red)
  }else if(part==='19-3'){
   board(p,l,x*1.44,4.233,4.21,.691,'АПТЕКА','#d3c3a4',teal)
   board(p,l,x*.47,4.233,1.49,.68,'24','#d3c3a4',teal)
   board(p,l,x,2.767,1.59,.522,'24',white,red)
   signCross(p,1.408,4.22);signCross(p,x*1.642,1.993)
   inlet(p,x,.477,1.57,white);steps(p,x,2.81,3,1.12)
   p(x,3.21,.567,2.51,.23,.972,white)
   ac(p,4.39,2.41);ac(p,9.33,2.411)
  }else{
   board(p,l,x,2.938,w-.45,.54,'АПТЕКИ    +    ГОРЗДРАВ','#526050',white)
   inlet(p,x,.289,1.64,teal);steps(p,x,2.52,2,1.144)
   signCross(p,x*.65,2.92)
  }
 },true)
 span('r2131970',4,3,(w,h,p)=>{
  arch(p,w/2,.372,4.467,2.171)
  for(let i=0;i<6;i++)frame(p,w/2,6.529+i*3.102,.19,1.69,1.834,2)
  course(p,w,5.18);course(p,w,h-.41)
 },true)
 // On the side street the houses turn towards each other.
 span('w546413219',1,0,(w,h,p)=>{
  for(const x of [3.1,9.36,15.62,21.88,28.14]){
   p(x,3.97,.097,2.94,8.36,.219,ivory)
   frame(p,x,1.28,.279,1.91,1.989,2)
   arch(p,x,4.27,2.89,1.97,.314)
   for(let i=0;i<6;i++)p(x+.118*Math.sin(i*1.047),3.02+.118*Math.cos(i*1.047),.34,.111,.18,.124,white,i*1.047)
  }
  tube(p,w,3.51)
  for(let x of [11.86,25.75])p(x,h/2,.467,.139,h,.145,zinc)
  p(w/2,.16,.3,w,.19,.21,zinc)
 },true)
 span('w546413218',4,3,(w,h,p)=>{
  p(w/2,.14,.167,w,.751,.369,umber)
  for(let x of [3.41,8.151,12.944,17.724,22.12])for(let i=0;i<3;i++)frame(p,x,2.23+i*3.14,.201,1.696,1.872,2)
  for(let i=0;i<20;i++)p(w/2,.594+i*.468,.101,w,.043,.115,'#f0eee4')
  course(p,w,h-.33)
 },true)
}

function park({span,box}:Tools){
 // A three-tier fountain, paving and outdoor furniture on the park side.
 const X=2960.2,Z=-1739.27
 function rim(y:number,r:number,h:number,c:string){
  const n=20
  for(let i=0;i<n;i++){
   const a=i*Math.PI*2/n
   box(X+r*Math.cos(a),Z-r*Math.sin(a),y,.145,h,r*.322,a,c)
  }
 }
 function disk(y:number,r:number,h:number,c:string){
  for(let i=0;i<9;i++)box(X,Z,y,1.953*r,h,.343*r,i*Math.PI/9,c)
 }
 disk(.082,3.23,.224,'#847364')
 rim(.376,3.108,.457,'#9f9482')
 rim(.417,2.961,.331,'#388fbd')
 disk(.362,2.956,.056,'#50c1d5')
 for(let i=0;i<3;i++){
  const y=.938+i*.562,r=.892-i*.242
  disk(y,r,.138,'#868a87')
  rim(y+.052,r,.157,'#b1ae9e')
  disk(y-.311,.168,.55,'#78756a')
  for(let j=0;j<8;j++){
   const a=j*.7854+i*.29
   box(X+(r+.033)*Math.cos(a),Z-(r+.033)*Math.sin(a),y-.281,.035,.572,.039,a,'#9fc7ca')
  }
 }
 span('w289283397',6,5,(w,_h,p)=>{
  p(w/2,1.432,.14,w,2.89,.302,'#683c2b')
  for(let i=0;i<8;i++){
   const x=(i+.5)*w/8
   frame(p,x,1.44,.34,w/8-.264,2.41,2,umber,true)
   p(x,2.453,.772,.21,.211,.177,'#ffcf75')
  }
  p(w/2,3.142,.781,w+.22,.32,2.13,'#354438')
  for(const x of [3.9,w-3.9]){
   p(x,2.754,3.471,8,.155,6.95,'#394037')
   for(const d of [.65,6.59])for(const s of [-1,1])p(x+s*3.71,1.349,d,.112,2.77,.108,iron)
  }
 },true)
 const wood='#583326'
 for(const [x,z] of [[2959.8,-1731],[2962.53,-1733.21],[2965.61,-1734.17],[2966.2,-1731.12],[2956.07,-1742.85],[2957.21,-1746.76],[2954.12,-1745.41],[2960.6,-1744.83]]){
  box(x,z,.757,1.31,.093,.836,0,'#d7cdb1')
  for(const s of [-1,1]){
   for(const u of [-1,1])box(x+s*.53,z+u*.28,.38,.074,.75,.081,0,wood)
   const dz=z+s*.84
   box(x,dz,.446,.531,.085,.507,0,wood)
   for(const k of [-1,1]){
    box(x+k*.204,dz+s*.211,.483,.049,.96,.048,0,wood)
    box(x+k*.204,dz-s*.2,.204,.049,.44,.048,0,wood)
   }
   box(x,dz+s*.204,.814,.5,.207,.054,0,wood)
  }
 }
}
function north({span}:Tools){
 span('w46946546',10,9,(w,h,p)=>{
  // The rounded stack of glazed bays projects from the eastern end.
  const y0=3.21,x=w/2,step=(h-y0)/10,r=5.72
  for(let i=0;i<10;i++){
   const y=y0+step*i
   for(let j=-4;j<=4;j++){
    const a=j*.317,c=Math.cos(a),s=Math.sin(a)
    const u=x+r*s,d=.354+c*r
    p(u,y+.49,d,1.897,.99,.347,i<5?'#bb805f':'#956853',0,a)
    p(u,y+step/2+.433,d,1.836,step-.928,.157,'glass',0,a)
    for(const dx of [-.899,0,.899])p(u+dx*c+.102*s,y+step/2+.429,d-dx*s+.1*c,.056,step-.938,.057,'#513727',0,a)
    for(let k=0;k<3&&i>=5;k++){
     const off=(k-1)*.55
     p(u+.182*s+off*c,y+.19+((j+7+k+i)%3)*.268,d+.182*c-off*s,.41,.213,.051,[(k+j+8)%3===0?'#68453a':'#deb083','#d7b697'][i%2],0,a)
    }
    if(i===9)p(u,y+step,d,1.84,.12,.33,iron,0,a)
   }
   for(const s of [-1,1]){
    frame(p,x+s*7.814,y+step/2+.22,.28,3.1,1.79,3,'#5d3b2c')
    if(i>4)for(let k=0;k<7;k++)p(x+(6.1+k*.576)*s,y+.26,.31,.467,.37,.136,['#855045','#dab587','#a75b43'][(i+k)%3])
   }
  }
  for(let j=0;j<7;j++)p(x,h+.17+j*.346,.37,(w+.4)-j*1.05,.38,12-j*.717,'#444449')
 })
 span('w157600494',4,3,(w,_h,p)=>{
  // The source footprint has no levels. Only the visible four-storey
  // street wing is built up above the footprint.
  p(w/2,8.691,-8.11,w,11.13,16.33,'#a49f91')
  p(w/2,7.114,.108,w,14.711,.237,'#aaa797')
  for(let i=0;i<23;i++){
   const x=w*(i+.5)/23
   p(w*i/23,7.39,.232,.081,14.26,.058,'#56534b')
   for(let j=0;j<4;j++){
    const y=1.916+j*3.38
    frame(p,x,y,.32,i%3===0?.94:1.41,2.14,i%3===0?1:2,'#e1ded7')
    if((i*3+j*7)%11===3)ac(p,x+1.009,y-.68,.291)
   }
  }
  for(let i=0;i<5;i++)p(w*.5,3.48*i+.044,.222,w,.092,.108,'#5b554e')
  course(p,w,14.36,'#696252')
  for(let x of [w*.39,w*.61]){
   p(x,6.16,9,.113,12.32,.113,white)
   for(let k=0;k<3;k++)p(x-.734,11.82-k*.294,9,1.52,.296,.082,x<w/2?[white,'#596ca4','#ae403c'][k]:'#aac5ca')
  }
 })
 span('w37791113',0,7,(w,h,p)=>{
  p(w/2,7.45,.106,w,15.871,.272,'#bca586')
  for(let i=0;i<25;i++){
   const x=w*(i+.5)/25
   for(let f=0;f<4;f++){
    frame(p,x,1.93+3.12*f,.337,2.158,1.89,2,(i+f)%5>2?white:'#5d6463')
    if((i+f*8)%5===2)ac(p,x-.63,1.01+f*3.12,.38)
   }
   p(x,h-1.244,.247,.198,.573,.067,iron)
  }
  p(w*.854,3.261,2.375,w*.294,1.166,4.894,'#b7ac94')
  for(let j=0;j<9;j++)frame(p,w*(.724+j*.032),1.44,4.31,w*.032,2.76,2,iron,true)
  for(let i=0;i<16;i++){
   const x=2.26+i*2.93
   p(x,.471,10.56,.156,.88,.159,'#594534')
   for(let j=0;j<3;j++)p(x,1.087+j*.164,10.56,1.15-j*.11,.949-j*.21,1.107-j*.116,['#475935','#52663b','#647441'][j],0,i*.39+j*.43)
  }
  p(w*.723,5.86,8.6,.104,11.73,.11,white)
  for(let k=0;k<3;k++)p(w*.723+.844,11.351-k*.354,8.65,1.72,.36,.076,[white,'#3a4b85','#894637'][k])
 },true)
 span('w46946557-p2',4,2,(w,h,p)=>{
  for(const x of [w*.277,w*.731]){
   p(x,h*.5+1.76,.55,3.274,h-3.62,1.164,'#bf7452')
   for(let i=0;i<11;i++){
    frame(p,x,5.074+i*3.014,1.295,1.661,1.924,2)
    p(x,3.917+i*3.014,1.29,1.967,.37,.146,'#7d8a7d')
   }
  }
  for(let y of [3.8,12.441,31.162])course(p,w,y)
  for(let i of [3,4,5])p(w*i/6,1.82,.38,.63,3.681,.853,white)
 })
 span('w160417643',6,5,(w,_h,p)=>{
  p(w/2,.483,.129,w,1.648,.279,'#884835')
  for(let i=0;i<7;i++)p(w*.5,1.37+i*.328,.143,w,.105,.254,white)
  for(let i=0;i<15;i++){
   const x=(i+.5)*w/15
   frame(p,x,2.26,.367,1.722,1.738,2)
   for(let j=-4;j<=4;j++)p(x+j*.182,2.261,.531,.038,1.78,.04,'#c2c4bd')
  }
 },true)
 span('w27931628',2,1,(w,h,p)=>{
  p(w/2,.241,.168,w,1.296,.368,'#654c43')
  for(let j=0;j<5;j++){
   const y=2.092+j*(h-1.22)/5
   for(let i=0;i<19;i++){
    const x=w*(i+.5)/19
    frame(p,x,y,.192,1.831,1.54,2)
    if(j&&[3,8,14].includes(i))balcony(p,x,y-.987,2.766,'#c1b7a4',false)
   }
   p(w*.5,y-1.074,.115,w,.052,.198,'#9c907d')
  }
 },true)
}

function school({span}:Tools){
 span('r16837278',10,8,(w,h,p,l)=>{
  p(w/2,h/2-.32,.107,w,h+.66,.248,'#bf7157')
  p(w/2,.317,.201,w,1.56,.332,'#604a41')
  for(let i=0;i<12;i++){
   const x=w*(i+.5)/12
   if(i%3===1)p(x,h*.619,.186,2.033,h*.668,.23,'#dbd4bf')
   for(let f=0;f<5;f++)frame(p,x,2.963+(h-3.55)*f/5,.351,1.664,2.44,2)
  }
  for(const y of [7.121,h-.54,h-.266])course(p,w,y)
  const mid=w*.51
  p(mid,1.972,.373,8.23,3.74,.261,'#84433b')
  inlet(p,mid,.647,2.37,'#672819')
  steps(p,mid,6.86,4,2.151)
  p(mid,3.83,1.289,8.96,.322,2.87,white)
  for(const s of [-1,1])p(mid+s*3.828,1.998,2.21,.511,3.81,.522,white)
  for(const [a,b] of [[-4,16.1],[25.4,w+5]]){
   for(const y of [.31,1.58])p((a+b)/2,y,10.1,b-a,.085,.081,iron)
   for(let i=a;i<b;i+=.374)p(i,.948,10.1,.041,1.653,.058,iron)
  }
  const x=w*.732
  p(x,1.463,19.25,5.21,2.935,2.27,zinc)
  frame(p,x,1.422,20.438,4.671,1.934,4,iron,true)
  board(p,l,x,2.798,4.796,.64,'ПРЕССА','#b2b2aa',iron,20.568)
  p(2.29,2.662,19.746,7.83,.16,2.169,'#bec1ba')
  for(const u of [-1.109,5.72])p(u,1.28,19.124,.111,2.64,.113,zinc)
  frame(p,2.273,1.371,18.706,6.87,2.295,3,zinc,true)
  p(2.2,.5,19.441,5.71,.104,.544,iron)
 },true)
}
function south({span}:Tools){
 span('w157600505',4,2,(w,_h,p)=>{
  for(let i=0;i<12;i++){
   const x=(i+.5)*w/12
   if(i===4||i===8){
    inlet(p,x,.31,1.397);steps(p,x,1.85,2,.925)
    p(x,2.762,.731,1.959,.115,1.717,iron)
    ac(p,x-.84,3.48);ac(p,x-.84,4.27)
   }else{
    frame(p,x,1.775,.237,1.366,1.813,2,'#893621')
    p(x,.832,.336,1.542,.09,.393,'#bd5442')
   }
  }
  course(p,w,3.21,'#b9b2a3')
 },true)
 for(const [id,start,end] of [['w28045669',0,13],['w28046128',3,2]] as const){
  span(id,start,end,(w,h,p,l)=>{
   p(w/2,1.783,.097,w,4.501,.253,'#c6b09e')
   p(w/2,.067,.153,w,.582,.344,umber)
   for(let i=0;i<3;i++){
    const x=w*(i+1)/4
    for(let j=0;j<5;j++)frame(p,x,5.111+3.001*j,.214,1.495,1.815,2)
    if(start===3)frame(p,x,1.864,.273,1.549,1.74,2)
   }
   for(let y of [3.631,9.748,h-.394])course(p,w,y,'#b4925f')
   if(start===0){
    frame(p,2.576,2.039,.276,4.822,2.451,3,'#cfcdaf',true)
    frame(p,11.122,2.04,.291,7.622,2.45,5,'#d5b5d5',true)
    p(2.56,3.31,.365,5.11,.496,.31,'#28434d')
    p(11.106,3.325,.372,7.657,.516,.312,'#483955')
    inlet(p,3.36,.802,1.439,white);steps(p,3.36,4.311,5,1.425)
    inlet(p,8.502,.62,1.389,white);steps(p,8.5,2.265,4,.945)
   }else{
    p(-1.28,1.492,.662,3.114,3.029,1.492,iron)
    frame(p,-1.287,1.406,1.454,2.786,2.457,2,iron,true)
    board(p,l,-1.28,2.777,3.519,.573,'САЛОН КРАСОТЫ',iron,white,1.573)
    ac(p,w*.49,2.499,.224)
   }
  },true)
 }
 span('w85426542',3,2,(w,h,p)=>{
  p(w/2,.361,.171,w,1.431,.382,'#633c32')
  for(const y of [13.247,16.25,h-.522])course(p,w,y)
  for(const x of [w*.218,w*.505,w*.775]){
   for(let i=0;i<5;i++)balcony(p,x,10.15+i*3.131,3.41,i%2?iron:'#c6b9a2',i===1||i===3)
   ac(p,x+2.434,10.469)
  }
 },true)
 span('w157600511',5,2,(w,h,p,l)=>{
  p(w/2,3.264,.121,w,7.421,.29,white)
  for(let i=0;i<12;i++)frame(p,(i+.5)*w/12,2.049,.298,w/12-.41,2.64,3,zinc,true)
  for(const x of [w*.416,w*.811]){
   const c=x<w*.6?teal:'#315187'
   steps(p,x,3.143,4,1.46);inlet(p,x,.629,2.214,c)
   for(let i=0;i<9;i++)crown(p,x,2.991,.461+i*.156,1.537,.167,c)
   if(c===teal)board(p,l,x,3.843,1.147,.981,'5','#c92c28',white,1.951)
  }
  for(const y of [6.414,16.331,h-.421])course(p,w,y)
 },true)
 span('w28046122',4,3,(w,h,p)=>{
  inlet(p,1.545,.48,1.886);steps(p,1.545,2.59,3,1.26)
  for(let i=0;i<7;i++)crown(p,1.545,2.673,.318+i*.182,1.205,.192,'#335ca0')
  for(let y of [5.061,8.256,11.794])balcony(p,w*.529,y,2.315,iron,false)
  ac(p,3.79,7.24);course(p,w,h-.48)
 },true)
}

export const kuMore:Street={
 facades:{
  w157600505:{style:'hospital',colors:['#e5e2d3']},
  w28045669:{style:'russet',colors:['#d7c6a2']},w28046128:{style:'russet',colors:['#d7c6ac']},
  w85426542:{style:'russet',colors:['#b5714d']},w157600511:{style:'ivory',colors:['#e6dbbf']},
  w28046122:{style:'ivory',colors:['#ddd4be']},w28046127:{style:'russet',colors:['#e6d6b7']},
  w157600486:{style:'ivory',colors:['#d6c5a1']},w157600487:{style:'ivory',colors:['#ddceb0']},
  r16837279:{style:'hospital',colors:['#bd7257']},
  r2131970:{style:'ivory',colors:['#e8d4a5']},r2131986:{style:'ivory',colors:['#e5cd99']},
  r2131972:{style:'ivory',colors:['#e1ca9d']},w546413218:{style:'ivory',colors:['#ece5d5']},
  w546413219:{style:'ivory',colors:['#e7d3ac']},w546413220:{style:'ivory',colors:['#dfcca2']},
  w24968400:{style:'ivory',colors:['#dbccaf']},w37791113:{style:'hospital',colors:['#c3ad8f']},
  w46946546:{style:'russet',colors:['#ce9a78']},w157600494:{style:'hospital',colors:['#aca693']},
  w289283397:{style:'russet',colors:['#633e2c']},w46946557:{style:'russet',colors:['#bf6a44']},
  w160417643:{style:'ivory',colors:['#ede9df']},w27931628:{style:'hospital',colors:['#c9bdab']}
 },
 estimatedRetail:{w28045669:[2],w28046127:[0],w157600487:[13]},
 paving:[
  ['w28045669',0,13,-.25,15.4,0,8.7,'paving_stones'],['w28046128',3,2,-3.62,15.4,0,8.216,'concrete'],
  ['w157600511',5,2,0,59.35,0,8.4,'paving_stones'],['w157600486',6,5,0,58.8,0,11.6,'paving_stones'],
  ['w157600486',6,5,6.1,58.8,11.6,21.66,'asphalt'],['w157600487',12,9,-2,17,0,14.5,'paving_stones'],
  ['r16837278',10,8,-3,42,11,24,'paving_stones'],['r16837278',10,8,14,26,0,11,'paving_stones'],
  ['r2131970',6,5,-.68,10.21,0,6.573,'paving_stones'],['r2131986',2,1,0,92.6,0,7.326,'paving_stones'],
  ['r2131972',3,2,-.61,12.67,0,8,'concrete'],['w546413219',0,5,0,17,0,6.41,'paving_stones'],
  ['w546413220',5,4,0,85.51,0,9.721,'paving_stones'],['w24968400',1,0,-.32,15,0,10.88,'concrete'],
  ['w37791113',0,7,48.3,76.9,0,11,'paving_stones'],['w157600494',4,3,-.3,69.31,0,15.77,'asphalt'],
  ['w289283397',6,5,-.43,29.21,0,13.78,'paving_stones'],['w46946557-p2',4,2,0,51.22,0,11.86,'asphalt']
 ],
 trees:[
  [3179,-681,7,2.99],[3171.6,-676,7.8,2.83],[3144.6,-682.96,9.7,3.36],[3153.28,-685.72,9.28,3.44],[3175.8,-693.61,6,2.46],[3172,-706,6,1.95],[3152,-730,11,3.11],[3163,-744,10,3.62],[3158,-750,4,1.94],
  [3121,-806,9,3.75],[3122,-797,7.2,2.81],[3133,-806,6.38,2.66],[3143,-800,7.51,3.5],[3122.6,-979,6.56,3.53],[3124,-985,4,2.48],[3127,-1004,6,2.15],[3130,-987,16.73,5.8],[3134,-977,7,2.71],[3141,-976,11,3.96],
  [3056,-869,4.63,1.78],[3052,-875,3.41,1.79],[3055,-881,3.88,1.84],[3052,-892,6.3,2.72],[3047,-910,8.69,3.36],[3047.8,-929,13.91,4.96],[3039.63,-934.52,8.1,3.65],[3037.4,-970.04,8,3.11],[3046,-972.73,11.8,3.82],[3049,-964,13.79,4.31],[3031.17,-968.09,9.5,3.63],
  [3051,-1081,13.22,3.82],[3044,-1085,10,3.09],[3058,-1011,9.68,3.24],[3066,-1012,10.52,3.78],[3064,-1008,6.05,2.09],
  [3013,-1147,15.03,4.65],[3017.01,-1141.01,9.22,3.28],[3011,-1152,13.83,4.32],[3012,-1158,15.74,4.28],[3014.8,-1170,14.43,4.86],[3004,-1176,12,3.36],[3003,-1182,14.5,4.03],
  [2985,-1326,13.2,4.69],[2992,-1324,10.27,4.08],[2987.85,-1335.89,15.05,5.67],[2967,-1344,13.9,4.25],[2957,-1350,14.98,5.87],[2965,-1363,12.03,4.029],[2933,-1368,15.09,4.05],[2948,-1375,13.6,4.39],[2947,-1393,12.24,4.44],[2955,-1398,14.25,4.68],[2960,-1404,13.8,4.1],[2939,-1406,12.51,4.35],[2947,-1414,13.21,4.18],[2954,-1420,16.02,5.1],[2936,-1429,15.47,5.49],[2930,-1434,13.82,4.44],[2941,-1434,11.22,4.3],[2916,-1434,10.43,4.49],
  [2908.7,-1632.48,11.8,4.04],[2880.99,-1696.6,6.31,2.49],[2874,-1708,8.33,3.13],[2873,-1724,14.51,4.87],[2876,-1717,8.13,3.25],[2869,-1732,7.5,2.494],[2851.16,-1744.97,8.21,2.98],[2852.11,-1758.46,11.3,4.45],[2850,-1765,9.68,4.11],[2849,-1773,12.36,4.61],[2846,-1783,13.93,4.56],[2848,-1792,11.41,4.1],[2842,-1801,9.81,4.24],
  [2915,-1715,11.32,4.22],[2909,-1722,10.91,4.31],[2914,-1738,13.44,5.08],[2911,-1742,15.2,5.33],[2916,-1748,12.47,4.68],[2925,-1755,16.1,5.26],[2955,-1751,11.42,4.34],[2964,-1749,9.55,4.57],[2968,-1736,10.318,5.06],[2966,-1723,9.07,4.08],[2964,-1726,11.31,4.14],
  [2731.03,-2169.27,7.4,3.44],[2732,-2186,8,3.21],[2730,-2198,6.62,2.63],[2710,-2299,14,5.62],[2706,-2308,11.66,4.24],[2708,-2316,15,4.2],[2699,-2329,9,4.04],[2698,-2337,14,4.78],[2724,-2343,13,4.4],[2727,-2348,14,4.8],[2722,-2364,16,5.67],[2718,-2375,12.78,4.08],[2719,-2383,14,4.12]
 ],
 detail(tools){
  south(tools)
  shopRow(tools)
  school(tools)
  wings(tools)
  arcade(tools,'r2131986',2,1,true)
  arcade(tools,'w546413220',5,4,false)
  north(tools)
  park(tools)
 }
}
