import assert from 'node:assert/strict'
import {statSync} from 'node:fs'
import {themes,cues,storyTheme} from './story-score.js'
import {scenes} from './chronicle.js'
const used=new Set()
for(const [n,chapter] of Object.entries(scenes)){
 assert.deepEqual(Object.keys(chapter).sort(),Object.keys(cues[n]).sort())
 for(const [key,lines] of Object.entries(chapter)){
  const cue=cues[n][key]
  if(typeof cue!=='string'){
   assert(cue[0])
   for(const index in cue)assert(lines[index])
  }
  lines.forEach((line,i)=>{
   const id=storyTheme(n,key,i)
   assert(themes[id])
   used.add(id)
  })
 }
}
assert.equal(used.size,5)
for(const id of used)assert(statSync(new URL(id+'.mp3',import.meta.url)).size>10000)
const starts=[],events={}
globalThis.window={addEventListener(){}}
globalThis.document={body:{append(){},dataset:{}},createElement:()=>({}),addEventListener:(k,v)=>events[k]=v}
let ctx,finish
globalThis.AudioContext=class {
 constructor(){ctx=this;this.currentTime=0;this.state='running';this.sampleRate=10}
 createGain(){return {connect(){},gain:{setTargetAtTime(){},setValueAtTime(){},linearRampToValueAtTime(){},cancelScheduledValues(){}}}}
 createBuffer(){return {getChannelData:()=>[]}}
 createBufferSource(){return {connect(){},start(t,x){starts.push([this.buffer.id,x])},stop(){}}}
 decodeAudioData(id){return {duration:36,id}}
}
globalThis.fetch=async id=>{
 if(id.includes('fuga'))await new Promise(r=>finish=r)
 return {ok:true,arrayBuffer:()=>id}
}
const {score,storyMusic,configure}=await import('./sound.js')
const flush=()=>new Promise(r=>setImmediate(r))
score(null);await flush()
ctx.currentTime=7;storyMusic('conto-ninho');await flush()
storyMusic('conto-ninho');await flush()
assert.equal(starts.length,2)
storyMusic('conto-fuga');storyMusic('conto-sombra');await flush()
finish();await flush()
assert.equal(document.body.dataset.score,'conto-sombra')
storyMusic('');await flush()
assert.deepEqual(starts.at(-1),['./vale.mp3',7])
configure('muted',true);storyMusic('conto-lembranca');await flush()
assert.equal(document.body.dataset.score,'vale')
configure('muted',false);await flush()
assert.equal(document.body.dataset.score,'conto-lembranca')
score({room:0,foes:[]});storyMusic('');await flush()
assert.deepEqual(starts.at(-1),['./guarda-calma.mp3',0])
console.log('5 temas · cobertura, transição, atraso, silêncio e retomada OK')
