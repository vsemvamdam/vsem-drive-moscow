import * as T from 'three'

type Block=(x:number,y:number,z:number,w:number,h:number,d:number,c:string,mat?:T.Material)=>void
const brick='#b05b42',cream='#e4c8ab',cocoa='#663e34',stone='#634640',frame='#116576'
function courses(){
 const canvas=document.createElement('canvas')
 canvas.width=canvas.height=512
 const ctx=canvas.getContext('2d')!
 ctx.fillStyle='#aaa29c';ctx.fillRect(0,0,512,512)
 for(let j=0;j<32;j++)for(let i=-1;i<8;i++){
  const c=220+Math.round(Math.sin(i*27+j*33)*12)
  ctx.fillStyle='rgb('+c+','+(c-4)+','+(c-7)+')'
  ctx.fillRect(i*64+32*(j%2),j*16,63,15)
 }
 const tex=new T.CanvasTexture(canvas)
 tex.colorSpace=T.SRGBColorSpace;tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.anisotropy=8
 return tex
}
// A half-ellipse and its surround. Its back is recessed behind the radial bars.
function fan(g:T.Group,x:number,y:number,z:number,r:number,h:number,glass:T.Material,stone:T.Material,bronze:T.Material){
 const shape=new T.Shape()
 shape.absellipse(0,0,r,h,0,Math.PI,false,0)
 shape.closePath()
 const pane=new T.Mesh(new T.ShapeGeometry(shape,24),glass)
 pane.position.set(x,y,z);pane.receiveShadow=true;g.add(pane)
 const arch=new T.Shape()
 arch.absellipse(0,0,r+.25,h+.25,0,Math.PI,false,0)
 arch.absellipse(0,0,r,h,Math.PI,0,true,0)
 arch.closePath()
 const border=new T.Mesh(new T.ExtrudeGeometry(arch,{depth:.16,curveSegments:18,bevelEnabled:false}),stone)
 border.position.set(x,y,z-.02);border.castShadow=border.receiveShadow=true;g.add(border)
 for(let i=1;i<5;i++){
  const dx=r*Math.cos(i*Math.PI/5),dy=h*Math.sin(i*Math.PI/5)
  const bar=new T.Mesh(new T.BoxGeometry(.08,Math.hypot(dx,dy),.084),bronze)
  bar.position.set(x+dx*.5,y+dy*.5,z+.042);bar.rotation.z=-Math.atan2(dx,dy);g.add(bar)
 }
}

