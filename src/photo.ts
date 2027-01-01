import * as T from 'three'
import {FullScreenQuad} from 'three/addons/postprocessing/Pass.js'

// One multisampled linear scene. Reduce bright areas in four steps and use
// depth for contact contrast. Resolve and encode the display exactly once.
const vert=`
 varying vec2 coord;
 void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}
`
const down=`
 uniform sampler2D frame;
 uniform vec2 pixel;
 uniform float threshold;
 varying vec2 coord;
 vec3 tap(vec2 p){
   vec3 a=texture2D(frame,coord+pixel*p).rgb;
   float m=max(max(a.r,a.g),a.b);
   return threshold==0.?a:min(a,vec3(14.))*smoothstep(threshold*.71,threshold*1.65,m);
 }
 void main(){
   vec3 c=tap(vec2(0.))*4.;
   c+=tap(vec2(1.,1.))+tap(vec2(-1.,1.))+tap(vec2(-1.,-1.))+tap(vec2(1.,-1.));
   c+=2.*(tap(vec2(1.34,0.))+tap(vec2(-1.34,0.))+tap(vec2(0.,1.34))+tap(vec2(0.,-1.34)));
   gl_FragColor=vec4(c*.0625,1.);
 }`
const obscurance=`
 varying vec2 coord;
 uniform sampler2D zTex;
 uniform vec2 uvScale;
 uniform vec2 clipRange;
 uniform float h;
 float distAt(vec2 p){float d=textureLod(zTex,p,0.).x;return clipRange.x/(1.-d*(1.-clipRange.x/clipRange.y));}
 vec3 atPix(vec2 uv){return vec3((uv-.5)*uvScale,-1.)*distAt(uv);}
 void main(){
   vec3 pos=atPix(coord);
   float z=-pos.z;
   if(z>165.){gl_FragColor=vec4(1.,z,0.,1.);return;}
   vec2 texel=1./(h*uvScale);
   vec3 l=pos-atPix(coord-vec2(texel.x,0.));
   vec3 r=atPix(coord+vec2(texel.x,0.))-pos;
   vec3 d=pos-atPix(coord-vec2(0.,texel.y));
   vec3 u=atPix(coord+vec2(0.,texel.y))-pos;
   vec3 N=normalize(cross(abs(l.z)<abs(r.z)?l:r,abs(d.z)<abs(u.z)?d:u));
   float rnd=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
   float theta=rnd*6.283;
   vec2 v=vec2(cos(theta),sin(theta));
   float radius=clamp(z*.065,.07,2.65);
   float sum=0.;
   for(int i=0;i<16;i++){
     float k=(float(i)+rnd+.6)*.061;
     vec3 delta=atPix(coord+v*((k*k+.026)*radius/z)/uvScale)-pos;
     float dd=dot(delta,delta)+.000001;
     float nd=max(0.,(dot(delta,N)-radius*.012)*inversesqrt(dd)-.072);
     sum+=nd*max(0.,1.-dd/(radius*radius));
     v=mat2(-.73736887,.67549029,-.67549029,-.73736887)*v;
   }
   float factor=max(.4,1.-sum*.125*(1.-smoothstep(82.,165.,z)));
   gl_FragColor=vec4(factor,z,0.,1.);
 }`
