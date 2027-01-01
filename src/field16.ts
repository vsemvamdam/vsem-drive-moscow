import type {Street} from './street-kit.ts'

const white='#faf8ef',dark='#222124',brick='#a95841',blue='#204e94'
const house='w43653906'
type Tools=Parameters<NonNullable<Street['detail']>>[0]
type Put=Parameters<Parameters<Tools['span']>[3]>[2]

// Позиция витрины по фасаду, высота порога, отметка верха портала.
function shop(put:Put,x:number,w:number,y:number,top:number,door=white){
 const h=top-y,mid=y+h/2
 put(x,mid,.168,w,h,.335,brick)
 put(x,mid,.356,w-.41,h-.09,.084,'glass')
 for(const s of [-1,1]){
  put(x+s*(w/2-.15),mid,.397,.19,h,.229,white)
  put(x+s*.54,mid,.436,.094,h,.086,door)
 }
 put(x,top-.51,.423,w-.39,.085,.095,white)
 put(x+.31,y+.99,.502,.045,.46,.071,white)
 if(door!==white){
  put(x,y+.28,.427,1.12,.545,.085,door)
  put(x,top-.51,.452,1.14,.144,.105,door)
 }
 put(x,top,.45,w,.103,.28,white)
}

function balcony(put:Put,x:number,floor:number){
 const red='#a7342f',salmon='#d8896b'
 put(x,floor+1.04,.092,1.61,2.08,.172,salmon)
 put(x,floor+.958,.191,1.31,1.91,.077,'glass')
 put(x,floor+.98,.244,.068,1.84,.061,white)
 for(const dx of [-.678,.678]){
  put(x+dx,floor+.977,.243,.066,1.92,.085,white)
  put(x+dx,floor-.025,.514,.078,.149,1.13,red)
 }
 for(let j=0;j<13;j++){
  const a=Math.PI*(j+.5)/13
  put(x+.81*Math.cos(a),floor+1.773+.442*Math.sin(a),.214,.213,.12,.271,salmon,Math.atan2(-.442*Math.cos(a),.81*Math.sin(a)))
 }
 put(x,floor,.56,2.19,.13,1.18,red)
 for(const dy of [.17,.93]){
  put(x,floor+dy,1.092,2.11,.076,.081,red)
  for(const dx of [-1.01,1.01])put(x+dx,floor+dy,.56,.081,.076,1.08,red)
 }
 for(let j=-7;j<=7;j++)put(x+j*.144,floor+.51,1.09,.036,.859,.048,red)
}

