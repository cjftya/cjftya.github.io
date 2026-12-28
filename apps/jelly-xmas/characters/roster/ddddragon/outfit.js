import {hemMotion} from '../../drape.js'
import {detailUV} from '../../surface.js'
export function outfit({group,oval:ball,cone,lock:sculpt},{body,sides,palette:{leaf,gold,cream}}){
  for(const {sign:s,arm,elbow} of sides){
    ball(arm,cream,0,-.092,0,.132,.183,.142)
    ball(elbow,cream,0,-.055,0,.141,.149,.146)
    cone(elbow,gold,0,-.168,0,.106,.078,.127,16)
    cone(elbow,0xffefc6,0,-.14,0,.125,.017,.131,16)
    // Puff jacket with a rounded lower hem and a folded collar.
    const panel=ball(body,cream,s*.20,.601,.079,.153,.234,.178)
    panel.rotation.z=-s*.19
    ball(body,gold,s*.208,.397,.088,.13,.041,.154)
    sculpt(body,gold,[[.382,.024,.021,.21,s*.157],[.519,.024,.021,.253,s*.116],[.67,.024,.022,.246,s*.094],[.781,.026,.019,.196,s*.106]],8)
    ball(body,0xfff7e2,s*.082,.779,.209,.115,.066,.064).rotation.z=s*.37
    ball(body,gold,s*.054,.742,.261,.07,.049,.033).rotation.z=s*.43
    ball(body,cream,s*.199,.805,.016,.149,.111,.178).rotation.z=s*.25
    ball(body,0xfff2c6,s*.257,.506,.238,.065,.046,.016).rotation.z=-s*.22
  }
  ball(body,cream,0,.602,-.089,.323,.249,.191)
  ball(body,gold,0,.411,-.088,.293,.054,.18)
  ball(body,0xf6ac33,0,.785,-.092,.36,.155,.235)
  ball(body,0xfff6d6,0,.82,.084,.21,.085,.154)
  ball(body,0xffcf53,0,.742,.295,.033)
  for(const s of [-1,1]){
    ball(body,leaf,s*.199,.574,.257,.029,.032,.016)
    sculpt(body,leaf,[[.425,.007,.008,.225,s*.235],[.49,.009,.008,.26,s*.222],[.571,.009,.008,.268,s*.199]],10)
  }
  cone(body,0xfff1ce,0,.628,0,.246,.396,.201,10)
  const {cloth,move}=hemMotion(group,body,.51)
  const pleats=sculpt(cloth,leaf,[[.263,.365,.365],[.407,.293,.293],[.567,.188,.188]],48)
  detailUV(pleats.geometry,48,true)
  cone(cloth,0xffcb58,0,.279,0,.381,.016,.377,40)
  for(let i=-3;i<=3;i++){
    const a=i*.39
    sculpt(cloth,0x55916b,[[.263,.057,.019,.351*Math.cos(a),.351*Math.sin(a)],[.38,.048,.018,.29*Math.cos(a),.29*Math.sin(a)],[.495,.026,.012,.225*Math.cos(a),.225*Math.sin(a)]],8)
  }
  return move
}

export function shoes({oval:ball,cone},{sides,fit}){
  for(const {sign:s,knee,foot} of sides){
    const sock=s>0?0x433944:0xffefcc
    const cuff=s>0?fit.hip-.333:fit.hip-.23
    const hem=fit.hip-.123
    cone(knee,sock,0,fit.knee-(cuff+hem)/2,0,.083,hem-cuff,.089,16)
    cone(knee,sock,0,fit.knee-cuff,0,.093,.038,.094,16)
    cone(knee,0x513d39,0,fit.knee-cuff,0,.095,.031,.095,20)
    ball(foot,0xe79b30,0,-.256,.037,.13,.113,.17)
    ball(foot,0xffedc4,0,-.309,.04,.136,.052,.178)
    for(const y of [-.212,-.254])ball(foot,0xffe6a2,0,y,.194,.082,.013,.017)
  }
}

export function headwear(kit,{mount,palette:{leaf,hair,gold}}){
  const {group,oval:ball,lock:sculpt}=kit
  const cap=mount('crown',[0,-.002,-.01])
  cap.rotation.z=-.21
  ball(cap,leaf,0,0,0,.478,.204,.448)
  // The cap itself is a tiny green dinosaur with a rounded snout.
  ball(cap,leaf,.23,-.032,.315,.216,.12,.155)
  for(const s of [-1,1]){
    ball(cap,'#28222b',.23+s*.078,-.026,.46,.019,.021,.012)
    ball(cap,leaf,.23+s*.142,-.117,.355,.037,.061,.044)
  }
  for(let i=-1;i<=1;i++){
    const spike=group(cap,.18*i+.171,.163-.052*(i+1)*.5,.198)
    spike.rotation.z=-(i+1)*.37
    sculpt(spike,gold,[[-.04,.092,.071],[.036,.088,.067],[.123,.049,.041],[.143,0,0]],18)
  }
  kit.sweep(cap,hair,[[-.055,-.117,.396,.023],[-.172,-.055,.428,.071],[-.21,.068,.418,.072],[-.173,.183,.362,.055],[-.083,.242,.343,.032],[.009,.239,.345,0]],20)
}
