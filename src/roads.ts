import {streets} from './streets-2026.ts'
import {prepareDecks,roadway} from './grading.ts'
import * as T from 'three'
import {roadMaterial} from './road-surface.ts'

type P=[number,number]
type V=[number,number,number]
type Ground=(x:number,z:number)=>number
type Road = {
  id:string,baseId:string,kind:string,drive:boolean,pts:P[],nodes:string[],offset:number[],
  width:number,lanes:number,surface:string,deckEstimate?:number,tunnel:boolean,bridge:boolean,oneway:number,junction?:string
}
export function roadHeight(road:Road,i:number,ground:Ground):number{
  return ground(...road.pts[i])+.06+(road.offset?.[i]||0)
}
const mix=(a:number,b:number,t:number)=>a+(b-a)*t
const lerp=(a:V,b:V,t:number):V=>[mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t)]
const dist=(a:P,b:P)=>Math.hypot(a[0]-b[0],a[1]-b[1])
const up=(a:V,h:number):V=>[a[0],a[1]+h,a[2]]
const shift=(a:V,dx:number,dz:number,d:number,h=0):V=>[a[0]+dx*d,a[1]+h,a[2]+dz*d]
const dir=(a:P,b:P):P=>{
  const len=dist(a,b)||1
  return [(b[0]-a[0])/len,(b[1]-a[1])/len]
}
const palette=new Map<number,T.Color>()
function color(v:number){
  if(!palette.has(v)) palette.set(v,new T.Color(v))
  return palette.get(v)!
}

