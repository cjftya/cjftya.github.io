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
    p.tilt+=.306*rest
    p.spread=0
    p.legYaw=0
    p.brow-=.12*rest
  },
  outingPose(p,travel){
    outingBody(p,travel)
    // Keep the shared gait and planted feet. The shoulders lag the hips.
    const stride=travel.stride*Math.PI
    if(p.walk>0&&Number.isFinite(stride)){
      p.twist-=.036*Math.cos(stride-.57)*p.walk
      p.roll+=.014*Math.sin(stride-.45)*p.walk
      p.scan-=.025*Math.sin(stride-.36)*p.walk
      p.tilt+=.014*Math.sin(stride-.74)*p.walk
    }
    if(travel.at!=='stage')return
    const weight=travel.weight*(1-p.walk)
    p.shift-=.109*weight
    p.twist+=.115*weight
    p.scan-=.091*weight
    p.roll+=.028*weight
    p.sway-=.066*weight
    p.crouch+=.018*weight
  },
  poseArms(part,p,t){
    const {arm,elbow,wrist,sign:s}=part
    // Let the rig take over completely while walking, interacting or folding hands.
    const active=Math.max(p.walk,p.signature,p.laugh,p.surprise,p.wave,p.reach,p.playKeys,p.scoop,p.point)
    const w=Math.max(0,1-active)
    part.foot.rotation.y=.39*w
    wrist.rotation.y=0
    const bend=s<0
    // Keep the wrist seated in the cuff even during the open palm gesture.
    wrist.position.y=-.213
    const mix=(x,y)=>x+(y-x)*w
    arm.scale.y=mix(arm.scale.y,1.21)
    arm.rotation.x=mix(arm.rotation.x,bend ? -.59 : -.21)
    arm.rotation.z=mix(arm.rotation.z,s*(bend ? .50 : .45))
    elbow.rotation.z=mix(elbow.rotation.z,s*(bend ? .87+.17*p.blessing+.035*Math.sin(t*1.9) : .19))
    elbow.rotation.x=mix(elbow.rotation.x,-.18)
    wrist.rotation.y=mix(wrist.rotation.y,bend ? .44 : -.42)
    wrist.rotation.z=mix(wrist.rotation.z,bend ? -.37+.035*Math.sin(2*t) : -.09)
    wrist.scale.set(.97,.93,.9)
    aya.poseArms(part,p,t)
    // Longer bell cuffs need more room in front of the waist clasp.
    arm.position.z+=.021*p.signature
    arm.rotation.x-=.46*p.signature
    elbow.rotation.x-=.14*p.signature
    wrist.rotation.x-=.27*p.signature
    arm.scale.x*=1-.16*p.signature
    arm.scale.z*=1-.13*p.signature
    // Swing outside the wide skirt. Give gestures control as they blend in.
    const clearance=p.walk*(1-Math.min(1,Math.max(p.signature,p.laugh,p.surprise,p.wave,p.reach,p.playKeys,p.scoop,p.point)))
    arm.rotation.z+=s*.15*clearance
    arm.rotation.x-=.10*clearance
    outingArms(part,p)
  }
}
