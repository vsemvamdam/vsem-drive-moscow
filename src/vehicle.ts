import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {at,clamp,lerp} from './world.ts'
import type {Pose} from './world.ts'
import {Car} from './car.ts'

type V=[number,number,number]
type Mat=T.Material
const paint=0x17384f,glass=0x0a121b,black=0x13161b,metal=0xabb3b7
const red=0x97131d,led=0xff2537
const pi=Math.PI
const lin=(n:number)=>Array.from({length:n+1},(_,i)=>i/n)
function panel(rows:V[][]){
 const g=new T.BufferGeometry(),c=rows[0].length,ix:number[]=[]
 for(let i=1;i<rows.length;i++)for(let k=1;k<c;k++){
  const j=(i-1)*c+k-1
  ix.push(j,j+1,j+c,j+c,j+1,j+c+1)
 }
 g.setAttribute('position',new T.Float32BufferAttribute(rows.flat(2),3));g.setIndex(ix);g.computeVertexNormals()
 return g
}
function kit(env:T.CubeTexture|null,low=false){
 const mats=new Map<number,T.MeshPhongMaterial>()
 function style(c:number){
  let mat=mats.get(c)
  if(mat)return mat
  const shine=c===paint||c===metal||c===glass||c===red
  mat=new T.MeshPhongMaterial({color:c,shininess:shine?83:18,specular:shine?0x848c95:0x0e1014,side:T.DoubleSide,
   envMap:shine?env:null,combine:T.MixOperation,reflectivity:c===glass?.19:c===metal?.43:.074,
   emissive:c===led?0x9a0904:c===0xebfcff?0x8c9097:0})
  if(env&&shine){
   mat.onBeforeCompile=s=>{
    const frag=T.ShaderChunk.envmap_fragment.replaceAll('specularStrength * reflectivity','specularStrength * (reflectivity + (1.0 - reflectivity) * 0.73 * pow(1. - max(0.,dot(normal,normalize(vViewPosition))), 3.))')
    s.fragmentShader=s.fragmentShader.replace('#include <envmap_fragment>',frag)
   }
  }
  mats.set(c,mat);return mat
 }
 function mesh(p:T.Object3D,c:number|Mat,g:T.BufferGeometry,x=0,y=0,z=0){
  const m=new T.Mesh(g,typeof c==='number'?style(c):c)
  m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;p.add(m);return m
 }
 const box=(p:T.Object3D,c:number,x:number,y:number,z:number,w:number,h:number,d:number,r=.008)=>mesh(p,c,low||!r?new T.BoxGeometry(w,h,d):new RoundedBoxGeometry(w,h,d,2,r),x,y,z)
 const tube=(p:T.Object3D,c:number,pts:V[],r:number)=>mesh(p,c,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(a=>new T.Vector3(...a))),low?4:Math.max(10,pts.length*2),r,low?4:7,false))
 return {mesh,box,tube,style}
}

