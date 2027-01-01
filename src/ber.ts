import type {Street} from './street-kit.ts'

export const ber:Street={
  facades:{
    w27753929:{style:'ochre',colors:['#cdaa78']},
    w27937525:{style:'russet',colors:['#b9ac7b']},
    w27937524:{style:'spa',colors:['#884534']},
  },
  // Приблизительные позиции видимых деревьев вне уже нанесённых крон.
  trees:[
    [1308,-1643.5,16,4.3],
    [1330,-1636.4,15.3,4.4],
    [1353,-1637.6,15.5,4.6],
    [1362,-1642.3,16.5,4.2],
    [1396,-1619.5,14.5,3.2],
    [1406,-1617.3,15.1,3.4],
    [1417,-1615.3,13.9,3.4],
    [1428,-1613,16.6,3.5],
    [1438,-1610.9,13.8,3.3],
    [1474,-1602,13.9,3.5],
    [1483,-1601,14.5,3.7],
    [1495,-1600,15.2,3.9],
    [1505,-1599,12.8,3.2]
  ],
  detail({span}){
    function ac(put:Parameters<Parameters<typeof span>[3]>[2],u:number,y:number,rust:boolean){
      put(u,y,.275,.81,.52,.5,rust?'#b09779':'#eae8dd')
      put(u-.075,y,.536,.47,.43,.029,rust?'#665d51':'#9a9a94')
      for(let i=-2;i<=2;i++)put(u-.075,y+.078*i,.558,.49,.027,.023,rust?'#bca990':'#d6d6ce')
      if(rust)put(u,y-.31,.215,.89,.095,.49,'#945536')
    }

    // №16. Угол и два крыла вдоль улиц. Положение порталов и высоты оценочные.
    for(const [from,to] of [[2,1],[1,13]])span('w27753929',from,to,(L,H,put)=>{
      const n=Math.round(L/3.06),pitch=L/n,rise=(H-1.54-.56)/8
      const brick='#dca582',white='#efece5'
      put(L/2,.27,.066,L,.75,.16,'#713f37')
      put(L/2,.95,.043,L,.77,.103,brick)
      put(L/2,3,.05,L,.56,.12,brick)
      if(from===2){
        // Paint only the piers between the window reveals.
        for(let i=0;i<=n;i++){
          const w=pitch*.48
          put(i===0?w/4:i===n?L-w/4:i*pitch,2,.05,i===0||i===n?w/2:w,1.47,.115,brick)
        }
        for(let i=1;i<n;i+=4){
          const u=L-(i+.5)*pitch
          for(let floor=1;floor<8;floor++){
            const y=.56+floor*rise
            put(u,y+.56,.883,.9*pitch,.91,.065,white)
            for(const side of [-1,1])put(u+side*pitch*.456,y+.56,.45,.064,.91,.91,white)
          }
        }
        for(let j=3;j<=6;j++)ac(put,L-j*pitch,2.41,false)
        const door=L-1.5*pitch
        put(door,1.29,.14,1.78,2.68,.27,'#904e3f')
        put(door,1.22,.295,1.49,2.43,.065,'#72262a')
        put(door+.54,1.03,.353,.055,.4,.08,'#ccbca0')
        for(const u of [L-.48,L-7*pitch])put(u,1.54,.265,.096,2.96,.097,'#e9b826')
        put(L-3.5*pitch,3,.265,7*pitch,.105,.105,'#e9b826')
      }else{
        const u=14
        put(u,1.58,.25,5.2,3.28,.57,white)
        put(u,1.46,1.3,4.68,2.9,2.44,'glass')
        for(let i=-3;i<=3;i++)put(u+i*.77,1.46,2.55,.073,2.9,.079,'#242a2e')
        for(const y of [.32,2.27,2.88])put(u,y,2.55,4.68,.08,.075,'#292b2a')
        for(const side of [-1,1])put(u+side*.38,1.32,2.56,.675,1.87,.06,'#576468')
        put(u,3.02,1.47,5.16,.24,2.97,'#4d4642')
        put(u,3.145,1.47,5.2,.078,3.02,white)
      }
    })

    // №14. Разбивка согласована с осями окон на существующем фасаде.
    span('w27937525',2,1,(L,H,put,label)=>{
      const n=Math.round(L/3.26),pitch=L/n,rise=(H-.56)/5
      const white='#f4eee1',metal='#484942'
      put(L/2,.6,.054,L,1.46,.14,'#6e3834')
      put(L/2,.56+rise*2,.075,L,.72,.19,white)
      for(let i=0;i<n;i++){
        const u=pitch*(i+.5),width=pitch*.44
        for(const s of [-1,1]){
          put(u+s*(width/2+.1),2.21,.105,.206,1.96,.231,white)
          put(u,2.21+s*.9,.118,width+.41,.16,.26,white)
        }
        // Решётка с веером на верхней трети окна.
        for(let k=-3;k<=3;k++){
          const dx=k*width/7
          put(u+dx,1.864,.142,.026,.97,.031,metal)
          put(u+dx/2,2.603,.142,.026,Math.hypot(dx,.51),.031,metal,-Math.atan2(dx,.51))
        }
        for(const h of [1.67,2.35])put(u,h,.15,width,.038,.039,metal)
      }
      for(const i of [4,9,12])ac(put,pitch*i,2.65,true)
      label(L-.81,3.7,.258,1.52,.48,'Берзарина 14','#195087','#f4f8ff')
    })
    span('w27937525',1,0,(L,_H,put)=>{
      const u=3.5
      put(L/2,.6,.06,L,1.46,.14,'#6e3834')
      put(L/2,6.7,.08,L,.72,.19,'#f4eee1')
      put(u,1.57,.17,1.64,2.56,.39,'#4a4337')
      put(u,3,1.17,3.16,.2,2.43,'#676259')
      for(const d of [-1.34,1.34])put(u+d,1.55,2.16,.086,2.78,.086,'#504643')
      for(let i=0;i<3;i++)put(u,.063+.15*i,1.5-i*.16,3,.15,3-i*.32,'#9c968a')
    })

    // №12. Ритм пилястр следует сетке высоких окон с французскими оградами.
    for(const [start,end] of [[3,2],[2,1],[1,0]])span('w27937524',start,end,(L,H,put,label)=>{
      const n=Math.round(L/3.21),pitch=L/n,rise=(H-.56)/5
      const graphite='#3f3b3b',rust='#c96736'
      put(L/2,.23,.07,L,.76,.16,graphite)
      for(let i=0;i<=n;i++){
        if(start===3&&Math.abs(i*pitch-L/2)<2)continue
        const u=Math.max(.17,Math.min(L-.17,i*pitch))
        put(u,(H+.56)/2,.067,.32,H-.56,.166,rust)
        put(u-.103,(H+.56)/2,.168,.074,H-.56,.041,'#d78043')
      }
      for(let i=1;i<=5;i++){
        const y=.56+rise*i
        put(L/2,y-.13,.176,L+.11,.24,.36,graphite)
        put(L/2,y-.013,.206,L+.14,.042,.43,'#58504d')
      }
      if(start===2){
        for(const [i,j] of [[3,1],[8,2],[13,1],[3,4]])ac(put,i*pitch,.56+rise*(j+.62),false)
      }
      if(start!==3)return
      const mid=L/2
      // Витраж лестницы и тёмный вход в середине западного торца.
      put(mid,H/2,.385,3.62,H-.31,.36,'glass')
      for(let i=-2;i<=2;i++)put(mid+.886*i,H/2,.592,.073,H-.27,.075,graphite)
      for(let j=0;j<10;j++)put(mid,.56+rise*j/2,.594,3.59,.081,.073,graphite)
      put(mid,1.36,.62,2.35,2.67,.134,'#1e2325')
      for(const dx of [-.56,.56]){
        put(mid+dx,1.43,.702,.966,2.25,.057,'#45515a')
        put(mid+.23*dx,1.25,.76,.048,.53,.078,'#b7b6b1')
      }
      put(mid,2.84,.89,3.3,.18,1.65,graphite)
      // Круглые знаки. Ширина полос задана длиной хорды.
      function disk(u:number,y:number,d:number,r:number,color:string){
        for(let i=-10;i<=10;i++){
          const t=i/10.5
          put(u,y+t*r,d,2*r*Math.sqrt(1-t*t),r/10.45,.065,color)
        }
      }
      label(L-4.15,2.96,.46,3.23,.62,'Академия тела','#57372a','#f1dfca')
      disk(L-6.15,2.96,.474,.366,'#f3f1ed')
      disk(L-6.15,2.96,.539,.24,'#a3c745')
      put(L-1.1,1.37,.234,1.71,2.76,.53,graphite)
      put(L-1.1,1.34,.53,1.39,2.34,.073,'glass')
      put(L-1.6,1.27,.612,.056,.63,.099,'#bbbbb7')
      label(L-1.1,2.9,.535,1.86,.46,'AlphaMan','#283034','#f0f8f8')
      disk(L-.59,3.79,.544,.428,'#eef9ef')
      disk(L-.59,3.79,.609,.38,'#17bcb6')
    })

    // Берзарина, 26. Тёмные ограды на выступающих балконах в ракурсе turn.
    // Повторяем сетку существующих балконов. Отступ цоколя учитывает уклон.
    for(const start of [20,22])span('w48673236',start,start-1,(length,height,put)=>{
      const n=Math.round(length/3.06),pitch=length/n,rise=(height-.817)/5
      for(let i=1;i<n;i+=4){
        const u=length-pitch*(i+.5),rail='#484443'
        for(let j=1;j<5;j++){
          const y=.817+j*rise
          put(u,y+.56,.88,pitch*.9,.86,.06,'#625a53')
          put(u,y+1.08,.9,pitch*.92,.059,.075,rail)
          for(let p=-2;p<=2;p++)put(u+p*pitch*.22,y+.59,.923,.044,.995,.048,rail)
          for(const s of [-1,1])put(u+s*pitch*.45,y+.56,.48,.055,.86,.85,'#554f4a')
        }
      }
    })
    // Выступающий верхний карниз на уличных сторонах двух корпусов №28А.
    for(const [id,start,end] of [['w737356421',1,0],['w737356421',0,4],['w737356422',1,0]] as const){
      span(id,start,end,(length,height,put)=>{
        put(length/2,height-.21,.32,length+.28,.23,.78,'#f1dfbc')
        put(length/2,height-.43,.18,length,.15,.42,'#aa8c6a')
      })
    }
  }
}
