import type {Street} from './street-kit.ts'
import {frame,ac,steps,type Tools,type Put,type Row} from './frontage.ts'

const first='r1680009',second='r1680008-p1',third='r2130640-p1',west='r2130697',curve='r2130703',annex='w85370995'
type Span=Tools['span']
type Label=Parameters<Row>[3]
const ivory='#f5f1e6',iron='#2f3337',aluminium='#9ea3a2',stone='#b5a597'
function sign(p:Put,l:Label,u:number,y:number,w:number,h:number,text:string,bg:string,fg=ivory,d=.44){
 p(u,y,d,w,h,.183,bg)
 l(u,y,d+.102,w-.041,h-.031,text,bg,fg)
}
function entry(p:Put,u:number,w:number,c=iron,n=0,d=.285){
 const lift=n*.155
 frame(p,u,lift+1.208,d,w,2.382,2,c,true)
 for(const j of [-1,1]){
  p(u+j*.14,lift+1.14,d+.18,.042,.745,.067,aluminium)
  p(u+j*w*.25,lift+.153,d+.105,w*.46,.19,.058,c)
 }
 if(n)steps(p,u,w+.63,n,.78)
 else p(u,.069,.43,w+.24,.093,.82,stone)
}
function display(p:Put,u:number,w:number,h:number,c=iron,sill=.33){
 frame(p,u,(h+sill)*.5,.241,w-.13,h-sill,Math.max(2,Math.round(w/1.36)),c,true)
 p(u,sill-.035,.267,w,.108,.42,c)
 p(u,h+.037,.363,w,.118,.56,c)
 p(u,h-.044,.57,w-.18,.045,.098,'#ffe6bf')
}

const ochre='#c89154',cream='#e7dac1',salmon='#ce8c77',rose='#a9867a',slate='#596067',sand='#d4b58c',silver='#cbc9c5'
const violet='#643779',leaf='#198446',ruby='#ad3337'
function curtain(p:Put,L:number,base:number,top:number,n:number,c:string,balcony=false,cap=false){
 const y=(base+top)*.5,H=top-base,dy=H/n,d=balcony?.672:cap?.537:.207
 const cols=Math.max(1,Math.round(L/(balcony?2.27:3.42)))
 // Recessed reflective panes, solid flank walls and the horizontal slabs in front of the glass.
 p(L*.5,y,d,L-.061,H,.081,'glass')
 for(let i=0;i<=cols;i++){
  const x=L*i/cols,w=balcony?.097:cap?.382:Math.min(1.32,L/cols*.39)
  p(x,y,d+.11,w,H,.169,c)
  if(i<cols)p(x+L*.5/cols,y,d+.061,.047,H,.053,balcony?iron:ivory)
 }
 for(const x of [.078,L-.078])p(x,y,d*.5,.153,H,d+.132,c)
 for(let j=0;j<n;j++){
  const h=base+j*dy
  p(L*.5,h+(balcony?.478:.582),d+.129,L+.028,balcony?.97:1.18,.191,c)
  p(L*.5,h+.055,d*.5+.151,L+.088,.131,d+.422,cap?ivory:balcony?cream:c)
  p(L*.5,h+dy-.456,d+.083,L,.048,.067,balcony?iron:ivory)
 }
}
type Palette={floors:number,body:string,loggia:string,base:string,top:string}
const east:Palette={floors:12,body:ochre,loggia:ivory,base:rose,top:ivory}
const middle:Palette={floors:17,body:'#c5c6c3',loggia:sand,base:'#857c73',top:cream}
const north:Palette={floors:18,body:'#c3b5a3',loggia:cream,base:'#66686b',top:'#d2dfea'}
const bend:Palette={floors:18,body:cream,loggia:salmon,base:'#736761',top:ivory}
function tower(span:Span,id:string,a:number,b:number,palette:Palette,balcony=false,conditioners=false){
 const {floors,body,loggia,base,top}=palette
 // The lower and upper portions in the registry are split at passage height.
 // Put both on one datum using the street edge rather than the upper roof outline.
 span(id,a,b,(L,H,p)=>{
  const h=floors*3.18,upper=h-6.36
  curtain(p,L,3.6,9.54,2,base,balcony)
  curtain(p,L,9.54,upper,floors-5,balcony?loggia:body,balcony)
  curtain(p,L,upper,h,2,top,false,true)
  p(L*.5,9.54,.659,L+.19,.21,1.43,ivory)
  p(L*.5,upper,.667,L+.24,.259,1.48,ivory)
  p(L*.5,h-.15,.535,L+.176,.437,1.19,ivory)
  if(palette===east)for(let i=0;i<=L-.2;i+=3.51)p(i+.17,6.461,.472,.185,5.881,.426,ivory)
  if(conditioners){
   const d=balcony?.874:.411
   for(let i=0;i<floors-3;i++){
    const u=(.16+.66*((i+1)%3)/2)*L
    if(i%4!==2)ac(p,u,3.993+i*3.18,d)
   }
  }
 })
}
function plinth(span:Span,id:string,a:number,b:number,c:string,bays=0){
 span(id,a,b,(L,H,p)=>{
  // A short setback keeps the base of the fourth block clear of the access lane.
  const w=id===curve&&a===7?L-.251:L
  p(w*.5,1.676,.028,w,3.756,.157,c)
  p(w*.5,.199,.157,w,.471,.151,iron)
  p(L*.5,3.508,.225,L,.143,.478,silver)
  for(let i=0;i<bays;i++)display(p,L*(i+.5)/bays,L/bays-.286,2.665,iron,.476)
 },true)
}
function front(span:Span,id:string,palette:Palette,segments:number[][]){
 for(const [i,j,balcony,cooling,bays=0] of segments){
  tower(span,id,i,j,palette,!!balcony,!!cooling)
  plinth(span,id,i,j,palette.base,bays)
 }
}

