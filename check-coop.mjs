import assert from 'node:assert/strict'
import {Table,plan} from './coop-core.js'
import {server} from './server.mjs'
import {chapters} from './storybook.js'
import {readFileSync} from 'node:fs'
import {once} from 'node:events'
for(const c of Object.values(chapters).filter(Boolean)){
 const ids=[...(c.require||[])]
 for(let t=0;ids.length<c.count;t++)if(!ids.includes(t)&&!c.exclude?.includes(t))ids.push(t)
 for(let guests=0;guests<=4;guests++){
  const game=new Table(ids)
  assert(game.choose('host',ids[0]))
  for(let i=1;i<=guests;i++){
   assert(game.join(i))
   assert(!game.choose(i,ids[0]))
   if(i<ids.length)assert(game.choose(i,ids[i]))
  }
  if(guests===4)assert(!game.join(5))
  assert(game.start())
  assert(!game.choose('host',ids[1]))
  for(let i=0;i<ids.length;i++){
   assert.equal(game.owner(ids[i]),i===0?'host':i<=guests?i:'cpu')
   for(let j=1;j<=guests;j++)assert.equal(game.allowed(j,ids[i],9,9),j===i)
   assert(!game.allowed(i,ids[i],8,9))
  }
  if(guests){game.seats.delete(1);assert.equal(game.owner(ids[1]),'cpu')}
 }
}
const state={targets:[],moves:[1,2,3],here:0,goals:[4],dist:(x,y)=>Math.abs(y-x),traps:[3]}
assert.equal(plan(state),'p2')
assert.equal(plan({...state,targets:[5]}),'p5')
assert.equal(plan({...state,exit:true}),'end')
assert.equal(plan({...state,special:true}),'search')
assert.equal(plan({...state,moves:[],search:true}),'search')
assert(!readFileSync(new URL('guest.js',import.meta.url),'utf8').includes('localStorage'))
server.listen(0,'127.0.0.1');await once(server,'listening')
try{
 const origin='http://127.0.0.1:'+server.address().port
 const post=(path,data,from=origin)=>fetch(origin+'/signal/'+path,{method:'POST',body:JSON.stringify(data),headers:{origin:from,'content-type':'application/json'}})
 assert.equal((await post('create',{},'https://wrong.invalid')).status,403)
 const ticket=await (await post('create',{})).json(),{id}=ticket
 const guest=await (await post('take',{id})).json()
 assert.equal((await post('take',{id})).status,403)
 assert.equal((await post('poll',{id})).status,403)
 assert.deepEqual((await (await post('poll',ticket)).json()).messages,[{type:'connected'}])
 const msg={type:'view',text:'Turno do príncipe'}
 const waiting=post('poll',guest)
 assert.equal((await post('send',{...ticket,msg})).status,200)
 assert.deepEqual((await (await waiting).json()).messages,[msg])
 assert.equal((await post('send',{...guest,msg})).status,400)
 assert.equal((await post('send',{...guest,msg:{action:'walk',stamp:5}})).status,200)
 assert.deepEqual((await (await post('poll',ticket)).json()).messages,[{action:'walk',stamp:5}])
 await post('leave',ticket)
 assert.equal((await post('poll',guest)).status,404)
 for(const file of ['','mesa.html','guest.js','coop.js','health'])assert.equal((await fetch(origin+'/'+file)).status,200)
 assert.equal((await fetch(origin+'/server.mjs')).status,404)
}finally{server.close()}
console.log('Coop · 55 composições, exclusividade, IA, espectador, isolamento e sinalização OK')

