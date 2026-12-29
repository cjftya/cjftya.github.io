import {deckWidth,edges,nodes,pointOn} from '../routes.js'

export function roads({land,group,box,beam,fineBeam=beam,stone,twinkle,wood,dark,snow,gold}){
  const rail=deckWidth/2-.11
  for(const edge of edges){
    if(edge.kind==='existingIce'||edge.kind==='existing'||edge.kind==='floor')continue
    const a=nodes[edge.from],b=nodes[edge.to],dx=b[0]-a[0],dz=b[2]-a[2]
    const length=Math.hypot(dx,dz),yaw=Math.atan2(dx,dz)
    const trail=edge.kind==='trail'
    const count=Math.ceil(length/(trail?.53:.455))
    const offset=(p,d,h)=>[p[0]+d*dz/length,p[1]+h,p[2]-d*dx/length]
    for(let i=0;i<count;i++){
      const left=pointOn(edge,i/count),right=pointOn(edge,(i+1)/count)
      const mid=pointOn(edge,(i+.5)/count)
      if(trail){
        const q=group(land,...mid)
        q.rotation.y=yaw
        stone(q,i%2?0xc3bddf:0xafaed5,0,i%2?-.036:-.041,0,.63,.049,.38)
        for(const s of [-1,1])stone(q,0xeae6ff,s*.459,-.021,0,.113,.04,.196)
        continue
      }
      const plank=group(land,...mid)
      plank.rotation.order='YXZ'
      plank.rotation.set(-Math.atan2(right[1]-left[1],length/count),yaw,0,'YXZ')
      const d=Math.hypot(right[1]-left[1],length/count)
      // A small reveal at the ends of alternate boards keeps both the
      // top and the exposed edge distinct at shallow viewing angles.
      const inset=i%2?.006:0
      box(plank,i%2?wood:0x99626b,0,-.105,0,deckWidth-2*inset,.21-inset,d+.002)
      for(const s of [-1,1]){
        box(plank,snow,s*(rail-.05),.018,0,.324,.073,d+.016)
        if(i%5===0&&i>0&&i<count-1){
          const post=group(land,...offset(left,s*rail,0))
          conePost(post)
          if(i%10===5)twinkle(post,'#ff9f46',0,.831,0,1.05,.62)
        }
      }
    }
    function conePost(q){
      box(q,dark,0,.204,0,.137,1.16,.137)
      box(q,gold,0,.802,0,.147,.213,.147)
      box(q,snow,0,.944,0,.218,.088,.218)
    }
    if(trail)continue
    const sections=Math.ceil(count/5)
    for(let i=0;i<sections;i++){
      const start=pointOn(edge,i/sections),end=pointOn(edge,(i+1)/sections)
      for(const s of [-1,1]){
        const d=rail*s
        beam(land,wood,offset(start,d,-.24),offset(end,d,-.24),.185)
        if(i>0)box(land,dark,...offset(start,d,-.73),.168,1.02,.168)
        beam(land,wood,offset(start,d,-.91),offset(end,d,-.267),.121)
        beam(land,wood,offset(start,d,-.267),offset(end,d,-.91),.121)
        if(edge.kind==='bridge'){
          beam(land,wood,offset(start,d,.553),offset(end,d,.553),.092)
          fineBeam(land,gold,offset(start,d,.445),offset(end,d,.445),.024)
          if(!i)conePost(group(land,...offset(start,d,0)))
          if(i===sections-1)conePost(group(land,...offset(end,d,0)))
        }
      }
    }
  }
}
