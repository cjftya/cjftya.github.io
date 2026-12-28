import {Raycaster,Vector2,Vector3} from 'three'

// Targets own their response. Picking and occlusion are independent of target type.
export function createInteractions(world,cam){
  const targets=new Set()
  function add(target){
    targets.add(target)
    return ()=>targets.delete(target)
  }
  function tap(x,y,rect,time){
    const ray=new Raycaster()
    ray.near=cam.near
    ray.setFromCamera(new Vector2(2*(x-rect.left)/rect.width-1,1-2*(y-rect.top)/rect.height),cam)
    const center=new Vector3(),hits=[]
    for(const target of targets){
      let parent=target.node
      while(parent?.visible)parent=parent.parent
      if(parent)continue
      target.node.localToWorld(center.copy(target.local))
      const depth=ray.ray.direction.dot(center.clone().sub(ray.ray.origin))
      if(depth<=0||depth>cam.far)continue
      const radius=target.radius*target.node.getWorldScale(new Vector3()).x
      const pixel=2*depth*Math.tan(cam.fov*Math.PI/360)/rect.height
      const error=ray.ray.distanceToPoint(center)
      if(error<radius+Math.min(.31,10*pixel))
        hits.push({target,center:center.clone(),depth,radius,score:error/radius})
    }
    if(!hits.length)return
    // A direct hit on the nearer body wins over a centred hit behind it.
    hits.sort((a,b)=>Number(a.score>1)-Number(b.score>1)||a.depth-b.depth||a.score-b.score)
    const walls=world.children.filter(m=>m.userData.fixed)
    for(const hit of hits){
      ray.far=hit.depth-hit.radius-.14
      if(ray.intersectObjects(walls,false).length)continue
      hit.target.onTap?.(time,hit.center)
      return hit
    }
  }
  return {add,tap}
}
