import type {Street} from './street-kit.ts'
import {type Tools,type Put,frame,ac,steps} from './frontage.ts'

const ivory='#f3f0e5',slate='#454449',steel='#9a9b99',metal='#67676a',midnight='#212633',
 gold='#d9b165',maroon='#923549',ochre='#e7c87a',orange='#ce8b52',brick='#914037',
 red='#c92e25',cacao='#4c342e',glass='glass',blue='#1b4890',green='#368444',dark='#272731'

// The arched openings line up with the narrow rectangular openings and share a sill.
function arch(p:Put,u:number,w:number,h:number,d=.33,door=false,trim=ivory,sill=.37){
 const r=w/2,y=h-r
 frame(p,u,(y+sill)*.5,d,w,y-sill,door?2:3,trim,true)
 for(const side of [-1,1])p(u+side*r,(sill+y)*.5,d+.099,.122,y-sill+.05,.142,trim)
 for(let k=0;k<14;k++){
  const a=(k+.5)*Math.PI/14
  p(u+Math.cos(a)*r,y+Math.sin(a)*r,d+.09,r*.247,.133,.13,trim,a-Math.PI/2)
  const s=(k-6.5)*w/14,dh=Math.sqrt(r*r-s*s)
  p(u+s,y+dh*.5,d,w/14+.002,dh,.091,glass)
 }
 for(let k=-1;k<=1;k++){
  const a=k*Math.PI*.23
  p(u+Math.sin(a)*r*.5,y+Math.cos(a)*r*.5,d+.066,.037,r,.04,trim,-a)
 }
 if(!door)p(u,sill-.04,d+.11,w+.31,.12,.23,trim)
 else for(const side of [-1,1])p(u+.12*side,1.29,d+.167,.043,.49,.053,steel)
}
function canopy(p:Put,u:number,w:number,h:number,t:number,c:string){
 for(let i=-8;i<=8;i++){
  const a=i*.135
  p(u+w*.565*Math.sin(a),h+w*.237*(Math.cos(a)-.48),t*.5,w*.082,.123,t,c,-Math.atan(.42*Math.tan(a)))
 }
 for(const side of [-1,1])p(u+side*w*.475,h*.5,t-.21,.092,h,.092,steel)
}
function address(p:Put,u:number){
 p(u,2.79,.48,.96,.315,.07,ivory)
 p(u,2.79,.53,.93,.289,.045,blue)
 for(let i=0;i<9;i++)p(u-.36+i*.09,2.79,.56,.035,.104,.02,ivory)
}
function portal(p:Put,u:number,w:number,y:number,color=ivory){
 // Only trim above the 3.6 m vehicle clearance of a mapped passage.
 const r=w/2
 for(const s of [-1,1]){
  p(u+s*r,y/2,.24,.145,y,.32,color)
  p(u+s*r,y,.24,.3,.15,.36,color)
 }
 for(let k=0;k<20;k++){
  const a=(k+.5)*Math.PI/20
  p(u+Math.cos(a)*r,y+Math.sin(a)*r,.25,r*.167,.17,.33,color,a-Math.PI/2)
 }
}
function landing(p:Put,u:number,y:number,w:number,c:string,glazed=true){
 p(u,y,.46,w+.17,.141,1.02,ivory)
 p(u,y+.512,.953,w,.92,.125,c)
 p(u,y+.992,.948,w+.03,.047,.148,metal)
 for(const dir of [-1,1]){
  p(u+dir*(w/2-.05),y+.503,.48,.105,.94,.9,c)
  p(u+dir*w*.327,y-.145,.24,.213,.275,.62,ivory)
 }
 if(glazed)frame(p,u,y+1.81,.879,w-.087,1.61,4,ivory)
}
function crown(p:Put,L:number,y:number){
 p(L/2,y,.148,L,.26,.43,ivory)
 p(L/2,y+.176,.208,L,.144,.615,slate)
 for(let x=.29;x<L;x+=.54)p(x,y-.206,.157,.145,.173,.314,ivory)
}
function gutter(p:Put,u:number,h:number){
 p(u,h/2,.467,.106,h,.096,steel)
 for(let j=1.8;j<h;j+=3.1)p(u,j,.47,.168,.08,.132,metal)
}
function shelter(p:Put,u:number,z:number){
 p(u,2.61,z,6.53,.134,1.94,metal)
 p(u,2.724,z,6.46,.1,1.87,steel)
 for(let i=-1;i<=1;i++){
  const x=u+i*2.01
  p(x,1.375,z-.765,2,2.32,.045,glass)
  for(const s of [-1,1])p(x+s,1.295,z-.78,.083,2.59,.09,steel)
  if(i!==0){
   p(x,1.417,z-.71,1.55,1.86,.084,ivory)
   p(x,1.99,z-.655,1.46,.44,.037,i>0?'#6a9cab':'#855451')
   for(let j=0;j<6;j++)p(x,1.572-j*.132,z-.66,1.19,.043,.051,steel)
  }
 }
 p(u,.51,z-.367,5.7,.096,.5,cacao)
 for(const dx of [-2.47,0,2.47])p(u+dx,.235,z-.35,.121,.47,.376,slate)
 p(u-3,1.34,z-.023,.05,2.44,1.54,glass)
}

