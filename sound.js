import {themes} from './story-score.js?v=62'
const key='brasa-mix-1'
export const mix={music:36,fx:70,muted:false,fast:false}
try{mix.muted=localStorage.getItem('brasa-guardians-v1audio')==='0';Object.assign(mix,JSON.parse(localStorage.getItem(key)))}catch{}
const rooms=['guarda','esgoto','cozinha','patio','tuneis','entrada']
const names=['Sala da Guarda','Esgoto','Cozinha','Pátio','Túneis da Cozinha','Entrada do Túnel']
export const tracks={vale:'Abertura'}
rooms.forEach((id,i)=>{
 tracks[id+'-calma']=names[i]+' · Exploração'
 tracks[id+'-luta']=names[i]+' · Combate'
})
tracks.corvo='O voo do corvo'
tracks.brodie='As garras de Brodie'
for(const [id,title] of Object.entries(themes))tracks[id]='História · '+title
let narrative='',resumePoint=null
export function storyMusic(id){
 if(narrative===id)return
 narrative=id
 if(ac)apply()
}
export function themeFor(s){
 if(!s||s.over)return 'vale'
 const foes=s.foes.filter(f=>f.hp>0)
 if(s.brodie===true||s.room===2&&(s.brodie===true||s.brodie?.hp>0||foes.some(f=>f.type==='brodie')))return 'brodie'
 if(s.room===3&&s.team.some(h=>h.hp>0&&h.p!==0))return 'corvo'
 return rooms[s.room]+(foes.length?'-luta':'-calma')
}
let ac,fx,music,noise,duck=false,scene='',preview='',playing,pending='',generation=0
const cache=new Map()
const promptAudio=document.createElement('button')
promptAudio.id='enableAudio'
promptAudio.hidden=true
document.body.append(promptAudio)
let failed=false
function syncPrompt(){
 promptAudio.textContent=failed?'♫ Tentar novamente':'♫ Ativar música'
 promptAudio.hidden=!scene||document.hidden||mix.muted||!mix.music||(!failed&&ac?.state==='running')
}
async function load(id){
 if(cache.has(id))return cache.get(id)
 const response=await fetch('./'+id+'.mp3'+(['brodie','corvo','cozinha-calma','cozinha-luta','guarda-calma','guarda-luta','patio-calma','patio-luta','esgoto-calma'].includes(id)?'?v=81':['vale','conto-ninho','conto-sombra','conto-fuga','conto-travessura'].includes(id)?'?v=75':''))
 if(!response.ok)throw Error(id)
 const audio=await ac.decodeAudioData(await response.arrayBuffer())
 if(cache.size>=3)cache.delete(cache.keys().next().value)
 cache.set(id,audio)
 return audio
}
async function transition(){
 const id=narrative||preview||scene
 if(!ac||!id||pending===id)return
 if(pending){generation++;pending=''}
 if(playing?.id===id||mix.muted||!mix.music||document.hidden)return
 const token=++generation
 pending=id
 try{
  const buffer=await load(id)
  if(token!==generation)return
  const source=ac.createBufferSource(),bus=ac.createGain()
  source.buffer=buffer;source.loop=true;source.connect(bus);bus.connect(music)
  const t=ac.currentTime,d=preview ? 0.48 : (themes[id]||themes[playing?.id]) ? 0.85 : 1.45
  bus.gain.setValueAtTime(0,t);bus.gain.linearRampToValueAtTime(1,t+d)
  source.onended=()=>{source.disconnect();bus.disconnect()}
  // Guardar a posição da faixa do tabuleiro apenas quando a troca realmente acontece.
  if(narrative&&playing&&!themes[playing.id]){
   resumePoint={id:playing.id,offset:(t-playing.start)%playing.source.buffer.duration}
  }
  const offset=!narrative&&resumePoint?.id===id?resumePoint.offset:0
  if(!narrative)resumePoint=null
  source.start(t,offset)
  if(playing){
   const old=playing.bus.gain,v=old.value
   old.cancelScheduledValues(t);old.setValueAtTime(v,t);old.linearRampToValueAtTime(0,t+d)
   playing.source.stop(t+d+.03)
  }
  playing={id,source,bus,start:t-offset};failed=false
  document.body.dataset.score=id
 }catch(e){if(token===generation){failed=true;console.warn('Trilha indisponível',id,e)}}
 finally{if(token===generation){pending='';syncPrompt()}}
}
let river, loadingRiver=false, sewer=false
async function ambience(){
 const active=()=>sewer&&!narrative&&!mix.muted&&mix.fx>0&&!document.hidden
 if(!active()){
  if(river){river.stop();river=null}
  return
 }
 if(loadingRiver||river)return
 loadingRiver=true
 try{
  const buffer=await load("correnteza")
  if(!active())return
  const source=ac.createBufferSource(),gain=ac.createGain()
  source.buffer=buffer;source.loop=true;gain.gain.value=.56
  source.connect(gain);gain.connect(fx)
  source.onended=()=>{source.disconnect();gain.disconnect()}
  source.start();river=source
 }catch(e){console.warn("Correnteza indisponível",e)}
 finally{loadingRiver=false}
}
function apply(){
 if(ac){
  const now=ac.currentTime
  fx.gain.setTargetAtTime(mix.muted?0:mix.fx/100,now,.018)
  music.gain.setTargetAtTime(mix.muted?0:mix.music/100*(duck?.37:.78),now,duck?.06:.24)
  transition()
  ambience()
 }
 syncPrompt()
}
export function configure(k,v){
 mix[k]=v
 try{localStorage.setItem(key,JSON.stringify(mix))}catch{}
 apply()
}
export function hush(v){duck=v;apply()}
function unlock(){
 try{
  if(!ac){
   ac=new AudioContext()
   ac.onstatechange=syncPrompt
   fx=ac.createGain();music=ac.createGain()
   fx.connect(ac.destination);music.connect(ac.destination)
   music.gain.value=0
   noise=ac.createBuffer(1,ac.sampleRate,ac.sampleRate)
   const data=noise.getChannelData(0)
   for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
  }
  if(!document.hidden&&ac.state!=='running')ac.resume().then(syncPrompt,syncPrompt)
 }catch{}
 apply()
}
export function score(state){
 const id=themeFor(state),wet=!!state?.waterRoom&&!state.over
 if(id===scene&&wet===sewer)return
 sewer=wet
 scene=id;unlock()
}
export function listen(id){preview=id;unlock()}
promptAudio.onclick=unlock
for(const ev of ['pointerdown','touchend','keydown','click'])window.addEventListener(ev,()=>{
 if(ac?.state!=='running'||failed)unlock()
},true)
document.addEventListener('visibilitychange',()=>{
 if(ac&&document.hidden)ac.suspend().catch(()=>{})
 else if(scene)unlock()
 syncPrompt()
})
function note(f,to,d,v,w='sine',delay=0,attack=.003){
 const t=ac.currentTime+delay,g=ac.createGain(),a=w==='noise'?ac.createBufferSource():ac.createOscillator()
 if(w==='noise'){
  a.buffer=noise
  const filter=ac.createBiquadFilter();filter.type='bandpass';filter.frequency.setValueAtTime(f,t);filter.frequency.exponentialRampToValueAtTime(to,t+d)
  a.connect(filter);filter.connect(g)
 }else{
  a.type=w;a.frequency.setValueAtTime(f,t);a.frequency.exponentialRampToValueAtTime(to,t+d);a.connect(g)
 }
 g.gain.setValueAtTime(.00001,t);g.gain.linearRampToValueAtTime(v,t+attack);g.gain.exponentialRampToValueAtTime(.00001,t+d)
 g.connect(fx);a.start(t);a.stop(t+d+.01)
}
export function cue(type,p=1){
 if(typeof window!=="undefined"&&window.dispatchEvent)window.dispatchEvent(new CustomEvent("game-sound69",{detail:[type,p]}))
 if(!scene||!ac||mix.muted||!mix.fx||document.hidden)return
 const bells=(ns,gap=.082)=>ns.forEach((n,i)=>{note(n,n,.78,.15,'sine',gap*i,.009);note(n*2.005,n*2,.41,.042,'sine',gap*i)})
 switch(type){
  case 'wind':note(370,970,2.6,.095,'noise',0,.7);note(630,290,2.2,.075,'noise',.62,.55);break
  case 'clack':{
   const f=760+Math.random()*460
   note(f,f*.85,.054,.24*p,'triangle');note(f*2.17,f*1.94,.042,.13*p)
   note(221,113,.115,.25*p);note(3800,1450,.058,.25*p,'noise');break
  }
  case 'roll':note(900,4200,.48,.105,'noise',0,.11);note(137,238,.45,.086,'triangle');break
  case 'steps':for(let i=0;i<p;i++){note(144+i%2*22,70,.105,.19,'sine',.17*i);note(1600,450,.117,.084,'noise',.17*i)}break
  case 'claws':
   for(let j=0;j<4;j++){
    const shift=j*.016
    note(1750,7600,.142,.14,'noise',shift,.045)
    note(710+j*83,2610+j*140,.158,.049,'sine',shift,.06)
   }
   for(const f of [1155,1729,2473,2941,4150])note(f*1.04,f,.54,65/f,'sine',.13,.006)
   break
  case 'pounce':note(142,54,.33,.49);note(415,85,.21,.31,'noise');break
  case 'hit':note(240,52,.26,.4,'triangle');note(3100,128,.22,.58,'noise');note(917,852,.29,.08);break
  case 'block':bells([954,1423,1910],.014);note(4500,900,.145,.26,'noise');break
  case 'swing':note(450,4500,.27,.28,'noise',0,.095);break
  case 'arrow':note(1630,330,.24,.09,'triangle');note(3800,730,.32,.18,'noise');break
  case 'magic':note(276,1380,.48,.15,'triangle');bells([587,880,1175,1760],.049);break
  case 'heal':bells([523,659,784,1046,1318]);break
  case 'loot':bells([880,1174,1479]);break
  case 'pass':note(350,225,.11,.105,'triangle');note(510,285,.13,.06,'sine',.05);break
  case 'hour':bells([294,220,147],.29);note(120,46,1.3,.26,'triangle');break
  case 'rook':for(let j of [0,.13,.56,.85])note(820,95,.23,.25,'noise',j,.07);note(680,267,.36,.085,'sawtooth',.19);break
  case 'loss':bells([392,349,294,220],.23);break
  case 'bell':
   for(const delay of [0,.85,1.7]){
    for(const [ratio,amp] of [[.5,.085],[1,.21],[1.205,.045],[2.01,.09],[2.72,.045],[4.1,.03]])note(523*ratio,522*ratio,3.6/Math.sqrt(ratio),amp,'sine',delay,.006)
    note(2400,420,.095,.12,'noise',delay)
   }
   break
  case 'win':bells([293,440,587,740,880,1174,1480],.12);break
  case 'reveal':bells([587,880],.045);break
  case 'tap':note(612,424,.074,.085,'triangle');break
 }
}
document.addEventListener('click',e=>{if(e.target.closest('button'))cue('tap')},true)
