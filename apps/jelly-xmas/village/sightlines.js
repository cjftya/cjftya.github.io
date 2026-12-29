import {Ray,Vector3} from 'three'

export const watchDistance=6.8

// Index individual world-space pieces before material batching combines houses.
export function sightlines(){
  const cells=new Map(),ray=new Ray(),hit=new Vector3(),aim=new Vector3()
  function add(box){
    const {min,max}=box
    if(max.y<.45||Math.max(max.x-min.x,max.z-min.z)<.19||max.y-min.y<.09)return
    for(let i=Math.floor(min.x/4);i<=Math.floor(max.x/4);i++)
      for(let j=Math.floor(min.z/4);j<=Math.floor(max.z/4);j++){
        const key=i*1024+j
        if(!cells.has(key))cells.set(key,[])
        cells.get(key).push(box)
      }
  }
  function blocked(x,y,z){
    aim.set(x,y,z)
    ray.lookAt(aim)
    const o=ray.origin,limit=o.distanceTo(aim)-.14
    for(let i=Math.floor(Math.min(o.x,x)/4);i<=Math.floor(Math.max(o.x,x)/4);i++)
      for(let j=Math.floor(Math.min(o.z,z)/4);j<=Math.floor(Math.max(o.z,z)/4);j++){
        const list=cells.get(i*1024+j)
        if(!list)continue
        for(const box of list){
          if(box.max.y<y||box.min.y>o.y)continue
          if(box.containsPoint(o)||ray.intersectBox(box,hit)&&hit.distanceToSquared(o)<limit*limit)return true
        }
      }
    return false
  }
  function score([x,y,z,a,b],s){
    const d=watchDistance*Math.cos(b)
    ray.origin.set(x+d*Math.sin(a),y+watchDistance*Math.sin(b),z+d*Math.cos(a))
    function check([px,py,pz]){
      const dx=.28*Math.cos(a),dz=.28*Math.sin(a)
      return 5*blocked(px,py+1.32,pz)+2*blocked(px,py+.77,pz)
        +blocked(px+dx,py+1.2,pz-dz)+blocked(px-dx,py+1.2,pz+dz)
    }
    if(s.social?.positions){
      let total=0
      for(const point of s.social.positions)total+=check(point)
      return total
    }
    const peer=(s.social??s.companion??s.trip)?.other
    let cost=check(s.position)+(peer?check(peer):0)
    // Both faces may be clear of buildings yet line up behind each other.
    if(s.trip&&peer){
      const lateral=(peer[0]-s.position[0])*Math.cos(a)-(peer[2]-s.position[2])*Math.sin(a)
      if(Math.abs(lateral)<.91)cost+=2
    }
    if(s.pet)return cost+5*blocked(s.pet.px,s.position[1]+.48,s.pet.pz)
    if(s.craft?.point){
      const [cx,cy,cz]=s.craft.point
      return cost+5*blocked(cx,cy+.56,cz)
    }
    return cost
  }
  return {add,score}
}

// Choose a new angle only behind the transition veil.
export function clearShot(camera,state,score){
  const trial=camera.slice()
  let best=Infinity,a=camera[3],b=camera[4]
  for(const pitch of [.48,.68,.89,1.05,.32]){
    // Look underneath a low arch only if the normal views all hide a face.
    if(pitch<.48&&best<20)break
    trial[4]=pitch
    for(const step of [0,1,-1,2,-2,3,-3,4,-4,5,-5,6]){
      const cost=Math.abs(step)*.22+Math.abs(pitch-.48)*1.6
      if(cost>=best)continue
      trial[3]=camera[3]+step*Math.PI/6
      const total=cost+score(trial,state)*4
      if(!total){camera[3]=trial[3];camera[4]=pitch;return}
      if(total<best){best=total;a=trial[3];b=pitch}
    }
  }
  camera[3]=a
  camera[4]=b
}
