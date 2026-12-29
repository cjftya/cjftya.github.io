import {AdditiveBlending,BufferAttribute,BufferGeometry,DynamicDrawUsage,LineBasicMaterial,LineSegments,Points,PointsMaterial,Sphere,Vector3} from 'three'
import {smooth} from './rail.js'

// Positions are in village coordinates. Fixed size batches avoid spawning
// individual meshes or timers, even with both lanes occupied.
function batch(world,name,count,color,size,opacity,bounds){
  const g=new BufferGeometry()
  const pos=new BufferAttribute(new Float32Array(3*count),3).setUsage(DynamicDrawUsage)
  g.setAttribute('position',pos)
  const style={color,transparent:true,opacity,depthWrite:false,blending:AdditiveBlending}
  const obj=size?new Points(g,new PointsMaterial({...style,size,sizeAttenuation:false})):new LineSegments(g,new LineBasicMaterial(style))
  obj.name=name
  // Bound the whole motion, not just the initial positions.
  g.boundingSphere=new Sphere(new Vector3().fromArray(bounds),bounds[3])
  world.add(obj)
  return {obj,pos}
}

export function skatePath(t,lane,paired,x,z,out){
  const u=smooth((t-1)/12),a=u*2*Math.PI,r=1.53*Math.sin(Math.PI*u),side=lane?1:-1
  if(paired){
    out[0]=12.45+side*.7*Math.cos(a)+.84*Math.sin(2*a)
    out[2]=18.43-side*.7*Math.sin(a)+1.1*Math.sin(a)
  }else{
    out[0]=x+side*.83*r*Math.sin(a)**2
    out[2]=z+r*Math.cos(a)
  }
  return a
}

export function resortEffects(world){
  const sparks=batch(world,'Campfire embers',22,0xffa330,2.9,.94,[26,1.85,9.24,1.4])
  const rings=batch(world,'Spring ripples',96,0xb9efff,0,.48,[22.05,.774,11.74,1.2])
  const trails=[0,1].map(()=>batch(world,'Blade tracks',96,0xc2f7ff,0,.58,[12.45,.5,18.43,3.1]))
  const snow=[0,1].map(()=>batch(world,'Powder spray',32,0xcceeff,3.25,.92,[20.42,1.4,18,3.6]))
  const layers=[...trails,...snow],point=[0,0,0]
  return (people,time)=>{
    for(let i=0;i<22;i++){
      const u=(i*.618+time*(.45+.04*(i%6)))%1,a=2.4*i+time
      sparks.pos.setXYZ(i,26+.31*Math.cos(a)+.23*u,.95+u*(.82+.19*(i%5)),9.24+.29*Math.sin(a))
    }
    sparks.pos.needsUpdate=true
    for(let i=0;i<96;i++){
      const a=(Math.floor((i%48)/2)+i%2)*Math.PI/12
      const r=.16+.85*((time*.26+(i>=48?.5:0))%1)
      rings.pos.setXYZ(i,22.05+Math.cos(a)*r,.774,11.74+.72*Math.sin(a)*r)
    }
    rings.pos.needsUpdate=true
    for(const layer of layers)layer.obj.visible=false
    for(const {state:s} of people){
      const e=s?.trip
      if(!e)continue
      const {t,lane,kind}=e
      if(kind==='rink'&&t>1&&t<13.95){
        const {obj,pos}=trails[lane]
        obj.visible=true
        obj.material.opacity=.66*smooth((14-t)/1.55)
        for(let i=0;i<96;i++){
          const age=Math.floor(i%48/2)+i%2
          const stamp=Math.max(1,t-age*.084)
          const a=skatePath(stamp,lane,e.duo,e.originX,e.originZ,point)
          const d=i<48?-.108:.108
          pos.setXYZ(i,point[0]+d*Math.cos(a),.505,point[2]-d*Math.sin(a))
        }
        pos.needsUpdate=true
      }else if(kind==='slope'&&t>1.9&&t<5.6){
        const {obj,pos}=snow[lane]
        obj.visible=true
        obj.material.opacity=.95*smooth((t-1.9)/.7)*smooth((5.6-t)/.56)
        const [x,y,z]=s.position
        for(let i=0;i<32;i++){
          const u=(i*.618+t*(1.65+.16*(i%4)))%1
          const dz=.15+.76*u
          pos.setXYZ(i,x+(i%2?1:-1)*(.31+u*(.17+.04*(i%5))),
            y-.12+dz*Math.tan(e.pitch)+(.21+.081*(i%5))*4*u*(1-u),z-dz)
        }
        pos.needsUpdate=true
      }
    }
  }
}