function terminal(span:Span){
 // The curved eastern end follows the polygon instead of a cylinder superimposed on the house.
 for(let i=30;i>=20;i--){
  span(first,i,i-1,(L,H,p)=>{
   p(L*.5,H*.5,.119,L,H,.134,'glass')
   for(let j=0;j<12;j++){
    const y=j*3.18,color=j>=10?ivory:j<3?rose:cream
    p(L*.5,y+.546,.234,L+.057,1.14,.196,color)
    p(L*.5,y+.039,.312,L+.086,.101,.237,ivory)
    p(L*.5,y+2.723,.219,L+.028,.069,.104,iron)
   }
   p(.041,H*.5,.219,.097,H,.186,iron)
   p(L*.5,H-.094,.256,L+.117,.199,.395,ivory)
  })
 }
}
function eastShops(span:Span){
 front(span,first,east,[
  [46,45,0,0,3],[45,44,0,1,3],[43,42,1,0,4],[42,41,1,0,4],
  [40,39,0,1,3],[39,38,0,1,3],[37,36,1,0,4],[36,35,1,0,4],
  [34,33,0,1,3],[33,32,0,1,3],[31,30,1,0,2]
 ])
 terminal(span)
 span(first,43,42,(L,H,p)=>{
  const x=9.8
  entry(p,x,2.28,violet,1,.474)
  p(x,2.883,.918,5.186,.295,1.927,violet)
  p(x,2.74,1.817,5.158,.169,.189,'#4e295e')
  for(const j of [-1,1])p(x+j*1.56,2.71,1.477,.407,.067,.145,'#ffe7c2')
 },true)
 span(first,42,41,(L,H,p,l)=>{
  const x=11.05
  sign(p,l,x,3.081,6.84,.776,'ВкусВилл','#27834c',ivory,.535)
  entry(p,x-.265,2.13,leaf,1,.475)
  for(const j of [-1,1])p(x-.265+j*1.135,1.449,.582,.111,2.54,.139,leaf)
 },true)
 function bank(p:Put,l:Label,u:number){
  p(u,3.086,.481,3.77,.763,.184,ivory)
  l(u+.39,3.086,.59,2.873,.719,'СБЕР',ivory,leaf)
  p(u-1.424,3.076,.609,.399,.399,.062,'#3ca764',-.709)
  p(u-1.424,3.087,.663,.211,.211,.056,ivory,-.709)
  entry(p,u,1.858,aluminium,1,.443)
  for(const k of [-1,1])p(u+k*.438,1.51,.594,.196,.177,.047,'#eac53a')
 }
 span(first,39,38,(L,H,p,l)=>bank(p,l,L-1.944),true)
 span(first,37,35,(L,H,p,l)=>{
  bank(p,l,13.93)
  const x=26.84
  sign(p,l,x,3.081,6.48,.764,'АПТЕКА','#24784d',ivory,.502)
  entry(p,x+.15,1.993,leaf,1,.464)
  for(const k of [0,1])p(x-3.821,3.054,.643,k?.397:1.315,k?1.32:.401,.219,'#55da60')
 },true)
 for(const [i,u,c] of [[34,8.15,ruby],[31,2.71,'#224e92']] as const){
  span(first,i,i-1,(L,H,p)=>{
   p(u,3.02,.414,5.11,.643,.23,c)
   entry(p,u,1.89,aluminium,1,.49)
  },true)
 }
}
function blindWall(span:Span){
 const paint='#e2e1da'
 span(annex,1,0,(L,H,p)=>{
  p(L/2,H/2,.046,L,H+.12,.141,paint)
  p(L/2,.15,.183,L,.376,.162,'#81837d')
  p(L/2,H-.051,.217,L+.18,.146,.412,'#787c7a')
  p(L*.5,H*.5,.124,.054,H,.039,'#908e83')
  p(L*.5+.082,H*.5,.158,.063,H,.064,ivory)
  for(let i=0;i<32;i++){
   const x=.46+(i*4.137)%(L-.917),y=.41+(i*2.43)%1.71
   p(x,y,.147,.18+(i%7)*.09,.102+(i%5)*.058,.027,i%3?'#d7d5cd':'#cecec5')
  }
  p(L-1.57,2.382,.21,.832,.491,.087,'#235b94')
  for(let i=0;i<3;i++)p(L-1.57,2.481-i*.1,.264,.573-.052*i,.032,.028,ivory)
 })
}

