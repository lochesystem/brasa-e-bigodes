// The score can be replaced independently of the synthesized one-shots.
const theme=new Audio('./vale.mp3')
theme.loop=true
theme.preload='auto'
const promptAudio=document.createElement('button')
promptAudio.id='enableAudio'
promptAudio.textContent='♫ Ativar música'
promptAudio.hidden=true
document.body.append(promptAudio)
function syncPrompt(){
 promptAudio.hidden=!!(document.hidden||mix.muted||!mix.music||(!theme.paused&&(!ac||ac.state==='running')))
}
theme.addEventListener('playing',syncPrompt)
theme.addEventListener('pause',syncPrompt)
theme.addEventListener('error',()=>{promptAudio.textContent='♫ Tentar novamente';syncPrompt()})
let ac,fx,music,noise,duck=false
const key='brasa-mix-1'
export const mix={music:36,fx:70,muted:false,fast:false}
try{mix.muted=localStorage.getItem('brasa-guardians-v1audio')==='0';Object.assign(mix,JSON.parse(localStorage.getItem(key)))}catch{}
function apply(){
 if(!ac){
  theme.volume=mix.muted?0:mix.music/100*(duck?.37:.78)
 }else{
 const now=ac.currentTime
 fx.gain.setTargetAtTime(mix.muted?0:mix.fx/100,now,.018)
 music.gain.setTargetAtTime(mix.muted?0:mix.music/100*(duck?.37:.78),now,duck?.06:.24)
 }
 if(mix.muted||!mix.music||document.hidden){theme.pause();syncPrompt()}
 else if(theme.paused)theme.play().then(syncPrompt,syncPrompt)
 else syncPrompt()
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
   ac.createMediaElementSource(theme).connect(music)
   fx.connect(ac.destination);music.connect(ac.destination)
   fx.gain.value=mix.muted?0:mix.fx/100;music.gain.value=mix.muted?0:mix.music/100*.78
   noise=ac.createBuffer(1,ac.sampleRate,ac.sampleRate)
   const data=noise.getChannelData(0)
   for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
  }
  if(ac.state!=='running')ac.resume().then(syncPrompt,syncPrompt)
 }catch{}
 apply()
}
promptAudio.onclick=()=>{if(theme.error)theme.load();unlock()}
for(const ev of ['pointerdown','touchend','keydown','click'])window.addEventListener(ev,e=>{
 if(e.target!==promptAudio&&(ac?.state!=='running'||theme.paused))unlock()
},true)
unlock()
setTimeout(syncPrompt,350)
document.addEventListener('visibilitychange',()=>{apply();if(ac)ac[document.hidden?'suspend':'resume']().catch(()=>{})})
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
 if(!ac||mix.muted||!mix.fx||document.hidden)return
 const bells=(ns,gap=.082)=>ns.forEach((n,i)=>{note(n,n,.78,.15,'sine',gap*i,.009);note(n*2.005,n*2,.41,.042,'sine',gap*i)})
 switch(type){
  case 'clack':{
   const f=760+Math.random()*460
   note(f,f*.85,.054,.24*p,'triangle');note(f*2.17,f*1.94,.042,.13*p)
   note(221,113,.115,.25*p);note(3800,1450,.058,.25*p,'noise');break
  }
  case 'roll':note(900,4200,.48,.105,'noise',0,.11);note(137,238,.45,.086,'triangle');break
  case 'steps':for(let i=0;i<p;i++){note(144+i%2*22,70,.105,.19,'sine',.17*i);note(1600,450,.117,.084,'noise',.17*i)}break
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
  case 'win':bells([293,440,587,740,880,1174,1480],.12);break
  case 'reveal':bells([587,880],.045);break
  case 'tap':note(612,424,.074,.085,'triangle');break
 }
}
document.addEventListener('click',e=>{if(e.target.closest('button'))cue('tap')},true)
