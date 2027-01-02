import {CatmullRomCurve3,Color,Float32BufferAttribute,Vector3} from 'three'
import {bind,spring} from '../aurelia/silk.js'

// Each horn has broad growth rings near the root and a polished taper.
export function horns(kit,{head},profile,base,edge){
  for(const side of [-1,1]){
    const horn=kit.sweep(head,base,profile.map(([x,y,z,w,offset=0])=>[x*side+offset,y,z,w]),24,12)
    horn.name='dragonHorn'
    const g=horn.geometry,pos=g.attributes.position,colors=[]
    const c=new Color(),dark=new Color(base),light=new Color(edge)
    const rows=pos.count/24,center=new Vector3(),v=new Vector3()
    for(let row=0;row<rows;row++){
      center.set(0,0,0)
      for(let j=0;j<24;j++)center.add(v.fromBufferAttribute(pos,row*24+j))
      center.divideScalar(24)
      const t=row/(rows-1)
      for(let j=0;j<24;j++){
        const k=row*24+j,a=j*Math.PI/12
        const phase=(t*6.5+.12*Math.sin(a*2)+1)%1
        const groove=Math.exp(-((phase-.13)**2)/.004)
        const sheen=Math.exp(-((phase-.26)**2)/.012)
        v.fromBufferAttribute(pos,k).sub(center).multiplyScalar(1-.068*groove+.035*sheen).add(center)
        pos.setXYZ(k,v.x,v.y,v.z)
        c.copy(dark).lerp(light,.08+.19*Math.cos(a*2)**4+.32*sheen+.12*t).multiplyScalar(1-.61*groove)
        c.toArray(colors,colors.length)
      }
    }
    g.setAttribute('color',new Float32BufferAttribute(colors,3))
    g.computeVertexNormals()
  }
}

// Scale relief, staggered rows and a lighter ventral strip share one skin.
export function dragonTail(kit,{mount},profile,{base,edge,belly}){
  const pivot=mount('tail'),group=kit.group(pivot)
  group.name='dragonTail'
  group.userData.deforming=true
  const columns=48,steps=16
  const mesh=kit.sweep(group,base,profile,columns,steps)
  const g=mesh.geometry,pos=g.attributes.position,colors=[]
  const path=new CatmullRomCurve3(profile.map(([x,y,z])=>new Vector3(x,y,z)))
  const center=[],rows=pos.count/columns
  const dark=new Color(base),light=new Color(edge),ivory=new Color(belly),c=new Color(),v=new Vector3()
  for(let i=0;i<rows;i++){
    const t=i/(rows-1),p=path.getPoint(t)
    center.push(p)
    const tangent=path.getTangent(t)
    const inner=new Vector3(tangent.y,-tangent.x,.56).normalize()
    for(let j=0;j<columns;j++){
      const k=i*columns+j
      v.fromBufferAttribute(pos,k).sub(p)
      const underside=v.clone().normalize().dot(inner)
      const stomach=underside>.714
      const u=j*7/columns,row=t*13
      const scallop=stomach?0:.215*Math.cos(2*Math.PI*u)*Math.cos(Math.PI*row)
      const f=(row+scallop+1)%1
      const groove=Math.exp(-((f-.12)**2)/.009)
      const rise=Math.sin(f*Math.PI)
      const ridge=stomach ? .02:.064
      v.multiplyScalar(1+ridge*(rise-groove*.6)).add(p)
      pos.setXYZ(k,v.x,v.y,v.z)
      if(stomach)c.copy(ivory).multiplyScalar(.9+.15*rise-.33*groove)
      else c.copy(dark).lerp(light,.24+.48*rise+.17*scallop).multiplyScalar(1-.78*groove)
      c.toArray(colors,colors.length)
    }
  }
  g.setAttribute('color',new Float32BufferAttribute(colors,3))
  g.computeVertexNormals()
  const count=8,lag=Array.from({length:count},(_,i)=>spring(16-i,.81))
  let bones
  return (time,p)=>{
    bones??=bind(group,count,point=>{
      let nearest=0,distance=Infinity
      for(let i=0;i<rows;i++){
        const d=center[i].distanceToSquared(point)
        if(d<distance){nearest=i;distance=d}
      }
      const f=count*nearest/(rows-1),a=Math.min(count-1,Math.floor(f)),w=f-a
      return [1-w,w,0,a,a+1]
    })
    for(let i=0;i<count;i++){
      const t=(i+1)/count
      const wave=lag[i](time,.13*Math.sin(2.35*time-2.4*t)+.14*p.swing-.25*p.trail)
      bones[i].position.set(t*wave*.5,t*t*.057*Math.sin(2.35*time-3*t),t*wave)
      bones[i].rotation.y=.12*t*wave
    }
  }
}