function flats(span:Span){
 front(span,second,middle,[
  [36,35,0,0,4],[34,33,1,0,1],[32,30,0,0,2],[29,28,1,0,1],[27,26,0,0,4],[26,25,0,0,4],
  [24,23,1,0,2],[22,20,0,0,2],[19,18,1,0,1],[17,16,0,0,4],[16,15,1,0,3],
  [14,13,0,0,2],[12,11,1,0,1],[10,8,0,0,2],[7,6,1,0,1],[5,4,0,0,4]
 ])
 front(span,third,north,[
  [19,18,0,0,3],[17,16,1,0,7],[15,14,0,0,3],[14,13,0,0,4],[12,11,1,0,1],
  [10,8,0,0,2],[7,6,1,0,1],[5,4,0,0,4]
 ])
 // The opening in the raised parapet is deliberately left hollow.
 span(third,17,16,(L,H,p)=>{
  for(const x of [.48,9.86,19.88,L-.48])p(x,58.844,-.416,.861,3.61,.914,ivory)
  p(L/2,60.611,-.418,L+.317,.621,1.224,ivory)
  p(L/2,57.328,.112,L+.221,.148,.894,slate)
 })
 const short={...north,floors:12}
 front(span,west,short,[[15,14,0,0,0],[13,12,1,0,6],[11,10,0,0,3]])
 front(span,curve,bend,[[15,14,0,0,2],[13,12,1,0,3],[12,11,1,1,3],[10,9,0,0,2],[7,6,0,1,0]])
 tower(span,curve,6,5,bend)
 tower(span,'r2130703-p2',1,0,bend)
}
function underpass(span:Span){
 const link='r2130703-p2',granite='#444248'
 // All piers are on the east wall. The opposite wall coincides with the lane edge.
 span(link,2,1,(L,H,p)=>{
  p(L/2,4.82,.021,L,9.71,.124,'#c4b69e')
  for(const u of [1.43,7.24,13.35,16.41,L-.52]){
   p(u,4.61,.287,.934,9.46,.788,cream)
   p(u,.672,.338,.991,1.578,.882,granite)
   p(u,1.482,.388,1.016,.105,.928,stone)
   p(u,9.107,.368,1.026,.298,.882,ivory)
  }
  p(L*.5,9.541,.311,L,.571,.865,cream)
  for(const u of [4.19,10.23,14.91]){
   frame(p,u,5.279,.161,u<13?3.68:1.33,5.96,3,iron)
   p(u,3.862,.301,u<13?3.74:1.38,.226,.314,granite)
  }
 })
 span(curve,6,5,(L,H,p)=>{
  p(L*.5,3.737,1.886,L,.159,3.98,granite)
  for(const u of [2.88,8.44,14.01])p(u,3.641,1.862,1.119,.067,.253,'#fff0cc')
 })
 span(link,1,0,(L,H,p,l)=>{
  p(.39,4.56,.194,.842,9.357,.616,cream)
  p(.39,.66,.24,.93,1.523,.708,granite)
  const m=4.334
  p(m,1.686,.14,3.618,3.451,.37,violet)
  display(p,m,3.27,2.743,violet,.156)
  entry(p,m,1.823,iron,0,.558)
  p(m,2.807,.681,3.846,.167,1.385,violet)
  sign(p,l,m,3.179,3.541,.559,'ЦВЕТЫ',violet,'#b1d969',.827)
  for(const j of [-1,1]){
   p(m+j*1.592,1.39,.449,.258,2.821,.538,violet)
   p(m+j*1.213,2.686,.958,.311,.084,.149,'#ffeebc')
  }
 })
 span(west,15,14,(L,H,p,l)=>{
  const x=11.336
  display(p,3.957,6.91,2.786,iron,.385)
  p(4.037,3.076,.27,7.41,.681,.308,slate)
  p(x,1.755,.137,4.766,3.584,.163,iron)
  display(p,x,4.36,2.726,iron)
  entry(p,x-.273,1.831,iron,0,.496)
  sign(p,l,x,3.119,4.618,.698,'КАФЕ',iron)
  p(x,2.759,.514,4.867,.119,.998,iron)
 })
 span(west,13,12,(L,H,p,l)=>{
  const x=3.88
  entry(p,x-.69,2.188,leaf,0,.483)
  sign(p,l,x,3.108,7.637,.803,'ВкусВилл',leaf,ivory,.521)
  for(const u of [x-3.746,x+3.746])p(u,1.37,.395,.116,2.81,.149,leaf)
 })
}
function salon(span:Span){
 span(curve,7,6,(L,H,p,l)=>{
  const c='#222124'
  for(const [u,w] of [[2.13,3.457],[7.38,5.914],[14.79,2.448]]){
   p(u,1.498,.166,w,2.596,.161,slate)
   for(let i=0;i<22;i++)p(u,.282+i*.113,.284,w-.112,.091,.116,'#969a98')
   for(const j of [-1,1])p(u+j*w*.498,1.524,.298,.096,2.617,.176,c)
  }
  const x=12.426
  display(p,x,2.854,2.738,c,.146)
  entry(p,x,1.923,c,1,.476)
  sign(p,l,8.101,3.04,6.02,.742,'Victoria & Albert',c,ivory,.432)
  sign(p,l,x,3.04,2.401,.742,'VA',c,ivory,.432)
  p(x,2.676,.729,2.97,.131,1.518,c)
  for(const u of [x-.84,x+.84])p(u,2.584,1.246,.28,.049,.165,'#ffeece')
  for(const u of [.131,L-.749]){
   p(u,4.746,.483,.779,9.753,1.078,cream)
   p(u,.639,.488,.846,1.483,1.154,'#48454a')
  }
  // Small dished satellite receivers above the service level.
  for(const [u,y] of [[4.183,5.814],[9.614,7.821],[14.196,5.329]]){
   p(u,y-.242,.642,.098,.084,.739,iron)
   for(let i=-6;i<=6;i++){
    const k=i/6.5
    p(u+k*.398,y,.95+.136*k*k,.064,.752*Math.sqrt(1-k*k),.057,'#dbdad5',0,-k*.488)
   }
   p(u,y-.266,1.176,.046,.053,.508,aluminium)
   p(u,y-.164,1.431,.093,.212,.11,iron)
  }
 })
 span(curve,10,9,(L,H,p)=>{
  entry(p,1.987,1.863,iron,1,.449)
  p(2.12,2.894,.881,4.22,.331,1.826,ruby)
  p(2.12,2.709,1.72,4.184,.168,.134,'#81232a')
 })
}

