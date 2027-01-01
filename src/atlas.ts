import {mallId} from './streets-2026.ts'
import {onPC,saveEdits} from './preferences.ts'
import {World,disputed,angle,near,at,dist,inside,covers,clamp,gate} from './world.ts'
import type {Pose,P} from './world.ts'
import {navigate} from './navigate.ts'
const $=(s:string)=>document.getElementById(s)!
const norm=(s:string)=>s.toLowerCase().replace(/ё/g,'е').replace(/корпус|корп\.?/g,'к').replace(/набережная/g,'наб').replace(/проспект/g,'пр').replace(/улица|ул\.|[\s.,·№«»"-]/g,'')
const point=(b:any):P=>b.p||b.origin||b.ring?.[0]||b.pts?.[0]
type Item={id:string,label:string,kind:string,b:any,p:P}
export function atlas(api:any){
 const {data:d,w}:{data:any,w:World}=api
 const small=$('mini') as HTMLCanvasElement,large=$('plan') as HTMLCanvasElement,q=$('query') as HTMLInputElement
 const audit=$('audit') as HTMLInputElement,filter=$('filter') as HTMLSelectElement
 let center:P=[-190,35],zoom=.6,selected:Item|null=null,editing='',node=-1,drag:any=null
 let width=0,height=0,screenX=0
 const items:Item[]=[],houses:Item[]=[],gardens:Item[]=[],yards:Item[]=[]
 const bases=new Set(d.buildings.filter((b:any)=>!b.base).map((b:any)=>b.parent))
 for(const b of d.buildings)if(!b.base||!bases.has(b.parent)){
  const address=b.address||b.name||'Строение '+b.id
  const label=b.parent===mallId?'ТЦ «Пятая Авеню» · '+address:address
  houses.push({id:b.id,label,kind:'house',b,p:point(b)})
 }
 for(const y of d.yards)yards.push({id:y.id,label:y.name,kind:'yard',b:y,p:y.p})
 for(const g of [...(d.trees||[]),...(d.shrubs||[]),...(d.hedges||[]),...(d.woods||[])])gardens.push({id:g.id,kind:'tree',b:g,p:point(g),label:(g.ring?'Контур зелени':g.pts?'Ряд или изгородь':'Растение')+' '+g.id})
 const missing:Item[]=d.planCheck.missing.map((b:any)=>({id:b.id,label:'Проверить контур '+b.id,kind:'missing',b,p:b.p}))
 const named=new Set()
 for(const h of houses){
  if(named.has(h.b.parent))continue
  named.add(h.b.parent);items.push(h)
 }
 items.sort((a,b)=>Number(b.b.zone==='core')-Number(a.b.zone==='core')||a.label.localeCompare(b.label,'ru',{numeric:true}))
 items.push(...yards,...gardens,...missing)
 function resultFor(y:any){
  return y.entries.map((e:any)=>d.trials?.find((r:any)=>r.id===e.id&&r.strict===w.strict&&r.ok&&r.allowed)).filter(Boolean)
 }
 function yardFor(item:Item){return item.kind==='yard'?item.b:d.yards.find((y:any)=>y.buildings.includes(item.b.parent))}
 function destination(item:Item):Pose|null{
  const yard=yardFor(item),verified=yard&&resultFor(yard)
  if(verified?.length){
   const sorted=verified.map((r:any)=>r.stop).sort((a:Pose,b:Pose)=>dist(at(a),item.p)-dist(at(b),item.p))
   return sorted.find((p:Pose)=>!w.check(p)&&!w.sample(p.x,p.z,p.y).off)||null
  }
  if(yard){
   const entries=yard.entries.slice().sort((a:any,b:any)=>dist(a.p,item.p)-dist(b.p,item.p))
   for(const e of entries){if(e.path.length<2)continue;const pose=w.spawn(e.path[0],e.street,angle(e.path[0],e.path[1]));if(pose)return pose}
   return w.spawn(yard.walk?.path?.[0]||item.p,'',undefined,240,true)
  }
  return w.spawn(item.p,'',undefined,240,true)
 }
 function status(text:string){$('status').textContent=text}
 const surveying=()=>audit.checked&&filter.value==='survey'
 const records=d.survey.records
 const views=new Map<string,any>(d.survey.views.map((v:any)=>[v.id,v]))
 const years=(d.survey.stats.years?.length?d.survey.stats.years:[d.survey.year]).join('–')
 const yearOf=(v:any)=>v.year??d.survey.year
 const yearsSeen=(r:any)=>[...new Set(r.seen.map((key:string)=>yearOf(views.get(key))))].sort().join(', ')
 // Search verified observations separately from approximate OSM storefronts.
 const observations=new Map<string,string>()
 const labels:Map<string,Set<string>>=d.streetLabels||new Map()
 for(const [parent,names] of labels)observations.set(parent,[...names].join(' '))
 for(const v of views.values())for(const [id,note] of Object.entries(v.houses)){
  observations.set(id,(observations.get(id)||'')+' '+note)
 }
 const section=new Map<string,any>(d.buildings.map((b:any)=>[b.id,b]))
 const retail=new Map<string,Set<string>>()
 for(const t of d.retail||[]){
  const b=section.get(t.building)
  if(!b||!t.name)continue
  if(!retail.has(b.parent))retail.set(b.parent,new Set())
  retail.get(b.parent)!.add(t.name)
 }
 function showViews(parent:string,r:any){
  const sights=$('sight')
  const options=[...r.seen.map((key:string)=>views.get(key)),...r.points]
  if(!options.length)return
  const picker=document.createElement('select'),detail=document.createElement('p'),row=document.createElement('div')
  picker.ariaLabel='Ракурс'
  options.forEach((v,i)=>picker.add(new Option((v.id?'Съёмка '+yearOf(v):'Расчётная точка')+' · '+Math.round(v.yaw)+'°',String(i))))
  const go=document.createElement('button'),link=document.createElement('a')
  go.textContent='Вид в 3D';go.onclick=()=>{toggle(false);api.observe(options[picker.selectedIndex])}
  link.target='_blank';link.rel='noopener noreferrer';link.textContent='Яндекс Карты ↗'
  const select=()=>{
    const v=options[picker.selectedIndex]
    detail.textContent=v.id?v.houses[parent]+(v.approximate?' Ракурс приблизительный.':''):'Покрытие этой точки панорамами пока не подтверждено.'
    link.href='https://yandex.ru/maps/213/moscow/?'+new URLSearchParams({l:'stv,sta',z:'17','panorama[point]':[v.lon,v.lat].join(','),'panorama[direction]':[v.yaw,v.pitch].join(','),'panorama[span]':v.fov+',60','panorama[full]':'true'})
  }
  const needle=norm(q.value)
  const match=needle&&options.findIndex(v=>v.id&&norm(v.houses[parent]).includes(needle))
  if(typeof match==='number'&&match>=0)picker.selectedIndex=match
  picker.onchange=select;select()
  row.append(go,link);sights.append(picker,detail,row,'В Яндекс Картах проверьте год и точку съёмки.')
 }
 function inspect(item:Item|null,focus=false){
  selected=item;editing='';node=-1
  $('actions').hidden=!item||item.kind==='missing';$('edit').hidden=!item||!audit.checked||surveying()||item.kind==='missing'
  $('info').textContent='';$('sight').replaceChildren();status('')
  if(!item&&surveying()){status('Частично сверено '+d.survey.stats.partial+' из '+d.survey.stats.buildings+' объектов. Ракурсов за '+years+' — '+d.survey.stats.views+'. Зелёный — есть наблюдение, охра — расчётный ракурс, серый — ракурс не найден. Выберите дом на карте или в списке.');draw();return}
  if(!item){if(audit.checked)status('Сетка 100 м. В фильтре «Панорамы» доступны уличные ракурсы.'+(filter.value==='tree'?' Зелёные точки — вершины крон в мае и июне 2019 года. Светлые — точки OSM. Данных по кустам нет.':' Розовый пунктир — объекты Microsoft, которые стоит проверить. Оранжевые точки — дворы без успешного проезда.'));draw();return}
  if(focus){center=[...item.p];zoom=Math.max(zoom,3.5)}
  const b=item.b,y=yardFor(item)
  let desc=item.label
  if(y&&!surveying()){
   if(!y.id.startsWith('D'))desc+='\nГруппа входов определена приблизительно.'
   const ok=resultFor(y)
   desc+='\n'+(y.pedestrian?y.notes.join(' '):'Пройдено в модели '+ok.length+' из '+y.entries.length+' вариантов подъезда')
   if(!ok.length)desc+='\nПодъезд не проверен. Цель на ближайшей улице.'
   else desc+='\nВъезд с '+(y.entries.find((e:any)=>e.id===ok[0].id)?.streetName||'улицы')
   desc+='\nПраво проезда на месте не проверено.'
  }
  if(item.kind==='house'){
   const r=records[b.parent]
   if(r?.seen.length)desc+='\nЧастично сверено · панорамы '+yearsSeen(r)
   else if(b.color)desc+='\nПалитра стен по данным OpenStreetMap.'
   else desc+='\nЦвет отделки оценочный.'
   const places=retail.get(b.parent)
   if(places?.size)desc+='\nЗаведения по OSM · расположение приблизительное\n'+[...places].join(' · ')
  }
   if(item.kind==='house'&&records[b.parent]){
    const r=records[b.parent]
    if(audit.checked)desc+='\nРасчётный обзор с дорожек · '+r.open+' из '+r.total+' участков стен.'+(r.seen.length?'':' Подтверждённых наблюдений нет.')
    if(r.seen.length||audit.checked)showViews(b.parent,r)
   }
  if(b.parent===disputed){
    const conflict=d.survey.disputed?.find((v:any)=>v.id===disputed)
    if(conflict)desc+='\nСъёмка '+yearOf(conflict)+' · '+conflict.reason
  }
  if(audit.checked&&!surveying()){
   desc+='\n\n'+item.id+'  ·  '+(b.date?.slice(0,10)||b.sourceTime?.slice(0,10)||(b.estimated?'16.05.2019':'26.12.2026'))
   if(item.kind==='house')desc+='\nOSM · '+(b.levels?b.levels+' эт.':'этажность неизвестна')+' · '+(b.parent===mallId?'≈22.2':b.height.toFixed(1))+' м\nФасад и высоты требуют проверки. Контур на местности не измерен.'
   if(item.kind==='missing')desc+='\nMicrosoft Global ML · слабое пересечение с моделью. Возможны снос, смещение и ложное распознавание. Дата съёмки неизвестна.'
   if(item.kind==='house'&&b.parent in d.planCheck.overlap)desc+='\nПерекрытие плана с лучшим контуром Microsoft (IoU) '+Math.round(d.planCheck.overlap[b.parent]*100)+'%.'
   if(item.kind==='house'&&d.facades[b.parent]){
    const ref=d.facades[b.parent]
    desc+='\n'+[ref.method,ref.date].filter(Boolean).join(' · ')+'\nЭтажи в источнике и OSM — '+ref.levels+' и '+(ref.osmParent||'нет')+' ('+ref.levelStatus+').'
    if(ref.visual)desc+='\n'+ref.visual
    if(ref.note)desc+='\n'+ref.note
   }
   if(item.kind==='yard')desc+='\n'+b.entries.map((e:any)=>e.id+' · '+e.access).join('\n')
   if(item.kind==='tree')desc+='\n'+(b.estimated?'Оценка по высоте крон. Основание не измерено.':'Геометрия OSM. Проверить положение и сохранность.')
   if(d.edits[b.id])desc+='\nЕсть локальная правка.'
   $('shape').hidden=!b.ring?.length
  }
  $('info').textContent=desc
  draw()
 }
 const keywords=items.map(o=>norm([o.label,o.b.parent,o.id,o.b.name,...(o.b.addresses||[])].join(' ')))
 const places=new Map<string,string>()
 for(const id of new Set([...observations.keys(),...retail.keys()])){
  places.set(id,norm([observations.get(id),...(retail.get(id)||[])].join(' ')))
 }
 function results(){
  const field=norm(q.value)
  const byPlace=(o:Item)=>o.kind==='house'&&!!places.get(o.b.parent)?.includes(field)
  const matches=field?items.filter((o,i)=>{
   const allowed=surveying()?o.kind==='house'&&records[o.b.parent]:audit.checked||o.kind!=='missing'
   return allowed&&(keywords[i].includes(field)||byPlace(o))
  }):surveying()?items.filter(o=>o.kind==='house'&&records[o.b.parent]?.seen.length):yards
  // The punctuation in names such as «36,6» is ignored just as in address searches.
  // Keep the named place ahead of incidental matches in long OSM numbers.
  if(field.length>=3&&/[^0-9\s]/.test(q.value))matches.sort((a:Item,b:Item)=>Number(byPlace(b))-Number(byPlace(a)))
  const list=$('results');list.replaceChildren()
  if(!matches.length)list.textContent='Совпадений нет'
  for(const m of matches.slice(0,field?85:surveying()?matches.length:yards.length)){
   const el=document.createElement('button')
   const shop=field&&m.kind==='house'&&[...(labels.get(m.b.parent)||[]),...(retail.get(m.b.parent)||[])].find(name=>norm(name).includes(field))
   el.textContent=(surveying()&&records[m.b.parent]?.seen.length?'✓ ':'')+m.label+(shop?' · '+shop:'')
   el.onclick=()=>{inspect(m,true);list.replaceChildren()};list.append(el)
  }
 }
 function size(canvas:HTMLCanvasElement,ww:number,hh:number){
  const scale=Math.min(2,devicePixelRatio)
  if(canvas.width!==Math.round(ww*scale)||canvas.height!==Math.round(hh*scale)){
   canvas.width=Math.round(ww*scale);canvas.height=Math.round(hh*scale)
  }
  const ctx=canvas.getContext('2d')!
  ctx.setTransform(scale,0,0,scale,0,0)
  ctx.fillStyle='#22333b';ctx.fillRect(0,0,ww,hh);ctx.lineJoin='round';ctx.lineCap='round'
  return ctx
 }
 function dimensions(){
  width=innerWidth;height=innerHeight;screenX=(width+Math.min(width*.42,400))/2
 }
 function fit(){
  dimensions()
  const x=d.t.aoi.map((p:P)=>p[0]),z=d.t.aoi.map((p:P)=>p[1])
  const west=Math.min(...x),north=Math.min(...z),dx=Math.max(...x)-west,dz=Math.max(...z)-north
  center=[west+dx/2,north+dz/2]
  zoom=Math.max(.018,Math.min((2*(width-screenX)-74)/dx,(height-112)/dz))
  draw()
 }
 function draw(mini=false){
  if(!mini&&!api.map)return
  dimensions()
  const player=api.pos(),here=at(player),a=player.a+api.yaw
  const ww=mini?small.clientWidth:width,hh=mini?small.clientHeight:height
  if(!ww||!hh)return
  const ctx=size(mini?small:large,ww,hh)
  const mid=mini?here:center,scale=mini?ww/202:zoom,cx=mini?ww*.5:screenX,cy=mini?hh*.57:height*.5
  const r=Math.hypot(ww,hh)/scale
  const show=(p:P,extra=0)=>Math.abs(p[0]-mid[0])<r+extra&&Math.abs(p[1]-mid[1])<r+extra
  const line=(ps:P[])=>{for(let i=0;i<ps.length;i++)if(i)ctx.lineTo(...ps[i]);else ctx.moveTo(...ps[i])}
  function paint(p:any,color:string,stroke='',size=1){
   ctx.beginPath();line(p.ring||p.pts);ctx.closePath()
   for(const h of p.holes||[]){line(h);ctx.closePath()}
   if(color){ctx.fillStyle=color;ctx.fill('evenodd')}
   if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=size/scale;ctx.stroke()}
  }
  const dot=(p:P,color:string,rad:number)=>{
   ctx.beginPath();ctx.arc(...p,rad/scale,0,Math.PI*2);ctx.fillStyle=color;ctx.fill()
  }
  ctx.save();ctx.translate(cx,cy);if(mini)ctx.rotate(-a)
  ctx.scale(scale,scale);ctx.translate(-mid[0],-mid[1])
  for(const g of d.t.grass)if(show(g.ring[0],150))paint(g,'#324a42')
  for(const g of d.woods||[])if(show(g.ring[0],400))paint(g,'#355846')
  for(const b of d.t.water)paint(b,'#2c6c86')
  if(!mini)paint({ring:d.t.aoi},'#ffffff06','#97cfc29c',1.45)
  for(const b of houses){
   if(!show(b.p,180)||b.b.id===disputed&&(mini||!audit.checked))continue
   const check=!mini&&audit.checked&&['all','house'].includes(filter.value)
   const record=!mini&&surveying()&&records[b.b.parent]
   paint(b.b,record?record.seen.length?'#4be8b3':record.open?'#ad8749':'#636576':check?b.b.address?'#867258':'#8a524b':'#495964','#637681',.6)
  }
  for(const p of d.parking)if(show(p.pts[0],90))paint(p,'#46555d')
  for(const rd of d.roads){
   if(!show(rd.pts[0],rd.extent??(rd.extent=Math.max(...rd.pts.map((p:P)=>dist(p,rd.pts[0]))))))continue
   ctx.beginPath();line(rd.pts)
   ctx.strokeStyle=rd.restrictedZone?'#895952':rd.drive?rd.kind==='service'?'#7a8a92':'#cdd6d5':'#4e6066'
   ctx.lineWidth=Math.max(.85/scale,rd.width*(rd.drive?.91:.46));ctx.stroke()
  }
  for(const b of d.barriers)if(gate(b)&&b.drive&&show(b.pts[0])){
   const [x,z]=b.pts[0],k=3.3/scale
   paint({ring:[[x-k,z],[x,z-k],[x+k,z],[x,z+k]]},b.virtual&&!w.strict?'#80e5b8':'#f68771')
  }
  if(!mini&&audit.checked){
   ctx.strokeStyle='#f3ffed28';ctx.lineWidth=.8/scale
   for(const cell of d.cells)ctx.strokeRect(cell.x,cell.z,100,100)
   if(surveying())for(const v of d.survey.views)if(show(v.p))dot(v.p,'#75ffda',3.5)
   for(const mark of d.markers||[]){
    dot(mark.p,'#d891ff',5);ctx.fillStyle='white';ctx.font='12px Segoe UI'
    ctx.save();ctx.translate(mark.p[0],mark.p[1]);ctx.scale(1/scale,1/scale);ctx.fillText(mark.id.slice(0,6),9,4);ctx.restore()
   }
   if(['all','house'].includes(filter.value)){
    ctx.setLineDash([4/scale,3/scale])
    for(const obj of missing)if(show(obj.p,80))paint(obj.b,'#ef83bb16','#ff99c8',1.5)
    ctx.setLineDash([])
   }
   if(['all','tree'].includes(filter.value))for(const g of gardens){
    if(!show(g.p,60))continue
    if(g.b.ring)paint(g.b,'','#89b58a')
    else if(g.b.pts){ctx.beginPath();line(g.b.pts);ctx.lineWidth=2.8/scale;ctx.strokeStyle='#a5e985';ctx.stroke()}
    else dot(g.p,g.b.estimated?'#789e71':'#bafa96',g.b.estimated?clamp(scale,1,3):4)
   }
   if(['all','yard'].includes(filter.value))for(const y of yards){
    if(!show(y.p))continue
    dot(y.p,resultFor(y.b).length?'#64d5af':'#fa9268',5)
    ctx.font='bold '+12/scale+'px Segoe UI';ctx.fillStyle='white';ctx.fillText(y.id,y.p[0]+7/scale,y.p[1]-3/scale)
    for(const entry of y.b.entries)dot(entry.p,'#f2ce6c',2)
   }
  }
  if(!mini){
   const tags=new Set(),placed:Array<[number,number]>=[]
  
   for(const rd of [...d.roads].sort((a,b)=>b.pts.length-a.pts.length)){
    if(!rd.name||!rd.drive||tags.has(rd.name)||rd.kind==='service')continue
    const i=Math.floor(rd.pts.length*.5),p=rd.pts[i]
    if(!show(p))continue
    if(scale<.52 && placed.some(a=>Math.abs(a[0]-p[0])*scale<153&&Math.abs(a[1]-p[1])*scale<55))continue
    placed.push(p)
    tags.add(rd.name)
    let rot=angle(rd.pts[i-1],p)-Math.PI/2
    if(Math.cos(rot)<0)rot+=Math.PI
    ctx.save();ctx.translate(p[0],p[1]);ctx.rotate(rot);ctx.font='600 '+13/scale+'px Segoe UI';ctx.textAlign='center'
    ctx.strokeStyle='#182932';ctx.lineWidth=3/scale;ctx.strokeText(rd.name,0,-6/scale);ctx.fillStyle='#f4f8f9';ctx.fillText(rd.name,0,-6/scale);ctx.restore()
   }
   if(scale>.8)for(const h of items){
    if(!h.b.house||!show(h.p))continue
    ctx.font='600 '+12/scale+'px Segoe UI';ctx.fillStyle='#f4f4ee';ctx.textAlign='center';ctx.fillText(h.b.house,...h.p)
   }
  }
  if(api.route.length>1){
   ctx.beginPath();line(api.route);ctx.lineWidth=5/scale;ctx.strokeStyle='#ffcc4e';ctx.stroke()
   dot(api.route.at(-1),'#ffcc4e',6)
  }
  if(selected&&!mini){
   if(selected.b.ring)paint(selected.b,'#ffd15a44','#ffcf4e',2)
   dot(selected.p,'#fec949',6)
   if(editing==='shape')for(const p of selected.b.ring)dot(p,'white',4)
  }
  if(api.mode!=='drive')dot(at(api.car.p),'#ffb381',5)
  ctx.translate(...here);ctx.rotate(a);ctx.scale(1/scale,1/scale)
  ctx.beginPath();line([[0,-14],[10,10],[0,6],[-10,10]]);ctx.closePath();ctx.lineWidth=3.4;ctx.strokeStyle='#182934';ctx.stroke();ctx.fillStyle='#ffd15a';ctx.fill();ctx.restore()
  if(mini){
   ctx.translate(ww-19,19);ctx.rotate(-a);ctx.fillStyle='#fafafa';ctx.font='bold 11px Segoe UI';ctx.textAlign='center';ctx.fillText('С',0,3)
  }else{
   const len=zoom<1?100:zoom<4?50:10
   ctx.fillStyle='#fff';ctx.textAlign='left';ctx.font='12px Segoe UI';ctx.fillText(len+' м',width-40-len*zoom,186);ctx.fillRect(width-40-len*zoom,192,len*zoom,2)
  }
 }
 function render(){
  const {x,z,y}=api.pos()
  let best=Infinity,name='',house=''
  const seg=w.sample(x,z,y).seg
  let street=seg?.r.name
  for(const h of houses)if(h.b.address){
   const l=Math.hypot(h.p[0]-x,h.p[1]-z)+(street&&!h.b.address.includes(street)?55:0)
   if(l<best){best=l;name=h.b.address.split(',')[0];house=h.b.house}
  }
  $('street').textContent=(street||name||'Хорошёво-Мнёвники').replace('набережная','наб.').replace('улица ','ул. ').replace('проспект ','пр-т ')
  $('number').textContent=street&&name!==street?'':house
  draw(true)
 }
 function toggle(open=!api.map){
  api.map=open;$('atlas').hidden=!open;api.keys.clear();api.car.v=0;document.exitPointerLock?.()
  if(open){q.value='';inspect(null);fit();results();q.focus()}
  else{q.blur();filter.blur();render()}
 }
 function locate(e:MouseEvent):P{return [center[0]+(e.clientX-screenX)/zoom,center[1]+(e.clientY-height/2)/zoom]}
 function scaleBy(k:number){zoom=clamp(zoom*k,.018,26);draw()}
 large.onwheel=e=>{const p=locate(e);scaleBy(Math.exp(-e.deltaY*.0015));const after=locate(e);center=[center[0]+p[0]-after[0],center[1]+p[1]-after[1]];draw()}
 large.onpointerdown=e=>{
  large.setPointerCapture(e.pointerId);drag={x:e.clientX,y:e.clientY,center}
  if(editing==='shape'&&selected){
   const p=locate(e);node=selected.b.ring.findIndex((v:P)=>dist(v,p)<10/zoom)
  }
 }
 large.onpointermove=e=>{
  if(!drag||node>=0)return
  center=[drag.center[0]-(e.clientX-drag.x)/zoom,drag.center[1]-(e.clientY-drag.y)/zoom];draw()
 }
 async function save(value:any){
  if(!selected)return
  const patch={...d.edits}
  if(value)patch[selected.id]={...patch[selected.id],...value}
  else delete patch[selected.id]
  try{
   await saveEdits(patch)
   location.reload()
  }catch{status(onPC?'Не удалось сохранить. Запустите версию через START.cmd.':'Браузер не разрешает локальное сохранение или не хватает места.')}
 }
 large.onpointerup=e=>{
  if(!drag)return
  const p=locate(e),moved=Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>4;drag=null
  if(selected&&editing==='shape'&&node>=0){
   const ring=selected.b.ring.slice();ring[node]=p;node=-1;save({ring});return
  }
  if(moved)return
  if(selected&&editing==='move'){
   const b=selected.b
   if(!b.ring){save({p});return}
   const shift=([x,z]:P)=>[x+p[0]-selected!.p[0],z+p[1]-selected!.p[1]]
   save({ring:b.ring.map(shift),holes:b.holes?.map((h:P[])=>h.map(shift)),origin:p,doors:b.doors?.map((door:any)=>({...door,p:shift(door.p)}))});return
  }
  const eligible=(kind:string)=>!audit.checked||kind==='house'&&surveying()||[kind,'all'].includes(filter.value)
  let found=eligible('house')?(houses.find(h=>covers(h.b,...p))||(audit.checked?missing.find(h=>covers(h.b,...p)):null)):null
  if(!found){
   const search=[...(eligible('yard')?yards:[]),...(audit.checked&&eligible('tree')?gardens:[])]
   found=search.filter(o=>dist(o.p,p)<15/zoom||o.b.ring&&covers(o.b,...p)).sort((a,b)=>dist(a.p,p)-dist(b.p,p))[0]
  }
  inspect(found||null);$('results').replaceChildren()
 }
 $('move').onclick=()=>{editing='move';status('Укажите новое положение на карте. Правка сохранится локально.')}
 $('shape').onclick=()=>{editing='shape';status('Перетащите вершину. Правка сохранится локально.');draw()}
 $('undo').onclick=()=>save(null)
 $('close').onclick=()=>toggle(false)
 $('plus').onclick=()=>scaleBy(1.5);$('minus').onclick=()=>scaleBy(1/1.5);$('fit').onclick=fit
 q.oninput=results;q.onfocus=results
 q.onkeydown=e=>{if(e.key==='Enter')($('results').firstElementChild as HTMLElement)?.click()}
 audit.onchange=()=>{inspect(selected);if(!selected)results()}
 filter.onchange=()=>{audit.checked=true;inspect(null);results()}
 $('jump').onclick=()=>{
  if(!selected)return
  const goal=destination(selected)
  if(!goal)return status('Не найдена свободная точка. Выберите соседний адрес.')
  api.reset(goal);api.route=[];toggle(false)
  api.toast(resultFor(yardFor(selected)||{entries:[]}).length?'Машина во дворе':'Остановка на улице · дальше пешком')
 }
 $('route').onclick=()=>{
  if(!selected)return
  const goal=destination(selected)
  if(!goal)return status('Нет свободной точки остановки')
  const path=navigate(w,api.car.p,goal)
  if(!path.length)return status('Нет связного пути в выбранном режиме. Доступ на месте неизвестен.')
  api.route=path;draw();status('Маршрут выделен жёлтым. Закройте карту для поездки.')
 }
 addEventListener('resize',()=>draw())
 return {toggle,render}
}
