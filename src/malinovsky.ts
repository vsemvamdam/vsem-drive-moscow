import type {Street} from './street-kit.ts'
import {frame,steps,ac,type Tools,type Put} from './frontage.ts'

type Span=Tools['span']
const retailWing='w135263456'
const block='w27937707',panel='#a2573c',seam='#f1e9d9',slate='#65666a',stone='#b4afa1',warm='#e4c99c'
const steel='#a0a3a3',iron='#33363a',charcoal='#414044',white='#f4f2e9',blue='#275992',yellow='#e8b826'

function base(span:Span,id:number,end=id-1){
 span(block,id,end,(L,H,p)=>{
  p(L/2,3.13,.043,L,6.66,.143,warm)
  p(L/2,.287,.144,L,.694,.154,slate)
  p(L/2,6.403,.241,L+.173,.196,.492,seam)
  for(let x=.15;x<L;x+=1.418)p(x,3.529,.124,.026,5.78,.025,'#bdab8b')
  for(const y of [1.03,1.91,2.79,3.67,4.55,5.43])p(L/2,y,.125,L,.024,.031,'#b6a689')
 },true)
}
function panels(span:Span,id:number,windows=false){
 span(block,id,id-1,(L,H,p)=>{
  const n=Math.max(1,Math.round(L/3.2))
  p(L*.5,(H+6.4)*.5,.043,L,H-6.4,.151,panel)
  for(let i=0;i<=n;i++)p(i*L/n,(H+6.4)*.5,.139,.064,H-6.37,.069,seam)
  for(let i=0;i<13;i++){
   const y=6.4+i*(H-6.4)/13
   p(L/2,y,.152,L+.032,.067,.073,seam)
   if(windows)for(let j=0;j<n;j++)frame(p,L*(j+.5)/n,y+1.669,.183,Math.min(1.67,L/n-.22),1.636,2,white)
  }
  p(L/2,H-.176,.195,L+.135,.355,.406,seam)
 })
}
function stack(p:Put,u:number,w:number,dark=false,open=false){
 const c=dark?'#433735':'#999a99',rim=dark?'#4d4240':white
 for(let i=0;i<13;i++){
  const y=6.442+i*3.171
  p(u,y,.75,w+.146,.158,1.528,rim)
  for(const s of [-1,1]){
   p(u+s*(w/2-.025),y+.604,.733,.115,1.171,1.408,c)
   p(u+s*(w/2-.025),y+2.05,1.427,.082,1.951,.107,rim)
  }
  p(u,y+1.143,1.422,w,.082,.135,rim)
  if(open){
   frame(p,u,y+1.341,.254,w-.294,2.409,2,iron)
   for(let j=-4;j<=4;j++)p(u+j*w/9,y+.592,1.404,.037,1.038,.051,slate)
  }else{
   p(u,y+.594,1.388,w-.024,1.04,.141,i%5===0&&!dark?'#b2b2ad':c)
   frame(p,u,y+2.146,1.383,w-.128,1.939,w>2.3?4:3,rim)
   p(u,y+.631,1.454,.051,1.014,.044,rim)
  }
 }
 p(u,47.612,.787,w+.201,.153,1.659,white)
}
function upper(span:Span){
 for(const edge of [4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31]){
  panels(span,edge,[4,16,20,22,24,28,30].includes(edge))
 }
 span(block,8,7,(L,H,p)=>{
  stack(p,1.782,2.898)
  stack(p,L/2,1.82,false,true)
  stack(p,L-2.056,2.912)
 })
 span(block,12,11,(L,H,p)=>stack(p,1.562,2.759))
 for(const [edge,u] of [[18,3.321],[17,2.374]])span(block,edge,edge-1,(L,H,p)=>stack(p,u,3.274,true))
}

