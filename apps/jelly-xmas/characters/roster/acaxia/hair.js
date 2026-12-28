import {Color} from 'three'
import {fringe} from './fringe.js'
import {makeStrand} from '../honeyz/fringe.js'
import {flower} from '../honeyz/hair.js'
export const gold=0xf2b550,pearl=0xfff7ee,ink=0x322634
export function rosebud(kit,parent,x,y,z,r,c){
  const g=kit.group(parent,x,y,z)
  for(let i=0;i<11;i++){
    const a=i*2.4,k=1-i/14,d=r*k*.61
    const col=new Color(c).lerp(new Color(0xfff4ff),k*.58).getHex()
    const x=Math.sin(a)*d,y=Math.cos(a)*d,z=i*r*.05
    kit.oval(g,col,x,y,z,r*k*.69,r*k*.47,r*.21).rotation.z=-a+.29
    const lip=kit.sweep(g,0xffe9ef,[[-.55*r*k,0,.115*r,.001],[0,.34*r*k,.164*r,.045*r],[.55*r*k,0,.114*r,.001]],7)
    lip.position.set(x,y,z)
    lip.rotation.z=-a+.29
  }
  kit.oval(g,c,0,0,r*.554,r*.221)
}
export function star(kit,p,x,y,z,r,c){
  for(let j=0;j<5;j++){
    const a=j*1.257
    kit.oval(p,c,x+Math.sin(a)*r*.39,y+Math.cos(a)*r*.39,z,r*.245,r*.68,r*.23).rotation.z=-a
  }
  kit.oval(p,pearl,x,y,z+.22*r,r*.21)
}

