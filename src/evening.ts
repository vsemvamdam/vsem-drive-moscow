import * as T from 'three'
import {at,angle,inside,dist,near} from './world.ts'
import type {Pose,P,World} from './world.ts'
type Lamp={pos:T.Vector3,door:boolean,approx:boolean,rank?:number}
type Post={x:number,y:number,z:number,dir:number}
export function lighting(scene:T.Scene,data:any,ground:(x:number,z:number)=>number,w:World){
 const lamps:Lamp[]=[],posts:Post[]=[]
 const bulbs=new T.Group(),fixtures=new T.Group()
 scene.add(bulbs,fixtures)
 fixtures.name='Уличное освещение · оценка'
 const add=(pos:T.Vector3,door=false,approx=false)=>lamps.push({pos,door,approx})
 for(const b of data.barriers)if(b.kind==='street_lamp'){
  const [x,z]=b.pts[0]
  add(new T.Vector3(x-1.28*b.dz,ground(x,z)+7.41,z+1.28*b.dx))
 }
 // A separate visual option. OSM coverage of luminaires is sparse.
 // Supplemental lighting never changes the observation layer or physics.
 const placed:P[]=[]
 for(const r of data.roads){
  if(!r.drive||!['primary','secondary','tertiary','residential'].includes(r.kind)||r.tunnel||r.bridge||r.passage||r.layer||r.width<5)continue
  let step=10
  for(let i=1;i<r.pts.length;i++){
   const a=r.pts[i-1] as P,b=r.pts[i] as P,d=dist(a,b),dir=angle(a,b)
   if(d<.2)continue
   for(;step<d;step+=r.width>=10?32:29){
    const mid=at({x:a[0],z:a[1],y:0,a:dir},step)
    const sides=r.width>12?[1,-1]:[r.name==='Карамышевская набережная'?-1:1]
    for(let side of sides){
     const pt=at({x:mid[0],z:mid[1],y:0,a:dir},0,side*(r.width*.5+.88))
     const [x,z]=pt,y=ground(x,z)
     // Keep estimated posts outside the two metro stairways at Oktyabrskoye Pole.
     if((x-1718.37)**2+(z+2197.26)**2<16**2)continue
     if(placed.some(o=>dist(o,pt)<12)||Math.abs(y-ground(...mid))>.78||w.hit(x,z,y,.22,true,6))continue
     if(w.lines.get(x,z).some(e=>e.r.drive&&near(x,z,e.a,e.b)<e.r.width*.5+.32))continue
     const dirToLane=angle(pt,mid)
     placed.push(pt)
     posts.push({x,y,z,dir:dirToLane})
     const p=at({x,y,z,a:dirToLane},1.65)
     add(new T.Vector3(p[0],y+7.91,p[1]),false,true)
    }
   }
   step-=d
  }
 }
 const poleMat=new T.MeshStandardMaterial({color:0x67696a,metalness:.45,roughness:.51})
 const alloy=new T.MeshStandardMaterial({color:0xa2a4a6,metalness:.28,roughness:.66})
 const obj=new T.Object3D()
 function part(g:T.BufferGeometry,m:T.Material){
  const batch=new T.InstancedMesh(g,m,posts.length)
  posts.forEach((p,i)=>{obj.rotation.set(0,-p.dir,0);obj.position.set(p.x,p.y,p.z);obj.updateMatrix();batch.setMatrixAt(i,obj.matrix)})
  batch.receiveShadow=true;batch.castShadow=true;fixtures.add(batch)
 }
 part(new T.CylinderGeometry(.054,.112,7.72,10).translate(0,3.77,0),poleMat)
 part(new T.CylinderGeometry(.135,.194,1.04,10).translate(0,.48,0),poleMat)
 part(new T.CylinderGeometry(.038,.052,1.67,8).rotateX(-1.22).translate(0,7.74,-.75),alloy)
 part(new T.CylinderGeometry(.021,.024,1.28,7).rotateX(-.85).translate(0,7.40,-.46),poleMat)
 part(new T.BoxGeometry(.31,.118,.82).translate(0,8.012,-1.65),alloy)
 part(new T.BoxGeometry(.25,.046,.69).translate(0,7.933,-1.65),new T.MeshBasicMaterial({color:0xc6c2b8}))
 const seen=new Set()
 for(const b of data.buildings)if(b.base<.1)for(const door of b.doors){
  if(seen.has(door.id)||door.kind==='garage')continue
  const p=door.p as P
  let nearest=3,proj:P
  for(let ring of [b.ring,...b.holes])for(let i=1;i<ring.length;i++){
   const a=ring[i-1],q=ring[i],d=near(...p,a,q)
   if(d>=nearest)continue
   const t=angle(a,q),v={x:p[0],y:0,z:p[1],a:t},try1=at(v,0,.8)
   proj=inside(...try1,b.ring)?at(v,0,-.8):try1;nearest=d
  }
  if(nearest>.42||!proj)continue
  seen.add(door.id)
  add(new T.Vector3(proj[0],ground(...p)+2.39,proj[1]),true)
 }
 const geo=new T.SphereGeometry(1,10,6)
 const lit=new T.InstancedMesh(geo,new T.MeshBasicMaterial({color:new T.Color(16.,10.,5.7)}),lamps.length)
 bulbs.add(lit)
 const coord=new Float32Array(lamps.length*3),sizes=new Float32Array(lamps.length)
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.BufferAttribute(coord,3));g.setAttribute('scale',new T.BufferAttribute(sizes,1))
 const size={value:1}
 const halo=new T.Points(g,new T.ShaderMaterial({
  transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{height:size},
  vertexShader:`attribute float scale; uniform float height; varying float opacity;
   void main(){vec4 p=modelViewMatrix*vec4(position,1.);
    gl_Position=projectionMatrix*p;float w=max(-p.z,.5);
    gl_Position.z-=.015/w;
    gl_PointSize=clamp(height*scale/w,7.,260.);opacity=1.-smoothstep(65.,245.,w);}`,
  fragmentShader:`varying float opacity;
    void main(){
     vec2 v=gl_PointCoord*2.-1.;float d=length(v);
     float f=(.83*exp(-d*21.)+.16*exp(-d*4.8)+.065*exp(-length(v*vec2(3.,22.))))*(1.-smoothstep(.6,1.,d));
     gl_FragColor=vec4(1.,.64,.31,f*opacity);
    }`
 }))
 halo.frustumCulled=lit.frustumCulled=false
 bulbs.add(halo)
 let old:boolean
 function fill(approx:boolean){
  let i=0;fixtures.visible=approx;old=approx
  for(const source of lamps){
   if(source.approx&&!approx)continue
   obj.position.copy(source.pos);obj.rotation.set(0,0,0)
   obj.scale.set(...(source.door?[.14,.052,.102]:[.129,.053,.32]) as [number,number,number]);obj.updateMatrix()
   lit.setMatrixAt(i,obj.matrix);source.pos.toArray(coord,i*3)
   sizes[i]=source.door?2.3:4.6;i++
  }
  lit.count=i;lit.instanceMatrix.needsUpdate=true
  g.attributes.position.needsUpdate=true;g.attributes.scale.needsUpdate=true;g.setDrawRange(0,i)
 }
 scene.userData.lights={interpolated:posts.length,canopies:seen.size,osm:lamps.length-posts.length-seen.size}
 const active=Array.from({length:6},()=>{const l=new T.PointLight(0xffcf8d,0,22,2);scene.add(l);return l})
 const beams=[-.57,.57].map(()=>{let l=new T.SpotLight(0xfff3d8,0,47,.46,.73,1.31);scene.add(l,l.target);return l})
 let selected:Lamp[]=[],lastX=1e4,lastZ=1e4
 return (evening:boolean,p:Pose,cam:T.Camera,supplement=true)=>{
  bulbs.visible=evening
  if(old!==supplement){fill(supplement);lastX=1e4}
  if(!evening){for(const l of [...active,...beams])l.intensity=0;return}
  size.value=innerHeight*devicePixelRatio
  const eye=cam.position
  if(Math.hypot(eye.x-lastX,eye.z-lastZ)>2.5){
   lastX=eye.x;lastZ=eye.z
   selected=lamps.filter(o=>(!o.approx||supplement)&&o.pos.distanceToSquared(eye)<115*115)
   for(let l of selected)l.rank=l.pos.distanceTo(eye)*(l.door?1.75:1)
   selected.sort((a,b)=>a.rank-b.rank)
  }
  active.forEach((l,i)=>{
   const pt=selected[i]
   if(!pt){l.intensity=0;return}
   const k=T.MathUtils.smoothstep((selected[6]?.rank||130)-pt.rank,0,10)
   l.position.copy(pt.pos);l.distance=pt.door?8.8:22
   l.intensity=(pt.door?16:174)*k
   l.color.setHex(pt.door?0xffbf74:0xffd698)
  })
  beams.forEach((l,i)=>{
   const x=i?.58:-.58,front=at(p,2.32,x),aim=at(p,18,x*2.4)
   l.position.set(front[0],p.y+.695,front[1]);l.target.position.set(aim[0],p.y-.42,aim[1])
   l.intensity=108
  })
 }
}
