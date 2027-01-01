import type {Street} from './street-kit.ts'

type Tools=Parameters<NonNullable<Street['detail']>>[0]
type Section=Parameters<Tools['span']>[3]
const black='#292d34', metal='#55575a', cream='#e5e0d8',white='#f2eee7',pink='#dfaca1',red='#ae4941'
const facades:Required<Street>['facades']={
 r3789961:{style:'graphite',colors:['#925549']},
 w217146556:{style:'service',colors:['#ceccbb']},
 w131758103:{style:'hospital',colors:['#eeeae1']},
 w131758106:{style:'hospital',colors:['#e9e8e2']},
 w38321057:{style:'school',colors:['#d1cfc9']},
 w85370973:{style:'school',colors:['#e0d3b2']},
 r2130679:{style:'recess',colors:[cream]},
}
for(const n of [2,3,4,5,6,7])facades['r168000'+n]={style:'hospital',colors:[pink,cream]}

// Khodynsky 20A. The brick piers stand proud of the dark aluminium frames.
// Stations run north to south along the long street wall.
function brickBlock({span,box}:Tools){
 const brick='#915545',slate='#424349',gold='#b3843e'
 const fronts:Section=(L,h,p,s)=>{
  const N=18,w=L/N,rows=14,top=h-.45,pitch=(top-6.7)/rows
  p(L/2,h-.22,.24,L+.18,.47,.52,slate)
  p(L/2,5.35,.27,L,2.9,.56,brick)
  p(L/2,4.08,.61,L,.13,.16,metal)
  for(let i=0;i<N;i++){
   const u=(i+.5)*w
   p(i*w,top/2+3.36,.37,.57,top-6.7,.79,brick)
   for(let j=0;j<rows;j++){
    const y=6.7+pitch*j,border=(i*17+j*7)%9<2?gold:'#704135'
    const middle=i!==0&&i!==N-1
    p(u,y+.27,.4,w,.57,.94,brick)
    p(u,y+.52,.86,w,.095,.18,slate)
    p(u,y+pitch-.07,.49,w-.55,.15,.61,border)
    p(u,y+(pitch+.47)/2,.26,w-.4,pitch-.4,.16,'glass')
    if(middle){
     p(u,y+(pitch+.47)/2,.375,.93,pitch-.53,.12,j%4===0?'#49484a':slate)
     p(u-w/2+.34,y+(pitch+.48)/2,.55,.13,pitch-.55,.49,border)
    }
    for(const f of [-.315,-.11,.11,.315])p(u+w*f,y+(pitch+.47)/2,.402,.082,pitch-.56,.15,black)
    for(const f of [-.32,.32])p(u+w*f,y+1.44,.408,w*.31,.082,.14,black)
   }
   // Nonrepeating darker headers break up the brick bond.
   for(let j=0;j<28;j++){
    const v=.24+((j*3.618+i*1.344)%(w-.49))
    p(i*w+v,4.22+((j*7+i)%18)*.128,.557,.27,.098,.018,j%3?'#643d35':'#ad6d59')
   }
   p(u,1.87,.25,w,4.42,.12,'glass')
   p(u,3.22,.38,w,.12,.18,black)
   p(u,.16,.36,w,.45,.24,slate)
   for(let k=0;k<4;k++)p(i*w+k*w/4,2,.39,.091,4.06,.19,black)
   if([1,4,6,9,12,14,15,17].includes(i)){
    p(u,1.57,.52,2.76,2.85,.18,black)
    for(const t of [-1,1]){
     p(u+t*.656,1.61,.62,1.23,2.55,.07,'glass')
     p(u+t*.118,1.56,.715,.048,.86,.084,'#cbcbc3')
    }
   }
  }
  p(L-.12,top/2+3.36,.35,.33,top-6.7,.68,brick)
  // Verandas with sloping steel-framed roofs and translucent end panels.
  for(const [first,last] of [[.12,2.45],[3.15,5.02],[10.12,12.74],[14.62,17.84]]){
   const mid=(first+last)*w/2,l=(last-first)*w
   p(mid,.18,2.1,l,.27,3.66,'#735748')
   p(mid,2.98,3.87,l,.2,.22,black)
   for(let i=0;i<=6;i++){
    p(mid-l/2+l*i/6,1.54,3.89,.092,3.06,.088,black)
    if(i<6)p(mid-l/2+l*(i+.5)/6,.66,3.86,l/6-.08,.84,.06,'#494746')
   }
   for(let i=0;i<7;i++)p(mid,3.65-i*.095,.68+i*.49,l,.14,.55,'#43484a')
   for(const m of [-1,1])p(mid+m*l/2,1.64,2.14,.094,2.61,3.44,'glass')
  }
  for(const [n,width,title,color] of [
   [4,9.6,'THE LIBERTINES PUB','#edebe2'],[10.75,5.42,'Cantuccio','#efe2bc'],
   [13.27,3.8,'ОНЕГИН','#dfcb94'],[15.26,3.9,'ЦВЕТЫ','#f9f9f8'],[16.22,3,'OZON','#f1e7f0']
  ] as const){
   const x=n*w,bg=n===4?'#272a2d':'#774337'
   p(x,5.23,.66,width,.86,.15,bg)
   s(x,5.23,.749,width,.85,title,bg,color)
  }
  s(w*10.75,4.62,.61,4.6,.31,'RESTAURANT  &  BAR','#824b3e',cream)
  s(w*9.27,5.9,.64,1.18,.61,'20А','#24467e',white)
 }
 span('r3789961-p1',11,8,fronts)
 for(const [a,b] of [[12,11],[8,7]]){
  span('r3789961-p1',a,b,(L,h,p)=>{
   p(L/2,2,.23,L,4.38,.12,'glass')
   for(let i=.1;i<L;i+=1.8)p(i,2,.35,.08,4,.2,black)
   p(L/2,5.41,.26,L,2.89,.54,brick)
   for(let j=0;j<14;j++){
    const y=6.7+j*(h-7.15)/14
    p(L/2,y+.26,.4,L,.55,.89,brick)
    p(L/2,y+1.77,.25,L,2.42,.16,'glass')
    for(let i=.12;i<L;i+=1.64)p(i,y+1.75,.39,.086,2.46,.14,black)
    for(let i=6.8;i<L;i+=6.8)p(i,y+1.75,.51,.54,2.46,.69,brick)
   }
  })
 }
 for(let k=0;k<17;k++)box(3576+.036*k*6,-1996+k*6,.12,.39,.24,.44,0,'#e7aa70')
 box(3575.5,-1992,.65,.46,1.3,.42,0,'#ec6721')
 box(3572.4,-1992,1.04,6.1,.105,.12,0,white)
 for(let k=0;k<6;k++)box(3569.7+k,-1992,1.04,.36,.113,.13,0,'#ed522a')
}

