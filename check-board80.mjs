import assert from 'node:assert/strict'
import * as T from './vendor.js'
import {maps,walkPaths} from './chapter.js'
import {beginBook} from './campaign.js'
import {faceSpace,faceAttack} from './piece80.js'
import {lineToken,anchors,illustrateLine} from './line80.js'
import {sharedView,replica} from './sync69.js'

const s=beginBook([0,1,2,3],1),h=s.team[0],foe=s.foes[0]
s.room=1
const m=maps[1]
s.team.forEach((v,i)=>v.p=i+12)
s.foes.forEach((v,i)=>v.p=i+17)
h.p=4;foe.p=9
faceSpace(m,h,5);h.p=5
const walk=h.facing
faceAttack(m,s,h,foe)
const attack=h.facing
assert.notEqual(attack,walk)
faceAttack(m,s,foe,h)
assert.equal(h.facing,attack)
assert(Math.cos(foe.facing-attack)<-.999)
faceSpace(m,h,4);h.p=4
assert(Math.cos(h.facing-walk)<-.999)
foe.p=h.p
faceAttack(m,s,h,foe)
assert(Number.isFinite(h.facing))
assert(h.facing>0)
const host=sharedView()
let copy
const receive=replica({paint:v=>copy=v,effect:()=>{}})
function send(){
 host.paint(s)
 receive(JSON.parse(JSON.stringify(host.snapshot(s,false,'walk'))))
 assert.equal(copy.team[0].facing,h.facing)
 assert.deepEqual(copy.hook,s.hook)
}
s.hook=[4,7];send()
assert.deepEqual(walkPaths(copy,4)[7],[7])
const spots=new T.Group(),render=lineToken(),flat=()=>.044
render(spots,copy,m,flat)
const token=spots.children[0]
assert.equal(token.children.length,3)
const mark={append(node){this.svg=node}}
globalThis.document={createElementNS:()=>({style:{},setAttribute(){}})}
illustrateLine(mark,copy,m,flat,(x,y,z)=>[x,z])
assert.match(mark.svg.style.cssText,/pointer-events:none/)
assert(!/NaN/.test(mark.svg.innerHTML))
delete s.hook;send();spots.clear();render(spots,copy,m,flat)
assert.equal(spots.children.length,0)
assert.notDeepEqual(walkPaths(copy,4)[7],[7])
let count=0
for(const [room,map] of maps.entries()){
 for(let i=0;i<map.pts.length;i++)for(let j=0;j<i;j++){
  const state={room,hook:[i,j]}
  spots.clear()
  render(spots,state,map,flat)
  assert.equal(spots.children[0],token)
  const [reel,hook,cord]=token.children
  const [from,to]=anchors(state,map,flat)
  assert.deepEqual(reel.position.toArray(),from)
  assert.deepEqual(hook.position.toArray(),to)
  assert(cord.scale.x>0)
  const end=cord.localToWorld(new T.Vector3(1,0,0))
  assert(end.distanceTo(hook.position)<.25)
  count++
 }
}
console.log('OK: ordem das ações, defesa, mesma casa, sala sincronizada, travessia, recolhimento e',count,'pares de casas')
