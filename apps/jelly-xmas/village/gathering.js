import {addressFor} from './address.js'
// These landing areas have continuous floors. Never form a group through a
// building, across a bridge or by moving a resident out of a reserved slot.
const plazas=[['cafe','piano','ice','flowers'],['chart','library','fountain','spa','chapel'],
  ['bamboo','scope','dance'],['dance','tea'],['camp']]
const distance=(a,b)=>Math.hypot(a[0]-b[0],a[2]-b[2])
const slot=1.25
const themes=[
  ['포즈 이어 달리기','다 같이 해 볼까요?','mirror'],
  ['별빛을 따라','마지막은 저 별이에요!','stars'],
  ['눈꽃 박자 놀이','한 박자에 다 같이!','beat']
]
// Pick the orientation once, so a moving arm never rotates the camera.
function openSide(team){
  let yaw=0,best=-Infinity
  for(const a of [0,.32,-.32,.65,-.65,.98,-.98]){
    let clearance=Infinity
    for(let i=1;i<team.length;i++)for(let j=0;j<i;j++){
      const p=team[i].position,q=team[j].position,x=p[0]-q[0],z=p[2]-q[2]
      const across=x*Math.cos(a)-z*Math.sin(a),depth=x*Math.sin(a)+z*Math.cos(a)
      clearance=Math.min(clearance,Math.hypot(across,depth*.52))
    }
    const score=clearance-Math.abs(a)*.12
    if(score>best){best=score;yaw=a}
  }
  return yaw
}
export function gathering(people,now,events,round){
  const free=people.filter(p=>{
    const s=p.base
    return p.design.profile&&s.at&&!s.moving&&!s.amount&&!s.waiting&&!s.pause&&!s.showcase&&
      !p.state?.pet&&!p.invited&&!p.meeting&&!p.walk&&!p.date&&p.ready<=now&&
      !(p.plan.fatigue>.75)&&!events.calledSoon(p,now+9)
  })
  let best=[]
  for(const plaza of plazas){
    const local=free.filter(p=>plaza.includes(p.base.at))
    if(local.length<3)continue
    for(const host of local){
      const team=[host]
      for(const p of local){
        if(team.length===5)break
        if(p!==host&&team.every(q=>Math.abs(p.position[1]-q.position[1])<.4&&
          distance(p.position,q.position)<=5.65&&distance(p.position,q.position)>1.05))team.push(p)
      }
      if(team.length>best.length)best=team
    }
  }
  if(best.length<3)return
  best.sort((a,b)=>Number(!!b.design.profile.lead)-Number(!!a.design.profile.lead)||
    (a.lastCompany??0)-(b.lastCompany??0))
  const center=[0,1,2].map(i=>best.reduce((sum,p)=>sum+p.position[i],0)/best.length)
  const radius=Math.max(...best.map(p=>distance(center,p.position)))
  const [label,finale,gesture]=themes[round%themes.length]
  // A group turn addresses the whole circle, not the next animation target.
  const lines=best.map(p=>best.some(q=>p!==q&&addressFor(p.id,q.id).polite)
    ?p.style.politeLine??p.style.line:p.style.line)
  return {lines,members:best,positions:best.map(p=>p.position),yaw:openSide(best),start:now,mode:'circle',label,center,radius,finale,gesture,duration:.5+slot*best.length+1.9}
}
export function groupCue(m,p,age){
  const {members,center,radius,duration}=m
  const role=members.indexOf(p),local=age-.5-slot*role
  const turn=Math.max(0,Math.floor((age-.5)/slot))
  const end=age-(duration-1.9)
  const speaking=end>=0?role===0&&end<1.5:local>=0&&local<slot-.08
  const focus=members[turn]??members[0]
  const peer=focus===p?members[(role+1)%members.length]:focus
  const u=Math.max(0,Math.min(1,age/.48,(duration-age)/.48))
  return {age,role,positions:m.positions,yaw:m.yaw,duration,local,end,radius,mode:'circle',activity:end<0?p.style.gesture:m.gesture,
    blend:u*u*(3-2*u),other:center,action:'wave',peerId:peer.id,peer:peer.design.name,
    speaking,line:speaking?(end>=0?m.finale:m.lines?.[role]??p.style.line):''}
}
