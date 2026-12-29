import {AdditiveBlending,InstancedBufferAttribute,InstancedBufferGeometry,Mesh,PlaneGeometry,ShaderMaterial,Vector3} from 'three'

// Only fixed lamps in the land subtree. Moving lanterns retain their local transforms.
export function festiveBatch(land,lights,texture,glint){
  const origins=[],colors=[],cycles=[],dynamic=[]
  const p=new Vector3(),scale=new Vector3()
  for(const light of lights){
    const {m,opacity,phase,speed}=light
    let parent=m.parent
    while(parent&&parent!==land)parent=parent.parent
    if(!parent){dynamic.push(light);continue}
    p.setFromMatrixPosition(m.matrixWorld)
    scale.setFromMatrixScale(m.matrixWorld)
    origins.push(p.x,p.y,p.z)
    m.material.color.toArray(colors,colors.length)
    cycles.push(scale.x,opacity,phase,speed)
    m.removeFromParent()
    m.material.dispose()
  }
  lights.length=0
  lights.push(...dynamic)
  const plane=new PlaneGeometry(1,1),g=new InstancedBufferGeometry()
  g.setIndex(plane.index)
  g.setAttribute('position',plane.attributes.position)
  g.setAttribute('uv',plane.attributes.uv)
  g.setAttribute('centre',new InstancedBufferAttribute(new Float32Array(origins),3))
  g.setAttribute('tint',new InstancedBufferAttribute(new Float32Array(colors),3))
  g.setAttribute('cycle',new InstancedBufferAttribute(new Float32Array(cycles),4))
  g.instanceCount=origins.length/3
  const clock=new Vector3()
  const material=new ShaderMaterial({
    uniforms:{pixels:{value:1},clock:{value:clock},halo:{value:texture},glint:{value:glint}},
    toneMapped:false,transparent:true,depthWrite:false,blending:AdditiveBlending,
    vertexShader:`attribute vec3 centre,tint;
      attribute vec4 cycle;
      uniform vec3 clock;
      uniform float pixels;
      varying vec4 shade;
      varying vec2 tex;
      varying float spark;
      void main(){
        float wave=.5+.5*sin(clock.x*cycle.w+cycle.z);
        spark=pow(max(0.,wave),16.);
        float chase=clock.z*pow(max(0.,.5+.5*cos(4.*clock.x-cycle.z*.14)),4.);
        shade=vec4(tint,min(1.,cycle.y*(clock.y*(.39+.54*wave+.38*spark)+.6*chase)));
        vec4 pos=modelViewMatrix*vec4(centre,1.);
        // Keep the halo sampled across several pixels. Conserve its
        // integrated brightness and drop star detail below readable size.
        float size=cycle.x*(.81+.21*wave+.35*spark+.41*chase);
        float unit=max(.001,-pos.z)/(pixels*projectionMatrix[1][1]);
        float width=max(size,3.*unit);
        shade.a*=size*size/(width*width);
        spark=smoothstep(.18,.65,spark)*smoothstep(4.,12.,size/unit);
        pos.xy+=position.xy*width;
        tex=uv;
        gl_Position=projectionMatrix*pos;
      }`,
    fragmentShader:`uniform sampler2D halo,glint;
      varying vec4 shade;
      varying vec2 tex;
      varying float spark;
      void main(){
        gl_FragColor=shade*mix(texture2D(halo,tex),texture2D(glint,tex),spark);
        #include <colorspace_fragment>
      }`
  })
  const mesh=new Mesh(g,material)
  mesh.name='Village lights'
  mesh.frustumCulled=false
  land.add(mesh)
  return (t,warmth,chase,height=2)=>{
    material.uniforms.pixels.value=Math.max(1,height*.5)
    clock.set(t,warmth,chase)
  }
}
