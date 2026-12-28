import {shops} from './shops.js'
import {sanctuary} from './sanctuary.js'
import {garden} from './garden.js'
import {festival} from './festival.js'

// Heights match the four entrances to the existing island.
export function districts(kit){
  const {terrace,pine,land,stone,snow,lamp}=kit
  const islands=[
    [-24,3,1.02,7.05,7.8],[24,-1,.57,7.4,7.2],
    [0,-23.5,.54,10,6.6],[0,15.65,.78,9.7,4.53],
    [-17,-16,1.33,3.45,3.55],[17,-16,1.33,3.45,3.55],
    [-16,13,.71,3.2,3],[16,13,.45,3.2,3]
  ]
  for(const [x,z,y,w,d] of islands){
    terrace(x,y,z,w,d,4.4)
    for(let j=0;j<16;j++){
      const a=j*Math.PI/8,X=x+w*.94*Math.cos(a),Z=z+d*.94*Math.sin(a)
      const h=1.8+.53*Math.sin(j*9+x)
      stone(land,0x494065,X,y-h-.38,Z,1.14,h,1.06)
      stone(land,snow,X,y-.4,Z,.94,.18,.86)
    }
    if(w<4){
      lamp(x,y,z+1.99)
      pine(x===16?x-1.95:x-.13,y,z-(x===16?1.46:2.09),2.9)
      pine(x+(x===16?-1:Math.sign(x))*1.21,y,z-2.18,1.75)
    }
  }
  shops(kit)
  sanctuary(kit)
  garden(kit)
  festival(kit)
}
