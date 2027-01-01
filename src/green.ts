import * as T from 'three'
import {treeForm} from './tree-form.ts'
import {treeBark,treeLeaves,treeRandom} from './tree-material.ts'

type Tree={id:string,p:[number,number],radius:number,height:number,crown:number,estimated:boolean}

function varyRadius(material:T.Material){
  // Scale the cross sections separately from branch lengths. A narrow crown
  // does not imply a slender trunk. Use the same surface for its shadow.
  material.onBeforeCompile=shader=>{
    shader.vertexShader='attribute vec3 radial;\nattribute float trunkScale;\n'+
      shader.vertexShader.replace('#include <begin_vertex>',
        'vec3 transformed=position+radial*(trunkScale-1.0);')
  }
}

export function buildGreen(scene:T.Scene,data:{trees:Tree[]},ground:(x:number,z:number)=>number){
  const bark=treeBark(),leaves=treeLeaves()
  const depth=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking})
  varyRadius(bark);varyRadius(depth)
  const basis=new T.Object3D()
  const forms=8
  const plants=(data.trees||[]).map(t=>{
    const [x,z]=t.p
    let seed=1317
    for(const ch of t.id)seed=Math.imul(seed^ch.charCodeAt(0),16777619)
    const rand=treeRandom(seed)
    const s=t.crown/4.3
    basis.position.set(x,ground(x,z),z)
    basis.rotation.y=rand()*Math.PI*2
    basis.scale.set(s,t.height/14,s)
    basis.updateMatrix()
    const green=.77+.31*rand()
    const tint=new T.Color().setRGB(.62+.5*rand(),1,.65+.48*rand()).multiplyScalar(green)
    const trunk=new T.Color().setRGB(1,.97,.91).multiplyScalar(.86+.57*rand())
    return {x,z,form:Math.floor(rand()*forms),matrix:basis.matrix.clone(),tint,trunk,scale:t.radius/(.21*s)}
  })
  const forest=Array.from({length:forms},(_,form)=>{
    const count=plants.filter(t=>t.form===form).length
    return treeForm(form).map(({wood,green},tier)=>{
      const scale=new T.InstancedBufferAttribute(new Float32Array(count),1).setUsage(T.DynamicDrawUsage)
      wood.setAttribute('trunkScale',scale)
      const trunk=new T.InstancedMesh(wood,bark,count),crown=new T.InstancedMesh(green,leaves,count)
      trunk.customDepthMaterial=depth
      trunk.name='Tree branches '+form+'/'+tier
      crown.name='Tree leaves '+form+'/'+tier
      for(const mesh of [trunk,crown]){
        mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
        mesh.castShadow=tier!==2
        mesh.receiveShadow=true
        // Instances share a batch across the district and migrate between
        // batches. Never cull against a previous frame's bounding sphere.
        mesh.frustumCulled=false
        mesh.count=0
        scene.add(mesh)
      }
      return {trunk,crown,scale,tier}
    })
  })
  const groups=forest.flat()
  let lastX=Infinity,lastZ=Infinity,lastFast=false,lastRange=0
  return (x:number,z:number,fast:boolean)=>{
    const reach=(fast?1320:1810)*(scene.fog instanceof T.FogExp2?Math.max(1,.00135/scene.fog.density):1)
    if(Math.abs(reach-lastRange)<15&&lastFast===fast&&(x-lastX)**2+(z-lastZ)**2<9)return
    lastRange=reach;lastX=x;lastZ=z;lastFast=fast
    for(const g of groups)g.trunk.count=g.crown.count=0
    const near=fast?32:72,mid=fast?109:208
    for(const t of plants){
      const d2=(t.x-x)**2+(t.z-z)**2
      if(d2>reach**2)continue
      const {trunk,crown,scale}=forest[t.form][d2<near*near?0:d2<mid*mid?1:2]
      const i=trunk.count++
      crown.count++
      trunk.setMatrixAt(i,t.matrix);trunk.setColorAt(i,t.trunk)
      crown.setMatrixAt(i,t.matrix);crown.setColorAt(i,t.tint)
      scale.setX(i,t.scale)
    }
    for(const g of groups){
      g.scale.needsUpdate=true
      for(const mesh of [g.trunk,g.crown]){
        mesh.visible=mesh.count>0
        mesh.castShadow=g.tier===0||(!fast&&g.tier===1)
        mesh.instanceMatrix.needsUpdate=true
        if(mesh.instanceColor)mesh.instanceColor.needsUpdate=true
      }
    }
  }
}
