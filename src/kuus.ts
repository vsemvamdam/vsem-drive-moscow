import type {Street} from './street-kit.ts'

type Kit=Parameters<NonNullable<Street['detail']>>[0]
type Put=Parameters<Parameters<Kit['span']>[3]>[2]
type Label=Parameters<Parameters<Kit['span']>[3]>[3]
type Bay=[number,number,string,string,string?,string?,number?]
const cream='#ece4d3',white='#f9f7ef',dark='#282830',mint='#21834e',wine='#803d42',steel='#969799'

// Wide shop windows with a lower floor line following the local pavement.
function shop(p:Put,l:Label,bays:Bay[],floor:(x:number)=>number,top:number,color:string,h=.694){
 for(const [a,b,title,bg,fg=white,frame=dark,offset=0] of bays){
  const x=(a+b)/2,w=b-a-.027,threshold=floor(x)+offset,glass=top-h-threshold
  p(x,(top+threshold)/2-.7,.094,w,top-threshold+1.4,.207,color)
  p(x,threshold+glass/2,.248,w-.351,glass,.104,'glass')
  const n=Math.max(2,Math.round(w/1.563))
  for(let j=0;j<=n;j++)p(a+.18+(b-a-.36)*j/n,threshold+glass/2,.326,.068,glass,.087,frame)
  for(let y of [threshold+.048,top-h-.532])p(x,y,.332,w-.32,.073,.081,frame)
  if(w>2.47){
   for(let r of [-1,1])p(x+r*.599,threshold+1.062,.425,.081,2.124,.092,frame)
   p(x,threshold+2.124,.428,1.23,.09,.095,frame)
   p(x-.397,threshold+1.014,.497,.063,.394,.061,steel)
   p(x,threshold-.665,.741,w-.109,1.326,1.104,'#79685e')
  }
  p(x,top-h*.5,.345,w,h,.329,bg)
  if(title)l(x,top-h*.5,.515,w-.045,h-.036,title,bg,fg)
  p(x,top+.037,.329,w,.07,.434,steel)
 }
}
function stairs(p:Put,x:number,y:number,w:number,n:number,stone='#978679'){
 for(let i=0;i<n;i++){
  p(x,y-i*.15-.4,1.424+i*.305,w,.792,.325,stone)
  p(x,y-i*.15-.017,1.59+i*.305,w,.033,.04,'#bdb195')
  for(let s of [-1,1]){
   const dx=x+s*(w*.5-.1)
   p(dx,y+.84-i*.15,1.424+i*.305,.061,.067,.319,steel)
   if(!i||i===n-1)p(dx,y+.414-i*.15,1.424+i*.305,.058,.818,.064,steel)
  }
 }
}
function ledge(p:Put,x:number,y:number,w:number,shade:string){
 p(x,y,.572,w,.141,1.224,'#98918a')
 p(x,y+.487,1.076,w,.897,.167,shade)
 for(let s of [-1,1])p(x+s*(w*.5-.046),y+.497,.54,.096,.925,1.107,shade)
  p(x,y+1.687,1.043,w,1.516,.073,'glass')
  for(let j=-2;j<=2;j++)p(x+j*w*.246,y+1.692,1.109,.064,1.526,.067,white)
  for(let dy of [.921,2.465])p(x,y+dy,1.115,w,.079,.073,white)
}
function ac(p:Put,x:number,y:number){
 p(x,y,.25,.854,.659,.566,'#c7c3b8')
 p(x-.1,y,.562,.486,.485,.062,'#717576')
 for(let j=-2;j<=2;j++)p(x-.1,y+j*.082,.606,.501,.027,.022,steel)
}

function roofline(p:Put,w:number,y:number,paint=cream){
 for(let i=0;i<3;i++)p(w*.5,y-i*.124,.26-i*.074,w+.128,.104,.671-.138*i,paint)
}
function gas(p:Put,x:number,y:number,w:number){
 const c='#cfa63e'
 p(x,y,.242,w,.068,.067,c)
 for(let s of [-1,1])p(x+s*(w/2-.035),y*.5,.243,.061,y,.069,c)
}

