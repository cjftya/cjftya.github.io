// Fictional village responses. The interval is how long each resident likes
// to spend on their own before seeking company again, in simulation seconds.
const styles={
  ddddragon:['roar',38,'크앙! 이번엔 내 차례!','크앙! 이번엔 제 차례!'],
  aya:['wish',82,'살며시, 이렇게 해 볼까?','살며시, 이렇게 해 볼까요?'],
  churros:['mirror',32,'다 같이 눈 맞춰 봐!','다 같이 눈 맞춰 봐요!'],
  ohwayo:['beat',54,'내 박자도 받아 줘!','제 박자도 받아 주세요!'],
  yui:['mirror',61,'이쪽 볼도 봐 줘!','이쪽 볼도 봐 주세요!'],
  popo:['roar',35,'깜짝 놀랄 준비 됐지?','깜짝 놀랄 준비 됐나요?'],
  hasiyo:['stars',65,'저기 봐, 내가 찾았어!','저기 봐요, 제가 찾았어요!'],
  mone:['wish',90,'꽃잎처럼 펼쳐 볼게.','꽃잎처럼 펼쳐 볼게요.'],
  rose:['beat',69,'따라라, 한 음 더!','따라라, 한 음 더!'],
  siho:['wish',96,'소원 하나씩 빌어 봐.','소원 하나씩 빌어 봐요.'],
  youngyoung:['warm',73,'잠깐 손도 녹이고 가자.','잠깐 손도 녹이고 가요.'],
  kaya:['stars',84,'별이 이어지는 거 보여?','별이 이어지는 거 보여요?'],
  ziyu:['beat',41,'좋아, 한 번 더!','좋아요, 한 번 더!'],
  chaerin:['mirror',46,'나 따라 할 수 있지?','절 따라 해 보실래요?']
}
export function temperament(id){
  const [gesture,interval,line,politeLine]=(styles[id]??['mirror',65,'나도 같이 할래!','저도 같이 할래요!'])
  return {gesture,interval,line,politeLine}
}
export function socialDrive(person,now){
  const {interval}=person.style??temperament(person.id)
  const elapsed=now-(person.lastCompany??0)
  const tired=person.plan.fatigue??0
  if(tired>.75)return -1
  return Math.max(-1,Math.min(1,(elapsed-interval*.56)/(.55*interval)))*(1-tired)
}
