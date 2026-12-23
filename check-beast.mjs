import assert from 'node:assert/strict'
import * as C from './campaign.js'
import * as X from './beast.js'
import {setupBook} from './storybook.js'
import {foes,live,routes,playCard,water,cardId,maps} from './chapter.js'
import {hard,occupancy} from './encounters.js'
const start=ninth=>C.beginBook(X.group(ninth),10,{ninth})
const clear=s=>{foes(s).forEach(f=>f.hp=0);C.fall(s)}
const restore=s=>JSON.parse(JSON.stringify(s))
function go(s,p,n){
 const h=s.team[0]
 assert(routes(s,h.p)[p]);h.p=p
 assert(C.choices(s,h).includes(n),s.room+' → '+n)
 C.visit(s,n,X.gates(s).find(g=>g[0]===p&&g[1]===n)[2])
 assert(!C.gates(s).some(g=>g[1]===8))
 assert(maps[n].pts.every((_,i)=>occupancy(s,i)<=4))
 assert.equal(s.limit,7)
}
const ninth=t=>({chapter:9,over:'win',continuation:[{t:0,items:[cardId(17)],cheese:3},{t,items:[cardId(23)],cheese:5}]})
assert.deepEqual(setupBook(10,[1,2,3,5]).tiles.map(({id,x,y})=>[id,x,y]),[['guard',0,0],['crystal',0,1],['drain',0,2],['forge',1,2]])
for(const ids of [[0,2,4,5],[1,3,4,5],[2,3,4,4]])assert.throws(()=>C.beginBook(ids,10))
for(const t of [1,3,4,5]){
 const prev=ninth(t),s=start(prev)
 assert(!s.team.some(h=>h.t===t||h.t===0))
 assert.throws(()=>C.beginBook([t,2,...X.group(prev).filter(x=>x!==2).slice(0,2)],10,{ninth:prev}))
 assert.equal(s.room,0);assert(s.team.every(h=>h.p===27));assert.equal(s.encounter.id,-1)
 assert.equal(foes(s).length,4);assert(foes(s).every(f=>f.kind==='r'))
 assert.equal(s.pack.length,11);assert(s.pack.slice(0,2).every(i=>!hard(i))&&s.pack.slice(2).every(hard))
 assert(s.team[0].items.includes(X.bomb)&&!s.deck.includes(X.bomb))
 assert(!playCard(s,s.team[0],X.bomb))
 C.surge(s);assert.equal(foes(s).length,6)
}
function forge(lab){
 let s=start(ninth(1))
 clear(s);go(s,13,1);assert(!hard(s.encounter.id));clear(s)
 const h=s.team[0]
 assert(C.specials(s,h).includes(54))
 h.p=8;assert(!C.choices(s,h).length)
 s.team.forEach(v=>v.p=8);s.team[1].p=11;assert(!C.choices(s,h).length)
 s.team[1].p=9;go(s,8,10);assert(!hard(s.encounter.id));clear(s)
 if(lab){
  go(s,5,7);assert(hard(s.encounter.id));clear(s)
  h.p=2;assert(C.specials(s,h).includes('scroll'))
  go(s,19,14)
 }else{
  go(s,16,13);assert(hard(s.encounter.id));clear(s)
  assert(water(s,14));go(s,17,14)
 }
 assert(C.specials(s,h).includes(25));clear(s)
 go(s,12,15)
 assert(s.team.every(h=>h.p===5));assert(!C.gates(s).length)
 return s
}
for(const lab of [true,false]){
 let s=forge(lab)
 const [nez,other]=s.team
 s.turn={};s.order=[nez.t];nez.p=other.p=20
 assert(!C.choices(s,other).includes('plant'))
 assert(C.choices(s,nez).includes('plant'))
 clear(s);assert(!s.over)
 assert(X.act(s,nez,'plant',C.spawn,C.syncEnemies));assert(!nez.items.includes(X.bomb))
 assert(!X.act(s,nez,'ignite',C.spawn,C.syncEnemies))
 s=restore(s);s.turn={};s.order=[other.t]
 assert(X.act(s,s.team[1],'ignite',C.spawn,C.syncEnemies))
 assert.equal(foes(s).length,6);assert(foes(s).every(f=>f.kind==='r'))
 s.turn={};assert(!X.act(s,s.team[1],'ignite',C.spawn,C.syncEnemies))
 s.wheel=6;clear(s);assert(!s.over);s.wheel=0;C.fall(s)
 assert.equal(s.over,'win');assert.equal(s.continuation.length,6)
 assert.equal(s.continuation.find(h=>h.t===1).cheese,5)
}
const s=forge(false)
s.sequence=[2,3,5,'foes',4]
s.team.forEach(h=>h.p=h.t===4||h.t===2?17:11)
s.foes=[{kind:'r',p:17,hp:1},{kind:'r',p:18,hp:1}]
const hp=s.team.map(h=>h.hp)
C.surge(s);assert.deepEqual(s.team.map((h,i)=>hp[i]-h.hp),[1,0,1,0])
assert.equal(foes(s).length,1)
s.team.find(h=>h.t===4).hp=0
C.surge(s);assert.equal(s.team.find(h=>h.t===5).hp,hp[3]-1)
for(const loss of ['limit','captured']){
 const a=start()
 if(loss==='limit')a.page=7
 else live(a).forEach(h=>h.hp=0)
 assert(C.fall(a));assert.equal(a.over,'loss')
}
console.log('X · equipe, rotas, buscas, Forja, detonação, ondas e transição para XI OK')