// Reuse the same staging buffers across tiles. Only finish() creates permanent,
// exact-size attributes. Large arrays are bounded by the busiest single tile.
function grow(a:Float32Array){
  const larger=new Float32Array(a.length*2)
  larger.set(a)
  return larger
}
class Batch {
  count=0
  private pos=new Float32Array(3072)
  private rgb=new Float32Array(3072)
  private uv=new Float32Array(2048)
  private layer:Float32Array
  private indices=new Uint32Array(3072)
  private used=0
  constructor(pavement=false){
    if(pavement)this.layer=new Float32Array(4096)
  }
  vertex(a:V,c:number,shade=1,u=a[0]/7.5,v=a[2]/7.5,lateral=0,along=0,half=50,kind=0) {
    const i=this.count++,j=i*3
    if(j===this.pos.length){
      this.pos=grow(this.pos);this.rgb=grow(this.rgb);this.uv=grow(this.uv)
      if(this.layer)this.layer=grow(this.layer)
    }
    const col=color(c)
    this.pos[j]=a[0];this.pos[j+1]=a[1];this.pos[j+2]=a[2]
    this.rgb[j]=col.r*shade;this.rgb[j+1]=col.g*shade;this.rgb[j+2]=col.b*shade
    this.uv[2*i]=u;this.uv[2*i+1]=v
    if(this.layer){
      this.layer[4*i]=lateral;this.layer[4*i+1]=along
      this.layer[4*i+2]=half;this.layer[4*i+3]=kind
    }
    return i
  }
  tri(a:number,b:number,c:number){
    if(this.used===this.indices.length){
      const next=new Uint32Array(this.used*2)
      next.set(this.indices)
      this.indices=next
    }
    this.indices[this.used++]=a;this.indices[this.used++]=b;this.indices[this.used++]=c
  }
  face(a:number,b:number,c:number,d:number){
    this.tri(a,b,c);this.tri(a,c,d)
  }
  quad(a:V,b:V,c:V,d:V,col:number,shade=1){
    if(col===paint){
      const half=Math.hypot(b[0]-a[0],b[2]-a[2])*.5
      const len=Math.hypot(d[0]-a[0],d[2]-a[2])
      const n=this.vertex(a,col,shade,undefined,undefined,-half,0,half,2)
      this.vertex(b,col,shade,undefined,undefined,half,0,half,2)
      this.vertex(c,col,shade,undefined,undefined,half,len,half,2)
      this.vertex(d,col,shade,undefined,undefined,-half,len,half,2)
      this.face(n,n+1,n+2,n+3)
      return
    }
    const n=this.vertex(a,col,shade)
    this.vertex(b,col,shade); this.vertex(c,col,shade); this.vertex(d,col,shade)
    this.face(n,n+1,n+2,n+3)
  }
  // Closed rectangular beam, bottom open on the ground.
  bar(a:V,b:V,w:number,h:number,c:number){
    const len=Math.hypot(b[0]-a[0],b[2]-a[2])||1
    const dx=(a[2]-b[2])/len, dz=(b[0]-a[0])/len
    const p=shift(a,dx,dz,w/2), q=shift(b,dx,dz,w/2)
    const r=shift(b,dx,dz,-w/2), s=shift(a,dx,dz,-w/2)
    const A=up(p,h), B=up(q,h), C=up(r,h), D=up(s,h)
    this.quad(p,q,B,A,c,.8); this.quad(r,s,D,C,c,.8); this.quad(A,B,C,D,c)
    this.quad(q,r,C,B,c,.68); this.quad(s,p,A,D,c,.68)
  }
  post(p:V,w:number,h:number,c:number){
    this.bar([p[0]-w/2,p[1],p[2]],[p[0]+w/2,p[1],p[2]],w,h,c)
  }
  finish(parent:T.Object3D,mat:T.Material,cast=false){
    const n=this.count
    if(!n)return
    const geo=new T.BufferGeometry()
    geo.setAttribute('position',new T.BufferAttribute(this.pos.slice(0,n*3),3))
    geo.setAttribute('color',new T.BufferAttribute(this.rgb.slice(0,n*3),3))
    geo.setAttribute('uv',new T.BufferAttribute(this.uv.slice(0,n*2),2))
    if(this.layer)geo.setAttribute('roadLayer',new T.BufferAttribute(this.layer.slice(0,n*4),4))
    const indices=this.indices.subarray(0,this.used)
    geo.setIndex(new T.BufferAttribute(n>65535?indices.slice():new Uint16Array(indices),1))
    this.used=0;this.count=0
    geo.computeVertexNormals()
    geo.computeBoundingSphere()
    const mesh=new T.Mesh(geo,mat)
    mesh.castShadow=cast;mesh.receiveShadow=true;mesh.matrixAutoUpdate=false
    parent.add(mesh)
    return mesh
  }
}
function miter(pts:P[],i:number):P{
  const u=dir(pts[Math.max(i-1,0)],pts[i])
  const v=dir(pts[i],pts[Math.min(i+1,pts.length-1)])
  const t=1/Math.max(.6,1+u[0]*v[0]+u[1]*v[1])
  return [-(u[1]+v[1])*t,(u[0]+v[0])*t]
}
const asphalt=0x74767a,paint=0xebe8d8,steel=0x869296
function ribbons(r:Road,b:Batch,ground:Ground,degree:Map<string,number>){
  const {pts,width,drive}=r
  const half=width/2
  const soil=['ground','gravel','sand','unpaved'].includes(r.surface)
  const paved=r.surface==='paving_stones'||r.surface==='sett'
  const slab=r.surface==='concrete'||(!drive&&!r.surface&&r.kind==='footway')
  const kind=soil?5:paved?3:slab?8:drive?1:4
  const col=soil?0xb49c77:paved?0xa59e94:slab?0x9f9c95:drive?asphalt:r.kind==='path'?0xaaa18d:0x93918d
  const marking=drive && !['service','living_street','track'].includes(r.kind) && !soil
  const divisions=marking?Math.max(2,r.lanes*4):Math.max(1,Math.ceil(width/2.6))
  let length=0
  for(let i=1;i<pts.length;i++){
    const a=pts[i-1],end=pts[i],len=dist(a,end)
    if(len<.001) continue
    const count=Math.ceil(len/3.1), ma=miter(pts,i-1), mb=miter(pts,i)
    const h0=r.offset[i-1],h1=r.offset[i]
    const surface=(t:number,d:number,extra=0):V=>{
      const x=mix(a[0],end[0],t)+mix(ma[0],mb[0],t)*d
      const z=mix(a[1],end[1],t)+mix(ma[1],mb[1],t)*d
      const y=roadway(r,i,t,x,z,ground)
      return [x,y+(drive?.06:.04)+extra,z]
    }
    for(let j=0;j<count;j++){
      const ta=j/count,tb=(j+1)/count
      const start=b.count
      for(let k=0;k<=divisions;k++){
        const side=k*width/divisions-half
        const edge=drive&&(k===0 || k===divisions)
        const tone=edge?.82:marking&&k%2?.918:1
        b.vertex(surface(ta,side),col,tone,undefined,undefined,side,length+ta*len,half,kind)
        b.vertex(surface(tb,side),col,tone,undefined,undefined,side,length+tb*len,half,kind)
        if(k>0){
          const n=start+2*k
          b.face(n-2,n,n+1,n-1)
        }
      }
      const h=mix(h0,h1,(j+.5)/count)
      if(r.bridge||h>.08||Math.min(h0,h1)<-.14){
        const section=(t:number,d:number)=>surface(t,d)
        for(const side of [-half,half]){
          const p=section(ta,side),q=section(tb,side)
          const slope=(t:number)=>r.tunnel?(drive?5.15:2.65):r.bridge?-.83:-mix(h0,h1,t)-.08
          b.quad(p,q,up(q,slope(tb)),up(p,slope(ta)),0x9a9892,.78)
          if(Math.min(h0,h1)<-.14&&!r.tunnel){
            // Cover the remainder of the four-metre terrain cells removed at a portal.
            const outer=(v:V,t:number):V=>{
              const x=v[0]+Math.sign(side)*mix(ma[0],mb[0],t)*4.4
              const z=v[2]+Math.sign(side)*mix(ma[1],mb[1],t)*4.4
              return [x,ground(x,z)-.077,z]
            }
            b.quad(up(p,slope(ta)),up(q,slope(tb)),outer(q,tb),outer(p,ta),0x8d8b83)
          }
          if(r.bridge||h>.6){
            b.bar(p,q,.25,.57,0xb3b2ab)
            b.bar(up(p,.71),up(q,.71),.15,.11,steel)
          }
          if(r.tunnel)b.bar(up(p,drive?4.3:2.25),up(q,drive?4.3:2.25),.16,.15,0xffecb9)
        }
        if(Math.min(h0,h1)<-.14&&!r.tunnel&&(j===0||j===count-1)){
          for(const t of [ta,tb]){
            if(t>0&&t<1||mix(h0,h1,t)<-.15)continue
            const d=t===0?-1:1
            const u=dir(a,end),p=surface(t,-half),q=surface(t,half)
            const extend=(p:V):V=>{
              const x=p[0]+d*4.4*u[0],z=p[2]+d*4.4*u[1]
              return [x,ground(x,z)-.059,z]
            }
            b.quad(up(p,-.03),up(q,-.03),extend(q),extend(p),col)
          }
        }
        if(r.bridge||r.tunnel){
          const roof=r.bridge?-.83:drive?5.15:2.65
          b.quad(surface(ta,-half,roof),surface(tb,-half,roof),surface(tb,half,roof),surface(ta,half,roof),0x8b8c87,.72)
        }
      }
      if(!marking)continue
      const left=(degree.get(r.nodes[i-1])||0)>2?Math.min(len/2,4):0
      const right=(degree.get(r.nodes[i])||0)>2?Math.min(len/2,4):0
      const from=Math.max(ta*len,left),to=Math.min(tb*len,len-right)
      if(to<=from)continue
      function stripe(d:number,m:number,n:number,w=.12){
        if(n<=m)return
        const ta=m/len,tb=n/len
        b.quad(surface(ta,d-w/2,.018),surface(ta,d+w/2,.018),surface(tb,d+w/2,.018),surface(tb,d-w/2,.018),paint)
      }
      if(width>5.2||r.bridge){
        stripe(-half+.25,from,to);stripe(half-.25,from,to)
      }
      for(let k=1;k<r.lanes;k++){
        const d=width*k/r.lanes-half
        if(r.oneway===0&&k===r.lanes/2&&r.lanes>2){stripe(d-.14,from,to);stripe(d+.14,from,to)}
        else{
          const cycle=9, phase=Math.floor((length+from)/cycle)*cycle-length
          stripe(d,from,Math.min(to,phase+3))
          if(phase+cycle<to) stripe(d,phase+cycle,to)
        }
      }
    }
    length+=len
  }
}

