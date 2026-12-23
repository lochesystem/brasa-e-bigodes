import assert from 'node:assert/strict'
import * as C from './campaign.js'
import * as IX from './redemption.js'
import {cardId,drawCard,equipment,foes,live,water,routes,maps,rollCombat} from './chapter.js'
import {hard,occupancy} from './encounters.js'
const start=(awards={})=>C.beginBook([1,0],9,awards)
const clear=s=>{for(const f of foes(s))f.hp=0;C.fall(s)}
function go(s,p,n){
 const h=s.team[0];assert(routes(s,h.p)[p]);h.p=p
 assert(C.choices(s,h).includes(n),s.room+' → '+n)
 C.visit(s,n,IX.gates(s).find(g=>g[0]===p&&g[1]===n)[2])
 assert.equal(s.foes.filter(f=>f.captain).length,1)
 assert(maps[n].pts.every((_,i)=>occupancy(s,i)<=4))
 assert(s.encounter.id<0||!hard(s.encounter.id))
}
for(const ids of [[0,2],[1,3],[1,0,4]])assert.throws(()=>C.beginBook(ids,9))
for(const t of [1,3,4,5]){
 const s=C.beginBook([t,0],9)
 assert.deepEqual(s.sequence,[0,t,'vurst'])
 assert.equal(s.team[1].weapon,cardId(17));assert.equal(equipment(s.team[1]).def,1)
 assert(!s.pack.some(hard));assert.equal(s.page,1);assert.equal(s.limit,5)
 assert(!s.deck.includes(cardId(23)))
 const v=IX.captain(s);assert.equal(v.p,4)
 assert.equal(foes(s).length,1)
 assert(IX.moves(s,v,3)[1]);assert(water(s,4))
 const before=s.wheel;rollCombat(s,s.team[1],true,[1,1,1,1],v)
 assert.equal(s.wheel,before)
 assert(IX.strike(s,v,{kind:'r',hp:1},()=>1).again)
}
for(const mode of ['king','brush','nothing']){
 let s=start({kingRescued:mode==='king',brush:mode==='brush'})
 const v=IX.captain(s)
 clear(s);assert(v.ally&&v.hp===3&&!foes(s).length);assert.equal(s.page,1)
 s.team[0].p=3;assert(C.specials(s,s.team[0]).includes(50))
 s.team[0].p=11;assert.deepEqual(C.choices(s,s.team[0]),[])
 s.team[1].p=9;v.p=10;go(s,11,4)
 C.surge(s);assert(!v.ally);C.surge(s);assert(!v.ally)
 clear(s);assert(v.ally)
 if(mode==='king'){
  go(s,8,2);clear(s);assert(C.choices(s,s.team[0]).includes('rescue'))
  IX.rescue(s);assert(s.kingAway);assert.equal(s.limit,7)
  go(s,14,6)
 }else{
  go(s,16,9);clear(s);go(s,4,6)
 }
 clear(s);assert.equal(s.limit,mode==='king'?7:6)
 go(s,3,8);assert.equal(foes(s).length,2)
 clear(s);assert.equal(foes(s).length,2)
 C.surge(s);assert(v.ally)
 const [a,b]=s.team;a.p=b.p=IX.dresser[0]
 assert(C.specials(s,a).includes(23));assert.equal(C.specials(s,a).includes('brush'),mode==='nothing')
 drawCard(s,a,C.prize(s,a,23));delete s.permit
 assert(a.items.includes(cardId(23)))
 if(mode==='nothing'){C.prize(s,b,'brush');assert.equal(s.limit,7)}
 a.p=IX.clock;s.turn={};assert(C.choices(s,a).includes('wind'))
 assert(!IX.exposed(s,{p:3},a));assert(IX.exposed(s,{p:4},a))
 assert(!IX.wind(s,[1,3,6]));assert.deepEqual(s.hands,[1])
 s=JSON.parse(JSON.stringify(s));s.turn={}
 assert(IX.wind(s,[2,5]));assert(IX.ready(s));assert.equal(foes(s).length,1)
 assert(foes(s)[0].vanestra);assert.equal(s.order[1],'foes')
 clear(s);assert.equal(foes(s).length,0)
 for(const u of [...s.team]){assert(!IX.escape(s,u));u.p=20;assert(IX.escape(s,u))}
 assert.equal(s.over,'win');assert.equal(s.escaped.length,2)
}
for(const loss of ['page','hp']){
 const s=start()
 if(loss==='page')s.page=5
 else s.team.forEach(u=>u.hp=0)
 assert(C.fall(s));assert.equal(s.over,'loss')
}
console.log('IX · seleção, capitão, ondas, montagens, Maggie, escova, ponteiros, retomada, fuga e derrotas OK')
