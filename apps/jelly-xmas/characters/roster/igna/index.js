import {TorusGeometry} from 'three'
import {defineCharacter} from '../../model.js'
import {aurelia} from '../aurelia/index.js'
import {paintEye} from '../aurelia/eye.js'
import {shapeHand} from '../aurelia/tailoring.js'
import {dressFinish} from '../aurelia/finish.js'
import {motion as base,routine} from '../aurelia/motion.js'
import {horns,dragonTail} from '../dragons/anatomy.js'
import {gown} from './gown.js'

function hair(kit,{skull}){
  const cap=kit.group(skull),back=kit.group(cap),front=kit.group(cap)
  cap.scale.setScalar(1/395)
  back.name='silverWaves'
  front.name='fringeFallback'
  kit.oval(cap,0x75112d,0,40,-42,201,166,184)
  for(const s of [-1,1]){
    kit.oval(cap,0xffc9ae,s*162,-45,49,27,36,21)
    kit.oval(cap,0xdf887c,s*164,-45,65,15,22,9)
    kit.sweep(front,0x98122f,[[0,114,158,5],[s*93,138,160,46],[s*172,32,152,42],[s*188,-82,96,25],[s*134,-155,77,1]])
  }
  kit.sweep(back,0x991635,[[138,166,-90,65],[276,67,-145,98],[211,-123,-125,86],
    [287,-237,-108,75],[211,-387,-97,55],[293,-490,-69,1]])
  return (t,p)=>{
    back.rotation.z=-.08*p.tilt
    back.rotation.y=-.11*p.scan
    back.userData.animateTips?.(t,p)
  }
}
function headwear(kit,rig){
  horns(kit,rig,[[.278,.33,.085,.126],[.313,.485,.136,.143,-.074],
    [.32,.623,.121,.117,-.033],[.32,.728,.092,.088,.101],
    [.32,.795,.058,.062,.232],[.32,.893,.004,.033,.272],[.32,.986,-.05,.002,.219]],0x30071f,0x872044)
  kit.sweep(rig.head,0xffc671,[[.25,.537,.205,.018],[.388,.517,.229,.033],[.489,.434,.193,.029],[.556,.315,.136,.012]])
  const band=kit.mesh(rig.head,new TorusGeometry(.194,.032,10,40),0xffb963,.374,.42,-.151)
  band.rotation.set(.35,.81,-.36)
}
function tail(kit,rig){
  return dragonTail(kit,rig,[[0,0,0,.103],[.115,-.057,-.341,.132],
    [.412,-.134,-.516,.157],[.684,-.268,-.462,.143],[.925,-.445,-.265,.115],
    [.892,-.636,-.16,.087],[.735,-.812,-.088,.057],[.55,-.994,-.04,.008]],
  {base:0x710728,edge:0xf12d53,belly:0xffbb96})
}
const motion={
  ...base,
  gesture(p,strength,t){
    base.gesture(p,strength,t)
    p.tilt*=.72
    p.brow+=.16*p.soft
  },
  poseArms(part,p,t){
    base.poseArms(part,p,t)
    if(part.sign>0)return
    const w=Math.max(0,1-Math.max(p.walk,p.wave,p.signature,p.laugh,p.surprise,p.reach,p.playKeys,p.scoop,p.point))
    const mix=(x,y)=>x+w*(y-x)
    const {arm,elbow,wrist}=part
    arm.rotation.z=mix(arm.rotation.z,-.65)
    arm.rotation.x=mix(arm.rotation.x,-.69)
    elbow.rotation.z=mix(elbow.rotation.z,1.43+.06*p.blessing)
    elbow.rotation.x=mix(elbow.rotation.x,.31)
    wrist.position.y=mix(wrist.position.y,-.257)
    wrist.rotation.z=mix(wrist.rotation.z,.25)
  }
}
const irisStops=[[0,'#29081e'],[.37,'#811232'],[.73,'#ec2756'],[1,'#ffb091']]
export const igna={
  ...defineCharacter({
    id:'igna',name:'이그나',palette:{skin:0xffd3be,stockings:0x512238},
    fit:aurelia.proportions,
    face:{...aurelia.face,paintEye:(c,path,dot,style,h,gaze)=>paintEye(c,path,dot,{irisStops},h,gaze),
      eyeAngle:-.09,browColor:'#8d1230',ink:'#34101b',mouthWidth:.95,blushOpacity:.55},
    shapeHand,parts:{hair,headwear,tail,outfit:gown},textures:[dressFinish],
    motion,routine:{...routine,activities:{stage:{label:'홍염의 인사',angle:0}}}
  }),
  profile:{group:'original',order:1,color:'#ff7690',hello:'blessing',reply:'wave',verb:'홍염의 인사',favorites:['stage','camp','market','slope']}
}
