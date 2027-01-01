import * as T from 'three'

// Material detail belongs to the renderer. It is never exported as a building observation.
function generator(seed:number){
 return ()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
}
function mineral(){
 const n=512,rng=generator(712),channels=new Uint8Array(n*n*4)
 const field=(nx:number,ny:number)=>{
  const values=Float32Array.from({length:nx*ny},rng)
  return (x:number,y:number)=>{
   const u=x*nx/n,v=y*ny/n,i=u|0,j=v|0
   const a=(i+1)%nx,b=(j+1)%ny
   return ((values[i+j*nx]*(1-u+i)+values[a+j*nx]*(u-i))*(1-v+j)
         +(values[i+b*nx]*(1-u+i)+values[a+b*nx]*(u-i))*(v-j))
  }
 }
 const stone=[field(4,4),field(11,11),field(44,44),field(177,177)]
 const drip=[field(16,2),field(57,4),field(265,13)]
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
  const j=(x+y*n)*4
  channels[j]=(stone[0](x,y)*.27+stone[1](x,y)*.24+stone[2](x,y)*.19+stone[3](x,y)*.15+rng()*.15)*255
  channels[j+1]=(drip[0](x,y)*.34+drip[1](x,y)*.39+drip[2](x,y)*.27)*255
  channels[j+2]=rng()*255
  channels[j+3]=rng()*255
 }
 const texture=new T.DataTexture(channels,n,n)
 texture.wrapS=texture.wrapT=T.RepeatWrapping
 texture.generateMipmaps=true;texture.magFilter=T.LinearFilter;texture.minFilter=T.LinearMipMapLinearFilter
 texture.anisotropy=4;texture.needsUpdate=true
 return texture
}

// Stylised back planes, visible only through a window. All fabric, light and shutter
// choices are stable for a given wall, floor and opening and do not move with the eye.
function rooms(){
 const canvas=document.createElement('canvas')
 canvas.width=canvas.height=1024
 const c=canvas.getContext('2d')!,r=generator(524311)
 function rect(x:number,y:number,w:number,h:number,color:string){
  c.fillStyle=color;c.fillRect(x,y,w,h)
 }
 for(let i=0;i<64;i++){
  c.save();c.translate((i%8)*128,(i>>3)*128)
  c.beginPath();c.rect(0,0,128,128);c.clip()
  const lx=28+r()*72,ly=8+r()*27
  rect(0,0,128,128,['#afaa9c','#99917a','#959289','#827e6e','#aca9a0','#948e80','#6e7173'][Math.floor(r()*7)])
  const fall=c.createRadialGradient(lx,ly,1,lx,ly,98)
  fall.addColorStop(0,'#fff6d7db');fall.addColorStop(.53,'#fff1cd29');fall.addColorStop(1,'#15161288')
  c.fillStyle=fall;c.fillRect(0,0,128,128)
  rect(0,3,128,1.5,'#eee5ce91');rect(0,120,128,8,'#312f2c');rect(0,117,128,2,'#bfb39faa')
  if(r()<.72){
   const x=20+r()*52,y=32+r()*16,w=19+r()*28,h=20+r()*23
   rect(x+1,y+2,w,h,'#1112124f');rect(x,y,w,h,'#4d473c')
   rect(x+1.8,y+1.5,w-3,h-3,'#d5d2c3')
   rect(x+4,y+4,w-8,h-8,'#788588');rect(x+4,y+h*.59,w-8,h*.41-4,'#374441')
  }
  if(r()<.77){
   const x=r()<.5?92+r()*19:-9+r()*10,w=19+r()*28,y=11+r()*26
   rect(x,y,w,126-y,'#40392e');rect(x+1,y+3,w-2,118-y,'#231f1d')
   for(let j=y+12;j<114;j+=15){
    for(let z=x+2;z<x+w-5;z+=2+r()*4){
     const h=5+r()*7
     rect(z,j-h,2+r()*2,h,['#755450','#78786a','#474941','#6b635d','#8f7a69'][Math.floor(r()*5)])
    }
    rect(x,j,w,1.7,'#877766')
   }
  }
  const bx=r()*74-8,by=80+r()*27
  rect(bx,by,44+r()*26,40,'#27262a');rect(bx,by-1,50,2,'#625a50')
  if(i%3!==1){
   rect(lx-.65,0,1.3,ly,'#2f3028')
   c.fillStyle='#fff6e8';c.beginPath();c.ellipse(lx,ly,7+r()*4,3+r()*2,0,0,Math.PI*2);c.fill()
   rect(lx-3,ly+2,6,1.9,'#fffffb')
  }
  c.restore()
 }
 const t=new T.CanvasTexture(canvas)
 t.colorSpace=T.SRGBColorSpace;t.anisotropy=2
 return t
}

