import {Bone,Float32BufferAttribute,MathUtils,Matrix4,Skeleton,SkinnedMesh,Uint16BufferAttribute,Vector3} from 'three'

const smooth=MathUtils.smoothstep
// Bind in the garment's local coordinates after rigid batching. The reference
// bone anchors seams. All layers, including trim, use the same spatial weights.
function bind(group,count,weights){
  const bones=Array.from({length:count+1},(_,i)=>{
    const bone=new Bone()
    bone.name=group.name+'_'+i
    group.add(bone)
    return bone
  })
  const skeleton=new Skeleton(bones,bones.map(()=>new Matrix4()))
  const v=new Vector3()
  for(const part of [...group.children]){
    if(!part.isMesh||!part.visible)continue
    part.updateMatrix()
    const g=part.geometry.clone(),pos=g.attributes.position
    const indices=new Uint16Array(pos.count*4),values=new Float32Array(pos.count*4)
    for(let i=0;i<pos.count;i++){
      v.fromBufferAttribute(pos,i).applyMatrix4(part.matrix)
      const [a,b,c=0]=weights(v)
      indices.set([0,1,2,count],4*i)
      values.set([Math.max(0,1-a-b-c),a,b,c],4*i)
    }
    g.setAttribute('skinIndex',new Uint16BufferAttribute(indices,4))
    g.setAttribute('skinWeight',new Float32BufferAttribute(values,4))
    const skin=new SkinnedMesh(g,part.material)
    skin.name=part.name
    skin.position.copy(part.position)
    skin.quaternion.copy(part.quaternion)
    skin.scale.copy(part.scale)
    skin.bind(skeleton,part.matrix)
    // The resident is already culled as a whole.
    skin.frustumCulled=false
    group.remove(part)
    group.add(skin)
  }
  return bones.slice(1)
}

// Exact damped response for a constant target over dt. Reset on time jumps
// when the camera comes back to a previously unsampled resident.
function spring(frequency){
  let time,value=0,speed=0
  return (t,target)=>{
    const dt=t-time
    time=t
    if(!(dt>=0&&dt<.28)){speed=0;return value=target}
    const delta=value-target,w=frequency,d=.74*w
    const a=Math.exp(-d*dt),s=Math.sin(w*dt)/w,c=Math.cos(w*dt)
    value=target+a*(delta*c+(speed+d*delta)*s)
    speed=a*(speed*c-(d*speed+(w*w+d*d)*delta)*s)
    return value
  }
}

function bell({arm,elbow,sign}){
  const cuff=elbow.getObjectByName('bell')
  const [mid,rim,tip]=bind(cuff,3,({x,y,z})=>{
    const reach=Math.max(-y,Math.hypot(x,z)-.068)
    const pinned=smooth(reach,.018,.134)
    const edge=smooth(reach,.092,.212)
    const tail=smooth(reach,.19,.29)
    return [pinned*(1-edge),pinned*edge*(1-tail),pinned*edge*tail]
  })
  const [shoulder,bend]=bind(arm.getObjectByName('upperSilk'),2,({y})=>
    [smooth(y,-.086,.038),smooth(-y,.12,.235)])
  const inv=new Matrix4(),down=new Vector3()
  const x=spring(12),z=spring(13),lift=spring(16)
  return t=>{
    // Use the actual animated forearm frame, including torso lean and scale.
    elbow.updateWorldMatrix(true,false)
    down.set(0,-1,0).transformDirection(inv.copy(elbow.matrixWorld).invert())
    const dx=x(t,down.x),dz=z(t,down.z)
    const pull=lift(t,1+down.y)
    mid.position.set(.023*dx,.009*pull,.022*dz)
    rim.position.set(.081*dx,.032*pull,.081*dz)
    tip.position.set(.143*dx,.065*pull,.137*dz)
    mid.rotation.set(-.054*dz,0,.054*dx)
    rim.rotation.set(-.104*dz,0,.104*dx)
    tip.rotation.set(-.15*dz,0,.15*dx)
    shoulder.rotation.z=-.34*arm.rotation.z
    shoulder.rotation.x=-.22*arm.rotation.x
    bend.rotation.set(.19*elbow.rotation.x,0,.2*elbow.rotation.z)
    bend.position.set(-.185*bend.rotation.z,0,.185*bend.rotation.x)
    return MathUtils.clamp(.66*sign*arm.rotation.z+.38*Math.abs(arm.rotation.x)-.14,0,1)
  }
}

export function garmentMotion(sides,mantle,cloth){
  const cuffs=sides.map(bell)
  const edges=bind(mantle,2,({x})=>[smooth(-x,52,202),smooth(x,52,202)])
  const [left,right,train]=bind(cloth,3,({x,y,z})=>{
    const free=smooth(-y,211,654),rear=smooth(-z,0,180),side=smooth(x,-96,96)
    return [free*(1-rear)*(1-side),free*(1-rear)*side,free*rear]
  })
  const drape=[spring(13),spring(13)],stride=spring(10),sway=spring(8),drag=spring(7)
  return (t,p)=>{
    for(let i=0;i<2;i++){
      const h=drape[i](t,cuffs[i](t))
      edges[i].position.set(sides[i].sign*8*h,49*h,15*h)
      edges[i].rotation.z=sides[i].sign*.084*h
    }
    const step=stride(t,p.swing),turn=sway(t,p.trail+.12*p.swing)
    const flare=drag(t,p.walk+.5*Math.abs(p.swing))
    left.position.set(-10*flare,17*Math.max(0,-step),12*flare-34*step)
    right.position.set(10*flare,17*Math.max(0,step),12*flare+34*step)
    train.position.set(-66*turn,10*flare,-27*flare)
    train.rotation.y=.19*turn
  }
}

export function hairMotion(back){
  const [left,right]=bind(back,2,({x,y})=>{
    const free=smooth(-y,90,595),side=smooth(x,-115,115)
    return [free*(1-side),free*side]
  })
  const a=spring(7),b=spring(9)
  return (t,p)=>{
    const target=.25*p.trail+.057*p.swing-.135*p.tilt
    left.rotation.z=a(t,target+.014*Math.sin(2*t))
    right.rotation.z=b(t,target+.016*Math.sin(2*t+.9))
  }
}
