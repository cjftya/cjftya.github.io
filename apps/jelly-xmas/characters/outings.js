// Reusable venue choreography. The caller owns stage poses and tap reactions.
export const outingStops=['camp','piano','ice','fountain']

export function outingBody(p,{at,weight:w,age}){
  const beat=Math.sin(age*7)
  p.reach=p.playKeys=p.scoop=p.point=0
  p.beat=beat
  if(at==='camp'){
    p.reach=w
    p.nod+=w*(.18+.05*beat)
    p.crouch+=.06*w
    p.blink*=1-.91*w
    p.smile+=.28*w
  }else if(at==='piano'){
    p.playKeys=w
    p.roll+=.07*w*beat
    p.nod+=w*(.13+.065*beat)
    p.smile+=.38*w
  }else if(at==='ice'){
    p.point=w
    p.surprise=w*Math.max(0,Math.sin(age*2))
    p.tilt+=.24*w*Math.sin(age*2)
    p.nod-=.14*w
  }else if(at==='fountain'){
    p.scoop=w
    p.crouch+=w*(.11+.066*beat)
    p.nod+=w*(.14+.12*beat)
    p.laugh+=.45*w*Math.max(0,-beat)
  }
}

export function outingArms({arm,elbow,wrist,fingers,sign:s},{reach=0,playKeys=0,scoop=0,point=0,beat=0}){
  const tap=playKeys*s*beat,choose=s===1?point:0
  arm.rotation.z-=s*(reach*.32+playKeys*.22+scoop*.19)
  arm.rotation.x-=reach*1.05+playKeys*1.29+.19*tap+scoop*(1.01-.48*beat)+choose*1.63
  elbow.rotation.x-=reach*(.68+.13*beat)+playKeys*.48+scoop*.16+choose*.63
  wrist.rotation.x+=.58*playKeys+.35*scoop
  fingers.rotation.x+=.44*choose+.23*reach
}
