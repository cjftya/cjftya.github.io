import {ayaMovement} from '../honeyz/motion.js'
import {outingBody,outingArms,outingStops} from '../../outings.js'

const {motion:aya,routine:walk}=ayaMovement
export const routine={
  home:'stage',yaw:0,gait:walk.gait,speed:walk.speed,outingStops,
  activities:{stage:{label:'별빛 인사',angle:0}}
}

export const motion={
  ...aya,intro:'blessing',reactions:['blessing',...aya.reactions],
  gesture(p,strength,t){
    aya.gesture(p,strength,t)
    p.blessing=strength('blessing')
    const rest=1-Math.max(p.signature,p.laugh,p.surprise,Math.min(1,p.wave))
    p.soft=Math.max(p.soft,rest)
    p.tilt+=.218*rest
    p.spread=-.006
    p.legYaw=.143
    p.brow-=.12*rest
  },
  outingPose:outingBody,
  poseArms(part,p,t){
    const {arm,elbow,wrist,sign:s}=part
    // Let the rig take over completely while walking, interacting or folding hands.
    const active=Math.max(p.walk,p.signature,p.laugh,p.surprise,p.wave,p.reach,p.playKeys,p.scoop,p.point)
    const w=Math.max(0,1-active)
    wrist.rotation.y=0
    const bend=s<0
    const mix=(x,y)=>x+(y-x)*w
    arm.scale.y=mix(arm.scale.y,1.19)
    arm.rotation.x=mix(arm.rotation.x,bend ? -.69 : -.18)
    arm.rotation.z=mix(arm.rotation.z,s*(bend ? .59 : .49))
    elbow.rotation.z=mix(elbow.rotation.z,s*(bend ? .89+.19*p.blessing : .24))
    elbow.rotation.x=mix(elbow.rotation.x,-.18)
    wrist.rotation.y=mix(wrist.rotation.y,bend ? -.18 : 0)
    wrist.rotation.z=mix(wrist.rotation.z,bend ? -.04+.05*Math.sin(2*t) : .06)
    wrist.scale.set(.94,1+.16*w,.88)
    aya.poseArms(part,p,t)
    // Longer bell cuffs need more room in front of the waist clasp.
    arm.position.z+=.021*p.signature
    arm.rotation.x-=.46*p.signature
    elbow.rotation.x-=.14*p.signature
    wrist.rotation.x-=.27*p.signature
    arm.scale.x*=1-.16*p.signature
    arm.scale.z*=1-.13*p.signature
    outingArms(part,p)
  }
}
