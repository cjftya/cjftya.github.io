import {Vector3} from 'three'

// A ride changes the rendered position but keeps the reserved spot in the
// simulation. Anchor the bubble to the visible passenger, not the platform.
export function createSpeaker(routines,company){
  function caption(person,line,position=person.position){
    const {view,offset}=routines.get(person.id)
    return {id:person.id,name:view.name,position,height:offset*2,line}
  }
  return function speaker(id){
    const person=routines.get(id)?.person
    const state=person?.state
    const guest=state?.trip?.line?person:company.people.find(p=>p.state?.at===id&&p.state.trip?.line)
    if(guest)return caption(guest,guest.state.trip.line,guest.state.position)
    if(state?.fete?.line)return caption(person,state.fete.line,state.position)
    if(state?.pet?.line)return caption(person,state.pet.line)

    const event=company.event
    if(event?.speaker&&(id==='stage'||state?.ensemble))return caption(event.speaker,event.line)
    const walker=person?.walk?.pair.find(p=>p.state?.companion?.line)
    if(walker)return caption(walker,walker.state.companion.line)
    const meeting=person?.meeting
    const talking=(meeting?.members??meeting?.pair)?.find(p=>p.state?.social?.speaking)
    if(talking)return caption(talking,talking.state.social.line)
  }
}

export function createSpeechBubble($,camera,residents){
  const bubble=$('speech'),point=new Vector3()
  const journal=$('journal'),planner=$('planner'),show=$('showtime'),photo=$('snapshot')
  let name,line,width,height,viewportWidth,viewportHeight
  return function showSpeech(id){
    const who=journal.hidden&&planner.hidden&&residents.speaker(id)
    if(!who){bubble.hidden=true;return}
    camera.updateMatrixWorld()
    point.fromArray(who.position)
    point.y+=who.height+.12
    const {x,y,z}=point.project(camera)
    bubble.hidden=Math.abs(x)>1.03||Math.abs(y)>1.2||Math.abs(z)>1
    if(bubble.hidden)return
    // Avoid measuring layout on every animation frame.
    if(name!==who.name||line!==who.line||viewportWidth!==innerWidth||viewportHeight!==innerHeight){
      name=who.name
      line=who.line
      viewportWidth=innerWidth
      viewportHeight=innerHeight
      bubble.firstElementChild.textContent=name
      bubble.lastElementChild.textContent=line
      width=bubble.offsetWidth
      height=bubble.offsetHeight
    }
    const compact=innerHeight<=460&&innerWidth/innerHeight>=1.55
    const inset=compact||(show.hidden&&photo.hidden)?60:123
    const left=Math.max(8,Math.min(innerWidth-width-8,(x+1)*innerWidth/2-width/2))
    const top=Math.max(inset,Math.min(innerHeight-128-height,(1-y)*innerHeight/2-height))
    bubble.style.transform='translate('+Math.round(left)+'px,'+Math.round(top)+'px)'
  }
}
