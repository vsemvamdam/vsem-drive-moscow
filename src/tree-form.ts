import * as T from 'three'
import {treeRandom} from './tree-material.ts'

const V=T.Vector3,tau=2*Math.PI
type Point=T.Vector3
const offset=(p:Point,a:number,r:number,h:number)=>new V(p.x+Math.cos(a)*r,p.y+h,p.z+Math.sin(a)*r)
const mix=(p:Point,q:Point,t:number)=>p.clone().lerp(q,t)

// Keep shoots within the sampled crown. Bend the tips progressively rather
// than projecting several consecutive rows onto one cylindrical surface.
function constrain(p:Point){
  const q=p.clone()
  const r=Math.hypot(q.x,q.z)
  if(r>2.85){
    const s=(2.85+1.45*Math.tanh((r-2.85)/1.45))/r
    q.x*=s;q.z*=s
  }
  if(q.y>12.9)q.y=12.9+1.1*Math.tanh((q.y-12.9)/1.1)
  return q
}

class Surface{
  p:number[]=[]
  n:number[]=[]
  uv:number[]=[]
  c:number[]=[]
  radial:number[]=[]
  triangles:number[]=[]
  vertex(p:Point,n:Point,u:number,v:number,light:number){
    this.p.push(p.x,p.y,p.z)
    this.n.push(n.x,n.y,n.z)
    this.uv.push(u,v)
    this.c.push(light,light,light)
  }
  geometry(){
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(this.p,3))
    g.setAttribute('normal',new T.Float32BufferAttribute(this.n,3))
    g.setAttribute('uv',new T.Float32BufferAttribute(this.uv,2))
    g.setAttribute('color',new T.Float32BufferAttribute(this.c,3))
    if(this.radial.length)g.setAttribute('radial',new T.Float32BufferAttribute(this.radial,3))
    g.setIndex(this.triangles)
    return g
  }
}

// Parallel transport along a crooked branch keeps the bark continuous.
function sweep(wood:Surface,path:Point[],radii:number[],sides:number,root=false){
  path=path.map(constrain)
  let u=new V(1,0,0),length=0
  if(Math.abs(path[1].clone().sub(path[0]).normalize().x)>.8)u.set(0,0,1)
  for(let i=0;i<path.length;i++){
    const p=path[i],r=radii[i],start=wood.p.length/3
    const axis=path[Math.min(i+1,path.length-1)].clone().sub(path[Math.max(0,i-1)]).normalize()
    const v=axis.clone().cross(u).normalize()
    u=v.clone().cross(axis)
    if(i)length+=path[i-1].distanceTo(p)
    for(let k=0;k<=sides;k++){
      const a=k*tau/sides
      const n=u.clone().multiplyScalar(Math.cos(a)).addScaledVector(v,Math.sin(a))
      const flare=root?(.05+Math.max(0,1-p.y)*.16)*Math.cos(5*a+i*.17):.02*Math.cos(3*a)
      const d=n.clone().multiplyScalar(r*(1+flare))
      const light=.33+.59*Math.min(1,Math.max(p.y,0)/1.21)-.24*Math.min(1,p.y/6)
      wood.vertex(p.clone().add(d),n,k/sides*(root?1:.4),length*.86,light)
      wood.radial.push(d.x,d.y,d.z)
      if(i&&k<sides){
        const b=start+k,f=b-sides-1
        wood.triangles.push(f,f+1,b,b,f+1,b+1)
      }
    }
  }
}

function spray(surface:Surface,rand:()=>number,p:Point,a:number,pitch:number,size:number,tier:number){
  const up=offset(new V(),a,Math.cos(pitch),Math.sin(pitch))
  const side=offset(new V(),a+Math.PI/2,1,0).applyAxisAngle(up,(rand()-.5)*2.86)
  const bend=up.clone().cross(side)
  const width=size*(.78+.47*rand()),shade=.84+rand()*.28
  const tile=rand()>.5?.5:0,v=tier===0?.5:0
  const rows=tier===0?2:1
  for(let i=0;i<=rows;i++){
    const t=i/rows
    const center=p.clone().addScaledVector(up,size*t).addScaledVector(bend,size*.36*t*(1-t))
    center.y-=size*.13*t*t
    const start=surface.p.length/3
    for(const j of [-1,1]){
      const q=constrain(center.clone().addScaledVector(side,width*.5*j))
      const r=Math.hypot(q.x,q.z)
      const n=new V(q.x*.69,1.65+(q.y-8)*.36,q.z*.69).addScaledVector(bend,.61).normalize()
      const light=shade*(.43+Math.max(0,q.y-4)*.048+.11*Math.min(4.3,r))*(.77+.37*t)
      surface.vertex(q,n,tile+(j===1?.499:.001),v+.001+t*.498,light)
    }
    if(i)surface.triangles.push(start-2,start-1,start,start,start-1,start+1)
  }
}

