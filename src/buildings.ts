import {observedFacades,mallId} from './streets-2026.ts'
import {streetDetails} from './frontages.ts'
import {facadeMaterials} from './facade-material.ts'
import * as T from 'three'

type P=[number,number]
type V=[number,number,number]
type Door={id:string,p:P,ref:string,kind:string}
type Building={id:string,parent:string,ring:P[],holes:P[][],kind:string,house:string,levels:number,
  base:number,height:number,origin:P,minLevel:number,doors:Door[],cut?:string,material:string,year:number,
  series:string,color:string,roof:string,roofColor:string,roofH:number,zone:string}
type Style={wall:string,frame:string,w:number,h:number,pitch:number,brick?:boolean,panel?:boolean,band?:string,loggia?:boolean}
const styles:Record<string,Style>={
  sails:{wall:'#c98e69',frame:'#316071',w:.58,h:.7,pitch:2.78,brick:true,band:'#a55536'},
  ochre:{wall:'#d9b77f',frame:'#f9f4e8',w:.49,h:.54,pitch:3.06,brick:true,loggia:true},
  limestone:{wall:'#e2cbaa',frame:'#443c36',w:.53,h:.71,pitch:2.71},
  apricot:{wall:'#da9873',frame:'#faf4e7',w:.5,h:.57,pitch:3.1,loggia:true,brick:true},
  ivory:{wall:'#d5c7aa',frame:'#353537',w:.54,h:.67,pitch:3.25},
  graphite:{wall:'#3b3c40',frame:'#222933',w:.65,h:.62,pitch:3.1},
  russet:{wall:'#b65d4a',frame:'#f0ebe2',w:.44,h:.53,pitch:3.26,brick:true},
  panel:{wall:'#d5ccbb',frame:'#f3eede',w:.51,h:.52,pitch:3.12,panel:true,loggia:true},
  slab:{wall:'#dbd4c7',frame:'#f3f3f0',w:.51,h:.51,pitch:3.08,panel:true,band:'#a79d8d',loggia:true},
  brick:{wall:'#dcc6a2',frame:'#f3eee6',w:.48,h:.54,pitch:3.18,brick:true,loggia:true},
  river:{wall:'#bd5d3e',frame:'#413934',w:.51,h:.51,pitch:3.08,brick:true,band:'#f6ede0'},
  recess:{wall:'#dfdcd3',frame:'#5f5953',w:.86,h:.63,pitch:3.1,band:'#fbf7f0'},
  riverBase:{wall:'#e6e2d8',frame:'#413934',w:.51,h:.51,pitch:3.08,panel:true},
  riverBack:{wall:'#ac5538',frame:'#393331',w:.5,h:.51,pitch:3.1,brick:true,band:'#f4e8db'},
  spa:{wall:'#e3d6c3',frame:'#534b42',w:.63,h:.73,pitch:3.21,brick:true,band:'#e7dac6'},
  tower:{wall:'#c6caca',frame:'#8d969a',w:.72,h:.75,pitch:2.8,band:'#6e787c'},
  bay:{wall:'#eee9df',frame:'#403c3b',w:.969,h:.61,pitch:1.28},
  glass:{wall:'#566875',frame:'#b0b5b0',w:.89,h:.81,pitch:2.7,band:'#959e9b'},
  gold:{wall:'#c49a5a',frame:'#a7834b',w:.77,h:.84,pitch:2.87,brick:true},
  campus:{wall:'#f0e5d2',frame:'#555d5f',w:.68,h:.83,pitch:2.21,band:'#c69c70'},
  school:{wall:'#ddd3c4',frame:'#626f70',w:.74,h:.64,pitch:3.45,panel:true},
  hospital:{wall:'#e1ded1',frame:'#edf0ef',w:.64,h:.54,pitch:3.24,panel:true},
  clinic:{wall:'#e9edec',frame:'#838f96',w:.66,h:.58,pitch:3.1,band:'#95afb3'},
  facade:{wall:'#ded6c9',frame:'#eff1ed',w:.56,h:.58,pitch:3.13,loggia:true},
  service:{wall:'#b6ad9d',frame:'#736b5e',w:.33,h:.27,pitch:4.25,brick:true},
  garage:{wall:'#a79e8d',frame:'#475358',w:.85,h:.74,pitch:3.26}
}
const river=new Set(['r6574622','r6552080','r6575532','r6566123','r6575531','r6578046'])
const towers=new Set(['r10017968','r10017969','r10017970','r14468987'])
const surveyed:Record<string,string>={
  w38027550:'sails',w1181094174:'sails',r15878922:'sails',
  w48673236:'ochre',w48673239:'ochre',w737356421:'limestone',w737356422:'limestone',
  w737356423:'limestone',r14388781:'limestone',r18971596:'ivory',
  w27528620:'panel',w27528621:'panel',w27541252:'apricot',w27541251:'recess',w425286979:'panel'
}
const tones:Record<string,string>={
  w38027550:'#d0a17c;#bb6547;#efdabd',w1181094174:'#c96a46;#d99066',r15878922:'#eed5b9;#bb6041',
  r18971596:'#6d5144;#f8f4ed',r18902758:'#36373c;#f7f5f1',
  w27528620:'#a9a9a7',w27528621:'#f0eeeb;#903932',w27541252:'#e19a78;#ab5338;#f7eedc',
  w27541251:'#e0d0b7',w425286979:'#e0dfda'
}
for(const [id,v] of Object.entries(observedFacades)){
 if(!styles[v.style])throw Error('Unknown facade style '+v.style)
 surveyed[id]=v.style
 tones[id]=v.colors.join(';')
}
function style(b:Building,length:number,main:boolean){
  if(river.has(b.parent)&&b.levels>2&&length>.38&&length<=1.65)return 'bay'
  if(!b.levels || b.kind==='roof'|| b.kind==='church' || b.cut==='lower' || length<1.65 || b.height-b.base<2.15) return ''
  if(['w27528620','w27528621'].includes(b.parent)&&length<14&&!main)return ''
  if(surveyed[b.parent])return surveyed[b.parent]
  if(b.parent==='r17738090'||b.id==='r14388344')return 'ivory'
  if(b.id==='r14388344-p1'||b.parent==='r18902758')return 'graphite'
  if(b.parent==='r2611413')return 'russet'
  if(b.parent==='r14468985')return b.levels>=4?'gold':'glass'
  if(towers.has(b.parent))return b.levels>3?'tower':'glass'
  if(b.parent==='w523731664')return 'campus'
  if(b.parent==='w1450636830')return 'school'
  if(b.parent==='r7565015')return 'clinic'
  if(b.parent==='r17738152')return b.levels>2?'spa':'glass'
  if(river.has(b.parent)&&b.levels>2)return length>11.5?'riverBack':'river'
  if(b.kind==='school'||b.kind==='kindergarten')return 'school'
  if(b.kind==='hospital')return 'hospital'
  if(['garage','garages','parking'].includes(b.kind))return 'garage'
  if(['retail','commercial','office'].includes(b.kind))return 'glass'
  if(b.series?.startsWith('1-5')&&length<14&&!main)return ''
  if(b.series?.startsWith('1-511')||b.material==='brick')return 'brick'
  if(b.series?.startsWith('1-5')||b.series?.startsWith('II'))return 'panel'
  if(b.series)return 'slab'
  if(b.kind==='apartments')return b.year&&b.year<1990?'panel':'facade'
  if(b.levels<2)return 'service'
  return 'facade'
}