// Six stepped blocks of Grand Park. The two ends of each bay have different plans.
function grandPark({span,box}:Tools){
 const low:Section=(l,h,p)=>{
  const mid=l/2
  p(mid,h/2,.18,l,h,.37,cream)
  for(let i=0;i<13;i++)p((i+.5)*l/13,h-1.13,.4,.31,.38,.12,metal)
  for(const side of [-1,1]){
   const x=mid+side*7.32
   p(x,5.42,.42,7.02,9.52,.12,'glass')
   for(let a=-3;a<=3;a++)p(x+a*1.16,5.42,.52,a%2===0?.086:.23,9.53,.15,a%2===0?metal:'#b56952')
   for(let a=0;a<3;a++){
    p(x,2.08+a*3.2,.54,7,.063,.125,metal)
    p(x,3.46+a*3.18,.526,7,.23,.15,a===0?red:'#915344')
    p(mid+side*12.58,2.05+a*3.18,.46,2.64,1.8,.14,'glass')
    p(mid+side*12.58,2.05+a*3.18,.568,.065,1.81,.08,metal)
   }
   p(x+side*3.8,7,.79,.73,.55,.86,'#a2a49f')
   for(let j=0;j<6;j++)p(x+side*3.8,6.8+j*.078,1.23,.62,.026,.05,metal)
  }
  // Recess only. Do not add a new drive-through to the collision plan.
  p(mid,3.53,.387,5.02,7.06,.1,'#26272a')
  p(mid,1.39,.46,4.61,2.8,.1,'#657072')
  for(let j=-2;j<=2;j++)p(mid+j*.96,1.41,.56,.067,2.86,.11,black)
  p(mid,7.78,1,5.16,1.41,1.69,pink)
  p(mid,9.3,1,5.12,1.72,1.58,'glass')
  p(mid,10.38,1,5.32,.47,1.83,pink)
  for(let i=-3;i<=3;i++)p(mid+i*.78,9.3,1.83,.059,1.69,.06,metal)
 }
 const corner:Section=(l,h,p)=>{
  const width=Math.min(l,6.15),u=width/2
  p(l/2,h/2,.19,l,h,.43,pink)
  for(let j=0;j<4;j++){
   const y=4.45+j*3.08
   p(u,y,.95,width,.98,1.16,j===1?red:cream)
   p(u,y+1.51,.94,width,2.09,1.13,'glass')
   for(let i=0;i<=6;i++)p(i*width/6,y+1.51,1.51,.056,2.08,.079,metal)
   p(u,y+.49,1.54,width,.07,.09,metal)
  }
  p(u,16.61,.94,width,.74,1.3,cream)
  if(l>8.4)for(let j=0;j<5;j++){
   p(l-1.75,j*3.08+2.88,.45,1.58,1.83,.18,white)
   p(l-1.75,j*3.08+2.88,.575,1.44,1.69,.102,'glass')
   p(l-1.9,j*3.08+2.88,.64,.071,1.69,.08,white)
   if(j%2===1)p(l-1.8,j*3.08+1.58,.715,.65,.55,.54,'#aeafaa')
  }
 }
 const bridge:Section=(l,h,p)=>{
  p(l/2,h+.55,.15,l,.14,.14,metal)
  const n=Math.ceil(l/2.2)
  for(let i=0;i<n;i++)p((i+.5)*l/n,h+.22,.15,Math.hypot(l/n,.66),.065,.11,metal,i%2?.31:-.31)
 }
 for(const [id,s,e] of [[668,8,7],[673,8,7],[663,8,7],[698,11,10],[688,11,10]]){
  span('r2130'+id,s,e,low)
 }
 span('r2130679',12,11,low)
 for(const [id,s,e] of [[671,11,10],[693,14,13],[699,10,9],[674,6,5],[681,2,1],[695,6,5],[696,2,1],[686,6,5],[665,2,1],[683,6,5],[682,11,10],[666,6,5]]){
  span('r2130'+id,s,e,corner)
  span('r2130'+id,s,e,bridge)
 }
 // Narrow orange lines visible on the pink return of 19.
 span('r2130682',11,10,(_l,_h,p)=>{
  for(let i=0;i<7;i++)p(7.24+(i%2)*.5,4.62+i*1.48,.436,1.74,.157,.04,'#be715e',i%2?.28:-.21)
  p(7.71,11.48,.436,.14,4.94,.04,'#be715e')
 })
 // Street railings at the visible sections, with breaks for the drives.
 for(const [x,z,x1,z1] of [[3531,-1777,3536,-1722],[3556,-1646,3573,-1598],[3654,-1467,3671,-1445],[3774,-1338,3826,-1314],[3907,-1288,3980,-1271],[4065,-1259,4119,-1260],[4126,-1260,4200,-1268]]){
  const n=Math.ceil(Math.hypot(x1-x,z1-z)/2.55),a=-Math.atan2(z1-z,x1-x),w=Math.hypot(x1-x,z1-z)/n
  const rail=(i:number,y:number,width:number,h:number,t:number)=>box(x+(x1-x)*i/n,z+(z1-z)*i/n,y,width,h,t,a,x>4000?'#b1b5b2':'#555d59')
  for(let i=0;i<n;i++){
   rail(i,1.03,.091,2.09,.094)
   for(const y of [.23,1.72,1.96])rail(i+.5,y,w,.059,.061)
   for(let j=1;j<11;j++)rail(i+j/11,1.08,.031,1.78,.032)
  }
 }
}

