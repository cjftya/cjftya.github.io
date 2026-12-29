import {weatherScore} from './winter.js'
import {stops} from './routes.js'
import {route} from './navigation.js'

// Game tuning, not claims about the performers. Each pair is an optional
// continuation of a favourite activity, not a mandatory route.
const habits={
  ddddragon:['play','camp','fountain'],
  aya:['rest','flowers','tea'],
  churros:['show','cafe','stage'],
  ohwayo:['study','piano','library'],
  yui:['play','ice','pond'],
  popo:['play','fountain','pond'],
  hasiyo:['study','chart','library'],
  mone:['rest','spa','flowers'],
  rose:['show','library','piano'],
  siho:['study','chapel','chart'],
  youngyoung:['rest','tea','cafe'],
  kaya:['study','scope','library'],
  ziyu:['play','bamboo','camp'],
  chaerin:['show','dance','stage']
}
const kinds={
  rest:['springs','camping','snowGarden','camp','tea','spa','chapel','flowers'],
  study:['chart','scope','library','pond'],
  show:['piano','dance','stage'],
  play:['rink','slope','station','workshop','bamboo','fountain','sled','market','cafe','ice']
}
const leisure={
  sit:'잠깐 앉아 쉬기',nap:'앉아서 꾸벅꾸벅 졸기',scan:'주변 풍경 구경하기',stretch:'두 팔 쭉 펴기'
}
const category=new Map(Object.entries(kinds).flatMap(([key,list])=>list.map(id=>[id,key])))
const reasons={
  springs:'족욕하러',camping:'마시멜로 구우러',rink:'스케이트 타러',slope:'썰매 타러',station:'열차 타러',
  snowGarden:'사진 찍으러',workshop:'선물 만들러',camp:'손 녹이러',tea:'차 마시러',spa:'쉬러',chapel:'소원 빌러',flowers:'꽃 보러',
  chart:'지도 보러',scope:'별 보러',library:'책 읽으러',pond:'얼음 구경하러',
  piano:'피아노 치러',dance:'춤추러',stage:'공연하러',bamboo:'몸 풀러',
  fountain:'물장구치러',sled:'선물 실으러',market:'선물 고르러',cafe:'디저트 나누러',ice:'간식 고르러'
}
export const stageLimit=4
const lengths=new Map()
function distance(a,b){
  const key=a+'/'+b
  if(!lengths.has(key))lengths.set(key,route(a,b).length)
  return lengths.get(key)
}
const clamp=x=>Math.max(0,Math.min(1,x))