function canvas(w:number,h:number){
  const c=document.createElement('canvas')
  c.width=w;c.height=h
  return c.getContext('2d')!
}
function atlasMap(c:CanvasRenderingContext2D){
 const tex=new T.CanvasTexture(c.canvas)
 tex.colorSpace=T.SRGBColorSpace
 tex.wrapS=tex.wrapT=T.RepeatWrapping
 tex.anisotropy=8
 return tex
}
function makeTexture(name:string){
  const s=styles[name],c=canvas(512,512)
  const rect=(color:string|CanvasGradient,x:number,y:number,w:number,h:number)=>{
    c.fillStyle=color;c.fillRect(x,y,w,h)
  }
  rect(s.wall,0,0,512,512)
  // 4 × 4 floor modules. The pattern only changes surface appearance, never survey geometry.
  for(let j=0;j<4;j++)for(let i=0;i<4;i++){
    const x=i*128,y=j*128,k=j*4+i
    if(name==='clinic'){
      const panels=['#549f98','#cadb58','#89be4d','#f8d452','#369089','#b1cd45','#759b47']
      for(let n=0;n<4;n++)rect(panels[(5*k+n*2+j*3)%7],x+n*32,y,31,127)
    }
    if(name==='tower'&&i%3===0)rect('#78878f',x,y,128,128)
    if(s.panel){
      rect('#4a443962',x,y,1.4,128);rect('#fff9ed7a',x+1.4,y,.9,128)
      rect('#3d38354d',x,y,128,1.5);rect('#fff9ed7a',x,y+1.5,128,.9)
    }
    if(s.band)rect(s.band,x,y,128,name.startsWith('river')?5:11)
    if(name==='riverBack'&&i===1)rect('#e7e4db',x+1,y,126,128)
    if(s.loggia&&i===1&&name!=='panel')rect(name==='river'?'#ecdfc9':'#4031261a',x+2,y,124,128)
    const w=s.w*128,h=s.h*128,l=x+64-w/2,t=y+59-h/2
    if(name==='recess'){
      const well=c.createLinearGradient(x,y,x,y+95)
      well.addColorStop(0,'#655e55');well.addColorStop(.38,'#292c30');well.addColorStop(1,'#68696a')
      rect(well,x+7,y+4,114,85)
      rect('#272728',x+7,y+84,114,5)
      rect('#fbf8ef',x+5,y+89,118,4)
      rect('#c5c3bd',x+7,y+122,114,6)
      continue
    }
    if(name==='garage'){
      rect('#383d3f',l-2,t+7,w+4,h+2);rect('#656d6a',l,t+11,w,h-2)
      for(let z=0;z<h-2;z+=5)rect('#434b48',l,t+11+z,w,1)
      continue
    }
    rect('#796e63',l-2,t-2,w+4,h+5);rect('#4d4743',l-2,t-2,w+4,3)
    rect(s.frame,l,t,w,h)
    const panes=name==='bay'?1:name==='campus'?2:w>105?4:w>75?3:2
    for(let n=0;n<panes;n++){
      const left=l+3+n*(w-3)/panes,pw=(w-3)/panes-2.5
      const grad=c.createLinearGradient(left,t+1,left+3,t+h)
      grad.addColorStop(0,'#263744');grad.addColorStop(.14,['#6a818e','#889ca7','#5b6c7b','#8497a6'][(k*7+n+j)%4])
      grad.addColorStop(.66,['#394952','#627478','#596776','#2f3e47','#534f46'][(n*4+k*7)%5])
      grad.addColorStop(1,'#263238')
      c.clearRect(left,t+2.5,pw,h-5)
      c.globalAlpha=.34+.055*((k*5+n)%4)
      rect(grad,left,t+2.5,pw,h-5)
      c.globalAlpha=1
      rect('#e6eeef21',left+2,t+5,1.6,h-10)
      if(name!=='bay'&&!name.startsWith('river')&&(i!==2||name==='glass'))rect(s.frame,left,t+h*.29,pw,1.8)
    }
    if(name==='spa'){
      c.lineWidth=5;c.strokeStyle='#eadfcb'
      c.beginPath();c.arc(x+64,t+w*.5,w*.5,Math.PI,2*Math.PI);c.stroke()
      c.fillStyle=s.wall
      c.beginPath();c.moveTo(l-3,t+w*.5);c.arc(x+64,t+w*.5,w*.5+2,Math.PI,2*Math.PI);c.lineTo(l+w+3,t-3);c.lineTo(l-3,t-3);c.closePath();c.fill()
    }
    const shade=c.createLinearGradient(0,t+h,0,t+h+7)
    shade.addColorStop(0,'#302b2188');shade.addColorStop(1,'#302b2100')
    rect(shade,l-4,t+h,w+8,7);rect('#ebe4d8',l-4,t+h,w+8,2)
  }
  return atlasMap(c)
}

