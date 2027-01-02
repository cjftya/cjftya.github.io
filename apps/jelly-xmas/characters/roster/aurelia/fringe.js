import {hairCrown} from './crown.js'
import {pearlFinish} from './finish.js'
import {hairMotion,fringeMotion} from './silk.js'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'

// Load after rigid batching so the strand texture keeps its own UVs.
// Keep the procedural fringe visible until the asset is decoded.
export async function fitFringe(root,url,name='Aurelia'){
  const fallback=root.getObjectByName('fringeFallback')
  const {scene}=await new GLTFLoader().loadAsync(url)
  scene.name='pearlFringe'
  const back=root.getObjectByName('silverWaves')
  const waves=scene.getObjectByName(name+'_Waves')
  if(!waves||!scene.getObjectByName(name+'_Fringe'))throw new Error('Incomplete hair asset')
  // A little reflected light keeps the silver readable under the violet stage lights.
  waves.material.emissiveMap=waves.material.map
  waves.material.emissive.setRGB(1.03,.73,.64)
  if(name==='Igna'){
    waves.material.emissive.setRGB(.63,.13,.19)
    waves.material.roughness=.49
    waves.material.userData.strands=true
  }else pearlFinish(waves.material)
  back.parent.add(hairCrown(waves.material))
  for(const child of back.children)child.visible=false
  waves.scale.multiplyScalar(1/back.parent.scale.x)
  back.add(waves)
  const rear=hairMotion(back,root,waves),front=fringeMotion(scene,root)
  back.userData.animateTips=(t,p)=>front(t,p,rear(t,p))
  fallback.parent.parent.add(scene)
  fallback.visible=false
}
