import * as T from 'three'
const span=128,px=512,side=px*3
// 3 × 3 toroidal atlas. Each move across a tile boundary replaces one row or column.
// Fade before reaching the atlas edge, including a 17 m directional preload.
export function buildCells(scene:T.Scene,data:any,ground:(x:number,z:number)=>number){
 const worker=new Worker(new URL('./cells.worker.ts',import.meta.url),{type:'module'})
 const bytes=new Uint8Array(side*side),tex=new T.DataTexture(bytes,side,side,T.RedFormat)
 tex.magFilter=tex.minFilter=T.LinearFilter
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.needsUpdate=true
 const centre={value:new T.Vector2()},reach={value:105}
 const stats={ready:0,loaded:0,released:0,errors:0,active:0,atlasBytes:bytes.byteLength,materials:0}
 scene.userData.surfaceCells=stats
 const ids=Object.keys(data.edits||{}),extra:any[]=[]
 for(const t of data.trees||[])if(ids.includes(t.id)){
  extra.push([t.id,...t.p,...t.p,Math.max(.85,t.radius*6),.53],[t.id,...t.p,...t.p,Math.max(1,t.crown*1.12),.17])
 }
 for(const b of data.buildings||[])if(ids.includes(b.id)&&!b.base){
  for(const ring of [b.ring,...b.holes])for(let i=0;i<ring.length;i++)extra.push([b.id,...ring[i],...ring[(i+1)%ring.length],2.3,.39])
  for(const d of b.doors)extra.push([b.id,...d.p,...d.p,1.9,.47])
 }
 worker.postMessage({kind:'edits',ids,extra})
 const materials=new Set<T.Material>()
 scene.traverse((o:any)=>{
  const m=o.material
  if(!m?.map||!m.vertexColors)return
  const road=o.parent?.name==='Улицы и проезды'&&m.isMeshStandardMaterial
  const soil=o.parent===scene&&m.isMeshLambertMaterial&&m.map.repeat?.x===.9
  if(!road&&!soil)return
  if(road){
   const p=o.geometry.getAttribute('position'),contact=new Uint8Array(p.count)
   for(let i=0;i<p.count;i++){
    const gap=Math.abs(p.getY(i)-ground(p.getX(i),p.getZ(i)))
    contact[i]=Math.round(255*T.MathUtils.clamp(1.15-gap*2,0,1))
   }
   o.geometry.setAttribute('contact',new T.BufferAttribute(contact,1,true))
  }
  if(materials.has(m))return
  materials.add(m);stats.materials++
  const prior=m.onBeforeCompile
  m.onBeforeCompile=(shader:any,r:T.WebGLRenderer)=>{
   prior.call(m,shader,r)
   shader.uniforms.localShade={value:tex}
   shader.uniforms.shadeOrigin=centre;shader.uniforms.shadeRange=reach
   shader.vertexShader=(road?'attribute float contact;':'')+'varying float aoFactor; varying vec2 localXZ;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nlocalXZ=(modelMatrix*vec4(position,1.)).xz; aoFactor='+(road?'contact;':'1.;'))
   shader.fragmentShader='varying float aoFactor; varying vec2 localXZ; uniform sampler2D localShade; uniform vec2 shadeOrigin; uniform float shadeRange;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
     float localD = distance(localXZ,shadeOrigin);
     if(localD<shadeRange)diffuseColor.rgb*=1.-aoFactor*texture2D(localShade,localXZ/384.).r*(1.-smoothstep(shadeRange*.68,shadeRange,localD));`)
  }
  m.needsUpdate=true
 })
 type Tile={i:number,j:number,key:string,priority:number,ready:boolean}
 const resident=new Map<string,Tile>(),busy=new Set<string>()
 const blank=new Uint8Array(px*px)
 function copy(t:Tile,patch:Uint8Array){
  const x=((t.i%3+3)%3)*px,z=((t.j%3+3)%3)*px
  for(let row=0;row<px;row++)bytes.set(patch.subarray(row*px,(row+1)*px),(z+row)*side+x)
  tex.needsUpdate=true
 }
 function fill(){
  for(const t of [...resident.values()].sort((a,b)=>a.priority-b.priority)){
   if(busy.size>=2)break
   if(t.ready||busy.has(t.key))continue
   busy.add(t.key);worker.postMessage(t)
  }
  stats.ready=[...resident.values()].filter(c=>c.ready).length
  stats.active=busy.size
 }
 worker.onmessage=e=>{
  const {key,bytes,error}=e.data
  busy.delete(key)
  const t=resident.get(key)
  if(t){
   if(error){stats.errors++;console.warn(error)}
   else{copy(t,bytes);stats.loaded++}
   t.ready=true
  }
  fill()
 }
 let cx=Infinity,cz=Infinity
 function update(x:number,z:number,fast:boolean,a:number){
  centre.value.set(x,z);reach.value=fast?66:105
  const fx=x+17*Math.sin(a),fz=z-17*Math.cos(a)
  const i=Math.floor(fx/span),j=Math.floor(fz/span)
  if(i===cx&&j===cz)return
  cx=i;cz=j
  for(const [key,t] of resident)if(Math.abs(i-t.i)>1||Math.abs(j-t.j)>1){
   copy(t,blank);resident.delete(key);stats.released++
  }
  for(let u=i-1;u<=i+1;u++)for(let v=j-1;v<=j+1;v++){
   const key=u+'_'+v
   const priority=Math.hypot(fx-(u+.5)*span,fz-(v+.5)*span)
   const t=resident.get(key)
   if(!t)resident.set(key,{i:u,j:v,key,priority,ready:false})
   else t.priority=priority
  }
  fill()
 }
 function dispose(){worker.terminate();tex.dispose();resident.clear();busy.clear()}
 addEventListener('pagehide',ev=>{if(!ev.persisted)dispose()},{once:true})
 return update
}