// Fanlights and the fan grille share a ring of thin tangential strips.
function arc(p:Put,x:number,y:number,d:number,r:number,width:number,colour:string,full=false){
 const n=full?17:14,delta=Math.PI*(full?2:1)/n
 for(let i=0;i<n;i++){
  const a=(i+.5)*delta
  p(x+r*Math.cos(a),y+r*Math.sin(a),d,(r+width*.5)*delta*1.051,width,.098,colour,a-Math.PI*.5)
 }
}
function grille(p:Put,x:number,y:number){
 p(x,y,.595,.726,.726,.079,'#a7a8a4')
 arc(p,x,y,.65,.291,.047,white,true)
 for(let j=0;j<4;j++){
  const a=j*Math.PI/2
  p(x+.139*Math.cos(a),y+.139*Math.sin(a),.716,.212,.083,.038,'#565853',a+.28)
 }
 p(x,y,.748,.112,.108,.052,'#626464')
}

// A curved iron railing around a projecting semicircular balcony.
// Rotate each rail about the vertical axis to follow the slab.
function bow(p:Put,x:number,y:number,w:number,depth:number,paint:string,curved=true){
 const half=w/2,n=curved?10:9
 if(!curved){
  p(x,y,.449,w,.133,.94,cream)
  for(let h of [.182,.944])p(x,y+h,depth,w,.058,.065,paint)
 }
 for(let i=0;i<=n;i++){
  const a=Math.PI*i/n,off=curved?depth*Math.sin(a):depth
  const pos=curved?x-half*Math.cos(a):x+w*(i/n-.5)
  p(pos,y+.496,off,.042,.951,.042,paint)
  if(!curved||i===n)continue
  const x1=x-half*Math.cos(a+Math.PI/n)
  const d1=depth*Math.sin(a+Math.PI/n)
  const mid=(pos+x1)/2,d=(off+d1)/2
  const len=Math.hypot(x1-pos,d1-off)+.015,angle=-Math.atan2(d1-off,x1-pos)
  p(mid,y,d*.5,x1-pos+.006,.148,d+.063,cream)
  p(mid,y+.944,d,len,.062,.065,paint,0,angle)
  p(mid,y+.182,d,len,.046,.046,paint,0,angle)
 }
 if(!curved)for(let s of [-1,1]){
  for(let i=1;i<=4;i++)p(x+half*s,y+.503,depth*i/5,.039,.955,.04,paint)
  p(x+half*s,y+.945,depth*.5,.053,.062,depth,paint)
 }
}
function paired(p:Put,x:number,y:number,w:number,h:number,frame=white){
 p(x,y,.197,w,h,.117,'glass')
 for(let dx of [-w*.5,0,w*.5])p(x+dx,y,.296,.09,h+.095,.131,frame)
 for(let dy of [-h*.5,h*.5])p(x,y+dy,.312,w+.214,.11,.197,frame)
 p(x,y-h*.5-.046,.343,w+.35,.074,.295,frame)
 p(x,y+h*.168,.296,w-.042,.055,.095,frame)
}
function pharmacy(p:Put,l:Label,x:number,w:number,y:number){
 const left=x-w/2,right=x+w/2
 shop(p,l,[[left,right,'АПТЕКИ   +   ГОРЗДРАВ',white,mint,'#576858']],()=>y,y+3.023,cream,.629)
 for(let s of [-1,1]){
  const dx=x+s*(w/2-.613)
  p(dx,y+2.729,.579,1.036,.995,.227,white)
  p(dx,y+2.731,.736,.919,.301,.189,mint)
  p(dx,y+2.731,.738,.301,.919,.183,mint)
 }
 p(x,y+2.265,.548,3.405,.155,.961,white)
 p(x,y+1.123,.583,.075,2.204,.113,mint)
}
function first({span}:Kit){
 span('r3008073',4,3,(w,_h,p,l)=>{
  const yellow='#e7c982',creamTile='#ffda46'
  const floor=(x:number)=>.346+.0088*x
  const step=(19.8-3.668)/7,dx=w/32
  p(w/2,1.417,.056,w,4.496,.112,'#dab972')
  p(w/2,3.639,.158,w,.161,.358,cream)
  for(let j=0;j<7;j++){
   const y=3.646+(j+.5)*step
   p(w/2,y,.068,w,step-.024,.138,yellow)
   for(let i=0;i<32;i++){
    const x=dx*(i+.5)
    if(i%6===3||i%6===4){
     const threshold=y-step/2
     p(x,threshold+.423,.673,dx-.04,.801,1.321,white)
     p(x,threshold+1.561,1.212,dx-.03,1.449,.156,'glass')
     for(let s=-2;s<=2;s++)p(x+dx*s*.244,threshold+1.573,1.328,.055,1.471,.072,white)
     p(x,threshold+2.274,1.249,dx,.063,.204,white)
     for(let s of [-1,1])p(x+dx*s*.491,threshold+1.146,.623,.081,2.29,1.219,white)
    }else{
     paired(p,x,y+.189,1.206,1.361)
     p(x,y-.871,.185,1.282,.457,.106,white)
    }
   }
  }
  roofline(p,w,19.725)
  for(const x of [3.726,8.677,13.651,18.629,23.412,51.932,55.416,75.894,80.544,85.251,89.958,94.662,99.368,104.055]){
   paired(p,x,1.964,2.347,1.597,'#eee2bf')
   p(x,floor(x)-.732,.145,4.67,1.604,.212,'#83645a')
  }
  pharmacy(p,l,31.692,9.315,.628)
  stairs(p,31.692,.619,3.58,5)
  shop(p,l,[[36.379,41.341,'ОПТИКА',dark]],floor,3.658,cream)
  p(45.482,1.377,.159,8.16,4.414,.315,creamTile)
  shop(p,l,[[41.397,49.62,'КРАСНАЯ ИКРА','#be211a','#ffcf68','#594331']],floor,3.71,creamTile)
  for(let s of [-1,1])p(45.509+3.824*s,1.943,.454,.479,2.769,.461,creamTile)
  for(let x of [38.85,45.509])stairs(p,x,floor(x)-.017,2.633,4)
  const navy='#185196',lemon='#ffdf46'
  shop(p,l,[
   [57.61,62.959,'СЕРВИС ЧАСОВ 77',navy,lemon,steel],[62.987,67.585,'ЛОМБАРД',navy,lemon,steel],
   [67.609,73.26,'ЦВЕТЫ',white,dark,white]
  ],floor,3.768,'#efe8d6')
  for(let x of [60.27,65.29,70.429])stairs(p,x,floor(x)-.012,2.436,4)
 })
}