// Approximate reflectances for named OSM colours. Explicit hex values pass through unchanged.
const paint:Record<string,string>={beige:'#dbc9ac',grey:'#898884',lightgrey:'#c1c2bd',brown:'#815843',white:'#eceae3',orange:'#ce7240',red:'#ac4b3c',black:'#333539',lightyellow:'#ebdba9',yellow:'#e7bc6b',green:'#6d8c6d',pink:'#dfac9f',blue:'#456c91',wheat:'#d6bb91',lightblue:'#a4bacd',lighblue:'#a4bacd'}
const palette=new Map<string,T.Color>()
function tint(code:string){
  code=code.split(';')[0].trim()
  code=paint[code]||code
  if(!palette.has(code))palette.set(code,new T.Color(code))
  return palette.get(code)!
}
class Batch{
  mod:number[]=[]
  info?:[number,number,number,number]
  pos:number[]=[];colors:number[]=[];uv:number[]=[];idx:number[]=[]
  vertex(p:V,col:string,u=0,v=0,light=1){
    const c=tint(col)
    if(this.info)this.mod.push(...this.info)
    this.pos.push(...p);this.colors.push(c.r*light,c.g*light,c.b*light);this.uv.push(u,v)
  }
  quad(a:V,b:V,c:V,d:V,col:string,u=1,v=1,lower=1,u0=0,v0=0){
    const i=this.pos.length/3
    this.vertex(a,col,u0,v0,lower);this.vertex(b,col,u0,v)
    this.vertex(c,col,u,v);this.vertex(d,col,u,v0,lower)
    this.idx.push(i,i+1,i+2,i,i+2,i+3)
  }
  tri(a:V,b:V,c:V,col:string){
    const i=this.pos.length/3
    this.vertex(a,col);this.vertex(b,col);this.vertex(c,col);this.idx.push(i,i+1,i+2)
  }
  bake(scene:T.Scene,mat:T.Material,name:string,cast=true){
    if(!this.idx.length)return null
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(this.pos,3))
    g.setAttribute('color',new T.Float32BufferAttribute(this.colors,3))
    g.setAttribute('uv',new T.Float32BufferAttribute(this.uv,2))
    if(this.mod.length)g.setAttribute('moduleData',new T.Float32BufferAttribute(this.mod,4))
    g.setIndex(this.idx);g.computeVertexNormals();g.computeBoundingSphere()
    const m=new T.Mesh(g,mat)
    m.castShadow=cast;m.receiveShadow=true;m.name=name
    scene.add(m)
    return m
  }
}
type Face={x:number,z:number,dx:number,dz:number,length:number,feature?:string}
// Pale recesses and the glazed central spine seen on the longer red elevations.
// Keep each original footprint edge. Split only its surface into matching bays.
function riverFace(b:Building,f:Face):Face[]{
  if(!['r6544957','r6566123'].includes(b.id)||Math.abs(f.dz)<.9)return [f]
  const len=f.length
  const parts=(len>6.1&&len<6.6)?['recess','river']:
    (len>9.8&&len<10.4)?['river','bay','river']:
    ((len>4.95&&len<5.3)||(len>9.4&&len<9.8))?['river','recess']:[]
  if(!parts.length)return [f]
  if(f.dz>0)parts.reverse()
  const length=len/parts.length
  return parts.map((feature,i)=>({...f,feature,length,x:f.x+length*i*f.dx,z:f.z+length*i*f.dz}))
}
function face(p:P,q:P):Face{
  const [x,z]=p,dx=q[0]-x,dz=q[1]-z,length=Math.hypot(dx,dz)
  return {x,z,dx:dx/length,dz:dz/length,length}
}
function at(f:Face,d:number,y:number,out=0):V{
  return [f.x+f.dx*d+f.dz*out,y,f.z+f.dz*d-f.dx*out]
}
function strip(g:Batch,f:Face,lo:number,hi:number,above:number,below:number,color:string,offset=.025){
  g.quad(at(f,lo,below,offset),at(f,lo,above,offset),at(f,hi,above,offset),at(f,hi,below,offset),color)
}
function block(g:Batch,f:Face,x:number,y:number,w:number,h:number,depth:number,col:string,start=.01){
  const a=x-w/2,b=x+w/2,u=y-h/2,v=y+h/2
  const p=at(f,a,u,start),q=at(f,b,u,start),r=at(f,b,v,start),s=at(f,a,v,start)
  const A=at(f,a,u,depth),B=at(f,b,u,depth),C=at(f,b,v,depth),D=at(f,a,v,depth)
  g.quad(A,D,C,B,col);g.quad(p,s,D,A,col);g.quad(B,C,r,q,col)
  g.quad(D,s,r,C,col);g.quad(p,A,B,q,col);g.quad(q,r,s,p,col)
}
type Detail={f:Face,lo:number,n:number,floors:number,rise:number,style:string,doors:number[]}
function detail(batch:Batch,d:Detail){
  const {f,lo,n,floors,rise,style,doors}=d,s=styles[style],pitch=f.length/n
  if(style==='garage'||f.length<.9)return
  if(style==='recess'){
    for(let i=0;i<floors;i++)block(batch,f,pitch*.5,lo+(i+.29)*rise,pitch*.94,.07,.13,'#f2eee4')
    return
  }
  if(f.length>14){
    const ht=lo+floors*rise
    block(batch,f,.13,lo+floors*rise*.5,.103,floors*rise,.137,'#8b8f8d')
    block(batch,f,.111,lo+floors*rise*.5,.036,floors*rise,.14,'#bfc1be')
    for(let y=lo+.38;y<ht;y+=2.75)block(batch,f,.13,y,.13,.053,.157,'#656966')
  }
  for(let i=0;i<n;i++){
    const x=pitch*(i+.5)
    for(let j=0;j<Math.min(8,floors);j++){
      const y=lo+j*rise,w=pitch*s.w,h=rise*s.h,mid=y+rise*(69/128),bottom=mid-h*.5
      if(j===0&&doors.some(u=>Math.abs(x-u)<1.45))continue
      const lip=style==='bay'?.041:.112
      const reach=style==='bay'?.051:.125
      const edge=style==='bay'?.017:.038
      const cap=style==='bay'?'#bcbab5':'#cdc9bd'
      block(batch,f,x,bottom-.037,w+lip,.063,reach,cap,-.035)
      // Four reveal lips, open at the rear. Smaller than the aperture trim.
      strip(batch,f,x-w*.5-edge*.5,x-w*.5+edge*.5,mid+h*.5,bottom,s.frame,.019)
      strip(batch,f,x+w*.5-edge*.5,x+w*.5+edge*.5,mid+h*.5,bottom,s.frame,.019)
      strip(batch,f,x-w*.5-edge,x+w*.5+edge,mid+h*.5+.023,mid+h*.5-.019,s.frame,.019)
      if(j<3&&pitch>1.6)strip(batch,f,x-w*.5-lip*.5,x+w*.5+lip*.5,bottom-.057,bottom-.068,'#6e6961',reach+.002)
      if(style==='spa'&&j>0&&pitch>1.7){
        block(batch,f,x,bottom+.43,w+.13,.045,.24,'#4b4740',.18)
        for(let m=-4;m<=4;m++)block(batch,f,x+m*w/8,bottom+.2,.022,.46,.21,'#413b35',.18)
      }
      if(s.loggia&&j>0&&i%4===1&&f.length>8){
        const deck=y+.07,rail=s.wall==='#be6f4d'?'#e7d7bc':'#bcbcaf'
        block(batch,f,x,deck,pitch*.9,.17,.85,'#b8b7ac')
        block(batch,f,x,deck+.55,pitch*.9,.89,.86,rail,.78)
        block(batch,f,x,deck+1.08,pitch*.9,.055,.88,'#4f5552',.79)
        for(const edge of [-.44,0,.44])block(batch,f,x+pitch*edge,deck+.975,.045,.24,.86,'#4f5552',.8)
        for(const edge of [-.445,.445])block(batch,f,x+pitch*edge,deck+.49,.068,.91,.8,rail)
      }
    }
  }
}
function addDoor(batch:Batch,lit:Batch,f:Face,d:number,h:number,garage:boolean){
  const width=garage?3.05:1.55
  block(batch,f,d,h+1.14,width+.68,2.63,.18,'#8d897c')
  block(batch,f,d,h+1.1,width+.12,2.28,.22,'#323e41')
  block(batch,f,d,h+1.1,width,2.18,.25,'#4b5855')
  if(!garage){
    block(batch,f,d-.2,h+1.47,.77,1.22,.27,'#263843')
    block(batch,f,d-.2,h+1.5,.77,.045,.29,'#b1b3a7')
    block(batch,f,d+.275,h+1.05,.055,2.09,.28,'#242c2d')
    block(batch,f,d-.88,h+1.34,.15,.325,.24,'#272d30')
    // Recessed glazing, glazed panel gasket, closer and kick plate.
    for(const x of [d-.598,d+.196])block(batch,f,x,h+1.47,.026,1.26,.288,'#172124')
    for(const y of [h+.85,h+2.09])block(batch,f,d-.2,y,.82,.027,.29,'#78807b')
    block(batch,f,d-.2,h+.24,.94,.17,.264,'#828687')
    block(batch,f,d-.47,h+2.11,.26,.081,.312,'#989c99')
    block(batch,f,d-.39,h+2.181,.39,.023,.328,'#363a37')
    block(batch,f,d+.147,h+1.14,.074,.361,.303,'#1b2326')
    for(const y of [1.02,1.28])block(batch,f,d+.157,h+y,.039,.035,.361,'#a1a9a8')
    block(batch,f,d+.157,h+1.15,.038,.295,.36,'#c3cac8',.32)
    for(let k=0;k<3;k++)for(let r=0;r<4;r++)strip(batch,f,d-.939+k*.045,d-.909+k*.045,h+1.365-r*.04,h+1.337-r*.04,'#b2b2ac',.243)
    strip(lit,f,d-.933,d-.822,h+1.437,h+1.398,'#92ca9c',.245)
    for(const bottom of [h+.89,h+1.54]){
      const p=(x:number,y:number)=>at(f,d+x,bottom+y,.277)
      lit.quad(p(-.584,0),p(-.584,.52),p(.185,.52),p(.185,0),'#a8a5a1',1,1,.27)
    }
    // Thin brackets support the existing canopy.
    for(const dx of [-1.05,1.05]){
      block(batch,f,d+dx,h+2.32,.078,.33,.095,'#565854')
      block(batch,f,d+dx,h+2.455,.078,.076,1.165,'#4a5152')
    }
    const u=h+2.425
    block(batch,f,d,u+.022,.69,.062,.834,'#464744',.515)
    lit.quad(at(f,d-.31,u-.012,.53),at(f,d-.31,u-.012,.803),at(f,d+.31,u-.012,.803),at(f,d+.31,u-.012,.53),'#ffffe6')
    block(batch,f,d,h-.144,width+1.5,.418,1.335,'#89877f')
    block(batch,f,d,h+.148,width+.75,.042,.948,'#a6a59c')
    block(batch,f,d,h+.177,width+.51,.018,.733,'#313935')
  }
  block(batch,f,d,h+2.54,width+1.32,.17,1.65,'#aaa99d')
  block(batch,f,d,h+2.59,width+1.38,.085,1.69,'#525e5c')
  block(batch,f,d,h+.065,width+1.12,.15,1.03,'#9f9c8e')
}


