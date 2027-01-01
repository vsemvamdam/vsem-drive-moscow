import {streetRender} from './street-render.ts'
import {option,storeOption,readEdits,onPC} from './preferences.ts'
import * as T from 'three'
import {terrainSampler,World,at,dist,clamp,inside,disputed,streetEdges,roadside2026} from './world.ts'
import type {Pose,P} from './world.ts'
import {Car,step,startPose,walk} from './car.ts'
import {vehicle,positionCamera} from './vehicle.ts'
import {northDrive,northStart} from './north-drive.ts'
import {buildTraffic} from './traffic.ts'
import {photo} from './photo.ts'
import {daylight} from './sky.ts'
import {landscape} from './landscape.ts'
import {buildCells} from './cells.ts'
import {lighting} from './evening.ts'
import {sampleDrive} from './pilot.ts'
import {buildParked,loadParked} from './parked.ts'
import {buildGreen} from './green.ts'
import {buildRoads} from './roads.ts'
import {buildBuildings} from './buildings.ts'
import {atlas} from './atlas.ts'
const $=(id:string)=>document.getElementById(id)!
let timeout=0
function toast(msg:string,ms=2600){
 $('toast').textContent=msg;$('toast').hidden=false
 clearTimeout(timeout);timeout=window.setTimeout(()=>$('toast').hidden=true,ms)
}
async function main(){
 const get=async(n:string)=>fetch('./data/'+n+'.json').then(r=>r.json())
 const [t,bin,roads,blocks,yards,trials,green,parkingLayer,faces,planCheck,carGeometry,edits,skies,survey,retailData]=await Promise.all([get('terrain'),fetch('./data/terrain.bin').then(r=>r.arrayBuffer()),get('roads'),get('buildings'),get('yards'),get('trials'),get('green'),get('parked'),get('facades'),get('check'),loadParked(),readEdits(),daylight(),get('survey'),get('retail')])
 const data:any={t,...roads,...blocks,...yards,...green,...parkingLayer,survey,retail:retailData,planCheck,carGeometry,facades:faces.facades,trials,edits}
 // Высота по числу видимых этажей. Геометрия OSM содержит временную оболочку в один этаж.
 for(const b of data.buildings){
  if(b.parent==='w40687038'&&!b.levels){b.levels=5;b.height=14.25}
  if(b.id==='w1022092604')b.height=5.79
 }
 for(const b of data.buildings)if(edits[b.id]?.ring)Object.assign(b,edits[b.id])
 for(const y of data.yards)if(edits[y.id]?.p)y.p=edits[y.id].p
 for(const g of [...data.trees,...data.woods])if(edits[g.id])Object.assign(g,edits[g.id])
 const ground=terrainSampler(t,bin)
 // На склоне у Новикова западное крыло выходит на более высокий участок двора.
 const clinic=data.buildings.find(b=>b.id==='w27830650')
 if(clinic)clinic.height=Math.max(clinic.height,ground(-177,-3573)+7.6-ground(...clinic.origin as P))
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(65,1,.055,4650)
 const renderer=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance',alpha:false})
 const draw=photo(renderer,scene,cam)
 const canvas=renderer.domElement;$('stage').append(canvas)
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap
 const visible={...data,buildings:data.buildings.filter((b:any)=>b.id!==disputed),barriers:streetEdges(data.barriers),trees:[...data.trees,...roadside2026]}
 const land=landscape(scene,data,bin,skies),updateRoads=buildRoads(scene,visible,ground),updateBuildings=buildBuildings(scene,visible,ground),updateGreen=buildGreen(scene,visible,ground),updateParked=buildParked(scene,data,ground),updateCar=vehicle(scene,renderer)
 const updateShopfronts=streetRender(scene,visible,ground)
 data.retail=visible.retail
 data.streetLabels=visible.streetLabels
 const retail=$('retail') as HTMLInputElement
 retail.checked=option('retail')!=='false'
 retail.onchange=()=>storeOption('retail',String(retail.checked))
 const updateCells=buildCells(scene,data,ground)
 const params=new URLSearchParams(location.search)
 const dusk=$('dusk') as HTMLInputElement
 const savedDusk=option('drive-dusk')
 let evening=dusk.checked=params.has('dusk')||(!params.has('day')&&(savedDusk===null?!onPC:savedDusk==='true'))

 $('dusk').onchange=()=>{evening=dusk.checked;storeOption('drive-dusk',String(evening))}
 const w=new World(data,ground),home=startPose(w),updateLights=lighting(scene,data,ground,w)
 const updateTraffic=buildTraffic(scene,data,w),traffic=$('traffic') as HTMLInputElement
 let crossing=false
 let demo:ReturnType<typeof sampleDrive>|null=null
 $('parked').onchange=()=>{w.parked=($('parked') as HTMLInputElement).checked}
 let car=new Car(w,home),person={...home},fly={...home},mode='drive',before='drive',view=0,yaw=0,pitch=0,fast=option('quality')==='fast'
 let alpha=0,last=performance.now(),acc=0,hudAt=0,saveAt=0,first=0
 const keys=new Set<string>()
 const pos=()=>mode==='drive'?car.p:mode==='walk'?person:fly
 const saved=JSON.parse(option('vsem-position')||'null')
 if(saved&&!w.check(saved)&&!w.sample(saved.x,saved.z,saved.y).off)car=new Car(w,saved)
 function save(){storeOption('vsem-position',JSON.stringify(car.p))}
 let frameWidth=0
 function field(horizontal=0,zoom=1){
  cam.zoom=clamp(zoom,1,6)
  frameWidth=horizontal
  cam.fov=horizontal?clamp(360/Math.PI*Math.atan(Math.tan(horizontal*Math.PI/360)/cam.aspect),46,99):65
  cam.updateProjectionMatrix()
 }
 function reset(p:Pose){
  field()
  demo=null;car=new Car(w,p);mode='drive';view=0;yaw=pitch=0;keys.clear();save();hud()
 }
 const api={data,w,scene,cam,renderer,pos,reset,home,keys,toast,get car(){return car},get mode(){return mode},get view(){return view},get yaw(){return yaw},get fast(){return fast},get first(){return first},get pitch(){return pitch},map:false,route:[] as P[],times:[] as number[],manual:false,
  look(p:Pose,tilt=0){field();mode='fly';fly={...p};pitch=tilt;yaw=0;hud()},
  quality,strict,observe,get demo(){return !!demo},startDemo,step:(gas:number,turn:number,brake=false)=>car.tick(gas,turn,brake)}
 const map=atlas(api)
 data.markers=edits.localObservationMarkers||[]
 function quality(){
  fast=option('quality')==='fast'
  const q=$('quality') as HTMLSelectElement;q.value=fast?'fast':'full'
  renderer.setPixelRatio(fast?Math.min(devicePixelRatio,.72):devicePixelRatio)
  renderer.setSize(innerWidth,innerHeight)
  cam.aspect=innerWidth/innerHeight;field(frameWidth,cam.zoom)
 }
 function startDemo(){
  if(w.strict)strict(false)
  reset(home);crossing=false;demo=sampleDrive(car);$('settings').hidden=true
  api.route=demo.route
  toast('Показ поездки · нажмите W или пробел для ручного управления',3800)
 }
 function north(){
  const spot=w.spawn([-340,-1240],'w525003041',1.12)??w.spawn([-340,-1240],'',1.12,100,true)
  if(!spot)return toast('Не удалось найти свободную полосу')
  reset(spot);api.route=[];$('settings').hidden=true
  toast('Север · улица Маршала Тухачевского',2200)
 }
 function cross(){
  reset(northStart(w));crossing=true;demo=northDrive(car);api.route=demo.route
  $('settings').hidden=true;toast('Маршрут до Живописной · WASD вернёт управление',3000)
 }
 function observe(v:any){
   const a=v.yaw*Math.PI/180,d=v.cameraBack??(v.id==='zh-60-east'?4.7:0)
   const x=v.p[0]-Math.sin(a)*d,z=v.p[1]+Math.cos(a)*d
   const spot=w.spawn(v.p,'',v.yaw*Math.PI/180,160,true)
   if(spot)reset(spot)
   demo=null;before='drive';api.route=[];car.v=0
   api.look({x,z,y:w.sample(x,z,ground(x,z)).y+2.54,a:v.yaw*Math.PI/180},v.pitch*Math.PI/180)
   field(v.fov)
   toast((v.id?'Уличный вид · '+(v.year||2026):'Расчётный обзор')+' · Колесо мыши для приближения · F за руль',3100)
 }
 const views={
   khodynka:{p:[4665,-1703] as P,way:'w132517311',name:'Ходынский бульвар',camera:null},
   begovaya:{p:[4803,-101] as P,way:'w24746919',name:'Хорошёвское шоссе · Беговая',camera:null},
   aviation:{p:[-1082,-4029] as P,way:'w27680440',name:'Авиационная улица',camera:null},
   grizodubova:{p:[3725,-1097] as P,way:'w24403586',name:'Улица Гризодубовой',camera:null},
   berzarina:{p:[409.0765,-1748.5801] as P,way:'w114448326',name:'Берзарина, 30Б',camera:[70.003614,19.249771,109.322273]},
   mural:{p:[148.1067,-3706.1107] as P,way:'w23202399',name:'Маршала Василевского · роспись',camera:[222,-3,111.41]},
   sokol:{p:[2596,-3696] as P,way:'w24403647',name:'Сокол · Волоколамское шоссе',camera:null},
   shchukino:{p:[83,-3771] as P,way:'w23202399',name:'Щукино · к Октябрьскому Полю',camera:null}
 }
 function visit(id:keyof typeof views){
   const {p,name,way,camera}=views[id]
   const h=({berzarina:1.79,sokol:1.84,mural:2.31,shchukino:2.31,grizodubova:2.08697,begovaya:-1.20661,aviation:1.7705,khodynka:.627})[id]
   const spot=w.spawn(p,way,h,110,true)??w.spawn(p,'',h,150,true)
   if(!spot)return toast('Нет свободного места для машины')
   reset(spot);api.route=[];$('settings').hidden=true
   if(camera){
     const [x,z]=p
     before='drive'
     api.look({x,z,y:w.sample(x,z,ground(x,z)).y+2.54,a:camera[0]*Math.PI/180},camera[1]*Math.PI/180)
     field(camera[2])
   }
   toast(name+(camera?' · F за руль':''),2300)
 }
 for(const id of Object.keys(views) as (keyof typeof views)[])$('view-'+id).onclick=()=>visit(id)
 for(const button of document.querySelectorAll<HTMLButtonElement>('button[id^="view-"]')){
  const id=button.id.slice(5)
  if(Object.hasOwn(views,id))continue
  button.onclick=()=>{
   $('settings').hidden=true
   observe(survey.views.find((v:any)=>v.id===id))
  }
 }
 $('cross').onclick=cross
 $('north').onclick=north
 $('demo').onclick=startDemo
 function strict(value:boolean){
  demo=null
  w.strict=value;$('access').classList.toggle('strict',value);$('rule').textContent=value?'Как в городе':'Свободный осмотр'
  api.route=[];toast(value?'Учитываются известные запреты и одностороннее движение':'Жилые ворота открываются виртуально')
 }
 function hud(){
  const on=mode==='drive'
  $('meter').hidden=!on
  $('hints').innerHTML=on?'<div><kbd>W A S D</kbd> Движение</div><div><kbd>V</kbd> Камера</div><div><kbd>E</kbd> Выйти</div><div><kbd>F</kbd> Полёт</div>':mode==='walk'?'<div><kbd>Shift</kbd> Быстрее</div><div><kbd>E</kbd> В машину</div><div><kbd>F</kbd> Полёт</div>':'<div><kbd>Пробел</kbd> Вверх</div><div><kbd>Ctrl</kbd> Вниз</div><div><kbd>F</kbd> Назад</div>'
 }
 function changeMode(){
  if(mode==='fly')return
  if(mode==='walk'){
   if(Math.hypot(person.x-car.p.x,person.z-car.p.z)>4.8)return toast('Подойдите ближе к машине')
   mode='drive'
  }else{
   if(Math.abs(car.v)>.8)return toast('Остановите машину, чтобы выйти')
   let spot:Pose|undefined
   for(let side of [-1.45,1.45,-1.9,1.9]){
    const [x,z]=at(car.p,0,side),s=w.sample(x,z,car.p.y,true)
    if(!s.off&&Math.abs(s.y-car.p.y)<.46&&!w.hit(x,z,s.y,.3,true)){spot={x,z,y:s.y,a:car.p.a};break}
   }
   if(!spot)return toast('У двери нет свободного места')
   car.v=0;mode='walk';person=spot
  }
  yaw=pitch=0;hud()
 }
 function flight(){
  if(mode==='fly'){mode=before;pitch=0;field()}
  else{
   before=mode;fly={...pos(),y:pos().y+22,a:pos().a+yaw};mode='fly';pitch=-.65;car.v=0
  }
  yaw=0;hud()
 }
 function action(code:string){
  switch(code){
   case 'KeyV':if(mode==='drive'){view=(view+1)%3;yaw=pitch=0;toast(['За рулём','С капота','Сзади'][view],1150)}break
   case 'KeyF':flight();break
   case 'KeyE':changeMode();break
   case 'KeyM':map.toggle();break
   case 'KeyL':dusk.click();toast(evening?'Сумерки':'День',950);break
   case 'KeyN':north();break
   case 'KeyB':visit('berzarina');break
   case 'KeyG':visit('mural');break
   case 'KeyK':visit('sokol');break
   case 'KeyH':$('hud').hidden=!$('hud').hidden;break
   case 'KeyR':reset(car.safe);toast('Возврат на дорогу');break
  }
 }
 addEventListener('keydown',e=>{
  if(e.code==='Escape'){if(api.map)map.toggle(false);$('settings').hidden=true;document.exitPointerLock?.();yaw=0;if(mode==='drive')pitch=0;return}
  if(e.target===$('query')||api.map&&e.target instanceof HTMLSelectElement)return
  if(api.map&&e.code!=='KeyM')return
  if(e.ctrlKey&&mode!=='fly'||e.metaKey||e.altKey)return
  if(e.code==='KeyM'||e.code==='Space'||e.code.startsWith('Arrow'))e.preventDefault()
  if(demo&&['KeyW','KeyS','KeyA','KeyD','KeyE','KeyF','KeyR','Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code)){demo=null;api.route=[]}
  if(!e.repeat)action(e.code)
  keys.add(e.code)
 })
 addEventListener('keyup',e=>keys.delete(e.code))
 addEventListener('blur',()=>keys.clear());addEventListener('pagehide',save)
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);$('settings').hidden=true}
 canvas.onwheel=e=>{
  if(mode!=='fly'||api.map||e.ctrlKey||e.metaKey)return
  e.preventDefault()
  const pixels=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?innerHeight:1)
  field(frameWidth,cam.zoom*Math.exp(-pixels*.002))
 }
 canvas.ondblclick=()=>canvas.requestPointerLock()?.catch(()=>{})
 addEventListener('mousemove',e=>{
  if(api.map||!(document.pointerLockElement===canvas||e.buttons&&e.target===canvas))return
  if(mode==='drive')yaw=clamp(yaw+e.movementX*.0029,-2.15,2.15)
  else pos().a+=e.movementX*.0029/cam.zoom
  pitch=clamp(pitch-e.movementY*.0027/cam.zoom,mode==='drive'?-.75:-1.57,1.3)
 })
 function tick(){
  const get=(...codes:string[])=>Number(codes.some(c=>keys.has(c)))
  const f=get('KeyW','ArrowUp')-get('KeyS','ArrowDown'),side=get('KeyD','ArrowRight')-get('KeyA','ArrowLeft'),boost=get('ShiftLeft','ShiftRight')
  if(demo){
   const result=demo.next()
   if(result){toast(result);demo=null;api.route=[]}
   return
  }
  if(mode==='drive')car.tick(f,side,!!get('Space'))
  if(mode==='walk'){
   const old={...person}
   walk(w,person,f,side,step*(boost?4.7:1.68))
   const dx=person.x-car.p.x,dz=person.z-car.p.z,s=Math.sin(car.p.a),c=Math.cos(car.p.a)
   if(Math.abs(dx*c+dz*s)<1.1&&Math.abs(dx*s-dz*c)<2.39)person=old
  }
  if(mode==='fly'){
   const v=step*(boost?80:19)
   const [x,z]=at(fly,f*v*Math.cos(pitch),side*v)
   fly.x=clamp(x,t.x0+40,t.x0+t.step*(t.w-1)-40);fly.z=clamp(z,t.z0+40,t.z0+t.step*(t.h-1)-40)
   fly.y=clamp(fly.y+v*(get('Space','KeyQ')-get('ControlLeft','ControlRight','KeyZ')+f*Math.sin(pitch)),ground(fly.x,fly.z)+.4,3200)
  }
 }
 function frame(now:number){
  const elapsed=Math.max(0,now-last);last=now
  if(!api.map&&!api.manual){
   acc+=Math.min(.15,elapsed*.001)
   while(acc>=step){tick();acc-=step}
  }
  alpha=api.manual?1:acc/step
  const p=pos(),cp=car.pose(alpha)
  if(!api.map){
   const height=mode==='fly'?p.y-ground(p.x,p.z):0
   const near=clamp((height-110)*.025,.055,15)
   if(cam.near!==near){cam.near=near;cam.updateProjectionMatrix()}
   if(scene.fog instanceof T.FogExp2)scene.fog.density=(evening?.00198:.00138)*(1.-.84*clamp((height-130)/320,0,1))
   positionCamera(cam,car,mode==='drive'?cp:p,mode,view,yaw,pitch)
   updateCells(p.x,p.z,fast,p.a);land.update(cam,fast,now,evening);updateLights(evening,cp,cam,($('lamps') as HTMLInputElement).checked);updateRoads(p.x,p.z,fast,w.strict,evening);updateBuildings(p.x,p.z,fast,evening);updateShopfronts(p.x,p.z,evening,retail.checked);updateGreen(p.x,p.z,fast);updateParked(p.x,p.z,fast,w.parked);updateTraffic(cp,cam,api.manual?0:Math.min(.15,elapsed*.001),evening,traffic.checked);updateCar(car,cp,mode,view,fast,mode==='fly'&&Math.hypot(cp.x-p.x,cp.z-p.z,cp.y-p.y)<6)
   land.reflect(renderer,cam,fast,evening,now)
   updateBuildings.reflect(renderer,cam,fast,evening,now)
   updateShopfronts.reflect(renderer,fast,evening,p.x,p.z)
   draw(evening,fast)
   if(!first){first=performance.now();$('loading').hidden=true;(window as any).drive=api}
   if(api.times.length>=4000)api.times.splice(0,2000)
   api.times.push(elapsed)
   if(now-hudAt>=80){
    hudAt=now;map.render()
    const zone=p.x>3200&&p.z> -430?'Хорошёвский · Беговая':p.x>2820&&p.z> -2390?'Ходынское поле':p.x>3150?'Ленинградский проспект':p.z< -3200&&p.x>1320?'Сокол':p.z< -1760&&p.x<2150?'Щукино':p.x>1740?'Москва · северо-запад':'Хорошёво-Мнёвники'
    if($('district').textContent!==zone)$('district').textContent=zone
    $('speed').textContent=String(Math.round(Math.abs(car.v)*3.6))
    $('drive').textContent=keys.has('Space')?'P':car.gear<0?'R':'D'
    let note=demo?crossing?'Через проспект · Живописная':(demo.reverse?'Возврат на набережную':'Во двор · 48 к2'):mode==='drive'?car.block:''
    if(!note&&mode==='drive'&&!inside(p.x,p.z,t.aoi))note='За границей района · развернитесь'
    if(!note&&api.route.length){
     let nearest=0,left=0
     for(let i=1;i<api.route.length;i++)if(dist(api.route[i],[p.x,p.z])<dist(api.route[nearest],[p.x,p.z]))nearest=i
     for(let i=nearest+1;i<api.route.length;i++)left+=dist(api.route[i-1],api.route[i])
     note=left>6?'До цели · '+Math.round(left)+' м':'Вы на месте'
    }
    $('guide').hidden=!note;$('guide').textContent=note
   }
  }
  if(now-saveAt>2500){saveAt=now;save()}
  requestAnimationFrame(frame)
 }
 $('quality').onchange=e=>{storeOption('quality',(e.target as HTMLSelectElement).value);quality();canvas.focus()}
 $('gear').onclick=()=>{$('settings').hidden=!$('settings').hidden}
 $('restart').onclick=()=>{reset(home);$('settings').hidden=true;api.route=[]}
 $('access').onclick=()=>strict(!w.strict)
 $('open').onclick=$('radar').onclick=()=>map.toggle(true)
 $('fold').onclick=()=>{$('radar').hidden=!$('radar').hidden;$('fold').textContent=$('radar').hidden?'⌃':'⌄'}
 addEventListener('resize',quality);quality();hud()
 for(const id of Object.keys(views) as (keyof typeof views)[])if(params.has(id))visit(id)
 const sight=survey.views.find((v:any)=>v.id===params.get('survey'))
 if(sight){
  observe(sight)
  const zoom=Number(params.get('zoom'))
  if(Number.isFinite(zoom)&&zoom>1)field(frameWidth,zoom)
 }
 if(params.has('north'))north()
 if(params.has('demo'))startDemo()
 if(params.has('cross'))cross()
 if(params.has('hood'))view=1
 requestAnimationFrame(frame)
}
main().catch(e=>{$('loading').textContent='Не удалось открыть район. '+e.message;console.error(e)})