// II-05-02А. The upper section of No. 4 is a separate building part.
// No. 2 has a hipped roof, with a lower cornice datum.
function ochre({span}:Kit){
 for(let i=0;i<2;i++)span(i?'w157600496':'r3008074',i?3:4,i?2:3,(w,_h,p,l)=>{
  const base=i?3.6:2.714,eave=i?14.25:11.25,step=(eave-base)/4
  const floor=i?(x:number)=>-.83+.009*x:(x:number)=>.371-.019*x
  const colour='#dbac65',rose='#c48980',trim='#ad563b'
  p(w/2,base*.5-.828,.076,w,base+1.656,.162,rose)
  for(let j=0;j<18;j++){
   const x=(j+.5)*w/18,y=floor(x)
   if(!i||(x<10.1||x>21.98)&&(x<27.69||x>40.98))paired(p,x,base-1.349,2.183,1.436,cream)
   p(x,y-.314,.164,w/18,.985,.141,wine)
  }
  p(w/2,base,.195,w,.174,.475,'#edcb94')
  gas(p,w*.5,base-.221,w-.356)
  for(let j=0;j<4;j++){
   const y=base+step*(j+.513)
   for(let k=0;k<26;k++){
    const x=(k+.5)*w/26
    p(x,y-.805,.121,1.716,.114,.249,trim)
    for(let n=-2;n<=2;n++)p(x+n*.301,y-.945,.112,.191,.19,.241,trim)
    if(k%4===2){
     if((k+j)%5===0)ledge(p,x,y-1.01,2.289,'#a7a4a1')
     else bow(p,x,y-1.029,2.183,.901,'#79262f',false)
    }
   }
  }
  roofline(p,w,eave-.045,colour)
  if(i){
   p(16.186,1.28,.108,9.037,4.576,.157,'#b89d6c')
   shop(p,l,[[11.881,20.493,'У ПАЛЫЧА','#782332','#f4e2b4','#603e36']],()=>.306,3.274,cream)
   for(let j=0;j<8;j++)p(16.187,2.615-j*.046,.739+j*.167,8.791,.093,.173,'#bf8f49')
   p(16.187,2.165,1.967,8.814,.224,.085,'#ad7733')
   stairs(p,16.187,.296,3.086,7,'#917f75')
   pharmacy(p,l,34.419,10.398,.489)
   stairs(p,34.419,.475,3.998,6)
  }
 })
}

