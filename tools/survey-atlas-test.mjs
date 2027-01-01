import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:'msedge',headless:true,args:['--disable-gpu']})
try{
 const p=await browser.newPage({viewport:{width:1370,height:850}})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>{if(!r.url().startsWith('file:'))errors.push(r.url())})
 await p.goto(new URL('../reports/survey-atlas.html',import.meta.url).href)
 const label=async()=>p.locator('#address').textContent()
 const count=async()=>Number((await p.locator('#count').textContent()).replace(/\s/g,'').split('из').at(-1))
 assert.equal(await count(),5143)
 await p.selectOption('#filter','seen')
 assert.equal(await count(),26)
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
  assert(await count()>0)
  if(mode==='dispute')assert.match(await label(),/28 с31/)
  if(mode==='missing')assert(await p.locator('#camera').isHidden())
  if(mode==='plan'){
    assert.match(await p.locator('#links a').first().getAttribute('href'),/yandex.ru/)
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
