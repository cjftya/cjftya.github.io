import {stops} from './routes.js'
import {Vector3,ConeGeometry,Mesh,MeshStandardMaterial} from 'three'
import {throwCue} from './snowPlay.js'
const grow=x=>{const u=Math.min(1,Math.max(0,x));return .001+.999*u*u*(3-2*u)}

export function snowModels({world,group,ball,box,combinePet}){
  const pools=new Map(),used=new Map()
  function build(kind){
    const root=group(world)
    root.name=kind
    if(kind==='snowball'){
      ball(root,0xf4fbff,0,0,0,.093)
      return root
    }
    const base=group(root),middle=group(root),last=group(root)
    if(kind==='snowman'){
      ball(base,0xe1edff,0,.245,0,.31,.27,.3)
      for(const y of [.2,.32])ball(base,0x423655,0,y,.293,.029)
      middle.position.y=.46
      ball(middle,0xfffaff,0,.16,0,.226)
      for(const s of [-1,1]){
        ball(middle,0x362942,s*.081,.197,.206,.026)
        ball(middle,0xff9095,s*.133,.139,.172,.033,.018,.017)
        box(base,0x885349,s*.304,.34,0,.038,.28,.038).rotation.z=-s*.87
      }
      ball(middle,0xff7d29,0,.144,.243,.039,.037,.087)
      last.position.y=.46
      ball(last,0xd72453,0,0,0,.225,.065,.22)
      box(last,0xe9315a,.115,-.1,.246,.086,.24,.042).rotation.z=.24
      ball(last,0x2f8e99,0,.322,0,.186,.128,.18)
      ball(last,0xffebb4,0,.461,0,.063)
    }else{
      box(base,0x914923,0,.12,0,.13,.24,.13)
      for(let i=0;i<3;i++){
        const cone=new Mesh(new ConeGeometry(.33-i*.058,.44,10),
          new MeshStandardMaterial({color:[0x155e57,0x188268,0x31906b][i],flatShading:true}))
        cone.position.y=.36+i*.206
        base.add(cone)
      }
      for(let i=0;i<12;i++){
        const a=i*2.4,r=.29-.011*i
        ball(middle,[0xff466a,0xffcd50,0x86edff][i%3],r*Math.cos(a),.23+i*.048,r*Math.sin(a),.047)
      }
      last.position.y=1.01
      for(let i=0;i<5;i++){
        const a=i*2*Math.PI/5
        box(last,0xffcf48,.043*Math.sin(a),.043*Math.cos(a),0,.057,.148,.046).rotation.z=-a
      }
    }
    combinePet(root)
    return root
  }
  function acquire(kind){
    if(!pools.has(kind))pools.set(kind,[build(kind)])
    const pool=pools.get(kind),i=used.get(kind)??0
    if(!pool[i]){pool[i]=pool[0].clone();world.add(pool[i])}
    used.set(kind,i+1)
    pool[i].visible=true
    return pool[i]
  }
  const target=new Vector3(),launches=new WeakMap()
  return visitors=>{
    used.clear()
    for(const pool of pools.values())for(const model of pool)model.visible=false
    for(const {actor,state:s} of visitors){
      if(s.social?.activity==='snow'){
        const {role,age,other}=s.social
        const {t,flight}=throwCue(age,role)
        if(t<=.43||t>=1.66)continue
        const orb=acquire('snowball')
        // Once airborne the ball follows its own arc, independent of the throwing arm.
        let launch=launches.get(actor)
        if(!launch){
          launch={origin:new Vector3()}
          launches.set(actor,launch)
        }
        if(!flight||launch.role!==role||launch.t>t||launch.peer!==s.social.peerId){
          actor.palm(role?-1:1,launch.origin)
          world.worldToLocal(launch.origin)
          const dx=other[0]-s.position[0],dz=other[2]-s.position[2]
          const offset=.107/Math.max(.01,Math.hypot(dx,dz))
          launch.origin.x+=dx*offset
          launch.origin.z+=dz*offset
          launch.origin.y+=.036
          launch.role=role
          launch.peer=s.social.peerId
        }
        launch.t=t
        orb.position.copy(launch.origin)
        target.fromArray(other)
        target.y+=1.15
        orb.position.lerp(target,flight)
        orb.position.y+=2.6*flight*(1-flight)
        orb.scale.setScalar(grow((t-.43)*5)*grow((1-flight)*5))
      }
      if(!s.craft)continue
      const {tree,blend,progress:u}=s.craft
      const root=acquire(tree?'ornamentTree':'snowman')
      const [x,y,z]=s.position
      const slots=stops.find(stop=>stop.id===s.at).slots
      const slot=slots.find(v=>Math.hypot(x-v.position[0],z-v.position[2])<.1)
      const yaw=slot?.yaw??s.yaw
      root.position.set(x+.59*Math.sin(yaw),y,z+.59*Math.cos(yaw))
      root.rotation.y=tree?.65:-.36
      root.scale.setScalar(blend*s.effectWeight)
      root.children[0].scale.setScalar(grow(u*3.3))
      root.children[1].scale.setScalar(grow((u-.31)*5))
      root.children[2].scale.setScalar(grow((u-.62)*7))
    }
  }
}
