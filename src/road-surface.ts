import * as T from 'three'

// Material microstructure only. The pattern is not an inventory of repairs.
// Existing local CC0 aggregate and tangent-space normals by Rob Tuytel,
// https://polyhaven.com/a/asphalt_02. Both use the same metric UV scale.
function aggregateMap(normal:boolean) {
 const t=new T.TextureLoader().load('./textures/asphalt_02-'+(normal?'nor_gl':'Diffuse')+'.jpg')
 t.wrapS=t.wrapT=T.RepeatWrapping
 t.repeat.setScalar(2.5)
 t.anisotropy=12
 return t
}

function roadNoise(){
 const n=256,pixels=new Uint8Array(n*n*4)
 let seed=230118
 const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 // Seamless, independently seeded scales in four channels. Larger channels
 // survive mip filtering to keep the broad patches visible from the car.
 for(const [channel,grid] of [8,32,94,256].entries()){
  const a=Float32Array.from({length:grid*grid},random)
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
   const u=x*grid/n,v=y*grid/n,i=u|0,j=v|0
   const r=u-i,s=v-j,fx=r*r*(3-2*r),fy=s*s*(3-2*s)
   const at=(i:number,j:number)=>a[(j%grid)*grid+i%grid]
   pixels[(y*n+x)*4+channel]=255*((at(i,j)*(1-fx)+at(i+1,j)*fx)*(1-fy)+(at(i,j+1)*(1-fx)+at(i+1,j+1)*fx)*fy)
  }
 }
 const tex=new T.DataTexture(pixels,n,n)
 tex.wrapS=tex.wrapT=T.RepeatWrapping
 tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipMapLinearFilter
 tex.generateMipmaps=true;tex.anisotropy=4;tex.needsUpdate=true
 return tex
}

function cracks(){
 const cv=document.createElement('canvas');cv.width=cv.height=1536
 const c=cv.getContext('2d')!
 c.fillStyle='black';c.fillRect(0,0,1536,1536)
 let seed=4512
 const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 function crack(x:number,y:number,angle:number,steps:number,depth:number){
  const pts=[[x,y]]
  for(let k=0;k<steps;k++){
   const l=1+random()*5
   angle+=(random()-.5)*.49
   x+=Math.cos(angle)*l+(random()-.5)*3
   y+=Math.sin(angle)*l+(random()-.5)*3
   pts.push([x,y])
   if(depth>0&&random()<.041)crack(x,y,angle+(random()>.5?1:-1)*(.42+random()),Math.round(steps*(.14+.19*random())),depth-1)
  }
  c.beginPath()
  for(const xOffset of [-1536,0,1536])for(const yOffset of [-1536,0,1536]){
   c.moveTo(pts[0][0]+xOffset,pts[0][1]+yOffset)
   for(const [x,y] of pts)c.lineTo(x+xOffset,y+yOffset)
  }
  c.lineWidth=2.2+depth*1.4;c.strokeStyle='rgba(255,255,255,.18)';c.stroke()
  c.lineWidth=.42+depth*.53;c.strokeStyle='rgba(255,255,255,.92)';c.stroke()
 }
 for(let i=0;i<21;i++)crack(random()*1536,random()*1536,random()*Math.PI*2,Math.round(44+65*random()),random()>.38?2:1)
 const tex=new T.CanvasTexture(cv)
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.anisotropy=8
 return tex
}

const declarations=`
uniform sampler2D roadNoiseMap;
uniform sampler2D roadSplitMap;
uniform float roadNight;
uniform float roadEconomy;
varying vec4 vRoadLayer;
varying vec3 vRoadWorld;
float roadRandom(vec2 p){
 vec3 q=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
 q+=dot(q,q.yzx+33.33);
 return fract((q.x+q.y)*q.z);
}
float roadLine(float distanceToCenter,float halfWidth,float footprint){
 float w=max(.0005,footprint*.58);
 return (1.-smoothstep(halfWidth-w,halfWidth+w,distanceToCenter))*min(1.,halfWidth/w);
}
`

