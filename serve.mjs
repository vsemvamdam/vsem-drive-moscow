import http from 'node:http'
import {fileURLToPath} from 'node:url'
import {readFile,stat,writeFile,mkdir,rename} from 'node:fs/promises'
import {spawn} from 'node:child_process'
import path from 'node:path'
const cwd=fileURLToPath(new URL('.',import.meta.url)), dir=path.join(cwd,'dist')
const local='127.0.0.1', patchDir=path.join(cwd,'data','manual'), file=path.join(patchDir,'edits.json')
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.woff2':'font/woff2','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary'}
const server=http.createServer(async(req,res)=>{
  const end=(status,s='')=>{res.writeHead(status);res.end(s)}
  try{
    const host=local+':'+server.address().port
    if(req.headers.host!==host) return end(403)
    let p=decodeURIComponent(new URL(req.url,'http://'+host).pathname)
    if(p==='/ready') return end(200,'VSEM/Drive/Moscow/v1')
    if(p==='/edits'){
      res.setHeader('Content-Type','application/json')
      res.setHeader('Cache-Control','no-store')
      if(req.method==='GET')return end(200,await readFile(file).catch(()=>'{}'))
      if(req.method!=='POST'||req.headers.origin!=='http://'+host||req.headers['content-type']!=='application/json')return end(403)
      let body=''
      req.setEncoding('utf8')
      for await(const chunk of req){body+=chunk;if(body.length>2000000)return end(413)}
      const edits=JSON.parse(body)
      if(!edits||typeof edits!=='object'||Array.isArray(edits))return end(400)
      await mkdir(patchDir,{recursive:true})
      const tmp=file+'.'+Date.now()+'.tmp'
      await writeFile(tmp,JSON.stringify(edits,null,2))
      await rename(tmp,file)
      return end(200,'{}')
    }
    if(req.method!=='GET'&&req.method!=='HEAD')return end(405)
    const target=path.resolve(dir,'.'+(p==='/'?'/index.html':p))
    if(!target.startsWith(dir+path.sep))return end(403)
    res.setHeader('Content-Type',types[path.extname(target)]||'application/octet-stream')
    const st=await stat(target)
    const tag='"'+st.size+'-'+st.mtimeMs+'"'
    res.setHeader('ETag',tag)
    res.setHeader('Cache-Control','no-cache')
    if(req.headers['if-none-match']===tag)return end(304)
    end(200,await readFile(target))
  }catch(e){end(e.code==='ENOENT'?404:400)}
})
await stat(path.join(dir,'index.html'))
async function ready(url){
  try{return await (await fetch(url+'ready',{signal:AbortSignal.timeout(800)})).text()==='VSEM/Drive/Moscow/v1'}catch{return false}
}
for(let port=47831;port<47851;port++){
  const url='http://'+local+':'+port+'/'
  if(!await ready(url)){
    const ok=await new Promise(resolve=>{server.once('error',()=>resolve(false));server.listen(port,local,()=>resolve(true))})
    if(!ok) continue
    if(!await ready(url))throw new Error('Readiness check failed')
  }
  console.log('VSEM Drive   '+url)
  if(process.argv.includes('--open'))spawn('rundll32.exe',['url.dll,FileProtocolHandler',url],{windowsHide:true,detached:true,stdio:'ignore'}).unref()
  if(!server.listening)process.exit(0)
  break
}
if(!server.listening)throw Error('No free local port')
