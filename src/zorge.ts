import type {Street} from './street-kit.ts'
import {type Tools,type Put,type Row,frame,ac,steps} from './frontage.ts'

type Span=Tools['span']
type Label=Parameters<Row>[3]
const white='#edeae3',coal='#353539',iron='#63676c',silver='#b9babb'

function plaque(p:Put,l:Label,x:number,y:number,w:number,h:number,name:string,bg:string,fg=white,d=.48){
 p(x,y,d-.1,w+.054,h+.054,.175,bg)
 l(x,y,d,w,h,name,bg,fg)
}
function pane(p:Put,x:number,w:number,top:number,base:number,c:string,d=.25,entry=false){
 frame(p,x,(base+top)*.5,d,w,top-base,Math.max(2,Math.round(w/1.22)),c,true)
 p(x,base-.057,d,w+.092,.114,.32,iron)
 if(entry){
  for(const k of [-1,1])p(x+k*.114,base+1,d+.18,.036,.56,.053,silver)
  p(x,base+.018,d+.49,1.68,.032,.74,coal)
 }
}
function sill(p:Put,x:number,y:number,w:number,d:number,c:string){
 p(x,y,d/2,w,.15,d,c)
 p(x,y-.085,d-.039,w,.07,.083,silver)
}
function grate(p:Put,x:number,y:number,w:number,h:number,d:number,c=coal){
 const n=Math.ceil(w/.158)
 for(let i=0;i<=n;i++)p(x-w*.5+i*w/n,y+h*.5,d,.028,h,.032,c)
 for(const yy of [y+.08,y+h])p(x,yy,d,w,.057,.05,c)
}

function ribs(p:Put,x:number,y:number,w:number,h:number,c:string){
 p(x,y,1.14,w,h,.094,c)
 for(let j=-10;j<=10;j++)p(x+j*w/21,y,1.209,.05,h,.061,c)
 for(const k of [-1,1]){
  p(x+k*(w/2-.036),y,.61,.08,h,1.14,c)
  p(x+k*(w/2-.036),y+h/2,.62,.11,.058,1.22,iron)
 }
 p(x,y+h/2,1.175,w,.071,.088,iron)
}
function circle(p:Put,x:number,y:number,d:number,r:number,c:string){
 for(let j=-8;j<=8;j++){
  const u=r*j/8.5
  p(x+u,y,d,r/8.44,2*Math.sqrt(r*r-u*u),.041,c)
 }
}
function shop32(span:Span){
 span('w46946856',2,1,(_L,H,p,l)=>{
  const terra='#ac5a42',brick='#d5c3a8',moss='#4aa932'
  const half=23.6
  p(half,1.56,.066,2*half,3.47,.165,brick)
  p(half,.155,.155,2*half,.38,.24,'#766c66')
  for(let i=0;i<12;i++){
   const u=(i+.5)*half/6,entry=i===5
   pane(p,u,half/6-.27,2.85,entry?.081:.35,white,.316,entry)
   p(u,2.31,.421,half/6-.23,.088,.09,white)
   if(i<5)p(u,.98,.421,half/6-.34,.63,.069,moss)
  }
  for(let j=0;j<2;j++){
   const x=14.32+j*2.69
   circle(p,x,1.45,.491,.59,white)
   l(x,1.48,.524,j?.98:.689,j?.284:.654,j?'кофе с собой':'99',white,j?'#57402c':'#e4a615')
  }
  p(half,3.07,.55,2*half,.49,1.16,white)
  p(half,3.334,.52,2*half,.082,1.34,'#aaa79b')
  for(let i=0;i<6;i++){
   const x=5.47+i*7.34
   p(x,3.16,1.16,.19,.184,.14,coal)
   p(x,2.803,.92,.347,.073,.26,'#f6e4bd')
  }
  for(let k=0;k<4;k++){
   const x=5.81+k*11.57
   for(let j=0;j<8;j++){
    const y=3.44+j*2.74
    sill(p,x,y,3.62,1.27,white)
    ribs(p,x,y+.574,3.55,.97,terra)
    if((j+k*3)%4!==1)frame(p,x,y+1.841,1.08,3.44,1.46,4,white)
    else frame(p,x,y+1.29,.19,2.64,2.13,3,white)
    if(j<2){
     for(const dx of [-3.83,3.83]){
      frame(p,x+dx,y+1.38,.18,1.55,1.56,2,white)
      grate(p,x+dx,y+.54,1.66,1.68,.367)
     }
    }
    if((j+k)%3!==2)ac(p,x+2.39,y+1.12,.08)
   }
  }
  sill(p,half,H-.16,2*half,.48,white)
 },true)
}

