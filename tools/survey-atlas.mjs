// Self-contained field index. No network access unless the reader opens a link.
import {readFileSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const data=name=>JSON.parse(readFileSync('public/data/'+name+'.json','utf8'))
const {records,views,stats,disputed}=data('survey'),{buildings}=data('buildings')
const years=(stats.years?.length?stats.years:[stats.year]).join('–')
for(const v of views)v.year??=stats.year
const index=new Map()
for(const b of buildings){
 if(b.zone!=='core')continue
 const id=b.parent
 if(!index.has(id))index.set(id,{id,address:b.address||b.name||'',rings:[],...records[id]})
 const obj=index.get(id)
 if(!obj.address)obj.address=b.address||b.name||''
 obj.rings.push(b.ring.map(([x,y])=>[Math.round(x*10)/10,Math.round(y*10)/10]))
}
// Estimated shop positions only guide the next inspection. Preserve the source camera coordinates.
const byPart=new Map(buildings.map(b=>[b.id,b]))
for(const t of data('retail')){
 const b=byPart.get(t.building),r=index.get(b?.parent)
 if(!r||r.seen.length)continue
 const [x,z]=b.ring[t.edge],[u,v]=b.ring[(t.edge+b.ring.length-1)%b.ring.length]
 const dx=u-x,dz=v-z,length=Math.hypot(dx,dz)
 if(length<.1||t.u<0||t.u>length)continue
 const p=[x+dx*t.u/length,z+dz*t.u/length],nx=-dz/length,nz=dx/length
 r.shops??=[]
 r.shops.push({name:t.name,p:p.map(n=>+n.toFixed(2))})
 for(const a of r.points){
  const X=a.p[0]-p[0],Z=a.p[1]-p[1],d=Math.hypot(X,Z)||1,bearing=a.yaw*Math.PI/180
  const alignment=(Z*Math.cos(bearing)-X*Math.sin(bearing))/d
  const front=(X*nx+Z*nz)/d
  if(front>.15&&alignment>Math.cos(a.fov*Math.PI/360)){
   a.score=(a.score??0)+alignment*front/(1+d*.028)
  }
 }
}
for(const r of index.values())if(r.shops)r.points.sort((a,b)=>(b.score??0)-(a.score??0))
const rows=[...index.values()].sort((a,b)=>Boolean(b.seen.length)-Boolean(a.seen.length)||Number(!a.address)-Number(!b.address)||a.address.localeCompare(b.address,'ru',{numeric:true})||a.id.localeCompare(b.id))
assert.equal(rows.length,stats.buildings)
assert.equal(rows.filter(r=>r.seen.length).length,stats.partial)
const plans=rows.reduce((n,r)=>n+r.points.length,0)
for(const row of rows){
 assert(row.total>0&&row.total>=row.open&&row.open>=row.points.length)
 for(const v of row.seen)assert(views.find(a=>a.id===v)?.houses[row.id])
}
const json=JSON.stringify({stats,rows,views,disputed,plans}).replaceAll('<','\\u003c')
const html=`<!doctype html><html lang="ru"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Москва · сверка домов · ${years}</title>
<style>
*{box-sizing:border-box}body{margin:0;font:15px/1.48 system-ui,sans-serif;background:#f1f3ef;color:#142828}
main{margin:0 auto;max-width:1360px;padding:28px}header,nav,footer,.bar{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
header,footer,.bar{justify-content:space-between}header{margin-bottom:24px}header b{letter-spacing:.19em;font-size:12px}h1,h2,h3,p{margin:0}h1{font-size:clamp(25px,3.5vw,44px);letter-spacing:-.05em;line-height:1.25}h2{line-height:1.24;font-size:clamp(21px,2.1vw,32px);letter-spacing:-.03em;margin:8px 0 10px}small,footer{color:#53635f;font-size:13px}
.stats{border-top:1px solid #adbbb6;padding-top:10px;display:flex;flex-wrap:wrap;gap:18px}.stats strong{font-size:24px;display:block;letter-spacing:-.03em}
section{display:grid;grid-template-columns:minmax(295px,32%) 1fr;gap:18px}aside,article{background:white;border:1px solid #d6dfda;border-radius:16px;padding:20px;min-width:0}
input,select,button,a{font:inherit;color:inherit;border-radius:9px;border:1px solid #cbd5ce;background:white;padding:10px 12px;cursor:pointer}a{text-decoration:none;font-weight:600}a:first-child{background:#174a41;color:white}button:hover,a:hover{box-shadow:0 0 0 2px #72a593}input,select{width:100%;margin-bottom:8px}input{cursor:text}
#list{position:relative;overflow:auto;max-height:57vh;padding-right:4px;margin-top:10px;scrollbar-width:thin}#list button{width:100%;text-align:left;display:block;white-space:normal;border:none;border-radius:6px}button.selected{font-weight:650;background:#daeee5;color:#164f42}
#map{width:100%;height:clamp(210px,34vh,418px);background:#192e35;display:block;border-radius:12px;margin:14px 0}#state{font-size:13px;color:#17634f;font-weight:bold}#note{margin-bottom:14px}footer{margin:18px 0;font-size:12px}.count{color:#495e58;font-size:13px}
@media(max-width:800px){section{grid-template-columns:1fr}#list{max-height:155px}main{padding:12px}aside,article{padding:14px}.stats{gap:20px}nav{font-size:14px}input,select{font-size:16px}}
</style>
<main><header><div><b>VSEM DRIVE · МОСКВА</b><h1>Сверка домов · ${years}</h1></div><div class="stats" id="stats"></div></header>
<section><aside><input id="q" type="search" aria-label="Адрес или номер OSM" placeholder="Улица, магазин или OSM">
<select id="filter" aria-label="Статус сверки"><option value="all">Все объекты</option><option value="seen">Частичная сверка</option><option value="shops">Витрины без сверки · ${rows.filter(r=>r.shops).length}</option><option value="plan">Есть расчётный ракурс</option><option value="missing">Нужно найти точку</option><option value="dispute">Расхождение с планом</option></select>
<div class="bar"><span class="count" id="count"></span><nav><button id="prev" title="Предыдущий дом">←</button><button id="next" title="Следующий дом">→</button></nav></div>
<div id="list"></div></aside>
<article><div class="bar"><span id="state"></span><small id="osm"></small></div>
<h2 id="address"></h2><small id="details"></small><canvas id="map" aria-label="План дома и направление взгляда"></canvas><select id="camera" aria-label="Точка обзора"></select>
<p id="note"></p><p id="retail" hidden></p><nav id="links"></nav><p style="margin-top:12px"><small>При переходе в Яндекс Карты проверьте год. Сервис может изменить точку или выбрать другой сезон и год. В расчёте видимости учтена геометрия зданий. Деревья и машины могут закрывать обзор.</small></p></article></section>
<footer><span>Контуры © OpenStreetMap contributors · ODbL 1.0 · 26.12.2026 · Север вверху</span><span>Уличные наблюдения по Яндекс Картам · ${years}</span></footer></main>
<script type="application/json" id="data">${json}</script>
<script>
const $=id=>document.getElementById(id)
const {rows,views,stats,disputed,plans}=JSON.parse($('data').textContent)
const viewById=new Map(views.map(v=>[v.id,v]))
const rowYears=r=>[...new Set(r.seen.map(id=>viewById.get(id).year))].sort()
for(const [year,counts] of Object.entries(stats.byYear||{}).reverse()){
 $('filter').add(new Option('Съёмка '+year+' · '+counts.partial,'year-'+year))
}
const label=r=>r.address||'Строение '+r.id, fmt=n=>n.toLocaleString('ru-RU')
for(const [key,val] of [['объектов',rows.length],['частично',stats.partial],['полностью',stats.full],['ракурсов',stats.views],['расчётных точек',plans]]){
 const s=document.createElement('small'),v=document.createElement('strong')
 v.textContent=fmt(val);s.append(v,key);$('stats').append(s)
}
let selected=0,matches=[],options=[]
const fold=s=>s.toLowerCase().replaceAll('ё','е').replace(/корпус|корп/g,'к').replace(/[., №-]/g,'')
const dispute=r=>disputed.find(v=>v.id===r.id)
function search(){
 const text=fold($('q').value),mode=$('filter').value
 matches=rows.filter(r=>(fold(label(r)+r.id).includes(text)||r.shops?.some(s=>fold(s.name).includes(text)))&&
  (mode==='all'||mode==='shops'&&r.shops||mode.startsWith('year-')&&rowYears(r).includes(Number(mode.slice(5)))||mode==='dispute'&&dispute(r)||mode==='seen'&&r.seen.length||
   !r.seen.length&&!dispute(r)&&(mode==='plan'&&r.open||mode==='missing'&&!r.open)))
 pick(0)
}
function pick(i){
 selected=(i+matches.length)%matches.length||0
 const r=matches[selected],l=$('list');l.replaceChildren()
 document.querySelector('article').hidden=!r
 $('count').textContent=r?fmt(selected+1)+' из '+fmt(matches.length):'Нет совпадений'
 if(!r)return
 const offset=Math.floor(selected/80)*80
 for(let j=offset;j<Math.min(offset+80,matches.length);j++){
   const btn=document.createElement('button'),m=matches[j]
   btn.textContent=(m.seen.length?'✓ ':'')+label(m)
   if(j===selected)btn.className='selected'
   btn.onclick=()=>pick(j);l.append(btn)
 }
 const btn=l.querySelector('.selected')
 if(btn.offsetTop<l.scrollTop||btn.offsetTop+btn.clientHeight>l.scrollTop+l.clientHeight)l.scrollTop=btn.offsetTop
 $('address').textContent=label(r);$('osm').textContent='OSM · '+r.id
 $('state').textContent=dispute(r)?'Расхождение с планом':r.seen.length?'Частично сверено · '+rowYears(r).join(', '):'Нет подтверждённых наблюдений'
 $('details').textContent='Расчётный обзор с дорожек есть для '+r.open+' из '+r.total+' участков стен.'
 const preferred=Number($('filter').value.slice(5))
 const seen=r.seen.map(s=>viewById.get(s)).sort((a,b)=>Number(b.year===preferred)-Number(a.year===preferred))
 options=[...seen,...r.points]
 const picker=$('camera');picker.replaceChildren();picker.hidden=!options.length
 options.forEach((v,j)=>picker.add(new Option((v.id?'Съёмка '+v.year:'Расчётная точка')+' · '+Math.round(v.yaw)+'° · '+v.lat+', '+v.lon,String(j))))
 show()
}
function show(){
 const r=matches[selected],v=options[$('camera').selectedIndex]
 $('links').replaceChildren()
 $('retail').hidden=!r.shops
 $('retail').textContent=r.shops?'Голубые точки показывают примерные места по OpenStreetMap. Названия требуют сверки. '+[...new Set(r.shops.map(s=>s.name))].join(' · '):''
 function link(label,url){const a=document.createElement('a');a.textContent=label;a.href=url;a.target='_blank';a.rel='noopener noreferrer';$('links').append(a)}
 $('note').textContent=dispute(r)?.reason||(v?.id?v.houses[r.id]+(v.approximate?' Положение камеры приблизительное.':''):v?'Покрытие панорамами этой точки пока не подтверждено.':'Нужен дополнительный ракурс. По плану не удалось подобрать точку обзора на дорожке.')
 if(v?.id)link('Открыть вид в 3D','https://vsemvamdam.github.io/vsem-drive-moscow/?day&survey='+v.id)
 if(v)link('Яндекс Карты ↗','https://yandex.ru/maps/213/moscow/?'+new URLSearchParams({l:'stv,sta',z:'17','ll':v.lon+','+v.lat,'panorama[point]':v.lon+','+v.lat,'panorama[direction]':v.yaw+','+v.pitch,'panorama[span]':v.fov+',60','panorama[full]':'true'}))
 link('Контур OSM ↗','https://www.openstreetmap.org/'+(r.id[0]==='w'?'way/':'relation/')+r.id.slice(1))
 draw()
}
function draw(){
 const r=matches[selected];if(!r)return
 const v=options[$('camera').selectedIndex],points=r.rings.flat()
 if(v)points.push(v.p)
 const el=$('map'),w=el.clientWidth,h=el.clientHeight,k=Math.min(devicePixelRatio,2)
 el.width=w*k;el.height=h*k
 const ctx=el.getContext('2d'),xs=points.map(p=>p[0]),ys=points.map(p=>p[1])
 const left=Math.min(...xs),top=Math.min(...ys),right=Math.max(...xs),bottom=Math.max(...ys)
 const scale=Math.min((w-70)/(right-left+5),(h-57)/(bottom-top+5))
 const x=(left+right)/2,y=(top+bottom)/2
 ctx.scale(k,k);ctx.save();ctx.translate(w/2,h/2);ctx.scale(scale,scale);ctx.translate(-x,-y)
 ctx.strokeStyle='#50666b';ctx.lineWidth=.5/scale
 for(const obj of rows){
   for(const ring of obj.rings){
    if(!ring.some(p=>Math.abs(p[0]-x)<w/scale&&Math.abs(p[1]-y)<h/scale))continue
    ctx.beginPath();for(const p of ring)ctx.lineTo(...p);ctx.closePath()
    ctx.fillStyle=obj===r?'#80d8c1':'#365057';ctx.fill();ctx.stroke()
   }
 }
 if(v){
   ctx.translate(...v.p);ctx.rotate((v.yaw-90)*Math.PI/180)
   const d=Math.max(14,Math.hypot(v.p[0]-x,v.p[1]-y)),a=v.fov*Math.PI/360
   ctx.fillStyle='#ffd4743f';ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,d,-a,a);ctx.fill()
   ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(d,0);ctx.strokeStyle='#ffdd85';ctx.lineWidth=1.8/scale;ctx.stroke()
   ctx.beginPath();ctx.arc(0,0,5/scale,0,2*Math.PI);ctx.fillStyle='#ffe4a4';ctx.fill()
 }
 ctx.restore()
 for(const s of r.shops??[]){
   ctx.beginPath();ctx.arc(w/2+(s.p[0]-x)*scale,h/2+(s.p[1]-y)*scale,4,0,2*Math.PI)
   ctx.fillStyle='#6dcdfb';ctx.fill();ctx.strokeStyle='#142831';ctx.lineWidth=1.5;ctx.stroke()
 }
 const size=[.5,1,2,5,10,20,50,100,200].filter(n=>n*scale<92).pop()||.5
 ctx.fillStyle='white';ctx.fillRect(17,h-17,scale*size,2);ctx.font='12px system-ui';ctx.fillText(size+' м',17,h-23);ctx.fillText('С ↑',w-38,25)
}
$('camera').onchange=show;$('q').oninput=search;$('filter').onchange=search
$('next').onclick=()=>pick(selected+1);$('prev').onclick=()=>pick(selected-1)
addEventListener('resize',draw);search()
</script></html>`
writeFileSync('reports/survey-atlas.html',html)
console.log(rows.length,'buildings',plans,'candidates')
