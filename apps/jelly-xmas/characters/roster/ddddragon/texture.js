import {CanvasTexture,SRGBColorSpace,MeshBasicMaterial,Mesh,DoubleSide,PlaneGeometry} from 'three'

// Paint once per design. Keep the same atlas in WebGL and the CPU renderer.
let fabric
function scoutRibbon(){
  const canvas=document.createElement('canvas'),size=512
  canvas.width=canvas.height=size
  const c=canvas.getContext('2d')
  c.scale(1,4)
  const gold=c.createLinearGradient(0,0,0,128)
  for(const [t,color] of [[0,'#d09b43'],[.18,'#ffe7a1'],[.5,'#ffefb9'],[1,'#edb758']])gold.addColorStop(t,color)
  c.fillStyle=gold;c.fillRect(0,0,512,128)
  for(let y=0;y<128;y+=4){
    c.fillStyle='#b1652410';c.fillRect(0,y,512,1)
  }
  for(const y of [3,118]){
    c.fillStyle='#386048';c.fillRect(0,y,512,7)
    for(let x=0;x<512;x+=14){c.fillStyle='#b0753b';c.fillRect(x,y===3?15:111,8,2)}
  }
  function badge(x,y,color){
    c.save();c.translate(x,y);c.rotate(-.63)
    c.fillStyle=color
    c.fill(new Path2D('M-39 7 Q-58 4 -60 -14 Q-63 -42 -40 -40 L-34 -51 L-21 -40 L-10 -48 L-6 -34 Q1 -24 -6 -12 L-3 -1 Q19 -10 32 8 Q44 19 56 4 Q54 27 30 27 L27 41 L13 41 L11 30 L-9 30 L-12 41 L-26 41 Z'))
    c.fillStyle='#253342';c.beginPath();c.arc(-43,-24,5,0,Math.PI*2);c.fill()
    c.fillStyle='#fffae6';c.fillRect(-29,-18,8,7)
    c.restore()
  }
  badge(130,64,'#4389a2');badge(330,66,'#579759')
  c.fillStyle='#d68b39'
  c.fill(new Path2D('M223 28 L232 53 L253 62 L232 70 L223 95 L214 70 L192 62 L214 53 Z'))
  c.fillStyle='#ea7863'
  c.fill(new Path2D('M438 90 C366 55 421 21 435 50 C461 12 493 51 438 90'))
  const map=new CanvasTexture(canvas)
  map.colorSpace=SRGBColorSpace
  const mat=new MeshBasicMaterial({map,side:DoubleSide,toneMapped:false})
  let pixels
  mat.userData.portrait={size,read:()=>pixels??=new Uint32Array(c.getImageData(0,0,size,size).data.buffer)}
  return mat
}
export function dragonTexture(kit,{body}){
  if(typeof document==='undefined')return
  const g=new PlaneGeometry(1,1,24,4),{position,uv}=g.attributes
  for(let i=0;i<position.count;i++){
    const t=uv.getX(i),v=uv.getY(i)-.5
    const x=-.234+.445*t+.084*v
    const y=.826-.383*t+.106*v
    const z=.309-.084*(2*t-1)**2+.016*Math.sin(t*5)-.015*v*v
    position.setXYZ(i,x,y,z)
  }
  g.computeVertexNormals()
  const ribbon=new Mesh(g,fabric??=scoutRibbon())
  ribbon.name='ddddragon-scout-sash'
  body.add(ribbon)
}
