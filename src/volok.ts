import type {Street} from './street-kit.ts'

type Row=Parameters<Parameters<NonNullable<Street['detail']>>[0]['span']>[3]
type Put=Parameters<Row>[2]
type Sign=Parameters<Row>[3]
const white='#f7f4eb',cream='#e8dac1',lead='#373639',steel='#a7a8a5',rust='#933c2f',
 brass='#c59b4d',oak='#673f32',wine='#7c2632',ochre='#e5be55',grass='#378943',yellow='#ffdc3c'
function frame(p:Put,u:number,y:number,z:number,w:number,h:number,n:number,c=white){
 p(u,y,z,w,h,.104,'glass')
 for(let i=0;i<=n;i++)p(u-w/2+i*w/n,y,z+.07,.082,h,.084,c)
 for(const k of [-1,1])p(u,y+k*h/2,z+.08,w+.08,.092,.106,c)
 p(u,y+h*.25,z+.07,w,.062,.08,c)
}
function door(p:Put,u:number,y:number,d:number,c=oak){
 frame(p,u,y+1.19,d,1.8,2.38,2,c)
 for(const s of [-1,1]){
  p(u+s*.448,y+.23,d+.1,.86,.46,.07,c)
  p(u+s*.135,y+1.11,d+.21,.046,.52,.09,steel)
 }
}
function steps(p:Put,u:number,w:number,c:string,rail:string){
 for(let j=0;j<3;j++)p(u,.08+j*.16,1.11-.16*j,w,.16,2.22-j*.32,c)
 for(const side of [u-w/2,u+w/2]){
  for(const k of [0,1,2,3])p(side,.71-k*.05,.49+k*.5,.054,1.18-k*.096,.054,rail)
  for(const y of [1.1,.73])for(let i=0;i<8;i++)p(side,y+.24-.05*i,.47+i*.22,.064,.09,.26,rail)
 }
}
function arch(p:Put,u:number,y:number,d:number,r:number,width:number,c:string){
 for(let i=0;i<16;i++){
  const a=(i+.5)*Math.PI/16
  p(u+r*Math.cos(a),y+r*Math.sin(a),d,.21*r,width,.2,c,a-Math.PI/2)
 }
}
function ac(p:Put,u:number,y:number){
 p(u,y,.31,.84,.58,.57,'#d3cfc4')
 p(u-.096,y,.61,.49,.466,.06,'#686766')
 for(let i=-2;i<=2;i++)p(u-.096,y+i*.091,.649,.47,.023,.03,steel)
}
function rail(p:Put,x:number,y:number,d:number,w:number,c:string){
 for(let i=0;i<=10;i++)p(x+(i/10-.5)*w,y+.45,d,.034,.91,.04,c)
 for(const dh of [.13,.92])p(x,y+dh,d,w+.06,.064,.074,c)
}
function scooter(p:Put,u:number,d:number){
 p(u,.16,d,.82,.082,.13,yellow)
 p(u+.27,.66,d,.074,1.02,.07,yellow,-.145)
 p(u+.35,1.2,d,.09,.076,.53,lead)
 for(const a of [-.32,.33])for(const r of [0,.785])p(u+a,.107,d,.18,.18,.09,lead,r)
}
function tile(p:Put,l:Sign,x:number,y:number,d:number,w:number,h:number,name:string,bg:string,fg=white){
 p(x,y,d,w,h,.18,bg)
 l(x,y,d+.101,w-.02,h-.01,name,bg,fg)
}
function base(p:Put,L:number,c:string){
 p(L/2,1.6,.053,L,3.99,.18,c)
 const n=Math.ceil(L/1.3)
 for(let i=0;i<n;i++)p((i+.5)*L/n,-.236,1.42,L/n-.012,.62,2.84,i%3?'#a5a19a':'#a9a69f')
 p(L/2,.12,.159,L,.84,.08,'#6d6156')
}
function cheb(p:Put,l:Sign,u:number){
 for(let i=0;i<4;i++){
  const x=u-15.7+i*3.21
  p(x,1.97,.23,2.25,2.72,.24,cream)
  frame(p,x,2.02,.34,1.77,2.27,1,oak)
  p(x,2.99,.46,1.74,.34,.06,wine)
  p(x,.56,.29,1.78,.45,.15,oak)
  p(x,.56,.384,1.62,.32,.04,'#8d5a43')
  p(x,.99,.59,1.83,.28,.52,oak)
  for(let k=0;k<12;k++){
   const s=x-.81+.146*k
   p(s,1.18,.56,.19,.17,.32,'#47642e')
   p(s,1.27+.07*Math.sin(k*5),.65,.15,.15,.15,k%2?'#ee4230':'#bb1e24',k)
   p(s,.99,.87,.025,.36,.034,lead)
  }
  for(const s of [-1,1]){
   p(x+s*1.25,2.6,.5,.21,.45,.21,lead)
   p(x+s*1.25,2.6,.518,.22,.31,.22,'#ffda8a')
   p(x+s*1.25,2.87,.5,.27,.105,.27,lead)
  }
 }
 for(let j=0;j<6;j++)p(u-10.9,3.71-j*.061,.22+j*.16,13.72,.105,.22,j%2?'#ab422e':'#ba5330')
 tile(p,l,u-10.9,4.19,.28,7.29,.93,'Чебуречная','#e7d8bd','#c13714')
 frame(p,u-3,1.98,.25,1.21,2.3,1,oak)
 steps(p,u,3.6,'#625854',steel)
 door(p,u,.48,.35)
 for(const s of [-1,1]){
  p(u+s*1.64,1.73,1.52,.12,2.86,.12,brass)
  p(u+s*1.64,3.02,.96,.24,.18,1.86,oak)
 }
 for(let i=0;i<23;i++){
  const a=Math.PI*(i+.5)/23
  p(u+1.78*Math.cos(a),2.96+1.32*Math.sin(a),1.05,.265,.106,2.16,i%2?'#a5702c':brass,a-Math.PI/2)
 }
 arch(p,u,2.55,2.08,1.78,.133,brass)
 tile(p,l,u,3.95,2.16,3.25,.6,'Чебуречная','#a71917',yellow)
 tile(p,l,u,3.25,2.16,3.25,.84,'СССР','#a71917',yellow)
 for(const j of [0,1]){p(u+3.14+j,.54,.95,.83,1.04,.75,'#636861');p(u+3.14+j,1.08,.95,.89,.11,.82,lead)}
}
function front15(L:number,_:number,p:Put,l:Sign){
 base(p,L,'#dacdb4')
 for(const x of [7,12,17,23,58,62,66])frame(p,x,1.86,.25,3,2.43,2,x>50?oak:lead)
 door(p,20,.1,.34,lead)
 cheb(p,l,47.8)
 for(const x of [9,18,22,26,32,41,51,67,75,83,90])ac(p,x,4.8+x%5*2.84)
 for(const x of [12,30,44,54,78,83])for(const i of [2,3,5,6]){
  const y=i*3.06+.43
  p(x,y,.59,2.93,.18,1.37,white)
  if((x+i)%3===0)frame(p,x,y+1.58,1.16,2.78,2.87,4,white)
  else rail(p,x,y+.05,1.18,2.77,lead)
 }
 for(const x of [69,80]){
  frame(p,x,1.88,.33,9.6,2.44,5,'#26683f')
  tile(p,l,x,3.46,.4,9.56,.59,x===69?'АЛКОМАРКЕТ':'МАГНОЛИЯ  24  СУПЕРМАРКЕТ','#b5a986',yellow)
 }
 for(let i=0;i<5;i++)p(86,.16+i*.12,1.31-i*.21,1.81,.14,.29,'#7b423b')
 door(p,90,.04,.27)
 for(let j=0;j<4;j++)p(47.8,.028,2.91+j*.65,3.78,.111,.638,'#aca79f')
 for(const x of [61,64,67])p(x,1.41,5,.077,2.8,.08,lead)
 frame(p,64,1.56,5,6,2.35,3,steel)
 p(64,2.88,5.9,6.45,.16,2.12,lead)
 p(64,.53,5.55,4.3,.11,.44,oak)
}
function studio(L:number,_:number,p:Put,l:Sign){
 base(p,L,'#c3a370')
 for(let j=0;j<7;j++){
  const x=(j+.5)*L/7
  for(const a of [-1,1])p(x+2.4*a,1.98,.24,.47,4.44,.38,cream)
  if(j%2===0){
   frame(p,x,2.6,.28,3.78,3.14,4,white)
   arch(p,x,3.66,.54,2.14,.34,cream)
   door(p,x,.07,.49,j%4?'#28837c':'#9a4338')
  }else{
   frame(p,x,1.76,.28,4.48,2.81,3,oak)
   if(j<4)tile(p,l,x,3.44,.41,4.68,.6,j===1?'МАНИКЮР':'СТУДИЯ КРАСОТЫ','#74533e',j===1?'#ffd985':white)
  }
 }
 const blue='#3a6386'
 for(let i=0;i<=8;i++){
  const x=1.5+i*4.9
  p(x,6.45,2.02,.063,13,.06,blue)
  if(i===8)break
  for(const y of [4,7,10,13]){
   p(x+2.45,y,1.32,4.93,.105,1.52,'#99876b')
   if(y>4)p(x+2.45,y-1.5,2.05,5.74,.052,.072,blue,i%2?.55:-.55)
  }
 }
}