// A low-resolution roof height field prevents the bright HDR sky from reflecting
// through a neighbouring block. Only the close glass pass uses it.
type Piece={ring:[number,number][],holes:[number,number][][],origin:[number,number],height:number}
function reflectedSkyline(buildings:Piece[],ground:(x:number,z:number)=>number){
 const canvas=document.createElement('canvas')
 canvas.width=canvas.height=2048
 const c=canvas.getContext('2d')!,datum=ground(0,0)-50
 c.fillStyle='#000';c.fillRect(0,0,2048,2048)
 // Enclose both banks and all approaches to Volokolamskoye highway.
 c.setTransform(.25,0,0,.25,1024-2000/4,1024+2100/4)
 const blocks=buildings.map(b=>({b,y:ground(...b.origin)+b.height-datum})).sort((p,q)=>p.y-q.y)
 for(const {b,y} of blocks){
   c.beginPath()
   for(const ring of [b.ring,...b.holes]){
     if(!ring.length)continue
     c.moveTo(...ring[0]);for(let j=1;j<ring.length;j++)c.lineTo(...ring[j])
     c.closePath()
   }
   c.fillStyle='rgb('+Math.round(y)+',0,0)';c.fill('evenodd')
 }
 const map=new T.CanvasTexture(canvas)
 map.flipY=false;map.generateMipmaps=false;map.minFilter=T.LinearFilter
 return {roofMask:{value:map},roofDatum:{value:datum}}
}

type Recipe={frame:string,w:number,h:number,brick?:boolean,panel?:boolean}
const params=`
uniform sampler2D fabricAtlas;
uniform sampler2D mineralMap;
uniform sampler2D roofMask;
uniform float roofDatum;
uniform vec4 opening;
uniform vec4 finish;
uniform vec3 furniture;

uniform float afterSunset;
uniform float simplified;
varying vec3 wallPoint;
varying vec3 wallNormal;
varying vec4 facade;
vec3 facadeHash(vec3 p){
 p=fract(p*vec3(.0973,.1099,.1123));
 p+=dot(p,p.yxz+33.33);
 return fract((p.xxy+p.yxx)*p.zyx);
}
float reveal(vec2 co){return min(min(co.x,co.y),min(1.-co.x,1.-co.y));}
`