function shelters({box}:Tools){
 function stop(x:number,z:number,yaw:number,red:boolean){
  const p:Put=(u,y,d,w,h,t,c,r=0,da=0)=>box(x+u*Math.cos(yaw)+d*Math.sin(yaw),z-u*Math.sin(yaw)+d*Math.cos(yaw),y,w,h,t,yaw+da,c,r)
  const steel='#434a50'
  for(const u of [-2.16,-.72,.72,2.16])p(u,1.338,-.647,.105,2.726,.107,steel)
  p(0,1.431,-.667,4.21,2.028,.046,'glass')
  for(const u of [-2.16,2.16]){
   p(u,1.398,.069,.055,2.164,1.323,'glass')
   p(u,1.337,.689,.091,2.663,.096,steel)
   p(u,2.582,.103,.089,.133,1.649,steel)
  }
  p(0,2.741,.09,4.637,.195,1.997,steel)
  p(0,2.866,.09,4.667,.073,2.021,aluminium)
  p(0,2.616,.298,3.781,.052,.142,'#ffeccc')
  for(let j=-1;j<=1;j++)p(.157,.493,-.132+j*.123,2.467,.078,.111,'#956643')
  for(const u of [-.84,1.16])p(u,.234,-.124,.096,.472,.33,steel)
  if(red){
   p(2.184,1.43,.031,.138,2.344,1.38,steel)
   p(2.184,1.43,.031,.153,2.158,1.249,ruby)
   p(1.917,1.498,-.539,.353,1.981,.088,ruby)
  }
 }
 // Both stop posts are already present in roads.json.
 stop(3759.75,-1096.83,-.407,true)
 stop(4005.84,-1023.18,-.307,false)
}

