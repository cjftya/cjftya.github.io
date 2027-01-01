import {CanvasTexture,Float32BufferAttribute,SRGBColorSpace} from 'three'

// The two overskirt panels share a mirrored embroidery pattern. Leave a
// white margin for untextured trim batched into the same draw call.
let fabric
function thread(){
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=1024
  const c=canvas.getContext('2d')
  c.fillStyle='#fff'
  c.fillRect(0,0,1024,1024)
  c.lineCap='round'
  function stitch(path,width=5){
    const p=new Path2D(path)
    for(const [line,color] of [[width+2,'#b68283'],[width,'#efb57a'],[width*.36,'#fff4cb']]){
      c.strokeStyle=color;c.lineWidth=line;c.stroke(p)
    }
  }
  function spark(x,y,r){
    c.save();c.translate(x,y);c.scale(.53,1)
    c.fillStyle='#ecc588'
    c.fill(new Path2D('M0 -'+r+'Q0 0 '+r+' 0Q0 0 0 '+r+'Q0 0 -'+r+' 0Q0 0 0 -'+r))
    c.restore()
  }
  for(const y of [921,941,950])stitch('M22 '+y+' H1001',y===941?7:2)
  for(let i=0;i<10;i++){
    const x=65+99*i
    spark(x,912,17)
    c.save();c.translate(x,911)
    stitch('M0 0 Q-23 -68 -44 -34 C-58 -6 -27 -11 -34 -30 M0 0 Q23 -68 44 -34 C58 -6 27 -11 34 -30',2.5)
    c.restore()
  }
  for(let i=0;i<4;i++){
    c.save();c.translate(124+i*214,0)
    stitch('M-60 869 C-58 753 44 716 28 572 C12 453 -52 511 -40 579 C-34 610 -17 610 -16 583',4)
    stitch('M-37 798 C-10 710 66 783 60 678 C57 644 34 655 39 687',3)
    stitch('M26 568 Q31 489 13 414 Q4 371 17 319',2.2)
    spark(25,439,42);spark(7,719,29);spark(-27,637,13)
    c.restore()
  }
  const texture=new CanvasTexture(canvas)
  texture.colorSpace=SRGBColorSpace
  texture.anisotropy=4
  return texture
}

export function pattern(g,cols,rows,mirror){
  const uv=[]
  for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
    uv.push(.022+.955*(mirror?1-i/cols:i/cols),.973-.922*j/rows)
  }
  g.setAttribute('uv',new Float32BufferAttribute(uv,2))
  const expanded=[]
  for(const k of g.index.array)expanded.push(uv[2*k],uv[2*k+1])
  g.userData.detailUV=new Float32BufferAttribute(expanded,2)
}
export function embroidery(kit,{body}){
  if(typeof document==='undefined')return
  const cloth=body.getObjectByName('aureliaTrain')
  cloth.traverse(node=>{
    if(!node.geometry?.attributes.uv||node.geometry.type!=='BufferGeometry')return
    const m=node.material=node.material.clone()
    m.map=fabric??=thread()
    if(kit.actorMat){
      m.onBeforeCompile=kit.actorMat.onBeforeCompile
      m.customProgramCacheKey=()=> 'aurelia-embroidery'
    }
  })
}
