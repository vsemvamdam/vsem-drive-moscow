import * as T from 'three'
import type {Street} from './street-kit.ts'
import {streets,observedFacades,mallId} from './streets-2026.ts'
import {sokolGlobe} from './sokol-globe.ts'
import {cupMural} from './cup-mural.ts'
import {fifthAvenue} from './avenue.ts'

type Ground=(x:number,z:number)=>number
type Tools=Parameters<NonNullable<Street['detail']>>[0]
type Cell={group:T.Group,blocks:[T.Matrix4,T.Color][],panes:T.Matrix4[],labels:number[],uv:number[],center:T.Vector3,r:number}
const signBoard=(w:number,h:number)=>{
 const canvas=document.createElement('canvas')
 canvas.width=w;canvas.height=h
 const tex=new T.CanvasTexture(canvas)
 tex.anisotropy=8;tex.colorSpace=T.SRGBColorSpace
 return {ctx:canvas.getContext('2d')!,mat:new T.MeshStandardMaterial({map:tex,emissiveMap:tex,emissive:0xffffff,roughness:.55})}
}

// One texture sheet for each layer. All distant buildings share the ordinary city LOD.
function shopLayer(scene:T.Scene,buildings:any[],ground:Ground,estimated:boolean,data:any){
 const cells=new Map<string,Cell>(),byId=new Map(buildings.map(b=>[b.id,b]))
 const locate=(x:number,z:number)=>{
  const k=Math.floor(x/128)+':'+Math.floor(z/128)
  if(!cells.has(k))cells.set(k,{group:new T.Group(),blocks:[],panes:[],labels:[],uv:[],center:new T.Vector3(),r:0})
  return cells.get(k)!
 }
 const wall=new T.MeshStandardMaterial({roughness:.7}),glass=new T.MeshStandardMaterial({color:0x536672,metalness:.57,roughness:.1,envMapIntensity:1.45})
 // Store glazing has a second, recessed plane of light. Use local aperture
 // coordinates so the interior stays attached to each shop as the camera turns.
 const dusk={value:0}
 // Capture the block around a nearby surveyed shop only on a change of street
 // or daylight. Keep this pass out of the fast preset and the estimated layer.
 const probe=estimated?null:new T.WebGLCubeRenderTarget(256,{generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter})
 const camera=probe?new T.CubeCamera(.65,1100,probe):null
 if(probe)addEventListener('pagehide',e=>{if(!e.persisted)probe.dispose()})
 const mixStreet={value:0},origin=new T.Vector3(),up=new T.Vector3()
 let sampleDay=-1
 const reflect=(renderer:T.WebGLRenderer,fast:boolean,late:boolean,x:number,z:number)=>{
  mixStreet.value=0
  if(fast||!camera||!probe)return
  let d2=125**2
  for(const c of cells.values())if(c.group.visible)for(const m of c.group.children){
   if(!(m instanceof T.InstancedMesh)||m.material!==glass)continue
   const sphere=m.boundingSphere
   if(!sphere)continue
   const d=Math.max(0,Math.hypot(sphere.center.x-x,sphere.center.z-z)-sphere.radius)
   d2=Math.min(d2,d*d)
  }
  if(d2>=125**2)return
  mixStreet.value=.48
  if(sampleDay===+late&&(origin.x-x)**2+(origin.z-z)**2<95**2)return
  up.set(x,ground(x,z)+6.8,z)
  const shadow=renderer.shadowMap.autoUpdate
  renderer.shadowMap.autoUpdate=false
  glass.visible=false
  try{
   camera.position.copy(up);camera.update(renderer,scene)
   sampleDay=+late;origin.copy(up)
  }finally{glass.visible=true;renderer.shadowMap.autoUpdate=shadow}
 }
 glass.customProgramCacheKey=()=>estimated?'storefront':'surveyed-glass'
 glass.onBeforeCompile=s=>{
  s.uniforms.dusk=dusk
  if(probe){
   s.uniforms.streetView={value:probe.texture}
   s.uniforms.mixStreet=mixStreet
   s.fragmentShader='uniform samplerCube streetView; uniform float mixStreet;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 streetRay=inverseTransformDirection(reflect(-normalize(vViewPosition),normalize(normal)),viewMatrix);
    vec3 reflected=textureCube(streetView,streetRay).rgb*vec3(.70,.83,.96);
    outgoingLight=mix(outgoingLight,reflected,mixStreet*(1.-dusk*.55));
    #include <opaque_fragment>`)
  }
  s.vertexShader='varying vec3 opening; varying float displayWindow; varying vec2 faceSize;\n'+s.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   opening=position;
   displayWindow=step(instanceMatrix[2][2]*instanceMatrix[2][2]+instanceMatrix[2][0]*instanceMatrix[2][0],.0141);
   faceSize=vec2(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz));`)
  s.fragmentShader='varying vec3 opening; varying float displayWindow; varying vec2 faceSize; uniform float dusk;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
   if (displayWindow>.5 && opening.z>.49 && faceSize.y>1.34 && faceSize.y<4.65 && faceSize.x>1.08) {
    vec3 eye=normalize(vViewPosition);
    float slide=dot(eye,normalize(dFdx(vViewPosition)));
    vec2 q=opening.xy*faceSize+vec2(slide,eye.y)*.78;
    float lamp=(1.-smoothstep(.11,.22,abs(fract(q.x*.78)-.5)))*(1.-smoothstep(.024,.065,abs(q.y-.74)));
    float shelf=smoothstep(.07,.11,abs(fract(q.y*2.7)-.5))*smoothstep(.03,.14,abs(fract(q.x*3.3)-.5));
    float goods=(1.-smoothstep(-.22,.06,q.y))*shelf*(.48+.45*cos(floor(q.x*3.3)*12.+floor(q.y*2.7)));
    vec3 warm=vec3(1.,.62,.29);
    outgoingLight=outgoingLight*.58+warm*(.014+.13*dusk+(.13+.4*dusk)*goods+lamp*(.78+2.3*dusk));
   }
   #include <opaque_fragment>`)
 }
 // Record labels during placement. Size the sheet to the actual number of signs,
 // including those on buildings split into several OSM parts.
 const labels:Parameters<typeof drawLabel>[]=[]
 const plaque=(...args:Parameters<typeof drawLabel>)=>{labels.push(args)}
 const obj=new T.Object3D(),tmp=new T.Vector3()
 let slot=0
 function block(x:number,z:number,y:number,w:number,h:number,d:number,a:number,c:string,roll=0){
  obj.position.set(x,y,z);obj.rotation.set(0,a,roll,'YXZ');obj.scale.set(w,h,d);obj.updateMatrix()
  const cell=locate(x,z)
  if(c==='glass')cell.panes.push(obj.matrix.clone())
  else cell.blocks.push([obj.matrix.clone(),new T.Color(c)])
 }
 function drawLabel(x:number,z:number,y:number,w:number,h:number,a:number,name:string,bg:string,fg:string){
  const i=slot%cols,j=Math.floor(slot++/cols)
  if(j>=rows)throw Error('Sign atlas overflow')
  const u=i*W,v=j*H
  ctx.fillStyle=bg;ctx.fillRect(u,v,W,H)
  ctx.fillStyle=fg;ctx.font=name==='Чеми'?'italic bold '+Math.floor(H*.72)+'px Georgia':'bold '+Math.floor(H*.62)+'px Arial';ctx.textAlign='center';ctx.textBaseline='middle'
  const wide=Math.min(W-18,ctx.measureText(name).width*(W/w)/(H/h))
  ctx.save();ctx.translate(u+W/2,v+H*.525);ctx.scale(wide/Math.max(1,ctx.measureText(name).width),1)
  ctx.fillText(name,0,0);ctx.restore()
  const cell=locate(x,z)
  for(const [s,t] of [[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){
   const l=(s-.5)*w
   cell.labels.push(x+l*Math.cos(a),y+(t-.5)*h,z-l*Math.sin(a))
   cell.uv.push((u+3+s*(W-6))/(cols*W),1-(v+3+(1-t)*(H-6))/(rows*H))
  }
 }
 const names=new Map<string,Set<string>>()
 if(!estimated)data.streetLabels=names
 const kit:Tools={
  box:(x,z,y,...args)=>block(x,z,ground(x,z)+y,...args),
  sign:(x,z,y,...args)=>plaque(x,z,ground(x,z)+y,...args),
  span(id,start,end,draw,followGrade=false){
   const b=byId.get(id)
   if(!b?.ring[start]||!b.ring[end])return
   const [x,z]=b.ring[start],dx=b.ring[end][0]-x,dz=b.ring[end][1]-z,L=Math.hypot(dx,dz)
   if(L<.05)return
   const a=-Math.atan2(dz,dx),base=ground(b.origin[0],b.origin[1])
   // Sample the paving along the wall. Leave the roof on the building datum.
   const pos=(u:number,y:number,d:number):[number,number,number]=>{
    const sx=x+dx*u/L,sz=z+dz*u/L
    const slope=followGrade&&y<9?ground(sx-dz*1.4/L,sz+dx*1.4/L)-base:0
    return [sx-dz*d/L,sz+dx*d/L,base+y+slope*Math.min(1,(9-y)/4)]
   }
   draw(L,b.height,(u,y,d,w,h,t,c,r,da=0)=>block(...pos(u,y,d),w,h,t,a+da,c,r),
     (u,y,d,w,h,name,bg,fg)=>{
      if(!estimated&&/[а-яa-zё]{2}/i.test(name)){
       if(!names.has(b.parent))names.set(b.parent,new Set())
       names.get(b.parent)!.add(name)
      }
      plaque(...pos(u,y,d),w,h,a,name,bg,fg)
     })
  }
 }
 if(!estimated){
  for(const s of streets)s.detail?.(kit)
 }else{
  const reserved=new Set([mallId,...Object.keys(observedFacades),...data.survey.views.flatMap((v:any)=>Object.keys(v.houses))])
  // Keep map-only shops switchable on streets where the shopfront was obscured.
  const unseen=Object.assign({},...streets.map(s=>s.estimatedRetail??{}))
  const rendered=[]
  for(const t of data.retail){
   const b=byId.get(t.building)
   if(!b||b.base>0)continue
   if((reserved.has(b.parent)||reserved.has(b.id))&&!unseen[b.id]?.includes(t.edge))continue
   const {u,width:w,edge:e}=t
   kit.span(t.building,e,(e+b.ring.length-1)%b.ring.length,(l,height,put,label)=>{
    const [x,z]=b.ring[e],q=b.ring[(e+b.ring.length-1)%b.ring.length]
    const base=ground(x+(q[0]-x)*u/l,z+(q[1]-z)*u/l)-ground(b.origin[0],b.origin[1])
    const h=Math.min(3.22,height-base-.12)
    if(h<2.44||w<1.8||u-w/2<0||u+w/2>l)return
    rendered.push(t)
    const color=retailColor(t.name,t.type),signH=Math.min(.69,h*.22)
    put(u,base+(h-.2)*.5,.13,w,h+.2,.27,'#41403d')
    put(u,base+(h-signH)/2,.294,w-.17,h-signH-.24,.085,'glass')
    const n=Math.max(2,Math.round(w/1.38))
    for(let i=1;i<n;i++)put(u-w/2+w*i/n,base+(h-signH)/2,.35,.062,h-signH,.07,'#9a9893')
    put(u-w/2+w/n-.15,base+1,.39,.034,.61,.042,'#d9dedf')
    put(u,base+h-signH/2,.28,w,signH,.32,color)
    label(u,base+h-signH/2,.448,w,signH,t.name,color,'#ffffff')
   })
  }
  data.retail=rendered
 }
 const cols=estimated?16:8,rows=Math.max(1,Math.ceil(labels.length/cols))
 const W=estimated?256:512,H=Math.min(estimated?52:106,Math.floor(4096/rows))
 if(H<24)throw Error('Too many signs for the current sheet')
 const {ctx,mat}=signBoard(cols*W,rows*H)
 for(const args of labels)drawLabel(...args)
 labels.length=0
 const cube=new T.BoxGeometry()
 for(const c of cells.values()){
  const add=(mesh:T.Mesh)=>{mesh.castShadow=mesh.receiveShadow=true;c.group.add(mesh)}
  if(c.blocks.length){
   const m=new T.InstancedMesh(cube,wall,c.blocks.length)
   c.blocks.forEach(([a,b],i)=>{m.setMatrixAt(i,a);m.setColorAt(i,b)});add(m)
  }
  if(c.panes.length){
   const m=new T.InstancedMesh(cube,glass,c.panes.length)
   c.panes.forEach((a,i)=>m.setMatrixAt(i,a));m.computeBoundingSphere();add(m)
  }
  if(c.labels.length){
   const g=new T.BufferGeometry()
   g.setAttribute('position',new T.Float32BufferAttribute(c.labels,3));g.setAttribute('uv',new T.Float32BufferAttribute(c.uv,2))
   g.computeVertexNormals();const m=new T.Mesh(g,mat);m.receiveShadow=true;c.group.add(m)
  }
  c.group.name=estimated?'Витрины · OSM':'Уличные детали'
  const bounds=new T.Box3().setFromObject(c.group)
  bounds.getCenter(c.center);c.r=bounds.getSize(tmp).length()/2
  scene.add(c.group)
  c.blocks=[];c.panes=[];c.labels=[];c.uv=[]
 }
 scene.userData[estimated?'osmSigns':'streetSigns']=slot
 const update=(x:number,z:number,late:boolean,on=true)=>{
  mat.emissiveIntensity=late?1.16:.22
  dusk.value=Number(late)
  glass.emissive.setHex(late?0x312722:0)
  for(const c of cells.values())c.group.visible=on&&(c.center.x-x)**2+(c.center.z-z)**2<(c.r+(estimated?215:320))**2
 }
 return Object.assign(update,{reflect})
}
function retailColor(name:string,type:string){
 if(/дикси/i.test(name))return '#dc6716'
 if(/пятёрочка|пятерочка|магнит|мтс|вкусно и точка/i.test(name))return '#ad2922'
 if(/аптек|вкусвилл|перекр[её]сток|сбер|ригла/i.test(name)||type==='pharmacy')return '#116c49'
 if(/ozon|озон|почта россии/i.test(name))return '#164adb'
 if(/wildberries|вайлдберриз/i.test(name))return '#a32a88'
 return ({cafe:'#493932',hairdresser:'#684656',beauty:'#824f55',bakery:'#86502e',convenience:'#246257'} as Record<string,string>)[type]||'#303642'
}
export function streetRender(scene:T.Scene,data:any,ground:Ground){
 const local=shopLayer(scene,data.buildings,ground,false,data)
 const retail=shopLayer(scene,data.buildings,ground,true,data)
 const rotunda=data.buildings.find((b:any)=>b.id==='w42747325')
 if(rotunda){
  const dome=new T.Group()
  dome.position.set(1578.22,ground(rotunda.origin[0],rotunda.origin[1])+8.22,-2372.18)
  const metal=new T.MeshStandardMaterial({color:0x475668,metalness:.53,roughness:.38})
  const crown=new T.Mesh(new T.SphereGeometry(5.21,36,14,0,Math.PI*2,0,Math.PI*.5),metal)
  crown.scale.y=.73
  dome.add(crown)
  for(let i=0;i<18;i++){
   const rib=new T.Mesh(new T.TorusGeometry(5.21,.046,5,16,Math.PI/2),metal)
   rib.rotation.y=i*Math.PI/9;rib.scale.y=.73;dome.add(rib)
  }
  const cap=new T.Mesh(new T.CylinderGeometry(1.16,1.34,.64,20),metal)
  cap.position.y=3.91
  dome.add(cap)
  dome.traverse(t=>{t.receiveShadow=t.castShadow=true})
  scene.add(dome)
 }
 const find=(id:string)=>data.buildings.find((b:any)=>b.id===id)
 const hub=find('w115393886'),paint=find('w217146556')
 const mirror=hub?sokolGlobe(scene,hub,ground):null
 if(paint)cupMural(scene,paint,ground)
 const mall=fifthAvenue(scene,data.buildings.find((b:any)=>b.id===mallId),ground)
 return Object.assign((x:number,z:number,evening:boolean,enabled:boolean)=>{
  local(x,z,evening);retail(x,z,evening,enabled);mall(x,z,evening)
 },{reflect:(renderer:T.WebGLRenderer,fast:boolean,evening:boolean,x:number,z:number)=>{
  local.reflect(renderer,fast,evening,x,z)
  mirror?.(renderer,fast,evening,x,z)
  mall.reflect(renderer,fast,evening,x,z)
 }})
}
