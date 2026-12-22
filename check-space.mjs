import assert from 'node:assert/strict'
import {start,enter,walkPaths,approach,routes,map} from './chapter.js'
import {occupancy,spawnWave} from './encounters.js'
const s=start([0,5,2,3],4)
enter(s,8)
s.team[0].p=17
const f=s.foes.find(v=>v.kind==='w')
for(const k of ['w','c','s']){
 f.kind=k
 assert.equal(occupancy(s,18),4)
 assert.equal(routes(s,17)[18].length,1)
 assert.deepEqual(approach(s,f,17),[])
 assert(!walkPaths(s,17)[18])
 assert(walkPaths(s,17)[19]&&!walkPaths(s,17)[19].includes(18))
 s.float=0
 assert(!walkPaths(s,17)[18])
 assert(walkPaths(s,17)[19].includes(18))
 s.float=null
 const path=approach(s,f,1)
 assert(path.length&&map(s).edges[1].includes(path.at(-1)))
 for(const i of path)assert.equal(occupancy(s,i),0)
}
s.foes=[f]
const m={pts:[[0,0]],enemies:[18],spawn:[0]}
assert.equal(spawnWave(s,m,'1b',a=>a),0)
f.kind='g'
assert.equal(spawnWave(s,m,'1w',a=>a),0)
assert.equal(spawnWave(s,m,'4b',a=>a),3)
assert(!walkPaths(s,17)[18])
f.hp=0
assert(walkPaths(s,17)[18])
console.log('Casas cheias, desvios, ataque adjacente, levitação e reforços OK')
