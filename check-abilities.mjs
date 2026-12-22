import assert from 'node:assert/strict'
import * as A from './abilities.js'
import * as C from './campaign.js'
import {combatPool,rollCombat,equipment,targets,cardId} from './chapter.js?v=39'
import {cards} from './search.js?v=34'
const fresh=()=>C.beginBook([0,1,2,3],1)
const save=o=>JSON.parse(JSON.stringify(o))
const assertSkills=s=>assert.equal(new Set(A.all(s).flatMap(h=>h.skills)).size,A.all(s).flatMap(h=>h.skills).length)
assert.equal(Object.keys(A.skills).length,28)
for(const [id,[label,classes,price]] of Object.entries(A.skills)){
 for(const i of '012345'){
  const s=C.beginBook([0,1,2,3,4,5],4)
  s.meepsUnlocked=true
  const h=s.team[+i]
  assert.equal(A.learn(s,h,id),classes.includes(i),label)
  if(!classes.includes(i))continue
  h.cheese=10
  const cost=price||1
  assert(A.spend(h,id,cost))
  assert.equal(h.cheese,10-cost)
  assert(!A.spend(h,id,cost))
 }
}
let s=fresh(),[col,mag,nez,til]=s.team
assert(!A.learn(s,mag,'meeps'))
assert(A.learn(s,col,'squeak'))
assert(!A.learn(s,nez,'squeak'))
assert(A.learn(s,nez,'protect'))
assert(A.learn(s,mag,'bolt'))
assert(A.learn(s,til,'aid'))
assert.equal(A.cost(til,'aid'),1)
s.order=[0,2,3,1,'foes'];s.turn={acted:true}
col.cheese=5
assert(!A.learn(s,col,'lead'))
col.cheese=12
assert(!A.learn(s,col,'chain'))
assert(!A.learn(s,col,'squeak'))
assert(A.learn(s,col,'lead'))
assert(!A.learn(s,col,'order'))
assert.equal(col.cheese,6)
assert(s.turn.acted)
assertSkills(s)
const foe=s.foes[0]
const normal=combatPool(s,col,false,foe)
s.turn.squeak=true
assert.equal(combatPool(s,col,false,foe).attack,normal.attack+1)
const defense=combatPool(s,col,true,foe).defense
til.fortify=nez.protect=true
assert.equal(combatPool(s,col,true,foe,{resolve:true}).defense,defense+3)
const rand=Math.random
try{
 Math.random=()=>.99
 assert.equal(rollCombat(s,col,true,[5],foe).blocks,2*(defense+1))
 Math.random=()=>.01
 const before=mag.cheese
 const o={skill:'chain'}
 const a=rollCombat(s,mag,false,null,foe,o)
 assert.equal(a.a.length,3)
 o.shared=a.a
 rollCombat(s,mag,false,a.a,s.foes[1],o)
 assert.equal(mag.cheese,before+6)
}finally{Math.random=rand}
foe.meeps=true;mag.invisible=true
assert(!targets(s,foe).includes(mag));assert.equal(combatPool(s,col,false,foe).defense,0)
A.expire(s,mag);assert(targets(s,foe).includes(mag));assert(!foe.meeps)
s.over='win';s.maggie=true;col.items=[cardId(35),cardId(19)]
let next=C.beginBook([0,1,2,5],2)
A.inherit(next,save(s))
assert.deepEqual(next.team[0].skills,['squeak','lead'])
assert.equal(next.team[0].cheese,0)
assert(!A.available(next,next.away.team[0]).includes('aid'))
assert(A.keep(next,next.team[0],cardId(19)))
assert(!next.deck.includes(cardId(19)))
assert(!A.keep(next,next.team[0],cardId(35)))
assert(A.learn(next,next.away.team[0],'aim'))
next.over='win'
let third=C.beginBook([0,1,2,3],3)
A.inherit(third,save(next));assert.deepEqual(third.team[3].skills,['aid'])
third.meeps=true;third.over='win'
const four=C.beginBook([0,1,2,3,4,5],4)
A.inherit(four,save(third));assert(A.available(four,four.team[1]).includes('meeps'))
assert.deepEqual(four.team[5].skills,['aim'])
assert(A.learn(four,four.team[4],'find'));C.split(four,[1,5])
assertSkills(save(four))
console.log('28 habilidades · classes, custos, turnos, defesa, campanha, inventário e Meeps OK')
