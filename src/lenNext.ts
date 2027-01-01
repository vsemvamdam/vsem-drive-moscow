import type {Street} from './street-kit.ts'
type Span=Parameters<NonNullable<Street['detail']>>[0]['span']
type Row=Parameters<Span>[3]
type Put=Parameters<Row>[2]
type Label=Parameters<Row>[3]
const chalk='#f4efe4', stone='#d6c1a0', grey='#a5a6a3', iron='#393a3d', bronze='#665347',
 wood='#69372b', red='#a82331', blue='#164a86', ochre='#d2ad61'

function pane(p:Put,u:number,y:number,w:number,h:number,n=2,c=chalk,d=.16){
 p(u,y,d,w,h,.096,'glass')
 for(let i=0;i<=n;i++)p(u-w/2+w*i/n,y,d+.07,.075,h,.08,c)
 for(const v of [-.5,.24,.5])p(u,y+h*v,d+.07,w+.08,.08,.08,c)
}
function board(p:Put,l:Label,u:number,y:number,w:number,h:number,name:string,bg:string,fg=chalk,d=.34){
 p(u,y,d,w,h,.17,bg)
 l(u,y,d+.092,w-.03,h-.02,name,bg,fg)
}
function base(p:Put,u:number,w:number,h:number,body:string,foot:string,plinth=.55){
 p(u,h*.5,.044,w,h,.11,body)
 p(u,plinth*.5,.12,w,plinth,.12,foot)
 p(u,h,.17,w,.17,.32,foot)
}
function entry(p:Put,u:number,finish=iron,rise=.45,w=1.85){
 pane(p,u,1.19+rise,w,2.38,2,finish,.25)
 for(const side of [-1,1]){
  p(u+side*w*.25,rise+.18,.32,w*.48,.36,.08,finish)
  p(u+side*.14,rise+1.16,.41,.048,.55,.08,grey)
 }
 if(!rise)return
 for(let i=0;i<3;i++)p(u,rise*(i+.5)/3,1-i*.18,w+.8,rise/3,2-i*.36,finish)
 for(const s of [-1,1]){
  for(let i=0;i<3;i++)p(u+s*(w/2+.33),rise+.32,.43+.65*i,.05,.99,.05,grey)
  p(u+s*(w/2+.33),rise+.82,1.08,.06,.06,1.41,grey)
 }
}
function arc(p:Put,u:number,y:number,r:number,h:number,col:string,d=.26){
 for(let i=0;i<14;i++){
  const a=Math.PI*(i+.5)/14
  p(u+r*Math.cos(a),y+h*Math.sin(a),d,Math.hypot(r*Math.sin(a),h*Math.cos(a))*.24,.22,.23,col,Math.atan2(-h*Math.cos(a),r*Math.sin(a)))
 }
}
function cooler(p:Put,u:number,y:number){
 p(u,y,.33,.85,.61,.56,'#ccc9bf')
 p(u-.08,y,.63,.47,.45,.05,'#64686a')
 for(let j=-1;j<=1;j++)p(u-.08,y+j*.13,.67,.48,.032,.04,grey)
}
function balconies(p:Put,x:number[],h:number,bottom:number,step:number,c:string,enclosed=true){
 x.forEach((u,i)=>{
  for(let y=bottom,j=0;y<h-step*.7;y+=step,j++){
   p(u,y,.56,3.16,.17,1.14,c)
   const wall=(i+j)%4===0?grey:c
   if(enclosed){
    p(u,y+.56,1.06,3.12,1.05,.12,wall)
    for(const s of [-1,1])p(u+s*1.51,y+.56,.55,.13,1.06,1.08,wall)
    if((j+2*i)%3!==1)pane(p,u,y+.52+step*.49,3,step-1.16,4,wall,1.04)
   }else{
    for(let k=-5;k<=5;k++)p(u+k*.28,y+.53,1.04,.1,.96,.13,c)
    for(const s of [-1,1])p(u+s*1.46,y+1,.55,.11,.1,1.08,c)
   }
   p(u,y+1,1.05,3.16,.13,.2,c)
  }
 })
}
function shopfront(p:Put,l:Label,u:number,w:number,title:string,bg:string,fg=chalk){
 pane(p,u,1.72,w-.14,2.85,Math.max(2,Math.round(w/1.41)),iron,.21)
 board(p,l,u,3.66,w-.02,.97,title,bg,fg,.41)
}

