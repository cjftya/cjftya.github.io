import {dialogue} from './address.js'
// Original village games. They occupy the existing two-line conversation,
// never book another destination, and make no assumptions about friendships.
const invitations={
  ddddragon:['roar',['아기 공룡 흉내 내 볼래?','아기 공룡 흉내 내 볼까요?'],['크앙! 나도 할 수 있어!','크앙! 저도 할 수 있어요!']],
  aya:['wish',['두 손 모으고 소원 하나씩 빌자.','두 손 모으고 소원 하나씩 빌어요.'],['응, 내 소원은 비밀이야.','네, 제 소원은 비밀이에요.']],
  churros:['mirror',['내 윙크 따라 해 볼래?','제 윙크 따라 해 보실래요?'],'하나, 둘, 지금!'],
  ohwayo:['beat',['내 박자 받아 줘. 하나, 둘!','제 박자 받아 주세요. 하나, 둘!'],'셋, 넷! 이번엔 같이!'],
  yui:['mirror',['볼에 눈 붙은 척해 봐!','볼에 눈 붙은 척해 봐요!'],['여기? 이쪽 볼에도?','여기요? 이쪽 볼에도요?']],
  popo:['roar',['심해 괴물이 나타났다!','심해 괴물이 나타났어요!'],['그럼 난 눈 괴물이다!','그럼 전 눈 괴물이에요!']],
  hasiyo:['stars',['저 반짝이는 거 봤어?','저 반짝이는 거 보셨어요?'],['응, 저쪽에도 하나 더!','네! 저쪽에도 하나 더!']],
  mone:['wish',['꽃이 피듯 손을 펼쳐 봐.','꽃이 피듯 손을 펼쳐 봐요.'],['와, 우리 손에 꽃이 폈어!','와, 우리 손에 꽃이 폈어요!']],
  rose:['beat',['눈 위에 건반이 있다고 생각해 봐.','눈 위에 건반이 있다면 어떨까요?'],['내가 높은 음을 칠게!','제가 높은 음을 칠게요!']],
  siho:['wish',['눈송이를 손에 받아 볼까?','눈송이를 손에 받아 볼까요?'],['살며시 손을 펴면 되지?','살며시 손을 펴면 되죠?']],
  youngyoung:['warm',['손 시리지? 이렇게 녹여 봐.','손 시리시죠? 이렇게 녹여 봐요.'],['이제 좀 따뜻해졌어.','이제 좀 따뜻해졌어요.']],
  kaya:['stars',['저 별 셋을 이어 봐.','저 별 셋을 이어 봐요.'],['찾았다! 작은 삼각형이네.','찾았어요! 작은 삼각형이네요.']],
  ziyu:['beat',['내가 먼저 박자를 줄게!','제가 먼저 박자를 줄게요!'],['좋아! 다음 박자는 내 차례!','좋아요! 다음은 제 차례!']],
  chaerin:['mirror',['고개를 이렇게 기울여 봐!','고개를 이렇게 기울여 봐요!'],['거울처럼 반대로?','거울처럼 반대로요?']]
}
const places={
  camp:['warm',['불 가까이 손을 내밀어 봐.','불 가까이 손을 내밀어 봐요.'],['따뜻하다! 손끝까지 녹았어.','따뜻해요! 손끝까지 녹았어요.']],
  piano:['beat',['양손으로 한 소절씩 어때?','양손으로 한 소절씩 어때요?'],['좋아, 다음은 내가 칠게!','좋아요, 다음은 제가 칠게요!']],
  scope:['stars',['저기 꼬리 긴 별 보여?','저기 꼬리 긴 별 보여요?'],['응! 저쪽으로 날아간다!','네! 저쪽으로 날아가요!']],
  chapel:['wish',['여기서 소원을 빌어 볼까?','여기서 소원을 빌어 볼까요?'],['좋아, 눈을 감고 하나씩!','좋아요, 눈을 감고 하나씩!']],
  dance:['mirror',['내 동작을 거울처럼 따라 해 봐!','제 동작을 거울처럼 따라 해 봐요!'],['이번엔 같이 해 보자!','이번엔 같이 해 봐요!']]
}
const labels={snow:'눈싸움',roar:'괴물 흉내 내기',wish:'손꽃 피우기',beat:'박자 주고받기',
  stars:'함께 별 찾기',mirror:'거울 놀이',warm:'손 녹이기'}

export function pairPlay(a,b,script,previous,count=0){
  if(!['chat','greet'].includes(script.mode)||script.lines.length!==2)return
  if(!a.design.profile||!b.design.profile||!Object.hasOwn(invitations,a.id)||!Object.hasOwn(invitations,b.id))return
  const here=a.base.at
  if(!here||!b.base.at||[a,b].some(p=>p.base.at==='stage'||p.base.moving||p.base.pause||
    p.base.pet||p.base.showcase||p.invited||p.plan.fatigue>.75))return
  const local=here===b.base.at&&places[here]
  const field=['bamboo','scope','sled','fountain','chart'].includes(here)
  const snow=field&&['stars','roar','beat','mirror'].includes(invitations[a.id][0])&&
    ['snow',['눈덩이 간다!','눈덩이 날아가요!'],['이번엔 내 차례야!','이번엔 제 차례예요!']]
  const choice=[local,snow,invitations[a.id]].find(v=>v&&v[0]!==previous)
  if(!choice)return
  const [activity,...lines]=choice
  return {activity,lines:dialogue(a.id,b.id,lines,count),label:labels[activity]}
}
