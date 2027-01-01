import {chromium} from 'playwright'
import {writeFileSync,appendFileSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
const browser=await chromium.launch({channel:'msedge',args:['--enable-gpu','--use-angle=d3d11']})
try{
 const p=await browser.newPage({viewport:{width:1920,height:1080}})
 p.on('pageerror',console.error)
 await p.goto('http://127.0.0.1:47831/?dusk&hood')
 await p.waitForFunction(()=>!!window.drive?.first);await p.waitForTimeout(1250)
 const source='reports/evening-run.webm'
 writeFileSync(source,'')
 await p.exposeFunction('storeChunk',data=>appendFileSync(source,Buffer.from(data,'base64')))
 await p.evaluate(async()=>{
  const d=drive,c=d.renderer.domElement,stream=c.captureStream(30)
  const rec=new MediaRecorder(stream,{mimeType:'video/webm;codecs=vp9',videoBitsPerSecond:12500000})
  const bits=[]
  rec.ondataavailable=e=>bits.push(e.data)
  const stopped=new Promise(resolve=>rec.onstop=resolve)
  rec.start(1000);d.startDemo();dispatchEvent(new KeyboardEvent('keydown',{code:'KeyV'}))
  const started=performance.now()
  await new Promise(resolve=>{
   let switched=false,exit=false
   function tick(){
    const t=(performance.now()-started)*.001
    if(t>11&&!switched){switched=true;dispatchEvent(new KeyboardEvent('keydown',{code:'KeyV'}))}
    if(t>19&&!exit){exit=true;dispatchEvent(new KeyboardEvent('keydown',{code:'KeyV'}))}
    if(t<31&&d.demo)requestAnimationFrame(tick);else resolve()
   }
   requestAnimationFrame(tick)
  })
  rec.stop();await stopped
  for(const b of bits){
   const f=new FileReader()
   const url=await new Promise(done=>{f.onload=()=>done(f.result);f.readAsDataURL(b)})
   await window.storeChunk(url.split(',')[1])
  }
 })
 await browser.close()
 execFileSync('ffmpeg',['-hide_banner','-loglevel','error','-y','-i',source,'-an','-vf','fps=30','-vcodec','libx264','-preset','veryfast','-crf','17','-pix_fmt','yuv420p','-movflags','+faststart','reports/drive-dusk.mp4'],{windowsHide:true})
}finally{await browser.close()}