// Tall UV strips have exactly four storeys per repeat. Only grazing rays
// entering the opening can hit the deep reveal. Actual lower-floor recesses
// have zero optical offset to avoid applying the same parallax twice.
const pattern=`
 vec2 unitUV=vMapUv*4.;
 vec2 moduleUV=fract(unitUV);
 vec3 noiseKey=vec3(floor(unitUV),floor(facade.z+.5));
 vec3 rnd=facadeHash(noiseKey);
 vec2 clearSize=opening.xy;
 vec2 framePos=(moduleUV-vec2(.5,69./128.))/clearSize+.5;
 vec2 metricSize=max(facade.xy*clearSize,vec2(.35));
 vec3 worldN=normalize(wallNormal);
 vec3 along=vec3(-worldN.z,0.,worldN.x);
 vec3 incident=wallPoint-cameraPosition;
 float rangeM=max(.001,length(incident));
 vec3 lineOfSight=incident/rangeM;
 float facing=max(.025,dot(-lineOfSight,worldN));
 vec2 slope=vec2(dot(lineOfSight,along),lineOfSight.y)/facing;
 vec2 insidePos=framePos+slope*facade.w/metricSize;
 vec2 texOffset=.25*(insidePos-framePos)*clearSize;
 vec2 scaleD=max(fwidth(unitUV),vec2(.0001));
 float detailLevel=1.-smoothstep(.025,.21,max(scaleD.x,scaleD.y));
 float angleHit=step(.0,reveal(framePos))*detailLevel;
 float recessed=step(0.,reveal(insidePos));
 vec2 uvShift=vMapUv+texOffset*angleHit*recessed;
 vec4 sampledDiffuseColor=textureGrad(map,uvShift,dFdx(vMapUv),dFdy(vMapUv));
 float glass=clamp((1.-sampledDiffuseColor.a)*1.74,0.,1.);
 float jamb=angleHit*(1.-recessed)*step(.01,facade.w);

 vec3 albedo=sampledDiffuseColor.rgb;
 vec2 stoneCoord=vec2(dot(wallPoint,along),wallPoint.y);
 vec4 dirt=texture2D(mineralMap,stoneCoord*.224);
 vec4 dust=texture2D(mineralMap,stoneCoord*.713+vec2(.2,.72));
 float runoff=smoothstep(.41,.89,dirt.g)*(.45+.55*dust.r);
 float sillRange=max(0.,(.539-clearSize.y*.5)-moduleUV.y);
 float edgeBand=1.-smoothstep(.01,.12,abs(abs(moduleUV.x-.5)-clearSize.x*.5));
 float sillWater=step(moduleUV.y,.539-clearSize.y*.5)*edgeBand*exp(-sillRange*7.);
 float spall=step(.958,dust.a)*dirt.r;
 float mineralShade=1.+(dirt.r-.5)*.23+(dust.b-.5)*.115+(dust.r-.5)*.19-(.055+finish.y*.063)*runoff-.19*spall;
 mineralShade-=.48*runoff*sillWater;
 float inWall=1.-step(0.,reveal(framePos));
 vec2 brickUV=stoneCoord*vec2(3.85,12.8);
 brickUV.x+=.5*mod(floor(brickUV.y),2.);
 vec2 bond=fract(brickUV);
 float joint=min(min(bond.x,1.-bond.x)*3.3,min(bond.y,1.-bond.y));
 float masonry=finish.x*inWall*(1.-smoothstep(.001,.026,max(scaleD.x,scaleD.y)));
 float grain=facadeHash(vec3(floor(brickUV),floor(facade.z+.5))).x;
 float glaze=1.-smoothstep(.005,.069+min(.085,scaleD.y*6.),joint);
 albedo*=1.+masonry*((grain-.5)*.31-.09*exp(-joint*9.));
 albedo=mix(albedo,vec3(.41,.385,.34),glaze*masonry*.39);
 albedo*=mix(1.,mineralShade,inWall);
 if(jamb>.005){
   glass=0.;
   float sill=step(insidePos.y,0.);
   float lintel=step(1.,insidePos.y);
   float rolloff=clamp(1.-abs(reveal(insidePos))*.32,.54,1.);
   albedo=mix(albedo,mix(vec3(.15,.129,.104),vec3(.45,.424,.39),sill)*rolloff*(1.-.44*lintel),jamb);
 }
 diffuseColor.rgb*=albedo;
`

