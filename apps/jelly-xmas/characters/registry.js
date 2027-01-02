import {igna} from './roster/igna/index.js'
import {aurelia} from './roster/aurelia/index.js'
import {lymslt} from './roster/lymslt/index.js'
import {acaxia} from './roster/acaxia/index.js'
import {withVillageLife} from '../village/honeyz.js'
import {aya,churros,ohwayo,yui} from './roster/honeyz/index.js'
import {dragon} from './roster/ddddragon/index.js'

export function registerCharacters(definitions){
  const registry=new Map()
  for(const design of definitions){
    const {id,name,dress,behavior,reactions,intro}=design
    if(!id||registry.has(id))throw new Error('Missing or duplicate character ID: '+id)
    if(!name||typeof dress!=='function'||typeof behavior!=='function'||!Array.isArray(reactions))
      throw new Error('Incomplete character: '+id)
    if(intro&&!reactions.includes(intro))throw new Error('Unknown intro for '+id)
    registry.set(id,design)
  }
  return registry
}

export const characters=registerCharacters([dragon,aya,churros,ohwayo,yui,...acaxia,...lymslt].map(withVillageLife))
export const originalCharacters=registerCharacters([aurelia,igna].map(withVillageLife))
