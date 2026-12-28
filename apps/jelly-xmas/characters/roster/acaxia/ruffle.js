import {Color,Float32BufferAttribute} from 'three'
import {detailUV} from '../../surface.js'

// The rolled edge and upper seam share one surface. Offsetting phase between
// tiers keeps their folds from lining up like the teeth of a gear.
export function ruffle({lock},parent,y,r,h,count,base,shadow,phase=0){
  const n=count*7
  const geometry=lock(parent,base,[[y,.97*r,.84*r],[y+.013,r,.86*r],
    [y+h*.54,r-.027,.86*(r-.027)],[y+h,r-.057,.86*(r-.057)]],n).geometry
  const v=geometry.attributes.position,rgb=new Float32Array(v.count*3)
  const a=new Color(base),b=new Color(shadow),c=new Color()
  for(let i=0;i<v.count;i++){
    const t=(v.getY(i)-y)/h,u=(i%n)*2*Math.PI/n
    const fold=.5+.5*Math.cos(u*count+phase-t*.72)
    const radius=1+.085*fold*(1-t)
    v.setXYZ(i,radius*v.getX(i),v.getY(i)-(.019*fold+.01*Math.sin(3*u))*(1-t),radius*v.getZ(i))
    c.copy(a).lerp(b,.61*t+.28*(1-fold)).toArray(rgb,i*3)
  }
  geometry.setAttribute('color',new Float32BufferAttribute(rgb,3))
  geometry.computeVertexNormals()
  detailUV(geometry,n,true)
}