// One deterministic skeleton at all three distances. The model is normalized
// to 14 m height, 4.3 m crown radius and 21 cm trunk radius at breast height.
export function treeForm(index:number){
  const rand=treeRandom(56877+index*25149)
  const levels=[0,1,2].map(i=>({wood:new Surface(),green:new Surface(),roll:treeRandom(51513+1451*index+i*911)}))
  const [near,mid,far]=levels
  const base=2.05+rand()*1.68,lean=rand()*tau,drift=.38+rand()*.8,twist=rand()*tau
  const spread=.74+rand()*.25,density=11+Math.floor(rand()*4)
  const trunk=[new V(0,-.38,0),new V(),new V(.015,.38,-.006)]
  const radii=[.364,.318,.247]
  for(let i=0;i<=10;i++){
    const t=i/10
    const center=offset(new V(),lean,drift*Math.pow(t,1.3),1.25+11.11*t)
    trunk.push(offset(center,twist+i*1.38,.045+.15*rand()*t,0))
    radii.push(.21*(1-.32*t-.62*t*t))
  }
  sweep(near.wood,trunk,radii,16,true)
  // Short fluted buttresses blend the trunk into the sloping ground.
  for(let j=0;j<5;j++){
    const a=j*tau/5+twist
    const neck=offset(trunk[1],a,.163,.57+.18*Math.cos(a))
    const root=offset(trunk[1],a,.295,.084)
    const tip=offset(trunk[1],a+.13,.52+.09*Math.sin(a*4),-.18)
    sweep(near.wood,[neck,root,tip],[.073,.128,.042],6)
  }
  sweep(mid.wood,trunk,radii,7,true)
  sweep(far.wood,[trunk[0],trunk[6],trunk[11]],[.245,.18,.065],4,true)
  function cluster(tier:number,p:Point,a:number,pitch:number,count:number,size:number){
    const {green,roll}=levels[tier]
    for(let i=0;i<count;i++){
      const angle=a+(i===0?0:((i%2)?-1:1)*(.46+roll()*1.46))
      spray(green,roll,p,angle,pitch+(roll()-.54)*1.63,size*(.83+roll()*.34),tier)
    }
  }
  for(let i=0;i<density;i++){
    const t=(i+.77*rand())/density,a=twist+i*2.4+.85*rand()
    const h=base+(10.36-base)*t
    const y=(h-1.25)/1.111,k=Math.floor(y)+3
    const start=mix(trunk[k],trunk[k+1],y%1)
    const span=(2.03+.95*rand())*(1-.53*t*t)
    const lift=1.18+(1-t)*rand()*2.7+.61*t
    const end=offset(start,a,span,lift)
    const joint=offset(mix(start,end,.37),a+1.6,(rand()-.5)*.69,.46*rand())
    const elbow=offset(mix(joint,end,.52),a-1.6,(rand()-.5)*.57,(rand()-.62)*.67)
    const r=(.099+.04*rand())*(1-.61*t)
    sweep(near.wood,[start,joint,elbow,end],[r,r*.76,r*.48,.016],7)
    sweep(mid.wood,[start,joint,end],[r,r*.78,.017],4)
    cluster(2,joint,a,.69,3,3.68)
    // Small bare forks below the live tips break up the crown silhouette.
    if(rand()<.62){
      const dir=a-1.08
      const dead=offset(joint,dir,.42+.68*rand(),rand()-.4)
      sweep(near.wood,[joint,dead,offset(dead,dir+.35,.39,.28)],[.027,.014,.004],4)
    }
    for(let j=0;j<5;j++){
      const from=j<2?joint:j<4?elbow:end
      const b=a+(j===4?0:(j%2?1:-1)*(.55+rand()*.91))
      const target=offset(from,b,(.44+.69*rand())*spread,rand()*1.39-.12)
      const q=offset(mix(from,target,.49),b+1.57,.32*(rand()-.5),-.21*rand())
      sweep(near.wood,[from,q,target],[r*.37,.023,.009],5)
      sweep(mid.wood,[from,target],[r*.34,.009],3)
      cluster(1,q,b,.48,2,2.27)
      for(let l=0;l<3;l++){
        const origin=l<2?q:target
        const phi=b+(l===2?0:(l?1:-1)*(.6+rand()))
        const tip=offset(origin,phi,.32+.34*rand(),rand()*.94-.29)
        sweep(near.wood,[origin,tip],[.013,.004],4)
        cluster(0,tip,phi,.43,2,1.42)
      }
    }
  }
  const top=trunk[trunk.length-1]
  for(let j=0;j<6;j++){
    const a=j*2.4
    const tip=offset(top,a,.3+.48*rand(),rand()*.44-.14)
    sweep(near.wood,[top,tip],[.018,.005],4)
    cluster(0,tip,a,.85,3,1.55)
    cluster(1,top,a,.81,2,1.92)
  }
  return levels.map(l=>({wood:l.wood.geometry(),green:l.green.geometry()}))
}


