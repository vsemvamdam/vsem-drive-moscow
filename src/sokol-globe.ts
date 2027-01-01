import * as T from 'three'

// Ленинградский проспект, 77А. The back of the plinth extends outside
// the circle. Use the circular part of the footprint for the mirror.
export function sokolGlobe(scene:T.Scene,b:any,ground:(x:number,z:number)=>number){
 const x=2756.33,z=-3609.48,r=13.07,h=3.16
 const root=new T.Group(),base=ground(b.origin[0],b.origin[1])
 root.position.set(x,base,z)
 root.name='Сокол · зеркальный купол'
 scene.add(root)
 const metal=new T.MeshStandardMaterial({color:0x9a9894,metalness:.21,roughness:.56})
 const band=(radius:number,y:number,height:number,color:number)=>{
  const shell=new T.Mesh(new T.CylinderGeometry(radius,radius,height,96),new T.MeshStandardMaterial({color,roughness:.55}))
  shell.position.y=y;root.add(shell)
 }
 band(r,h/2,h,0x817b75)
 band(r+.035,-.36,1.25,0x302f30)
 band(r+.06,h-.05,.14,0xc1c2bf)
 band(r+.01,h*.55,.022,0x544e49)
 const pieces:[number,number,number,number,number,number,number,number][]=[]
 function box(a:number,y:number,offset:number,w:number,t:number,d:number,color:number,u=0){
  const R=r+offset
  pieces.push([Math.sin(a)*R+u*Math.cos(a),y,Math.cos(a)*R-u*Math.sin(a),w,t,d,a,color])
 }
 for(let i=0;i<96;i++)box(i*Math.PI/48,.5*h,0,.018,h,.035,0x514d4b)
 for(const a of [-.81,-.28,-.14,.52,1.02]){
  const window=a<-.6
  box(a,1.31,.012,1.32,window?1.62:2.59,.13,0x434140)
  box(a,1.29,.08,1.13,window?1.5:2.43,.06,window||a===-.14?0x27323c:0x9e9ea0)
  if(window)continue
  box(a,1.04,.12,.044,.31,.08,0xcfcbc2,-.4)
  box(a,1.8,.12,.24,.27,.02,0xceccc0)
  box(a,2.94,.16,1.47,.09,.43,0x656764)
  box(a,2.76,.12,.32,.32,.25,0xdcd8c7)
 }
 for(const a of [.89,1.08,1.28]){
  box(a,1.04,3.76,2.44,2.08,.97,0xc5c7bc)
  for(let i=-1;i<=1;i++)box(a,1.07,4.26,.038,1.92,.03,0x6b7071,i*.66)
 }
 for(let i=0;i<26;i++)box(.779+i*.023,1.11,4.67,.055,2.22,.055,0x9da0a0)
 for(const a of [.91,1.21])for(const y of [.12,2.22])box(a,y,4.68,5.38,.08,.08,0x9da0a0)
 // Service poles and span wires beside the mirrored facade.
 const pole=new T.MeshStandardMaterial({color:0x656668,metalness:.32,roughness:.6})
 function rod(from:number[],to:number[],radius:number){
  const a=new T.Vector3(...from),b=new T.Vector3(...to)
  const part=new T.Mesh(new T.CylinderGeometry(radius,radius,a.distanceTo(b),10),pole)
  part.position.lerpVectors(a,b,.5)
  part.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),b.sub(a).normalize())
  root.add(part)
 }
 for(const [u,v] of [[-12.4,24.4],[-8.3,20.3],[-5.3,19.6]])rod([u,-1,v],[u,9.1,v],.139)
 rod([-12.4,8.7,24.4],[-9.79,9.27,26.2],.039)
 box(-.36,9.21,15.07,.78,.19,.38,0x555755)
 rod([-12.4,7.44,24.4],[-5.3,6.04,19.6],.029)
 rod([-27,6.23,13.3],[-5.3,6.04,19.6],.018)
 rod([-5.3,6.04,19.6],[24,6.62,28],.017)
 rod([-8.3,7.02,20.3],[21,7.31,12],.013)
 const batch=new T.InstancedMesh(new T.BoxGeometry(),metal,pieces.length)
 const o=new T.Object3D()
 pieces.forEach(([X,Y,Z,w,t,d,a,c],i)=>{
  o.position.set(X,Y,Z);o.scale.set(w,t,d);o.rotation.y=a;o.updateMatrix()
  batch.setMatrixAt(i,o.matrix);batch.setColorAt(i,new T.Color(c))
 })
 root.add(batch)
 // Subdivide a geodesic shell, clipping the actual triangles at the ring.
 const ico=new T.IcosahedronGeometry(r,6),p=ico.attributes.position
 const pos:number[]=[],tones:number[]=[]
 for(let i=0;i<p.count;i+=3){
  const face=[0,1,2].map(j=>new T.Vector3().fromBufferAttribute(p,i+j))
  const clipped:T.Vector3[]=[]
  for(let j=0;j<3;j++){
   const a=face[j],d=face[(j+1)%3]
   if(a.y>=0)clipped.push(a)
   if(a.y*d.y<0)clipped.push(a.clone().lerp(d,a.y/(a.y-d.y)))
  }
  const t=.92+.08*Math.cos(i*4.1)
  for(let n=2;n<clipped.length;n++)for(const v of [clipped[0],clipped[n-1],clipped[n]]){
   pos.push(v.x,v.y+h,v.z);tones.push(t,t,t)
  }
 }
 ico.dispose()
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 g.setAttribute('color',new T.Float32BufferAttribute(tones,3))
 g.computeVertexNormals()
 const glazing=new T.MeshStandardMaterial({color:0xa5bdd1,metalness:.8,envMapIntensity:1.19,vertexColors:true,roughness:.115})
 root.add(new T.Mesh(g,glazing))
 root.traverse(t=>{t.receiveShadow=t.castShadow=true})
 root.add(new T.LineSegments(new T.EdgesGeometry(g,.2),new T.LineBasicMaterial({color:0x1b2836,transparent:true,opacity:.49})))
 const probe=new T.WebGLCubeRenderTarget(384,{generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter})
 const cube=new T.CubeCamera(.45,1600,probe)
 cube.position.set(x,base+h+3,z)
 const amount={value:0}
 glazing.onBeforeCompile=s=>{
  s.uniforms.domeView={value:probe.texture};s.uniforms.domeAmount=amount
  s.fragmentShader='uniform samplerCube domeView; uniform float domeAmount;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
   vec3 ray=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
   vec3 mirrored=textureCube(domeView,ray).rgb * vec3(.46,.61,.79) * vColor.rgb;
   outgoingLight=mix(outgoingLight,mirrored,domeAmount);
   #include <opaque_fragment>`)
 }
 addEventListener('pagehide',e=>{if(!e.persisted)probe.dispose()})
 let capture=-1
 return (renderer:T.WebGLRenderer,fast:boolean,late:boolean,X:number,Z:number)=>{
  const near=(X-x)**2+(Z-z)**2<195**2
  amount.value=fast||!near?0:.86
  if(!amount.value||capture===+late)return
  const shadow=renderer.shadowMap.autoUpdate
  renderer.shadowMap.autoUpdate=false;root.visible=false
  try{cube.update(renderer,scene);capture=+late}
  finally{root.visible=true;renderer.shadowMap.autoUpdate=shadow}
 }
}
