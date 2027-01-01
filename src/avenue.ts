import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

type P=[number,number]
type Board=[number,number,number,number,string,string,string?,string?,number?]
// Street elevation of 32 Marshal Biryuzov. u is distance along the facade,
// with zero at the western tangent. The cadastral outline remains the collision hull.
export function fifthAvenue(scene:T.Scene,b:any,ground:(x:number,z:number)=>number){
 const group=new T.Group()
 group.name='Пятая Авеню · 32'
 scene.add(group)
 const datum=ground(1104,-2881)
 group.position.set(1093.349,datum,-2884.781)
 const start=.7485,rad=16.95,arc=rad*Math.PI/2
 function path(u:number,d=0):[number,number,number]{
  const bend=Math.min(Math.max(u,0),arc)
  const a=start-bend/rad,t=u-bend
  return [rad*Math.sin(start)-(rad+d)*Math.sin(a)+t*Math.cos(a),
          -rad*Math.cos(start)+(rad+d)*Math.cos(a)+t*Math.sin(a),-a]
 }
 const blue='#1261af',edge='#cbd6db',ice='#e0e5e6',metal='#a0acb6',slate='#303943'
 const cube=new T.BoxGeometry(),bars:T.Matrix4[]=[],coats:T.Color[]=[],o=new T.Object3D()
 function block(x:number,y:number,z:number,w:number,h:number,t:number,a:number,c:string,tilt=0){
  o.position.set(x,y,z);o.rotation.set(0,a,tilt,'YXZ');o.scale.set(w,h,t);o.updateMatrix()
  bars.push(o.matrix.clone());coats.push(new T.Color(c))
 }
 function put(u:number,y:number,d:number,w:number,h:number,t:number,c:string,tilt=0){
  const [x,z,a]=path(u,d);block(x,y,z,w,h,t,a,c,tilt)
 }
 function strip(l:number,r:number,y:number,d:number,h:number,t:number,c:string){
  const n=Math.max(1,Math.ceil((r-l)/1.0))
  for(let i=0;i<n;i++){
   const u=l+(i+.5)*(r-l)/n
   put(u,y,d,(r-l)/n*(u>0&&u<arc?1+(d+t*.5)/rad:1)+.012,h,t,c)
  }
 }
 const glass=new T.MeshStandardMaterial({metalness:.62,roughness:.077,envMapIntensity:1.8,vertexColors:true,side:T.DoubleSide})
 const glassParts:T.BufferGeometry[]=[]
 function panes(l:number,r:number,y:number,h:number,d:number,spacing:number){
  const n=Math.ceil((r-l)/spacing),w=(r-l)/n
  for(let i=0;i<n;i++){
   const u=l+(i+.5)*w,[x,z,a]=path(u,d)
   const g=new T.PlaneGeometry(w*(u>0&&u<arc?1+d/rad:1)+.016,h)
   g.rotateY(a);g.translate(x,y,z)
   const color=new T.Color(y<6?'#34404c':'#758fab').multiplyScalar(.78+.32*Math.sin(i*7.34+y))
   const gradient=color.clone().multiplyScalar(.58)
   g.setAttribute('color',new T.Float32BufferAttribute([color,color,gradient,gradient].flatMap(k=>k.toArray()),3))
   glassParts.push(g)
   put(u-w/2,y,d+.044,.069,h,.096,y<6?slate:'#768ca2')
  }
  put(r,y,d+.044,.069,h,.096,slate)
 }
 // Variable depth behind the canopy, raised entrances and recessed ribbon windows.
 const finish=arc+67
 const segments=[[-72,0],[0,arc],[arc,finish]]
 for(const [l,r] of segments){
  const course=(y:number,d:number,h:number,t:number,c:string)=>{
   if(l===0)strip(l,r,y,d,h,t,c)
   else put((l+r)/2,y,d,r-l,h,t,c)
  }
  course(10.2,-1.55,23.95,1.4,'#242f3e')
  course(.1,-.3,3.5,1.06,'#737883')
  panes(l,r,3.25,3.18,.02,1.62)
  course(4.92,.15,.14,.43,slate)
  course(5.53,.06,1.23,.64,'#244b81')
  panes(l,r,6.94,1.69,.05,2.17)
  course(7.83,.79,.39,3.05,'#143660')
  course(8.53,1.99,1.44,.64,blue)
  course(9.3,1.56,.23,1.5,ice)
  course(11.88,.83,5.16,2.43,edge)
  course(21.95,1.24,.42,2.18,edge)
  course(22.21,1.74,.13,1.23,'#5b626c')
  for(let i=l+.6;i<r;i+=6.9){
   put(i,6.95,.19,.31,1.79,.38,edge)
   put(i,8.56,2.331,.28,1.42,.05,edge)
   put(i,7.6,1.47,.23,.036,.23,'#fff4d0')
  }
 }
 // Western and eastern wings, with three continuous strips of office glazing.
 function wing(l:number,r:number){
  put((l+r)/2,18.08,.23,r-l,7.42,1.2,edge)
  put((l+r)/2,11.85,2.09,r-l,4.92,.12,blue)
  for(const y of [11.1,14.67,18.24]){
   put((l+r)/2,y+1.79,1.54,r-l,1.82,1.23,blue)
   panes(l,r,y,1.79,2.02,1.63)
  }
  put((l+r)/2,21.27,1.53,r-l,1.57,1.25,blue)
  for(let i=l;i<r;i+=1.6)put(i,21.25,2.16,.026,1.47,.02,'#134986')
 }
 wing(-72,0);wing(arc,finish)
 function panel(l:number,r:number,c:string){
  put((l+r)/2,15.67,2.21,r-l,12.64,.18,c)
  for(let k=l+.96;k<r;k+=.96)put(k,15.67,2.307,.016,12.57,.028,c===blue?'#114889':'#afb7c0')
  for(let j=10;j<22;j+=1.25)put((l+r)/2,j,2.309,r-l,.014,.02,c===blue?'#12549a':'#bbc3cd')
 }
 panel(-72,-65,'#d4d8d9');panel(-65,-59,blue);panel(-51,-21,ice)
 panel(-14,-7,blue);panel(-7,0,ice);panel(arc,arc+5.5,ice)
 panel(arc+5.5,finish-4,edge)
 for(const y of [14.6,18])panes(arc+5.5,finish-4,y,1.37,2.39,1.65)
 for(const u of [-65,-59,-51,-21,-14,-7,arc+5.5])put(u,15.64,2.33,.64,12.66,.1,ice)
 for(let k=-51;k<-21;k+=10)for(const y of [11,12.3,14.1,15.1,16.7,17.7])put(k+5,y,2.417,9.3,.062,.1,'#7c838e')
 for(const u of [-68.4,arc+2.7]){
  for(let i=10;i<21.6;i+=1.15)put(u,i,2.45,4.3,.083,.16,'#8c98a2')
  for(const s of [-1,1])put(u+s*2,15.65,2.42,.11,11.1,.09,'#afb2b1')
 }
 strip(0,arc,16.65,1,4.76,1.45,'#283649')
 panes(0,arc,17.18,3.83,2.05,1.92)
 strip(0,arc,20.56,1.58,3.04,1.45,blue)
 for(let i=.72;i<arc;i+=.72)put(i,20.56,2.314,.016,3.05,.055,'#184b85')
 // Enclose the service sides and cap the roof with the surveyed outline.
 const ring:P[]=b.ring.map(([x,z]:P)=>[x-1093.349,z+2884.781])
 const roof=new T.ShapeGeometry(new T.Shape(ring.map(([x,z])=>new T.Vector2(x,-z))))
 roof.rotateX(-Math.PI/2);roof.translate(0,21.64,0)
 const cap=new T.Mesh(roof,new T.MeshStandardMaterial({color:0x808791,side:T.DoubleSide}))
 cap.receiveShadow=true;group.add(cap)
 for(let i=0;i<6;i++){
  const [x,z]=ring[i],[x1,z1]=ring[i+1],a=-Math.atan2(z1-z,x1-x),w=Math.hypot(x1-x,z1-z)
  for(const [y,h,c] of [[10,24,'#b1bdc9'],[9,1.6,blue],[17,2.4,'#455f79'],[21.5,1.25,blue]] as const){
   block((x+x1)/2,y,(z+z1)/2,w+1.3,h,h>20?1.24:1.4,a,c)
  }
 }
 for(let j=0;j<6;j++)put(4+3.5*j,22.86,-3,.12,2.94,.14,metal)
 for(const u of [6,7,18,19])put(u,23.18,-3.1,.34,1.37,.26,ice)
 for(let j=0;j<5;j++)block(-9+j*7,22.29,-41,5,1.21,3.5,0,'#9ca7ae')
 const glazing=new T.Mesh(mergeGeometries(glassParts),glass)
 glazing.receiveShadow=true;group.add(glazing)
 glassParts.forEach(g=>g.dispose())

 // Sign panels and raised lettering follow the arc, including the two narrow restaurant ribbons.
 const signs:Board[]=[
  [0,arc,20.57,2.88,'п я т а я    а в е н ю','#1362af','white','',2.39],
  [0,arc,14.86,1.09,'П И В Н О Й     Колбасофф     Р Е С Т О Р А Н     Колбасофф     П И В Н О Й','#183e67','#ffe8ad','',2.37],
  [.28,13.1,12.03,4.41,'✤ Перекрёсток','#408637','white','СУПЕРМАРКЕТ     ㉔',2.39],
  [13.48,arc-.24,12.03,4.41,'ZАМАНИЯ','#64519b','white','СЕТЬ СЕМЕЙНЫХ ПАРКОВ РАЗВЛЕЧЕНИЙ',2.39],
  [-6.67,-.26,19.84,3.69,'ВкусВилл','#59af87','white','1 этаж',2.59],
  [-6.67,-.26,15.72,3.78,'36,6','#20529a','white','✚  АПТЕКА',2.59],
  [-6.67,-.26,11.66,3.71,'⚓︎','#302f5c','white','МОРЕМАНИЯ',2.59],
  [-1.55,arc-.48,5.54,1.15,'АндерСон      А      АндерСон      А      АндерСон','#c61632','white','',.51],
  [arc,arc+7,5.53,1.19,'F R A N C O   V E L L O','#182336','#f1f3fa','',.53],
  [arc+7.22,arc+14,5.53,1.15,'▏▎▍▏ D-style','#342e26','#f0ad54','',.53],
  [-71.6,-62,5.53,1.16,'ИЛЬ ДЕ БОТЭ','#2c313f'],
  [-55,-47.2,5.53,1.16,'ТЕРРИТОРИЯ ЦВЕТОВ','#384461'],
  [-46.9,-38.1,5.53,1.16,'Алёнка','#efa635','#653019'],
  [-37.84,-28.5,5.53,1.16,'STARS  COFFEE','#747676'],
  [-28.23,-19.06,5.53,1.16,'◈ Четыре лапы','#9b652d','#f4d993'],
  [-18.8,-10,5.53,1.16,'familia','#81518e'],
  [-50.5,-41.5,11.68,2.28,'DNS','transparent','#ed801c','',2.74],
  [-40.8,-31.2,11.71,2.21,'DANCE','transparent','#20c5dc','ШКОЛА ТАНЦЕВ',2.74],
  [-30.95,-21.4,11.75,2.28,'FITNATION','transparent','#cc1742','ФИТНЕС 24/7',2.74],
  [-30.9,-21.9,14.72,2.1,'CUT','transparent','#f8f7ef','',2.74],
  [-40.6,-31.6,17.37,1.55,'◉ БУРГЕР КИНГ','transparent','#fffaf4','',2.74],
  [arc+6.4,arc+12.4,11.85,3.68,'М','#182e37','white','',2.62],
  [arc+13.24,arc+19.26,11.85,3.68,'BURGER KING','#c32419','#ffda86','',2.62],
  [arc+.4,arc+5,20.96,1.06,'ТЕРЕМОК','transparent','#be202f','',2.74]
 ]
 const faceMaterials:T.MeshStandardMaterial[]=[]
 const white='#fff'
 for(const [l,r,y,h,name,bg,fg=white,small='',d=.52] of signs){
  const canvas=document.createElement('canvas')
  canvas.width=Math.min(2048,Math.max(384,Math.ceil((r-l)*86)))
  canvas.height=Math.max(108,Math.ceil(h*93))
  const W=canvas.width,H=canvas.height,c=canvas.getContext('2d')!
  if(bg!=='transparent'){
   c.fillStyle=bg;c.fillRect(0,0,W,H)
   const grad=c.createLinearGradient(0,0,0,H)
   grad.addColorStop(0,'rgba(255,255,255,.1)');grad.addColorStop(.57,'rgba(255,255,255,0)');grad.addColorStop(1,'rgba(0,0,0,.17)')
   c.fillStyle=grad;c.fillRect(0,0,W,H)
   strip(l,r,y,d-.124,h+.05,.203,slate)
  }
  const title=name.startsWith('п я')
  const word=(txt:string,f:number,cy:number,weight:string,ink:string,max:number)=>{
   c.save()
   c.font=weight+' '+Math.ceil(H*f)+'px "Arial", sans-serif'
   c.textAlign='center';c.textBaseline='middle'
   c.translate(W/2,H*cy)
   c.scale(max*W/Math.max(1,c.measureText(txt).width),1)
   c.shadowColor='rgba(0,0,0,.7)';c.shadowBlur=H*.044;c.shadowOffsetY=H*.052
   c.fillStyle=ink
   if(title||bg==='transparent'){
    c.fillStyle=title?'#12366c':'#26252a';c.fillText(txt,0,.064*H);c.fillStyle=ink
   }
   c.fillText(txt,0,0);c.restore()
  }
  if(title){
   c.fillStyle='#1256a3';c.fillRect(0,0,W,H)
   for(let w=0;w<W;w+=W/40){
    c.fillStyle='#124d94';c.fillRect(w,0,1.4,H)
   }
  }
  if(y===14.86){
   for(let i=0;i<5;i++){
    c.save();c.translate((i-2)*W/5,0)
    word(['П И В Н О Й','Колбасофф','Р Е С Т О Р А Н','Колбасофф','П И В Н О Й'][i],i%2?.88:.46,.52,'bold',i%2?'#e22a3f':'#ffdc98',.18)
    c.restore()
   }
  }else{
   word(name,title?.97:small?.49:.7,small?.41:.54,name==='FITNATION'?'italic bold':'bold',fg,title?.702:name.startsWith('⚓')?.36:name==='36,6'?.56:.9)
   if(small)word(small,small.length>20?.147:.205,.803,'bold',fg,small.length<10?.57:small.startsWith('СУПЕР')?.49:.81)
  }
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=12
  const mat=new T.MeshStandardMaterial({map,roughness:.58,emissiveMap:map,emissive:0xffffff,alphaTest:.24,side:T.DoubleSide})
  faceMaterials.push(mat)
  const g=new T.PlaneGeometry(r-l,h,Math.ceil((r-l)*2.3))
  const pos=g.attributes.position
  for(let i=0;i<pos.count;i++){
   const [x,z]=path((l+r)/2+pos.getX(i),d+.03)
   pos.setXYZ(i,x,pos.getY(i)+y,z)
  }
  g.computeVertexNormals()
  const m=new T.Mesh(g,mat);m.name=name;m.castShadow=m.receiveShadow=true;group.add(m)
 }
 // Pedestrian terrace, glazing above doors and twin blue entrance soffits.
 for(const u of [-59.1,-9.2]){
  put(u,14.97,2.095,5.72,12.15,.33,blue)
  put(u,6.89,.34,5.72,1.52,.63,blue)
  put(u,7.37,1.57,5.72,.64,2.46,blue)
  for(const s of [-1,1]){
   put(u+s*2.64,4.59,.38,.43,6.3,1.01,slate)
   put(u+s*1.22,7.01,1.77,.39,.07,.35,'#fff8d1')
  }
 }
 for(const u of [-66,-59,-52,-43,-33,-25,-13,-9,19,31,42]){
  for(const offset of [-1.09,0,1.09])put(u+offset,2.96,.23,.087,2.68,.093,metal)
  for(const offset of [-.17,.17])put(u+offset,2.85,.29,.041,.69,.073,ice)
  put(u,4.31,.23,2.24,.1,.116,metal)
 }
 strip(0,arc,.57,2.42,2.24,4.38,'#696a67')
 put(-36,.57,1.91,72,2.24,3.73,'#737574')
 put(arc+33,.57,2,66,2.24,3.8,'#747676')
 for(const [l,r] of [[-70,-62],[-54,-31],[-24,-13],[-5,0],[0,18],[29,41]]){
  for(let u=l;u<r;u+=.46){
   const height=.51+Math.sin(u*4.3)*.064
   put(u,1.55,4.1,.54,.52,1.04,'#77746d')
   put(u,1.98,4.1,.61,height,1.13,u%2>1?'#45622a':'#3d5a24')
  }
 }
 for(const u of [-59,-28,-10,22]){
  const n=9,w=u===22?3.9:5.6
  const top=u===22?4.39:3.68
  const [x,z]=path(u,top+3.15),rise=1.69-(ground(x+group.position.x,z+group.position.z)-datum)
  for(let i=0;i<n;i++){
   put(u,1.52-rise*i/n,top+(i+.5)*.36,w,.34,.421,'#929597')
   put(u,1.687-rise*i/n,top+(i+.95)*.36,w,.027,.055,edge)
  }
  for(const s of [-1,1]){
   const [xx,zz,a]=path(u,top)
   const rail=(d:number,y:number,h:number,len:number,c:string,angle=0)=>{
    const off=s*w*.475
    o.position.set(xx+Math.cos(a)*off+Math.sin(a)*d,y,zz-Math.sin(a)*off+Math.cos(a)*d)
    o.rotation.set(angle,a,0,'YXZ');o.scale.set(.064,h,len);o.updateMatrix()
    bars.push(o.matrix.clone());coats.push(new T.Color(c))
   }
   for(const h of [.33,.67,1.01])rail(1.62,1.69+h-rise/2,.069,Math.hypot(rise,3.24),ice,Math.atan2(rise,3.24))
   for(let i=0;i<=n;i+=3)rail(i*.36,2.17-i*rise/n,1.06,.068,metal)
  }
 }
 // Shelter parallel to the curb, ad cases, bollards and transit marker.
 const street=(u:number,d:number,y:number,w:number,h:number,t:number,c:string)=>{
  const a=.737,x=1093.349+Math.cos(a)*u-Math.sin(a)*d,z=-2884.781+Math.sin(a)*u+Math.cos(a)*d
  block(x-group.position.x,ground(x,z)-datum+y,z-group.position.z,w,h,t,-a,c)
 }
 for(const u of [1.2,4.5,7.8]){
  street(u,11.9,1.4,.113,2.8,.13,metal)
  street(u,11.9,.19,.22,.38,.22,slate)
 }
 street(4.5,12.6,2.8,7.32,.15,2.02,'#a4b2bc')
 street(4.5,12.6,2.69,7.29,.08,2,'#505963')
 street(4.5,12.3,.6,5.67,.1,.47,'#846049')
 street(2.24,11.99,1.53,1.49,2.27,.14,slate)
 street(2.24,12.08,1.53,1.31,2.1,.09,'#5b879e')
 const steel=new T.MeshStandardMaterial({color:'#455363',roughness:.37,metalness:.42})
 const bin=new T.CylinderGeometry(.406,.375,1.06,24)
 for(const u of [10.4,13.95,17.5]){
  const x=1093.349+Math.cos(.737)*u-Math.sin(.737)*13.75,z=-2884.781+Math.sin(.737)*u+Math.cos(.737)*13.75
  const m=new T.Mesh(bin,steel)
  m.position.set(x-group.position.x,ground(x,z)+.655-datum,z-group.position.z)
  m.castShadow=m.receiveShadow=true;group.add(m)
  for(let j=0;j<6;j++)for(let i=0;i<12;i++){
   const a=(i+j*.5)*Math.PI/6,r=.384+.004*j
   block(m.position.x+r*Math.sin(a),m.position.y+j*.145-.36,m.position.z+r*Math.cos(a),.065,.061,.027,a,'#172127')
  }
 }
 street(18.3,14.11,2.12,.071,4.19,.071,metal)
 street(18.3,14.11,4.12,.6,1.04,.105,'#2770bb')
 street(18.3,14.18,4.25,.45,.48,.025,white)
  // Capture the visible district at the glass, once per lighting change.
 // Reflected rays vary with position and with the normal of every curved bay.
 const probe=new T.WebGLCubeRenderTarget(384,{generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter})
 const cubeView=new T.CubeCamera(.6,1800,probe)
 cubeView.position.set(1101,datum+8.8,-2877)
 const skyProbe={value:probe.texture},weight={value:0},late={value:0}
 let capture=-1
 glass.transparent=true;glass.depthWrite=false;glass.side=T.FrontSide
 glass.onBeforeCompile=s=>{
  Object.assign(s.uniforms,{shopProbe:skyProbe,shopWeight:weight,afterHours:late})
  s.vertexShader='varying vec3 shopWorld;\n'+s.vertexShader.replace('#include <worldpos_vertex>',`
    #include <worldpos_vertex>
    shopWorld=(modelMatrix*vec4(transformed,1.0)).xyz;`)
  s.fragmentShader='varying vec3 shopWorld; uniform samplerCube shopProbe; uniform float shopWeight,afterHours;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 n=normalize(inverseTransformDirection(normal,viewMatrix));
    vec3 ray=normalize(shopWorld-cameraPosition);
    vec3 r=reflect(ray,n);
    float upper=smoothstep(44.,46.,shopWorld.y);
    vec3 bounced=textureCube(shopProbe,r).rgb*vec3(.67,.79,.94);
    float fresnel=pow(1.-abs(dot(n,ray)),3.);
    outgoingLight=mix(outgoingLight,bounced*mix(.64,1.13,upper),shopWeight*(.64+fresnel*.28));
    diffuseColor.a=mix(.6-afterHours*.24,.96,upper);
    #include <opaque_fragment>`)
 }
 addEventListener('pagehide',e=>{if(!e.persisted)probe.dispose()},{once:true})
 const reflect=(renderer:T.WebGLRenderer,fast:boolean,evening:boolean,x:number,z:number)=>{
  const near=(x-1094)**2+(z+2886)**2<155**2
  weight.value=fast||!near?0:1
  if(fast||!near||capture===+evening)return
  const shadow=renderer.shadowMap.autoUpdate
  renderer.shadowMap.autoUpdate=false
  group.visible=false
  try{cubeView.update(renderer,scene);capture=+evening}
  finally{group.visible=true;renderer.shadowMap.autoUpdate=shadow}
 }
 // Recessed, lit display windows visible through street-level glass.
 const interior=new T.MeshStandardMaterial({vertexColors:true,roughness:.67,emissive:0xffad62})
 const lit=new T.MeshBasicMaterial({color:0xffe8c5})
 const rooms:T.BufferGeometry[]=[],lamps:T.BufferGeometry[]=[]
 const detail=(u:number,y:number,d:number,w:number,h:number,t:number,c:string,glow=false)=>{
  const [x,z,a]=path(u,d)
  const g=new T.BoxGeometry(w,h,t)
  g.rotateY(a);g.translate(x,y,z)
  const colors=new T.Float32BufferAttribute(new Float32Array(3*g.attributes.position.count),3)
  const tint=new T.Color(c)
  for(let i=0;i<colors.count;i++)colors.setXYZ(i,tint.r,tint.g,tint.b)
  g.setAttribute('color',colors)
  ;(glow?lamps:rooms).push(g)
 }
 let seed=4192
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223)>>>0)/4294967296
 for(let u=-71;u<arc+42;u+=3.12){
  detail(u,3.28,-.726,2.92,2.96,.056,rand()>.42?'#865d48':'#c79868')
  detail(u,4.6,-.39,.42,.048,.49,white,true)
  detail(u,4.44,-.42,.04,.3,.04,slate)
  detail(u,4.26,-.42,.19,.13,.17,white,true)
  detail(u-1.47,3.33,-.47,.15,3.11,.64,'#433432')
  if(u>0&&u<arc||u<-30&&u>-38){
   detail(u,2.34,-.41,1.47,.09,.55,'#bc8b60')
   for(const offset of [-.6,.6]){
    detail(u+offset,1.99,-.42,.066,.71,.08,'#563625')
    detail(u+offset*1.59,2.18,-.425,.49,.95,.12,'#895d3f')
   }
   detail(u+.26,2.47,-.39,.16,.22,.16,'#e0d7c4')
  }else for(let row=0;row<3;row++){
   detail(u,2.03+row*.55,-.46,2.21,.06,.43,'#564138')
   for(let k=0;k<7;k++){
    const height=rand()*.21+.19
    detail(u-1.04+k*.29,2.07+row*.55+height*.5,-.39,.19,height,.17,
      ['#b96634','#9b3a30','#223343','#f1cf88','#577174','#fffbea'][Math.floor(rand()*6)])
   }
  }
 }
 for(let i=-69;i<66;i+=2.65)detail(i,7.58,1.58,.15,.035,.15,white,true)
 for(const [parts,mat] of [[rooms,interior],[lamps,lit]] as const){
  const m=new T.Mesh(mergeGeometries(parts),mat)
  m.receiveShadow=true;group.add(m);parts.forEach(g=>g.dispose())
 }
 // Clipped hedges along the raised forecourt.
 const hedge=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),new T.MeshLambertMaterial(),2700)
 let index=0
 for(const [l,r] of [[-70,-62],[-54,-31],[-24,-13],[-5,0],[0,18],[29,41]]){
  for(let u=l;u<r;u+=.037){
   const [x,z]=path(u,4.1+(rand()-.5)*1.15)
   const size=rand()*.172+.104
   o.position.set(x,1.98+rand()*.27,z)
   o.rotation.set(rand(),rand(),rand());o.scale.set(size,size*.89,size);o.updateMatrix()
   hedge.setMatrixAt(index,o.matrix)
   hedge.setColorAt(index++,new T.Color('#496631').multiplyScalar(.6+rand()*.72))
  }
 }
 hedge.castShadow=hedge.receiveShadow=true;hedge.count=index;group.add(hedge)
 // Wide paving around the stop, with a raised kerb on the street side.
 for(let i=-65;i<32;i+=1.25){
  for(const d of [9.77,11.06,12.35,13.64]){
   street(i,d,.055,1.25,.167,1.29,rand()>.5?'#a59e93':'#a9a297')
  }
 }
 // Crossing signal and sign on the outside of the landing.
 const poleU=30.54
 street(poleU,13.93,2.78,.108,5.56,.108,metal)
 street(poleU,13.93,.43,.215,.86,.215,metal)
 street(poleU,14.12,2.43,.465,.944,.255,'#1d242c')
 street(poleU,14.19,4.96,.94,.94,.108,'#deee4c')
 street(poleU,14.26,4.96,.766,.766,.036,'#14529f')
 const pictogram=(crossing:boolean)=>{
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=180
  const c=canvas.getContext('2d')!
  c.fillStyle='white'
  if(crossing){
   c.beginPath();c.moveTo(90,7);c.lineTo(172,167);c.lineTo(8,167);c.fill()
   c.fillStyle='#222731'
   for(let j=0;j<5;j++)c.fillRect(32+j*25,149,14,11)
   c.translate(26,36);c.scale(.69,.69)
  }else c.fillStyle='#ff3428'
  c.strokeStyle=c.fillStyle;c.lineCap='round';c.lineWidth=13
  c.beginPath();c.arc(92,35,13,0,2*Math.PI);c.fill()
  c.beginPath();c.moveTo(92,61);c.lineTo(86,102);c.lineTo(58,152)
  c.moveTo(86,102);c.lineTo(124,151);c.moveTo(55,94);c.lineTo(91,61);c.lineTo(125,92);c.stroke()
  const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace
  const m=new T.Mesh(new T.PlaneGeometry(crossing?.76:.41,crossing?.76:.41),new T.MeshBasicMaterial({map,transparent:true,alphaTest:.32}))
  const d=crossing?14.288:14.255,x=poleU*Math.cos(.737)-d*Math.sin(.737),z=poleU*Math.sin(.737)+d*Math.cos(.737)
  m.position.set(x,ground(1093.349+x,-2884.781+z)-datum+(crossing?4.96:2.64),z)
  m.rotation.y=-.737;group.add(m)
 }
 pictogram(true);pictogram(false)
 const shell=new T.InstancedMesh(cube,new T.MeshStandardMaterial({roughness:.7}),bars.length)
 bars.forEach((m,i)=>{shell.setMatrixAt(i,m);shell.setColorAt(i,coats[i])})
 shell.receiveShadow=shell.castShadow=true;group.add(shell)
 scene.userData.avenue={signs:signs.length,panes:glassParts.length,parts:bars.length}
 return Object.assign((x:number,z:number,evening:boolean)=>{
  group.visible=(x-b.origin[0])**2+(z-b.origin[1])**2<1750**2
  for(const m of faceMaterials)m.emissiveIntensity=evening?1.31:.23
  glass.emissive.setHex(evening?0x221c19:0x000000)
  late.value=+evening
  interior.emissiveIntensity=evening?.36:.015
  lit.color.setHex(0xffde9f).multiplyScalar(evening?3.4:1.28)
 },{reflect})
}
