import {stops} from './routes.js'
import {visits} from './holidays.js'
import {temperament} from './temperament.js'
import {winterInterest} from './winterPairs.js'
import {weatherScore} from './winter.js'

export function shuffled(items,random){
  const result=items.slice()
  for(let i=result.length-1;i>0;i--){
    const j=Math.floor(random()*(i+1))
    const value=result[i]
    result[i]=result[j]
    result[j]=value
  }
  return result
}

// Pick without replacement. A shared table is the only deliberate exception.
// The actual seats are still claimed by each routine through the normal queue.
export function planOpening(designs,affinity,climate,random){
  const cast=shuffled(designs,random)
  const available=stops.filter(s=>s.id!=='stage'&&s.id!=='station')
  const starts=new Map()
  function choose(members,allowed){
    let best,high=-Infinity
    for(const stop of available){
      if(!allowed(stop))continue
      const id=stop.id
      let score=random()*36+weatherScore(climate,id)
      for(const member of members){
        if(member.profile.favorites.includes(id))score+=19
        if(member.routine.home===id)score+=4
        score+=winterInterest({style:temperament(member.id)},id)
      }
      if(score>high){best=stop;high=score}
    }
    available.splice(available.indexOf(best),1)
    return best.id
  }
  function assign(member,at,role){
    const length=visits[at]?.[0]??(7+random()*6)
    const age=role==='walk'?length-.15-random()*.6:
      visits[at]?random()*(length-3):2+random()*2
    starts.set(member.id,{at,age,length,ready:role==='pair'?.25:2+random()*4,
      fatigue:.07+.54*random(),boredom:.12+.74*random(),alone:random()*temperament(member.id).interval})
  }
  const first=cast.shift()
  // A familiar partner gets a boost without excluding new friendships.
  const ranked=cast.map(peer=>({peer,score:random()*100+affinity(first,peer)*.55}))
  const second=ranked.sort((a,b)=>b.score-a.score)[0].peer
  cast.splice(cast.indexOf(second),1)
  const table=choose([first,second],s=>!visits[s.id]&&s.slots.length>=2)
  for(const member of [first,second])assign(member,table,'pair')
  const walkers=2+Math.floor(random()*3),players=2+Math.floor(random()*3)
  // Keep someone in the opening camera's foreground. Their identity varies.
  if(table!=='camp'){
    const at=choose([],s=>s.id==='camp')
    assign(cast.pop(),at,'idle')
  }
  for(const [i,member] of cast.entries()){
    const role=i<walkers?'walk':i<walkers+players?'play':'idle'
    const at=choose([member],s=>role==='play'?!!visits[s.id]:!visits[s.id])
    assign(member,at,role)
  }
  return starts
}
