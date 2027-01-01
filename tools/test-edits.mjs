import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {readFile,writeFile,mkdtemp} from 'node:fs/promises'
import {pathToFileURL} from 'node:url'
import path from 'node:path'

// Use an ephemeral port and a separate patch store. No access to personal edits.
const tmp=await mkdtemp('reports/edit-test-')
const code=(await readFile('serve.mjs','utf8')).split('async function ready')[0]
  .replace("dir=path.join(cwd,'dist')","dir=path.resolve('dist')")
assert(code.includes("patchDir=path.join(cwd,'data','manual')"))
const testServer=path.resolve(tmp,'server.mjs')
await writeFile(testServer,code+"\nawait new Promise(ok=>server.listen(0,local,ok));export default server;")
const server=(await import(pathToFileURL(testServer))).default
const url='http://127.0.0.1:'+server.address().port+'/'
let browser
try {
 browser=await chromium.launch({channel:'msedge',headless:true,args:['--enable-gpu','--use-angle=d3d11']})
 const p=await browser.newPage({viewport:{width:1620,height:914}})
 p.setDefaultTimeout(7000)
 const errors=[]
 p.on('pageerror',e=>errors.push(String(e)))
 const select=async()=>{
  await p.waitForFunction(()=>!!window.drive?.scene)
  await p.keyboard.press('m')
  await p.fill('#query','48 корпус 2')
  await p.locator('#results button').filter({hasText:'Карамышевская набережная, 48 к2'}).first().click()
  await p.locator('#audit').check()
 }
 const saved=async fn=>{
  const reload=p.waitForEvent('load')
  const resp=p.waitForResponse(r=>r.url()===url+'edits'&&r.request().method()==='POST')
  await fn()
  assert.equal((await resp).status(),200)
  await reload
  await p.waitForFunction(()=>!!window.drive?.scene)
  return p.evaluate(()=>drive.data.edits)
 }
 await p.goto(url)
 await select()
 assert.deepEqual(await p.evaluate(()=>drive.data.edits),{})
 await p.click('#move')
 const patch=await saved(()=>p.mouse.click(1017,457))
 const id=Object.keys(patch)[0]
 assert(patch[id].ring.length>2)
 await select()
 await p.click('#shape')
 const [x,z]=patch[id].ring[0], [cx,cz]=patch[id].origin
 const px=1010+(x-cx)*3.5,py=457+(z-cz)*3.5
 const after=await saved(async()=>{
  await p.mouse.move(px,py)
  await p.mouse.down()
  await p.mouse.move(px+6,py+3,{steps:4})
  await p.mouse.up()
 })
 assert.notDeepEqual(patch[id].ring,after[id].ring)
 await select()
 assert.deepEqual(await saved(()=>p.click('#undo')),{})
 assert.deepEqual(errors,[])
 const report={ok:true,browser:browser.version(),id,tested:['Пустое изолированное хранилище','Сдвиг дома','Чтение после перезапуска','Правка вершины контура','Отмена и повторное чтение'],errors}
 await writeFile('reports/edit-test.json',JSON.stringify(report,null,2))
 console.log(report)
}finally{
 await browser?.close()
 server.close()
 server.closeAllConnections()
}
