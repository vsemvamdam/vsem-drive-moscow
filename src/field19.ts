import type {Street} from './street-kit.ts'

const white='#f5f0e7',metal='#989a98',dark='#37383d',yellow='#f3bf2b'
const cherry='#882634',pink='#b91658',green='#26883c'

export const field19:Street={
 facades:{w27633734:{style:'russet',colors:['#a19382']}},
 // The main frontage already has four trees in the vegetation layer.
 trees:[
  [1595.3,-2346.73,8.5,2.94],[1592.45,-2343.65,1.71,1.62],
  [1588.17,-2339.02,10.5,3.33],[1586.47,-2337.18,1.49,1.53],
  [1584.44,-2334.98,1.58,1.56],[1580.03,-2330.21,8.9,2.85],
  [1578.33,-2328.37,1.71,1.62],[1576.29,-2326.17,1.57,1.55]
 ],
 detail({span,box}){
  // The landing turns around vertex 3 between the two street elevations.
  box(1607.645,-2352.86,1.505,1.59,.102,1.77,2.398,'#968c82')
  box(1607.65,-2354,2,.05,.92,.05,0,metal)
  for(const h of [1.98,2.48]){
   box(1608.22,-2353.47,h,1.6,.05,.05,2.398,metal)
   box(1607.08,-2353.37,h,1.73,.05,.05,.827,metal)
  }
  for(const edge of [4,3])span('w27633734',edge,edge-1,(length,height,put,label)=>{
   const main=edge===4,lo=.76,rise=(height-1.54-lo)/5
   const count=Math.round(length/3.26),pitch=length/count
   // White frames follow the existing openings. Alternate the glazed loggias by floor.
   for(let j=1;j<5;j++)for(let i=0;i<count;i++){
    const x=pitch*(i+.5),y=lo+rise*j
    if(i>0&&i<count-1&&i%4===(j%2?1:3)&&j>=2){
     const w=pitch*.89
     put(x,y+.08,.51,w,.17,1.12,'#b6b1a9')
     put(x,y+.54,.98,w,.91,.14,'#e4e1db')
     put(x,y+1.79,.98,w,1.56,.11,'glass')
     for(const side of [-1,1]){
      put(x+side*(w*.5-.056),y+.56,.49,.112,.93,.97,'#dfdcd6')
      put(x+side*(w*.5-.056),y+1.8,.49,.11,1.54,.97,'glass')
      for(const d of [.14,.5])put(x+side*(w*.5-.045),y+1.78,d,.143,1.57,.069,white)
     }
     for(let k=-2;k<=2;k++)put(x+k*(w-.074)/4,y+1.77,1.063,.084,1.61,.098,white)
     for(const dy of [.99,2.15,2.55])put(x,y+dy,1.061,w,.069,.099,white)
     put(x,y+2.63,.5,w+.11,.1,1.22,'#d4d2cd')
    }else{
     const w=pitch*.44,h=rise*.53
     for(const side of [-1,1])put(x+side*w/2,y+rise*.54,.05,.077,h,.092,white)
     put(x,y+rise*.54+h/2,.05,w,.071,.097,white)
     put(x,y+rise*.54,.056,.044,h,.082,white)
    }
   }
   const floor=main?1.66:1.84,head=main?3.73:3.84
   put(length/2,1.61,.104,length,5.03,.25,'#71675b')
   put(length/2,floor-.05,.267,length,.17,.24,'#b7aca2')
   put(length/2,head+.6,.16,length,.09,.41,'#cdc3b6')

   function windows(left:number,right:number,bottom:number,top:number,frame=dark){
    const x=(left+right)/2,w=right-left,h=top-bottom,y=(bottom+top)/2
    const n=Math.max(2,Math.round(w/1.18))
    put(x,y,.264,w,h,.075,frame)
    put(x,y,.314,w-.14,h-.14,.068,'glass')
    for(let j=0;j<=n;j++)put(left+.04+j*(w-.08)/n,y,.37,.071,h,.071,frame)
    put(x,top-.35,.37,w,.056,.068,frame)
   }
   function sign(x:number,y:number,w:number,h:number,name:string,bg:string,fg=white){
    put(x,y,.405,w,h,.306,bg)
    label(x,y,.584,w-.08,h-.022,name,bg,fg)
   }
   function doors(x:number,w:number,bottom:number,top:number,colour:string){
    const y=(bottom+top)*.5,h=top-bottom
    put(x,y,.431,w+.17,h+.06,.16,colour)
    put(x,y,.526,w-.1,h-.19,.067,'glass')
    put(x,y,.579,.086,h,.1,colour)
    for(const s of [-1,1]){
     put(x+s*w*.5,y,.54,.093,h,.117,colour)
     put(x+s*.125,bottom+.93,.642,.03,.56,.071,metal)
    }
    put(x,top-.23,.59,w,.066,.09,colour)
   }
   function stairs(x:number,w:number,ground:number,stripe=false,rail=metal){
    const total=floor-ground,n=Math.ceil(total/.169),step=total/n,run=.297,deck=1.57
    put(x,(floor+ground)*.5-.17,deck/2,w,total+.34,deck,'#9c9289')
    put(x,floor-.039,deck/2,w+.045,.078,deck+.08,'#bcafa1')
    for(let j=0;j<n-1;j++){
     const top=floor-step*(j+1),d=deck+run*(j+.5)
     put(x,(top+ground-.31)/2,d,w,top-ground+.31,run+.008,'#908983')
     put(x,top-.024,d,w,.048,run+.012,'#b6a99a')
     if(stripe)put(x,top-.017,d+run*.5,w,.046,.064,yellow)
    }
    for(const s of [-1,1]){
     const u=x+s*(w/2-.075)
     for(let j=0;j<=n;j++)put(u,floor+.483-j*step,deck+j*run,.043,.98,.043,rail)
     for(const dy of [.31,.96]){
      put(u,floor+dy,.98,.053,.06,1.23,rail)
      put(u,floor+dy-total/2,deck+run*n/2,Math.hypot(total,n*run),.059,.053,rail,
          -Math.atan2(total,n*run),-Math.PI/2)
     }
    }
   }

   // Two shop levels on Marshal Biryuzov Street. The upper doors share a landing.
   if(main){
    windows(.28,10.94,floor,head,'#bcbab8')
    windows(11.06,22.54,floor,head,'#54463c')
    windows(22.72,32.65,floor,head,white)
    windows(32.8,39.47,floor,head,'#802b23')
    windows(39.64,length-.23,floor,head,white)
    doors(13.03,2.07,floor,head,'#755b43')
    doors(15.53,2.07,floor,head,'#755b43')
    stairs(14.29,5.18,-.155,true)
    sign(5.57,4,10.57,.58,'ПРОФЕССИОНАЛЬНАЯ КОСМЕТИКА','#646364')
    sign(16.8,4,10.97,.58,'Каравай-СВ','#382d28','#f7cf7f')
    sign(28.69,4,7.71,.58,'АПТЕКА','#f5f3cb','#66a91d')
    put(24.01,4.32,.44,1.36,1.45,.21,white)
    for(const [w,h] of [[1.22,.4],[.4,1.22]])put(24.01,4.32,.588,w,h,.139,'#2da035')
    put(28.7,3.66,.434,7.73,.103,.27,'#dfdd31')
    doors(35.41,1.98,floor,head,'#bc3527')
    // The corner landing takes a single step up to the entrance on the return.
    put((length+33.7)/2,floor-.051,1.01,length-33.7,.102,1.51,'#968c82')
    for(const u of [33.8,36.55,39.3,42.05,44.8,length-.08]){
     put(u,floor+.448,1.707,.045,.911,.045,metal)
    }
    for(const h of [.42,.92])put((length+33.7)/2,floor+h,1.707,length-33.7,.049,.049,metal)
    sign(35.86,4,5.87,.58,'ШАУРМА','#b22921')
    sign(43.25,4,7.06,.58,'ВкусВилл','#f3eee4',green)
    // Low windows below the pharmacy. Only the legible part of the red sign is recorded.
    for(const [left,right,text,bg,fg] of [
     [17.13,22.69,'Овощи фрукты','#4b713f',white],
     [22.81,28.84,'ВСЁ ДЛЯ ДОМА','#1d5383',white],
     [28.96,35.06,'ЮВЕЛИРНАЯ МАСТЕРСКАЯ','#46322b','#ffdf6a'],
     [35.18,39.44,'ВЕТЫ24','#bc293c',white]
    ] as const){
     windows(left,right,-.23,1.17,'#534941')
     sign((left+right)/2,1.38,right-left,.415,text,bg,fg)
    }
   }else{
    // Across the corner on Marshal Sokolovsky Street.
    windows(.22,5.95,floor,head,white)
    doors(3.2,2.59,floor,head,green)
    stairs(3.2,4.12,.33)
    put(.59,floor-.064,.789,1.18,.128,1.578,'#948b80')
    put(3.1,4.07,.39,5.7,.51,.287,green)
    windows(6.07,12.54,floor,head,pink)
    doors(8.85,2.24,floor,head,pink)
    stairs(8.85,3.39,.395,false,'#8a8887')
    for(const s of [-1,1])put(8.85+s*1.5,2.81,.57,.53,2.31,.72,pink)
    put(8.85,3.723,.62,3.56,.16,1.26,pink)
    sign(9.29,4.09,6.39,.52,'ЦВЕТОЧНЫЙ СКЛАД 24','#231e23','#ffdbf0')
    windows(12.66,17.85,floor,head,'#692d2b')
    sign(15.25,4.09,5.14,.52,'Мясницкий ряд','#9c2021')
    windows(17.97,24.21,floor,head,'#b3ac99')
    sign(21.09,4.09,6.19,.52,'Углече Поле','#eaddbc','#476638')
    windows(24.35,38.7,floor+.42,head,'#76685c')
    for(const [x,w,text] of [[27.77,6.8,'СуперМен'],[34.97,7.38,'Добрынинский']] as const){
     put(x,1.3,.245,w,1.99,.054,cherry)
     windows(x-w/2+.17,x+w/2-.17,.575,1.759,cherry)
     sign(x,2.04,w,.513,text,cherry)
    }
    windows(38.84,length-.17,floor,head,'#434f59')
    doors(43.51,1.96,floor,head,'#d8d5ca')
    stairs(43.51,3.68,.91)
    sign(42.8,4.09,7.84,.52,'Рыбная мануфактура №1','#263d4b')
    for(const x of [.24,length-.34])put(x,2.73,.665,.078,3.71,.092,yellow)
    put(length/2,4.53,.635,length-.34,.083,.086,yellow)
   }
   // Condensers sit on piers between existing window openings.
   for(const [i,j] of (main?[[3,2],[6,1],[9,3],[10,2],[12,1]]:
         [[1,1],[3,3],[4,1],[5,2],[6,1],[7,3],[8,2],[9,1],[10,3],[11,2],[12,1],[13,4]])){
    const offset=j%2?1:3
    const adjust=j>=2?(i%4===offset?-.275:(i-1)%4===offset?.275:0):0
    const x=pitch*i+adjust,y=lo+rise*(j+.55)
    put(x,y,.239,.83,.535,.437,'#d3d0c6')
    put(x-.09,y,.472,.507,.439,.049,'#626669')
    for(let k=-3;k<=3;k++)put(x-.09,y+k*.057,.512,.506,.018,.037,'#d1d0c4')
    for(const s of [-1,1])put(x+s*.33,y-.295,.257,.041,.059,.48,'#888784')
   }
  })
 }
}
