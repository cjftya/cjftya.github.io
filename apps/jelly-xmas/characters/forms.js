import {SphereGeometry,BufferGeometry,Float32BufferAttribute,CatmullRomCurve3,Vector3} from 'three'

// Shared unit spheres, with smaller tessellation for details like shoe trim.
const spheres=[new SphereGeometry(1,18,12),new SphereGeometry(1,40,28)]
export function softForms(mesh){
  function oval(parent,color,x,y,z,w,h=w,d=w){
    const m=mesh(parent,spheres[Number(w>.25)],color,x,y,z)
    m.scale.set(w,h,d)
    return m
  }
  // Rings along a curved axis: height, width, depth, forward, sideways.
  function lock(parent,color,profile,n=18,intervals){
    const axis=new CatmullRomCurve3(profile.map(([y,,,z=0,x=0])=>new Vector3(x,y,z)))
    const radii=new CatmullRomCurve3(profile.map(([,w,d],i)=>new Vector3(w,d,i)))
    // Allocate rings to landmarks without increasing the total mesh budget.
    const samples=intervals?.flatMap((count,k)=>Array.from({length:count},(_,i)=>(k+i/count)/(profile.length-1)))
    const vertices=[],indices=[],steps=samples?.length??(profile.length-1)*4
    for(let i=0;i<=steps;i++){
      const t=samples?.[i]??i/steps,p=axis.getPoint(t),r=radii.getPoint(t)
      for(let j=0;j<n;j++){
        const a=j*2*Math.PI/n
        vertices.push(p.x+Math.max(.0001,r.x)*Math.cos(a),p.y,p.z+Math.max(.0001,r.y)*Math.sin(a))
        if(i===steps)continue
        const v=i*n+j,b=i*n+(j+1)%n
        indices.push(v,v+n,b,b,v+n,b+n)
      }
    }
    const g=new BufferGeometry()
    g.setAttribute('position',new Float32BufferAttribute(vertices,3))
    g.userData.columns=n
    g.setIndex(indices)
    g.computeVertexNormals()
    return mesh(parent,g,color,0,0,0)
  }
  // Swept elliptical sections stay perpendicular through bends and curls.
  // Each control point gives local x,y,z, half-width and half-depth.
  function sweep(parent,color,points,n=16,subdivisions=5){
    const spine=new CatmullRomCurve3(points.map(([x,y,z])=>new Vector3(x,y,z)))
    const radii=new CatmullRomCurve3(points.map(([,,,w,d=w],i)=>new Vector3(w,d,i)))
    const vertices=[],indices=[],steps=(points.length-1)*subdivisions
    const right=new Vector3(1,0,0),up=new Vector3(),v=new Vector3()
    for(let i=0;i<=steps;i++){
      const t=i/steps,center=spine.getPoint(t),dir=spine.getTangent(t),r=radii.getPoint(t)
      right.addScaledVector(dir,-dir.dot(right)).normalize()
      up.crossVectors(dir,right)
      for(let j=0;j<n;j++){
        const a=j*Math.PI*2/n
        v.copy(center).addScaledVector(right,Math.max(.0001,r.x)*Math.cos(a))
          .addScaledVector(up,Math.max(.0001,r.y)*Math.sin(a))
        vertices.push(v.x,v.y,v.z)
        if(i===steps)continue
        const k=i*n+j,l=i*n+(j+1)%n
        indices.push(k,l,k+n,l,l+n,k+n)
      }
    }
    const g=new BufferGeometry()
    g.setAttribute('position',new Float32BufferAttribute(vertices,3))
    g.userData.columns=n
    g.setIndex(indices)
    g.computeVertexNormals()
    return mesh(parent,g,color,0,0,0)
  }
  return {oval,lock,sweep}
}
