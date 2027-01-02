import {skull,sculptProfile,portraitIntervals} from './head.js'
import {CanvasTexture,MeshBasicMaterial,SRGBColorSpace,Float32BufferAttribute} from 'three'

// Project the portrait onto the front hemisphere. No separate floating features.
export function portrait({lock},head,{skin},face={}){
  const {ink='#422938',iris='#875fce',irisLight='#edcdff',irisMid='#614587',
    browColor='#6c4754',fang=false,eyeGap=.17,eyeY=.093,eyeWidth=1.015,eyeHeight=1.02,
    eyeAngle=-.1,mouthY=.234,mouthWidth=1,cheek='#ff8585aa',
    skinLight='#fff1df',skinMid='#ffddc9',skinShade='#ecab93'}=face
  const profile=skull(face)
  const paintedShade=face.paintedShade??(face.contour==='oval')
  const cat=face.style==='hasiyo',rose=face.style==='rose',fox=face.style==='siho'
  const sea=face.style==='popo',bloom=face.style==='mone'
  function surface(material){
    const geometry=lock(head,material,profile,64,face.contour==='oval'?portraitIntervals:undefined)?.geometry
    return geometry
  }
  if(typeof document==='undefined'){
    const g=surface(skin)
    if(g)sculptProfile(g,face)
    return
  }
  const canvas=document.createElement('canvas'),size=512
  canvas.width=canvas.height=size
  const c=canvas.getContext('2d',{willReadFrequently:true})
  const map=new CanvasTexture(canvas)
  map.colorSpace=SRGBColorSpace
  const mat=new MeshBasicMaterial({map,toneMapped:false})
  const g=surface(mat),p=g.attributes.position,uv=[]
  // Map before lifting the jaw so portrait details never wrap under the chin.
  for(let i=0;i<p.count;i++){
    const y=p.getY(i),z=p.getZ(i)
    let v=z<0?1:.5+y
    if(face.contour==='oval'&&y<-.19){
      const shade=Math.max(0,Math.min(1,(.31-z)/.24))*Math.min(1,(-y-.19)/.11)
      v=.5+y-.093*shade
    }
    uv.push(.5+p.getX(i),v)
  }
  sculptProfile(g,face)
  g.setAttribute('uv',new Float32BufferAttribute(uv,2))
  const pixels=mat.userData.portrait={size,paintedShade:paintedShade&&!bloom}
  c.translate(size/2,size/2)
  c.scale(size,size)
  c.lineCap='round'
  function dot(x,y,w,h,color){
    c.fillStyle=color;c.beginPath();c.ellipse(x,y,w,h,0,0,2*Math.PI);c.fill()
  }
  function curve(path,color,width){
    if(width){c.strokeStyle=color;c.lineWidth=width;c.stroke(new Path2D(path))}
    else{c.fillStyle=color;c.fill(new Path2D(path))}
  }
  let last
  return ({look=0,vowel=0,blink,wave,brow,smile,grin:teeth,laugh,surprise,wink:right=0,soft=0,pout=0})=>{
    const open=Math.round(blink*6)/6, wink=wave>.7, arch=Math.round(brow*8)/8, joy=Math.round(smile*8)/8
    const grin=teeth>.39, happy=laugh>.35, startled=surprise>.4
    const gaze=Math.round(look*3)*.005
    const key=[vowel,gaze,open,wink,arch,joy,grin,happy,startled,right>.5,soft>.5,pout>.5].join('/')
    if(key===last)return
    last=key
    const glow=c.createRadialGradient(0,.13,.12,0,.13,.51)
    glow.addColorStop(0,skinLight);glow.addColorStop(.65,skinMid);glow.addColorStop(1,skinShade)
    c.fillStyle=glow;c.fillRect(-.5,-.5,1,1)
    const rim=c.createLinearGradient(-.43,0,.43,0)
    for(const a of [0,1])rim.addColorStop(a,'#ac535850')
    rim.addColorStop(.25,'#ffa09100');rim.addColorStop(.75,'#ffa09100')
    c.fillStyle=rim;c.fillRect(-.5,-.5,1,1)
    if(face.fringeShade){
      const shadow=c.createLinearGradient(0,-.08,0,bloom?.043:paintedShade?.078:.154)
      shadow.addColorStop(0,face.fringeShade)
      shadow.addColorStop(1,'#e59a9900')
      c.fillStyle=shadow;c.fillRect(-.5,-.5,1,.66)
      if(paintedShade){
        // Soft cast shadows follow the off-centre fringe and the two temples.
        const fringeX=cat?-.022:fox?-.12:sea?.012:rose?-.015:0
        for(const x of [fringeX,-.315,.315]){
          const y=(x===fringeX?-.038:.013)-(bloom?.035:0)
          const penumbra=c.createRadialGradient(x,y,.008,x,y,.133)
          penumbra.addColorStop(0,bloom?'#ad647927':'#95537729');penumbra.addColorStop(1,'#914a6900')
          dot(x,y,.135,.134,penumbra)
        }
        const chin=c.createLinearGradient(0,.277,0,.402)
        chin.addColorStop(0,'#e89a9000');chin.addColorStop(.41,'#c97d782c');chin.addColorStop(1,'#a45253a1')
        c.fillStyle=chin;c.fillRect(-.5,.277,1,.223)
      }else dot(-.008,.198,.009,.005,'#fff9eb')
    }
    for(const s of [-1,1]){
      c.save();c.scale(s,1);c.translate(.006,face.contour==='oval'?.014:.036)
      const bx=face.paintEye?.224:.234,by=face.paintEye?.17:.176
      const blush=c.createRadialGradient(bx,by,0,bx,by,.091)
      blush.addColorStop(0,cheek);blush.addColorStop(1,'#ff868600')
      c.save()
      c.globalAlpha*=face.blushOpacity??1
      dot(bx,by,.114,.087,blush)
      c.restore()
      if(!face.paintEye)curve('M.211 .192l.009 -.021 M.232 .192l.009 -.021 M.253 .192l.009 -.021','#ed9089',.005)
      c.translate(eyeGap,eyeY);c.scale(eyeWidth,eyeHeight)
      if(paintedShade){
        c.save();c.scale(1,.68)
        const lidShadow=c.createRadialGradient(.011,-.051,.024,.011,-.051,.153)
        lidShadow.addColorStop(0,bloom?'#d882881d':'#994b6936')
        lidShadow.addColorStop(.64,bloom?'#e7939309':'#bc637e18')
        lidShadow.addColorStop(1,'#c5788800')
        dot(.011,-.051,.157,.156,lidShadow)
        c.restore()
      }
      c.save();c.translate(0,bloom?-.097:-.111);c.rotate(fox||cat?-.64*arch-.025:-arch-.12)
      if(cat||bloom)curve('M-.068 .004 Q-.019 -.025 .068 .003',browColor,.009)
      else if(fox)curve('M-.071 -.02 Q-.029 .022 .074 .007',browColor,.011)
      else curve('M-.065 .004Q0 -.021 .066 .002',browColor,.012)
      c.restore()
      const h=happy||(wink&&s<0)||(right>.5&&(sea?s<0:s>0))?0:open*(startled?1.23:grin?.83:1)
      if(h<.3){
        if(bloom){
          curve('M-.09 .02 Q.007 -.084 .113 .009 L.145 -.009',ink,.021)
          curve('M.066 -.014L.092 -.055L.089 -.002L.128 -.041L.113 .018',ink)
        }else if(sea)curve('M-.085 .023Q-.025 -.022 .105 -.021L.135 -.038',ink,.021)
        else curve('M-.093 .018Q0 -.056 .106 .021L.131 .004',ink,.024)
      }else if(face.paintEye){
        c.rotate(eyeAngle)
        face.paintEye(c,curve,dot,face.style,h,s*gaze,startled)
      }else{
        c.rotate(grin?eyeAngle-.12:eyeAngle);c.scale(1,h)
        const shape='M-.096 .021C-.085 -.092 .046 -.085 .107 -.042Q.106 .076 .01 .073Q-.091 .079 -.096 .021'
        curve(shape,'#fffafa')
        c.save();c.clip(new Path2D(shape))
        c.translate(s*gaze,0)
        const blue=c.createLinearGradient(0,-.054,0,.07)
        blue.addColorStop(0,'#282041');blue.addColorStop(.39,irisMid);blue.addColorStop(.65,iris);blue.addColorStop(1,irisLight)
        dot(-.002,0,.078,.082,blue)
        dot(-.004,-.008,startled?.023:.037,startled?.03:.051,'#292540')
        if(face.fringeShade){
          curve('M-.061 .023 Q-.045 .061 .005 .062 Q.05 .057 .063 .021 Q.027 .053 0 .035 Q-.036 .054 -.061 .023',irisLight)
          curve('M-.054 -.014 L-.049 -.001 L-.035 .004 L-.048 .01 L-.052 .024 L-.058 .01 L-.071 .004 L-.059 -.001','#ffffffbd')
        }
        for(let i=-3;i<=3;i++){
          const x=.061*Math.sin(i*.36),y=.064*Math.cos(i*.36)
          dot(x,y,.0025,.0045,'#fffcec9c')
        }
        dot(-s*.032,-.027,.02,.018,'white')
        dot(s*.04,.033,.01,.009,'white')
        dot(0,.057,.022,.007,'#f2ffff')
        c.restore()
        curve('M-.098 .025C-.106 -.057 -.01 -.114 .102 -.061L.15 -.075L.107 -.03Q.10 .031 .077 .043Q.09 .011 .084 -.035C.026 -.066 -.074 -.072 -.098 .025',ink)
        curve('M-.068 .062Q.005 .094 .069 .056','#9c5a6b85',.004)
        curve('M-.071 -.058 Q.009 -.113 .089 -.077',browColor,.004)
        curve('M.092 -.047 L.132 -.091 L.114 -.047',ink)
        curve('M.064 -.055L.091 -.095L.087 -.052',ink)
      }
      c.restore()
    }
    c.save();c.translate(0,mouthY);c.scale(mouthWidth,pout>.5||soft>.5?.91:cat||bloom?Math.max(.8,joy):joy)
    if(vowel>0){
      dot(0,.012,.041+.008*vowel,.018+.009*vowel,'#88334b')
      dot(0,.021+.006*vowel,.029,.006+.002*vowel,'#ff98a0')
    }else if(pout>.5){
      curve('M-.045 -.005 Q-.012 -.026 0 .01 Q.016 -.018 .044 .004','#a9525b',.011)
    }else if((cat||bloom)&&!startled&&!happy&&!wink){
      if(cat){
        c.scale(1.29,1.62)
        curve('M-.049 -.006 Q-.019 .002 -.003 -.004 Q.023 .003 .047 -.005 Q.004 .052 -.049 -.006','#7c3739')
        curve('M-.027 .011 Q0 .006 .025 .011 Q.004 .034 -.027 .011','#ff867e')
        curve('M-.041 -.004 L-.021 .01 L-.015 -.002','#fffdf2')
      }else{
        if(soft>.5){
          curve('M-.055 -.008 Q0 .009 .055 -.008 C.044 .046 -.039 .052 -.055 -.008','#a14564')
          curve('M-.035 .02 Q0 .005 .035 .02 Q0 .05 -.035 .02','#ff99aa')
        }else curve('M-.057 -.003 Q-.003 .032 .058 -.004','#ac5d71',.009)
        dot(.002,.026,.016,.004,'#ffe2e4')
      }
    }else if(soft>.5&&!(bloom&&startled)){
      if(face.softSmile)curve('M-.054 0 Q-.012 .022 .057 -.007','#b74e61',.007)
      else if(rose)curve('M-.06 .006 Q.016 .04 .076 -.022 Q.081 -.017 .079 -.011','#983843',.011)
      else if(fox){
        curve('M-.056 0 Q.002 .019 .053 -.004 Q.018 .065 -.056 0','#af5257')
        dot(.005,.02,.022,.007,'#ff9e98')
      }else curve('M-.058 0 Q0 .048 .061 -.005','#ab5e64',.011)
    }else if(startled){
      dot(0,.019,.032,.041,'#87373f')
      dot(0,.039,.021,.013,'#ff998b')
    }else if(grin){
      const teeth='M-.083 -.008Q0 .017 .084 -.024Q.075 .045 0 .049Q-.065 .047 -.083 -.008'
      curve(teeth,'#fff9ec');curve(teeth,'#89383d',.009)
      curve('M-.074 .006Q0 .035 .076 -.005'+(fang?'M.043 .005L.056 .02L.063 -.005':''),'#db948e',.005)
    }else{
    if(happy)c.scale(1.25,1.22)
    const mouth=cat?'M-.071 -.004 Q0 .01 .066 -.017 C.05 .064 -.054 .067 -.071 -.004':
      'M-.06 0Q0 .013 .06 0C.053 .072 -.045 .072 -.06 0'
    curve(mouth,'#9d4145');curve(mouth,'#89383d',.008)
    c.clip(new Path2D(mouth))
    dot(0,.052,.049,.022,'#ff9587')
    if(fang)curve('M.018 0L.033 .025L.048 0','white')
    }
    c.restore()
    map.needsUpdate=true
    pixels.read=()=>pixels.data??=new Uint32Array(c.getImageData(0,0,size,size).data.buffer)
    pixels.data=null
  }
}