function azbuka({span}:Tools){
 span('w28944211',2,1,(L,H,p,l)=>{
  const greenBand='#4d802e',x=L*.5
  p(x,H*.49,.111,L,H+.38,.33,'#737f87')
  // Two window ribbons, dark restaurant cornice and projecting entrance on the left.
  for(let i=0;i<5;i++){
   const s=L*(i+.5)/5
   frame(p,s,5.55,.385,L/5-.56,2.07,3,midnight,true)
   if(i)frame(p,s,1.831,.38,L/5-.54,2.43,3,metal,true)
   p(s,3.312,.344,L/5,.278,.33,steel)
   p(s-L/10,3.43,.428,.504,6.55,.363,'#929897')
  }
  p(x,7.126,.528,L+.18,1.475,.759,'#383943')
  for(let u=.58;u<L;u+=1.44)p(u,7.12,.92,.014,1.37,.021,slate)
  l(x-1.39,7.08,.944,15.9,.83,'V   VASILCHUKI   CHAIHONA №1','#383943',ivory)
  p((L+5.64)/2,3.912,.512,L-5.64,1.264,.56,greenBand)
  l(9.28,3.913,.811,6.4,.83,'СУПЕРМАРКЕТ',greenBand,ivory)
  l(17.96,3.913,.811,10.7,.98,'АЗБУКА ВКУСА',greenBand,ivory)
  l(26.242,3.913,.811,5.39,.92,'24 ЧАСА',greenBand,ivory)
  for(let u=7.5;u<L-4;u+=3.3)p(u,8.35,.075,.088,1.82,.078,metal)
  p(x+.62,8.96,.236,15.645,1.19,.357,'#24692f')
  l(x+.62,8.96,.428,15.58,1.16,'АЗБУКА ВКУСА','#24692f','#d2f6ad')
  p(2.91,1.63,.51,5.52,3.54,.55,'#303544')
  frame(p,2.97,1.377,.906,4.12,2.742,4,steel,true)
  p(2.915,3.377,1.125,5.49,1.17,2.34,midnight)
  l(2.915,3.37,2.312,5.36,.895,'V  VASILCHUKI',midnight,ivory)
  for(const u of [.39,5.393]){
   p(u,1.416,1.79,.138,2.833,.147,midnight)
   p(u,.376,2.18,.505,.76,.505,slate)
   p(u,.967,2.18,.495,.7,.478,'#3c5e2e')
  }
  shelter(p,14.48,4.98)
 },true)
 span('w28944211',1,0,(L,H,p,l)=>{
  p(L/2,H/2,.127,L,H+.31,.36,'#ddcc9f')
  frame(p,L/2,1.523,.503,L-.44,3.02,5,slate,true)
  p(L/2,3.323,1.129,L,.921,2.36,green)
  l(L/2,3.32,2.329,L-.09,.854,'АЗБУКА ВКУСА',green,ivory)
  for(let i=0;i<2;i++)frame(p,1.69+i*3.22,4.835,.41,1.21,1.51,1,slate)
 },true)
 span('w28944211',12,11,(L,H,p,l)=>{
  const sand='#d4c4a3'
  p(L/2,H/2,.112,L,H+.31,.33,sand)
  p(L/2,6.81,1.63,L,.24,3.53,sand)
  for(let u=.2;u<L;u+=1.39){
   p(u,5.46,.31,.018,3.07,.215,'#a5916e')
   p(u,6.48,1.679,.071,.253,3.42,'#8c7957')
  }
  p(8.03,3.46,.632,.492,7.04,1.37,sand)
  for(const u of [1.48,4.837,8.96,13.43])frame(p,u,4.69,.379,1.47,1.498,2,slate)
  p(3.219,1.76,.26,6.3,3.6,.4,'#bbb39e')
  p(3.219,1.56,.499,5.87,2.11,.164,ivory)
  p(3.219,3.126,.647,6.132,.58,.78,slate)
  const panels=['#2064b0','#a92853','#146083','#b42722']
  panels.forEach((color,i)=>{
   const y=4.48-i*.731
   p(L-3.15,y,.541,5.76,.678,.472,color)
   if(i===1||i===2)l(L-3.15,y,.805,5.56,.629,i===1?'ЦВЕТЫ':'ХИМЧИСТКА',color,ivory)
  })
 },true)
}


function alabNorth({span}:Tools){
 span('w28943913',9,8,(_L,_H,p)=>{
  const m=34.65
  p(m,1.976,.123,23.86,4.28,.273,'#d6b768')
  p(m,.207,.284,23.86,.58,.239,'#463830')
  for(let i=0;i<2;i++){
   const u=m+(i?5.97:-5.97)
   for(let j=-2;j<=2;j++){
    const x=u+1.9*j
    p(x,2.261,.268,1.893,3.693,.117,j===0?'#a65c25':'#8c502a')
    p(x,3.266,.334,1.892,1.21,.076,glass)
    p(x,2.645,.438,1.94,.07,.099,cacao)
    for(const a of [-.95,.95])p(x+a,2.25,.396,.078,3.65,.14,cacao)
   }
  }
  p(m,1.95,.346,2.42,3.96,.501,'#242528')
  frame(p,m,1.243,.647,1.46,2.39,2,steel,true)
  p(m,3.634,1.024,2.68,.273,2.15,'#584c3b')
  for(let j=-9;j<=9;j++)p(m+j*.139,3.51,1.08,.055,.083,2.01,steel)
  p(m,4.189,.45,24.18,.221,.827,slate)
  p(m,6.89,.402,24.16,.085,.102,'#e9b31f')
  for(const u of [-10.92,-7.2,-1.114,2.6,8.48,10.56])ac(p,m+u,6.137,.29)
 },true)
 span('w28943091',12,11,(L,_H,p)=>{
  p(L/2,1.956,.11,L,4.232,.276,'#d3a36e')
  p(L/2,.255,.28,L,.7,.058,cacao)
  for(let i=0;i<7;i++){
   const u=1.5+i*3.24
   frame(p,u,2.002,.355,1.57,2.097,2,'#71382f')
   p(u,3.179,.419,1.821,.138,.38,slate)
   p(u,3.39,.44,1.77,.29,.214,'#a59474')
   p(u,.857,.502,1.725,.071,.298,'#79524c')
  }
  const pipe='#eeb52c'
  p(L/2,4.04,.427,L,.089,.083,pipe)
  p(.181,2.586,.427,.089,2.933,.083,pipe)
  p(.386,1.13,.427,.50,.089,.083,pipe)
  p(.61,.515,.427,.089,1.192,.083,pipe)
  p(10.34,2.022,.428,.079,4.02,.08,slate)
  ac(p,8.094,2.992,.36);ac(p,8.094,5.442,.11)
  for(let x=-10;x<-.2;x+=.164)p(x,1.15,.565,.049,2.46,.058,slate)
  for(const y of [.236,2.11,2.248])p(-5.1,y,.565,9.94,.065,.082,slate)
 },true)
 // Steep metal roof protruding above the fence, without assuming a visible shopfront.
 span('w52584154',7,6,(L,H,p)=>{
  const m=L/2,roof='#b5b4ab'
  for(const side of [-1,1]){
   const d=side===-1?-1.54:-5.31
   p(m,H+1.894,d,5.714,.138,9.38,roof,side*.855,-Math.PI/2)
   for(let x=-4.5;x<=4.5;x+=.78)p(m+x,H+1.974,d,5.725,.031,.043,steel,side*.855,-Math.PI/2)
  }
  p(m+.873,H+3.831,-3.09,.71,2.084,.774,'#80402e')
  p(m+.873,H+4.86,-3.09,.799,.166,.848,cacao)
  const fence='#29775b'
  p(m,1.132,4.443,23.4,2.46,.137,'#559d82')
  for(let x=m-11.6;x<m+11.6;x+=.135)p(x,.928,4.553,.107,1.93,.093,fence)
  for(let x=m-11.6;x<m+11.6;x+=2.91)p(x,1.133,4.611,.089,2.477,.124,fence)
  for(const y of [.54,1.689,2.337])p(m,y,4.617,23.4,.1,.145,fence)
  p(m,.114,4.627,23.4,.27,.225,steel)
 },true)
}