const features=`
 // Surface ID: 0 civil hardware, 1 carriageway, 2 paint, 3 pavers,
 // 4 bituminous walk, 5 unsealed path, 6 kerbstone, 7 parking, 8 slabs.
 int roadKind=int(vRoadLayer.w+.5);
 vec2 rp=vRoadLayer.xy;
 vec2 worldUV=vRoadWorld.xz;
 float roadEdge=vRoadLayer.z-abs(rp.x);
 float metrePixel=max(.0004,max(length(dFdx(worldUV)),length(dFdy(worldUV))));
 vec2 lanePixel=max(vec2(.0004),fwidth(rp));
 vec4 broad=texture2D(roadNoiseMap,worldUV*.022);
 vec4 grain=texture2D(roadNoiseMap,worldUV*.291);
 vec4 dust=texture2D(roadNoiseMap,worldUV*1.27);
 float cloud=.37*broad.x+.28*broad.y+.20*broad.z+.15*grain.x;
 float fineNoise=grain.b*.45+dust.g*.32+grain.a*.23-.5;
 float speckle=(dust.a-.5)*.72+fineNoise;
 float closeRoad=1.-smoothstep(.045,.245,metrePixel);
 float asphaltSplit=texture2D(roadSplitMap,worldUV*.042+vec2(.136,.721)).r;
 vec3 roadGrain=texture2D(map,vMapUv).rgb;
 float roadBump=0.,roadN=.28,roadRough=.88;
 float damp=roadNight*smoothstep(.28,.75,cloud+fineNoise*.08);
 vec3 roadColor=vec3(1.);
 if(roadKind==1||roadKind==4||roadKind==7){
   // Composite the original aggregate at incongruent scales, keeping the
   // tangent-space normal map aligned to the primary texture.
   vec3 gravel=texture2D(map,mat2(.396,-.379,.379,.396)*vMapUv+vec2(.7,.3)).rgb;
   vec3 aggregate=mix(roadGrain,gravel,.19+.29*broad.r);
   float micro=clamp(.78+dot(aggregate,vec3(.2,.6,.2))*.53,.76,1.16);
   roadColor=aggregate*1.62*(.82+.36*cloud+.24*fineNoise);
   roadColor*=mix(vec3(1.03,.99,.934),vec3(.965,1.004,1.067),broad.g);
   float tramline=0.;
   if(roadKind==1){
    float w=2.*vRoadLayer.z;
    float lanes=max(1.,floor(w/3.35+.48));
    float lateral=abs(fract((rp.x+vRoadLayer.z+.09*(broad.g-.5))*lanes/w)-.5)*w/lanes;
    tramline=1.-smoothstep(.055,.49,abs(lateral-.758));
    tramline*=.28+.72*broad.z;
    roadColor*=1.-.205*tramline;
    // Bitumen infill, feathered cut edges and an intermittent sealed joint.
    vec2 patchScale=vec2(3.25,9.1);
    vec2 patchCell=floor((rp+vec2(2.18,4.7))/patchScale);
    vec2 localPoint=(fract((rp+vec2(2.18,4.7))/patchScale)-.5)*patchScale;
    float patchSeed=roadRandom(patchCell);
    vec2 offset=vec2(.77*roadRandom(patchCell+19.)-.39,1.82*roadRandom(patchCell+17.)-.91);
    vec2 bounds=vec2(.31+.67*roadRandom(patchCell+9.),.4+2.46*roadRandom(patchCell+4.));
    vec2 edge=abs(localPoint-offset)-bounds;
    float pad=max(edge.x,edge.y)+.044*fineNoise+.009*speckle;
    float edgePx=min(.23,metrePixel*1.4);
    float activePatch=smoothstep(.694,.734,patchSeed)*closeRoad;
    float inPatch=(1.-smoothstep(-edgePx,edgePx,pad))*activePatch;
    float saw=roadLine(abs(pad),.014,metrePixel)*activePatch;
    roadColor=mix(roadColor,mix(vec3(.43,.445,.468),vec3(.81,.79,.74),step(.953,patchSeed))*micro*(.9+fineNoise*.32),inPatch*.8);
    roadColor*=1.-saw*.57;
    roadBump-=.0017*saw;
    asphaltSplit*=1.-inPatch;
    damp=clamp(damp+roadNight*(inPatch*.2+tramline*.085),0.,1.);
   }
   float shoulder=(1.-smoothstep(.015,.68,roadEdge+.072*fineNoise));
   float gutter=(1.-smoothstep(.022,.14,roadEdge+.028*speckle));
   if(roadKind==7){shoulder=0.;gutter=0.;}
   roadColor=mix(roadColor,vec3(.94,.778,.585)*(.73+.71*fineNoise+.42*speckle),shoulder*(.15+.30*grain.g));
   roadColor*=1.-.49*gutter;
   damp=min(1.,damp+roadNight*shoulder*(.26+.16*grain.g));
   float fineSand=shoulder*closeRoad*smoothstep(.26,.57,speckle);
   roadColor+=vec3(.48,.368,.213)*fineSand;
   roadColor*=1.-.74*asphaltSplit;
   roadColor*=1.-damp*.38;
   roadRough=clamp(.782+.14*fineNoise-.10*tramline-.59*damp,.164,.936);
   roadN=mix(.67,.26,damp);
   roadBump+=.00042*speckle-.003*asphaltSplit;
 }else if(roadKind==2){
   // Missing paint exposes asphalt. Grain and long scuffs wear at separate scales.
   float wear=smoothstep(.57,.82,grain.g*.32+grain.r*.18+.5*dust.g+speckle*.28);
   float chipped=1.-smoothstep(.001,.022,roadEdge+.013*fineNoise);
   float coverage=clamp(.89+.19*fineNoise-.89*wear-.51*chipped,.08,1.);
   roadColor=mix(vec3(.119,.121,.123),vec3(.88,.89,.86),coverage);
   roadColor*=(1.-asphaltSplit*.47)*(1.-.18*damp);
   roadRough=.704-.39*damp;
   roadN=.37;roadBump=.0007*coverage;
 }else if(roadKind==3||roadKind==8||roadKind==6){
   bool lip=roadKind==6;
   vec2 tile=lip?vec2(1.,1.):roadKind==3?vec2(.218,.326):vec2(.621,.621);
   vec2 paved=rp;
   if(roadKind==3)paved.y+=mod(floor(paved.x/tile.x),2.)*tile.y*.5;
   vec2 tileID=floor(paved/tile);
   float block=roadRandom(tileID+11.)-.5;
   float tint=roadRandom(tileID+34.)-.5;
   vec2 seam=(.5-abs(fract(paved/tile)-.5))*tile;
   if(lip){seam.x=1.;seam.y=max(0.,seam.y+.0049*speckle);}
   float joinWidth=lip?.0055:.0032;
   float horizontal=roadLine(max(0.,seam.x+.0011*speckle),joinWidth,lanePixel.x);
   float vertical=roadLine(max(0.,seam.y+.0011*speckle),joinWidth,lanePixel.y);
   float joint=max(horizontal,vertical);
   float bevel=max(roadLine(seam.x,joinWidth*2.0,lanePixel.x),roadLine(seam.y,joinWidth*2.0,lanePixel.y));
   float surf=1.+closeRoad*(.19*block+.18*fineNoise+.12*speckle)+.15*(broad.r-.5);
   roadColor=vec3(surf)*mix(vec3(1.048,.995,.937),vec3(.921,.953,1.047),.5+tint*closeRoad);
   roadColor*=(1.-joint*.73+.116*(bevel-joint))*(1.-damp*.36);
   if(lip){
    float splash=smoothstep(.086,.214,abs(rp.x)+.035*fineNoise)*(.56+.41*grain.g);
    roadColor*=mix(vec3(1.),vec3(.63,.54,.45),splash);
   }else roadColor*=.83+.17*smoothstep(.008,.094,roadEdge);
   roadBump-=.0023*bevel+.0022*joint-.00011*speckle;
   roadRough=.83-.48*damp+.075*block;roadN=.23;
 }else if(roadKind==5){
   roadColor=vec3(.95+fineNoise*.38+speckle*.33);
   roadBump=.00065*speckle;roadN=.69;
 }else{
   roadColor=vec3(.91+.15*(cloud-.5)+.14*fineNoise);
   roadN=.15;
 }
 diffuseColor.rgb*=roadColor;
`

