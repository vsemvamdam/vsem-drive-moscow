import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {sedan,contactTexture} from './vehicle.ts'
type Auto={id:string,p:[number,number],a:number,paint:number}
const colors=[0x1c272f,0x4a606f,0x9e9fa2,0xada79a,0xf2f0eb,0x282e37,0x662329,0x162736,0xe2e7e6,0x404444,0x252e39]
export function parkedModel(){
 const {body,bonnet,style}=sedan(null,true)
 const template=new T.Group()
 template.add(body,bonnet);template.updateMatrixWorld()
 const attrs=[0,1].map(()=>({p:[] as number[],n:[] as number[],color:[] as number[],ix:[] as number[]}))
 const v=new T.Vector3(),normal=new T.Matrix3()
 const paint=style(0x17384f),glass=style(0x0a121b)
 template.traverse((m)=>{
  if(!(m instanceof T.Mesh))return
  const isPaint=m.material===paint
  const {p,n,color,ix}=attrs[isPaint?0:1]
  const g=m.geometry,off=p.length/3
  normal.getNormalMatrix(m.matrixWorld)
  for(let i=0;i<g.attributes.position.count;i++){
   v.fromBufferAttribute(g.attributes.position,i).applyMatrix4(m.matrixWorld);p.push(v.x,v.y,v.z)
   v.fromBufferAttribute(g.attributes.normal,i).applyMatrix3(normal).normalize();n.push(v.x,v.y,v.z)
   const col=isPaint?new T.Color(0xffffff):m.material===glass?new T.Color(0x243544).multiplyScalar(.7+Math.abs(v.y)*.9):m.material.color
   color.push(col.r,col.g,col.b)
  }
  if(g.index)for(let i=0;i<g.index.count;i++)ix.push(off+g.index.getX(i))
  else for(let i=0;i<g.attributes.position.count;i++)ix.push(off+i)
  g.dispose()
 })
 return attrs.map(({p,n,color,ix})=>{
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(p,3))
  g.setAttribute('normal',new T.Float32BufferAttribute(n,3))
  g.setAttribute('color',new T.Float32BufferAttribute(color,3))
  g.setIndex(ix);return g
 })
}
export async function loadParked(){
 const asset=await new GLTFLoader().loadAsync('./data/sedan.glb')
 return ['body','trim'].map(name=>(asset.scene.getObjectByName(name) as T.Mesh).geometry)
}
export function buildParked(scene:T.Scene,data:{parked:Auto[],carGeometry?:T.BufferGeometry[]},ground:(x:number,z:number)=>number){
 const list=data.parked||[],[coats,details]=data.carGeometry||parkedModel()
 const materials=[new T.MeshPhongMaterial({vertexColors:true,side:T.DoubleSide,shininess:46,specular:0x707274}),
  new T.MeshPhongMaterial({vertexColors:true,side:T.DoubleSide,shininess:57,specular:0x474849}),
  new T.MeshBasicMaterial({map:contactTexture(),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1})]
 const geometries=[coats,details,new T.PlaneGeometry(2.43,5.44).rotateX(-Math.PI/2).translate(0,.018,0)]
 const mats=list.map(a=>{
  const [x,z]=a.p,u=Math.sin(a.a),v=Math.cos(a.a)
  const y=ground(x,z)+.057
  const pitch=Math.atan((ground(x+1.32*u,z-1.32*v)-ground(x-1.32*u,z+1.32*v))/2.64)
  const roll=Math.atan((ground(x+.75*v,z+.75*u)-ground(x-.75*v,z-.75*u))/1.5)
  const matrix=new T.Matrix4().makeRotationFromEuler(new T.Euler(pitch,-a.a,roll,'YXZ')).setPosition(x,y,z)
  return {matrix,x,z,paint:new T.Color(colors[a.paint])}
 })
 const layers=geometries.map((g,i)=>{
  const m=new T.InstancedMesh(g,materials[i],mats.length)
  m.castShadow=i<2;m.receiveShadow=i<2
  m.frustumCulled=false;m.name='Машины на парковках'
  scene.add(m);return m
 })
 let prevX=NaN,prevZ=NaN,quick=false
 return (x:number,z:number,fast:boolean,enabled:boolean)=>{
  for(let m of layers)m.visible=enabled
  if(!enabled||Math.hypot(prevX-x,prevZ-z)<12&&quick===fast)return
  prevX=x;prevZ=z;quick=fast
  let count=0
  for(let m of mats)if(Math.hypot(x-m.x,z-m.z)<(fast?120:205)){
   for(let layer of layers)layer.setMatrixAt(count,m.matrix)
   layers[0].setColorAt(count,m.paint);count++
  }
  for(let layer of layers){
   layer.count=count;layer.instanceMatrix.needsUpdate=true
   if(layer.instanceColor)layer.instanceColor.needsUpdate=true
  }
 }
}
