import assert from 'node:assert/strict'
import * as C from './campaign.js'
import * as F from './fields.js'
import {maps,cardId,foes,routes,drawCard} from './chapter.js'
import {hard,occupancy} from './encounters.js'
const init=previous=>C.beginBook([0,1,2,3],6,{previous})
assert.throws(()=>C.beginBook([0,1,3,4],6))
for(let n=1;n<=5;n++){
 let s=C.beginBook(n===4?[0,1,2,3,4,5]:n===2?[0,1,2,5]:[0,1,2,3],n)
 assert.equal(s.room,[0,0,3,4,7,15][n])
}
for(let j=0;j<60;j++){
 const s=init({over:'win',room:[2,6,7][j%3]})
 assert.equal(s.room,j%3===1?6:2);assert(!hard(s.encounter.id)&&s.pack.slice(0,2).every(i=>!hard(i))&&s.pack.slice(2).every(hard))
 for(let n of s.room===6?[9,5,3]:[4,1,5,3]){
  const h=s.team[0],g=C.gates(s).find(g=>g[1]===n)
  assert(g);assert(routes(s,h.p)[g[0]])
  s.foes=[];s.turn={};h.p=g[0]
  if(s.room===1){
   s.team[1].p=24;assert(!C.choices(s,h).length)
   s.team.forEach(u=>u.p=h.p)
  }
  assert(C.choices(s,h).includes(n));C.visit(s,n)
  assert(s.team.every(h=>h.p===g[2]))
  assert(maps[n].pts.every((_,p)=>occupancy(s,p)<=4))
 }
 assert.equal(foes(s).length,14)
 assert.equal(foes(s).filter(f=>f.kind==='r').length,6)
 assert.equal(F.dives(s,{p:0},1),false)
 assert(!F.intercept(s,s.team[0]))
 s.horn=true;const shots=F.volley(s,()=>1)
 assert.equal(shots.length,14);assert.equal(s.wheel,9);assert(!F.volley(s))
 s.foes=[];assert(!C.fall(s));C.surge(s);assert(F.cat(s));assert(!F.dives(s,F.cat(s),1))
 assert(F.intercept(s,s.team[1]));assert(!C.fall(s));F.cat(s).hp=0;assert(C.fall(s)&&s.over==='win')
}
const s=init();C.visit(s,2);const h=s.team[2];h.p=8;s.turn={}
assert.deepEqual(C.specials(s,h),[50,3]);drawCard(s,h,C.prize(s,h,3));delete s.permit
assert(!F.build(s,h,()=>1).ok);assert.equal(s.wheel,2);assert(s.claw)
s.turn={};assert(F.build(s,h,()=>5).ok);assert(s.horn&&s.limit===7&&!s.claw);assert(!F.build(s,h))
s.page=7;C.fall(s);assert.equal(s.over,'loss')
console.log("Campos de Barksburg OK")
