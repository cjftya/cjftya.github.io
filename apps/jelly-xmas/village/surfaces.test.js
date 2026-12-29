import test from 'node:test'
import assert from 'node:assert/strict'
import {Group,Vector3} from 'three'
import {roads} from './areas/roads.js'
import {resort} from './areas/resort.js'
import {shops} from './areas/shops.js'
import {seating} from './areas/seating.js'

// Compare actual box faces in world space. Contact along an edge is fine.
// Overlapping faces that share a depth and have different colours are not.
function checkFaces(build){
  const boxes=[],land=new Group()
  function group(parent,x=0,y=0,z=0){
    const node=new Group()
    node.position.set(x,y,z)
    parent.add(node)
    return node
  }
  function box(parent,color,x,y,z,w,h,d){
    const node=group(parent,x,y,z)
    boxes.push({node,color,half:[w/2,h/2,d/2]})
    return node
  }
  const noop=()=>{}
  build({land,group,box,wood:'wood',dark:'dark',snow:'snow',hot:'hot',gold:'gold',
    cone:()=>new Group(),ball:noop,stone:noop,beam:noop,twinkle:noop,terrace:noop,pool:noop,pine:noop,lamp:noop,garland:noop})
  land.updateMatrixWorld()
  const planes=new Map()
  for(const {node,color,half} of boxes){
    const axes=[0,1,2].map(i=>new Vector3().setFromMatrixColumn(node.matrixWorld,i))
    for(let i=0;i<3;i++)for(const sign of [-1,1]){
      const normal=axes[i].clone().multiplyScalar(sign)
      if(normal.y<-.1)continue
      const center=new Vector3().setFromMatrixPosition(node.matrixWorld).addScaledVector(normal,half[i])
      const key=[...normal,center.dot(normal)].map(v=>Math.round(v*1e5)).join()
      const basis=axes.filter((_,j)=>j!==i)
      const radius=axis=>axes.reduce((r,v,j)=>r+half[j]*Math.abs(v.dot(axis)),0)
      const faces=planes.get(key)??[]
      for(const face of faces){
        if(face.color===color)continue
        const delta=center.clone().sub(face.center)
        const separated=[...basis,...face.basis].some(axis=>
          Math.abs(delta.dot(axis))>=radius(axis)+face.radius(axis)-1e-5)
        assert.ok(separated,`${color} and ${face.color} overlap at ${center.toArray()}`)
      }
      faces.push({center,basis,radius,color})
      planes.set(key,faces)
    }
  }
  assert.ok(boxes.length)
}
for(const build of [roads,resort,shops,seating]){
  test(build.name+' avoids coplanar colour seams',()=>checkFaces(build))
}
