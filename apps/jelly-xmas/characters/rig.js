import {holidayPose} from './holidayPose.js'
import {leisureSeat,leisurePose,leisureArms} from './leisure.js'
import {distanceControl} from './distance.js'
import {perform,accentArms,followThrough} from './expression.js'
import {neckline,skull} from './head.js'
import {poseArms,walkRoute} from './motion.js'
import {mounts} from './joints.js'
import {portrait} from './portrait.js'
import {proportions,sdFit} from './proportions.js'
// +Z is forward. Keep pivot groups separate while batching rigid costume parts.
export function createActor(kit,design,spawn) {
  const {group, oval:ball, combinePet, world, pool} = kit
  const {x,y,z,yaw,scale}=spawn
  const root=group(world,x,y,z), body=group(root)
  const fit=proportions(design.proportions)
  const torso=group(body,0,fit.torsoOffset,0)
  torso.scale.set(.77,fit.torsoScale,.79)
  const extension=design.proportions?.neckExtension??0
  const liftNeck=extension*fit.torsoScale
  const socket=group(body,0,fit.neck+liftNeck,0), head=group(socket,0,.337,.014)
  // Scale head attachments together about the jaw, independently of torso sizing.
  const headMultiplier=design.proportions?.headMultiplier??1
  const chinY=skull(design.face)[0][0]
  const extraHeight=(headMultiplier-1)*fit.headScale*((design.proportions?.crown??sdFit.crown)-chinY)
  head.position.y=(.337+chinY)/headMultiplier-chinY
  head.position.z=.014/headMultiplier
  socket.scale.setScalar(fit.headScale*headMultiplier)
  head.scale.x=design.face?.headWidth??1
  root.name=design.id
  root.scale.setScalar(scale)
  root.rotation.y=yaw
  const shadow=pool(x,y+.014,z,.64*scale,0x291841,.82)
  const sides=[-1,1].map(sign=>{
    const arm=group(body,.207*sign,fit.shoulder,0)
    const elbow=group(arm,0,-.214,0), wrist=group(elbow,0,-.204,0)
    arm.scale.set(.72,.88,.75)
    const leg=group(body,.1*sign,fit.hip,0)
    const knee=group(leg,0,-fit.knee,0)
    const ankle=group(knee,0,fit.knee-fit.hip+.15,0)
    const foot=group(ankle,0,.361*.91-.15,0)
    foot.scale.set(.75,.91,.79)
    return {sign,arm,elbow,wrist,leg,knee,ankle,foot}
  })
  const {skin,glove=skin,stockings=skin}=design.palette
  neckline(kit,torso,skin,extension)
  for(const part of sides){
    const {sign:s,wrist,leg,knee}=part
    kit.lock(leg,stockings,[[-fit.knee,.073,.073],[-.12,.085,.086],[.033,.085,.085]],16)
    ball(knee,stockings,0,0,0,.074)
    kit.lock(knee,stockings,[[fit.knee-fit.hip+.12,.062,.062],[-.08,.07,.072],[0,.073,.073]],16)
    const fingers=group(wrist,0,-.076,0)
    part.fingers=fingers
    // A closed grip builds its knuckles in the tool frame.
    part.gripping=design.proportions?.gripSide===s
    const palm=part.gripping?group(wrist):wrist
    if(part.gripping){
      part.openPalm=palm
      ball(wrist,glove,0,-.022,.008,.054,.06,.052)
    }
    if(design.shapeHand){
      design.shapeHand(kit,part,palm,glove)
      continue
    }
    ball(palm,glove,0,-.045,.016,.085,.066,.056)
    for(let i=0;i<4;i++){
      const x=s*(i-1.5)*.039
      ball(fingers,glove,x,-.028+.006*Math.abs(i-1),0,.019,.044-.004*Math.abs(i-1),.02).rotation.z=x*2
      ball(fingers,glove,x*1.12,-.053+.006*Math.abs(i-1),-.014,.019,.022,.021)
    }
    ball(palm,glove,-s*.065,-.036,.06,.045)
  }
  const seat=design.routine?.createMind?leisureSeat(kit,root,fit):null
  const rig={root,body:torso,head,sides,shadow,fit,palette:design.palette}
  Object.assign(rig,mounts(kit,rig))
  const accessory=design.dress(kit,rig)
  combinePet(root,true)
  root.traverse(node=>{
    if(node.isMesh && node.material===kit.coatMat) node.material=node.geometry.attributes.uv&&kit.texturedActorMat?kit.texturedActorMat:kit.actorMat
  })
  design.texture?.(kit,rig)
  const paint=(design.portrait??portrait)(kit,head,design.palette,design.face)
  const state={touched:-100, reaction:0}
  const pose={},follow=followThrough()
  // A hidden rig has no renderable children. Three still normally walks
  // invisible subtrees when updating scene matrices for each render pass.
  const updateWorld=root.updateMatrixWorld
  root.updateMatrixWorld=function(force){
    if(this.visible)updateWorld.call(this,force)
  }
  function update(t,travel,samplePose=true) {
    const age=t-state.touched
    const recovery=Math.min(1,Math.max(0,(age-2.85)*4))
    if(travel){
      root.position.fromArray(travel.position)
      root.rotation.y=travel.yaw
      shadow.position.copy(root.position)
      shadow.position.y+=.014
      travel.effectWeight=travel.weight*recovery
      if(!samplePose&&age>3.1)return
    }
    state.travel=travel
    pose.life=pose.held=pose.visit=null
    pose.reach=pose.playKeys=pose.scoop=pose.point=0
    design.behavior(t,state,pose)
    // Capture the requested signature before idle flourishes or visit motions
    // reuse special. Ensemble beats must not repeatedly draw and stow tools.
    pose.propPose=Math.min(pose.special??0,pose.propWeight??1)
    // The same blend that raises the tapped arm must lower the stage pose.
    if(travel?.ensemble)travel.effectWeight=travel.weight*(1-(pose.reactionWeight??0))
    if(travel){
      walkRoute(pose,travel,design.routine?.gait)
      const weight=travel.effectWeight
      if(travel.at==='stage'&&!travel.ensemble&&!travel.pause)
        pose.propPose=Math.max(pose.propPose,weight)
      design.outingPose?.(pose,{...travel,weight})
    }
    pose.propPose=Math.min(1,Math.max(0,pose.propPose*(1-pose.walk)))
    perform(design.id,pose,t,state)
    if(pose.life)pose.life.w*=recovery
    leisurePose(seat,pose,fit)
    holidayPose(design.id,pose,travel,recovery,fit)
    const partner=travel?.ensemble?.partner
    if(partner)pose.scan+=.27*partner.glance*travel.effectWeight
    // Grounded performers absorb the upward beat with their knees.
    if(design.proportions?.grounded){
      pose.crouch+=.42*Math.max(0,pose.lift)
      pose.lift=0
    }
    const {lift,turn,tilt,raise,wave,offset}=pose
    if(!travel){
      root.position.set(x+offset,y,z)
      root.rotation.y=yaw*(1-pose.facing)+turn
      shadow.position.copy(root.position)
      shadow.position.y+=.014
    }
    // Lower the hips just enough to reach the planted sole. Solve the
    // other leg against its own ankle target so neither shoe skates.
    const upper=fit.knee, reach=fit.hip-.15, lower=reach-upper
    const support=(pose.swing>0?pose.other:pose.forward)/scale
    const stance=Math.sqrt(Math.max(0,reach*reach-support*support))
    const slope=travel?.slope??0
    // Ease through contact rather than snapping from descent to ascent.
    // Blend out for the half steps at departure and arrival.
    const shift=pose.shift??0
    let cushion=0
    if(travel&&pose.walk){
      const half=(travel.stepLength??.31)/scale*.5
      const drop=reach-Math.sqrt(Math.max(0,reach*reach-half*half))
      const load=Math.cos(Math.PI*travel.stride-.12)
      const smoothHeight=reach-.011-drop*(.26+.74*load*load)
      cushion=pose.walk*Math.max(.003,stance-smoothHeight)
    }else if(!travel)cushion=.009*pose.walk
    const height=stance-cushion-pose.crouch+support*Math.sin(slope)
    shadow.rotation.x=-Math.PI/2-slope
    body.position.y=lift+height-reach
    const sway=travel?pose.sway:0,twist=travel?pose.twist:0
    torso.position.x=sway
    torso.position.y=fit.torsoOffset+(pose.breath??0)
    // One Euler update per joint avoids recomputing intermediate quaternions.
    const openAngle=travel?.social?.openAngle??0
    torso.rotation.set(torso.rotation.x,twist+.22*openAngle,.021*pose.swing+pose.roll+.5*sway)
    socket.rotation.set(.036*Math.sin(2*t)+pose.nod,
      pose.scan+(.27-.66*pose.softStep)*twist-(.31+.42*raise+.32*wave)*turn+.61*openAngle,.78*tilt+(.023-.037*pose.softStep)*pose.swing)
    // Transform the collar centre into body space, without inheriting nonuniform scaling.
    socket.position.set(0,.855*fit.torsoScale+liftNeck,0).applyQuaternion(torso.quaternion).add(torso.position)
    follow(t,root.rotation.y+socket.rotation.y,pose)
    paint?.(pose)
    for(const part of sides){
      const {sign:s,leg,knee,ankle}=part
      const swing=Math.max(0,s*pose.swing)
      const along=(s>0?pose.forward:pose.other)/scale+pose.seatOffset
      const forward=along*Math.cos(slope)
      const down=height-(travel?pose.clearance:.056)*swing-along*Math.sin(slope)
      // Roll the leg in body space before knee flexion. The ankle stays
      // over its original footprint while the hip follows the weight shift.
      const lateral=shift?Math.atan2(-shift,down):0
      const vertical=shift?Math.hypot(down,shift):down
      const bend=Math.acos(Math.min(1,Math.max(-1,
        (vertical*vertical+forward*forward-upper*upper-lower*lower)/(2*upper*lower))))
      leg.position.x=s*(.1+pose.spread)+shift
      const lean=s<0?-(pose.sideStep??0):0
      const hip=-Math.atan2(forward,vertical)-Math.atan2(lower*Math.sin(bend),upper+lower*Math.cos(bend))
      leg.rotation.set(hip,s*pose.legYaw,lean+lateral,shift?'YZX':'YXZ')
      knee.rotation.x=bend
      ankle.rotation.set(-hip-bend+(travel&&swing?pose.toe:.12*swing)-slope,(.09-.045*pose.softStep)*s,-lean-lateral,shift?'XZY':'XYZ')
      part.arm.position.x=.207*s+sway
      part.elbow.scale.setScalar(1)
      poseArms(part,pose,t)
      if(design.proportions?.fittedSleeves){
        const shoulder=part.arm.position
        const swingZ=shoulder.z
        shoulder.set(s*.183,.742*fit.torsoScale,0).applyQuaternion(torso.quaternion).add(torso.position)
        shoulder.z+=swingZ
      }else part.arm.position.z-=s*.207*Math.sin(torso.rotation.y)
      design.poseArms?.(part,pose,t)
      accentArms(design.id,part,pose)
      leisureArms(part,pose)
    }
    accessory?.(t,pose)
  }
  function touch(t,action) {
    if(!design.reactions.length)return
    const requested=design.reactions.indexOf(action)
    state.reaction=requested>=0?requested:t-state.touched<.25?state.reaction:(state.reaction+1)%design.reactions.length
    state.touched=t
  }
  update(0)
  // Sample after all IK and signature accessories have positioned the wrists.
  function palm(sign,out){
    return sides[sign>0?1:0].wrist.localToWorld(out.set(0,-.055,.026))
  }
  return {root,shadow,update,touch,palm,adjustDetail:distanceControl(root,kit.actorMat),height:fit.height+liftNeck+extraHeight,joints:rig.joints}
}
