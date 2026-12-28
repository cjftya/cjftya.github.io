// Times are relative to the cut between two adjacent solo slots.
// Only the current soloist may use a prop. The partner answers with body motion.
const rise=(x,a,b)=>{
  const t=Math.max(0,Math.min(1,(x-a)/(b-a)))
  return t*t*(3-2*t)
}
const pairs={honeyz:['aya','ohwayo'],lymslt:['chaerin','kaya']}
export function handoff(group,solo,id,alternate=false){
  const pair=pairs[group]
  if(!solo||!pair)return
  const active=solo.member.id
  const [from,to]=pair
  if((active!==from&&active!==to)||(id!==from&&id!==to))return
  const t=active===from?solo.local-solo.span:solo.local
  const outgoing=id===from
  const vocals=group==='honeyz'
  const direction=(outgoing?1:-1)*(vocals?1:-1)
  const focus=rise(t,-solo.span,-solo.span+.47)*(1-rise(t,solo.span-.47,solo.span))
  const glance=rise(t,outgoing?-.65:-.96,-.22)*(1-rise(t,outgoing ? .45 : .06,outgoing?1.2:.61))
  const reply=outgoing?rise(t,.16,.51)*(1-rise(t,.51,.94)):
    rise(t,-.54,-.17)*(1-rise(t,-.17,.2))
  const close=outgoing&&vocals?rise(t,-.39,-.04):0
  return {focus,glance:direction*glance,close,reply,alternate,vocals,outgoing}
}