// Pitched roofs are split at the ridge before triangulation. This retains courtyard holes.
function roof(g:Batch,b:Building,rings:P[][],eave:number,h:number,col:string){
  const points=rings.flat()
  const tris=T.ShapeUtils.triangulateShape(rings[0].map(p=>new T.Vector2(...p)),rings.slice(1).map(r=>r.map(p=>new T.Vector2(...p))))
  const longest=rings[0].map((p,i,r)=>face(p,r[(i+1)%r.length])).sort((a,b)=>b.length-a.length)[0]
  const projection=(p:P)=>p[0]*longest.dz-p[1]*longest.dx
  const dl=points.map(projection),min=Math.min(...dl),max=Math.max(...dl),mid=(min+max)/2
  const height=(p:P)=>eave+h*(1-(b.roof==='skillion'?(projection(p)-min):Math.abs(projection(p)-mid)*2)/(max-min||1))
  const up=(p:P):V=>[p[0],height(p),p[1]]
  const down=(p:P):V=>[p[0],eave,p[1]]
  function cross(a:P,c:P):P{
    const s=(mid-projection(a))/(projection(c)-projection(a))
    return [a[0]+(c[0]-a[0])*s,a[1]+(c[1]-a[1])*s]
  }
  for(const [i,j,k] of tris){
    const triangle=[points[k],points[j],points[i]]
    if(h===0||b.roof==='skillion')g.tri(up(points[k]),up(points[j]),up(points[i]),col)
    else for(const s of [-1,1]){
      const cut:P[]=[]
      triangle.forEach((a,t)=>{
        const c=triangle[(t+1)%3],sa=s*(projection(a)-mid),sc=s*(projection(c)-mid)
        if(sa>=0)cut.push(a)
        if(sa*sc<0)cut.push(cross(a,c))
      })
      for(let n=2;n<cut.length;n++)g.tri(up(cut[0]),up(cut[n-1]),up(cut[n]),col)
    }
  }
  if(h>0)for(const ring of rings)ring.forEach((a,j)=>{
    const c=ring[(j+1)%ring.length]
    if((projection(a)-mid)*(projection(c)-mid)<0){
      const m=cross(a,c)
      g.quad(down(a),up(a),up(m),down(m),col);g.quad(down(m),up(m),up(c),down(c),col)
    }else g.quad(down(a),up(a),up(c),down(c),col)
  })
  return tris
}