export const lenNext:Street={
 facades:{
  w392066724:{style:'ivory',colors:['#daaf8d']},
  r8095654:{style:'ivory',colors:['#f9e5b8']},
  w88416307:{style:'ivory',colors:['#d1b799']},
  w130980305:{style:'ivory',colors:['#d1b799']},
  w295024575:{style:'ivory',colors:['#e9cc84']},
  w35013931:{style:'ivory',colors:['#b09a85']},
  w35024434:{style:'ivory',colors:['#dfc6a4']},
  r7896706:{style:'russet',colors:['#d0ad84']},
  r7932074:{style:'hospital',colors:['#d4a486']},
  r7932081:{style:'hospital',colors:['#c78b65']},
  r7896779:{style:'ivory',colors:['#dca86e']},
  r3432404:{style:'russet',colors:['#c7a17a']},
  w27744811:{style:'russet',colors:['#c99563']},
  w35024813:{style:'russet',colors:['#bd9770']},
  w26232982:{style:'ivory',colors:['#e6d3b1']},
  w26232977:{style:'ivory',colors:['#e2cca5']},
  w35025074:{style:'hospital',colors:['#d9c6a9']},
  w35025075:{style:'russet',colors:['#d19558']},
  w26233013:{style:'ivory',colors:['#ebd18b']},
  w27744810:{style:'russet',colors:['#e1d3b5']},
  w27744809:{style:'russet',colors:['#ded3c2']},
  w35024809:{style:'russet',colors:['#d6b793']},
  w35024810:{style:'russet',colors:['#dec098']},
  w35024814:{style:'russet',colors:['#d3ac94']},
  r8283106:{style:'ivory',colors:['#bdcbc0']},
  w35024508:{style:'ivory',colors:['#dbd2bc']},
 },
 estimatedRetail:{w392066724:[8],w130980305:[8],w26232982:[2,11],w26233013:[2],w27744809:[1],r8283106:[13,16,17],w35024508:[2]},
 trees:[
  [3069,-3469,11,4],[3047,-3479,12,4],
  [3366,-3332,11,4.1],[3372,-3328,12,4],[3350,-3335,14,4],[3382,-3325,8,3.8],
  [3408,-3306,12,4.2],[3410,-3297,12,4.6],[3415,-3293,14,4.5],[3399,-3291,13,5],
  [3681,-3195,11,4.4],[3696,-3189,8,3.5],[3704,-3190,12,4.5],
  [4212,-2904,5,1.7],[4207,-2912,5,1.7],[4198,-2918,4.8,1.8],
  [4268,-2878,7,2.6],[4339.78,-2794.04,15,5],[4350.29,-2793.46,15,5],[4353,-2790,16,5.7],[4359,-2787,14,5],[4366,-2780,13,5.3],
  [4899,-2514,13,4.2],[4647,-2710,4,1.15],[4555,-2799,10,3.8],
  [4269.21,-2732.9,14,5],[4279.48,-2737.39,12,4.5],[4288.55,-2749.59,15,5.7],[4286,-2760,12,4],[4292,-2766,13,4],
  [4209,-2782,11,3.7],[4219,-2792,8,3.3],[4186.96,-2731.78,13,5],[4196.2,-2750.08,12,4],[4203,-2738,14,4],
  [4157.97,-2715.84,12,5],[4152.89,-2709.46,13,4.5],[4170.86,-2722.19,14,4.6],[4298.28,-2681.3,8,3.2],[4309.29,-2688.46,6,2.9],[4309.75,-2699.3,10,4],
  [3725,-3046,15,4.2],[3731,-3044,14,4.5],[3707,-3049,13,4.7],[3698,-3054,15,4],
  [3601,-3029,14,5.2],[3606,-3021,13,5],[3609,-3012,14,5.6],[3610,-3034,15,4.6],[3596,-3018,9,4],
 ],
 detail({span}){
  // Сокол
  span('w392066724',7,6,(_,__,p,l)=>{
   const brick='#945841'
   base(p,35,32,4.8,brick,'#604f48')
   for(let j=0;j<7;j++)p(35,.72+j*.59,.11,32,.04,.042,'#693c32')
   for(const u of [21,24.2,27.4,30.6,39.7,42.7,49.2])pane(p,u,2.22,1.89,2.62)
   entry(p,34,wood,.34,2.7)
   arc(p,34,2.7,1.68,1.06,stone)
   entry(p,37.45,chalk,.2)
   board(p,l,37.57,3.39,3,.68,'ЦВЕТЫ',brick,red)
   entry(p,45.62,chalk,.31)
   p(45.62,.32,1.26,2.52,.06,.13,'#f5d333')
   board(p,l,43.52,3.73,6.77,.79,'АПТЕКА   РИГЛА',chalk,'#298954')
   board(p,l,39.74,3.73,.73,.79,'24',chalk,red)
   p(34,4.26,.31,5.1,.089,.095,ochre)
   for(const u of [31.5,36.5])p(u,3.45,.31,.095,1.65,.095,ochre)
   for(const u of [22.5,28.8,47.23])cooler(p,u,3.78)
   p(47.95,7,.22,.15,14,.17,grey)
  },true)
  span('r8095654',15,7,(L,H,p,l)=>{
   p(L/2,H-.84,.1,L,1.67,.51,'#ead9b5')
   p(L/2,H-1.68,.22,L,.18,.73,stone)
   for(const u of [1.1,6,10.54,15.05,19.6,L-1]){
    p(u,2.4,.18,.91,4.96,.72,'#f4dfb8')
    p(u,.28,.28,1.05,.56,.77,iron)
   }
   for(const u of [3.5,L-3.5]){
    pane(p,u,2.38,3.91,4.5,4,wood,.18)
    for(const s of [-1,1])entry(p,u+s*.87,wood,0,1.58)
   }
   board(p,l,L/2,H+.36,1.17,.82,'М',chalk,red)
  })
  span('w88416307-p2',5,2,(_,__,p)=>{
   for(const u of [-2.86,7,16.84]){
    const r=u===7?4.27:3.09
    arc(p,u,4.7,r,r,'#dbc7a7',.56)
    for(const s of [-1,1])p(u+s*r,2.35,.56,.44,4.73,.53,'#e3cfaf')
    arc(p,u,18.78,3.42,2.87,stone,.51)
    for(const s of [-1,1])p(u+3.42*s,14.77,.48,.44,8,.46,stone)
   }
   p(7,10.03,.45,34,.4,.76,stone)
   balconies(p,[-2.86,7,16.84],31,23.8,3,stone,false)
  })
  span('w130980305',10,7,(L,H,p)=>{
   for(const u of [28.6,34.6,48.1,54.1]){
    p(u,15.83,.71,3.78,15.1,1.51,'#c6aa8e')
    for(let j=0;j<5;j++){
     pane(p,u,9.82+3*j,2.53,1.84,3,stone,1.52)
     p(u,8.41+3*j,1.36,4.18,.22,.63,stone)
    }
   }
   p(L/2,7.4,.27,L,.28,.61,stone)
   balconies(p,[23,39.45,58.7],H,8.43,3,stone,false)
  })
  span('w295024575',6,2,(L,H,p,l)=>{
   base(p,L/2,L,3.5,'#e0c484','#665958')
   for(let i=0;i<15;i++)pane(p,1.9+i*3.74,1.78,1.71,1.62,2,bronze)
   p(34.3,1.77,.33,3.73,3.55,.16,'#252523')
   for(const u of [25,41]){
    balconies(p,[u],H,13.74,3.18,chalk,false)
    for(const s of [-1,1])p(u+s*.88,16.61,.45,2,.21,.98,chalk,-s*.24)
   }
   for(const y of [12.92,19.53])p(L/2,y,.22,L,.31,.48,chalk)
   entry(p,42.85,bronze,.61)
   board(p,l,42.85,3.34,4.48,.66,'ВТБ',blue)
   for(const u of [5,20,48])cooler(p,u,8.55)
  },true)
  span('w35013931',1,12,(L,H,p)=>{
   p(L/2,H-.41,.24,L,.38,.59,stone)
   p(L/2,H+.8,.1,L,.19,.33,bronze)
   for(let i=0;i<=10;i++)p(i*L/10,H+.38,.1,.33,.91,.52,stone)
   balconies(p,[4.65,11.35,19.23,26.1],H,15.61,3.28,bronze,false)
  })
  span('w35024434',12,10,(L,H,p,l)=>{
   base(p,8,35.1,7.34,'#cfa78e','#705453')
   for(let i=0;i<11;i++)p(8,.85+i*.62,.119,35,.045,.06,'#795b4e')
   for(let i=0;i<10;i++)pane(p,-7.8+i*3.49,2.71,1.9,3.58,2,bronze)
   entry(p,8,bronze,.82,2.4)
   for(const y of [5.1,7.5,17.93])p(8,y,.26,35.7,.25,.59,stone)
   balconies(p,[-5.3,4.5,L-4.5,20.92],H-2.5,7.69,3.58,stone,false)
   board(p,l,23.06,4.93,3,.49,'ЛЕНИНГРАДСКИЙ  59',blue)
   for(let i=0;i<8;i++)p(15.5+i*1.4,.86,7,1.33,.78,1.23,'#485c2d')
  },true)

  // Корпуса Финансового университета
  span('r7932096',23,22,(L,_,p)=>{
   const clay='#b38a62',sill='#6d5242'
   p(L/2,6.86,.079,L,13.56,.19,'#c9a679')
   p(L/2,13.58,.18,L,.23,.48,sill)
   for(let i=0;i<7;i++)for(const s of [-1,1]){
    const u=(i+.5)*L/7+s*.97
    for(let j=0;j<3;j++){
     const y=2.67+3.53*j
     pane(p,u,y,1.41,1.72,1,sill,.25)
     p(u,y-.99,.34,1.59,.26,.38,sill)
    }
    arc(p,u,10.86,.84,.88,sill,.29)
    p(u,11.18,.22,1.27,.49,.1,clay)
    p(u,11.22,.34,.36,.39,.12,sill)
   }
   p(L/2,.8,3.45,L,1.11,.9,'#435933')
  },true)
  span('r7932071',3,2,(L,H,p)=>{
   for(const u of [L*.28,L*.72]){
    p(u,H/2,.072,2.39,H,.144,'#343740')
    for(let y=4.7;y<H;y+=3.25){
     pane(p,u,y,2.19,2.22,2,iron,.2)
     p(u,y-.81,.32,2.14,.47,.085,'#416c71')
    }
   }
   for(const y of [8.53,14.99,21.45,27.91])p(L/2,y,.22,L,.41,.44,chalk)
  })
  span('r7932073',1,0,(L,_,p,l)=>{
   pane(p,L/2,1.49,L-.21,2.89,18,iron)
   entry(p,4,iron,0)
   board(p,l,L/2,3.11,L,.96,'СТУДЕНЧЕСКИЙ  ОФИС  ФИНАНСОВОГО  УНИВЕРСИТЕТА','#187da4')
  },true)
  span('r7932080',7,6,(L,_,p,l)=>{
   base(p,L/2,L,4.53,'#c78b65','#56535a',.97)
   for(let i=0;i<7;i++)pane(p,(i+.5)*L/7,2.32,L/7-1.69,2.74,4,iron)
   board(p,l,10.4,7.49,29,.96,'Ф И Н А Н С О В Ы Й       У Н И В Е Р С И Т Е Т','#c18863',chalk)
   entry(p,L-3.5,iron,0,2.4)
   p(L-3.5,3.81,.8,5.7,.31,1.72,iron)
  },true)
  span('r7932079',1,0,(L,_,p,l)=>{
   base(p,L/2,L,4.53,'#c78b65','#56535a',.97)
   for(let i=0;i<4;i++)pane(p,(i+.5)*L/4,2.33,L/4-1.55,2.72,4,iron)
   entry(p,10.6,iron,0,3.21)
   board(p,l,10.6,3.98,6.72,.7,'ПРИЁМНАЯ КОМИССИЯ','#33889c')
   pane(p,L/2,12.86,L-.44,6.54,22,iron)
   for(let i=0;i<3;i++)for(const y of [9.8,13])p(L/2,y+.25*i,.32,L,.11,.19,grey)
  },true)
  span('r7932082',16,15,(L,H,p,l)=>{
   base(p,L/2,L,H-.3,'#d59b61','#664f49',1.41)
   for(let i=0;i<5;i++)for(let j=0;j<5;j++)
    pane(p,L/2+(i-2)*3.81,2.87+j*2.92,1.78,1.89,2,iron)
   for(let i=0;i<=5;i++){
    const u=L/2+(i-2.5)*3.81
    for(const [floor,top] of [[1.45,9.94],[10.21,15.78]]){
     p(u,(floor+top)/2,.38,1.15,top-floor,.89,stone)
     for(const s of [-1,1])p(u+s*.58,(floor+top)/2,.32,.34,top-floor,.48,'#c7b294')
     p(u,top-.34,.48,1.42,.28,1.04,'#decca9')
     p(u,top-.11,.47,1.63,.19,1.12,stone)
    }
   }
   for(const u of [6.2,L-6.2]){
    p(u,H/2,.19,8.37,H,.19,'#e2d2b4')
    for(const s of [-1,1])p(u+s*2.61,H/2,.49,1.27,H,.66,stone)
    for(let j=0;j<5;j++){
     pane(p,u,2.84+j*2.92,2.43,1.98,2,iron,.32)
     for(let i=-1;i<=1;i++)p(u+i*.8,4.21+j*2.92,.34,.66,.56,.16,'#cabda9')
    }
    for(const y of [9.15,14.86])arc(p,u,y,1.51,1.04,stone,.47)
   }
   for(const y of [10.03,15.98])p(L/2,y,.61,L,.34,1.22,'#e2d2b4')
   board(p,l,2.41,4.17,3.62,.45,'ЛЕНИНГРАДСКИЙ  49/2',blue)
  },true)

  // Торговые ряды у дублёра
  span('r3432404-p1',4,3,(_,__,p,l)=>{
   base(p,33.4,57,5.33,'#c1bcaf','#825c53',1.14)
   const signs:[string,string][]=[
    ['ПИВОТЕКА 465',chalk],['LAO LEE','#ed7b85'],['ТВОЙ МАНИКЮР','#db7185'],
    ['ВИНЛАБ','#944077'],['КИБЕР КЛУБ  ACE',chalk],['УНИВЕРСАМ',red],['ВЕРНЫЙ',red],
   ]
   signs.forEach(([title,col],i)=>{
    const u=10.2+i*5.41
    for(const s of [-1,1]){
     const x=u+s*.91
     pane(p,x,2.93,1.41,2.96,1,iron)
     pane(p,x,.62,1,.73,1,iron)
     for(let j=0;j<3;j++)pane(p,x,7.4+3.25*j,1.31,1.93,2,bronze)
    }
    p(u-2.66,9.65,.19,.28,8.65,.37,'#b9986e')
    board(p,l,u,5.69,4.64,.68,title,'#9a8064',col)
   })
   for(const u of [20.99,26.43,48.04])entry(p,u,iron,.51,1.62)
   for(const x of [51,53.3,55.7,58,60.4])pane(p,x,2.92,1.46,2.92,1,iron)
   p(26.43,5.37,.38,4.64,.15,.15,'#969c42')
  },true)
  span('w27744811',4,3,(L,H,p,l)=>{
   base(p,L/2,L,3.51,'#d7b566','#624c40')
   for(let i=0;i<18;i++)pane(p,(i+.5)*L/18,2.21,1.58,1.64,2,i%3===0?iron:chalk)
   balconies(p,[7.4,17.51,25.1,32.2,42.66,49.31,58.04,65.1],H,3.57,2.88,'#c5c6c3')
   for(const u of [22.32,28.66,34.02,44.8,53.3])cooler(p,u,4.39)
   const shops:[number,string,string][]=[
    [15.1,'Hookah Time Shop',iron],[32.35,'CHOP × CHOP',iron],
    [42.65,'ХЕЛИКС','#368543'],[49.34,'INVITRO','#38777e'],
   ]
   for(const [u,name,col] of shops){
    entry(p,u,name==='ХЕЛИКС'?'#367943':iron,.59)
    board(p,l,u,3.23,3.23,.45,name,col)
   }
   p(36.43,1.04,2.17,.67,2.08,.69,chalk)
   for(let j=0;j<5;j++)p(36.43,.32+.365*j,2.54,.77,.18,.04,j%2?blue:red,.55)
   p(21.02,.27,1.58,11.5,.39,2.83,iron)
  },true)
  span('w35024813',0,11,(L,H,p)=>{
   p(L/2,H-.48,.15,L,.31,.29,'#ae896d')
   for(const u of [1.51,L-1.52])pane(p,u,H-2.14,1.47,1.79,2,bronze)
  })
  span('w26232982',0,12,(L,H,p,l)=>{
   // Зелёная сетка строительных лесов в кадре 2025 года.
   for(let i=0;i<17;i++){
    const u=(i+.5)*L/17
    p(u,H/2+1.29,1.04,L/17+.02,H-2.54,.135,['#465c5b','#526a67','#596f6c','#536560'][i%4])
    p(i*L/17,H/2,.87,.086,H,.095,grey)
    p(u-.89,H/2+1.29,1.16,.097,H-2.57,.11,'#384f4c')
    p(u,1.38,.21,L/17-.17,2.54,.085,'glass')
   }
   for(let i=0;i<7;i++)p(L/2,2.65+i*2.55,.88,L,.1,.12,grey)
   board(p,l,46.5,3.66,2.36,1.17,'ВИНОТЕКА',red, chalk,1.26)
   board(p,l,51.45,3.72,5.23,.62,'ВИНОГРАД НЕ ВИНОВАТ',red,chalk,1.26)
   entry(p,47.26,bronze,.06)
  },true)
  span('w26232977',6,5,(L,H,p,l)=>{
   base(p,L/2,L,4.19,'#d4bf9e','#7d6951',.27)
   for(const [u,w,t] of [[15.42,5.56,'BIANCA'],[20.32,4.24,'ЦВЕТЫ'],[25.43,5.98,'ДОМ ТЕКСТИЛЯ'],
    [34.45,9.22,'Togas'],[40.95,3.75,'ВИНОТЕКА'],[46.93,8.21,'SimpleWine']] as const){
    shopfront(p,l,u,w,t,'#83735f',t==='SimpleWine'?'#8a2837':chalk)
   }
   for(const u of [26.6,35.8,41.36])entry(p,u,iron,0)
   balconies(p,[14.71,18.22,32.6,36.07,46.54,50.01],H,4.31,3.14,'#e6d5b3')
   for(const u of [24.33,41.25])for(let y=6;y<14;y+=3.14){
    p(u,y,.16,1.44,1.37,.3,'#c0a983')
    p(u,y,.33,1.21,1.16,.13,'#e4d4b6')
   }
   for(const u of [28.73,38.19,43.31])cooler(p,u,7.56)
  },true)
  span('w35025074',3,2,(_,__,p,l)=>{
   base(p,54,64,8.58,'#ab6451','#5c5554',.77)
   for(let i=0;i<5;i++){
    const x=30.72+12.4*i
    pane(p,x,2.07,10.81,2.48,6,bronze)
    pane(p,x,5.91,10.81,2.04,6,bronze)
    arc(p,x,6.49,5.46,.97,'#703e32',.39)
    for(let j=0;j<12;j++){
     const offset=(j-5.5)*.9
     const h=.58+.41*(1-(offset/5.4)**2)
     p(x+offset,6.47+h/2,.29,.88,h,.055,j%4===1?'#793e4b':'#634e42')
    }
    p(x-5.95,2.27,.19,.84,3.21,.34,'#b3725a')
    p(x,9.62,.85,7.7,2.17,1.77,'#d9c3a1')
    pane(p,x,9.59,5.6,.84,4,chalk,1.82)
    for(let k=0;k<3;k++)cooler(p,x-3.89+3.88*k,11.39+k%2*2.04)
   }
   p(53.19,4.11,.35,48.8,1.53,.42,chalk)
   const signs:[number,number,string,string][]=[
    [31.6,3.6,'ВАЙ ТАЙ','#923952'],[36.32,5.8,'МЕДСИ  КЛИНИКА','#0c9298'],
    [41.23,3.92,'NailMaker Bar',iron],[44.8,3.21,'baZar',iron],
    [51.34,5.1,'ОДЕЖДА','#d12058'],[56.8,5.56,'ДИСКОНТ','#d12058'],[62.65,4.39,'ОБУВЬ','#d12058'],
    [66.95,3.2,'baZar',iron],
   ]
   for(const [u,w,name,c] of signs)board(p,l,u,4.08,w,1.05,name,chalk,c,.58)
   for(const u of [31.78,38.83,45,67.12])entry(p,u,bronze,.67)
   for(const x of [31.84,38.78,67.1])for(let j=0;j<4;j++)p(x,.11+j*.17,2.4-j*.37,3.27,.19,.84,'#807365')
  },true)
  span('w35025075',2,1,(L,H,p,l)=>{
   base(p,51.5,48.9,4.51,'#b4825b','#806655')
   for(const [u,w,t,col] of [[35.5,11.2,'АПТЕКА     РИГЛА','#28845a'],[43.4,4.55,'МАГАЗИН ОДЕЖДЫ','#c97316'],[51.69,11.96,'ЛЮДИ ИКС','#e88a0f']] as const)shopfront(p,l,u,w,t,col)
   for(const u of [33.9,45.4,53.76])entry(p,u,grey,.35)
   for(const u of [48,52,55.76])board(p,l,u,1.89,1.37,.79,'SALE',red)
   pane(p,66.89,1.94,18.24,3.14,11,grey)
   for(let i=0;i<30;i++)p(58+i*.61,3.98,.28,.05,1.11,.06,iron)
   balconies(p,[7,17,24.1,36.17,47.9,57.72,70.49],H,4.97,3.07,'#e5ded4')
   for(const x of [41.23,50.7,61.19,67.73])cooler(p,x,7.66)
   p(L/2,4.57,.23,L,.12,.12,ochre)
   board(p,l,L-1.52,5.43,.75,.56,'54/1',blue)
  },true)

  span('w26233013',3,1,(L,_,p,l)=>{
   const yellow='#e7c77a'
   base(p,L/2,L,8.11,yellow,'#955649',.42)
   for(const u of [4,7,10,22.13,25.31,29.06,32.46,36.4,44.61,47.92,51.27]){
    for(const y of [1.94,5.27])pane(p,u,y,1.49,1.98,2,bronze)
   }
   for(const u of [15.51,18.93,40.39]){
    pane(p,u,4.6,2.86,2.67,3,bronze)
    arc(p,u,5.47,1.73,1.46,stone,.49)
    for(const s of [-1,1]){
     p(u+s*1.7,2.85,.54,.38,5.33,.46,stone)
     p(u+s*1.7,5.34,.61,.59,.24,.65,ochre)
    }
    entry(p,u,wood,.62)
   }
   p(7.9,2.96,1.83,11.87,.23,3.81,iron)
   for(const u of [2.23,7.92,13.48])p(u,1.42,3.53,.16,2.85,.17,chalk)
   board(p,l,7.9,3.08,11.8,.66,'КОФЕ БИН       КОФЕЙНЯ       COFFEE BEAN',iron,chalk,3.73)
   board(p,l,35.87,3.43,3.77,.61,'ПОЧТА БАНК',yellow,red)
   board(p,l,40.39,3.22,2.88,.55,'ПОЧТА РОССИИ',blue)
   board(p,l,44.99,3.36,3.64,.61,'WILDBERRIES',yellow,'#941254')
   for(const u of [12.48,28.97,49.82])p(u,8.9,.42,.14,17.8,.16,grey)
   for(const [u,y] of [[5,6.4],[31.21,7.24],[38.21,3.11],[45.4,13.86]])cooler(p,u,y)
   balconies(p,[10.23,21.4,34.19,45.4],18.8,10.55,3.24,stone,false)
  },true)

  // Дворы. Вывески с одних лишь подписей карты не переносятся на стены.
  span('w27744810',3,2,(L,H,p)=>{
   base(p,L/2,L,3.46,'#dbceab','#87382f',.94)
   for(let i=0;i<18;i++){
    const u=18.95+i*3.45
    pane(p,u,2.06,1.94,1.63)
    p(u,.51,.16,1.35,.52,.13,iron)
    for(let k=-2;k<=2;k++)p(u+.23*k,.52,.25,.04,.51,.05,grey)
   }
   entry(p,27.5,wood,.18)
   p(27.5,3.12,1.07,6.15,.32,2.24,grey)
   balconies(p,[11.23,18,25,31.24,42.7,49.52,56.33,64.12,78.5,86.33],H,3.61,2.85,'#cec9bc')
  },true)
  span('w27744809',3,2,(L,H,p)=>{
   base(p,L/2,L,3.28,'#cdbfa4','#6c352a',.58)
   p(43.98,1.66,1.21,6.23,3.36,2.48,'#e1e1dc')
   p(43.98,.19,2.46,6.26,.38,.16,'#763c2d')
   p(43.98,3.45,1.41,6.61,.41,2.95,'#e6dfce')
   for(let j=0;j<20;j++)p(43.98,.47+j*.14,2.46,6.2,.018,.02,'#9e978c')
   for(const u of [44.19,45.89])pane(p,u,1.49,.88,1.26,1,chalk,2.52)
   for(const u of [41.4,46.07]){
    p(u,2.77,2.7,.78,.59,.56,chalk)
    p(u,2.77,3.01,.47,.47,.09,'#96928b')
   }
   for(const u of [36.67,39.39,48.52]){
    pane(p,u,1.74,1.42,2.16,2,iron)
    for(const s of [-1,1])p(u,1.74,.31,.05,2.54,.05,iron,s*.57)
   }
   cooler(p,38.2,2.99)
   p(L/2,3.42,.27,L,.08,.08,ochre)
   balconies(p,[19.45,25.16,40.34,47.77,50.79,63.42,71.25],H,3.64,2.87,'#dcdad4')
   balconies(p,[36.69],H,3.64,2.87,'#85533f')
  },true)
  span('w35024809',2,1,(L,H,p)=>{
   base(p,L/2,L,3.46,'#dfc0a2',wood,.46)
   for(const u of [3.28,6.22,10.07])pane(p,u,2.24,1.69,1.69)
   balconies(p,[4.77,8.07],H,6.25,2.84,'#aa905b')
  },true)
  span('w35024810',1,0,(L,_,p)=>{
   base(p,L/2,L,3.24,'#edd7b3',wood,.41)
   for(let i=0;i<9;i++)p(L/2,i*.34+.44,.11,L,.025,.03,'#b8a686')
   pane(p,5.31,1.78,1.23,1.9,2,grey)
   p(7.35,1.34,.21,1.56,2.68,.32,wood)
   for(let j=0;j<8;j++)p(6.72+.18*j,1.34,.39,.035,2.62,.048,'#4d291e')
   p(7.31,2.93,1.12,3.35,.23,2.3,chalk)
   p(3.78,1.79,.99,2.14,.13,2.04,wood)
   for(const u of [2.82,4.67])p(u,.9,1.93,.12,1.78,.12,wood)
  },true)
  span('w35024814',1,4,(L,H,p)=>{
   base(p,L/2,L,3.25,'#d8b693','#70362a',.92)
   entry(p,50.52,wood,.16)
   p(50.52,2.89,1.05,3.2,.22,2.11,grey)
   balconies(p,[9.67,12.92,23.51,26.8,40.56,43.77],H,3.41,2.87,'#748680')
   balconies(p,[32.59,36.18],H,3.41,2.87,'#dcd7c8')
   cooler(p,45.82,6.68)
  },true)
  span('r8283106',10,9,(L,_,p)=>{
   base(p,L/2,L,3.26,'#e5e1d1','#585853',.42)
   for(let j=0;j<7;j++)p(L/2,.64+j*.39,.12,L,.037,.038,'#a5a399')
   for(const u of [5.24,9.35,13.47,17.57,21.69,25.79]){
    pane(p,u,1.57,1.83,1.86,2,grey)
    arc(p,u,2.41,1.16,.51,chalk)
    for(let k=-3;k<=3;k++)p(u+k*.13,1.57,.33,.038,1.76,.039,grey,-k*.144)
   }
   entry(p,28.83,iron,.07)
   p(28.83,2.94,.92,2.86,.14,1.79,iron)
   arc(p,28.83,2.94,1.42,.49,iron,1.74)
   cooler(p,26.98,3.76)
  },true)
 }
}
