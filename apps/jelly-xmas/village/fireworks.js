// World bearings stay fixed during a burst. Paint on the sky layer behind the village.
export function fireworks(ctx){
  let active=false
  return (event,a,b,fov,reduced)=>{
    if(event?.kind!=='fireworks'){
      if(active)ctx.clearRect(0,0,ctx.canvas.width,ctx.canvas.height)
      active=false
      return
    }
    active=true
    const w=innerWidth,h=innerHeight
    if(ctx.canvas.width!==w||ctx.canvas.height!==h){ctx.canvas.width=w;ctx.canvas.height=h}
    ctx.clearRect(0,0,w,h)
    ctx.save()
    const f=h/(2*Math.tan(fov*Math.PI/360))
    ctx.lineCap='round'
    for(let i=0;i<12;i++){
      const age=event.age-i*.91
      if(age<0||age>2.86||reduced&&i%3)continue
      const u=Math.min(1,age/2.86),rise=Math.max(0,1-age/.64)
      const spread=(1-Math.exp(-2.8*Math.max(0,age-.64)))*Math.min(w,h)*.119
      ctx.globalAlpha=event.w*Math.sin(Math.PI*u)**.69*(reduced?.52:.9)
      ctx.strokeStyle=['#ffe294','#ffabe0','#8eeeff'][i%3]
      ctx.lineWidth=Math.min(2.7,w/460+1)
      for(let k=0;k<8;k++){
        const angle=a+i*2.4+k*Math.PI/4
        const alt=.11+.053*Math.sin(i*5)-.29*rise*rise
        const d=Math.cos(alt)*Math.cos(angle)*Math.cos(b)-Math.sin(alt)*Math.sin(b)
        if(d<.14)continue
        const x=w*.5+f*Math.sin(angle)*Math.cos(alt)/d
        const y=h*.5-f*(Math.sin(alt)*Math.cos(b)+Math.cos(alt)*Math.cos(angle)*Math.sin(b))/d
        if(x< -spread||x>w+spread||y< -spread-h*.11||y>h+spread)continue
        ctx.beginPath()
        if(rise){ctx.moveTo(x,y);ctx.lineTo(x,y+11)}
        else for(let j=0;j<32;j++){
          const theta=j*Math.PI/16+i,r=spread*(j%2?.75:1)
          const dx=r*Math.cos(theta),dy=r*Math.sin(theta)+h*.094*u*u
          ctx.moveTo(x+.8*dx,y+.8*dy)
          ctx.lineTo(x+dx,y+dy)
        }
        ctx.stroke()
      }
    }
    ctx.restore()
  }
}
