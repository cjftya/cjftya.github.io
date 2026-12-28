import {Color,Float32BufferAttribute} from 'three'
import {detailUV} from '../../surface.js'

// The white overskirt opens above the roses and falls into two long side points.
function layer({lock},parent,outer){
  const n=96
  const mesh=lock(parent,0xffffff,[[0,.46,.38],[.033,.47,.39],[.4,.4,.34],
    [.72,.295,.26],[1,.219,.18]],n,[1,4,4,3])
  mesh.name=outer?'petalSkirt':'roseSkirt'
  const g=mesh.geometry,v=g.attributes.position,colors=new Float32Array(v.count*3)
  const base=new Color(outer?0xfffbff:0xffb0e6),shade=new Color(outer?0xc694da:0xb43b9e),tint=new Color()
  for(let i=0;i<v.count;i++){
    const a=(i%n)*Math.PI*2/n,front=Math.sin(a),t=1-v.getY(i)
    const wave=.5+.5*Math.cos((outer?8:12)*a+.48*t)
    const train=(1-front)*.17+.19*Math.exp(-((front+.16)**2)/.075)
    const low=outer?.316-train-.031*wave:.165-.049*wave
    const flare=outer?1+.23*(1-front*front)*t:.91
    const r=flare*(1+.068*wave*t)*(outer?1+.22*Math.max(0,-front)*t:1+.15*Math.min(0,front))
    v.setXYZ(i,r*v.getX(i),.549*(1-t)+low*t,r*v.getZ(i))
    tint.copy(base).lerp(shade,.08+.31*(1-wave)+.19*(1-t))
    if(i<n)tint.multiplyScalar(.78)
    tint.toArray(colors,i*3)
  }
  g.setAttribute('color',new Float32BufferAttribute(colors,3))
  g.computeVertexNormals()
  detailUV(g,n,true)
}

export function petals(kit,cloth){
  const {group,lock,sweep}=kit
  const lining=group(cloth,0,.46,0),under=group(lining,0,-.46,0)
  lining.name='moneLining'
  layer(kit,under,false)
  layer(kit,cloth,true)
  // Overlapping cupped petals form the short pink underskirt.
  for(let j=0;j<14;j++){
    const angle=j*Math.PI/7
    if(Math.cos(angle)<.15)continue
    const petal=lock(under,j%2?0xf387d8:0xffb0e7,[
      [.128,.012,.009,.364,.016],[.16,.092,.032,.363,.018],
      [.217,.118,.041,.352,0],[.302,.087,.024,.301,-.034],[.36,.014,.01,.268,-.04]],12,[2,2,2,2])
    petal.scale.x=1.12
    petal.rotation.y=angle
  }
  lock(cloth,0xf1c6ef,[[.485,.253,.216],[.51,.237,.204],[.544,.23,.192]],24)
  const tails=group(cloth,0,.5,-.11)
  for(const s of [-1,1]){
    sweep(tails,0xffedff,[[s*.19,0,0,.02],[s*.438,-.247,-.059,.093,.026],
      [s*.549,-.477,-.098,.076,.018],[s*.495,-.737,-.094,0]],10)
  }
  return (t,p)=>{
    lining.rotation.x=.055*p.step+.012*p.walk*Math.sin(4*t)
    lining.rotation.z=.026*p.swing-.09*p.swayLag
    tails.rotation.x=.05*Math.sin(t*2.2)+.12*p.walk
  }
}
