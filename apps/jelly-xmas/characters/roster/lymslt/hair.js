import {peachHair} from './peachHair.js'
import {makeStrand} from '../honeyz/fringe.js'
import {fringe} from '../acaxia/fringe.js'
import {gold,pearl} from '../acaxia/hair.js'

export function hair(id){
  const host=id==='youngyoung',blue=id==='kaya',green=id==='ziyu',pink=id==='chaerin'
  return (kit,{head,palette})=>{
    const {oval,group,sweep}=kit,{hair:c,trim}=palette
    const lock=makeStrand(kit,palette)
    if(pink)return peachHair(kit,head,lock,c)
    oval(head,c,0,.111,-.084,.525,.49,.473)
    oval(head,c,0,.233,.012,.5,.35,.435)
    const back=group(head,0,.15,-.28)
    for(let j=-5;j<=5;j++){
      const a=j*.317,x=Math.sin(a),z=-Math.cos(a)
      lock(head,c,[[0,.575,0,.022],[.239*x,.522,.237*z,.105,.078],
        [.423*x,.349,.408*z-.012,.135,.101],[.465*x,.076,.46*z-.04,.129,.102],
        [.448*x,-.164,.436*z-.06,.12,.098],[.43*x,-.311,.39*z-.039,.085,.067],
        [.345*x,-.376+.036*Math.cos(j),.332*z,0]])
      if(blue&&Math.abs(j)<5){
        const h=-1.39+.153*Math.sin(j*4)
        lock(back,c,[[x*.28,.192,.28*z,.074],[x*.428,-.253,.274*z,.168],
          [x*.495,-.731,.268*z,.167],[x*.634,-1.072,.317*z,.136],
          [x*.621,h,.251*z,.074],[x*.447,h-.11,.198*z,0]],12)
      }
    }
    // Use the fitted temple and crown profiles of the shared SD skull.
    fringe(host?'rose':blue?'hasiyo':'mone',head,lock,palette)
    for(const s of [-1,1]){
      if(host){
        oval(head,c,s*.532,.352,.025,.195,.209,.212)
        for(let j=0;j<10;j++){
          const a=j*.628
          oval(head,j%2?gold:0xffd06b,s*.528,.35+.201*Math.cos(a),.045+.215*Math.sin(a),.043,.072,.058).rotation.x=a
        }
        for(let j=0;j<2;j++)lock(back,c,[[s*.436,.128,.25,.076],[s*.458,-.342,.225,.064],
          [s*(.62+j*.071),-.84,.243,.041],[s*(.704+j*.07),-1.22,.29,.031],
          [s*.58,-1.435+j*.183,.357,.019],[s*.46,-1.399+j*.181,.368,0]],10)
      }
      if(green||blue){
        const length=green?.116:.076
        oval(head,gold,s*.391,-.172,.337,.023)
        sweep(head,gold,[[s*.391,-.17,.337,.008],[s*.4,-.24,.35,.007]],7)
        sweep(head,trim,[[s*.4,-.221,.35,.012],[s*.4,-.263,.35,.03],[s*.4,-.269-length,.35,green?.043:0]],10)
      }
      if(green)lock(head,c,[[s*.457,.146,.138,.072],[s*.515,-.1,.158,.071],
        [s*.508,-.289,.224,.058],[s*.378,-.373,.275,.027],[s*.301,-.364,.294,0]])
    }
    const metal=host?0x331c1f:0xebdbbe
    for(const s of [-1,1]){
      const slope=host?s:1
      const y=.218+(host?0:s*.046)
      sweep(head,metal,[[.238,y+.052*slope,.499,.014],[.327,y,.452,.016],[.411,y-.052*slope,.378,.011]],9)
      if(blue||green)for(const k of [-1,1])sweep(head,metal,[[.333,y,.474,.009],[.34+k*.088,y+.042,.466-k*.043,.012],[.341+k*.127,y+.087,.412-k*.055,0]],7)
    }
    if(blue){
      oval(head,gold,.339,.205,.472,.06,.08,.024)
      oval(head,0x334bd0,.339,.205,.492,.046,.062,.022)
      oval(head,pearl,.325,.232,.513,.012)
    }
    return (t,p)=>back.rotation.set(.038*p.walk+.135*p.step,-.76*p.trail+.054*Math.sin(t*2.6),-.43*p.swayLag-.32*p.tilt)
  }
}
