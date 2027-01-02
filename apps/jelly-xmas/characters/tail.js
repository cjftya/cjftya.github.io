// Local -Z follows the tail. Section angles accumulate from a fixed hip socket.
export function flexibleTail(joint,units=56){
  joint.userData.deforming=true
  // Cache neutral positions after rigid batching. Each section follows
  // the previous one, including surface details, without stretching.
  let strips
  return (beat,amplitude,spread=0,lag=0)=>{
    if(!strips){
      strips=joint.children.map(({geometry:g})=>{
        const {position,normal}=g.attributes
        g.computeBoundingSphere()
        g.boundingSphere.center.set(0,0,0)
        g.boundingSphere.radius=Math.max(1.42,64/units+.4)
        const bins=Array.from({length:64},()=>[])
        for(let i=0;i<position.count;i++)bins[Math.min(63,Math.max(0,Math.round(-position.getZ(i)*units)))].push(i)
        return {position,normal,bins,base:position.clone(),norm:normal.clone()}
      })
    }
    for(const {position,normal,bins,base,norm} of strips){
      let x=0,z=0
      for(let k=0;k<64;k++){
        const u=k/63,angle=Math.min(1,k/7)*(spread+lag*u+amplitude*Math.sin(beat-u*1.19)*(.32+1.05*u))
        const c=Math.cos(angle),s=Math.sin(angle)
        for(const i of bins[k]){
          const dx=base.getX(i),dz=base.getZ(i)+k/units
          position.setXYZ(i,x+c*dx+s*dz,base.getY(i),z-s*dx+c*dz)
          normal.setXYZ(i,c*norm.getX(i)+s*norm.getZ(i),norm.getY(i),-s*norm.getX(i)+c*norm.getZ(i))
        }
        x-=s/units;z-=c/units
      }
      position.needsUpdate=normal.needsUpdate=true
    }
  }
}

// Shared dragon gait, rooted at the spine with no permanent lateral bias.
export function dragonSway(joint,units=56){
  const bend=flexibleTail(joint,units)
  return (t,p)=>{
    const beat=t*2.65+.55*Math.sin(1.8*t)+.64*p.step
    const amplitude=(.84+.18*p.raise+.14*p.laugh)*(1-.48*p.facing)
    joint.rotation.x=.042*Math.sin(beat*2)+.11*(p.claw??0)+.04*Math.abs(p.swing)
    bend(beat,amplitude,0,.53*(p.tailSweep??0))
  }
}