function addressPlates(){
  const c=canvas(1024,1024),batch=new Batch(),labels=new Map<string,number>()
  return {
    add(f:Face,d:number,y:number,label:string){
      if(!label)return
      if(!labels.has(label))labels.set(label,labels.size)
      const index=labels.get(label)!
      if(index>=256)return
      const x=(index%8)*128,z=Math.floor(index/8)*32
      c.fillStyle='#163d68';c.fillRect(x,z,128,32)
      c.strokeStyle='#cdddea';c.lineWidth=1;c.strokeRect(x+3,z+2,122,28)
      c.font='bold 22px Arial';c.textAlign='center';c.fillStyle='#fff'
      c.fillText(label,x+64,z+24,116)
      // Keep the number readable from the pavement, on the fascia of the canopy.
      block(batch,f,d,y,.778,.201,1.71,'#343c40',1.6)
      batch.quad(at(f,d-.38,y-.095,1.716),at(f,d-.38,y+.095,1.716),at(f,d+.38,y+.095,1.716),at(f,d+.38,y-.095,1.716),
        '#ffffff',(x+1)/1024,1-(z+1)/1024,1,(x+127)/1024,1-(z+31)/1024)
    },
    bake(scene:T.Scene){batch.bake(scene,new T.MeshLambertMaterial({map:atlasMap(c),vertexColors:true}),'Номера домов',false)}
  }
}
type Cell={x:number,z:number,items:Detail[],mesh?:T.Mesh}
export function buildBuildings(scene:T.Scene,data:any,ground:(x:number,z:number)=>number){
  const street=streetDetails(scene,data.buildings,ground)
  const palette=facadeMaterials(data.buildings,ground)
  const material=new T.MeshLambertMaterial({vertexColors:true}),walls=new Map<string,Batch>()
  const lampMat=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})
  let batch=new Batch(),plinths=new Batch(),doorLite=new Batch()
  const shared=new Map<string,T.Material>()
  const groups=new Map<number,Building[]>()
  for(const b of data.buildings as Building[]){
    // The gatehouse keeps its road passages and is detailed separately.
    // The main 79A tower has a coincident OSM part. Use the explicit height.
    if(b.parent==='r15878920'||b.id==='w1181094174'||b.id===mallId||b.id==='w115393886'||b.id==='w217146556')continue
    const id=Math.floor(b.origin[0]/512)*1000+Math.floor(b.origin[1]/512)
    if(!groups.has(id))groups.set(id,[])
    groups.get(id)!.push(b)
  }
  // Finish one district tile before allocating the next set of vertex lists.
  const city:{bound:T.Sphere,mesh:T.Mesh}[]=[]
  function finish(buffer:Batch,mat:T.Material,label:string,cast=true){
    const mesh=buffer.bake(scene,mat,label,cast)
    if(mesh)city.push({mesh,bound:mesh.geometry.boundingSphere!})
  }
  const cells=new Map<string,Cell>(),plates=addressPlates()
  const size=112
  // Model the reveals of the first two storeys. Above them, the same aperture
  // is traced analytically in the shader, so no room interiors are required.
  function elevation(b:Building,key:string,f:Face,n:number,floors:number,low:number,high:number,shade:number,u0=0,v0=0){
    if(!walls.has(key))walls.set(key,new Batch())
    const m=walls.get(key)!,s=styles[key],end=f.length,pitch=end/n,rise=(high-low)/floors
    const coatColors=tones[b.parent]||b.color
    const swatches=coatColors?coatColors.split(';').map(tint):[]
    if(key==='sails'&&floors>10){
      for(let j=6;j<floors;j+=6){
        const y=low+rise*j
        strip(batch,f,0,end,y+.173,y-.23,'#b36541',.38)
        strip(batch,f,0,end,y+.222,y+.174,'#ebc38d',.41)
      }
    }
    if(key==='limestone'||b.parent==='r18902758'){
      const ivory=key==='limestone'
      for(let j=ivory?2:4;j<=floors;j+=ivory?2:4){
        const y=low+rise*j
        strip(batch,f,0,end,y,y-.17,ivory?'#f4daba':'#efefef',.2)
        strip(batch,f,0,end,y-.17,y-.23,ivory?'#8d7256':'#5d5c5a',.12)
      }
    }
    const nominal=tint(s.wall)
    const seed=(Math.round(f.x*200)+Math.round(f.z*136)+Math.round(low*876))%3307
    const depth=['garage','recess','spa'].includes(key)?0:key==='bay'||s.w>.8?.046:.121
    const rows=b.base===0&&b.zone==='core'&&depth>.1&&pitch>1.4&&rise>1.5&&low<ground(...b.origin)+3?Math.min(2,floors):0
    m.info=[pitch,rise,seed,0]
    function patch(a:number,c:number,y:number,t:number,offset=0){
      m.quad(at(f,a,y,offset),at(f,a,t,offset),at(f,c,t,offset),at(f,c,y,offset),
        '#ffffff',u0+c/pitch/4,v0+(t-low)/rise/4,1,u0+a/pitch/4,v0+(y-low)/rise/4)
      const iy=m.colors.length-12,l=shade+(1-shade)*(y-low)/(high-low),h=shade+(1-shade)*(t-low)/(high-low)
      const column=Math.floor((a+c)*.5/pitch)
      const secondary=key==='apricot'?[0,1,1,2,0,1,2,1][column%8]:swatches.length>1&&column%5===1?1+Math.floor(column/5)%(swatches.length-1):0
      const coat=swatches[secondary]
      for(let k=0;k<12;k++){
        const component=k%3===0?'r':k%3===1?'g':'b'
        const factor=coat?coat[component]/Math.max(.012,nominal[component]):1
        m.colors[iy+k]*=(k<3||k>=9?l:h)*factor
      }
    }
    for(let j=0;j<rows;j++){
      const bottom=low+j*rise,head=bottom+rise
      const y=bottom+rise*(69/128-s.h*.5),t=y+rise*s.h
      const inset=-depth,margin=pitch*(1-s.w)*.5
      patch(0,end,bottom,y);patch(0,end,t,head)
      let last=0
      for(let i=0;i<n;i++){
        const l=pitch*i+margin,r=pitch*(i+1)-margin
        patch(last,l,y,t);patch(l,r,y,t,inset)
        const a=at(f,l,y),b=at(f,l,t),c=at(f,r,t),d=at(f,r,y)
        const A=at(f,l,y,inset),B=at(f,l,t,inset),C=at(f,r,t,inset),D=at(f,r,y,inset)
        const lining=s.brick?'#ae9885':'#b9b4a8'
        batch.quad(a,b,B,A,lining,1,1,.71);batch.quad(D,C,c,d,lining,1,1,.71)
        batch.quad(a,A,D,d,'#ccc8be');batch.quad(B,b,c,C,'#786b5d')
        last=r
      }
      patch(last,end,y,t)
    }
    if(floors>rows){
      m.info=[pitch,rise,seed,depth]
      if(swatches.length>1){
        for(let i=0;i<n;i++)patch(i*pitch,(i+1)*pitch,low+rise*rows,high)
      }else patch(0,end,low+rise*rows,high)
    }
  }
  for(const tile of groups.values()){
   for(const b of tile){
    const rings=[b.ring,...b.holes]
    const groundY=ground(...b.origin)
    const e=groundY+b.height
    const pitched=['gabled','hipped','skillion'].includes(b.roof)&&!b.cut
    const rise=pitched?Math.min(b.roofH||1.54,.45*(b.height-b.base)):0
    const eave=e-rise,low=groundY+b.base
    // Keep the roof on its surveyed datum, adjust the sill line of ground-floor modules on slopes.
    const grade=Math.max(...b.ring.map(([x,z])=>ground(x,z)))
    const plinth=b.base>0?low:Math.max(low,Math.min(eave-1.7,Math.max(low+.56,grade+.02)))
    const faces=rings.flatMap(r=>r.map((p,i)=>face(p,r[(i+1)%r.length]))).filter(f=>f.length>.01).flatMap(f=>riverFace(b,f))
    const locations=new Map<Face,Array<{d:number,door:Door}>>()
    for(const door of b.doors){
      let nearest:Face|null=null,best=Infinity,along=0
      const [x,z]=door.p
      for(const f of faces){
        const d=Math.max(0,Math.min(f.length,(x-f.x)*f.dx+(z-f.z)*f.dz))
        const dist=Math.hypot(f.x+f.dx*d-x,f.z+f.dz*d-z)+Math.max(0,1.2-f.length)*.16
        if(dist<best){nearest=f;best=dist;along=d}
      }
      if(nearest){
        if(!locations.has(nearest))locations.set(nearest,[])
        locations.get(nearest)!.push({door,d:along})
      }
    }
    const rc=b.roofColor|| (b.kind==='church'?'#55685d':pitched?'#766e64':'#777b79')
    const indices=roof(batch,b,rings,eave,rise,rc)
    if(b.base>0){
      const points=rings.flat().map(([x,z])=>[x,low,z] as V)
      for(const [i,j,k] of indices)batch.tri(points[i],points[j],points[k],'#a9a799')
    }
    const floors=Math.max(1,Math.round((b.levels||1)-(b.minLevel||0)-(b.cut==='upper'?1:0)))
    for(const f of faces){
      if(street.specific(b,f.x,f.z))continue
      if(b.id==='w1022092604')timberWall(batch,f,groundY)
      else if(b.kind==='church')churchWall(batch,f,groundY)
      const end=f.length,ds=locations.get(f)||[]
      const blindEnd=(b.id==='w27830652'&&Math.abs(f.x+231.3)<.05)
        ||(b.id==='w27830650'&&f.length>45)
      const key=blindEnd?'':f.feature||style(b,end,ds.length>0)
      const a=at(f,0,plinth),z=at(f,end,plinth),ta=at(f,0,eave),tz=at(f,end,eave)
      if(b.base===0){
        const left=ground(a[0],a[2]),right=ground(z[0],z[2])
        const floor=Math.min(left,right,groundY)-1.2
        plinths.quad(at(f,0,floor),a,z,at(f,end,floor),'#92887a',1,plinth-left,.37,0,floor-left)
        // Dampness follows grade across sloping sites.
        const uv=plinths.uv
        uv[uv.length-3]=plinth-right
        uv[uv.length-1]=floor-right
      }
      if(!key){
        const c=b.kind==='church'?(f.x<-552?'#e8b5ae':'#efe9d9'):b.color||(river.has(b.parent)?'#d5906f':b.cut==='lower'?'#aea798':'#c4bdb1')
        batch.quad(a,ta,tz,z,tones[b.parent]?.split(';')[0]||c,1,1,.76)
        if(['w27528620','w27528621'].includes(b.parent)&&end>4){
          for(let j=1;j<floors;j++){
            const y=plinth+(eave-plinth)*j/floors
            strip(batch,f,0,end,y+.025,y-.025,'#f9f6f0')
          }
          for(let u=end/4;u<end-.1;u+=end/4)strip(batch,f,u,u+.044,eave,plinth,'#f9f6f0')
          if(b.parent==='w27528621')for(const u of [0,end-.7])strip(batch,f,u,u+.7,eave,plinth,'#91372e',.04)
        }
      }else{
        if(!walls.has(key))walls.set(key,new Batch())
        const n=key==='recess'?1:Math.max(1,Math.round(end/styles[key].pitch))
        if((key==='river'||key==='riverBack')&&b.base===0&&floors>3){
          // The embankment photos show a pale podium. A sloping site changes
          // how much is visible. Two storeys are an estimate for these walls.
          const top=plinth+2*(eave-plinth)/floors
          if(!walls.has('riverBase'))walls.set('riverBase',new Batch())
          elevation(b,'riverBase',f,n,2,plinth,top,.81)
          elevation(b,key,f,n,floors-2,top,eave,.93)
          strip(batch,f,0,end,top+.04,top-.05,'#eee8dc',.086)
        }else {
          const uvColumn=(Math.abs(Math.round(f.x*2+f.z*3))%4)/4
          const uvRow=(Math.abs(Math.round(f.x+f.z))%4)/4
          elevation(b,key,f,n,floors,plinth,eave,.82,uvColumn,uvRow)
        }
        if(b.zone!=='context'&&b.base<15){
          const mid=at(f,end/2,0),x=Math.floor(mid[0]/size),z=Math.floor(mid[2]/size),id=x+'_'+z
          if(!cells.has(id))cells.set(id,{x:(x+.5)*size,z:(z+.5)*size,items:[]})
          cells.get(id)!.items.push({f,lo:plinth,n,floors,rise:(eave-plinth)/floors,style:key,doors:ds.map(v=>v.d)})
        }
        if(b.id==='r15878925'&&end>7){
          const podium=groundY+13.4,cols=Math.max(2,Math.round(end/4.67)),step=end/cols
          strip(batch,f,0,end,podium,plinth,'#ad5239',.16)
          strip(batch,f,0,end,plinth+2.75,plinth,'#5d4443',.195)
          strip(batch,f,0,end,podium,podium-.3,'#9c4a36',.57)
          for(let i=0;i<cols;i++){
            const u=(i+.5)*step,w=step*.225
            strip(batch,f,u-w,u+w,podium-1.66,plinth+.5,'#275063',.21)
            for(const v of [-1,0,1])strip(batch,f,u+v*w-.051,u+v*w+.051,podium-1.66,plinth+.5,'#198391',.23)
            for(const y of [2.8,5.6,8.7])strip(batch,f,u-w,u+w,plinth+y+.08,plinth+y-.14,'#147682',.25)
            strip(batch,f,u-step*.5,u-step*.5+.51,podium,plinth+2.75,'#b75e43',.48)
          }
        }
        if(key==='campus'&&end>7){
          for(let i=1;i<n;i++)block(batch,f,i*end/n,(plinth+eave)*.5,.33,eave-plinth,.42,'#d4c29b')
          block(batch,f,end*.5,eave-.3,end,.58,.93,'#ece8d9')
        }
      }
      if(b.cut!=='lower'&&b.kind!=='roof'){
        strip(batch,f,0,end,eave,eave-.18,'#625f59',.05)
        strip(batch,f,0,end,eave-.18,eave-.31,'#e5decd',.047)
      }
      for(const {door,d} of ds){
        const h=ground(...door.p)
        addDoor(batch,doorLite,f,d,h,door.kind==='garage')
        if(b.house)plates.add(f,d,h+2.552,b.house)
      }
    }
    if(b.kind==='church')church(batch,b,groundY)
   }
   finish(batch,material,'Крыши, цоколи и входы')
   finish(plinths,palette.base,'Цоколи')
   finish(doorLite,lampMat,'Входы · стекло и подсветка',false)
   for(const [name,buffer] of walls){
     if(!shared.has(name))shared.set(name,palette.surface(styles[name],name,makeTexture(name)))
     finish(buffer,shared.get(name)!,'Фасады · '+name)
   }
   batch=new Batch();plinths=new Batch();doorLite=new Batch();walls.clear()
  }
  plates.bake(scene)
  const update=(x:number,z:number,fast=false,evening=false)=>{
    palette.update(fast,evening)
    street.update(evening)
    const rangeScale=scene.fog instanceof T.FogExp2?Math.max(1,.00135/scene.fog.density):1
    for(const {mesh,bound} of city){
      mesh.visible=(x-bound.center.x)**2+(z-bound.center.z)**2<((fast?1330:1840)*rangeScale+bound.radius)**2
    }
    if(evening)lampMat.color.setRGB(1.56,.892,.456)
    else lampMat.color.setRGB(.27,.35,.41)
    const range=fast?115:187
    for(const c of cells.values()){
      const r=Math.hypot(x-c.x,z-c.z)
      if(r<range&&!c.mesh){
        const buffer=new Batch()
        for(const item of c.items)detail(buffer,item)
        c.mesh=buffer.bake(scene,material,'Ближние откосы и лоджии',false)||undefined
      }
      if(c.mesh){
        c.mesh.visible=r<range
        if(r>range+180){
          scene.remove(c.mesh)
          c.mesh.geometry.dispose()
          c.mesh=undefined
        }
      }
    }
  }
  return Object.assign(update,{reflect:street.reflect})
}

