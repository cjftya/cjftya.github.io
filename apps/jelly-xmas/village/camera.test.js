import test from 'node:test'
import assert from 'node:assert/strict'
import {rail} from './rail.js'
import {cameraNear,stagePitch} from './camera.js'
import {landmarks} from './layout.js'

test('stage and all three lineups retain floor, towers and lamps during a full orbit',()=>{
  const views=landmarks.filter(v=>v.id==='stage'||v.lineup)
  assert.equal(views.length,4)
  for(const {id,camera:[,y,z,,pitch,k],lineup} of views){
    for(const zoom of [k,1,.55,.4,.226,.2]){
      const distance=zoom<=.4?56:32
      const height=(lineup?7.32*2.22:11.5*1.54)*9/16/zoom
      for(let i=0;i<360;i++){
        const a=i*Math.PI/180,b=lineup?pitch:stagePitch(pitch,zoom,a)
        const margin=distance-cameraNear(distance,height,b,zoom,true,a)
        const x=Math.sin(a)*Math.cos(b),f=Math.cos(a)*Math.cos(b)
        const floor=Math.hypot(6.82*x,3.78*f)+(.84-y)*Math.sin(b)+(14.83-z)*f
        const towers=6*Math.abs(x)+(4.55-y)*Math.sin(b)+(12.27-z)*f
        const lamps=6*Math.abs(x)+(3-y)*Math.sin(b)+(17.88-z)*f
        assert.ok(Math.max(floor,towers,lamps)<margin,id+' '+zoom+' '+i)
      }
    }
  }
})

test('overhead depth range tightens smoothly without cutting close or low views',()=>{
  assert.equal(cameraNear(6.8,6,.9,2,false),1)
  assert.equal(cameraNear(49,72,.2,.226,false),1)
  assert.equal(cameraNear(49,72,1.07,.226,false),12)
  assert.equal(cameraNear(56,44,.29,.4,true),1)
  let last=1
  for(let d=35;d<=50;d+=.1){
    const near=cameraNear(d,60,.9,.3,false)
    assert.ok(near>=last&&near-last<.14)
    last=near
  }
})

test('zooming out from the front stage keeps the sky railway behind the near plane',()=>{
  for(let k=.2;k<1.56;k+=.01){
    const b=stagePitch(.29,k,0)
    const margin=32-cameraNear(32,10/k,b,k,true,0)
    for(let j=0;j<192;j++){
      const [,y,z]=rail(j/192)
      assert.ok((y-1.83)*Math.sin(b)+(z-14.95)*Math.cos(b)<margin)
    }
  }
  for(let b=.08;b<1.18;b+=.005)assert.ok(stagePitch(b+.005,1.54,0)>stagePitch(b,1.54,0))
})
