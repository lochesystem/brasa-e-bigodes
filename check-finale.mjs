import assert from 'node:assert/strict'
import * as C from './campaign.js'
import * as F from './finale.js'
import {foes,live,downstream,water,routes,cardId} from './chapter.js'
import {occupancy,sheets} from './encounters.js'
const ids=[0,1,2,3,4,5],win={over:'win'}
const start=(a={})=>C.beginBook(ids,11,a)
const kill=s=>{for(const f of foes(s))f.hp=0;C.fall(s)}
function go(s,n){
 const [p,d,q]=F.gates(s)[0]
 assert.equal(d,n)
 const h=s.team[0]
 assert(routes(s,h.p)[p])
 h.p=p
 assert(C.choices(s,h).includes(n))
 const count=s.pack.length
 C.visit(s,n,q)
 assert.equal(s.pack.length,count-2)
 assert.equal(s.forgeCards.length,2)
 for(const u of [...s.team,...s.foes])assert(occupancy(s,u.p)<=4,'capacity '+s.room+'/'+u.p)
}
assert.throws(()=>C.beginBook(ids.slice(0,4),11))
assert(!start({eighth:{...win,kingRescued:true},ninth:win}).rescue)
for(const rescue of [true,false]){
 let s=start(rescue?{ninth:{...win,brush:true,continuation:[{t:0},{t:3}]}}:{})
 assert.equal(s.rescue,rescue)
 assert.equal(s.pack.length,sheets.length)
 assert.equal(s.limit,6)
 assert.equal(s.room,15)
 assert.equal(s.team[0].weapon,F.blade)
 assert(s.team[0].items.includes(F.ring))
 assert.equal(foes(s).length,4)
 assert.equal(s.sequence.filter(F.lane).length,2)
 const f=F.boss(s)
 F.damage(s,f,20,'fang');assert.deepEqual(f.stacks.fang,[2])
 F.damage(s,f,1,'fang');assert.deepEqual(f.stacks.silk,[1,2])
 F.damage(s,f,2,'silk');F.damage(s,f,2,'silk')
 assert(!C.hasTurn(s,'silk'))
 F.damage(s,f,2,'fang');assert(s.defeated)
 const h=s.team[0];h.p=5;C.fall(s);assert(s.pipe!=null)
 assert(!C.choices(s,h).length);kill(s)
 go(s,14);kill(s);assert.equal(s.limit,6)
 if(rescue){
  go(s,0);kill(s);h.p=27
  assert.deepEqual(F.special(s,27),[3])
  go(s,11);kill(s);h.p=12;assert(!C.choices(s,h).length)
  const mag=s.team[1];mag.p=18;s.turn={}
  F.rescue(s,mag);assert.equal(s.limit,8);assert(!s.brush&&s.kingRescued)
  s.turn=null;go(s,12)
 }else{
  go(s,13);assert.deepEqual(F.special(s,13),[49])
 }
 const edge=rescue?4:12
 assert.equal(downstream(s,edge),-2)
 const count=s.pack.length
 for(const t of ids){
  const u=s.team.find(h=>h.t===t);u.p=edge;C.drift(s,u)
  assert.equal(s.pack.length,count-2)
  assert.equal(s.away.room,1)
  assert.equal(C.all(s).length,6)
  s=JSON.parse(JSON.stringify(s))
 }
 C.swap(s)
 for(const u of [...s.team]){
  assert(water(s,u.p));u.p=24
  assert.equal(downstream(s,u.p),-1)
  F.escape(s,u)
  if(s.team.length)assert(!s.over)
 }
 assert.equal(s.over,'win')
}
const s=start()
s.page=6;assert(C.fall(s));assert.equal(s.over,'loss')
const t=start();C.visit(t,13,15);C.drift(t,t.team[0]);C.swap(t)
C.surge(t,(h,n)=>h.hp=Math.max(0,h.hp-n))
assert(t.burned.includes(13));assert(!t.away);assert.equal(t.team.length,6)
assert.equal(live(t).length,1)
live(t)[0].hp=0;assert(C.fall(t));assert.equal(t.over,'loss')
console.log('XI · duas rotas, pilhas, salvamento, corrente, incêndio, vitória e derrotas')
