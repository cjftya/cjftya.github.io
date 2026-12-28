import {flexibleTail} from '../../tail.js'

export function plumeMotion({group,sweep},socket,twin){
  const base=twin?0xf3ba75:0xb19ada
  const light=twin?0xffdfa6:0xd7c7ff
  const tip=twin?0xfff6dc:0xf8eeff
  const parts=(twin?[-1,1]:[0]).map(side=>{
    const joint=group(socket,side*.046,0,0)
    joint.scale.setScalar(twin ? .86 : 1)
    // Overlapping locks share the same bending field, including the pale brush.
    sweep(joint,base,[[0,0,0,.064],[0,-.116,-.19,.092],[0,-.323,-.395,.15],
      [0,-.414,-.58,.18],[0,-.398,-.75,.144],[0,-.31,-.91,.02]],14)
    sweep(joint,light,[[0,-.2,-.31,.04],[0,-.283,-.49,.105],[0,-.301,-.66,.101],
      [0,-.248,-.818,.057],[0,-.163,-.89,0]],12)
    for(const s of [-1,1]){
      sweep(joint,light,[[s*.064,-.31,-.43,.025],[s*.12,-.381,-.607,.074],
        [s*.122,-.348,-.779,.059],[s*.158,-.25,-.878,0]],9)
    }
    sweep(joint,tip,[[0,-.422,-.64,.06],[0,-.374,-.785,.135],
      [0,-.29,-.917,.102],[0,-.179,-.994,.052],[0,-.079,-1.018,0]],12)
    return {joint,side,bend:flexibleTail(joint,60)}
  })
  return (t,p)=>{
    const beat=t*(twin?2.05:2.65)+.38*Math.sin(1.7*t)+.43*p.step
    const lift=.045*Math.abs(p.swing)+.11*p.special+.12*p.surprise
    for(const {joint,side,bend} of parts){
      const phase=beat+side*.32
      joint.rotation.x=lift+.048*Math.sin(phase*2)
      const amplitude=(twin ? .32 : .89)*(1+.12*p.walk+.16*p.special)
      bend(phase,amplitude,-side*(.59+.065*Math.cos(beat)),.65*p.trail)
    }
  }
}
