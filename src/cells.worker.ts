// Standalone Vite module worker. No DOM resources and no allocation per pixel.
type Primitive=[string,number,number,number,number,number,number]
const size=128,px=512,factor=px/size
let ignore=new Set<string>(),extras:Primitive[]=[]
const load=async (url:string)=>{
 const r=await fetch(new URL('../'+url,self.location.href))
 if(!r.ok)throw Error('Missing shading layer '+url)
 return r.json()
}
const index=load('./data/cells/index.json')
function bake(i:number,j:number,records:Primitive[]){
 const bytes=new Uint8Array(px*px)
 function stamp(p:Primitive){
  let [,ax,az,bx,bz,r,e]=p
  ax=(ax-i*size)*factor;az=(az-j*size)*factor
  bx=(bx-i*size)*factor;bz=(bz-j*size)*factor;r*=factor
  const x0=Math.max(0,Math.floor(Math.min(ax,bx)-r)),z0=Math.max(0,Math.floor(Math.min(az,bz)-r))
  const x1=Math.min(px,Math.ceil(Math.max(ax,bx)+r)),z1=Math.min(px,Math.ceil(Math.max(az,bz)+r))
  const dx=bx-ax,dz=bz-az,den=1/(dx*dx+dz*dz||1),rr=r*r
  for(let z=z0;z<z1;z++)for(let x=x0;x<x1;x++){
   const a=x+.5-ax,b=z+.5-az,t=Math.max(0,Math.min(1,(a*dx+b*dz)*den))
   const u=a-t*dx,v=b-t*dz,d=u*u+v*v
   if(d>=rr)continue
   const fade=1-Math.sqrt(d/rr),k=z*px+x
   bytes[k]=Math.max(bytes[k],Math.round(255*e*fade*fade))
  }
 }
 for(const p of records)if(!ignore.has(p[0]))stamp(p)
 for(const p of extras)stamp(p)
 return bytes
}
self.onmessage=async e=>{
 if(e.data.kind==='edits'){ignore=new Set(e.data.ids);extras=e.data.extra;return}
 const {key,i,j}=e.data
 try{
  const meta=await index,entry=meta.cells[key]
  const records=entry?await load('./data/cells/'+key+'.json?v='+entry[0]):[]
  const bytes=bake(i,j,records)
  self.postMessage({key,bytes},{transfer:[bytes.buffer]})
 }catch(error){self.postMessage({key,error:String(error)})}
}
export {}
