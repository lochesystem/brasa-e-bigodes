import assert from 'node:assert/strict'
import * as S from './conditions.js'
import {beginBook,choices} from './campaign.js'
const s=beginBook([0,1,2,3],1)
const [h,v,nez,tilda]=s.team
const before=tilda.cheese
for(const k of ['web','stun'])assert.equal(S.apply(s,nez,k),false)
assert.equal(S.hit(s,h,'c',0),undefined)
assert.equal(S.hit(s,h,'c',1),'stun')
assert.equal(S.apply(s,h,'stun'),false)
assert.deepEqual(choices(s,h),[])
assert(S.apply(s,h,'web'))
assert(S.apply(s,h,'down'))
assert.equal(tilda.cheese,before+2)
const turn={back:{}}
assert(S.recover(h,turn))
assert(!turn.moved&&turn.acted&&!turn.back&&!h.stun&&h.web)
assert(!S.recover(h,turn,6))
assert(S.stand(h,turn)&&turn.moved&&!h.down)
for(const face of [1,2,3,4,5,6]){
 const copy=JSON.parse(JSON.stringify(h)),t={moved:false}
 const star=[3,4,6].includes(face)
 assert.equal(S.recover(copy,t,face),star)
 assert.equal(!copy.web,star)
 assert(t.acted&&!t.moved)
}
const hp=v.hp
assert.equal(S.hit(s,v,'s',2),'poison')
v.hp-=2
assert.equal(S.removable(v).length,2)
S.remove(v,'poison')
assert(v.poison===1&&v.hp===hp-1)
S.remove(v,'poison')
assert(!v.poison&&v.hp===hp)
S.clear(h)
assert.deepEqual(S.active(h),[])
const old={team:[{t:1,stun:true,poison:1}],foes:[{stun:true}]}
S.migrate(old)
assert(old.team[0].down&&!old.team[0].stun&&old.team[0].poison&&old.foes[0].down)
old.team[0].stun=true
S.migrate(old)
assert(old.team[0].stun)
console.log('Condições, imunidades, recuperação, purificação e migração OK')
