import {parkedModel} from '../src/parked.ts'
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js'
import * as T from 'three'
import {writeFileSync} from 'node:fs'
globalThis.FileReader=class{
 async readAsArrayBuffer(blob){this.result=await blob.arrayBuffer();this.onloadend?.({target:this})}
 async readAsDataURL(blob){this.result='data:'+blob.type+';base64,'+Buffer.from(await blob.arrayBuffer()).toString('base64');this.onloadend?.({target:this})}
}
const scene=new T.Scene()
for(const [i,g] of parkedModel().entries()){
 const mesh=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true}))
 mesh.name=i?'trim':'body'
 scene.add(mesh)
}
const glb=await new GLTFExporter().parseAsync(scene,{binary:true})
writeFileSync('public/data/sedan.glb',Buffer.from(glb))
