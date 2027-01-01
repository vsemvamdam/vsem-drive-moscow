import * as T from 'three'
import {planarReflection} from './river.ts'
import {landscapePainting,murals} from './mural.ts'

type P=[number,number]
type Elevation={id:string,parent:string,ring:P[],origin:P,height:number}
type Ground=(x:number,z:number)=>number
const wall='#dfd6bf',oxide='#272729'
const signs=[
 ['ВИНЛАБ','#d1a189'],['ВКУСВИЛЛ','#7ec27b'],['АПТЕКИ','#fafafa'],['✚ ГОРЗДРАВ','#c0e899'],
 ['БУЛОЧНАЯ','#ffce83'],['BAZAR','#fafafa'],['НАПИТКИ','#ffb365'],['ТАБАК','#eae8e7'],['ФРУКТЫ','#fc6c50'],
 ['АРБУЗЫ','#eef1da'],['АВС-МЕДИЦИНА','#fafafa'],['ПЯТЁРОЧКА','#edece8']
]
function signMap(){
 const sheet=document.createElement('canvas')
 sheet.width=512;sheet.height=1024
 const c=sheet.getContext('2d')!
 c.fillStyle='#242426';c.fillRect(0,0,512,1024)
 c.font='bold 49px Arial';c.textAlign='center';c.textBaseline='middle'
 signs.forEach(([name,col],i)=>{
   c.fillStyle=col;c.shadowColor=col;c.shadowBlur=3
   c.fillText(name,256,64*i+34,487)
 })
 const t=new T.CanvasTexture(sheet)
 t.colorSpace=T.SRGBColorSpace;t.anisotropy=8
 return t
}
function pavement(){
 const a=document.createElement('canvas');a.width=a.height=512
 const g=a.getContext('2d')!
 g.fillStyle='#877d6f';g.fillRect(0,0,512,512)
 for(let i=-1;i<17;i++)for(let j=0;j<32;j++){
  const x=i*32+(j%2)*16,v=172+Math.floor(14*Math.sin(i*237.21+j*856.41))
  g.fillStyle='rgb('+v+','+(v-11)+','+(v-27)+')';g.fillRect(x,j*16,31,15)
  g.fillStyle='#f0d9b855';g.fillRect(x,j*16,30,1)
 }
 const pixels=g.getImageData(0,0,512,512)
 for(let i=0;i<pixels.data.length;i+=4){
  const value=17*Math.sin(i*i*.025)
  for(let j=0;j<3;j++)pixels.data[i+j]+=value
 }
 g.putImageData(pixels,0,0)
 const t=new T.CanvasTexture(a);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8
 return t
}
export function streetDetails(scene:T.Scene,buildings:Elevation[],ground:Ground){
 const group=new T.Group();group.name='Уличные фасады · 2026';scene.add(group)
 const box=new T.BoxGeometry(),matrix=new T.Matrix4(),color=new T.Color()
 const stone=new T.MeshStandardMaterial({roughness:.87})
 const windowMat=new T.MeshStandardMaterial({metalness:.41,roughness:.085,envMapIntensity:1.24})
 const nightGlass=new T.MeshStandardMaterial({metalness:.19,roughness:.12,envMapIntensity:1.05})
 const signage=new T.MeshStandardMaterial({map:signMap(),roughness:.51})
 signage.emissiveMap=signage.map
 const sidewalk=new T.MeshStandardMaterial({map:pavement(),roughness:.88})
 const byId=new Map(buildings.map(b=>[b.id,b]))
 const fronts=new Map<string,Set<number>>()
 const face=new T.Plane()
 const mirror=planarReflection(scene,face)
 const retail=windowMat.clone()
 const late={value:0}
 retail.onBeforeCompile=s=>{
   Object.assign(s.uniforms,mirror.uniforms,{late})
   s.vertexShader='varying vec4 mirrorPoint; varying vec3 pane; uniform mat4 fromRiver;\n'+s.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
     vec4 projected=modelMatrix*instanceMatrix*vec4(transformed,1.);
     mirrorPoint=fromRiver*projected;
     pane=(instanceMatrix*vec4(transformed,1.)).xyz;`)
   s.fragmentShader='varying vec4 mirrorPoint; varying vec3 pane; uniform sampler2D reflection; uniform float reflectWeight,late;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
     vec2 samplePoint=mirrorPoint.xy/max(mirrorPoint.w,.001)*.5+.5;
     vec3 viewRay=normalize(vViewPosition);
     float incidence=clamp(dot(viewRay,normal),0.,1.);
     float strength=.32+.56*pow(1.-incidence,3.);
     float visible=step(.0,mirrorPoint.w)*step(.0,min(samplePoint.x,samplePoint.y))*step(max(samplePoint.x,samplePoint.y),1.);
     vec3 bounced=texture2D(reflection,clamp(samplePoint,.0,1.)).rgb;
     vec2 inside=pane.xy-vec2(dot(viewRay,normalize(dFdx(vViewPosition))),viewRay.y)*.7;
     float bulbs=smoothstep(.88,.96,cos(inside.x*5.1))*smoothstep(.92,.99,cos(inside.y*8.1))*smoothstep(2.45,2.7,inside.y);
     float rows=smoothstep(.73,.99,sin(inside.y*14.))*(1.-smoothstep(1.6,2.,inside.y));
     vec3 light=vec3(1.,.65,.32)*(.12+.48*late)*(.07+bulbs*4.+rows*.23);
     outgoingLight=mix(outgoingLight*.52+light,bounced*vec3(.87,.93,.91),reflectWeight*visible*strength);
     #include <opaque_fragment>`)
 }
 const muralMaterials= murals.map((_,i)=>new T.MeshStandardMaterial({map:landscapePainting(i),roughness:.95}))
 function span(id:string,start:number,stop:number,kind:'main'|'link'|'podium'|'dark'|'wall'|'shop'|'rear'){
  const b=byId.get(id)
  if(!b||!b.ring[start]||!b.ring[stop])return
  const a=b.ring[start],end=b.ring[stop]
  const dx=end[0]-a[0],dz=end[1]-a[1],size=Math.hypot(dx,dz)
  if(size<1)return
  // Coordinates run from left to right as seen from the street, opposite the OSM winding.
  let indices=fronts.get(id)
  if(!indices)fronts.set(id,indices=new Set())
  for(let i=stop;i!==start;i=(i+1)%b.ring.length)indices.add(i)
  const plane=new T.Group()
  plane.name=id+' · '+kind
  const y=ground(...b.origin),height=b.height
  plane.position.set(a[0],y,a[1])
  plane.rotation.y=-Math.atan2(dz,dx)
  group.add(plane)
  const at=(u:number,v:number):P=>[a[0]+(dx*u-dz*v)/size,a[1]+(dz*u+dx*v)/size]
  const store=new Map<T.Material,Array<[number,number,number,number,number,number,string]>>()
  function solid(u:number,h:number,d:number,w:number,l:number,depth:number,tone:string,mat:T.Material=stone){
   if(w<=0||l<=0)return
   if(!store.has(mat))store.set(mat,[])
   store.get(mat)!.push([u,h,d,w,l,depth,tone])
  }
  function sign(i:number,x:number,w:number,top:number,depth=.28){
   const geo=new T.PlaneGeometry(w,.43),uv=geo.getAttribute('uv')
   for(let j=0;j<4;j++)uv.setY(j,1-(i+.98-.96*uv.getY(j))/16)
   const m=new T.Mesh(geo,signage);m.position.set(x,top,depth);m.receiveShadow=true;plane.add(m)
  }
  function path(width:number,extraLeft=0,extraRight=0){
   const count=Math.ceil(size/2),verts:number[]=[],uv:number[]=[],ind:number[]=[]
   for(let k=0;k<=count;k++){
    const u=k*(size+extraLeft+extraRight)/count-extraLeft
    // The curb on Berzarina diverges slightly from each building line.
    const [x,z]=at(u,0)
    const edge=kind==='wall'?width:Math.min(width,(.23*(x-407.715)-1747.578-z-3.73)*size/(dx+.23*dz))
    for(const v of [0,Math.max(0,edge)]){
     const p=at(u,v)
     verts.push(u,ground(...p)-y+.139,v);uv.push((p[0]+p[1]*.214)/3.272,(p[1]-p[0]*.214)/3.272)
    }
    const i=k*2
    if(k<count)ind.push(i,i+1,i+2,i+2,i+1,i+3)
   }
   const geo=new T.BufferGeometry()
   geo.setAttribute('position',new T.Float32BufferAttribute(verts,3))
   geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(ind);geo.computeVertexNormals()
   const m=new T.Mesh(geo,sidewalk);m.receiveShadow=true;plane.add(m)
  }
  if(kind==='wall'){
   // The bottom follows the slope and the top steps with each concrete section.
   const count=Math.ceil(size/3.1)
   for(let i=0;i<count;i++){
    const u=i*size/count,v=(i+1)*size/count,lo=ground(...at((u+v)*.5,0))-y
    const top=Math.max(height,lo+3.08)
    const geo=new T.PlaneGeometry(v-u,top-lo+.06)
    const uv=geo.getAttribute('uv')
    for(let k=0;k<4;k++)uv.setX(k,(uv.getX(k)?v:u)/size)
    const m=new T.Mesh(geo,muralMaterials[murals.indexOf(id)])
    m.position.set((u+v)/2,(top+lo-.06)*.5,.061)
    m.receiveShadow=m.castShadow=true;plane.add(m)
    solid(u,top*.5+lo*.5,.064,.018,top-lo,.022,'#665f56')
    solid((u+v)/2,top,.015,v-u,.077,.21,'#526069')
    solid((u+v)/2,lo-.34,-.04,v-u,.8,.18,'#88837b')
   }
   path(3.42)
  }else{
   const main=kind==='main',dark=kind==='dark',rear=kind==='rear'
   const cols=Math.max(1,Math.round(size/(main?3.33:dark?3.03:rear?3.05:kind==='link'?3.24:3.72)))
   const pitch=size/cols,first=main?4.12:dark?4.47:rear?3.9:kind==='podium'?5.23:Math.min(height,3.66)
   const levels=main?24:dark||rear?21:0
   const ink=dark?'#403f45':rear?'#dac6aa':main?wall:kind==='shop'?'#646260':'#ece9de'
   solid(size/2,height/2-1,-.16,size,height+2,.25,ink)
   solid(size/2,-.33,.021,size,1.84,.15,'#595854')
   const sideSign=[0,0,1,1,1,2,2,3,3,4,4,5,5,6,7,8]
   for(let j=0;j<cols;j++){
    const x=pitch*(j+.5)
    const windowWidth=pitch*(main?.65:kind==='link'?.38:dark?.57:.53)
    const shop=main||kind==='shop'
    const base=ground(...at(x,0))-y+.16
    const nw=shop?pitch*.76:pitch*.49
    const bottom=base+(shop&&j%2?.24:0)
    const top=first-(shop?.67:.24)
    solid(x,(top+bottom)/2,.045,nw+.23,top-bottom+.16,.17,oxide)
    const panes=shop?3:2
    for(let pane=0;pane<panes;pane++){
     const xx=x-nw/2+nw*(pane+.5)/panes
     solid(xx,(top+bottom)/2,.145,nw/panes-.048,top-bottom-.08,.023,['#797771','#4b5353','#53605c'][(pane+j)%3],main?retail:j%3===0?nightGlass:windowMat)
     if((pane+j)%3===0)solid(xx,top-.53,.176,nw/panes-.04,.032,.04,oxide)
    }
    if(j%2===0){
     solid(x+.18,base+1.16,.23,.036,.54,.057,'#b59b78')
     solid(x,top-.1,.49,nw+.23,.06,1.05,'#686866')
    }
    if(shop){
     solid(x,first-.38,.06,nw+.23,.72,.24,'#28292a')
     if(main||j===Math.floor(cols/2))sign(main?sideSign[Math.min(15,j)]:11,x,nw+.22,first-.36)
    }else if((kind==='podium'&&j===1)||(kind==='link'&&j===3)){
      solid(x,first-.47,.086,nw+1.39,.61,.24,'#313133')
      sign(10,x,nw+1.36,first-.47)
    }
    if(!levels)continue
    const rise=(height-first)/levels
    const field=main&&(j%5===3||j===cols-1)
    if(field){
     const center=x+.37*pitch
     solid(center,(height+first)/2,.052,.38*pitch,height-first,.12,'#646467')
     for(let i=0;i<10;i++)solid(center+(i-4.5)*.10,(height+first)/2,.121,.037,height-first,.049,'#414147')
    }
    solid(x,(height+first)/2,.036,windowWidth+.15,height-first,.115,dark?'#292a32':'#383738')
    if(dark||rear){
     if(j%2===0||j===cols-1)solid(j*pitch+.095,(height+first)/2,.089,pitch*.36,height-first,.18,dark?'#efefec':'#e8d8bc')
    }
    for(let k=0;k<levels;k++){
     const low=first+rise*k
     const wide=windowWidth-.09
     const h=rise*(main?.72:rear?.67:.61)
     const mid=low+rise*.57
     const lamp=(j*57+k*37+j*k*3)%17<4
     solid(x,mid,.108,wide,h,.035,['#505661','#858885','#46525b','#878179','#646766'][(k*17+j*37)%5],lamp?nightGlass:windowMat)
     solid(x+.083,mid,.139,.066,h,.05,oxide)
     solid(x,mid-h/2,.173,wide+.19,.086,.22,'#4a4947')
     if(main){
      const cage=k<10&&(j%4!==1||k%3!==1)
      if(cage){
       const u=x-wide*.27
       solid(u,low+.22,.32,.94,.63,.48,'#393939')
       for(let z=0;z<6;z++)solid(u,low-.04+.098*z,.59,1.02,.049,.11,'#737474')
      }
      if(k<8)for(let z=0;z<8;z++)solid(x,low+.032+z*.083,.15,wide+.1,.036,.074,'#595858')
     }
    }
   }
   if(main){
    face.setFromNormalAndCoplanarPoint(new T.Vector3(-dz/size,0,dx/size),plane.position)
    face.constant-=.157
    const x=size-2.1,z=1.68,base=ground(...at(x,z))-y+.14
    const parasol=new T.Mesh(new T.ConeGeometry(1.17,.41,12),new T.MeshStandardMaterial({color:0xbf2923,side:T.DoubleSide}))
    parasol.position.set(x,base+2.35,z);parasol.castShadow=parasol.receiveShadow=true;plane.add(parasol)
    solid(x,base+1.23,z,.045,2.46,.045,'#9b9994')
    solid(x,base+.38,z,1.92,.73,.79,'#7c6a50')
    const fruitSkin=[0xcd783c,0x597333,0xbb3c1d,0xccae52].map(color=>new T.MeshStandardMaterial({color}))
    const fruitShape=new T.SphereGeometry(.095,7,5)
    for(let j=0;j<4;j++){
      solid(x-.69+j*.46,base+.819,z,.44,.18,.66,'#41392c')
      for(let k=0;k<6;k++){
       const fruit=new T.Mesh(fruitShape,fruitSkin[j])
       fruit.position.set(x-.79+j*.46+.19*(k%2),base+.931,z-.2+Math.floor(k/2)*.2)
       fruit.receiveShadow=fruit.castShadow=true;plane.add(fruit)
      }
    }
    sign(9,x,1.86,base+.42,z+.415)
   }
   if(levels>0){
    for(let k=main?3:4;k<levels;k+=main?4:rear?2:5){
     const hh=first+(height-first)*k/levels
     solid(size/2,hh,.164,size,.26,.28,dark?'#f0efed':wall)
    }
   }
   solid(size/2,height-.19,.11,size,.37,.32,main||dark?'#2f3034':'#e2dccf')
   if(kind==='link'||kind==='podium'){
    solid(size/2,height+.24,-.11,size,.73,.17,'#434345')
    for(let i=0;i<10;i++)solid(size/2,height-.1+.076*i,.011,size,.046,.1,'#29292b')
   }
   if(main)path(10,0,.77)
   if(kind==='link')path(16,.74,.06)
   if(kind==='podium')path(16,0,2.34)
   if(dark&&size>40)path(12,2.21,0)
  }
  for(const [mat,items] of store){
    const mesh=new T.InstancedMesh(box,mat,items.length)
    items.forEach(([u,h,d,w,l,depth,tone],i)=>{
     mesh.setMatrixAt(i,matrix.makeScale(w,l,depth).setPosition(u,h,d))
     mesh.setColorAt(i,color.set(tone))
    })
    if(mat===retail){
      mesh.computeBoundingBox()
      // Convert instanced bounds to the world coordinate system for the reflection distance.
      plane.updateWorldMatrix(true,false)
      mirror.surfaces.push(mesh)
    }
    mesh.receiveShadow=true;mesh.castShadow=mat===stone;plane.add(mesh)
  }
 }
 span('r17738093',11,3,'main')
 span('r17738094',0,5,'link')
 span('r17738091',1,13,'podium')
 span('r14388344-p1',0,4,'dark')
 span('r14388344-p1',4,3,'dark')
 span('r14388344',7,6,'rear')
 span('r14388344',8,7,'rear')
 span('r14388344',9,8,'rear')
 span('w301874546',5,4,'shop')
 span('w301874546',3,2,'shop')
 span(murals[0],0,4,'wall')
 span(murals[1],0,3,'wall')
 span(murals[2],0,3,'wall')
 return {
  reflect:mirror.update,
  specific:(b:Elevation,x:number,z:number)=>fronts.has(b.id)&&fronts.get(b.id)!.has(b.ring.findIndex(p=>p[0]===x&&p[1]===z)),
  update:(evening:boolean)=>{
   late.value=+evening
   nightGlass.emissive.setRGB(evening?1.65:0,evening?.86:0,evening?.34:0)
   signage.emissive.setScalar(evening?2.15:.32)
  }
 }
}
