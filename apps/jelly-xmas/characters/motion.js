const clamp=x=>Math.min(1,Math.max(0,x))
const ease=x=>{const u=clamp(x);return u*u*(3-2*u)}

// A route owns locomotion only. No character-specific idle gesture is implicit.
export function patrol({pace=1,range=.5,phase=0,reactions=[],idle=[],gesture}={}){
  return (time,state,p)=>{
    const t=time*pace+phase, cycle=t%18, u=cycle%9
    const sign=cycle<9?1:-1
    const phaseStep=clamp((u-4.45)/1.65)*3
    const a=clamp(phaseStep),b=clamp(phaseStep-1),c=clamp(phaseStep-2)
    const lead=ease(a)+ease(c),pass=2*ease(b)
    const travel=.5*a*a+b+c-.5*c*c
    p.shift=p.softStep=p.handLag=p.elbowLag=0
    p.swayLag=p.trail=0
    p.walk=ease((u-4.45)*4)*ease((6.1-u)*4)
    p.offset=sign*range*(travel-1)
    p.forward=range*(lead-travel)
    p.other=range*(pass-travel)
    p.step=.105*(pass-lead)
    p.swing=Math.sin(Math.PI*phaseStep)**2*(b>0&&b<1?-1:1)
    p.facing=ease((u-3.68)/.77)*ease((6.95-u)/.85)
    p.turn=sign*Math.PI/2*p.facing

    const social=state.travel?.social
    const offset=social?.mode==='duet'?.48:social?.role?1.72:.36
    const age=social?social.age-offset:time-state.touched
    const ensemble=state.travel?.ensemble
    const answering=social?.trick&&social.role===1
    const duration=answering ? .78 : social?.mode==='duet'?3.4:social?1.62:2.85
    const power=social?.mode==='circle'?0:ease(age*(ensemble||social?.activity?3:6))*ease((duration-age)*3)
    p.reactionWeight=power
    const action=social?(social.action??'wave'):reactions[state.reaction]
    const laughAt=answering?3.55:3.04
    const joy=social&&!social.activity&&reactions.includes('laugh')?ease((social.age-laughAt)*4)*ease((4.18-social.age)*3):0
    const play=ease((u-.47)*2.6)*ease((3.1-u)*2.5)*(1-power)
    const passive=state.travel?null:idle[sign>0?0:1]
    const showcase=state.travel?.showcase
    const signature=ensemble?.signature??ensemble?.solo??0
    const strength=id=>(showcase===id?1-power:id===ensemble?.intro?signature*(1-power):0)+(action===id?power:0)+(passive===id?play:0)
    const local=power>0||social?age:u-.47
    // Replies can borrow a signature gesture without drawing its equipment.
    const casual=social?.reply||social?.activity||social?.mode==='chat'||social?.mode==='prank'
    p.propWeight=casual?0:ensemble?.prop===false?(action===ensemble.intro?power:0):1
    const hello=strength('wave')
    p.wave=hello*(1.72+.24*Math.sin(13*local))
    p.laugh=strength('laugh')+joy
    p.giggle=p.laugh*Math.sin(local*10)
    p.surprise=strength('surprise')
    p.startle=p.surprise*ease((.73-local)*3)
    p.crouch=.026*p.laugh+.019*p.giggle
    p.spread=p.legYaw=p.raise=p.grin=0
    p.lift=.115*p.startle*Math.max(0,Math.sin(local*5))
    p.tilt=.055*Math.sin(t*2)+hello*.22-.17*p.laugh+.036*p.giggle-.14*p.surprise
    p.roll=-.035*p.giggle
    p.nod=.06*p.giggle-.08*p.surprise
    p.blink=1-.95*Math.max(0,1-Math.abs((t%3.7)-3.5)/.105)
    p.brow=.14-.23*hello-.31*p.surprise
    p.smile=.48+.52*(p.laugh+p.surprise+hello)
    gesture?.(p,strength,ensemble?.local??local)
    if(social?.mode==='duet'){
      const beat=Math.sin(6.1*social.age)
      const w=ease((social.age-.36)*3)*ease((4.2-social.age)*3)
      p.roll+=.14*w*beat*(social.role?-1:1)
      p.lift+=.085*w*Math.max(0,beat)
      p.tilt-=.11*w*beat
    }
  }
}

