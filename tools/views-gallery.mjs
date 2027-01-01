import {readFileSync,writeFileSync} from 'node:fs'
const dir='reports/views/'
const data=JSON.parse(readFileSync(dir+'frames.json'))
const firstE=data.shots.findIndex(s=>s.id.startsWith('E'))
const east=firstE>=0?firstE:data.ends
const firstQ=data.shots.findIndex(s=>s.id.startsWith('Q'))
const extension=firstQ>=0?firstQ:data.ends
const escapeText=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const html=['<!doctype html><html lang="ru"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>По району с уровня глаз</title>']
html.push(`<style>
body{max-width:1500px;margin:auto;padding:32px;background:#14232c;color:#ebf1f1;font:16px/1.48 "Segoe UI",sans-serif}
h1,h2{line-height:1.2;letter-spacing:-.035em}h1{font-size:clamp(28px,4vw,52px)}h2{margin-top:48px}
p{max-width:840px;color:#c8d6df}section{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(340px,100%),1fr));gap:22px}
#yards,#north,#extension{grid-template-columns:repeat(2,minmax(0,1fr))}
img{width:100%;display:block;border-radius:10px;background:#243940;aspect-ratio:16/9}
a{color:#ffd15a;text-decoration:none}figcaption{padding:9px 0}figure{margin:0}
small{display:block;color:#a2b6c2}nav{display:flex;gap:16px;flex-wrap:wrap}
input{width:min(100%,470px);margin-top:8px;padding:12px;color:#eff4f6;background:#253847;border:1px solid #527184;border-radius:6px;font:inherit;box-sizing:border-box}
[hidden]{display:none!important}
@media(max-width:740px){#yards,#north,#extension{grid-template-columns:1fr}body{padding:16px}}
</style>
<body><nav><a href="#top">Сверху</a><a href="#eye">Улицы</a><a href="#yards">Дворы</a><a href="#north">Кварталы N</a><a href="#extension">Кварталы Q</a><a href="#east">Кварталы E</a><a href="#stops">Остановки</a><a href="frames.json">Координаты</a></nav>
<h1>От набережной до Сокола</h1>
<p>В галерее собраны виды улиц, въездов и точек остановки. Кадры с одной буквой и номером относятся к одной дворовой группе.</p>
<p><a href="../district/berzarina.jpg">Берзарина днём</a> · <a href="../district/shops.jpg">Вечерние витрины</a> · <a href="../district/mural.jpg">Роспись на Василевского</a> · <a href="../district/map.jpg">Карта</a></p>
<label>Поиск по адресу, двору или номеру попытки<br><input type="search" id="query" placeholder="Например, Q008 или Паршина"></label>
<output id="amount"></output>
<p>Кадры локальной модели в Edge ${data.browser}, 1440 × 810, вертикальный угол обзора на улицах ${data.fov}°. Нажмите на кадр, чтобы открыть его целиком. Для этих положений и углов камеры нет сопоставленных натурных снимков. Датировка и положение отдельных деталей остаются оценочными.</p>
<p>© OpenStreetMap contributors · ODbL 1.0 · 26.12.2026. Copernicus DEM. Растительность по WRI / Meta CHMv2, CC BY 4.0 с выделением вершин крон по данным от 16.05 и 04.06.2019. <a href="../../NOTICE.md">Сведения об источниках</a></p>`)
for(const [id,title,description,start,end] of [
 ['top','План сверху','Обзор с высоты 1 640 м при угле 118°. На краях модели заканчиваются дороги и вода.',0,1],
 ['eye','Четырнадцать точек у земли','Высота камеры 1,69 м над рельефом. Видимые дворовые ограды и деревья местами перекрывают фасады.',1,15],
 ['yards','Тридцать дворовых групп','В каждой паре показаны въезд и место остановки в свободном режиме. Для D22 показан пеший путь. Для D25 оба вида сняты снаружи, частная крыша недоступна.',15,75],
 ['north','Северные подъезды','Подъезды к группам входов на добавленном участке. Проезд к точке проверен в симуляции. Отдельная группа может обслуживать несколько домов и не подтверждает границы двора.',75,extension],
 ['extension','От Берзарина до Сокола','Въезды и дворовые виды групп Q. Выберите нужный адрес через поиск.',extension,east],
 ['east','Ходынка и Беговая','Въезды и дворовые виды групп E.',east,data.ends],
 ['stops','Где остановился автомобиль','Камера на высоте 1,18 м в точке остановки симуляции. Метка city обозначает режим «Как в городе», free — свободный осмотр. Один и тот же въезд может обслуживать несколько адресов.',data.ends,data.shots.length]
]){
 html.push('<h2>'+title+'</h2><p>'+description+'</p><section id="'+id+'">')
 for(const s of data.shots.slice(start,end)){
  const dir=(Math.round(s.a*180/Math.PI)+3600)%360
  const label=s.id.endsWith('-in')?'Подход':s.id.endsWith('-yard')?'Внутри':s.id
  const link=s.stage==='stopped'?'<a href="../tracks/'+s.id+'.json">Трасса</a> · ':''
  const name=escapeText(s.name)
  html.push('<figure data-id="'+escapeText(s.id)+'"><a href="'+s.id+'.jpg"><img loading="lazy" alt="'+name+'" src="'+s.id+'.jpg"></a><figcaption><strong>'+label+'</strong> · '+name+'<small>'+link+'X '+s.x.toFixed(1)+' м · Z '+s.z.toFixed(1)+' м · азимут '+dir+'°</small></figcaption></figure>')
 }
 html.push('</section>')
}
writeFileSync(dir+'index.html',html.join('\n')+`<script>
const figures=[...document.querySelectorAll('figure')],input=document.querySelector('#query');
const fold=s=>s.toLowerCase().replaceAll('ё','е').replace(/[^a-z0-9а-я]/g,'');
function refresh(){
 const q=fold(input.value);
 let count=0;
 for(const f of figures){
  f.hidden=!fold(f.dataset.id+' '+f.textContent).includes(q);
  if(!f.hidden)count++;
 }
 for(const section of document.querySelectorAll('section')){
  const hide=!section.querySelector('figure:not([hidden])');
  section.hidden=section.previousElementSibling.hidden=section.previousElementSibling.previousElementSibling.hidden=hide;
 }
 document.querySelector('#amount').textContent='  '+count+' из '+figures.length;
}
input.addEventListener('input',refresh);
refresh();
</script></body></html>`)
