import {reactions} from '../village/holidays.js'
import {smooth} from '../village/winterPaths.js'

export function holidayPose(id,p,state,recovery,fit){
  const trip=state?.trip,f=state?.fete
  if(!trip&&!f)return
  if(f){
    const {age,kind,speed,side,tilt}=f
    const beat=Math.sin(age*speed*3.3)
    const w=f.w*recovery
    const high=kind==='fireworks'||kind==='aurora'
    p.nod-=w*(high?.41:.26)
    p.scan+=w*(kind==='santa'?side*.56*Math.sin(age*.57):.16*beat)
    p.tilt+=tilt*w*beat
    p.smile+=w*.44
    if(state.moving||p.held)return
    p.game=age<1.4&&high?'stars':f.gesture
    p.gameWeight=w
    p.gameOpen=.5+.48*beat
    p.gameSide=side
    p.pulse=beat
    if(kind==='flurry'||kind==='fireworks'){
      p.lift+=w*(speed>.99?.075:.023)*Math.max(0,beat)
      p.crouch+=w*.044*Math.max(0,-beat)
    }
    if(id==='churros'||id==='popo'||id==='chaerin')p.wink=Math.max(p.wink??0,w*smooth(beat))
    return
  }
  const {kind,t,w}=trip
  const [gesture,side,tilt,speed]=reactions[id]
  const beat=Math.sin(t*speed*3),a=w*recovery
  p.scan+=trip.glance??0
  p.gameSide=side
  p.gameWeight=a
  p.pulse=beat
  p.gameOpen=.5+.5*beat
  p.smile+=.37*a
  p.game=kind
  if(kind==='station'){
    p.crouch+=.065*trip.step
    p.spread+=.036*trip.step
    p.game='mirror'
    p.gameWeight*=.52+.47*beat
    p.scan+=.42*a*Math.sin(t*.85)
    p.nod-=a*.1
  }else if(kind==='rink'){
    p.roll+=trip.lean*a
    p.twist+=.21*beat*a
    p.crouch+=a*.071*(1-beat)
    p.spread+=.047*a
  }else if(kind==='slope'||kind==='springs'){
    const bath=kind==='springs',sit=bath?w:trip.sit
    // Lead with the knees, then settle the torso onto the seat.
    const bend=Math.sin(sit*Math.PI)
    p.nod+=.22*bend
    p.crouch+=.055*bend
    p.seatOffset=fit.knee*sit
    p.crouch+=p.seatOffset*.93
    p.game=bath?'warm':'sled'
    p.gameWeight*=sit
    if(bath){p.blink*=1-.88*a;p.nod-=.14*a}
    else {p.roll+=tilt*beat*a* sit;p.nod+=trip.pitch*.75*sit;p.laugh=(p.laugh??0)+.45*a*sit}
  }else if(kind==='snowGarden'){
    p.game=gesture
    p.tilt+=a*tilt*(trip.duo?(trip.lane?1:-1):side)
    p.wink=Math.max(p.wink??0,a*smooth((t-3)*2)*smooth(6-t))
  }else if(kind==='camping'){
    p.gameOpen=smooth((t-5)/2)
    p.nod+=a*(.31-.27*p.gameOpen)
  }else if(kind==='workshop'){
    p.gameOpen=smooth((t-5.65)/.9)*smooth((9.7-t)/.9)
    if(trip.duo){
      p.nod+=.17*Math.sin(Math.PI*smooth((t-7.6)/1.35))
      p.smile+=.34*a*p.gameOpen
    }
    p.nod+=.21*a*(1-p.gameOpen)
  }
}
