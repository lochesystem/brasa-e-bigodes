import assert from 'node:assert/strict'
import * as C from './campaign.js'
import {sharedView,replica} from './sync69.js'
for(let n=1;n<=11;n++){
 const c=C.chapters[n],ids=[...(c.require||[])]
 for(let i=0;ids.length<c.count;i++)if(!ids.includes(i)&&!c.exclude?.includes(i))ids.push(i)
 const s=C.beginBook(ids,n),host=sharedView()
 let previous,draws=0,cues=0
 const guest=replica({paint(v,b,m,g){
  draws++
  assert.equal(C.objective(v),C.objective(s))
  assert.deepEqual(C.marks(v),C.marks(s))
  assert.deepEqual(v.order,s.order)
  assert.deepEqual(v.foes,s.foes)
  assert.deepEqual(v.team,s.team)
  assert.equal(v.pack,undefined)
  if(previous){assert.equal(previous,v.team[0]);assert.equal(g.unit,previous)}
  previous=v.team[0]
 },effect(type,a){assert.equal(a,previous);cues++}})
 const send=()=>guest(JSON.parse(JSON.stringify(host.snapshot(s,false,'walk'))))
 host.paint(s);send();send()
 s.team[0].hp--;host.paint(s,{unit:s.team[0],clip:'Walk'})
 host.effect('follow',s.team[0]);send();send()
 assert.equal(draws,2);assert.equal(cues,1)
}
console.log('Sincronia 3D · 11 capítulos, iniciativa, PV, posição, objetivos, identidade e eventos OK')
import {readFileSync} from 'node:fs'
const dependencies=new Map()
for(const f of ['escape','tutorial','guest','roll','storyview','diorama']){
 const source=readFileSync(new URL('./'+f+'.js',import.meta.url),'utf8')
 for(const [,module,version] of source.matchAll(/(?:from |import\()'\.\/(roll|sound|storyview|coop-net)\.js\?v=(\d+)'/g)){
  assert.equal(dependencies.get(module)??version,version,'Duas versões de '+module)
  dependencies.set(module,version)
 }
}
assert.equal(dependencies.size,4)
console.log('Um módulo compartilhado por painel de dados, áudio, história e conexão')
