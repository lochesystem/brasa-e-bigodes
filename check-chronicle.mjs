import {strict as assert} from 'node:assert'
import {readFileSync} from 'node:fs'
import {scenes,events,cast} from './chronicle.js'
import {beginBook} from './campaign.js'
const img=k=>assert.equal(readFileSync(new URL('hq-'+k+'.webp',import.meta.url)).toString('ascii',8,12),'WEBP')
let count=0,lines=0
for(let n=1;n<=11;n++){
 const ids=[4,11].includes(n)?[0,1,2,3,4,5]:n===9?[0,1]:n===10?[1,2,3,4]:n===2?[0,1,2,5]:[0,1,2,3]
 const s=beginBook(ids,n)
 s.opening=true;s.chronicle=[]
 assert.deepEqual(events(s),n===1?['prologue','start']:['start'])
 if(n===1){
  assert.deepEqual(events({...s,opening:false}),[])
  s.chronicle.push('prologue')
  assert.deepEqual(events(JSON.parse(JSON.stringify(s))),['start'])
 }
 s.chronicle.push('start')
 assert.deepEqual(events(JSON.parse(JSON.stringify(s))),[])
 for(let [id,rows]of Object.entries(scenes[n])){
  count++
  let trial={...s,opening:false,chronicle:[],intro:false,foes:[{hp:1}]}
  if(id.startsWith('r')){trial.intro=true;trial.room=+id.slice(1)}
  else if(id==='start'||id==='prologue')trial.opening=true
  else if(id==='end')trial.over='win'
  else Object.assign(trial,({shelf:{room:7,foes:[]},king:{kingSaved:true},crow:{crowGone:true},dice:{info:['dice']},levitate:{flew:true},heal:{cured:true},save:{rescue:true,kingRescued:true},ally:{foes:[{captain:true,ally:true}]},maggie:{maggieLeft:true},away:{kingAway:true},blast:{device:'spent'},fallen:{defeated:true}})[id]||{[id]:true})
  assert.ok(events(trial).includes(id),n+' '+id)
  trial.chronicle.push(id)
  assert(!events(JSON.parse(JSON.stringify(trial))).includes(id))
  for(const row of rows){
   lines++
   const [key,body]=row.split('|')
   if(key.startsWith('#'))img(key.slice(1))
   else{assert.equal(key.length,2);for(let digit of key){let k=parseInt(digit,16);assert(cast[k]);img('p'+k)}}
   assert(body?.length>1)
  }
 }
 assert.deepEqual(events({...s,over:'loss'}),[])
}
console.log('História · 11 capítulos,',count,'cenas,',lines,'quadros e falas · eventos, imagens, gravação e derrota OK')
