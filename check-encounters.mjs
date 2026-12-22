import assert from 'node:assert/strict'
import {start,enter,combatPool,shuffle,map,foes} from './chapter.js'
import {hard,sheets,types,decode,spawnWave,prepareEncounter} from './encounters.js?v=28'
const s=start([0,1,2,3])
assert.deepEqual(s.packs.map(a=>a.length),[9,9])
assert.equal(s.encounter.id,-1)
assert.equal(s.foes.length,3)
for(let id=0;id<18;id++){
 const card=sheets[id]
 assert.equal(card.length,7)
 for(const row of card)assert.equal(decode(row).map(([n,k])=>n+k).join(''),row)
 for(let page=1;page<=6;page++){
  if(hard(id)!==(page>=3))continue
  s.packs[+hard(id)]=[id];s.page=page
  enter(s,6)
  assert.equal(s.encounter.id,id)
  assert.equal(s.encounter.row,card[page-1])
  if(id<12)assert.equal(s.traps.length,3)
  if(id>=12&&id<=14)assert.equal(s.order[0],'foes')
  const wave=row=>decode(row).flatMap(([n,k])=>Array(n).fill(k))
  assert.deepEqual(s.foes.map(v=>v.kind),wave(card[page-1]))
  const restored=JSON.parse(JSON.stringify(s))
  assert.equal(spawnWave(restored,map(s),restored.encounter.surge,shuffle),wave(card[6]).length)
  assert.deepEqual(restored.foes.slice(s.foes.length).map(v=>v.kind),wave(card[6]))
  for(const f of restored.foes){
   assert(map(s).pts[f.p])
   assert.equal(combatPool(s,s.team[0],true,f).attack,types[f.kind][3])
   assert.equal(combatPool(s,s.team[0],false,f).defense,types[f.kind][4])
  }
 }
}
for(const chapter of [1,2,3]){
 const st=start([0,1,2,3],chapter)
 for(const page of [1,3]){
  st.page=page
  const n=st.packs[+(page>=3)].length,seen=new Set()
  for(let j=0;j<n;j++){enter(st,7);seen.add(st.encounter.id)}
  assert.equal(seen.size,n)
 }
}
s.page=2;enter(s,4);const id=s.encounter.id
enter(s,2);assert.equal(s.encounter.surge,'3g')
const pack=JSON.stringify(s.packs)
enter(s,4);assert.equal(s.encounter.id,id);assert.equal(foes(s).length,0);assert.equal(JSON.stringify(s.packs),pack)
delete s.encounter;delete s.packs
const before=JSON.stringify(s.foes)
prepareEncounter(s,map(s),shuffle,false,true)
assert.equal(JSON.stringify(s.foes),before)
assert(!s.encounter.pending)
console.log('18 encontros · páginas, formações, iniciativa, reforços, retorno e migração OK')
