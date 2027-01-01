import {chromium} from 'playwright'
import {readFileSync,writeFileSync,mkdirSync,existsSync} from 'node:fs'
const load=p=>JSON.parse(readFileSync(p))
const dir='reports/views/'
mkdirSync(dir,{recursive:true})
const trials=load('reports/trials.json'),{yards}=load('public/data/yards.json'),{buildings}=load('public/data/buildings.json')
const shots=[],dist=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]),angle=(p,q)=>Math.atan2(q[0]-p[0],p[1]-q[1])
function view(id,name,p,q,tilt=.12,extra={}){shots.push({id,name,x:p[0],z:p[1],a:typeof q==='number'?q:angle(p,q),tilt,strict:false,comparison:'Нет геопривязанного эталона с совпадающей камерой',...extra})}
view('top','Основной полигон с окружением',[2000,-2180],0,-Math.PI/2,{y:1940,fov:118})
const landmarks=[
 ['Карамышевский пр., 7',[-795,-539],[-738,-465]],
 ['Троицкий храм с набережной',[-500.496,-334.799],[-550,-305]],
 ['Карамышевская наб., 56',[-282,-67.625],[-212,-65]],
 ['Карамышевская наб., 48',[-195,31],[-123,19]],
 ['Улица Саляма Адиля',[19.637,-5.812],[139,12.9]],
 ['Перинатальный корпус',[173.28,486.832],[208.63,414.414]],
 ['Хорошкола, 9А',[390.01,259.288],[341.497,202.312]],
 ['Хорошкола, 7А',[341.493,382.944],[329.855,291.463]],
 ['Wellton Gold',[417.253,40.952],[466,41]],
 ['Улица Народного Ополчения',[621.53,43.689],[586.738,236.085]],
 ['Проспект Маршала Жукова',[307.198,-252.547],[465,-215]],
 ['Карамышевская наб. с юга',[393.648,514.785],[304.416,515.383]],
 ['Троицкий храм с западной стороны',[-578,-331],[-550.486,-304.94]],
 ['Набережная со стороны к. 2',[-151.43,80.305],[-216.746,6.296]]
]
for(const [i,[name,p,q]] of landmarks.entries())view('eye-'+String(i+1).padStart(2,'0'),name,p,q,[9,10,11,13].includes(i)?.035:[3,8,12].includes(i)?.31:.14)
for(const yard of yards){
 if(yard.id==='D22'){
  const p=yard.walk.path
  view('D22-in',yard.name,p[0],p[1])
  view('D22-yard',yard.name,p.at(-1),[311.575,-177.677])
  continue
 }
 if(yard.id==='D25'){
  view('D25-north',yard.name+' · снаружи с севера',[555,-103],[555.3,-43.31],.39)
  view('D25-east',yard.name+' · снаружи с востока',[614.236,-58.329],[555.3,-43.31],.42)
  continue
 }
 const entry=yard.entries.find(e=>trials.find(t=>t.id===e.id&&!t.strict&&t.ok))
 if(!entry)continue
 const t=trials.find(t=>t.id===entry.id&&!t.strict&&t.ok)
 const tr=load('reports/tracks/free-'+entry.id+'.json')
 const idx=tr.findIndex(o=>dist([o.x,o.z],entry.p)<4.8)
 const c=tr[Math.max(0,idx)],q=tr[Math.min(tr.length-1,Math.max(idx,0)+25)]
 view(yard.id+'-in',yard.name,[c.x,c.z],[q.x,q.z],.074,{trial:t.id,stage:'at_entry'})
 const p=[t.stop.x,t.stop.z]
 const b=buildings.filter(b=>yard.buildings.includes(b.parent)).sort((a,b)=>Math.abs(dist(a.origin,p)-27)-Math.abs(dist(b.origin,p)-27))[0]
 view(yard.id+'-yard',yard.name,p,['D21','D23'].includes(yard.id)?t.stop.a:b?.origin||t.stop.a,.205,{trial:t.id,stage:'destination'})
}
const ends=shots.length
for(const r of trials.filter(t=>!t.ok)){
 let {x,z,a,y}=r.final
 view((r.strict?'city':'free')+'-'+r.id,r.reason,[x,z],a,-.15,{strict:r.strict,trial:r.id,stage:'stopped',y:y+1.18})
}
const segments=[['overview',0,15],['yards-1',15,35],['yards-2',35,55],['yards-3',55,75]]
for(const [key,start,last] of [['north',75,ends],['stops',ends,shots.length]])for(let i=start,j=1;i<last;i+=20,j++)segments.push([key+'-'+j,i,Math.min(i+20,last)])
const browser=await chromium.launch({channel:'msedge',headless:true,args:['--enable-gpu','--use-angle=d3d11']})
try{
 const p=await browser.newPage({viewport:{width:1440,height:810}})
 const errors=[]
 p.on('pageerror',e=>errors.push(String(e)))
 p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,256))})
 await p.goto('http://127.0.0.1:47831/?day')
 await p.waitForFunction(()=>!!window.drive?.scene,null,{timeout:120000})
 await p.keyboard.press('h')
 await p.waitForTimeout(600)
 const meta=await p.evaluate(()=>({fov:drive.cam.fov,version:[...document.scripts].map(s=>s.src),fast:drive.fast}))
 const prior=existsSync(dir+'frames.json')?load(dir+'frames.json'):{shots:[]}
 const old=prior.shots
 const select=process.argv.slice(2)
 for(const shot of shots){
  const previous=old.find(f=>f.id===shot.id)
  if(select.length&&!select.includes(shot.id)&&previous){
   Object.assign(shot,previous);shot.build=previous.build||prior.version
   continue
  }
  shot.build=meta.version
  const pose=await p.evaluate(async s=>{
   const d=window.drive
   d.cam.fov=s.fov??65;d.cam.updateProjectionMatrix()
   d.manual=true
   if(d.w.strict!==s.strict)d.strict(s.strict)
   const base=d.w.ground(s.x,s.z)
   const y=s.y??base+1.69
   d.look({x:s.x,z:s.z,y,a:s.a},s.tilt)
   for(let i=0;i<6;i++)await new Promise(done=>requestAnimationFrame(done))
   const coll=s.id==='top'?null:d.w.hit(s.x,s.z,base,.1,true)
   return {y,base,camera:d.cam.position.toArray(),coll}
  },shot)
  Object.assign(shot,pose)
  if(shot.coll)console.log('near',shot.id,String(shot.coll).slice(0,85))
  await p.screenshot({path:dir+shot.id+'.jpg',type:'jpeg',quality:91})
  if(shots.indexOf(shot)%15===0)console.log(shot.id)
 }
 writeFileSync(dir+'frames.json',JSON.stringify({browser:browser.version(),...meta,ends,errors,shots},null,2))
 await p.close()
 const gallery=await browser.newPage({viewport:{width:1440,height:1185}})
 for(const [part,start,end] of segments){
  const group=shots.slice(start,end),n=part==='overview'?3:4,w=1440/n,h=w*9/16+28
  await gallery.setViewportSize({width:1440,height:Math.ceil(h*Math.ceil(group.length/n))})
  await gallery.setContent('<body style="display:grid;grid-template-columns:repeat('+n+',1fr);background:#12202e;margin:0;color:white;font:15px Segoe UI">'+group.map(s=>'<div style="height:'+h+'px"><img style="width:100%;display:block" src="data:image/jpeg;base64,'+readFileSync(dir+s.id+'.jpg').toString('base64')+'"><div style="padding:3px 7px">'+s.id+' · '+s.name.split(' · ').slice(-1)[0].slice(0,34)+'</div></div>').join('')+'</body>')
  await gallery.screenshot({path:dir+'sheet-'+part+'.jpg',quality:86})
 }
 console.log('Complete',shots.length,meta,errors)
}finally{await browser.close()}
