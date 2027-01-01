import {DataTexture,Float32BufferAttribute,LinearFilter,LinearMipmapLinearFilter} from 'three'

// One shared detail atlas. White margin for solid parts, woven hem at
// the bottom, longitudinal filaments above. The design supplies the dye.
const size=256
const pixels=new Uint8Array(size*size*4)
const wave=Math.sin
for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  const u=x/size,v=y/size
  let tone=1
  if(y>=68){
    const t=(y-68)/187
    const a=2*Math.PI*(u+.011*wave(7*t+u*12.566)+.007*wave(t*12))
    const gloss=Math.exp(-((t-.34+.032*wave(3*a))**2)*130)
    const strand=.5+.26*wave(23*a+2*t)+.16*wave(33*a-3*t)+.08*wave(49*a)
    tone=.778+.186*strand+.166*gloss-.084*Math.exp(-t*11)-.06*t*t
  }else if(y>=8&&y<60){
    const stitch=y>12&&y<16&&x%16<11
    tone=stitch?.53:.946-.07*Math.exp(-((y-18)**2)/8)+.025*wave(1.57*x)*wave(y*1.57)+.025*wave(y*.17)
  }
  const i=4*(y*size+x)
  pixels[i]=pixels[i+1]=pixels[i+2]=Math.min(255,Math.round(tone*255))
  pixels[i+3]=255
}
export const detailAtlas=new DataTexture(pixels,size,size)
detailAtlas.magFilter=LinearFilter
detailAtlas.minFilter=LinearMipmapLinearFilter
detailAtlas.generateMipmaps=true
detailAtlas.needsUpdate=true

// Unwrap the seam on each triangle, keeping shared normals at the cut.
export function detailUV(geometry,n,fabric=false){
  if(!geometry?.index)return
  const count=geometry.attributes.position.count,rows=count/n-1
  const indices=geometry.index.array,uv=new Float32Array(indices.length*2)
  for(let i=0;i<indices.length;i+=3){
    const seam=indices[i]%n===n-1||indices[i+1]%n===n-1||indices[i+2]%n===n-1
    for(let j=i;j<i+3;j++){
      const k=indices[j],u=k%n,t=Math.floor(k/n)/rows
      uv[j*2]=seam&&u===0?1:u/n
      uv[j*2+1]=fabric?(10+46*t)/256:(69+185*t)/256
    }
  }
  geometry.userData.detailUV=new Float32BufferAttribute(uv,2)
}

export function hairTools(kit){
  return {...kit,sweep(parent,color,points,n=16,subdivisions){
    const result=kit.sweep(parent,color,points,n,subdivisions)
    if(points.some(p=>p[3]>.036))detailUV(result?.geometry,n)
    return result
  }}
}
