import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {writeFileSync,mkdirSync} from 'node:fs'
const url='http://127.0.0.1:'+(process.argv[2]||'47831')+'/'
const browser=await chromium.launch({channel:'msedge',headless:true,args:['--enable-gpu','--use-angle=d3d11']})
const dir='reports/north/'
mkdirSync(dir,{recursive:true})
const report={browser:browser.version(),data:{},checks:[],errors:[],network:[]}
try{
 const p=await browser.newPage({viewport:{width:1600,height:900}})
 p.on('console',m=>{if(m.type()==='error')report.errors.push(m.text().slice(0,720))})
 p.on('pageerror',e=>report.errors.push(e.message))
 await p.route('**/*',r=>{const req=r.request().url();if([url,'data:','blob:'].some(s=>req.startsWith(s)))return r.continue();report.network.push(req);return r.abort()})
 const check=(value,name)=>{assert.ok(value,name);report.checks.push(name);console.log('ok',name)}
 const shoot=async n=>{await p.waitForTimeout(430);await p.screenshot({path:dir+n+'.jpg',quality:94})}
 await p.goto(url+'?dusk&hood')
 await p.waitForFunction(()=>!!window.drive?.first)
 const results=report.data=await p.evaluate(()=>({init:drive.first,version:[...document.scripts].map(s=>s.src),points:drive.data.t.aoi.length,houses:drive.data.buildings.length,yards:drive.data.yards.length,trees:drive.data.trees.length,environment:drive.scene.userData.lights}))
 check(results.yards>210&&results.trees>8000,'Оба участка открылись')
 await p.keyboard.press('h');await shoot('river-hood')
 await p.keyboard.press('h');await p.keyboard.press('n')
 await p.waitForTimeout(250)
 check(await p.evaluate(()=>drive.pos().z< -1120&&!drive.w.check(drive.pos())&&drive.view===0),'Свободная точка на Маршала Тухачевского')
 await shoot('street')
 await p.keyboard.press('l')
 check(!(await p.locator('#dusk').isChecked()),'Дневной свет')
 await p.keyboard.down('w');await p.waitForTimeout(1850);await p.keyboard.up('w')
 check(await p.evaluate(()=>drive.car.v>1.5&&!drive.car.block),'Движение в северной части')
 await p.keyboard.press('m');await shoot('all')
 await p.fill('#query','Паршина')
 await p.locator('#results button').first().click()
 await p.click('#route')
 check(await p.evaluate(()=>drive.route.length>1),'Путь к дому на улице Паршина')
 await p.click('#jump')
 check(await p.evaluate(()=>drive.pos().z< -1300&&!drive.w.check(drive.pos())),'Переход к адресу на Паршина')
 await shoot('parshina')
 await p.click('#gear');await p.uncheck('#lamps');await p.uncheck('#traffic')
 check(await p.evaluate(()=>!drive.scene.getObjectByName('Уличное освещение · оценка').visible),'Отключение оценочных фонарей')
 await p.check('#lamps');await p.check('#traffic');await p.check('#dusk');await p.click('#cross')
 await p.waitForTimeout(2400)
 check(await p.evaluate(()=>drive.demo&&drive.car.v>1.5&&drive.route.length>20),'Начало сквозной поездки')
 await p.keyboard.press('h');await shoot('cross')
 await p.keyboard.press('Space')
 check(await p.evaluate(()=>!drive.demo),'Возврат ручного управления')
 const views=[
  ['parshina-west',-430,-1770,1.62,.014,2],
  ['river-north',-1129,-1830,-1.22,-.148,7],
  ['glagoleva',-165,-1450,1.75,-.18,39],
  ['boulevard',350,-810,2.83,-.18,45],
  ['crossing',315,-330,-1.87,-.27,77],
  ['overview',0,-752,0,-1.5707,2460],
  ['water',-514,114,2.62,-.12,7]
 ]
 for(const dusk of [false,true]){
  await p.evaluate(v=>{const s=document.querySelector('#dusk');s.checked=v;s.dispatchEvent(new Event('change'))},dusk)
  for(const [name,x,z,a,pitch,height] of views){
   await p.evaluate(({x,z,a,pitch,height})=>drive.look({x,y:drive.w.ground(x,z)+height,z,a},pitch),{x,z,a,pitch,height})
   await shoot((dusk?'dusk-':'day-')+name)
  }
 }
 report.webGL=await p.evaluate(()=>drive.renderer.getContext().getError())
 check(!report.network.length&&!report.errors.length&&!report.webGL,'Нет внешних запросов, ошибок страницы или WebGL')
 report.ok=true
}finally{writeFileSync(dir+'browser.json',JSON.stringify(report,null,2));await browser.close()}