// Regressão: depois da última baixa a IA não depende do quadro enviado pela rede.
globalThis.location=new URL('http://localhost/')
const {cpuAction}=await import('./coop.js')
const C=await import('./campaign.js')
const {walkPaths,foes}=await import('./chapter.js')
function buttons(cells,cls='available'){
 const a={search:{},end:{label:'Encerrar'}}
 for(const p of cells)a['p'+p]={el:{classList:{contains:k=>k===cls}}}
 return a
}
const game=C.beginBook([0,1,2,3],1),hero=game.team[1]
game.turn={steps:3,moved:false,acted:false}
const target=foes(game)[0].p
assert.equal(cpuAction(game,hero,buttons([target],'target')),'p'+target)
game.foes.forEach(e=>e.hp=0)
assert.equal(cpuAction(game,hero,buttons([25,19,13])),'p13')
assert.equal(cpuAction(game,hero,buttons([25,19])),'p19')
assert.equal(cpuAction(game,hero,buttons([])),'pass')
hero.p=13
assert.equal(cpuAction(game,hero,{...buttons([19]),end:{label:'Explorar'}}),'pass')
hero.p=19
assert.equal(cpuAction(game,hero,buttons([25])),'pass')
game.turn.moved=true
assert.equal(cpuAction(game,hero,buttons([13])),'pass')
game.turn.moved=false;game.turn.acted=true
assert.equal(cpuAction(game,hero,buttons([13])),'p13')
game.turn.acted=false;game.room=4;game.visits[2]={};hero.p=5
assert.equal(cpuAction(game,hero,buttons([0,8])),'p0')
game.room=3;hero.p=0
assert.equal(cpuAction(game,hero,buttons([1,2])),'pass')
game.room=10;game.chapter=2;game.free=true
assert.equal(cpuAction(game,hero,buttons([1,2])),'pass')
for(let n=1;n<=11;n++){
 const c=chapters[n],ids=[...(c.require||[])]
 for(let i=0;ids.length<c.count;i++)if(!ids.includes(i)&&!c.exclude?.includes(i))ids.push(i)
 const s=C.beginBook(ids,n)
 s.foes.forEach(e=>e.hp=0)
 for(const h of s.team){
  s.turn={steps:2,moved:false,acted:false}
  const paths=walkPaths(s,h.p),moves=Object.keys(paths).filter(i=>paths[i].length>0&&paths[i].length<=2)
  const action=cpuAction(s,h,buttons(moves))
  assert(action==='pass'||moves.includes(action.slice(1)))
  s.turn.moved=true
  assert.equal(cpuAction(s,h,buttons([])),'pass')
 }
}
console.log('IA · última baixa, saída, caminho bloqueado, túneis, espera do grupo e passagem nos 11 capítulos OK')

function lobby72(players,hostExtras=false){
 const table=new Table([0,1,2,3])
 table.hostExtras=hostExtras
 assert(table.choose('host',0))
 for(let id=1;id<players;id++){
  assert(table.join(id))
  assert(table.choose(id,id))
 }
 return table
}
for(const count of [2,3]){
 for(const hostExtras of [false,true]){
  const table=lobby72(count,hostExtras)
  assert.deepEqual(table.free(),table.party.slice(count))
  assert(table.start())
  assert(!table.join(4))
  for(const t of table.party){
   const who=t===0?'host':t<count?t:hostExtras?'host':'cpu'
   assert.equal(table.owner(t),who)
   for(const id of table.seats.keys())assert.equal(table.allowed(id,t,5,5),id===who)
  }
 }
}
const duo=lobby72(2,true)
assert(duo.choose(1,2))
assert(!duo.choose('host',2))
assert(duo.choose(1,3))
assert(duo.choose(1,2))
assert.deepEqual([...duo.seats.get(1)],[1,3])
assert(duo.start())
assert.deepEqual([...duo.seats.get('host')],[0,2])
assert(duo.allowed(1,3,7,7))
assert(!duo.allowed(1,3,6,7))
assert(!duo.choose(1,1))
duo.seats.delete(1)
for(const id of [1,3])assert.equal(duo.owner(id),'cpu')
const trio=lobby72(3)
assert(trio.choose(1,3))
assert(!trio.choose(2,3))
assert(trio.choose(2,2))
assert(!trio.start())
assert(trio.choose(2,2))
assert(trio.start())
assert(trio.allowed(1,1,9,9)&&trio.allowed(1,3,10,10))
const other=lobby72(2)
assert(other.choose(1,2)&&other.choose(1,3)&&other.start())
assert.equal(other.seats.get(1).size,3)
console.log('Multicontrole · 1+1+IA, 3+1, 1+3, 2+2, 2+1+1, disputa, liberação e desconexão OK')
