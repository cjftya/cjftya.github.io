// Positions use local head/torso coordinates. Left and right are the
// character's own sides when looking along +Z.
const sockets={
  crown:['head',0,.49,0],
  earL:['head',.34,.37,-.04],earR:['head',-.34,.37,-.04],
  wingL:['body',.19,.72,-.16],wingR:['body',-.19,.72,-.16],
  tail:['body',0,.413,-.19],
  handL:['left',0,-.076,.02],handR:['right',0,-.076,.02]
}
export function mounts({group},{head,body,sides}){
  const parents={head,body,left:sides[1].wrist,right:sides[0].wrist}
  const joints=new Map()
  function mount(key,offset=[0,0,0]){
    if(!Object.hasOwn(sockets,key)||joints.has(key))throw new Error('Unknown or occupied socket: '+key)
    const [parent,x,y,z]=sockets[key],node=parents[parent]
    const pivot=group(node,x+offset[0],y+offset[1],z+offset[2])
    pivot.name=key
    // Cancel fitted torso scale so a wing or tail can use its actual length.
    if(parent==='body')pivot.scale.set(1/node.scale.x,1/node.scale.y,1/node.scale.z)
    joints.set(key,pivot)
    return pivot
  }
  return {mount,joints}
}