function timberWall(g:Batch,f:Face,y:number){
  const w=f.length
  block(g,f,w/2,y+1.02,w,2.1,.145,'#773d2c')
  for(let j=0;j<18;j++)block(g,f,w/2,y+2.09+.21*j,w+.2,.196,.175+j%2*.024,['#874426','#985934','#99542d','#814728'][j%4],-.041)
  for(const t of [1.99,5.65])block(g,f,w/2,y+t,w+.45,.14,.34,'#b27840')
  if(w<3.5)return
  for(const x of w>7?[w*.29,w*.71]:[w*.5]){
    block(g,f,x,y+3.79,1.026,2.23,.295,'#582f1a')
    block(g,f,x,y+3.84,.73,1.98,.333,'#414047')
    block(g,f,x,y+3.84,.056,2.04,.363,'#c09349')
    block(g,f,x,y+4.1,.75,.055,.363,'#c09349')
    for(let j=0;j<16;j++){
      const pt=(i:number,r:number)=>at(f,x+r*Math.cos(i*Math.PI/16),y+4.81+r*Math.sin(i*Math.PI/16),.36)
      g.tri(at(f,x,y+4.8,.364),pt(j+1,.448),pt(j,.448),'#513a26')
      g.quad(pt(j+1,.45),pt(j+1,.55),pt(j,.55),pt(j,.45),'#c69355')
    }
  }
}

