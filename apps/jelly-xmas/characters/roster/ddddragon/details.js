import {flexibleTail} from '../../tail.js'
// Loose tufts move at their roots. The fringe and hat stay fixed to the skull.
export function hairStyle({group,oval,sweep},head,color){
  const tufts=[]
  oval(head,0xe88960,0,.064,-.139,.523,.475,.423)
  oval(head,color,0,.24,-.019,.515,.345,.455)
  for(let i=-3;i<=3;i++){
    const a=i*.455,c=Math.cos(a),s=Math.sin(a)
    sweep(head,i%2?0xf6986c:0xfaa375,[
      [.17*s,.463,-.17*c,.068],[.406*s,.248,-.423*c,.147],
      [.445*s,-.062,-.486*c,.15],[.451*s,-.319,-.429*c,.113],
      [.394*s,-.429+.025*Math.sin(i*2),-.342*c,.058],[.314*s,-.474+.038*Math.sin(i*2),-.274*c,0]
    ])
  }
  for(const side of [-1,1]){
    const tuft=group(head,.426*side,.135,-.116)
    tufts.push({side,tuft})
    const strand=(parent,tint,points)=>sweep(parent,tint,points.map(([x,...rest])=>[side*x,...rest]),20)
    strand(tuft,0xffc19c,[[.009,.037,.021,.013],[.152,.02,.065,.032],[.218,-.096,.103,.024],[.221,-.185,.109,.011],[.202,-.222,.093,0]])
    strand(tuft,0xffa87d,[[0,0,0,.049],[.092,.001,.011,.096],[.174,-.132,.034,.103,.129],[.17,-.245,.036,.072],[.128,-.33,.03,0]])
    strand(tuft,0xf69367,[[.023,.015,-.005,.048],[.073,-.153,.009,.112],[.111,-.309,.013,.085],[.17,-.4,.032,.044],[.254,-.379,.045,0]])
    strand(tuft,0xffbb93,[[.05,.033,.049,0],[.125,-.023,.099,.034,.026],[.176,-.124,.148,.028,.017],[.17,-.22,.123,0]])
    strand(tuft,0xffac86,[[.036,-.116,.022,.035],[.093,-.275,.051,.061],[.091,-.386,.078,.036],[.154,-.48,.102,0]])
    strand(head,0xf5976a,[[.31,.346,.062,.035],[.441,.202,.118,.091,.137],
      [.473,-.042,.127,.082,.144],[.447,-.241,.119,.074,.111],[.373,-.376,.107,0]])
    // A long temple lock overlaps the ear and narrows towards the jaw.
    strand(head,0xffa677,[[.071,.449,.156,.061],[.284,.317,.243,.139,.124],[.422,.087,.258,.129,.143],[.447,-.129,.231,.112,.135],[.399,-.285,.22,.073,.095],[.292,-.364,.25,0]])
    strand(head,color,[[.075,.448,.212,.043],[.256,.315,.328,.091,.068],[.367,.113,.365,.086,.067],[.399,-.081,.352,.076,.064],[.362,-.208,.347,.046,.042],[.278,-.256,.344,0]])
    strand(head,0xffb58a,[[.004,.441,.232,.038],[.15,.289,.384,.113,.079],[.227,.13,.423,.101,.063],[.283,.021,.41,.056,.04],[.355,-.051,.378,0]])
  }
  sweep(head,color,[[-.055,.458,.245,.06],[-.069,.32,.392,.135,.084],[-.038,.155,.461,.14,.084],[.006,.012,.472,.091,.051],[.056,-.099,.46,0]],24)
  sweep(head,0xffefd9,[[-.053,.378,.415,0],[-.092,.265,.488,.033,.02],[-.08,.137,.536,.04,.02],[-.028,.065,.537,.029,.015],[.055,.029,.513,0]],18)
  return (t,p)=>{
    for(const {tuft,side} of tufts){
      tuft.rotation.y=-.53*p.trail
      tuft.rotation.z=-.38*p.swayLag+side*(.028*Math.sin(2.25*t)+.08*Math.abs(p.swing)+.045*p.raise)-.32*p.tilt
      tuft.rotation.x=.055*Math.sin(2*t+side)+.28*p.step
    }
  }
}

export function dinosaurTail({group,sweep},tail,{leaf,gold}){
  const joint=group(tail)
  sweep(joint,leaf,[[0,0,0,.078],[0,-.097,-.145,.137],[0,-.295,-.301,.155],
    [0,-.494,-.488,.131],[0,-.574,-.704,.094],[0,-.556,-.913,.054],[0,-.45,-1.114,0]],24)
  // Rounded dorsal plates run along the outside of the descending curve.
  for(const [x,y,z,r] of [[0,-.114,-.235,.085],[0,-.295,-.413,.088],[0,-.414,-.565,.078],[0,-.49,-.736,.068],[0,-.511,-.913,.052]]){
    sweep(joint,gold,[[x,y,z,r],[x,y+r*.64,z-r*.77,r*.73],[x,y+r*1.42,z-r*1.26,0]],14)
  }
  const bend=flexibleTail(joint)
  return (t,p)=>{
    const beat=t*2.65+.55*Math.sin(1.8*t)+.64*p.step
    const amplitude=(.84+.18*p.raise+.14*p.laugh)*(1-.48*p.facing)
    joint.rotation.x=.042*Math.sin(beat*2)+.11*p.claw+.04*Math.abs(p.swing)
    bend(beat,amplitude,0,.53*(p.tailSweep??0))
  }
}
