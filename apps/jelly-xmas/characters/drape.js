import {Float32BufferAttribute,Color} from 'three'
import {detailUV} from './surface.js'
// Swing about the waistband. Keep the upper rim inside the jacket.
export function hemMotion(group,body,height){
  const hinge=group(body,0,height,0),cloth=group(hinge,0,-height,0)
  hinge.name='waistPivot'
  return {cloth,move(t,p){
    hinge.rotation.y=-.38*p.trail+.044*p.swing
    hinge.rotation.z=-.29*p.roll-.026*p.swing-.14*p.swayLag
    hinge.rotation.x=-.02*p.walk+.13*p.step-.008*Math.sin(t*2.2)
  }}
}

// Sculpt pleats directly into a continuous hem to avoid intersecting strips.
export function skirt({lock},body,top,bottom,width,color,folds,edge){
  const h=top-bottom,n=folds?folds*6:40
  const rings=[[bottom,width,.86*width],[bottom+h*.28,width-.039,.86*(width-.039)],
    [top-h*.23,.25,.212],[top,.221,.186]]
  function fabric(tint,profile){
    const g=lock(body,tint,profile,n).geometry,pos=g.attributes.position
    const base=new Color(tint),colors=new Float32Array(3*pos.count)
    for(let i=0;i<pos.count;i++){
      const phase=(i%n)*Math.PI*2*folds/n,f=Math.max(0,(top-pos.getY(i))/h)
      const wave=folds?.5+.5*Math.cos(phase):0,r=1+.078*f*wave+.012*Math.sin(f*9)*f
      const gain=(.76+.24*f)*(folds?.72+.31*wave+.04*Math.cos(2*phase):.87+.12*Math.cos(i*4*Math.PI/n))
      base.clone().multiplyScalar(gain).toArray(colors,i*3)
      pos.setXYZ(i,pos.getX(i)*r,pos.getY(i)-.013*wave*f,pos.getZ(i)*r)
    }
    g.setAttribute('color',new Float32BufferAttribute(colors,3))
    g.computeVertexNormals()
    if(profile===rings)detailUV(g,n,true)
  }
  fabric(color,rings)
  if(edge)fabric(edge,[[bottom+.009,width+.003,.86*width+.003],[bottom+.023,width-.003,.86*width-.002]])
}