function lower(p:Put,L:number,tone:string,sock:string,h=4.164){
 p(L/2,h*.45,.086,L,h*1.135,.237,tone)
 p(L/2,.117,.225,L,.562,.122,sock)
 p(L/2,h,.223,L,.189,.304,tone)
}
function apartmentBase(p:Put,L:number,n:number,c:string,door=-1){
 lower(p,L,c,slate)
 p(L/2,.618,.258,L,1.546,.093,slate)
 for(let i=0;i<n;i++){
  const u=L*(i+.5)/n
  if(i===door){
   p(u,1.29,.341,2.283,2.688,.305,cacao)
   frame(p,u,1.29,.556,1.66,2.52,2,brick,true)
   p(u,2.843,.791,2.52,.251,1.463,ivory)
   p(u,3.088,.773,2.282,.342,1.323,steel)
   for(const s of [-1,1])p(u+s*.702,3.22,.839,1.559,.179,1.467,ivory,-s*.277)
   continue
  }
  frame(p,u,2.935,.356,1.38,1.757,2,ivory)
  p(u,1.777,.328,1.63,.572,.177,ivory)
  p(u,1.77,.43,.257,.269,.093,steel)
  p(u,1.77,.498,.191,.199,.077,ivory)
  if(i%2)p(u,.714,.356,1.214,.84,.081,metal)
  if(i%2)for(let q=-4;q<=4;q++)p(u+q*.128,.706,.426,.04,.835,.056,dark)
 }
}
function classic(p:Put,L:number,H:number,n:number,tone:string,border:string,screens:number[],floors=7){
 const rise=(H-4.21)/(floors-1),dx=L/n
 // Horizontal masonry courses and white stone quoins frame the balcony bays.
 p(L/2,4.18+(H-4.21)*.5,.074,L,H-4.131,.22,tone)
 p(L/2,4.18+(H-4.21)*.725,.195,L,(H-4.21)*.548,.128,border)
 p(L/2,4.18+(H-4.21)*.45,.304,L,.134,.293,ivory)
 for(let k=0;k<10;k++)p(L/2,4.4+k*.69,.209,L,.027,.047,'#b69667')
 for(let y=4.37;y<H-.4;y+=.36)p(.143,y,.311,y%.72<.36?.36:.52,.321,.191,ivory)
 for(let i=0;i<n;i++){
  const u=dx*(i+.5)
  for(let j=0;j<floors-1;j++){
   const y=4.19+rise*(j+.5)
   if(screens.includes(i)&&j>0){
    const g=(i*5+j*3)%7
    landing(p,u,y-rise*.43,Math.min(dx*.867,2.96),g===2?steel:maroon,g!==4)
    if(g!==4)continue
   }
   frame(p,u,y,.32,Math.min(dx*.51,1.59),rise*.578,2,ivory)
   p(u,y-rise*.306,.449,Math.min(dx*.58,1.844),.101,.251,ivory)
   if(j===floors-2&&i%2){
    for(const side of [-1,1])p(u+side*.421,y+rise*.361,.382,.931,.114,.285,ivory,-side*.241)
   }
   if((j*n+i)%13===6)ac(p,u-.415*dx,y-.54,.23)
  }
 }
 crown(p,L,H-.187)
}
function ten({span}:Tools){
 const yellow='#e2c774',cream='#e8c176',pink='#d4a5a0'
 span('w52584142',1,0,(L,H,p)=>{
  apartmentBase(p,L,8,yellow)
  classic(p,L,H,8,yellow,cream,[0,2,5,7],8)
  gutter(p,.32,H-.4)
  const m=18
  p(m,1.247,9.65,4.244,2.52,2.256,steel)
  p(m,1.13,10.829,1.71,2.204,.086,'#bdbdb3')
  for(let k=0;k<19;k++)p(m,.21+k*.106,10.889,1.706,.025,.054,metal)
  for(const dx of [-1.494,1.494]){
   p(m+dx,1.353,10.839,1.02,1.86,.12,slate)
   p(m+dx,1.353,10.911,.928,1.773,.064,ivory)
   for(let r=0;r<6;r++)p(m+dx,1.897-r*.19,10.95,.74,.062,.035,'#648398')
  }
  p(m,2.6,9.7,4.475,.197,2.687,metal)
 },true)
 span('w52584143',7,5,(L,H,p)=>{
  apartmentBase(p,L,6,yellow)
  classic(p,L,H,6,yellow,cream,[0,2,4])
 },true)
 // Pink middle block straddles two separate passages. Leave the gaps open.
 span('w52584144-p3',2,12,(L,H,p)=>{
  classic(p,L,H,22,pink,'#dcaea9',[0,3,6,9,10,11,12,15,18,21])
  for(const u of [6.2,L-5.57])portal(p,u,2.31,3.55)
 },true)
 span('w52584144-p1',4,3,(L,_H,p)=>{
  lower(p,L,'#ddd7d1',slate,4.467)
  for(let j=0;j<9;j++)p(L/2,.465+j*.45,.237,L,.028,.045,'#b8aba5')
  for(let j=0;j<17;j++){
   const u=L*(j+.5)/17
   if(j%2===0)arch(p,u,2.16,4.011)
   else if([1,3,15].includes(j)){
    const c=j===3?brick:ivory
    frame(p,u,1.577,.39,1.35,2.894,1,c,true)
    if(j===3)p(u,1.309,.52,1.33,2.355,.11,brick)
    if(j===15)canopy(p,u,2.447,2.96,1.684,red)
   }else frame(p,u,1.953,.374,1.636,2.804,2,ivory,true)
  }
  for(const u of [6.1,12.38])for(let k=-3;k<=3;k++)p(u+k*.324,3.795,.423,.215,.327,.09,dark)
 },true)
 for(const id of ['w52584144','w52584144-p2']){
  span(id,id==='w52584144'?1:3,id==='w52584144'?0:2,(L,_H,p)=>{
   lower(p,L,'#ddd7d1',slate,4.464)
   frame(p,L*.5,1.936,.381,1.56,2.687,2,ivory,true)
  },true)
 }
 span('w52584136-p3',5,2,(L,H,p)=>{
  classic(p,L,H,23,'#d3bf82','#dbc692',[1,5,9,13,17,21],8)
  portal(p,4.11,2.26,3.59)
 },true)
 span('w52584136-p1',4,3,(L,_H,p,l)=>{
  const tone='#cfbd8b',trim='#9d9fa1',g='#4d8e26'
  lower(p,L,tone,slate,4.59)
  p(L/2,4.163,.47,L,.074,.069,'#ccaa42')
  arch(p,4.36,2.21,4.013,.311,true,trim,.035)
  p(4.36,2.845,.825,2.419,.143,1.62,brick)
  const bands=['РЫБА','Все для дома','МЯСО','БАКАЛЕЯ','ТАБАК']
  bands.forEach((name,i)=>{
   const u=9.47+i*3.147
   if(i===1||i===4)arch(p,u,2.215,3.976,.34,false,trim,.187)
   else frame(p,u,1.665,.341,1.657,2.976,1,trim,true)
   p(u,.441,.523,i===1||i===4?2.09:1.545,.516,.056,g)
   l(u,2.892,.522,i===1?2.058:1.562,.387,name,g,ivory)
   if(i!==2)ac(p,u+1.535,2.56,.12)
  })
  l(15.811,3.72,.51,2.651,.56,'МЯСОЕД',tone,slate)
  for(let i=0;i<6;i++)p(22,.51+.088*i,1.014,.1+2.18,.074,.133,g)
  p(22,.5,1.29,2.28,.107,.63,g)
  for(const u of [21.17,22.83])p(u,.231,1.299,.074,.471,.431,slate)
  for(let i=0;i<4;i++)arch(p,25.438+i*3.126,2.188,3.97,.344,false,trim)
  gutter(p,17.32,8.19)
 },true)
}


