import {BufferGeometry,Vector3,Color,Float32BufferAttribute} from 'three'

// Model sheet coordinates: width, height from the top, depth, two radii.
// Each curl has its own tapered spine, darker roots and a satin highlight.
export function hair(kit,{skull}){
  const cap=kit.group(skull)
  cap.scale.setScalar(1/395)
  const back=kit.group(cap)
  const front=kit.group(cap)
  front.name='fringeFallback'
  back.name='silverWaves'
  const shade=new Color(0x56375e),middle=new Color(0xc7a2ce),shine=new Color(0xfff6ff)
  // Fit the section to the projected tangent. The width follows the wave
  // instead of twisting the highlight around a tube at each inflection.
  function lock(points,depth=.5,parent=front){
    const outer=parent===front||points[1][2]>-45
    const n=points.some(p=>p[3]>32)?(outer?24:12):12
    const {geometry:g}=kit.sweep(parent,0xffffff,points.map(([x,y,z,w,d=w*.68])=>
      [x,370-y,z,w,d]),n,outer?5:3)
    const pos=g.attributes.position,rows=pos.count/n,colors=new Float32Array(pos.count*3)
    const c=new Color(),axis=new Vector3(),across=new Vector3(),normal=new Vector3()
    const centers=[],widths=[],heights=[]
    for(let j=0;j<rows;j++){
      const center=new Vector3(),p=new Vector3()
      for(let i=0;i<n;i++)center.add(p.fromBufferAttribute(pos,j*n+i))
      centers.push(center.divideScalar(n))
      widths.push(p.fromBufferAttribute(pos,j*n).distanceTo(center))
      heights.push(p.fromBufferAttribute(pos,j*n+n/4).distanceTo(center))
    }
    const phase=points[1][0]*.033
    for(let j=0;j<rows;j++){
      axis.subVectors(centers[Math.min(j+1,rows-1)],centers[Math.max(0,j-1)]).normalize()
      // Bias the frame toward the viewer, but preserve depth through
      // sideways bends to avoid a collapsed profile.
      across.set(-axis.y,axis.x,0).normalize()
      normal.crossVectors(axis,across)
      const roll=.26*Math.sin(j/(rows-1)*5+phase)
      across.applyAxisAngle(axis,roll)
      normal.crossVectors(axis,across)
      const t=j/(rows-1),center=centers[j]
      const tip=Math.min(1,t*8,(1-t)*8)
      for(let i=0;i<n;i++){
        const a=i*2*Math.PI/n,x=Math.cos(a),z=Math.sin(a)
        const strand=a+.042*Math.sin(t*8+phase)
        const groove=Math.pow(.5+.5*Math.cos(9*strand+phase),4)
        const u=widths[j]*x,v=heights[j]*z*(1-.093*groove)
        const k=j*n+i
        pos.setXYZ(k,center.x+u*across.x+v*normal.x,center.y+u*across.y+v*normal.y,center.z+v*normal.z)
        const edge=Math.abs(z),glint=Math.exp(-((x-.19)**2)*37)
        const band=Math.pow(.5+.5*Math.cos(15*t+phase+1.8*x),6)
        c.copy(shade).lerp(middle,Math.min(1,(.17+.94*edge)*depth))
        const light=depth*edge*(.30+.51*glint+.71*band+.09*Math.cos(13*strand))
        const silk=Math.pow(.5+.5*Math.cos(22*t+2*x+phase),8)
        c.lerp(shine,Math.min(1,light*depth)).multiplyScalar((1-.3*groove)*(.76+.24*tip)*(1+.34*silk*edge))
        c.toArray(colors,k*3)
      }
    }
    g.setAttribute('color',new Float32BufferAttribute(colors,3))
    g.computeVertexNormals()
    // Fine highlight ribbons trace the same cross-sections as the lock.
    // Taper both ends, and seat each ribbon just above the strand surface.
    if(depth<.80||n<24||parent===back)return
    const vertices=[],tints=[],indices=[]
    const glow=new Color(0xfff1ff),cool=new Color(0xe1c5ef)
    for(const [offset,radius] of [[-.54,.019],[-.41,.034],[.29,.014]]){
      for(let j=0;j<rows;j++){
        const t=j/(rows-1),strength=Math.sin(Math.PI*t)**2
        const band=Math.pow(.5+.5*Math.cos(17*t+phase),3)
        const mid=offset+.087*Math.sin(7*t+phase)
        for(const side of [-1,1]){
          const angle=Math.acos(mid+radius*strength*side*(.6+band))
          const u=n*angle/(2*Math.PI),a=j*n+Math.floor(u),b=a+1
          const point=new Vector3().fromBufferAttribute(pos,a)
          point.lerp(axis.fromBufferAttribute(pos,b),u%1)
          point.addScaledVector(normal.fromBufferAttribute(g.attributes.normal,a),.88)
          vertices.push(point.x,point.y,point.z)
          c.copy(cool).lerp(glow,band).multiplyScalar(.76+.46*band).toArray(tints,tints.length)
        }
        const k=vertices.length/3-2
        if(j)indices.push(k-2,k,k-1,k-1,k,k+1)
      }
    }
    const lines=new BufferGeometry()
    lines.setAttribute('position',new Float32BufferAttribute(vertices,3))
    lines.setAttribute('color',new Float32BufferAttribute(tints,3))
    lines.setIndex(indices)
    lines.computeVertexNormals()
    kit.mesh(parent,lines,'#ffefff',0,0,0)
  }
  kit.oval(cap,0xa18aad,0,40,-42,201,166,184)
  for(const s of [-1,1]){
    kit.oval(cap,0xffc5b6,s*162,-45,49,27,36,21)
    kit.oval(cap,0xe99f98,s*164,-45,65,15,22,9)
    // The crown flows into the full length. Stagger the turns and tips
    // around the skull so the silhouette holds up in profile.
    for(let i=0;i<5;i++){
      const a=(i+.41)*.31,dx=Math.sin(a),dz=-Math.cos(a)
      const wave=Math.cos(i*1.9+s)
      lock([[s*dx*12,178,dz*32,18],[s*dx*105,209,dz*131,56,58],
        [s*dx*163,311,dz*179-35,72,53],[s*dx*161,462,dz*174-49,77,59],
        [s*(dx*227+18*wave),619+36*wave,dz*180-55,81,56],
        [s*(dx*197-30*wave),753+31*wave,dz*162-64,70,58],
        [s*(dx*249+17*wave),860-22*wave,dz*150-77,45,41],
        [s*(dx*252-20),928+47*wave,dz*131-67,20,17],
        [s*(dx*196-16),931+47*wave,dz*95-66,1]],.67+.04*i,back)
      const x=s*(30+i*39)
      lock([[x*.28,194,-97,3],[x*.76,258,-214+6*i*i,30],
        [x,430+42*wave,-268+6*i*i,43],[x*1.22+17*s,592+50*wave,-288+6*i*i,47],
        [x*.91-9*s,765+61*wave,-273+6*i*i,41],
        [x*1.28+18*s,888+45*wave,-212+5*i*i,32],
        [x*.95,948+47*wave,-186+6*i*i,11],[x*.87-15*s,916+42*wave,-168+7*i*i,1]],.87,back)
    }
    lock([[155*s,304,-48,38],[173*s,475,-48,73],[240*s,579,-51,63],
      [306*s,672,-64,52],[262*s,781,-49,46],[287*s,873,-65,37],
      [265*s,969,-62,29],[329*s,1001,-54,16],[355*s,957,-43,1]],.85,back)
    lock([[139*s,376,-12,29],[146*s,501,-7,45],[200*s,577,-5,50],
      [272*s,619,13,46],[316*s,691,7,42],[263*s,777,14,35],
      [334*s,855,3,23],[293*s,901,-20,7],[263*s,881,-12,1]],1,back)
    lock([[144*s,437,-30,14],[201*s,555,-25,22],[315*s,603,-32,18],
      [374*s,686,-29,16],[349*s,755,-19,15],[286*s,781,0,12],
      [374*s,842,-25,11],[355*s,897,-33,7],[323*s,892,-23,1]],.95,back)
    lock([[192*s,350,-44,7],[221*s,446,-33,14],[248*s,510,-42,12],
      [227*s,556,-25,5],[215*s,536,-16,1]],.82,back)
    for(let i=0;i<4;i++){
      const z=131-i*55
      lock([[-21,240-i*12,z,7],[s*48,181+i*i*1.37,z,43,48],
        [s*135,233+i*i*2,z-12,52,57],[s*171,345,z-44,42,53],
        [s*156,443,z-81,32,38],[s*202,535,z-90,26],[s*239,607,z-76,11],[s*213,657,z-96,1]],.95-i*.061)
    }
  }
  for(const s of [-1,1]){
    for(let i=0;i<3;i++){
      const z=-54-i*64
      lock([[s*94,252,z,7],[s*170,371,z-32,39],[s*151,505,z-16,37],
        [s*244,632+i*31,z+29,47],[s*207,741+i*32,z-7,32],
        [s*259,857+i*17,z-33,16],[s*220,915+i*12,z+4,1]],.89,back)
    }
  }
  // A thin cascade over each side breaks up the rear locks in profile.
  for(const s of [-1,1]){
    for(let i=0;i<3;i++){
      const z=-i*66
      lock([[s*119,217,z,4],[s*184,304,z-35,28,34],
        [s*187,460,z-15,32,44],[s*241,569,z+11,31,47],
        [s*291,673+i*35,z-53,38,39],[s*248,760+i*29,z-23,27,29],
        [s*275,824+i*26,z+3,15,21],[s*254,867+i*28,z+9,1]],.92,back)
    }
    lock([[s*158,355,72,5],[s*182,514,51,15],[s*274,574,60,19],
      [s*342,654,29,12],[s*292,784,28,8],[s*352,886,8,6],[s*313,923,7,1]],1,back)
  }
  // Part line and loose flyaways.
  lock([[-37,236,101,2],[-27,177,88,21],[2,164,46,26],
    [28,174,-73,32],[71,244,-188,16],[120,303,-193,1]],.88)
  lock([[-56,246,177,2],[-131,276,210,7],[-216,371,171,6],
    [-279,436,121,5],[-270,510,85,2],[-222,523,84,1]],1)
  // Long swept fringe and the smaller temple curl on the opposite side.
  lock([[-22,281,159,5],[-62,239,177,32],[-111,266,181,40],
    [-145,348,171,42],[-215,414,143,34],[-228,485,115,26],
    [-197,530,96,9],[-149,508,88,1]],1)
  lock([[-32,260,177,6],[-85,230,189,18],[-129,273,204,23],
    [-166,346,198,17],[-242,429,153,18],[-278,499,117,11],[-249,526,103,9],[-236,498,101,1]],1)
  lock([[-29,269,183,3],[-70,247,193,13],[-91,295,207,8],[-84,353,190,1]],.96)
  lock([[-151,376,108,18],[-146,455,128,26],[-105,491,111,26],
    [-75,532,146,15],[-112,568,124,10],[-136,558,130,1]],.94)
  lock([[113,315,109,22],[136,383,127,27],[132,440,122,22],
    [103,492,118,14],[94,532,112,5],[119,548,114,1]],.92)
  for(let i=0;i<3;i++){
    lock([[-27,273-i*23,168-i*20,4],[17,239-i*21,172-i*19,28],
      [83,277-i*24,167-i*21,43],[136,331-i*24,153-i*20,34],
      [192,341-i*19,98-i*23,25],[206,313-i*18,58-i*22,4]],1-i*.09)
  }
  lock([[55,253,195,3],[119,331,188,17],[173,349,155,23],[209,321,90,14],
    [194,286,49,1]],.92)
  // Interleaved temple braid wraps around the right side.
  for(let i=0;i<5;i++){
    const y=249+i*28,x=164+54*Math.sin(.64*i),z=69+i*13
    lock([[x-30,y+35,z-26,4],[x+5,y+15,z,24],[x+6,y-5,z+21,23],
      [x-19,y-22,z+38,19],[x-45,y-14,z+31,2]],.94)
    lock([[x-51,y-7,z+21,3],[x-31,y+5,z+47,20],[x-10,y+19,z+36,16],
      [x+7,y+12,z+7,3]],.87)
  }
  lock([[-16,231,179,3],[-66,208,184,17],[-129,230,190,13],[-183,305,168,6],
    [-244,341,108,5],[-238,400,72,1]],1)
  lock([[-21,232,172,4],[21,206,187,13],[85,228,195,14],[144,288,177,11],
    [204,303,127,5],[223,287,108,1]],1)
  return (t,p)=>{
    const rootFollow=back.userData.animateTips ? .19 : 1
    back.rotation.z=rootFollow*(-.68*p.tilt+.024*Math.sin(t*1.7)-.1*p.trail)
    back.rotation.y=-.65*p.scan*rootFollow
    back.userData.animateTips?.(t,p)
  }
}
