import {skirt,hemMotion} from '../../drape.js'
import {detailUV} from '../../surface.js'
import {CanvasTexture,MeshBasicMaterial,Mesh,PlaneGeometry,SRGBColorSpace} from 'three'
import {flower,bow} from './hair.js'
const milk=0xfff8f4,gold=0xffbe52,ink=0x362c3d,rose=0xff82a3,blue=0x4878d3,lavender=0xb17ad9
const sides=[-1,1]
function stripe({cone},parent,y,width,h,c){
  cone(parent,c,0,y,0,width,h,width,32).scale.z=.86
}
export function outfit(kind){
  return (kit,{body,sides:limbs,palette:{skin}})=>{
    const {oval,cone,lock,group,sweep}=kit
    const pink=kind==='churros',gray=kind==='ohwayo',yui=kind==='yui'
    const {cloth,move}=hemMotion(group,body,pink?.46:.55)
    const fabric=pink?0xffdfec:gray?0x504858:milk
    const trim=pink?rose:gray?0xa6a0af:yui?blue:gold
    lock(body,pink?skin:fabric,[[.43,.21,.145],[.555,.197,.154],[.741,.257,.185],[.807,.197,.144],[.848,.118,.113]],24)
    if(pink){
      lock(body,ink,[[.603,.218,.177],[.73,.26,.19],[.825,.15,.153]],24)
      stripe(kit,body,.599,.222,.035,milk)
      stripe(kit,body,.879,.141,.048,ink)
      oval(body,fabric,0,.745,-.156,.321,.148,.189)
      for(const s of sides){
        sweep(body,fabric,[[s*.18,.785,-.227,.104],[s*.288,.786,.015,.084],[s*.216,.763,.165,.061],[0,.741,.19,.042]])
        sweep(body,rose,[[s*.283,.827,.037,.016],[s*.188,.806,.18,.013],[0,.769,.225,.011]])
      }
      stripe(kit,body,.483,.232,.068,fabric)
      for(const s of sides){
        sweep(body,0xffb4c8,[[s*.115,.772,.194,.009],[s*.098,.7,.209,.008],[s*.09,.57,.194,.007]])
        oval(body,gold,s*.09,.558,.194,.012,.022,.012)
        oval(body,rose,s*.052,.851,.146,.027,.028,.019)
      }
      oval(body,gold,0,.843,.17,.027,.029,.014)
      skirt(kit,cloth,.46,.261,.392,0xffe6ef,16,0xffbdcb)
    }else if(gray){
      skirt(kit,cloth,.541,.234,.363,0x9993a7,0)
      skirt(kit,cloth,.566,.283,.391,0x373444,0)
      // One folded shoulder and the pale cross collar frame the dark jacket.
      sweep(body,0x373444,[[.067,.837,.14,.028],[.208,.785,.122,.064],[.327,.715,.081,.078],[.366,.691,.03,0]])
      sweep(body,0xaaa6b8,[[.086,.834,.202,.011],[.217,.767,.191,.016],[.337,.702,.15,.008]])
      oval(body,0xd8cee3,0,.602,.216,.014,.043,.011)
      lock(cloth,0xb5aebd,[[.269,.136,.028,.32],[.418,.105,.031,.246],[.555,.091,.023,.174],[.734,.123,.036,.158],[.821,.074,.021,.144]])
      sweep(cloth,ink,[[0,.271,.349,.006],[0,.45,.266,.007],[0,.585,.196,.007],[0,.757,.202,.008]])
      for(const s of sides){
        sweep(body,0x6e6279,[[s*.183,.808,.047,.016],[s*.207,.752,.089,.042],
          [s*.133,.606,.16,.028],[s*.097,.545,.18,.006]])
        sweep(cloth,0xc5b7cb,[[s*.093,.552,.191,.006],[s*.116,.404,.256,.009],[s*.15,.29,.326,.006]])
        sweep(body,trim,[[s*.16,.873,-.02,.041],[s*.12,.808,.126,.042],[0,.763,.209,.034]])
        for(const y of [.455,.574]){
          const z=y<.5?.267:.216
          oval(cloth,0x413552,s*.124,y,z,.046,.029,.016).rotation.z=s*.41
          oval(cloth,lavender,s*.124,y,z+.012,.034,.02,.014).rotation.z=s*.41
        }
      }
    }else{
      skirt(kit,cloth,.504,.235,.37,yui?milk:0xffcb62,18)
      skirt(kit,cloth,.553,.297,.403,yui?0xc3e4ff:milk,14,trim)

      if(!yui){
        stripe(kit,body,.53,.239,.065,gold)
        for(const s of sides){
          oval(body,0xffd371,s*.102,.542,.195,.139,.046,.036).rotation.z=s*.21
          sweep(body,gold,[[0,.848,-.163,.02],[s*.214,.819,-.033,.04],[s*.167,.811,.149,.039],[0,.716,.252,.022]])
        }
        for(const s of sides){
          sweep(body,lavender,[[0,.718,.253,.023],[s*.06,.641,.242,.041],[s*.075,.542,.222,0]])
          for(let j=0;j<3;j++)oval(body,milk,s*(.135+j*.064),.748-j*.014,.222-j*.035,.067,.063,.049)
        }
      }
      for(const s of sides){
        const edge=group(body,s*.147,.748,.108)
        edge.rotation.z=s*.46
        oval(edge,milk,0,0,0,.185,.098,.116)
        sweep(body,trim,[[s*.248,.81,.028,.021],[s*.126,.776,.183,.019],[0,.691,.22,.016]])
      }
      const ribbon=bow(kit,body,0,.721,.204,.148,yui?blue:lavender)
      if(yui){
        for(const s of sides){
          const flap=group(cloth,s*.218,.492,.282)
          flap.rotation.z=s*.25
          flap.rotation.x=-.34
          oval(flap,s>0?milk:0x8ccaed,0,0,0,.138,.218,.06)
          oval(flap,blue,0,-.177,.046,.126,.017,.014)
          if(s<0){
            for(let j=0;j<6;j++){
              const a=j*Math.PI/3
              oval(flap,milk,.043*Math.sin(a),-.054+.043*Math.cos(a),.061,.012,.032,.006).rotation.z=-a
            }
          }else bow(kit,flap,.024,-.073,.062,.057,blue).rotation.z=-.44
          sweep(body,milk,[[s*.315,.756,.046,.039],[s*.276,.738,.183,.082],[s*.097,.64,.247,.044],[0,.673,.265,.019]])
          sweep(body,blue,[[s*.315,.714,.064,.011],[s*.252,.671,.218,.016],[s*.106,.602,.264,.013],[0,.655,.271,.01]])
        }
        sweep(body,blue,[[.011,.686,.244,.017],[.032,.511,.263,.015],[.061,.321,.356,.014]])
        for(let j=0;j<3;j++)oval(body,milk,.027+.013*j,.551-.079*j,.273+.04*j,.013)
        const pet=group(body,-.398,.799,.284)
        pet.scale.setScalar(1.36)
        oval(pet,milk,0,0,0,.078,.066,.062)
        for(const s of sides){
          cone(pet,milk,s*.048,.054,0,.037,.06,0)
          oval(pet,ink,s*.028,0,.061,.009)
        }
        oval(pet,rose,0,-.018,.064,.009,.006,.005)
        for(const s of sides){
          oval(pet,0xffb1c7,s*.048,-.018,.047,.014,.009,.007)
          oval(pet,milk,s*.041,-.048,.041,.022)
        }
      }
      const sleeves=animateSleeves(kit,limbs,skin,fabric,trim,kind,ribbon)
      return (t,p)=>{move(t,p);sleeves(t,p)}
    }
    animateSleeves(kit,limbs,skin,fabric,trim,kind)
    return move
  }
}
function animateSleeves(kit,limbs,skin,fabric,trim,kind,ribbon){
  const {oval,cone}=kit
  for(const {arm,elbow,sign} of limbs){
    const bare=kind==='ohwayo'&&sign<0
    const c=bare?skin:fabric,w=kind==='ohwayo'?.075:.124
    oval(arm,c,0,-.104,0,w,.161,w)
    const sleeve=kit.lock(elbow,c,[[-.195,.74*w,.74*w],[-.153,1.08*w,1.09*w],[-.113,1.14*w,1.13*w],
      [-.027,1.015*w,w],[.042,.863*w,.85*w],[.074,.22*w,.22*w]],16)
    if(!bare)detailUV(sleeve.geometry,16,true)
    if(kind==='yui'||kind==='churros')cone(elbow,trim,0,-.112,0,w*1.164,.014,w*1.15,18)
    if(bare){
      for(const h of [-.054,-.099])cone(arm,ink,0,h,0,.079,.021,.08,14)
    }else{
      cone(elbow,trim,0,-.176,0,w*.88,.068,w*.96,18)
      if(kind==='churros')cone(elbow,ink,0,-.204,0,.11,.024,.109,16)
    }
    if(kind==='aya'){
      cone(arm,milk,0,-.048,0,.17,.123,.107,16)
      cone(arm,gold,0,-.106,0,.173,.017,.17,16)
    }
  }
  if(ribbon)return (t,p)=>{ribbon.rotation.z=.054*Math.sin(t*3.1)+p.roll*.4-.35*p.swayLag}
}
export function shoes(kind){
  return (kit,{sides:limbs,fit})=>{
    const {oval,cone}=kit
    for(const {sign,leg,knee,foot} of limbs){
      const aya=kind==='aya',pink=kind==='churros',gray=kind==='ohwayo',yui=kind==='yui'
      const c=aya?gold:pink?rose:ink
      const shin=fit.hip-fit.knee-.15
      if(gray||yui){
        cone(knee,yui?milk:ink,0,-shin*.57,0,.085,shin*1.21,.097,20)
        if(yui){
          cone(leg,milk,0,-.17,0,.091,.231,.097,16)
          oval(knee,milk,0,0,0,.098,.104,.099)
          oval(leg,milk,0,-.086,0,.107,.046,.106)
          bow(kit,leg,0,-.101,.102,.061,blue)
        }else{
          oval(knee,0x493b53,0,-.075,0,.104,.077,.105)
          oval(knee,ink,0,-shin,0,.099,.096,.093)
        }
      }
      if(pink&&sign===-1)cone(leg,ink,0,-.141,0,.092,.048,.093,18)
      oval(foot,gray||yui?ink:aya?gold:milk,0,-.307,.037,.137,.054,.177)
      oval(foot,aya?0xffde9a:pink?0xffb5cb:gray?0x403449:milk,0,-.252,.04,.126,.104,.165)
      oval(foot,c,0,-.248,.114,.13,.075,.112)
      if(!gray)cone(foot,c,0,-.167,0,.108,.032,.11,20)
      if(pink){
        oval(foot,rose,0,-.146,.121,.093,.08,.052)
        for(const s of sides)oval(foot,milk,s*.016,-.135,.174,.018,.029,.008).rotation.z=-s*.62
      }
      if(gray){
        cone(knee,0x544859,0,-.026,0,.108,.034,.115,20)
        oval(foot,0x282333,0,-.321,.042,.14,.043,.184)
        oval(foot,0x6c6072,0,-.23,.206,.062,.012,.008)
      }
      if(aya)for(const j of [-1,0,1])flower(kit,foot,j*.075,-.212,.197,.049,j?lavender:0xf0abfb)
      if(pink)for(const y of [-.181,-.212,-.241])oval(foot,milk,0,y,.217,.092,.014,.025)
      if(yui)oval(foot,ink,0,-.178,.104,.117,.02,.032)
    }
  }
}

