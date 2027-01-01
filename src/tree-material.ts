import * as T from 'three'

export function treeRandom(seed:number){
  return () => ((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
}

export function treeBark(){
  const loader=new T.TextureLoader()
  function surface(name:string){
    const tex=loader.load('./textures/tree-bark-'+name+'.jpg')
    tex.wrapS=tex.wrapT=T.RepeatWrapping
    tex.anisotropy=4
    return tex
  }
  const map=surface('Diffuse')
  map.colorSpace=T.SRGBColorSpace
  return new T.MeshStandardMaterial({map,normalMap:surface('nor_gl'),normalScale:new T.Vector2(.65,.65),roughness:.92,vertexColors:true})
}

// A card spans one terminal spray. Both density levels retain actual gaps
// between the smaller stems so that cast shadows follow the leaf silhouettes.
export function treeLeaves(){
  const canvas=document.createElement('canvas'),cell=512
  canvas.width=canvas.height=cell*2
  const c=canvas.getContext('2d')!,rand=treeRandom(83917)
  for(let tile=0;tile<4;tile++){
    c.save()
    c.translate((tile%2+.5)*cell,(1+Math.floor(tile/2))*cell)
    c.scale(cell,-cell)
    c.beginPath();c.rect(-.486,.001,.972,.984);c.clip()
    const dense=tile>=2,round=tile%2===1
    function twig(x:number,y:number,u:number,v:number,w:number){
      c.lineWidth=w
      c.beginPath();c.moveTo(x,y);c.lineTo(u,v)
      c.strokeStyle='#625138';c.stroke()
    }
    function leaf(x:number,y:number,a:number,light:number){
      const size=(.048+.043*rand())*(dense?.76:.91)
      const width=size*(round?.38:.24)*(.72+.42*rand())
      if(Math.abs(x)>.45 || Math.abs(x+Math.sin(a)*size)>.46 || y>.965 || y+Math.cos(a)*size>.956 || y<.035)return
      const l=light*(.72+.49*rand())
      const r=(108+rand()*28)*l,g=(131+rand()*22)*l,b=(59+29*rand())*l
      c.save()
      c.translate(x,y);c.rotate(-a)
      const bend=(rand()-.5)*width*.75
      for(const side of [-1,1]){
        const f=side>0?.85:1.06
        c.fillStyle='rgb('+Math.floor(r*f)+','+Math.floor(g*f)+','+Math.floor(b*f)+')'
        c.beginPath();c.moveTo(0,0)
        c.bezierCurveTo(side*width*.96,size*.11,side*width+bend,size*.52,bend,size)
        c.lineTo(-side*.0015,.004);c.fill()
      }
      c.restore()
    }
    let x=0,y=0
    const count=dense?19:13
    for(let i=0;i<count;i++){
      const t=(i+1)/count
      const u=x+(rand()-.48)*.048,v=.84*t
      twig(x,y,u,v,.007*(1.1-t))
      x=u;y=v
      const sign=i%2?-1:1
      const reach=Math.min(.47,.12+.37*Math.sin((.17+.8*t)*Math.PI))*(.71+.29*rand())
      const rise=(.13+.27*rand())*(1-t*.81)
      const n=dense?7:5
      let tx=x,ty=y
      for(let j=0;j<n;j++){
        const f=(j+1)/n
        const px=x+(sign*reach*.79-x*.35)*f,py=y+rise*f+.023*Math.sin(f*3.14)
        twig(tx,ty,px,py,.0035*(1.25-f))
        const orient=Math.atan2(px-tx,py-ty)+(j%2?1:-1)*(.5+.8*rand())
        const dx=Math.sin(orient)*(.077+.079*rand()),dy=Math.cos(orient)*(.083+.054*rand())
        twig(px,py,px+dx,py+dy,.0019)
        const light=(.61+.26*t+.26*f)*(.71+.46*rand())
        for(let k=0;k<8;k++){
          const h=(k+1)/8
          leaf(px+dx*h,py+dy*h,orient+(k%2?1:-1)*(.36+rand()*1.4),light)
        }
        tx=px;ty=py
      }
    }
    c.restore()
  }
  const tex=new T.CanvasTexture(canvas)
  tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
  const mat=new T.MeshLambertMaterial({map:tex,side:T.DoubleSide,alphaTest:.29,vertexColors:true,alphaToCoverage:true})
  // Leaves transmit light. Preserve the spray's outward-facing normal on
  // both faces to avoid alternating black/bright planes inside one bough.
  mat.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <normal_fragment_begin>',
      '#include <normal_fragment_begin>\nnormal *= faceDirection;')
  }
  return mat
}
