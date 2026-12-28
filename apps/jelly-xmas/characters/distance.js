import {BufferGeometry,BufferAttribute} from 'three'

// Reuse sampled vertices from the finished, coloured mesh, including its folds.
// All indices here refer to the unindexed buffer produced by rigid batching.
const patterns=new Map()
export function samplePattern(source){
  const sphere=source.type==='SphereGeometry'
  const n=sphere?source.parameters.widthSegments:source.userData.columns
  if(!n||!source.index)return null
  const rows=sphere?source.parameters.heightSegments:source.attributes.position.count/n-1
  const reverse=!sphere&&source.index.array[1]===n
  const key=[sphere,n,rows,reverse].join('/')
  if(patterns.has(key))return patterns.get(key)
  const index=source.index.array,lookup=new Int32Array(source.attributes.position.count)
  lookup.fill(-1)
  for(let i=0;i<index.length;i++)lookup[index[i]]=i
  const span=sphere?n+1:n
  const result=[],dx=n>=30?4:n>=12?2:1,dy=rows>=18?3:2
  for(let row=0;row<rows;row+=dy){
    const end=Math.min(rows,row+dy)
    for(let j=0;j<n;j+=dx){
      const k=Math.min(n,j+dx)%(sphere?n+1:n)
      const a=lookup[row*span+j],b=lookup[row*span+k]
      const c=lookup[end*span+j],d=lookup[end*span+k]
      if(sphere){
        if(row>0)result.push(b,a,d)
        if(end<rows)result.push(a,c,d)
      }else if(reverse)result.push(a,c,b,b,c,d)
      else result.push(a,b,c,b,d,c)
    }
  }
  patterns.set(key,result)
  return result
}

export function distantMesh(full,sources){
  const indices=[]
  let start=0
  for(const source of sources){
    const count=source.index?.count??source.attributes.position.count
    const pattern=samplePattern(source)
    if(pattern)for(const i of pattern)indices.push(start+i)
    else for(let i=0;i<count;i++)indices.push(start+i)
    start+=count
  }
  if(indices.length>=start*.85)return
  const coarse=new BufferGeometry()
  for(const name of ['position','normal','color']){
    const src=full.attributes[name].array,out=new Float32Array(indices.length*3)
    for(let i=0;i<indices.length;i++){
      const k=indices[i]*3
      out[i*3]=src[k];out[i*3+1]=src[k+1];out[i*3+2]=src[k+2]
    }
    coarse.setAttribute(name,new BufferAttribute(out,3))
  }
  return coarse
}

export function distanceControl(root,material){
  const parts=[]
  root.traverse(node=>{
    if(node.userData.coarse)parts.push({node,geometry:node.geometry,original:node.material})
  })
  let far=false
  return camera=>{
    const pixels=root.scale.y*2.25*camera.projectionMatrix.elements[5]/(2*Math.max(1,camera.position.distanceTo(root.position)))
    const next=pixels<(far?.165:.13)
    if(next===far)return
    far=next
    for(const {node,geometry,original} of parts){
      node.geometry=far?node.userData.coarse:geometry
      node.material=far?material:original
    }
  }
}