const finish=`
 if(glass>.01){
   vec3 roomNoise=facadeHash(noiseKey+vec3(17.,151.,33.));
   float occupancy=smoothstep(.49,.534,rnd.x)*afterSunset;
   vec3 tungsten=mix(vec3(1.,.38,.117),vec3(1.,.72,.47),rnd.z);
   tungsten=mix(tungsten,vec3(.71,.831,1.),smoothstep(.83,.94,roomNoise.z)*.92);
   float source=(.77+1.41*roomNoise.x)*occupancy;
   float revealAO=mix(1.,.61+.39*smoothstep(.0,.084,reveal(insidePos)),detailLevel);
   vec3 reflected=inverseTransformDirection(reflect(normalize(-vViewPosition),normal),viewMatrix);
   float rise=smoothstep(-.14,.32,reflected.y);
   float sheen=pow(1.-min(1.,facing),3.);
   vec3 sky=mix(vec3(.020,.039,.036),mix(vec3(.59,.78,.94),vec3(.11,.29,.64),clamp(reflected.y,0.,1.)),rise);
   vec3 environment=sky*(.079+.133*sheen)*mix(1.,.18,afterSunset);
   // Three's reflection prefilter samples the project's local HDR environment.
   vec3 spec=totalSpecular;
   vec3 exterior=(environment+spec*1.31)*mix(.43,1.53,rnd.y);
   float dim=mix(.41,1.1,roomNoise.y);
   vec3 depthColor=vec3(.058,.057,.052)*dim*(1.-.92*afterSunset)+source*tungsten*.39;
   if(detailLevel>.025 && rangeM<185. && simplified<.5){
    if(rangeM<87. && reflected.y>-.18){
     float masked=0.;
     for(int i=0;i<11;i++){
      float k=float(i);
      vec3 ray=wallPoint+reflected*(5.+k*(2.5+.64*k));
      float roof=textureLod(roofMask,(ray.xz-vec2(2000.,-2100.))/8192.+.5,0.).r*255.+roofDatum;
      masked=max(masked,smoothstep(-2.2,2.2,roof-ray.y));
     }
     vec2 rim=abs(wallPoint.xz+vec2(0.,750.));
     float occluded=masked*(1.-smoothstep(75.,87.,rangeM))*(1.-smoothstep(1850.,1960.,max(rim.x,rim.y)));
     exterior*=mix(vec3(1.),vec3(.39,.341,.272),occluded);
    }
    vec2 insideXY=(insidePos-.5)*metricSize;
    vec2 boxSize=vec2(max(metricSize.x*.63,facade.x*.55),facade.y*.495);
    vec2 boxXY=insideXY+vec2(0.,facade.y*.04);
    vec2 signRay=sign(slope+vec2(.000001));
    vec2 toWall=(boxSize-signRay*boxXY)/max(abs(slope),vec2(.00001));
    float span=2.6+2.0*rnd.y;
    float z=min(min(toWall.x,toWall.y),span);
    vec2 hit=boxXY+slope*z;
    vec2 wallUV=clamp(hit/boxSize*.5+.5,.0,1.);
    float hitX=1.-step(.001,abs(z-toWall.x));
    float hitY=1.-step(.001,abs(z-toWall.y));
    vec2 coord=wallUV;
    coord.x=mix(coord.x,z/span,hitX);
    coord.y=mix(coord.y,z/span,hitY);
    float border=smoothstep(.0,.21,reveal(coord));
    vec2 tile=vec2(floor(8.*roomNoise.y),floor(8.*rnd.x));
    vec2 atlasUV=(tile+.025+coord*.95)*.125;
    vec3 rear=textureLod(fabricAtlas,atlasUV,clamp(log2(max(.001,rangeM)*.026),0.,3.75)).rgb;
    float top=step(.5,wallUV.y)*hitY;
    float bottom=(1.-step(.5,wallUV.y))*hitY;
    rear=mix(rear,vec3(.31,.278,.247)*(.57+.6*coord.y),hitX);
    rear=mix(rear,vec3(.48,.448,.39)+vec3(.3)*exp(-length(coord-vec2(.5,.62))*3.),top);
    rear=mix(rear,vec3(.084,.057,.032),bottom);
    float star=1.-smoothstep(.015,.049,length((coord-vec2(.5,.61))*vec2(1.,1.34)));
    rear+=top*star*occupancy*1.7;
    float ambient=.085+.29*roomNoise.x;
    vec3 lit=(vec3(.895,.949,1.)*ambient*(1.-.938*afterSunset)+source*tungsten)*rear;
    lit*=.55+.45*border;
    // Curtains and blinds sit in front of the rear plane. Their silhouette
    // changes with eye position and remains continuous across mullions.
    vec2 nearUV=insidePos+slope*vec2(.14,.14)/metricSize;
    float leftEdge=roomNoise.x*.38-.075+.029*sin(nearUV.y*4.+rnd.x*17.);
    float rightEdge=1.05-rnd.y*.32-.028*cos(nearUV.y*4.);
    float drape=(1.-smoothstep(leftEdge-.009,leftEdge+.006,nearUV.x)+smoothstep(rightEdge-.006,rightEdge+.009,nearUV.x))*step(.18,rnd.z)*furniture.y;
    float folds=.84+.125*sin(nearUV.x*metricSize.x*51.+.45*sin(nearUV.y*4.))+.091*sin(nearUV.x*metricSize.x*95.);
    vec3 textile=mix(vec3(.74,.73,.7),vec3(.48,.34,.245),roomNoise.z)*folds;
    lit=mix(lit,textile*(vec3(.31)*dim*(1.-.92*afterSunset)+source*tungsten*.87),clamp(drape*.88,0.,1.));
    float closed=step(.62,roomNoise.y);
    float mask=closed*smoothstep(.07+rnd.y*.84,.09+rnd.y*.84,nearUV.y);
    float slats=.7+.13*sin(nearUV.y*metricSize.y*155.)*(1.-smoothstep(.008,.02,scaleD.y));
    vec3 blind=mix(vec3(.75,.715,.657),vec3(.53,.57,.61),roomNoise.x)*slats;
    lit=mix(lit,blind*(.31*(1.-.89*afterSunset)+source*tungsten*.68),mask*.91);
    depthColor=mix(depthColor,lit,detailLevel*(1.-smoothstep(125.,185.,rangeM)));
   }
   vec3 result=exterior+depthColor*(1.-.61*sheen);
   result*=revealAO*(.96+.1*dirt.r);
   outgoingLight=mix(outgoingLight,result,glass);
 }
`

