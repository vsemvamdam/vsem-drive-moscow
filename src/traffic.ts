import * as T from 'three'
import {contactTexture} from './vehicle.ts'
import {roadway} from './grading.ts'
import {angle,wrap,dist,clamp,lerp,accessible} from './world.ts'
import type {World,Pose,P} from './world.ts'

// Decorative only. These cars never enter the navigation or physics indices.
type Road={name:string,drive:boolean,kind:string,width:number,lanes:number,oneway:number,tunnel:boolean,
 nodes:string[],pts:P[],offset:number[]}
type Arc={r:Road,step:number,first:number,last:number,a:number,endA:number}
type Knot={x:number,y:number,z:number,s:number,a:number,pitch:number,roll:number}
type Junction={owner?:Auto,release:number}
type Lane={name:string,path:Knot[],length:number,speed:number,traffic:Auto[],cross:{s:number,j:Junction}[]}
type Auto=Knot & {lane:Lane,cruise:number,v:number,body:T.Color,brake:number,target:number,present:number}
const paint=[0x253345,0xe6e7e4,0x2b2931,0x71859b,0x363a42,0x741f23,0xebe9df,0x2a373f,0x929fa7,0x151822,0xd2d0c7,0x354656]

// Only connect arcs by their original nodes, name and direction. Follow the lane
// next to the centre line where the embankment widens from two lanes to four.
function routes(roads:Road[],w:World){
 const arcs:Arc[]=[],lanes:Lane[]=[]
 for(const r of roads){
  if(!r.name||!accessible(r,true)||r.tunnel||r.pts.length<2||r.width<5.8||
     !['tertiary','secondary','residential','primary'].includes(r.kind))continue
  for(const step of r.oneway?[Math.sign(r.oneway)]:[1,-1]){
   const first=step===1?0:r.pts.length-1,last=r.pts.length-1-first
   arcs.push({r,step,first,last,a:angle(r.pts[first],r.pts[first+step]),endA:angle(r.pts[last-step],r.pts[last])})
  }
 }
 const used=new Set<Arc>(),next=new Map<Arc,Arc>(),prev=new Set<Arc>()
 for(const e of arcs){
  let error=.66
  for(const a of arcs){
   if(a.r===e.r||a.r.name!==e.r.name||!!a.r.oneway!==!!e.r.oneway||
      a.r.nodes[a.first]!==e.r.nodes[e.last])continue
   const delta=Math.abs(wrap(a.a-e.endA))
   if(delta<error){error=delta;next.set(e,a)}
  }
  if(next.has(e))prev.add(next.get(e)!)
 }
 for(const root of arcs){
  if(used.has(root)||prev.has(root))continue
  const centers:{r:Road,i:number,pt:P}[]=[]
  for(let e:Arc|undefined=root;e&&!used.has(e);e=next.get(e)){
   used.add(e)
   for(let i=e.first;i!==e.last+e.step;i+=e.step){
    const pt=e.r.pts[i]
    if(!centers.length||dist(pt,centers.at(-1)!.pt)>.06)centers.push({r:e.r,i,pt})
   }
  }
  const min=root.r.oneway?670:355
  if(centers.reduce((s,c,j)=>j?s+dist(c.pt,centers[j-1].pt):0,0)<min)continue
  const speed=root.r.kind==='residential'?8:root.r.oneway?14.2:11.25
  const path:Knot[]=[]
  for(let j=0;j<centers.length;j++){
   const {r,i,pt}=centers[j]
   const a=angle(centers[Math.max(0,j-1)].pt,centers[Math.min(centers.length-1,j+1)].pt)
   const width=r.width/Math.max(2,r.lanes||2)
   const d=r.oneway?(r.lanes%2?0:width*.5):width*.5
   const u=Math.cos(a),v=Math.sin(a),x=pt[0]+u*d,z=pt[1]+v*d
   const height=(k:number)=>roadway(r,i||1,i?1:0,x+u*k,z+v*k,w.ground,.063)
   const y=height(0),roll=Math.atan((height(.76)-height(-.76))/1.52)
   const p=path.at(-1),s=p?p.s+Math.hypot(x-p.x,z-p.z):0
   path.push({x,y,z,a,pitch:0,roll,s})
  }
  // Reject route fragments obstructed by mapped barriers or parked vehicles.
  let segment:Knot[]=[]
  function commit(){
   if(segment.length>2&&segment.at(-1)!.s-segment[0].s>min){
    const offset=segment[0].s
    for(let i=0;i<segment.length;i++){
     const p=segment[i],a=segment[Math.max(0,i-1)],b=segment[Math.min(i+1,segment.length-1)]
     p.s-=offset
     p.a=Math.atan2(b.x-a.x,a.z-b.z)
     p.pitch=Math.atan2(b.y-a.y,Math.hypot(b.x-a.x,b.z-a.z))
    }
    lanes.push({name:root.r.name,path:segment,length:segment.at(-1)!.s,speed,cross:[],traffic:[]})
   }
   segment=[]
  }
  for(const p of path){
   if(w.hit(p.x,p.z,p.y,1.02))commit()
   else segment.push(p)
  }
  commit()
 }
 // Reserve intersections by shared lane positions. A single lock covers
 // both directions and is held from the approach until the far lane clears.
 const index=new Map<number,{lane:Lane,p:Knot}[]>()
 const zones:{p:Knot,lanes:Map<Lane,number>,j:Junction}[]=[]
 for(const lane of lanes)for(const p of lane.path){
  const id=Math.floor(p.x/7)*10000+Math.floor(p.z/7)
  for(const dx of [-10000,0,10000])for(const dz of [-1,0,1]){
   const cells=index.get(id+dx+dz)
   if(!cells)continue
   for(const other of cells){
    if(other.lane.name===lane.name||Math.abs(p.y-other.p.y)>2.7||distance(p,other.p)>3.6)continue
    let zone=zones.find(a=>distance(a.p,p)<15)
    if(!zone){zone={p,lanes:new Map(),j:{release:0}};zones.push(zone)}
    zone.lanes.set(lane,p.s);zone.lanes.set(other.lane,other.p.s)
   }
  }
  if(!index.has(id))index.set(id,[])
  index.get(id)!.push({lane,p})
 }
 for(const zone of zones)for(const [lane,s] of zone.lanes){
  lane.cross.push({s,j:zone.j})
 }
 return lanes
}

