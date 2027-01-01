import {planarReflection} from './river.ts'
import {daylight,skyLight} from './sky.ts'
import * as T from 'three'
import {near,clamp} from './world.ts'
export function surfaceMap(asset:string,repeat:number,normal=false){
 const tex=new T.TextureLoader().load('./textures/'+asset+(normal?'-nor_gl.jpg':'-Diffuse.jpg'))
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.anisotropy=12;tex.repeat.set(repeat,repeat)
 return tex
}
function noiseMap(){
 const size=512, bytes=new Uint8Array(size*size*4)
 let n=527345
 for(let i=0;i<bytes.length;i+=4){
  n=(Math.imul(n,1664525)+1013904223)>>>0
  bytes[i]=bytes[i+1]=bytes[i+2]=155+Math.floor(n/4294967296*100);bytes[i+3]=255
 }
 const tex=new T.DataTexture(bytes,size,size)
 tex.generateMipmaps=true;tex.minFilter=T.LinearMipMapLinearFilter;tex.magFilter=T.LinearFilter
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.anisotropy=4;tex.needsUpdate=true
 return tex
}
export function landscape(scene:T.Scene,data:any,bin:ArrayBuffer,skies:Awaited<ReturnType<typeof daylight>>){
 const {x0,z0,w,h,step}=data.t,n=w*h
 const hgt=new Int16Array(bin,0,n),col=new Uint8Array(bin,n*2)
 const pal=[0x8a8b64,0x7e934d,0x5a723a,0xe4c48f,0xa19b91,0xaf8963,0x616b4f].map(x=>new T.Color(x))
 const pos=new Float32Array(n*3),c=new Float32Array(n*3),uv=new Float32Array(n*2)
 const idx=new Uint32Array((w-1)*(h-1)*6)
 let cursor=0
 const cuts=new Set<number>()
 for(const r of data.roads){
  if(r.tunnel||!r.offset?.some((o:number)=>o<-.14))continue
  for(let i=1;i<r.pts.length;i++){
   if(Math.min(r.offset[i-1],r.offset[i])>-.14)continue
   const a=r.pts[i-1],b=r.pts[i],rad=r.width/2+1.3
   for(let u=Math.floor((Math.min(a[0],b[0])-rad-x0)/step);u<=Math.ceil((Math.max(a[0],b[0])+rad-x0)/step);u++)
   for(let v=Math.floor((Math.min(a[1],b[1])-rad-z0)/step);v<=Math.ceil((Math.max(a[1],b[1])+rad-z0)/step);v++){
    if(near(x0+(u+.5)*step,z0+(v+.5)*step,a,b)<rad)cuts.add(u+v*w)
   }
  }
 }
 for(let i=0;i<n;i++){
  let x=x0+i%w*step,z=z0+Math.floor(i/w)*step
  pos[3*i]=x;pos[3*i+1]=hgt[i]*.01-.055;pos[3*i+2]=z
  uv[2*i]=x/10;uv[2*i+1]=z/10
  const color=pal[col[i]]
  const d=.97+.065*Math.sin(x*.19+Math.sin(z*.44))*Math.cos(z*.23)+.045*Math.sin(x*.53+z*.31)
  c[i*3]=color.r*d;c[i*3+1]=color.g*d;c[i*3+2]=color.b*d
 }
 // Index tiles independently, with shared vertices and continuous normals at their edges.
 const tiles:{start:number,end:number,bounds:T.Box3}[]=[]
 const tile=96
 for(let row=0;row<h-1;row+=tile)for(let col=0;col<w-1;col+=tile){
  const start=cursor,right=Math.min(col+tile,w-1),bottom=Math.min(row+tile,h-1)
  for(let v=row;v<bottom;v++)for(let u=col;u<right;u++){
   const i=v*w+u
   if(cuts.has(i))continue
   idx[cursor++]=i;idx[cursor++]=i+w;idx[cursor++]=i+1
   idx[cursor++]=i+1;idx[cursor++]=i+w;idx[cursor++]=i+w+1
  }
  const bounds=new T.Box3(new T.Vector3(x0+col*step,-345,z0+row*step),new T.Vector3(x0+right*step,345,z0+bottom*step))
  tiles.push({start,end:cursor,bounds})
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.BufferAttribute(pos,3))
 geo.setAttribute('color',new T.BufferAttribute(c,3))
 geo.setAttribute('uv',new T.BufferAttribute(uv,2))
 geo.setIndex(new T.BufferAttribute(idx.subarray(0,cursor),1));geo.computeVertexNormals()
 const earth=new T.MeshLambertMaterial({vertexColors:true,map:surfaceMap('aerial_grass_rock',.9),color:new T.Color().setRGB(1.14,1.23,1.42)})
 const terrain=tiles.map(({start,end,bounds})=>{
  const g=new T.BufferGeometry()
  for(const [key,attr] of Object.entries(geo.attributes))g.setAttribute(key,attr)
  g.setIndex(geo.index);g.setDrawRange(start,end-start)
  g.boundingBox=bounds;g.boundingSphere=bounds.getBoundingSphere(new T.Sphere())
  const soil=new T.Mesh(g,earth)
  soil.receiveShadow=true;soil.name='Рельеф';scene.add(soil)
  return {soil,bounds}
 })
 const twilight={value:0},horizon={value:skies[0].sky},tint={value:skies[0].gain},rotationUV={value:skies[0].rot}
 const mirror=planarReflection(scene)
 const water=new T.ShaderMaterial({
  uniforms:{...mirror.uniforms,clock:{value:0},twilight,horizon,tint,rotationUV},
  vertexShader:`varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec3 p;
   uniform float clock,reflectWeight;
   uniform mat4 fromRiver;
   uniform sampler2D reflection;
   ${skyLight}
   float rnd(vec2 v){vec3 r=fract(vec3(v.xyx)*.1031);r+=dot(r,r.yzx+33.33);return fract((r.x+r.y)*r.z);}
   float noiseR(vec2 v){
     vec2 k=floor(v),q=fract(v);q=q*q*(3.-2.*q);
     return mix(mix(rnd(k),rnd(k+vec2(1,0)),q.x),mix(rnd(k+vec2(0,1)),rnd(k+1.),q.x),q.y)-.5;
   }
   void main(){
    vec3 v=normalize(cameraPosition-p);
    vec2 q=p.xz+clock*vec2(.025,.09);
    float wave=noiseR(q*vec2(1.,4.))+noiseR(q*vec2(3.,13.)+clock*.5)*.62+noiseR(q*.45);
    float other=noiseR(q*vec2(4.3,1.7)-clock*.35)+.32*noiseR(q*11.);
    float reach=distance(cameraPosition,p);
    float footprint=1.-.93*smoothstep(45.,290.,reach);
    vec3 normal=normalize(vec3(other*.059*footprint,1.,wave*.074*footprint));
    vec3 ray=reflect(-v,normal);
    vec3 sky=atmosphere(ray);
    if(reflectWeight>.01){
     vec4 hit=fromRiver*vec4(p,1.);
     vec2 uv=hit.xy/hit.w*.5+.5;
     uv+=vec2(other*.012,wave*.039)*clamp(48./distance(cameraPosition,p),.17,1.);
     float border=smoothstep(.0,.06,min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y)));
     sky=mix(sky,texture2D(reflection,uv).rgb,reflectWeight*border*.91);
    }
    float F=.06+.85*pow(1.-max(0.,dot(v,normal)),4.);
    vec3 deep=mix(vec3(.018,.062,.061),vec3(.006,.013,.019),twilight);
    vec3 c=mix(deep,sky*mix(.64,.47,smoothstep(0.,.15,-ray.y)),F);
    c=mix(c,mix(vec3(.53,.635,.75),vec3(.138,.149,.201),twilight),smoothstep(210.,940.,reach)*.81);
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
   }`
 })
 for(const poly of data.t.water){
  const path=(ring:number[][])=>ring.map(([x,z])=>new T.Vector2(x,-z))
  const shape=new T.Shape(path(poly.ring))
  for(const hole of poly.holes)shape.holes.push(new T.Path(path(hole)))
  const river=new T.Mesh(new T.ShapeGeometry(shape).rotateX(-Math.PI/2),water)
  mirror.surfaces.push(river);scene.add(river)
 }
 const sky=new T.Mesh(new T.SphereGeometry(2100,48,28),new T.ShaderMaterial({
  side:T.BackSide,depthWrite:false,uniforms:{twilight,horizon,tint,rotationUV},
  vertexShader:`varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w;}`,
  fragmentShader:`varying vec3 d;
    ${skyLight}
    void main(){
     gl_FragColor=vec4(atmosphere(normalize(d)),1.);
     #include <colorspace_fragment>
    }`
 }))
 sky.renderOrder=10000;sky.frustumCulled=false;scene.add(sky)
 scene.fog=new T.FogExp2(0xc1d2e4,.00135)
 const hemi=new T.HemisphereLight(0xd5e6ff,0xe2cfb4,1.53)
 const sun=new T.DirectionalLight(0xffedd1,2.66)
 sun.castShadow=true;sun.shadow.mapSize.set(4096,4096)
 Object.assign(sun.shadow.camera,{left:-105,right:105,top:105,bottom:-105,near:1,far:440})
 sun.shadow.normalBias=.053;sun.shadow.bias=-.000095;sun.shadow.radius=2.15
 sun.shadow.camera.updateProjectionMatrix()
 scene.add(sun,sun.target,hemi)
 return {reflect:mirror.update,update:(cam:T.Camera,fast:boolean,time:number,evening=false)=>{
  const env=skies[+evening]
  twilight.value=Number(evening)
  horizon.value=env.sky;tint.value=env.gain;rotationUV.value=env.rot
  scene.environment=env.envMap;scene.environmentIntensity=evening?.21:.43
  hemi.intensity=evening?.42:1.16
  hemi.color.setHex(evening?0xa3b7e5:0xc4dcff)
  hemi.groundColor.setHex(evening?0x90817a:0xe2c3a0)
  sun.intensity=evening?.112:3.09
  sun.color.setHex(evening?0xf9b382:0xffebcf)
  scene.fog!.color.setHex(evening?0x646d83:0xc1d2e4)
  const p=cam.position
  const reachScale=scene.fog instanceof T.FogExp2?Math.max(1,.00135/scene.fog.density):1
  for(const {soil,bounds} of terrain)soil.visible=bounds.distanceToPoint(p)<(fast?1400:2020)*reachScale
  sky.position.copy(p)
  water.uniforms.clock.value=time*.001
  const x=Math.round(p.x/3)*3,z=Math.round(p.z/3)*3,y=clamp(Math.round(p.y/4)*4,0,50)
  sun.position.set(x-105,y+167,z+111);sun.target.position.set(x,y,z)
  sun.castShadow=!fast
 }}
}
