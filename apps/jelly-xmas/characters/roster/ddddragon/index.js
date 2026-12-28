import {dragonHead} from '../../head.js'
import {routine,outingPose} from './routine.js'
import {dinosaurPose,dinosaurArms} from './gestures.js'
import {dragonTexture} from './texture.js'
import {hairStyle,dinosaurTail} from './details.js'
import {defineCharacter} from '../../model.js'
import {outfit,shoes,headwear} from './outfit.js'

export const dragon=defineCharacter({
  id:'ddddragon',name:'디디디용',
  palette:{skin:0xffdaba,hair:0xffaf84,leaf:0x558562,gold:0xffb921,cream:0xffe2af},
  face:{...dragonHead,eyeGap:.166,eyeAngle:-.15,fringeShade:'#bc745637',fang:true,ink:'#482536',iris:'#476ec3',irisLight:'#8df2ef',browColor:'#9b5344'},
  parts:{
    hair:(kit,{head,palette})=>hairStyle(kit,head,palette.hair),
    outfit,shoes,headwear,
    tail:(kit,{mount,palette})=>dinosaurTail(kit,mount('tail'),palette)
  },
  textures:[dragonTexture],
  motion:{
    range:.22,reactions:['wave','roar','laugh','surprise'],intro:'roar',idle:['roar','laugh'],
    gesture:dinosaurPose,poseArms:dinosaurArms,outingPose
  },
  routine
})