// Both showrooms are standing on single-storey footprints in the city model.
function motorcycle(p:Put,x:number,d:number,tank:string){
 const tyre='#232326',grey='#868988'
 for(const side of [-1,1]){
  const u=x+side*.725
  for(let i=0;i<14;i++){
   const a=i*Math.PI/7
   p(u+.302*Math.cos(a),.354+.302*Math.sin(a),d,.105,.149,.197,tyre,a)
   if(i%2===0)p(u+.13*Math.cos(a),.354+.13*Math.sin(a),d,.272,.025,.073,grey,a)
  }
  p(u,.354,d,.125,.124,.23,iron)
 }
 p(x-.334,.493,d,.85,.13,.252,iron,.346)
 p(x+.564,.79,d,.091,.98,.127,silver,.324)
 p(x-.02,.677,d,.51,.48,.431,coal)
 for(let j=-2;j<3;j++)p(x+.076,.69+j*.066,d+.235,.34,.032,.047,grey)
 p(x-.455,.925,d,.689,.127,.411,tyre,-.13)
 p(x+.188,.971,d,.502,.26,.464,tank,.225)
 p(x+.301,1.14,d,.32,.077,.36,tank)
 p(x+.587,1.062,d,.204,.188,.231,'#ffedc1')
 p(x+.346,1.26,d,.071,.073,.785,coal)
 p(x-.492,.455,d+.217,.72,.126,.109,grey,.14)
 p(x-.745,.986,d,.122,.093,.293,'#aa3123')
 p(x-.122,.21,d,.043,.47,.064,coal,-.29)
}
function showrooms(span:Span){
 span('w46946825',8,7,(L,H,p)=>{
  const shell='#f1f2ee',a=L/2
  p(a,H/2,.01,L,H,.157,shell)
  for(let i=0;i<5;i++){
   const x=(i+.5)*L/5
   pane(p,x,L/5-.06,2.87,.04,iron,.32,i===2)
   p(x,2.82,.4,L/5-.053,.071,.086,silver)
  }
  for(const k of [-1,1]){
   p(a+k*4.37,1.51,1.59,.285,3.06,.27,shell)
   p(a+k*2.89,1.51,2.56,.243,3.06,.24,shell)
  }
  // Tangential pieces keep the front edge of the canopy round in plan.
  const r=7.18
  for(let j=-10;j<=10;j++){
   const angle=j*.084,x=a+r*Math.sin(angle),d=3.77+r*(Math.cos(angle)-1)
   p(x,3.065,d/2,.66,.23,d+.09,shell)
   const depth=.87-.34*Math.sin(angle)
   p(x,3.74-depth/2,d,.633,depth,.23,shell,0,angle)
   p(x,3.765,d,.647,.075,.27,silver,0,angle)
   if(!(j%3))p(x,2.938,d-.426,.21,.047,.27,'#faefd3')
  }
  p(a,3.47,-.91,L+.27,.76,2.19,shell)
  for(let j=0;j<5;j++)p(a,3.261+j*.112,.202,L,.014,.04,'#cdcfcd')
  p(L+1.55,1.88,4.08,.74,3.78,.42,shell)
  p(L+1.55,.126,4.08,1.02,.252,.74,iron)
  motorcycle(p,1.68,4.61,'#6b3130')
  motorcycle(p,8.6,4.85,'#2e3d4d')
 },true)
 span('w46946824',8,5,(L,H,p)=>{
  // The footprint bends inward behind the eastern line of windows.
  p(L/2,H/2,-.11,L,H+.08,1.93,white)
  for(let i=0;i<9;i++){
   const x=(i+.5)*L/9
   for(const y of [.78,1.97])frame(p,x,y,.964,L/9-.098,1.085,3,white)
  }
  p(L/2,2.94,.576,L,.87,1.27,'#f1f0e9')
  p(L/2,3.39,.21,L,.091,2.27,silver)
  for(let x=2;x<L;x+=2.05)p(x,2.94,1.221,.019,.855,.033,'#bebfbd')
 },true)
}
function courtyard(span:Span){
 const cream='#d3c6b0',claret='#713337',ochre='#d4a452'
 span('w24968405',5,4,(L,H,p)=>{
  p(L/2,H-.56,.193,L,.41,.57,cream)
  for(let x=.32;x<L;x+=.71)p(x,H-.93,.265,.33,.4,.43,ochre)
  for(let u=8.88;u<L-3;u+=14.52)for(let y=6.51;y<H-2.81;y+=3.16){
   sill(p,u,y,3.31,1.24,cream)
   p(u,y+.54,1.15,3.21,.96,.15,'#a09a91')
   frame(p,u,y+2.02,1.07,3.14,1.78,4,silver)
  }
 })
 span('w24968405',2,7,(L,H,p)=>{
  const a=30.29,entry=43.32
  p(L/2,1.83,.056,L,3.87,.15,cream)
  p(L/2,.44,.165,L,.94,.223,claret)
  sill(p,L/2,3.73,L,.39,white)
  for(let u=4.8;u<L-1;u+=4.21){
   if(Math.abs(u-a)<3.4||Math.abs(u-entry)<2.36)continue
   frame(p,u,.41,.37,1.05,.49,2,iron)
   p(u,.752,.56,1.28,.105,.78,claret)
  }
  // Shallow recess on a closed OSM wall, with rounded shoulders.
  p(a,1.58,.36,4.65,3.23,.23,'#413e3b')
  p(a,1.32,.493,3.81,2.73,.065,'#242624')
  p(a,3.33,.39,3.12,.54,.25,'#423f39')
  for(const k of [-1,1]){
   p(a+2.49*k,1.32,.53,.51,2.76,.71,white)
   for(let j=0;j<=9;j++){
    const angle=(j+.5)*Math.PI/20
    p(a+k*(1.52+.97*Math.cos(angle)),2.66+.97*Math.sin(angle),.54,.51,.215,.68,white,k*angle)
   }
   p(a+k*1.857,1.304,.562,.156,2.65,.19,'#55504a')
  }
  p(a,3.63,.533,3.11,.51,.69,white)
  p(a-4.26,2.76,.32,2.32,.423,.14,'#264979')
  for(const h of [2.68,2.84])p(a-4.42,h,.4,1.72,.036,.036,white)
  for(const u of [35.61,39.35]){
   frame(p,u,2.34,.28,1.86,1.89,3,white)
   grate(p,u,1.32,1.99,2.03,.42)
   p(u,1.27,.27,2.12,.133,.51,silver)
  }
  p(entry,2.06,.245,1.62,2.34,.32,claret)
  p(entry+.57,1.84,.432,.063,.38,.077,silver)
  p(entry-.51,2.46,.433,.36,.51,.061,'#aa8b7c')
  for(const k of [-1,1]){
   p(entry+k*1.01,2.05,.2,.27,2.47,.42,white)
   p(entry+k*.695,3.62,.958,1.58,.126,2.07,claret,-k*.38)
   p(entry+k*1.108,2.106,1.42,.093,2.54,.084,iron)
  }
  steps(p,entry,2.86,6,1.87)
  for(let y=3.95;y<H-2.47;y+=3.06){
   const x=47.88
   sill(p,x,y,3.56,1.22,white)
   p(x,y+.57,1.173,3.41,1.01,.118,white)
   frame(p,x,y+1.93,1.115,3.33,1.76,4,white)
  }
  // Mesh on the far side of the driveway, with openings along the top.
  const fence='#356045'
  for(let j=0;j<=9;j++)p(18+j*2.61,1.91,14.12,.098,3.82,.098,fence)
  for(let j=0;j<=116;j++)p(18+j*.202,1.95,14.12,.014,3.64,.014,fence)
  for(let j=0;j<=16;j++)p(29.73,.11+j*.225,14.12,23.47,.018,.019,fence)
 },true)
}

