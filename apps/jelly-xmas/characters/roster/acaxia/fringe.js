import {Color} from 'three'

// Each row runs from the part down to a visible tip. Width and thickness
// are independent, so neighbouring sheets can overlap without a round seam.
const cuts={
  popo:[
    [[-.018,.561,.145,.041],[-.159,.41,.369,.132],[-.206,.238,.456,.124],[-.234,.104,.453,.088],[-.298,-.015,.414,.039],[-.362,-.066,.349,0]],
    [[.011,.56,.157,.038],[.136,.421,.362,.121],[.225,.239,.433,.118],[.267,.091,.418,.088],[.328,.002,.395,.042],[.398,-.041,.327,0]]
  ],
  hasiyo:[
    [[-.036,.56,.149,.038],[-.167,.394,.383,.114],[-.256,.2,.432,.109],[-.293,.073,.424,.067],[-.329,-.034,.37,0]],
    [[-.039,.562,.146,.042],[-.059,.413,.401,.105],[-.061,.206,.48,.123],[-.037,.069,.488,.085],[-.006,-.036,.478,.043],[.04,-.101,.448,0]],
    [[.013,.554,.169,.048],[.155,.378,.403,.136],[.228,.191,.437,.108],[.269,.07,.423,.068],[.31,-.009,.388,.031],[.364,-.044,.35,0]]
  ],
  mone:[
    [[-.022,.558,.162,.034],[-.15,.426,.35,.117],[-.212,.237,.443,.134],[-.257,.099,.434,.098],[-.319,-.012,.404,.048],[-.419,-.112,.332,0]],
    [[.012,.561,.156,.032],[.144,.422,.35,.104],[.211,.246,.446,.122],[.259,.112,.438,.092],[.321,.003,.411,.047],[.407,-.084,.353,0]]
  ],
  rose:[
    [[-.021,.543,.176,.04],[-.184,.38,.379,.135],[-.257,.19,.431,.11],[-.293,.038,.421,.069],[-.331,-.083,.387,.034],[-.301,-.15,.391,0]],
    [[-.031,.558,.16,.044],[-.128,.381,.419,.094],[-.179,.189,.463,.073],[-.181,.045,.459,.055],[-.142,-.019,.452,.027],[-.108,-.037,.457,0]],
    [[.023,.552,.174,.036],[.181,.394,.39,.139],[.293,.222,.394,.108],[.341,.064,.35,.053],[.339,-.063,.35,0]]
  ],
  siho:[
    [[.104,.555,.151,.035],[.23,.387,.373,.105],[.29,.19,.405,.088],[.308,.074,.396,.068],[.294,-.012,.388,.035],[.249,-.039,.396,0]],
    [[.098,.558,.16,.04],[-.116,.398,.388,.146],[-.21,.209,.452,.117],[-.262,.073,.421,.08],[-.349,-.033,.353,0]]
  ]
}

