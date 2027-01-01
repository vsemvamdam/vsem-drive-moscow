import {readFileSync} from 'node:fs'
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const {stats,views,records,disputed}=JSON.parse(readFileSync(new URL('../public/data/survey.json',import.meta.url),'utf8'))
const total=Object.keys(records).length,seen=Object.values(records).filter(r=>r.seen.length)
assert.equal(total,stats.buildings)
assert.equal(seen.length,stats.partial)
assert.equal(views.length,stats.views)
const browser=await chromium.launch({channel:'msedge',headless:true,args:['--disable-gpu']})
try{
 const p=await browser.newPage({viewport:{width:1370,height:850}})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>{if(!r.url().startsWith('file:'))errors.push(r.url())})
 await p.goto(new URL('../reports/survey-atlas.html',import.meta.url).href)
 const label=async()=>p.locator('#address').textContent()
 const count=async()=>{
  const text=await p.locator('#count').textContent()
  return text==='Нет совпадений'?0:Number(text.replace(/\s/g,'').split('из').at(-1))
 }
 assert.equal(await count(),total)
 assert.match(await p.title(),new RegExp((stats.years?.length?stats.years:[stats.year]).join('–')))
 for(const [year,counts] of Object.entries(stats.byYear||{})){
   const shots=views.filter(v=>v.year===Number(year))
   const houses=new Set(shots.flatMap(v=>Object.keys(v.houses)))
   assert.equal(shots.length,counts.views)
   assert.equal(houses.size,counts.partial)
   await p.selectOption('#filter','year-'+year)
   assert.equal(await count(),houses.size)
   assert.match(await p.locator('#camera option:checked').textContent(),new RegExp('Съёмка '+year))
   assert((await p.locator('#state').textContent()).includes(year))
 }
 await p.selectOption('#filter','shops')
 const retail=await p.evaluate(()=>matches.map(r=>[r.seen.length,r.shops.length,r.points[0]?.score??0,Math.max(...r.points.map(v=>v.score??0))]))
 assert.equal(retail.length,157)
 assert(retail.every(([n,m,first,best])=>!n&&m>0&&first===best))
 assert(await p.locator('#retail').isVisible())
 await p.fill('#q','Ozon')
 assert(await count()>0&&await count()<retail.length)
 assert.match(await p.locator('#retail').textContent(),/Ozon/i)
 await p.fill('#q','')
 await p.selectOption('#filter','seen')
 assert(await p.locator('#retail').isHidden())
 assert.equal(await count(),seen.length)
 await p.fill('#q','w1181094174')
 assert.match(await label(),/79А/)
 assert.match(await p.locator('#links a').first().getAttribute('href'),/survey=arcade/)
 assert.equal(await p.locator('#camera option').count(),await p.evaluate(()=>options.length))
 await p.selectOption('#camera','1')
 assert.match(await p.locator('#links a').first().getAttribute('href'),/survey=turrets/)
 await p.fill('#q','')
 await p.fill('#q','Берзарина')
 await p.click('#next')
 await p.screenshot({path:'reports/survey-atlas.jpg',quality:91})
 await p.fill('#q','')
 for(const mode of ['dispute','missing','plan']){
  await p.selectOption('#filter',mode)
  const expected=Object.entries(records).filter(([id,row])=>{
    const disputedHere=disputed.some(d=>d.id===id)
    if(mode==='dispute')return disputedHere
    return !row.seen.length&&!disputedHere&&(mode==='plan'?row.open>0:!row.open)
  }).length
  assert.equal(await count(),expected)
  if(!expected)continue
  if(mode==='dispute')assert.match(await label(),/28 с31/)
  if(mode==='missing')assert(await p.locator('#camera').isHidden())
  if(mode==='plan'){
    assert.match(await p.locator('#links a').first().getAttribute('href'),/yandex.ru/)
    if(expected===1)continue
    await p.click('#prev')
    const end=await label()
    await p.click('#next')
    assert.notEqual(await label(),end)
  }
 }
 await p.setViewportSize({width:390,height:844})
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 assert.deepEqual(errors,[])
 console.log('OK · address, views, filters, next, previous, narrow screen, no external requests')
}finally{await browser.close()}