// Conform long faces to the same sampled ground as the suspension.
function patch(b:Batch,site:any,ground:Ground,h:number,c:number){
  const kind=site.surface==='paving_stones'?3:site.surface==='concrete'?8:c===asphalt||c===0x898a88?7:0
  const rings:P[][]=[site.pts,...(site.holes||[])]
  const loops=rings.map(r=>r.slice(0,-1).map(([x,z])=>new T.Vector2(x,z)))
  if(loops[0].length<3)return
  const indices=T.ShapeUtils.triangulateShape(loops[0],loops.slice(1))
  const pts=loops.flat()
  const lookup=new Map<number,number>()
  function index(p:T.Vector2){
    const k=Math.round(p.x*1000)*10000000+Math.round(p.y*1000)
    let i=lookup.get(k)
    if(i===undefined){i=b.vertex([p.x,ground(p.x,p.y)+h,p.y],c,1,undefined,undefined,p.x,p.y,4096,kind);lookup.set(k,i)}
    return i
  }
  function add(a:T.Vector2,x:T.Vector2,y:T.Vector2,depth=0){
    const u=a.distanceToSquared(x),v=x.distanceToSquared(y),w=y.distanceToSquared(a)
    const m=Math.max(u,v,w)
    if(m>23&&depth<14){
      const [p,q,r]=u===m?[a,x,y]:v===m?[x,y,a]:[y,a,x]
      const s=p.clone().lerp(q,.5)
      add(p,s,r,depth+1);add(s,q,r,depth+1)
    }else{
      b.tri(index(a),index(y),index(x))
    }
  }
  for(const [i,j,k] of indices)add(pts[i],pts[j],pts[k])
}


