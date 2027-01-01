import {readFileSync,writeFileSync} from 'node:fs'
const dir='reports/views/'
const data=JSON.parse(readFileSync(dir+'frames.json'))
const html=['<!doctype html><html lang="ru"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>По району с уровня глаз</title>']
html.push(`<style>
body{max-width:1500px;margin:auto;padding:32px;background:#14232c;color:#ebf1f1;font:16px/1.48 "Segoe UI",sans-serif}
h1,h2{line-height:1.2;letter-spacing:-.035em}h1{font-size:clamp(28px,4vw,52px)}h2{margin-top:48px}
p{max-width:840px;color:#c8d6df}section{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(340px,100%),1fr));gap:22px}
#yards,#north{grid-template-columns:repeat(2,minmax(0,1fr))}
img{width:100%;display:block;border-radius:10px;background:#243940;aspect-ratio:16/9}
a{color:#ffd15a;text-decoration:none}figcaption{padding:9px 0}figure{margin:0}
small{display:block;color:#a2b6c2}nav{display:flex;gap:16px;flex-wrap:wrap}
@media(max-width:740px){#yards{grid-template-columns:1fr}body{padding:16px}}
</style>
<body><nav><a href="#top">Сверху</a><a href="#eye">Улицы</a><a href="#yards">Дворы</a><a href="#north">Север</a><a href="#stops">Остановки</a><a href="frames.json">Координаты</a></nav>
<h1>Хорошёво-Мнёвники с уровня глаз</h1>
<p>Кадры локальной модели в Edge ${data.browser}, 1440 × 810, вертикальный угол обзора ${data.fov}°. Нажмите на кадр, чтобы открыть его целиком. Для этих положений и углов камеры нет сопоставленных натурных снимков. Датировка и положение отдельных деталей остаются оценочными.</p>
<p>© OpenStreetMap contributors · ODbL 1.0 · 26.12.2026. Copernicus DEM. Растительность по WRI / Meta CHMv2, CC BY 4.0 с выделением вершин крон по данным от 16.05 и 04.06.2019. <a href="../../NOTICE.md">Сведения об источниках</a></p>`)
for(const [id,title,description,start,end] of [
 ['top','План сверху','Основная территория и окружение. На краях контекста заканчиваются дороги и вода.',0,1],
 ['eye','Четырнадцать точек у земли','Высота камеры 1,69 м над рельефом. Видимые дворовые ограды и деревья местами перекрывают фасады.',1,15],
 ['yards','Тридцать дворовых групп','В каждой паре показаны въезд и место остановки в свободном режиме. Для D22 показан пеший путь. Для D25 оба вида сняты снаружи, частная крыша недоступна.',15,75],
 ['north','Северные подъезды','Подъезды к группам входов на добавленном участке. Проезд к точке проверен в симуляции. Отдельная группа может обслуживать несколько домов и не подтверждает границы двора.',75,data.ends],
 ['stops','Где остановился автомобиль','Камера на высоте 1,18 м в точке остановки симуляции. Метка city обозначает режим «Как в городе», free — свободный осмотр. Один и тот же въезд может обслуживать несколько адресов.',data.ends,data.shots.length]
]){
 html.push('<h2>'+title+'</h2><p>'+description+'</p><section id="'+id+'">')
 for(const s of data.shots.slice(start,end)){
  const dir=(Math.round(s.a*180/Math.PI)+3600)%360
  const label=s.id.endsWith('-in')?'Подход':s.id.endsWith('-yard')?'Внутри':s.id
  const link=s.stage==='stopped'?'<a href="../tracks/'+s.id+'.json">Трасса</a> · ':''
  html.push('<figure><a href="'+s.id+'.jpg"><img loading="lazy" alt="'+s.name+'" src="'+s.id+'.jpg"></a><figcaption><strong>'+label+'</strong> · '+s.name+'<small>'+link+'X '+s.x.toFixed(1)+' м · Z '+s.z.toFixed(1)+' м · азимут '+dir+'°</small></figcaption></figure>')
 }
 html.push('</section>')
}
writeFileSync(dir+'index.html',html.join('\n')+'</body></html>')
