import assert from 'node:assert/strict'
import {start,enter,exitFor,combatPool,walkPaths,playCard} from './chapter.js'
import {choose,kindle,boss,shell,leg} from './lantern.js'
import {refs} from './search.js'
for(const choice of ['blue','gold']){
 let s=start([0,5,2,3],4)
 assert.equal(s.room,7)
 assert(s.encounter.id>=0)
 s.team[0].p=7
 assert.equal(exitFor(s),null)
 s.foes=[]
 assert.equal(exitFor(s),'spark')
 assert(choose(s,choice))
 assert(!choose(s,'blue'))
 if(choice==='gold')assert(s.team.every(h=>h.guard===2))
 enter(s,5)
 assert.equal(s.team[1].cheese,2)
 assert(s.encounter.id>=0)
 for(const p of leg(s).fires){
  const h=s.team[0]
  assert(walkPaths(s,h.p)[p])
  h.p=p;s.turn={back:4}
  assert(kindle(s,h));assert(!kindle(s,h))
  assert(!('back' in s.turn))
  s=JSON.parse(JSON.stringify(s))
  assert.equal(exitFor(s),null)
 }
 s.foes=[]
 assert.equal(exitFor(s),8)
 enter(s,8)
 assert.equal(s.lit.length,0)
 const w=boss(s),h=s.team[0]
 assert.equal(w.hp,choice==='blue'?3:5)
 assert.equal(combatPool(s,h,false,w).defense,2)
 assert.equal(combatPool(s,h,true,w).attack,3)
 s.turn={};s.order=[0,5,2,3,'foes'];h.p=w.p
 const bomb=refs.indexOf(61);h.items=[bomb]
 const hp=w.hp
 assert(playCard(s,h,bomb));assert.equal(w.hp,hp-1)
 for(const p of leg(s).fires){
  h.p=p;assert(kindle(s,h))
  assert.equal(combatPool(s,h,false,w).defense,2-s.lit.length)
 }
 assert.equal(shell(s),0)
 h.p=14
 assert.equal(exitFor(s),null)
 s.foes=[];h.hp=0;assert.equal(exitFor(s),null)
 h.hp=1;assert.equal(exitFor(s),'win')
}
console.log('Capítulo IV · escolhas, salas, braseiros, defesa, granada, vitória OK')