function twelve({span}:Tools){
 const ginger='#dea34e',lemon='#e6ca75'
 span('w442344476',4,3,(L,_H,p)=>apartmentBase(p,L,6,lemon),true)
 span('w442344476-p1',4,3,(L,H,p)=>{
  classic(p,L,H,6,lemon,ginger,[0,1,4])
  portal(p,L,4.33,3.56)
 },true)
 span('w442344476',5,4,(L,_H,p)=>apartmentBase(p,L,11,lemon),true)
 span('w442344476-p1',5,4,(L,H,p)=>classic(p,L,H,11,lemon,ginger,[2,6,9]),true)
 span('w28944210',6,5,(L,_H,p)=>{
  apartmentBase(p,L,7,lemon,3)
  address(p,L-1.08)
 },true)
 span('w28944210-p2',5,4,(L,H,p)=>{
  classic(p,L,H,7,lemon,ginger,[1,4,5])
  portal(p,0,4.249,3.54)
  gutter(p,2.813,19.82)
 },true)
 span('w442344479',4,3,(L,H,p,l)=>{
  lower(p,L,lemon,slate,4.574)
  classic(p,L,H,22,lemon,ginger,[1,4,7,10,11,14,17,20],7)
  for(let j=0;j<7;j++)p(L/2,.62+j*.542,.234,L,.029,.046,'#cfb062')
  for(let i=0;i<21;i++){
   const u=L*(i+.5)/21
   if(i%2===0){
    arch(p,u,2.331,4.031)
    p(u,3.185,.52,2.004,.317,.056,'#426a58')
    p(u,1.245,.505,.86,1.094,.053,i%3?'#577b83':'#b2705b')
   }else if(i===5||i===17){
    frame(p,u,1.473,.39,1.735,2.812,2,ivory,true)
    canopy(p,u,2.629,2.909,1.445,i===17?'#cac9c1':'#486851')
    steps(p,u,2.32,1,.742)
   }else frame(p,u,1.838,.384,1.493,2.819,1,ivory,true)
  }
  const entries:[number,number,string][]=[
   [17.1,6.04,'ДЕТСКИЙ № 1'],[27.6,4.747,'САЛОН'],[34.24,5.418,'ТОВАРОВ'],
   [41.46,5.67,'ДЛЯ МАМ'],[48.213,5.62,'И ДЕТЕЙ']
  ]
  for(const [u,w,t] of entries){
   p(u,3.868,.437,w+.129,.687,.416,'#b19655')
   l(u,3.896,.661,w,.636,t,'#cda962',ivory)
  }
  for(const u of [.463,23.61,49.51,L-.46])gutter(p,u,H-.436)
  address(p,L-1.31)
 },true)
}
function towers({span}:Tools){
 const pale='#d8d5c8'
 // Three stepped apartment blocks with independent colour and balcony placement.
 for(const [id,col,front,side] of [
  ['w27931600','#963c35',0,4],
  ['w27931601','#34764c',1,4],
  ['w27931604','#da4c27',0,4]
 ] as const){
  span(id,front,front===0?4:0,(L,H,p)=>{
   p(L/2,H/2,.068,L,H,.219,front===1?'#c4c4b4':'#c7af84')
   for(let j=1;j<9;j++)for(const u of [L*.298,L*.692])landing(p,u,.48+j*2.783,2.97,col)
   for(let j=0;j<9;j++)p(L/2,.39+j*2.79,.207,L,.051,.092,'#a59f91')
   for(const u of [L*.298,L*.692])frame(p,u,1.964,.366,2.417,1.432,3)
  })
  span(id,side,front===1?0:3,(L,H,p)=>{
   const tone=id==='w27931600'?'#e3aa94':pale
   p(L/2,H/2,.07,L,H,.183,pale)
   for(let i=0;i<8;i++){
    const u=L*(i+.5)/8
    if(i%3===1)p(u,H*.51,.183,L/8,H*.953,.126,tone)
    for(let j=0;j<9;j++){
     const y=1.803+j*2.796
     if([2,5].includes(i)&&j>0)landing(p,u,y-1.255,2.981,col)
     else frame(p,u,y,.321,i%3?1.618:1.18,1.603,2)
    }
   }
   for(let j=0;j<9;j++)p(L/2,.39+j*2.79,.271,L,.044,.057,'#9b9991')
  })
 }
 span('w27931593',1,0,(L,H,p)=>{
  p(L/2,H/2,.14,L,H,.294,'#bc7246')
  for(const u of [2.6,8.41,15.09])p(u,H/2+.49,.386,.392,H+1.13,.845,'#a6613d')
  for(let j=1;j<14;j++){
   frame(p,5.522,j*2.777+1.98,.488,5.207,1.705,5,slate)
   p(5.53,j*2.777+.813,.387,5.353,.703,.429,ivory)
   frame(p,11.54,j*2.777+2.04,.357,1.54,1.452,2)
  }
 })
 span('w27931593',0,3,(L,H,p)=>{
  for(const u of [2.4,L-3.416])p(u,H/2+.499,.222,.464,H+1.134,.684,'#af6844')
  for(let j=1;j<14;j++){
   frame(p,6.14,j*2.778+1.96,.523,6.524,1.674,6,slate)
   p(6.14,j*2.778+.78,.391,6.552,.842,.487,ivory)
  }
 })
}
function thirteen({span}:Tools){
 const ash='#5c5a57',cream='#e3ddcd',henna='#bd7762'
 for(const [id,a,b,n] of [['r7932058',7,6,5],['r7932057',0,3,7],['r7932056',4,2,8]] as const){
  span(id,a,b,(L,H,p)=>{
   const dx=L/n
   p(L/2,4.327,.133,L,9.21,.343,ash)
   for(let j=0;j<26;j++)p(L/2,j*.349,.364,L,.026,.056,'#807f7b')
   for(let i=0;i<n;i++){
    const u=(i+.5)*dx
    for(let j=0;j<3;j++)frame(p,u,1.778+j*2.901,.478,dx*.535,1.688,2)
   }
   for(const u of [L*.226,L*.758]){
    p(u,H/2,1.021,4.29,H,2.121,cream)
    for(let j=0;j<Math.floor(H/3.18)-3;j++){
     const y=10.39+j*3.183
     frame(p,u,y,2.154,3.72,2.861,3,ivory)
     p(u,y-.786,2.232,3.593,1.028,.064,'#97a4ae')
    }
   }
   for(let j=3;j<Math.floor(H/3.18);j++){
    const y=j*3.184
    p(L*.492,y,.621,4.812,.143,1.408,cream)
    p(L*.492,y+1.004,1.264,4.834,.071,.087,slate)
    for(let k=-6;k<=6;k++)p(L*.492+k*.379,y+.534,1.265,.046,.986,.064,metal)
   }
   for(let u=.214;u<L;u+=4.717){
    p(u,1.024,6.588,.413,2.269,.379,brick)
    p(u,2.228,6.588,.571,.126,.576,cream)
    for(const y of [.328,1.845])p(u+2.36,y,6.574,4.729,.077,.074,slate)
    for(let k=1;k<17;k++)p(u+k*.277,1.043,6.571,.045,1.863,.042,slate)
   }
  },true)
 }
 span('r7932055',1,0,(L,H,p)=>{
  p(L/2,1.59,.55,L,H+.18,1.27,ash)
  frame(p,L/2,1.546,1.304,L-.555,2.614,16,slate,true)
  p(L/2,3.446,.641,L+.212,.358,1.64,ash)
  for(const u of [6.318,11.14,17.741])p(u,.995,1.43,1.227,1.99,.094,brick)
  for(const u of [L-4.867,L-2.29])p(u,3.422,1.508,.256,6.86,.267,steel)
  p(L-3.582,7.061,1.473,5.086,2.86,.512,midnight)
  p(L-3.582,7.061,1.75,4.233,1.775,.06,orange)
 },true)
 for(const [a,b] of [[1,0],[3,2],[5,4],[8,6],[9,8],[11,10],[14,12],[15,14],[17,16],[20,18]] as const){
  span('w49014342',a,b,(L,H,p)=>{
   const balconies=[1,5,9,14,17].includes(a)
   p(L/2,H/2,.066,L,H,.185,balconies?henna:'#e2c4ab')
   p(L/2,3,.191,L,6.381,.194,ash)
   for(let j=0;j<2;j++)frame(p,L/2,1.745+j*3.023,.317,L*.589,1.852,3,ivory,true)
   for(let j=2;j<20;j++){
    if(balconies){
     p(L/2,j*3.18,.595,L,.191,1.23,ivory)
     p(L/2,j*3.18+.588,1.132,L,1.064,.145,ivory)
     frame(p,L/2,j*3.18+1.712,.224,L*.597,2.179,3,slate)
    }else frame(p,L/2,j*3.18+1.725,.26,L-.36,2.211,Math.ceil(L/1.65),slate)
   }
  })
 }
 span('w49014342',26,25,(L,_H,p,l)=>{
  const rough='#58453c',teal='#1b4747'
  p(L*.5,2.483,.111,L,5.49,.296,rough)
  p(L*.5,5.411,.487,L,.638,1.12,ivory)
  p(L*.5,5.985,.294,L,.586,.743,slate)
  for(const u of [1.898,5.04,8.183,18.49,22.085,25.686,29.284,32.882]){
   arch(p,u,1.817,4.056,.373,false,ivory,.896)
  }
  arch(p,12.96,3.482,4.267,.339,true,ivory,.15)
  steps(p,12.96,3.976,4,1.534)
  canopy(p,12.96,4.994,3.492,2.844,teal)
  l(12.96,3.929,2.869,4.147,.373,'ЦЕНТР',teal,ivory)
  l(12.96,3.535,2.869,4.51,.371,'ПАТОЛОГИИ ГЕМОСТАЗА',teal,ivory)
  for(const u of [16.626,20.404,26.961]){
   ac(p,u,2.839,.369);ac(p,u,2.103,.369)
  }
 },true)
 span('w49014342',9,8,(_L,_H,p)=>{
  // Low playground bars and swing frame on the courtyard side.
  const blue='#164987'
  for(const u of [-2.49,1.866,6.567]){
   p(u,1.338,21.4,.145,2.67,.152,red)
   p(u,1.384,23.72,.152,2.753,.152,blue)
  }
  for(const z of [21.4,23.72])p(2.043,2.646,z,9.154,.114,.121,blue)
  for(let i=0;i<7;i++)p(-2.49,.347+i*.313,22.56,.129,.103,2.352,blue)
  for(const x of [3.474,5.04])p(x,1.586,21.4,.046,2.081,.055,metal)
  p(4.258,.548,21.43,1.761,.182,.701,blue)
 })
}


