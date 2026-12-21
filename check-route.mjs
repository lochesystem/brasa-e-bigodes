import assert from 'node:assert/strict'
import {start,enter,exitFor,map,track,walkPaths,routes} from './chapter.js'
for(const kitchen of [true,false]){
 const s=start([0,1,2,3])
 assert.equal(s.team[0].cheese,Number(s.order[0]!==0))
 assert.deepEqual(track(s),s.order)
 s.order.shift()
 assert.equal(track(s).length,5)
 s.team[2].hp=0
 assert(!track(s).includes(2))
 s.team[2].hp=1
 const legs=kitchen?[1,4,2,4,5,3,'win']:[1,4,5,3,'win']
 for(const dest of legs){
  if(s.foes.length)assert.equal(exitFor(s),null)
  s.foes=[]
  assert(!track(s).includes('foes'))
  const goal=dest===2?8:map(s).goal
  if(s.room===1){
   assert(walkPaths(s,28)[13])
   assert(!walkPaths(s,28)[26])
   s.team[0].p=8
   assert.equal(exitFor(s),null)
  }
  for(const h of s.team){
   assert(routes(s,h.p)[goal],map(s).name)
   h.p=goal
  }
  assert.equal(exitFor(s),dest)
  if(dest!=='win')enter(s,dest)
  if(s.kitchen&&dest===4)assert.equal(s.foes.length,0)
 }
}
console.log('Percursos, iniciativa e água verificados.')