export const field16:Street={
 facades:{w43653906:{style:'hospital',colors:['#f1dfb3']}},
 trees:[
  [1667.01,-2430.51,10,3.3],
  [1663.27,-2425.81,13,4],
  [1659.68,-2422.32,9.2,3.7],
  [1650.7,-2412.91,12,3.6],
  [1644.71,-2406.19,10,3.1],
  [1639.99,-2401.02,11,3.9],
  [1635.88,-2396.65,11,3.4],
  [1630.94,-2391.68,13,3.8]
 ],
 detail({span}){
  // По обеим стенам подъёмы и простенки привязаны к сетке этажей
  // корпуса серии 1-410 и высотам поверхности у углов здания.
  const eave=12.71,step=(eave-1.07)/5
  for(const [a,b] of [[5,3],[6,5]])span(house,a,b,(length,_h,put)=>{
   for(let j=1;j<=5;j++){
    const y=1.07+step*j
    put(length/2,y-.07,.091,length,.132,.21,'#be6b50')
    put(length/2,y+.013,.093,length,.047,.239,'#f4d9b7')
   }
   put(length/2,eave-.25,.096,length,.107,.216,'#d78765')
  })

  // Порядок от Соколовского к входу в метро. Вершина 4 отстоит
  // от линии 5–3 менее чем на 3 см. Обе части имеют общую витринную ленту.
  span(house,5,3,(length,_height,put,label)=>{
   put(length/2,1.44,.07,length,4.05,.24,brick)
   for(let j=0;j<29;j++)put(length/2,j*.131-.32,.194,length,.011,.019,'#c98d78')
   const floor=(x:number)=>.16-.35*(1-Math.exp(-x/27))
   // Градация тротуара учитывается и под витринами, и под обеими ступенями.
   for(let i=0;i<40;i++){
    const x=length*(i+.5)/40,w=length/40+.007,y=floor(x)
    put(x,y-.21,.702,w,.42,1.17,'#343138')
    put(x,y-.345,1.409,w,.365,.338,'#242229')
   }
   for(let i=0;i<4;i++)shop(put,2.375+i*4.75,4.66,floor(2.375+i*4.75),2.725)
   const row:[number,string,string,string][]=[
    [23.3,'Мясная лавка','#af2630',white],
    [28.91,'ИНДИЙСКИЙ МАГАЗИН','#33834e',white],
    [31.24,'t2',dark,'#ff75bb'],
    [35.68,'ИВАНОВСКИЙ ТРИКОТАЖ','#e6cea3','#703c28'],
    [38.44,'ТАБАК 24',dark,white],
    [41.71,'ONE COFFEE',dark,white],
    [43.87,'АРЕНДА','#cf202b',white],
    [46.49,'МТС','#d9192b',white],
    [49.11,'cofix',dark,white],
    [52.5,'pedant.ru','#1764b2',white],
    [57.97,'Кофейня БарБариста','#63402d',white],
    [length-.13,'Газпромбанк',blue,white]
   ]
   let left=19
   for(const [right,name,bg,fg] of row){
    const x=(left+right)/2,w=right-left-.055
    shop(put,x,w,floor(x),2.727,name.includes('БарБариста')?'#b4312d':white)
    if(name==='АРЕНДА'){
     for(const [j,ch] of Array.from(name).entries())label(x-.21,2.485-j*.35,.571,.46,.365,ch,bg,fg)
    }else{
     put(x,3.057,.365,w,.57,.296,bg)
     label(x,3.057,.522,w-.055,.515,name,bg,fg)
    }
    left=right
   }
   for(const col of [2,8,14]){
    const x=8.54+(col+.5)*(length-8.54)/17
    for(const j of [2,3])balcony(put,x,1.07+step*j)
   }
   for(const [col,j] of [[1,1],[5,2],[10,3],[13,1],[15,3]]){
    const x=8.54+(col+.5)*(length-8.54)/17,y=1.39+j*step
    put(x,y,.243,.816,.483,.414,'#dacfc1')
    put(x-.122,y,.462,.398,.378,.051,'#666b69')
    for(let k=-2;k<=2;k++)put(x-.122,y+.061*k,.495,.393,.018,.024,white)
   }
   // Павильон у остановки «Метро Октябрьское Поле». Положение
   // остановки в OSM 29,43 м вдоль фасада, 6,87 м от стены.
   const x=29.43
   put(x,2.28,8.26,4.43,.151,1.45,'#434844')
   put(x,.932,7.61,4.2,2.26,.041,'glass')
   for(const dx of [-2.1,0,2.1])put(x+dx,.89,7.62,.082,2.76,.085,'#303537')
   put(x,.044,7.95,3.93,.096,.439,'#97654f')
   for(const dx of [-1.66,1.66])put(x+dx,-.208,7.95,.099,.56,.324,'#353b3e')
  })

  // Подъём тротуара от Бирюзова к северо-восточному краю — около 1,2 м.
  span(house,6,5,(length,_height,put,label)=>{
   put(length/2,1.54,.083,length,3.83,.244,brick)
   for(let i=0;i<25;i++){
    const y=i*.14+.015
    put(length/2,y,.207,length,.013,.025,'#c58a6e')
    // Видимые кирпичные простенки между витринами.
    for(const [a,b] of [[.03,1.5],[9.95,10.4],[15.92,17.04],[28.4,29.82],[35.26,38.72],[46,47.45],[54.6,length]]){
     if(y<1.01-a*.019)continue
     for(let x=a+(i%2?.162:.041);x<b;x+=.369)put(x,y+.07,.207,.011,.126,.021,'#ba755e')
    }
   }
   for(const [x,w,y] of [[5.8,8.15,1.24],[13.21,5.33,.89],[18.91,3.56,1.06],[22.7,3.78,1.06],[26.54,3.61,1.06],[32.58,5.3,.53],[42.6,6.6,.28],[51.1,6.6,.12]]){
    const top=x===5.8?3.21:2.97
    shop(put,x,w,y,top)
    if(x===5.8||x===22.7)for(let i=0;i<(x===5.8?3:4);i++){
     const h=y-i*.13
     put(x,(h-.22)*.5,.795+i*.341,3.97,h+.22,.462,'#857c74')
     put(x,h,.795+i*.341,3.98,.043,.473,'#b7afa8')
    }
   }
   for(const [x,y,w,h] of [[5.8,3.543,8.15,.604],[13.21,3.306,5.37,.597],[22.7,3.673,11.62,.647],[22.7,3.145,6.47,.394],[32.58,3.301,5.21,.58]]){
    put(x,y,.322,w,h,.266,'#807a6f')
   }
   label(5.8,3.543,.467,8.15,.604,'Совкомбанк',white,'#20539e')
   label(13.21,3.306,.467,5.37,.597,'СЕКОНД ХЕНД',white,'#8b2840')
   label(22.7,3.673,.468,11.62,.647,'ЦВЕТЫ  СоюзЦветТорг','#c91d30',white)
   label(22.7,3.145,.503,6.47,.394,'Народный кондитер','#9d2836',white)
   label(32.58,3.301,.473,5.21,.58,'АПТЕКА',brick,white)
   for(const [w,h] of [[.98,.32],[.32,.98]])put(29.22,3.11,.377,w,h,.284,'#40ab4e')
  })
 }
}
