import {Color,Float32BufferAttribute} from 'three'

// Pointed mantle, lateral fins and independently trailing arms. The rear
// of the hair reaches z=-.64, so the mantle sits outside that envelope.
function glaze(mesh,n,base,tip){
  const geo=mesh.geometry,N=geo.attributes.position.count
  const rgb=new Float32Array(N*3),a=new Color(base),b=new Color(tip),c=new Color()
  for(let i=0;i<N;i++){
    const u=i/(N-1),angle=i%n*Math.PI*2/n
    const shine=Math.pow(Math.abs(Math.sin(angle+.45)),14)
    c.copy(a).lerp(b,u).multiplyScalar(.8+.17*Math.sin(3.14*u)+shine*.28)
    c.toArray(rgb,i*3)
  }
  geo.setAttribute('color',new Float32BufferAttribute(rgb,3))
}
export function squid({group,lock,sweep,oval},root){
  const mantle=group(root,-.112,.894,-.703)
  mantle.name='squidMantle'
  const white=0xf5ffff
  sweep(mantle,0x96bbee,[[0,.09,.06,.112],[.023,.143,.32,.101],[.09,.117,.61,.064]],12)
  const skin=lock(mantle,white,[[-.062,.14,.086],[.084,.248,.158,0,-.038],
    [.366,.302,.174,-.024,-.159],[.664,.245,.135,-.026,-.317],
    [.94,.122,.086,.002,-.491],[1.141,.009,.009,.01,-.626]],28)
  glaze(skin,28,0x889efa,0xffecff)
  for(const s of [-1,1]){
    const fin=lock(mantle,white,[[.241,.006,.01,0,-.127+s*.516],[.421,.153,.044,0,-.201+s*.367],
      [.695,.187,.059,0,-.347+s*.276],[.916,.094,.039,0,-.492+s*.142],
      [1.104,.007,.006,0,-.61+s*.041]],20)
    glaze(fin,20,0x91e4ff,0xf8deff)
    for(const face of [-1,1])sweep(mantle,white,[[-.127+s*.516,.238,0,.007],
      [-.201+s*.52,.423,.015*face,.014],[-.347+s*.452,.674,.022*face,.011],
      [-.501+s*.223,.941,.019*face,.008],[-.626,1.14,.01,.004]],9)
    for(let j=0;j<4;j++)oval(mantle,white,-.102+s*.199-j*.039,.216+j*.079,-.135,.018-j*.002)
  }
  sweep(mantle,white,[[-.186,.12,-.136,.009],[-.334,.34,-.156,.018],[-.498,.703,-.122,.017],[-.603,1.072,-.033,0]],10)
  for(let i=0;i<3;i++){
    const z=-.158-i*.009
    oval(mantle,i===1?white:0x9beeff,-.175-i*.039,.298+i*.091,z,.017,.027,.012)
  }
  const arms=[]
  for(let i=0;i<8;i++){
    const u=(i-3.5)/3.5,x=u*.15,r=group(mantle,x,.052,.057*Math.cos(i*2))
    const a=u*.62+.103,h=.736-.072*Math.sin(i*2.3)
    const arm=sweep(r,white,[[0,.025,0,.04],[a*.31,-.19,.013,.053],
      [a*.74+.034*Math.cos(i),-.43,.112,.05],[a,-h+.126,.167,.035],
      [a-.034*u,-h+.022,.205,.024],[a-.121*u,-h,.251,0]],12)
    glaze(arm,12,0x93ddff,0xc69af9)
    arms.push(r)
  }
  return (t,p)=>{
    mantle.position.y=.894+.017*Math.sin(t*2.31)+.041*p.walk
    mantle.rotation.y=-.14*p.trail
    mantle.rotation.z=.03*Math.sin(t*1.8)+.086*p.roll
    for(let i=0;i<8;i++){
      const r=arms[i],phase=t*2.8+i*.84
      r.rotation.z=.088*Math.sin(phase)+.064*p.swing
      r.rotation.x=.103*Math.cos(phase)-.117*p.walk
    }
  }
}
