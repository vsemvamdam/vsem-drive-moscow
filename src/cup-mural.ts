import * as T from 'three'

// Юбилейная роспись на Ходынском бульваре. Две стены с общим мотивом.
// Силуэты на дальнем торце условны.
function paint(end:boolean){
 const sheet=document.createElement('canvas')
 sheet.width=1536;sheet.height=768
 const c=sheet.getContext('2d')!,gold='#ecd387',navy='#172044'
 c.fillStyle='#91202b';c.fillRect(0,0,1536,768)
 const draw=(path:string,fill=navy)=>{c.fillStyle=fill;c.fill(new Path2D(path))}
 draw('M100 -20 Q570 438 545 -30 Z M-50 170 C220 13 370 510 780 323 C332 510 302 2 -50 20 Z')
 draw('M570 -40 C803 715 820 -70 1220 270 S1440 71 1497 -60 C1350 403 1010 -200 850 0 S730 40 730 -40Z')
 draw('M45 800 C141 411 492 525 729 780 Q404 710 359 790 Z M1139 820 C968 567 985 80 1591 545 Q1000 263 1301 808 Z')
 function cup(x:number,y:number,s:number){
  c.save();c.translate(x,y);c.scale(s,s)
  c.beginPath();c.arc(0,30,106,0,2*Math.PI);c.strokeStyle=gold;c.lineWidth=51;c.stroke()
  draw('M-124 -142 L-48 37 L-72 146 L75 146 L46 39 L125 -160Z','#70221f')
  draw('M-109 -116 L-45 -131 L-23 27Z M-24 -135 L65 -143 L-3 27Z M78 -148 L112 -166 L17 33Z M-41 37 L47 37 L41 55 L-39 55Z M-35 61 L39 61 L64 131 L-62 131Z M-81 136 L78 136 L88 151 L-83 151Z',gold)
  draw('M-10 70 L27 70 L18 103 L41 122 L-38 122Z','#a86839')
  c.restore()
 }
 function title(x:number,y:number,s:number){
  c.save();c.translate(x,y);c.scale(s,s)
  c.fillStyle=gold;c.font='900 366px Arial';c.fillText('2',-239,122)
  cup(79,-12,1.05)
  c.textAlign='center';c.font='900 35px Arial';c.fillStyle=gold
  c.fillText('ЛЕТ ПОБЕДЕ ПФК ЦСКА',0,218);c.fillText('В КУБКЕ УЕФА',0,268)
  c.restore()
 }
 if(end){
  title(1250,359,.74)
  cup(591,276,1.38)
  for(const [x,y,s] of [[290,470,1.2],[872,454,1.15],[590,525,1.4]]){
   c.save();c.translate(x,y);c.scale(s,s)
   draw('M-146 280 L-101 65 L-35 28 L35 28 L107 65 L141 280Z','#b9ae7d')
   draw('M-113 268 L-90 72 L-32 47 L0 84 L36 47 L82 66 L122 268Z','#384652')
   draw('M-78 211 L35 51 L80 75 L-14 222Z','#667575')
   c.fillStyle='#b5af89';c.beginPath();c.ellipse(0,-6,39,54,0,0,2*Math.PI);c.fill()
   draw('M-39 -8 Q-52 -84 31 -58 L40 -19 L4 -32 L-30 -18 L-31 12Z')
   c.restore()
  }
 }else title(793,368,1)
 const tex=new T.CanvasTexture(sheet)
 tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8
 return new T.MeshStandardMaterial({map:tex,roughness:.91})
}
export function cupMural(scene:T.Scene,b:any,ground:(x:number,z:number)=>number){
 const group=new T.Group()
 group.name='Ходынка · 20 лет победе в Кубке УЕФА'
 const [x,z]=b.origin,h=6.52
 group.position.set(x,ground(x,z),z)
 const [[ax,az],[bx,bz],,[dx,dz]]=b.ring
 const length=Math.hypot(bx-ax,bz-az),width=Math.hypot(dx-ax,dz-az)
 group.rotation.y=-Math.atan2(bz-az,bx-ax)
 const wall=new T.MeshStandardMaterial({color:0xd4d2c7})
 const body=new T.Mesh(new T.BoxGeometry(length,h+.66,width),[wall,paint(false),wall,wall,wall,paint(true)])
 body.position.y=(h-.66)*.5
 group.add(body)
 const box=(u:number,y:number,v:number,w:number,t:number,d:number,c:number)=>{
  const panel=new T.Mesh(new T.BoxGeometry(w,t,d),new T.MeshStandardMaterial({color:c}))
  panel.position.set(u,y,v);group.add(panel)
 }
 box(0,h,0,length+.08,.1,width+.08,0x606063)
 box(-length/2,.76,width*.32,.19,2.35,1.09,0x31333c)
 box(-length/2-.101,.71,width*.32,.06,2.22,.94,0x426169)
 box(-length/2-.154,.98,width*.32+.32,.09,.25,.046,0xb5b8b4)
 group.traverse(o=>{o.castShadow=o.receiveShadow=true})
 scene.add(group)
}
