// A small set of favourite outings. The stage connects the two sides of town.
export const routine={
  home:'camp',yaw:.12,
  choices:{
    camp:['stage'],stage:['ice','piano','fountain','camp'],
    ice:['piano','stage'],piano:['ice','stage'],fountain:['stage']
  },
  activities:{
    camp:{label:'손 녹이기',duration:7.3,angle:-1.83},
    stage:{label:'공룡 댄스',duration:6.4},
    piano:{label:'건반 두드리기',duration:5.8,angle:1.1},
    ice:{label:'아이스크림 고르기',duration:5.1,angle:1.72},
    fountain:{label:'물장구',duration:5.6,angle:-1.18}
  }
}

export function outingPose(p,travel){
  const {at,weight:w,age}=travel
  const beat=Math.sin(age*7)
  p.reach=p.playKeys=p.scoop=p.point=0
  if(at==='stage'){
    p.claw=p.grin=p.raise=w
    p.pounce=w*beat
    p.roll+=.13*w*beat
    p.tilt-=.18*w*beat
    p.lift+=.095*w*Math.max(0,Math.cos(age*7))**2
    p.crouch+=.045*w*(1-Math.cos(age*7))
    p.spread=.07*w
    p.legYaw=.33*w
    p.smile+=.5*w
  }else if(at==='camp'){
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
  p.beat=beat
}
