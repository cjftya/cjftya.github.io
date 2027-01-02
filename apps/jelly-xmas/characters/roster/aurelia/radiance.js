// One crest pulse travels out through the belt and the ascending orbit.
export function radiance(kit,{root,body}){
  if(!kit.glow)return
  const dress=body.getObjectByName('aureliaDress')
  const crest=kit.glow(dress,'#fff0b6',0,-60,191,118,0)
  crest.name='celestialCrest'
  crest.material.map=kit.glintMap
  const belt=kit.glow(dress,'#e3c4ff',0,-189,131,80,0)
  const aura=kit.group(root)
  aura.name='celestialAura'
  const wisps=[]
  for(let i=0;i<16;i++){
    const bright=i%4===0
    const spark=kit.glow(aura,bright?'#fff2bc':i%2?'#c6a2ff':'#ffe3ff',0,0,0,.1,0)
    if(bright)spark.material.map=kit.glintMap
    wisps.push({spark,bright,offset:i*.61803399,angle:i*2.4,speed:.155+.012*(i%5)})
  }
  // Tapered arcs stay in 3D so the dress can hide the far half of each orbit.
  const comets=[0,1].map(i=>{
    const orbit=kit.group(aura)
    const radius=i ? .81:.73
    const color=i?'#ffe4a3':'#e4caff'
    const path=Array.from({length:22},(_,j)=>{
      const u=j/21,a=(u-1)*1.42
      return [radius*Math.sin(a),-.23*(1-u),radius*Math.cos(a),.0004+.0046*u**1.6]
    })
    kit.sweep(orbit,color,path,6,2)
    const spark=kit.glow(orbit,color,0,0,radius,.235,.79)
    spark.material.map=kit.glintMap
    return {orbit,spark}
  })
  // A pair of diffuse lights sit behind the silhouette, never on the face.
  const haze=[-1,1].map(s=>kit.glow(aura,'#9e73ff',s*.43,1.25,-.56,.91,0))
  return (t,p)=>{
    const power=.5+.5*Math.cos(t*2.2)
    const blessing=p.blessing??0
    crest.material.opacity=.28+.37*power+.16*blessing
    crest.scale.setScalar(94+56*power+27*blessing)
    crest.userData.flash=.72*power
    belt.material.opacity=.21+.36*(.5+.5*Math.cos(t*2.2-.85))
    for(let i=0;i<comets.length;i++){
      const {orbit,spark}=comets[i]
      const phase=t*.97+i*Math.PI
      orbit.rotation.y=phase
      orbit.position.y=.74+.37*i+.18*Math.sin(phase*.82+i)
      const twinkle=.5+.5*Math.cos(3.1*t+i*Math.PI)
      const front=Math.max(0,Math.cos(phase))
      spark.material.opacity=.76-.39*front
      spark.userData.flash=(.54+.29*twinkle)*(1-.42*front)
      spark.scale.setScalar(.153+.062*twinkle)
    }
    for(const light of haze)light.material.opacity=.24+.12*power+.08*blessing
    for(const {spark,bright,offset,angle,speed} of wisps){
      const u=(t*speed+offset)%1
      const az=angle+t*.68+u*1.45
      const r=.86-.15*u+.055*Math.sin(t*1.2+angle)
      const z=r*Math.cos(az)
      spark.position.set(r*Math.sin(az),.09+1.83*u,z)
      const fade=Math.sin(Math.PI*u)**.7
      const gleam=(.5+.5*Math.sin(t*3.2+angle))**3
      const intensity=fade*(.54+.44*gleam)*(z>.3 ? .72:1)
      spark.material.opacity=intensity
      spark.scale.setScalar((bright ? .19:.081)*(.72+.62*gleam+.2*blessing))
      if(bright)spark.userData.flash=intensity
    }
  }
}
