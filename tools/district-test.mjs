import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const out='reports/district/'
fs.mkdirSync(out,{recursive:true})
const browser=await chromium.launch({channel:'msedge',headless:true,args:['--enable-gpu','--use-angle=d3d11','--enable-precise-memory-info']})
const result={browser:browser.version(),frames:{},errors:[],external:[]}
const url='http://127.0.0.1:47831/'
try{
 const p=await browser.newPage({viewport:{width:1500,height:765}})
 p.setDefaultTimeout(90000)
 p.on('pageerror',e=>{console.log('error',e.message.slice(0,560));result.errors.push(e.message)})
 p.on('console',m=>{if(['error','warning'].includes(m.type())){console.log(m.type(),m.text().slice(0,700));if(m.type()==='error')result.errors.push(m.text().slice(0,1200))}})
 p.on('response',r=>{if(r.status()>=400)result.errors.push(r.url())})
 p.on('request',r=>{if(![url,'blob:','data:'].some(x=>r.url().startsWith(x)))result.external.push(r.url())})
 await p.goto(url+'?day&berzarina')
 await p.waitForFunction(()=>!!window.drive?.first)
 result.init=await p.evaluate(()=>[drive.first,drive.data.buildings.length,drive.data.yards.length,drive.data.trees.length,performance.memory.usedJSHeapSize])
 console.log(result.init)
 const take=async name=>{
  await p.waitForTimeout(760)
  const frame=await p.evaluate(()=>({pos:drive.pos(),mode:drive.mode,err:drive.renderer.getContext().getError(),ms:drive.times.slice(-12).map(Math.round),fov:drive.cam.fov,draw:drive.renderer.info.render,heap:performance.memory.usedJSHeapSize,tiles:drive.scene.userData.surfaceCells.errors}))
  console.log(name,frame.pos.x,frame.pos.z,frame.ms.join(','),frame.err); result.frames[name]=frame
  await p.screenshot({path:out+name+'.jpg',quality:94})
  assert(!frame.err&&!frame.tiles)
 }
 const key=k=>p.keyboard.press(k)
 await key('h')
 await take('berzarina')
 assert(Math.abs(result.frames.berzarina.pos.x-409.0765)<.01)
 await key('l');await take('shops');await key('l')
 await key('f');await take('driver')
 await key('g');await take('mural')
 assert(Math.abs(result.frames.mural.pos.z+3706.1107)<.01)
 await key('f');await take('shchukino')
 await key('k');await take('sokol')
 assert(result.frames.sokol.pos.x>2450)
 await p.keyboard.down('w');await p.waitForTimeout(1800);await p.keyboard.up('w')
 await take('drive')
 assert(await p.evaluate(()=>drive.car.v>1&&!drive.car.block))
 await key('h');await key('m');await take('map')
 await p.fill('#query','Пятая Авеню')
 assert.match(await p.locator('#results button').first().innerText(),/Бирюзова, 32/)
 await p.fill('#query','Ozon')
 assert((await p.locator('#results button').count())>2)
 await p.fill('#query','Швейные машины')
 assert.match(await p.locator('#results button').first().innerText(),/Куусинена/)
 await p.fill('#query','Кубке УЕФА')
 await p.locator('#results button').first().click()
 assert.match(await p.locator('#sight p').innerText(),/ЦСКА/)
 await p.fill('#query','Маршала Василевского')
 assert(await p.locator('#results button').count()>1)
 await p.fill('#query','')
 await p.selectOption('#filter','survey')
 assert.equal(await p.locator('#results button').count(),await p.evaluate(()=>drive.data.survey.stats.partial))
 await p.fill('#query','w301874547')
 await p.locator('#results button').first().click()
 assert.match(await p.locator('#sight').innerText(),/Мясная лавка/)
 assert.match(await p.locator('#sight a').getAttribute('href'),/37\.475476/)
 await take('survey')
 await p.click('#sight button')
 await key('h')
 await take('market')
 assert(Math.abs(result.frames.market.pos.x-623.326)<.02)
 for(const id of ['school','towers','terraces','garages','crossing','arcade','gate','oriel','turn','panels','court','avenue',...await p.evaluate(()=>drive.data.survey.views.filter(v=>v.id.includes('-')).map(v=>v.id))]){
  await p.evaluate(id=>drive.observe(drive.data.survey.views.find(v=>v.id===id)),id)
  assert.equal(await p.evaluate(()=>drive.cam.zoom),1)
  await take(id)
  if(['mal-8','griz-spar','griz-market','khex-27','lex-37-5-hotel','zorge-10-3','griz-4-1','glag-14','lplus-75g-shops','mne-13','khplus-3','mne-hotel','glag-2','zhmore-55-mural','boch-15','kumore-11-2','alab-7','zhmore-10'].includes(id)){
   await p.mouse.move(750,380)
   const target=id==='zhmore-55-mural'?5:2.4
   await p.mouse.wheel(0,-Math.log(target)*500)
   await p.waitForFunction(zoom=>Math.abs(drive.cam.zoom-zoom)<.03,target)
   await take(id+'-detail')
   await p.mouse.wheel(0,1200)
   await p.waitForFunction(()=>drive.cam.zoom===1)
  }
  if(['opol-daria','zh-38','tukh-shops','park-20a','sokol-globe','kuus-7-2','mal-8','avx-68','griz-spar','khex-27','lex-69','zorge-10-3','griz-salon','griz-1-1','zorge-auto-n','griz-4-1','griz-market','khex-35a','lex-37-5-hotel','griz-4-4','glag-14','lplus-75g-shops','mne-13','khplus-3','glag-5-1','mne-hotel','lplus-75b-retail','khplus-0','mne-5','glag-2','mne-19','lplus-71a','glag-19-fitness','mne-23','boch-15','zhmore-55-mural','alab-7','kumore-11-2','panf-12-grill','boch-luka','boch-7','alab-12-2','panf-2-centre','kumore-15-2','kumore-19-2','zhmore-10','zhmore-39','zhmore-58','kar-8-entry','kar-8s3','kar-13-s','birnext-31','peski-21-1','lennext-52','rn-14','rn-2','ras-cafe','ryb-18','pes2-3','vol-cheb','vasil-5','south-28','khor-88','vasil-mall'].includes(id)){
   await key('l');await take(id+'-night');await key('l')
  }
  if(id==='avenue'){
    await key('l');await take('avenue-night');await key('l')
    result.shopfronts=await p.evaluate(()=>{
      const {avenue,osmSigns,streetSigns}=drive.scene.userData,d=drive.data
      const parents=new Map(d.buildings.map(b=>[b.id,b.parent]))
      return {avenue,osmSigns,streetSigns,buildings:new Set(d.retail.map(t=>parents.get(t.building))).size,
       years:d.survey.stats.byYear,retail:d.retail.length}
    })
    assert.equal(result.shopfronts.osmSigns,result.shopfronts.retail)
    assert(result.shopfronts.avenue.signs>=24&&result.shopfronts.osmSigns>=384)
    assert(result.shopfronts.streetSigns>=902)
    assert(result.shopfronts.streetSigns+result.shopfronts.osmSigns+result.shopfronts.avenue.signs>=1310)
    await p.evaluate(()=>document.querySelector('#retail').click())
    await p.waitForFunction(()=>drive.scene.children.every(o=>o.name!=='Витрины · OSM'||!o.visible))
    await p.evaluate(()=>document.querySelector('#retail').click())
  }
 }
 for(const id of ['khodynka','grizodubova','begovaya','aviation']){
  await p.evaluate(id=>document.querySelector('#view-'+id).click(),id)
  await take(id)
  assert.equal(result.frames[id].mode,'drive')
 }
 assert.equal(result.external.length+result.errors.length,0)
 result.pass=true
}finally{
 fs.writeFileSync(out+'checks.json',JSON.stringify(result,null,2))
 await browser.close()
}
