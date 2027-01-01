import {readFileSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const {yards}=JSON.parse(readFileSync('public/data/yards.json'))
const trials=JSON.parse(readFileSync('reports/trials.json'))
const rows=[['ID','Адрес','Вариантов','Свободный осмотр, пройдено','Как в городе, пройдено','Свободный осмотр, остановки','Как в городе, остановки','Проверка на месте','С поправкой руления']]
for(const {id,name,entries} of yards){
 const byId=trials.filter(t=>t.id.startsWith(id+'-'))
 for(const e of entries) for(const strict of [true,false])
  assert.equal(byId.filter(t=>t.id===e.id&&t.strict===strict).length,1,e.id)
 const count=s=>byId.filter(t=>t.strict===s&&t.ok&&t.allowed).length
 const stops=s=>byId.filter(t=>t.strict===s&&(!t.ok||!t.allowed)).map(t=>t.id+' '+(t.reason||'Въезд исключён правилами режима')).join(' / ')
 rows.push([id,name,entries.length,count(false),count(true),stops(false),stops(true),
  id==='D22'?'Пеший путь смоделирован. Допуск не проверен':id==='D25'?'Частный двор на кровле. Нет подъёма в модели':'Фактическое право доступа не проверено',
  [...new Set(byId.filter(t=>t.hint).map(t=>t.id))].join(', ')])
}
const q=v=>'"'+String(v).replaceAll('"','""')+'"'
writeFileSync('reports/access.csv','\uFEFF'+rows.map(row=>row.map(q).join(';')).join('\r\n')+'\r\n')
console.log('Yards:',rows.length-1,'Trials:',trials.length)
