import {makeStrand,fringe} from './fringe.js'
const gold=0xffc451
export function flower({oval},parent,x,y,z,r,color){
  for(let i=0;i<5;i++){
    const a=i*2*Math.PI/5
    oval(parent,color,x+Math.sin(a)*r*.56,y+Math.cos(a)*r*.56,z,.32*r,.53*r,.23*r).rotation.z=-a
  }
  oval(parent,gold,x,y,z+r*.2,r*.25)
}
export function bow(kit,parent,x,y,z,r,c){
  const {oval,group}=kit
  const g=group(parent,x,y,z)
  g.scale.setScalar(r)
  const highlight=c===0x452d3b?0x795061:c===0xb17ad9?0xe4b0fe:0x80a9fb
  for(const s of [-1,1]){
    const wing=group(g,s*.56,.058,0)
    wing.rotation.z=s*1.36
    kit.lock(wing,c,[[-.55,.142,.082],[-.43,.43,.183],[-.26,.506,.25],[.18,.304,.17],[.51,.12,.09]],12)
    kit.sweep(g,highlight,[[s*.143,0,.17,0],[s*.481,.135,.207,.036],[s*.826,.244,.238,.02],[s*.939,.34,.201,0]],8)
    oval(g,c,s*.41,-.43,-.05,.22,.5,.14).rotation.z=s*.64
  }
  oval(g,c,0,0,.22,.252,.246,.21)
  oval(g,highlight,-.039,.125,.381,.119,.031,.031)
  return g
}

