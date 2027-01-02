import {CatmullRomCurve3,Color,Float32BufferAttribute,Vector3} from 'three'
import {dragonSway} from '../../tail.js'

// Each horn has broad growth rings near the root and a polished taper.
export function horns(kit,{head},profile,base,edge){
  for(const side of [-1,1]){
    const horn=kit.sweep(head,base,profile.map(([x,y,z,w])=>[x*side,y,z,w]),24,16)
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
        const k=row*24+j,a=j*Math.PI/12+(side<0?Math.PI:0)
        const phase=(t*7+.14*Math.cos(a)+1)%1
        const groove=Math.exp(-((phase-.13)**2)/.004)
        const sheen=Math.exp(-((phase-.26)**2)/.012)
        v.fromBufferAttribute(pos,k).sub(center).multiplyScalar(1-.091*groove+.045*sheen).add(center)
        pos.setXYZ(k,v.x,v.y,v.z)
        c.copy(dark).lerp(light,.04+.27*Math.cos(a*2+.48)**8+.48*sheen+.06*t).multiplyScalar(1-.61*groove)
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
  const rows=pos.count/columns
  const dark=new Color(base),light=new Color(edge),ivory=new Color(belly),c=new Color(),v=new Vector3()
  for(let i=0;i<rows;i++){
    const t=i/(rows-1),p=path.getPoint(t)
    const tangent=path.getTangent(t)
    const inner=new Vector3(0,tangent.z,-tangent.y).normalize()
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
  return dragonSway(group,63/-profile.at(-1)[2])
}
