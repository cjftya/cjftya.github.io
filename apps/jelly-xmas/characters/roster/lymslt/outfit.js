import {hemMotion,skirt} from '../../drape.js'
import {flower} from '../honeyz/hair.js'
import {gold,pearl,ink} from '../acaxia/hair.js'

export function knot(kit,parent,x,y,z,c){
  const g=kit.group(parent,x,y,z)
  for(const s of [-1,1]){
    kit.sweep(g,c,[[0,0,0,.012],[s*.052,.028,0,.012],[s*.069,-.012,0,.011],[s*.029,-.019,.006,.012],[0,0,.01,.012]],7)
    kit.sweep(g,c,[[s*.012,0,0,.007],[s*.022,-.069,.014,.008],[s*.03,-.15,.027,.017]],8)
    kit.oval(g,gold,s*.023,-.075,.015,.011)
  }
  kit.oval(g,c,0,.031,0,.019,.035,.017)
  kit.oval(g,pearl,0,0,.018,.013)
  return g
}

export function outfit(id){
  const host=id==='youngyoung',blue=id==='kaya',green=id==='ziyu',pink=id==='chaerin'
  return (kit,{body,sides,fit,palette:{trim,cloth}})=>{
    const {cone,oval,sweep,lock,group}=kit
    const {cloth:hem,move}=hemMotion(group,body,.523)
    const edge=host?0xe9b378:pink?trim:blue?ink:0xe9dee0
    const top=blue?pearl:cloth
    lock(body,top,[[.412,.224,.19],[.55,.212,.176],[.708,.263,.201],[.793,.189,.148],[.853,.104,.093]],28)
    for(const s of [-1,1]){
      sweep(body,edge,[[s*.112,.853,.05,.028],[s*.143,.788,.106,.035],
        [s*.089,.738,.193,.033],[-s*.019,.675,.208,.029],[-s*.148,.604,.153,s<0?.022:0]],12)
      if(host)for(let j=0;j<5;j++)oval(body,pearl,.222*s,.798-j*.029,.05,.05,.038,.091)
    }
    if(green)cone(body,cloth,0,.828,0,.131,.074,.109,20)
    const belt=host?0xb27345:blue?0x343873:pink?trim:0x53633a
    for(const [y,c,h] of [[.5,belt,.089],[.542,host?gold:trim,.009],[.458,host?gold:trim,.011]])
      cone(body,c,0,y,0,.245,h,.239,32).scale.z=.853
    knot(kit,body,-.152,.638,.185,trim)
    // A continuous lining joins the moving skirt to the waist and hips.
    oval(hem,blue?ink:cloth,0,.381,0,.249,.112,.205)
    if(!blue)skirt(kit,hem,.48,.218,.397,cloth,14,pink?trim:green?0x87ac39:0x3a2126)
    if(host){
      lock(hem,pearl,[[.226,.102,.001,.366],[.231,.111,.021,.369],[.258,.208,.047,.329],[.367,.217,.046,.255],[.461,.178,.024,.211]],24)
      for(let i=-7;i<=7;i++){
        const a=i*.217
        oval(hem,0xffe7dd,.22*Math.sin(a),.428-.189*Math.cos(a),.236+.118*Math.cos(a),.039,.033,.026)
      }
    }
    if(blue){
      lock(hem,ink,[[.29,.22,.001],[.301,.27,.228],[.416,.257,.209],[.484,.237,.19]],26)
      sweep(hem,belt,[[-.105,.505,.207,.054,.015],[-.139,.323,.237,.052,.012],[-.168,.133,.263,.044,.01]],10)
      for(let i=0;i<9;i++)oval(hem,0xb8b1db,.048+.021*i,.49-.071*Math.sin(i*.36),.217-.009*i,.014)
    }
    if(pink||green){
      const x=green?.173:-.131
      flower(kit,body,x,.497,.19,.078,pink?0xffb0c5:0xe6cb90)
      sweep(hem,trim,[[x,.481,.197,.021],[x*1.19,.365,.272,.023],[x*1.32,.266,.318,.023]],9)
      if(pink)for(let j=0;j<4;j++)flower(kit,body,.092+.031*j,.711-.044*j,.194-j*.015,.029,trim)
    }
    const cape=blue?group(body,0,.798,-.102):null
    if(cape)lock(cape,cloth,[[-.72,.53,.002,-.205],[-.714,.532,.139,-.205],[-.472,.464,.164,-.169],[-.104,.352,.139,-.067],[.029,.217,.082],[.035,.203,.002]],24)
    for(const {arm,elbow,leg,knee,foot,gripping,sign:s} of sides){
      oval(arm,blue?cloth:top,0,0,0,.111,.109,.11)
      lock(arm,blue?pearl:cloth,[[-.24,.099,.094],[-.087,.114,.107],[.045,.099,.092]],16)
      // Round sleeve gussets cover the open rings at full flexion.
      oval(elbow,top,0,0,0,.106,.105,.103)
      // Leave the wrist clear of the flared cuff on the short grips.
      const end=gripping&&(green||pink)?-.139:-.197
      oval(elbow,top,0,end,0,.091,.055,.09)
      lock(elbow,top,[[end,.138,.133],[end+.083,.144,.141],[0,.098,.095],[.045,.088,.081]],16)
      cone(elbow,pink?trim:green?0x766569:host?edge:0xd6cada,0,end+.024,0,.147,.074,.147,20)
      if(pink)cone(arm,trim,0,-.104,0,.122,.085,.12,16)
      if(host)for(const x of [-.041,.041])oval(elbow,gold,x,-.176,.143,.014)
      if(blue)cone(leg,ink,0,-.051,0,.107,.178,.111,18)
      const sock=pink?0xffeced:host?0x764e47:0x513940
      cone(leg,sock,0,-.203,0,.084,.245,.093,18)
      cone(leg,pink?pearl:cloth,0,-.102,0,.095,.036,.094,18)
      oval(knee,sock,0,0,0,.085,.096,.087)
      const l=fit.hip-fit.knee-.15
      cone(knee,sock,0,-.51*l,0,.071,l*1.18,.086,18)
      if((green||blue)&&s>0)for(let j=0;j<4;j++){
        const y=-.142-.041*j
        sweep(leg,ink,[[-.068,y,.06,.004],[0,y-.028,.09,.005],[.069,y,.061,.004]],6)
      }
      const shoe=pink?pearl:host?0x4c2b2a:0x201f2b
      oval(foot,host?0x372127:pink?0xeccdd2:ink,0,-.316,.048,.128,.045,.185)
      oval(foot,shoe,0,-.251,.05,.122,.098,.17)
      cone(foot,shoe,0,-.128,0,.106,host?.038:.192,.116,18)
      cone(foot,pink?0xffe8e8:shoe,0,host?-.126:-.061,0,.124,.041,.125,16)
      oval(foot,host?gold:pink?trim:0xb6a2aa,s*.08,-.112,.084,.023)
    }
    return (t,p)=>{move(t,p);if(cape)cape.rotation.set(.087*p.walk,-p.trail,.053*p.swing)}
  }
}