export function fringe(id,head,strand,{hair,shade,light}){
  const dark=new Color(shade),shine=new Color(light),tint=new Color()
  const cat=id==='hasiyo',fairy=id==='mone',rose=id==='rose',fox=id==='siho'
  const blush=cat?new Color(0xff829a):null
  function sheet(path,side=1,depth=.57,shape){
    const points=path.map(([x,y,z,r,thickness=r*depth])=>{
      // Sweep the cheek framing locks behind the outer eye in profile.
      const setback=fairy&&x>.29&&y<.19?Math.min(1,(.19-y)/.19)*.097:0
      return [side*x,y,z-setback,r,thickness]
    })
    const underlay=shape==='underlay',bang=shape==='bang'
    const n=underlay?64:bang?48:24,m=strand(head,hair,points,n),g=m.geometry
    const rgb=g.attributes.color,p=g.attributes.position
    if(underlay){
      for(let j=0;j<p.count;j++){
        const x=p.getX(j),t=Math.floor(j/n)/(p.count/n-1)
        const lift=.109*Math.exp(-(((Math.abs(x)-.124)/.1)**2))
        p.setXYZ(j,x,p.getY(j)+t**3*(lift-.33*x*x),p.getZ(j)-.92*x*x)
      }
      g.computeVertexNormals()
    }
    if(bang){
      // Fold the last ring into a broad hem with two shallow strand splits.
      // Both faces share the same lower edge, including in profile.
      for(let j=0;j<p.count;j++){
        const t=Math.floor(j/n)/(p.count/n-1),u=Math.cos(j%n*2*Math.PI/n)
        const split=.02*Math.max(0,1-Math.abs(u)/.127)+.008*Math.max(0,1-Math.abs(u+.383)/.122)
        // Swept bangs have a tilted cross-section. Level the last rows
        // against the brow instead of leaving a pointed diagonal seam.
        const hem=(fox?.009:.018)*u**6+(fairy?split:split*.36)+.003*u
        if(fox){
          const end=path.at(-1)
          const flat=end[1]+.035*(1-t)*5
          const mix=Math.max(0,(t-.8)*5)**2
          p.setY(j,p.getY(j)*(1-mix)+flat*mix)
        }
        p.setXYZ(j,p.getX(j),p.getY(j)+t**10*hem,p.getZ(j)-.012*u*u*t**3)
      }
      g.computeVertexNormals()
    }
    // Keep the fine weave off the face-framing locks. Bake the reflection
    // in head space so it flows across neighbouring locks of different lengths.
    delete g.userData.detailUV
    for(let j=0;j<rgb.count;j++){
      const angle=j%n*Math.PI*2/n,t=Math.floor(j/n)/(rgb.count/n-1)
      const edge=Math.abs(Math.cos(angle)),x=p.getX(j),y=p.getY(j)
      const band=y-.232+.34*x*x+.012*Math.sin(25*x+1.4)
      const gloss=underlay?.26*Math.exp(-band*band*90):.48*Math.exp(-band*band*168)+.17*Math.exp(-band*band*1250)
      const warmth=cat?.1*Math.exp(-((y-.066)**2)/.012):0
      tint.set(hair).lerp(dark,.09+.34*edge**4+.24*t**4+.21*Math.exp(-9*t))
        .lerp(shine,gloss*(1-edge**2)*(.91+.09*Math.cos(45*x))*(rose?.24:1))
      if(cat)tint.lerp(blush,warmth)
      tint.toArray(rgb.array,j*3)
    }
  }
  for(const s of [-1,1]){
    const flick=rose&&s<0,low=fox?-.329:cat?-.261:fairy?-.284:-.247
    sheet([[0,.568,.095,.032],[.313,.42,.196,.136],[.462,.175,.187,.14],
      [.477,-.053,.199,.103],[.442,low+.064,.227,.072],[.327,low,.26,0]],s,.94)
    if(fairy){
      const tip=s<0?-.246:-.294
      sheet([[.052,.54,.169,.029],[.273,.35,.322,.109],[.379,.107,.368,.083],
        [.41,-.084,.36,.062],[.365,tip+.049,.38,.035],[.266,tip,.327,0]],s,.72)
      sheet([[.275,.34,.278,.015],[.449,.118,.263,.052],[.5,-.117,.226,.045],
        [.458,-.254,.256,.031],[.393,-.312,.25,.014],[.314,-.318,.229,0]],s)
      sheet([[.333,.157,.352,.018],[.38,-.027,.399,.034],[.37,-.151,.401,.024],
        [.325,tip+.043,.39,.016],[.273,tip+.035,.346,0]],s)
      continue
    }
    const inset=rose ? .009 : 0
    sheet([[.056,.534,.159,.049],[.261,.342,.334,.116],[.36,.093,.355,.091],
      [.391-inset,-.079,.326,.071],[.352-inset,low+.066,.34,.044],[flick?.194:.249,low+.022,.324,0]],s,.7)
    // Thin layer following the temple, turning inward below the cheek.
    sheet([[.273,.344,.245,.012],[.442,.132,.274,.043],[.452,-.036,.273,.038],
      [.42,low+.092,.302,.027],[.355,low+.015,.305,.014],[.293,low-.004,.289,0]],s,.64)
    if(fox||flick||id==='popo')sheet([[.293,.23,.346,.016],[.366,.056,.359,.051],
      [.374,-.094,.357,.046],[.337,-.179,.371,.027],[flick?.212:fox?.294:.242,fox?-.289:-.217,.354,0]],s)
    if(cat)sheet([[.275,.34,.278,.015],[.451,.131,.242,.052],[.518,-.104,.21,.042],
      [.486,-.214,.241,.023],[.417,-.265,.252,0]],s)
  }
  if(id==='popo'){
    for(const s of [-1,1])sheet([[.306,.285,.284,.015],[.47,.123,.237,.069],
      [.555,.012,.242,.061],[.632,-.008,.255,.032],[.711,.054,.264,0]],s)
    // A short, rounded centre and one fine diagonal strand.
    sheet([[0,.56,.163,.045],[.013,.421,.39,.093],[.026,.223,.467,.122],
      [.021,.084,.478,.119],[.015,-.012,.468,.103,.016],[.009,-.074,.456,.063,0]],1,.31,'bang')
    sheet([[.092,.463,.323,.01],[.076,.289,.492,.039],[.031,.148,.515,.024],[-.047,.042,.497,.012],[-.1,-.012,.467,0]],1,.43)
    for(const s of [-1,1])sheet([[.39,.079,.305,.026],[.4,-.126,.328,.055],
      [.369,-.26,.323,.045],[.273,-.354,.313,0]],s)
  }else if(fairy){
    sheet([[0,.535,.191,.088],[0,.395,.326,.239],[0,.223,.414,.34],
      [0,.089,.448,.366],[0,.039,.444,.353],[0,.018,.409,.334]],1,.105,'underlay')
    sheet([[0,.565,.151,.042],[-.008,.436,.372,.099],[-.006,.26,.467,.127],
      [0,.109,.488,.126],[0,.009,.478,.112,.023],[0,-.044,.469,.096,.012],
      [0,-.064,.463,.088,0]],1,.24,'bang')
    for(const side of [-1,1])sheet([[.103,.322,.43,.018],[.121,.17,.462,.019],
      [.138,.077,.452,.013],[.177,.014,.43,0]],side,.54)
  }else if(fox){
    // Off-centre part, combed over the left brow in two overlapping ribbons.
    sheet([[.108,.556,.166,.038],[.034,.395,.407,.154],[-.061,.195,.462,.182],
      [-.11,.069,.462,.161],[-.133,.003,.451,.129,.016],[-.138,-.04,.442,.119,0]],1,.26,'bang')
    sheet([[.117,.538,.191,.026],[.155,.374,.412,.092],[.152,.188,.457,.101],
      [.112,.066,.477,.096],[.059,-.002,.473,.096,.017],[.05,-.043,.458,.092,0]],1,.36,'bang')
    sheet([[.063,.418,.39,.014],[.047,.241,.502,.039],[-.005,.099,.514,.034],[-.086,-.036,.474,0]],1,.44)
    for(const s of [-1,1])sheet([[.157,.471,.296,.016],[.342,.236,.388,.039],
      [.433,-.033,.309,.033],[.442,-.234,.281,.018],[.387,-.326,.268,0]],s)
  }else if(cat){
    sheet([[-.045,.477,.33,.017],[-.119,.256,.467,.042],[-.137,.108,.474,.029],[-.106,-.03,.459,0]],1,.45)
    sheet([[.049,.456,.345,.022],[.082,.258,.469,.057],[.087,.102,.481,.036],[.115,-.036,.46,0]],1,.41)
    sheet([[-.014,.349,.457,.022],[-.003,.171,.518,.033],[.032,.025,.515,.023],[.077,-.085,.471,0]],1,.48)
  }else if(rose){
    // Short squared fringe under the glasses, open at the right temple.
    sheet([[-.015,.56,.15,.039],[-.023,.383,.412,.132],[-.016,.195,.471,.146],
      [-.01,.049,.482,.134],[-.003,-.016,.473,.107,.019],[.001,-.058,.464,.09,0]],1,.31,'bang')
    sheet([[.064,.385,.413,.024],[.146,.21,.466,.041],[.153,.064,.461,.02],[.111,-.04,.461,0]],1,.52)
    sheet([[-.234,.266,.406,.012],[-.248,.146,.442,.025],[-.235,.019,.427,.018],[-.194,-.049,.423,0]],1,.43)
  }
  for(const path of cuts[id])sheet(path,1,fairy?.36:.42)
  // Crown ridges follow the part.
  const part=fox?.102:cat?-.042:0
  for(const s of [-1,1])sheet([[part,.555,-.029,.016],[part+.117*s,.567,.117,.048],
    [part+.263*s,.466,.236,.044],[part+.382*s,.31,.271,0]],1,.65)
}