// Small member-specific enamel medallions. Share the finished texture across instances.
export function brooch(kind){
  let material
  return ({oval},{body} )=>{
    const [color,y,z]={
      aya:['#a66ae6',.535,.236],churros:['#f74282',.755,.236],
      ohwayo:['#655886',.765,.253],yui:['#2e64d7',.704,.255]
    }[kind]
    oval(body,kind==='ohwayo'?0xe7dfee:gold,0,y,z,.062,.058,.023)
    if(typeof document==='undefined')return
    if(!material){
      const sheet=document.createElement('canvas'),size=96
      sheet.width=sheet.height=size
      const ctx=sheet.getContext('2d')
      ctx.fillStyle=color;ctx.fillRect(0,0,size,size)
      ctx.fillStyle='#fffbdc'
      if(kind==='churros')ctx.fill(new Path2D('M48 78C-26 32 37 4 48 34C59 4 122 32 48 78'))
      else{
        const count=kind==='aya'?5:kind==='yui'?6:4
        ctx.translate(48,48)
        for(let j=0;j<count;j++){
          ctx.rotate(Math.PI*2/count)
          ctx.beginPath();ctx.ellipse(0,17,kind==='yui'?3:8,17,0,0,2*Math.PI);ctx.fill()
        }
      }
      const map=new CanvasTexture(sheet)
      map.colorSpace=SRGBColorSpace
      material=new MeshBasicMaterial({map,toneMapped:false})
      const pixels=new Uint32Array(ctx.getImageData(0,0,size,size).data.buffer)
      material.userData.portrait={size,read:()=>pixels}
    }
    const badge=new Mesh(new PlaneGeometry(.068,.066),material)
    badge.position.set(0,y,z+.024);badge.rotation.z=Math.PI*.25
    badge.name=kind+'-brooch'
    body.add(badge)
  }
}
