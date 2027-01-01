import * as T from 'three'
// Mirror the scene in the river or a glazed facade. The oblique near plane
// removes everything behind the mirror, including rooms and the riverbed.
export function planarReflection(scene:T.Scene,glass?:T.Plane){
 const view=new T.PerspectiveCamera()
 const target=new T.WebGLRenderTarget(896,504,{type:T.HalfFloatType})
 const surfaces:T.Mesh[]=[],p=new T.Vector3(),dir=new T.Vector3(),up=new T.Vector3()
 const surface=glass||new T.Plane(new T.Vector3(0,1,0),-.035)
 const plane=new T.Plane(),v=new T.Vector4(),q=new T.Vector4()
 const matrix=new T.Matrix4(),weight={value:0}
 const uniforms={reflection:{value:target.texture},fromRiver:{value:matrix},reflectWeight:weight}
 const bounds=new T.Box3()
 const before=new T.Vector3(),aim=new T.Vector3()
 let time=-Infinity,evening=false
 addEventListener('pagehide',e=>{if(!e.persisted)target.dispose()},{once:true})
 function update(r:T.WebGLRenderer,cam:T.PerspectiveCamera,fast:boolean,dusk:boolean,now:number){
  weight.value=0
  if(fast||cam.position.y>195||(!glass&&cam.position.y<.23)||!r.extensions.has('EXT_color_buffer_float'))return
  cam.updateMatrixWorld()
  cam.getWorldDirection(dir)
  const facing=dir.x<.52||dir.y<-.32
  if(glass){
   if(surface.distanceToPoint(cam.position)<.05||dir.dot(surface.normal)>.75)return
  }else if(cam.position.x>-340&&!facing)return
  const range=Math.min(...surfaces.map(s=>{
   if(glass)return bounds.setFromObject(s).distanceToPoint(cam.position)
   const g=s.geometry
   if(!g.boundingBox)g.computeBoundingBox()
   return g.boundingBox!.distanceToPoint(cam.position)
  }))
  if(range>(glass?93:450))return
  weight.value=1-(glass?T.MathUtils.smoothstep(range,51,93):T.MathUtils.smoothstep(range,265,450))
  if(now-time<(glass?60:115)&&evening===dusk&&before.distanceToSquared(cam.position)<(glass?.025:3)&&aim.dot(dir)>(glass?.9997:.996))return
  before.copy(cam.position);aim.copy(dir);time=now;evening=dusk
  p.copy(cam.position).addScaledVector(surface.normal,-2*surface.distanceToPoint(cam.position))
  view.position.copy(p)
  dir.reflect(surface.normal)
  up.set(0,1,0).applyQuaternion(cam.quaternion).reflect(surface.normal)
  view.up.copy(up);view.lookAt(dir.add(p))
  view.far=cam.far;view.near=cam.near
  view.updateMatrixWorld();view.projectionMatrix.copy(cam.projectionMatrix)
  const m=view.projectionMatrix.elements
  m[0]*=.86;m[5]*=.86
  matrix.multiplyMatrices(view.projectionMatrix,view.matrixWorldInverse)
  plane.copy(surface).applyMatrix4(view.matrixWorldInverse)
  v.set(plane.normal.x,plane.normal.y,plane.normal.z,plane.constant)
  q.set(Math.sign(v.x)/m[0],Math.sign(v.y)/m[5],-1,(1+m[10])/m[14])
  v.multiplyScalar(2/v.dot(q))
  m[2]=v.x;m[6]=v.y;m[10]=v.z+1;m[14]=v.w
  view.projectionMatrixInverse.copy(view.projectionMatrix).invert()
  const auto=r.shadowMap.autoUpdate,prev=r.getRenderTarget()
  r.shadowMap.autoUpdate=false
  for(const s of surfaces)s.visible=false
  try{r.setRenderTarget(target);r.render(scene,view)}
  finally{r.setRenderTarget(prev);r.shadowMap.autoUpdate=auto;for(const s of surfaces)s.visible=true}
 }
 return {uniforms,update,surfaces}
}