function panfilovaArcades({span}:Tools){
 const yellow='#ddc56f',mango='#db9757',plum='#7e505c',brown='#c58850'
 span('w28944209',2,0,(L,H,p)=>{
  apartmentBase(p,L,6,yellow)
  classic(p,L,H-1.25,6,yellow,yellow,[0,2,4],8)
  gutter(p,.26,H-1.41)
 },true)
 span('w442344484',4,3,(L,H,p)=>{
  apartmentBase(p,L,7,yellow)
  classic(p,L,H-1.32,7,yellow,yellow,[0,2,5])
  gutter(p,L-.231,H-1.49)
 },true)
 span('w442344482-p2',6,3,(L,H,p)=>{
  classic(p,L,H-1.337,23,yellow,'#e5c77c',[0,1,5,7,11,15,19,21],8)
  portal(p,L-2.57,4.134,3.608)
  gutter(p,6.952,H-1.413)
  gutter(p,24.44,H-1.413)
  gutter(p,54.19,H-1.413)
 },true)
 span('w442344482',6,5,(L,_H,p)=>{
  lower(p,L,yellow,slate,4.154)
  portal(p,2.346,3.986,3.099)
  p(2.346,1.489,.318,3.74,3.074,.136,midnight)
  for(let j=0;j<19;j++)p(.503+j*.207,1.409,.47,.031,2.9,.046,metal)
  frame(p,L-1.211,1.92,.341,1.482,2.887,2,'#306851',true)
 },true)
 span('w442344482',5,4,(L,_H,p,l)=>{
  lower(p,L,yellow,slate,4.142)
  for(let j=0;j<12;j++)p(L/2,.623+j*.301,.243,L,.031,.034,'#c8ac6a')
  for(let i=0;i<19;i++){
   const u=(i+.5)*L/19
   const door=[3,6,9,15,18].includes(i)
   if(i%2===1&&!door)arch(p,u,2.066,3.912,.352,false,ivory,.273)
   else frame(p,u,door?1.588:1.733,.392,door?1.661:1.542,door?2.994:2.727,door?1:2,ivory,true)
   if(i<=2)p(u,1.865,.551,1.415,2.355,.034,'#2c8549')
   if(i===5||i===7)p(u,1.393,.545,1.183,1.677,.032,'#a44048')
   if(i===9||i===6)p(u,1.341,.531,1.447,2.471,.038,cacao)
  }
  l(2.21,3.445,.523,5.607,.642,'АПТЕКА   РИГЛА',yellow,'#008f3c')
  p(11.49,3.563,.443,2.155,.549,.186,red)
  l(11.49,3.558,.561,2.048,.496,'РЕМИТ',red,ivory)
  l(55.577,3.612,.516,2.589,.561,'МАГНИТ',yellow,red)
  p(50.878,1.745,.364,4.315,3.548,.431,cacao)
  frame(p,50.864,1.454,.651,3.864,2.825,3,steel,true)
  p(50.875,3.295,.585,4.32,.837,.601,red)
  l(50.875,3.307,.91,4.165,.731,'МАГНИТ',red,ivory)
  for(let j=0;j<3;j++){
   const q=45.314+j*1.23
   for(const s of [-.507,.507])p(q+s,.785,1.152,.063,1.591,.072,slate)
   for(let k=0;k<4;k++){
    p(q,.221+k*.359,1.141,1.142,.074,.742,metal)
    p(q,.375+k*.356,1.151,.989,.224,.616,[brown,ochre,brick,'#7d946b'][(j+k)%4])
   }
  }
  for(const u of [12.56,34.37,46.58])ac(p,u,2.788,.279)
  p(L/2,4.39,.479,L,.068,.088,'#d6a630')
  address(p,60.596)
  shelter(p,53.79,7.482)
 },true)
 span('w442344488',2,1,(L,_H,p)=>{
  apartmentBase(p,L,13,mango)
  p(L/2,.523,.303,L,1.368,.096,plum)
  p(3.153,.588,.392,6.329,1.531,.34,slate)
  frame(p,1.658,.627,.597,2.602,1.042,2,ivory,true)
  p(1.748,1.306,.752,2.949,.102,1.256,steel)
 },true)
 span('w442344488-p1',3,2,(L,_H,p)=>{
  apartmentBase(p,L,1,mango)
  p(L/2,.523,.293,L,1.368,.122,plum)
  address(p,.729)
 },true)
 span('w442344488-p2',2,0,(L,H,p)=>{
  classic(p,L,H-1.324,16,mango,brown,[0,2,5,8,11,15])
  portal(p,5.74,3.78,3.608)
  gutter(p,7.913,H-1.406)
 },true)
 span('w28944207',5,4,(L,_H,p)=>{
  apartmentBase(p,L,11,mango)
  p(L/2,.523,.293,L,1.368,.122,plum)
 },true)
 span('w28944207-p2',5,3,(L,H,p)=>{
  classic(p,L,H-1.289,13,mango,brown,[0,1,6,9,11])
  portal(p,L-3.24,3.814,3.588)
  gutter(p,L-5.08,H-1.302)
 },true)
 span('w442344489',2,1,(L,H,p,l)=>{
  classic(p,L,H-1.228,24,mango,brown,[1,4,6,10,13,17,20,22],8)
  lower(p,L,mango,plum,4.381)
  p(L/2,.273,.283,L,.621,.134,plum)
  const dx=L/23
  for(let i=0;i<23;i++){
   const u=(i+.5)*dx
   if(i%2===0)arch(p,u,2.107,4.128,.352,false,ivory,.528)
   else if(i===5||i===21||i===13){
    frame(p,u,1.735,.404,1.72,3.031,1,ivory,true)
    if(i===21){
     p(u,1.452,.568,1.445,2.419,.101,'#1f5941')
     for(let j=-3;j<=3;j++)p(u+j*.241,2.814+j*j*.034,.666,.293,.332,.176,j%2===0?red:'#df521e',j*.2)
    }
   }else frame(p,u,1.853,.434,1.418,2.506,1,ivory,true)
  }
  l(6.443,3.527,.594,5.443,.366,'САЛОН КРАСОТЫ',mango,slate)
  l(17.918,3.548,.594,2.575,.411,'La Femme',mango,dark)
  l(25.622,3.511,.594,3.675,.351,'SPA-ЦЕНТР',mango,slate)
  for(const j of [12,14])l(dx*(j+.5),2.65,.551,1.931,.336,'ВЕЛОСИПЕДЫ','#6b8f96',blue)
  for(const x of [10.08,19.488,35.936,45.582,58.833,65.699])ac(p,x,2.846,.287)
  for(const u of [15.109,32.136,50.706,L-3.612])gutter(p,u,H-1.302)
  p(L/2,4.449,.523,L,.08,.113,'#c48a26')
 },true)
}
function panfilovaRestaurants({span}:Tools){
 const terracotta='#ab6637',pale='#dec3a0',claret='#7e2d2c'
 span('w28943892',11,10,(L,H,p)=>{
  lower(p,L,'#d3a16e',slate,4.347)
  for(const y of [4.157,12.96,13.219,H-.316])p(L/2,y,.233,L,.165,.365,terracotta)
  const m=27.063
  for(let i=0;i<24;i++){
   const u=(i+.5)*L/24
   if(Math.abs(m-u)<9)continue
   frame(p,u,2.03,.372,1.722,2.227,2,ivory)
  }
  for(const u of [m-7.86,m+7.86]){
   p(u,1.529,.375,2.853,3.284,.469,cacao)
   p(u,1.191,.632,2.369,2.39,.093,'#803d30')
   frame(p,u,2.709,.644,2.32,.683,2,ivory)
  }
  for(const s of [-1,1])frame(p,m+s*4.82,1.921,.417,1.73,2.246,2)
  p(m,2.338,.32,4.101,4.91,.384,'#723628')
  for(let k=0;k<12;k++)p(m,.473+k*.34,.511,4.14,.046,.066,'#965949')
  frame(p,m,1.58,.545,2.318,2.818,2,ivory,true)
  canopy(p,m,3.493,3.014,1.72,slate)
  address(p,m-2.674)
  for(const x of [4.56,19.843,43.77,71.65])ac(p,x,5.412,.09)
 },true)
 span('w28943890',7,6,(L,H,p,l)=>{
  p(L/2,2.579,.143,L,5.66,.388,pale)
  for(const y of [4.801,5.019,14.098,14.384,H-.543])p(L/2,y,.281,L,.188,.38,terracotta)
  for(let i=0;i<10;i++)p(L/2,.388+i*.423,.36,L,.018,.024,'#c1a57e')
  for(const u of [10.2,22.27,41.5,50.7,62.47]){
   landing(p,u,7.83,2.109,metal,false)
   landing(p,u,14.842,2.109,metal,true)
  }
  p(5.75,1.964,.469,11.5,4.081,.314,'#ebae49')
  frame(p,2.353,1.847,.702,1.99,2.673,2,ivory,true)
  frame(p,9.12,1.588,.704,2.431,3.073,2,steel,true)
  l(8.932,3.393,.847,2.863,.676,'OZON','#255be7',ivory)
  for(const u of [13.3,16.43,19.42])frame(p,u,1.954,.437,1.951,2.97,2,slate,true)
  p(26.63,2.023,.445,11.64,4.25,.282,'#68422d')
  for(let u=20.95;u<32.28;u+=.21)p(u,1.867,.617,.148,3.481,.196,u%1<.5?'#815336':'#724128')
  p(26.652,4.089,.698,11.72,.334,1.31,claret)
  frame(p,22.69,1.595,.767,2.091,2.979,1,cacao,true)
  ac(p,29.4,2.87,.878)
  p(35.98,1.922,.532,7.131,4.216,.427,midnight)
  frame(p,35.888,1.769,.848,6.527,3.302,5,dark,true)
  for(const u of [41.1,43.967])frame(p,u,1.989,.417,1.441,2.644,2,ivory)
  // Yellow portal in a tall ochre reveal. A timber canopy shades the terrace.
  p(45.873,3.513,.452,3.476,7.106,.35,'#cc7c42')
  arch(p,45.873,2.483,6.858,.616,false,terracotta,4.609)
  p(45.873,1.959,.665,3.473,4.078,.596,'#e89516')
  frame(p,45.873,1.454,1.071,2.163,2.775,2,claret,true)
  l(45.873,3.55,1.043,3.276,.491,'ЧЕБУРЕЧНАЯ','#ed9c11',claret)
  p(45.873,4.116,1.048,3.806,.373,1.691,claret)
  p(58.461,2.167,.441,21.579,4.479,.359,'#4f3525')
  frame(p,58.367,1.726,.663,20.686,3.058,15,cacao,true)
  l(55.71,3.975,.873,6.784,.698,'ГРИЛЬ-БАР',cacao,'#ef4d30')
  l(65.894,3.98,.873,4.353,.693,'БУФФАЛО',cacao,'#ef4d30')
  for(const u of [71.4,74.28,77.34])frame(p,u,1.914,.418,1.825,2.44,2)
  const start=47.62,end=63.286,m=(start+end)/2
  p(m,3.109,2.198,end-start+.266,.237,4.721,cacao)
  p(m,.215,2.233,end-start,.349,4.467,terracotta)
  for(let i=0;i<=5;i++){
   const u=start+(end-start)*i/5
   p(u,1.704,4.14,.156,2.922,.172,'#844d32')
   for(const s of [-1,1]){
    p(u+s*.297,2.68,4.14,.107,.922,.125,'#875134',s*-.798)
    p(u+s*.273,1.97,4.067,.337,2.227,.117,'#eee4d5',s*-.144)
   }
   if(i===5)continue
   const mid=u+(end-start)/10
   p(mid,.747,4.098,2.984,.749,.138,claret)
   p(mid,.741,4.177,2.384,.557,.059,'#a73727')
   p(mid,.746,4.219,.394,.413,.082,dark,.785)
   p(mid,.932,2.411,1.357,.087,.86,cacao)
   p(mid,.581,2.414,.187,.648,.176,metal)
  }
  for(const u of [44.048,47.515,50.607,62.919,68.044]){
   p(u,.363,4.879,.768,.696,.766,slate)
   for(let j=0;j<5;j++)p(u,.894+.307*j,4.879,.88-.132*j,.443,.88-.132*j,'#37572b')
  }
  // Red angular bull silhouette on the restaurant forecourt.
  const bx=65.13
  for(let j=0;j<5;j++)p(bx,1.018,3.36,1.436+j*.047,.61,.465,red,j*.128-.24)
  p(bx+.78,1.131,3.36,.68,.685,.483,red,.328)
  p(bx+1.065,.869,3.36,.41,.365,.42,brick,.342)
  for(const s of [-1,1]){
   p(bx+.861,1.503,3.36+s*.293,.142,.305,.095,red,-.32)
   for(const t of [-1,1])p(bx+t*.516,.473,3.36+s*.161,.165,.941,.128,red,-t*.168)
  }
  p(bx-.884,.833,3.36,.094,.833,.076,red,-.443)
 },true)
}


