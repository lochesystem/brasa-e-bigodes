import {server} from './server.mjs'
import {once} from 'node:events'
import assert from 'node:assert/strict'
server.listen(0,'127.0.0.1')
await once(server,'listening')
const origin='http://127.0.0.1:'+server.address().port
globalThis.location=new URL(origin)
const original=globalThis.fetch
globalThis.fetch=(url,opt)=>original(url,{...opt,headers:{...opt.headers,origin}})
const {relay}=await import('./coop-net.js')
const clients=[],timeout=AbortSignal.timeout(8000)
async function roundtrip(i){
 const done=Promise.withResolvers(),left=Promise.withResolvers()
 timeout.addEventListener('abort',()=>done.reject(Error('sem resposta')))
 const host=relay(send=>send({type:'view',title:'Sala '+i}),data=>{
  assert.deepEqual(data,{action:'p'+i,stamp:11})
  done.resolve()
 },()=>{})
 const guest=relay(()=>{},data=>{
  assert.equal(data.title,'Sala '+i)
  guest.send({action:'p'+i,stamp:11})
 },()=>left.resolve())
 clients.push(host,guest)
 await guest.respond(await host.offer())
 await done.promise
 host.stop()
 await left.promise
}
try{
 await Promise.all([1,2,3,4].map(roundtrip))
 console.log('Quatro canais simultâneos · convite, quadro privado, comandos, fechamento pelo host OK')
}finally{clients.forEach(c=>c.stop());server.close();server.closeAllConnections()}
