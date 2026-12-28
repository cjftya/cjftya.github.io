import {reach} from './reach.js'
const ramp=v=>Math.min(1,Math.max(0,v))
export function movement(id,home,mode,label,action,verb,pace){
  const pop=id==='popo',cat=id==='hasiyo',fairy=id==='mone',lady=id==='rose',fox=id==='siho'
  function signature(p,w,t){
    p.special=w
    const pulse=Math.sin(t*5.4)
    if(pop){
      p.wink=w;p.grin=0;p.tilt+=.326*w;p.brow+=.204*w
      p.smile+=.85*w;p.lift+=.043*w*Math.max(0,pulse);p.spread+=.054*w;p.sideStep=.15*w;p.nod-=.07*w
    }else if(cat){
      p.brow-=.21*w;p.tilt+=w*(.113+.025*pulse)
      p.smile+=.36*w;p.nod-=.048*w;p.roll-=.056*w;p.spread=.038*w;p.sideStep=.133*w;p.legYaw=.115*w
    }else if(fairy){
      p.soft=w;p.smile+=.27*w
      p.tilt+=.201*w;p.nod-=.029*w;p.sideStep=-.074*w;p.spread=.023*w;p.brow-=.22*w;p.legYaw=.18*w
    }else if(lady){
      p.soft=w;p.brow+=.14*w;p.tilt+=.229*w;p.nod-=.067*w;p.sideStep=-.138*w;p.spread=.035*w;p.legYaw=.18*w
    }else{
      p.soft=w;p.brow-=.42*w;p.nod-=.06*w;p.tilt+=.235*w;p.sideStep=-.078*w;p.spread=.025*w
    }
  }
  function gesture(p,strength,t){
    p.sideStep=p.soft=p.wink=p.tempo=0
    signature(p,strength(action),t)
  }
  function outingPose(p,state){
    const {at,age,weight:w,social,showcase}=state
    const idle=!(p.wave||p.special||p.surprise||p.laugh||showcase||social||state.moving||state.steps||state.amount)
    p.tempo=Math.sin((social?.age??age)*5.4)
    if(at==='stage'&&w){
      signature(p,w,age)
      p.roll+=.083*p.tempo*w;p.lift+=.048*w*Math.max(0,p.tempo)
    }else if(idle)signature(p,(1-w)*(.51+.17*Math.sin(age*2)),age)
    if(social){
      const reply=ramp((social.age-1.9)*3)*ramp((3.98-social.age)*4)
      if(cat&&social.trick)p.tilt+=.14*p.surprise
      if(fox&&social.peerId==='hasiyo'){p.nod+=.175*reply*Math.sin(social.age*8);p.soft=reply}
      if(fairy){p.tilt+=.12*reply;p.soft=reply}
      if(lady&&social.peerId==='ohwayo')p.roll+=.12*p.tempo*reply
      if(pop)p.lift+=.079*reply*Math.max(0,p.tempo)
    }
  }
  function poseArms(part,p,t){
    const {sign:s,elbow}=part,w=p.special
    const solo=p.soloPose??0
    elbow.scale.setScalar(1)
    part.arm.position.z-=.039*p.laugh*w
    elbow.rotation.y=part.wrist.rotation.y=0
    const hip=()=>reach(part,w,s*.205,.889,.145,s,-.1,-.16,-s,-.65,.01)
    if(cat&&s<0){
      if(p.settlePalm){
        reach(part,p.settlePalm,-.335,1.21,.386,-1,-1,.06,-.25,1,.23)
        part.fingers.rotation.x*=1-p.settlePalm
      }
      // Keep the temple scratch exclusive to deliberate reactions.
      reach(part,Math.max(0,w-solo),-.466,1.408+.019*Math.sin(t*7),.243,-1,-.86,.12,.18,.93,.22)
      if(solo){
        const u=p.phrase
        reach(part,solo,-.36-.153*u,.855+.485*u,.245+.058*u,-1,-1,.1,-.78,1.36*u-.45,.46)
        part.fingers.rotation.x*=1-solo
      }
    }else if(fairy){
      if(solo){
        const u=p.phrase,v=p.settle
        reach(part,solo,s*(.064+.295*u+.053*v),1.091+.099*u-.29*v,.36-.065*v,
          s*.8,-1,.15,s*(1.25*u-.42),1-.72*v,.28)
        part.wrist.rotateY(-s*(.58+.44*u)*solo)
        part.fingers.rotation.x*=1-.94*solo
      }
      const fold=Math.max(0,w-solo)
      reach(part,fold,s*.052,1.117+.009*Math.sin(2.8*t),.343,s*.8,-1,.15,-s*.54,1,.15)
      part.wrist.rotateY(-s*.65*fold)
      part.wrist.scale.x-=.15*w
      part.fingers.rotation.x*=1-.74*fold
    }else if(lady&&s>0){
      reach(part,w,.574,1.325+.023*Math.sin(t*3),.326,-.19,-1,.06,1,.19+.12*Math.cos(3*t),.05)
      part.wrist.rotateY(-1.57*w)
      part.wrist.scale.y+=.32*w
      part.fingers.rotation.x*=1-w
    }else if(pop&&s<0){
      reach(part,w,-.243,1.254+.018*Math.sin(t*5),.424,-1,-.87,.18,-.25,.64,1)
    }else if(!fox)hip()
  }
  return {motion:{pace,range:.24,intro:action,reactions:[action,'wave','laugh','surprise'],gesture,outingPose,poseArms},
    routine:{home,yaw:0,speed:1.12*pace,gait:{length:.321*pace,height:pop?.087:.068,arm:fox?.105:.203,sway:pop?.033:.022},
      choices:{[home]:['stage'],stage:[home]},activities:{[home]:{label,motion:mode,angle:0,duration:7},stage:{label:verb,duration:9}}}}
}
