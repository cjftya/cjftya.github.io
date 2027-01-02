import {BufferGeometry,Float32BufferAttribute,Mesh} from 'three'

// A single scalp layer in the same local units as the procedural cap.
// Keep the part attached to the skull while the outer locks move over it.
export function hairCrown(material){
  const columns=80,rows=44,positions=[0,218,-42],uv=[.5,.72],indices=[]
  for(let row=1;row<rows;row++){
    const t=row/rows
    for(let col=0;col<columns;col++){
      const a=2*Math.PI*col/columns
      const polar=t*Math.PI
      // Taper down to the original contour behind the ears and jaw.
      const volume=Math.max(0,Math.cos(polar*.82))
      const r=Math.sin(polar)
      const sweep=a+.16*r*Math.sin(a)
      const ridge=volume*r*r*(2.6*Math.cos(10*sweep)+1.2*Math.cos(17*sweep))
      positions.push((204+7*volume+ridge)*r*Math.sin(a),40+(169+9*volume+ridge)*Math.cos(polar),
        -42+(187+9*volume+ridge)*r*Math.cos(a))
      // Sample the shared silver atlas along the growth direction.
      uv.push(.5+.18*r*Math.sin(5*sweep),.72-.19*t)
      const here=1+(row-1)*columns+col,next=1+(row-1)*columns+(col+1)%columns
      if(row===1)indices.push(0,here,next)
      else indices.push(here-columns,here,next,here-columns,next,next-columns)
    }
  }
  const bottom=positions.length/3
  positions.push(0,-129,-42)
  uv.push(.5,.53)
  for(let col=0;col<columns;col++){
    const start=bottom-columns
    indices.push(start+col,bottom,start+(col+1)%columns)
  }
  const geometry=new BufferGeometry()
  geometry.setAttribute('position',new Float32BufferAttribute(positions,3))
  geometry.setAttribute('uv',new Float32BufferAttribute(uv,2))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()
  const mesh=new Mesh(geometry,material)
  mesh.name='Aurelia_Crown'
  return mesh
}
