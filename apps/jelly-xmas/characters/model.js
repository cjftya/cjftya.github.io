import {hairTools} from './surface.js'
import {fitHair} from './head.js'
import {patrol} from './motion.js'
import {proportions,sdFit} from './proportions.js'

// Builders receive actor-local pivots and can return a frame updater.
// Only moving attachments need extra groups. Rigid pieces batch into their parent.
const slots=['hair','outfit','shoes','headwear','ears','wings','tail','props']
export function defineCharacter({id,name,palette,fit={},face={},parts,shapeHand,textures=[],motion={},routine}){
  if(!id||!name||palette?.skin==null||!parts?.outfit)throw new Error('Missing character identity, skin or outfit')
  for(const [key,build] of Object.entries(parts)){
    if(!slots.includes(key)||typeof build!=='function')throw new Error('Invalid part: '+key)
  }
  const {reactions:source=['wave','laugh','surprise'],intro,poseArms,outingPose,...movement}=motion
  if(!Array.isArray(source)||new Set(source).size!==source.length||source.some(id=>typeof id!=='string'||!id))
    throw new Error('Invalid reactions: '+id)
  const reactions=Object.freeze([...source])
  if(intro&&!reactions.includes(intro))throw new Error('Unknown intro for '+id)
  for(const fn of [shapeHand,face.paint,poseArms,outingPose,movement.gesture,...textures]){
    if(fn!==undefined&&typeof fn!=='function')throw new TypeError('Invalid model hook: '+id)
  }
  const builders=slots.filter(k=>parts[k])
  const layers=[...textures]
  const shape=Object.freeze({...sdFit,...fit})
  proportions(shape)
  return {
    id,name,palette:Object.freeze({...palette}),proportions:shape,
    face:Object.freeze({...face}),portrait:face.paint,
    intro,reactions,shapeHand,poseArms,outingPose,routine,
    behavior:patrol({...movement,reactions}),
    dress(kit,rig){
      const updates=[]
      for(const slot of builders){
        const context=slot==='hair'?{...rig,head:fitHair(kit,rig.head,face),skull:rig.head}:rig
        const update=parts[slot](slot==='hair'?hairTools(kit):kit,context)
        if(update!=null&&typeof update!=='function')throw new TypeError('Invalid part update: '+id)
        if(update)updates.push(update)
      }
      return (time,pose)=>{for(const update of updates)update(time,pose)}
    },
    texture(kit,rig){for(const apply of layers)apply(kit,rig)}
  }
}
