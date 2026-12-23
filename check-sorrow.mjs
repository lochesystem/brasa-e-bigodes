import assert from 'node:assert/strict'
import * as C from './campaign.js'
import * as VIII from './sorrow.js'
import {cardId,drawCard,foes,maps,playCard,routes} from './chapter.js'
import {hard,occupancy} from './encounters.js'
const start=()=>C.beginBook([0,1,2,3],8,{brush:true,maggie:true})
const clear=s=>{s.foes.forEach(f=>f.hp=0);C.fall(s)}
function go(s,p,n){
 const h=s.team[0]
 assert(routes(s,h.p)[p]);h.p=p
 assert(C.choices(s,h).includes(n),s.room+' → '+n)
 VIII.travel(s,h,n,C.visit)
 assert(maps[s.room].pts.every((_,i)=>occupancy(s,i)<=4))
}
function lab(s){
 assert.equal(s.room,7);assert.equal(s.limit,6)
 assert(!hard(s.encounter.id)&&!hard(s.pack[0])&&s.pack.slice(1).every(hard))
 assert(!s.deck.includes(cardId(17)))
 assert(C.specials(s,s.team[0]).includes('elixir'))
 C.prize(s,s.team[0],'elixir');clear(s)
}
for(const mode of ['guard','tray','pipe']){
 let s=start();lab(s)
 if(mode==='pipe'){
  const h=s.team[1]
  drawCard(s,h,C.prize(s,h,37));delete s.permit
  go(s,8,10);clear(s);assert.equal(s.firstTunnel,10)
  go(s,10,1);assert.equal(foes(s).length,4);clear(s);assert.equal(s.limit,7)
  s.turn={};s.order=[1];h.p=21
  assert(!C.choices(s,h).includes('pipe'))
  assert(playCard(s,h,cardId(37)));assert(C.choices(s,h).includes('pipe'))
  VIII.travel(s,h,'pipe',C.visit);clear(s)
  s.team[0].p=0;assert(!C.choices(s,s.team[0]).includes(11))
  s.team.forEach(v=>v.p=0);go(s,0,11)
 }else{
  go(s,0,6);clear(s);go(s,3,2);clear(s)
  if(mode==='tray'){
   go(s,23,'tray');assert.equal(s.limit,7);assert.equal(foes(s).length,0)
   assert(!VIII.noise(s,2));assert(VIII.noise(s,1));assert.equal(s.wheel,1)
  }else{
   s.stash.push(cardId(53));go(s,14,0)
   assert.equal(foes(s).length,4);assert.equal(s.stash.length,0)
   clear(s);go(s,22,11)
  }
 }
 if(mode!=='tray')assert.equal(foes(s).length,6)
 clear(s);s=JSON.parse(JSON.stringify(s))
 const h=s.team[0];h.p=21;assert(!C.specials(s,h).includes(17))
 s.team.forEach(v=>v.p=17);go(s,17,'heal');go(s,17,'saveKing')
 assert(s.kingRescued&&!s.brush);h.p=21
 assert(C.specials(s,h).includes(17))
 s.wheel=mode==='guard'?0:4
 drawCard(s,h,C.prize(s,h,17));assert(h.items.includes(cardId(17)))
 if(mode!=='guard'){
  assert(!C.fall(s));s.wheel-=6;C.surge(s)
  assert.equal(foes(s).length,4);assert(foes(s).every(f=>VIII.bed.includes(f.p)))
  assert(!C.fall(s));clear(s)
 }
 assert(C.fall(s));assert.equal(s.over,'win')
}
for(const cause of ['time','capture']){
 const s=start()
 if(cause==='time')s.page=s.limit
 else s.team.forEach(v=>v.hp=0)
 assert(C.fall(s));assert.equal(s.over,'loss')
}
console.log('VIII · guarda, bandeja, cano, cura, escova, lâmina, onda, retomada e derrotas OK')
