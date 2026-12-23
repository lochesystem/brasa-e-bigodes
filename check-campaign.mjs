import assert from 'node:assert/strict'
import * as C from './campaign.js'
import {maps,routes,cardId} from './chapter.js'
for(const [room,m] of maps.entries())assert.equal(Object.keys(routes({room},0)).length,m.pts.length,m.name)
const fresh=n=>C.beginBook(n===4?[0,1,2,3,4,5]:n===2?[0,1,2,5]:[0,1,2,3],n)
const save=s=>JSON.parse(JSON.stringify(s))
function verify(s){
 for(const x of [s,s.away].filter(Boolean)){
  for(const u of [...x.team,...x.foes])assert(maps[x.room].pts[u.p],x.room+' pos '+u.p)
  for(const p of x.traps)assert(maps[x.room].pts[p])
 }
 for(const [p] of C.gates(s))assert(maps[s.room].pts[p])
}
function clear(s){for(const f of s.foes)f.hp=0;C.fall(s)}
function go(s,n){
 verify(s)
 clear(s)
 assert(!s.over)
 const p=C.gates(s).find(g=>g[1]===n)?.[0]
 assert(p!=null,s.room+' to '+n)
 s.team.forEach(u=>u.p=p)
 assert(s.team.some(u=>C.choices(s,u).includes(n)),s.room+' blocked '+n)
 C.visit(s,n);verify(s)
}
for(let k=0;k<30;k++){
 let s=fresh(1)
 assert.deepEqual(C.specials(s,{p:27}),[3])
 go(s,1);go(s,4);s.team[0].searched=true;go(s,2);go(s,4)
 s=save(s)
 assert.deepEqual(C.marks(s).filter(i=>C.northExit(s,i)),[0])
 assert.match(C.objective(s),/Saída norte/)
 s.team[0].p=0
 assert.deepEqual(C.choices(s,s.team[0]),[5])
 assert(s.team[0].searched);go(s,5);go(s,3);clear(s)
 s.team.forEach(u=>u.p=0);assert(C.choices(s,s.team[0]).includes('win'))
 s=fresh(2);assert.equal(s.room,3);assert.equal(s.away.room,10)
 s.order=[5];C.alignTurn(s);assert(C.locked(s,s.team[0]));s=save(s);s.order=[0];C.alignTurn(s)
 go(s,9);go(s,6);go(s,9);go(s,10);assert.equal(s.team.length,4)
 let nez=s.team.find(u=>u.t===2);nez.p=5;assert(C.choices(s,nez).includes('release'))
 C.freeLily(s);clear(s);assert.equal(s.over,'win')
 s=fresh(3);go(s,2);s.stash.push(cardId(53));go(s,4);go(s,6)
 assert(s.wager);s.played=true;s.wager=false;go(s,9);go(s,10);go(s,7);clear(s);assert.equal(s.over,'win')
 s=fresh(4);clear(s);C.split(s,[1,3]);assert.equal(s.order[0],0)
 go(s,11);clear(s);assert(s.second);go(s,12);assert(s.kingSaved)
 go(s,15);assert.equal(s.forgeCards.length,2);s=save(s)
 s.order=[2];C.alignTurn(s);go(s,10);go(s,13);go(s,14);go(s,15)
 assert.equal(s.team.length,6);assert(!s.away);clear(s);assert.equal(s.over,'win')
 s=fresh(5);go(s,8);go(s,15);go(s,9);go(s,6);go(s,2);go(s,7)
 s.chiefs=['f'];C.surge(s);clear(s);assert.equal(s.over,'win')
}
console.log('I–V: caminhos, retornos, buscas, grupos, restauração, ondas e objetivos OK')
