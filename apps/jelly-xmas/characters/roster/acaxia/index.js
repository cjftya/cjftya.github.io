import {dragonHead} from '../../head.js'
import {acaxiaEye} from './eyes.js'
import {defineCharacter} from '../../model.js'
import {hair} from './hair.js'
import {outfit,shoes,features} from './outfit.js'
import {movement} from './motion.js'

// Same order as the costume sheet. Base, light and shaded colours are separate
// so the same strand shader works on scarlet and on pale, translucent blues.
const members=[
  ['popo','포포포포','fountain','splash','물장구치기','point','장난스러운 손짓',1.11,
   [0xaddfff,0x4066cc,0xd6f7ff,0xbe68ff,0x6094eb],
   {eyeGap:.166,mouthY:.228,
    eyeY:.08,eyeHeight:1.13,eyeAngle:-.14,iris:'#259bfa',irisMid:'#3952b2',irisLight:'#93fff1',fang:true,browColor:'#5387bf'}],
  ['hasiyo','하시요','chart','choose','작전 지도 짚기','scratch','멋쩍게 머리 긁기',1.02,
   [0xe4ddff,0x785e98,0xfffcff,0xa58acb,0xffb533],
   {eyeGap:.166,mouthY:.224,
    eyeHeight:1.035,eyeWidth:1.055,eyeAngle:.062,eyeY:.08,mouthWidth:.89,cheek:"#ff84969e",iris:'#e38726',irisMid:'#7a3e23',irisLight:'#fff775',fang:true,browColor:'#857196'}],
  ['mone','비올레타 모네','spa','warm','향기로운 거품 띄우기','bloom','두 손 모아 꽃인사',.91,
   [0xf4b3fa,0x9038b7,0xffedff,0xbf54cc,0xf18fca],
   {eyeGap:.166,mouthY:.231,
    eyeY:.081,eyeWidth:1.055,mouthWidth:.96,cheek:"#ff87aaa9",eyeHeight:1.09,eyeAngle:-.042,iris:'#bc58ea',irisMid:'#7441bb',irisLight:'#ff99df',browColor:'#a361ae'}],
  ['rose','블레어 로즈','library','read','마법책 읽기','salon','아가씨의 초대',1,
   [0xec263f,0x670e2f,0xff7972,0xac0d31,0xbd132b],
   {hairWidth:.452,eyeGap:.166,mouthY:.215,
    eyeY:.073,eyeHeight:1.11,eyeAngle:-.085,iris:'#ee353f',irisMid:'#822537',irisLight:'#ffae69',browColor:'#98263b',mouthWidth:.93}],
  ['siho','류시호','chapel','wish','두 손 모아 기도','bless','수줍게 축복하기',.94,
   [0xffdfb0,0xb66a43,0xfff5d9,0xffedc5,0xf2bd61],
   {eyeGap:.164,mouthY:.224,
    eyeY:.079,eyeHeight:1.19,eyeAngle:.053,iris:'#398bf4',irisMid:'#234793',irisLight:'#a1faff',browColor:'#b97c52',mouthWidth:1.05}]
]
export const acaxia=members.map(([id,name,home,mode,label,action,verb,pace,[c,shade,light,end,trim],face],i)=>{
  const palette={skin:0xffdaba,hair:c,shade,light,end,trim}
  if(id==='rose')palette.glove=0xfff4ee
  const design=defineCharacter({id,name,palette,fit:{heads:2.4,crown:.58,neckExtension:.012},
    face:{style:id,paintEye:acaxiaEye,blushOpacity:.72,...dragonHead,hairWidth:.46,paintedShade:true,skinLight:'#fff8ee',skinMid:'#ffe2dc',skinShade:'#d5838a',ink:'#412033',fringeShade:'#9f485443',...face},
    parts:{hair:hair(id),outfit:outfit(id),shoes:shoes(id),props:features(id)},
    ...movement(id,home,mode,label,action,verb,pace)})
  design.profile={group:'acaxia',color:['#80dbff','#ffbd42','#f7a4f1','#ff526c','#ffe0a1'][i],
    hello:action,reply:action,verb,lead:id==='hasiyo',order:i,
    favorites:[home,'stage',['pond','library','flowers','piano','chart'][i],'tea']}
  if(id==='popo')design.profile.performance={finish:1.49}
  if(id==='rose')design.profile.performance={finish:.86}
  return design
})
