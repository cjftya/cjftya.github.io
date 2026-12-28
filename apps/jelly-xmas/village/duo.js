import {dragon} from '../characters/roster/ddddragon/index.js'
import {registerCharacters} from '../characters/registry.js'

// Opt-in rehearsal with the existing design. The ordinary roster is unchanged.
export function rehearsal(){
  const original=dragon
  const cast=['ddddragon','guest'].map((id,i)=>({
    ...original,id,name:i?'디디디용 B':'디디디용 A',
    routine:{...original.routine,home:'stage',
      choices:{stage:[i?'piano':'ice'],ice:['stage'],piano:['stage']}}
  }))
  const actors=cast.map(({id},i)=>({id,x:i?.29:-.29,y:.844,z:i?15.78:13.88,scale:.85}))
  const view={id:'duo',name:'둘이서 산책',camera:[0,1.86,14.83,1.61,.23,3.34]}
  return {actors,view,registry:registerCharacters(cast)}
}
