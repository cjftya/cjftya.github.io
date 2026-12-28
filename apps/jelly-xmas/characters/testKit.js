import {Group,Mesh,CylinderGeometry} from 'three'
import {softForms} from './forms.js'

function place(parent,node,x=0,y=0,z=0){
  parent.add(node)
  node.position.set(x,y,z)
  return node
}
const mesh=(parent,geometry,color,...xyz)=>place(parent,new Mesh(geometry),...xyz)
export const kit={world:new Group(),mesh,...softForms(mesh),combinePet(){},pool:()=>new Group(),
  group:(parent,...xyz)=>place(parent,new Group(),...xyz),
  cone:(p,c,x,y,z,b,h,t=0,n=18)=>mesh(p,new CylinderGeometry(t,b,h,n),c,x,y,z)}