function schools({span,box}:Tools){
 const wing:Section=(l,h,p)=>{
  const n=Math.round(l/5.94),w=l/n
  p(l/2,h/2,.25,l,h,.56,'#c1bfac')
  for(let k=0;k<n;k++){
   const u=w*(k+.5)
   p(u-w/2,h/2,.55,.43,h,.49,cream)
   p(u,h+.5,.86,.137,1.18,.64,'#755744')
   p(u,h+.94,1.08,.332,.146,.34,'#aa835c')
   for(let j=0;j<4;j++){
    const y=2.13+3.02*j
    p(u,y,.589,w-.48,1.86,.11,'glass')
    p(u,y,.72,.73,1.87,.157,'#b8a267')
    p(u,y-1.03,.734,w,.28,.38,cream)
    for(const t of [-.31,-.09,.09,.31])p(u+w*t,y,.69,.069,1.84,.107,white)
   }
  }
  p(l/2,h-.12,.62,l,.29,.36,white)
 }
 for(const [s,e] of [[18,17],[20,19],[22,21]])span('w38321057',s,e,wing)
 box(3509,-1884,6,.078,12,.078,0,metal)
 for(const [i,c] of [white,'#2b5fad','#c12931'].entries())box(3509.4,-1884.72,11.72-.34*i,1.7,.345,.052,1.07,c)
 for(const [s,e] of [[4,2],[9,7],[11,10]])span('w85370973',s,e,(l,h,p)=>{
  for(let j=0;j<4;j++){
   p(l/2,1.25+j*3,.31,l,1.02,.69,'#dab675')
   for(let i=0;i<Math.floor(l/3);i++)p((i+.5)*3,2.57+3*j,.357,2.33,1.54,.17,'glass')
  }
  p(l/2,h-.12,.33,l,.28,.8,metal)
 })
}
function towers({span}:Tools){
 for(const id of ['w131758103','w131758106']){
  span(id,17,16,(l,h,p)=>{
   p(l/2,h/2,.24,l,h,.5,'#a8a8a6')
   for(let j=0;j<33;j++){
    const y=3.55+3.18*j
    p(l/2,y,.41,l,.16,.46,cream)
    p(l/2,y+1.24,.565,l*.42,2.22,.15,'glass')
    for(const k of [-.5,.5]){
     p(l/2+k*l*.73,y+.31,.913,l*.211,.81,1.38,white)
     p(l/2+k*l*.408,y+1.41,.7,.27,3.19,.46,white)
    }
   }
   for(const k of [-.5,.5])p(l/2+k*.98,h/2,.718,.078,h,.093,cream)
  })
  for(let i=0;i<21;i++)span(id,(i+1)%21,i,(l,h,p)=>{
   p(l/2,h-7.53,.236,l+.12,14.86,.48,'glass')
   for(let j=0;j<5;j++)p(l/2,h-3.15*j-.4,.53,l+.16,.38,.19,metal)
   for(let k=0;k<Math.ceil(l/1.11);k++)p(l*k/Math.ceil(l/1.11),h-7.46,.51,.056,14.85,.14,metal)
  })
 }
}
export const khpark:Street={
 facades,
 trees:[
  [4117,-1266,7.7,4],[4125,-1266,7.8,4],[4120,-1266,3.76,3.1],[4109,-1266,8.1,4.2],[4134,-1267,7.6,4.3],
  [4287,-1310,8.2,4.4],[4305,-1307,8.1,4.1],[4292,-1309,4.3,2.99],
  [3929,-1283,8.3,5],[3920,-1284,6.2,3.2],[3940,-1282,7.55,4.31],[3949,-1279,8.1,4.16],
  [3811,-1331,7.9,4.5],[3820,-1327,7.05,5.1],[3829,-1323,8.2,4.55],[3799,-1336,8.1,4.2],
  [3694,-1419,8.5,4.9],[3688,-1424,7.5,4.2],[3662,-1434,8.8,4.4],[3655,-1444,9.2,5],
  [3609,-1543,9.8,4.4],[3614,-1535,9.1,4.2],[3619,-1527,7.4,4.2],
  [3554.41,-1620.78,9.87,4.84],[3555.77,-1634.15,5.4,2.18],[3557.4,-1629.99,5.52,2.2],[3548.58,-1635.6,5.88,2.35],
  [3510.4,-1892,6.45,3.7],[3510.4,-1898,6.9,4.1],[3515,-1889,5.68,3.52],[3520,-1908,4.27,2.34],
  [3591,-1927,5.3,2.35],[3590.31,-1919.6,5.4,2.47],[3590.13,-1914.5,5.94,2.61],[3590.01,-1909.87,5.68,2.48],
  [3638.5,-2066,7.81,3.63],[3617,-2040,9,3.25],[3614.8,-2037.2,8.3,3.41],
  [3624,-2049,6.1,3.9],[3629,-2050,5.81,3.44]
 ],
 detail(tools){
  grandPark(tools);brickBlock(tools);schools(tools);towers(tools)
 }
}