function advance(c:Auto){
 const line=c.lane.path
 let lo=0,hi=line.length-1
 while(hi-lo>1){
  const m=(lo+hi)>>1
  if(line[m].s<c.s)lo=m
  else hi=m
 }
 const a=line[lo],b=line[hi],f=clamp((c.s-a.s)/(b.s-a.s||1),0,1)
 c.x=lerp(a.x,b.x,f);c.y=lerp(a.y,b.y,f);c.z=lerp(a.z,b.z,f)
 c.a=a.a+wrap(b.a-a.a)*f;c.pitch=lerp(a.pitch,b.pitch,f);c.roll=lerp(a.roll,b.roll,f)
}

function fleet(lanes:Lane[]){
 const cars:Auto[]=[]
 let seed=65109
 const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 for(const lane of lanes){
  const spacing=lane.speed<9?116:lane.speed>12?80:77
  for(let s=15+rnd()*55;s<lane.length-12;s+=spacing*(.59+.86*rnd())){
   for(const {s:cross} of lane.cross)if(Math.abs(cross-s)<18)s=cross+18
   if(s>lane.length-11)break
   const cruise=lane.speed*(.91+rnd()*.17)
   const c={...lane.path[0],lane,s,cruise,body:new T.Color(paint[Math.floor(rnd()*paint.length)]),
            brake:0,v:cruise,target:cruise,present:1}
   advance(c)
   cars.push(c);lane.traffic.push(c)
  }
 }
 return cars
}

// Geometry follows the lens profiles of sedan.glb. Ribbons, halos and projected
// spill share the same instanced draw. No additional Three.js lights or probes.
function optics(){
 const pos:number[]=[],rgb:number[]=[],ix:number[]=[]
 type Pixel=[number,number,number,number]
 function quad(a:Pixel,b:Pixel,c:Pixel,d:Pixel,front:boolean){
  const i=pos.length/3
  for(const [x,y,z,v] of [a,b,c,d]){
   pos.push(x,y,z)
   if(front)rgb.push(v,v*.916,v*.791)
   else rgb.push(v,v*.028,v*.008)
  }
  ix.push(i,i+1,i+2,i,i+2,i+3)
 }
 for(const side of [-1,1])for(const front of [true,false]){
  const sign=front?-1:1
  function lens(t:number,h:number,v:number):Pixel{
   const x=front?.424+.389*t:.292+.53*t
   const y=(front?.489+.124*t:.678+.055*t)+h*(front?.133:.146)*(1-.45*t)
   const z=2.241-.004*t-.117*Math.pow(Math.max(0,(x-.49)/.338),4)
   return [side*x,y,sign*z,v]
  }
  for(let i=0;i<6;i++){
   const a=i/6,b=(i+1)/6
   for(const [lo,hi,v] of [[.11,.95,front?1.77:.6],[.69,.92,front?2.55:1.32]]){
    quad(lens(a,lo,v),lens(a,hi,v),lens(b,hi,v),lens(b,lo,v),front)
   }
  }
  // Lens flare and softly feathered light patches on the asphalt.
  for(const street of [false,true]){
   const size=street?(front?1.79:1.04):front?.41:.279
   const origin=street?(front?5.4:3.04):2.257
   const strength=street?(front?.11:.064):front?.77:.298
   function texel(t:number,r:number):Pixel{
    const dx=Math.cos(t)*r,dz=Math.sin(t)*r
    const x=side*(front?.62:.58)+dx*size
    const y=street?.026:(front?.611:.762)+size*dz
    const z=sign*(origin+(street?dz*(front?4.15:1.18):0))
    return [x,y,z,strength*Math.pow(1-r,street?1.7:3.25)]
   }
   for(let i=0;i<12;i++)for(let j=0;j<3;j++){
    const a=i*Math.PI/6,b=(i+1)*Math.PI/6,l=j/3,h=l+1/3
    quad(texel(a,l),texel(a,h),texel(b,h),texel(b,l),front)
   }
  }
 }
 const g=new T.BufferGeometry()
 g.setIndex(ix);g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));return g
}