export function facadeMaterials(buildings:Piece[],ground:(x:number,z:number)=>number){
 const mineralMap={value:mineral()},fabricAtlas={value:rooms()},afterSunset={value:0},simplified={value:0}
 const shared={mineralMap,fabricAtlas,afterSunset,simplified,...reflectedSkyline(buildings,ground)}
 function surface(s:Recipe,name:string,map:T.Texture){
  const mat=new T.MeshStandardMaterial({map,vertexColors:true,roughness:.81})
  const office=['glass','clinic','school','hospital','campus'].includes(name)
  mat.onBeforeCompile=shader=>{
   Object.assign(shader.uniforms,shared,{
    opening:{value:new T.Vector4(s.w,s.h,0,0)},
    finish:{value:new T.Vector4(+!!s.brick,+!!s.panel,0,0)},
    furniture:{value:new T.Vector3(0,office?.08:1,0)},

   })
   shader.vertexShader='attribute vec4 moduleData; varying vec3 wallPoint; varying vec3 wallNormal; varying vec4 facade;\n'+shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
    wallPoint=position; wallNormal=normal; facade=moduleData;`)
   shader.fragmentShader=params+shader.fragmentShader.replace('#include <map_fragment>',pattern)
   .replace('#include <color_fragment>',`
     diffuseColor.rgb *= mix(vec3(1.),vColor.rgb,inWall*(1.-jamb));
    `)
   .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
      roughnessFactor=mix(.84,.127+.063*rnd.y,glass);`)
   .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
     vec3 tView=mat3(viewMatrix)*along;
     vec3 upView=mat3(viewMatrix)*vec3(0,1,0);
     vec2 fine=(dust.ba-.5)*.13*inWall;
     vec2 seam=vec2(sin(6.283*bond.x),sin(6.283*bond.y))*.24*masonry*exp(-joint*5.);
     vec2 warp=(rnd.yz-.5)*.024+sin(insidePos*6.283)*.004;
     vec2 slopeN=mix(fine+seam,warp,glass);
     normal=normalize(normal+tView*slopeN.x+upView*slopeN.y);`)
   .replace('#include <opaque_fragment>',finish+'\n#include <opaque_fragment>')
  }
  return mat
 }
 const base=new T.MeshStandardMaterial({color:0xffffff,vertexColors:true,roughness:.91})
 base.onBeforeCompile=shader=>{
  shader.uniforms.mineralMap=mineralMap
  shader.vertexShader='varying vec3 plinthPoint; varying vec3 plinthNormal; varying float heightAlongBase;\n'+shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
   plinthPoint=position;plinthNormal=normal;heightAlongBase=uv.y;`)
  shader.fragmentShader='uniform sampler2D mineralMap; varying vec3 plinthPoint; varying vec3 plinthNormal; varying float heightAlongBase;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    vec2 side=vec2(-plinthNormal.z,plinthNormal.x);
    vec2 meters=vec2(dot(plinthPoint.xz,side),plinthPoint.y);
    vec4 grain=texture2D(mineralMap,meters*.33);
    vec4 run=texture2D(mineralMap,meters*.91);
    vec2 block=fract(meters/vec2(1.42,.59));
    vec2 grad=max(fwidth(meters),vec2(.0001));
    float panelCut=1.-smoothstep(.003,.012+grad.x*1.3,min(block.x,1.-block.x)*1.42);
    panelCut=max(panelCut,1.-smoothstep(.002,.008+grad.y,min(block.y,1.-block.y)*.59));
    float capillary=1.-smoothstep(.0,.64,heightAlongBase+grain.r*.23-.105);
    float dirtLevel=.52*grain.r+.33*run.r+.15*grain.g;
    float grime=smoothstep(.45,.7,dirtLevel);
    diffuseColor.rgb*=1.+(grain.r-.5)*.44+(run.b-.5)*.17-.23*grime-.28*capillary-.29*panelCut*(1.-smoothstep(.01,.085,grad.y));
    diffuseColor.rgb*=mix(vec3(1.),vec3(.87,.905,.78),grime*capillary);`)
 }
 return {surface,base,update(fast:boolean,evening:boolean){afterSunset.value=+evening;simplified.value=+fast}}
}