export function aviation(){
 const map=courses()
 const red=new T.MeshStandardMaterial({color:brick}),metal=new T.MeshStandardMaterial({color:frame})
 const pane=new T.MeshStandardMaterial({color:'#46849a',roughness:.12,metalness:.56,envMapIntensity:1.1})
 const bulb=new T.MeshStandardMaterial({color:'#faf5db'})
 const globe=new T.SphereGeometry(.19,12,8)
 function face(g:T.Group,len:number,height:number,solid:Block,count:number){
   const pitch=len/count
   const tex=map.clone();tex.repeat.set(len/2.1,(height+1.3)/2.5);tex.needsUpdate=true
   const masonry=new T.MeshStandardMaterial({map:tex})
   solid(len/2,height/2-.65,-.14,len,height+1.3,.26,'#c5684d',masonry)
   solid(len/2,.23,.02,len,1.15,.13,stone)
   for(const t of [1.16,1.78,2.38,3.03])solid(len/2,t,.02,len,.135,.09,cocoa)
   for(const t of [3.9,6.28])solid(len/2,t,.07,len,.136,.19,brick)
   for(let i=0;i<count;i++){
     const x=pitch*(i+.5),u=i*pitch
     solid(u,3.41,.06,.5,5.96,.27,brick)
     for(const t of [1.16,1.78,2.38,3.03])solid(u,t,.15,.51,.145,.114,cocoa)
     fan(g,x,4.05,.051,pitch*.404,1.51,pane,red,metal)
     solid(x,4.02,.117,pitch*.82,.1,.17,frame)
     for(let j=1;j<10;j++)solid(u+pitch*j/10,3.525,.058,.225,.22,.11,j%2?cream:cocoa)
     for(let j=0;j<18;j++)solid(u+pitch*(j+.5)/18,6.01,.048,.138,.286,.12,cream)
     solid(u,4.08,.28,.116,.64,.18,'#29232a')
     solid(u,4.36,.43,.27,.16,.43,'#393039')
     const light=new T.Mesh(globe,bulb);light.position.set(u,4.46,.55);g.add(light)
     if(height>7){
       solid(x,7.85,.065,pitch-.41,2.43,.18,cream)
       solid(x,7.87,.174,pitch*.53,1.92,.18,'#c3e1eb',pane)
       for(const v of [-.265,0,.265])solid(x+pitch*v,7.87,.29,.092,1.99,.11,frame)
     }
   }
   solid(len/2,height-.05,.15,len,.17,.48,cocoa)
 }
 function gate(g:T.Group,solid:Block){
   // Local origin on the north wall of 79 s1, along the original gatehouse axis.
   const tex=map.clone();tex.repeat.set(5,3);tex.needsUpdate=true
   const masonry=new T.MeshStandardMaterial({map:tex})
   solid(0,2.77,-5.58,13.15,7.46,11.16,'#c76240',masonry)
   for(const y of [.41,1.29,2.2,3.1,3.97,5.94])solid(0,y,.044,13.21,.22,.24,cream)
   for(const sign of [-1,1]){
     const mid=10.41*sign
     for(const dx of [-2.7,2.7]){
       const x=mid+dx
       solid(x,2.65,-5.23,1,7.5,6.1,cream)
       for(let j=0;j<7;j++)solid(x,j*.61+.55,-5.23,1.045,.32,6.14,brick)
       solid(x,.01,-5.23,1.08,1.7,6.22,stone)
     }
     const vault=new T.Shape()
     vault.moveTo(-2.24,6.42);vault.lineTo(-2.24,3.55)
     vault.quadraticCurveTo(0,4.85,2.24,3.55);vault.lineTo(2.24,6.42);vault.closePath()
     const span=new T.Mesh(new T.ExtrudeGeometry(vault,{depth:6.1,bevelEnabled:false}),new T.MeshStandardMaterial({color:cream}))
     span.position.set(mid,0,-8.28);span.castShadow=span.receiveShadow=true;g.add(span)
     solid(mid,6.25,-5.26,6.65,.49,6.53,brick)
     solid(mid,5.86,-2.04,6.48,.09,.39,cocoa)
     for(let k=-7;k<=7;k++){
       const v=k/7.5,m=new T.Mesh(new T.BoxGeometry(.303,.29,.18),red)
       m.position.set(mid+2.22*v,4.38-.65*v*v,-2.09);m.rotation.z=-.53*v;g.add(m)
     }
     const x=sign*4.98
     solid(x,1.8,.14,1.96,4.1,.16,'#302728')
     fan(g,x,3.79,.23,.98,1.18,pane,red,metal)
     for(const dx of [-1.2,1.2])solid(x+dx,1.83,.24,.44,4,.52,brick)
     solid(x,.14,.21,2.12,.55,.52,stone)
     for(let j=0;j<3;j++){
       const u=sign*3.13+(j-1)*.42
       solid(u,1.76,.58,.065,3.6,.071,'#292636')
       const m=new T.Mesh(globe,bulb);m.position.set(u,3.64+(j===1?.32:0),.58);g.add(m)
     }
   }
   for(const x of [-2.26,0,2.26]){
     solid(x,1.93,.12,1.31,1.63,.13,frame)
     solid(x,1.93,.203,1.11,1.46,.1,'#d0f2ff',pane)
     solid(x,1.93,.28,.073,1.43,.1,frame)
     solid(x,1.94,.28,1.11,.079,.1,frame)
   }
   fan(g,0,4.02,.16,.97,1.05,pane,red,metal)
   const pediment=new T.Shape()
   pediment.moveTo(-6.83,6.5);pediment.lineTo(0,9.44);pediment.lineTo(6.83,6.5);pediment.closePath()
   const top=new T.Mesh(new T.ExtrudeGeometry(pediment,{depth:11.4,bevelEnabled:false}),new T.MeshStandardMaterial({color:'#d5a38a'}))
   top.position.z=-11.3;top.castShadow=top.receiveShadow=true;g.add(top)
   for(const s of [-1,1]){
    const roof=new T.Mesh(new T.BoxGeometry(7.9,.22,11.9),new T.MeshStandardMaterial({color:stone}))
    roof.position.set(s*3.44,8.09,-5.55);roof.rotation.z=-s*.401;roof.castShadow=true;g.add(roof)
   }
   solid(0,6.45,.17,14,.31,.6,brick)
 }
 return {face,gate,bulb}
}