function kerb(points:P[],b:Batch,ground:Ground){
  // The original width, top height and openings are retained. Half-centimetre
  // grooves read as separate kerbstones without one draw call per metre.
  let last=-1,along=0
  const section=(x:number,z:number,nx:number,nz:number,t:number)=>{
    const y=ground(x,z)
    const n=b.count
    const point=(s:number,h:number,c:number,v:number)=>b.vertex(
      [x+s*nx,y+h,z+s*nz],c,1,v*.30,t*.30,v,t,.084,6)
    point(-.084,.012,0x575551,-.229)
    point(-.084,.155,0x8c8b84,-.087)
    point(-.071,.170,0xb4b1aa,-.071)
    point(.071,.170,0xb4b1aa,.071)
    point(.084,.155,0x8c8b84,.087)
    point(.084,.012,0x575551,.229)
    if(last>=0)for(let k=0;k<5;k++)b.face(last+k,n+k,n+k+1,last+k+1)
    last=n
  }
  for(let i=1;i<points.length;i++){
    const a=points[i-1],q=points[i],len=dist(a,q),count=Math.ceil(len/3.2)
    const ma=miter(points,i-1),mb=miter(points,i)
    if(i===1)section(a[0],a[1],ma[0],ma[1],0)
    for(let j=1;j<=count;j++){
      const t=j/count
      section(mix(a[0],q[0],t),mix(a[1],q[1],t),mix(ma[0],mb[0],t),mix(ma[1],mb[1],t),along+t*len)
    }
    along+=len
  }
}

