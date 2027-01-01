import * as T from 'three'
import {HDRLoader} from 'three/addons/loaders/HDRLoader.js'

// The sky dome, reflections, river and daylight share the same azimuth.
// A soft ground hemisphere keeps the sky plate out of the lower reflections.
export async function daylight(){
 const load=async (name:string,dusk:boolean)=>{
  const sky=await new HDRLoader().loadAsync('./textures/'+name+'.hdr')
  sky.wrapS=T.RepeatWrapping
  const {data,width:w,height:h}=sky.image as unknown as {data:Uint16Array,width:number,height:number}
  const n=512,a=new Float32Array(n*n/2*4)
  const rot=(dusk?.61279:.59473)-.5-.371
  const gain=dusk?[.215,.255,.43]:[1.68,1.65,1.6]
  for(let j=0;j<n/2;j++)for(let i=0;i<n;i++){
   const k=(i+j*n)*4,u=Math.floor(((i/n+rot+1)%1)*w),v=Math.min(h-1,Math.floor(2*j*h/n))
   const e=T.MathUtils.smoothstep(j/n,.238,.31)
   for(let c=0;c<3;c++){
    let rgb=0
    for(let dy=0;dy<4;dy++)for(let dx=0;dx<4;dx++)rgb+=Math.min(9,T.DataUtils.fromHalfFloat(data[((Math.min(h-1,v+dy)*w+(u+dx)%w)*4)+c]))
    const ground=dusk?[.034,.03,.025]:[.142,.131,.112]
    a[k+c]=T.MathUtils.lerp(Math.min(dusk?1.2:4,rgb*gain[c]/16),ground[c],e)
   }
   a[k+3]=1
  }
  const envMap=new T.DataTexture(a,n,n/2,T.RGBAFormat,T.FloatType)
  envMap.flipY=true;envMap.mapping=T.EquirectangularReflectionMapping;envMap.colorSpace=T.LinearSRGBColorSpace
  envMap.minFilter=envMap.magFilter=T.LinearFilter;envMap.needsUpdate=true
  return {sky,envMap,rot,gain:new T.Vector3(...gain)}
 }
 return await Promise.all([load('kloofendal_48d_partly_cloudy_puresky',false),load('kloppenheim_06_puresky',true)])
}
export const skyLight=`
 uniform sampler2D horizon;
 uniform vec3 tint;
 uniform float rotationUV,twilight;
 vec3 atmosphere(vec3 dir){
    vec2 st=vec2(atan(dir.z,dir.x)*.159154943+.5+rotationUV,asin(clamp(dir.y,-1.,1.))*.318309886+.5);
    vec3 rad=texture2D(horizon,vec2(st.x,max(.5,st.y))).rgb*tint;
    if(twilight>.5){
      float y=max(.0,dir.y);
      rad=mix(rad, min(rad,vec3(.265,.358,.55))*.66,.5+smoothstep(.02,.28,y)*.45);
      rad+=vec3(.016,.032,.06)+vec3(.025,.018,.009)*exp(-15.*y);
    }else rad=min(rad,vec3(18.));
    return mix(mix(vec3(.53,.635,.75),vec3(.138,.149,.201),twilight),rad,smoothstep(-.014,.074,dir.y));
 }`