const output=`
 varying vec2 coord;
 uniform sampler2D frame,zTex,ambient,b1,b2,b3,b4;
 uniform vec2 pixel,clipRange;
 uniform float dusk;
 uniform bool lite;
 float ambientAt(vec2 p){
   float z=clipRange.x/(1.-texture2D(zTex,p).r*(1.-clipRange.x/clipRange.y));
   vec2 val=vec2(.003);
   for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
     vec2 sampleAO=textureLod(ambient,p+vec2(float(i),float(j))*pixel*1.95,0.).rg;
     float w=max(.0,1.-abs(sampleAO.g-z)/(.038*z+.008));
     val+=vec2(sampleAO.r,1.)*w*w;
   }
   return val.x/val.y;
 }
 vec3 blur(sampler2D tex,float px){
    vec2 off=pixel*vec2(px,-px);
    return .25*(texture2D(tex,coord+off.xx).rgb+texture2D(tex,coord+off.xy).rgb+
       texture2D(tex,coord+off.yx).rgb+texture2D(tex,coord+off.yy).rgb);
 }
 vec3 film(vec3 rgb){
    vec3 x=max(vec3(0.),rgb);
    vec3 y=x*(1.86*x+.43)/(x*(1.79*x+.76)+.41);
    return clamp(y,vec3(0.),vec3(1.));
 }
 void main(){
   vec3 base=texture2D(frame,coord).rgb;
   vec3 c=base;
   if(!lite){
    float occl=ambientAt(coord);
    c*=occl;
    vec3 halo=blur(b1,1.75)*.19+blur(b2,3.5)*.22+blur(b3,7.)*.25+blur(b4,15.)*.34;
    c+=halo*mix(.062,.32,dusk);
   }
   vec2 lens=coord*2.-1.;
   c*=1.05-.112*dot(lens,lens);
   c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,mix(.87,.95,dusk));
   c*=mix(vec3(.981,.99,1.012),vec3(1.035,1.03,1.04),dusk);
   c=film(c);
   c+=vec3(.0025,.0032,.0044);
   gl_FragColor=vec4(c,1.);
   #include <colorspace_fragment>
   float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;
   gl_FragColor.rgb+=grain*.0085;
 }`
export function photo(r:T.WebGLRenderer,scene:T.Scene,camera:T.PerspectiveCamera){
 const hdr=r.extensions.has('EXT_color_buffer_float')
 if(!hdr)return ()=>r.render(scene,camera)
 const sceneTarget=new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,samples:4,depthTexture:new T.DepthTexture(1,1,T.UnsignedIntType)})
 const mip=()=>new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,depthBuffer:false})
 const pyramid=[mip(),mip(),mip(),mip()],ao=mip()
 const pass=(fragmentShader:string,uniforms:any)=>new T.ShaderMaterial({uniforms,vertexShader:vert,fragmentShader,depthTest:false,depthWrite:false,toneMapped:false})
 const frame={value:sceneTarget.texture},pixel={value:new T.Vector2()},clipRange={value:new T.Vector2()},zTex={value:sceneTarget.depthTexture}
 const screen=pass(output,{frame,pixel,clipRange,zTex,dusk:{value:0},lite:{value:false},ambient:{value:ao.texture},...Object.fromEntries(pyramid.map((m,i)=>['b'+(i+1),{value:m.texture}]))})
 const light=pass(down,{frame:{value:sceneTarget.texture},pixel:{value:new T.Vector2()},threshold:{value:0}})
 const shade=pass(obscurance,{clipRange,zTex,h:{value:0},uvScale:{value:new T.Vector2()}})
 const quad=new FullScreenQuad(screen)
 const size=new T.Vector2()
 const render=(pass:T.ShaderMaterial,target:T.WebGLRenderTarget|null)=>{
   r.setRenderTarget(target);quad.material=pass;quad.render(r)
 }
 r.info.autoReset=false
 addEventListener('pagehide',e=>{
  if(e.persisted)return
  for(const item of [quad,sceneTarget,ao,screen,light,shade,...pyramid])item.dispose()
 },{once:true})
 return (evening=false,quick=false)=>{
   r.info.reset()
   const {x,y}=r.getDrawingBufferSize(size)
   if(x!==sceneTarget.width||y!==sceneTarget.height){
    sceneTarget.setSize(x,y)
    ao.setSize(Math.ceil(x/2),Math.ceil(y/2))
    pyramid.forEach((m,i)=>m.setSize(Math.ceil(x/2**(i+1)),Math.ceil(y/2**(i+1))))
    pixel.value.set(1/x,1/y)
   }
   r.setRenderTarget(sceneTarget)
   r.render(scene,camera)
   clipRange.value.set(camera.near,camera.far)
   if(!quick){
    let prev=sceneTarget
    for(const m of pyramid){
     light.uniforms.pixel.value.set(1/prev.width,1/prev.height)
     light.uniforms.threshold.value=prev===sceneTarget?(evening?.72:1.46):0
     light.uniforms.frame.value=prev.texture
     render(light,m)
     prev=m
    }
    const s=2*Math.tan(camera.fov*Math.PI/360)
    shade.uniforms.uvScale.value.set(s*camera.aspect,s);shade.uniforms.h.value=y/s
    render(shade,ao)
   }
   screen.uniforms.lite.value=quick
   screen.uniforms.dusk.value=Number(evening)
   render(screen,null)
 }
}