function door(p:Put,u:number,lift:number,width:number,d=.458){
 frame(p,u,1.148+lift,d,width,2.236,2,iron,true)
 for(const j of [-1,1]){
  p(u+j*.119,1.078+lift,d+.152,.038,.558,.059,steel)
  p(u+j*width*.246,1.359+lift,d+.144,.138,.138,.028,yellow)
 }
}
function platform(p:Put,u:number,w:number,entrances:number[],depth=2.122){
 p(u,.311,depth*.5,w,.682,depth,slate)
 p(u,.646,depth*.5,w+.142,.092,depth+.055,steel)
 const n=Math.max(3,Math.floor(w/.74))
 for(let i=0;i<=n;i++){
  const x=u+w*(i/n-.5)
  if(entrances.some(v=>Math.abs(x-v)<.852))continue
  p(x,1.177,depth-.108,.053,1.048,.052,steel)
  const step=w/n
  if(i<n&&!entrances.some(v=>Math.abs(x+step-v)<.852)){
   for(const y of [1.11,1.684])p(x+step*.5,y,depth-.108,step+.035,.062,.068,steel)
  }
 }
}
function frieze(p:Put,u:number,w:number,c:string){
 p(u,3.397,.442,w,.827,.387,c)
 p(u,3.841,.437,w+.043,.102,.541,steel)
 p(u,2.952,.495,w,.08,.532,iron)
 p(u,2.896,.695,w-.217,.041,.117,'#ffebbf')
}
function shops(span:Span){
 // The ground-floor shops occupy the separate two-storey extension in front of the tower.
 for(const i of [20,22,23,24,25,26,27,28,29,30,31])base(span,i)
 for(const [a,b] of [[2,1],[1,0],[0,13]])span(retailWing,a,b,(w,h,p)=>{
  p(w/2,h/2-.13,.055,w+.025,h+.33,.137,warm)
  p(w/2,.31,.145,w,.823,.147,slate)
  p(w/2,h-.116,.16,w+.128,.174,.35,seam)
  for(let x=1;x<w;x+=1.37)p(x,3.862,.129,.03,7.29,.027,'#c9b48e')
  frame(p,w/2,5.368,.31,w-.22,1.84,Math.ceil(w/.96),white)
  p(w/2,4.362,.318,w,.162,.64,stone)
  ac(p,w-.84,4.171,.156)
 },true)
 span(block,31,30,(L,H,p)=>{
  frame(p,L/2,1.677,.251,L-.14,2.451,2,iron,true)
  p(1.08,3.451,.734,.151,.18,.619,iron)
  frieze(p,L/2,L+.059,'#b1322e')
  for(const j of [0,1]){
   p(1.08,3.464,.916,j?.551:1.58,j?1.58:.551,.19,iron)
   p(1.08,3.464,1.033,j?.405:1.438,j?1.438:.405,.082,'#4cdb51')
  }
 })
 span(block,20,19,(L,H,p)=>{
  frame(p,L/2,1.681,.243,L-.258,2.371,6,iron,true)
  frieze(p,1.301,2.631,'#b1322e')
  frieze(p,(L+2.64)/2,L-2.64,charcoal)
 })
 span(retailWing,2,1,(L,H,p,l)=>{
  frame(p,L/2,1.786,.268,L-.157,2.26,5,iron,true)
  frieze(p,L/2,L,charcoal)
  l(L/2,3.39,.656,L-.276,.742,'УНИВЕРМАГ',charcoal,white)
  door(p,1.438,.687,1.678)
  door(p,4.925,.687,1.678)
  for(const u of [2.754,3.621]){
   p(u,2.166,.516,.614,.781,.136,blue)
   for(let i=0;i<4;i++)p(u,2.372-i*.136,.594,.415,.038,.037,white)
  }
  platform(p,L/2,L,[2.563,4.925],1.314)
  steps(p,2.563,1.867,4,1.328)
 },true)
 span(retailWing,1,0,(L,H,p,l)=>{
  const dark=6.62,plum='#714177'
  frame(p,L/2,1.724,.279,L-.117,2.324,6,iron,true)
  frieze(p,dark/2,dark,charcoal)
  l(dark/2,3.401,.662,dark-.08,.757,'МОЛЛ УНИВЕРМАГ',charcoal,white)
  frieze(p,(L+dark)/2,L-dark,plum)
  p(L-1.286,1.987,.412,1.016,1.449,.093,white)
  p(L-1.286,2.376,.477,.773,.12,.055,plum)
  p(L-1.286,1.762,.477,.568,.49,.051,'#d5d9d1')
  door(p,1.658,.695,1.884)
  p(.399,2.132,.516,.418,.756,.125,blue)
  platform(p,3.29,6.59,[1.658])
  steps(p,1.658,2.021,4,2.12)
 },true)
 span(retailWing,0,13,(w,h,p)=>{
  p(2.1,1.3,.19,1.35,2.65,.164,slate)
  p(7.52,1.64,.28,4.15,3.45,.269,slate)
  p(7.52,1.59,.45,3.66,3.09,.136,'#686966')
  for(let j=0;j<14;j++)p(7.52,.14+j*.21,.54,3.61,.025,.036,'#575859')
 },true)
 for(const [i,j] of [[20,19],[14,13]])span(block,i,j,(L,H,p)=>{
  frame(p,L/2,5.166,.267,L-.116,1.55,Math.max(2,Math.round(L/.966)),white)
  p(L/2,4.337,.312,L,.187,.645,stone)
  for(let u=1.064;u<L-.132;u+=2.679)ac(p,u,4.16,.137)
 })
}
function services(span:Span){
 for(let i=4;i<=15;i++)base(span,i)
 span(block,12,11,(L,H,p)=>{
  const x=2.822
  p(x,1.304,.259,1.613,2.632,.174,iron)
  p(x,1.283,.377,1.415,2.493,.078,'#4f504d')
  for(let i=0;i<8;i++)p(x,.448+i*.066,.438,1.151,.035,.069,iron)
  p(x+.581,1.136,.494,.134,.044,.141,steel)
 },true)
 span(block,8,7,(L,H,p)=>{
  const x=2.518
  p(x,1.641,.24,4.012,3.388,.144,iron)
  p(x,1.591,.337,3.684,3.174,.132,'#747575')
  p(x,1.521,.441,.058,3.104,.073,slate)
  for(let i=1;i<17;i++)p(x,i*.183,.444,3.618,.027,.041,'#5e6162')
  for(const u of [6.725,8.669]){
   p(u,1.817,.216,1.606,1.939,.166,iron)
   for(let i=-5;i<=5;i++)p(u+.131*i,1.818,.365,.052,1.884,.098,steel)
   for(const y of [1.257,1.82,2.402])p(u,y,.424,1.611,.056,.086,slate)
  }
 },true)
 span(block,6,5,(L,H,p)=>{
  const m=4.247
  p(m,1.842,.249,2.494,3.58,.182,iron)
  door(p,m,.945,1.974)
  p(m,3.536,1.139,3.173,.274,2.451,slate)
  p(m,3.401,2.286,3.19,.124,.198,steel)
  for(const j of [-1,1]){
   p(m+j*1.376,2.174,1.96,.11,2.42,.121,iron)
   p(m+j*.66,3.379,1.712,.364,.053,.271,'#ffecbf')
  }
  steps(p,m,2.963,6,2.1)
  for(const u of [.427,1.912,6.66]){
   for(let j=0;j<5;j++){
    const w=.678*Math.sqrt(1-(j/5)**2)
    for(const a of [0,.7854])p(u,.049+j*.059,3.089,w*.869,.068,w*.869,yellow,0,a)
   }
  }
 },true)
}
export const malinovsky:Street={
 facades:{[block]:{style:'panel',colors:[panel]},[retailWing]:{style:'ivory',colors:[warm]}},
 // The map suggests two businesses along the other elevations. The close view
 // shows vent grilles in place of the projected shop on edge 8.
 estimatedRetail:{[block]:[44,70]},
 paving:[
  [retailWing,2,1,.1,8.54,0,3.24,'concrete'],[retailWing,1,0,0,10.64,0,4.158,'concrete'],
  [block,8,7,0,9.779,0,2.18,'asphalt'],[block,6,5,.1,6.988,0,4.43,'paving_stones']
 ],
 trees:[
  [1681.9,-2108.34,11.64,3.312],[1683.12,-2103.9,12.916,3.617],[1685.73,-2099.16,10.87,3.249],
  [1685.65,-2095.9,10.47,3.16],[1677.4,-2108.48,11.68,3.02]
 ],
 detail({span}){upper(span);shops(span);services(span)}
}
