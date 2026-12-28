export function journal($,residents){
  const button=$('activityLabel'),panel=$('journal')
  const text=(id,value)=>{const node=$(id);if(node.textContent!==value)node.textContent=value}
  let selected,refresh=0
  function open(value){
    panel.hidden=!value
    button.setAttribute('aria-expanded',String(value))
    refresh=0
  }
  button.onclick=()=>{if(!button.disabled)open(panel.hidden)}
  document.addEventListener('keydown',e=>{if(e.key==='Escape')open(false)})
  return (id,t)=>{
    if(id!==selected){
      selected=id
      open(false)
      button.disabled=!residents.describe(id)
    }
    if(!$('planner').hidden&&!panel.hidden)open(false)
    if(panel.hidden||t<refresh)return
    refresh=t+.3
    const info=residents.describe(id)
    if(!info)return open(false)
    const name=residents.views.find(v=>v.id===id).name
    text('feeling',name+' · '+info.label)
    text('energy','기력 '+Math.round(info.energy*100)+'%')
    text('wish',info.wish??'')
    text('previous',info.previous?'지난 추억 · '+info.previous:'')
    text('relation',info.friend?info.level:'가장 친한 친구')
    text('others',info.others?'다른 친구들 · '+info.others:'')
    text('closest',info.friend?info.friend+' · 친밀도 '+info.score+'/100 · 함께한 활동 '+info.count+'회':'새 친구를 알아가는 중')
    text('memory',info.memory)
    $('bondLevel').style.width=(info.score??0)+'%'
  }
}
