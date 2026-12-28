import {defineCharacter} from '../../model.js'
import {dragonHead} from '../../head.js'
import {hair} from './hair.js'
import {outfit} from './outfit.js'
import {props} from './props.js'
import {reach} from '../acaxia/reach.js'

const cast=[
  ['youngyoung','영영','tea','host','차분하게 소개하기','#fada81',.98,
    [0x895649,0x452329,0xcb9181,0xffbb43,0x533134],['#bc6030','#773028','#ffcf70',.91,-.1]],
  ['kaya','카야','scope','spear','창 자랑하기','#679aff',.92,
    [0x302f50,0x111328,0x737397,0x638de3,0x25243d],['#539af6','#283f83','#97f1ff',.82,-.21]],
  ['ziyu','지유','bamboo','cheer','지유 세리머니','#74cd53',1.08,
    [0x392c30,0x160f1a,0x855f59,0xa4ce42,0x2d252c],['#99c829','#43520b','#f0fc70',.98,-.16]],
  ['chaerin','채린','dance','fan','꽃부채 인사','#fea5bf',1.05,
    [0xffddac,0xd38176,0xfff5da,0xff839d,0xfffaf3],['#e95887','#922556','#ffb5cb',1.1,-.07]]
]
export const lymslt=cast.map(([id,name,home,action,verb,color,pace,colors,eyes],order)=>{
  const [base,shade,light,trim,cloth]=colors
  const [iris,irisMid,irisLight,eyeHeight,eyeAngle]=eyes
  const host=order===0,blue=order===1,green=order===2,pink=order===3
  function gesture(p,strength){
    const w=p.special=strength(action)
    p.sideStep=p.wink=p.soft=p.pout=0
    p.tilt+=w*[.05,-.082,.129,.17][order]
    if(host)p.soft=w
    if(blue){p.smile=Math.max(p.smile,.75+.25*w);p.brow-=.09*w}
    if(green){p.spread=.036*w;p.smile+=.73*w;p.nod-=.064*w}
    if(pink){p.smile+=.64*w;p.roll+=.08*w}
  }
  function outingPose(p,{at,weight:w,age,social}){
    const beat=Math.sin(age*5.5)
    if(at===home||at==='stage'){
      p.special=Math.max(p.special,w*(.73+.25*beat))
      if(pink||at==='stage'){p.roll+=.12*w*beat;p.lift+=.046*w*Math.abs(beat)}
      if(green&&at===home)p.twist+=.21*w*beat
      if(blue&&at===home){p.nod-=.19*w;p.look=.5*w}
      if(host&&at===home)p.nod+=.11*w
    }
  }
  function poseArms(part,p,t){
    const s=part.sign,w=p.special,beat=p.flourish
    if(green&&s<0){
      // Swing past the scabbard, keeping the relaxed hand forward of its guard.
      part.arm.rotation.z-=.38
      part.elbow.rotation.x-=.43
    }
    if(!w)return
    if(host&&s<0){
      reach(part,w,-.25-.251*beat,.935+.185*beat,.19+.09*beat,-1,-1,.2,-1,.27,.08)
      part.fingers.rotation.x*=1-w*beat
    }else if(blue&&s>0){
      reach(part,w,.228+.072*beat,.906+.256*beat,.175+.124*beat,1,-.44,-.24,-1,.2,.2)
    }else if(green&&s>0){
      reach(part,w,.328+.066*beat,1.14+.112*beat,.299+.095*beat,1,-1,0,0,.2,1)
      part.fingers.rotation.x+=(1.47-part.fingers.rotation.x)*w
    }else if(pink&&s<0){
      reach(part,w,-.392-.119*beat,.956+.129*beat,.326,-1,-1,0,-1,-.32,1)
      part.fingers.rotation.x*=1-w
    }
  }
  const d=defineCharacter({id,name,fit:{fittedSleeves:true,gripSide:host||pink?1:-1,grounded:pink,heads:2.4,crown:.58,neckExtension:.012},
    face:{...dragonHead,hairWidth:.456,eyeGap:.164,eyeY:.085,eyeHeight,eyeAngle,iris,irisMid,irisLight,
      mouthY:.222,mouthWidth:green?1.13:.93,blushOpacity:.77,fang:green,paintedShade:true,
      browColor:pink?'#a96558':'#4c2c3b',fringeShade:'#99445136',skinLight:'#fff7ef',skinMid:'#ffe1cf'},
    palette:{skin:0xffdaba,glove:blue?0x282337:0xffdaba,hair:base,shade,light,trim,cloth},
    parts:{hair:hair(id),outfit:outfit(id),props:props(id)},
    motion:{pace,intro:action,reactions:[action,'wave','laugh','surprise'],gesture,outingPose,poseArms},
    routine:{home,yaw:0,speed:1.13*pace,gait:{length:.32*pace,height:.069,arm:.19,sway:.023},
      choices:{[home]:['stage'],stage:[home]},activities:{[home]:{label:verb,angle:0,duration:7},stage:{label:'공연',duration:10}}}})
  // Reserve the first two beats for the dancer, not the held item.
  const performance=green?{prop:false,finish:.89}:blue||pink?{finish:1.42}:undefined
  d.profile={group:'lymslt',order,color,lead:host,performance,hello:action,reply:action,verb,
    favorites:['stage',home,...[['cafe','chart'],['library','pond'],['piano','camp'],['flowers','sled']][order]]}
  return d
})