export function hair(kind){
  return (kit,{head,palette:{hair:c,shade,light}})=>{
    const {group,oval}=kit
    const palette={hair:c,shade,light},sweep=makeStrand(kit,palette)
    const pink=kind==='churros',gray=kind==='ohwayo',blue=kind==='yui'
    const locks=[],drops=[],bows=[]
    oval(head,c,0,.044,-.124,.521,.496,.441)
    // Radial crown panels connect the fringe to the mobile lengths.
    // The outermost pair starts just behind the temples at either ear.
    for(let j=-4;j<=4;j++){
      const a=j*.405,x=Math.sin(a),z=-Math.cos(a),part=.02*Math.sin(j*3)
      sweep(head,c,[[.019*x,.549,.014*z,.025],[.231*x,.509,.238*z-.02,.099,.091],
        [.429*x,.333,.423*z-.038,.126,.108],[.454*x,.093,.46*z-.056,.128,.107],
        [.446*x,-.154,.43*z-.069,.116,.102],[.424*x,-.282+part,.399*z-.055,.081,.069],
        [.375*x+(pink?.052:0)*Math.sign(j),-.396+part,.342*z-.04,0]],12)
    }
    oval(head,c,0,.23,-.036,.523,.371,.476)
    const back=group(head,0,.15,-.31)
    // Curved layers behind the head. The lengths swing from the nape.
    for(let j=-3;j<=3;j++){
      const x=j*.122,k=Math.abs(j),wave=Math.sin(2.4*j+.7)
      const l=(pink?.534:gray?.995:blue?1.27:1.415)-.043*k+.055*wave
      const curl=pink?.014:blue?.028:gray?.065:.095
      const root=-.151+.016*j*j
      sweep(back,j%2?c:shade,[[x*.57,.314,.112,.049],[x,.054,root+.061,.151,.13],
        [x*1.17+curl*wave,-l*.38,root,.147,.128],[x*1.18-curl*wave,-l*.68,root+.056,.128,.111],
        [x*1.25+curl*wave,-l*.91,root+.086,.072],[x*1.13+curl*1.54*wave,-l,root+.046,0]],14)
      if(!pink&&k>0){
        const d=Math.sign(j)
        sweep(back,j>0?light:c,[[x,.041,root-.051,0],
          [x*1.17+curl*wave+d*.063,-l*.38,root-.099,.031,.016],
          [x*1.18-curl*wave+d*.074,-l*.68,root-.022,.038,.018],
          [x*1.25+curl*wave+d*.057,-l*.91,root+.036,.021,.014],
          [x*1.13+curl*wave+d*.093,-l-.056,root+.033,0]],9)
      }
      if(!pink)sweep(back,light,[[x,.051,root-.07,0],[x*1.17+curl*wave,-l*.38,root-.127,.019,.009],
        [x*1.18-curl*wave,-l*.68,root-.052,.022,.011],[x*1.25+curl*wave,-l*.91,root+.014,0]],9)
    }
    for(const s of [-1,1]){
      const strand=(g,col,points)=>sweep(g,col,points.map(([x,...a])=>[s*x,...a]),14)
      const tie=pink?group(head,s*.471,.365,.174):head
      if(pink)tie.name='ponytailTie'+s
      const lock=pink?group(tie):group(head,s*.39,.18,-.176)
      locks.push({s,lock})
      strand(head,c,[[.18,.447,.051,.048],[.369,.331,.101,.097],
        [.478,.121,.066,.094,.121],[.482,-.094,.058,.082,.136],
        [.445,-.255,.093,.064,.084],[gray?.535:.394,-.353,.113,0]])
      if(pink){
        for(let j=0;j<3;j++){
          const x=.058*j
          strand(lock,[c,c,light][j],[[0,0,0,.052],[.061+x,.024,-.091,.109],
            [.082+x,-.26,-.168-.044*j,.115],[.023+x,-.64,-.119-.056*j,.103],
            [.141+x,-1.036,-.111-.073*j,.096],[.086+x,-1.283+.057*j,-.082-.04*j,.068],
            [.019+x,-1.343+.068*j,.083,.039],[.002+x,-1.221+.073*j,.128,0]])
        }
        oval(tie,0x422633,0,0,0,.089,.121,.131)
        const ribbon=bow(kit,tie,.012*s,.013,.124,.239,0x452d3b)
        bows.push({ribbon,s})
        ribbon.name='twinBow'+s
        ribbon.rotation.set(-.12,s*.55,-s*.95,'YXZ')
      }else{
        const len=gray?.986:blue?1.31:1.46
        for(let j=0;j<3;j++){
          const x=.065*j
          strand(lock,[c,c,light][j],[[0,.116,0,.043],[.044+x,-.175,-j*.036,.098],
            [.015+x,-len*.4,-.04,.086],[blue?.059+x:.13+x,-len*.66,.05-j*.067,.098],
            [.059+x,-len*.86,.09-j*.058,.064],[.021+x,-len*.936,.12,.035],
            [.019+x+(gray?.136:-.087),-len+.041*j,.167,0]])
        }
      }
      if(pink){
        strand(lock,light,[[.039,.018,.036,0],[.134,-.29,.011,.018],[.093,-.617,.018,.014],
          [.186,-.859,.046,.012],[.243,-1.021,.071,0]])
        strand(lock,c,[[.06,0,0,.036],[.151,-.29,-.038,.052],[.104,-.64,-.03,.05],
          [.249,-1.018,.018,.053],[.237,-1.304,.143,.071],[.334,-1.384,.151,.051],[.404,-1.299,.148,0]])
      }else{
        if(gray||blue){
          const end=gray?.75:1.237
          strand(lock,c,[[.033,-.04,.04,.032],[.115,-end*.34,.117,.043],
            [.217,-end*.66,.153,.035],[.209,-end*.84,.172,.021],
            [gray?.285:.124,-end*.92,.216,0]])
        }
        if(kind==='aya'){
          strand(lock,c,[[.045,-.148,.073,.019],[.118,-.473,.18,.06],[.062,-.704,.257,.049],
            [.223,-.94,.225,.074],[.199,-1.195,.213,.047],[.097,-1.303,.206,.032],[.031,-1.209,.207,0]])
          strand(lock,light,[[.08,-.658,.28,0],[.224,-.949,.297,.015],[.199,-1.184,.261,.008],[.144,-1.251,.241,0]])
        }
        const len=gray?.765:blue?1.20:1.36
        strand(lock,c,[[.044,.053,.028,.034],[.064,-.238,.209,.083],
          [.007,-len*.46,.238,.079],[.136,-len*.743,.242,.094],
          [.098,-len*.929,.247,.055],[gray?.21:-.054,-len,.233,0]])
        strand(lock,light,[[.082,-.229,.253,0],[.038,-len*.463,.314,.016],
          [.155,-len*.739,.336,.014],[.123,-len*.86,.297,0]])
      }
    }
    fringe(sweep,head,kind,palette)
    if(kind==='aya'){
      sweep(head,gold,[[-.037,.54,.14,.012],[-.099,.665,.12,.019],[-.043,.759,.089,.021],[.057,.76,.076,.013],[.094,.704,.093,0]])
      for(const [x,y,z,r] of [[.323,.419,.292,.093],[.416,.356,.264,.076],[.394,.451,.238,.061]])
        flower(kit,head,x,y,z+.121,r,x<.39?0xffefff:0xcd83fc)
      for(const s of [-1,1]){
        flower(kit,head,s*.425,-.29,.392,.052,0xd790ef)
        oval(head,gold,s*.425,-.231,.358,.012,.043,.011)
      }
      for(let j=0;j<3;j++)oval(head,gold,.465+j*.033,.31-j*.06,.345,.016,.03,.017)
    }
    if(gray){
      sweep(head,c,[[0,.548,0,.021],[.068,.63,.023,.015],[.166,.61,.024,0]])
      for(const s of [-1,1]){
        // The pin stays on the ear. Only the pendant swings below it.
        const ear=group(head,s*.419,-.144,.241)
        ear.name='ear'+s
        ear.rotation.y=s*.48
        oval(ear,0xffd5be,0,0,0,.066,.093,.055)
        oval(ear,0xefaa99,.007*s,.009,.039,.037,.057,.021)
        const pin=group(ear,s*.007,-.055,.052)
        pin.name='stud'+s
        oval(pin,0xfff0d1,0,0,0,.021)
        const drop=group(pin)
        drop.name='pendant'+s
        drops.push({s,drop})
        oval(drop,0xffe1ad,0,-.029,0,.008,.028,.009)
        kit.lock(drop,0xfff2db,[[-.156,.001,.001],[-.099,.042,.019],[-.042,.001,.001]],6)
        kit.lock(drop,0xc51749,[[-.143,.001,.001,.016],[-.099,.029,.013,.016],[-.055,.001,.001,.016]],6)
        oval(drop,0xffc5d9,-.006,-.084,.029,.005,.011,.004)
      }
    }
    if(blue){
      const hat=group(head,0,.26,-.135)
      hat.rotation.z=-.15
      oval(hat,0xfffaff,0,.012,0,.619,.459,.488)
      oval(hat,0x4387db,0,-.036,.05,.588,.43,.484)
      bow(kit,head,-.473,.366,.32,.142,0x3763c2).rotation.z=.38
      for(let j=0;j<2;j++){
        const feather=group(head,-.489,.402,.319)
        feather.rotation.z=.27+j*.69
        oval(feather,0x4e80cf,0,.115,0,.062,.159,.031)
        oval(feather,0xf7faff,0,.115,.014,.052,.148,.027)
      }
      for(let i=0;i<10;i++){
        const u=i/9,x=-.257-.19*Math.sin(u*1.76),y=.373-u*.542,z=.453-.06*u
        const twist=i%2?-1:1
        sweep(head,i%2?light:c,[[x-.051*twist,y+.067,z-.037,.009],
          [x-.021*twist,y+.024,z,.039,.032],[x+.026*twist,y-.011,z,.035,.031],
          [x+.054*twist,y-.051,z-.031,0]],12)
      }
      bow(kit,head,-.437,-.183,.399,.056,0x3763c2)
      for(let i=0;i<3;i++)oval(head,0x2456bd,.384,.197-i*.061,.426,.081,.014,.023).rotation.z=i===1?.74:.21
    }
    return (t,p)=>{
      for(const {ribbon,s} of bows){
        ribbon.rotation.z=-s*.95-.36*p.swayLag+.031*p.swing
        ribbon.rotation.y=s*.55-.21*p.trail
      }
      back.rotation.y=-.7*p.trail
      back.rotation.x=.047+.026*Math.sin(t*2.2)+.091*p.walk+.024*p.swing
      back.rotation.z=-.41*p.swayLag-.6*p.tilt+.018*Math.sin(t*2.7)
      for(const {s,drop} of drops){
        drop.rotation.z=-1.35*p.swayLag-.67*p.tilt+.046*Math.sin(t*3.5+s)+.125*p.swing
        drop.rotation.x=-.15-.48*p.nod+.32*p.step
      }
      for(const {s,lock} of locks){
        lock.rotation.y=-(pink?.97:.65)*p.trail
        lock.rotation.x=.034+.032*Math.sin(t*2.7+s)+.08*p.walk+s*(pink?.32:.163)*p.step
        lock.rotation.z=-.58*p.swayLag-p.tilt*.63+s*(.034*Math.cos(t*2.5+s)+(pink?.082:.031)*Math.abs(p.swing)+.035*p.wave)
      }
    }
  }
}
