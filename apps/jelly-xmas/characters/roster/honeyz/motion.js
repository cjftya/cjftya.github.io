// The reference poses and shop activities are separate channels.
// Each pose is re-evaluated from neutral so taps can interrupt an activity.
const mix=(a,b,u)=>a+(b-a)*u
const gaits={
  aya:{length:.306,height:.059,arm:.156,sway:.018},
  churros:{length:.342,height:.084,arm:.274,sway:.032},
  ohwayo:{length:.354,height:.063,arm:.18,sway:.022},
  yui:{length:.296,height:.076,arm:.212,sway:.027}
}
export function movement(kind,home,label,action,pace){
  function signature(p,w,t){
    p.signature=w
    const sway=Math.sin(t*3.1)
    p.beat=Math.sin(t*7)
    if(kind==='aya'){
      p.tilt+=w*(-.15+.038*sway)
      p.nod+=w*(.042+.059*Math.cos(t*3.1))
      p.soft=w
      p.brow-=.21*w
    }else if(kind==='churros'){
      p.wink=w
      p.smile+=.94*w
      p.tilt+=.16*w
      p.roll-=.076*w
      p.sideStep=.39*w
      p.legYaw+=.21*w
      p.lift+=w*.046*Math.max(0,sway)
    }else if(kind==='ohwayo'){
      p.sideStep=-.236*w
      p.laugh+=.92*w
      p.smile+=.94*w
      p.nod-=w*(.143+.046*sway)
      p.roll+=w*.09
      p.tilt-=.125*w
    }else{
      p.smile=Math.max(p.smile,.82+.32*w)
      p.brow-=.09*w
      p.tilt+=w*(.126+.034*sway)
      p.nod+=.046*w
    }
  }
  function gesture(p,strength,t){
    p.hipHand=p.sideStep=p.soft=p.wink=p.pout=p.keys=p.select=p.offer=p.hug=0
    signature(p,strength(action),t)
    if(kind==='yui'){
      p.hug=strength('hug')
      p.lift+=p.hug*.093*Math.max(0,Math.sin(t*7))
      p.smile+=p.hug*.85
    }
  }
  function poseArms({arm,elbow,wrist,fingers,sign:s},p,t){
    const w=p.signature
    // Absolute target rotations in local shoulder and elbow space.
    function reach(u,ax,az,ex,ez,wx=0,wz=0){
      if(!u)return
      arm.rotation.x=mix(arm.rotation.x,ax,u)
      arm.rotation.y*=1-u
      arm.rotation.z=mix(arm.rotation.z,s*az,u)
      elbow.rotation.x=mix(elbow.rotation.x,ex,u)
      elbow.rotation.z=mix(elbow.rotation.z,s*ez,u)
      wrist.rotation.x=mix(wrist.rotation.x,wx,u)
      wrist.rotation.z=mix(wrist.rotation.z,s*wz,u)
      fingers.rotation.x=mix(fingers.rotation.x,.23,u)
    }
    if(kind==='aya')reach(w,-.62,.052,-.13,-1.29,-.17,.24)
    else if(s<0)reach(Math.max(w,p.hipHand??0),-.31,.89,-.86,-1.91,-.03,-.22)
    else if(kind==='churros'){
      reach(w, .39,2.05,-.38,.77,-.12,.37*Math.sin(t*10))
      arm.position.z+=.122*w
      arm.scale.y+=.39*w-.29*(p.honeySolo??0)*(p.phrase??0)
    }else if(kind==='ohwayo'){
      reach(w,-.49,.91,-.62,1.22+.12*p.beat,-.64,-.42)
      const present=Math.max(0,w-(p.honeySolo??0))
      arm.position.z+=.115*present
      arm.scale.y+=.14*present
    }else{
      reach(w,-1.39,.46,-1.35,-.36,-.25,.19)
      arm.position.z+=.054*w
      arm.scale.y+=.41*w
      fingers.rotation.x+=.48*w
    }
    reach(p.hug, .56,2.17,-.4,.32,-.16,.13)
    arm.scale.y+=.22*p.hug
    reach(p.keys,-1.42-.18*s*p.beat,.07,-.52,.05,.54)
    if(s>0)reach(p.select,-1.58-.16*p.beat,.29,-.64,.05,-.27)
    reach(p.offer,-.92,.12,-.78,-.63,.21)
  }
  function outingPose(p,{at,weight,age,social,showcase}){
    // Keep the habitual stance subtle enough to yield to a tap or greeting.
    if(!social&&!showcase&&!p.signature&&!p.wave&&!p.laugh&&!p.surprise&&!p.hug){
      const rest=(1-weight)*(1-p.walk)
      if(kind==='aya'){
        p.signature=.81*rest
        p.soft=1
        p.brow-=.23
        p.tilt-=.065
      }else if(kind==='ohwayo'){
        p.brow+=.085
        p.smile=.18
        p.roll+=.044*rest
        p.nod-=.045
      }else if(kind==='churros'){
        p.smile=.88
        p.tilt+=.08*rest
        p.roll-=.053*rest
      }else{
        p.brow-=.06*rest
        p.smile=Math.max(p.smile,.82+.08*rest)
        p.tilt+=.074*rest
      }
      p.hipHand=kind==='aya'?0:rest*(kind==='ohwayo'?1:.92)
    }else p.hipHand=0
    p.beat=Math.sin(age*7)
    if(at==='stage'){
      if(weight>0)signature(p,weight,age)
      p.roll+=weight*.07*Math.sin(4*age)
    }else if(at===home){
      if(kind==='ohwayo')p.keys=weight
      else if(kind==='yui')p.select=weight
      else p.offer=weight
      p.nod+=weight*(.12+.047*p.beat)
      p.tilt+=weight*.077*Math.sin(age*3)
    }
  }
  return {
    motion:{pace,range:.21,gesture,poseArms,outingPose,intro:action,
      reactions:[action,...(kind==='yui'?['hug']:[]),'wave','laugh','surprise']},
    routine:{home,gait:gaits[kind],yaw:0,speed:1.12*pace,choices:{[home]:['stage'],stage:[home]},
      activities:{
        [home]:{label,duration:8.5+pace*3+(kind==='aya'?4:kind==='ohwayo'?7:kind==='yui'?2:0),angle:kind==='ohwayo'?1.12:1.85},
        stage:{label:{aya:'두 손 모아 인사',churros:'윙크 인사',ohwayo:'활짝 웃기',yui:'볼 콕'}[kind],duration:6.5}
      }}
  }
}

export const ayaMovement=movement('aya','flowers','꽃다발 다듬기','fold',.91)
