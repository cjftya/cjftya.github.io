import {Color} from 'three'

// All locks start at the crown or at the tie. Dye by height so overlapping
// curls keep a continuous transition without losing the shaded edges.
export function peachHair({oval,sweep,group},head,lock,blonde){
  const peach=new Color(0xff9da5),rose=new Color(0xcf586c),tint=new Color()
  function curl(parent,path,offset=0,n=14){
    const mesh=lock(parent,blonde,path,n)
    const {position,color}=mesh.geometry.attributes
    for(let i=0;i<color.count;i++){
      const y=position.getY(i)+offset
      const t=Math.max(0,Math.min(1,(-y+.06)/(offset?1.03:.47)))
      const edge=Math.cos(2*Math.PI*i/n)**4
      tint.fromBufferAttribute(color,i).lerp(peach,t*t*(3-2*t)*.77)
        .lerp(rose,t*(.24*edge+.075*(1+Math.cos(i*8*Math.PI/n))))
        .toArray(color.array,i*3)
    }
  }
  oval(head,blonde,0,.128,-.074,.506,.473,.456)
  oval(head,blonde,0,.25,.01,.49,.341,.426)
  // Swept-back scalp with a narrow nape and a lifted gathering point.
  for(let i=-5;i<=5;i++){
    const x=Math.sin(i*.312),z=-Math.cos(i*.312)
    lock(head,blonde,[[.01,.568,-.16,.059],[.239*x,.504,.232*z-.097,.109],
      [.416*x,.297,.402*z-.065,.137,.09],[.438*x,.012,.439*z-.06,.117,.098],
      [.365*x,-.22,.37*z-.071,.096,.075],[.252*x,-.316,.28*z-.038,0]],12)
  }
  for(const s of [-1,1]){
    curl(head,[[.019,.568,.12,.044],[.261*s,.391,.316,.125],
      [.424*s,.166,.271,.132,.102],[.453*s,-.073,.253,.104,.081],
      [.411*s,-.243,.271,.069],[.29*s,-.295,.308,0]])
    curl(head,[[.255*s,.35,.324,.047],[.352*s,.137,.363,.092,.052],
      [.378*s,-.061,.36,.066,.047],[.337*s,-.186,.383,.047,.032],
      [.238*s,-.223,.367,0]],0,18)
    curl(head,[[.413*s,.115,.306,.031],[.46*s,-.069,.285,.042],
      [.461*s,-.22,.227,.027],[.513*s,-.279,.194,0]],0,10)
    // Outer parting opens above the eye corners.
    lock(head,blonde,[[.014,.576,.135,.043],[s*.153,.438,.354,.139,.085],
      [s*.261,.224,.414,.132,.071],[s*.296,.071,.407,.082,.048],
      [s*.355,-.048,.354,0]],20)
  }
  const bangs=[
    [[.018,.572,.145,.05],[-.094,.39,.411,.131,.069],[-.15,.193,.464,.128,.057],[-.183,.075,.457,.09,.041],[-.259,-.029,.418,0]],
    [[.02,.563,.171,.05],[.131,.38,.407,.127,.074],[.193,.177,.455,.111,.048],[.204,.089,.461,.072,.036],[.146,-.018,.463,0]],
    [[.017,.563,.163,.041],[.003,.389,.422,.102,.079],[.021,.213,.487,.116,.057],[.04,.069,.492,.081,.043],[.014,-.064,.458,0]],
    [[-.089,.393,.462,.013],[-.112,.213,.517,.032],[-.093,.069,.511,.021],[-.049,-.031,.474,0]],
    [[.102,.375,.449,.013],[.124,.207,.508,.031],[.108,.073,.509,.019],[.067,.008,.483,0]]
  ]
  for(const path of bangs)lock(head,blonde,path,20)
  for(const y of [.185,.247]){
    sweep(head,0x946447,[[.274,y,.471,.012],[.342,y+.006,.417,.015],[.422,y+.009,.356,.012]],9)
    oval(head,0xffe4a4,.277,y,.482,.016)
  }
  for(const s of [-1,1]){
    lock(head,0xfff5f2,[[0,.554,.056,.038],[s*.124,.64,.053,.094,.066],[s*.221,.715,.017,.053],[s*.258,.792,-.034,0]])
    sweep(head,0xffccd1,[[0,.58,.123,.009],[s*.123,.647,.12,.013],[s*.199,.701,.085,0]],8)
  }
  oval(head,0xffeee6,0,.593,.105,.062,.056,.056)
  const tie=group(head,-.102,.448,-.303)
  tie.name='peachPonytail'
  for(let i=-3;i<=3;i++){
    const a=i*.865,x=.173*Math.sin(a),z=.143*Math.cos(a)
    const l=.098*Math.sin(i*2.1),out=i%2===0?1:-1
    curl(tie,[[0,0,0,.069],[-.215+x*.47,.045,-.206+z*.46,.117],
      [-.417+x,-.255,-.249+z,.136],[-.34+x,-.727,-.178+z,.122],
      [-.481+x,-1.068+l,-.115+z,.119],[-.456+x,-1.32+l,-.037+z,.087],
      [-.445+x+.11*out,-1.466+l,.052+z,.044],[-.445+x+.218*out,-1.422+l,.112+z,0]],.448,12)
  }
  curl(tie,[[0,0,0,.025],[-.495,-.16,-.191,.046],[-.648,-.608,-.124,.053],
    [-.701,-.938,-.051,.028],[-.793,-1.195,.049,.024],[-.677,-1.27,.099,0]],.448,9)
  return (t,p)=>tie.rotation.set(.082*p.walk+.16*p.step,-.79*p.trail+.063*Math.sin(2.7*t),
    -.49*p.swayLag-.28*p.tilt+.038*Math.sin(2.3*t))
}