// A single visibility stream is shared by all four batches. Use a short ordered
// fade at the far boundary and a safety fade only if the driver forces an overlap.
function vehicles(scene:T.Scene,geometry:T.BufferGeometry[],maximum:number){
 const asphalt=new T.MeshBasicMaterial({map:contactTexture(),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1})
 const light=new T.MeshBasicMaterial({vertexColors:true,transparent:true,side:T.DoubleSide,blending:T.AdditiveBlending,depthWrite:false,fog:false})
 light.forceSinglePass=true
 const metal=new T.MeshStandardMaterial({vertexColors:true,metalness:.36,roughness:.28,side:T.DoubleSide})
 const trim=new T.MeshStandardMaterial({vertexColors:true,metalness:.15,roughness:.43,side:T.DoubleSide})
 const presence=new T.InstancedBufferAttribute(new Float32Array(maximum),1).setUsage(T.DynamicDrawUsage)
 const contact=new T.PlaneGeometry(2.43,5.44).rotateX(-Math.PI/2).translate(0,.023,0)
 const parts=[...geometry,contact,optics()]
 return [metal,trim,asphalt,light].map((m,i)=>{
  // Parked cars use the same source buffers. Attach instance attributes only to our views.
  const g=new T.BufferGeometry()
  g.setIndex(parts[i].index)
  for(const [name,a] of Object.entries(parts[i].attributes))g.setAttribute(name,a)
  g.setAttribute('presence',presence)
  m.onBeforeCompile=s=>{
   s.vertexShader='attribute float presence; varying float visibility;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvisibility=presence;')
   s.fragmentShader='varying float visibility;\n'+s.fragmentShader.replace('#include <clipping_planes_fragment>',`#include <clipping_planes_fragment>
     if(visibility<.999&&visibility<fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584)))))discard;`)
   if(i===3)s.vertexShader=s.vertexShader.replace('#include <color_vertex>',`#include <color_vertex>
     if(position.z<0.)vColor.rgb=color.rgb*instanceColor.g;
     else vColor.rgb=color.rgb*instanceColor.r;`)
  }
  const mesh=new T.InstancedMesh(g,m,maximum)
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
  mesh.frustumCulled=false;mesh.name='Трафик · '+['кузов','детали','тени','свет'][i]
  mesh.castShadow=false;mesh.receiveShadow=i<2;mesh.count=0
  scene.add(mesh)
  return mesh
 })
}