export const grizWest:Street={
 facades:{
  [first]:{style:'ochre',colors:[ochre]},r1680008:{style:'slab',colors:[silver]},
  r1680000:{style:'panel',colors:['#c3b5a3']},[curve]:{style:'slab',colors:[cream]},
  [annex]:{style:'service',colors:['#e2e1da']}
 },
 paving:[
  [first,43,41,-.24,29.64,0,3.416,'paving_stones'],[first,40,38,.1,20.91,0,3.52,'paving_stones'],
  [first,37,35,0,30.7,0,4.68,'paving_stones'],[first,34,32,.12,21.45,0,4.31,'paving_stones'],
  [annex,1,0,-.24,14.48,0,2.33,'concrete'],[west,15,14,0,13.87,0,3.62,'paving_stones'],
  [west,13,12,.12,29.66,0,2.98,'paving_stones'],[curve,7,6,.08,16.78,0,2.95,'paving_stones'],
  ['r2130703-p2',1,0,0,6.16,0,2.46,'paving_stones']
 ],
 trees:[
  [4013.75,-1020.64,10.79,3.73],[4033.16,-1012.64,10.05,3.28],[4038.71,-1010.36,10.78,3.6],[3874.8,-1093.56,5.46,1.71],
  [3878.66,-1080.22,5.42,1.67],[3885.45,-1078.51,7.01,1.71],[3891.02,-1071.96,6.49,1.62],[3907.77,-1081.15,5.9,1.66],
  [3925.46,-1065.36,5.57,1.61],[3932.24,-1063.66,6.64,1.59],[3944.85,-1056.37,6.18,1.96],[3955.29,-1069.21,6.33,1.54],
  [3966.92,-1058.04,7.04,1.96],[3989.72,-1062.62,5.79,1.93],[3993.34,-1048.3,7.08,1.74],[3868.71,-1073.44,1.33,0.86],
  [3872.59,-1072.46,1.29,1.07],[3881.57,-1075.36,1.63,0.86],[3890.06,-1076.32,1.61,1.05],[3897.09,-1071.46,1.66,1.03],
  [3903.63,-1064.66,1.66,0.97],[3913.33,-1070.47,1.54,0.92],[3919.14,-1060.76,1.29,0.93],[3928.12,-1063.66,1.39,1.01],
  [3934.66,-1056.86,1.56,0.98],[3944.37,-1062.67,1.55,1.01],[3951.4,-1057.81,1.54,1.02],[3959.16,-1055.86,1.24,0.89],
  [3965.7,-1049.06,1.31,1.08],[3973.45,-1047.11,1.25,0.95],[3981.21,-1045.16,1.46,1.01],[3990.19,-1048.06,1.48,0.84],
  [3686.47,-1159.48,13.67,4.14],[3692.28,-1159.91,12.7,4.1],[3696.75,-1157.66,11.1,4.34],[3699.87,-1152.73,13.06,4.37],
  [3705.23,-1152.27,11.43,3.65],[3709.7,-1150.02,12.55,3.54],[3714.61,-1148.66,11.22,3.81],[3724.93,-1158.02,12.35,3.67],
  [3723.09,-1143.27,14.02,3.98],[3733.86,-1153.52,11.91,3.61],[3731.12,-1136.99,14.39,3.75],[3741.44,-1146.35,10.9,4.06],
  [3740.96,-1134.27,10.49,3.71],[3745.87,-1132.92,13.58,3.96],[3756.18,-1142.28,13.79,4.21],[3759.3,-1137.35,12.86,4.3],
  [3758.82,-1125.28,11.51,3.84],[3763.28,-1123.03,11.81,3.66],[3766.85,-1118.99,13.16,4.03],[3772.21,-1118.53,11.62,3.97],
  [3776.68,-1116.28,11.62,3.63],[3782.49,-1116.71,13.43,3.99],[3790.56,-1121.6,11.49,4.35],[3789.18,-1107.75,12.31,3.74],
  [3800.84,-1119.79,12.7,4.07],[3798.11,-1103.25,11.29,3.91],[3803.47,-1102.78,14.19,3.61],[3687.35,-1154.56,10.62,3.38],
  [3706.56,-1148.24,12.35,3.3],[3730.65,-1129.38,12.3,3.5],[3760.15,-1121.25,12.58,3.06],[3785.59,-1105.07,10.8,3.71],
  [3537.9,-1271.81,13.73,4.11],[3551.96,-1280.94,13.4,3.91],[3551.35,-1272.36,13.52,3.55],[3559.66,-1274.56,14.02,4.37],
  [3563.51,-1271.37,14.02,4.27],[3557.15,-1255.86,14.02,4.36],[3569.93,-1263.44,13.95,4.25],[3575.06,-1261.79,12.29,4.09],
  [3578.91,-1258.6,11.09,3.93],[3581.48,-1253.87,12.36,3.66],[3578.95,-1242.98,12.88,4.04],[3582.8,-1239.79,11.95,3.7],
  [3594.31,-1245.84,13.64,3.64],[3590.5,-1233.41,14.15,4.05],[3602.01,-1239.46,11.98,3.9],[3604.58,-1234.73,13.23,4.07],
  [3609.71,-1233.08,11.44,3.44],[3605.9,-1220.65,10.97,3.46],[3617.41,-1226.7,12.33,4.07],[3613.6,-1214.27,11.38,3.85],
  [3625.11,-1220.31,13.09,4],[3628.96,-1217.12,13.86,3.96],[3631.53,-1212.39,11.2,4.06],[3636.65,-1210.74,11.2,3.47],
  [3640.5,-1207.55,14.17,4.06],[3638.61,-1197.43,13.27,3.89],[3648.2,-1201.17,13.38,3.79],[3646.31,-1191.05,12.24,4.28],
  [3655.9,-1194.79,12.87,3.96],[3659.75,-1191.6,11.36,4.06],[3659.14,-1183.02,13.76,4.24],[3534.32,-1272.18,10.1,4.04],
  [3544.61,-1253.26,9.77,3.87],[3567.71,-1234.12,11.65,3.76],[3590.81,-1214.97,9.91,3.87],[3613.9,-1195.83,10.57,3.69],
  [3637,-1176.69,9.99,3.43],[3518.42,-1326.19,1.39,0.82],[3520.6,-1325.45,1.33,0.75],[3521.08,-1323.21,1.4,0.85],
  [3522.41,-1321.71,1.53,0.86],[3524.59,-1320.97,1.35,0.94],[3545.24,-1297.01,1.36,0.75],[3545.73,-1294.68,1.08,0.83],
  [3548.06,-1294.17,1.13,0.8],[3549.47,-1292.75,1.28,0.87]
 ],
 detail(t){
  eastShops(t.span);blindWall(t.span);flats(t.span);underpass(t.span);salon(t.span);shelters(t)
 }
}
