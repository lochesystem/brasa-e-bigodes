import assert from 'node:assert/strict'
import {cards,kits,catalogue,refs} from './search.js?v=34'
import {hard} from './encounters.js?v=34'
import {start,enter,upgradeDeck,downstream,walkPaths,drawCard,exchange,exchangeOptions,cardId,discardForCheese,specialAt,targets,equipment,map,playCard,exitFor,rollCombat} from './chapter.js?v=34'
const fresh=()=>start([2,0,1,3])
assert.equal(catalogue.length,70)
assert.equal(cards.length,62)
assert.deepEqual([...refs,...kits.flat()].sort((a,b)=>a-b),Array.from({length:70},(_,i)=>i))
for(const [i,card] of cards.entries()){
 const s=fresh(),h=s.team[0]
 s.order=[h.t];s.turn={steps:2,acted:true};s.deck=[i,...s.deck.filter(id=>id!==i)]
 assert.equal(drawCard(s,h),i)
 assert(h.searched)
 assert([s.deck,s.discard,s.stash,h.items].flat().filter(id=>id===i).length===1,card.name)
 if(card.party)assert(s.stash.includes(i))
 if(card.auto)assert(s.discard.includes(i))
 if(card.use||i===3){
  const ok=playCard(s,h,i)
  assert(ok?s.discard.includes(i):h.items.includes(i),card.name)
 }else if(h.items.includes(i)){
  assert(Number.isFinite(equipment(h).atk))
  assert(discardForCheese(s,h,i,-1))
  assert(!discardForCheese(s,h,i,-1))
 }
}
{
 const s=fresh(),h=s.team[0]
 assert.equal(specialAt(s,h),undefined)
 h.p=27
 const id=cardId(3)
 assert.equal(specialAt(s,h),id)
 assert.equal(drawCard(s,h,id),id)
 assert(!s.team[1].searched)
 s.team[1].p=27
 assert(!specialAt(s,s.team[1]))
 assert(!exchange(s,h,cardId(50)))
 assert(exchange(s,h,exchangeOptions(s)[0]))
 assert(s.discard.includes(id))
 enter(s,4);assert(!h.searched)
 drawCard(s,h)
 enter(s,2);assert(!h.searched)
 enter(s,4);assert(h.searched)
 const save=JSON.parse(JSON.stringify(s))
 upgradeDeck(save);assert(save.team[0].searched)
}
{
 const s=fresh();enter(s,1)
 const h=s.team[0]
 s.foes=[]
 for(let p=24;p<=31;p++){
  h.p=p
  assert.equal(specialAt(s,h),cardId(50))
  const next=downstream(s,p)
  assert.equal(next,p<26?-1:p-2)
  if(next>=0)assert(map(s).pts[next][1]<map(s).pts[p][1])
  assert(!walkPaths(s,p)[p+2])
 }
 h.p=28;s.float=2;assert.equal(downstream(s,28),28);s.float=null
 const hook=cardId(50)
 drawCard(s,h,hook);assert.deepEqual(s.stash,[hook])
 s.hook=[28,9];s.stash=[]
 assert.deepEqual(walkPaths(s,28)[9],[9])
 enter(s,4);assert(!s.hook&&s.deck.includes(hook))
 enter(s,1);assert.equal(specialAt(s,h),undefined)
 s.foes=[];s.team.forEach(u=>u.p=8);assert.equal(exitFor(s),4)
 h.p=28;assert.equal(exitFor(s),null)
}
for(let n=0;n<18;n++){
 const s=fresh();s.page=5;enter(s,1);assert(!hard(s.encounter.id))
}
{
 const s=fresh();s.sequence=[3,0,1,2,'foes'];s.team.forEach(h=>h.p=0)
 assert.equal(targets(s,{p:0})[0].t,3)
 assert.equal(targets(s,{p:0},new Set([s.team[3]]))[0].t,0)
 const old=s.team[2].cheese
 const r=rollCombat(s,s.team[2],false,[1,1]);assert.equal(s.team[2].cheese,old+4)
}
for(const n of [1,2,3,4]){
 const s=start([0,1,2,3],n)
 for(const t of s.team)assert(walkPaths(s,t.p)[t.p])
}
console.log('70 referências, buscas, trocas, retornos, água, iniciativa e 4 capítulos OK')
{
 const s=fresh(),h=s.team[0];enter(s,1)
 s.foes=[];h.p=28
 for(const v of s.team.slice(1))v.p=26
 s.foes=[{p:26,kind:'r',hp:1}]
 assert.equal(downstream(s,28),28)
 assert.equal(walkPaths(s,28)[26],undefined)
 const a=cardId(50),b=cardId(54)
 h.items=[a,b];h.weapon=b;s.deck=s.deck.filter(i=>i!==a&&i!==b)
 delete s.stash
 upgradeDeck(s);upgradeDeck(s)
 assert.deepEqual(s.stash,[a,b]);assert.equal(h.weapon,-1)
}
{
 const s=start([0,5,3,4],3)
 const lily=s.team[1]
 enter(s,0);assert.equal(lily.cheese,2)
 enter(s,5);assert.equal(lily.cheese,2)
}
