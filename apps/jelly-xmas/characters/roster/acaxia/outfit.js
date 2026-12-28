import {plumeMotion} from './plume.js'
import {ruffle} from './ruffle.js'
import {petals} from './petals.js'
import {reach} from './reach.js'
import {squid} from './squid.js'
import {gold,ink,pearl,rosebud,star} from './hair.js'
import {bow,flower} from '../honeyz/hair.js'
import {skirt,hemMotion} from '../../drape.js'
import {detailUV} from '../../surface.js'
const snow=0xf9edff,red=0xb81c36,lilac=0xb88add,blue=0x78aeff
const sides=[-1,1]
function band({cone},g,c,y,r,h){cone(g,c,0,y,0,r,h,r*.985,28).scale.z=.863}
export function outfit(id){
  const sea=id==='popo',cat=id==='hasiyo',lady=id==='rose',fox=id==='siho',fairy=id==='mone'
  return (kit,{body,sides:limbs,palette:{skin,trim}})=>{
    const {group,oval,lock,cone,sweep}=kit
    const {cloth,move}=hemMotion(group,body,.538)
    let moveLining
    const fabric=sea?0xcbe2ff:fairy?0xffedfc:pearl
    const bodice=lock(body,fabric,[[.442,.236,.187],[.536,.213,.172],[.711,.262,.197],[.8,.177,.147],[.85,.108,.094]],28)
    if(!fairy)detailUV(bodice.geometry,28,true)
    if(lady||cat){
      skirt(kit,cloth,.512,.246,lady?.294:.341,pearl,0,cat?ink:0xd9bacb)
      const belt=group(body,0,.487,0)
      belt.rotation.z=cat?-.22:0
      band(kit,belt,cat?0x634136:ink,0,.272,.071)
      for(const s of sides){
        oval(belt,gold,.045+s*.053,0,.236,.009,.04,.013)
        oval(belt,gold,.045,s*.034,.236,.061,.009,.016)
      }
      if(cat){
        for(let i=0;i<2;i++){
          const strap=group(cloth,-.229,.363+i*.069,.212-i*.024)
          strap.rotation.y=-.55
          oval(strap,0x513534,0,0,0,.105,.032,.02)
          for(const s of sides){
            oval(strap,gold,s*.031,0,.021,.008,.029,.01)
            oval(strap,gold,0,s*.022,.021,.036,.007,.01)
          }
        }
        sweep(cloth,gold,[[-.258,.324,.211,.012],[-.288,.256,.222,.024],[-.29,.198,.218,.016]])
        for(const s of sides){
          lock(body,ink,[[.463,.068,.087,.106,.168*s],[.631,.064,.078,.115,.163*s],[.745,.097,.101,.077,.171*s],[.84,.053,.054,.061,.093*s]])
          for(let i=0;i<3;i++){
            oval(body,gold,.143*s,.551+i*.073,.19,.013)
            sweep(body,ink,[[s*.125,.531+i*.066,.2,.009],[-s*.124,.599+i*.066,.201,.009]],8)
          }
          for(let j=0;j<2;j++)oval(cloth,ink,s*(.166+j*.04),.301,.258-j*.021,.018,.024,.009).rotation.z=s*.39
        }
        bow(kit,body,0,.771,.232,.176,gold)
        oval(body,0xb97829,0,.771,.28,.042,.044,.018)
        oval(body,0xffdf85,0,.775,.294,.033,.033,.014)
        for(const s of sides){
          sweep(body,0xffda86,[[s*.061,.82,.137,.006],[s*.123,.75,.214,.008],[s*.15,.657,.203,.006],[s*.145,.51,.198,.005]],8)
          for(let j=0;j<3;j++)oval(belt,gold,s*(.108+j*.044),0,.208-j*.027,.009)
        }
        for(const s of sides){
          sweep(body,0xffbf43,[[s*.016,.775,.246,.029],[s*.059,.706,.243,.042],[s*.083,.673,.251,.024]])
          sweep(body,gold,[[s*.103,.727,.194,.006],[s*.104,.593,.195,.007],[s*.109,.492,.166,.006]])
        }

      }else{
        lock(body,red,[[.662,.247,.172],[.759,.271,.191],[.829,.145,.126]],24)
        oval(body,pearl,0,.631,.151,.199,.117,.051)
        for(const s of sides){
          oval(body,pearl,s*.092,.79,.18,.111,.049,.043).rotation.z=s*.39
          oval(body,gold,s*.091,.598,.211,.021)
          oval(body,gold,s*.091,.68,.211,.021)
        }
        for(const y of [.598,.68])oval(body,gold,0,y,.207,.09,.008,.008)
        oval(body,gold,0,.765,.208,.049)
        oval(body,red,0,.765,.23,.035)
        oval(body,pearl,-.011,.776,.262,.008)
        for(const s of sides){
          sweep(body,red,[[s*.182,.706,.141,.009],[s*.199,.614,.129,.008],[s*.174,.516,.139,.006]],8)
          for(let i=0;i<5;i++)oval(body,pearl,s*(.043+.026*i),.747+.009*i,.217,.014)
        }
        oval(cloth,gold,.168,.417,.205,.009,.093,.009)
        rosebud(kit,cloth,.169,.34,.245,.059,red)
        for(let j=0;j<4;j++)oval(cloth,gold,.163,.394+j*.023,.231,.01,.014,.011)
      }
    }else{
      if(fairy)moveLining=petals(kit,cloth)
      else{
        skirt(kit,cloth,.49,.211,.399,fox?0xe4d6ff:pearl,16)
        skirt(kit,cloth,.548,.295,.417,fabric,12,fox?gold:pearl)
      }
      if(fox){
        skirt(kit,cloth,.586,.387,.351,pearl,9,gold)
        ruffle(kit,cloth,.198,.428,.083,18,0xfff8fc,0xba9fdb)
        ruffle(kit,cloth,.313,.407,.093,13,pearl,0xe5c6be,1.7)
        ruffle(kit,cloth,.409,.338,.114,10,pearl,0xcfb7e6,.5)
      }
      if(sea){
        ruffle(kit,cloth,.295,.44,.067,21,0xfbffff,0x968fc8)
        ruffle(kit,cloth,.537,.28,.066,16,pearl,0x9da4df,.8)
      }
      for(const s of sides){
        oval(body,skin,s*.193,.739,.029,.089,.081,.083)
        sweep(body,fox?gold:snow,[[s*.094,.867,.044,.015],[s*.175,.774,.126,.018],[0,.673,.21,.015]],9)
        if(fairy){
          for(let i=-1;i<=1;i++)oval(body,i?0xc487db:pearl,s*(.314+.062*i),.742,.142,.055,.109,.044).rotation.z=-s*(.37+i*.53)
          rosebud(kit,body,s*.323,.733,.225,.119,trim)
          sweep(body,0xf1b3dc,[[s*.21,.738,.12,.013],[s*.108,.687,.196,.014],[0,.618,.21,.009]],8)
          for(let j=0;j<3;j++)oval(body,pearl,s*.058,.641-j*.046,.201,.012)
          sweep(body,snow,[[s*.302,.715,.071,.045],[s*.34,.56,.104,.073,.028],
            [s*.452,.334,.165,.067,.022],[s*.55,.138,.173,0]],10)
        }else if(sea){
          star(kit,body,s*.294,.758,.184,.106,blue)
          for(let j=0;j<4;j++)oval(body,pearl,s*(.098+j*.047),.708+.018*j,.192,.016)
        }else{
          flower(kit,cloth,s*.237,.331,.297,.042,gold)
          oval(body,pearl,s*.15,.753,.095,.181,.106,.119).rotation.z=-s*.61
        }
      }
      if(fairy){
        rosebud(kit,body,0,.792,.185,.078,trim)
        rosebud(kit,cloth,.19,.447,.255,.126,0xd881e8)
        rosebud(kit,cloth,0,.211,.387,.099,0xe656bb)
        for(const s of sides){
          const bud=group(cloth,s*.193,.195,.333)
          bud.rotation.y=s*.42
          oval(bud,0xe968c7,0,0,0,.083,.077,.04)
          for(let i=0;i<7;i++){
            const a=i*2.4,r=.055-.006*i
            const petal=lock(bud,i<4?0xffabdf:0xf588cd,
              [[-.027,.009,.006],[0,.039,.017],[.023,.027,.012],[.027,.005,.003]],9,[2,2,1])
            petal.position.set(r*Math.sin(a),r*Math.cos(a),.025+.005*i)
            petal.rotation.z=.35-a
          }
        }
      }else{
        bow(kit,body,0,.791,.202,.113,fox?gold:0x658acf)
        if(sea){
          star(kit,body,0,.666,.224,.094,0x5386db)
          star(kit,body,0,.668,.248,.059,0xbcefff)
          for(const s of sides){
            sweep(body,0x6a93e1,[[0,.638,.219,.008],[s*.121,.64,.192,.009],[s*.226,.683,.112,.005]],8)
            sweep(cloth,0x82bafa,[[s*.095,.523,.214,.005],[s*.143,.423,.267,.009],[s*.2,.33,.316,.004]],8)
          }
        }else{
          flower(kit,body,0,.695,.222,.065,pearl)
          for(const s of sides){
            sweep(body,gold,[[0,.716,.209,.009],[s*.084,.644,.191,.008],[s*.138,.587,.165,.006]],8)
            flower(kit,cloth,s*.185,.244,.344,.045,pearl)
          }
        }
      }
    }
    for(const {arm,elbow,wrist} of limbs){
      const c=fox?pearl:skin
      oval(arm,c,0,-.091,0,.083,.154,.087)
      oval(elbow,fox?pearl:skin,0,0,0,.078,.077,.078)
      if(cat)oval(arm,skin,0,-.164,0,.076,.102,.076)
      if(lady||cat){
        oval(arm,lady?red:ink,0,-.048,0,.124,.101,.117)
        cone(arm,lady?red:gold,0,-.124,0,.108,.03,.119,18)
        cone(arm,gold,0,-.106,0,.119,.012,.122,18)
      }
      const end=fox?.119:.076
      const sleeve=lock(elbow,lady||fox?pearl:skin,[[-.214,end,.91*end],[-.112,end,.93*end],[0,.078,.071],[.058,.036,.041]],16)
      if(fox)detailUV(sleeve.geometry,16,true)
      if(!cat){
        cone(elbow,trim,0,-.174,0,end+.016,.027,end+.015,16)
        const radius=fox?.112:.074
        for(let i=0;i<8;i++)oval(elbow,pearl,radius*Math.sin(i*.785),-.201,radius*Math.cos(i*.785),.026,.03,.027)
        if(lady)bow(kit,elbow,0,-.176,.093,.043,red)
      }
    }
    return moveLining?(t,p)=>{move(t,p);moveLining(t,p)}:move
  }
}
export function shoes(id){
  return (kit,{sides:limbs,fit,palette:{skin}})=>{
    const {oval,cone}=kit,cat=id==='hasiyo',lady=id==='rose',fox=id==='siho',sea=id==='popo'
    for(const {leg,knee,foot,sign:s} of limbs){
      if(sea){
        oval(foot,skin,0,-.267,.045,.11,.091,.159)
        for(let j=-2;j<=2;j++)oval(foot,skin,j*.038,-.305,.156-j*j*.005,.024,.038,.046)
        const g=s<0?leg:foot
        cone(g,blue,0,-.143,0,.099,.045,.096,20)
        for(let i=0;i<9;i++)oval(g,pearl,.086*Math.sin(i*.698),-.116,.086*Math.cos(i*.698),.032)
        if(s<0)star(kit,g,0,-.15,.103,.05,0x776bcc)
        continue
      }
      const dark=cat||lady,c=dark?ink:0xe2d0f9
      if(!fox){
        const sock=cat?0x392c42:lady?0x61475b:snow,l=fit.hip-fit.knee-.15
        const mone=id==='mone'
        if(mone){
          cone(leg,sock,0,-.226,0,.082,.178,.093,18)
          cone(leg,pearl,0,-.14,0,.096,.025,.097,18)
          if(s<0){
            for(const sign of sides)cone(knee,lilac,0,-.043,0,.094,.018,.094,16).rotation.z=sign*.25
            bow(kit,knee,-.062,-.043,.079,.068,0xd6a4ee)
          }
        }else cone(leg,sock,0,-.19,0,.082,.25,.093,18)
        oval(knee,sock,0,0,0,.086,.098,.091)
        cone(knee,sock,0,-l*.53,0,.07,l*1.19,.087,20)
        if(!mone)cone(leg,cat&&s<0?gold:dark?ink:pearl,0,-.094,0,.094,.029,.093,18)
      }
      oval(foot,dark?gold:lilac,0,-.314,.049,.134,.046,.184)
      oval(foot,c,0,-.252,.048,.124,.099,.172)
      cone(foot,dark?gold:lilac,0,-.139,0,.096,.034,.094,18)
      if(!lady)bow(kit,foot,0,-.185,.189,.099,cat?gold:lilac)
      if(lady||cat){
        oval(foot,0x876079,-.048,-.228,.197,.029,.012,.008).rotation.z=.36
        if(cat)for(const sign of sides)oval(foot,gold,sign*.042,-.159,.102,.011,.073,.011).rotation.z=-sign*.44
      }
      if(fox)flower(kit,foot,0,-.246,.213,.048,pearl)
    }
  }
}
export function features(id){
  return (kit,{mount,root,head,body,sides:limbs,fit,palette})=>{
    const {group,oval,sweep,lock}=kit
    if(id==='mone'){
      const bubbles=Array.from({length:6},(_,i)=>{
        const g=group(body)
        const r=.021+.012*(i%3)
        oval(g,i%2?0xedb1ed:0x98dcff,0,0,0,r)
        oval(g,pearl,-r*.25,r*.34,r*.81,r*.24)
        return g
      })
      return (t,p)=>{
        const w=p.visit?.mode==='warm'?p.visit.w:.44*p.special
        bubbles.forEach((g,i)=>{
          const u=(t*.55+i/6)%1
          g.visible=w>.05
          g.position.set((i%2?1:-1)*(.313+.32*u+.059*Math.sin(i+t*3)),.533+u*.489,.337)
          g.scale.setScalar(w*Math.sin(u*Math.PI))
        })
      }
    }
    if(id==='siho'){
      const rod=group(root)
      rod.name='sunStaff'
      const tip=group(rod,0,1.16,0)
      lock(rod,pearl,[[-.873,.015,.015],[.829,.021,.021],[1.09,.014,.014]],12)
      oval(rod,gold,0,-.862,0,.032,.059,.032)
      const spiral=Array.from({length:16},(_,i)=>{
        const a=i*.38,r=.183-.009*i
        return [r*Math.sin(a),-r*Math.cos(a),.01,.024]
      })
      sweep(tip,gold,spiral,10)
      for(const y of [-.785,.188,.895,.943])kit.cone(rod,gold,0,y,0,.027,.032,.027,16)
      for(const s of sides)sweep(tip,pearl,[[0,.172,.024,.017],[s*.053,.216,.006,.024],[s*.079,.242,.014,.001]],10)
      star(kit,tip,0,.205,0,.08,gold)
      oval(tip,pearl,0,.205,.024,.032)
      sweep(tip,pearl,spiral.map(([x,y,z])=>[x-.006,y,z+.021,.009]),8)
      for(let i=0;i<3;i++)oval(tip,gold,.065+i*.04,-.161+i*.037,.01,.016,.056,.016)
      const grip=rod.position.clone()
      rod.rotation.set(.087,0,-.382)
      rod.scale.y=1.094
      const carrier=limbs[1].arm.parent
      const sway=plumeMotion(kit,mount('tail',[0,-.085,.075]),true)
      const cape=mount('wingL')
      cape.position.x=0
      lock(cape,pearl,[[-.453,.461,.061,-.164],[-.37,.393,.081,-.15],[.029,.241,.085,-.01],[.093,.136,.041]],24)
      for(const s of sides){
        sweep(cape,gold,[[s*.164,.038,.013,.024],[s*.333,-.197,-.013,.021],[s*.451,-.586,-.139,.025]])
        sweep(cape,pearl,[[s*.102,.026,.039,.061],[s*.275,-.106,.067,.095],[s*.413,-.429,-.053,.066],[s*.451,-.571,-.139,.015]])
      }
      return (t,p)=>{
        cape.rotation.y=-.51*p.trail+.07*p.swing
        const hold=p.propPose
        rod.visible=hold>.6
        rod.scale.y=1.094*Math.max(.001,(hold-.6)/.4)
        sway(t,p)
        if(!hold)return
        // The two hands meet before the staff extends.
        rod.position.set(.135+.022*p.walk,1.002+.048*p.walk+.012*Math.abs(p.swing),.376)
        for(const limb of limbs){
          const right=limb.sign>0
          grip.set(0,right?.09:-.021,0).multiplyScalar(1.094).applyQuaternion(rod.quaternion)
            .add(rod.position).sub(carrier.position)
          reach(limb,hold,grip.x,grip.y,grip.z,limb.sign,-1,.07,-limb.sign,.11,.25)
          if(right)limb.fingers.rotation.x+=(1.36-limb.fingers.rotation.x)*hold
        }
      }
    }
    if(id==='popo'){
      const swim=squid(kit,root)
      const finger=limbs[0].wrist
      const point=group(finger)
      point.position.z=.033
      oval(point,palette.skin,-.035,-.139,0,.025,.09,.026)
      return (t,p)=>{
        point.scale.setScalar(.001+.999*p.special)
        point.rotation.x=-.18*p.special
        swim(t,p)
      }
    }
    if(id==='hasiyo'){
      const bead=group(head,.275,-.168,.38)
      lock(bead,0x96cff8,[[-.037,.005,.006],[-.014,.022,.019],[.04,.001,.001]],10)
      oval(bead,pearl,-.007,-.006,.016,.006,.008,.005)
      const sway=plumeMotion(kit,mount('tail'),false)
      return (t,p)=>{
        bead.visible=p.surprise>.33
        bead.position.y=-.164-.017*Math.sin(t*3.1)
        sway(t,p)
      }
    }
    if(id==='rose'){
      const coat=mount('wingL')
      coat.position.x=0
      lock(coat,pearl,[[-.826,.49,.107,-.215],[-.675,.469,.114,-.197],[-.381,.391,.127,-.137],[-.064,.337,.142,-.073],[.071,.174,.079]],30)
      for(const s of sides){
        sweep(coat,gold,[[s*.207,.008,.042,.01],[s*.32,-.27,-.024,.01],[s*.431,-.681,-.12,.009],[s*.478,-.812,-.181,.009]],9)
        const g=group(coat,s*.24,0,.023)
        g.rotation.z=s*.479
        sweep(coat,0xdbc8d4,[[s*.143,.04,.021,.009],[s*.309,-.201,-.038,.013],[s*.389,-.581,-.12,.014],[s*.453,-.799,-.179,.009]])
        sweep(coat,0xfff1e6,[[s*.066,.041,-.166,.021],[s*.116,-.341,-.268,.049],[s*.176,-.813,-.311,.058]])
        lock(g,0xf2e8f7,[[-.783,.116,.119],[-.297,.079,.092],[-.03,.094,.093],[.092,.019,.05]],18)
        for(const y of [-.738,-.659])kit.cone(g,gold,0,y,0,.117,.029,.116,20)
      }
      return (t,p)=>{coat.rotation.set(.08+.14*p.walk,.08*p.swing-.38*p.trail,-.062*p.swing)}
    }
  }
}