function moda({span}:Kit){
 span('w157600497',1,0,(w,_h,p,l)=>{
  const floor=(x:number)=>-.514+.009*x
  p(w/2,1.06,.057,w,4.673,.128,'#d8ab99')
  for(let j=0;j<26;j++){
   const x=(j+.5)*w/26
   p(x,floor(x)-.241,.146,w/26,1.371,.162,wine)
   if(x<26||x>48)paired(p,x,1.838,1.804,1.429)
  }
  p(w/2,3.293,.209,w,.135,.347,cream)
  for(let j=0;j<7;j++)for(let k=0;k<9;k++){
   const x=(k+.5)*w/9,y=3.371+j*2.321
   if((j+k)%3===0)bow(p,x,y,2.506,.879,(j+k)%2===0?white:dark,false)
   else ledge(p,x,y,2.571,(j+k)%4===0?'#bcb5ac':white)
  }
  roofline(p,w,19.721)
  const width=19.491
  shop(p,l,[[27.24,37.811,'VENDO MODA',dark,white],[37.841,46.732,'',white]],()=>.241,3.364,dark,.686)
  for(let i=0;i<18;i++)p(27.525+i*.582,2.563,1.271,.584,.172,1.478,i%2?white:dark)
  for(let i=0;i<18;i++)p(27.525+i*.582,2.398,1.984,.584,.293,.066,i%2?white:dark)
  l(39.006,3.014,.594,1.1,.712,'К',mint,white)
  p(42.924,3.014,.543,6.451,.29,.095,'#b1419b')
  p(36.991,-.391,1.459,width,1.236,1.787,dark)
  for(let x of [32.446,42.272]){
   for(let k=0;k<5;k++)p(x,.231-.146*k-.412,2.489+k*.311,3.17,.816,.322,'#3a383e')
   for(let s of [-1,1])p(x+1.53*s,.31,2.487,.071,1.407,.071,steel)
  }
 })
}

// Двухъярусное остекление домов у первого поворота. На правом крыле
// вертикальные рейки продолжаются до верха второго яруса.
function surf({span}:Kit){
 span('w157600508',3,2,(w,_h,p,l)=>{
  const ochre='#e3b437',graphite='#373234',grey='#bebfb9',plinth='#927765'
  const floor=()=>.234
  const shops:Bay[]=[
   [.225,8.786,'SURF COFFEE',graphite,'#ffebe0',graphite],
   [8.813,19.718,'ВСЕ ИНСТРУМЕНТЫ',white,'#c82a20',graphite],
   [19.757,24.669,'OZON','#1353d9',white,graphite],
   [24.705,29.831,'ЙОГА','#834764',white,graphite],
   [29.867,34.234,'ЦВЕТЫ','#2d3836',white,graphite],
   [34.271,38.108,'АТЕЛЬЕ',grey,dark,steel],
   [38.143,41.019,'СЕРВИС',grey,dark,steel],
   [41.053,43.756,'ФОТО',grey,dark,steel],
   [43.789,48.995,'ШВЕЙНЫЕ МАШИНЫ',grey,dark,steel],
   [49.026,53.278,'WILDBERRIES','#941181',white,steel],
   [53.309,w-.077,'ХИМЧИСТКА',grey,dark,steel]
  ]
  p(w/2,2.939,.057,w,7.665,.145,plinth)
  p(w/2,6.784,.276,w,.193,.582,cream)
  shop(p,l,shops,floor,3.731,'#b7a47e',.812)
  for(const [a,b] of shops){
   const width=b-a,x=(a+b)/2
   const panels=Math.max(2,Math.round(width/1.647))
   p(x,5.216,.251,width-.151,2.822,.148,'glass')
   for(let i=0;i<=panels;i++)p(a+.053+i*(width-.105)/panels,5.228,.347,.086,2.827,.115,a<34?graphite:steel)
   p(x,5.846,.331,width,.048,.111,grey)
   p(x,3.776,.471,width,.093,.343,grey)
   for(let s of [-1,1]){
    p(x+s*(width*.25+.33),.491,.418,width/2-.688,.561,.162,ochre)
   }
   p(a,3.299,.44,.115,6.621,.174,grey)
   stairs(p,x,.218,Math.min(width-.264,2.482),3,'#7d766c')
  }
  // Перфорированный экран на участке мастерских.
  for(let i=0;i<66;i++){
   const x=34.342+i*.338
   p(x,5.237,.497,.128,2.947,.291,grey)
   p(x-.087,5.236,.404,.047,2.946,.107,'#7c7c79')
  }
  for(let f=2;f<10;f+=2){
   for(let k=0;k<6;k++)bow(p,4.475+9.486*k,1+f*3.066,1.958,.833,'#493c39',false)
  }
  roofline(p,w,31.733,'#e3cbac')
 })
}