function churchWall(batch:Batch,f:Face,y:number){
  const w=f.length,count=Math.max(1,Math.round(w/2.9)),light='#eee6d1'
  block(batch,f,w/2,y+5.89,w+.06,.16,.18,light)
  block(batch,f,w/2,y+1.04,w+.02,.14,.12,light)
  if(w<1.65){
    if(w>.94&&w<1.18)block(batch,f,w/2,y+3.55,w*.71,5,.18,light)
    return
  }
  for(let i=0;i<count;i++){
    const x=(i+.5)*w/count
    const radius=Math.min(.53,.24*w/count),top=y+4.04
    block(batch,f,x,y+3.05,radius*2+.42,2.4,.12,light)
    block(batch,f,x,y+3.16,radius*2,1.8,.16,'#4f554e')
    for(let j=0;j<14;j++){
      const a=j*Math.PI/14,b=(j+1)*Math.PI/14
      const pt=(t:number,r:number,off:number)=>at(f,x+Math.cos(t)*r,top+Math.sin(t)*r,off)
      batch.tri(at(f,x,top,.16),pt(b,radius,.16),pt(a,radius,.16),'#4f554e')
      batch.quad(pt(b,radius,.17),pt(b,radius+.2,.17),pt(a,radius+.2,.17),pt(a,radius,.17),light)
    }
    block(batch,f,x,y+3.15,.046,1.79,.18,'#d5cba9')
    block(batch,f,x,y+3.46,2*radius,.046,.18,'#d5cba9')
    block(batch,f,x,y+2.01,2*radius+.6,.145,.25,light)
  }
}

