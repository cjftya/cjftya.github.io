import {smooth,trainAt} from './rail.js'
import {slopeHeight} from './areas/resort.js'

// Reactions are original village choreography inspired by the supplied designs.
export const reactions={
  ddddragon:['roar',1,.14,1.28,'크앙! 눈을 잡았다!'],
  aya:['wish',-1,.17,.77,'살포시 손에 내려왔어.'],
  churros:['mirror',1,.26,1.12,'다들 이쪽 봐!'],
  ohwayo:['beat',1,.09,1.17,'반짝임에 맞춰 하나 둘!'],
  yui:['mirror',-1,.29,.87,'볼에 닿았어!'],
  popo:['stars',-1,.24,1.32,'저기 봐! 바다처럼 일렁여!'],
  hasiyo:['stars',1,.1,.93,'얘들아, 저쪽이야!'],
  mone:['wish',1,.19,.71,'꽃잎처럼 예쁘다.'],
  rose:['beat',-1,.13,.88,'오늘의 무대는 하늘이네!'],
  siho:['wish',-1,.11,.81,'다 같이 소원 빌어요.'],
  youngyoung:['warm',1,.12,1.03,'손 녹이고 같이 보자!'],
  kaya:['stars',-1,.08,.73,'저 별도 보이지?'],
  ziyu:['beat',1,.21,1.36,'하나 더! 한 번 더!'],
  chaerin:['mirror',1,.23,1.25,'여기, 여기!']
}
const calendar=[
  [3,11,'flurry','첫눈 맞이'],[13,23,'santa','산타의 선물'],
  [56,67,'lights','트리 점등식'],[86,103,'aurora','오로라'],
  [115,129,'fireworks','자정 불꽃놀이']
]
export function holidayAt(time){
  const local=time%240
  for(const [start,end,kind,label] of calendar){
    if(local<start||local>=end)continue
    const age=local-start,left=end-local
    return {kind,label,age,left,w:smooth(age/1.4)*smooth(left/1.4)}
  }
}
export const visits={
  workshop:[10,'리본 묶기'],snowGarden:[9,'눈꽃 기념사진'],station:[44,'순환 열차'],
  slope:[11,'눈썰매 타기'],rink:[14,'스케이트 타기'],springs:[11,'따뜻한 족욕'],camping:[10,'마시멜로 굽기']
}
export function excursion(s){
  const kind=s.at,visit=visits[kind]
  if(!visit||s.pause||s.social||s.waiting||s.pet||s.companion)return
  const [duration,label]=visit,t=s.age
  if(!(t>=0&&t<duration))return
  const w=smooth((t-.4)/.94)*smooth((duration-t)/.85)
  const e={kind,label,t,w,u:t/duration}
  const [x,y,z]=s.position
  if(kind==='station'){
    const train=e.train=trainAt(t)
    const {point,board}=train
    e.label=t<3?'열차에 올라타기':t<41?'별빛 순환 열차로 한 바퀴':'승강장에 내리기'
    s.position=[x+(point[0]-x)*board,y+(point[1]+.36-y)*board+.14*Math.sin(board*Math.PI),z+(point[2]-z)*board]
    s.yaw+=Math.atan2(Math.sin(train.yaw-s.yaw),Math.cos(train.yaw-s.yaw))*board
  }else if(kind==='rink'){
    const u=smooth((t-1)/12),a=u*2*Math.PI,r=1.91*Math.sin(Math.PI*u)
    s.position=[x+r*Math.sin(a),y,z+r*Math.cos(a)]
    s.yaw+=a
    e.lean=.18*Math.sin(a*2)
  }else if(kind==='slope'){
    const down=smooth((t-1.9)/3.4),back=smooth((t-6.3)/4.1),u=down-back
    e.label=t<1.9?'썰매에 올라타기':t<6.3?'눈언덕 내려오기':'썰매 끌고 올라가기'
    e.pitch=Math.atan(1.1*6*u*(1-u)/3.9)
    e.sit=smooth((t-.5)/1.2)*smooth((6.35-t)/.9)
    s.position=[x,y+slopeHeight(u)-1.1+.23*e.sit,z+3.9*u]
    s.yaw+=Math.PI*smooth((t-5.45)/.85)*smooth((11-t)/.6)
    s.amount=.69*smooth((t-6.3)/.5)*smooth((10.4-t)/.5)
    s.stride+=back*12
  }else if(kind==='workshop'){
    e.label=t<3.3?'선물 상자 접기':t<6.6?'금빛 리본 묶기':'완성한 선물 보여 주기'
  }else if(kind==='camping'){
    e.label=t<6?'불 위에 마시멜로 굽기':'노릇해진 마시멜로 맛보기'
  }
  return e
}
export function directWinter(people,event){
  let i=0
  for(const p of people){
    const s=p.state,delay=p.design.profile?.lead?0:.21+(i++%5)*.23
    const trip=excursion(s)
    if(trip){
      s.trip=trip
      p.label=trip.label
      continue
    }
    if(!event||!reactions[p.id]||s.social||s.pet||s.companion||s.pause||s.craft||s.ensemble||s.at==='stage'||s.waiting)continue
    const age=event.age-delay
    if(age<=0)continue
    const w=smooth(age/.85)*smooth(event.left/.9)
    const [gesture,side,tilt,speed,line]=reactions[p.id]
    const text=event.kind==='flurry'&&p.id==='ddddragon'?line:
      event.kind==='santa'?'산타가 선물을 두고 갔어!':p.id==='ddddragon'||p.id==='yui'?'우와, 반짝반짝!':line
    s.fete={age,w,kind:event.kind,gesture,side,tilt,speed,line:age>.7&&age<3.1?text:''}
    // Keep the hands on carried items and preserve the walking cycle.
    p.label=event.label+' · '+(s.moving?'걸으며 구경하기':'함께 구경하기')
  }
}