export function hair(id){
  return (kit,{head,palette})=>{
    const {oval,group,sweep}=kit,{hair:c,shade,light,end}=palette
    const strand=makeStrand(kit,palette),cat=id==='hasiyo',fox=id==='siho',lady=id==='rose',sea=id==='popo',fairy=id==='mone'
    const tips=new Color(end),tint=new Color()
    function curl(g,col,path,n=14){
      const m=strand(g,col,path,n)
      const rgb=m.geometry.attributes.color
      for(let i=0;i<rgb.count;i++){
        const f=Math.max(0,(i/rgb.count-(sea?.21:.30))/(sea?.66:.70))
        tint.fromBufferAttribute(rgb,i).lerp(tips,Math.min(1,1.45*f*f)).toArray(rgb.array,3*i)
      }
    }
    oval(head,c,0,.106,-.091,.53,.49,.466)
    oval(head,c,0,.228,.008,.51,.356,.44)
    const back=group(head,0,.144,-.27),locks=[],ears=[]
    for(let j=-4;j<=4;j++){
      const a=.406*j,x=Math.sin(a),z=-Math.cos(a)
      strand(head,fairy||j%2?c:light,[[0,.575,0,.024],[.23*x,.523,.235*z,.113,.086],
        [.431*x,.336,.43*z-.012,.143,.1],[.463*x,.091,.463*z-.043,.129,.104],
        [.453*x,-.179,.425*z-.075,.119,.093],[.394*x,-.323,.352*z-.049,.076,.054],
        [.322*x,-.392+.042*Math.sin(j),.28*z,0]])
      if(fox||lady||Math.abs(j)===4)continue
      const u=j*.117,l=(cat?1.15:fairy?1.16:1.35)-.027*Math.abs(j)+.081*Math.sin(2*j)
      const d=-.164+.013*j*j-(fairy?.074:0),w=.069*Math.cos(j)
      curl(back,fairy?new Color(c).lerp(new Color(shade),.12+.1*(j%2)**2).getHex():j%2?c:new Color(c).lerp(new Color(shade),.51).getHex(),[[u*.62,.288,.079,.06],[u,.041,d,.143,.113],
        [u*1.14+w,-.38*l,d-.042,.152,.105],[u*1.3-w,-.63*l,d+.011,.127,.095],
        [u*1.35+w,-.89*l,d+.075,.094,.072],[u*1.1+w,-l,d+(fairy?.021:.086),.041],
        [u*.99-w,-l+(fairy?.103:.026),d+(fairy?-.035:.054),0]])
    }
    fringe(id,head,strand,palette)
    // Keep narrow curls in front of the heavier locks, clear of the eyes.
    for(const s of [-1,1]){
      if(sea||cat)curl(head,c,signPath(s,[[.36,.046,.311,.021],[.38,-.117,.343,.039],
        [.307,-.254,.351,.026],[.264,-.356,.301,.017],[.306,-.424,.244,0]]),12)
      if(lady)curl(head,c,signPath(s,[[.45,.346,.12,.02],[.599,.348,.117,.044],
        [.693,.163,.102,.032],[.636,-.083,.094,.024],[.727,-.267,.103,.019],[.764,-.334,.073,0]]),12)
      if(fox)strand(head,c,signPath(s,[[.384,.221,.302,.018],[.471,.081,.259,.029],
        [.484,-.101,.265,.018],[.423,-.271,.32,0]]),12)
    }
    for(const s of [-1,1]){
      const sign=path=>path.map(([x,...v])=>[s*x,...v])
      const lock=group(head,s*(lady?.494:.387),lady?.279:.158,lady?-.146:sea||cat?-.184:-.128)
      locks.push([s,lock])
      if(fox){
        for(let j=0;j<3;j++)strand(lock,j===2?light:c,sign([[0,.17,.082,.066],[.087,-.026,.154-j*.097,.093],
          [.107,-.264,.187-j*.092,.081],[.066,-.446,.199-j*.071,.066],[-.049,-.494+.024*j,.246-j*.067,0]]))
      }else if(lady){
        // Leave open space between each high tie and the shoulder.
        for(let j=0;j<3;j++){
          const x=.033*j,z=.125-.09*j
          curl(lock,j===1?0xa01535:c,sign([[0,0,.09,.055],[.124+x,.041,z,.112],
            [.176+x,-.16,z,.112],[.071+x,-.425,z-.022,.075],
            [.209+x,-.666,z+.01,.083],[.263+x,-.796,z+.051,.076],
            [.213+x,-.903,z+.078,.056],[.102+x,-.919,z+.1,.032],[.061+x,-.853,z+.071,0]]))
        }
        curl(lock,c,sign([[.096,-.255,.09,.026],[.115,-.576,.063,.051],
          [.203,-.878,.118,.058],[.288,-1.032,.161,.042],[.216,-1.139,.167,.027],[.111,-1.086,.164,0]]))
      }else{
        for(let j=0;j<3;j++){
          const a=(sea?.046:.062)*j,b=.076*j,l=(cat?1.04:fairy?1.24:1.44)-.055*j
          if(cat||fairy){
            const k=fairy?.115:.069
            const offset=cat?.02:.103
            const path=Array.from({length:12},(_,i)=>{
              const u=i/11,angle=u*(fairy?9.6:6.8)+j*.49
              const r=i===11?0:(.071+.042*Math.sin(u*3.14))*(u>.76?(1-u)*3.7:1)
              return [(a+offset+k*Math.sin(angle)+.068*u)*Math.min(1,u*4),-u*l,.022-b+.097*u+k*Math.cos(angle),r,r*.88]
            })
            curl(lock,j===2?light:c,sign(path),12)
            continue
          }
          const d=.058
          curl(lock,[c,c,light][j],sign([[0,.036,.032,.056],[.083+a,.034,d-b,.111],
            [.132+a,-.247*l,d-b,.101],[.037+a,-.456*l,d-b+.063,.09],
            [.156+a,-.653*l,d-b+.083,.096],[.143+a,-.80*l,d-b+.142,.063],
            [.013+a,-.918*l,d-b+.116,.052],[.079+a,-l,d-b+.093,.027],[.146+a,-.968*l,d-b+.074,0]]))
        }
        curl(lock,c,sign([[.03,-.019,.159,.044],[.087,-.245,.219,.087],[.018,-.518,.248,.06],
          [.124,-.719,.252,.041],[.134,-.839,.257,.017],[.095,-.887,.28,0]]))
        if(fairy||sea)curl(lock,c,sign([[.1,-.31,.119,.019],[.18,-.578,.135,.041],[.325,-.822,.151,.033],
          [.289,-.973,.144,.044],[.178,-1.059,.214,.021],[.151,-1.009,.192,0]]))
      }
      if(fairy||cat){
        // Loose ends turn back independently of the mass behind the cheek.
        const width=cat?.132:.238
        curl(lock,c,sign([[.006,-.054,.153,.014],[.041,-.31,.148,.056],
          [width,-.52,.182,.042],[width+.024,-.655,.222,.026],
          [width-.072,-.706,.24,.015],[width-.112,-.652,.23,0]]))
        if(fairy)curl(lock,c,sign([[.077,-.378,.1,.015],[.24,-.708,.123,.058],[.316,-.84,.134,.033],
          [.287,-.971,.091,.019],[.191,-.978,.104,.009],[.184,-.933,.111,0]]))
      }
      if(fox||cat){
        const ear=group(head,s*(cat?.371:.34),.42,-.015)
        ear.name='ear'+s
        ears.push([s,ear])
        const h=fox?.544:.49
        kit.lock(ear,c,[[-.114,.127,.105],[.06,.201,.141],[h*.58,.12,.085,0,s*.059],[h,.009,.008,0,s*.092]],20)
        kit.lock(ear,0xf6a49c,[[.035,.116,.042,.122],[h*.42,.096,.033,.101,s*.041],[h*.881,.004,.012,.031,s*.084]],16)
        for(let j=-1;j<=1;j++)oval(ear,pearl,j*.052,.075+.021*j,.139,.038,.092,.039).rotation.z=-s*.69
      }
      if(lady){
        oval(head,gold,s*.357,-.204,.357,.021)
        oval(head,gold,s*.357,-.258,.357,.009,.046,.01)
        star(kit,head,s*.357,-.315,.36,.051,gold)
      }
    }
    if(cat){
      for(const s of [-1,1]){
        curl(head,c,signPath(s,[[.432,.119,.189,.038],[.42,-.147,.221,.068],
          [.367,-.301,.242,.048],[.314,-.418,.265,.027],[.315,-.512,.216,.022],[.379,-.561,.183,0]]))
      }
      // Follow the temple curvature so all three pins sit on the hair.
      for(let i=0;i<3;i++){
        const y=.071+i*.046
        sweep(head,ink,[[-.469,y-.021,.325,.012],[-.384,y,.405,.016],[-.303,y+.021,.456,.012]],10)
      }
      sweep(head,gold,[[-.44,.241,.36,.012],[-.36,.26,.417,.013],[-.279,.279,.461,.011]],10)
      oval(head,gold,-.299,.277,.457,.041,.019,.017).rotation.z=.45
      for(const s of [-1,1])oval(head,gold,-.422,.25+s*.015,.384,.025,.01,.013).rotation.z=-s*.57
    }
    if(sea){
      oval(head,0x749ceb,-.365,.36,.375,.081,.068,.106).rotation.y=-.45
      star(kit,head,-.374,.377,.454,.184,0x5898ef)
      for(let j=0;j<8;j++)oval(head,pearl,-.442+.017*Math.sin(j*.69),.351-j*.046,.421,.017+.01*(j%2))
      oval(head,0xade6ff,-.445,-.026,.421,.021,.038,.02)
      for(let j=0;j<5;j++){
        const a=j*2*Math.PI/5
        oval(head,0xb0ebff,-.374+.077*Math.sin(a),.377+.077*Math.cos(a),.491,.012)
      }
      oval(head,0x8d8bea,-.52,.225,.402,.052,.077,.04)
      for(const s of [-1,1])strand(head,c,signPath(s,[[.313,.27,.129,.029],[.485,.087,.206,.074],[.551,.015,.2,.05],[.661,.069,.173,0]]))
    }
    if(fairy){
      for(const s of [-1,1]){
        curl(head,c,signPath(s,[[.32,.21,.323,.04],[.403,.036,.258,.063],
          [.382,-.155,.256,.048],[.302,-.226,.31,.03],[.231,-.212,.338,0]]),12)
      }
      for(let i=0;i<6;i++)oval(head,pearl,.455+.023*Math.sin(i*.8),.21-i*.036,.383,.013)
      sweep(head,0xe484cf,[[.446,.054,.383,.005],[.444,.01,.392,.024],[.446,-.027,.389,0]],8)
      for(let i=0;i<3;i++)sweep(head,i===1?pearl:0xe7d4ff,[[.37,.32,.289,.022],[.303+i*.049,.567,.212,.052],[.115+i*.123,.779-i*.052,.125,0]],10)
      rosebud(kit,head,.409,.354,.422,.164,0xf364ae)
      rosebud(kit,head,.483,.219,.331,.081,0xd36aa9)

    }
    if(fox){
      for(let i=0;i<5;i++)flower(kit,head,-.452+.012*i*i,.117+i*.071,.393+.04*Math.sin(i*.71),[.039,.06,.085,.048,.066][i],i%2?pearl:0xffebcc)
      for(let i=0;i<5;i++)oval(head,pearl,-.447,.072-i*.031,.38,.013)
      oval(head,gold,-.447,-.085,.38,.016,.037,.014)
      for(const s of [-1,1]){
        const bar=oval(head,gold,.347,.245,.438,.014,.087,.018)
        bar.rotation.z=s*.53
      }
      flower(kit,head,.347,.245,.457,.038,pearl)
    }
    if(lady){
      for(const s of [-1,1]){
        const tie=group(head,s*.481,.281,.021)
        oval(tie,0x790e2c,0,0,0,.086,.13,.129)
        flower(kit,tie,0,.058,.126,.062,gold)
      }
      const glasses=group(head,-.025,.407,.421)
      glasses.rotation.z=.123;glasses.rotation.x=-.49
      for(const s of [-1,1]){
        oval(glasses,gold,s*.18,0,0,.176,.132,.043).rotation.z=s*.18
        oval(glasses,0x612636,s*.18,0,.018,.157,.115,.04).rotation.z=s*.18
        oval(glasses,0xcf999f,s*.18-.057,.03,.056,.059,.011,.006).rotation.z=.7
        sweep(glasses,ink,[[s*.328,.03,0,.014],[s*.418,.039,-.117,.016],[s*.491,.093,-.29,.013]])
      }
      sweep(glasses,gold,[[-.041,.016,.024,.009],[0,.044,.022,.01],[.041,.016,.024,.009]],10)
      flower(kit,head,-.434,.333,.304,.066,gold)
    }
    return (t,p)=>{
      back.rotation.set(.035+.073*p.walk,-p.trail*.62,-.57*p.tilt-.47*p.swayLag)
      for(const [s,g] of locks)g.rotation.set(.03+.086*p.walk+s*.22*p.step,-.86*p.trail,
        -.46*p.tilt-.63*p.swayLag+s*(.027*Math.sin(t*2.8+s)+.037*Math.abs(p.swing))+(fairy?.035*Math.sin(3*t+s)*p.walk:0))
      for(const [s,g] of ears)g.rotation.z=s*(.066*Math.sin(t*3.6+s)+.16*p.surprise-.07*p.special)
    }
  }
}
function signPath(s,path){return path.map(([x,...a])=>[s*x,...a])}
