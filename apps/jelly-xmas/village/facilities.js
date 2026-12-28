import {reach} from '../characters/roster/acaxia/reach.js'

// Heights are offsets from the shoulder, in the skeleton's local space.
const tasks={
  tea:[.065,-.14,.345,'찻잔 받기','차 한 모금 마시기','찻잔 내려놓기'],
  cafe:[.133,-.19,.306,'접시 들기','디저트 건네기','접시 정리하기'],
  library:[.113,-.12,.355,'책 펼치기','책장 넘기기','책 덮기'],
  flowers:[.054,-.15,.347,'꽃다발 모으기','꽃향기 맡기','꽃다발 내려놓기'],
  ice:[.131,-.19,.325,'맛 고르기','아이스크림 맛보기','마지막 한 입'],
  market:[.121,-.19,.334,'선물 고르기','리본 살펴보기','선물 포장하기'],
  sled:[.151,-.19,.303,'선물 들어 올리기','선물 옮기기','썰매에 싣기'],
  chart:[.139,-.127,.343,'지도 펼치기','길 찾아보기','지도 접기'],
  scope:[.129,-.125,.336,'별자리 찾기','별빛 살펴보기','망원경 내리기']
}
export const handheld=Object.keys(tasks)
const ease=n=>{const x=Math.max(0,Math.min(1,n));return x*x*(3-2*x)}
export function taskLabel(state){
  const task=tasks[state.at]
  if(!task)return state.activity.label
  return task[state.age<1.6?3:state.age>state.activity.duration-1.15?5:4]
}
export const occupiedHand=design=>design.proportions.gripSide??(design.id==='siho'?1:0)
export function handling(design,state){
  const {at,age,weight:w}=state
  if(!tasks[at]||!w||state.social)return
  const occupied=occupiedHand(design)
  const phase=age/Math.max(1,state.activity?.duration??7)
  const lift=ease((phase-.13)*5)*ease((.92-phase)*5)
  const pulse=.5-.5*Math.cos(age*3.18)
  return {at,w,occupied,lift,pulse,phase,craft:state.craft}
}
export function holdItem(part,{at,w,occupied,lift,pulse,phase,craft}){
  const s=part.sign
  if(s===occupied)return
  const [spread,height,depth]=tasks[at]
  let x=s*(occupied?.178:spread),y=part.arm.position.y+height,z=depth
  if(at==='tea'||at==='ice'||at==='flowers'){
    const drink=lift*(.67+.33*pulse)
    y+=.19*drink
    z+=.06*drink
    if(at==='ice'&&!occupied)x=s*.083+.037*Math.sin(phase*6)
  }else if(at==='scope'){
    y+=.266*lift
    z+=.105*lift
  }else if(at==='cafe'){
    z+=.119*lift;y+=.043*lift
  }else if(at==='sled'){
    y+=.08*pulse-.133*ease((phase-.68)*4)
    z+=.112*ease((phase-.55)*3)
  }else if(at==='market'){
    y+=.107*lift
  }else if(at==='chart'||at==='library'){
    y+=.041*lift+.014*pulse*s
  }
  if(craft){
    const {progress:u,blend,tree}=craft
    const extend=.5-.5*Math.cos(6*Math.PI*u)
    y+=blend*((tree?.245:.22)*u-.245+.04*extend)
    z+=blend*(.07+.04*extend)
    x+=blend*s*.035*extend
  }
  reach(part,w,x,y,z,s,-1,-.37,-s*.7,.23,.65)
  part.fingers.rotation.x+=(.59-part.fingers.rotation.x)*w
}
