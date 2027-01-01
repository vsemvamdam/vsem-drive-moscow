import * as T from 'three'

// Three long, road-facing garage elevations on Marshala Vasilevskogo.
// Original landscape studies. No pixels from street photography.
export const murals=['w105733205','w105733220','w105733218']
export function landscapePainting(section:number){
 const canvas=document.createElement('canvas'),w=canvas.width=4096,h=canvas.height=144
 const c=canvas.getContext('2d')!
 let seed=81+section*790
 function r(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 function blob(x:number,y:number,a:number,b:number,paint:string){
  c.fillStyle=paint;c.beginPath();c.ellipse(x,y,a,b,0,0,6.29);c.fill()
 }
 function line(x:number,y:number,u:number,v:number,width:number,color:string){
  c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke()
 }
 const sky=c.createLinearGradient(0,0,0,78)
 sky.addColorStop(0,'#529ec5');sky.addColorStop(1,'#e7e4c9')
 c.fillStyle=sky;c.fillRect(0,0,w,h)
 for(let i=0;i<90;i++){
  const x=r()*w,y=r()*45
  for(let k=0;k<20;k++)blob(x+r()*100,y+r()*8,6+r()*33,1+r()*6,'#faf3e532')
 }
 function ridge(top:number,depth:number,k:number,paint:string){
  c.fillStyle=paint;c.beginPath();c.moveTo(0,h)
  for(let x=0;x<=w;x+=2)c.lineTo(x,top+depth*(.52*Math.sin(x*.024+k)+.32*Math.sin(x*.054-k)+.16*Math.cos(x*.106+k)+.072*r()))
  c.lineTo(w,h);c.fill()
 }
 ridge(44,17,section*11,'#768a98');ridge(53,15,5,'#506a76')
 ridge(62,12,10,'#3c674f');ridge(69,12,20,'#60884e')
 ridge(79,11,37,'#94b15d');ridge(90,15,32,'#759942');ridge(108,11,50,'#526f36')
 for(let i=0;i<4100;i++){
  const x=r()*w,y=76+r()*59
  line(x,y,x+r()*12,y-1,.3+r()*2,r()>.5?'#daca6544':'#12362940')
 }
 function tree(x:number,b:number,l:number,pine=false){
  line(x,b,x,b-l,l*.055,'#493f2b')
  if(pine){
   for(let j=0;j<19;j++){
    const y=b-l+l*j*.044
    for(const d of [-1,1])line(x,y,x+d*l*(.018+.010*j+r()*.055),y+l*(.08+r()*.08),.065*l,d===1?'#264937':'#365d38')
   }
  }else{
   for(let j=0;j<50;j++){
    const a=r()*6.28,m=r()*.29*l
    blob(x+m*Math.cos(a),b-l*.77+m*Math.sin(a),l*(.038+.13*r()),l*(.042+.09*r()),['#254934','#416534','#4d7935','#5a8738','#769742'][Math.floor(r()*5)])
   }
  }
 }
 function lake(x:number,y:number,width:number){
  const fill=c.createLinearGradient(0,y,0,y+34)
  fill.addColorStop(0,'#a2c3cc');fill.addColorStop(.38,'#6197b3');fill.addColorStop(1,'#234f66')
  c.fillStyle=fill;c.beginPath();c.ellipse(x,y+16,width,20,0,0,6.29);c.fill()
  for(let i=0;i<440;i++){
   const p=r()*2-1,v=y+15+(r()-.5)*35*Math.sqrt(1-p*p)
   line(x+p*width,v,x+p*width+2+r()*19,v,.15+r()*1.2,r()>.45?'#dfe7da7e':'#2f695576')
  }
  for(let i=0;i<48;i++){
   let p=r()*2-1
   blob(x+p*width,y+16+19*Math.sqrt(1-p*p)+r()*5,r()*15+2,2+r()*5,['#656d5d','#aaa690','#6c8048'][i%3])
  }
 }
 function deer(x:number,y:number,k:number,flip:number){
  c.save();c.translate(x,y);c.scale(k*flip,k);c.lineCap='round'
  blob(0,0,17,2,'#23382699')
  for(const s of [-1,1])for(const z of [-1,1]){
   const m=s*9+z*1.7
   line(m,-18,m-s*2+z*1.4,-9,2.5,'#725039')
   line(m-s*2+z*1.4,-9,m+z*2,0,1.4,'#412e25')
  }
  blob(0,-19,13,6.5,'#825633');blob(0,-17,10,3,'#a47447');blob(-11,-20,2,4,'#e4ca99')
  line(9,-17,14,-31,5.5,'#80512f');line(12,-16,16,-28,1.7,'#dfbf8d')
  blob(16,-31,5,3.5,'#714326');line(17,-31,22,-29,3,'#855e3e');blob(22,-29,1.2,1,'#251f18')
  blob(17,-32,.8,.7,'#141814');line(15,-33,10,-36,2,'#5c3e23')
  if(k>1)for(const s of [-1,1]){
   line(15,-33,13+s*5,-40,1.2,'#654b35');line(13+s*5,-40,16+s*8,-46,1.1,'#654b35')
   line(13+s*5,-40,14+s*3,-46,.9,'#654b35')
  }
  c.restore()
 }
 for(let i=0;i<325;i++)tree(r()*w,58+r()*15,4+r()*22,section===0||r()>.7)
 for(let i=0;i<6;i++)lake(i*800+120,70+r()*22,150+r()*120)
 for(let i=0;i<100;i++){
   const x=r()*w
   if(section===1&&x>1280&&x<2030)continue
   tree(x,89+r()*34,r()*38+12,section===0||r()>.7)
 }
 if(section===1){
  c.save();c.translate(635,0)
  lake(966,80,196)
  for(let i=0;i<38;i++)blob(830+r()*250,55+r()*27,10+r()*26,5+r()*15,i%2?'#696e66':'#84877d')
  for(let i=0;i<45;i++){
   const x=953+r()*56
   line(x,58,x+4+r()*14,92+r()*5,1+r()*2,i%3?'#b3c6c8':'#e2e5db')
   blob(x+10,94+r()*4,10,2,'#e2f1e955')
  }
  deer(1140,114,.82,1);deer(1201,114,1.07,-1)
  c.restore()
  lake(2410,68,324)
  for(let i=0;i<16;i++)tree(3530+r()*566,116,84+r()*50)
 }else{
  for(let i=0;i<5;i++)deer(480+i*670+r()*65,111,.75+r()*.4,i%2?-1:1)
  if(section===2)for(let i=0;i<90;i++)tree(r()*w,110,44+r()*55)
 }
 // Weathered concrete, panel joints, holes and runoff in the painted surface.
 for(let x=0;x<w;x+=128){
   line(x,0,x,h,2,'#3533308e');line(x+2,0,x+2,h,1,'#f0e8c844')
   blob(x+68,23,2.5,2.6,'#303330');line(x+68,26,x+68,28+r()*18,2,'#332e2333')
 }
 for(let i=0;i<9200;i++){
  const x=r()*w,y=h-Math.pow(r(),3)*32
  blob(x,y,r()*11,r()*6,r()<.5?'#9689788e':'#645f584b')
 }
 const im=c.getImageData(0,0,w,h)
 for(let i=0;i<im.data.length;i+=4){
  const grain=(r()-.5)*28
  for(let j=0;j<3;j++)im.data[i+j]+=grain
 }
 c.putImageData(im,0,0)
 const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8
 return tex
}
