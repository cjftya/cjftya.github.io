// Coordinates are actor-local. Seat the hips one thigh-length lower and
// move the ankles forward by the same amount before the usual leg solve.
export function leisureSeat(kit,root,fit){
  const seat=kit.group(root,0,0,-.056)
  seat.name='winterSeat'
  const h=fit.hip-fit.knee-.066
  kit.cone(seat,0x674039,0,h-.056,0,.237,.065,.237,16)
  kit.cone(seat,0xd99f57,0,h-.032,0,.24,.013,.24,16)
  kit.oval(seat,0xaf384d,0,h-.016,0,.246,.042,.246)
  for(const x of [-.14,.14])for(const z of [-.12,.12])
    kit.cone(seat,0x704338,x,(h-.08)/2,z,.028,h-.08,.044,8)
  seat.visible=false
  return seat
}
export function leisurePose(seat,pose,fit){
  const {motion,age,w}=pose.life??{}
  const seated=motion==='nap'||motion==='sit'
  if(seat)seat.visible=seated&&w>0
  pose.seatOffset=pose.scan=0
  if(!w)return
  const slow=Math.sin(age*2.4)
  pose.accent*=1-w
  pose.special*=1-w
  pose.lift*=1-w
  if(seated){
    seat.scale.setScalar(Math.min(1,3*w))
    pose.seatOffset=fit.knee*w
    pose.crouch+=pose.seatOffset
    pose.spread+=.018*w
    if(motion==='nap'){
      const droop=.5-.5*Math.cos((age-.5)*4.1)
      pose.nod+=w*(.16+.29*droop)
      pose.tilt+=.15*w
      pose.blink*=1-w
      pose.smile*=1-.73*w
    }else{
      pose.nod-=.14*w
      pose.scan=.28*slow*w
    }
  }else if(motion==='warm'){
    pose.nod+=.24*w
    pose.roll+=.027*w*Math.sin(age*19)
    pose.blink*=1-.53*w
  }else if(motion==='scan'){
    pose.scan=.74*w*Math.sin((age-.44)*1.93)
    pose.look=pose.scan
    pose.nod-=.17*w
  }else if(motion==='stretch'){
    pose.nod-=.22*w
    pose.roll+=.09*slow*w
    pose.blink*=1-w
    pose.smile+=.32*w
  }
}
export function leisureArms({arm,elbow,wrist,sign:s},{life}){
  if(!life)return
  const {motion,w,age}=life
  if(motion==='warm'){
    arm.rotation.x+=w*(-.92-arm.rotation.x)
    arm.rotation.z+=w*(s*.19-arm.rotation.z)
    elbow.rotation.x+=w*(-1.36+.18*s*Math.sin(age*13)-elbow.rotation.x)
    elbow.rotation.z+=w*(-s*.93-elbow.rotation.z)
    return
  }
  const stretch=motion==='stretch',shade=motion==='scan'&&s===1
  const x=stretch?-.3:shade?-1.37:motion==='scan'?-.22:-.67
  const z=stretch?2.1+.11*Math.sin(age*2.4):shade?.83:.32
  arm.rotation.x+=w*(x-arm.rotation.x)
  arm.rotation.z+=w*(s*z-arm.rotation.z)
  elbow.rotation.x+=w*((stretch?-.29:shade?-1.5:-.68)-elbow.rotation.x)
  elbow.rotation.z+=w*((stretch?.22:-.55)*s-elbow.rotation.z)
  wrist.rotation.x+=w*((shade?.69:.12)-wrist.rotation.x)
}
