const smooth=x=>{const u=Math.min(1,Math.max(0,x));return u*u*(3-2*u)}

// Leave the arrival, gift wrapping and final sleigh delivery intact.
export function craftAt(s){
  if(!['sled','market'].includes(s.at)||s.moving||s.pause||s.social||s.companion||s.pet||s.waiting||!s.weight)return
  const duration=s.activity?.duration
  if(!(duration>=10))return
  const start=s.activity.moment?4.55:1.9,end=duration*.66
  if(end-start<3||s.age<=start||s.age>=end)return
  const progress=(s.age-start)/(end-start),tree=s.at==='market'
  const blend=smooth(progress*9)*smooth((1-progress)*9)
  const phase=progress<.36?0:progress<.66?1:2
  const label=(tree?['트리 가지 펼치기','색색의 방울 달기','트리 위에 별 올리기']:
    ['눈덩이 굴리기','눈사람 얼굴 만들기','목도리 둘러 주기'])[phase]
  return {progress,blend,tree,label}
}

// Launch and landing times are shared by the rig and the projectile.
export function throwCue(age,role){
  const t=age-role*1.8
  const incoming=age-(1-role)*1.8
  return {t,reach:smooth((t-.22)/.43)*smooth((1.57-t)/.36),
    swing:smooth((t-.68)/.42),duck:smooth((incoming-1.15)/.38)*smooth((2-incoming)/.38),
    flight:Math.min(1,Math.max(0,(t-1.04)/.62))}
}