// Sections traced in metres from the front bumper through the fenders, waist and tail.
const belt=[
 [-2.205,.57,.662],[-2.19,.64,.723],[-2.14,.743,.778],[-2.035,.809,.803],[-1.82,.854,.827],[-1.56,.872,.842],[-1.28,.881,.86],[-1.05,.88,.878],[-.94,.87,.884],[-.58,.863,.893],[-.14,.859,.91],[.43,.859,.939],[.95,.864,.972],[1.2,.874,.991],[1.47,.879,1.008],[1.69,.876,1.009],[1.91,.855,1.01],[2.08,.82,1.006],[2.156,.755,.994],[2.191,.662,.953],[2.205,.525,.88]
]
function profile(z:number){
 let i=1
 while(i+1<belt.length&&belt[i][0]<z)i++
 const a=belt[i-1],b=belt[i],u=clamp((z-a[0])/(b[0]-a[0]),0,1)
 return [lerp(a[1],b[1],u),lerp(a[2],b[2],u)]
}
export function sedan(env:T.CubeTexture|null=null,low=false){
 const body=new T.Group(),bonnet=new T.Group(),wheels:T.Group[]=[]
 const {mesh,box,tube,style}=kit(env,low)
 const sections=belt.map(e=>e[0])
 for(const z of [-1.3175,1.3175])for(const j of lin(low?9:22))sections.push(z+.36*Math.cos(j*pi))
 const zs=sections.sort((a,b)=>a-b)
 const arch=(z:number)=>{
  const d=Math.abs(Math.abs(z)-1.3175)
  return d>.361?.187:.336+Math.sqrt(Math.max(0,.36**2-d*d))
 }
 for(const s of [-1,1]){
  const sides:V[][]=[]
  for(const z of zs){
   const [x,y]=profile(z),b=arch(z)
   const edge=Math.abs(Math.abs(z)-1.3175)
   const lip=edge<.4?.012:0
   const blend=(t:number)=>Math.min(y-.126,lerp(b,y,t))
   sides.push([[s*(x-.061),b,z],[s*(x-.014+lip),b,z],[s*(x-.004+lip),b+.044,z],[s*(x-.012),blend(.32),z],[s*(x-.004),blend(.77),z],[s*x,y-.091,z],[s*(x-.002),y-.058,z],[s*(x-.026),y-.015,z],[s*(x-.06),y,z]])
  }
  mesh(body,paint,panel(sides))
  if(!low){
   tube(body,black,zs.filter(z=>Math.abs(z)<1).map(z=>[s*(profile(z)[0]-.009),.223,z]),.017)
   tube(body,0x10161d,zs.filter(z=>z>=-.94&&z<=1.2).map(z=>[s*(profile(z)[0]-.053),profile(z)[1],z]),.008)
   for(const top of [-.945,.113,1.115]){
    const [x,y]=profile(top),bot=top>1?.922:top+.026
    tube(body,0x0c141b,[[s*(x-.042),y-.001,top],[s*x,y-.065,top],[s*(x-.002),y-.26,top],[s*(x-.009),.465,bot],[s*(x-.004),.242,bot]],.0033)
   }
   for(const z of [-.04,.904]){
    const [x,y]=profile(z)
    box(body,black,s*(x-.001),y-.144,z,.016,.047,.154,.018)
    box(body,metal,s*(x+.011),y-.134,z,.026,.025,.17)
   }
  }
  box(body,black,s*.872,.972,-.753,.18,.056,.085).rotation.y=s*.23
  box(body,paint,s*.949,1.01,-.757,.205,.114,.14,.047)
  box(body,black,s*.951,1.008,-.702,.207,.103,.063,.022)
  box(body,glass,s*.951,1.01,-.676,.179,.086,.032,.013)
  if(!low)box(body,0xced8d6,s*.973,1.007,-.819,.13,.012,.014)
  for(const z of [-1.3175,1.3175]){
   const tire=new T.Group()
   body.add(tire);tire.position.set(s*.755,.319,z);wheels.push(tire)
   const circle=(c:number,x:number,r:number,d:number)=>mesh(tire,c,new T.CylinderGeometry(r,r,d,low?14:40),x*s,0,0).rotation.z=pi/2
   circle(0x171819,0,.308,.202)
   circle(black,.092,.287,.027);circle(metal,.106,.207,.013);circle(0x252932,.112,.183,.006)
   if(!low){
    const torus=(x:number,r:number,thick:number,c:number)=>mesh(tire,c,new T.TorusGeometry(r,thick,10,46),x*s).rotation.y=pi/2
    torus(0,.278,.04,0x131416);torus(.078,.28,.036,0x19191b)
    torus(.105,.24,.006,0x252527);torus(.108,.21,.005,metal)
    circle(0x464b4d,.116,.149,.014);circle(0xced5d6,.122,.056,.027)
    for(let i=0;i<10;i++){
     let u=i*pi/5
     box(tire,metal,s*.122,.108*Math.sin(u),.108*Math.cos(u),.018,.022,.179,.005).rotation.x=-u+.15
    }
    for(let i=0;i<5;i++){
     let u=i*2*pi/5
     mesh(tire,black,new T.CylinderGeometry(.007,.007,.011,6),s*.135,.039*Math.sin(u),.039*Math.cos(u)).rotation.z=pi/2
    }
   }else for(let i=0;i<3;i++)box(tire,metal,s*.12,0,0,.014,.027,.385).rotation.x=i*pi/3
  }
 }
 box(body,black,0,.197,0,1.55,.072,4.11)
 // Upper faces at the boot and bonnet, with longitudinal creases
 const lid=(z:number,t:number):V=>{
  const [x,y]=profile(z),k=Math.abs(t)
  return [t*(x-.054),y+(.017+.018*Math.exp(-Math.pow((k-.8)*12,2)))*(1-k**8),z]
 }
 mesh(bonnet,paint,panel(zs.filter(z=>z<=-.94).map(z=>lin(low?6:24).map(u=>lid(z,u*2-1)))))
 mesh(body,paint,panel(zs.filter(z=>z>=1.47).map(z=>lin(low?6:24).map(u=>lid(z,u*2-1)))))
 if(!low)for(let s of [-1,1])tube(bonnet,0x091321,zs.filter(z=>z<=-1.05).map(z=>lid(z,s*.954)),.003)
 // Greenhouse, windscreens, curved side glazing, A/B/C pillars, seals
 const roof=[[-1.05,.821,.864],[-.956,.808,.95],[-.48,.716,1.342],[-.33,.699,1.414],[-.16,.682,1.439],[.17,.678,1.454],[.57,.675,1.446],[.795,.679,1.402],[1.025,.703,1.306],[1.342,.742,1.141],[1.604,.78,1.009],[1.689,.8,.99]]
 const dome=(i:number,t:number):V=>{
  const [z,x,y]=roof[i],f=1-t*t
  return [t*x,y+f*(i<2||i>9?.019:.042),z+f*(i<3?-.071:i>7?.084:0)]
 }
 const span=lin(low?6:18).map(t=>t*2-1)
 const top=(i:number,j:number,c:number)=>mesh(body,c,panel(Array.from({length:j-i+1},(_,k)=>span.map(t=>dome(i+k,t)))))
 top(0,1,black);top(1,3,glass);top(3,7,paint);top(7,10,glass);top(10,11,paint)
 for(let s of [-1,1]){
  const glassSide:V[][]=[]
  const lower:V[]=[]
  for(let i=0;i<roof.length;i++){
   const [z,x,y]=roof[i], [bx,by]=profile(z)
   const p:V=[s*(bx-.054),by-.018,z]
   lower.push(p)
   glassSide.push([p,[s*(bx-.06),by+.016,z],[s*(lerp(bx-.06,x,.53)+.01),lerp(by,y,.53),z],dome(i,s)])
  }
  mesh(body,glass,panel(glassSide.slice(0,10)))
  mesh(body,paint,panel(glassSide.slice(9)))
  tube(body,paint,roof.map((r,i)=>dome(i,s)),.033)
  tube(body,black,lower,.015)
  tube(body,metal,lower.map(([x,y,z])=>[x+s*.007,y+.015,z]),.008)
  tube(body,black,[[s*.81,.897,.104],[s*.75,1.17,.125],[s*.68,1.455,.15]],.037)
  tube(body,black,[[s*.812,.96,.921],[s*.769,1.16,.91],[s*.692,1.39,.823]],.017)
  if(!low){
   for(let i of [1,3,7,10])tube(body,black,span.map(t=>dome(i,t)),.012)
   tube(body,paint,roof.slice(7).map((r,i)=>dome(i+7,s*.951)),.04)
  }
 }
 // Fascias with inset number-plate recess, horizontal trim, tapered lamp shells
 for(const s of [-1,1]){
  const end=s*2.205,[x,y]=profile(end)
  const rows=[.18,.205,.243,.338,.392,.46,.54,y-.056,y-.02,y].map((h,i)=>span.map((u):V=>[
   u*(x+.032),h,s*(2.205-[.066,.017,.003,.004,.018,.018,.017,.01,0,0][i]-.002*Math.abs(u))
  ]))
  mesh(body,paint,panel(rows))
 }
 box(body,black,0,.235,2.171,1.444,.118,.067,.043)
 box(body,black,0,.291,-2.18,1.43,.207,.067,.05)
 box(body,black,0,.544,-2.188,1.039,.202,.042,.026)
 box(body,0x22272d,0,.597,2.187,.684,.212,.039,.036)
 for(let s of [-1,1]){
  const lens=(front:boolean,t:number,h:number,forward=0):V=>{
   const x=(front?.424:.292)+(front?.389:.53)*t
   const z=2.223-.004*t-.117*Math.pow(Math.max(0,(x-.49)/.338),4)
   const y=(front?.489:.678)+(front?.124:.055)*t+h*(front?.133:.146)*(1-.45*t)
   return [s*x,y,(front?-1:1)*(z+forward)]
  }
  for(let front of [true,false]){
   const strip=(l:number,h:number,c:number,depth:number)=>mesh(body,c,panel([l,h].map(y=>lin(low?4:16).map(t=>lens(front,t,y,depth)))))
   strip(-.065,1.08,black,.001);strip(0,1,front?0x616d79:red,.004)
   strip(.73,.91,front?0xebfcff:led,.009)
   strip(.18,.33,front?metal:0xe8292a,.01)
   if(!low){
    const LED=(t:number,h:number,c:number)=>{let p=lens(front,t,h,.012);box(body,c,...p,.018,.018,.012,.002)}
    for(let j=0;j<15;j++)LED(.06+j*.059,.524,front?0xcbd6dc:j<6?0xf2d9a7:0xe1342d)
   }
  }
  box(body,red,s*.556,.371,2.193,.209,.032,.021,.009)
  if(!low){
   tube(body,black,[[s*.532,.46,2.199],[s*.585,.563,2.2],[s*.623,.834,2.185],[s*.669,.991,2.151],[s*.699,1.008,1.656]],.004)
   box(body,metal,s*.619,.221,2.194,.174,.049,.011)
  }
 }
 box(body,metal,0,.834,2.203,.996,.013,.009)
 box(body,black,0,.727,2.206,.672,.076,.012)
 box(body,metal,0,.657,2.213,.518,.013,.017)
 box(body,0xdee2df,0,.565,2.215,.472,.108,.012)
 box(body,0xfffaf2,0,.425,-2.22,.47,.112,.011)
 if(!low){
  for(let i=0;i<4;i++)box(body,0x656c71,0,.481+.043*i,-2.215,.936,.009,.012)
  for(let i=0;i<9;i++)box(body,0x17191d,(i-4)*.041,.562,2.223,.026,.046,.008,.002)
  for(let i=0;i<6;i++)box(body,metal,(i-2.5)*.079,.924,2.21,.031,.016,.006,.003)
  box(body,0x1d2328,0,.565,2.226,.411,.081,.013)
  const canvas=document.createElement('canvas');canvas.width=512;canvas.height=128
  const context=canvas.getContext('2d')!
  context.fillStyle='#14202c';context.fillRect(0,0,512,128);context.fillStyle='#d9e2ea';context.textAlign='center';context.font='bold italic 68px Segoe UI';context.fillText('VSEM  DRIVE',256,87)
  const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace
  mesh(body,new T.MeshBasicMaterial({map:tex}),new T.PlaneGeometry(.412,.084),0,.565,2.235)
  const aerial=mesh(body,paint,new T.ConeGeometry(.052,.085,6),0,1.495,.54);aerial.scale.z=1.65;aerial.rotation.x=.39
  tube(body,paint,[[-.723,1.015,2.112],[0,1.044,2.151],[.723,1.015,2.112]],.012)
  box(body,red,0,1.053,1.652,.356,.023,.01)
 }
 if(!low){batch(body);batch(bonnet);for(const w of wheels)batch(w)}
 return {body,bonnet,wheels,style}
}
// Coalesce static panels while retaining wheels, LEDs, gauge and leather as distinct animated parts.
function batch(node:T.Group){
 const groups=new Map<T.Material,T.Mesh[]>()
 for(const child of node.children)if(child instanceof T.Mesh){
  if(!groups.has(child.material))groups.set(child.material,[])
  groups.get(child.material)!.push(child)
 }
 for(const [mat,meshes] of groups){
  if(meshes.length<2)continue
  const p:number[]=[],n:number[]=[],uv:number[]=[],ix:number[]=[]
  const v=new T.Vector3(),normal=new T.Matrix3()
  for(const m of meshes){
   m.updateMatrix()
   normal.getNormalMatrix(m.matrix)
   const g=m.geometry,off=p.length/3
   for(let i=0;i<g.attributes.position.count;i++){
    v.fromBufferAttribute(g.attributes.position,i).applyMatrix4(m.matrix);p.push(v.x,v.y,v.z)
    v.fromBufferAttribute(g.attributes.normal,i).applyMatrix3(normal).normalize();n.push(v.x,v.y,v.z)
    uv.push(g.attributes.uv?.getX(i)??0,g.attributes.uv?.getY(i)??0)
   }
   if(g.index)for(let i=0;i<g.index.count;i++)ix.push(off+g.index.getX(i))
   else for(let i=0;i<g.attributes.position.count;i++)ix.push(off+i)
   node.remove(m);g.dispose()
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(p,3))
  g.setAttribute('normal',new T.Float32BufferAttribute(n,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix)
  const merged=new T.Mesh(g,mat)
  merged.castShadow=meshes[0].castShadow;merged.receiveShadow=meshes[0].receiveShadow
  node.add(merged)
 }
}
function cockpit(env:T.CubeTexture|null){
 const group=new T.Group(), {mesh,box,tube,style}=kit(null)
 const sideGlass=style(0x789098)
 if(env){sideGlass.envMap=env;sideGlass.reflectivity=.84}
 const fabric=0x24272a
 const leather=0x111419
 const pattern=document.createElement('canvas');pattern.width=pattern.height=256
 const pctx=pattern.getContext('2d')!
 let seed=11
 const noise=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296
 const pixels=pctx.createImageData(256,256)
 for(let i=0;i<pixels.data.length;i+=4){
  const v=120+noise()*130
  pixels.data.set([v,v,v,255],i)
 }
 pctx.putImageData(pixels,0,0)
 const map=new T.CanvasTexture(pattern);map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(7,3);map.anisotropy=8
 for(const c of [fabric,leather]){
  const m=style(c);m.map=map;m.bumpMap=map;m.bumpScale=.00012;m.specular.set(0x171820)
 }
 for(const s of [-1,1]){
  // Pillars, mirror housing, glazing and door trim as seen through the side window
  tube(group,leather,[[s*.85,.781,-1.113],[s*.781,1.164,-.75],[s*.694,1.45,-.384],[s*.68,1.43,.92]],.047)
  tube(group,0x474949,[[s*.818,.776,-1.019],[s*.756,1.164,-.724],[s*.67,1.44,-.391],[s*.65,1.44,.8]],.036)
  tube(group,0x303235,[[s*.794,.77,-.994],[s*.741,1.164,-.697],[s*.657,1.439,-.368]],.005)
  box(group,fabric,s*.825,.641,.075,.091,.458,2.13)
  box(group,black,s*.829,.89,.075,.055,.037,2.13)
  box(group,0x586068,s*.79,.752,.075,.016,.017,2.13)
  box(group,black,s*.831,1.12,.184,.098,.714,.126)
  box(group,black,s*.837,.916,-.739,.152,.044,.083).rotation.z=s*.29
  box(group,leather,s*.936,.944,-.78,.249,.134,.121,.047)
  box(group,0x789098,s*.939,.944,-.69,.209,.102,.035,.016).rotation.y=-s*.288
 }
 // Broad, sweeping double-curved dashboard with edging, stitching and defroster slots
 box(group,fabric,0,.672,-.733,1.675,.344,.518,.095)
 box(group,leather,0,.826,-.883,1.664,.119,.435,.048)
 const sew:V[]=[[-.775,.821,-.514],[-.45,.819,-.48],[0,.812,-.471],[.388,.813,-.475],[.756,.825,-.536]]
 tube(group,0x464f54,sew,.006)
 tube(group,0xaaa699,sew.map(([x,y,z])=>[x,y-.013,z]),.001)
 for(let i=0;i<2;i++){
  const x=-.717+i*.659
  tube(group,0x0e1216,[[x,.903,-1.033],[x+.25,.906,-1.062],[x+.57,.901,-1.02]],.006)
  tube(group,0x292f33,[[x+.008,.915,-1.01],[x+.203,.917,-1.06],[x+.379,.91,-1.04]],.005)
  for(let j=0;j<18;j++)box(group,black,x+.047+.03*j,.886,-.967,.021,.004,.05,.001)
 }
 box(group,leather,-.366,.816,-.641,.516,.156,.224,.072)
 box(group,0x090d11,-.366,.812,-.534,.48,.166,.086,.041)
 tube(group,0x343b40,[[-.611,.818,-.529],[-.562,.895,-.534],[-.366,.898,-.55],[-.175,.895,-.534],[-.124,.818,-.529]],.006)
 box(group,0x141617,.058,.774,-.572,.331,.206,.056,.018)
 box(group,metal,.058,.774,-.545,.312,.186,.015,.011)
 box(group,0x0e1116,.058,.774,-.538,.306,.182,.017,.01)
 box(group,0x263338,.058,.774,-.526,.286,.161,.009,.004)
 for(let x of [-.717,.699]){
  box(group,0x7d8080,x,.76,-.48,.142,.098,.045,.017)
  box(group,0x0b1015,x,.76,-.457,.132,.089,.017,.009)
  for(let i=0;i<5;i++)box(group,0x313a3e,x,.728+i*.016,-.446,.119,.005,.009)
 }
 const wheel=new T.Group()
 group.add(wheel);wheel.position.set(-.366,.782,-.456);wheel.rotation.x=-.425
 mesh(wheel,leather,new T.TorusGeometry(.183,.019,18,80))
 mesh(wheel,0x9d8270,new T.TorusGeometry(.1647,.0013,6,76),0,0,.005)
 for(const s of [-1,1]){
  box(wheel,leather,s*.12,.009,0,.112,.062,.027,.011)
  box(wheel,0x747978,s*.112,-.021,.012,.114,.009,.011)
  for(let j=0;j<3;j++)box(wheel,0x393c3d,s*(.094+.022*j),.008,.016,.019,.026,.005,.001)
  tube(wheel,leather,[[s*.156,.055,0],[s*.167,.029,0],[s*.181,.004,0]],.017)
 }
 box(wheel,leather,0,0,.008,.164,.146,.053,.037)
 box(wheel,0x45484b,0,-.117,.001,.051,.128,.036)
 const display=document.createElement('canvas');display.width=768;display.height=210
 const c=display.getContext('2d')!,tex=new T.CanvasTexture(display);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
 const gauges=mesh(group,new T.MeshBasicMaterial({map:tex}),new T.PlaneGeometry(.429,.117),-.366,.844,-.466)
 gauges.rotation.x=-.339
 let last=-1
 function update(car:Car){
  wheel.rotation.z=-car.steer*3.9
  const speed=Math.round(Math.abs(car.v)*3.6)
  if(last===speed*car.gear)return
  last=speed*car.gear
  c.fillStyle='#0c1015';c.fillRect(0,0,768,210);c.textAlign='center'
  for(let k of [135,633]){
   c.beginPath();c.lineWidth=1;c.strokeStyle='#78858f';c.arc(k,105,99,0,2*pi);c.stroke()
   for(let i=0;i<=40;i++){
    const a=(i/40*1.48+.76)*pi
    c.strokeStyle=i>=35?'#da4b40':'#adc6d5';c.lineWidth=i%5?2:3.4
    c.beginPath();c.moveTo(k+90*Math.cos(a),105+90*Math.sin(a));c.lineTo(k+(i%5?84:76)*Math.cos(a),105+(i%5?84:76)*Math.sin(a));c.stroke()
    if(i%5===0){
     c.fillStyle='#e1e8f1';c.font='500 18px Segoe UI'
     c.fillText(String(i*(k===135?.2:4)),k+63*Math.cos(a),111+63*Math.sin(a))
    }
   }
   const val=k===135?(.8+speed*.046)/8:speed/160
   const a=(val*1.48+.76)*pi
   c.strokeStyle='#ff7d43';c.lineWidth=4;c.beginPath();c.moveTo(k,105);c.lineTo(k+86*Math.cos(a),105+86*Math.sin(a));c.stroke()
   c.fillStyle='#b1b9c1';c.font='15px Segoe UI';c.fillText(k===135?'× 1000':'км/ч',k,164)
  }
  c.fillStyle='#dfeff7';c.font='600 80px Segoe UI';c.fillText(String(speed),384,105)
  c.font='19px Segoe UI';c.fillText('КМ/Ч',384,136)
  c.fillStyle='#ffcb58';c.font='600 29px Segoe UI';c.fillText(car.gear===1?'D':'R',298,103)
  tex.needsUpdate=true
 }
 batch(group);batch(wheel)
 group.traverse(m=>{m.castShadow=false;m.receiveShadow=false})
 return {group,update}
}

export function contactTexture(){
 const texture=document.createElement('canvas');texture.width=128;texture.height=256
 const c=texture.getContext('2d')!
 c.fillStyle='#030507'
 c.filter='blur(8px)'; c.globalAlpha=.7;c.fillRect(17,24,94,208)
 c.filter='blur(4px)'; c.globalAlpha=.59;c.fillRect(24,29,80,199)
 c.globalAlpha=1
 for(let x of [16,112])for(let z of [65,191])c.fillRect(x-5,z-9,10,18)
 return new T.CanvasTexture(texture)
}
function suspension(car:Car,p:Pose){
  let pitch=car.pitch,roll=car.roll,y=p.y
  if(!car.contacts.length){
   const g=(f:number,r:number)=>car.w.sample(...at(p,f,r),p.y).y
   const fl=g(1.3175,-.755),fr=g(1.3175,.755),rl=g(-1.3175,-.755),rr=g(-1.3175,.755)
   pitch=clamp(Math.atan((fl+fr-rl-rr)/5.27),-.2,.2)
   roll=clamp(Math.atan((fr+rr-fl-rl)/3.02),-.2,.2)
   y=(fl+fr+rl+rr)*.25
  }
  return {pitch,roll,y}
}
export function vehicle(scene:T.Scene,renderer?:T.WebGLRenderer){
 const probe=new T.WebGLCubeRenderTarget(240,{minFilter:T.LinearFilter,generateMipmaps:false})
 const cube=new T.CubeCamera(.18,2500,probe)
 const {body,bonnet,wheels,style}=sedan(renderer?probe.texture:null),cab=cockpit(renderer?probe.texture:null),carModel=new T.Group()
 const shadow=new T.Mesh(new T.PlaneGeometry(2.43,5.44).rotateX(-pi/2),new T.MeshBasicMaterial({map:contactTexture(),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1}))
 shadow.position.y=.026
 carModel.add(body,bonnet,cab.group,shadow);scene.add(carModel)
 const dusk=document.getElementById("dusk") as HTMLInputElement|null
 let lastDusk=false,lastX=-9999,lastZ=-9999,oldSpeed=0,phase=0,lastTime=performance.now()
 return (car:Car,p:Pose,mode:string,view:number,fast=false,hideNear=false)=>{
  carModel.visible=!hideNear
  const cockpitView=mode==='drive'&&view===0
  cab.group.visible=cockpitView
  body.visible=mode!=='drive'||view===2
  shadow.visible=body.visible
  const {pitch,roll,y}=suspension(car,p)
  carModel.position.set(p.x,y+.008,p.z);carModel.rotation.set(pitch,-p.a,roll,'YXZ')
  const now=performance.now()
  phase-=car.v*Math.min(.08,(now-lastTime)*.001)/.319;lastTime=now
  for(const w of wheels){w.rotation.set(phase,w.position.z<0?-car.steer:0,0,'YXZ')}
  style(led).emissive.set(Math.abs(oldSpeed)>Math.abs(car.v)+.01?0xff0800:0x980904)
  oldSpeed=car.v
  if(cockpitView)cab.update(car)
  // Refresh the environment using the real scene, without sampling the car itself.
  const evening=!!dusk?.checked
  style(led).emissiveIntensity=evening?2.85:1
  style(0xebfcff).emissiveIntensity=evening?4.8:.72
  if(renderer&&!fast&&mode!=='fly'&&(lastDusk!==evening||Math.hypot(p.x-lastX,p.z-lastZ)>(body.visible?7:14))){
   lastDusk=evening
   lastX=p.x;lastZ=p.z
   cube.position.set(p.x,p.y+1.2,p.z)
   const auto=renderer.shadowMap.autoUpdate
   renderer.shadowMap.autoUpdate=false
   carModel.visible=false
   try{cube.update(renderer,scene)}finally{
    carModel.visible=true;renderer.shadowMap.autoUpdate=auto
   }
  }
 }
}
export function positionCamera(cam:T.PerspectiveCamera,car:Car,p:Pose,mode:string,view:number,yaw:number,pitch:number){
 const q=mode==='drive'?p:{...p,a:p.a+yaw}
 let a=mode==='drive'?q.a+yaw:q.a
 let [x,z]=at(q),y=q.y,tilt=pitch,inc=0
 if(mode==='drive'){
  if(view===2){
   const chase={...p,a}
   let distance=1
   for(let d=1;d<7.22;d+=.2){
    const [cx,cz]=at(chase,-d)
    if(car.w.hit(cx,cz,p.y+1.2+.32*d,.18,false,.3))break
    distance=d
   }
   ;[x,z]=at(chase,-distance);y+=1.28+.32*distance+pitch*-.7;tilt-=.231
  }else{
   const f=view===1?1.05:.064,r=view===1?0:-.366
   const attitude=suspension(car,p)
   ;[x,z]=at(p,f,r);y=attitude.y+(view===1?1.17:1.18)+attitude.pitch*f+attitude.roll*r
   inc=attitude.roll*.5
   tilt+=attitude.pitch-(view===1?.029:.008)
  }
 }else if(mode==='walk')y+=1.69
 cam.position.set(x,y,z);cam.rotation.set(clamp(tilt,-1.57,1.57),-a,inc,'YXZ')
}