export function poseArms({arm,elbow,wrist,fingers,sign:s},p,t){
  const {laugh,surprise,giggle,step}=p
  const greet=s===1?p.wave:0
  arm.position.z=.039*laugh
  arm.scale.set(.72,.88,.75)
  wrist.scale.setScalar(1)
  arm.rotation.set(-.09-s*step-.29*greet-.91*laugh-.58*surprise,-s*.25*laugh,
    s*(.29+.85*greet+.7*surprise-.18*laugh),'YXZ')
  elbow.rotation.set(-.18-.26*greet-1.61*laugh-.37*surprise,0,.32*greet-s*.16*laugh)
  wrist.rotation.set(-.25*laugh+.14*giggle,0,s*.1+greet*.24*Math.sin(13*t))
  // Let the forearm trail the shoulder. Fade out before a signature pose.
  const relaxed=p.softStep??0
  if(relaxed){
    arm.rotation.x+=.115*relaxed
    arm.rotation.z-=s*.046*relaxed
    elbow.rotation.x-=.093*relaxed+s*p.elbowLag
    elbow.rotation.z-=s*.027*relaxed
    wrist.rotation.x+=s*p.handLag
    wrist.rotation.z-=s*.14*relaxed
  }
  fingers.rotation.x=.84*laugh+.12*relaxed
}

// One half cycle is a step. The support ankle moves back by the distance
// travelled while the swing ankle eases between consecutive ground contacts.
export function walkRoute(p,travel,gait={}){
  const {stride,stepLength=.31,steps}=travel
  const amount=travel.social?.strideWeight??travel.amount
  const index=Math.floor(stride),u=stride-index,sign=index%2?-1:1
  const first=steps&&index===0,last=steps&&index===steps
  const phase=clamp(first?2*u-1:last?2*u:u)
  const arc=Math.sin(Math.PI*phase)**2
  const support=(.5-u)*stepLength
  const free=support+stepLength*(first?ease(phase):last?ease(phase)-1:2*ease(u)-1)
  // During a scheduled trip, distance already accounts for slowing down.
  // Scaling contacts again by speed would drag the supporting foot.
  const active=steps?1-(travel.social?.blend??(travel.social?1:0)):amount
  p.forward=active*(sign>0?free:support)
  p.other=active*(sign>0?support:free)
  p.swing=sign*arc*amount
  p.walk=p.facing=amount
  p.offset=p.turn=0
  const cycle=Math.PI*stride
  const drive=Math.cos(cycle-.24)*amount
  const relaxed=amount*(1-(p.reactionWeight??0))
  p.softStep=relaxed
  p.elbowLag=.084*Math.cos(cycle-.72)*relaxed
  p.handLag=.09*Math.cos(cycle-1.16)*relaxed
  p.step=(gait.arm??.21)*.86*drive
  // Transfer weight to the supporting side slightly ahead of the chest.
  const width=(gait.sway??.025)*amount
  p.shift=-1.23*width*Math.sin(cycle+.12)
  p.sway=-.85*width*Math.sin(cycle-.19)
  p.twist=-.066*drive
  p.roll+=.018*amount*Math.sin(cycle-.32)
  p.clearance=(gait.height??.071)*(1+.19*Math.cos(Math.PI*phase))
  p.toe=(.22-.39*phase)*arc*amount
  p.nod+=.011*amount*Math.sin(cycle*2-.52)
  p.tilt-=.35*p.sway
  p.sideStep=(p.sideStep??0)*(1-amount)
  p.legYaw*=1-amount
  p.spread*=1-amount
  p.lift*=1-amount
}
