// CPU only. No WebGL, canvas portraits or GPU work. Warm up for ten seconds.
import {kit} from '../characters/testKit.js'
import {placements} from '../village/layout.js'
import {PerspectiveCamera} from 'three'
import {placeResidents} from '../village/residents.js'
import {weather,villageWeather} from '../village/winter.js'
let seed=42
Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
const crowd=placeResidents(kit,placements,new Set())
const cam=new PerspectiveCamera(54,1.6,.1,180)
cam.position.set(0,34,46);cam.lookAt(0,1,0)
let sim=0,poses=0,frames=0
for(let i=0;i<4200;i++){
 const t=i/60,a=performance.now()
 crowd.update(t,false,true,null,villageWeather(weather(t)))
 const b=performance.now()
 crowd.adjustDetail(cam)
 const c=performance.now()
 if(i>=600){sim+=b-a;poses+=c-b;frames++}
}
console.log({simMs:sim,poseMs:poses,totalMs:sim+poses,frames,finalX:crowd.people.map(p=>p.position[0].toFixed(3)).join()})
