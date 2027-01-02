import {dualLane,nodes,edges,pointOn,stops} from './routes.js'

const distance=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]))
const graph=new Map(Object.keys(nodes).map(id=>[id,[]]))
for(const edge of edges){
  const {from,to}=edge
  const count=Math.ceil(distance(nodes[from],nodes[to])/.35)
  const points=Array.from({length:count+1},(_,i)=>pointOn(edge,i/count))
  const length=points.slice(1).reduce((n,p,i)=>n+distance(p,points[i]),0)
  const dual=dualLane(edge)
  graph.get(from).push({to,points,length,dual})
  graph.get(to).push({to:from,dual,points:points.slice().reverse(),length})
}

// Dijkstra on a small static graph. Only assemble geometry for the chosen path.
export function route(from,to,walking=false){
  if(!graph.has(from)||!graph.has(to))throw new RangeError('Unknown waypoint')
  const pending=new Set(graph.keys()),cost=new Map([[from,0]]),previous=new Map()
  while(pending.size){
    let best=Infinity,id
    for(const key of pending)if(cost.get(key)<best){id=key;best=cost.get(key)}
    if(!id)throw new Error('Unreachable destination')
    if(id===to)break
    pending.delete(id)
    for(const step of graph.get(id)){
      const next=best+step.length
      if(next<(cost.get(step.to)??Infinity)){
        cost.set(step.to,next)
        previous.set(step.to,{id,step})
      }
    }
  }
  const ids=[to],parts=[]
  while(ids[0]!==from){
    const {id,step}=previous.get(ids[0])
    ids.unshift(id)
    const points=step.points
    const a=points[0],b=points.at(-1)
    const dx=b[0]-a[0],dz=b[2]-a[2],span=Math.hypot(dx,dz)
    // Ease out to the right on the deck and merge on the landing.
    if(walking&&step.dual){
      parts.unshift(points.slice(1).map(([x,y,z],i)=>{
        const f=(i+1)/(points.length-1)
        const u=Math.min(1,Math.min(f,1-f)*span/1.55)
        const offset=.64*u*u*(3-2*u)/span
        return [x+dz*offset,y,z-dx*offset]
      }))
    }else parts.unshift(points.slice(1))
  }
  return {ids,points:[nodes[from],...parts.flat()],length:cost.get(to)}
}

export function createReservations(festival=false,stageMarks=new Map()){
  const held=new Map(),queues=new Map()
  function dequeue(actor){
    for(const line of queues.values())line.delete(actor)
  }
  const bySlot=new Map(stops.flatMap(stop=>stop.slots.map(slot=>[slot,stop.id])))
  return {
    frontFree(){
      const front=stops.find(s=>s.id==='stage').slots.slice(7)
      return ![...held.values()].some(s=>front.includes(s))
    },
    cancelQueue:dequeue,
    occupancy(id){
      let count=0
      for(const slot of held.values())if(bySlot.get(slot)===id)count++
      return count
    },
    claim(actor,id,row){
      if(!actor)throw new Error('Missing actor')
      const stop=stops.find(s=>s.id===id)
      if(!stop)throw new RangeError('Unknown stop')
      const current=held.get(actor)
      if(row==null&&stop.slots.includes(current))return current
      const taken=new Set(held.values())
      const slots=festival&&id==='stage'?(row==null?stop.slots.slice(0,7):[stop.slots[7+row]]):stop.slots
      const available=slots.filter(s=>!taken.has(s))
      if(id==='stage')available.sort((a,b)=>Math.abs(a.position[0])-Math.abs(b.position[0]))
      const mark=id==='stage'&&!festival?stop.slots[stageMarks.get(actor)]:null
      const slot=available.includes(mark)?mark:available[0]
      if(slot)held.set(actor,slot)
      return slot??null
    },
    pairSlots(a,b,to){
      // Respect existing queues and commit both reservations or neither.
      if(a===b||to==='stage'||queues.get(to)?.size)return
      const taken=new Set(held.values())
      const free=stops.find(s=>s.id===to)?.slots.filter(slot=>!taken.has(slot))
      if(!free||free.length<2)return
      held.set(a,free[0]);held.set(b,free[1])
      dequeue(a);dequeue(b)
      return free
    },
    depart(actor,from,to,queue=true,row){
      const line=queues.get(to)??new Set()
      queues.set(to,line)
      // Hold a place only for the first choice. Alternative destinations
      // must not leave phantom waiters ahead of other residents.
      if(queue&&row==null)line.add(actor)
      if(row==null&&line.size&&line.values().next().value!==actor)return null
      const slot=this.claim(actor,to,row)
      if(slot)dequeue(actor)
      return slot
    },
    release(actor){dequeue(actor);return held.delete(actor)}
  }
}
