import assert from 'node:assert/strict'
import {start,enter,exitFor,watch,releaseClasp,fireArrow,equipment,walkPaths,remaining} from './chapter.js'
for(const choice of ['delay','lure']){
 let s=start([0,5,2,3],3)
 assert.equal(s.room,5)
 assert.equal(equipment(s.team[1]).ranged,true)
 for(const {room,goals} of watch){
  if(room!==5)enter(s,room)
  assert.equal(s.team[1].cheese,2*watch.findIndex(m=>m.room===room))
  if(room===0)assert.equal(s.foes.length,choice==='delay'?5:3)
  for(const p of goals)assert(walkPaths(s,s.team[0].p)[p])
  s.team[0].p=goals[0]
  assert.equal(exitFor(s),null)
  s.foes=[]
  if(room===5){
   assert.equal(exitFor(s),'arrow')
   fireArrow(s,choice);fireArrow(s,choice)
   assert.equal(s.limit,choice==='delay'?7:6)
  }else if(room===0){
   assert.equal(releaseClasp(s),1)
   s=JSON.parse(JSON.stringify(s))
   assert.equal(releaseClasp(s),undefined)
   assert.deepEqual(remaining(s),[15])
   s.team[0].p=15
   assert.equal(releaseClasp(s),2)
  }else assert.equal(exitFor(s),'win')
 }
}
console.log('Vigia · arco, rotas, escolhas, fechos, salvamento e vitória OK')
