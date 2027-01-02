import {BufferGeometry,Float32BufferAttribute,Color} from 'three'

export function fittedForearm(kit,elbow,bell,skin,lining,gold,drape){
  // The sleeve is hollow. A tapered forearm overlaps the hand at the wrist.
  kit.lock(elbow,skin,[[-.225,.041,.039],[-.195,.044,.042],
    [-.143,.051,.048],[-.065,.058,.057],[-.018,.057,.055]])
  kit.oval(elbow,skin,0,-.211,0,.043,.041,.04)
  // The fitted inner cuff stays on the arm while the outer silk swings.
  kit.lock(elbow,lining,[[-.194,.05,.048],[-.159,.061,.058],[-.069,.072,.069],[-.021,.064,.061]])
  kit.lock(elbow,gold,[[-.196,.05,.05],[-.19,.054,.052],[-.184,.053,.051]])
  bell.userData.drape=drape
}

// A lined, flared sleeve anchored at the elbow. The lower edge hangs past
// the wrist, while the inside edge recedes to leave the palm free.
export function sleeve(kit,{elbow,sign:s},star,fire=false){
  const {mesh,sweep}=kit
  const n=32,rows=10,positions=[],indices=[],colors=[]
  const shadow=new Color(fire?0x300d21:0xb78396),light=new Color(fire?0x9f2241:0xfff7e9),c=new Color()
  function at(a,t,pad=0){
    const drop=fire ? .204-.023*Math.cos(a)-.029*Math.sin(a) : .213-.056*Math.cos(a)-.068*Math.sin(a)
    const fold=Math.sin(a*6+t)*.013*t*t
    const r=.082+(fire ? .046:.121)*t*t+fold+pad
    return [s*(r*Math.cos(a)-t*t*(fire ? .012:.043)),.034-(drop+.034)*t,r*.98*Math.sin(a)]
  }
  for(let i=0;i<=rows;i++)for(let j=0;j<n;j++){
    const a=Math.PI*2*j/n,t=i/rows
    positions.push(...at(a,t))
    const sheen=.74+.12*Math.sin(a*6+t)+.13*Math.sin(a*3)
    c.copy(shadow).lerp(light,sheen*(.8+.19*t)).toArray(colors,colors.length)
    if(!i)continue
    const b=i*n+j,d=i*n+(j+1)%n
    indices.push(b-n,d-n,b,b,d-n,d)
  }
  if(s===-1)indices.reverse()
  const g=new BufferGeometry()
  g.setAttribute('position',new Float32BufferAttribute(positions,3))
  g.setAttribute('color',new Float32BufferAttribute(colors,3))
  g.setIndex(indices)
  g.computeVertexNormals()
  mesh(elbow,g,0xffffff,0,0,0)
  const inside=g.clone()
  inside.deleteAttribute('color')
  inside.setIndex(indices.slice().reverse())
  inside.computeVertexNormals()
  mesh(elbow,inside,fire?0x400e21:0x48224c,0,0,0)
  for(const [t,w,col] of [[1,.008,0xffc375],[.934,.003,0xbb8769]]){
    sweep(elbow,col,Array.from({length:25},(_,j)=>[...at(j*Math.PI/12,t,.002),w]),6,2)
  }
  for(const dir of [-1,1]){
    const path=Array.from({length:12},(_,i)=>{
      const a=i*.48
      return [...at(Math.PI/2+dir*(.59+.26*Math.sin(a)),.66+.19*Math.cos(a)*(.99-i/16),.004),.0045]
    })
    sweep(elbow,fire?0xffb45f:0xb98c9b,path,6,2)
  }
  star(kit,elbow,...at(Math.PI/2,.61,.008),.049)
}

export function boots(kit,foot,star,pearl=0xffe9e3){
  const {lock,sweep}=kit
  // Rounded toe, tapered ankle, separate instep, heel and gilded sole.
  const gold=0xf6b561
  // A continuous shaft joins the back of the heel to the flared cuff.
  lock(foot,pearl,[[-.295,.079,.083,-.052],[-.25,.102,.109,-.031],
    [-.19,.112,.114,-.017],[-.122,.11,.11,-.009],[-.062,.11,.111]],28)
  lock(foot,pearl,[[-.337,.126,.135,.117],[-.295,.131,.154,.107],[-.25,.127,.154,.101],
    [-.207,.113,.126,.042],[-.138,.099,.097,.004],[-.077,.091,.093]],28)
  lock(foot,gold,[[-.361,.103,.126,.126],[-.351,.123,.141,.119],[-.326,.13,.145,.116]],28)
  lock(foot,0x995b59,[[-.361,.058,.049,-.082],[-.35,.06,.051,-.082],[-.275,.063,.056,-.078],[-.219,.1,.089,-.04]])
  const cuff=lock(foot,pearl,[[-.129,.099,.102],[-.035,.121,.119],[.04,.136,.131]],28)
  const edge=cuff.geometry.attributes.position
  for(let i=0;i<edge.count;i++){
    const t=Math.max(0,(edge.getY(i)+.129)/.169)
    const a=i%28*Math.PI/14
    edge.setY(i,edge.getY(i)-.126*t*Math.max(0,1-Math.abs(Math.cos(a)))**1.5*(Math.sin(a)>0?1:0))
  }
  cuff.geometry.computeVertexNormals()
  sweep(foot,gold,Array.from({length:29},(_,i)=>{
    const a=i*Math.PI/14
    return [.136*Math.cos(a),.04-.126*(1-Math.abs(Math.cos(a)))**1.5*(Math.sin(a)>0?1:0),.131*Math.sin(a),.008]
  }),6,2)
  for(const d of [-1,1]){
    sweep(foot,gold,[[0,-.219,.177,.009],[d*.054,-.162,.106,.009],[d*.105,-.132,.008,.006]])
    sweep(foot,pearl===0xffe9e3?0xfffaf3:0xaa3546,[[d*.084,-.29,.227,.001],[d*.051,-.271,.251,.004],[0,-.271,.263,.001]],6)
  }
  star(kit,foot,0,-.12,.148,.077)
}

// The finger group follows the shared grip and keyboard motion.
export function shapeHand({lock,sweep},{fingers,sign:s},palm,skin){
  lock(palm,skin,[[-.095,.05,.021,.004],[-.075,.068,.036,.008],
    [-.047,.064,.039,.01],[-.01,.042,.032],[.055,.042,.041]],16)
  sweep(palm,skin,[[-s*.032,-.014,.012,.024],[-s*.058,-.039,.023,.028],
    [-s*.084,-.063,.034,.019],[-s*.096,-.083,.038,.014],[-s*.099,-.09,.039,.001]],12)
  for(let i=0;i<4;i++){
    const x=s*(i-1.5)*.031,l=[.069,.078,.072,.055][i]
    sweep(fingers,skin,[[x,.012,.012,.018],[x*1.07,-.022,.008,.017],
      [x*1.21,-l*.72,-.001,.014],[x*1.21,-l,-.01,.01],[x*1.22,-l-.006,-.012,.001]],10)
  }
}
