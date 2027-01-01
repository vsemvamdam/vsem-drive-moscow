import {chromium} from 'playwright'
import {writeFileSync} from 'node:fs'
const browser=await chromium.launch({channel:'msedge',args:['--enable-gpu','--use-angle=d3d11']})
try{
 const p=await browser.newPage({viewport:{width:3840,height:2160}})
 p.on('pageerror',console.error)
 const load=async()=>{
 await p.goto('http://127.0.0.1:'+(process.argv[2]||'47831')+'/')
 await p.waitForFunction(()=>!!window.drive?.first)
 return p.evaluate(()=>drive.first)}
 const first=await load();await p.waitForTimeout(700)
 const warm=await load();await p.waitForTimeout(1800)
 const data=await p.evaluate(async()=>{
  let d=window.drive,gl=d.renderer.getContext(),pixel=new Uint8Array(4)
  const sync=()=>gl.readPixels(1940,1050,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pixel)
  let times=[],rendered=0,snaps=[]
  d.startDemo()
  let pending=false
  const render=d.renderer.render.bind(d.renderer)
  d.renderer.render=(scene,cam)=>{
   render(scene,cam)
   if(cam===d.cam)pending=true
   if(pending&&d.renderer.getRenderTarget()===null){pending=false;sync();rendered++;if(rendered%100===0)snaps.push([...pixel])}
  }
  const start=performance.now()
  let t=start
  while(t-start<14500){
   await new Promise(requestAnimationFrame)
   const end=performance.now()
   times.push(end-t);t=end
  }
  times.sort((a,b)=>a-b)
  const avg=a=>a.reduce((s,x)=>s+x,0)/a.length
  return {version:[...document.scripts].map(s=>s.src),method:'После каждого полного кадра принудительно считывается пиксель из WebGL, интервалы по performance.now(). Первые 14,5 с демонстрационной поездки, день, качество.',gpu:gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL),resolution:[gl.drawingBufferWidth,gl.drawingBufferHeight],fps:1000/avg(times),low1:1000/avg(times.slice(-Math.ceil(times.length/100))),p95:times[Math.floor(.95*times.length)],p99:times[Math.floor(.99*times.length)],max:times.at(-1),rendered,elapsed:t-start,glError:gl.getError(),samples:snaps,cellStats:d.scene.userData.surfaceCells}
 })
 writeFileSync(process.argv[3]||'reports/gpu.json',JSON.stringify({first,warm,...data},null,2))
 console.log({first,warm,...data,samples:data.samples.slice(0,3)})
}finally{await browser.close()}

