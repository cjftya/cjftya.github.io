import {smooth,skatePath,slopeHeight,slopePitch,slopeLength,slopeRise} from './winterPaths.js'
import {games} from './winterPairs.js'
import {trainAt} from './rail.js'

// Reactions are original village choreography inspired by the supplied designs.
export const reactions={
  igna:['stars',1,.12,.87,'내 곁에 있으면 춥지 않을 거야.'],
  aurelia:['stars',-1,.08,.84,'저 별빛이 모두에게 닿기를.'],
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
  const {lane=0,duo}=s.activity??{}
  const e={kind,label,t,w,u:t/duration,lane,duo}
  const side=lane?1:-1
  const [x,y,z]=s.position
  if(kind==='station'){
    const train=e.train=trainAt(t,lane)
    const {point,board}=train
    e.label=t<3?'열차에 올라타기':t<41?'별빛 순환 열차로 한 바퀴':'승강장에 내리기'
    // Two small steps over the gap. Feet settle before the carriage moves.
    e.step=Math.sin(Math.PI*board)
    s.amount=.57*e.step
    s.stride+=2*(t<41?board:1-board)
    s.position=[x+(point[0]-x)*board,y+(point[1]+.36-y)*board+.075*e.step,z+(point[2]-z)*board]
    s.yaw+=Math.atan2(Math.sin(train.yaw-s.yaw),Math.cos(train.yaw-s.yaw))*board
    // Turn toward the platform before stepping off, then face the track again.
    const exit=smooth((t-40.5)/.93)*smooth((44-t)/1.08)
    s.yaw+=Math.atan2(Math.sin(-Math.PI/2-s.yaw),Math.cos(-Math.PI/2-s.yaw))*exit
  }else if(kind==='rink'){
    e.originX=x
    e.originZ=z
    s.position=[x,y,z]
    const a=skatePath(t,lane,duo,x,z,s.position)
    s.yaw+=a
    e.lean=.18*Math.sin(a*2)
  }else if(kind==='slope'){
    const rival=duo?(duo.first===lane?1:-1):0
    const phase=smooth((t-1.9)/3.4)
    const lead=.055*rival*Math.sin(phase*2*Math.PI)*Math.sin(phase*Math.PI)**2
    const down=smooth((t-1.9)/(3.4+.19*rival))+lead
    const back=smooth((t-6.3)/4.1),u=down-back
    e.label=t<1.9?'썰매에 올라타기':t<6.3?'눈언덕 내려오기':'썰매 끌고 올라가기'
    e.pitch=slopePitch(u)
    e.sit=smooth((t-.5)/1.2)*smooth((6.35-t)/.9)
    s.position=[x,y+slopeHeight(u)-slopeRise+.23*e.sit,z+slopeLength*u]
    s.yaw+=Math.PI*smooth((t-5.45)/.85)*smooth((11-t)/.6)
    s.amount=.69*smooth((t-6.3)/.5)*smooth((10.4-t)/.5)
    s.stride+=back*12
  }else if(kind==='workshop'){
    // turn from the workbench to the other guest
    if(duo)s.yaw+=side*Math.PI/2*smooth((t-4.8)/1.15)*smooth((10-t)/.87)
    e.label=t<3.3?'선물 상자 접기':t<6.6?'금빛 리본 묶기':'완성한 선물 보여 주기'
  }else if(kind==='camping'){
    e.label=t<6?'불 위에 마시멜로 굽기':'노릇해진 마시멜로 맛보기'
  }
  if(duo){
    const [name]=games[kind],lead=lane===duo.first
    const lines=duo.lines??games[kind].slice(1).map(line=>Array.isArray(line)?line[1]:line)
    e.label=duo.names[1-lane]+' · '+name
    const cue=t-(kind==='workshop'?4.7:kind==='station'?3:0)
    if(lead?cue>.28&&cue<1.64:cue>1.7&&cue<3.18)e.line=lines[lead?0:1]
    if(kind==='slope'&&t>5.45&&t<6.8)e.line=lines[lead?2:3]??'도착!'
    e.glance=-side*(duo.close?.48:.3)*smooth(t/.55)*smooth((2.3-t)/.6)
  }
  return e
}
export function directWinter(people,event){
  let i=0
  for(const p of people){
    const s=p.state,delay=p.design.profile?.lead?0:.21+(i++%5)*.23
    if(s.at==='station'&&!s.activity?.departed){
      if(!s.activity?.cancelled)p.label='승강장에서 열차 기다리기'
      continue
    }
    if(s.hold){p.label='같이 놀 친구 기다리기';continue}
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
