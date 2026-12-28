import {Color,Float32BufferAttribute} from 'three'
export const dragonHead=Object.freeze({jaw:.188,cheekWidth:.326,temple:.411,browWidth:.444,headWidth:1,contour:"dragon"})

// Width at each vertical landmark is independent of forehead depth and eye placement.
export function skull({jaw=.181,cheekWidth=.318,temple=.408,browWidth=.444,depth=.452,chinZ=.042,contour}={}){
  // Keep the widest ring above the eyes. Taper continuously into a short, soft chin.
  if(contour==='oval'){
    // Height, half width, front and back. Keep the lowest point forward of the neck.
    return [
      [-.331,0,.278,.278],[-.325,.061,.315,.114],[-.313,jaw*.69,.344,-.043],
      [-.292,jaw,.372,-.157],[-.245,cheekWidth,.407,-.261],
      [-.19,temple*.849,.423,-.346],[-.153,temple*.951,.427,-.384],
      [-.097,temple,.419,-.419],[-.025,browWidth*.975,depth-.009,-.45],
      [.068,browWidth,.448,-.466],[.22,browWidth*.912,.396,-.448],
      [.374,browWidth*.578,.256,-.306],[.44,0,-.02,-.02]
    ].map(([y,w,front,back])=>[y,w,(front-back)/2,(front+back)/2])
  }
  return [
    [-.356,0,0,chinZ],[-.346,jaw*.69,.192,chinZ],[-.323,jaw,.268,chinZ],
    [-.27,cheekWidth,.344,.032],[-.18,temple,.41,.016],
    [-.036,browWidth,depth],[.13,browWidth*.978,.448,-.006],
    [.279,browWidth*.828,.369,-.016],[.402,.19,.223,-.019],[.44,0,0,-.02]
  ]
}

export function neckline({lock},torso,skin,extension=0){
  if(extension){
    // Keep the flared base in the collar and move the upper rings with the pivot.
    const neck=lock(torso,skin,[[.695,.19,.141],[.754,.195,.15],[.8,.158,.133],
      [.835,.127,.119],[.86,.113,.108],[.902+extension,.111,.108],
      [.956+extension,.124,.12],[.989+extension,.058,.065]],24)
    if(!neck)return
    neck.name='neck'
    const g=neck.geometry,p=g.attributes.position,colors=[]
    const base=new Color(0xffe1d4),shadow=new Color(0xce8886),tint=new Color()
    for(let i=0;i<p.count;i++){
      const t=Math.max(0,Math.min(1,(p.getY(i)-.836)/(.085+extension)))
      tint.copy(base).lerp(shadow,.78*t*t*(3-2*t)).toArray(colors,3*i)
    }
    g.setAttribute('color',new Float32BufferAttribute(colors,3))
    return
  }
  // The wide base sits beneath the shirt, the upper rings inside the jaw.
  lock(torso,skin,[[.695,.19,.141],[.755,.185,.146],[.801,.132,.121],
    [.844,.105,.102],[.902,.106,.107],[.956,.128,.128],[.989,.058,.065]],24)
}

export function fitHair(kit,head,face){
  const hair=kit.group(head)
  hair.name='hairRoot'
  const width=(face.hairWidth??face.browWidth??.444)/.483
  if(face.contour==='oval')hair.position.y=.024
  hair.scale.set(width,face.contour==='oval'?.967:1,1.013)
  return hair
}

// Same 44 segments as the oval skull, concentrated around the nose and lips.
export const portraitIntervals=[2,2,2,4,5,6,6,4,4,3,3,3]
const falloff=(v,r)=>Math.exp(-(v*v)/(r*r))

export function sculptProfile(geometry,{fullness=0,contour,eyeY=.09,noseDepth=.019}){
  if(!fullness&&contour!=='oval')return
  const p=geometry.attributes.position
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
    // Lift the underside into the neck socket without moving the mouth.
    if(contour==='oval'&&y<-.14){
      const back=Math.min(1,Math.max(0,(.313-z)/.37))
      const weight=Math.min(1,(-y-.14)/.19)
      p.setY(i,y+.083*back*back*(3-2*back)*weight)
    }
    if(z<=0)continue
    let relief=fullness*falloff(Math.abs(x)-.228,.108)*falloff(y+.178,.084)
    if(contour==='oval'){
      // A short plane below the eye line. Leave the mouth entirely to the portrait.
      const offset=y+eyeY+.068
      relief+=noseDepth*falloff(x,.066)*falloff(offset,offset>0?.02:.036)
    }
    p.setZ(i,z+relief*Math.min(1,z/.28))
  }
  geometry.computeVertexNormals()
}
