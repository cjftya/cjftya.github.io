import {BufferAttribute,MeshBasicMaterial,Vector3} from 'three'

// Static batches are baked in world coordinates. Keep the local cross-section
// so the shader can widen a subpixel rail without moving either endpoint.
export function railSection(geometry,matrix,width){
  const p=geometry.attributes.position
  const section=new BufferAttribute(new Float32Array(p.count*4),4)
  const v=new Vector3()
  for(let i=0;i<p.count;i++){
    v.set(p.getX(i),0,p.getZ(i)).transformDirection(matrix)
    section.setXYZW(i,v.x,v.y,v.z,width)
  }
  geometry.setAttribute('section',section)
}

export function railFinish(color){
  const material=new MeshBasicMaterial({color,fog:false,toneMapped:false})
  const height={value:1}
  material.onBeforeRender=renderer=>{height.value=Math.max(1,renderer.domElement.height)}
  material.onBeforeCompile=shader=>{
    shader.uniforms.bufferHeight=height
    shader.vertexShader='attribute vec4 section; uniform float bufferHeight; varying float coverage;\n'+
      shader.vertexShader.replace('#include <begin_vertex>',`
        #include <begin_vertex>
        float depth=-(modelViewMatrix*vec4(position,1.)).z;
        float pixel=2.*depth/(bufferHeight*projectionMatrix[1][1]);
        float width=clamp(.93*pixel,section.w,section.w*2.5);
        transformed+=section.xyz*(width-section.w)*.70710678;
        coverage=section.w/width;
      `)
    shader.fragmentShader='varying float coverage;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
      outgoingLight*=mix(.20,1.,coverage);
      #include <opaque_fragment>
    `)
  }
  return material
}