const distance=(p:{x:number,z:number},q:{x:number,z:number})=>Math.hypot(p.x-q.x,p.z-q.z)
function drive(cars:Auto[],p:Pose,camera:T.Vector3,dt:number,vx:number,vz:number){
 for(const c of cars){
  for(const {s,j} of c.lane.cross){
   if(j.owner&&(j.owner.s>j.release||j.owner.s<j.release-65))j.owner=undefined
   if(!j.owner&&s-c.s<36&&c.s<s+9&&s>10&&s<c.lane.length-10){
    j.owner=c;j.release=s+9
   }
  }
 }
 for(const c of cars){
  const last=c.lane.path.at(-1)!,entry=c.lane.path[0]
  const x=p.x-c.x,z=p.z-c.z,u=Math.sin(c.a),v=-Math.cos(c.a)
  const along=x*u+z*v,side=Math.abs(z*u-x*v)
  const relative=vx*u+vz*v
  const nearDriver=Math.abs(c.y-p.y)<2.1&&Math.abs(along)<75
  const forward=nearDriver&&side<2.25
  // Match a faster driver approaching from behind. The user car has right of way.
  let speed=c.cruise
  if(forward&&along<0&&along>-45&&relative>0){
   speed=Math.max(speed,Math.min(32,relative+clamp((25+along)*.21,0,5)))
  }
  if(forward&&along>=0){
   speed=Math.min(speed,Math.sqrt(Math.max(0,(along-8)*10.5)))
   // A map jump can put the driver inside the stopping distance.
   c.v=Math.min(c.v,Math.sqrt(14.6*Math.max(0,along-6.2)))
  }
  // When an endpoint is near the viewer, queue before it like a red light.
  // Cars circulate between ends only with both ends far outside the near field.
  const endpointVisible=distance(camera,last)<251||distance(p,last)<118
  const canEnter=distance(camera,entry)>251&&distance(p,entry)>118
  if(endpointVisible||!canEnter)speed=Math.min(speed,Math.sqrt(8*Math.max(0,c.lane.length-c.s-13)))
  let tail=Infinity
  for(const other of c.lane.traffic){
   if(other===c)continue

   const gap=other.s-c.s
   tail=Math.min(tail,other.s)
   if(gap>0&&gap<70){
    const following=other.v+.62*(gap-7.4-c.v*.93)
    speed=Math.min(speed,Math.max(0,following),Math.sqrt(9*Math.max(0,gap-7)+other.v*other.v))
   }
  }
  for(const {j,s} of c.lane.cross){
   if(j.owner&&j.owner!==c&&s-c.s>0&&s-c.s<45)
    speed=Math.min(speed,Math.sqrt(9*Math.max(0,s-c.s-12)))
  }
  if(tail<28)speed=Math.min(speed,Math.sqrt(9*Math.max(0,c.lane.length-c.s-7)))
  if(!endpointVisible&&canEnter&&tail>=28&&c.s>=c.lane.length-10){
   c.s=10;c.v=c.cruise;advance(c)
  }
  c.target=speed
  const overlap=nearDriver&&side<2.04&&Math.abs(along)<5.15
  const alpha=overlap||c.present===0&&distance(c,camera)<39?0:1
  c.present+=clamp(alpha-c.present,-12*dt,3*dt)
 }
 for(const c of cars){
  c.brake=c.v>c.target+.38||c.v<.32?.48:Math.max(0,c.brake-dt)
  c.v+=clamp(c.target-c.v,-7.3*dt,dt*(c.target>c.cruise?5.9:2.35))
  c.s=Math.min(c.lane.length,c.s+c.v*dt)
  advance(c)
 }
}

export function buildTraffic(scene:T.Scene,data:any,w:World){
 const paths=routes(data.roads,w)
 const cars=fleet(paths)
 const parts=vehicles(scene,data.carGeometry,Math.max(1,cars.length))
 const visibility=parts[0].geometry.getAttribute('presence') as T.InstancedBufferAttribute
 const euler=new T.Euler(),matrix=new T.Matrix4(),lamp=new T.Color()
 const previous=new T.Vector2()
 let active=false,vx=0,vz=0
 return function updateTraffic(p:Pose,cam:T.Camera,dt:number,evening:boolean,enabled:boolean){
  for(const mesh of parts)mesh.visible=enabled
  if(!enabled){active=false;return}
  dt=clamp(dt,0,.15)
  if(!active||Math.hypot(p.x-previous.x,p.z-previous.y)>8){
   vx=vz=0
   for(const c of cars)if(distance(c,p)<3.15)c.present=0
  }else if(dt>.00001){
   const k=1-Math.exp(-dt*12)
   vx=lerp(vx,clamp((p.x-previous.x)/dt,-40,40),k)
   vz=lerp(vz,clamp((p.z-previous.y)/dt,-40,40),k)
  }
  previous.set(p.x,p.z);active=true
  drive(cars,p,cam.position,dt,vx,vz)
  let count=0
  for(const c of cars){
   const d=distance(c,cam.position)
   if(d>=244||c.present<=0)continue
   visibility.setX(count,Math.min(c.present,clamp((244-d)/47,0,1)))
   matrix.makeRotationFromEuler(euler.set(c.pitch,-c.a,c.roll,'YXZ')).setPosition(c.x,c.y,c.z)
   for(const part of parts)part.setMatrixAt(count,matrix)
   parts[0].setColorAt(count,c.body)
   lamp.setRGB(c.brake>0?2.18:evening?.91:.088,evening?1.45:.139,0)
   parts[3].setColorAt(count,lamp)
   count++
  }
  visibility.needsUpdate=true
  for(const part of parts){
   part.count=count;part.instanceMatrix.needsUpdate=true
   if(part.instanceColor)part.instanceColor.needsUpdate=true
  }
 }
}