function fenceTexture(){
  const canvas=document.createElement('canvas')
  canvas.width=256;canvas.height=128
  const ctx=canvas.getContext('2d')!
  ctx.fillStyle='#d8deda';ctx.fillRect(0,0,5,128)
  for(let i=0;i<16;i++)ctx.fillRect(i*16+1,0,2,128)
  ctx.fillRect(0,12,256,3);ctx.fillRect(0,111,256,3)
  const map=new T.CanvasTexture(canvas)
  map.wrapS=T.RepeatWrapping;map.anisotropy=4
  return map
}
function objects(s:any,b:Batch,f:Batch,gates:Batch[],ground:Ground,roads:Map<string,Road>){
  const {pts,kind,rid}=s
  const r=roads.get(rid)
  const at=(p:P,h=0):V=>[p[0],ground(...p)+h+(r?r.offset[s.i]:0),p[1]]
  const p=at(pts[0],.058)
  const dx=s.dx??1,dz=s.dz??0
  const side=(d:number,h=0,t=0):V=>shift(shift(p,-dz,dx,d,h),dx,dz,t)
  if(pts.length>1){
    const fence=kind==='fence' && !['concrete','wood','metal_plate'].includes(s.style)
    let u=0
    for(let i=1;i<pts.length;i++){
      const a=at(pts[i-1],-.09),q=at(pts[i],-.09)
      const len=dist(pts[i-1],pts[i]), count=Math.ceil(len/4.5)
      let v=a
      for(let j=0;j<count;j++){
        const y=lerp(a,q,(j+1)/count);y[1]=ground(y[0],y[2])-.09
        const height=s.height+.09
        if(fence){
          const end=u+len/count/2.8
          const n=f.vertex(v,0x44504f,1,u,1)
          f.vertex(y,0x44504f,1,end,1)
          f.vertex(up(y,height),0x44504f,1,end,0)
          f.vertex(up(v,height),0x44504f,1,u,0)
          f.face(n,n+1,n+2,n+3)
          u=end
        }else if(kind==='chain'||kind==='guard_rail'||kind==='handrail'){
          b.bar(up(v,height-.12),up(y,height-.12),.085,.12,steel)
          b.post(v,.1,height,steel)
        }else b.bar(v,y,s.radius*2,height,s.style==='granite'?0x785d54:kind==='retaining_wall'?0x97918a:0xaba9a3)
        v=y
      }
    }
    return
  }
  if(kind==='bridge_pier'){
    b.bar(side(-1.25,-.3),side(1.25,-.3),1.34,s.height+.32,0xaaa79e)
    const w=s.width*.36
    b.bar(side(-w,s.height-.82),side(w,s.height-.82),1.88,.9,0xb7b6ac)
    return
  }
  if(['gate','lift_gate','sliding_gate','swing_gate','chain','toll_booth','yes'].includes(kind)){
    const h=kind==='lift_gate'?1:1.35
    const left=-s.width/2,right=-left
    for(const d of [left,right])b.post(side(d),.22,h+.1,kind==='lift_gate'?0xd77b1b:0x43504f)
    const closed=s.virtual?gates[1]:b
    const n=Math.ceil(s.width/.56)
    if(kind==='lift_gate'){
      for(let i=0;i<n;i++){
        const color=i%2?0xd03523:0xf5f1df
        closed.bar(side(left+i*s.width/n,h),side(left+(i+1)*s.width/n,h),.09,.105,color)
        if(s.virtual)gates[0].post(side(left,h+i*s.width/n),.105,s.width/n,color)
      }
    }else{
      for(const d of [0,.6,1.16])closed.bar(side(left,d+.1),side(right,d+.1),.07,.065,0x344446)
      for(let i=1;i<n*3;i++)closed.post(side(left+s.width*i/(n*3)),.04,h,0x36484b)
    }
    return
  }
  if(kind==='bench'){
    for(const d of [-.65,.65])b.post(side(d),.09,.47,0x344248)
    for(const d of [-.2,0,.2])b.bar(side(-.86,.43,d),side(.86,.43,d),.16,.055,0x996743)
    for(const h of [.58,.72,.86])b.bar(side(-.86,h,-.21),side(.86,h,-.21),.06,.115,0xb07e4a)
    return
  }
  if(kind==='street_lamp'){
    b.post(p,.15,7.65,steel); b.bar(side(0,7.55),side(1.2,7.55),.17,.13,steel)
    b.bar(side(.96,7.47),side(1.6,7.47),.32,.09,0xe1e5db)
    return
  }
  if(kind==='bus_stop'){
    b.post(p,.075,2.86,steel)
    b.bar(side(-.34,2.22),side(.34,2.22),.075,.7,0x1558a4)
    b.bar(side(-.24,2.36),side(.24,2.36),.09,.43,0xf7faf7)
    b.bar(side(-.18,2.46),side(.18,2.46),.098,.18,0x172836)
    return
  }
  if(kind==='waste_basket'||kind==='waste_disposal'||kind==='bicycle_parking'){
    b.post(p,s.radius*1.5,.89,0x44665c);b.post(up(p,.89),s.radius*1.6,.095,0x87958a);return
  }
  b.post(p,s.radius*1.7,.7,0x454c50);b.post(up(p,.59),s.radius*1.75,.065,0xf8f4dd)
}
function crossings(s:any,b:Batch,ground:Ground,roads:Map<string,Road>){
  const r=roads.get(s.rid)
  if(!r)return
  const {dx,dz,width,kind}=s
  const [x,z]=s.pts[0]
  const pt=(d:number,t:number,h=.088):V=>{
    const X=x-dz*d+dx*t,Z=z+dx*d+dz*t
    return [X,ground(X,Z)+r.offset[s.i]+h,Z]
  }
  const half=width/2
  if(kind==='crossing'&&!['unmarked','no'].includes(s.markings)){
    const n=Math.max(1,Math.floor(width/.92))
    for(let j=0;j<n;j++){
      const d=width*((j+.5)/n-.5)
      b.quad(pt(d-.24,-1.8),pt(d+.24,-1.8),pt(d+.24,1.8),pt(d-.24,1.8),paint)
    }
  } else if(kind==='bump'){
    for(let j=0;j<width-.5;j+=.5)b.bar(pt(j-half,0),pt(j-half+.5,0),.35,.048,j%1?0x38393d:0xe1b751)
  } else if(kind==='traffic_signals'){
    for(const d of [half+.6,-half-.6]){
      const p=pt(d,0)
      b.post(p,.105,3.34,steel)
      b.post(up(p,2.24),.37,1.04,0x232929)
      for(let j=0;j<3;j++)b.post(up(p,2.32+.325*j),.38,.21,[0x42a46f,0x4b482b,0x592c26][j])
    }
  }else if(kind==='stop')b.quad(pt(0,-.17),pt(half,-.17),pt(half,.17),pt(0,.17),paint)
}

