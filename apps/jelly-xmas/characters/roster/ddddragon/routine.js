import {outingBody,outingStops} from '../../outings.js'
// A small set of favourite outings. The stage connects the two sides of town.
export const routine={
  home:'camp',yaw:.12,outingStops,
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
  outingBody(p,travel)
  const beat=p.beat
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
  }
}
