import {dialogue} from './address.js'
// Original village dialogue. Each exchange has one speaker at a time.
const greetings={
  ddddragon:[['크앙! 놀랐지?','크앙! 놀랐죠?'],['으악! 한 번만 더 해 줘!','깜짝이야! 한 번 더 해 줘요!']],
  aya:[['여기 꽃 냄새 나지 않아?','여기 꽃향기 나지 않아요?'],['응, 너 따라 봄이 왔나 봐!','같이 오니까 봄 같아요!']],
  churros:[['찾았다! 나랑 놀자!','찾았다! 같이 놀아요!'],['나도 너 찾고 있었어!','저도 찾고 있었는데!']],
  ohwayo:[['나 비밀길 찾았어. 같이 갈래?','비밀길 찾았는데 같이 갈래요?'],['응, 우리 둘만 아는 거다?','좋아요, 우리 둘만의 비밀!']],
  yui:[['내 볼 좀 봐. 빨개졌어?','제 볼 좀 봐요. 빨개졌어요?'],['응, 눈사람보다 귀여워!','네, 눈사람보다 귀여워요!']],
  popo:[['이리 와 봐! 저기 반짝여!','같이 봐요! 저기 반짝여요!'],['우와, 눈 위에도 비쳐!','우와, 눈 위에도 비쳐요!']],
  hasiyo:[['어라, 이쪽 길 맞나?','어라, 이쪽 길 맞아요?'],['몰라도 돼! 같이 헤매자!','우리 같이 헤매면 되죠!']],
  mone:[['오늘 눈꽃 참 예쁘다.','오늘 눈꽃 참 예쁘죠?'],['네 장미랑 잘 어울려!','장미랑 잘 어울려요!']],
  rose:[['마침 너랑 걷고 싶었어!','마침 같이 걷고 싶었어요!'],['나도! 팔짱 끼고 갈까?','저도요! 팔짱 낄까요?']],
  siho:[['소원은 빌었어?','우리 소원 하나씩 빌까요?'],['응, 아직은 비밀이야.','같은 소원이면 좋겠다!']],
  youngyoung:[['손 차갑지? 따뜻한 차 마시자.','손 시리죠? 따뜻한 차 어때요?'],['좋아, 손이 꽁꽁 얼었어.','좋아요, 손이 꽁꽁 얼었어요.']],
  kaya:[['저 별 보니까 네 생각났어.','저 별 꼭 같이 보고 싶었어요.'],['그럼 옆에 건 네 별이야!','옆에 별은 제 거 해도 돼요?']],
  ziyu:[['오늘 컨디션 최고야!','오늘 컨디션 최고예요!'],['그 기운 좀 나눠 줘!','저도 옆에 있으니까 신나요!']],
  chaerin:[['부채로 눈꽃 날려 줄까?','눈꽃 날려 볼까요? 후~!'],['좋아! 한 번만 더!','좋아요! 한 번만 더!']]
}
const topics={
  ice:[['한 입 먹을래?','우리 한 입씩 먹을까요?'],['추운데도 맛있다!','추운데도 맛있네요!']],
  spa:[['여기 김 나는 거 봐!','여기 김 나는 것 좀 봐요!'],['어? 너 어디 갔어?','어라? 바로 옆인데 안 보여요!']],
  chapel:[['어떤 소원 빌었어?','어떤 소원 비셨어요?'],['내년에도 너랑 여기 오게 해 달라고!','내년에도 같이 오게 해 달라고요!']],
  market:[['이 리본 어때?','이 리본 어때요?'],['금색으로 묶어 보자!','금색으로 묶어 봐요!']],
  chart:[['여기가 우리 마을이야?','여기가 우리 마을이에요?'],['여기서 보니 작지?','여기서 보니 작죠?']],
  scope:[['저 별에 이름 붙이자.','저 별에 이름 붙여 봐요.'],['눈송이별 어때?','눈송이별 어때요?']],
  fountain:[['물에 달이 두 개야!','물에 달이 두 개예요!'],['하나는 네가 만든 물결이야.','하나는 물결에 비친 달이에요.']],
  dance:[['발부터 맞춰 볼까?','발부터 맞춰 볼까요?'],'왼발부터, 하나 둘!'],
  bamboo:[['바람 소리 들려?','바람 소리 들려요?'],['대나무가 노래하네.','대나무가 노래하네요.']],
  sled:[['이 선물 누가 옮기지?','이 선물 누가 옮길까요?'],['같이 들자. 하나, 둘!','같이 들어요. 하나, 둘!']],
  camp:[['손 좀 녹이고 갈래?','여기 제 옆에 자리 있어요!'],['응, 불 옆이 따뜻해.','딱 제 자리네요!']],
  cafe:[['디저트 하나 나눠 먹자!','디저트 하나 나눠 먹어요!'],['큰 쪽은 네 거야!','딸기는 양보할게요!']],
  library:[['어디까지 읽었어?','어디까지 읽으셨어요?'],['결말은 말하면 안 돼!','결말은 비밀이에요!']],
  pond:[['얼음 밑에 뭐가 움직여!','얼음 밑에 뭐가 움직여요!'],['작은 물고기다!','작은 물고기네요!']],
  piano:[['아까 그 곡 들었어?','아까 그 곡 들으셨어요?'],['응, 계속 흥얼거리게 돼.','네, 계속 흥얼거리게 돼요.']],
  flowers:[['어떤 꽃이 제일 좋아?','어떤 꽃을 제일 좋아하세요?'],['오늘은 보라색 꽃!','오늘은 보라색 꽃이요!']],
  tea:[['향이 정말 좋다.','향이 정말 좋아요.'],['한 잔 더 따를까?','한 잔 더 따라 드릴까요?']]
}
const chats=[
  [['아까도 여기서 만났지?','아까도 여기서 만났죠?'],['이쯤 되면 그냥 같이 다니자!','이쯤 되면 같이 다녀요!']],
  [['다음엔 어디 갈까?','다음엔 어디 갈까요?'],['불빛 따라 한 바퀴 돌자!','불빛 따라 한 바퀴 돌아요!']],
  [['눈이 더 많이 온다!','눈이 더 많이 와요!'],['발자국이 벌써 사라졌어.','발자국이 벌써 사라졌어요.']]
]
const tricks=[
  ['쉿, 어깨에 눈사람이!',['어디? 아, 속았다!','어디요? 아, 속았어요!']],
  [['뒤에 커다란 발자국 봐!','뒤에 큰 발자국 좀 봐요!'],['네 발자국이잖아!','딱 그 신발 모양인데요?']],
  [['눈싸움 준비됐어?','우리 눈싸움 한 판 어때요?'],['잠깐! 장갑부터 끼고!','잠깐만요! 장갑부터 끼고요!']]
]
export function exchange(a,b,count=0){
  const {mode,lines}=script(a,b,count)
  return {mode,lines:dialogue(a.id,b.id,lines,count)}
}
function script(a,b,count){
  const place=a.base.at??b.base.at
  if(a.base.at==='stage'&&b.base.at==='stage')
    return {mode:'duet',lines:[['준비됐어? 하나, 둘!','눈 맞추고 하나, 둘!'],['같이 맞춰 보자!','같이 맞춰 봐요!']]}
  const cross=(a.design.profile?.group??'honeyz')!==(b.design.profile?.group??'honeyz')
  if(cross&&(count%4===3||count>0&&place==='dance'))
    return {mode:'relay',lines:[
      ['우리 팀 포즈 배워 볼래?','우리 팀 포즈 같이 해 봐요!'],
      ['이렇게? 그럼 내 동작도 봐!','이렇게요? 이번엔 제 거요!'],
      ['좋아, 이번엔 같이!','좋아요, 이번엔 같이!']]}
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
