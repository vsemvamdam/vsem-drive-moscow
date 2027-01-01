import {chromium} from 'playwright'
import {writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:'msedge',headless:true,args:['--enable-gpu','--use-angle=d3d11','--enable-precise-memory-info','--disable-background-timer-throttling']})
const fast=process.argv.includes('--fast'),file=fast?'reports/performance-fast.json':'reports/performance.json'
const result={browser:'Microsoft Edge '+browser.version(),mode:fast?'Быстро':'Качество',headless:true,external:[],errors:[],runs:[],scenario:'С водительского места на набережной до D11 и обратно задним ходом, режим свободного осмотра. Физика 90 Гц. После первой загрузки повторная навигация и прогрев 3 с. Рендер реального времени без пропуска шагов автопилота. Запуск до первого вызова render и активации ввода, без запуска процесса Windows. Память JS heap, без принудительного GC. Статистика кадра по requestAnimationFrame. 1% low = 1000 / среднее самого медленного 1% интервалов.'}
function stats(arr){
 const sorted=arr.slice().sort((a,b)=>a-b),n=sorted.length,slow=sorted.slice(-Math.ceil(.01*n))
 const pct=p=>sorted[Math.max(0,Math.ceil(p*n)-1)],mean=xs=>xs.reduce((s,x)=>s+x,0)/xs.length,fmt=v=>+v.toFixed(3)
 return {n,seconds:fmt(mean(arr)*n/1000),fps:fmt(1000/mean(arr)),low1:fmt(1000/mean(slow)),p50_ms:fmt(pct(.5)),p95_ms:fmt(pct(.95)),p99_ms:fmt(pct(.99)),max_ms:fmt(pct(1)),over_33ms:arr.filter(v=>v>33.33).length,over_50ms:arr.filter(v=>v>50).length}
}
const save=()=>writeFileSync(file,JSON.stringify(result,null,2))
try{
 const p=await browser.newPage({viewport:{width:3840,height:2160},deviceScaleFactor:1})
 p.on('pageerror',e=>result.errors.push(e.message));p.on('console',m=>{if(m.type()==='error')result.errors.push(m.text().slice(0,500))})
 p.on('request',r=>{if(!/^(http:\/\/127\.0\.0\.1:47831\/|data:|blob:)/.test(r.url()))result.external.push(r.url())})
 const cdp=await p.context().newCDPSession(p)
 await cdp.send('Network.enable')
 await cdp.send('Network.setBlockedURLs',{urls:['https://*','ws://*','wss://*']})
 if(fast)await p.addInitScript(()=>localStorage.quality='fast')
 const start=async()=>{
  await p.goto('http://127.0.0.1:47831/',{waitUntil:'domcontentloaded'})
  await p.waitForFunction(()=>!!window.drive?.first)
  return p.evaluate(()=>drive.first)
 }
 result.cold_ms=await start();await p.waitForTimeout(1200)
 result.warm_ms=await start()
 await p.waitForTimeout(3000)
 Object.assign(result,await p.evaluate(()=>{
  const gl=drive.renderer.getContext()
  return {version:Array.from(document.scripts,s=>s.src).filter(Boolean),renderer:gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL),buffer:[gl.drawingBufferWidth,gl.drawingBufferHeight],scale:drive.renderer.getPixelRatio(),mem_before_MB:performance.memory.usedJSHeapSize/1048576}
 }))
 console.log(result);save()
 for(let i=0;i<2;i++){
  const run=await p.evaluate(()=>new Promise(resolve=>{
   const d=window.drive,frames=[],calls=[],tri=[],chunks=[],start=performance.now()
   let last=0,maxZ=-Infinity,minZ=Infinity,far=0
   d.startDemo()
   function frame(t){
    if(last&&last<t){frames.push(t-last);calls.push(d.renderer.info.render.calls);tri.push(d.renderer.info.render.triangles)}
    last=t
    const p=d.car.p
    minZ=Math.min(p.z,minZ);maxZ=Math.max(p.z,maxZ)
    far=Math.max(far,Math.hypot(p.x-d.home.x,p.z-d.home.z))
    if(frames.length%500===0)chunks.push([frames.length,performance.memory.usedJSHeapSize/1048576])
    if(d.demo&&performance.now()-start<125000)requestAnimationFrame(frame)
    else resolve({frames,calls,tri,heap_MB:performance.memory.usedJSHeapSize/1048576,gpuResources:d.renderer.info.memory,far,final:d.car.p,block:d.car.block,completed:!d.demo,heap_samples:chunks})
   }
   requestAnimationFrame(frame)
  }))
  let {frames,calls,tri,...rest}=run
  assert.ok(run.completed&&run.far>40&&!run.block&&Math.abs(run.final.z-63.82)<1)
  const avg=a=>Math.round(a.reduce((s,v)=>s+v,0)/a.length)
  const summary={...rest,...stats(frames),avg_draw_calls:avg(calls),max_draw_calls:Math.max(...calls),avg_triangles:avg(tri)}
  result.runs.push(summary);result.growth_MB=+(run.heap_MB-result.mem_before_MB).toFixed(2)
  writeFileSync(file.replace('.json','-'+(i+1)+'.csv'),'frame_ms,draw_calls,triangles\n'+frames.map((t,i)=>[t.toFixed(3),calls[i],tri[i]].join(',')).join('\n'))
  save();console.log(summary)
 }
 assert.ok(!result.external.length&&!result.errors.length)
}finally{save();await browser.close()}