export function createMind(id,profile,home,random,start){
  const [interest,trigger,follow]=habits[id]??['play',home,profile.favorites[0]]
  const recent=[home],last=new Map([[home,0]])
  let fatigue=start?.fatigue??.14,boredom=start?.boredom??.2,turn=0,ranking
  // Decide once, independently of frame rate and queue retries.
  function impulse(tired,at,joy,length,climate){
    if(climate&&at!=='stage'&&turn%2){
      if(climate.cold)return {motion:'warm',label:'추위에 손 녹이기',life:true}
      if(climate.period==='밤'&&['camp','spa','tea','chapel'].includes(at))
        return {motion:'nap',label:'잠시 눈 붙이기',life:true}
      if(climate.period==='새벽')return {motion:'stretch',label:'아침 기지개 켜기',life:true}
      if(climate.period==='노을')return {motion:'scan',label:'노을 구경하기',life:true}
    }
    if(at!=='stage'&&(turn>1||length>3)){
      const quiet=category.get(at)==='rest'
      const motion=quiet&&tired>.72?'nap':quiet&&(tired>.38||interest==='rest')?'sit':
        tired>.76&&turn%2===0?'stretch':turn%3===1?(joy>.5||interest==='play'?'stretch':'scan'):null
      if(motion)return {motion,label:leisure[motion],life:true}
    }
    if(at==='stage'||turn<2)return
    if(tired>.76)return {motion:'warm',label:'잠깐 쉬며 손 녹이기'}
    if(turn%3!==2)return
    const [motion,label]={
      rest:['wish','눈을 감고 소원 빌기'],study:['stars','반짝이는 별 찾기'],
      play:['stretch','눈밭에서 기지개 켜기'],show:['dance','방금 떠오른 춤 연습하기']
    }[interest]
    return {motion,label}
  }
  function arrive(at,length,activity,joy=0,climate){
    const kind=category.get(at)
    ranking=null
    turn++
    recent.unshift(at)
    recent.length=Math.min(4,recent.length)
    last.set(at,turn)
    const tired=clamp(fatigue+length/112)
    const fun=kind==='play'||kind==='show'
    const linger=kind==='rest'?tired:kind===interest?.7:0
    const duration=activity.duration*(at==='stage'?1:2.52)*(.89+.19*random()+.29*linger)
    // Commit once on arrival. Polling a busy reservation must not age a resident.
    fatigue=clamp(tired+duration*(kind==='rest'?-.102:fun?.032:-.016))
    boredom=clamp(boredom+duration*(fun?-.09:.037))
    const moment=impulse(tired,at,joy,length,climate)
    if(moment?.motion==='warm'||moment?.motion==='nap')fatigue=clamp(fatigue-.18)
    return {...activity,duration:duration+(moment?4:0),moment}
  }
  function rank(from,visits,seats,joy=0,climate,drive=0){
    if(ranking)return ranking
    const candidates=[]
    for(const stop of stops){
      const dest=stop.id
      if(dest===from)continue
      const type=category.get(dest)??'play'
      const favorite=profile.favorites.indexOf(dest)
      const count=seats.occupancy(dest)
      const load=count/(dest==='stage'?stageLimit:stop.slots.length)
      const age=turn-(last.get(dest)??0)
      const relief=type==='rest'?fatigue**2*40:
        type==='play'||type==='show'?boredom*19-fatigue*12:fatigue*4
      const affinity=(type===interest?13:0)+(favorite<0?0:15-2*favorite)
      const continuation=from===trigger&&dest===follow?28:0
      // Keep the entire map accessible. Age eventually outweighs even
      // a short route to a favourite, without forcing a repeating tour.
      // Prioritize the last three discoveries even if they are across the island.
      const novelty=visits.has(dest)?Math.min(110,age*2.3):65+Math.min(120,turn*10)+Math.max(0,visits.size-stops.length+4)*38
      const cost=distance(from,dest)*(2.25+fatigue*.6)+load*38+
        (recent.includes(dest)?45:0)+(type===category.get(from)?8:0)
      const stageDue=dest==='stage'&&!visits.has(dest)?Math.max(0,turn-6)*12:0
      // Leave the last opening for local arrivals during long journeys.
      const remote=count>0&&count===stop.slots.length-1&&distance(from,dest)>18?38:0
      // A good encounter encourages play. After a long walk keep rest a priority.
      const mood=joy*(1-fatigue)*(type==='show'||type==='play'?15:0)
      // A resident seeking company prefers occupied, reachable venues.
      // After socialising a quiet, empty stop gets a small bonus instead.
      const company=count&&count<stop.slots.length?drive*14:!count&&type==='rest'?Math.max(0,-drive)*10:0
      // Visit the local spur before crossing the whole island again.
      const spur=!count&&!visits.has(dest)&&distance(from,dest)<18&&
        ['snowGarden','workshop','camping','springs','rink','slope','station'].includes(dest)?(dest==='station'?52:26):0
      const score=spur+company+weatherScore(climate,dest)+mood+stageDue-remote+novelty+affinity+relief+continuation-cost+random()*18
      candidates.push({id:dest,score})
    }
    ranking=candidates.sort((a,b)=>b.score-a.score).map(c=>c.id)
    return ranking
  }
  function pause(seconds){
    const rest=fatigue>.58||interest==='rest'
    const first=rest?'warm':interest==='show'?'dance':interest==='play'?'stretch':'stars'
    const motion=Math.floor(seconds/4)%2?'look':first
    const label={warm:'잠시 손 녹이기',stretch:'가볍게 기지개 켜기',dance:'박자 맞춰 보기',stars:'밤하늘 올려다보기',look:'주변 둘러보기'}[motion]
    return {motion,label,age:seconds}
  }
  return {arrive,rank,pause,
    get wish(){
      if(fatigue>.7)return '조용한 곳에서 쉬고 싶어요'
      if(boredom>.72)return '새로운 놀이를 찾고 있어요'
      return {rest:'느긋하게 쉬고 싶어요',study:'새로운 걸 구경하고 싶어요',play:'친구와 놀고 싶어요',show:'무대에 서고 싶어요'}[interest]
    },get fatigue(){return fatigue},reason:dest=>reasons[dest]??'둘러보러'}
}
