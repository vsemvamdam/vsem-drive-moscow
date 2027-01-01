// Local gallery of game frames and survey viewpoints.
import {readFileSync,writeFileSync,existsSync} from 'node:fs'
import assert from 'node:assert/strict'
const read=f=>JSON.parse(readFileSync(f,'utf8'))
const {views}=read('dist/data/survey.json')
const {frames,pass}=read('reports/district/checks.json')
assert(pass)
const names=new Map()
for(const b of read('dist/data/buildings.json').buildings)if(b.address)names.set(b.parent,b.address)
const streets={mal:'Маршала Малиновского',mer:'Маршала Мерецкова',nov:'Маршала Новикова',avx:'Авиационная',mnx:'Мнёвники',zhivx:'Живописная',griz:'Гризодубовой',khex:'Хорошёвское шоссе',lex:'Ленинградский проспект',zorge:'Зорге',glag:'Генерала Глаголева',mne:'Мнёвники',khplus:'Хорошёвское шоссе',lplus:'Ленинградский проспект',boch:'Академика Бочвара',alab:'Алабяна',panf:'Панфилова',kumore:'Куусинена',zhmore:'Маршала Жукова',ras:'Расплетина',rn:'Расплетина',ryb:'Маршала Рыбалко',pes2:'2-я Песчаная',pes3:'3-я Песчаная',kar:'Бульвар Генерала Карбышева',peski:'Новопесчаная',birnext:'Маршала Бирюзова',lennext:'Ленинградский проспект',vol:'Волоколамское шоссе',south:'Народного Ополчения',khor:'Хорошёвское шоссе',vasil:'Щукинская',len:'Ленинградский проспект',sokol:'Ленинградский проспект',park:'Ходынский бульвар',kuus:'Куусинена',zh:'Маршала Жукова',zhiv:'Живописная',opol:'Народного Ополчения',tukh:'Маршала Тухачевского'}
const top=['griz-spar','khex-27','lex-69','zorge-10-3','griz-salon','griz-1-1','zorge-auto-n','griz-4-1','griz-market','khex-35a','lex-37-5-hotel','griz-4-4','mal-8','avx-68','glag-14','lplus-75g-shops','mne-13','khplus-3','glag-5-1','mne-hotel','lplus-75b-retail','khplus-0','mne-5','glag-2','mne-19','lplus-71a','glag-19-fitness','mne-23','boch-15','zhmore-55-mural','alab-7','kumore-11-2','panf-12-grill','boch-luka','boch-7','alab-12-2','panf-2-centre','kumore-15-2','kumore-19-2','zhmore-10','zhmore-39','zhmore-58','kar-8-entry','kar-8s3','kar-13-s','birnext-31','peski-21-1','lennext-52','rn-14','rn-2','ras-cafe','ryb-18','pes2-3','vol-cheb','vasil-5','south-28','khor-88','vasil-mall','vasil-17','vol-magnit','vol-ten','south-29','vol-magnolia','sokol-globe','park-mural','kuus-7-2','opol-daria','zh-38','zhiv-medical','tukh-mosaic','kuus-6-2','len-77-3','park-20a','opol-45']
const rank=o=>top.indexOf(o.id)<0?100:top.indexOf(o.id)
const game='https://vsemvamdam.github.io/vsem-drive-moscow/'
const rows=[]
const recent=new Set(['mal','nov','mer','mnx','avx','zhivx','griz','khex','lex','zorge'])
for(const v of views){
 const id=v.id,street=id.startsWith('griz-clinic')?'Проезд Берёзовой Рощи':['boch-14','boch-luka','boch-cross'].includes(id)?'Маршала Новикова':id==='vasil-church'?'Авиационная':id.startsWith('vasil-')&&Object.keys(v.houses).some(k=>names.get(k)?.includes('Василевского'))?'Маршала Василевского':streets[id.split('-')[0]]
 if(!street||!id.includes('-'))continue
 const angle=o=>'https://yandex.ru/maps/213/moscow/?'+new URLSearchParams({l:'stv,sta',z:'17','panorama[full]':'true','panorama[point]':[o.lon,o.lat],'panorama[direction]':[o.yaw,o.pitch],'panorama[span]':[o.fov,60]})
 const shot=key=>{
  assert(frames[key]?.err===0&&frames[key].tiles===0&&existsSync('reports/district/'+key+'.jpg'),key)
  return 'district/'+key+'.jpg'
 }
 const address=id==='glag-30-pharmacy'?'Аптека у Глаголева, 30 к2':id==='boch-luka'?'Храм святителя Луки':id==='vol-side'?'У Волоколамского шоссе, 14':id==='vol-arches'?'Волоколамское шоссе, 6 и 8':[...new Set(Object.keys(v.houses).map(k=>names.get(k)).filter(Boolean))].join(' · ')||street
 const night=!!frames[id+'-night'],detail=frames[id+'-detail']?shot(id+'-detail'):null
 rows.push({id,street,address,recent:recent.has(id.split('-')[0]),year:v.year,notes:[...Object.values(v.houses),...(v.cameraBack?[`Камера в игре смещена ${v.cameraBack<0?'вперёд':'назад'} на ${Math.abs(v.cameraBack)} м для обзора фасада.`]:[])],pano:angle(v),day:shot(id),detail,zoom:detail?(id==='zhmore-55-mural'?5:2.4):null,night:night?shot(id+'-night'):null})
}
rows.sort((a,b)=>rank(a)-rank(b)||a.street.localeCompare(b.street,'ru')||a.address.localeCompare(b.address,'ru',{numeric:true}))
assert.equal(rows.length,570)
assert.equal(rows.filter(r=>r.detail).length,18)
const added=rows.filter(r=>r.recent)
assert.equal(added.length,46)
const covered=new Map()
for(const row of added){
 const {p,houses,year,cameraBack=0,yaw}=views.find(v=>v.id===row.id)
 const {pos}=frames[row.id]
 const a=yaw*Math.PI/180
 assert(Math.hypot(pos.x-p[0]+Math.sin(a)*cameraBack,pos.z-p[1]-Math.cos(a)*cameraBack)<.01,row.id)
 for(const id of Object.keys(houses)){
  covered.set(id,Math.max(year,covered.get(id)??0))
 }
}
assert.equal(covered.size,48)
assert.equal([...covered.values()].filter(year=>year===2026).length,9)
const html=`<!doctype html>
<html lang="ru"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>VSEM Drive · Улицы Москвы</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#111619;color:#f3f5f5;font:16px/1.5 'Segoe UI',Arial,sans-serif}main{max-width:1540px;padding:clamp(18px,4vw,60px);margin:auto}header,nav,.links,.row{display:flex;align-items:center;gap:12px;flex-wrap:wrap}header,.row{justify-content:space-between}strong{letter-spacing:.04em}i{display:inline-grid;place-items:center;background:#ffd15e;color:#14191e;border-radius:7px;font:900 20px Arial;width:33px;height:33px;margin-right:10px}h1{font-size:clamp(30px,4vw,56px);letter-spacing:-.035em;line-height:1.05;margin:42px 0 15px}header,small,p,summary{color:#b6c2c5}small{font-size:14px}p{margin:0;max-width:820px}nav{margin:29px 0 18px}select,input,a,button{color:inherit;font:inherit;border:1px solid #445054;border-radius:9px;background:#20272b;min-width:0;cursor:pointer;padding:10px 14px}input{flex:1;cursor:text;min-width:min(100%,245px)}button:hover,a:hover,select:hover{border-color:#ffcf54}a{text-decoration:none}a.start{background:#ffcf54;color:#141a1c;border-color:#ffcf54;font-weight:600}a.start:hover{background:#ffe092}button[aria-pressed=true]{background:#ffd15e;color:#151b1d;border-color:#ffd15e}#results{display:grid;gap:22px;grid-template-columns:repeat(auto-fit,minmax(min(410px,100%),1fr));align-items:start}article{overflow:hidden;background:#1b2226;border-radius:15px;border:1px solid #303b40;max-width:740px}figure{position:relative;margin:0}figure a{display:block;padding:0;border:0}img{width:100%;aspect-ratio:1500/765;display:block;object-fit:cover}figure button{position:absolute;bottom:11px;right:12px;background:#13191eeb;color:white;padding:6px 12px;font-size:14px}figure .closeup{left:12px;right:auto}figure button:focus-visible{outline:3px solid #ffd15e}section{padding:18px 20px}.row{font-size:13px;letter-spacing:.024em;color:#b7c4ca}em{font-style:normal;color:#ffd15e}h2{font-size:21px;line-height:1.29;margin:6px 0 15px}details{font-size:15px}summary{cursor:pointer}details p{margin-top:9px}.links{margin-top:18px;font-size:14px}.links a{padding:8px 13px}#count{margin-bottom:18px;color:#b6c2c5;font-variant-numeric:tabular-nums}input::placeholder{color:#adbec3}select{max-width:100%}@media(max-width:570px){nav>*{width:100%}section{padding:15px}.links{gap:8px}.links a{font-size:13px;padding:9px}header a{font-size:14px}header small{display:none}}
</style>
<main>
<header><strong><i>V</i>VSEM DRIVE</strong><small>МОСКВА &nbsp; / &nbsp; 1.10.0</small><a href="${game}" target="_blank" rel="noopener">Начать поездку ↗</a></header>
<h1>Улицы Москвы</h1>
<p>Кадры из игры. Нажмите на снимок, чтобы рассмотреть детали. Год относится к панораме, по которой сверяли фасад. Яндекс Карты могут открыть другую дату или ближайшую точку.</p>
<nav><input type="search" placeholder="Адрес, вывеска или деталь" aria-label="Поиск"><select id="street" aria-label="Улица"><option value="">Все улицы</option></select><select id="year" aria-label="Год панорамы"><option value="">Оба года</option><option>2026</option><option>2025</option></select><button id="recent" aria-pressed="false">Новое в 1.10 · ${added.length}</button><button id="clear">Сбросить</button></nav>
<div id="count" role="status"></div><div id="results"></div>
<template id="card"><article><figure><a target="_blank" rel="noopener"><img loading="lazy"></a><button class="light">Вечером</button><button class="closeup">Крупно</button></figure><section>
<div class="row"><span></span><em></em></div><h2></h2>
<details><summary>Что видно на панораме</summary></details>
<div class="links"><a class="start" target="_blank" rel="noopener">В игре ↗</a><a class="source" target="_blank" rel="noopener noreferrer">Яндекс Карты ↗</a></div>
</section></article></template>
</main>
<script>
const rows=${JSON.stringify(rows).replaceAll('<','\\u003c')};
const get=s=>document.querySelector(s),street=get('#street'),year=get('#year'),recent=get('#recent'),q=get('input'),out=get('#results')
for(const name of [...new Set(rows.map(r=>r.street))].sort((a,b)=>a.localeCompare(b,'ru')))street.add(new Option(name,name))
function card(r){
 const el=get('#card').content.firstElementChild.cloneNode(true),find=s=>el.querySelector(s)
 find('h2').textContent=r.address;find('span').textContent=r.street;find('em').textContent='Съёмка '+r.year
 find('.source').href=r.pano
 for(const n of r.notes){let p=document.createElement('p');p.textContent=n;find('details').append(p)}
 const light=find('.light'),closeup=find('.closeup')
 light.hidden=!r.night
 closeup.hidden=!r.detail
 const shot=mode=>{
  const dusk=mode==='night',detail=mode==='detail'
  find('img').src=find('figure a').href=r[mode]
  find('img').alt=r.address+(dusk?' вечером':detail?' крупным планом':' днём')
  light.textContent=dusk?'Днём':'Вечером'
  closeup.textContent=detail?'Общий план':'Крупно'
  light.onclick=()=>shot(dusk?'day':'night')
  closeup.onclick=()=>shot(detail?'day':'detail')
  find('.start').href='${game}?'+(dusk?'dusk':'day')+'&survey='+r.id+(detail?'&zoom='+r.zoom:'')
 }
 shot('day')
 return el
}
const norm=x=>x.toLowerCase().replaceAll('ё','е').replace(/[^а-яa-z0-9]/g,'')
function render(){
 const onlyRecent=recent.getAttribute('aria-pressed')==='true'
 const list=rows.filter(r=>(!onlyRecent||r.recent)&&(!street.value||street.value===r.street)&&(!year.value||year.value==r.year)&&norm([r.address,r.street,...r.notes].join(' ')).includes(norm(q.value)))
 get('#count').textContent=list.length?'Показано '+list.length+' из '+rows.length+' ракурсов':'Совпадений нет. Попробуйте другое название.'
 out.replaceChildren(...list.map(card))
}
q.oninput=street.onchange=year.onchange=render
recent.onclick=()=>{recent.setAttribute('aria-pressed',String(recent.getAttribute('aria-pressed')!=='true'));render()}
get('#clear').onclick=()=>{recent.setAttribute('aria-pressed','false');q.value=year.value=street.value='';render()}
render()
</script></html>`
writeFileSync('reports/streets.html',html+'\n')
console.log(rows.length,'street views and',rows.filter(r=>r.night).length,'evening shots plus',rows.filter(r=>r.detail).length,'details')