// Every tunnel mouth needs a short apron over the end of the terrain cut.
// For a clipped ramp, close the off-map section instead.
function apron(r:Road,i:number,b:Batch,ground:Ground){
  const p=r.pts[i],q=r.pts[i?i-1:1],w=r.width/2+4.6
  const [dx,dz]=dir(p,q)
  const point=(d:number,t:number):V=>{
    const x=p[0]+dx*t-dz*d,z=p[1]+dz*t+dx*d
    return [x,ground(x,z)-.069,z]
  }
  const len=w+1, sign=r.tunnel?1:-1
  for(let k=0;k<4;k++)for(let m=0;m<4;m++){
    const a=w*(k/2-1),b1=w*((k+1)/2-1)
    const t=len*m*.25*sign,t1=len*(m+1)*.25*sign
    b.quad(point(a,t),point(b1,t),point(b1,t1),point(a,t1),0x95928a)
  }
  const left=point(-r.width/2,0),right=point(r.width/2,0)
  const dy=r.tunnel?r.offset[i]+(r.drive?5.23:2.73):r.offset[i]
  b.quad(left,right,up(right,dy),up(left,dy),0xb4b1aa)
}

type RoadTile={
  x:number,z:number,ways:Road[],kerbs:P[][],fills:P[][],aprons:[Road,number][],
  parking:any[],sites:any[],crossings:any[],barriers:any[]
}
function roadTiles(data:any,roads:Map<string,Road>){
  const cells=new Map<number,RoadTile>()
  const size=300
  function cell(p:P){
    const x=Math.floor(p[0]/size),z=Math.floor(p[1]/size),k=x+100*z
    if(!cells.has(k))cells.set(k,{
      x:(x+.5)*size,z:(z+.5)*size,ways:[],kerbs:[],fills:[],parking:[],sites:[],aprons:[],crossings:[],barriers:[]
    })
    return cells.get(k)!
  }
  // Group input references only. Keep the same tile ownership and draw order
  // within each material as the original street, crossing and prop passes.
  for(const r of roads.values())cell(r.pts[r.pts.length>>1]).ways.push(r)
  for(const pts of data.curbs||[])cell(pts[pts.length>>1]).kerbs.push(pts)
  for(const pts of data.fills||[])cell(pts[0]).fills.push(pts)
  for(const s of data.parking||[])cell(s.pts[0]).parking.push(s)
  for(const s of data.sites||[])cell(s.pts[0]).sites.push(s)
  // Keep storefront paving with the surrounding road tile, including its slope and material.
  const byId=new Map<string,{ring:P[]}>((data.buildings||[]).map((b:any)=>[b.id,b]))
  for(const street of streets)for(const [id,a,b,u0,u1,d0,d1,surface] of street.paving||[]){
    const ring=byId.get(id)?.ring
    if(!ring?.[a]||!ring[b])continue
    const [x,z]=ring[a],dx=ring[b][0]-x,dz=ring[b][1]-z,len=Math.hypot(dx,dz)
    if(len<.1)continue
    const at=(u:number,d:number):P=>[x+(dx*u-dz*d)/len,z+(dz*u+dx*d)/len]
    const pts=[at(u0,d0),at(u1,d0),at(u1,d1),at(u0,d1),at(u0,d0)]
    cell(pts[0]).sites.push({pts,surface,kind:surface==='asphalt'?'parking':'pedestrian',frontage:true})
  }
  for(const r of roads.values()){
    if(!r.tunnel&&r.offset.every(h=>h>-.14))continue
    for(const i of [0,r.pts.length-1]){
      if(r.tunnel||r.nodes[i].startsWith('-'))cell(r.pts[i]).aprons.push([r,i])
    }
  }
  for(const s of data.crossings||[])cell(s.pts[0]).crossings.push(s)
  for(const s of data.barriers||[]){
    // Berzarina 30V has a separate transparent screen. Its original barrier
    // remains in data.barriers for collisions, navigation and the map.
    if(s.id==='w1376132572'&&s.kind==='wall')continue
    // The gated driveway and the first span at No. 32 have modeled ironwork.
    if(s.id==='w128979007')continue
    // Вдоль церкви уже построена сквозная ограда. Сохраняем линию коллизии и стены соседнего участка.
    if(s.id==='w69858615#1'){
      const start:[number,number]=[-374.8,-3586.1]
      const rest={...s,pts:[start,...s.pts.slice(2)]}
      cell(start).barriers.push(rest)
      continue
    }
    const line=s.id==='w94711901'?{...s,pts:s.pts.slice(1)}:s
    cell(line.pts[0]).barriers.push(line)
  }
  return cells.values()
}

