import {defineCharacter} from '../../model.js'
import {hair} from './hair.js'
import {outfit,shoes,brooch} from './wardrobe.js'
import {movement,ayaMovement} from './motion.js'

function member(id,name,palette,face,...activity){
  return defineCharacter({
    id,name,palette:{skin:0xffdaba,...palette},face,
    parts:{hair:hair(id),outfit:outfit(id),shoes:shoes(id)},
    textures:[brooch(id)],...(id==='aya'?ayaMovement:movement(id,...activity))
  })
}
export const aya=member('aya','아야',
  {hair:0xc695ee,shade:0x8d60bc,light:0xd9b6ff},
  {jaw:.162,cheekWidth:.294,temple:.389,browWidth:.432,chinZ:.046,eyeGap:.163,eyeY:.084,fringeShade:'#ad649751',irisMid:'#853da8',ink:'#482346',iris:'#c163e9',irisLight:'#ffceef',browColor:'#955caa',eyeAngle:-.04,eyeHeight:.89,mouthWidth:.86})
export const churros=member('churros','허니츄러스',
  {hair:0xff91b2,shade:0xe66392,light:0xffb9ce},
  {jaw:.19,cheekWidth:.328,temple:.415,browWidth:.449,depth:.458,eyeGap:.166,fringeShade:'#ea688559',irisMid:'#af2a65',ink:'#5c2435',iris:'#ef3187',irisLight:'#ffbcdb',browColor:'#d26282',eyeAngle:-.13,eyeHeight:1.14,mouthWidth:1.19},
  'cafe','츄러스 내밀기','wink',1.07)
export const ohwayo=member('ohwayo','오화요',
  {hair:0xc9c6d1,shade:0x585465,light:0xe4ddea},
  {jaw:.145,cheekWidth:.28,temple:.378,browWidth:.425,chinZ:.052,eyeGap:.157,eyeWidth:1.02,eyeY:.081,fringeShade:'#86567948',irisMid:'#9b2440',ink:'#482436',iris:'#ed3556',irisLight:'#ffb19c',browColor:'#786879',eyeAngle:-.24,eyeHeight:.86,mouthWidth:1.28},
  'piano','건반 두드리기','present',.98)
export const yui=member('yui','담유이',
  {hair:0xa5d8ff,shade:0x699edd,light:0xd3edff},
  {jaw:.199,cheekWidth:.332,temple:.412,browWidth:.446,depth:.459,eyeY:.087,eyeGap:.166,fringeShade:'#8a8ad54a',ink:'#283257',iris:'#2088e7',irisLight:'#96fdff',irisMid:'#354599',browColor:'#5797d2',eyeAngle:-.21,eyeWidth:1.02,mouthWidth:.89},
  'ice','아이스크림 고르기','cheek',1.04)
