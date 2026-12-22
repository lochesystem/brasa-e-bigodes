import assert from 'node:assert/strict'
import {start,enter,exitFor,combatPool,walkPaths,upgradeDeck,map,downstream} from './chapter.js?v=36'
import {copper,guardian,held,stageV,missionV} from './copper.js?v=36'
import {occupancy,decode} from './encounters.js?v=34'
function checkRoom(s){
 const m=map(s)
 assert.equal(decode(s.encounter.row).reduce((n,[k])=>n+k,0),s.foes.length)
 for(const p of [...stageV(s).marks,...s.foes.map(f=>f.p),...s.traps,...s.team.map(h=>h.p)]){
  assert(m.pts[p]&&occupancy(s,p)<=4)
 }
 assert(missionV(s))
}
for(const route of [1,4]){
 let s=start([0,5,2,3],5)
 checkRoom(s)
 assert.equal(s.room,6)
 const [one,two]=stageV(s).marks
 s.team[0].p=one;s.team[1].p=two
 assert.equal(exitFor(s),null)
 s.foes=[]
 assert.equal(exitFor(s),'forkV')
 s.team[0].p=two
 assert.equal(exitFor(s),null)
 s.team[0].p=one
 enter(s,route);checkRoom(s)
 assert.equal(s.limit,route===1?7:8)
 s=JSON.parse(JSON.stringify(s));upgradeDeck(s)
 assert.equal(s.routeV,route)
 s.foes=[]
 if(route===1){
  assert.equal(downstream(s,28),26)
  s.team[0].p=8;assert.equal(exitFor(s),null)
  s.team.forEach((h,i)=>h.p=[8,9,12,13][i])
 }else s.team[0].p=0
 assert.equal(exitFor(s),7)
 enter(s,7);checkRoom(s)
 const boss=guardian(s)
 assert.equal(boss.hp,route===1?3:5)
 for(const [i,p] of stageV(s).marks.entries()){
  assert.equal(held(s),i)
  assert.equal(exitFor(s),null)
  assert.equal(combatPool(s,s.team[0],false,boss).defense,Math.max(0,2-i))
  assert(walkPaths(s,s.team[i].p)[p])
  s.team[i].p=p
 }
 assert.equal(exitFor(s),'win')
 s.team[2].hp=0;assert.equal(exitFor(s),null)
 boss.hp=0;assert.equal(exitFor(s),null)
 s.foes=[];assert.equal(exitFor(s),'win')
 s.page=s.limit;assert.equal(exitFor(s),null)
}
assert.equal(copper.length,4)
console.log('V · duas rotas, persistência, defesa, dois finais e prazo OK')
