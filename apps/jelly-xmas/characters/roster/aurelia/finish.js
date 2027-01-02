// Preserve village bounce lighting and embroidery. Use the original vertex
// tint (before map and lighting) to distinguish gold trim in a merged batch.
const textile= `
  float goldMask=smoothstep(.14,.36,vColor.r-vColor.b)*smoothstep(.05,.18,vColor.g-vColor.b);
  float silkMask=smoothstep(.20,.68,vColor.b)*(1.-goldMask);
  vec3 eyeDir=normalize(vViewPosition);
  float edge=1.-clamp(dot(normal,eyeDir),0.,1.);
  vec3 halfDir=normalize(eyeDir+normalize(vec3(-.48,.77,.62)));
  float shine=max(dot(normal,halfDir),0.);
  vec3 thread=vec3(1.,.81,.58)*(pow(shine,56.)*.74+.24*edge*edge);
  vec3 satin=vec3(.95,.76,.94)*(.19*pow(shine,16.)+.13*edge*edge);
  float velvet=(1.-silkMask)*(1.-goldMask);
  outgoingLight+=velvet*vec3(.098,.045,.11)*edge*edge;
  outgoingLight+=thread*goldMask+satin*silkMask;
`
const pearl= `
  vec3 eyeDir=normalize(vViewPosition);
  float rim=1.-clamp(dot(normal,eyeDir),0.,1.);
  vec3 pearlescence=mix(vec3(.99,.77,.88),vec3(.56,.74,1.),smoothstep(.04,.70,rim));
  float band=max(0.,dot(normal,normalize(eyeDir+vec3(-.32,.56,.56))));
  outgoingLight*=vec3(1.18,1.02,.88);
  outgoingLight+=pearlescence*(.44*pow(band,22.)+.14*rim*rim);
`

function polish(material,key,code){
  const compile=material.onBeforeCompile
  material.onBeforeCompile=function(shader,renderer){
    compile.call(this,shader,renderer)
    shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',code+'\n#include <opaque_fragment>')
  }
  material.customProgramCacheKey=()=>key
}

export function dressFinish(kit,{body,sides}){
  if(!kit.actorMat)return
  const materials=new Map()
  for(const group of [body.getObjectByName('aureliaDress'),...sides.flatMap(({arm,foot})=>
    [arm.getObjectByName('upperSilk'),arm.getObjectByName('bell'),foot])]){
    group.traverse(node=>{
      if(!node.isMesh||!node.material.isMeshStandardMaterial||!node.material.vertexColors)return
      const base=node.material
      if(!materials.has(base)){
        const m=base.clone()
        m.onBeforeCompile=base.onBeforeCompile
        polish(m,'aurelia-silk-'+base.customProgramCacheKey(),textile)
        materials.set(base,m)
      }
      node.material=materials.get(base)
    })
  }
}

export function pearlFinish(material){
  material.roughness=.59
  polish(material,'aurelia-pearl',pearl)
}