// The outer ring, central mullion and smaller inner arch are independent
// of the glazing. The apron follows the slope instead of a fixed datum.
function bay(p:Put,x:number,y:number,r:number,shade:string,vents:boolean){
 const spring=1.598
 p(x,(spring+y)*.5,.236,r*2,spring-y,.146,'glass')
 for(let j=0;j<14;j++){
  const a=(j+.5)/14
  const span=2*r*Math.sqrt(1-a*a)
  p(x,spring+a*r,.235,span,r/14+.004,.143,'glass')
 }
 for(let s of [-1,1]){
  p(x+s*(r+.085),(spring+y)/2,.337,.253,spring-y+.094,.259,white)
  p(x+s*(r+.243),(spring+y)/2,.292,.084,spring-y+.056,.155,shade)
  p(x+s*.535*r,(spring+y)/2,.381,.057,spring-y,.072,dark)
  p(x+s*(r+.103),spring,.431,.421,.143,.168,cream)
 }
 p(x,(spring+y)/2,.396,.071,spring-y,.098,cream)
 p(x,y,.363,2*r+.623,.155,.421,cream)
 p(x,spring,.427,2*r,.086,.099,white)
 arc(p,x,spring,.508,r+.082,.237,white)
 arc(p,x,spring,.545,r+.225,.059,cream)
 arc(p,x,spring,.417,r*.348,.064,white)
 for(let j=1;j<8;j++){
  const a=Math.PI*j/8
  p(x+.668*r*Math.cos(a),spring+.668*r*Math.sin(a),.434,.675*r,.047,.047,white,a)
 }
 p(x,spring+r+.139,.561,.279,.351,.209,white)
 if(vents)for(let i=-1;i<=1;i++)grille(p,x+i*.892,(spring+y)/2-.028)
}
function brick({span}:Kit){
 for(const i of [0,1])span(i?'w85426556':'w85426564',i?2:1,i?1:0,(w,_h,p,l)=>{
  const count=i?13:18,eave=i?22.44:25.44,base=i?3.29:3.631
  const dx=w/count,dy=(eave-base)/7,brick='#c07d56'
  const grade=i?(x:number)=>-.242-x*.023:(x:number)=>.098-x*.021
  if(!i)p(w/2,1.027,.062,w,5.122,.143,'#ca9185')
  else p(w/2,1.012,.047,w,4.543,.096,brick)
  p(w/2,(base+eave)/2,.032,w,eave-base,.07,brick)
  for(let ix=0;ix<count;ix++){
   const x=(ix+.5)*dx
   const y=grade(x)
   p(x,y-.188,.091,dx,.967,.174,i?wine:'#644b42')
   if(i)paired(p,x,1.077,1.777,1.795)
   const n=7
   for(let j=0;j<n;j++){
    const yc=base+(j+.5)*dy
    // Белые рамки у пар окон. Две отдельные створки на общей полке.
    for(let s of [-1,1]){
     const bx=x+.653*s
     p(bx,yc,.123,1.06,1.615,.068,'glass')
     for(let r of [-1,1])p(bx+.55*r,yc,.178,.086,1.714,.132,white)
     p(bx,yc+.236,.182,1.115,.051,.093,white)
    }
    for(let ry of [-.846,.846])p(x,yc+ry,.158,2.591,.12,.201,cream)
    p(x,yc-.998,.149,2.679,.118,.227,brick)
    if(!i&&ix%4===1&&j%2===1)bow(p,x,yc-1.269,2.607,.984,'#473737')
   }
  }
  roofline(p,w,eave-.079,'#e8ceb0')
  p(w/2,base-.082,.116,w,.17,.355,cream)
  if(i){
   p(34.23,2.743,.278,8.793,.712,.286,wine)
   l(34.23,2.743,.427,8.757,.704,'КОЛЛЕГИЯ АДВОКАТОВ',wine,white)
   for(const [x,y] of [[10.733,5.674],[17.779,2.836],[21.178,7.218],[31.896,8.777],[35.48,5.672],[38.946,10.951],[42.413,2.662]])ac(p,x,y)
  }else{
   // Среднее окно заменено двупольной дверью.
   for(let j=0;j<14;j++){
    const x=2.696+4.628*j
    if(j===5)continue
    bay(p,x,.479+grade(x)*.356,1.528,'#ddaca6',j===7)
   }
   const door=25.836
   p(door,1.109,.291,3.713,4.541,.364,white)
   p(door,1.224,.51,2.608,2.633,.167,'glass')
   for(let x of [-1.273,0,1.273])p(door+x,1.215,.632,.098,2.651,.121,white)
   for(let side of [-1,1]){
    p(door+side*.138,.991,.724,.079,.481,.097,steel)
    p(door+side*1.519,1.54,.559,.284,3.185,.236,cream)
   }
   p(door,2.072,.618,2.446,.067,.123,white)
   p(door,2.642,.672,3.589,.107,.49,white)
   l(door-4.628,1.621,.606,2.859,.534,'АПТЕКА','#302b2a',white)
   stairs(p,door,-.079,3.643,3)
  }
 })
}

