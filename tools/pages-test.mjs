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
const browser=await chromium.launch({channel:'msedge',headless:true,args:['--enable-gpu','--use-angle=d3d11']})
const result={host:published||'local static preview',pass:false,errors:[],failed:[],writes:[]}
try{
 const p=await browser.newPage({viewport:{width:1500,height:900}})
 p.setDefaultTimeout(published?90000:20000)
 p.on('pageerror',e=>result.errors.push(e.message))
 p.on('response',r=>{if(r.status()>=400)result.failed.push(r.url())})
 p.on('request',r=>{if(!['GET','HEAD'].includes(r.method()))result.writes.push(r.method()+' '+r.url())})
 await p.goto(url+'?dusk&hood')
 await p.waitForFunction(()=>window.drive?.scene&&drive.scene.userData.surfaceCells.ready===9)
 result.build=await p.evaluate(()=>[...document.scripts].map(s=>new URL(s.src).pathname))
 result.render=await p.evaluate(()=>[drive.data.yards.length,drive.data.trees.length,drive.renderer.getContext().getError()])
 assert.deepEqual(result.render,[237,8189,0])
 await p.keyboard.press('n');await p.waitForTimeout(550)
 assert(await p.evaluate(()=>drive.pos().z< -1100))
 await mkdir('reports/north',{recursive:true})
 await p.screenshot({path:'reports/north/'+(published?'published':'preview')+'.jpg',quality:92})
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
 await select()
 await p.click('#move');assert.equal((await update(()=>p.mouse.click(957,450))).length,1)
 await select()
 assert.equal((await update(()=>p.click('#undo'))).length,0)
 assert.equal(result.failed.length+result.errors.length+result.writes.length,0)
 result.pass=true
}finally{
 console.log(result)
 await writeFile('reports/'+(published?'pages':'static')+'.json',JSON.stringify(result,null,2))
 await browser.close()
 if(!published){server.close();server.closeAllConnections()}
}