function workspaces(span:Span){
 span('r15741527',0,4,(L,H,p)=>{
  const terra='#af5736',dark='#4a4b50',x=40+(L-40)*2.5/8
  const n=8,w=(L-40)/n
  for(let j=0;j<n;j++){
   const u=40+w*(j+.5)
   pane(p,u,w-.3,4.18,j===2?1.24:1.42,white,.31,j===2)
   p(u,.645,.08,w-.045,1.36,.22,dark)
   p(u,3.61,.447,w-.23,.093,.086,white)
   for(let i=0;i<7;i++){
    const y=4.39+i*3.69
    for(let s=0;s<4;s++)p(u,y+.44+s*.92,.055,w-.037,.899,.151,(j+3)%4===0?dark:terra)
    frame(p,u,y+1.824,.182,w-1.03,2.42,3,dark)
    p(u,y+.574,.181,w-.84,.149,.264,dark)
   }
  }
  const a=L-40
  p(40+a/2,4.37,1.63,a,.36,3.42,iron)
  p(40+a/2,4.27,3.32,a,.349,.134,silver)
  for(let i=0;i<13;i++)p(41.44+i*3.09,4.16,2.07,1.2,.07,.53,'#fff0d3')
  steps(p,x,6.61,8,1.94)
  for(const k of [-1,1]){
   p(x+k*3.17,2.19,1.09,.051,.068,1.74,silver)
   for(let i=0;i<4;i++)p(x+k*3.17,1.712,i*.55+.18,.064,.953,.062,iron)
  }
  for(let u=55;u<L-1;u+=2.69)p(u,.031,2.88,.091,.043,4.19,white)
  sill(p,L/2,H-.156,L,.43,dark)
 },true)
}
function awning(p:Put,x:number,y:number){
 const brown='#754c37'
 sill(p,x,y,3.71,1.42,white)
 grate(p,x,y+.03,3.58,1.046,1.37,coal)
 for(const k of [-1,1]){
  for(let i=0;i<6;i++)p(x+k*1.79,y+.53,.21+i*.207,.037,1.021,.033,coal)
  p(x+k*1.79,y+1.076,.72,.055,.063,1.37,coal)
  p(x+k*1.72,y+2.29,.746,.051,.055,1.49,iron)
  p(x+k*1.72,y+2.52,.28,.057,.59,.057,iron,.1)
  p(x+k*.86,y+.88,1.535,1.38,.255,.32,brown)
  p(x+k*.86,y+1.054,1.535,1.31,.165,.294,'#4f6236')
 }
 for(let i=-3;i<=3;i++){
  const u=x+i*.488
  for(const s of [-1,1])p(u+s*.105,y+.55,1.438,.029,.37,.035,coal,.67*s)
  for(const s of [-1,1])p(u+s*.105,y+.821,1.438,.029,.37,.035,coal,-.67*s)
 }
 // Crosswise strips approximate the pitch without tilting the front valance.
 for(let j=0;j<15;j++){
  const u=x+(j-7)*.262,c=j%2?white:brown
  for(let i=0;i<9;i++)p(u,y+2.872-i*.068,.18+i*.2,.263,.081,.207,c)
  p(u,y+2.23,1.832,.263,.267,.057,c)
  p(u,y+2.066,1.832,.17,.073,.057,c)
 }
}
function homes(span:Span){
 span('w28046126',2,0,(L,H,p)=>{
  const brown='#614638',cream='#efe3c7'
  for(let x=2.23;x<L-1;x+=3.81){
   const y=10.17
   p(x,y,.118,.58,.58,.182,cream,Math.PI/4)
   frame(p,x,11.34,.224,1.94,1.55,3,white)
   sill(p,x,10.48,2.21,.41,cream)
  }
  p(L/2,.51,.12,L,1.08,.27,'#51392d')
  for(let i=0;i<14;i++){
   const x=2.23+i*3.81
   for(const y of [2.16,5.24])frame(p,x,y,.236,1.92,1.66,3,white)
  }
  for(let j=0;j<4;j++)for(let i=0;i<5;i++){
   const w=.57*Math.sqrt(1-(i/5)**2)
   p(50+j*1.32,.039+i*.057,5.08,w,.066,w,'#e0ae2c',0,.23)
  }
  const center=46.85
  frame(p,center,8.36,.18,2.22,1.91,3,brown)
  ac(p,center,7.124,.23)
  for(const x of [42.37,51.33]){
   frame(p,x,8.07,.231,2.27,2.22,3,brown)
   awning(p,x,6.83)
  }
  p(46.26,.47,3.38,3.04,.96,1.09,'#526636')
  for(let i=-3;i<=3;i++)p(46.26+i*.41,.95+Math.cos(i*3)*.14,3.38,.565,.39,.66,'#5e763a',0,i*.145)
  sill(p,L*.5,H-.143,L,.59,cream)
 })
 span('w28046126',0,9,(_L,_H,p)=>{
  // The barrier stays raised so the driveway is usable.
  p(1.47,.59,2.51,.45,1.18,.4,'#d25628')
  p(1.47,1.19,2.51,.47,.12,.42,coal)
  for(let j=0;j<11;j++)p(1.47,1.31+j*.36,2.76+j*.02,.126,.36,.11,j%2?'#b2302b':white)
 },true)
 span('w28045667',2,1,(L,H,p,l)=>{
  const cream='#e2d6c2',joint='#bba98e'
  for(let y=3.17;y<H-1;y+=2.78)p(L/2,y,.054,L,.064,.132,joint)
  for(let x=2.1;x<L-.5;x+=3.69)p(x,H/2,.065,.041,H,.137,joint)
  for(let i=0;i<14;i++){
   const u=2.38+i*3.77
   if(Math.abs(u-35.18)>2.09&&Math.abs(u-45.15)>4.81&&u<49){
    frame(p,u,1.98,.26,1.79,1.77,3,white)
    grate(p,u,1.01,1.94,1.93,.399)
   }
   frame(p,u,4.71,.204,1.87,1.61,3,white)
  }
  // The smaller porch faces the pavement. Both stairs of the larger one
  // run parallel to the building, to either side of a raised landing.
  const entry=35.18
  pane(p,entry,2.18,3.29,.93,coal,.296,true)
  steps(p,entry,2.99,6,1.47)
  sill(p,entry,3.51,3.24,1.68,silver)
  const x0=45.15,grey='#676969',bottle='#213f39'
  p(x0,2.069,.165,5.31,4.21,.366,grey)
  p(x0,.639,1.58,4.94,1.278,3.16,grey)
  p(x0,1.274,1.58,5.01,.089,3.24,silver)
  pane(p,x0,4.63,3.58,1.31,bottle,.51,true)
  for(const k of [-1,1]){
   p(x0+k*2.54,2.56,.352,.31,2.87,.53,silver)
   for(let j=0;j<8;j++){
    const u=x0+k*(2.66+j*.315),y=1.28-j*.16
    p(u,y*.5,2.2,.322,y,1.76,grey)
    p(u,y,2.2,.328,.058,1.79,silver)
    for(const z of [1.39,3.03]){
     if(j%2===0)p(u,y+.473,z,.044,.95,.044,iron)
     p(u,y+.93,z,.368,.069,.067,silver,-k*.468)
    }
   }
  }
  for(let j=0;j<8;j++)p(x0-2.27+j*.65,1.79,3.054,.051,.95,.048,iron)
  p(x0,2.254,3.054,4.95,.073,.082,silver)
  sill(p,x0,4.24,5.53,1.06,grey)
  plaque(p,l,x0,3.864,3.79,.439,'IdolFace',grey,white,.796)
  p(52,1.84,.097,4.32,3.73,.236,white)
  pane(p,52,3.19,2.89,.206,white,.36,true)
  p(52,3.37,.361,4.12,.724,.41,'#f2f1e9')
  for(const k of [-1,1])p(50.64+k*.116,3.37,.606,.163,.38,.079,'#46834d',k*.63)
  for(const x of [10.21,20.2,30.19,40.18,50.17]){
   for(let j=0;j<7;j++){
    const y=5.994+j*2.747
    sill(p,x,y,3.69,1.252,white)
    ribs(p,x,y+.571,3.57,.99,white)
    if(x===30.19&&[1,2,5].includes(j)){
     frame(p,x,y+1.26,.197,2.31,2.23,3,cream)
     grate(p,x,y,3.51,1.04,1.235,white)
    }else frame(p,x,y+1.893,1.085,3.46,1.53,4,white)
    if(x===50.17&&j!==3){
     ac(p,x-3.42,y+1.07)
     ac(p,x-2.47,y+1.07)
    }
   }
  }
  sill(p,L/2,H-.13,L,.437,cream)
 })
}


