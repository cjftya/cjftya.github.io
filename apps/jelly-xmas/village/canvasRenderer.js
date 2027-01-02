import * as T from 'three'
import {detailAtlas} from '../characters/surface.js'

const {sin,PI:pi}=Math

// The renderer is created before the village. Read scene resources only
// when rendering so the weather and selected lineup always match this frame.
export function createCanvasRenderer(canvas,resources){
  const ctx=canvas.getContext('2d')
  let w,h,img,depth,data,surfaceIds,background=null

  // Keep the animated sleeves aligned with the hands on the software path.
  const sleevePositions=new WeakMap(),vertex=new T.Vector3()
  function skinSleeve(mesh,base){
    let out=sleevePositions.get(mesh)
    if(!out){
      out=base.clone()
      sleevePositions.set(mesh,out)
    }
    for(let i=0;i<base.count;i++){
      mesh.applyBoneTransform(i,vertex.fromBufferAttribute(base,i))
      out.setXYZ(i,vertex.x,vertex.y,vertex.z)
    }
    return out
  }

  function setSize(width,height){
    background=null
    const scale=Math.min(1,1024/width,1100/height,Math.sqrt(540000/(width*height)))
    w=canvas.width=Math.floor(scale*width)
    h=canvas.height=Math.floor(scale*height)
    surfaceIds=new Uint8Array(w*h)
    img=ctx.createImageData(w,h)
    depth=new Float32Array(w*h)
    data=new Uint32Array(img.data.buffer)
  }

  function setAnimationLoop(update){
    let last=-100
    function frame(time){
      if(time-last>45){
        last=time
        update(time)
      }
      requestAnimationFrame(frame)
    }
    requestAnimationFrame(frame)
  }

  function render(scene,camera){
    const {glass,grid,water,patches,dome,domeRadius,shellFade,navigation,
      glintMap,motes,snowWide,flakes,diameters,season}=resources()
    scene.updateMatrixWorld();camera.updateMatrixWorld()
    let vp=new T.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse),proj=new T.Matrix4(),a=new T.Vector3,b=a.clone(),c=a.clone(),ab=a.clone(),ac=a.clone(),col=new T.Color
    let frustum=new T.Frustum().setFromProjectionMatrix(vp),lamps=[],over=[]
    surfaceIds.fill(0)
    // Reserve a non-water surface ID for portraits with painted shading.
    const paintedFace=255
    depth.fill(2);data.fill(0)
    scene.traverseVisible(m=>{if(m.isPointLight)lamps.push([m.getWorldPosition(new T.Vector3),m.intensity])})
    const focal=h*.5*camera.projectionMatrix.elements[5]
    const nearDepth=1-10/camera.near
    function project(v){v.applyMatrix4(vp);v.z=1+10*(v.z+camera.projectionMatrix.elements[10])/(-camera.projectionMatrix.elements[14]);v.x=(1+v.x)*w*.5;v.y=(1-v.y)*h*.5;return v}
    const fixed=[],animated=[]
    scene.traverseVisible(m=>{
      if(!m.isMesh||m.material.transparent){if(m.isSprite||m.isPoints||m.isLineSegments||m===glass)over.push(m);return}
      if(!frustum.intersectsObject(m))return
      ;(m.userData.fixed?fixed:animated).push(m)
    })
    // Interpolate vertex light across rounded character parts in the CPU renderer.
    const normal=new T.Vector3()
    function softLight(normals,i,matrix){
      normal.fromBufferAttribute(normals,i).transformDirection(matrix)
      const {x,y,z}=normal
      return .92+.21*(.52*x+.78*y+.35*z)+.07*Math.max(0,-.53*x+.55*y-.65*z)
    }
    // glTF stores its UV origin at the top left. Cache the decoded atlas once.
    function strands(mat){
      if(mat.userData.atlas)return mat.userData.atlas
      const image=mat.map.image,canvas=document.createElement('canvas')
      canvas.width=image.width
      canvas.height=image.height
      const ctx=canvas.getContext('2d')
      ctx.drawImage(image,0,0)
      const pixels=new Uint32Array(ctx.getImageData(0,0,image.width,image.height).data.buffer)
      return mat.userData.atlas={size:image.width,read:()=>pixels,hair:true}
    }
    function raster(m){
      let g=m.geometry,p=g.attributes.position,ix=g.index?.array,n=ix?ix.length:p.count,M=m.matrixWorld,mat=m.material
      if(m.isSkinnedMesh&&['bell','upperSilk','mantle'].includes(m.parent.name))p=skinSleeve(m,p)
      const portrait=mat.userData.strands&&mat.map?strands(mat):mat.userData.portrait,texels=portrait?.read(),uv=g.attributes.uv
      // Static land has world-space vertices. Cache its camera-independent face
      // lighting and only shade triangles which can cover a pixel in this view.
      const baked=m.userData.fixed?(m.userData.baked??=new Uint32Array(n/3)):null
      const coords=p.array,screen=vp.elements
      const sa=new T.Vector3(),sb=new T.Vector3(),sc=new T.Vector3()
      function projectStatic(out,k){
        const x=coords[k],y=coords[k+1],z=coords[k+2]
        const d=screen[3]*x+screen[7]*y+screen[11]*z+screen[15]
        if(d<camera.near)return false
        out.x=(1+(screen[0]*x+screen[4]*y+screen[8]*z+screen[12])/d)*w*.5
        out.y=(1-(screen[1]*x+screen[5]*y+screen[9]*z+screen[13])/d)*h*.5
        out.z=1-10/d
        return true
      }
      for(let i=0;i<n;i+=3){
        let R=0,G=0,B=0
        const cached=baked&&baked[i/3]
        if(baked){
          const k=i*3
          if(!projectStatic(sa,k)||!projectStatic(sb,k+3)||!projectStatic(sc,k+6))continue
          if((sb.x-sa.x)*(sc.y-sa.y)>(sc.x-sa.x)*(sb.y-sa.y)&&mat.side!==T.DoubleSide)continue
          if(Math.ceil(Math.min(sa.x,sb.x,sc.x))>Math.min(w-1,Math.max(sa.x,sb.x,sc.x))||
          Math.ceil(Math.min(sa.y,sb.y,sc.y))>Math.min(h-1,Math.max(sa.y,sb.y,sc.y))||
          Math.max(sa.x,sb.x,sc.x)<0||Math.max(sa.y,sb.y,sc.y)<0)continue
        }
        if(cached){
          R=cached&255;G=(cached>>8)&255;B=(cached>>16)&255
        }else{
          a.fromBufferAttribute(p,ix?ix[i]:i).applyMatrix4(M);b.fromBufferAttribute(p,ix?ix[i+1]:i+1).applyMatrix4(M);c.fromBufferAttribute(p,ix?ix[i+2]:i+2).applyMatrix4(M)
          ab.subVectors(b,a);ac.subVectors(c,a);ab.cross(ac)
          if(mat.side!==T.DoubleSide && ab.dot(ac.subVectors(camera.position,a))<0)continue
          ab.normalize()
          if(mat.color){
            col.copy(mat.color)
            if(mat.userData.coat)col.fromBufferAttribute(g.attributes.color,i)
            if(mat.userData.drop)col.multiplyScalar(1.2).addScalar(.12*(1-ab.dot(ac.copy(camera.position).sub(a).normalize()))**2)
            if(mat.userData.jewel){
              const colors=g.attributes.color
              col.setRGB(0,0,0)
              for(let j=i;j<i+3;j++){col.r+=colors.getX(j)/3;col.g+=colors.getY(j)/3;col.b+=colors.getZ(j)/3}
              const rim=(1-Math.max(0,ab.dot(ac.copy(camera.position).sub(a).normalize())))**2
              col.addScalar(.25*rim+.02)
            }
            if(!mat.isMeshBasicMaterial){
              let key=Math.max(0,.52*ab.x+.78*ab.y+.35*ab.z),rim=Math.max(0,-.53*ab.x+.55*ab.y-.65*ab.z)
              let l=0
              for(let j=0;j<lamps.length;j++){let L=lamps[j],d=L[0].distanceToSquared(a);if(d<13)l+=L[1]*Math.max(0,1-d/13)/((1+d)*4)}
              if(ab.y>.965&&a.y<.25&&mat.userData.winter==="snow")l=0;col.r*=.161+.36*key+.17*rim+.8*l;col.g*=.126+.27*key+.237*rim+.395*l;col.b*=.355+.29*key+.78*rim+.125*l
              if(mat.userData.coat)col.multiplyScalar(1.09)
              if(mat.userData.actor){
                const color=g.attributes.color
                col.setRGB(color.getX(i)*(.87+.18*l),color.getY(i)*(.8+.1*l),color.getZ(i)*(.91+.06*l))
              }
              const kind=mat.userData.winter
              if(kind){
                const X=Math.round(72+(a.x+b.x+c.x)*2/3),Y=Math.round(10+(a.y+b.y+c.y)*2/3),Z=Math.round(68+(a.z+b.z+c.z)*2/3)
                const idx=4*(X+144*(Y+40*Z)),s=(kind==='snow'?.39:.36)/255
                if(kind==='stone')col.multiplyScalar(1+.172*sin(ab.x*6.4+ab.y*3.3+ab.z*5.7))
                if(kind==='snow')col.addScalar(.037*rim)
                if(X>=0&&X<144&&Z>=0&&Z<136&&Y>=0&&Y<40){col.multiplyScalar(1-grid[idx+3]/410);col.r+=s*grid[idx];col.g+=s*grid[idx+1];col.b+=s*grid[idx+2]}
              }
            }
            col.convertLinearToSRGB();R=Math.min(255,col.r*255);G=Math.min(255,col.g*255);B=Math.min(255,col.b*255)}
          if(baked)baked[i/3]=0xff000000|R|G<<8|B<<16
        }
        if(baked){a.copy(sa);b.copy(sb);c.copy(sc)}
        else{project(a);project(b);project(c)}
        if(a.z>=1||b.z>=1||c.z>=1)continue
        if(mat.color&&!mat.isMeshBasicMaterial){
          const fog=Math.max(0,Math.min(.51,(10/(1-a.z)-camera.userData.orbit+2)/40))
          R+=(120-R)*fog;G+=(94-G)*fog;B+=(183-B)*fog
        }
        let X=b.x-a.x,Y=b.y-a.y,U=c.x-a.x,V=c.y-a.y,D=X*V-U*Y
        if(Math.abs(D)<.001||(D>0&&mat.side!==T.DoubleSide))continue
        let left=Math.max(0,Math.ceil(Math.min(a.x,b.x,c.x))),right=Math.min(w-1,Math.max(a.x,b.x,c.x)),top=Math.max(0,Math.ceil(Math.min(a.y,b.y,c.y))),bottom=Math.min(h-1,Math.max(a.y,b.y,c.y))
        if(left>right||top>bottom)continue
        let color=0xff000000|R|G<<8|B<<16,dx=V/D,dy=-Y/D
        let lightA=0,duLight=0,dvLight=0,ru=0,rv=0,gu=0,gv=0,bu=0,bv=0
        if(portrait?.hair){
          const normals=g.attributes.normal
          lightA=softLight(normals,ix?ix[i]:i,M)
          duLight=softLight(normals,ix?ix[i+1]:i+1,M)-lightA
          dvLight=softLight(normals,ix?ix[i+2]:i+2,M)-lightA
        }
        if(mat.userData.actor){
          const normals=g.attributes.normal,rgb=g.attributes.color.array,k=i*3
          // The CPU path also interpolates baked hair reflections over each triangle.
          if(rgb[k]!==rgb[k+3]||rgb[k]!==rgb[k+6]||rgb[k+1]!==rgb[k+4]||rgb[k+1]!==rgb[k+7]||rgb[k+2]!==rgb[k+5]||rgb[k+2]!==rgb[k+8]){
            const sr=.45*R/(rgb[k]+.006),sg=.45*G/(rgb[k+1]+.006),sb=.45*B/(rgb[k+2]+.006)
            ru=(rgb[k+3]-rgb[k])*sr;rv=(rgb[k+6]-rgb[k])*sr
            gu=(rgb[k+4]-rgb[k+1])*sg;gv=(rgb[k+7]-rgb[k+1])*sg
            bu=(rgb[k+5]-rgb[k+2])*sb;bv=(rgb[k+8]-rgb[k+2])*sb
          }
          lightA=softLight(normals,i,M)
          duLight=softLight(normals,i+1,M)-lightA
          dvLight=softLight(normals,i+2,M)-lightA
        }
        for(let y=top;y<=bottom;y++){
          let u=((left-a.x)*V-(y-a.y)*U)/D,v=((y-a.y)*X-(left-a.x)*Y)/D
          for(let x=left,j=y*w+left;x<=right;x++,j++,u+=dx,v+=dy){
            if(u<-.00001||v<-.00001||u+v>1.00001)continue
            let z=a.z+u*(b.z-a.z)+v*(c.z-a.z)
            if(z<nearDepth||z>=depth[j])continue;depth[j]=z
            surfaceIds[j]=portrait?.paintedShade?paintedFace:m.userData.poolId||0
            if(portrait){
              const ia=ix?ix[i]:i,ib=ix?ix[i+1]:i+1,ic=ix?ix[i+2]:i+2,N=portrait.size
              const tx=(1-u-v)*uv.getX(ia)+u*uv.getX(ib)+v*uv.getX(ic)
              const ty=(1-u-v)*uv.getY(ia)+u*uv.getY(ib)+v*uv.getY(ic)
              const sample=texels[Math.min(N-1,Math.max(0,(portrait.hair?ty:1-ty)*N|0))*N+Math.min(N-1,Math.max(0,tx*N|0))]
              if(portrait.hair){
                const f=1.14*(lightA+u*duLight+v*dvLight)
                data[j]=0xff000000|Math.min(255,(sample&255)*f)|Math.min(255,((sample>>8)&255)*f)<<8|Math.min(255,((sample>>16)&255)*f)<<16
              }else data[j]=sample
            }else if(lightA){
              let f=lightA+u*duLight+v*dvLight
              if(mat.map===detailAtlas&&uv&&uv.getY(i)>0){
                const tx=(1-u-v)*uv.getX(i)+u*uv.getX(i+1)+v*uv.getX(i+2)
                const ty=(1-u-v)*uv.getY(i)+u*uv.getY(i+1)+v*uv.getY(i+2)
                f*=.55+.45*detailAtlas.image.data[4*((ty*255|0)*256+(tx*255|0))]/255
              }
              data[j]=0xff000000|Math.min(255,(R+ru*u+rv*v)*f)|Math.min(255,(G+gu*u+gv*v)*f)<<8|Math.min(255,(B+bu*u+bv*v)*f)<<16
            }else if(mat.color)data[j]=color
            else data[j]=0xffac5428
    }}}}
    if(background&&background.matrix.equals(vp)){
      data.set(background.color);depth.set(background.depth)
    }else{
      for(const item of fixed)raster(item)
      if(!background)background={matrix:new T.Matrix4(),color:new Uint32Array(data.length),depth:new Float32Array(depth.length)}
      background.matrix.copy(vp);background.color.set(data);background.depth.set(depth)
    }
    for(const item of animated)raster(item)
    // Use the visible bank as a reflection source on the CPU.
    const tm=water.uniforms.time.value
    for(let x=0;x<w;x++){
      let shore=-1,level=0
      for(let y=0,j=x;y<h;y++,j+=w){
        if(!surfaceIds[j]||surfaceIds[j]===paintedFace)continue
        if(level!==surfaceIds[j]){level=surfaceIds[j];shore=y}
        const wave=sin(y*1.45+sin(x*.087+2*tm)+tm)+sin(y*.33+x*.06-tm)
        const source=Math.max(0,Math.min(shore-1,Math.floor(shore-(y-shore)*.72+wave*3)))
        const pixel=data[source*w+x]||0xff8a4623
        const stripe=12*wave+41*sin(x*.032+.2*wave+sin(y*.22)*.21)**8
        const R=10+stripe+(pixel&255)*.44
        const G=43+stripe+(pixel>>8&255)*.48
        const B=102+stripe+(pixel>>16&255)*.49
        data[j]=0xff000000|Math.max(0,R)|Math.min(255,G)<<8|Math.min(255,B)<<16
    }}
    // Screen-space contact shading for the software preview.
    // Fixed screen-space probes over-darken the curves of nearby faces.
    const contactStrength=T.MathUtils.smoothstep(camera.userData.orbit,2.3,10)
    const probes=[1,-1,w,-w,4,-4,4*w,-4*w,9+w*6,-9+w*6,9-w*6,-9-w*6]
    for(let j=w*7;j<depth.length-w*7;j++){
      if(depth[j]===2||surfaceIds[j]===paintedFace)continue
      let occ=0
      for(let k=0;k<12;k++){
        let dz=depth[j]-depth[j+probes[k]]
        if(dz>(k<4?.00053:k<8?.0021:.005)&&dz<.026)occ+=.061*(1-dz*29)
      }
      if(occ){occ*=.15+.85*contactStrength;let c=data[j];data[j]=0xff000000|((c&255)*(1-occ))|((c>>8&255)*(1-occ))<<8|((c>>16&255)*(1-occ*.64))<<16}
    }
    for(const m of patches){
      if(!m.visible)continue
      const q=project(a.copy(m.position)),radius=m.geometry.parameters.width/2
      const scale=focal*(1-q.z)/10,rx=scale*radius
      const height=Math.max(rx*.12,rx*Math.abs(camera.position.y-m.position.y)*(1-q.z)/10)
      const slope=10*camera.matrixWorld.elements[5]/(focal*Math.max(.1,camera.position.y-m.position.y))
      const tint=col.copy(m.material.color).convertLinearToSRGB(),add=m.material.blending===T.AdditiveBlending
      for(let y=Math.max(0,Math.floor(q.y-height));y<Math.min(h,q.y+height);y++){
        for(let x=Math.max(0,Math.floor(q.x-rx));x<Math.min(w,q.x+rx);x++){
          const j=y*w+x,dist=((x-q.x)/rx)**2+((y-q.y)/height)**2
          if(dist>1)continue
          const fade=Math.max(0,1-Math.abs(depth[j]-q.z+(y-q.y)*slope)/.012)
          if(!fade)continue
          const f=fade*(1-Math.sqrt(dist))**2*m.material.opacity,c=data[j],k=add?1:1-f
          data[j]=0xff000000|Math.min(255,(c&255)*k+255*tint.r*f)|Math.min(255,(c>>8&255)*k+255*tint.g*f)<<8|Math.min(255,(c>>16&255)*k+255*tint.b*f)<<16
        }
      }
    }
    ctx.putImageData(img,0,0);ctx.save();ctx.globalCompositeOperation='lighter'
    for(let m of over){
      if(m===glass){
        const pos=dome.attributes.position
        for(let i=0;i<pos.count;i+=3){
          a.fromBufferAttribute(pos,i);b.fromBufferAttribute(pos,i+1);c.fromBufferAttribute(pos,i+2)
          if(a.y<domeRadius*.39)continue
          ab.subVectors(b,a).cross(ac.subVectors(c,a)).normalize()
          const f=ab.dot(ac.copy(camera.position).sub(m.position).sub(a).normalize())
          if(f<0||f>.64)continue
          ctx.globalAlpha=.66*(1-f)**2.46*T.MathUtils.smoothstep(a.y/domeRadius,.34,.89)*shellFade.value
          ctx.fillStyle=i%2?'#9465ff':'#696dee'
          project(a.add(m.position));project(b.add(m.position));project(c.add(m.position))
          ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.lineTo(c.x,c.y);ctx.closePath();ctx.fill();ctx.strokeStyle="#b1a4ff";ctx.stroke()
        }
        continue
      }

      if(m.isSprite){
        project(m.getWorldPosition(a));let s=m.getWorldScale(b).x*focal*(1-a.z)/20;if(!Number.isFinite(s)||s<=0||a.x<-s||a.x>w+s||a.y<-s||a.y>h+s||a.z>depth[(a.y|0)*w+(a.x|0)]+.01)continue
        let grad=ctx.createRadialGradient(a.x,a.y,0,a.x,a.y,s);let C='#'+m.material.color.getHexString();grad.addColorStop(0,C);grad.addColorStop(.36,C+'45');grad.addColorStop(1,C+'00');ctx.fillStyle=grad;ctx.globalAlpha=m.material.opacity*(navigation.lineup?.28:1);ctx.fillRect(a.x-s,a.y-s,2*s,2*s)
        if(m.userData.flash>.4){
          ctx.globalAlpha=.73*m.userData.flash
          ctx.drawImage(glintMap.image,a.x-s,a.y-s,2*s,2*s)
        }
      }else{let p=m.geometry.attributes.position;ctx.fillStyle=ctx.strokeStyle='white';ctx.globalAlpha=m===motes?.88:m.isPoints?.72*(1-.51*snowWide.value):.026;ctx.beginPath()
        for(let i=0,n=m===flakes?flakes.geometry.drawRange.count:p.count;i<n;i++){project(a.fromBufferAttribute(p,i).applyMatrix4(m.matrixWorld));if(m.isPoints){if(a.z>.41&&a.z<1&&a.z<depth[(a.y|0)*w+(a.x|0)]){let rad=m===flakes?.5*(1-.19*snowWide.value)*diameters[i]*Math.min(1.14,Math.max(.66,2.5*(1-a.z))):.85
              if(m===flakes&&diameters[i]>3.5){
                ctx.moveTo(a.x,a.y-rad);ctx.lineTo(a.x+rad*.88,a.y);ctx.lineTo(a.x,a.y+rad);ctx.lineTo(a.x-rad*.88,a.y);ctx.closePath()
              }else{ctx.moveTo(a.x+rad,a.y);ctx.arc(a.x,a.y,rad,0,2*pi)}}}else if(i%2)ctx.lineTo(a.x,a.y);else ctx.moveTo(a.x,a.y)}if(m.isPoints)ctx.fill();else ctx.stroke()}}
    ctx.restore()

    ctx.save()
    ctx.globalCompositeOperation='source-atop'
    ctx.fillStyle=season.night>.3?'#21184f':season.dusk>season.dawn?'#ff9567':'#96ddff'
    ctx.globalAlpha=.09*Math.max(season.dusk,season.dawn,season.night)
    ctx.fillRect(0,0,w,h)
    ctx.restore()
  }
  return {domElement:canvas,setPixelRatio(){},setSize,setAnimationLoop,render}
}
