import type {Street} from './street-kit.ts'

type Span=Parameters<NonNullable<Street['detail']>>[0]['span']
type Row=Parameters<Span>[3]
type Panel=Parameters<Row>[2]
type Sign=Parameters<Row>[3]
const chalk='#f4efe3',stone='#ddd1bc',iron='#393835',plum='#6a4842',wine='#814337',brown='#634132',blue='#174f97',red='#bf2e22'
const honey='#c49a6a',gold='#e6bc5b'
function sign(p:Panel,l:Sign,x:number,y:number,w:number,h:number,name:string,bg:string,ink=chalk,d=.62){
 p(x,y,d,w,h,.14,bg)
 l(x,y,d+.076,w,h,name,bg,ink)
}
function windowBay(p:Panel,x:number,y:number,w:number,h:number,trim=chalk,d=.23){
 p(x,y,d,w+.23,h+.23,.13,trim)
 p(x,y,d+.08,w,h,.06,'glass')
 p(x,y,d+.125,.07,h,.08,trim)
 p(x,y+.24*h,d+.13,w,.075,.09,trim)
 p(x,y-h/2-.07,d+.13,w+.33,.13,.32,trim)
}
// Half round lintel, with a solid tympanum or a continuous glazed fanlight.
function fan(p:Panel,x:number,y:number,r:number,fill=chalk,trim=chalk,d=.26){
 for(let k=0;k<10;k++){
  const a=Math.PI*(k+.5)/10,s=Math.sin(a),c=Math.cos(a)
  p(x+r*c,y+r*s/2,d,r*s*.32+.02,r*s,.08,fill)
  p(x+r*c,y+r*s,d+.09,r*.338,.18,.2,trim,a-Math.PI/2)
 }
}
function portal(p:Panel,x:number,door=brown,rail=true){
 p(x,1.65,.27,3.32,3.5,.36,stone)
 p(x,1.38,.48,1.84,2.78,.09,door)
 p(x,1.35,.55,.042,2.72,.07,iron)
 for(const s of [-1,1]){
  p(x+s*1.29,1.62,.44,.5,3.4,.49,chalk)
  p(x+s*1.29,3.11,.49,.67,.32,.55,stone)
  p(x+s*.15,1.23,.59,.043,.3,.08,gold)
  for(const y of [.73,1.97])p(x+s*.47,y,.55,.65,.96,.06,door===iron?'#444644':'#754737')
 }
 p(x,3.45,.51,3.6,.34,.96,chalk)
 p(x,3.65,.6,3.88,.13,1.27,stone)
 p(x,3.08,.57,.26,.23,.22,'#ffe7a5')
 if(!rail)return
 for(let i=-5;i<=5;i++){
  p(x+.32*i,4.12,1.11,.115,.85,.15,stone)
  p(x+.32*i,4.04,1.11,.21,.35,.2,chalk)
 }
 p(x,4.57,1.11,3.66,.15,.26,chalk)
}
function stack(p:Panel,x:number,floor:number,levels:number,pattern:string){
 for(let j=0;j<levels;j++){
  const y=floor+j*3.08,code=pattern[j%pattern.length],face=code==='w'?stone:code==='g'?'#8e9a82':plum
  p(x,y,.54,2.83,.19,1.14,stone)
  if(!j)for(const s of [-1,0,1])p(x+s,y-.28,.39,.22,.44,.78,chalk)
  p(x,y+.53,1.06,2.82,.92,.11,face)
  p(x,y+1.02,1.08,2.88,.074,.12,iron)
  for(const s of [-1,1])p(x+s*1.36,y+.53,.55,.1,.92,1.08,face)
  if(code==='o')continue
  const frame=code==='b'?brown:chalk
  p(x,y+1.98,1.04,2.74,1.86,.08,'glass')
  for(let i=-2;i<=2;i++)p(x+i*.67,y+1.98,1.1,.06,1.87,.086,frame)
  p(x,y+2.89,1.11,2.81,.064,.095,frame)
 }
}
function fence(p:Panel,x:number,w:number,d:number){
 for(const y of [.18,1.96,2.28])p(x,y,d,w,.069,.072,iron)
 for(let u=.1;u<w;u+=.23)p(x-w/2+u,1.14,d,.04,2.23,.048,iron)
}
function cornice(p:Panel,L:number,H:number,belt=true){
 p(L/2,H-.34,.34,L+.52,.45,.82,stone)
 p(L/2,H-.1,.43,L+.83,.12,1.17,chalk)
 for(let x=.35;x<L;x+=.75)p(x,H-.72,.29,.23,.34,.46,stone)
 if(belt){
  const h=H-6.26
  for(const y of [h-.22,h+.22])p(L/2,y,.22,L,.088,.34,stone)
  for(let x=.41;x<L;x+=.93)p(x,h,.18,.27,.27,.28,stone,Math.PI/4)
 }
}
function seat(p:Panel,x:number,d:number){
 const rust='#a7493c'
 p(x,.51,d,.53,.08,.56,rust)
 for(const s of [-1,1]){
  p(x+s*.23,.28,d,.05,.76,.055,rust,s*.48)
  p(x+s*.24,.73,d-.22,.042,.53,.055,rust)
 }
 p(x,.9,d-.22,.54,.165,.047,rust)
}
function rosette(p:Panel,x:number,y:number,r:number){
 for(let i=0;i<6;i++)p(x,y,.29,r*2,r*.55,.15,stone,Math.PI*i/6)
 for(let i=0;i<6;i++)p(x,y,.365,r*1.62,r*.45,.085,chalk,Math.PI*i/6)
}
function gate(p:Panel,x:number){
 fan(p,x,3.53,2.52,'#392d27',chalk)
 for(const s of [-1,1])p(x+s*2.59,1.76,.33,.27,3.56,.25,chalk)
 fence(p,x,4.95,.44)
}
function shelter(p:Panel,x:number,d:number){
 for(const s of [-1,1])p(x+3.7*s,1.36,d,.13,2.78,.14,iron)
 p(x,2.76,d+.53,7.98,.17,1.77,stone)
 p(x,1.38,d,7.38,2.61,.079,'glass')
 p(x,.52,d+.4,4.35,.1,.51,brown)
 for(const s of [-1,1])p(x+1.87*s,.21,d+.4,.1,.51,.46,iron)
}
function shop(p:Panel,x:number,w:number,entry=false,frame=chalk){
 const h=entry?3.25:2.6
 windowBay(p,x,3.27-h/2,w,h,frame)
 fan(p,x,3.26,w*.5,'glass',frame,.31)
 p(x,3.26+w*.24,.39,.088,w*.5,.1,frame)
 if(entry){
  for(let j=0;j<3;j++)p(x,.23-.09*j,.72+j*.31,w+.36,.25,.38,stone)
  p(x+.19,1.25,.42,.05,.59,.14,gold)
 }
}
function plinth(p:Panel,L:number,h=1.19,c=wine){
 p(L/2,h/2-.12,.074,L,h+.35,.2,c)
 p(L/2,h,.15,L,.14,.36,c)
}
function residential(p:Panel,L:number,n:number,entry:number,base=wine,frame=chalk){
 plinth(p,L,1.23,base)
 p(L/2,4.39,.28,L,.068,.092,'#cfaa54')
 for(let i=0;i<n;i++){
  const x=(i+.5)*L/n
  if(entry===i){portal(p,x);continue}
  p(x,2.58,.18,1.87,2.61,.17,chalk)
  fan(p,x,3.87,.88)
  windowBay(p,x,2.67,1.55,1.97,i%3?frame:brown)
  p(x,.59,.22,1.41,.64,.11,iron)
  for(let k=-2;k<=2;k++)p(x+k*.23,.58,.31,.041,.65,.07,'#8c8981')
  if(i%4===2){
   p(x+1.43,3.25,.39,.72,.48,.64,'#c3bfb3')
   p(x+1.41,3.25,.72,.41,.35,.058,'#787773')
  }
 }
 for(const x of [L*.29,L*.74])p(x,5.61,.42,.113,11.4,.125,'#a6a6a3')
}
function dormer(p:Panel,x:number,h:number,round:boolean){
 const w=round?2.74:1.9
 p(x,h+.47,.05,w,1.33,.37,honey)
 if(round)fan(p,x,h+1.08,w/2,honey,stone)
 else for(const s of [-1,1])p(x+.58*s,h+1.28,.19,1.28,.13,.73,chalk,-s*.26)
 windowBay(p,x,h+.66,1.02,1.05,chalk)
}
function cottages(n:number,pattern:string,dormers=0,extra?:Row):Row{
 return (L,H,p,l)=>{
  residential(p,L,n,(n-1)/2)
  for(const x of [.21,.36,.5,.65,.8])stack(p,L*x,5.93,2,x<.5?pattern:pattern.split('').reverse().join(''))
  for(const x of [.28,L-.28])for(let i=0;i<H;i++)p(x,i+.35,.18,i%2?.48:.69,.97,.25,chalk)
  p(L/2,H-.3,.3,L+.5,.48,.76,stone)
  for(let i=0;i<dormers;i++)dormer(p,(i+.5)*L/dormers,H,dormers===3)
  extra?.(L,H,p,l)
 }
}
export const peski:Street={
 facades:{
  w295024574:{style:'russet',colors:['#ca8959']},
  w27892130:{style:'russet',colors:['#c29466']},
  w27892129:{style:'russet',colors:['#c6935e']},
  w27892126:{style:'russet',colors:['#bc925f']},
  w27892123:{style:'russet',colors:['#ba9366']},
  w27892127:{style:'russet',colors:['#b99970']},
  w27892128:{style:'russet',colors:['#b79568']},
  w35013323:{style:'russet',colors:['#bd9463']},
  w35013324:{style:'russet',colors:['#bd976a']},
  w99827424:{style:'russet',colors:['#b56137']},
  w27921470:{style:'russet',colors:['#b59268']},
  w35014609:{style:'ivory',colors:['#bf5f49']},
  w24968396:{style:'ivory',colors:['#e5d1a5']},
  w35014354:{style:'russet',colors:['#aa483c']},
  w35014501:{style:'russet',colors:['#ba9267']},
  w289283393:{style:'russet',colors:['#b69468']},
  w289283394:{style:'russet',colors:['#bf9c74']},
  w55494710:{style:'russet',colors:['#c69c60']},
  w27931750:{style:'russet',colors:['#ca9f6b']},
  w289283392:{style:'russet',colors:['#c7a376']},
  w289283396:{style:'russet',colors:['#bd966c']},
  w28046160:{style:'russet',colors:['#dbcda9']},
  w289283395:{style:'russet',colors:['#c69c69']},
  w27931625:{style:'russet',colors:['#dfcdac']},
  w28046161:{style:'russet',colors:['#c9955f']},
  w546747567:{style:'russet',colors:['#b38d69']},
  w160417640:{style:'russet',colors:['#c59c73']},
  w160417641:{style:'ivory',colors:['#e3d9c1']},
  w160417642:{style:'ivory',colors:['#d5c7b0']},
  w55494362:{style:'ivory',colors:['#eae1cb']},
  w46946556:{style:'russet',colors:['#d9a670']},
  w46946548:{style:'russet',colors:['#bf744e']},
 },
 estimatedRetail:{w27931625:[0,1],w289283392:[2],w27892127:[9],w24968396:[6],w35013324:[8],w35014501:[0],w28046161:[0]},
 trees:[
  // 9
  [3215.19,-3053.27,14,2.9],[3209.32,-3054.89,13,4.1],[3211.76,-3047.14,12,3.43],[3207.07,-3038.29,13,3.96],[3201.21,-3039.92,13,4.1],[3205.49,-3032.41,10,2.9],[3200.8,-3023.57,11,3.43],[3194.94,-3025.19,13,4.1],[3197.8,-3018.35,14,3.96],
  // 12
  [3020.24,-2807.33,7,2.9],[3021.96,-2809.84,13,3.43],[3023.27,-2811.44,12,3.96],[3032.77,-2834.59,10,2.9],[3034.91,-2838.01,11,3.43],[3036.63,-2840.52,11,3.96],
  // 14
  [2931.89,-2570.6,4,1.8],[2935.27,-2575.66,3,1.8],[2936,-2579.72,3.1,1.6],[2938.55,-2582.96,3.5,1.8],[2941.43,-2589.34,10,3.2],[2941.34,-2591.57,2.9,1.6],[2943.89,-2594.81,3.2,1.9],
  [2942.89,-2597.46,7,2.9],[2948.71,-2609.1,3.8,1.42],[2950.41,-2611.62,4.4,1.64],[2950.7,-2614.78,3.2,1.2],[2952.4,-2617.3,3.8,1.42],[2954.52,-2620.74,12,3.96],[2955.62,-2625.72,14,2.9],[2958.15,-2630.07,10,3.43],
  // 15
  [3116.94,-2807.99,13,2.9],[3114.31,-2802.78,10,3.43],[3111.72,-2798.48,12,3.96],[3109.7,-2792.65,15,2.9],[3102.83,-2778.34,10,3.43],[3100.65,-2774.95,11,3.96],[3098.65,-2769.17,14,2.9],[3097.3,-2766.58,14,3.43],
  // 18
  [2847.22,-2360.05,12,2.9],[2853.09,-2358.43,13,4.1],[2849.81,-2364.36,14,3.43],[2852.81,-2369.58,11,3.96],[2858.67,-2367.96,13,4.1],[2853.56,-2373.65,12,2.9],[2856.14,-2377.96,14,3.43],[2862,-2376.34,13,4.1],[2858.3,-2381.37,15,3.96],[2859.89,-2387.25,12,2.9],[2865.75,-2385.62,13,4.1],[2862.05,-2390.66,13,3.43],[2863.78,-2393.16,13,3.96],[2869.64,-2391.53,13,4.1],[2864.95,-2398.13,15,2.9],[2867.53,-2402.44,11,3.43],[2873.39,-2400.82,13,4.1],[2870.11,-2406.75,13,3.96],
  // 22
  [2674.11,-2239.9,12,2.9],[2678.08,-2240.6,13,3.43],[2686.82,-2242.8,13,3.96],[2691.28,-2245.28,15,2.9],[2694.3,-2245.69,15,3.43],[2701.14,-2247.28,13,3.96],[2705.6,-2249.77,15,2.9],[2709.57,-2250.47,10,3.43],
  // 24
  [2606.81,-2215.27,14,2.9],[2613.65,-2216.82,12,3.43],[2619.54,-2218.08,4.4,1.64],[2624.02,-2220.54,3.2,1.2],[2628.95,-2221.5,3.8,1.42],[2632.93,-2222.17,4.4,1.64],[2637.41,-2224.63,10,2.9],[2642.34,-2225.6,12,3.43],[2649.19,-2227.15,10,3.96],
  // 26
  [2544.2,-2193.56,13,2.9],[2550.11,-2194.75,10,3.43],[2555.05,-2195.66,12,3.96],[2560.51,-2198.35,15,2.9],[2564.5,-2198.98,10,3.43],[2569.44,-2199.89,12,3.96],[2573.94,-2202.3,3.2,1.2],[2576.97,-2202.65,3.8,1.42],[2579.99,-2202.99,4.4,1.64],
  // 8 к3
  [3161.24,-3054.15,11,2.9],[3167.11,-3052.54,13,4.1],[3163.81,-3058.47,13,3.43],[3166.38,-3062.79,15,3.96],[3172.25,-3061.18,13,4.1],[3167.53,-3067.77,11,2.9],[3170.94,-3073.9,15,3.43],[3176.81,-3072.3,13,4.1],
  // 10 с1
  [3059.65,-2864,10,2.9],[3061.35,-2866.53,10,3.43],[3063.45,-2869.97,11,3.96],[3065.76,-2877.7,10,2.9],[3067.05,-2879.32,15,3.43],
  // 16/1
  [2917.38,-2518.86,11,2.9],[2920.06,-2523.11,13,3.43],[2922.74,-2527.37,15,3.96],[2924.91,-2534.1,13,2.9],[2927.59,-2538.35,15,3.43],
  // 16 к1
  [2886,-2455.51,11,2.9],[2891.87,-2453.93,13,4.1],[2888.55,-2459.84,13,3.43],[2891.1,-2464.18,15,3.96],[2896.97,-2462.59,13,4.1],[2891.82,-2468.25,10,2.9],[2894.37,-2472.58,12,3.43],[2900.24,-2470.99,13,4.1],[2896.92,-2476.91,14,3.96],[2898.47,-2482.8,11,2.9],[2904.35,-2481.21,13,4.1],[2901.03,-2487.13,13,3.43],[2903.99,-2492.37,10,3.96],[2909.87,-2490.78,13,4.1],[2905.13,-2497.35,12,2.9],
  // 16 к2
  [2877.71,-2427.99,11,2.9],[2883.58,-2426.41,13,4.1],[2880.26,-2432.32,13,3.43],[2882.81,-2436.65,15,3.96],[2888.68,-2435.07,13,4.1],[2883.94,-2441.63,11,2.9],[2886.08,-2445.06,12,3.43],[2891.95,-2443.47,13,4.1],
  // 19 к3 и 19 к2
  [2949.25,-2498.21,12.8,3.2],[2944.1,-2476.79,4.2,1.6],
  // 19 к1
  [2923.43,-2419.91,3.2,1.2],[2921.33,-2416.46,3.8,1.42],[2919.24,-2413.01,4.4,1.64],
  // 21 к1
  [2903.11,-2392.55,3.2,1.2],[2900.21,-2387.27,3.8,1.42],[2897.71,-2382.9,4.4,1.64],[2896.24,-2377,3.2,1.2],[2894.15,-2373.55,3.8,1.42],[2890.04,-2365.52,4.4,1.64],[2888.56,-2359.61,3.2,1.2],[2886.47,-2356.17,3.8,1.42],[2883.98,-2351.8,4.4,1.64],
  // 20/10 к1
  [2816.59,-2283.21,12,2.9],[2818.73,-2286.63,13,3.43],[2821.7,-2291.87,10,3.96],[2823.26,-2297.76,13,2.9],[2826.23,-2303,10,3.43],[2829.62,-2309.14,14,3.96],[2831.18,-2315.03,11,2.9],[2834.99,-2322.08,10,3.43],[2837.54,-2326.41,12,3.96],
  // 20/10 к2
  [2760.22,-2269.55,10,2.9],[2766.12,-2270.77,13,3.43],[2772.01,-2272,10,3.96],[2777.46,-2274.71,13,2.9],[2782.4,-2275.65,15,3.43],
  // 25/23
  [2700.99,-2224.77,12,2.9],[2688.47,-2221.26,10,3.43],[2679.74,-2218.98,10,3.96],[2675.31,-2216.45,12,2.9],[2667.53,-2214.48,11,3.43],[2661.67,-2213.13,14,3.96],[2651.52,-2208.75,10,2.9],
 ],
 detail({span}){
  span('w568494886-p2',5,0,(L,H,p)=>{
   p(11.56,.49,.19,12.58,1.07,.29,'#8c8580')
   // The second opening spans the gap between the ground-floor parts.
   // The one adjoining the neighbouring house has a closed iron gate.
   p(2.6,1.82,.24,4.27,3.76,.17,'#392d27')
   for(const x of [2.6,20.39]){
    fan(p,x,3.62,2.13,'#49342c',stone,.39)
    for(const s of [-1,1])p(x+s*2.18,1.85,.43,.25,3.76,.31,stone)
    for(let i=0;i<14;i++){
     const a=(i+.5)*Math.PI/14
     p(x+2.43*Math.cos(a),3.62+2.43*Math.sin(a),.41,.57,.22,.29,stone,a-Math.PI/2)
    }
    fence(p,x,4.1,.53)
   }
   const x=11.54
   portal(p,x,brown,false)
   fan(p,x,5.01,.65,'glass',stone,.45)
   p(x,4.73,.48,1.41,.66,.14,'glass')
   p(x,5,.62,1.36,.1,.14,stone)
   p(L/2,6.46,.23,L,.41,.62,stone)
   for(const d of [7.02,15.83]){
    for(let i=0;i<2;i++)windowBay(p,d,2.24+3.16*i,1.26,1.84,brown,.34)
    for(let y=6.56;y<H-1;y+=3.09){
     p(d,y,.56,2.52,.21,1.14,stone)
     for(let j=-4;j<=4;j++)p(d+j*.26,y+.51,1.1,.11,.94,.16,chalk)
     p(d,y+1.04,1.08,2.54,.17,.28,stone)
    }
   }
  },true)
  span('w295024574',0,16,(L,H,p)=>{
   plinth(p,L,1.03,'#958c7b')
   for(const x of [8.3,30.22]){
    portal(p,x,brown,false)
    for(const s of [-1,1])p(x+s*1.06,3.98,.43,2.36,.19,.81,chalk,-s*.35)
    fan(p,x,5.19,.7,'glass',stone)
    p(x,4.95,.36,1.37,.52,.14,'glass')
    p(x,5.19,.48,1.36,.1,.14,stone)
    for(const s of [-1,1]){
     const u=x+5*s
     for(let i=0;i<2;i++)for(const delta of [-.96,.96])windowBay(p,u+delta,2.41+i*3.17,1.21,1.72,brown)
     p(u,13.85,.49,4.03,14.82,1.27,stone)
     for(let j=0;j<5;j++){
      p(u,6.56+j*3.13,.73,4.49,.32,1.31,chalk)
      windowBay(p,u,8.2+j*3.13,2.87,1.94,brown,1.19)
     }
    }
   }
   shelter(p,22.57,1.04)
  },true)
  span('w27892130',1,7,cottages(13,'bo'),true)
  span('w27892129',3,2,cottages(13,'ow',3),true)
  span('w27892126',1,0,cottages(13,'ww',3,(L,H,p,l)=>{
   sign(p,l,L*.73,.72,2.5,.35,'ПЛИТКА',wine)
   sign(p,l,L*.385,3.99,1.77,.47,'ПРОДУКТЫ',honey,red)
   sign(p,l,L*.615,3.99,1.67,.47,'ТАБАК',honey,blue)
   sign(p,l,9.58,4.1,1.58,.45,'ХЛЕБ',brown,stone)
   for(let s=0;s<2;s++)for(let j=0;j<5;j++)p(8+j*.46,2.41,.34,.055,2.22,.08,brown,s?.31:-.31)
  }),true)
  span('w27892123',3,2,cottages(13,'bw',0,(L,H,p)=>{
   for(let i=0;i<6;i++)p(L-1.91,.09+i*.18,2.27-i*.32,2.71,.23,.38,stone)
   for(const s of [-1,1])p(L-1.91+s*1.32,1.58,1.5,.12,.12,2.45,chalk)
  }),true)
  span('w27892127',9,8,(L,H,p)=>{
   p(L/2,H-.31,.14,L,.51,.46,stone)
   shelter(p,4.47,26.7)
  },true)
  span('w27892128',3,2,(L,H,p)=>{
   plinth(p,L,1.32,'#574441')
   for(let i=0;i<12;i++)windowBay(p,2+4.08*i,2.7,1.58,1.95)
   for(const y of [2,5,8,11])p(6,y,.47,12,.19,.77,brown)
   for(const x of [.3,3,6,9,11.7])p(x,5.68,.79,.067,11.53,.08,iron)
  },true)
  span('w35013323',9,7,cottages(13,'bw',14,(L,H,p,l)=>{
   sign(p,l,L*.5,2.99,2.5,.49,'OZON','#432b47','#efebed',.77)
  }),true)
  span('w35013324',4,3,cottages(15,'ob'),true)
  span('w99827424',0,4,(L,H,p,l)=>{
   p(L/2,1.53,.06,L,3.17,.17,'#aa4b29')
   for(let i=0;i<9;i++)p(L*i/9+.6,1.44,.18,.047,2.89,.15,brown)
   for(const x of [3,L-3])windowBay(p,x,1.47,3.15,1.86,iron)
   windowBay(p,L*.55,1.24,2.17,2.49,brown)
   p(L/2,H-.33,.79,L,.25,1.83,'#466046')
   sign(p,l,L*.63,H+.27,7.46,.76,'ПАРК КАФЕ',brown,stone)
  },true)
  span('w27921470',2,1,(L,H,p,l)=>{
   residential(p,L,11,7,'#814d3e',brown)
   sign(p,l,21.53,.97,3.34,.34,'ДОМ БЫТА',plum)
   sign(p,l,25.84,.97,5.11,.34,'ПАРИКМАХЕРСКАЯ',plum)
   for(const u of [4.1,11.9,21.5,29.3])stack(p,u,6.4,4,'bog')
  },true)
  span('w27921470-p2',2,1,(L,H,p)=>{
   fan(p,3.46,3.68,2.37,'#493830',chalk)
   for(const s of [-1,1])p(3.46+s*2.44,1.81,.29,.24,3.7,.29,stone)
   fence(p,3.46,4.66,.39)
  },true)
  // The square patterned end wall is visible from the crossing.
  span('w35014609',6,5,(L,H,p)=>{
   p(L/2,(H+2.88)/2,.16,L,H-2.88,.42,'#bf634c')
   const step=L/6
   for(const s of [-1,1])for(let i=-1;i<=6;i++){
    // Clip each diagonal to the facade.
    const x=i*step,z=6.7,bottom=Math.max(3,z-(s>0?x:L-x)),top=Math.min(H,z+(s>0?L-x:x))
    if(top<=bottom)continue
    const mid=(top+bottom)/2
    p(x+s*(mid-z),mid,.43,Math.SQRT2*(top-bottom),.44,.125,'#efcd98',s*Math.PI/4)
   }
   for(let i=0;i<6;i++)p((i+.48)*step,H-.79,.52,.92,.88,.16,iron,Math.PI/4)
   p(L/2,6.77,.53,L*.53,3.53,.18,plum)
   for(let i=0;i<4;i++)p(L*(.308+i*.128),6.77,.64,L*.126,3.21,.11,'#d1c9be')
   p(L/2,1.45,.15,L,3.17,.34,'#76534a')
   p(L/2,3.01,1.35,L+3,.33,3.83,iron)
   for(const f of [.22,.78])windowBay(p,L*f,1.61,7.84,1.55,stone)
   windowBay(p,L/2,1.26,3.4,2.48,iron)
   for(const x of [L*.32,L*.68])p(x,1.37,2.55,.19,3,.23,iron)
   for(const x of [5,L-5])fence(p,x,10,34)
  },true)
  span('w24968396',5,4,(L,H,p,l)=>{
   plinth(p,L,.57)
   p(L/2,4.85,.21,L,.09,.105,'#d4a447')
   for(let i=0;i<8;i++){
    const x=2.45+i*4.23
    if(i<2||i%2===0)shop(p,x,2.08,i<2)
    else windowBay(p,x,1.89,2.2,2.45)
    if(i>1&&i<7)p(x,1.95,.395,.91,1.41,.04,i%2?plum:'#385270')
   }
   p(6.68,3.14,.88,2.45,.21,1.87,blue)
   ;['АВТОМАГ','МАСЛА','АВТОЗАПЧАСТИ','ХИМИЯ','ИНСТРУМЕНТ'].forEach((s,i)=>
    sign(p,l,6.68+i*4.23,3.95,i===2?4.41:3.83,.64,s,blue))
   sign(p,l,4.56,4,.63,.68,'24',blue)
   for(let i=0;i<9;i++)p(2.2+i*3.86,6.67,.15,1.81,.09,.34,stone)
  },true)
  span('w24968396',6,5,(L,H,p)=>{
   plinth(p,L,.57)
   for(const x of [3.61,8.34,13.12]){
    windowBay(p,x,2.13,2.32,2.78,brown)
    if(x!==8.34)fan(p,x,3.54,1.18,'glass')
   }
   p(L/2,4.85,.21,L,.09,.105,'#d4a447')
   p(L*.72,4.25,.39,4.73,.38,.36,'#6d8831')
  },true)
  span('w35014354',2,0,(L,H,p)=>{
   p(L/2,H/2,.15,L,H+.2,.39,'#a64636')
   for(const y of [4.28,12.62,H-.39])p(L/2,y,.43,L+.4,.48,.59,stone)
   for(let i=0;i<15;i++){
    const x=L/2+(i-7)*2.74+(Math.floor(i/3)-2)*1.66
    p(x,8.61,.38,2.09,2.53,.21,stone)
    for(const y of [2.21,6.39,10.55,14.67])windowBay(p,x,y,1.81,2.52,brown,.45)
    fan(p,x,15.94,1.05,stone,chalk,.55)
   }
   windowBay(p,L/2,1.82,5.23,3.58,iron,.65)
   p(L/2,4.48,1.08,9.6,.45,2.14,stone)
   p(L/2,3.8,.71,4.94,.46,.32,iron)
   p(L/2,3.83,.92,4.51,.21,.11,red)
   for(const x of [9.48,L-9.48])fence(p,x,19,17.3)
  },true)
  span('w35014501',4,3,(L,H,p)=>{
   residential(p,L,9,2)
   stack(p,9.03,6.61,3,'gbo')
   stack(p,23.37,5.1,4,'obw')
   for(const u of [12.74,16.23,19.79,26.86])p(u,.66,.51,1.83,.69,.41,'#acb4b7')
  },true)
  span('w289283393-p1',6,4,(L,H,p)=>{
   residential(p,L,5,-1)
   stack(p,L*.34,6.33,5,'gbw')
  },true)
  span('w591798679',1,0,(L,H,p)=>{
   residential(p,L,3,2)
   stack(p,L*.24,6.37,5,'wbo')
   stack(p,L*.81,5.16,6,'bww')
  },true)
  span('w289283393',4,2,(L,H,p)=>{
   residential(p,L,6,-1)
   for(const x of [3.4,10.37,18.46])stack(p,x,6.4,5,'wbw')
  },true)
  span('w289283394',0,10,(L,H,p,l)=>{
   residential(p,L,9,6)
   for(const x of [3.73,9.68,15.41,21.53,29.33])stack(p,x,6.45,4,'obw')
   sign(p,l,16.78,3.45,1.4,.66,'17 к3',blue)
  },true)
  span('w55494710',4,3,(L,H,p,l)=>{
   plinth(p,L,.56)
   p(L/2,2.84,.13,L,4.38,.18,'#ecd7a8')
   for(let i=0;i<5;i++)shop(p,(i+.5)*L/5,2.64,i===1,iron)
   sign(p,l,L*.3,4.91,3.06,.56,'КОЛХИ','#543832')
   for(let i=0;i<5;i++)p(L*.3,.11+i*.149,2.1-i*.31,3.81,.25,.37,'#955b47')
   for(const f of [.11,.46,.79])stack(p,L*f,6.61,6,'obwgbo')
   for(const f of [.29,.64])fan(p,L*f,H-4.34,.94,stone)
   cornice(p,L,H)
  },true)
  span('w289283392-p3',1,0,(L,H,p)=>{
   cornice(p,L,H)
   for(const f of [.09,.26,.49,.72,.87])stack(p,L*f,6.45,6,'wbbogo')
  },true)
  span('w289283392',2,1,(L,H,p)=>{
   shelter(p,L-4.46,21.4)
   for(const x of [3,7.4,15,19,24.7,35.6,40.1,47.7])p(x,1.24,6.5,3.21,2.57,1.58,'#4d6234')
   // The pharmacy cross is visible between the trees. The names stay on the map layer.
   for(const s of [0,1])p(8.03,3.34,.67,s?.86:.23,s?.23:.86,.24,'#50bc59')
   p(42.07,3.43,.87,4.64,.28,1.88,'#816887')
  },true)
  span('w28046160',5,4,(L,H,p)=>{
   plinth(p,L,1.22,'#c4afa3')
   cornice(p,L,H,false)
   for(const x of [4.72,13.4,19.3])stack(p,x,5.92,3,'obb')
   for(let i=0;i<8;i++)p(2.66*i+1.1,1.42,4.2,2.57,2.87-.27*(i%3),2.28,'#4c6033')
  },true)
  span('w27931750',5,3,(L,H,p,l)=>{
   plinth(p,L,.42)
   p(5.04,2.69,.131,10.12,4.37,.18,stone)
   for(let i=0;i<7;i++){
    const x=1.68+i*3.19
    shop(p,x,2.55,i===2)
    if(i>2)fan(p,x,3.25,1.285,'#dcb269',chalk,.49)
   }
   sign(p,l,4.88,5.08,5.67,.64,'МАГНОЛИЯ',honey,'#53623c')
   for(const s of [-1,1])p(1.49+s*.18,5.09,.68,.48,.15,.1,'#63773b',s*.43)
   sign(p,l,12.84,5.16,4.04,.43,'Улыбка радуги',honey,red)
   ;['#cd3832','#fba13c','#e5be1c','#81b246','#649dc4','#9952a3'].forEach((c,i)=>p(11.42+.58*i,4.86,.62,.51,.11,.19,c))
   sign(p,l,16.76,4.99,3.28,.36,'КОСМЕТИКА','#98805e')
   sign(p,l,20.53,4.99,3.84,.36,'БЫТОВАЯ ХИМИЯ','#98805e')
   const edge=22.65
   p((L+edge)/2,2.04,.24,L-edge,4.25,.27,'#392622')
   for(let i=0;i<2;i++){
    const x=edge+(i+.5)*(L-edge)/2
    const q:Panel=(u,y,d,...rest)=>p(u,y,d+.24,...rest)
    shop(q,x,2.91,true,brown)
    fan(p,x,3.25,1.48,'glass',chalk,.56)
   }
   for(const x of [edge+.23,L-.24,(L+edge)/2]){
    p(x,2.14,.55,.39,4.38,.4,stone)
    for(const s of [-1,1])p(x+.13*s,1.98,.77,.039,3.84,.06,brown)
    for(const y of [.26,3.86])p(x,y,.8,.21,.21,.094,brown,Math.PI/4)
   }
   p((L+edge)/2,4.87,.55,L-edge+.51,.78,.83,stone)
   for(const y of [4.48,5.28])p((L+edge)/2,y,.63,L-edge+.66,.13,1.02,brown)
   sign(p,l,(L+edge)/2,4.87,5.27,.56,'КАФЕ    ГОЛУБКА',stone,'#b18237',1.03)
   for(const x of [21.2,22.1,28.8,29.76])seat(p,x,1.58)
   for(const x of [7.73,21.41,26.61])stack(p,x,8.43,3,'wow')
  },true)
  span('w289283396',4,3,(L,H,p,l)=>{
   residential(p,L,13,6)
   const x=L/2
   sign(p,l,x,2.97,2.26,.39,'ЦВЕТОЧНАЯ','#322625',chalk,.78)
   sign(p,l,x,2.60,2.26,.35,'КУЛЬТУРА','#322625',chalk,.78)
   for(const s of [-1,1]){
    p(x+s*1.39,2.77,.81,.09,.11,.57,iron)
    p(x+s*1.39,2.63,1.06,.21,.23,.24,'#ffdb92')
    p(x+s*3.31,.4,1.68,1.52,.78,.79,'#796962')
    for(let i=0;i<6;i++)p(x+s*3.29+i*.21-.53,.84+i%2*.14,1.64,.19,.29,.22,i%2?'#887849':'#ad5250')
   }
   for(let i=0;i<4;i++)p(x,.09+i*.11,2.41-i*.36,5.62,.25,.46,'#997c6d')
   for(const u of [x-2.23,x-1.61])seat(p,u,1.67)
   p(x+2.17,1.12,1.85,.97,1.45,.16,red,.07)
   p(x+2.17,1.12,1.95,.76,1.22,.054,chalk,.07)
   for(const u of [4.95,11.42,21.5,31.64,38.67])stack(p,u,6.72,6,'bowobw')
   p(L/2,16.14,.15,L,.58,.51,stone)
  },true)
  // The building is split above and below the through passages.
  span('w289283396-p3',6,3,(L,H,p)=>{
   gate(p,3.53)
   gate(p,L-3.51)
  },true)
  span('w289283395',2,1,(L,H,p)=>{
   residential(p,L,9,-1)
   for(const u of [4.72,14.22,23.13])stack(p,u,6.18,3,'wbw')
  },true)
  span('w27931625',0,10,(L,H,p)=>{
   cornice(p,L,H,false)
   p(L*.33,3.63,.6,8.17,.34,1.17,'#516e46')
   p(L*.73,3.58,.49,7.5,.27,1.05,chalk)
  },true)
  span('w28046161',12,11,(L,H,p,l)=>{
   const ochre='#e8c974'
   p(L/2,2.67,.092,L,5.37,.22,ochre)
   plinth(p,L,.49)
   const step=L/13
   for(let i=0;i<12;i++){
    const x=(i+1)*step
    if(i%3!==1)shop(p,x,2.84)
    else {
     windowBay(p,x,1.41,2.06,2.82)
     rosette(p,x,3.75,.71)
     for(let j=0;j<3;j++)p(x,.35-j*.1,.72+j*.37,2.94,.28,.43,stone)
    }
   }
   sign(p,l,step*1.33,5.02,4.49,.59,'ЕРМОЛИНО',ochre,red)
   sign(p,l,step*2.99,5.05,2.64,.56,'ИКОРНЫЙ','#2d4046')
   p(step*2.99,4.71,.62,2.62,.13,.18,red)
   sign(p,l,step*3.67,5.03,2.14,.43,'СЫРЫ','#907949')
   sign(p,l,step*4.91,5.07,2.27,.45,'ФРУКТЫ',ochre,'#257839')
   sign(p,l,step*5.61,5.02,2.48,.56,'ХЛЕБ','#915237')
   sign(p,l,step*6.21,5.02,2.45,.62,'ТАБАК',ochre,red)
   for(const s of [-1,1])sign(p,l,step*7.29+s*1.52,5.03,3.02,.76,'ВкусВилл','#673d2d','#8ed14c',.78)
   sign(p,l,step*10,3.07,2.68,.43,'ВкусВилл','#4a432f','#91ca62')
   sign(p,l,1.36,1.77,2.52,.5,'OZON','#472c56')
   for(const f of [.12,.31,.5,.69,.88])stack(p,L*f,8.41,4,'wbww')
   p(L/2,15.29,.14,L,.48,.42,stone)
   for(let i=1;i<13;i++)fan(p,step*i,18.05,.76,stone)
   for(const x of [.23,L-.23])for(let y=0;y<22;y++)p(x,y+.48,.14,y%2?.5:.76,.93,.21,chalk)
  },true)
  span('w546747567',2,1,(L,H,p)=>{
   cornice(p,L,H,false)
   portal(p,6.21,brown,false)
   for(const x of [8.39,17.44,27.2,39.27,47.63])stack(p,x,6.4,6,'wboobw')
   for(let i=0;i<15;i++)if(i!==1)windowBay(p,1.78+3.63*i,2.02,1.73,2.37)
   for(const x of [.4,L-.4])for(let j=0;j<25;j++)p(x,j+.44,.16,j%2?.86:.55,.92,.26,'#ceb799')
  },true)
  const corner:Row=(L,H,p)=>{
   cornice(p,L,H)
   p(L/2,2.27,.07,L,4.82,.18,'#e4dabc')
   for(let i=0;i<9;i++)shop(p,(i+.5)*L/9,2.48)
   for(let i=0;i<4;i++)stack(p,(i+.57)*L/4,6.48,6,i%2?'owb':'wbo')
   for(const x of [.31,L-.31])for(let j=0;j<25;j++)p(x,j+.47,.16,j%2?.62:.95,.94,.26,'#ddbd96')
  }
  span('w160417640',5,4,corner,true)
  span('w160417640',4,2,(L,H,p,l)=>{
   corner(L,H,p,l)
   const x=L/6
   windowBay(p,x,1.44,2.3,2.8,iron,.39)
   p(x,3.12,1.14,4.71,.37,2.35,'#edbf27')
   p(x,3.35,1.11,4.95,.12,2.55,'#ffdc57')
   for(const s of [-1,1])p(x+s*2.26,3.24,.98,.076,.09,1.85,iron)
  },true)
  // Deep red semi-basement, rusticated light surround. Some bays share
  // a single moulding extending around the windows on two floors.
  function court(p:Panel,L:number,n:number,bg:string,high:number){
   plinth(p,L,high)
   p(L/2,high+2.85,.1,L,5.56,.17,bg)
   for(let i=0;i<n;i++){
    const x=(i+.5)*L/n
    p(x,.63,.26,1.51,.69,.11,iron)
    for(let k=-3;k<=3;k++)p(x+.22*k,.62,.36,.041,.69,.065,'#aaa093')
    if(i%3!==1)p(x,.33,.68,1.81,.14,.83,'#ab9791')
    if(i%3===2){
     p(x,high+2.68,.22,2.12,5.42,.18,chalk)
     fan(p,x,high+5.32,1.01,chalk,chalk,.34)
    }
    for(const y of [high+1.37,high+4.25])windowBay(p,x,y,1.55,1.9,i%2?stone:chalk,.34)
    if(i%4===0)stack(p,x,high+6.27,3,'bow')
   }
  }
  span('w160417641',1,0,(L,H,p)=>{
   court(p,L,11,'#dacfad',1.23)
   for(const x of [1.3,L-1.3])for(let i=0;i<11;i++)p(x,1.48+.53*i,.24,2.57,.48,.24,'#eae3d5')
   for(const x of [9.17,13.22,16.51,20.17])for(let i=-3;i<=3;i++)p(x+i*.21,2.61,.53,.041,1.87,.065,iron)
  },true)
  span('w160417642',1,0,(L,H,p,l)=>{
   const plaster='#d5c7b0'
   court(p,L,15,plaster,1.72)
   sign(p,l,15.92,4.47,6.06,.54,'ЦЕНТР РАЗВИТИЯ',plaster)
   sign(p,l,23.18,4.43,4.23,.61,'КОЛИБРИ',plaster)
   sign(p,l,29.37,4.46,5.16,.58,'ДЕТСКИЙ САД',plaster)
   for(const s of [-1,1])p(20.23+s*.21,4.44,.65,.18,.63,.15,chalk,-s*.82)
  },true)
  span('w55494362',1,0,(L,H,p)=>{
   court(p,L,12,'#ece5cf',1.41)
   p(20.94,2.49,.69,5.27,5.13,.25,'#6d6557')
   for(let i=0;i<9;i++)p(20.94,2.1+i*.32,.86,5.16,.06,.14,'#786c5d')
  },true)
  span('w46946556',4,3,(L,H,p,l)=>{
   plinth(p,L,.89)
   p(L/2,2.62,.1,L,3.52,.21,'#d6b690')
   windowBay(p,5.16,2.27,2.04,2.22)
   shop(p,9.45,2.56)
   for(const x of [5.16,13.57])rosette(p,x,3.86,.64)
   windowBay(p,13.57,2.05,1.75,2.51,stone)
   sign(p,l,13.57,3.09,1.51,.25,'ПОЧТА РОССИИ','#3b3547')
   for(let i=-3;i<=3;i++)p(13.57+i*.39,3.61-i*i*.043,.88,.43,.108,1.68,iron,-i*.19)
   for(let i=0;i<4;i++)p(13.57,.14+i*.18,2.07-i*.37,2.41,.25,.39,'#8f6e61')
   for(let i=0;i<11;i++)p(12.44+i*.23,.13,2.45,.23,.27,.31,i%2?chalk:iron)
   for(const x of [9.47,23.65,38.4,52.35])stack(p,x,5.32,5,'obwbo')
   for(let i=0;i<10;i++){
    const x=17.91+i*4.34
    windowBay(p,x,2.65,1.72,1.85,brown)
    windowBay(p,x,.67,1.31,1.11,stone)
   }
   p(L-1.55,2.51,.31,.087,4.14,.115,gold)
  },true)
  span('w46946548',2,1,(L,H,p,l)=>{
   p(L/2,1.53,.14,L,3.21,.31,'#cad3b3')
   p(L/2,3.36,.25,L,.46,.69,chalk)
   p(L/2,1.23,.32,2.47,2.49,.18,'#354335')
   sign(p,l,2.31,5.72,2.93,.38,'Новопесчаная   25',blue)
   for(const x of [L*.38,L*.62]){
    windowBay(p,x,5.17,1.23,1.17,stone)
    for(let i=0;i<9;i++){
     const y=6.82+i*3.09
     p(x,y,.45,1.56,.17,.96,stone)
     p(x,y+.59,.9,.91,.95,.097,i%2?'#498670':stone)
     for(const s of [-1,1])p(x+s*.71,y+.59,.86,.061,1.07,.081,iron)
     for(let j=1;j<6;j++)p(x,y+.213*j,.95,1.55,.053,.064,iron)
    }
   }
   fence(p,L/2,L,4.21)
   for(const x of [L*.31,L*.69]){
    p(x,1.27,4.21,.23,2.57,.23,iron)
    p(x,2.69,4.21,.41,.34,.41,'#fff0cd')
   }
  },true)
 }
}
