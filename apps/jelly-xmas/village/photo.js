// Capture the composed view immediately after drawing. No persistent WebGL
// drawing buffer, uploads or automatic downloads.
export function photoBooth($){
  const link=$('snapshot'),sky=$('sky'),scene=$('scene')
  let last,expires=0,url
  return (event,stage,t)=>{
    if(url&&t>expires){
      URL.revokeObjectURL(url)
      link.removeAttribute('href')
      url=null
    }
    link.hidden=!url||!stage||!$('planner').hidden
    if(!stage||!event?.snapped||event===last||event.extra?.kind!=='photo')return
    last=event
    const frame=document.createElement('canvas')
    const scale=Math.min(1,1600/Math.max(scene.width,scene.height))
    const w=frame.width=Math.round(scene.width*scale),h=frame.height=Math.round(scene.height*scale)
    const ctx=frame.getContext('2d')
    if(!ctx||!w||!h)return
    ctx.fillStyle='#100c36'
    ctx.fillRect(0,0,w,h)
    ctx.drawImage(sky,0,0,w,h)
    ctx.drawImage(scene,0,0,w,h)
    frame.toBlob(blob=>{
      if(!blob||event!==last)return
      if(url)URL.revokeObjectURL(url)
      url=URL.createObjectURL(blob)
      link.href=url
      link.download='Jelly-Xmas-'+event.group+'.png'
      expires=t+45
    })
  }
}
