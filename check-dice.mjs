import assert from 'node:assert/strict'
import {faces} from './faces.js'
import {rollCombat,start,equipment} from './chapter.js'
const originalRandom = Math.random
try {
 for(let i=1;i<=6;i++){
  const s=start([0,1,2,3])
  const h=s.team[0]
  Math.random=()=>(i-.5)/6
  assert.equal(faces[i].steps,[1,2,1,2,3,3][i-1])
  assert.equal(!!faces[i].star,[3,4,6].includes(i))
  let r=rollCombat(s,h)
  assert.equal(r.hits,i>=4?r.a.length:0)
  assert.equal(r.blocks,i>=5?r.d.length:0)
  assert.equal(h.cheese>=r.a.length,i===1)
  h.weapon=0
  r=rollCombat(s,h)
  assert.equal(r.hits,[0,0,0,2,1,2][i-1]*r.a.length)
  r=rollCombat(s,s.team[1])
  assert.equal(r.hits,[2,3].includes(i)?r.a.length:0)
  const def=equipment(h).def
  h.items.push(5)
  assert.equal(equipment(h).def,def+1)
 }
} finally {Math.random=originalRandom}
console.log('Seis faces, busca, combate e equipamento verificados.')
