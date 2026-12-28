export function dinosaurPose(p,strength,local){
  p.claw=strength('roar')
  p.pounce=p.claw*Math.sin(local*6.2)
  p.crouch+=.074*p.claw+.021*p.pounce
  p.spread=.058*p.claw*(1-p.walk)
  p.legYaw=.39*p.claw
  p.tilt+=.16*p.claw+.079*p.pounce
  p.roll+=.052*p.pounce
  p.nod+=.05*p.pounce
  p.brow+=.34*p.claw
  p.smile+=.52*p.claw
  p.raise=p.grin=p.claw
}

// Applied after the neutral arm pose on every frame, never accumulated.
export function dinosaurArms({arm,elbow,wrist,fingers,sign:s},{claw,pounce,reach=0,playKeys=0,scoop=0,point=0,beat=0}){
  const clawBeat=pounce*(s===1?1:-.58)
  arm.position.z+=.058*claw
  arm.scale.set(.72+.19*claw,.88+.11*claw,.75+.16*claw)
  wrist.scale.setScalar(1+.37*claw)
  arm.rotation.y+=s*.07*claw
  arm.rotation.z+=s*.13*claw
  arm.rotation.x-=1.26*claw+.16*clawBeat
  elbow.rotation.x+=-.92*claw+.12*clawBeat
  elbow.rotation.z-=s*.42*claw
  wrist.rotation.x+=-.61*claw+.2*clawBeat
  wrist.rotation.z+=s*.21*claw
  const tap=playKeys*s*beat,choose=s===1?point:0
  arm.rotation.z-=s*(reach*.32+playKeys*.22+scoop*.19)
  arm.rotation.x-=reach*1.05+playKeys*1.29+.19*tap+scoop*(1.01-.48*beat)+choose*1.63
  elbow.rotation.x-=reach*(.68+.13*beat)+playKeys*.48+scoop*.16+choose*.63
  wrist.rotation.x+=.58*playKeys+.35*scoop
  fingers.rotation.x+=.44*choose+.23*reach
  fingers.rotation.x+=.55*claw+.22*clawBeat
}
