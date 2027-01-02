import {Bone,Float32BufferAttribute,MathUtils,Matrix4,Skeleton,SkinnedMesh,Uint16BufferAttribute,Vector3} from 'three'

const smooth=MathUtils.smoothstep
// Bind in the garment's local coordinates after rigid batching. The reference
// bone anchors seams. All layers, including trim, use the same spatial weights.
export function bind(group,count,weights){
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
      const [a,b,c=0,first=1,second=2,last=count]=weights(v,i)
      indices.set([0,first,second,last],4*i)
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
export function spring(frequency,damping=.74){
  let time,value=0,speed=0
  return (t,target)=>{
    const dt=t-time
    time=t
    if(!(dt>=0&&dt<.28)){speed=0;return value=target}
    const delta=value-target,w=frequency,d=damping*w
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
  const x=spring(19),z=spring(19),lift=spring(18)
  const edgeX=spring(13),edgeZ=spring(13),tailX=spring(9,.66),tailZ=spring(9,.66)
  const sag=spring(10),flutter=spring(11)
  return t=>{
    // Use the actual animated forearm frame, including torso lean and scale.
    elbow.updateWorldMatrix(true,false)
    down.set(0,-1,0).transformDirection(inv.copy(elbow.matrixWorld).invert())
    const drape=cuff.userData.drape??1
    if(drape!==1)down.set(down.x*drape,(1+down.y)*drape-1,down.z*drape)
    const dx=x(t,down.x),dz=z(t,down.z)
    const pull=lift(t,1+down.y)
    const rx=edgeX(t,down.x),rz=edgeZ(t,down.z)
    const tx=tailX(t,down.x),tz=tailZ(t,down.z)
    const drop=sag(t,1+down.y)
    // Limit the loose end when a gesture brings the forearm across the waist.
    const room=1-.36*smooth(-elbow.rotation.x,.65,1.65)
    const twist=flutter(t,sign*(dx-tx)*.29)
    mid.position.set(.019*dx,.008*pull,.019*dz)
    rim.position.set(.079*rx,.033*pull,.075*rz)
    tip.position.set(.148*tx*room,.073*drop,.135*tz*room)
    tip.position.clampLength(0,.225)
    mid.rotation.set(-.045*dz,0,.045*dx)
    rim.rotation.set(-.105*rz,.4*twist,.105*rx)
    tip.rotation.set(-.16*tz,twist,.16*tx)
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
  const [left,right,train,leftHem,rightHem,frontHem]=bind(cloth,6,({x,y,z})=>{
    const free=smooth(-y,211,514)
    const hem=smooth(-y,375,588)
    const flank=x<0?1:2
    const base=free*(1-hem),tip=free*hem
    if(z<0){
      // At the rear centre the train carries all load. At each flank
      // the weights coincide with the front panel.
      const rearMix=smooth(-z,0,122)
      return [base*(1-rearMix),tip*(1-rearMix),free*rearMix,flank,flank+3,3]
    }
    const seam=smooth(Math.abs(x),0,82)
    return [base*seam,tip*seam,free*(1-seam),flank,flank+3,6]
  })
  const drape=[spring(13),spring(13)],stride=spring(15),sway=spring(8),drag=spring(7)
  const lag=spring(8.5,.68),trail=spring(6),settle=spring(8)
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
    const delayed=lag(t,p.swing),sweep=trail(t,p.trail+.11*p.swing)
    const rise=settle(t,Math.abs(p.swing))
    leftHem.position.set(-18*flare-39*turn,26*Math.max(0,-delayed),23*flare-46*delayed)
    rightHem.position.set(18*flare-39*turn,26*Math.max(0,delayed),23*flare+46*delayed)
    frontHem.position.set(-27*turn,11*rise,21*flare+15*rise)
    train.position.set(-90*sweep,14*flare,-34*flare)
    train.rotation.y=.19*turn
  }
}

// Split the imported mesh by connected locks, keeping each strand on one
// chain even where it crosses the centre line. UV seams share a row.
function lockChains(geometry){
  const {position}=geometry.attributes
  const parent=Int32Array.from({length:position.count},(_,i)=>i)
  function find(i){
    while(parent[i]!==i){
      parent[i]=parent[parent[i]]
      i=parent[i]
    }
    return i
  }
  const indices=geometry.index.array
  for(let i=0;i<indices.length;i+=3){
    const a=find(indices[i])
    parent[find(indices[i+1])]=a
    parent[find(indices[i+2])]=a
  }
  const centers=new Map()
  for(let i=0;i<parent.length;i++){
    const root=find(i)
    if(!centers.has(root))centers.set(root,{x:0,z:0,n:0})
    const c=centers.get(root)
    c.x+=position.getX(i)
    c.z+=position.getZ(i)
    c.n++
  }
  const chains=new Uint16Array(parent.length)
  let id=0
  for(const [root,c] of centers){
    const layer=c.z/c.n<-.48?0:c.z/c.n<-.17?1:2
    chains[root]=(c.x<0?0:6)+2*layer+(id++%2)
  }
  for(let i=0;i<parent.length;i++)chains[i]=chains[find(i)]
  return chains
}

// The arms and collar move in torso space. Sample their capsules in hair
// space so that head tilt, actor scale and stage rotation cancel correctly.
function obstacles(root,back){
  const inv=new Matrix4(),segments=[]
  function add(start,end,radius){
    if(start&&end)segments.push({start,end,radius,a:new Vector3(),b:new Vector3()})
  }
  if(root){
    for(const bell of root.getObjectsByProperty('name','bell')){
      const arm=bell.parent.parent
      add(arm,bell,.117)
      add(bell,bell.parent.getObjectByName('aureliaWrist'),.145)
    }
    const collar=root.getObjectByName('mantle')
    if(collar)add(collar,collar,.245)
  }
  const closest=new Vector3(),axis=new Vector3()
  return {
    update(){
      if(!segments.length)return
      back.updateWorldMatrix(true,false)
      inv.copy(back.matrixWorld).invert()
      const size=inv.getMaxScaleOnAxis()*root.scale.x
      for(const s of segments){
        s.start.getWorldPosition(s.a).applyMatrix4(inv)
        s.end.getWorldPosition(s.b).applyMatrix4(inv)
        s.r=s.radius*size
      }
    },
    depth(point){
      let amount=0
      for(const {a,b,r} of segments){
        axis.subVectors(b,a)
        const u=MathUtils.clamp(closest.subVectors(point,a).dot(axis)/(axis.lengthSq()||1),0,1)
        closest.copy(a).addScaledVector(axis,u)
        amount=Math.max(amount,r+24-closest.distanceTo(point))
      }
      return amount
    }
  }
}

// Separate short wisps from the longer cheek curls. Their pivot is at
// the temple, with no displacement above the part or through the face.
export function fringeMotion(scene,root){
  const hands=root?.getObjectsByProperty('name','aureliaWrist')??[]
  const hand=new Vector3(),inv=new Matrix4()
  const bones=bind(scene,4,({x,y,z})=>{
    const cheek=smooth(-y,.025,.29)
    const weight=smooth(-y,-.34,.12)*smooth(z,.07,.31)
    const side=x<0?1:3
    return [weight*(1-cheek),weight*cheek,0,side,side+1]
  })
  const locks=bones.map((bone,i)=>({bone,sign:i<2?-1:1,lag:spring(i%2?11:18),
    cheek:i%2===1,release:spring(22),temple:new Vector3(i<2?-.43:.43,-.21,.37)}))
  return (t,p,turnLag=0)=>{
    scene.updateWorldMatrix(true,false)
    inv.copy(scene.matrixWorld).invert()
    for(const {bone,sign,lag,cheek,release,temple} of locks){
      let pressure=0
      if(cheek)for(const wrist of hands){
        wrist.getWorldPosition(hand).applyMatrix4(inv)
        pressure=Math.max(pressure,1-smooth(hand.distanceTo(temple),.19,.42))
      }
      const lift=release(t,pressure)
      const target=p.scan+.42*p.tilt
      const inertia=lag(t,target)-target
      const angle=MathUtils.clamp(.22*inertia+.085*turnLag+.032*p.trail+.012*p.swing+
        .006*Math.sin(1.6*t+sign),-.065,.065)
      bone.rotation.z=angle
      bone.position.set(-.15*angle+sign*.048*lift,.32*Math.abs(angle)-.29*sign*angle+.046*lift,.36*Math.abs(angle))
    }
  }
}

export function hairMotion(back,root,waves=back.getObjectByName('Aurelia_Waves')){
  const ids=lockChains(waves.geometry)
  const collision=obstacles(root,back)
  // Keep a small set of actual surface samples per chain for collision.
  const probes=Array.from({length:12},()=>new Map())
  const bones=bind(back,36,({x,y,z},i)=>{
    const first=1+ids[i]*3
    const free=smooth(-y,110,360),mid=smooth(-y,225,455),tip=smooth(-y,406,652)
    if(y< -180&&y> -660){
      const bin=Math.floor(-y/70)*32+Math.floor(x/85)
      const samples=probes[ids[i]]
      if(!samples.has(bin)||samples.get(bin).z<z)samples.set(bin,new Vector3(x,y,z))
    }
    return [free*(1-mid),free*mid*(1-tip),free*mid*tip,first,first+1,first+2]
  })
  const locks=Array.from({length:12},(_,i)=>{
    const rate=6.7+.98*(i%6)+.12*Math.sin(i*3)
    return {base:spring(rate+9),mid:spring(rate+4),tip:spring(rate,.71),
      turn:spring(rate+1),contact:spring(25,.91),samples:[...probes[i].values()]}
  })
  const worldDown=new Vector3(),inv=new Matrix4(),point=new Vector3()
  const heading=new Vector3(),follow=spring(10)
  let lastYaw=0,continuous=0
  return (t,p)=>{
    collision.update()
    back.updateWorldMatrix(true,false)
    worldDown.set(0,-1,0).transformDirection(inv.copy(back.matrixWorld).invert())
    // Unwrap the actual head direction, including turns across ±π.
    heading.set(0,0,1).transformDirection(back.matrixWorld)
    const yawNow=Math.atan2(heading.x,heading.z),delta=yawNow-lastYaw
    continuous+=Math.atan2(Math.sin(delta),Math.cos(delta))
    lastYaw=yawNow
    const turnLag=MathUtils.clamp(follow(t,continuous)-continuous,-.55,.55)
    const drive=.24*p.trail+.063*p.swing-.22*p.tilt-.16*p.swayLag+.22*worldDown.x
    for(let i=0;i<locks.length;i++){
      const {base,mid,tip,turn,contact,samples}=locks[i]
      const phase=t*1.12+.18*(i%6)+(i<6?0:.38)
      const flow=drive+.004*Math.sin(phase)
      const lean=MathUtils.clamp(tip(t,flow),-.18,.18)
      const yaw=turn(t,.32*turnLag-.24*p.trail+.019*p.swing-.34*p.scan)
      const upper=bones[3*i],middle=bones[3*i+1],end=bones[3*i+2]
      upper.rotation.set(0,.26*yaw,.33*base(t,flow))
      middle.rotation.set(.008*p.walk,.64*yaw,.71*mid(t,flow))
      end.rotation.set(.013*p.walk+.005*Math.sin(phase-.7),yaw,lean)
      let depth=0
      for(const sample of samples){
        const joint=sample.y< -530?end:sample.y< -340?middle:upper
        depth=Math.max(depth,collision.depth(point.copy(sample).applyQuaternion(joint.quaternion)))
      }
      // Flow around the shoulder toward the outside and back. Release
      // pressure gradually without allowing the spring to pull inward.
      const push=Math.min(65,Math.max(depth*.74,contact(t,depth)))
      const side=(i<6?-1:1)*push*(i%6>=4?.78:.24)
      upper.position.set(.45*side,0,-.42*push)
      middle.position.set(side,0,-.82*push)
      end.position.set(.72*side,2.7*Math.sin(phase-.8),-.6*push)
    }
    return turnLag
  }
}
