import {Color,Float32BufferAttribute} from 'three'

// Model sheet coordinates: width, height from the top, depth, two radii.
// Each curl has its own tapered spine, darker roots and a satin highlight.
export function hair(kit,{skull}){
  const cap=kit.group(skull)
  cap.scale.setScalar(1/395)
  const back=kit.group(cap)
  back.name='silverWaves'
  const shade=new Color(0x624067),shine=new Color(0xfff7ff)
  function lock(points,depth=.5,parent=cap){
    const n=24
    const {geometry:g}=kit.sweep(parent,0xffffff,points.map(([x,y,z,w,d=w*.68])=>
      [x,370-y,z,w,d]),n)
    const count=g.attributes.position.count,colors=[],c=new Color()
    for(let i=0;i<count;i++){
      const a=i%n*2*Math.PI/n,t=i/count
      const light=Math.abs(Math.sin(a))
      const band=Math.exp(-Math.pow((Math.cos(a)-.22)/.16,2))
      const sheen=Math.pow(.5+.5*Math.sin(t*17+.8*Math.cos(a)),6)
      const k=.042+depth*(.58*light*light+.45*band+.32*sheen+.072*Math.cos(8*a))
      c.copy(shade).lerp(shine,Math.min(1,Math.max(0,k))).toArray(colors,3*i)
    }
    g.setAttribute('color',new Float32BufferAttribute(colors,3))
  }
  kit.oval(cap,0x956d95,0,40,-50,197,157,172)
  for(const s of [-1,1]){
    kit.oval(cap,0xffc5b6,s*162,-45,49,27,36,21)
    kit.oval(cap,0xe99f98,s*164,-45,65,15,22,9)
    // Nested back waves fan out instead of falling as parallel tubes.
    for(let i=0;i<4;i++){
      const x=i*50+11,z=-197+9*i*i
      lock([[s*x*.38,187,z*.55,44],[s*x,293,z,76],[s*(x+21),510,z-28,88],
        [s*(x+14*i),609+i*15,z-24,71],[s*(x+5*i),748+i*10,z-4,60],
        [s*(x+29*i),873+i*17,z-14,37],[s*(x+32*i),931+i*15,z-20,22],[s*(x+22*i),962+i*16,z,2]],.48+i*.07,back)
    }
    lock([[155*s,304,-48,38],[173*s,475,-48,73],[240*s,579,-51,63],
      [306*s,672,-64,52],[262*s,781,-49,46],[287*s,873,-65,37],
      [265*s,969,-62,29],[329*s,1001,-54,16],[355*s,957,-43,1]],.85,back)
    lock([[139*s,376,-12,29],[146*s,501,-7,45],[200*s,577,-5,50],
      [277*s,617,0,49],[328*s,690,-4,37],[278*s,777,-10,33],
      [331*s,843,-17,22],[293*s,901,-20,7],[263*s,881,-12,1]],1,back)
    lock([[144*s,437,-30,14],[201*s,555,-25,22],[315*s,603,-32,18],
      [374*s,686,-29,16],[349*s,755,-19,15],[286*s,781,0,12],
      [374*s,842,-25,11],[355*s,897,-33,7],[323*s,892,-23,1]],.95,back)
    lock([[192*s,350,-44,7],[221*s,446,-33,14],[248*s,510,-42,12],
      [227*s,556,-25,5],[215*s,536,-16,1]],.82,back)
    // Scalp ridges taper into the nape and part above the forehead.
    for(let i=0;i<6;i++){
      const z=130-i*59
      lock([[-20,258-i*7,z,12],[s*53,199+i*i*1.84,z,54,52],
        [s*127,231+i*i*2.5,z-14,53,53],[s*(174-i*i),313,z-30,46,51],
        [s*177,442,z-69,37],[s*145,444,z-72,29],[s*113,462,z-78,1]],.84-i*.065)
    }
  }
  // Long swept fringe and the smaller temple curl on the opposite side.
  lock([[-22,281,159,5],[-62,239,177,32],[-111,266,181,40],
    [-145,348,167,45],[-209,419,127,37],[-238,489,110,19],
    [-197,530,96,9],[-149,508,88,1]],1)
  lock([[-32,260,177,6],[-85,230,189,18],[-129,273,204,23],
    [-166,346,193,20],[-242,429,153,18],[-278,499,117,11],[-249,526,103,9],[-236,498,101,1]],1)
  lock([[-29,269,183,3],[-70,247,193,13],[-91,295,207,8],[-84,353,190,1]],.96)
  lock([[-151,376,108,18],[-145,459,114,31],[-105,491,111,26],
    [-82,537,127,16],[-112,568,124,10],[-136,558,130,1]],.94)
  lock([[113,315,109,22],[136,383,127,27],[132,440,122,22],
    [103,492,118,14],[94,532,112,5],[119,548,114,1]],.92)
  for(let i=0;i<3;i++){
    lock([[-27,273-i*23,168-i*20,4],[17,239-i*21,172-i*19,28],
      [83,277-i*24,167-i*21,43],[136,331-i*24,153-i*20,34],
      [192,341-i*19,98-i*23,25],[206,313-i*18,58-i*22,4]],1-i*.09)
  }
  lock([[55,253,195,3],[119,331,188,17],[173,349,155,23],[209,321,90,14],
    [194,286,49,1]],.92)
  for(let i=0;i<5;i++){
    const y=264+i*24
    lock([[156,y-24,26,9],[198,y-19,49,27],[225,y,86,26],
      [192,y+24,122,21],[148,y+22,104,3]],.83)
  }
  lock([[-16,231,179,3],[-66,208,184,17],[-129,230,190,13],[-183,305,168,6],
    [-244,341,108,5],[-238,400,72,1]],1)
  lock([[-21,232,172,4],[21,206,187,13],[85,228,195,14],[144,288,177,11],
    [204,303,127,5],[223,287,108,1]],1)
  return (t,p)=>{
    back.rotation.z=-.68*p.tilt+.024*Math.sin(t*1.7)-.1*p.trail
    back.rotation.y=-.65*p.scan
  }
}