function panfilovaCampus({span}:Tools){
 for(const [a,b,n] of [[2,1,6],[21,19,4],[16,15,3]])span('w28943888',a,b,(L,H,p)=>{
  const du=L/n
  for(let j=1;j<15;j++){
   const y=3.25*j
   p(L/2,y+.53,.224,L,1.21,.519,'#929390')
   p(L/2,y+1.095,.423,L,.121,.233,ivory)
   frame(p,L/2,y+2.159,.202,L-.19,2.027,n*3,steel)
  }
  p(L/2,1.561,.117,L,3.58,.289,brick)
  for(let i=0;i<n;i++){
   const u=(i+.5)*du
   if(a===21&&i===1){
    p(u,1.695,.315,du,3.04,.214,midnight)
    frame(p,u,1.83,.486,1.874,2.28,2,ivory,true)
    p(u,1.389,.572,1.79,1.174,.075,ivory)
    steps(p,u,3.15,4,1.482)
   }else if(a===21&&i===2)p(u,1.422,.32,du-.32,3.359,.179,dark)
   else frame(p,u,1.789,.35,du-.384,2.256,3,metal,true)
   p(u-du*.5,1.547,.388,.352,3.574,.74,'#873f32')
  }
  p(L/2,3.174,.435,L,.22,.888,steel)
 },true)
 for(const [id,a,b,n] of [['w97821314',1,0,16],['w392063733',4,3,5],['w97821310',3,2,16]] as const){
  span(id,a,b,(L,H,p)=>{
   const du=L/n
   p(L/2,H/2,.062,L,H,.271,'#eae7db')
   p(L/2,1.541,.155,L,3.517,.26,'#a3a5a4')
   for(let j=0;j<10;j++)p(L/2,.23+j*.314,.283,L,.022,.035,'#6d7175')
   for(const y of [3.311,6.532,H-.331])p(L/2,y,.263,L,.171,.248,ivory)
   for(let i=0;i<n;i++){
    const u=(i+.5)*du
    for(let j=0;j<5;j++){
     const y=1.866+3.19*j
     if(n===5&&i===2&&!j){
      p(u,1.721,.429,3.049,3.37,.535,'#b6b5b3')
      p(u,1.688,.746,1.65,2.462,.163,ivory)
      frame(p,u,2.03,.852,1.395,1.487,2,ivory,true)
      p(u,1.576,.937,.061,.349,.046,metal)
      p(u,3.131,.871,3.136,.194,1.646,ivory)
      steps(p,u,2.882,3,2.54)
      for(const side of [-1,1]){
       p(u+side*1.505,.451,2.151,.259,.957,2.722,steel)
       p(u+side*1.505,.966,2.151,.312,.104,2.811,ivory)
      }
      p(u-4.06,.194,1.751,5.093,.557,1.39,steel,.093)
      ac(p,u-1.276,4.322,.247)
      continue
     }
     frame(p,u,y,.337,i%4===0?1.18:1.644,1.843,2)
     p(u,y-.938,.388,i%4===0?1.428:1.815,.121,.269,ivory)
     if(n===16&&i%5===2&&j>=2){
      p(u,y-1.61,.647,2.356,.151,1.012,ivory)
      p(u,y-.511,1.109,2.317,.077,.057,slate)
      for(let k=-6;k<=6;k++)p(u+.184*k,y-1.053,1.1,.043,1.069,.053,metal)
      for(const side of [-1,1])p(u+side*1.12,y-.499,.682,.056,.067,.946,metal)
     }
    }
   }
   gutter(p,L-.24,H)
   if(n===5||a===1)address(p,n===5?L/2+1.714:L-4)
  },true)
 }
}