function church(g:Batch,b:Building,base:number){
  // The western bell tower is joined to the eastern nave by the low refectory.
  const [cx,cz]=b.origin
  const ivory='#f4efdd',pink='#d6938a',copper='#38534f',gold='#dca74c'
  const main=b.id==='w1022092604'?{x:cx,z:cz,dx:.819152,dz:.573576,length:20}:{x:cx+4.35,z:cz+1.95,dx:.908,dz:.419,length:9}
  function drum(a:number,d:number,y:number,start:number,end:number,h:number,color:string,n=20){
    const vertex=(i:number,r:number,t:number)=>at(main,a+r*Math.sin(2*Math.PI*i/n),base+t,d+r*Math.cos(2*Math.PI*i/n))
    for(let i=0;i<n;i++){
      const q=vertex(i,start,y),r=vertex(i,end,y+h),s=vertex(i+1,end,y+h),t=vertex(i+1,start,y)
      g.quad(q,r,s,t,color)
      if(end>0)g.tri(vertex(i,end,y+h),vertex(i,0,y+h),vertex(i+1,end,y+h),color)
    }
  }
  function dome(a:number,d:number,y:number,r:number){
    drum(a,d,y,r*.77,r*.77,1.85*r,ivory)
    for(let i=0;i<12;i++){
      const angle=i*Math.PI/6,ox=Math.sin(angle)*r*.78,oz=Math.cos(angle)*r*.78
      drum(a+ox,d+oz,y+r*.22,r*.075,r*.075,r*1.48,'#626456',6)
    }
    drum(a,d,y+1.65*r,r*.85,r*.85,.22*r,ivory)
    const profile=[.71,.93,1,.93,.71,.34,.09,0]
    for(let i=0;i<profile.length-1;i++)drum(a,d,y+(1.85+i*.26)*r,profile[i]*r,profile[i+1]*r,r*.26,b.id==='w903837722'?gold:copper)
    drum(a,d,y+3.52*r,.06,.06,1.2*r,gold,8)
    block(g,main,a,base+y+4.32*r,.67*r,.09,d+.047,gold,d-.047)
  }
  if(b.id==='w1022092604'){
    // Деревянная церковь на перекрёстке Бочвара и Новикова.
    const wood='#874426',trim='#bc7f4c',roof='#414653',dark='#492b22'
    const gable=(wall:Face,w:number,length:number,h:number,rise:number)=>{
      const pt=(u:number,d:number,t:number)=>at(wall,u,base+t,d)
      for(const side of [-1,1]){
        const a=pt(-length/2,side*w,h),z=pt(length/2,side*w,h)
        const t=pt(-length/2,0,h+rise),s=pt(length/2,0,h+rise)
        if(side===1)g.quad(a,t,s,z,roof)
        else g.quad(t,a,z,s,roof)
        for(let j=0;j<=16;j++){
          const x=length*(j/16-.5)
          g.quad(pt(x-.021,0,h+rise+.02),pt(x-.021,side*w,h+.02),pt(x+.021,side*w,h+.02),pt(x+.021,0,h+rise+.02),'#636773')
        }
        const end=side*(length/2-.57)
        g.tri(pt(end,side*w,h-.31),pt(end,0,h+rise),pt(end,-side*w,h-.31),wood)
        g.tri(pt(end,-side*w,h-.31),pt(end,0,h+rise),pt(end,side*w,h-.31),wood)
        for(let i=0;i<28;i++){
          const d=(i-13.5)*w/14,y=h+rise*(1-Math.abs(d)/w)
          block(g,wall,side*(length/2-.18),base+y-.18,.37,.36,d+w/28,trim,d-w/28)
        }
      }
    }
    gable(main,5.63,21.49,5.85,2.46)
    const center=at(main,2,base,0)
    gable({x:center[0],z:center[2],dx:main.dz,dz:-main.dx,length:16},4.33,16.33,5.78,2.28)
    for(let i=0;i<15;i++)drum(2,0,6.79+i*.222,4.28,4.28,.218,[wood,'#88492b','#92502f'][i%3],8)
    for(let i=0;i<8;i++){
      const a=Math.PI*(i+.5)/4,pt=at(main,2+3.983*Math.sin(a),0,3.983*Math.cos(a))
      const f={x:pt[0],z:pt[2],dx:main.dx*Math.cos(a)-main.dz*Math.sin(a),dz:main.dz*Math.cos(a)+main.dx*Math.sin(a),length:3}
      block(g,f,0,base+8.83,1,1.83,.052,trim,-.055)
      block(g,f,0,base+8.83,.73,1.56,.084,'#433832')
      block(g,f,0,base+8.83,.063,1.56,.11,trim)
      block(g,f,0,base+8.94,.8,.064,.11,trim)
    }
    drum(2,0,9.78,4.36,4.92,.45,dark,8)
    drum(2,0,10.22,5.04,4.88,.22,wood,8)
    drum(2,0,10.44,5.02,.64,5.35,roof,8)
    function head(u:number,y:number,r:number){
      drum(u,0,y,r*.6,r*.56,r*.72,'#5b4630',12)
      const p=[.61,.96,1,.87,.46,.19,.08]
      for(let i=0;i<p.length-1;i++)drum(u,0,y+(.6+i*.264)*r,p[i]*r,p[i+1]*r,r*.265,i<2?'#af772a':'#f4c74f',16)
      drum(u,0,y+2.06*r,.073,.055,1.92,gold,8)
      const c=at(main,u,0,0),f={x:c[0],z:c[2],dx:main.dz,dz:-main.dx,length:2}
      for(const [t,w] of [[1.32,1.073],[1.64,.52],[.62,.57]])block(g,f,0,base+y+2.06*r+t,w,.078,.064,gold,-.064)
    }
    head(2,15.66,1.02);head(8.84,8.16,.66)
    const fence=(wall:Face,n:number)=>{
      const dx=wall.length/n
      for(let j=0;j<=n;j++){
        const x=j*dx
        block(g,wall,x,base+1.12,.52,2.7,.267,ivory,-.267)
        block(g,wall,x,base+2.46,.74,.13,.37,ivory,-.37)
        block(g,wall,x,base+2.61,.245,.255,.131,ivory,-.13)
        if(j===n)break
        block(g,wall,x+dx/2,base+.055,dx,.56,.21,'#984f3c',-.21)
        for(let k=1;k<=15;k++){
          const u=x+dx*k/16,h=2.04+.17*Math.cos(k*Math.PI/8)
          block(g,wall,u,base+1.24,.032,1.863,.056,'#39393e',-.034)
          block(g,wall,u,base+h,dx/15,.065,.046,'#444449',-.051)
        }
      }
    }
    fence(face([-349,-3567],[-362,-3548]),5)
    fence(face([-374.8,-3586.1],[-349,-3567]),7)
    // Срезы апсиды, кровля и резной карниз перед восточным фронтоном.
    const apse={x:cx+main.dx*9.95,z:cz+main.dz*9.95,dx:-main.dz,dz:main.dx,length:6.6}
    for(let k=0;k<17;k++){
      const wide=6.48-.16*k
      block(g,apse,0,base+2.21+k*.212,wide,.207,2.31,wood,-.21)
    }
    block(g,apse,0,base+1,6.52,2.21,2.34,'#713729',-.24)
    for(const x of [-2.73,2.73,-1.04,1.04]){
      block(g,apse,x,base+3.48,.185,2.731,2.44,trim,2.21)
      block(g,apse,x,base+1.13,.07,2.31,2.41,wood,2.32)
    }
    block(g,apse,0,base+3.431,1.91,2.5,2.45,dark,2.26)
    block(g,apse,0,base+3.382,1.55,2.121,2.48,'#987038',2.38)
    for(let j=0;j<15;j++){
      const w=7.45-j*.393
      block(g,apse,0,base+5.081+j*.09,w,.143,2.966-j*.144,roof,-.021)
    }
    for(const side of [-1,1]){
      block(g,apse,side*4.323,base+3.82,.54,4.16,.291,dark,-.2)
      for(let j=0;j<10;j++)block(g,main,7.36-.264*j,base+1.926-.199*j,.31,.19,side*5.15+.84,trim,side*5.15-.84)
      for(let j=0;j<17;j++){
        const d=side*(.27+j*.293)
        block(g,main,10.195,base+7.88-.445*Math.abs(d),.278,.15,d+.179,trim,d-.179)
      }
    }
    return
  }
  if(b.id==='w903837722'){
    // Храм на Авиационной. Одна глава над крещатым сводом.
    const f={x:cx,z:cz,dx:.9985,dz:-.056,length:20}
    for(let i=0;i<20;i++){
      const x=(i-9.5)*.72
      const y=6.44+Math.sqrt(7.2**2-x*x)*.92
      block(g,f,x,base+(y+6.21)/2,.735,y-6.21,7.99,ivory,-7.99)
      block(g,f,x,base+y,.76,.24,7.73,'#434954',-7.73)
      block(g,f,0,base+(y+6.21)/2,18.32,y-6.21,x+.37,ivory,x-.37)
      block(g,f,0,base+y+.04,17.92,.29,x+.38,'#434954',x-.38)
    }
    dome(-4.76,.04,12.13,2.87)
    return
  }
  for(const lateral of [-6.4,0,6.4]){
    const k=lateral===0?1:.55,y=lateral===0?11.9:9.4
    block(g,main,0,base+(y+6.15)/2,8.4*k,y-6.15,lateral+4.13*k,ivory,lateral-4.13*k)
    for(let i=0;i<3;i++){
      const rad=(4.58-i*.74)*k
      block(g,main,0,base+y+i*.91*k,2*rad,.98*k,lateral+rad,ivory,lateral-rad)
      block(g,main,0,base+y+(i*.91+.52)*k,2*rad+.14,.135*k,lateral+rad+.07,copper,lateral-rad-.07)
      const n=5-i
      for(let side=0;side<4;side++){
        const alpha=side*Math.PI*.5,dx=main.dx*Math.cos(alpha)-main.dz*Math.sin(alpha),dz=main.dx*Math.sin(alpha)+main.dz*Math.cos(alpha)
        const center=at(main,0,0,lateral)
        const wall={x:center[0],z:center[2],dx,dz,length:2*rad}
        for(let j=0;j<n;j++){
          const x=-rad+(2*j+1)*rad/n,off=rad+.12
          const arc=(t:number,scale:number)=>at(wall,x+Math.cos(t)*rad/n*scale,base+y+i*.91*k+Math.sin(t)*k*.95*scale,off)
          for(let z=0;z<10;z++){
            const a=z*Math.PI/10,b=(z+1)*Math.PI/10
            g.tri(at(wall,x,base+y+i*.91*k,off),arc(b,.81),arc(a,.81),'#dfd7c6')
            g.quad(arc(b,.81),arc(b,1),arc(a,1),arc(a,.81),ivory)
            g.quad(arc(b,1),arc(b,1.055),arc(a,1.055),arc(a,1),copper)
          }
        }
      }
    }
    dome(0,lateral,y+2.25*k,2.44*k)
  }
  const west=-15.6
  block(g,main,west,base+8.04,4.4,4.25,2.2,pink,-2.2)
  drum(west,0,9.9,3.32,3.1,.47,ivory,8)
  for(let i=0;i<8;i++){
    const a=i*Math.PI/4
    drum(west+2.44*Math.sin(a),2.44*Math.cos(a),10.3,.43,.4,4.55,pink,8)
  }
  drum(west,0,12.6,1.05,.44,1.5,'#686551')
  drum(west,0,14.75,3.11,3.11,.5,ivory,8)
  drum(west,0,15.25,3.28,.5,6.94,copper,8)
  dome(west,0,21.84,.67)
}
