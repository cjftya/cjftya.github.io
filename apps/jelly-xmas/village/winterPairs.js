import {dialogue} from './address.js'
// The second bay is real and reserved. A partner never teleports to catch up.
export const games={
  station:['별빛 열차 동행',['같이 한 바퀴 돌자!','같이 한 바퀴 돌아요!'],['우와! 같이 타니까 더 좋다!','같이 타니까 더 재밌어요!']],
  slope:['눈썰매 경주',['셋 하면 출발이야!','셋 하면 출발이에요!'],['이번엔 안 봐준다?','이번엔 안 봐줘요!']],
  rink:['짝 스케이팅',['내가 옆에 있을게. 가 볼까?','제가 옆에 있을게요. 가 볼까요?'],'하나, 둘, 같이!'],
  workshop:['선물 교환',['이건 너한테 줄게.','이거 선물이에요.'],['나도 준비했어!','저도 준비했어요!']],
  snowGarden:['둘이 기념사진',['조금 더 가까이!','조금 더 가까이요!'],'하나, 둘, 찰칵!']
}
const favorites={
  roar:['slope','rink'],mirror:['snowGarden','slope'],beat:['rink','slope'],
  warm:['workshop','station'],wish:['snowGarden','workshop'],stars:['station','rink']
}
export function winterInterest(p,id){
  const i=favorites[p.style?.gesture]?.indexOf(id)??-1
  return i<0?0:i===0?7:4
}
export function preparePairs(people,bonds,now){
  for(const p of people){
    p.hold=false
    const s=p.base,at=s.at
    if(!games[at]||!s.activity)continue
    const pair=s.activity.duo
    if(pair){
      if(!pair.done&&s.age>=s.activity.duration-.32){
        pair.done=true
        const other=people.find(q=>q!==p&&q.base.activity?.duo===pair)
        if(other)bonds.remember(p,other,'winter',now)
      }
      continue
    }
    if(at==='station')continue
    if(s.age>.04||p.invited||p.meeting||p.walk||s.waiting)continue
    const q=people.find(q=>q!==p&&q.base.target===at&&!q.invited&&!q.meeting&&!q.walk)
    if(!q)continue
    if(q.base.moving){
      if(q.plan.eta<=6){
        s.activity.deadline??=now+6
        p.hold=now<s.activity.deadline
      }
      continue
    }
    if(q.base.at!==at||q.base.waiting||q.base.age>.04||q.base.activity.duo)continue
    startDuo(p,q,bonds)
  }
}

export function startDuo(p,q,bonds){
  const players=p.base.activity.lane===0?[p,q]:[q,p]
  const memory=bonds?.get(p,q)
  const duo={ids:players.map(m=>m.id),names:players.map(m=>m.design.name),first:(memory?.count??0)%2,close:memory?.score>=25}
  const lines=games[p.base.at].slice(1)
  if(p.base.at==='slope')lines.push(['아깝다! 한 번 더!','아깝네요! 한 번 더!'],['먼저 도착했어!','먼저 도착했어요!'])
  duo.lines=dialogue(duo.ids[duo.first],duo.ids[1-duo.first],lines,memory?.count)
  for(const member of players){
    bonds?.release(member)
    member.base.activity.duo=duo
    member.hold=false
  }
}