// Детская поликлиника, проезд Берёзовой Рощи, 2. The street wall follows
// the curved footprint. Each run uses its own tangent and the same sill levels.
function clinic({span,box}:Tools){
 const id='w85370939',cream='#e2d8be',composite='#b7bdc1',seam='#818991',graphite='#34393e',trim='#656e74'
 // Keep all courses on one datum. The extended plinth absorbs the 80 cm grade change.
 const base=4.02
 function panels(p:Put,L:number,H:number,n:number){
  const pitch=(H-base)/6,upper=H-pitch
  p(L/2,base*.5-.28,.079,L+.014,base+.56,.181,cream)
  p(L/2,.046,.143,L,.87,.181,'#949188')
  p(L/2,(base+upper)/2,.069,L+.012,upper-base,.158,composite)
  p(L/2,upper+pitch/2,.236,L+.07,pitch,.544,'#c4c8c9')
  p(L/2,upper-.075,.31,L+.061,.145,.68,trim)
  for(let j=0;j<=n*3;j++){
   const x=L*j/(n*3)
   p(x,(base+upper)/2,.159,.021,upper-base,.028,seam)
   p(x,upper+pitch/2,.517,.021,pitch,.029,seam)
  }
  for(let j=0;j<18;j++){
   const top=j>=15
   p(L/2,base+j*pitch/3,top?.526:.17,L+.025,.023,.035,seam)
  }
  p(L/2,H-.065,.267,L+.078,.138,.631,trim)
  p(L/2,base,.197,L+.047,.13,.417,silver)
  for(let j=0;j<n*2;j++){
   const x=(j+.5)*L/(2*n)
   p(x,upper-.393,.215,.229,.228,.098,trim)
   p(x,upper-.393,.276,.155,.151,.055,graphite)
  }
 }
 function paired(p:Put,x:number,y:number,d:number){
  p(x,y,d,1.96,1.97,.221,trim)
  p(x,y,d+.082,1.746,1.737,.126,'glass')
  p(x,y,d+.178,.076,1.756,.072,graphite)
  for(const s of [-1,1]){
   p(x+s*.901,y,d+.147,.077,1.868,.128,graphite)
   p(x,y+s*.91,d+.147,1.909,.082,.133,graphite)
  }
  p(x,y-.954,d+.2,2.002,.06,.31,silver)
 }
 function tall(p:Put,x:number,w:number){
  p(x,1.978,.248,w,3.43,.213,trim)
  p(x,2.824,.348,w-.129,1.576,.08,graphite)
  p(x,1.162,.348,w-.129,1.611,.13,'glass')
  p(x,1.162,.446,.062,1.628,.064,graphite)
  p(x,1.992,.446,w-.092,.073,.061,graphite)
  p(x,.297,.313,w+.15,.1,.47,trim)
 }
 function vertical(p:Put,u:number,w:number,H:number){
  p(u,(H+base)/2,.263,w,H-base,.231,graphite)
  for(let k=0;k<6;k++){
   const pitch=(H-base)/6,d=k===5?.623:.419,y=base+(k+.5)*pitch
   p(u,y,d,w-.15,pitch-.117,.127,'glass')
   p(u,y,d+.086,.06,pitch,.079,graphite)
   for(const t of [-1,1])p(u+t*(w-.082)/2,y,d+.06,.079,pitch,.105,graphite)
   p(u,y-pitch/2,d+.083,w,.104,.122,graphite)
  }
 }
 // Eight window pairs between the first two glazed joints.
 for(const [edge,n] of [[35,2],[34,2],[33,2],[32,2],[31,3],[30,3],[29,3],[28,3],[27,6]] as const){
  span(id,edge,edge-1,(L,H,p)=>{
   panels(p,L,H,n)
   const w=L/n
   for(let i=0;i<n;i++){
    const x=(i+.5)*w
    for(let j=0;j<6;j++)paired(p,x,base+(j+.49)*(H-base)/6,j===5?.603:.248)
    if(edge!==28||i===0)tall(p,x,Math.min(w-.57,2.24))
   }
   if(edge===31)vertical(p,.364,.664,H)
   if(edge===29)vertical(p,2*w,1.07,H)
   if(edge===27){
    vertical(p,4*w,1.08,H)
    for(const u of [w*3,w*5]){
     p(u,3.704,.728,w*1.73,.162,1.527,trim)
     p(u,3.748,1.513,w*1.76,.105,.104,silver)
    }
   }
   if(edge!==28)return
   const x=7.136
   // Recessed double door and two side lights under the projecting canopy.
   p(x,1.945,.294,6.14,3.784,.271,graphite)
   for(const k of [-1,1]){
    pane(p,x+k*2.079,1.706,3.455,.09,trim,.471)
    pane(p,x+k*.56,1.028,2.783,.09,trim,.534)
    p(x+k*.148,1.213,.707,.054,.739,.056,silver)
   }
   p(x,3.116,.526,2.247,.535,.139,'glass')
   p(x,3.704,1.839,6.502,.331,3.69,cream)
   p(x,3.849,3.721,6.574,.649,.227,graphite)
   p(x,4.173,3.705,6.644,.061,.43,trim)
   for(const s of [-1,1]){
    p(x+3.171*s,3.854,1.882,.183,.634,3.748,graphite)
    p(x+2.783*s,1.789,3.068,.432,3.659,.519,cream)
    p(x+2.783*s,.251,3.068,.56,.526,.617,'#918d85')
    p(x+2.783*s,3.411,3.068,.582,.261,.686,cream)
    p(x+s*1.641,3.518,2.643,.779,.068,.346,'#fff1d5')
   }
  })
 }
 // On the return the sloping edge rises from the eighth metre to the
 // twelfth. Narrow pane strips meet the diagonal mullion without a stair gap.
 span(id,25,24,(L,H,p)=>{
  const left=7.977,right=12.095,b=4.061,top=H-.76,dh=top-b,dx=right-left
  const edge='#24282d',pale='#d9dcda'
  p(L/2,H/2-.28,.09,L,H+.56,.216,pale)
  for(let i=1;i<14;i++)p(i*L/14,H*.5,.206,.026,H,.028,'#abb2b3')
  for(let j=1;j<18;j++)p(L/2,j*H/18,.214,L,.025,.028,'#abb2b3')
  for(let j=0;j<37;j++){
   const x=left+(j+.5)*dx/37,h=(j+.5)*dh/37
   p(x,b+h*.5,.301,dx/36.75,h,.154,'glass')
  }
  p((right+L)/2,b+dh/2,.301,L-right,dh,.154,'glass')
  const slope=Math.atan2(dh,dx)
  for(let j=0;j<3;j++)p((right+left)/2-j*.341,b+dh*.5,.439,.175+Math.hypot(dx,dh),j?.365:.182,.189,j?pale:edge,slope)
  for(let i=1;i<=8;i++){
   const x=left+(L-left)*i/8,h=dh*Math.min(1,(x-left)/dx)
   p(x,b+h/2,.414,.094,h,.114,edge)
  }
  for(let j=0;j<=12;j++){
   const x=left+j*dx/12
   p((x+L)/2,b+j*dh/12,.427,L-x,.094,.15,edge)
  }
  for(let j=0;j<5;j++)tall(p,(j+.5)*L/5,2.245)
  for(const u of [8.91,15.16]){
   p(u,3.793,.712,5.86,.206,1.52,trim)
   p(u,3.864,1.467,5.9,.072,.127,silver)
  }
  p(L/2,H-.115,.188,L,.218,.611,trim)
 })
 // The fence follows the footway. Separate spans leave a passage opposite the entrance.
 const rails=[[3422.72,-1369.82],[3425.98,-1354.51],[3430.26,-1340.82],[3439.98,-1319.91],
  [3445.91,-1309.86],[3448.64,-1305.53],[3451.13,-1301.51],[3457.4,-1294.43],
  [3467.51,-1283.13],[3478.13,-1275.01]]
 const dark='#282b2c'
 for(let i=1;i<rails.length;i++){
  if(i===6)continue
  const [x,z]=rails[i-1],[x2,z2]=rails[i],dx=x2-x,dz=z2-z
  const L=Math.hypot(dx,dz),a=-Math.atan2(dz,dx),n=Math.ceil(L/2.51)
  for(let j=0;j<n;j++){
   const t=(j+.5)/n,u=x+dx*t,v=z+dz*t
   for(const y of [.28,1.636])box(u,v,y,L/n+.023,.047,.053,a,dark)
   box(x+dx*j/n,z+dz*j/n,.94,.091,1.94,.091,a,dark)
   for(let k=1;k<13;k++){
    const f=(j+k/13)/n
    box(x+dx*f,z+dz*f,.934,.026,1.78,.031,a,dark)
   }
  }
  if(i===5||i===rails.length-1)box(x2,z2,.94,.091,1.94,.091,a,dark)
 }
}

