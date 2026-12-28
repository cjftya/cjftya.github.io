const themes={
  honeyz:['눈꽃 포즈 릴레이','#ffb1cf','내 포즈도 따라 해 봐!'],
  acaxia:['소원의 별 잇기','#c0acff','다음 별은 내가 밝힐게!'],
  lymslt:['설화정 개인 연무','#ffda79','이번엔 내 차례야!']
}
// Alternate left and right of the leader before the finale.
export function soloAt({cast,leader,group},t){
  if(t<3||t>=13)return null
  const span=10/cast.length,turn=Math.floor((t-3)/span)
  const local=t-3-turn*span
  const index=cast.indexOf(leader)+(turn%2?-1:1)*Math.ceil(turn/2)
  const u=Math.min(1,local/.35,(span-local)/.35)
  const [title,color,line]=themes[group]
  return {title,color,line,index,member:cast[index],local,span,weight:u*u*(3-2*u)}
}
// One clock for lights, body, face and props. Profiles may reserve their
// signature for the end of the slot, or use it without drawing the prop.
export function performanceCue(design,solo){
  const {weight=0,local=0,span=0}=solo??{}
  const {finish,release,prop=true}=design.profile?.performance??{}
  const u=finish&&solo?Math.min(1,Math.max(0,(local-span+finish)/.32)):1
  const reveal=u*u*(3-2*u)
  // An early release leaves room for follow-through before the next solo.
  const v=release?Math.min(1,Math.max(0,(local-release)/.36)):0
  return {intro:design.intro,solo:weight,local,signature:weight*reveal*(1-v*v*(3-2*v)),
    accent:finish?weight*(1-reveal):weight,prop}
}

export function showLights({world,ball}){
  const stars=Array.from({length:8},()=>ball(world,'#fff5de',0,0,0,.078))
  // The scene shares materials by colour. Only this effect should change tint.
  const material=stars[0].material.clone()
  for(const star of stars)star.material=material
  return solo=>{
    if(solo)material.color.set(solo.color)
    for(const [i,star] of stars.entries()){
      star.visible=!!solo
      if(!solo)continue
      const [x,y,z]=solo.member.position
      const a=i*Math.PI/4+solo.local*1.6,r=.53+.09*Math.sin(a*3)
      star.position.set(x+r*Math.sin(a),y+.23+solo.local*.68+.15*Math.sin(i*3),z+r*Math.cos(a))
      star.scale.set(.047,.125,.047).multiplyScalar(solo.weight)
      star.rotation.z=Math.sin(a)*.46
    }
  }
}