export const alab:Street={
 facades:{
  w28943913:{style:'russet',colors:['#d5b580']},w28943091:{style:'russet',colors:['#d5a866']},
  w28944211:{style:'hospital',colors:['#929797']},w52584154:{style:'garage',colors:['#a6abae']},
  w52584142:{style:'ivory',colors:['#ecc875']},w52584144:{style:'ivory',colors:['#d9988c']},
  w52584143:{style:'ivory',colors:['#e5bd6a']},w52584136:{style:'russet',colors:['#dfba76']},
  w442344476:{style:'ivory',colors:['#edb858']},w442344479:{style:'ivory',colors:['#ecb25b']},
  w28944210:{style:'ivory',colors:['#edb654']},r7932063:{style:'hospital',colors:['#e7e1d2']},
  w49014342:{style:'russet',colors:['#edc4a1']},w27931593:{style:'russet',colors:['#bb714a']},
  w27931600:{style:'hospital',colors:['#c5beb4']},w27931601:{style:'hospital',colors:['#c9c9c3']},
  w27931604:{style:'hospital',colors:['#d9c9ac']},
  w28944209:{style:'ivory',colors:['#ebba5a']},w442344482:{style:'ivory',colors:['#eebd6b']},
  w442344484:{style:'ivory',colors:['#eabc62']},w442344488:{style:'russet',colors:['#e39456']},
  w442344489:{style:'russet',colors:['#dc8d4e']},w28944207:{style:'russet',colors:['#e79753']},
  w28943892:{style:'russet',colors:['#e6b381']},w28943890:{style:'russet',colors:['#dfc8ae']},
  w28943888:{style:'tower',colors:['#a0a19c']},w97821314:{style:'ivory',colors:['#eae6da']},
  w392063733:{style:'ivory',colors:['#eeeadf']},w97821310:{style:'ivory',colors:['#e8e5d8']}
 },
 estimatedRetail:{r7932059:[2],r7932060:[1],r7932061:[0,3],w49014342:[21,23,24],w28943890:[6],w28944207:[6],w52584142:[0,12]},
 paving:[
  ['w28944211',2,1,0,29.4,0,7.82,'paving_stones'],['w28944211',1,0,0,6.68,0,7.82,'paving_stones'],
  ['w28944211',12,11,0,15.78,0,7.82,'paving_stones'],['w28943913',9,8,0,92.26,0,4.11,'asphalt'],
  ['w28943091',12,11,0,23,0,4.67,'concrete'],['w52584142',1,0,13.3,22.9,0,13.9,'concrete'],
  ['w52584144-p1',4,3,0,57.4,0,4.9,'concrete'],['w52584136-p1',4,3,0,52,0,5.13,'asphalt'],
  ['w442344479',4,3,0,72.29,0,6.7,'paving_stones'],['w28944210',6,5,9.7,14.1,0,8,'asphalt'],
  ['w49014342',26,25,10,23.1,0,4.163,'concrete'],['w442344482',5,4,0,62.27,0,4.2,'concrete'],
  ['w442344482',5,4,49,59.6,4.16,9.17,'paving_stones'],['w442344488',2,1,0,42,0,4,'concrete'],
  ['w442344489',2,1,0,75.2,0,4.5,'paving_stones'],['w442344489',2,1,0,75.2,4.5,9.67,'asphalt'],
  ['w28944207',5,4,0,35.19,0,3.2,'concrete'],['w28943890',7,6,4,74.9,0,6.42,'paving_stones'],
  ['w28943892',11,10,21.5,34,0,6.1,'asphalt'],['w28943888',21,19,0,14.84,0,7.4,'asphalt'],
  ['w392063733',4,3,0,16,0,4.39,'concrete']
 ],
 trees:[
  [2685.12,-3246.54,14,4.1],[2671.4,-3222.04,12,3.7],[2486.4,-3040.72,16,4.4],[2491.45,-3039.25,11,3.7],[2492.63,-3043.46,9.7,3.1],
  [2495.61,-3049.32,8,2.5],[2500.42,-3052.24,10.1,3.2],[2501.05,-3048.91,15,4.3],[2425.77,-2992.11,13,4],[2428.29,-2999.24,15,4.9],
  [2436.84,-2996.95,8.2,2.8],[2441.48,-3008.11,12,4.1],[2440.27,-3013.81,10.9,3.4],[2378.35,-2953.1,11,3.6],[2385.41,-2957.35,7,2.4],
  [2409.43,-2977.18,16,4],[2412.74,-2985.18,11,3.6],[2358.83,-2929.59,15,4.7],[2363.92,-2937.21,17,4.9],[2372.53,-2931.84,13,4.2],
  [2370.9,-2939.04,12,4],[2253.41,-2815.29,13,4.7],[2257.14,-2830.76,12.4,3.7],[2276.43,-2837.42,12.6,4.2],[2311.98,-2868.09,12.4,3.6],
  [2314.81,-2870.97,15,4.2],[2319.23,-2874.21,16.7,4.9],[2323.11,-2895.08,11,3.8],[2335.26,-2905.56,9.3,3.1],[2555.43,-3027.92,17,5.1],
  [2560.84,-3023.81,14,4.4],[2552.83,-3013.17,14.8,4.1],[2559.45,-3008.2,15,4.6],[2546.5,-3007.1,17,5.2],[2553.55,-2999.65,18,5.7],
  [2552.41,-2992.78,15,4],[2561.01,-2988.06,13,4.6],[2491.65,-2958.02,11.5,3.1],[2485.38,-2951.42,13,3.6],[2481.22,-2947.38,9,3.3],
  [2587.4,-2867.34,7.2,2.4],[2591.84,-2873.04,14,3.6],[2564.18,-2881.97,13,4.3],[2556.17,-2892.04,12,3.4],[2534.27,-2887.4,10.6,4.1],
  [2531.19,-2872.6,13,4.6],[2422.95,-2901.52,15,4.4],[2415.4,-2893.06,14,4.2],[2422.65,-2884.45,16.2,4.5],[2410.22,-2881.41,13,4.7],
  [2417.43,-2878.15,16.7,4.4],[2429.34,-2873.49,14.3,4.1],[2411.87,-2867.79,13.6,4.4],[2407.88,-2828.58,13,4.4],[2392.55,-2830.35,14.5,4.3],
  [2407.23,-2838.08,16.8,4.7],[2412.65,-2840.97,12,3.9],[2408.3,-2847.6,14.5,4.3],[2399.7,-2853.34,15,5.1],[2403.37,-2861.4,16,4.1],
  [2334.98,-2791.1,14.4,5.1],[2337.18,-2782.75,15.7,4.6],[2327.36,-2779.11,12.6,4.1],[2335.61,-2772.81,13.6,4.5],[2332.62,-2763.83,17,5.3],
  [2322.7,-2760.4,15,4.4],[2146.86,-2866.19,6.3,2.7],[2151.79,-2859.69,14,4.2],[2118.74,-2926.44,12,3.8],[2135.62,-2890.72,15.7,5.1],
  [2105.67,-2957.16,8,3.1],[2108.7,-2949.63,10,3.2],[2113.26,-2938.72,13,4.2],[2057.11,-3056.18,5.3,1.2],[2022.35,-3121.27,12,3.7],
  [2028.28,-3111.37,13.2,4.3],[1925.52,-3362.67,13,4.4],[1924.9,-3350.26,16,4.7],[1933.92,-3344.85,14,4.5],[1940.7,-3332.2,12.6,4.1],
  [1942.53,-3326.63,16,4.5],[1946.16,-3319.05,14.7,4.2],[1946.92,-3313.38,13,4.1],[1957.85,-3298.52,16,4.8],[1873.39,-3466.91,16,4.1],
  [1870.5,-3456.1,14,4.3],[1882.46,-3453.1,16.5,4.8],[1884.97,-3445.41,17.4,4.9],[1881.27,-3431.18,14,4.3],[1893.12,-3429.2,16,4.2],
  [1898.37,-3404.75,15,4.7],[1900.67,-3400.22,14.3,4.8],[1826.6,-3532.31,14.6,4.1],[1831.47,-3524.45,16.7,4.8],[1834.93,-3518.35,13,3.4],
  [1837.67,-3513.23,14,4.1],[1795.5,-3597.48,12.7,3.3],[1802.82,-3585.68,15,4.3],[1805.94,-3577.09,15.7,4.2],[1810.11,-3569.33,14,4],
  [1816.86,-3555.71,16,4.6],[1794.57,-3604.27,14,4.3],[1762.9,-3666.29,14.4,4.2],[1766.22,-3658.45,16,4.6],[1770.25,-3650.51,13.6,4.3],
  [1774.62,-3638.28,14.1,3.9],[1780.02,-3628.24,13.8,4.4],[1785.44,-3620.21,14,4.4]
 ],
 detail(t){
  azbuka(t)
  alabNorth(t)
  ten(t)
  twelve(t)
  towers(t)
  thirteen(t)
  panfilovaArcades(t)
  panfilovaRestaurants(t)
  panfilovaCampus(t)
 }
}
