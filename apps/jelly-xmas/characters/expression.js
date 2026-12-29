// Village choreography, independent of locomotion and of the portrait drawing code.
import {throwCue} from '../village/snowPlay.js'
const clamp=x=>Math.max(0,Math.min(1,x))
const windowAt=(t,start,end)=>clamp((t-start)*4)*clamp((end-t)*4)
const rise=(t,start,end)=>{
  const u=clamp((t-start)/(end-start))
  return u*u*(3-2*u)
}
const styles={
  youngyoung:[.82,3.85,.93],kaya:[2.53,4.23,.86],ziyu:[4.16,3.55,1.12],chaerin:[6.2,3.72,1.18],
  popo:[1.12,3.31,1.18],hasiyo:[2.16,3.88,1.09],mone:[3.58,4.24,.83],rose:[5.21,3.89,1],siho:[6.1,4.11,.89],
  ddddragon:[.44,3.4,1.27],aya:[1.78,4.5,.86],churros:[3.9,3.13,1.23],
  ohwayo:[5.44,4.04,.95],yui:[6.89,3.66,1.14]
}
export function perform(id,p,t,state){
  p.throwCue=null
  p.game=null
  p.gameWeight=p.gameOpen=p.gameSide=0
  const style=styles[id]
  if(!style)return
  const [phase,period,speed]=style,travel=state.travel,social=travel?.social
  const u=t*speed+phase,cycle=u%8.8,age=travel?.age??0
  const free=travel?.showcase?0:clamp((t-state.touched-2.85)*4)
  const ensemble=travel?.ensemble
  const accent=ensemble?(ensemble.accent??ensemble.solo??0):windowAt(age,1.55,8.9)
  const stage=travel?.at==='stage'?travel.effectWeight*accent:0
  const rest=ensemble||p.life||travel?.moving||travel?.steps&&!travel.at?0:(1-p.walk)*(1-(travel?.effectWeight??0))*free
  const circle=social?.mode==='circle'
  const moment=circle?0:social?windowAt(social.age,.02,.76):rest*windowAt(cycle,1.1,3.17)
  const echo=circle?0:social?windowAt(social.age,1.78,3.28)*(social.activity ? .4 : 1):0
  const breath=Math.sin(2.35*u)
  p.breath=.009*breath*(1-p.walk)
  p.nod+=.012*breath
  p.look=social?0:free*(windowAt(cycle,.69,2.52)-windowAt(cycle,5.7,6.6))
  if(!social)p.look*=id==='aya'||id==='yui'?-1:1
  // Independent blink clock with an occasional second blink.
  const blinkTime=(t+phase)%(period*3)
  const lid=x=>clamp((Math.abs(x)-.032)/.105)
  p.blink*=Math.min(lid(blinkTime-period*2-.31),lid(blinkTime-period))
  // Two alternating arm leads before Yui's cheek pose.
  const beat=id==='yui'&&ensemble?.solo?Math.sin((ensemble.local??0)*Math.PI/.69):
    Math.sin((social?.age??ensemble?.local??(stage?age:t))*6.1)
  const peer=social?.peerId
  p.settlePalm=p.relay=p.accent=p.beckon=p.tease=0
  // Let grounded soloists shift their weight without inheriting the group jump.
  const honey=ensemble?.group==='honeyz'
  const local=ensemble?.local??0
  p.honeySolo=honey?stage:0
  const acaxia=ensemble?.group==='acaxia'
  p.soloPose=acaxia?(ensemble.signature??0)*travel.effectWeight:0
  p.settle=0
  p.tailSweep=0
  if(ensemble&&(honey||ensemble.group==='lymslt'||id==='popo')){
    const planted=(ensemble.solo??0)*travel.effectWeight
    p.crouch+=.38*p.lift*planted
    p.lift*=1-planted
  }
  p.sing=p.keysBeat=p.phrase=0
  if(id==='youngyoung'||id==='kaya'||id==='ziyu'||id==='chaerin'){
    // Stagger idle gestures, yielding to travel and explicit reactions.
    p.special=Math.max(p.special,.8*moment)
    const w=p.special
    const solo=ensemble?.group==='lymslt'?(ensemble.solo??0)*travel.effectWeight:0
    // A tap can request the same signature as the current solo. Blend only
    // the fraction driven by the director, including while the prop retracts.
    const directed=solo?(ensemble.signature??0)*travel.effectWeight:0
    p.stageGrip=w?clamp(directed/w):0

    const cycleBeat=.5-.5*Math.cos(u*(id==='youngyoung'?1.85:id==='kaya'?2.3:id==='ziyu'?4.7:3.4))
    let f=cycleBeat*cycleBeat*(3-2*cycleBeat)
    if(solo){
      // Keep the pose clock independent from wall time and release it on tap.
      const cue=id==='youngyoung'?rise(local,.51,1.26):
        id==='ziyu'?rise(local,1.58,2.04):rise(local,1.31,1.91)
      f+=(cue-f)*p.stageGrip
      if(id==='chaerin')p.settle=rise(local,2.03,2.29)
      p.look*=1-solo
      if(id==='chaerin'||id==='kaya'){
        const side=id==='chaerin'?1:-1
        const rhythm=Math.sin(Math.PI*local/.54)*(1-rise(local,.85,1.08))*stage
        p.sway+=side*.074*rhythm
        p.roll+=side*.165*rhythm
        p.twist-=side*.19*rhythm
        p.tilt-=side*.104*rhythm
        p.crouch+=.083*rhythm*rhythm
        p.phrase=side*rhythm
        p.accent=stage
        p.look-=side*.76*solo*(id==='chaerin'?rise(local,1.42,2):1-rise(local,.34,.85))
      }
    }
    p.flourish=f
    if(id==='youngyoung'){
      p.nod+=.21*solo*windowAt(local,.09,.78)+.16*f*(w-directed)
      p.look-=.93*solo*rise(local,1.29,1.95)
      p.twist-=.18*solo*f
      p.roll+=.053*w*f
      p.soft=Math.max(p.soft,w)
    }else if(id==='kaya'){
      p.look-=.7*moment
      p.brow-=.13*moment
      p.smile+=.18*echo
      p.nod-=.094*w*f
      p.tilt-=.065*w*f
    }else if(id==='ziyu'){
      p.sing=stage
      if(ensemble){
        // Open palm on the first phrase, draw inward and lift the chin on the second.
        const line=p.phrase=clamp(((ensemble.local??0)-.58)*2.6)
        p.accent=stage
        p.nod-=stage*(.055+.095*line)
        p.twist+=stage*(.16-.26*line)
        p.tilt+=stage*(.09-.17*line)
        p.blink*=1-stage*windowAt(ensemble.local??0,.83,1.48)
        p.smile+=.22*stage
      }
      p.crouch+=.041*w*(1-f)
      p.nod+=.12*w*(1-f)
      p.roll-=.075*w*f
    }else{
      p.tilt+=.14*beat*(ensemble?0:stage)+.077*w*f
      p.wink=Math.max(p.wink,echo)
      p.roll-=.086*w*f
    }
  }
  else if(id==='popo'){
    p.tilt-=.117*moment;p.wink=Math.max(p.wink,.84*moment)
    if(acaxia){
      // Compress before the point, then wink after the arm is extended.
      p.crouch+=.105*stage
      p.nod+=.21*stage
      p.twist+=.15*p.soloPose
      p.look*=1-stage-p.soloPose
      p.wink=Math.max(0,p.wink-p.soloPose*(1-rise(local,1.04,1.31)))
    }
  }else if(id==='hasiyo'){
    p.nod+=.045*moment;p.look-=.67*(p.special-p.soloPose)
    if(acaxia){
      const scan=-1+2*rise(local,.31,.85)-rise(local,.92,1.35)
      p.phrase=rise(local,.74,1.32)
      p.look+=(scan-p.look)*stage
      p.twist+=.28*scan*stage
      p.tilt-=.12*stage
      p.smile+=.32*p.phrase*stage
      p.nod+=.115*stage*windowAt(local,1.16,1.76)
    }
  }else if(id==='mone'){
    p.tilt+=.042*breath;p.soft=Math.max(p.soft,moment)
    if(acaxia){
      p.phrase=rise(local,.39,1.11)
      p.settle=rise(local,1.08,1.79)
      p.tilt-=.13*stage
      p.nod+=stage*(.12-.21*p.phrase+.24*p.settle)
      p.look*=1-stage
    }
  }else if(id==='rose'){
    p.nod-=.067*moment;p.brow+=.13*moment
    if(ensemble){
      // The eyes lead alternating keystrokes, then return to the audience.
      p.keysBeat=Math.sin(local*11)
      p.twist+=.15*Math.sin(local*5+.6)*stage
      p.accent=stage
      p.nod+=stage*(.18+.032*Math.cos(local*22))
      p.roll+=.077*beat*stage
      p.look+=stage*(.42*Math.sin(local*5+.6)-p.look)
      p.soft=Math.max(p.soft,stage)
      p.nod+=.14*p.soloPose*windowAt(local,1.28,1.9)
      p.look*=1-p.soloPose
    }
  }else if(id==='siho'){
    p.nod+=.103*moment;p.look-=.65*moment
    if(acaxia){
      // Both hands are constrained to the staff. Only the head leads the blessing.
      const lift=rise(local,.48,1.07)
      p.look+=stage*(-.7*(1-lift)-p.look)
      p.nod+=stage*(.27-.34*lift+.16*windowAt(local,1.06,1.82))
      p.blink*=1-stage*windowAt(local,.13,.83)
      p.tilt-=stage*(.1+.12*lift)
      p.smile+=.29*lift*stage
    }
  }else if(id==='ddddragon'){
    const peek=moment*(1-p.raise)
    p.nod+=.17*peek
    p.tilt-=.21*peek
    p.crouch+=.043*peek
    p.accent=Math.max(peek,stage)
    if(honey){
      const coil=Math.sin(local*7.4)*stage
      p.twist+=.26*coil
      p.crouch+=.082*stage
      p.roll-=.12*coil
      p.nod+=.18*stage
      p.tailSweep=rise(local,.86,1.46)*(ensemble.solo??0)*travel.effectWeight
    }
    p.grin+=echo*.92
    if(peer==='aya')p.roll+=.12*beat*echo
  }else if(id==='churros'){
    p.accent=Math.max(moment,stage*(.63+.34*beat))
    if(honey){
      p.phrase=rise(local,.77,1.48)
      p.accent=stage
      p.wink=Math.max(0,p.wink-stage*p.phrase)
      p.sway+=stage*(.078-.17*p.phrase)
      p.twist-=.34*p.phrase*stage
      p.look+=stage*(-p.phrase-p.look)
      p.crouch+=.057*stage*Math.sin(local*4)**2
    }else p.lift+=.042*p.accent
    p.tilt+=.09*beat*stage
    p.wink=Math.max(p.wink,echo*windowAt(social?.age??0,1.96,2.79))
  }else if(id==='aya'){
    p.sing=Math.max(stage,peer==='ddddragon'?echo:0)
    p.smile+=.53*p.sing
    p.soft*=1-p.sing
    p.nod-=.115*p.sing
    p.tilt+=.094*Math.sin(u*2.3)*(moment+p.sing)
    p.accent=Math.max(p.sing,.63*moment)
    if(honey){
      p.phrase=rise(local,1,1.62)*(1-(ensemble.partner?.close??0))
      // Hold the folded hands through the cut while Ohwayo starts to sing.
      if(ensemble.partner)p.honeySolo=p.accent=Math.max(stage,ensemble.partner.focus*travel.effectWeight)
      p.nod+=stage*(.19-.27*rise(local,.3,1))
      p.look*=1-stage
      p.twist+=.13*p.phrase*stage
    }
  }else if(id==='ohwayo'){
    p.smile+=.76*stage
    p.sing=stage
    if(honey){
      p.phrase=rise(local,.28,1.04)
      p.nod+=.31*stage*rise(local,1.19,1.67)
      p.look*=1-stage
    }
    p.laugh=honey?Math.max(0,p.laugh-.92*stage):p.laugh*(1-stage)
    p.nod-=.123*stage
    p.roll+=.076*stage*beat
    p.accent=Math.max(stage,echo*.8,moment*.42)
    p.brow-=.13*moment
  }else{
    const dance=Math.max(.55*moment,stage,echo*(peer==='churros'?1:.55))
    p.pout*=1-dance
    p.roll+=.146*beat*dance
    p.tilt-=.16*beat*dance+.13*moment
    if(ensemble){
      // Shift over the supporting leg, keeping both feet down through the cheek pose.
      p.sway-=.071*beat*dance
      p.twist+=.2*beat*dance
      p.crouch+=.054*(1-beat*beat)*dance
      p.look*=1-(ensemble.solo??0)*travel.effectWeight
      p.wink=Math.max(p.wink,p.signature*travel.effectWeight)
    }else p.lift+=.063*Math.abs(beat)*dance
    p.accent=dance
  }
  const partner=ensemble?.partner
  if(partner){
    const {glance,reply,alternate,vocals,outgoing}=partner
    const weight=travel.effectWeight
    p.look+=weight*(glance-Math.abs(glance)*p.look)
    p.twist+=weight*.28*glance
    p.smile+=weight*.18*reply
    if(vocals){
      p.nod+=weight*(alternate?.09:.18)*reply
      if(alternate)p.tilt+=weight*.16*reply
    }else{
      const side=outgoing?1:-1
      p.roll+=weight*side*(alternate?.09:.16)*reply
      p.tilt-=weight*side*.11*reply
      p.crouch+=weight*(alternate?.062:.031)*reply
    }
  }
  p.vowel=Math.round(3*p.sing*(.7+.3*Math.sin(8*age)))
  if(social){
    const {age,role,mode,speaking}=social
    if(social.activity==='snow'){
      const shot=p.throwCue=throwCue(age,role)
      p.game='snow'
      p.gameSide=role?-1:1
      p.gameWeight=shot.reach
      p.twist+=p.gameSide*(.29-.52*shot.swing)*shot.reach
      p.crouch+=.13*shot.duck
      p.roll+=p.gameSide*.21*shot.duck
      p.blink*=1-shot.duck
      p.smile+=.42*shot.duck
    }else if(social.activity||social.reply){
      // One clock, alternating leads and a shared finish inside the 4.3 s meeting.
      const local=circle?social.local:age-(role?2.02:.42)
      const end=circle?social.end:age-3.02
      const lead=rise(local,0,.32)*(1-rise(local,.88,1.23))
      const together=circle?rise(end,0,.44)*(1-rise(end,1.36,1.85)):
        social.activity?rise(end,0,.43)*(1-rise(end,.82,1.24)):0
      const w=p.gameWeight=lead+(1-lead)*together
      p.game=social.activity??social.reply
      p.gameSide=role%2?-1:1
      p.gameOpen=rise(local,.43,.91)*(1-rise(local,.97,1.23))+rise(end,.29,.73)
      p.smile+=.38*w
      if(circle||social.reply)personalReply(id,p,lead,local)
      if(p.game==='warm'||p.game==='beat')p.laugh+=.65*together
      switch(p.game){
        case 'mirror':
          p.tilt+=.29*w*p.gameSide
          p.wink=Math.max(p.wink??0,w)
          break
        case 'warm':
          p.nod+=.18*w
          p.roll+=.05*w*beat
          break
        case 'roar':
          p.crouch+=.085*w
          p.grin+=.8*w
          p.brow-=.24*w
          break
        case 'beat':
          p.roll+=.12*w*beat
          p.nod+=.13*w*beat*beat
          break
        case 'wish':
          p.blink*=1-w*(1-p.gameOpen)
          p.nod+=.13*w*(1-p.gameOpen)
          break
        case 'stars':
          p.nod-=.29*w
          p.look+=(p.gameSide-p.look)*w
          break
      }
    }
    if(social.close&&!social.trick&&['chat','greet'].includes(mode)){
      const answer=windowAt(age,role?.75:2.33,role?1.6:3.19)
      p.smile+=.28*answer
      p.tilt+=(role?1:-1)*.12*answer
    }
    if(mode==='relay'){
      p.relay=windowAt(age,4.05,5.84)
      p.roll+=.16*p.relay*beat
      p.tilt-=.17*p.relay*beat
      p.accent=Math.max(p.accent,p.relay)
    }
    if(social.turn===2){
      p.smile+=.36*windowAt(age,3.96,5.91)
      if(!role)p.wink=Math.max(p.wink??0,windowAt(age,4.32,5.04))
      else p.nod+=.13*windowAt(age,4.45,5.48)
    }
    if(speaking){
      p.vowel=Math.round(1.4+1.35*Math.sin(19*age))
      p.tilt+=.055*Math.sin(age*6)
    }else if(circle||age<3.75){
      p.nod+=.12*Math.sin(age*7)**2
    }
    // Counter the camera-facing head turn on both sides of the pair.
    if(social.openAngle)p.look-=(social.trick?.8:.6)*social.openAngle
    if(social.trick){
      if(role){
        p.settlePalm=rise(age,2.24,2.72)*(1-rise(age,3.12,3.58))
        p.nod+=.17*windowAt(age,2.63,3.24)
        p.smile+=.31*p.settlePalm
      }else{
        const answer=windowAt(age,2.64,3.62)
        p.roll+=.11*answer*Math.sin((age-2.64)*10)
        p.crouch+=.045*answer
        p.smile+=.34*answer
      }
    }
    if(mode==='prank'){
      if(!role)p.tease=windowAt(age,.78,1.7)
      const recoil=windowAt(age,1.67,2.51)
      if(role){p.nod-=.21*recoil;p.brow-=.28*recoil}
      else p.wink=Math.max(p.wink??0,windowAt(age,1.12,1.76))
    }
  }else if(travel?.companion){
    const {age,side}=travel.companion
    const glance=windowAt(age,.24,1.64)+windowAt(age,4.7,6.05)
    if(travel.companion.leading&&free)p.beckon=side*windowAt(age,.1,1.85)*free
    if(travel.companion.line){
      p.vowel=Math.round(1.5+1.4*Math.sin(age*16))
      p.nod+=.14*Math.sin(age*6)**2
    }
    p.look=side*glance
    p.tilt-=side*.11*glance
    p.smile+=.34*glance
  }
  if(travel?.craft){
    const {progress:u,blend,tree}=travel.craft
    const weight=blend*travel.effectWeight
    p.nod+=weight*(.28-.34*u)
    p.crouch+=weight*(1-u)*(tree?.045:.16)
    p.smile+=weight*rise(u,.64,.79)*.49
  }
  if(travel?.pet){
    const {w,age,kind,line}=travel.pet
    const {hop:beat=Math.sin(age*6.54)**2,tilt=0,hide=0,variant}=travel.pet
    const blend=w*free
    p.tilt-=tilt*blend
    p.blink*=1-hide*blend
    p.crouch+=.085*hide*blend
    if(kind==='rabbit'&&variant===0)p.lift+=.065*beat*blend
    if(kind==='jelly'&&variant===2)p.lift+=.07*beat*blend
    if(kind==='jelly'&&variant===1)p.roll+=tilt*blend*.63
    p.nod+=blend*(.27+.08*beat)
    p.smile+=.48*blend
    p.tilt+=blend*.14*Math.sin(age*3.1)
    if(kind==='jelly')p.crouch+=blend*.078*(1-beat)
    if(line&&free>.5)p.vowel=Math.round(1.3+1.2*Math.sin(16*age))
  }
  if(travel?.mood&&!social&&!travel.ensemble){
    const {joy,tired}=travel.mood
    const strength=free*(1-(travel.effectWeight??0)*.8)
    p.nod+=strength*tired*(.095+.03*breath)
    p.blink*=1-strength*tired*.23
    p.smile+=strength*joy*.32
    p.tilt+=strength*joy*.047*breath
  }
  p.pulse=beat
}
// Body accents sit on top of the common hand trajectory. They fade before
// the group pose so everyone can still land the final beat together.
function personalReply(id,p,w,t){
  if(!w)return
  const beat=Math.sin(t*7.2)
  switch(id){
    case 'ddddragon':p.tailSweep=w;p.crouch+=.04*w;p.nod-=.15*w;break
    case 'aya':p.soft=Math.max(p.soft??0,w);p.nod+=.16*w;break
    case 'churros':p.roll+=.16*w;p.sway+=.07*w;break
    case 'ohwayo':p.laugh+=.78*w;p.nod-=.15*w;break
    case 'yui':p.pout=w*(1-rise(t,.45,.8));p.tilt+=.13*beat*w;break
    case 'popo':p.wink=Math.max(p.wink??0,w);p.twist+=.23*w;break
    case 'hasiyo':p.tilt-=.19*w;p.brow+=.25*w;break
    case 'mone':p.blink*=1-w;p.roll+=.09*w;break
    case 'rose':p.twist-=.16*beat*w;p.keysBeat=beat*w;break
    case 'siho':p.nod+=.14*w;p.tilt-=.12*w;break
    case 'youngyoung':p.nod+=.22*w;p.crouch+=.04*w;break
    case 'kaya':p.look+=.4*beat*w;p.smile+=.2*w;break
    case 'ziyu':p.crouch+=.05*w*beat*beat;p.grin+=.7*w;break
    case 'chaerin':p.roll-=.14*w;p.sway+=.07*w*beat;break
  }
}
function blendArm(s,arm,elbow,wrist,w){
  return function to(x,z,b,inside,hand){
    arm.rotation.x+=w*(x-arm.rotation.x)
    arm.rotation.z+=w*(s*z-arm.rotation.z)
    elbow.rotation.x+=w*(b-elbow.rotation.x)
    elbow.rotation.z+=w*(s*inside-elbow.rotation.z)
    wrist.rotation.z+=w*(s*hand-wrist.rotation.z)
  }
}
export function accentArms(id,part,p){
  // Blend from the actual individual pose, even on a zero-weight frame.
  individualArms(id,part,p)
  if(!p.gameWeight)return
  const {sign:s,arm,elbow,wrist}=part
  const w=p.gameWeight
  const to=blendArm(s,arm,elbow,wrist,w)
  const open=p.gameOpen
  switch(p.game){
    case 'rink':return to(-.33,1.29+.19*s*p.pulse,-.23,.06,.19)
    case 'sled':return to(-1.12,.32,-.44,-.16,.1)
    case 'camping':return to(-.92+.45*open,.25,-.34-1.12*open,-.19,.13)
    case 'workshop':return to(-.77-.4*open+.12*s*p.pulse,.23,-.66,-.29,.12)
    case 'snow':return s===p.gameSide?to(-.58-1.04*p.throwCue.swing,.64,-1.5+1.19*p.throwCue.swing,-.18,.14):to(-.41,.92,-.47,.14,.15)
    case 'mirror':return s===p.gameSide?to(-.55,.51,-1.71,-.27,.25):to(-.14,.42,-.69,-.41,.11)
    case 'warm':return to(-.69,.21,-.97+.12*s*p.pulse,-.52,.08)
    case 'roar':return to(-1.02,.54,-.67+.18*p.pulse,-.26,.44)
    case 'beat':return to(-.87+.23*s*p.pulse,.32,-.52,-.22,.19*s*p.pulse)
    case 'wish':return to(-.45-.45*open,.22+.39*open,-1.31+.68*open,-.61+.48*open,.21)
    case 'stars':return s===p.gameSide?to(-1.95,.81,-.21,.16,.08):to(-.32,.28,-.84,-.21,.15)
  }
}
function individualArms(id,{sign:s,arm,elbow,wrist},p){
  // A brief invitation toward the partner, or a playful lean and point.
  const invite=p.beckon*s>0
  const tease=s<0&&p.tease
  const w=invite?Math.abs(p.beckon):tease||p.accent
  if(!w)return
  const to=blendArm(s,arm,elbow,wrist,w)
  if(p.relay)return to(-.41,1.45+s*.71*p.pulse,-.56,.35,.24)
  if(invite)return to(-1.07,1.02,-.82+.34*p.pulse,.22,.41*p.pulse)
  if(tease)return to(-1.37,.32,-.32,-.14,.18)
  if(id==='chaerin'||id==='kaya'){
    // Bring alternating shoulders forward before the prop hand takes over.
    to(-.53-.29*s*p.phrase,.72+.31*s*p.phrase,-.86,-.23,.26*s*p.phrase)
    return
  }
  if(id==='rose'){
    const key=s*p.keysBeat
    to(-.98-.25*key,.19,-.44+.1*key,-.18,-.12)
    wrist.rotation.x+=(.53-.21*key-wrist.rotation.x)*w
  }
  if(id==='ziyu'){
    if(s>0)to(-.71-.31*p.phrase,1.22-.78*p.phrase,-.68-.87*p.phrase,-.62*p.phrase,.27)
    else to(-.36,.42+.43*p.phrase,-.5,-.18,.14)
  }
  if(p.honeySolo){
    const u=p.phrase
    if(id==='churros'){
      // The next performer, Aya, is in the adjacent negative-X slot.
      if(s<0){
        to(-.31-.25*u,.89+.38*u,-.86+.52*u,-1.91+2.09*u,-.22+.48*u)
        wrist.rotation.x+=w*(-.81*u-wrist.rotation.x)
      }else {
        to(.39-.73*u,2.05-1.35*u,-.38-.38*u,.77-1.93*u,.35*p.pulse*(1-u))
      }
      return
    }
    if(id==='aya'){
      const open=s>0?u:0
      to(-.97+.21*open,.23+.75*open,-1.16+.53*open,-1.18+1.53*open,.17)
      wrist.rotation.x+=w*(-.64*open-wrist.rotation.x)
      return
    }
    if(id==='ohwayo'){
      to(-.92+.62*u,.58+.84*u,-.86+.56*u,-.28+.49*u,.19)
      wrist.rotation.x+=w*(-.54*u-wrist.rotation.x)
      return
    }
  }
  if(id==='ddddragon')to(-.8,.32,-1.15,-.61,-.22)
  if(id==='churros'&&s>0)to(-.71,1.2,-.7,.68,.44*p.pulse)
  if(id==='aya')to(-.85,.17,-1.04,-.85,.1)
  if(id==='ohwayo')to(-.62,1.29+.15*p.pulse,-.38,.37,.21)
  if(id==='yui')to(-.46,1.33+s*.68*p.pulse,-.52,.35,-.28*p.pulse)
}

// Filter changes of direction, including the transition across ±π.
export function followThrough(){
  let last,yaw,tilt,lag=0,fall=0
  return (t,angle,p)=>{
    const dt=t-last
    if(dt>0&&dt<.32){
      const delta=angle-yaw
      const drag=Math.exp(-dt*8)
      lag=drag*lag+(1-drag)*Math.max(-.22,Math.min(.22,Math.atan2(Math.sin(delta),Math.cos(delta))*.085/dt))
      fall=drag*fall+(1-drag)*Math.max(-.12,Math.min(.12,(p.tilt-tilt)*.094/dt))
    }else if(dt!==0)lag=fall=0
    last=t;yaw=angle;tilt=p.tilt
    p.trail=lag;p.swayLag=fall
  }
}
