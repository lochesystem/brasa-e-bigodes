import assert from 'node:assert/strict'
import {start,walkPaths,map} from './chapter.js'
import {chapters,rooms,setupBook,splitAfterLab} from './storybook.js'
for(let n=1;n<=5;n++){
 const ids=n===2?[0,1,2,5]:n===4?[0,1,2,3,4,5]:[0,1,2,3]
 const {tiles,heroes,limit}=setupBook(n,ids)
 assert.equal(limit,[0,6,5,5,6,6][n])
 assert.equal(tiles.length,n<4?3:4)
 assert.equal(new Set(tiles.map(t=>t.id)).size,tiles.length)
 assert(tiles.every(t=>rooms[t.id]))
 assert(heroes.every(h=>tiles.some(t=>t.id===h.room)))
 assert.equal(heroes.filter(h=>h.room===chapters[n].start).length,[0,4,3,4,6,4][n])
}
for(const [n,ids] of [[1,[0,1,2,5]],[2,[0,1,2,3]],[3,[0,2,3,4]],[4,[1,2,3,4]],[5,[0,1,2,2]]])
 assert.throws(()=>setupBook(n,ids))
assert.throws(()=>splitAfterLab([0,1,2,3,4,5]))
assert.deepEqual(splitAfterLab([0,1,3,2,4,5]),[[0,1,3],[2,4,5]])
const s=start([0,1,2,3],1)
assert.deepEqual(s.team.map(u=>u.p),[30,30,30,30])
assert.deepEqual(map(s).pts[30],[364,685])
assert(!s.foes.some(f=>f.p===30))
assert(walkPaths(s,30)[13].length>0)
assert.equal(start([0,1,2,3],2).room,6) // legacy adventure remains separate
console.log('Montagens I–V e início jogável do capítulo I verificados.')
