import {Float32BufferAttribute,Color} from 'three'

// Bake root shadow, the reflected band and fine streaks into each curved
// lock before batching. Coordinates follow the hair, including curled tips.
export function makeStrand({sweep},{shade,light}){
  const dark=new Color(shade),bright=new Color(light)
  return (parent,color,points,n=16)=>{
    const node=sweep(parent,color,points,n)
    const g=node.geometry,count=g.attributes.position.count
    const colors=new Float32Array(3*count),base=new Color(color),tint=new Color()
    const rows=count/n-1
    for(let i=0;i<count;i++){
      const u=Math.floor(i/n)/rows,a=(i%n)*2*Math.PI/n
      const band=u-.337+.034*Math.cos(3*a)+.012*Math.sin(7*a)
      const gloss=Math.exp(-band*band*133)
      const edge=Math.cos(a)**6
      tint.copy(base).lerp(dark,.13+.21*edge+.32*Math.exp(-u*9)+.17*u**4)
        .lerp(bright,(.31*gloss+.056*(1+Math.cos(6*a+u)))*(1-edge))
      tint.toArray(colors,i*3)
    }
    g.setAttribute('color',new Float32BufferAttribute(colors,3))
    return node
  }
}

export function fringe(strand,head,kind,{hair:c,shade,light}){
  const bob=kind==='ohwayo',pink=kind==='churros',ice=kind==='yui'
  for(const s of [-1,1]){
    const mirror=(col,points)=>strand(head,col,points.map(([x,...v])=>[s*x,...v]),18)
    // Underlayer wraps behind the cheek. The two upper layers overlap
    // at the temple and end at different heights beside the eyes.
    mirror(c,[[.24,.393,.055,.026],[.454,.217,.084,.093,.145],[.493,-.076,.11,.091,.146],
      [.458,-.26,.135,.069,.102],[bob?.564:.362,-.364,.162,0]])
    mirror(c,[[.086,.509,.123,.047],[.291,.354,.238,.124,.141],[.421,.09,.248,.128,.155],
      [.451,-.096,bob?.116:.239,.106,bob?.101:.139],[.393,-.271,bob?.112:.249,.071,.089],
      [bob?.287:.331,bob?-.315:-.387,bob?.177:.26,0]])
    mirror(c,[[.066,.498,.215,.024],[.245,.341,.325,.096,.085],[.35,.137,.376,.089,.074],
      [.387,-.06,.342,.057,.061],[.358,-.18,.355,.035,.034],[.286,-.246,.327,0]])
    mirror(c,[[.259,.32,.306,.018],[.386,.122,.323,.038,.029],
      [.424,-.063,.315,.026,.022],[.404,-.144,.312,.019,.015],
      [bob?.361:.46,bob?-.191:-.224,.317,0]])
    mirror(light,[[.196,.399,.345,0],[.303,.261,.424,.016,.008],[.354,.125,.444,.011,.007],[.38,.048,.425,0]])
    if(!pink){
      mirror(c,[[.295,.405,.065,0],[.48,.223,.173,.042],[.546,-.021,.177,.033],
        [.568,-.172,.182,.018],[.524,-.237,.211,0]])
    }
    if(bob){
      mirror(c,[[.448,.022,.11,.036],[.469,-.174,.121,.061],[.395,-.285,.156,.04],[.284,-.263,.209,0]])
    }
  }
  if(pink){
    // Rounded fringe with uneven, overlapping ends and a slight centre part.
    for(const s of [-1,1]){
      for(let j=2;j>=0;j--){
        const x=.051+.097*j,y=.006+.016*j*j+.011*s
        strand(head,c,[[s*.014,.551,.133,.018],[s*x*.66,.391,.354-.013*j*j,.103,.075],
          [s*x,.187,.451-.014*j*j,.083,.064],[s*(x+.014),y+.037,.478-.021*j*j,.067,.038],
          [s*(x-.013),y,.461-.017*j*j,.032,.022],[s*(x-.046),y+.013,.444-.02*j*j,0]],20)
      }
      strand(head,light,[[s*.028,.493,.286,0],[s*.103,.326,.46,.014,.009],[s*.13,.213,.503,.009],[s*.134,.129,.504,0]])
    }
    return
  }
  for(const s of [-1,1]){
    const lift=bob&&s===1?.096:0
    strand(head,c,[[s*.014,.554,.105,.028],[s*.133,.408,.337,.123,.091],
      [s*.211,.197+lift,.404-lift,.11,.079],[s*.279,.071+lift,.419-lift*.5,.071,.049],
      [s*.365,-.012+lift,.363,0]],20)
  }
  const side=bob?-1:1
  strand(head,c,[[-.008,.556,.119,.041],[-.077*side,.373,.39,.139,.091],
    [-.038*side,.187,.457,.137,.079],[.046*side,.062,.48,.092,.054],
    [(ice?.194:.126)*side,bob?-.081:ice?.007:-.044,.454,0]],24)
  strand(head,bob?shade:light,[[-.036*side,.48,.309,0],[-.093*side,.311,.485,.034,.015],
    [-.056*side,.17,.53,.038,.018],[.038*side,.081,.535,.022,.013],[.106*side,.058,.506,0]],16)
  strand(head,c,[[.053*side,.455,.279,0],[.091*side,.306,.433,.051,.035],
    [.134*side,.177,.485,.041,.03],[.213*side,.089,.453,0]],16)
}