const normals=`
 vec3 roadMicro=texture2D(normalMap,vNormalMapUv).xyz*2.-1.;
 roadMicro.xy*=roadN;
 normal=normalize(tbn*roadMicro);
 vec3 eyeX=dFdx(-vViewPosition),eyeY=dFdy(-vViewPosition);
 vec3 gx=cross(eyeY,normal),gy=cross(normal,eyeX);
 float detRoad=dot(eyeX,gx);
 vec3 deltaN=(dFdx(roadBump)*gx+dFdy(roadBump)*gy)*sign(detRoad)/max(abs(detRoad),.0000001);
 normal=normalize(normal-clamp(deltaN,vec3(-.45),vec3(.45))*closeRoad*(1.-.61*roadEconomy));
`

export function roadMaterial(){
 const night={value:0},economy={value:0}
 const soil={value:roadNoise()},split={value:cracks()}
 const material=new T.MeshStandardMaterial({
   map:aggregateMap(false),normalMap:aggregateMap(true),
   vertexColors:true,side:T.DoubleSide,roughness:.82,
 })
 material.name='Покрытия • асфальт и мощение'
 material.onBeforeCompile=shader=>{
  shader.uniforms.roadNoiseMap=soil
  shader.uniforms.roadSplitMap=split
  shader.uniforms.roadNight=night
  shader.uniforms.roadEconomy=economy
  shader.vertexShader='attribute vec4 roadLayer; varying vec4 vRoadLayer; varying vec3 vRoadWorld;\n'+shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
   vRoadLayer=roadLayer; vRoadWorld=position;`)
  shader.fragmentShader=declarations+shader.fragmentShader
   .replace('#include <map_fragment>',features)
   .replace('#include <roughnessmap_fragment>','float roughnessFactor=roadRough;')
   .replace('#include <normal_fragment_maps>',normals)
 }
 material.addEventListener('dispose',()=>{
  soil.value.dispose();split.value.dispose();material.map?.dispose();material.normalMap?.dispose()
 })
 return {material,update:(evening:boolean,fast:boolean)=>{
  night.value=evening?1:0;economy.value=fast?1:0
 }}
}