// Хвойные деревья перед витринами. Несколько разновысоких мутовок,
// у нижних ветвей размах больше, концы поникают наружу.
function spruces({box}:Kit){
 const trees=[[3206.06,-578.09,7.08,2.282],[3204.2,-583.79,7.951,2.409],[3219.79,-674.94,7.628,2.29],[3139.89,-945.83,14.753,3.72]]
 for(const [x,z,h,w] of trees){
  box(x,z,h*.468,.221,h*.947,.217,0,'#6b4c39')
  for(let k=0;k<14;k++){
   const num=7,base=.89-k/16
   for(let j=0;j<num;j++){
    const a=j*Math.PI*2/num+k*2.413
    const length=w*base*(.893+.127*Math.cos(j*3+k))
    const center=length*.525,y=h*(.173+k*.061)
    const px=x+center*Math.cos(a),pz=z-center*Math.sin(a)
    box(px,pz,y,length+.146,.256+h*.018,base*w*.366+.087,a,['#315338','#37583c','#2d4837','#29483a'][(k+j)%4],-.289)
   }
  }
 }
}

export const kuus:Street={
 facades:{
  r3008073:{style:'hospital',colors:['#e5cc91']},
  r3008074:{style:'russet',colors:['#deb06d']},
  w157600496:{style:'russet',colors:['#e4b976']},
  w157600497:{style:'russet',colors:['#ccb897']},
  w157600508:{style:'russet',colors:['#d6bf98']},
  w85426564:{style:'russet',colors:['#b97653']},
  w85426556:{style:'russet',colors:['#b97250']}
 },
 trees:[
  [3210.94,-564.53,16.25,5.69],
  [3211.34,-565.12,14.93,4.81],
  [3252.32,-565.59,11.34,4.29],
  [3229.3,-646.06,14.88,5.017],
  [3192.23,-764.42,16.31,5.73],
  [3145.67,-744,9.61,3.521],
  [3174.4,-862.42,3.14,1.426],
  [3174.79,-861.62,3.38,1.18],
  [3178.22,-854.45,5.033,1.669],
  [3178.22,-853.72,4.82,1.869],
  [3178.81,-852.87,3.917,1.534]
 ],
 detail(tools){
  first(tools)
  ochre(tools)
  moda(tools)
  surf(tools)
  brick(tools)
  spruces(tools)
 }
}