function roadMeshes(group:T.Group,data:any,ground:Ground,roadMat:T.Material,plain:T.Material,fenceMat:T.Material){
  const gates=[new Batch(),new Batch()]
  const roads=new Map<string,Road>()
  const degree=new Map<string,number>()
  for(const r of data.roads as Road[]){
    roads.set(r.id,r)
    if(r.drive)r.nodes.forEach((n,i)=>degree.set(n,(degree.get(n)||0)+(i===0||i===r.nodes.length-1?1:2)))
  }
  const base=new Batch(true),curbs=new Batch(true),props=new Batch(),fences=new Batch()
  const batches=Array.from(roadTiles(data,roads),tile=>{
    for(const r of tile.ways)ribbons(r,base,ground,degree)
    for(const pts of tile.kerbs)kerb(pts,curbs,ground)
    for(const pts of tile.fills)patch(base,{pts},ground,.046,asphalt)
    for(const s of tile.parking)patch(base,s,ground,.037,0x898a88)
    for(const s of tile.sites){
      const sports=s.kind==='pitch',play=s.kind==='playground',walk=s.kind==='footway'||s.kind==='pedestrian'
      patch(base,s,ground,s.frontage?(walk?.026:.016):.033,sports?0x78987c:play?0xb87b61:walk?0xaca8a1:asphalt)
    }
    for(const [r,i] of tile.aprons)apron(r,i,base,ground)
    for(const s of tile.crossings)crossings(s,base,ground,roads)
    for(const s of tile.barriers)objects(s,s.kind==='bridge_pier'?base:props,fences,gates,ground,roads)
    return {
      x:tile.x,z:tile.z,street:base.finish(group,roadMat),
      k:curbs.finish(group,roadMat,true),p:props.finish(group,plain,true),f:fences.finish(group,fenceMat)
    }
  })
  const mobile=gates.map(b=>b.finish(group,plain,true))
  return {batches,mobile}
}

export function buildRoads(scene:T.Scene,data:any,ground:Ground){
  prepareDecks(data.roads)
  const group=new T.Group();group.name='Улицы и проезды';scene.add(group)
  const surface=roadMaterial(),roadMat=surface.material
  const plain=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
  const fenceMat=new T.MeshLambertMaterial({map:fenceTexture(),vertexColors:true,side:T.DoubleSide,alphaTest:.35})
  const {batches,mobile}=roadMeshes(group,data,ground,roadMat,plain,fenceMat)
  function update(x:number,z:number,fast:boolean,strict=false,evening=false){
    surface.update(evening,fast)
    if(mobile[0])mobile[0].visible=!strict
    if(mobile[1])mobile[1].visible=strict
    const reachScale=scene.fog instanceof T.FogExp2?Math.max(1,.00135/scene.fog.density):1
    for(const c of batches){
      if(c.street){
        const s=c.street.geometry.boundingSphere!
        c.street.visible=(s.center.x-x)**2+(s.center.z-z)**2<((fast?1330:1860)*reachScale+s.radius)**2
      }
      const near=Math.hypot(x-c.x,z-c.z)<(fast?450:730)
      if(c.k)c.k.visible=near
      if(c.p)c.p.visible=near
      if(c.f)c.f.visible=near
    }
  }
  update(0,0,false)
  return update
}
