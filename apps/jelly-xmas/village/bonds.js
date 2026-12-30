import {dialogue} from './address.js'
import {games,winterInterest} from './winterPairs.js'
import {socialDrive} from './temperament.js'
import {stops} from './routes.js'
import {route} from './navigation.js'

const places=new Map(stops.map(s=>[s.id,s]))
const memories={
  winter:['겨울 놀이',['우리 같이 놀던 날 기억나?','우리 같이 놀던 날 기억나요?'],['응! 다음엔 내가 먼저 갈게.','네! 다음엔 제가 먼저 갈게요.']],
  circle:['함께한 모임',['다 같이 했던 동작 기억나?','다 같이 했던 동작 기억나요?'],['응, 이번엔 둘이 맞춰 볼까?','네, 이번엔 둘이 맞춰 볼까요?']],
  relay:['서로 배운 포즈',['저번에 배운 포즈 기억나?','저번에 배운 포즈 기억나요?'],['응, 거울 보고 연습했어!','네, 거울 보고 연습했어요!']],
  outing:['둘이 다녀온 나들이',['우리 같이 갔던 곳 기억나?','우리 같이 갔던 곳 기억나요?'],['응! 다음엔 내가 길을 안내할게.','네! 다음엔 제가 길을 안내할게요.']],
  photo:['단체 사진',['우리 사진 봤어?','우리 사진 보셨어요?'],['응, 다들 활짝 웃더라!','네, 다들 활짝 웃더라고요!']],
  greet:['첫인사',['처음 만났던 날 기억나?','처음 만났던 날 기억나요?'],['응, 먼저 인사해 줬잖아!','네, 먼저 인사해 주셨잖아요!']],
  chat:['이야기',['우리 어디까지 얘기했더라?','우리 어디까지 얘기했죠?'],['다음에 같이 갈 곳!','다음에 같이 갈 곳이요!']],
  prank:['눈밭 장난',['이번에도 속을 줄 알았지?','이번에도 속을 줄 아셨죠?'],['아직 시작도 안 했는데!','아직 시작도 안 했는데요!']],
  duet:['둘이 춘 춤',['지난번에 춘 춤 기억나?','지난번에 춘 춤 기억나요?'],['그럼! 이번엔 내가 먼저 할게.','그럼요! 이번엔 제가 먼저 할게요.']],
  walk:['함께한 산책',['우리 걷던 길 또 갈까?','우리 걷던 길 또 갈까요?'],['좋아, 이번엔 멀리 가 보자!','좋아요, 이번엔 멀리 가 봐요!']]
}
function history(m){
  if(!m)return []
  const past=Array.isArray(m.past)?m.past.filter(e=>e&&Object.hasOwn(memories,e.mode)&&
    Number.isSafeInteger(e.order)&&e.order>0&&e.order<m.order).slice(0,2):[]
  return [{mode:m.mode,place:m.place,order:m.order},...past]
}
const key='jellyxmas.bonds.v1'
const pair=(a,b)=>[a.id,b.id].sort().join('/')
const group=p=>p.design.profile?.group??'honeyz'
const clamp=x=>Math.max(0,Math.min(1,x))
const playful=new Set(['ddddragon','popo','ziyu','chaerin','churros'])
const gentle=new Set(['aya','mone','siho','youngyoung'])
const routes=new Map()
function length(from,to){
  const k=from+'/'+to
  if(!routes.has(k))routes.set(k,route(from,to).length)
  return routes.get(k)
}
export function createBonds(people,seats,storage){
  const links=new Map()
  let serial=0
  try{
    for(const [id,m] of JSON.parse(storage?.getItem(key)??'[]')){
      if(typeof id!=='string'||!Object.hasOwn(memories,m?.mode)||!Number.isSafeInteger(m.count)||m.count<1||
        !Number.isSafeInteger(m.order)||m.order<1||!(m.score>0&&m.score<=100)||!Number.isInteger(m.score))continue
      links.set(id,{...m,last:-100})
      serial=Math.max(serial,m.order)
    }
  }catch{}
  const get=(a,b)=>links.get(pair(a,b))
  function remember(a,b,mode,now,save=true){
    const old=get(a,b)
    const place=a.base.at===b.base.at?a.base.at:null
    const gain={winter:16,circle:7,relay:18,outing:17,photo:6,walk:12,greet:10,prank:16,chat:14,duet:18}[mode]
    links.set(pair(a,b),{score:Math.min(100,(old?.score??0)+gain),count:(old?.count??0)+1,
      mode,place,last:now,order:++serial,past:history(old).slice(0,2)})
    if(mode!=='photo')a.lastCompany=b.lastCompany=now
    for(const p of [a,b])p.cheerUntil=now+(playful.has(p.id)?48:34)
    if(save)persist()
  }
  function groupMemory(cast,now,mode='circle'){
    for(let i=0;i<cast.length;i++)for(let j=i+1;j<cast.length;j++)
      remember(cast[i],cast[j],mode,now,false)
    persist()
  }
  function persist(){
    try{storage?.setItem(key,JSON.stringify([...links]))}catch{}
  }
  function mood(p,now){
    const energy=1-(p.plan.fatigue??0)
    const joy=clamp(((p.cheerUntil??0)-now)/18)
    const tired=clamp((.37-energy)*4)
    return {energy,joy,tired,label:tired>.5?'쉬고 싶어요':joy>.55?'신나요':energy>.72?'가뿐해요':'편안해요'}
  }
  function recall(a,b,now){
    const m=get(a,b)
    if(!m)return
    const lines=recallLines(a,b,now,m)
    if(lines)return {mode:'chat',lines:dialogue(a.id,b.id,lines,m.count)}
  }
  function recallLines(a,b,now,m){
    if(mood(a,now).tired>.5||mood(b,now).tired>.5)
      return [['조금 쉬었다 갈까?','조금 쉬었다 갈까요?'],['응, 잠깐 숨 좀 돌리자.','네, 잠깐 숨 좀 돌려요.']]
    if(m.mode==='winter'&&games[m.place])return [[games[m.place][0]+' 또 할까?',games[m.place][0]+' 또 할까요?'],['좋아, 이번에는 내가 먼저!','좋아요, 이번엔 제가 먼저!']]
    const trip=history(m).find(e=>e.mode==='outing'&&places.has(e.place))
    if(trip&&m.count%2)return [[places.get(trip.place).name+'에 또 갈까?',places.get(trip.place).name+'에 또 갈까요?'],['좋아! 이번엔 내가 앞장설게.','좋아요! 이번엔 제가 앞장설게요.']]
    if(m.score>=55&&m.count%2===0)
      return [
        ['어딜 가도 딱 알아보겠어!','어딜 가도 딱 알아보겠어요!'],
        ['또 내 발자국 따라왔지?','또 제 발자국 따라오셨죠?'],
        ['들켰다! 같이 가자.','들켰네요! 같이 가요.']]
    if(m.mode==='photo')return memories.photo.slice(1)
    if(m.count%2&&(!playful.has(a.id)||m.score>=30))
      return memories[m.mode].slice(1)
  }
  function release(p){
    if(!p.date)return
    const other=p.date.peer
    p.date=other.date=null
  }
  // Only invite someone with an existing destination. The original traveller
  // keeps their booking, and the visitor must claim a real second seat.
  function suggest(p,from,now){
    if(p.invited||p.date||now<(p.nextVisit??0)||now<20)return
    const {joy,tired}=mood(p,now)
    const drive=socialDrive(p,now)
    if(tired>.6)return
    let best
    for(const q of people){
      const to=q.base.target
      if(q===p||q.invited||q.meeting||q.walk||q.date||q.base.waiting||to===from||to==='stage'||
        seats.occupancy(to)>=places.get(to).slots.length)continue
      const m=get(p,q)
      if(m&&now-m.last<36)continue
      const cross=group(p)!==group(q)
      if(!m&&!cross)continue
      const eta=length(from,to)/(p.design.routine.speed??1.14)
      const remaining=q.plan.eta
      if(games[to]&&(!q.base.moving||Math.abs(eta-remaining)>5))continue
      if(eta>26||Math.abs(eta-remaining)>10||Math.max(p.ready,q.ready)>now+Math.max(eta,remaining)+3)continue
      // Occasionally seek a new friend outside the group even after bonding.
      const explore=now>225&&!m&&cross&&Math.floor(now/75)%3===1
      const bonus=explore?29:m?.score>=55?12:0
      const shared=p.design.profile.favorites.filter(id=>q.design.profile.favorites.includes(id)).length
      const preference=m?Math.min(8,shared*2+Math.log2(m.count+1)):0
      const score=winterInterest(p,to)+winterInterest(q,to)+drive*8+preference+bonus+(m?25+m.score*.55:14)+(cross?8:0)+joy*8+
        (p.design.profile.favorites.includes(to)?9:0)-Math.abs(eta-remaining)-tired*12
      if(score>(gentle.has(p.id)?17:10)&&(!best||score>best.score))best={to,peer:q,score}
    }
    return best
  }
  function book(p,q,now){
    const until=now+42
    p.date={peer:q,until}
    q.date={peer:p,until}
    p.nextVisit=q.nextVisit=now+(playful.has(p.id)?64:92)
    p.near.delete(q);q.near.delete(p)
  }
  function outing(a,b,now){
    if(!a.base.at||a.base.at!==b.base.at||a.base.at==='stage'||now<25||
      [a,b].some(p=>p.invited||p.base.waiting||now<(p.nextOuting??0)))return
    const m=get(a,b)
    if(!m||m.score<20)return
    const recent=history(m)
    const tired=Math.max(mood(a,now).tired,mood(b,now).tired)
    const options=[]
    for(const {id,name,slots} of stops){
      if(id===a.base.at||id==='stage'||seats.occupancy(id)+2>slots.length)continue
      const d=length(a.base.at,id)
      if(d>(games[id]?30:17)||d<2)continue
      const quiet=['workshop','snowGarden','tea','camp','spa','pond','flowers'].includes(id)
      if(tired>.6&&!quiet)continue
      const affinity=[a,b].filter(p=>p.design.profile.favorites.includes(id)).length
      const repeat=recent.some(e=>(e.mode==='outing'||e.mode==='winter')&&e.place===id)
      const winter=games[id]?12+winterInterest(a,id)+winterInterest(b,id)+Math.min(9,m.score/6):0
      options.push({id,name,score:winter+affinity*6+(quiet?tired*13:0)-d-(repeat?15:0)})
    }
    for(const target of options.sort((x,y)=>y.score-x.score)){
      const slots=seats.pairSlots(a.id,b.id,target.id)
      if(!slots)continue
      a.plan.startTrip(target.id,slots[0])
      b.plan.startTrip(target.id,slots[1])
      a.nextOuting=b.nextOuting=now+85
      return target
    }
  }
  function describe(p,now){
    const friends=people.filter(q=>q!==p&&get(p,q)).map(q=>({name:q.design.name,...get(p,q)}))
    const last=friends.sort((a,b)=>b.order-a.order)[0]
    const close=friends.sort((a,b)=>b.score-a.score||b.order-a.order)[0]
    const earlier=friends.flatMap(q=>history(q).map(e=>({...e,name:q.name})))
      .filter(e=>e.order!==last.order).sort((a,b)=>b.order-a.order)
    const previous=earlier.find(e=>e.mode!=='photo')??earlier[0]
    const summary=e=>[e.name,places.get(e.place)?.name,memories[e.mode][0]].filter(Boolean).join(' · ')
    const level=close?.score>=55?'단짝':close?.score>=25?'친한 친구':'알아가는 중'
    const others=friends.slice(1,3).map(q=>q.name+' '+q.score).join(' · ')
    return {...mood(p,now),wish:socialDrive(p,now)>.7?'친구를 만나고 싶어요':p.plan.wish,previous:previous&&summary(previous),count:close?.count,level,others,friend:close?.name,score:close?.score,
      memory:last?summary(last):'아직 함께한 추억이 없어요'}
  }
  return {get,remember,outing,groupMemory,photo:(cast,now)=>groupMemory(cast,now,'photo'),mood,recall,release,suggest,book,describe}
}
