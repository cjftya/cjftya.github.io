import {pearlFinish} from './finish.js'
import {hairMotion} from './silk.js'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'

// Load after rigid batching so the strand texture keeps its own UVs.
// Keep the procedural fringe visible until the asset is decoded.
export async function fitFringe(root,url){
  const fallback=root.getObjectByName('fringeFallback')
  const {scene}=await new GLTFLoader().loadAsync(url)
  scene.name='pearlFringe'
  const back=root.getObjectByName('silverWaves')
  const waves=scene.getObjectByName('Aurelia_Waves')
  if(!waves||!scene.getObjectByName('Aurelia_Fringe'))throw new Error('Incomplete Aurelia hair')
  // A little reflected light keeps the silver readable under the violet stage lights.
  waves.material.emissiveMap=waves.material.map
  waves.material.emissive.setRGB(.85,.59,.52)
  pearlFinish(waves.material)
  for(const child of back.children)child.visible=false
  waves.scale.multiplyScalar(1/back.parent.scale.x)
  back.add(waves)
  back.userData.animateTips=hairMotion(back)
  fallback.parent.parent.add(scene)
  fallback.visible=false
}