export const zorge:Street={
 facades:{
  w85370939:{style:'hospital',colors:['#b7bdc1']},
  w46946856:{style:'brick',colors:['#d3bf9f']},
  w46946825:{style:'service',colors:['#ededeb']},
  w46946824:{style:'service',colors:['#e7e8e5']},
  w24968405:{style:'brick',colors:['#d8c397']},
  r15741527:{style:'facade',colors:['#b25b39','#4c4f54']},
  w28046126:{style:'brick',colors:['#d8c6a6']},
  w28045667:{style:'panel',colors:['#e2d6c2']}
 },
 paving:[
  ['w85370939',28,27,4.81,9.52,0,18.16,'paving_stones'],
  ['w85370939',28,27,3.9,10.4,0,4.66,'concrete'],
  ['w46946856',2,1,0,47.23,0,4.2,'concrete'],
  ['w46946825',8,7,-1.47,12.24,0,6.76,'paving_stones'],
  ['w46946824',8,5,0,34.18,0,3.74,'concrete'],
  ['w24968405',2,7,27.33,33.08,0,8.15,'asphalt'],
  ['w24968405',2,7,41.65,44.92,0,8.15,'concrete'],
  ['r15741527',0,4,40,79.71,0,5.11,'asphalt'],
  ['w28045667',2,1,32.4,54,0,4.4,'paving_stones']
 ],
 trees:[
  [3427.39,-1359.43,10.82,3.14],[3429.44,-1351.67,9.51,2.94],[3431.51,-1344.92,11.68,3.67],[3434.79,-1336.74,10.46,3.23],
  [2460,-2412.4,10.73,3.64],[2465.2,-2417.5,12.13,3.85],[2484.9,-2427.2,10.28,3.13],[2489.3,-2429.7,12.66,4.03],
  [2740.7,-1445.2,10.18,3.78],[2738.7,-1450.9,12.17,4.23],[2737,-1458.7,13.23,4.25],[2734.3,-1466.3,11.13,3.68],[2731.3,-1474.8,11.27,3.28],
  [2793.5,-1442.1,13.12,3.92],[2789.6,-1448.3,12.53,3.87],[2786.2,-1462.9,12.84,3.73],[2782.2,-1476.3,11.18,3.79],
  [2942,-583.7,7.8,2.13],[2945.1,-583.6,7.26,2.06],[2953.1,-584.8,8.12,2.46],[2961.1,-586.1,8.53,2.64],[2964.9,-587.2,7.48,2.16],[2970,-587.6,8.28,2.48],[2974.8,-589,8.19,2.28],
  [2957.5,-949.8,11.89,3.88],[2972.1,-953.2,10.27,3.19],[3021.9,-536.7,12.34,3.81],[3036.48,-515.8,9.25,2.96]
 ],
 detail(tools){clinic(tools);const {span}=tools;shop32(span);showrooms(span);courtyard(span);workspaces(span);homes(span)}
}
