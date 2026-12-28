// Original village dialogue. Each exchange has one speaker at a time.
const greetings={
  ddddragon:['크앙! 놀랐지?','깜짝이야! 또 해 봐!'],
  aya:['여기 꽃 냄새 나지 않아?','응, 봄이 온 것 같아.'],
  churros:['오늘도 신나게 가자!','좋아, 준비됐어!'],
  ohwayo:['내가 찾은 길 보여 줄까?','응, 어디로 가면 돼?'],
  yui:['내 볼 좀 봐. 빨개졌어?','응, 눈사람보다 귀여워!'],
  popo:['저기 반짝이는 거 보여?','우와, 눈 위에도 비쳐!'],
  hasiyo:['어라, 이쪽 길 맞나?','맞아, 저 불빛 따라가면 돼.'],
  mone:['오늘 눈꽃 참 예쁘다.','네 장미랑 잘 어울려!'],
  rose:['여기서 만나니 반갑네.','나도! 잠깐 쉬었다 갈까?'],
  siho:['소원은 빌었어?','응, 아직은 비밀이야.'],
  youngyoung:['따뜻한 차 한 잔 어때?','좋아, 손이 꽁꽁 얼었어.'],
  kaya:['오늘 별이 잘 보이네.','저기 북두칠성도 보여!'],
  ziyu:['오늘 컨디션 최고야!','그 기운 좀 나눠 줘!'],
  chaerin:['부채로 눈꽃 날려 줄까?','좋아! 한 번만 더!']
}
const topics={
  ice:['한 입 먹을래?','추운데도 맛있다!'],
  spa:['여기 김 나는 거 봐!','안경이 다 뿌예졌어.'],
  chapel:['어떤 소원 빌었어?','이 마을에 또 눈이 오게 해 달라고!'],
  market:['이 리본 어때?','금색으로 묶어 보자!'],
  chart:['여기가 우리 마을이야?','여기서 보니 작지?'],
  scope:['저 별에 이름 붙이자.','눈송이별 어때?'],
  fountain:['물에 달이 두 개야!','하나는 네가 만든 물결이야.'],
  dance:['발부터 맞춰 볼까?','왼발부터, 하나 둘!'],
  bamboo:['바람 소리 들려?','대나무가 노래하네.'],
  sled:['이 선물 누가 옮기지?','같이 들자. 하나, 둘!'],
  camp:['손 좀 녹이고 갈래?','응, 불 옆이 따뜻해.'],
  cafe:['디저트 하나 나눠 먹자!','딱 반씩이야!'],
  library:['어디까지 읽었어?','결말은 말하면 안 돼!'],
  pond:['얼음 밑에 뭐가 움직여!','작은 물고기다!'],
  piano:['아까 그 곡 들었어?','응, 계속 흥얼거리게 돼.'],
  flowers:['어떤 꽃이 제일 좋아?','오늘은 보라색 꽃!'],
  tea:['향이 정말 좋다.','한 잔 더 따를까?']
}
const chats=[
  ['아까도 여기서 만났지?','우리 자꾸 마주치네!'],
  ['다음엔 어디 갈까?','불빛 따라 한 바퀴 돌자!'],
  ['눈이 더 많이 온다!','발자국이 벌써 사라졌어.']
]
const tricks=[
  ['쉿, 어깨에 눈사람이!','어디? 아, 속았다!'],
  ['뒤에 커다란 발자국 봐!','네 발자국이잖아!'],
  ['눈싸움 준비됐어?','잠깐! 장갑부터 끼고!']
]
export function exchange(a,b,count){
  const place=a.base.at??b.base.at
  if(a.base.at==='stage'&&b.base.at==='stage')
    return {mode:'duet',lines:['준비됐어? 하나, 둘!','같이 맞춰 보자!']}
  const cross=(a.design.profile?.group??'honeyz')!==(b.design.profile?.group??'honeyz')
  if(cross&&(count%4===3||count>0&&place==='dance'))
    return {mode:'relay',lines:['우리 팀 포즈 배워 볼래?','이렇게? 그럼 내 동작도 봐!','좋아, 이번엔 같이!']}
  if(!count)return {mode:'greet',lines:greetings[a.id]??chats[0]}
  const playful=['ddddragon','popo','ziyu','chaerin','churros'].includes(a.id)
  const prank=count%3===(playful?1:2)
  if(prank&&a.id==='hasiyo'&&b.id==='popo')return {mode:'greet',lines:greetings.hasiyo}
  if(prank)return {mode:'prank',lines:tricks[(count+a.id.length)%tricks.length]}
  return {mode:'chat',lines:topics[place]??chats[(count+b.id.length)%chats.length]}
}

export function cue(m,role,age){
  const actor=m.pair[role],peer=m.pair[1-role]
  const turn=age<2.03?0:age>=3.95&&m.lines.length>2?2:1
  const speaker=turn%2
  const speaking=role===speaker&&age>.27&&(age<3.85||turn===2&&age<5.67)
  const profile=actor.design.profile
  let action=role?profile?.reply:profile?.hello
  if(m.mode==='duet'||m.mode==='relay')action=profile?.hello
  if(m.mode==='chat'&&!role)action='wave'
  if(role&&(m.mode==='prank'||(m.mode==='greet'&&peer.design.profile?.hello==='roar')))action='surprise'
  if(!actor.design.reactions.includes(action))action='wave'
  const duration=m.duration??4.3
  const u=Math.min(1,age/.32,Math.max(0,duration-age)/.32)
  const familiar=(m.closeness??0)>=25
  const reply=role&&familiar&&!m.trick&&!(actor.plan?.fatigue>.75)&&['chat','greet'].includes(m.mode)?actor.style?.gesture:null
  return {age,role,turn,duration,reply,close:(m.closeness??0)>=55,activity:m.activity,trick:!!m.trick,blend:u*u*(3-2*u),mode:m.mode,action,speaking,line:speaking?m.lines[turn]:'',
    peerId:peer.id,peer:peer.design.name,other:peer.position,tint:peer.design.profile?.color}
}

// Pace partners share a stretch of path, never a reservation or a route clock.
export function canWalk(a,b){
  return a.base.moving&&b.base.moving&&a.base.amount>.52&&b.base.amount>.52&&
    Math.cos(a.base.yaw-b.base.yaw)>.94
}
export function matchPace(a,b){
  const speed=p=>p.design.routine.speed??1.14
  const v=Math.min(speed(a),speed(b))
  const lead=(b.position[0]-a.position[0])*Math.sin(a.base.yaw)+
    (b.position[2]-a.position[2])*Math.cos(a.base.yaw)
  const trim=Math.min(.22,Math.max(0,Math.abs(lead)-1.54)*.45)
  a.limit=Math.min(a.limit,(v-(lead<0?trim:0))/speed(a))
  b.limit=Math.min(b.limit,(v-(lead>0?trim:0))/speed(b))
}
