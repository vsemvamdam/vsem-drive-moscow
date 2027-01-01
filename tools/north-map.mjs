// Optional static map of the verified crossing. All geometry is local OSM or
// AOI vectors and the car trace. No imagery or remote tiles.
import {readFileSync,writeFileSync} from 'node:fs'
import {chromium} from 'playwright'
const read=p=>JSON.parse(readFileSync(new URL('../'+p+'.json',import.meta.url)))
const {north,south}=read('reports/north-rings'),geo=read('reports/georeference')
const {roads}=read('public/data/roads'),{buildings}=read('public/data/buildings')
const {water,grass}=read('public/data/terrain'),cross=read('reports/north-cross'),run=cross.runs[0]
if(!cross.ok)throw Error('Требуется успешный проезд')
const journey=run.trace.map(p=>[p[1],p[3]])
const num=(n,d=2)=>n.toFixed(d).replace('.',',')
const blue='#20799a',red='#c33d35',purple='#362484'
function map(id,box,cx,cy,s){
 const [x,y,w,h]=box
 const rect='x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="20"'
 const px=([u,v])=>[x+w/2+(u-cx)*s,y+h/2+(v-cy)*s]
 const pt=p=>px(p).map(n=>n.toFixed(1)).join(',')
 const path=(p,closed=false)=>'M'+p.map(pt).join(' ')+(closed?'Z':'')
 const line=(p,color,width)=>'<path d="'+path(p)+'" stroke="'+color+'" stroke-width="'+width+'"/>'
 const fill=(all,color)=>'<path fill-rule="evenodd" fill="'+color+'" d="'+all.map(o=>path(o.ring,true)+(o.holes||[]).map(r=>path(r,true)).join('')).join('')+'"/>'
 function mark(p,t,left){
  const [a,b]=px(p),dx=left?-14:14
  return '<circle cx="'+a+'" cy="'+b+'" r="8.5" fill="'+purple+'" stroke="white" stroke-width="3"/><text style="font-weight:700" text-anchor="'+(left?'end':'start')+'" x="'+(a+dx)+'" y="'+(b+5)+'">'+t+'</text>'
 }
 const small=id==='overview'
 const filtered=roads.filter(r=>r.drive)
 const lane=(arr,color,size)=>'<path stroke="'+color+'" stroke-width="'+size+'" d="'+arr.map(r=>path(r.pts)).join('')+'"/>'
 const arterial=filtered.filter(r=>['primary','secondary','tertiary'].includes(r.kind))
 const outline=(r,c)=>'<path d="'+path(r,true)+'" stroke="'+c+'" stroke-width="2.6" fill="'+c+'" fill-opacity=".09"/>'
 const arrow=i=>{
  const [a,b]=px(journey[i]),[u,v]=px(journey[i+1])
  return '<path transform="translate('+a+' '+b+') rotate('+(Math.atan2(v-b,u-a)*180/Math.PI)+')" fill="'+purple+'" stroke="white" stroke-width="2" d="M-8 -8L10 0L-8 8L-4 0Z"/>'
 }
 const scale=small?500:200
 return '<defs><clipPath id="'+id+'"><rect '+rect+'/></clipPath></defs><g clip-path="url(#'+id+')" stroke-linejoin="round" stroke-linecap="round" fill="none"><rect '+rect+' fill="#f6f5ee"/>'+
 fill(grass,'#d8e5ce')+fill(water,'#acd7e7')+fill(buildings,'#d0cec4')+
 lane(filtered,'#ffffff',s*5)+lane(arterial,'#aaa99f',s*12)+lane(arterial,'#fff',s*8)+
 outline(south,blue)+outline(north,red)+line(journey,'white',small?7:10)+line(journey,purple,small?4:6)+
 (small?
 '<text x="397" y="288" class="city" text-anchor="middle">Хорошёво-Мнёвники</text><text x="58" y="500" class="river" transform="rotate(-88 58 500)">Москва-река</text>':
 '<text x="1135" y="395" class="street" transform="rotate(15 1135 395)">проспект Маршала Жукова</text>')+
 (small?'':[240,515,815,1122,1360].map(arrow).join('')+mark(journey[0],'Старт',false)+mark(journey.at(-1),'Финиш',false))+
 '<path stroke="#20353e" stroke-width="3" stroke-linecap="butt" d="M'+(x+24)+' '+(y+h-30)+'v7h'+(scale*s)+'v-7"/><text x="'+(x+24)+'" y="'+(y+h-40)+'">'+scale+' м</text></g>'
}
function legend(x,y,c,txt){
 return '<rect x="'+x+'" y="'+(y-11)+'" fill="'+c+'" width="25" height="5" rx="2"/><text class="caption" x="'+(x+35)+'" y="'+(y-2)+'">'+txt+'</text>'
}
const svg=`<svg width="1520" height="1010" xmlns="http://www.w3.org/2000/svg"><style>
text{font-family:Arial,sans-serif;font-size:16px;fill:#172f3b;stroke:white;stroke-width:4px;paint-order:stroke}
.title{font-size:36px;font-weight:bold}.sub{font-size:23px;font-weight:bold}.value{font-size:32px;font-weight:bold;fill:#362484}
.city{font-size:19px;font-weight:bold}.river{fill:#20677c}.street{font-size:15px}.note{fill:#526570}.caption{font-size:16px}
</style><rect width="1520" height="1010" fill="white"/>
<text class="title" x="40" y="63">Хорошёво-Мнёвники</text>
${legend(731,57,blue,'Исходный участок')}${legend(964,57,red,'Северный участок')}${legend(1200,57,purple,'Траектория автомобиля')}
${map('overview',[40,100,677,845],0,-765,.259)}
<text class="sub" x="760" y="126">Через эстакаду на проспекте Маршала Жукова</text>
<text class="note" x="760" y="158">Карамышевский проезд → южный дублёр → разворот → Живописная улица</text>
${map('detail',[760,181,720,452],-43,-504,.454)}
<text class="value" x="765" y="697">${num(run.distanceM/1000,3)} км</text>
<text class="value" x="1029" y="697">${Math.floor(run.durationSec/60)} мин ${Math.round(run.durationSec % 60)} с</text>
<text class="value" x="1260" y="697">${num(run.peakKph,1)} км/ч</text>
<text class="note" x="765" y="725">Длина маршрута</text><text class="note" x="1029" y="725">Время в игре</text><text class="note" x="1260" y="725">Пиковая скорость</text>
<path stroke="#ced7d9" d="M760 759H1480"/>
<text class="sub" x="765" y="807">Границы района в симуляторе</text>
<text x="765" y="843">Общая площадь ${num(geo.union_m2/1e6)} км². Участки перекрываются на ${num(geo.intersection_m2/1e4,1)} га.</text>
<text x="765" y="877">Северная граница проведена по красной линии на снимке пользователя.</text>
<text x="765" y="911">Среднеквадратичное отклонение на 21 опорной точке около ${num(geo.rms_ground_m_approx,1)} м.</text>
<text x="40" y="984" class="note">© OpenStreetMap contributors · ODbL 1.0 · BBBike · 26.12.2026</text>
<text x="1480" y="984" class="note" text-anchor="end">VSEM DRIVE · Проверка движения в симуляторе</text>
</svg>`
const browser=await chromium.launch({channel:'msedge',headless:true})
try{
 const page=await browser.newPage({viewport:{width:1520,height:1010}})
 await page.setContent('<style>body{margin:0}</style>'+svg)
 writeFileSync(new URL('../reports/north-map.png',import.meta.url),await page.screenshot())
}finally{await browser.close()}
