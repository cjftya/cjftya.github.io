// Capture the composed view immediately after drawing. No persistent WebGL
// drawing buffer, uploads or automatic downloads.
export function photoBooth($){
  const link=$('snapshot'),sky=$('sky'),scene=$('scene')
  let last,expires=0,url,album
  return (event,stage,t,portrait)=>{
    const mode=stage?'stage':portrait?'garden':null
    if(url&&t>expires){
      URL.revokeObjectURL(url)
      link.removeAttribute('href')
      url=null
    }
    link.hidden=!url||mode!==album||!$('planner').hidden
    const source=stage?event:portrait?.visit
    if(!source||source===last)return
    if(stage?(!event.snapped||event.extra?.kind!=='photo'):!portrait.ready)return
    last=source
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
      if(!blob||source!==last)return
      if(url)URL.revokeObjectURL(url)
      url=URL.createObjectURL(blob)
      link.href=url
      album=mode
      link.textContent=stage?'단체 사진 저장 ↓':'정원 사진 저장 ↓'
      link.download='Jelly-Xmas-'+(stage?event.group:'garden-'+portrait.id)+'.png'
      expires=t+45
    })
  }
}
