import {chromium} from 'playwright'
import {readFile,writeFile,mkdir} from 'node:fs/promises'
import path from 'node:path'
import http from 'node:http'
import assert from 'node:assert/strict'
const dir=path.resolve('dist')
const server=http.createServer(async (req,res)=>{
 const u=new URL(req.url,'http://localhost/')
 if(!u.pathname.startsWith('/vsem-drive-moscow/')){res.writeHead(404);res.end();return}
 const file=path.resolve(dir,decodeURIComponent(u.pathname.slice('/vsem-drive-moscow/'.length))||'index.html')
 if(!file.startsWith(dir+path.sep)){res.writeHead(403);res.end();return}
 try{
  const bytes=await readFile(file)
  res.setHeader('Content-Type',({'.html':'text/html;charset=utf-8','.js':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.jpg':'image/jpeg'})[path.extname(file)]||'application/octet-stream')
  res.end(bytes)
 }catch{res.writeHead(404);res.end()}
})
const published=process.argv[2]||''
if(!published)await new Promise(r=>server.listen(0,'127.0.0.1',r))
const url=published||'http://127.0.0.1:'+server.address().port+'/vsem-drive-moscow/'
const software=process.env.PAGES_SOFTWARE==='1'
const browser=await chromium.launch(software
 ?{channel:'chrome',headless:true,args:['--use-gl=angle','--use-angle=swiftshader']}
 :{channel:'msedge',headless:true,args:['--enable-gpu','--use-angle=d3d11']})
const result={host:published||'local static preview',pass:false,errors:[],failed:[],writes:[]}
try{
 const p=await browser.newPage({viewport:software?{width:800,height:500}:{width:1500,height:900}})
 p.setDefaultTimeout(software?330000:published?120000:90000)
 if(software)await p.addInitScript(()=>{localStorage.setItem('vsem-drive-moscow:'+location.pathname+':quality','fast')})
 p.on('pageerror',e=>result.errors.push(e.message))
 p.on('response',r=>{if(r.status()>=400)result.failed.push(r.url())})
 p.on('request',r=>{if(!['GET','HEAD'].includes(r.method()))result.writes.push(r.method()+' '+r.url())})
 const started=Date.now()
 await p.goto(software?url+'?hood&demo':url,{timeout:90000})
 await p.waitForFunction(()=>window.drive?.scene&&drive.scene.userData.surfaceCells.ready===9)
 result.readyMs=Date.now()-started
 assert(await p.isChecked('#dusk'))
 if(!software)await p.goto(url+'?dusk&hood&demo',{timeout:90000})
 await p.waitForFunction(()=>window.drive?.scene&&drive.demo&&drive.view===1)
 await p.waitForFunction(()=>Math.hypot(drive.car.p.x-drive.home.x,drive.car.p.z-drive.home.z)>5)
 result.drivenMetres=await p.evaluate(()=>Math.hypot(drive.car.p.x-drive.home.x,drive.car.p.z-drive.home.z))
 result.build=await p.evaluate(()=>[...document.scripts].map(s=>new URL(s.src).pathname))
 result.render=await p.evaluate(()=>[drive.data.yards.length,drive.data.trees.length,drive.renderer.getContext().getError()])
 assert.deepEqual(result.render,[1100,40867,0])
 await p.keyboard.press('n');await p.waitForTimeout(550)
 assert(await p.evaluate(()=>drive.pos().z< -1100))
 await mkdir('reports/north',{recursive:true})
 await p.screenshot({path:'reports/north/'+(published?'published':'preview')+'.jpg',quality:92})
 result.places=[]
 for(const [key,x,z] of [['b',409,-1749],['g',148,-3706],['k',2596,-3696]]){
  await p.keyboard.press(key)
  await p.waitForFunction(([x,z])=>Math.hypot(drive.pos().x-x,drive.pos().z-z)<5,[x,z])
  await p.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve(true)))))
  assert.equal(await p.evaluate(()=>drive.renderer.getContext().getError()),0)
  result.places.push(key)
 }
 for(const id of ['khodynka','begovaya']){
  await p.evaluate(id=>document.querySelector('#view-'+id).click(),id)
  await p.waitForFunction(()=>drive.pos().x>4500&&drive.mode==='drive')
  await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(true)))))
  assert.equal(await p.evaluate(()=>drive.renderer.getContext().getError()),0)
  result.places.push(id)
 }
 result.survey=await p.evaluate(()=>drive.data.survey.stats.partial)
 assert(result.survey>=539)
 result.shopfronts=await p.evaluate(()=>[drive.scene.userData.osmSigns,drive.scene.userData.avenue.signs,drive.scene.userData.streetSigns])
 assert(result.shopfronts[0]>=384&&result.shopfronts[1]>=24&&result.shopfronts[2]>=902)
 assert(result.shopfronts.reduce((a,b)=>a+b,0)>=1310)
 await p.evaluate(()=>document.querySelector('#view-avenue').click())
 await p.waitForFunction(()=>drive.mode==='fly'&&Math.abs(drive.pos().x-1093.397)<.1)
 await p.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve(true)))))
 assert.equal(await p.evaluate(()=>drive.renderer.getContext().getError()),0)
 result.places.push('avenue')
 await p.evaluate(()=>document.querySelector('#view-field16-metro').click())
 await p.waitForFunction(()=>drive.mode==='fly'&&Math.abs(drive.pos().x-1656.343)<.1)
 await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(true)))))
 assert.equal(await p.evaluate(()=>drive.renderer.getContext().getError()),0)
 result.places.push('field16-metro')
 for(const id of ['opol-daria','zh-38','tukh-shops','park-20a','sokol-globe','park-mural','kuus-7-2','zhiv-medical','len-77-3','mal-8','avx-68','griz-spar','khex-27','lex-69','zorge-10-3','griz-salon','griz-1-1','zorge-auto-n','griz-4-1','griz-market','khex-35a','lex-37-5-hotel','griz-4-4','glag-14','lplus-75g-shops','mne-13','khplus-3','glag-5-1','mne-hotel','lplus-75b-retail','khplus-0','mne-5','glag-2','mne-19','lplus-71a','glag-19-fitness','mne-23','boch-15','zhmore-55-mural','alab-7','kumore-11-2','panf-12-grill','boch-luka','boch-7','alab-12-2','panf-2-centre','kumore-15-2','kumore-19-2','zhmore-10','zhmore-39','zhmore-58','kar-8-entry','kar-8s3','kar-13-s','birnext-31','peski-21-1','lennext-52','rn-14','rn-2','ras-cafe','ryb-18','pes2-3','vol-cheb','vasil-5','south-28','khor-88','vasil-mall']){
  await p.evaluate(id=>document.getElementById('view-'+id).click(),id)
  await p.waitForFunction(id=>{
   const {p,yaw,cameraBack=0}=drive.data.survey.views.find(v=>v.id===id)
   const a=yaw*Math.PI/180
   return drive.mode==='fly'&&Math.hypot(drive.pos().x-p[0]+cameraBack*Math.sin(a),drive.pos().z-p[1]-cameraBack*Math.cos(a))<.1
  },id)
  assert.equal(await p.evaluate(()=>drive.renderer.getContext().getError()),0)
  result.places.push(id)
 }
 await p.evaluate(()=>document.querySelector('#view-arcade').click())
 await p.waitForFunction(()=>drive.mode==='fly'&&Math.abs(drive.pos().x+1083.258)<.1)
 await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(true)))))
 assert.equal(await p.evaluate(()=>drive.renderer.getContext().getError()),0)
 result.places.push('arcade')
 await p.keyboard.press('f')
 const select=async()=>{
  await p.keyboard.press('m');await p.fill('#query','48 корпус 2')
  await p.locator('#results button').filter({hasText:'Карамышевская набережная, 48 к2'}).first().click()
  await p.locator('#audit').check()
 }
 const update=async fn=>{
  const ready=p.waitForEvent('load')
  await fn();await ready
  await p.waitForFunction(()=>!!window.drive?.scene)
  return p.evaluate(()=>Object.keys(drive.data.edits))
 }
 if(!software){
  await select()
  await p.click('#move');assert.equal((await update(()=>p.mouse.click(957,450))).length,1)
  await select()
  assert.equal((await update(()=>p.click('#undo'))).length,0)
  result.editUndo=true
 }
 assert.equal(result.failed.length+result.errors.length+result.writes.length,0)
 result.pass=true
}finally{
 console.log(result)
 await writeFile('reports/'+(published?'pages':'static')+'.json',JSON.stringify(result,null,2))
 await browser.close()
 if(!published){server.close();server.closeAllConnections()}
}
