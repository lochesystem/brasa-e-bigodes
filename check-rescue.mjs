import assert from 'node:assert/strict'
import {start,enter,exitFor,map,walkPaths,rescue,combatPool,insects} from './chapter.js'
const s=start([0,1,2,4],2)
assert.equal(s.room,6)
for(const n of rescue){
 if(n!==6)enter(s,n)
 const m=map(s)
 for(let i=0;i<m.pts.length;i++){
  const paths=walkPaths(s,i)
  assert.equal(Object.keys(paths).length,m.pts.length)
  for(const j of m.edges[i])assert(m.edges[j].includes(i))
 }
 assert.equal(insects(s),n===8)
 assert.equal(combatPool(s,s.team[0],true).attack,n===8?1:2)
 assert.equal(exitFor(s),null)
 s.foes=[]
 assert.equal(exitFor(s),null)
 s.team[0].p=m.goal
 if(m.second!==undefined){
  assert.equal(exitFor(s),null)
  s.team[1].p=m.second
  s.team[1].hp=0
  assert.equal(exitFor(s),null)
  s.team[1].hp=1
 }
 assert.equal(exitFor(JSON.parse(JSON.stringify(s))),n===8?'win':n+1)
}
console.log('Resgate de Lily: mapas, encontros, objetivos e vitória verificados.')
