import {startDuo} from './winterPairs.js'
// The platform and train share one track. The angle runs clockwise from the east.
const start=Math.asin(-3.67/26.6)
export const smooth=x=>{const u=Math.max(0,Math.min(1,x));return u*u*(3-2*u)}
export function rail(u){
  const a=start+2*Math.PI*u
  const height=1.01+5.25*smooth(Math.min(u,1-u)/.144)
  return [32.65*Math.cos(a),height,-3+26.6*Math.sin(a)]
}
export function trainAt(age,lane=0){
  const u=Math.min(1,Math.max(0,(age-3)/38))
  // Constant cruise with quadratic acceleration and braking.
  const f=(u<.08?u*u/.16:u>.92?.92-(1-u)**2/.16:u-.04)/.92
  // Project the two axles onto the same curve, including the ramp near the station.
  const centre=start+2*Math.PI*f
  const speed=Math.hypot(32.65*Math.sin(centre),26.6*Math.cos(centre))
  const axle=(1+f+(lane?-.8:.8)/(2*Math.PI*speed))%1
  const a=start+2*Math.PI*axle
  const before=rail((axle+.998)%1),after=rail((axle+.002)%1)
  const pitch=-Math.atan2(after[1]-before[1],Math.hypot(after[0]-before[0],after[2]-before[2]))
  return {pitch,point:rail(axle),yaw:Math.atan2(-32.65*Math.sin(a),26.6*Math.cos(a)),
    board:smooth((age-1)/1.6)*smooth((43-age)/1.6),f}
}

// Both boarding lanes belong to a single departure. Timetables run on the
// simulation clock, including the last seconds of disembarkation.
export function dispatch(people,now,bonds){
  const platform=people.filter(p=>p.base.at==='station'&&!p.base.waiting&&!p.base.activity?.cancelled)
  if(!platform.length)return
  const waiting=platform.filter(p=>!p.base.activity.departed)
  if(!waiting.length)return
  const underway=platform.some(p=>p.base.activity.departed&&p.base.age<44)
  for(const p of waiting){
    if(p.invited){
      // A passenger who has not boarded can leave for a performance.
      p.plan.skipTrain()
      p.hold=false
      continue
    }
    p.hold=true
  }
  if(underway)return
  const guests=waiting.filter(p=>!p.invited)
  if(!guests.length||guests.some(p=>p.walk))return
  const first=guests[0]
  if(guests.length===1){
    const incoming=people.find(q=>q.base.moving&&q.base.target==='station'&&!q.invited)
    const visit=first.base.activity
    visit.departBy??=now+8
    if(incoming&&incoming.plan.eta<=8&&now<visit.departBy)return
  }
  if(guests.length===2)startDuo(guests[0],guests[1],bonds)
  else bonds?.release(first)
  for(const p of guests){
    p.hold=false
    p.base.activity.departed=true
  }
}
