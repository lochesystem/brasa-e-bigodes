import assert from 'node:assert/strict'
import {start,equipment,combatPool,upgradeDeck,drawCard,playCard,deck,rollCombat} from './chapter.js'
import {cards,refs,kits,catalogue} from './search.js?v=27'
const all=cards.map((_,i)=>i)
assert.equal(cards.length,62)
assert.equal(deck.length,62)
assert.equal(new Set(cards.map(c=>c.name)).size,56)
assert.deepEqual([...refs,...kits.flat()].sort((a,b)=>a-b),catalogue.map((_,i)=>i))
const fresh=chapter=>start([0,1,2,3],chapter)
function check(s){
 const ids=[...s.deck,...s.discard,...s.team.flatMap(h=>h.items)]
 assert.deepEqual(ids.sort((a,b)=>a-b),all)
}
for(const chapter of [1,2,3]){
 const s=fresh(chapter)
 check(s)
 delete s.searchVersion;delete s.discard
 s.team[0].items=[0,5];s.team[0].weapon=0;s.deck=[2,4,1]
 upgradeDeck(s);check(s)
 assert.deepEqual(s.discard,[3])
 const save=JSON.stringify(s)
 upgradeDeck(s);assert.equal(JSON.stringify(s),save)
}
for(const [i,c] of cards.entries()){
 const s=fresh(3),h=s.team[0]
 s.order=[0,1,2,3,'foes'];s.turn={acted:true,steps:4}
 s.wheel=3;h.hp=2;h.cheese=3;s.team[1].hp=1;s.team[1].p=12;s.team[2].hp=0
 s.foes[0].p=h.p
 s.deck=[i,...all.filter(j=>j!==i)]
 assert.equal(drawCard(s,h),i)
 check(s)
 if(c.auto)assert.deepEqual(s.discard,[i])
 else if(c.weapon)assert.equal(h.weapon,i===1?-1:i)
 else if(c.use||i===3){
  assert(playCard(s,h,i),c.name)
  assert(!playCard(s,h,i))
  assert.deepEqual(s.discard,[i])
 }else if(i===2)assert(s.deck.includes(i))
 else assert(c.slot)
 check(s)
 assert(Number.isFinite(equipment(h).atk)&&Number.isFinite(equipment(h).def))
}
const s=fresh(3),h=s.team[0]
s.deck=[2];s.discard=[refs.indexOf(47),refs.indexOf(48)]
drawCard(s,h)
assert.equal(s.discard.length,0)
h.guard=3;h.extra=2
assert.equal(combatPool(s,h,true).defense,equipment(h).def+3)
rollCombat(s,h,true,[2])
assert.equal(h.guard,0)
assert.equal(combatPool(s,h).attack,equipment(h).atk+2)
rollCombat(s,h)
assert.equal(h.extra,0)
console.log('62 cartas, efeitos, reciclagem, migração e equipamentos OK')