function pharmacy(L:number,_:number,p:Put,l:Sign){
 base(p,L,'#cfae9f')
 for(let x=1.2;x<L;x+=1.5)p(x,1.73,.16,.026,3.57,.035,'#ad9182')
 for(const y of [.81,1.7,2.59,3.48])p(L/2,y,.16,L,.021,.035,'#a48b78')
 for(const x of [9,20,56,82,99])p(x,11,.26,.133,22,.19,'#696359')
 for(const x of [5,11,22,29,33,38,65,72,79,86,94,100]){
  if(Math.abs(x-38)>4)frame(p,x,1.84,.24,3.1,2.59,2,oak)
  ac(p,x,5.13+x%5*2.88)
  if(x%2)for(let i=2;i<7;i++){
   const y=i*2.82
   p(x,y,.61,3.21,.17,1.31,cream)
   p(x,y+.48,1.18,3.11,.9,.105,'#786154')
   if((i+x)%4===0)frame(p,x,y+1.86,1.15,3.09,1.88,4,white)
   else rail(p,x,y,1.25,3.09,lead)
  }
 }
 p(L/2,4.17,.35,L,.094,.106,ochre)
 p(31,2.6,.42,.122,3.19,.127,ochre)
 tile(p,l,21,3.55,.31,8.3,.75,'Кафе-пекарня',cream,grass)
 p(21,3.12,.39,9.1,.17,.15,grass)
 frame(p,35,1.88,.26,3.82,2.52,3)
 door(p,39,.5,.36,white)
 steps(p,39,3.65,'#988e85',grass)
 tile(p,l,37.37,3.82,.39,2.91,.78,'АПТЕКИ','#977f6c')
 tile(p,l,41.59,3.82,.39,3.91,.78,'ГОРЗДРАВ','#977f6c')
 for(const [w,h] of [[.233,.65],[.65,.233]])p(39.23,3.82,.55,w,h,.14,grass)
 for(let j=0;j<13;j++)for(const s of [-1,1])p(38.21+j*.133,3.03,.51,.028,.54,.031,white,s*.45)
 for(const s of [-1,1])p(39+s*1.12,1.91,.41,.29,3.13,.26,white)
 for(const [w,h] of [[.43,1.3],[1.3,.43]])p(35,2.37,.54,w,h,.23,'#60d542')
 for(const x of [36.45,41.55]){
  p(x,.33,1.13,1.2,.61,1.13,'#478379')
  for(let i=-2;i<=2;i++)p(x+i*.169,.88,1.13,.16,.15,.15,i%2?yellow:rust,i)
  p(x,.7,1.13,1.11,.24,1.01,'#66994e')
 }
 const a=51
 p(a,1.73,1.11,16.1,3.98,2.16,lead)
 frame(p,a,1.75,2.24,15.67,2.59,11,lead)
 for(const x of [47,55]){
  door(p,x,.48,2.39,lead)
  for(let j=0;j<3;j++)p(x,.084+j*.16,2.96-.147*j,2.82,.17,1.33-j*.294,'#3d6148')
 }
 for(let j=0;j<6;j++)p(a,3.89-.019*j*j,2.23+.144*j,16.45,.22,.21,'#252426')
 tile(p,l,47.25,3.45,3.14,8.14,.84,'ПИВАРИУС','#252426','#ffaf3f')
 tile(p,l,55.37,3.58,3.14,7.94,.56,'Кофе М','#252426')
 tile(p,l,55.37,3.115,3.14,7.94,.356,'кофе с собой','#252426')
 tile(p,l,49.65,4.73,.34,1.05,.61,'14','#194388')
 p(45,1.76,2.37,.91,1.41,.055,'#edba39')
 for(let i=0;i<7;i++)p(50+i*.26,.44,2.92,.235,.86,.73,oak)
 p(50.75,.92,2.88,1.82,.29,.62,'#65854a')
}
function supermarket(magnit:boolean):Row{
 return (L,_,p,l)=>{
  const x=L/2,c=magnit?'#ca1d26':'#393d3e'
  base(p,L,'#989892')
  frame(p,x,1.51,.29,L-.47,2.67,18,steel)
  for(const u of [3,L-3])door(p,u,.16,.44,steel)
  p(x,3.46,.35,L,1.19,.78,c)
  p(x,4.12,.42,L+.18,.11,.87,steel)
  if(magnit){
   for(const y of [3.05,3.79])p(x,y,.76,L,.052,.08,white)
   for(const [u,txt] of [[7,'М  МАГНИТ  24'],[L-7,'←   М  МАГНИТ  24']] as const)tile(p,l,u,3.43,.87,8.51,1.23,txt,white,c)
   for(let j=0;j<11;j++)for(let k=0;k<3;k++)p(6+j*.52,.56+k*.372,.37,.44,.29,.065,[rust,ochre,grass,cream][(j+3*k)%4])
   for(let i=0;i<6;i++)p(6.2+i*2.66,.09,2.7,.54,.35,.57,steel)
   p(1.3,2.35,3.1,.094,4.69,.094,lead)
   p(1.3,4.74,3.1,.48,.34,.48,cream)
  }else{
   tile(p,l,6.8,3.46,.85,11.86,1,'СУПЕРМАРКЕТ',c)
   tile(p,l,13.9,3.46,.85,1.14,1,'24','#caa022',lead)
   tile(p,l,20.36,3.46,.85,10.91,1.13,'МАГНОЛИЯ',c,'#fcd455')
   for(const [u,bg] of [[7,'#9ccc4d'],[18,'#75569a']] as const){
    p(u,1.62,.39,1.19,1.63,.05,bg)
    for(let k=0;k<4;k++)p(u,1.08+.25*k,.423,.83,.09,.04,white)
   }
   for(let j=0;j<4;j++)scooter(p,L-5.3+j*.86,2.06+j%2*.57)
  }
 }
}
function tower(magnit:boolean):Row{
 return (L,H,p,l)=>{
  for(let j=1;j<9;j++)p(L/2,j*H/9,.058,L,.067,.095,'#8d8780')
  for(let i=0;i<6;i++)p(i*L/5,H/2,.04,.054,H,.12,'#918d86')
  for(const s of [-1,1]){
   const u=L/2+s*2.15
   for(let j=1;j<9;j++){
    const y=j*H/9+.56
    p(u,y,.65,3.84,.2,1.41,white)
    p(u,y+.58,1.29,3.81,1.01,.11,magnit?[white,ochre,'#bd8741'][j%3]:'#aa443a')
    if((j+s)%3)frame(p,u,y+1.88,1.28,3.8,1.69,5,j%2?white:lead)
    else rail(p,u,y+.01,1.37,3.8,lead)
    if(magnit){
     const t=L/2+s*5.05
     p(t,y+1.04,.46,1.77,2.85,.77,lead)
     for(let k=0;k<5;k++)p(t,y-.11+k*.564,.89,1.48,.47,.12,'#d99943')
    }
   }
  }
  if(!magnit)tile(p,l,1.3,7.05,.27,2.35,.6,'ВОЛОКОЛАМСКОЕ 18','#20427f')
 }
}
function salmon(main:boolean):Row{
 return (L,_,p,l)=>{
  const x=L/2
  base(p,L,'#cbcaca')
  for(let i=0;i<10;i++)p(i*L/10,1.8,.178,.039,3.6,.04,'#a9a7a2')
  p(x,.15,.24,L,.49,.23,lead)
  frame(p,x,1.71,.233,L-1.12,2.12,7,lead)
  p(x,.59,.27,L-.92,.156,.39,white)
  if(main){
   door(p,L-2.33,.13,.35,lead)
   p(1.45,3.59,1.34,.065,2.47,.059,steel,-.32)
   for(let j=0;j<3;j++)p(2.15,4.68-.23*j,1.34,1.21,.236,.064,[white,'#2156a6','#c63530'][j])
   tile(p,l,1.24,2.43,.52,1.48,.32,'13А с1','#13446f')
  }
  p(x,3.52,.38,L+.89,1.44,1.17,'#353133')
  tile(p,l,x-2.21,3.48,1.03,3.1,.88,'МОРЕ','#353133')
  tile(p,l,x+2.36,3.48,1.03,3.7,.88,'ЛОСОСЯ','#353133')
  for(let i=0;i<6;i++)p(x,3.5,1.068,.834,.834,.06,'#ed633b',i*Math.PI/12)
  for(let i=0;i<3;i++)p(x,3.27+.209*i,1.124,.59,.069,.056,white,.49)
 }
}
function cornice(p:Put,L:number,h:number,c:string){
 p(L/2,h-.26,.39,L+.75,.41,1.43,c)
 p(L/2,h-.052,.47,L+1,.16,1.61,cream)
 for(let i=.43;i<L;i+=1.1)p(i,h-.612,.53,.33,.37,.84,c)
}
function ten(L:number,H:number,p:Put,l:Sign){
 cornice(p,L,H,rust)
 for(const y of [10.65,20.1])p(L/2,y,.25,L+.28,.365,.64,rust)
 p(L/2,4.92,.31,L,.095,.096,ochre)
 for(let i=0;i<9;i++){
  const x=(i+.5)*L/9
  for(const side of [-1,1]){
   const u=x+side*1.49
   arch(p,u,H-2.37,.31,1.41,.23,rust)
   for(const s of [-1,1])p(u+1.41*s,(H+17.73)/2,.29,.23,H-22.47,.245,rust)
   for(const y of [6.92,13.66,16.85,20.3,23.44,26.61]){
    const enclosed=(Math.floor(y)+i+side)%11===0
    if(enclosed){frame(p,u,y+1.42,1.03,1.88,2.72,3,cream);p(u,y,.51,1.98,.23,1.11,rust)}
    else for(let k=-3;k<=3;k++){
     const t=k*.32,dx=.995*Math.sin(t),d=.16+.93*Math.cos(t)
     p(u+dx,y,d*.5,.35,.174,d,rust)
     p(u+dx,y+.461,d,.045,.92,.044,lead)
     p(u+dx,y+.931,d,.361,.052,.065,lead,0,t)
    }
   }
   if(side===1)for(const y of [6,14,23])ac(p,u+1.5,y+(i%2)*2.24)
  }
 }
 for(const u of [11,42.9,74,106]){
  p(u,1.65,.12,3.9,3.64,.41,cream)
  door(p,u,.15,.4)
  p(u,2.91,.68,3.21,.18,1.23,oak)
  p(u,5.1,.41,5.55,.44,.96,rust)
  p(u,.078,.78,4.22,.19,1.61,steel)
  ac(p,u+2.78,3)
 }
 for(const u of [25.6,57.3,89.1]){
  for(const s of [-1,1]){
   const x=u+3.32*s
   frame(p,x,2.59,.21,4.02,4.69,3)
   p(x,2.28,.288,4,.083,.081,white)
   if(u<80)tile(p,l,x,5.14,.34,4.69,.66,u<30?s===1?'ИНСТРУМЕНТ':'КРЕПЕЖ':s===1?'СУПЕРМАРКЕТ':'МАГНОЛИЯ',u<30?'#b43721':'#ad9156',u<30?white:yellow)
  }
  door(p,u+8.75,.05,.29,white)
 }
 tile(p,l,34.35,2.78,.43,4.24,.52,'КРЕПМАРКЕТ',lead)
 tile(p,l,66.05,2.78,.43,4.19,.53,'МАГНОЛИЯ','#897047',yellow)
 p(66.05,2.51,.93,3.42,.11,1.64,steel)
 p(64.1,.49,2.8,2.61,.15,.67,oak)
 for(const x of [63,65])p(x,.23,2.8,.12,.47,.54,lead)
 for(const x of [24.6,26.4])scooter(p,x,1.4)
}
function pediment(L:number,H:number,p:Put){
 cornice(p,L,H,'#f2dfae')
 for(const y of [10.64,20.57])p(L/2,y,.22,L,.35,.63,cream)
 const m=L/2
 for(const x of [m-32,m,m+32]){
  for(const a of [-1,1]){
   const u=x+2.45*a
   p(u,24.36,.21,4.81,7.37,.49,'#745332')
   for(const y of [22,24.81,27.66])frame(p,u,y,.54,4.37,2.69,4,white)
   arch(p,u,27.93,.68,2.38,.32,white)
   for(let j=-5;j<=5;j++){
    const h=Math.sqrt(2.28**2-(j*.403)**2)
    p(u+j*.403,27.93+h/2,.4,.39,h,.36,'glass')
   }
   for(const y of [12,15.1,18.2]){
    p(u,y,.57,2.63,.23,1.24,cream)
    rail(p,u,y,1.13,2.56,lead)
   }
  }
  for(const a of [-1,0,1]){
   p(x+4.83*a,24.28,.62,.42,7.49,.54,white)
   p(x+4.83*a,27.91,.65,.61,.42,.64,cream)
  }
 }
 for(let i=-18;i<=18;i++){
  const h=3.65-.0108*i*i
  p(m+i*.44,H+h/2-.51,.32,.48,h+.29,1.3,ochre)
  p(m+i*.44,H+h-.31,.49,.56,.34,1.57,cream,-.048*i)
 }
 for(let k=0;k<16;k++){
  const a=k*Math.PI/8
  p(m+.78*Math.cos(a),H+.78+.78*Math.sin(a),1.08,.39,.24,.23,'#b18431',a+Math.PI/2)
  for(const side of [-1,1])p(m+side*(1.35+k*.201),H+.57-.76*Math.sin(k*Math.PI/15),1.03,.29,.395,.39,brass,a)
 }
}
export const volok:Street={
 facades:{
  w28943878:{style:'ivory',colors:['#ded1b1','#dbc593']},
  w24699236:{style:'russet',colors:['#c8a374']},
  r10168805:{style:'hospital',colors:['#d9d7cf']},
  w620857911:{style:'hospital',colors:['#d7d7cf']},
  w28943857:{style:'ivory',colors:['#deba78']},
  w28943104:{style:'ivory',colors:['#dcc699']},
  w28943106:{style:'hospital',colors:['#cbcaca']},
  w24699397:{style:'russet',colors:['#d9b984']},
  w28943859:{style:'russet',colors:['#c9956c']},
  w28943872:{style:'russet',colors:['#e1b545']},
  r2019985:{style:'ivory',colors:['#dbc2a0']}
 },
 estimatedRetail:{w28943104:[9],'w28943104-p1':[4,13],w24699397:[1],w28943878:[8,9]},
 trees:[
  [1614.21,-4094.59,12,3.6],[1618.56,-4083.63,10,3],[1646,-4088,11,3],[1651,-4094,15,4],[1659.4,-4099,12,3.7],
  [1666,-4074,13,3.2],[1660.07,-4067.52,9,2.8],[1698,-4067,14,3.8],[1704,-4064,10,3.1],[1711.3,-4051.72,13,3.4],
  [1721.51,-4062.33,12,3.1],[1719,-4074,15,3.9],[1716,-4071,11,3.2],[1721,-4084,12,3.6],[1710,-4055,10,3.5],
  [1862,-3999,12,3],[1868,-4003,14,4],[1873,-3995,13,3.8],[1877,-3999,14,3.7],[1884,-3994,15,4.3],
  [1890,-3996,11,3.3],[1896,-3990,14,4],[1902,-3992,12,3.8],[1909,-3987,15,4.7],[1916,-3988,14,3.9],
  [1921,-3984,12,3.2],[1926,-3986,11,3.3],[1930,-3981,14,3.7],
  [1843,-3902,14,4.2],[1851.5,-3895.87,16,4.4],[1860.5,-3892.87,13,4],[1869.5,-3889.87,17,4.7],[1878,-3890,15,4.6],
  [1885,-3884.6,16,4.8],[1893,-3884,17,5],[1899.79,-3879.59,14,4],[1907,-3877.2,16,4],[1914,-3879,15,4.1],
  [1923,-3871.8,17,4.4],[1931,-3870,16,4.3],[1939,-3866,14,4.1],[1946,-3867,17,4.3],[1952,-3862,14,4],
  [1961,-3861,15,4.3],[1968,-3864,12,3.7],[1975,-3877,10,3.2],[1997,-3857,12,3.7],[2007,-3849,14,4.1],
  [2028,-3840,16,4.6],[2033,-3829,13,4.2],[2042,-3838,18,5],[2048,-3830.6,14,4],[2055,-3833,15,4.5],
  [2064,-3825.4,14,4.1],[2071,-3833,17,4.8],[2079,-3828,14,4.6],[2086.74,-3817.97,13,3.9],[2090,-3825,16,4.5],
  [2103,-3818,15,4.2],[2110,-3815,17,4.3],[2142.57,-3899.36,12,4],[2149.55,-3897.16,13,3.9],[2156.27,-3882.45,11,3.7],
  [2166.5,-3891.77,14,3.9],[2182,-3886.8,11,3.3],[2193.57,-3883.13,14,3.8],[2201.73,-3880.55,12,3.6],[2214.47,-3876.57,11,3.5],
  [2223.5,-3873.6,14,4.2],[2234.29,-3870.18,13,3.9],[2242.6,-3867.56,12,3.5]
 ],
 detail({span}){
  span('w28943878',7,6,front15,true)
  span('w28943878',6,3,(L,_,p,l)=>{
   base(p,L,'#cdb07a')
   frame(p,6,1.71,.32,9,2.72,4,lead)
   tile(p,l,6,3.36,.36,9.1,.59,'БАРБЕРШОП    OldBoy','#a69169')
   door(p,12,.04,.38,white)
   arch(p,19,4.13,.48,2.85,.44,cream)
   for(const x of [2.6,13.2,24.5]){
    p(x,15.25,.44,3.48,20.41,1.4,'#ccad75')
    for(let i=0;i<7;i++)frame(p,x,6.47+i*2.91,1.19,2.31,1.86,2)
   }
  })
  span('w28943878-p1',17,16,studio,true)
  span('w24699236',0,20,pharmacy,true)
  span('w24699236',2,1,(L,_,p)=>{
   base(p,L,'#c1a17a')
   p(L/2,3.75,.34,L,.072,.083,ochre)
   for(let x=2;x<L-1;x+=3.61){
    frame(p,x,1.75,.26,2,2.52,2,oak)
    p(x,.38,3.56,.12,.76,.12,white)
    p(x,.721,3.56,.13,.16,.13,rust)
   }
  })
  span('r10168803',0,7,supermarket(true),true)
  span('r10168804',4,3,tower(true))
  span('w246491212',4,3,supermarket(false),true)
  span('w28943452',1,0,tower(false))
  span('w28943452',0,4,(L,_,p)=>{
   p(L/2,3.43,.45,L,.104,.104,ochre)
   p(L*.68,2.97,1.34,4,.28,3,oak)
   door(p,L*.68,.18,.49,oak)
   for(const x of [4,8,12,21]){
    frame(p,x,1.93,.33,1.87,1.9,2)
    for(let j=-4;j<=4;j++)p(x+j*.22,1.93,.48,.046,2,.063,lead)
   }
  })
  span('w28943857',9,8,(L,_,p)=>{
   for(let x=.1;x<L;x+=.226)p(x,1.16,5,.043,2.32,.05,lead)
   for(const h of [.25,2])p(L/2,h,5,L,.071,.1,lead)
  })
  span('w28943104',9,8,(L,_,p)=>cornice(p,L,28.62,'#c0a471'))
  span('w28943106',0,3,salmon(true),true)
  span('w28943106',3,2,salmon(false),true)
  span('w24699397',0,16,ten,true)
  span('w28943872',12,8,(L,H,p)=>pediment(L,H-1.54,p))
  span('r19576658',3,7,(L,H,p)=>{
   p(L/2,H/2,.05,L,H,.12,'#b7b5b4')
   p(L*.72,H/2,.18,.123,H,.114,steel)
  })
  span('w28943859',15,10,(L,H,p)=>{
   cornice(p,L,H-1.54,rust)
   for(const y of [10.31,20.43])p(L/2,y,.32,L,.31,.75,rust)
   for(let i=0;i<9;i++){
    const u=(i+.5)*L/9
    for(const s of [-1,1]){
     const x=u+1.65*s
     arch(p,x,H-3.51,.27,1.36,.18,rust)
     for(const a of [-1,1])p(x+1.36*a,24.36,.23,.19,7.95,.21,rust)
     for(const y of [6.7,13.77,16.96,20.55,23.64,26.76]){
      p(x,y,.56,1.95,.19,1.21,rust)
      if((i+s+Math.floor(y))%11)rail(p,x,y,1.12,1.94,lead)
      else frame(p,x,y+1.41,1.14,1.98,2.68,3,cream)
     }
    }
    frame(p,u,2.49,.32,3.49,4.25,3,oak)
    if(i%2===0)door(p,u+3.92,.15,.34,oak)
   }
  })
  span('r12703920',21,20,(L,_,p)=>{
   base(p,L,'#dbc6a6')
   door(p,L/2,.21,.39)
   p(L/2,3.34,.63,4.55,.43,1.26,cream)
   for(const s of [-1,1]){
    p(L/2+s*1.62,1.57,.34,.62,3.18,.62,cream)
    for(const t of [4.7,8.1])frame(p,L/2+s*t,2.03,.29,1.83,2.4,2,lead)
    p(L/2+s*3,.37,4.88,.46,.71,9.76,cream)
    for(const d of [3,8]){
     const x=L/2+s*8
     p(x,.56,d,2.33,.11,.54,oak)
     p(x,.87,d-.26,2.33,.54,.11,oak)
     for(const a of [-1,1])p(x+a*.921,.252,d,.088,.56,.45,lead)
    }
   }
  })
 }
}
