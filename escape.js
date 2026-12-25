import {faceAttack,faceSpace} from './piece80.js'
import {events as storyEvents,scenes as storyScenes} from './chronicle.js?v=60'
import {playStory} from './storyview.js?v=82'
import {rail,stats as enemyStats} from './vitality.js?v=56'
import * as XI from './finale.js?v=55'
import * as X from './beast.js?v=55'
import * as IX from './redemption.js?v=53'
import * as VIII from './sorrow.js?v=52'
import {tutorial} from './tutorial.js?v=76'
import * as Status from './conditions.js?v=40'
import * as A from './abilities.js?v=39'
import * as Tome from './tome.js?v=51'
import * as C from './campaign.js?v=59'
import * as Fields from './fields.js?v=49'
const {titles,chapters}=C
import {showStudio} from './studio.js?v=16'
import {openCover} from './autumn.js?v=15'
import {swoop} from './rook.js?v=77'
import {faces as dice,printFace,describe} from './faces.js'
import {badge,atlas} from './emblems.js?v=40'
import {toss} from './roll.js?v=82'
import {mix,configure,cue,score,listen,tracks} from './sound.js?v=82'
import {lights,leg as lightLeg,boss,shell,kindle,choose,task as lampTask} from './lantern.js?v=29'
import {occupancy,footprint,types,kind,describeRow,decode,hard,sheets,spawnWave,prepareEncounter} from './encounters.js?v=37'
import {cards,catalogue,refs,kits,isWorn,isWeapon} from './search.js?v=39'
import {cardId,downstream,linked,targets as priority,specialAt,exchange,exchangeOptions,discardForCheese,approach,drawCard,playCard,upgradeDeck,watch,stage,remaining,releaseClasp,fireArrow,itinerary,rescue,insects,walkPaths,exitFor,track,water,bank,map,maps,roster,deck,canUse,die,shuffle,live,foes,record,routes,equipment,rollCombat,start,enter,combatPool} from './chapter.js?v=56'
const $=id=>document.getElementById(id)
const icons={
 focus:'M2 6H7L9 3H15L17 6H22V20H2ZM16 13A4 4 0 1 1 8 13A4 4 0 1 1 16 13',
 
 bow:'M4 4Q24 0 20 20L4 4ZM4 20L20 4M14 4H20V10M4 16V20H8',
 speed:'M2 6H12M2 12H9M2 18H6M10 20L19 4L22 8L15 17Z',
 critical:'M7 13L16 3H21V8L11 17ZM4 11L13 20M3 21L8 16M5 3V8M2.5 5.5H7.5M19 14V20M16 17H22',
 
 hour:'M5 3H19M5 21H19M7 3V7L17 17V21M17 3V7L7 17V21M9 7H15M9 18H15',
 crown:'M4 17L2 6L8 11L12 4L16 11L22 6L20 17ZM5 20H19',
 heart:'M12 21L3 12A5.7 5.7 0 0 1 12 5A5.7 5.7 0 0 1 21 12Z',
 bag:'M4 7H20L21 21H3L4 7ZM8 7V5Q12 -1 16 5V7M4 11H20M11 10H13V13H11Z',
 
 topview:'M2 12Q12 -3 22 12Q12 27 2 12ZM16 12A4 4 0 1 1 8 12A4 4 0 1 1 16 12',
 cheese:'M2 11L15 4Q20 6 22 11H2V21H22V17Q17 15 22 13V11M9 16H10M14 8H15',
 rat:'M8 8Q2 0 2 9Q2 13 6 12L10 20Q12 22 14 20L18 12Q22 13 22 9Q22 0 16 8Q12 6 8 8ZM9 13L10 14M15 13L14 14',
 
 flame:'M12 22C0 20 4 9 7 7Q7 12 10 11Q14 7 12 2C26 11 20 21 12 22ZM12 21Q8 20 12 15Q16 20 12 21Z',
 full:'M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15',
 book:'M12 6Q8 3 2 5V19Q8 17 12 20Q16 17 22 19V5Q16 3 12 6V20',
 sound:'M3 9H7L12 5V19L7 15H3ZM16 8Q20 12 16 16M19 5Q25 12 19 19',
 mute:'M3 9H7L12 5V19L7 15H3ZM16 9L22 15M22 9L16 15',
 menu:'M4 6H20M4 12H20M4 18H20',flag:'M5 22V3Q9 1 13 4T21 4V14Q17 16 13 13T5 13',
 rotate:'M4 11A8 8 0 1 1 6 18M4 4V11H11',log:'M5 3H19V21H5ZM9 8H15M9 12H15M9 16H12',
 move:'M12 2V22M2 12H22M9 5L12 2L15 5M9 19L12 22L15 19M5 9L2 12L5 15M19 9L22 12L19 15',
 sword:'M7 14L17 4L22 2L20 8L10 17ZM4 12L12 20M8 16L3 21M2 20L4 22',
 star:'M12 2L15 9L22 12L15 15L12 22L9 15L2 12L9 9ZM19 2V6M17 4H21',
 search:'M17 10A7 7 0 1 1 3 10A7 7 0 0 1 17 10M15 15L22 22',
 next:'M3 12H21M14 5L21 12L14 19',shield:'M12 2L21 6Q21 18 12 22Q3 18 3 6Z'
}
const icon=k=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[k]+'"/></svg>'
const glyphs={
 move:`<path fill="#80502c" d="M4 25Q14 21 16 9L13 6L27 3L24 18L28 23L25 27L5 29Z"/><path fill="#d99349" d="M4 24Q13 22 16 13L23 16L22 21L26 23L5 27Z"/><path fill="#4f866f" d="M12 5L27 2L29 8L14 11Z"/><path d="M14 14L23 17M12 18L19 21M5 28L26 25" stroke="#ffe69f"/>`,
 sword:`<path fill="#e9f5f1" d="M10 19L23 4L30 2L28 9L14 22Z"/><path fill="#91acbe" stroke="none" d="M12 20L29 3L27 9L14 21Z"/><path stroke="#9e6038" stroke-width="4" d="M12 20L5 27"/><path fill="#ebb151" d="M5 16L8 14L18 24L16 27L12 21Z"/><circle fill="#ffd780" cx="5" cy="27" r="3"/><circle fill="#c63327" cx="12" cy="20" r="2"/>`,
 search:`<path stroke="#a75830" stroke-width="6" d="M12 20L4 28"/><path stroke="#ffe59b" stroke-width="2" d="M10 19L3 26"/><circle cx="19" cy="13" r="10.5" stroke="#d79944" stroke-width="3" fill="#326273"/><path stroke="#b9fff6" stroke-width="2" d="M13 13Q14 7 20 7"/><path fill="#9fcfdb" stroke="none" d="M24 13Q25 19 17 20Z"/>`,
 star:`<path fill="#673481" stroke="#cea8ef" d="M16 2L21 10L29 16L21 22L16 30L11 22L3 16L11 10Z"/><path stroke="none" fill="#d698fa" d="M16 3L16 16L4 16L12 10ZM16 16L28 16L20 22L16 29Z"/><path fill="#fff2be" stroke="none" d="M16 5L18 14L26 16L18 18L16 27L14 18L6 16L14 14Z"/><path stroke="#f7df97" d="M26 3V9M23 6H29M5 24V28M3 26H7"/>`
}
function actionGlyph(k){
 return glyphs[k]?'<svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="#442728" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">'+glyphs[k]+'</svg>':icon(k)
}
function soundIcon(){
 $('sound').innerHTML=icon(mix.muted||!mix.music&&!mix.fx?'mute':'sound')
}
mix.followCam??=true
function follow(unit,ms,turn=false,other){
 session65?.effect('follow',unit,other,ms,turn)
 if(mix.followCam&&!s.over)return scene?.follow(unit,other,ms,turn)
}
function settings(back){
 modal('Ajustes','<div id="mix"><label>Música <output>'+mix.music+'%</output><input type="range" min="0" max="100" value="'+mix.music+'" id="music"></label><label>Efeitos <output>'+mix.fx+'%</output><input type="range" min="0" max="100" value="'+mix.fx+'" id="fx"></label><label>Silenciar tudo<input id="muted" type="checkbox"></label><label>Rolagem rápida<input id="fast" type="checkbox"></label><label>Acelerar animação de defesa<input id="brief" type="checkbox"></label><label>Mostrar custo em todas as casas<input id="numbers" type="checkbox"></label><label>Animação de repouso<input id="idleMotion" type="checkbox"></label><label>Seguir personagem da vez<input id="followCam" type="checkbox"></label></div><p>No combate, toque em Jogar os dados para atacar ou se defender. Toque durante o giro para pulá-lo. O resultado fica na tela até você continuar.</p>',[['Pronto',typeof back==='function'?back:()=>{}]])
 const jukebox=document.createElement('select')
 jukebox.id='jukebox'
 jukebox.setAttribute('aria-label','Ouvir trilha sonora')
 jukebox.add(new Option('Trilha automática',''))
 for(const [id,title] of Object.entries(tracks))jukebox.add(new Option(title,id))
 jukebox.onchange=()=>listen(jukebox.value)
 $('mix').after(jukebox)
 const stop=new MutationObserver(()=>{
  if(!dialog.open||!jukebox.isConnected){stop.disconnect();listen('')}
 })
 stop.observe(dialog,{childList:true,attributes:true,attributeFilter:['open']})
 if(typeof back==='function')escapeTo=back
 for(const k of ['music','fx']){
  $(k).oninput=()=>{configure(k,+$(k).value);$(k).previousElementSibling.value=mix[k]+'%';soundIcon()}
 }
 $('fx').onchange=()=>cue('clack')
 for(const k of ['muted','fast','brief','numbers','idleMotion','followCam']){
  $(k).checked=k==='idleMotion'?(mix.idleMotion??!matchMedia('(prefers-reduced-motion: reduce)').matches):mix[k]
  $(k).onchange=()=>{configure(k,$(k).checked)
   if(k==='idleMotion')scene?.resumeIdle?.()
   if(k==='followCam'&&s){
    if(!mix.followCam)scene?.camera('home')
    else follow(actor(),380,true)
   }
   document.body.classList.toggle('numbers',!!mix.numbers);soundIcon()}
 }
}
soundIcon();$('sound').onclick=settings
async function fullscreen(){
 const root=document.documentElement
 const request=root.requestFullscreen||root.webkitRequestFullscreen
 if(!request)throw Error('unsupported')
 await request.call(root)
}
$('full').onclick=async()=>{try{if(document.fullscreenElement||document.webkitFullscreenElement)await (document.exitFullscreen||document.webkitExitFullscreen).call(document);else await fullscreen()}catch{flash('Use a opção Adicionar à tela inicial do navegador.')}}
if(matchMedia('(pointer:coarse)').matches||navigator.maxTouchPoints){
 const first=e=>{
  if(!e.isTrusted)return
  document.removeEventListener('click',first,true)
  if(e.target.closest('#full')||document.fullscreenElement||matchMedia('(display-mode: standalone)').matches)return
  fullscreen().catch(()=>{})
 }
 document.addEventListener('click',first,true)
}
document.querySelectorAll('[data-icon]').forEach(el=>{el.innerHTML=icon(el.dataset.icon);if(el.title)el.setAttribute('aria-label',el.title)})
for(let i=0;i<85;i++)$('stars').insertAdjacentHTML('beforeend','<i style="top:'+Math.random()*100+'%;left:'+Math.random()*100+'%;animation-delay:-'+Math.random()*9+'s"></i>')
const dialog=$('popup'),wait=ms=>new Promise(r=>setTimeout(r,ms))
const remote69=new URLSearchParams(location.search).has('guest')
const webTable=!window.BrasaScene&&new URLSearchParams(location.search).has('coop')
let session65=null
function closeTable(){
 session65?.stop()
 session65=null
}
async function seatParty(state,play){
 closeTable()
 if(!webTable||training)return play()
 const {host}=await import('./coop.js?v=76')
 const party=[...new Set([...C.all(state).map(h=>h.t),...(state.coopParty||[])])]
 state.coopParty=party
 session65=host({party,title:chapters[state.chapter].title,start:play,endTurn:pass,read:()=>({s,busy,mode,bug}),back:campaign})
 escapeTo=campaign
}
let s,busy=false,mode='walk',timer,zoom=1,tx=0,ty=0
const slots={}
let book=1
try{const id=+localStorage.getItem((webTable?'barksburg-coop-recent':'barksburg-livro-recente'));if([2,3,4,5,6,7,8,9,10,11].includes(id))book=id}catch{}
for(const id of [1,2,3,4,5,6,7,8,9,10,11]){
 try{slots[id]=JSON.parse(localStorage.getItem((webTable?'barksburg-coop65-':'barksburg-book37-')+id))}catch{}
}
s=slots[book]
let training=null
const save=()=>{
 if(remote69||training)return
 slots[book]=s
 try{
  localStorage.setItem((webTable?'barksburg-coop65-':'barksburg-book37-')+book,JSON.stringify(s))
  localStorage.setItem((webTable?'barksburg-coop-recent':'barksburg-livro-recente'),book)
 }catch{if(webTable)flash('Sem espaço para salvar a campanha neste aparelho.')}
}
function openBook(id){
 closeTable()
 book=id;s=slots[id];campaign()
}
const actor=()=>s.team.find(h=>h.t===s.order[0])
const name=h=>roster[h.t][0],bug=f=>f.final?'Vanestra':f.vanestra?'Ferrões de Vanestra':types[kind(s,f)][0],enemy=f=>badge(['r','e'].includes(kind(s,f))?'rat':'insect')
const atlasPos=i=>(i%3*50)+'% '+Math.floor(i/3)*100+'%'
const pic=t=>'<span class="portrait p'+t+'" style="--art:'+atlasPos(t)+'"></span>'
function sheet(t){return heroArt(t)+stats(t)}
function flash(msg){
 clearTimeout(timer);$('result').textContent=msg;timer=setTimeout(()=>$('result').textContent='',2700)
}
function feedback(u,text,kind=''){
 const tile=$('board').children[u.p]
 if(!tile)return
 const t=tile.getBoundingClientRect(),r=$('field').getBoundingClientRect()
 const label=document.createElement('div');label.className='hitText '+kind
 label.textContent=text;label.style.left=Math.min(r.width-54,Math.max(54,t.left+t.width/2-r.left))+'px';label.style.top=Math.max(56,t.top-r.top)+'px'
 $('float').append(label);setTimeout(()=>label.remove(),1420)
}
function modal(title,body,actions=[['Voltar',()=>{}]],top='MICE & MYSTICS',wide=false){
 escapeTo=null;dialog.setAttribute('aria-label',title);dialog.className=wide?'wide':''
 dialog.innerHTML='<small>'+top+'</small><h2>'+title+'</h2>'+body+'<div class="answers"></div>'
 actions.forEach(([label,cb],i)=>{
  const b=document.createElement('button');b.textContent=label;b.className=i?'':'cta';b.onclick=()=>{dialog.close();cb()};dialog.lastChild.append(b)
 })
 if(!dialog.open)dialog.showModal();dialog.querySelector('.cta')?.focus({preventScroll:true})
 dialog.scrollTop=0
}
let studioDone=false,coverOpen=false,escapeTo=null
function screen(view,body,actions,back=null){
 escapeTo=back
 dialog.className='bookPage '+view
 dialog.innerHTML=body
 for(const [id,fn] of Object.entries(actions)){
  const el=dialog.querySelector('#'+id)
  if(el)el.onclick=()=>{cue('clack',.28);fn()}
 }
 dialog.setAttribute('aria-label',dialog.querySelector('h2').textContent)
 if(!dialog.open)dialog.showModal()
 dialog.querySelector('.primary')?.focus({preventScroll:true})
 dialog.scrollTop=0
}
async function narrate(){
 if(training||!s)return
 const state=s,keys=storyEvents(state)
 if(!keys.length)return
 const prior=busy
 busy=true
 try{
  await playStory(state.chapter,keys,storyBackdrop(state.room),key=>{
   ;(state.chronicle??=[]).push(key)
   if(key==='start')delete state.opening
   if(s===state)save()
  })
 }finally{busy=prior}
}
function storyBackdrop(room){
 return ({0:'guard',2:'e01',3:'e00',6:'q23',7:'q42',8:'e12',10:'e30',11:'e11',15:'q31'})[room]||'t'
}
function revisit(){
 const keys=[...new Set(['prologue','start',...(s?.chronicle||[]),...(s?.over==='win'?['end']:[])])].filter(k=>Object.hasOwn(storyScenes[book],k))
 const labels={prologue:'Prólogo · A hora de Tip dormir',start:'Abertura',end:book===11?'Epílogo':'Desfecho',free:'A ratoeira',dice:'Segredo à mesa',vision:'A visão de Nextor',meeps:'Meeps',shelf:'A estante',king:'O veneno',crow:'O velho corvo',tome:'A leitura',levitate:'Levitação',tray:'A bandeja',heal:'O elixir',save:'O rei',ally:'O capitão',maggie:'A partida',away:'No bolso de Maggie',midnight:'Meia-noite',blast:'A explosão',fallen:'O anel'}
 const show=async k=>{
  await playStory(book,[k],storyBackdrop(k.startsWith('r')?Number(k.slice(1)):C.tile[chapters[book].start]))
  revisit()
 }
 modal('História','<p>'+chapters[book].title+'</p>',[...keys.map(k=>[labels[k]||maps[+k.slice(1)]?.name||'Cena',()=>show(k)]),['Voltar',campaign]],'CAPÍTULO '+titles[book])
 escapeTo=campaign
}
function resume(){
 if(!s.chronicle&&!s.opening)s.chronicle=storyEvents(s).filter(k=>!k.startsWith('r')&&k!=='tome')

 Status.migrate(s)
 dialog.close()
 if(C.all(s).some(h=>!h.skills?.length)){
  const state=JSON.parse(JSON.stringify(s))
  if(state.turn?.boost){const h=C.all(state).find(h=>h.t===state.order[0]);if(h&&!state.turn.acted)h.cheese++;delete state.turn.boost}
  if(state.chapter>3&&slots[3]?.over==='win'&&slots[3].meeps)state.meepsUnlocked=true
  return prepareParty(state,home)
 }
 seatParty(s,()=>{coverOpen=false;escapeTo=null;run()})
}
function learn(){
 const original={s,book,mode,busy,zoom,tx,ty}
 training=tutorial({screen,pic,scene,stepPiece,draw,modal:(title,body,actions,top)=>{modal(title,body,actions,top);escapeTo=()=>{dialog.close();actions[1][1]()}},showItem,wait,
  mount(state){
   s=state;book=1;mode='walk';busy=false;coverOpen=false;escapeTo=null
   zoom=1;tx=ty=0;dialog.close();fit();scene?.camera('home');draw()
  },
  quit(){
   training=null
   ;({s,book,mode,busy,zoom,tx,ty}=original)
   home()
  }
 })
 training.index()
}
function home(){
 closeTable()
 if(studioDone)score(null)
 coverOpen=true
 const saved=s&&!s.over
 const btn=(id,symbol,label,sub,primary=false)=>'<button id="'+id+'" class="leaf '+(primary?'primary':'')+'">'+symbol+'<span>'+label+(sub?'<small>'+sub+'</small>':'')+'</span>'+icon('next')+'</button>'
 const sprig='<svg aria-hidden="true" viewBox="0 0 120 32"><path fill="none" stroke="currentColor" d="M3 17Q56 5 117 17M60 12Q76 17 88 27"/><path fill="currentColor" d="M25 13Q12 17 3 9Q17 8 25 13M46 12Q36 11 27 3Q41 3 46 12M58 12Q46 23 34 21Q45 13 58 12M78 13Q65 12 58 3Q73 3 78 13M89 27Q80 29 72 21Q83 21 89 27M93 14Q105 3 113 7Q105 14 93 14M100 16Q111 15 117 23Q107 23 100 16"/></svg>'
 const crest='<div class="crest15">'+sprig+'<svg class="crown15" viewBox="0 0 80 55" aria-hidden="true"><path fill="#a3291f" stroke="#f4c87f" stroke-width="2" d="M11 18L27 29L40 8L53 29L69 18L62 43Q39 37 18 43Z"/><path fill="#f7d091" d="M9 14L24 33L40 6L55 33L71 14L64 43Q40 37 16 43ZM18 46Q40 40 62 46V50Q40 45 18 50Z"/><path fill="#812116" stroke="#fff1bc" d="M40 20L46 29L40 38L34 29Z"/><circle fill="#ffdd92" cx="9" cy="14" r="3"/><circle fill="#ffdd92" cx="71" cy="14" r="3"/><circle fill="#ffdd92" cx="40" cy="6" r="3"/></svg>'+sprig+'</div>'
 screen('cover','<canvas id="autumn" aria-hidden="true"></canvas><div class="dusk15"></div><button id="motion15"><i></i></button><div class="coverBody">'+crest+'<h2>Mice <i>&amp;</i> Mystics</h2><p class="tagline">Crônicas de Barksburg</p><div class="homeLinks">'+
 (saved?btn('continue',icon('flag'),'Continuar',map(s).name+' · Rodada '+s.round,true):'')+
 btn('campaign',icon('book'),webTable?'Campanha cooperativa':'Campanha',webTable?'Sua sala · progresso do anfitrião':saved?'':'Capítulos I a XI',!saved)+
 (!window.BrasaScene?'<button id="coopLink65" class="link65">'+(webTable?'Voltar ao modo solo':'Multiplayer · Criar sala')+'</button>':'')+
 '<div class="twins"><button id="tutorial">Tutorial</button><button id="codex">'+icon('bag')+' Compêndio</button><button id="options">'+icon('sound')+' Ajustes</button></div></div></div><div class="bottomNote">Adaptação de fã　·　<a href="./farois.html">Brasa &amp; Bigodes</a></div>',{coopLink65:()=>location.assign(webTable?'./':'./?coop=1'),tutorial:learn,continue:resume,campaign:()=>campaign(),codex:()=>codex(),options:()=>settings(home)})
 openCover(dialog)
}
function surface(n){
 const m=maps[n],size=m.art.startsWith('under')?'100%':'200%'
 return 'background-image:url('+m.art+'.webp);background-size:'+size+' '+size+';background-position:'+m.q%2*100+'% '+(m.q>1?100:0)+'%'
}
function campaign(){
 closeTable()
 const d=book===11?{...chapters[11],grid:XI.grid(s?.rescue??XI.needsRescue(slots[8],slots[9]))}:chapters[book],startTile=book===6&&Fields.startRoom(slots[5])===2?'galley':d.start,saved=s&&!s.over
 const tabs=titles.slice(1).map((v,i)=>'<button data-book="'+(i+1)+'" aria-pressed="'+(book===i+1)+'">'+v+(slots[i+1]?.over==='win'?' ✓':'')+'</button>').join('')
 const tiles=d.grid.flat().map(t=>t?'<div class="piece37"><i style="position:absolute;inset:0;'+surface(C.tile[t])+(book===11&&t==='sewer'||book===7||book===6&&t==='entrance'?';transform:rotate(-90deg)':'')+'"></i><span>'+maps[C.tile[t]].name+'</span>'+(t===startTile?'<b>Início</b>':'')+'</div>':'<div></div>').join('')
 screen('campaign atlas37','<div class="folio"><button class="goBack" id="back">‹　Início</button><small>'+(webTable?'COOPERATIVO · ANFITRIÃO':'TRISTEZA E LEMBRANÇA')+'</small><div class="tabs37">'+tabs+'</div><h2>'+d.title+'</h2><div class="layout37"><div class="tiles37'+(book>=9?' ninth':'')+'" style="--cols:'+d.grid[0].length+'">'+tiles+'</div><section><small>CAPÍTULO '+titles[book]+'　◆　'+d.count+' HERÓIS</small><p>'+C.goals[book]+'</p><p>'+C.rules[book]+'</p><strong>Fim do capítulo · página '+d.limit+'</strong></section></div><div class="chapterActions"><button id="review57">História</button>'+(saved?'<button id="continue" class="primary">Continuar · '+map(s).name+'</button>':'')+'<button id="new" class="'+(saved?'':'primary')+'">'+(saved?'Recomeçar':book===4?'Reunir os seis':'Escolher heróis')+icon('next')+'</button></div></div>',{back:home,review57:revisit,continue:resume,new:()=>select()},home)
 dialog.querySelectorAll('[data-book]').forEach(el=>el.onclick=()=>openBook(+el.dataset.book))
}

function codex(){
 const chapters=[
  ['Heróis',pic(0),()=>characters(0)],
  ['Inimigos',creature(0),()=>beasts(0)],
  ['Cartas',relic(5),()=>gallery(codex)],
  ['Dados',printFace(6),()=>dicebook(codex)],
  ['Marcadores',badge('crown'),()=>tokens()],
  ['Regras',icon('book'),()=>help(codex)]
 ]
 screen('codex','<div class="folio index9"><button class="goBack" id="back">‹　Início</button><small>Guia de mesa</small><h2>Compêndio</h2><div class="chapters9">'+chapters.map(([n,art],i)=>'<button data-page="'+i+'">'+art+'<b>'+n+'</b></button>').join('')+'</div></div>',{back:home},home)
 dialog.querySelectorAll('[data-page]').forEach(el=>el.onclick=chapters[+el.dataset.page][2])
}
function characters(t){
 const [n,c,a,d,l,v,hp,kit,skill,text]=roster[t]
 panel('collection people9','<button class="return9" data-back>‹ Compêndio</button><div class="lineup9">'+roster.map(([label],i)=>'<button data-person="'+i+'" aria-label="'+label+'" aria-pressed="'+(i===t)+'">'+pic(i)+'</button>').join('')+'</div><div class="reader9">'+heroArt(t)+'<div><h2 class="sr9">'+n+'</h2>'+stats(t)+'<div class="life9">'+icon('heart')+hp+' de vida</div><div class="trait9"><b>'+skill+'</b><p>'+text+'</p></div><p>'+kit+'</p><small>'+(t===5?'Apenas para consulta':'Disponível no capítulo I')+'</small></div></div>',codex)
 const portrait=dialog.querySelector('.heroArt')
 if(document.querySelector('#field.depth:not(.baked)'))import('./miniatures.js?v=85').then(m=>m.preview(portrait,t)).catch(console.warn)
 dialog.querySelectorAll('[data-person]').forEach(b=>b.onclick=()=>characters(+b.dataset.person))
}
const villains=[
 ['Rato guerreiro','A patrulha se aproxima dos heróis para atacar de perto. Na sala da guarda, elimine os três antes de explorar a grade.'],
 ['Barata','Na cozinha, cada barata derrotada dá uma chance de chamar a atenção de Maggie. O grupo pode optar por evitar a sala.'],
 ['Rato de elite','Um soldado de armadura. Na mesa, tem base dourada, três dados de ataque e dois de defesa.'],
 ['Capitão Vurst','Comandante dos ratos. Seus soldados tornam os ataques do capitão mais perigosos.'],
 ['Brodie','O gato do castelo. Suas duas cartas de iniciativa representam a perseguição e o bote.'],
 ['Centopeia','Ao causar ferimento, também atordoa o herói. Nez resiste ao atordoamento.'],
 ['Aranha','Todos os ferimentos da aranha são envenenados. Use Purificar para curá-los.'],
 ['Skitter-Clak','Além das mandíbulas, a criatura usa uma couraça que pode bloquear mais de um golpe.'],
 ['Vanestra','Suas cartas de iniciativa representam convocação, encantamento, veneno e teia.']
]
function creature(i){return '<span class="creature9" style="background-position:'+i%3*50+'% '+Math.floor(i/3)*50+'%"></span>'}
function beasts(i,variant=false){
 const model=({0:6,3:11,1:variant?10:9,5:8,6:variant?7:null})[i]
 const [title,details]=variant?(i===1?['Barata voraz','Ao causar dano, rouba um queijo do herói se ele tiver algum.']:['Tecelã','Ocupa uma casa inteira. Acenda os braseiros para enfraquecer sua defesa.']):villains[i]
 const toggle=i===1||i===6?'<button data-variant>'+(variant?villains[i][0]:i===1?'Barata voraz':'Tecelã')+'</button>':''

 panel('collection beasts9','<button class="return9" data-back>‹ Compêndio</button><div class="zoo9">'+villains.map(([n],j)=>'<button aria-label="'+n+'" aria-pressed="'+(j===i)+'" data-beast="'+j+'">'+creature(j)+'</button>').join('')+'</div><div class="reader9">'+creature(i)+'<div><small>'+([0,1,2,5,6].includes(i)?'Inimigos':'Somente no acervo')+'</small><h2>'+title+'</h2><p>'+details+'</p>'+toggle+'</div></div>',codex)
 dialog.querySelector('[data-variant]')?.addEventListener('click',()=>beasts(i,!variant))
 if(model!=null&&document.querySelector('#field.depth:not(.baked)')){
  const target=dialog.querySelector('.reader9 .creature9')
  import('./miniatures.js?v=85').then(async m=>{
   if(!target.isConnected)return
   const portrait=document.createElement('div')
   portrait.className='heroArt'
   portrait.innerHTML='<div><span>3D</span></div>'
   target.replaceWith(portrait)
   try{await m.preview(portrait,model)}catch{portrait.replaceWith(target)}
  }).catch(console.warn)
 }
 dialog.querySelectorAll('[data-beast]').forEach(b=>b.onclick=()=>beasts(+b.dataset.beast))
}
function tokens(i=0){
 const art=k=>k==='nez'?'<span class="portrait oldNez"></span>':badge(k)
 const [k,name,category,desc]=atlas[i]
 screen('codex','<div class="folio"><button class="goBack" id="back">‹　Compêndio</button><small>GUIA DA MESA</small><h2>Marcadores</h2><div class="gloss">'+atlas.map(([t,n],j)=>'<button data-entry="'+j+'" aria-pressed="'+(i===j)+'">'+art(t)+'<span>'+n+'</span></button>').join('')+'</div><div class="detail">'+art(k)+'<div><small>'+category+'</small><h3>'+name+'</h3><p>'+desc+'</p></div></div></div>',{back:codex},codex)
 dialog.querySelectorAll('[data-entry]').forEach(el=>el.onclick=()=>tokens(+el.dataset.entry))
}
function chooseMission(state,back,next){
 const chosen=[]
 const options=state.deck.slice().sort((a,b)=>cards[a].name.localeCompare(cards[b].name,'pt-BR'))
 panel('collection mission51','<small>VII　◆　O TOMO PERDIDO</small><h2>Monte de missão</h2><p>Escolha duas cartas para embaralhar com o Tomo Místico e uma carta surpresa.</p><div id="picks51"></div><div id="preview51"></div><div id="pool51">'+options.map(i=>'<button data-choice="'+i+'" aria-pressed="false">'+gear(cards[i].ref)+'<span>'+cards[i].name+'</span></button>').join('')+'</div><label><input type="checkbox" checked id="bonus51"> Enredo opcional · +1 página ao encontrar o Tomo ou cada carta escolhida.</label><footer><button data-back>Voltar</button><button class="gold9" id="ready51" disabled>Embaralhar</button></footer>',back)
 const updatePick=i=>{
  $('preview51').textContent=i==null?'Toque numa carta para ver o efeito. Toque de novo para remover.':cards[i].name+' · '+treasures[i][3]
  $('picks51').innerHTML=[cardId(29),chosen[0],chosen[1],-1].map((id,j)=>id==null?'<div>+ '+j+'</div>':id<0?'<div>?</div>':'<button data-drop="'+id+'" '+(!j?'disabled':'')+'>'+gear(cards[id].ref)+'<span>'+cards[id].name+'</span></button>').join('')
  $('picks51').querySelectorAll('button:not(:disabled)').forEach(b=>b.onclick=()=>toggle(+b.dataset.drop))
  $('pool51').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',chosen.includes(+b.dataset.choice)))
  $('ready51').disabled=chosen.length!==2
 }
 function toggle(i){
  if(chosen.includes(i))chosen.splice(chosen.indexOf(i),1)
  else if(chosen.length<2)chosen.push(i)
  else { $('preview51').textContent='Toque numa carta do monte acima para liberar espaço.';return }
  cue('clack');updatePick(i)
 }
 $('pool51').querySelectorAll('button').forEach(b=>b.onclick=()=>toggle(+b.dataset.choice))
 $('ready51').onclick=()=>{Tome.prepare(state,chosen,$('bonus51').checked);next()}
 updatePick()
}
function atlasVII(){
 const xs=s.castle.map(t=>t.x),ys=s.castle.map(t=>t.y),x0=Math.min(...xs),y0=Math.min(...ys)
 const w=Math.max(...xs)-x0+1,h=Math.max(...ys)-y0+1
 return '<div class="atlas51" style="--w:'+w+';--h:'+h+'">'+s.castle.map(({n,x,y})=>'<div class="'+(n===s.room?'here':'')+'" style="grid-area:'+(y-y0+1)+' / '+(x-x0+1)+';border-color:'+(Tome.orange(n)?'#e79040':'#6596aa')+'"><i style="'+surface(n)+';transform:rotate('+Tome.angle(n)+'deg)"></i><span>'+maps[n].name+(s.claimed.includes(n)?' ✓':'')+'</span></div>').join('')+'</div><small>'+s.pile.length+' blocos na pilha · '+s.mission.length+' cartas de missão</small>'+(s.sideQuest?'<p>Enredo · '+s.named.map(id=>(s.info.includes(id)?'✓ ':'')+cards[id].name).join(' · ')+'</p>':'')
}
async function readTome(){
 busy=true;await narrate()
 const done=async()=>{
  dialog.close();s.readTome=true;save()
  if(!await resolve()){busy=false;update()}
 }
 modal('O Tomo Místico','<div style="height:min(21dvh,125px);overflow:hidden;border-radius:6px">'+gear(29)+'</div>'+'<p>O Tomo Místico foi recuperado.'+(s.sideQuest?' O prazo avançou uma página.':'')+'</p><strong>'+(foes(s).length?'Eliminem os lacaios desta sala.':'A sala está livre.')+'</strong>',[['Continuar',done]],'VII　◆　HORA DA HISTÓRIA')
 escapeTo=done
}

function begin(ids){
 const startGame=()=>{
  const state=C.beginBook(ids,book,{previous:slots[5],eighth:slots[8],tenth:slots[10],ninth:slots[9],kingRescued:book===9&&slots[8]?.over==='win'&&slots[8].kingRescued,brush:book===9?(slots[8]?.over==='win'?slots[8].brush:slots[5]?.over==='win'&&slots[5].brush):book===8&&slots[5]?.over==='win'&&slots[5].brush,maggie:book===8?[1,3].some(n=>slots[n]?.over==='win'&&slots[n].maggie):book===3&&slots[1]?.over==='win'&&slots[1].maggie})
  const prev=slots[book-1]
  A.inherit(state,book===11&&prev?.continuation?.length?{...prev,team:prev.continuation}:prev)
  if(book===11&&prev?.over==='win')for(const h of state.team)h.cheese+=prev.continuation?.find(v=>v.t===h.t)?.cheese||0
  if(book===8)state.maggie||=[1,3].some(n=>slots[n]?.over==='win'&&slots[n].maggie)
  if(book>3&&slots[3]?.over==='win'&&slots[3].meeps)state.meepsUnlocked=true
  state.opening=true;state.chronicle=[]
  prepareParty(state,()=>select(ids))
 }
 if(!s||s.over)return startGame()
 modal('Recomeçar este capítulo?','<p>O novo grupo vai substituir a partida salva em '+map(s).name+'.</p>',[['Manter partida',()=>select(ids)],['Recomeçar',startGame]])
 escapeTo=()=>select(ids)
}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&mode==='attack'&&!dialog.open&&!busy&&!coverOpen){
  e.preventDefault();mode='walk';draw();return
 }
 if(e.key==='Escape'&&dialog.open){
  e.preventDefault()
  if(e.repeat)return
  if(escapeTo)escapeTo()
  else if(!coverOpen&&s&&!s.over&&!s.intro&&!busy)dialog.close()
 }
})
dialog.oncancel=e=>{
 if(escapeTo){e.preventDefault();escapeTo();return}
 if(coverOpen||!s||s.over||s.intro||busy)e.preventDefault()
}
function select(ids=book===10?X.group(slots[9]):book===9?[0,1]:[4,11].includes(book)?[0,1,2,3,4,5]:book===2?[0,5,2,3]:[0,1,2,3]){
 closeTable()
 const reserve=book===10?X.reserve(slots[9]):[]
 const fixed=i=>book===10&&reserve.length>0||book===4||book===11||chapters[book].require?.includes(i)
 const picks=roster.map(([n,c],i)=>{
  const chosen=ids.includes(i)
  if(book===10&&(i===0||reserve.some(h=>h.t===i)))return '<button disabled class="pick p'+i+'" style="opacity:.45;--pos:'+atlasPos(i)+'"><span class="painting"></span><b>'+n+'</b><em>Capítulo IX</em></button>'
  if(book===9&&i===2)return '<button disabled class="pick p2" style="opacity:.44;--pos:'+atlasPos(i)+'"><span class="painting"></span><b>Nez</b><em>Em missão</em></button>'
  return '<button class="pick p'+i+(chosen?' chosen':'')+'" aria-pressed="'+chosen+'" data-t="'+i+'" style="--pos:' +atlasPos(i)+'"><span class="painting"></span><span class="badge">'+(i===5&&book===1||fixed(i)?icon('book'):chosen?'✓':'+')+'</span><b>'+n+'</b><em>'+c.split(' •')[0]+'</em></button>'
 }).join('')
 modal(book===10?'A equipe de Nez':book===9?'Collin e um companheiro':[4,11].includes(book)?'Os seis heróis':'Escolha quatro heróis','<div class="ruling"><span>Companhia</span> <b>'+ids.length+' / '+chapters[book].count+'</b></div><div id="choose">'+picks+'</div><p class="fine">'+(book===10&&!reserve.length?'Sem vitória salva no IX, escolha quem ficou com Collin deixando esse rato de fora. Nez é obrigatório.':C.rules[book])+'</p>',[[webTable?'Preparar companhia':'Habilidades',()=>begin(ids)],['Voltar',()=>campaign()]],chapters[book].title,true)
 escapeTo=()=>campaign()
 dialog.querySelector('.cta').disabled=ids.length!==chapters[book].count
 dialog.querySelectorAll('.pick').forEach(b=>b.onclick=()=>{
  let i=+b.dataset.t
  if(fixed(i))return flash('Herói obrigatório neste capítulo.')
  if(i===5&&book===1)return panel('collection',sheet(5)+'<h2>'+roster[5][8]+'</h2><p>'+roster[5][9]+'</p><p>Disponível apenas para consulta neste capítulo.</p><button class="gold9" data-back>Voltar</button>',()=>select(ids))
  if(ids.includes(i))ids=ids.filter(v=>v!==i)
  else if(ids.length===chapters[book].count){
   modal('Incluir '+roster[i][0],sheet(i)+'<p>'+roster[i][9]+'</p><p>Quem vai ficar na reserva?</p><div class="replace">'+ids.filter(t=>!fixed(t)).map(t=>'<button data-swap="'+t+'">'+pic(t)+roster[t][0]+'</button>').join('')+'</div>',[['Voltar',()=>select(ids)]],'COMPANHIA')
   escapeTo=()=>select(ids)
   dialog.querySelectorAll('[data-swap]').forEach(el=>el.onclick=()=>{cue('clack');select(ids.map(t=>t===+el.dataset.swap?i:t))})
   return
  }else ids.push(i)
  cue("clack",.35);select(ids)
 })
}
const treasures=[
 ['Arma · Espada','sword','+1 dado corpo a corpo','Cada espada com estrela vale dois acertos.','Guerreiro ou Saber 3','#872f32'],
 ['Arma · Magia','bow','Ataque à distância','Role dados de Saber em vez de Combate.','Místico ou Curandeira','#94401c'],
 ['Fortuna','book','Recue uma página','Mova a ampulheta para trás, se possível. Depois, embaralhe esta carta no baralho.','Efeito imediato','#514284'],
 ['Pergaminho','speed','Levitação em grupo','Ignore a água e as armadilhas até o próximo turno de quem leu.','Saber 2 ou mais','#19635f'],
 ['Acessório','sword','+1 dado de ataque','O bônus só vale em combate corpo a corpo.','Agilidade 2 ou mais','#24573c'],
 ['Armadura','shield','+1 dado de defesa','“Se aguentar uma espadada como segura as calças, já serve!” — Nez','Guerreiro ou Curandeira','#234675']
]
for(const c of cards.slice(6)){
 const kind=c.auto?['book','#763048']:c.weapon?['sword','#883529']:c.slot?['shield','#245575']:['star','#226152']
 treasures.push([c.type,kind[0],c.bonus,c.text,c.party?'Uso do grupo':c.tinker?'Para Nez':c.auto?'Efeito imediato':c.use?'Descarte após usar':'Todos os heróis',kind[1]])
}
const relic=i=>i<6?'<span class="relic" style="--art:'+atlasPos(i)+'"></span>':'<span class="relic crop27 ref'+refs[i]+'">'+gear(refs[i])+'</span>'
const gear=i=>'<span class="gear" style="background-position:'+i%10*100/9+'% '+Math.floor(i/10)*100/6+'%"></span>'
const leave=()=>dialog.close()
function panel(type,body,back=leave){
 escapeTo=back
 dialog.className='craft '+type
 dialog.innerHTML=body
 dialog.setAttribute('aria-label',dialog.querySelector('h2').textContent)
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
 dialog.querySelectorAll('[data-back]').forEach(b=>b.onclick=back)
 dialog.querySelector('[data-back],.gold9')?.focus({preventScroll:true})
}
function dicebook(back){
 panel('collection','<button class="return9" data-back>‹ Voltar</button><h2>Dado de ação</h2><div class="samples">'+[1,3,2,4,5,6].map(n=>'<div>'+printFace(n)+describe(n)+'</div>').join('')+'</div><p>Some o número à Agilidade para andar. Na busca, procure a estrela. No combate, conte espadas de perto, arcos à distância e escudos na defesa.</p><p>O queijo vai para o herói ou para a roda dos inimigos, conforme quem rolou.</p>',back)
}
function gallery(back,all=false,query='',scroll=0){
 panel('collection','<button class="return9" data-back>‹ Voltar</button><h2>Cartas de busca</h2><div class="shelf"><button id="used" aria-pressed="'+!all+'">Busca · '+cards.length+'</button><button id="all" aria-pressed="'+all+'">Acervo · '+catalogue.length+'</button></div>'+'<p class="stock27">'+(s&&!s.over?'Pilha · '+s.deck.length+'　 Descarte · '+s.discard.length+'　 Mochilas · '+s.team.reduce((n,h)=>n+h.items.length,0):'62 cartas de busca · 8 equipamentos iniciais')+'</p><input id="filter9" type="search" placeholder="Pesquisar pelo nome" aria-label="Pesquisar carta">'+(all?'<p>61 tipos em 70 cartas, incluindo os equipamentos iniciais.</p>':'<p>56 tipos em 62 cartas. Efeitos adaptados para esta aventura.</p>')+'<div id="tiles9"></div>',back)
 $('used').onclick=()=>gallery(back)
 $('all').onclick=()=>gallery(back,true)
 const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
 function render(){
  const source=all?catalogue.map((n,i)=>i):refs
  const list=source.filter((i,j)=>source.findIndex(r=>catalogue[r]===catalogue[i])===j&&norm(catalogue[i]).includes(norm(query)))
  $('tiles9').innerHTML=list.map(i=>{
   const j=refs.findIndex(r=>catalogue[r]===catalogue[i])
   return '<button data-ref="'+i+'">'+(j<0?gear(i):relic(j))+'<b>'+catalogue[i]+(source.filter(r=>catalogue[r]===catalogue[i]).length>1?' ×'+source.filter(r=>catalogue[r]===catalogue[i]).length:'')+'</b></button>'
  }).join('')||'<p>Nenhuma carta encontrada.</p>'
  dialog.querySelectorAll('[data-ref]').forEach(b=>b.onclick=()=>{
   const i=+b.dataset.ref,j=refs.findIndex(r=>catalogue[r]===catalogue[i]),pos=dialog.scrollTop,go=()=>gallery(back,all,query,pos)
   if(j>=0)return showItem(j,null,false,null,go)
   panel('collection','<button class="return9" data-back>‹ Acervo</button><h2>'+catalogue[i]+'</h2>'+gear(i)+'<p>Equipamento inicial · Entregue na preparação do grupo</p>',go)
  })
 }
 { $('filter9').value=query;$('filter9').oninput=e=>{query=e.target.value;render()}}
 render();dialog.scrollTop=scroll
}
function showItem(i,h,found=false,page=null,back=found?leave:()=>inspect(h),previous=-1){
 if(h&&s?.chapter===11&&(i===XI.ring||i===XI.blade))return modal(deck[i][0],'<p>'+(i===XI.ring?'O anel protege Collin da maldição da lâmina.':'Contra Vanestra, um acerto permite empurrá-la mesmo que ela se defenda. Sem espaço, ela sofre uma ferida extra.')+'</p>',[['Voltar',back]],'EQUIPAMENTO · FORJA')
 if(h&&s?.chapter===10&&i===X.bomb)return modal('Bomba Relógio','<div style="max-width:290px;margin:auto">'+gear(61)+'</div><p>Nez guarda a bomba até chegar à roda da Forja. Em uma casa marcada, use Plantar no lugar do ataque. Depois, qualquer rato pode usar uma ação para detonar.</p>',[['Voltar',back]],'MISSÃO · NEZ')
 const catnip=s?.chapter===6&&cards[i].ref===65
 const [kind,ic,bonus,originalDesc,req,color]=treasures[i],desc=catnip?'Afaste Brodie do Pátio após a derrota do corvo.':originalDesc,own=h&&h===actor()&&h.hp&&h.items.includes(i),usable=h&&canUse(i,h.t)
 const actions=[]
 const armed=h&&usable&&isWorn(h,i)
 let state=!h?(i>=6?'Busca · Efeito adaptado':'Baralho de busca'):cards[i].auto?'Evento resolvido · Descartado':i===2?(page===s.page?'Já na primeira página':'Página '+page+' → '+s.page):armed?'Equipado por '+name(h):'Na mochila de '+name(h)
 if(h&&cards[i].party)state='Na reserva do grupo'
 const apply=(msg,fx='clack')=>{record(s,msg);cue(fx);update();dialog.close();flash(msg)}
 if(own&&found&&!(book===9&&cards[i].ref===23))actions.push(['Descartar · +1 queijo',()=>{
  if(discardForCheese(s,h,i,previous))apply(name(h)+' trocou '+deck[i][0]+' por um queijo.')
 }])
 if(own&&cards[i].tinker&&h.t===2)actions.push([book===11?'Escolher carta':'Escolher equipamento',()=>{
  const opts=exchangeOptions(s).sort((a,b)=>deck[a][0].localeCompare(deck[b][0]))
  if(!opts.length)return flash('Não há armas ou armaduras na pilha.')
  panel('collection','<button data-back>Voltar</button><h2>Tesouro do Funileiro</h2><p>Escolha '+(book===11?'uma carta de busca':'uma arma ou armadura')+'. O tesouro será descartado.</p><div id="tiles9">'+opts.map(j=>'<button data-equip="'+j+'">'+relic(j)+'<b>'+deck[j][0]+'</b></button>').join('')+'</div>',()=>showItem(i,h,found,page,back,previous))
  dialog.querySelectorAll('[data-equip]').forEach(b=>b.onclick=()=>{
   const j=+b.dataset.equip
   if(!exchange(s,h,j))return
   delete s.turn.back;record(s,'Nez escolheu '+deck[j][0]);update();showItem(j,h,false,null,leave)
  })
 }])
 if(own&&catnip)actions.push(['Afastar Brodie',async()=>{
  const cat=Fields.cat(s)
  if(!s.crowGone||!cat||s.room!==3){dialog.querySelector('.state9').textContent='Espere Brodie interceptar o corvo no Pátio.';return}
  cat.hp=0;h.items.splice(h.items.indexOf(i),1);s.discard.push(i);delete s.turn.back
  record(s,'A erva de gato afastou Brodie.');dialog.close();busy=true
  if(!await resolve()){busy=false;update()}
 }])
 if(own&&!(book===9&&cards[i].ref===23)&&!catnip&&usable&&(i===3||cards[i].use))actions.push([i===3?'Ler pergaminho':'Usar carta',async()=>{
  if(!playCard(s,h,i,XI.damage)){dialog.querySelector('.state9').textContent='Sem efeito agora · Carta preservada';return}
  const msg=deck[i][0]+' · '+treasures[i][2]
  record(s,msg);cue('magic');dialog.close();busy=true
  if(await resolve())return
  busy=false;update();follow(h,320);flash(msg)
 }])
 if(own&&usable&&isWeapon(i)&&(!h.noBreastplate||!armed))actions.push([armed?'Usar arma inicial':'Equipar',()=>{h.weapon=armed?-1:i;apply(name(h)+' equipou '+(armed?roster[h.t][7].split(' · ')[0]:deck[i][0]))}])
 const allies=own&&!(h.noBreastplate&&cards[i].ref===17)?live(s).filter(v=>v!==h&&canUse(i,v.t)):[]
 const near=v=>!water(s,h.p)&&routes(s,h.p)[v.p].length<=1
 const give=v=>{
  delete s.turn.back;h.items=h.items.filter(v=>v!==i);if(h.weapon===i)h.weapon=-1
  v.items.push(i);if(isWeapon(i))v.weapon=i;apply(name(v)+' recebeu '+deck[i][0],'loot')
 }
 const title=deck[i][0]
 const art='<article class="item9 item'+i+'" style="--enamel:'+color+'"><div class="ribbon9">'+icon(ic)+kind+'</div>'+relic(i)+'<div class="paper9"><h2>'+title+'</h2><strong>'+bonus+'</strong><p>'+desc+'</p><div class="req9">'+req+'</div></div></article>'
 const recipients=allies.map(v=>'<button data-gift="'+v.t+'" '+(!near(v)?'disabled':'')+'>'+pic(v.t)+'<span>'+name(v)+'</span>'+(!near(v)?'<small>Distante</small>':'')+'</button>').join('')
 const info=s?.chapter===6&&cards[i].tinker&&s.claw?'Guarde para Nez. Com uma ação livre, use Construir para fazer o berrante.':cards[i].party?'':cards[i].tinker?'Entregue a Nez para escolher uma arma ou armadura.':i>=6&&h?'Efeito adaptado · '+(cards[i].auto?'Já aplicado':cards[i].slot&&!armed?'Outra proteção prevalece.':h===actor()?'Gerencie pela ficha.':'Use no turno de '+name(h)):!h||i===2?'':i===4&&usable&&equipment(h).ranged?'O bônus fica inativo enquanto você ataca à distância.':h!==actor()?'Gerencie no turno de '+name(h)+'.':allies.length&&!allies.some(near)?'Aproxime-se de um aliado para entregar.':!usable&&!allies.length?'Nenhum aliado disponível pode usar este item.':''
 const buttons=actions.map(([label],j)=>'<button data-action="'+j+'">'+label+'</button>').join('')
 const heading=found?'Busca bem-sucedida':h?'Equipamento':'Compêndio'
 panel('discover','<div class="reveal9">'+art+'<section class="use9"><small>'+heading+'</small><div class="state9">'+(h?pic(h.t):'')+state+'</div>'+(info?'<p>'+info+'</p>':'')+(recipients?'<div class="gifts"><small>Entregar a</small>'+recipients+'</div>':'')+'<div class="choice9"><button data-back class="gold9">'+(found?'Continuar':'Voltar')+'</button>'+buttons+'</div></section></div>',back)
 dialog.querySelectorAll('[data-action]').forEach(b=>b.onclick=actions[b.dataset.action][1])
 dialog.querySelectorAll('[data-gift]').forEach(b=>b.onclick=()=>give(allies.find(v=>v.t===+b.dataset.gift)))
}
function heroArt(t){
 return '<div class="heroArt" style="--art:'+atlasPos(t)+'"><div><strong>'+roster[t][0]+'</strong><span>'+roster[t][1]+'</span></div></div>'
}
function stats(t){
 return '<div class="attributes">'+['Combate','Defesa','Saber','Agilidade'].map((label,i)=>'<div>'+icon(['sword','shield','book','speed'][i])+roster[t][i+2]+'<small>'+label+'</small></div>').join('')+'</div>'
}
function inspect(h){
 const t=h.t,[n,c,a,d,l,v,hp,kit,skill,text]=roster[t],e=equipment(h)
 const bag=h.items.map(i=>'<button data-card="'+i+'">'+relic(i)+'<div>'+(book===10&&i===X.bomb?'Bomba Relógio':deck[i][0])+'<small>'+(book===10&&i===X.bomb?'Missão · Forja':isWorn(h,i)&&canUse(i,t)?'Equipado':canUse(i,t)?'Disponível':'Para entregar')+'</small></div>›</button>').join('')
 const kitRow=h.noBreastplate?'':kits[t].map((i,k)=>'<span class="'+(!k&&h.weapon>=0?'sheathed':'')+'">'+gear(i)+catalogue[i]+(!k&&h.weapon>=0?' · Guardada':'')+'</span>').join('')
 panel('dossier','<div class="profile9"><section>'+heroArt(t)+'<h2 class="sr9">'+n+'</h2><div class="life9">'+icon('heart')+h.hp+' / '+hp+(h.poison?' · Veneno ×'+h.poison:'')+icon('cheese')+h.cheese+'</div>'+stats(t)+'<div class="trait9"><b>'+skill+'</b><p>'+text+'</p></div></section><section class="gear9"><div class="total9">'+icon(e.ranged?'bow':'sword')+' Ataque '+(e.atk+(h.extra||0))+icon('shield')+' Defesa '+(e.def+(h.guard||0))+'</div><small>Alcance · '+e.range+(e.range===1?' casa':' casas')+((h.extra||h.guard)?' · Bônus temporário':'')+'</small>'+ailments(h,true)+'<button class="learned39" id="learned39">Habilidades · '+skillNames(h)+' ›</button><small>Equipamento inicial</small><div class="starter">'+kitRow+'</div><small>Mochila · '+h.items.length+'</small><div id="bag9">'+(bag||'<p>Use Buscar para encontrar cartas.</p>')+'</div><button class="gold9" data-back>Voltar à mesa</button></section></div>')
 $('learned39').onclick=()=>choices39('Habilidades',h,h.cheese+' QUEIJOS','Uma carta por turno · 6 queijos para subir de nível.',h.skills||[],()=>{},[['Voltar',()=>inspect(h)]],()=>inspect(h),k=>skills[k][3]==='Reação'?'Reação opcional':'Use pelo menu de habilidades')
 dialog.querySelectorAll('[data-card]').forEach(b=>b.onclick=()=>showItem(+b.dataset.card,h))
}
function help(back){
 modal('Como jogar','<div class="list"><p>'+C.goals[book]+'</p><p>'+C.note(s)+'</p><p><b>Turno</b> · Mova e faça uma ação em qualquer ordem. Para explorar, termine na marca dourada com a ação disponível e sem lacaios. Escolha ficar ou avançar.</p><p><b>Busca</b> · Uma carta por herói em cada sala. Falhas permitem novas tentativas. Uma estrela permite escolher uma busca especial disponível.</p><p><b>Combate</b> · Espadas acertam de perto, arcos à distância. Cada escudo bloqueia um acerto. Cancele antes da rolagem.</p><p><b>Grupo</b> · Toque no retrato para ver a ficha e as condições. Uma habilidade por herói a cada turno. Com 6 queijos, toque em Evoluir e escolha uma nova carta sem gastar sua ação. Você pode fazer isso uma vez por turno. Na campanha, as habilidades ficam com o herói e você escolhe uma carta de busca para levar ao próximo capítulo. A cada seis fatias na roda, a ampulheta avança e ocorre uma onda.</p><p><b>Recuperar</b> · Remove o atordoamento ou, com uma estrela, a teia. Levantar após uma queda custa o movimento. Apenas Purificar trata as feridas verdes.</p><p><b>Câmera</b> · Arraste para girar. Use dois dedos para ampliar e arraste para deslocar. Toque no olho para ver de cima.</p></div>',[['Voltar',typeof back==='function'?back:leave]])
 if(typeof back==='function')escapeTo=back
}
$('book').onclick=help
function place(n){
 if(book===11&&(s?.over==='win'||n===15&&s?.intro)){
  const end=s.over==='win'
  return '<img alt="'+(end?'Collin sob a lua':'Vanestra na Forja')+'" src="'+(end?'epilogue':'vanestra')+'.webp" style="display:block;width:100%;height:clamp(84px,20dvh,205px);object-fit:cover;border-radius:12px">'
 }
 return '<div class="scene37" style="'+surface(n)+'" role="img" aria-label="'+maps[n].name+'"></div>'}

function pause(){
 const actions=[['flag','Continuar',leave],['book','Regras',()=>help(pause)],['bag','Cartas',()=>gallery(pause)],['star','Dados',()=>dicebook(pause)],['sound','Ajustes',()=>settings(pause)],['focus','Ver tabuleiro',()=>{leave();showBoard(true)}],['crown','Início',home]]
 panel('collection pause9',place(s.room)+'<h2>'+map(s).name+'</h2><small>Rodada '+s.round+' · Página '+s.page+' de '+s.limit+'</small><div class="pauseGrid">'+actions.map(([ic,n],i)=>'<button data-opt="'+i+'" class="'+(i?'':'gold9')+'">'+(ic==='crown'?badge('crown'):icon(ic))+' '+n+'</button>').join('')+'</div>')
 dialog.querySelectorAll('[data-opt]').forEach(b=>b.onclick=actions[+b.dataset.opt][2])
}
$('menu').onclick=pause
$('log').onclick=()=>modal('Diário','<div class="initiative9">'+s.sequence.filter(i=>C.hasTurn(s,i)).map(i=>'<div class="'+(i===s.order[0]?'current10':'')+'">'+(typeof i==='string'?enemy():pic(i))+'<span>'+(i==='vurst'?'Vurst':typeof i==='string'?'Inimigos':roster[i][0])+'</span></div>').join('')+'</div><div class="list">'+s.log.map(m=>'<div class="line">'+m+'</div>').join('')+'</div>')
let scene
try{scene=(await import('./diorama.js?v=85')).diorama($('field'),$('board'),mix)}catch(e){console.error(e)}
function showBoard(only){
 document.body.classList.toggle('showcase',only)
 $('return').hidden=!only
 $('board').inert=only
 if(only)$('return').focus({preventScroll:true})
 else $('focus').focus({preventScroll:true})
 requestAnimationFrame(()=>scene?.resize())
}
$('focus').onclick=()=>{if(!busy&&!dialog.open)showBoard(true)}
$('return').onclick=()=>showBoard(false)
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&document.body.classList.contains('showcase'))showBoard(false)
})
function fit(){
 if(scene&&$('field').classList.contains('depth'))return
 
 const field=$('field'),size=Math.min(field.clientWidth,field.clientHeight)*.985
 const b=$('board');b.style.width=b.style.height=size+'px'
 const lim=size*(zoom-1)*.53
 tx=Math.min(lim,Math.max(-lim,tx));ty=Math.min(lim,Math.max(-lim,ty))
 b.style.transform='translate('+tx+'px,'+ty+'px) scale('+zoom+')'
}
new ResizeObserver(fit).observe($('field'))
window.addEventListener('resize',fit)
$('plus').onclick=()=>{if(scene)return scene.camera(.28);zoom=Math.min(2.4,zoom+.25);fit()}
$('minus').onclick=()=>{if(scene)return scene.camera(-.28);zoom=Math.max(1,zoom-.25);fit()}
$('topview').onclick=()=>scene?.camera('top')
$('topview').hidden=!scene||scene.fixed
$('rotate').onclick=()=>{if(scene)return scene.camera('home');zoom=1;fit()}
let drag,slid=false
$('board').onpointerdown=e=>{slid=false;drag=[e.clientX,e.clientY,tx,ty]}
$('board').onpointermove=e=>{
 if(scene||!drag||zoom===1)return
 let x=e.clientX-drag[0],y=e.clientY-drag[1]
 if(Math.abs(x)+Math.abs(y)>6){slid=true;tx=drag[2]+x;ty=drag[3]+y;fit()}
}
window.addEventListener('pointerup',()=>drag=null)
window.addEventListener('pointercancel',()=>drag=null)
function exitReady(){return !!C.choices(s,actor()).length}
function moveGoal(i){return C.marks(s).includes(i)}
function objective(){return C.objective(s)}

function encounterView(first=false){
 const c=s.encounter,special=c.id<0
 const label=special?'História':hard(c.id)?'Difícil':'Padrão'
 const count=foes(s).reduce((a,v)=>{const k=kind(s,v);a[k]=(a[k]||0)+1;return a},{})
 const ranks=Object.entries(count).map(([k,n])=>{
  const [one,many,img,atk,base]=types[k],def=base
  const group=foes(s).filter(f=>kind(s,f)===k).map(f=>enemyStats(s,f))
  const life=group.filter(u=>u.max>1).map(u=>u.hp+'/'+u.max).join(' · ')
  return '<div class="host28">'+creature(group[0].face)+'<div><b>'+n+' × '+group[0].name+(life?' · '+life+' PV':'')+'</b><span>Ataque '+atk+'　 Defesa '+def+'</span></div></div>'
 }).join('')
 const rows='<div class="story28">'+creature(types[foes(s)[0]?.kind||'r'][2])+'<strong>'+ ((book===11&&s.room===15?'Vanestra e ':'')+describeRow(c.row)||'Passagem livre')+'</strong></div>'
 const effect=C.note(s)
 const msg=first?'Ao entrar':'Na sala agora'
 const body='<div class="face28"><div class="head28"><small>'+label+(special?'':'　◆　Nº '+String(c.id+1).padStart(2,'0'))+'</small><h2>'+c.title+'</h2></div><div class="paper28">'+rows+'<div class="surge28"><small>Quando a roda encher</small><strong>'+(s.chapter===11&&s.room!==15?'Incêndio · defesa individual':s.chapter===10&&s.room===15?'Destroços sobre o último rato da iniciativa':s.chapter===9?(s.room===8?'Só avança a ampulheta':'Vurst volta aos lacaios'):s.chapter===5&&[2,6,7].includes(s.room)&&!s.surged[s.room]?'Sortear chefe':describeRow(c.surge)||'Coragem do Rei')+'</strong></div></div></div>'
 const details='<section class="side28"><small>'+msg+'　·　Página '+(first?c.page:s.page)+'</small><h3>'+map(s).name+'</h3>'+(ranks||'<p>A sala está livre.</p>')+'<p>'+effect+(count.g?' Baratas vorazes roubam um queijo ao ferir.':'')+'</p><button data-back class="cta">'+(first?'À batalha':'Voltar à mesa')+'</button></section>'
 const close=()=>{
  dialog.close()
  if(first){c.pending=false;record(s,c.title+' · '+describeRow(c.row));run()}
 }
 panel('meet28'+(first?' reveal28':''),'<div class="spread28"><div class="flip28"><div class="back28"><b>E</b></div>'+body+'</div>'+details+'</div>',close)
 if(first&&!special&&count.r&&s.stash?.includes(cardId(53))){
  const b=document.createElement('button');b.textContent='Usar disfarces · ignorar ratos comuns'
  b.onclick=()=>{
   const id=cardId(53);s.stash.splice(s.stash.indexOf(id),1);s.deck=shuffle([...s.deck,id])
   s.foes=s.foes.filter(f=>kind(s,f)!=='r')
   if(!foes(s).length){s.sequence=s.sequence.filter(i=>i!=='foes');s.order=s.order.filter(i=>i!=='foes')}
   record(s,'Os disfarces enganaram a patrulha.');close()
  }
  dialog.querySelector('.side28').append(b)
 }
 if(first)cue('reveal')
}

function enemySlot(id){
 const {units,count,face}=rail(s,id)
 const meter=u=>'<span class="life56" style="--life:'+100*u.hp/u.max+'%"><i>♥</i>'+u.hp+'/'+u.max+'</span>'
 const extra=units.slice(1).map(u=>'<span class="extra56">'+creature(u.face)+meter(u)+'</span>').join('')
 const badge=units.length&&count?'<span class="minions56">×'+count+'</span>':''
 const label=units.map(u=>u.name+' '+u.hp+' de '+u.max+' PV').concat(count?[count+' lacaios']:[]).join(', ')
 return {face:creature(units[0]?.face??face)+badge+(extra?'<span class="more56">'+extra+'</span>':''),
  details:units.length?meter(units[0]):'<div class="count10">× '+count+'</div>',label,multi:!!extra}
}
function initiative(h,go){
 const line=s.sequence.filter(i=>C.hasTurn(s,i)),active=line.indexOf(s.order[0]),next=active<0?-1:line.indexOf(s.order.slice(1).find(id=>line.includes(id))??line[0])
 const title=i=>XI.lane(i)?(i==='fang'?'Presas':'Teia'):i==='vurst'?(IX.captain(s).ally?'Vurst aliado':'Vurst hostil'):typeof i==='string'?'Inimigos':roster[i][0]
 const node=$('party')
 node.setAttribute('aria-label','Iniciativa da rodada '+s.round)
 node.style.setProperty('--slots',line.length)
 if(line.length>1&&next>=0)$('chapter').textContent='RODADA '+s.round+' · A SEGUIR '+title(line[next]).toUpperCase()
 const then=next===0?'Abre a próxima rodada':'A seguir'
 node.innerHTML='<small>Ordem</small>'+line.map((id,j)=>{
  const v=C.all(s).find(u=>u.t===id),now=j===active,soon=!now&&j===next,done=!s.order.includes(id)
  const label=now?'Agora':soon?next===0?'Reinicia':'A seguir':done?'Jogou':''
  const slot=v?null:enemySlot(id)
  const details=v?'<div class="hp">'+Array.from({length:roster[v.t][6]},(_,i)=>'<b class="'+(i<v.hp?'live':i<v.hp+(v.poison||0)?'venom40':'')+'">'+icon('heart')+'</b>').join('')+'</div>':slot.details
  const cls=(slot?.multi?' multi56':'')+(now?' now':soon?' upcoming':'')+(done&&!soon?' played':'')
  return '<button class="hero '+(v?'p'+id:'host10')+cls+'" data-h="'+id+'" aria-label="'+(j+1)+'. '+title(id)+(slot?' · '+slot.label:'')+' · '+(soon?then:label)+'" '+(now?'aria-current="step"':'')+'><i class="rank10">'+(done&&!soon?'✓':j+1)+'</i>'+(v?pic(id):slot.face)+'<div><strong>'+title(id)+'</strong>'+details+'</div><span class="flag10">'+label+'</span>'+(v?(v.cheese?'<span class="spark">'+icon('cheese')+' '+v.cheese+'</span>':'')+ailments(v)+(v.items.length?'<i class="bagDot">'+icon('bag')+'</i>':''):'')+'</button>'
 }).join('')
 for(const b of node.querySelectorAll('button'))b.onclick=()=>{
  if(!go)return
  if(XI.lane(b.dataset.h))return modal('Vanestra','<p>'+XI.status(XI.boss(s))+'</p><p>Presas avança para o corpo a corpo. Teia recua para a fornalha e ataca à distância. Cada pilha tem um turno por rodada.</p>',[['Voltar',leave]])
  if(b.dataset.h==='vurst')return modal('Capitão Vurst','<p>'+IX.captain(s).hp+' PV · '+(IX.captain(s).ally?'Aliado dos ratos':'Aliado dos lacaios')+'</p><p>Ao atacar, um queijo concede outro ataque. Na defesa, o queijo vai para a roda.</p>',[['Voltar',leave]])
  if(['foes','other'].includes(b.dataset.h)){
   const id=b.dataset.h
   if(s.away&&((id==='other')===(s.side===s.mainSide)))return modal(map(s.away).name,'<p>'+enemySlot(id).label+'</p>',[['Voltar',leave]])
   return encounterView()
  }
  const u=s.team.find(h=>h.t===+b.dataset.h);if(u)inspect(u);else flash('Em '+map(s.away).name)
 }
}
function update(){save();draw()}
// Board-space heading belongs to the moving piece, independent of camera and seat offsets.
function stepPiece(unit,next){
 faceSpace(map(s),unit,next)
 unit.p=next
 if(book===11&&unit.t!=null&&s.pipe==null){XI.reveal(s);if(s.pipe!=null&&s.turn)delete s.turn.back}
}
let previousTip
function clearPath(){
 if(previousTip!=null){$('tip').innerHTML=previousTip;previousTip=null}
 $('board').querySelectorAll('.path').forEach(b=>b.classList.remove('path','dest'))}
function preview(i){
 clearPath()
 if(s.traps.includes(i)){
  previousTip=$('tip').innerHTML
  $('tip').textContent=actor()?.t===5?'Lily ignora a ratoeira.':s.float==null?'Ratoeira · Uma estrela evita o disparo.':'Levitação · Pode passar pela ratoeira.'
 }
 $('board').children[i].classList.add('dest')
 for(let p of walkPaths(s,actor().p)[i]||[])$('board').children[p].classList.add('path')
}
function draw(gait){
 if(!coverOpen)score({...s,waterRoom:s.room===1,room:s.room<6?s.room:[0,2,4,5,4,0,1,1,1,2][s.room-6],brodie:foes(s).some(f=>f.kind==='f')})
 previousTip=null
 const m=map(s),h=actor(),turn=s.turn,go=!busy&&turn&&h&&!s.over,paths=h?routes(s,h.p):{},walks=h?walkPaths(s,h.p):{},range=h&&!(s.room===3&&h.p===0)?equipment(h).range:1
 document.querySelector('.brand small').textContent=chapters[book].title
 $('title').textContent=m.name;$('chapter').textContent='CAPÍTULO '+titles[book]
 $('mission').textContent=C.objective(s)

 $('round').innerHTML=badge('hour')+'<span>Ampulheta</span><strong>'+s.page+' / '+s.limit+'</strong>'
 $('alarm').innerHTML='<div class="wheel" style="--deg:'+Math.min(6,s.wheel)*60+'deg"></div><span>Roda de queijo</span><strong>'+s.wheel+' / 6</strong>'
 $('alarm').title='Quando a roda enche, chegam reforços.'
 $('mission').title=C.note(s)
 $('quest').classList.toggle('ally',s.maggie)
 initiative(h,go)
 for(let k of ['menu','book','log','sound','focus','enc28'])$(k).disabled=!go
 $('quest').classList.toggle('danger',s.page>=s.limit-1)
 $('quest').disabled=!go
 $('quest').setAttribute('aria-label','Objetivo e tempo. '+$('mission').innerText+'. Página '+s.page+' de '+s.limit+'. Roda de queijo '+s.wheel+' de 6. Ver regras.')
 const field=$('board')
 field.style.backgroundSize=m.art.startsWith('under')?'100% 100%':'200% 200%'
 field.style.backgroundImage='url('+m.art+'.webp)'
 field.style.backgroundPosition=(m.q%2*100)+'% '+(m.q>1?100:0)+'%'
 field.innerHTML=m.pts.map(([x,y],i)=>{
  const party=live(s).filter(v=>v.p===i),guards=foes(s).filter(v=>v.p===i),occ=party.length+guards.length
  const attack=go&&IX.exposed(s,h,{p:i})&&!h.stun&&!turn.acted&&guards.length&&paths[i]?.length<=range
  const walk=!C.locked(s,h)&&go&&!h.web&&!h.down&&!turn.moved&&i!==h.p&&walks[i]?.length<=turn.steps&&occ<4&&mode!=='attack'
  const hint=book===1&&s.room===0&&i===27&&s.deck.includes(cardId(3))&&!s.specials?.[3]
  const goal=s.grape?.p===i||moveGoal(i)||hint||(!scene&&s.hook?.includes(i))||s.fork===i,trap=s.traps.includes(i)
  const front=(!scene||scene.fixed)&&m.pts.some(([a,b],j)=>b>y&&b-y<148&&Math.abs(a-x)<53&&live(s).concat(foes(s)).some(t=>t.p===j))
  let label=(attack?'Atacar':walk?'Mover '+walks[i].length:s.grape?.p===i?'Uva':hint?'Busca especial':s.hook?.includes(i)?'Anzol':s.fork===i?'Garfo':goal?'Saída':'Casa '+i)+' '+party.map(name).concat(guards.map(bug)).join(', ')
  const north=C.northExit(s,i)&&goal&&!attack
  if(north)label+=' · Saída norte para a Entrada do Túnel'
  if(guards.some(f=>footprint(f.kind)===4))label+=' · Ocupa a casa inteira'
  if(trap)label+=s.float==null?' · Teste de ratoeira':' · Ratoeira, levitando'
  let inner=party.map(v=>'<i class="token '+(h===v?'current':'')+'">'+pic(v.t)+'</i>').join('')+guards.map(f=>'<i class="token foe">'+enemy(f)+'</i>').join('')
  return '<button aria-label="'+label+'" data-p="'+i+'" style="left:'+x/7.68+'%;top:'+y/7.68+'%" class="spot '+(front?'front ':'')+(occ?'hasPiece ':'')+(party.includes(h)?'activePiece ':'')+(guards.length?'hostile ':'')+(trap?'bait ':'')+(goal?'goal ':'')+(attack?'target ':walk?'available ':'')+(occ>1?'stack ':'')+(occ>2?'crowd ':'')+'">'+(north?'<span aria-hidden="true" class="northExit">✦</span>':'')+'<span class="mark">'+(attack?icon('sword'):goal?'✦':walk?walks[i].length:'')+'</span><span class="fallback">'+inner+'</span>'+'</button>'
 }).join('')
 scene?.sync(s,h,gait)
 session65?.paint(s,gait)
 field.querySelectorAll('.spot').forEach(b=>{
  let pressed=null,inspected=false
  b.onclick=e=>{if(e.detail&&inspected)return;if((!slid||!e.isTrusted)&&go&&!document.body.classList.contains('showcase'))tap(+b.dataset.p,b)}
  if(go&&b.classList.contains('available'))b.onpointerenter=e=>{if(e.pointerType==='mouse')preview(+b.dataset.p)}
  if(go&&b.classList.contains('available')){
   b.onfocus=()=>{if(b.matches(':focus-visible'))preview(+b.dataset.p)}
   b.onblur=clearPath
   b.onpointerdown=e=>{
    inspected=false
    pressed=e.pointerType==='mouse'?null:e.timeStamp
    if(pressed!==null)preview(+b.dataset.p)
   }
   b.oncontextmenu=e=>e.preventDefault()
   b.onpointercancel=clearPath
   b.onpointerup=e=>{
    inspected=pressed!==null&&e.timeStamp-pressed>=350
    pressed=null
    clearPath()
   }
  }
  b.onpointerleave=clearPath
 })
 let dock=$('dock');dock.innerHTML=h?'<button id="actor" aria-label="Abrir ficha de '+name(h)+'">'+pic(h.t)+'<div><strong>'+name(h)+'</strong><br>'+(turn?(turn.moved?'Movimento usado':turn.steps+' passos'):'')+'</div></button>':''
 if(h)$('actor').onclick=()=>{if(go)inspect(h)}
 $('tip').textContent=go?name(h)+' · '+(mode==='attack'?'Toque no alvo vermelho.':exitReady()?'Escolha Explorar para continuar.':C.locked(s,h)?'Presa · pode atacar à distância.':!turn.moved?'Toque para andar até '+turn.steps+' passos.':turn.acted?'Encerre o turno.':'Ataque, busque ou use um poder.'):'Turno em andamento'
 function button(id,label,ic,disabled,fn){
  let el=document.createElement('button');el.id=id;el.innerHTML=actionGlyph(ic)+label;el.disabled=!go||!!disabled;el.className=id==='end'?'next':id===mode&&!disabled?'on':'';el.onclick=fn;dock.append(el)
 }
 button('walk',h?.down?'Levantar':turn?.moved?'Correr':'Mover','move',turn?.command||C.locked(s,h)||h?.web||turn?.moved&&(h?.stun||h?.down||turn?.acted),async()=>{
  if(h.down){if(Status.stand(h,turn)){mode='walk';record(s,name(h)+' se levantou.');update()}return}
  if(turn.moved){
   delete turn.back;turn.acted=true;busy=true;draw()
   const n=die();turn.steps=roster[h.t][5]+dice[n].steps
   if(VIII.noise(s,dice[n].steps)&&s.wheel>=6&&await resolve())return
   const caught=checkWeb(h,dice[n].steps)
   await toss({label:'Correr',title:name(h),move:true,a:[n],result:caught?'Preso na teia':turn.steps+' passos'})
   if(Fields.dives(s,h,dice[n].steps)){
    if(await crowAttack(h))wound(h,1)
    if(await resolve())return
    if(!h.hp)return pass()
   }
   busy=false;turn.moved=false
  }
  mode='walk';update()
 })
 button('attack',mode==='attack'?'Cancelar':'Atacar','sword',h?.stun||turn?.acted||!foes(s).length,()=>{if(!field.querySelector('.target'))return flash('Nenhum alvo a até '+range+(range===1?' casa.':' casas.'));mode=mode==='attack'?'walk':'attack';draw()})
 const special=go?C.specials(s,h)[0]:null
 button('search',special!=null?'Especial':'Buscar','search',C.locked(s,h)||h?.stun||turn?.acted||h?.searched||!(s.deck.length+s.discard.length)&&special==null,search)
 $('search').title='Pilha de busca · '+s.deck.length
 $('search').dataset.left=special!=null?'★':s.deck.length
 if(go&&special!=null&&!turn.acted)$('tip').textContent='★ '+specialName(special)+(exitReady()?' · Explorar disponível':'')

 if(go&&h.searched)$('search').title='Já encontrou uma carta nesta sala.'
 if(go&&s.hook?.includes(h.p)&&!turn.moved)$('tip').textContent='Anzol · escolha a outra ponta para atravessar em um passo.'
 const forge=go&&Fields.canBuild(s,h)
 if(forge)$('tip').textContent='Nez · Construa o berrante em vez de correr.'
 const shared=!!(forge||book===6&&(s.horn||s.claw)||s.stash?.length||s.hook||s.fork!=null||s.grape)
 button('skill',forge?'Construir':go&&canLevel(h)?'Evoluir':shared?'Grupo':'Poder','star',false,forge?groupMenu:go&&canLevel(h)?power:shared?groupMenu:power)
 if(go&&canLevel(h))$('skill').classList.add('level39')
 if(field.querySelector('.target'))$('attack').classList.add('ready')
 if(go&&turn.back!=null){
  const back=document.createElement('button')
  back.id='undo';back.innerHTML=icon('rotate')+' Desfazer'
  back.onclick=()=>{h.p=turn.back;h.facing=turn.backFacing;delete turn.backFacing;turn.moved=false;delete turn.back;mode='walk';cue('steps',1);update();follow(h,240)}
  $('tip').append(back)
 }
 if(go&&mode!=='attack')conditionTip(h,turn)
 if(go&&book===9&&s.room===8&&h.p===IX.exit)$('tip').textContent=IX.ready(s)?'Escapar encerra o turno deste rato.':'Faltam objetivos. Toque na ampulheta para conferir.'
 if(h?.usedSkill&&!canLevel(h))$('skill').classList.add('on')
 const device=book===10&&go&&s.room===15&&C.choices(s,h)[0]
 if(device)$('tip').textContent=device==='plant'?'Nez pode plantar a bomba em vez de atacar.':'A detonação atrairá seis guerreiros.'
 button('end',device?(device==='plant'?'Plantar':'Detonar'):book===9&&s.room===8&&h?.p===IX.exit&&IX.ready(s)?'Escapar':book===9&&s.room===8&&exitReady()?'Relógio':turn?.command?'Retornar':exitReady()?'Explorar':'Encerrar','next',false,()=>{if(exitReady())exitOptions();else pass()})
 training?.paint()
}
async function search(keen=false){
 keen=keen===true
 let h=actor();busy=true;delete s.turn.back;s.turn.acted=true;mode='walk';draw()
 let n=die(),ok=keen?!dice[n].cheese:!!dice[n].star
 await toss({label:'Busca',title:name(h),a:[n],result:ok?'Carta encontrada':'Nada encontrado',custom:{caption:keen?'EVITE O QUEIJO':'ENCONTRE UMA ESTRELA',jade:{good:n=>keen?!dice[n].cheese:dice[n].star}}})
 busy=false
 if(!ok){feedback(h,'Nada aqui');record(s,name(h)+' não encontrou nada.');update();return}
 if(book===9&&C.specials(s,h).length)return specialChoiceIX(h)
 if(book===8&&C.specials(s,h).includes(17))return claim(h,17)
 if(s.deck.length>1&&usable(h,'find')){
  busy=true
  if(await reaction(h,'find','Escolher uma entre três cartas em vez de comprar normalmente?')){
   const opts=s.deck.slice(0,3)
   const choice=await ask('Garimpar','Escolha uma carta de busca.',opts.map(i=>[deck[i][0],i]),'Ficar com a primeira')
   const id=choice??opts[0]
   s.deck=[id,...shuffle(s.deck.filter(i=>i!==id))]
   busy=false;return foundCard(h)
  }
  busy=false
 }
 const refs=C.specials(s,h)
 if(refs.length){modal('Busca especial',refs.includes('mission')?'<p>O Tomo pode estar entre as '+s.mission.length+' cartas de missão. Se comprar do monte comum, não poderá usar o de missão nesta sala.</p>':'<p>Escolha a recompensa desta sala ou compre do monte.</p>',[...refs.map(ref=>[specialName(ref),()=>claim(h,ref)]),['Comprar do topo',()=>foundCard(h)]])
  if(book===7)escapeTo=()=>flash('Escolha o monte de busca.')
  return
 }
 foundCard(h)

}
function specialChoiceIX(h){
 const refs=C.specials(s,h)
 if(refs.length===1&&s.room===8)return claim(h,refs[0])
 modal('Busca especial','<p>'+C.note(s)+'</p>',[...refs.map(r=>[specialName(r),()=>claim(h,r)]),...(s.room===8?[]:[['Comprar do topo',()=>foundCard(h)]])])
 escapeTo=()=>flash('Escolha a recompensa.')
}
function foundCard(h,chosen){
 const page=s.page,previous=h.weapon,i=drawCard(s,h,chosen)
 if(book===7)Tome.reward(s,i)
 if(cards[i].ref===26)wound(h,1)
 delete s.permit
 record(s,name(h)+' encontrou '+deck[i][0]);cue('loot');update()
 if(book===7&&i===cardId(29))return readTome()
 if(cards[i].auto){
  showItem(i,h,true,page,async()=>{dialog.close();busy=true;const captured=!h.hp;if(!await resolve()){if(captured)return pass();busy=false;update()}})
 }else showItem(i,h,true,page,leave,previous)
}
function pickSpace(title,allowed,choose,origin=actor()?.p,back=groupMenu){
 const m=map(s),under=m.art.startsWith('under')
 const tile='<div class="select34" data-room="'+s.room+'" style="background-image:url('+m.art+'.webp);background-size:'+(under?'100%':'200%')+';background-position:'+m.q%2*100+'% '+(m.q>1?100:0)+'%">'+m.pts.map(([x,y],p)=>{
  const here=p===origin
  const face=book===9&&s.order[0]==='vurst'&&!here?(live(s).find(h=>h.p===p)||foes(s).find(f=>f.p===p)):null
  if(face&&!allowed(p))return '<span style="position:absolute;left:'+x/7.68+'%;top:'+y/7.68+'%;transform:translate(-50%,-50%);color:white;background:#381712;border-radius:50%;padding:4px;font:bold 12px system-ui">'+(face.kind?'⚔':name(face)[0])+'</span>'
  if(!allowed(p)&&!here)return ''
  return '<button data-cell="'+p+'" aria-label="Casa '+p+'" style="left:'+x/7.68+'%;top:'+y/7.68+'%" '+(here?'disabled':'')+'>'+(here?'●':face?(face.kind?'⚔':name(face)[0]):s.traps.includes(p)?'!':'＋')+'</button>'
 }).join('')+'</div>'
 panel('collection','<h2>'+title+'</h2>'+tile+'<button data-back>Voltar</button>',back)
 dialog.querySelectorAll('[data-cell]').forEach(b=>b.onclick=()=>{dialog.close();choose(+b.dataset.cell)})
}
function grapeHit(id,p,thrower){
 faceSpace(map(s),thrower,p)
 const splat=die()<=3
 const units=[...live(s),...foes(s)].filter(u=>u.p===p&&footprint(u.kind)===1)
 for(const u of units){
  if(!splat){Status.apply(s,u,'down');continue}
  const hero=u.t!=null
  const defense=hero?equipment(u).def:types[kind(s,u)][4]
  const rolls=Array.from({length:defense},die)
  for(const n of rolls)if(dice[n].cheese){if(hero)u.cheese++;else s.wheel++}
  if(!rolls.some(n=>dice[n].shield)){if(hero)wound(u,1);else u.hp--}
 }
 if(splat){delete s.grape;s.deck=shuffle([...s.deck,id])}
 else s.grape={id,p}
 const msg=splat?'Uva estourou · um acerto contra cada figura pequena.':'Uva inteira · figuras pequenas derrubadas.'
 flash(msg);record(s,msg)
}
function groupMenu(){
 const h=actor(),here=h.p,actions=[]
 if(h.stun)return power()
 const commit=msg=>{delete s.turn.back;record(s,msg);update();flash(msg)}
 if(Fields.canBuild(s,h))actions.push(['Construir berrante · 5 ou mais',async()=>{
  if(!await ask('Berrante de Garra de Gato','Use a ação de Nez no lugar de Correr. Some os dados de Sabedoria. Com 5 ou mais, descarte o tesouro e ganhe uma página. Se falhar, os queijos vão para a roda.',[['Construir',true]]))return
  busy=true;draw()
  const r=Fields.build(s,h)
  await toss({title:'Nez',label:'Berrante',first:true,a:r.a,result:r.total+(r.ok?' · +1 página':' · Tente em outro turno'),custom:{caption:'SABEDORIA · SOME 5 OU MAIS'}})
  if(await resolve())return
  busy=false;update()
  if(r.ok)modal('Berrante pronto','<p>O grupo ganhou uma página. No Pátio, qualquer herói pode dedicar seu turno a chamar os defensores de Barksburg.</p>',[['Continuar',leave]])
 }])
 actions.push(['Habilidades de '+name(h),power])
 const stash=s.stash??=[]
 const grape=stash.find(i=>cards[i].party==='grape')
 if(grape!=null&&!s.grape){
  if(map(s).edges[here].some(i=>!occupancy(s,i)))
   actions.push(['Usar uva como isca',()=>pickSpace('Casa livre ao lado',p=>map(s).edges[here].includes(p)&&!occupancy(s,p),p=>{
    stash.splice(stash.indexOf(grape),1);s.grape={id:grape,p};commit('Isca para baratas colocada.')
   })])
  if(here===s.fork&&!s.turn.acted)for(const p of new Set(foes(s).map(f=>f.p))){
   actions.push(['Lançar uva · '+bug(foes(s).find(f=>f.p===p))+' ('+p+')',async()=>{
    busy=true;delete s.turn.back;s.turn.acted=true;stash.splice(stash.indexOf(grape),1)
    grapeHit(grape,p,h)
    if(await resolve())return
    if(!h.hp)return pass()
    busy=false;update()
   }])
  }
 }
 for(const key of ['hook','fork']){
  const id=cards.findIndex(c=>c.party===key),label=cards[id].name
  if(stash.includes(id)){
   const place=value=>{stash.splice(stash.indexOf(id),1);s[key]=value;commit(label+' em jogo.')}
   if(key==='hook')actions.push(['Estender anzol',()=>pickSpace('Escolha a outra ponta',p=>p!==here&&!(water(s,here)&&water(s,p))&&!(s.room===3&&p===0),p=>place([here,p]))])
   else if(!water(s,here))actions.push(['Colocar garfo',()=>place(here)])
  }
  if(s[key]!=null&&[s[key]].flat().includes(here)&&!s.turn.acted){
   actions.push(['Recolher '+label,()=>{delete s[key];stash.push(id);s.turn.acted=true;commit(label+' recolhido.') }])
  }
 }
 if(s.fork===here&&!s.turn.acted)for(const v of live(s).filter(u=>u!==h&&u.p===here)){
  actions.push(['Lançar '+name(v),()=>pickSpace('Destino de '+name(v),p=>p!==here&&occupancy(s,p)<4&&!(s.room===3&&p===0)&&!s.traps.includes(p),p=>{
   s.turn.acted=true;v.p=p;commit(name(v)+' foi lançado pelo garfo.');follow(v,240)
  })])
 }
 actions.push(['Voltar',leave])
 const list=stash.map(i=>cards[i].name).concat(book===6&&s.claw?['Garra de Brodie']:book===6&&s.horn?['Berrante de Garra de Gato']:[]).join(' · ')||'Reserva vazia'
 modal('Grupo e poderes','<p>'+list+'</p>'+(s.grape?'<p>Uva · casa '+s.grape.p+'</p>':'')+(s.hook?'<p>Anzol entre '+s.hook.join(' e ')+'. Use Mover em uma das pontas. Recolher custa uma ação.</p>':'')+(s.fork!=null?'<p>Garfo na casa '+s.fork+'. Lançar ou recolher custa uma ação.</p>':'')+(stash.includes(cardId(53))?'<p>Use os disfarces ao revelar um encontro.</p>':''),actions)
}
const {skills,knows,available,usable,cost}=A
const skillNames=h=>h.skills?.map(k=>skills[k][0]).join(' · ')||'Escolher habilidade'
const fee=(h,k)=>cost(h,k)===0?(k==='cure'?'1–3 queijos':'1 por alvo'):cost(h,k)===1?'1 queijo':cost(h,k)+' queijos'
const marks40={stun:'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z',web:'M12 1v22M1 12h22M4 4l16 16M4 20L20 4M12 4l6 2 2 6-2 6-6 2-6-2-2-6 2-6zM12 8l4 4-4 4-4-4z',poison:'M12 2C9 8 5 11 5 15a7 7 0 0 0 14 0C19 11 15 8 12 2zM9 15q0 2 2 3',down:'M12 3v13m-7-6 7 7 7-7M3 21h18'}
const stamp=k=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+marks40[k]+'"/></svg>'
function ailments(h,long=false){
 const rows=Status.active(h)
 if(!rows.length)return ''
 return '<span class="'+(long?'notes40':'effects40')+'">'+rows.map(k=>'<span class="fx40 '+k+'" title="'+Status.effects[k][0]+'">'+stamp(k)+(long?'<span><b>'+Status.effects[k][0]+(k==='poison'?' × '+h.poison:'')+'</b> · '+Status.effects[k][1]+'</span>':'')+'</span>').join('')+'</span>'
}
async function recover40(){
 const h=actor(),t=s.turn
 if(busy||!h||!t||t.acted||!(h.web||h.stun))return
 dialog.close();busy=true;mode='walk'
 const stunned=h.stun,face=stunned?null:die()
 const ok=Status.recover(h,t,face)
 const message=stunned?'Atordoamento removido':ok?'Teia removida':'A teia resistiu'
 record(s,name(h)+' · '+message);update()
 if(!stunned)await toss({label:'Recuperar',title:name(h),a:[face],result:message,custom:{caption:'UMA ESTRELA PARA SE SOLTAR',jade:{good:n=>dice[n].star}}})
 busy=false;update();flash(message)
}
function conditionTip(h,turn){
 const kinds=Status.active(h)
 if(!kinds.length)return
 const tip=$('tip'),recover=(h.stun||h.web)&&!turn.acted
 const undo=$('undo')
 tip.innerHTML='<span class="tip40">'+kinds.map(k=>'<span class="fx40 '+k+'">'+stamp(k)+(k==='poison'?'×'+h.poison:'')+'</span>').join('')+'<span>'+(
  h.stun?'Atordoamento':h.web?'Preso na teia':h.down?'Queda':'Ferida envenenada')+'</span></span>'
 if(recover){
  const b=document.createElement('button');b.id='recover40';b.textContent='Recuperar';b.onclick=recover40;tip.append(b)
 }
 if(undo)tip.append(undo)
}
const skillMarks={order:'flag',lead:'crown',inspire:'crown',squeak:'flame',protect:'shield',resolve:'shield',slash:'critical',feint:'sword',trap:'move',thunder:'flame',bolt:'star',chain:'critical',blast:'flame',cloak:'topview',meeps:'rat',heal:'heart',cure:'star',fortify:'shield',aid:'heart',dodge:'speed',rush:'flame',find:'bag',knife:'sword',eye:'search',accurate:'bow',aim:'bow',power:'bow',preempt:'bow'}
function skillInfo(h,k){
 const kind=skills[k][3]
 const price=cost(h,k)|| (k==='cure'?'1–3':'1×')
 return '<span class="sigil40" data-kind="'+kind+'">'+icon(skillMarks[k])+'</span><span class="copy40"><small>'+kind+'</small><strong>'+skills[k][0]+'</strong><span>'+skills[k][4]+'</span></span><span class="price40" aria-label="'+fee(h,k)+'">'+icon('cheese')+price+'</span>'
}
function talent(title,h,sub,body,actions,back){
 const [,role,,,,,,,trait,desc]=roster[h.t]
 const meter='<div class="meter40" aria-label="Queijos para evoluir">'+icon('cheese')+Array.from({length:6},(_,i)=>'<i class="'+(i<h.cheese?'yes':'')+'"></i>').join('')+'<b>'+h.cheese+' / 6</b></div>'
 const hero='<div class="banner40" style="--art:'+atlasPos(h.t)+'"><div><small>'+role+'</small><b>'+name(h)+'</b>'+meter+'</div></div>'
 const innate='<div class="innate40">'+icon('star')+'<div><strong>'+trait+'</strong> · '+desc+'</div></div>'
 modal(title,hero+'<div class="scroll40">'+innate+ailments(h,true)+body+'</div>',actions,sub,true)
 dialog.classList.add('talent39');escapeTo=back
 dialog.querySelector('.scroll40').scrollTop=0
}
function choices39(title,h,sub,intro,keys,onPick,actions,back,why=()=>null){
 const grid=keys.map(k=>{
  const reason=why(k)
  return '<button data-talent="'+k+'" '+(reason?'disabled':'')+'>'+skillInfo(h,k)+(reason?'<em>'+reason+'</em>':'')+'</button>'
 }).join('')
 talent(title,h,sub,'<p>'+intro+'</p><div class="grid39">'+grid+'</div>',actions,back)
 dialog.querySelectorAll('[data-talent]').forEach(b=>b.onclick=()=>onPick(b.dataset.talent))
}
function prepareParty(state,back){
 const next=()=>{
  const members=C.all(state)
  const h=members.find(v=>!v.skills?.length)
  if(h){
   const i=members.indexOf(h)
   const pick=k=>talent('Aprender '+skills[k][0]+'?',h,'ESCOLHA INICIAL','<div class="choice39">'+skillInfo(h,k)+'</div><p>A primeira carta é gratuita. O custo em queijos vale ao usar a habilidade.</p>',[['Aprender',()=>{if(A.learn(state,h,k))next()}],['Voltar',next]],next)
   return choices39('Escolha uma habilidade',h,'COMPANHIA · '+(i+1)+' DE '+members.length,'Escolha uma carta gratuita. Cada carta só pode pertencer a um herói.'+(h.t===1&&!state.meepsUnlocked?' Meeps exige vitória no capítulo III.':''),available(state,h),pick,[['Voltar',back]],back)
  }
  const v=members.find(h=>h.carry?.length)
  if(v){
   const keep=id=>{A.keep(state,v,id);next()}
   return talent('O que levar?',v,'CAMPANHA · UMA CARTA','<p>Além do equipamento inicial, leve uma carta de busca do capítulo anterior. Habilidades mantidas · '+skillNames(v)+'</p>',[...v.carry.map(id=>[deck[id][0],()=>keep(id)]),['Não levar carta',()=>keep(null)],['Voltar',back]],back)
  }
  if(state.chapter===7&&!state.mission)return chooseMission(state,back,next)
  seatParty(state,()=>{s=state;coverOpen=false;escapeTo=null;dialog.close();cue('loot');run()})
 }
 next()
}
function upgrade(h){
 const keys=available(s,h)
 const learn=k=>talent('Aprender '+skills[k][0]+'?',h,'SUBIR DE NÍVEL','<div class="choice39">'+skillInfo(h,k)+'</div><p>Gastar 6 dos seus '+h.cheese+' queijos? Você mantém as cartas anteriores.</p>',[['Gastar 6 queijos',()=>{
  if(A.learn(s,h,k)){record(s,name(h)+' aprendeu '+skills[k][0]+'.');cue('loot');update()}
  power()
 }],['Voltar',()=>upgrade(h)]],()=>upgrade(h))
 choices39('Subir de nível',h,'AÇÃO LIVRE · 6 QUEIJOS',keys.length?'Escolha mais uma carta para a campanha.':'Nenhuma carta livre para sua classe.',keys,learn,[['Voltar',power]],power)
}
function reason(h,k){
 const t=s.turn
 if(h.stun&&['Ataque','Busca','Ação'].includes(skills[k][3]))return 'Recupere-se primeiro'
 if(h.usedSkill)return 'Habilidade já usada neste turno'
 if(skills[k][3]==='Reação')return 'O jogo oferece no momento certo'
 if(h.cheese<Math.max(1,cost(h,k)))return 'Faltam queijos'
 if(['protect','inspire'].includes(k)&&(t.started||t.acted||t.moved&&!C.locked(s,h)||t.command))return 'Use no início do turno'
 if(k==='rush'&&!t.acted)return 'Faça uma ação primeiro'
 if(k==='order'&&(h.web||h.down||t.moved||C.locked(s,h)))return 'Movimento usado'
 if(['lead','cloak'].includes(k)&&t.command)return 'Aguarde seu turno'
 if(['Ataque','Busca','Ação'].includes(skills[k][3])&&t.acted)return 'Ação usada'
 if(k==='eye'&&(h.searched||C.locked(s,h)))return 'Busca indisponível'
 if(['aim','accurate','power'].includes(k)&&!equipment(h).ranged)return 'Equipe um arco'
 if(k==='thunder'&&!blunt(h))return 'Equipe uma maça ou martelo'
 if(k==='squeak'&&equipment(h).ranged)return 'Equipe uma arma corpo a corpo'
 if(k==='knife'&&!knives(h))return 'É preciso uma adaga'
 if(skills[k][3]==='Ataque'&&!foes(s).length)return 'Sem inimigos'
 return ''
}
function power(){
 const h=actor(),t=s.turn
 const actions=[]
 if((h.stun||h.web)&&!t.acted)actions.push(['Recuperar',recover40])
 if(canLevel(h))actions.push(['Subir de nível · 6 queijos',()=>upgrade(h)])
 if(!h.stun&&(book===6&&(s.horn||s.claw)||s.stash?.length||s.hook||s.fork!=null||s.grape))actions.push(['Itens do grupo',groupMenu])
 if(canInspire(h))actions.push(['Inspiração · +1 ação por 1 queijo',()=>{h.cheese--;t.inspired=true;t.acted=false;update()}])
 actions.push(['Voltar à mesa',leave])
 const advice=t.leveled?'Você já subiu de nível neste turno.':!available(s,h).length?'Todas as cartas disponíveis já têm dono.':'Evolução por 6 queijos'
 choices39('Habilidades',h,h.skills.length+(h.skills.length===1?' CARTA APRENDIDA':' CARTAS APRENDIDAS'),advice+' · Uma habilidade por turno.',h.skills,k=>activate(h,k),actions,leave,k=>reason(h,k))
}
function canLevel(h){return h?.cheese>=6&&s.turn&&!s.turn.leveled&&!s.turn.command&&available(s,h).length>0}
function canInspire(h){return s.inspired===s.round&&s.inspiredSide===s.side&&s.turn.acted&&!s.turn.inspired&&h.cheese>0&&!s.turn.command}
function ask(title,text,options,skip='Cancelar'){
 return new Promise(done=>{
  modal(title,'<p>'+text+'</p>',[...options.map(([label,val])=>[label,()=>done(val)]),[skip,()=>done(null)]],'HABILIDADES')
  escapeTo=()=>{dialog.close();done(null)}
 })
}
const weaponRef=h=>h.weapon<0?kits[h.t][0]:cards[h.weapon]?.ref
const blunt=h=>[4,28,46].includes(weaponRef(h))
const knives=h=>Number(h.t===4)+h.items.filter(i=>[5,19,57,58].includes(cards[i].ref)).length
const twoWeapons=h=>Number(h.t===0)+h.items.filter(i=>isWeapon(i)&&canUse(i,h.t)&&[2,19,30,57,58,62].includes(cards[i].ref)).length>=2
const reach=(h,f)=>IX.exposed(s,h,f)&&routes(s,h.p)[f.p].length<=(s.room===3&&!h.p?1:equipment(h).range)
const targetList=list=>list.map((f,i)=>[bug(f)+' · casa '+f.p+' · '+f.hp+' PV'+(list.length>1?' ('+(i+1)+')':''),f])
function pay(h,k,n){
 if(!A.spend(h,k,n))return false
 if(s.turn){delete s.turn.back;s.turn.started=true}
 record(s,name(h)+' · '+skills[k][0]);cue('magic');return true
}
async function reaction(h,k,msg){
 if(!usable(h,k))return false
 const ok=await asHero(h,()=>ask(skills[k][0],name(h)+' · '+msg,[['Usar · '+fee(h,k),true]],'Passar'))
 return ok&&pay(h,k)
}
async function activate(h,k){
 if(reason(h,k))return
 const t=s.turn,team=live(s),enemies=foes(s),same=team.filter(v=>v.p===h.p),title=skills[k][0]
 const choose=(list,msg=skills[k][4])=>ask(title,msg,list,'Voltar')
 const allies=vs=>vs.map(v=>[name(v)+' · '+v.hp+'/'+roster[v.t][6]+' PV',v])
 const no=(msg='Nenhum alvo válido agora.')=>modal(title,'<p>'+msg+'</p>',[['Voltar',power]])
 const free=k==='aid'
 if(k==='heal'||free){
  const hurt=team.filter(v=>v.hp<roster[v.t][6]-(v.poison||0)&&routes(s,h.p)[v.p].length<=(free?0:1))
  if(!hurt.length)return no('Nenhum herói ferido ao alcance.')
  const opts=allies(hurt).map(([label,v])=>[label,[v]])
  if(!free)hurt.forEach((u,i)=>hurt.slice(i+1).forEach(v=>opts.push([name(u)+' e '+name(v),[u,v]])))
  const chosen=await choose(opts)
  if(!chosen)return power()
  pay(h,k)
  for(const v of chosen)v.hp=Math.min(roster[v.t][6]-(v.poison||0),v.hp+(free||chosen.length>1?1:2))
  if(!free)t.acted=true
 }else if(k==='cure'){
  const afflicted=same.flatMap(Status.removable),picked=[]
  if(!afflicted.length)return no('Ninguém na sua casa está sob uma condição removível.')
  while(afflicted.length&&picked.length<Math.min(3,h.cheese)){
   const v=await choose([...afflicted.map(o=>[name(o.v)+" · "+o.kind,o]),...(picked.length?[['Curar agora',true]]:[])],'Escolha um herói afetado. Custo atual · '+picked.length)
   if(!v)return power()
   if(v===true)break
   picked.push(v);afflicted.splice(afflicted.indexOf(v),1)
  }
  pay(h,k,picked.length);picked.forEach(({v,key})=>Status.remove(v,key));t.acted=true
 }else if(k==='trap'){
  const groups=[...new Set(enemies.map(v=>v.kind).filter(kind=>kind!=='f'))]
  if(!groups.length)return no()
  const kind=await choose(groups.map(id=>[types[id][1],id]))
  if(!kind)return power()
  pay(h,k);t.acted=true
  enemies.filter(f=>f.kind===kind).forEach(f=>f.trapped=true)
 }else if(k==='order'||k==='lead'){
  const valid=team.filter(v=>v!==h&&(k==='order'||s.sequence.indexOf(v.t)<s.sequence.indexOf(h.t)))
  if(!valid.length)return no()
  const v=await choose(allies(valid))
  if(!v)return power()
  pay(h,k);dialog.close()
  if(k==='order'){
   t.moved=true
   s.order.unshift(v.t)
   session65?.control.begin(v.t)
   s.turn={command:t,moved:true,steps:0,acted:false}
   update();return
  }
  const a=s.sequence.indexOf(h.t),b=s.sequence.indexOf(v.t)
  s.sequence[a]=v.t;s.sequence[b]=h.t
  s.order.splice(1,0,v.t)
  return pass()
 }else if(k==='meeps'){
  if(!enemies.length)return no()
  const f=await choose(targetList(enemies))
  if(!f)return power()
  pay(h,k);f.meeps=true
 }else if(k==='eye'){
  pay(h,k);dialog.close();return search(true)
 }else if(skills[k][3]==='Ataque'){
  const targets=enemies.filter(f=>['bolt','chain','blast'].includes(k)||reach(h,f))
  let picked=[],price=cost(h,k)
  if(k==='thunder'){
   picked=enemies.filter(f=>f.p===h.p);price=picked.length
   if(!price)return no('É preciso um inimigo na sua casa.')
   if(price>h.cheese)return no('Você precisa de '+price+' queijos.')
   if(!await choose([['Atacar · '+price+' queijo(s)',true]]))return power()
  }else if(k==='blast'){
   const positions=[...new Set(enemies.map(f=>f.p))]
   const p=await choose(positions.map(i=>['Casa '+i+' · '+enemies.filter(v=>v.p===i).length+' inimigo(s) · '+team.filter(v=>v.p===i).length+' herói(s)',i]))
   if(p==null)return power()
   picked=[...enemies,...team].filter(v=>v.p===p)
  }else{
   if(!targets.length)return no()
   const max=k==='chain'?roster[h.t][4]:1
   while(targets.length&&picked.length<max){
    const f=await choose([...targetList(targets),...(picked.length?[['Atacar agora',true]]:[])])
    if(!f)return power()
    if(f===true)break
    picked.push(f);targets.splice(targets.indexOf(f),1)
   }
  }
  pay(h,k,price);dialog.close();t.acted=true;busy=true;draw()
  const attack={skill:k,reaction:true}
  for(const f of picked){
   if(f.t!=null){
    const defense=Array.from({length:equipment(f).def+A.effects(s,f).extra},die)
    const blocked=defense.filter(n=>dice[n].shield).length+(A.effects(s,f).double?defense.filter(n=>n===6).length:0)
    const hits=attack.shared.filter(n=>dice[n].bow).length+attack.shared.filter(n=>n===3).length
    f.cheese+=defense.filter(n=>dice[n].cheese).length
    const loss=Math.max(0,hits-blocked)
    await asHero(f,()=>toss({title:name(f),label:'Explosão mística',a:attack.shared,d:defense,result:loss?'−'+loss+' PV':'Bloqueio'}))
    if(loss)wound(f,loss)
   }else await battle(h,f,false,attack)
  }
  if(k==='knife')for(let i=1;i<knives(h)&&foes(s).some(f=>reach(h,f));i++){
   const f=await ask(title,'Escolha o próximo alvo.',targetList(foes(s).filter(f=>reach(h,f))))
   if(!f)break
   await battle(h,f,false,{reaction:true,skill:k})
  }
  if(await resolve())return
  if(!h.hp)return pass()
  busy=false
 }else{
  pay(h,k)
  if(k==='rush')t.acted=false
  if(k==='squeak')t.squeak=true
  if(k==='protect'||k==='fortify')h[k]=true
  if(k==='inspire'){s.inspired=s.round;s.inspiredSide=s.side}
  if(k==='cloak'){h.invisible=true;dialog.close();return pass()}
 }
 dialog.close();mode='walk';update();flash(title)
}
async function dodge(){
 const h=live(s).find(v=>!v.web&&!v.down&&usable(v,'dodge'))
 if(!h)return
 return asHero(h,()=>dodgeWith(h))
}
async function dodgeWith(h){
 const steps=walkPaths(s,h.p)
 const valid=Object.keys(steps).map(Number).filter(p=>steps[p].length&&steps[p].length<=2)
 if(!valid.length||!await ask('Esquiva',name(h)+' pode andar até duas casas.',[['Escolher destino · 1 queijo',true]],'Passar'))return
 const p=await new Promise(done=>pickSpace('Esquiva',i=>valid.includes(i),done,h.p,()=>{dialog.close();done(null)}))
 if(p==null)return
 pay(h,'dodge')
 for(const i of steps[p]){
  stepPiece(h,i)
  if(s.traps.includes(i)&&!(s.chapter===2&&s.room===10&&i===5)&&s.float==null&&!Array.from({length:roster[h.t][5]},die).some(n=>dice[n].star)){
   s.traps.splice(s.traps.indexOf(i),1);h.cheese++;Status.apply(s,h,'down');wound(h,1);break
  }
 }
 draw()
}
async function earlyShot(){
 const added=foes(s).filter(f=>f.fresh)
 added.forEach(f=>delete f.fresh)
 const h=live(s).find(v=>usable(v,'preempt')&&equipment(v).ranged)
 if(!added.length||!h)return
 const f=await asHero(h,()=>ask('Tiro preventivo',name(h)+' · 1 queijo por um disparo contra um reforço.',targetList(added),'Passar'))
 if(f&&pay(h,'preempt'))await battle(h,f,false,{reaction:true})
}
function advanceTime(reason){
 s.page++
 ;(s.timeEvents??=[]).push(reason)
 record(s,'Ampulheta · Página '+s.page+' de '+s.limit+' · '+reason)
}
function clockStrip(){
 return '<div class="pages14">'+Array.from({length:s.limit},(_,i)=>'<b class="'+(i+1===s.page?'here':i+1<s.page?'past':'')+'">'+(i+1)+'</b>').join('')+'</div>'
}
$('quest').onclick=()=>{
 if(busy)return
 modal('Objetivo do capítulo',clockStrip()+(book===7?atlasVII():'')+'<p>'+C.goals[book]+'</p><p>'+C.note(s)+'</p><p>Fim na página '+s.limit+'. As marcas douradas indicam onde explorar.</p>',[['Voltar',leave]],chapters[book].title)
}
function timeNotice(events){
 return new Promise(done=>{
  const last=s.page>=s.limit||!C.all(s).some(h=>h.hp),warning=s.page===s.limit-1
  const note=document.createElement('dialog')
  note.className='notice14';note.setAttribute('aria-label','A ampulheta avançou')
  note.innerHTML=badge('hour')+'<small>Página '+(s.page-events.length)+' → '+s.page+' de '+s.limit+'</small><h2>A ampulheta avançou</h2>'+clockStrip()+'<p>'+events.join(' ')+'</p><strong>'+(last?(live(s).length?'O tempo acabou.':'Todos os heróis foram capturados.'):warning?'Última chance! Mais um avanço encerra a fuga.':(book===11?'Fujam do castelo':book===5?'Parem a forja':book===4?'Libertem os vaga-lumes':book===2?'Libertem Lily':book===3?'Toquem o sino':'Cheguem à árvore')+' antes da página '+s.limit+'.')+'</strong><button>'+(last?'Ver desfecho':'Continuar')+'</button>'
  document.body.append(note)
  note.oncancel=e=>e.preventDefault()
  note.querySelector('button').onclick=()=>{note.close();note.remove();done()}
  note.showModal();cue('hour')
 })
}
async function crowAttack(v){
 const who=v.t==null?bug(v):name(v)
 $('tip').textContent='O corvo ataca · '+who
 await swoop($('field'),$('board').children[v.p],cue)
 const cat=s.chapter===6&&Fields.cat(s)
 if(cat&&!s.crowGone&&scene?.pounce)await scene.pounce(cat,v,()=>{},true)
 if(Fields.intercept(s,v)){
  cue('win');draw();save();await narrate()
  await fieldNotice('O mergulho do corvo','Brodie saltou antes que o bico atingisse '+who+'. Ninguém se feriu. O velho corvo aceita levar a mensagem. Agora limpem o Pátio. A Erva de gato pode afastar Brodie.')
  return false
 }
 feedback(v,v.t==null?'Capturado':'−1 PV','hurt')
 return true
}

function wound(h,n){
 h.hp=Math.max(0,h.hp-n)
 if(!h.hp){
  if(book===11&&s.room===15&&h.items.includes(XI.blade)){
   const recipients=live(s)
   if(recipients.length)XI.transfer(s,h,recipients[0])
   if(recipients.length>1)s.chooseBlade=true
  }
  const lost=h.items.filter(i=>!([9,11].includes(book)&&[17,23].includes(cards[i].ref))&&isWorn(h,i)&&canUse(i,h.t))
  h.items=h.items.filter(i=>!lost.includes(i));s.discard.push(...lost);h.weapon=-1
  if(lost.length)record(s,'Equipamento perdido · '+lost.map(i=>deck[i][0]).join(', '))
  Status.clear(h);A.expire(s,h)
  if(s.float===h.t)s.float=null;advanceTime(name(h)+([3,5].includes(h.t)?' foi capturada.':' foi capturado.'));h.cheese=0}
}
async function resolve(){
 let ended=settle()
 if(!ended)await narrate()
 if(!ended&&s.chooseBlade){
  delete s.chooseBlade
  const source=live(s).find(h=>h.items.includes(XI.blade))
  if(source){
   const target=await asHero(source,()=>ask('Lâmina da Tristeza','Quem continuará a luta?',live(s).map(h=>[name(h),h]),'Manter com '+name(source)))
   if(target&&source!==target){source.weapon=-1;XI.transfer(s,source,target)}
  }
 }
 if(!ended&&s.notice){const msg=s.notice;delete s.notice;await fieldNotice(book===11?'A queda de Vanestra':'A partida de Maggie',msg)}
 if(s.timeEvents?.length){
  const events=s.timeEvents.splice(0)
  draw()
  await timeNotice(events)
 }
 if(!ended&&!s.intro&&foes(s).some(f=>f.fresh)){
  await earlyShot();ended=settle()
 }
 if(ended)finish()
 return ended
}
function settle(){
 if(C.fall(s))return true
 while(s.wheel>=6){
  s.wheel-=6;advanceTime('A roda completou seis fatias.')
  if(s.page>=s.limit){s.over='loss';return true}
  const eventIndex=s.timeEvents.length-1
  if(book===11&&s.room!==15){
   cue('hit')
   if(!matchMedia('(prefers-reduced-motion: reduce)').matches)$('field').animate([{filter:'brightness(1)'},{filter:'sepia(.86) saturate(3) brightness(1.55)',offset:.32},{filter:'brightness(1)'}],{duration:720})
  }
  const msg=C.surge(s,wound);record(s,msg);s.timeEvents[eventIndex]+=' '+msg
  if(book>=10&&C.fall(s))return true
 }
 if(book===11&&s.away){
  for(const area of [s,s.away]){
   const partner=area===s?s.away:s
   if(!live(area).length&&!foes(area).length&&live(partner).length){
    for(const h of area.team){h.hp=roster[h.t][6];h.p=live(partner)[0].p;partner.team.push(h)}
    area.team=[]
   }
  }
 }
 if(!foes(s).length&&live(s).length)for(const h of s.team)if(!h.hp){

  h.hp=roster[h.t][6];h.p=live(s).find(v=>v!==h).p;record(s,name(h)+' voltou ao grupo.')
 }
 return false
}
function asHero(h,fn){
 return session65&&h?.t!=null?session65.control.decide(h.t,fn):fn()
}
function battle(h,f,against,opt={}){
 return asHero(h,()=>resolveBattle(h,f,against,opt))
}
async function resolveBattle(h,f,against,opt){
 if(against&&await reaction(h,'resolve','Somar dois dados antes da defesa?'))opt.resolve=true
 follow(against?f:h,260,false,against?h:f)
 const pool=combatPool(s,h,against,f,opt)
 const incoming=against?(opt.captainAttack??Array.from({length:pool.attack},die)):null
 const hits=incoming?.filter(n=>dice[n][opt.silk?'bow':'sword']).length
 const title=against?bug(f)+' × '+name(h):name(h)+' × '+bug(f)
 const prompt=against?(hits?hits+(hits===1?' acerto':' acertos')+' · Cada escudo bloqueia 1.':'O ataque errou. Ainda dá para ganhar queijo.'):pool.bow?'Cada arco vale um acerto.':'Cada espada vale um acerto.'+(h.weapon===0?' Com estrela, vale dois.':'')
 let r,result
 const outcome=await toss({cancellable:!against&&!opt.reaction,label:against?'Sua defesa':'Seu ataque',title,first:true,enemy:against,
  a:incoming||Array(pool.attack).fill(1),d:Array(pool.defense).fill(1),
  custom:{battle:true,prompt,caption:against?'ATAQUE INIMIGO':pool.bow?'ATAQUE · ARCO':'ATAQUE · ESPADA',def:against?'SUA DEFESA':'DEFESA INIMIGA',ember:{good:n=>dice[n].sword}},
  roll:()=>{
   if(!against&&!opt.reaction){delete s.turn.back;s.turn.acted=true}
   faceAttack(map(s),s,against?f:h,against?h:f)
   r=rollCombat(s,h,against,opt.shared||incoming,f,opt)
   if(['thunder','chain','blast'].includes(opt.skill))opt.shared=r.a
   result=r.damage?(against?name(h):bug(f))+' −'+r.damage+' PV':'Sem dano'
   return {...r,result,custom:{hits:r.hits,blocks:r.blocks,cheese:r.a.concat(r.d).filter(v=>v===1).length,azure:{good:n=>dice[n].shield},ember:{good:n=>dice[n][r.bow?'bow':'sword']}}}
  }
 })
 if(outcome==='cancelled')return false
 if(!against||f.kind!=='f')cue(r.bow?'arrow':'swing')
 let src=against?f:h,dst=against?h:f
 const impact=()=>{
  feedback(dst,r.damage?'−'+r.damage+' PV':'Bloqueio',r.damage?'hurt':'safe')
  cue(r.damage?'hit':'block');record(s,title+' · '+result)
 }
 session65?.effect('strike',src,dst,r.bow,r.damage)
 if(src.kind==='f'&&scene?.pounce){
  await scene.pounce(src,dst,impact)
 }else{
  let landed=false
  const onHit=()=>{if(!landed){landed=true;impact()}}
  await scene?.strike?.(src,dst,r.bow,r.damage,onHit)
  if(!landed){await wait(mix.fast?110:211);onHit()}
 }

 if(against){
  if(r.damage){
   if(kind(s,f)==='g'&&h.cheese){h.cheese--;s.wheel++;record(s,'A barata roubou um queijo.')}
   const effect=Status.hit(s,h,f.vanestra?'s':kind(s,f),r.damage)
   wound(h,r.damage)
   if(effect){const msg=name(h)+' · '+Status.effects[effect][0];record(s,msg);flash(msg)}
  }
  return
 }
 if(f.final){
  if(r.hits&&h.weapon===XI.blade&&!pool.bow){
   const spaces=XI.push(s,h,f)
   if(!spaces.length){r.damage++;record(s,'Vanestra encurralada · ferimento extra.')}
   else{
    const dest=await new Promise(done=>pickSpace('Empurrar Vanestra',p=>spaces.includes(p),done,f.p,()=>{dialog.close();done(null)}))
    if(dest!=null)stepPiece(f,dest)
   }
  }
  if(r.damage){
   const a=f.stacks
   const lane=a.fang.length===a.silk.length&&a.fang.length?await ask('Vanestra',XI.status(f),[['Ferir Presas','fang'],['Ferir Teia','silk']],'Primeira disponível'):null
   XI.damage(s,f,r.damage,lane)
  }
  return
 }
 if(!r.damage)return
 f.hp=Math.max(0,f.hp-r.damage)
 if(f.hp)return
 if(!against&&!opt.reaction&&!pool.bow&&[59,30,17,19,57,58,62].includes(weaponRef(h))&&usable(h,'slash')){
  const targets=foes(s).filter(v=>reach(h,v))
  if(targets.length){
   const v=await ask('Golpe de retorno','Mais um ataque por 1 queijo.',targetList(targets),'Passar')
   if(v&&pay(h,'slash'))await battle(h,v,false,{reaction:true})
  }
 }
 if(h.t===4){h.cheese++;if(['r','e'].includes(kind(s,f))&&s.wheel)s.wheel--}
 if(s.room===2&&!s.maggie&&(s.chapter===1?['g','b']:s.chapter===3?['r','e']:[]).includes(kind(s,f))){
  const n=die(),ok=!!dice[n].star
  await toss({title:'Maggie',label:'Chamar atenção',a:[n],result:ok?'Maggie ouviu!':'O inimigo volta à bancada',custom:{caption:'UMA ESTRELA',jade:{good:n=>dice[n].star}}})
  if(ok){s.maggie=true;s.limit++;record(s,'Maggie se tornou aliada. Limite ampliado.');cue('win');flash('Maggie ajudou o grupo! +1 página.')}
  else{
   const free=[0,1,2].find(p=>occupancy(s,p)<4)
   if(free!=null){f.hp=1;f.p=free}
   Status.apply(s,h,'down');flash('O esfregão de Maggie derrubou '+name(h)+'.')}
 }
}
async function tap(p,b){
 let h=actor(),v=foes(s).find(v=>v.p===p)
 if(b.classList.contains('target')){
  busy=true;mode='walk';draw()
  if(await battle(h,v,false)===false){
   busy=false;draw();follow(h,240,true);return
  }
 }else if(b.classList.contains('available')){
  busy=true;s.turn.moved=true
  const path=walkPaths(s,h.p)[p]
  if(water(s,h.p)&&!water(s,p)&&s.float==null&&!linked(s,h.p,p)){
   delete s.turn.back
   const rolls=Array.from({length:1+live(s).filter(u=>u.p===p).length},die)
   const ok=rolls.some(n=>dice[n].star)
   await toss({title:name(h),label:'Sair da água',a:rolls,result:ok?'Na margem':'Continua na água',custom:{caption:'UMA ESTRELA PARA SUBIR',jade:{good:n=>dice[n].star}}})
   if(!ok){busy=false;update();return}
  }else {s.turn.back=h.p;s.turn.backFacing=h.facing}
  cue('steps',path.length)
  for(const i of path){
   stepPiece(h,i);draw(path.length>1?"Run":"Walk")
   follow(h,scene?.pace?.(path.length)??160)
   await wait(scene?.pace?.(path.length)??160)
   if(!(s.chapter===2&&s.room===10&&i===5)&&s.traps.includes(i)&&h.t!==5&&s.float==null){
    delete s.turn.back
    const a=Array.from({length:h.t===2?Math.max(roster[h.t][4],roster[h.t][5]):roster[h.t][5]},die)
    const safe=a.some(n=>dice[n].star)
    await toss({title:name(h),label:'Ratoeira',a,result:safe?'Escapou':'Disparou',custom:{caption:'UMA ESTRELA PARA ESCAPAR',jade:{good:n=>dice[n].star}}})
    if(safe)continue
    await scene?.snap?.(i);cue('clack')
    s.traps=s.traps.filter(j=>j!==i);h.cheese++;Status.apply(s,h,'down')
    wound(h,1);record(s,'Ratoeira · '+name(h)+' ganhou 1 queijo e sofreu 1 ferimento.')
    if(!await resolve())return pass()
    return
   }
  }
  await dodge()
 }else if(v&&occupancy(s,p)>=4)return flash(footprint(v.kind)===4?bug(v)+' ocupa a casa inteira. Ataque de uma casa vizinha.':'Casa cheia.')
 else if(v)return flash(bug(v)+' · '+(s.turn.acted?'Ação já usada.':'Aproxime-se para atacar.'))
 else if(live(s).some(t=>t.p===p))return inspect(live(s).find(t=>t.p===p))
 else return flash(moveGoal(p)&&!foes(s).length?objective():'Escolha uma casa marcada ou um alvo vermelho.')

 const captured=!h.hp
 if(await resolve())return
 if(captured)return pass()
 busy=false;update()
}
async function captainBattle(a,b){
 faceAttack(map(s),s,a,b)
 const r=IX.strike(s,a,b)
 await toss({label:'Batalha',title:bug(a)+' × '+bug(b),a:r.a,d:r.d,result:r.damage?'−'+r.damage+' PV':'Bloqueio',custom:{battle:true,caption:'ATAQUE',def:'DEFESA',hits:r.hits,blocks:r.blocks,ember:{good:i=>dice[i].sword},azure:{good:i=>dice[i].shield}}})
 record(s,bug(a)+' atacou '+bug(b)+' · −'+r.damage+' PV')
 draw()
 return r.again
}
async function captainTurn(){
 const v=IX.captain(s)
 if(!v?.hp)return pass()
 await follow(v,260,true)
 if(s.pistol&&!IX.targets(s,v).length){delete s.captainRoll;delete s.captainMoved;delete s.pistol;return pass()}
 if(!s.captainRoll){
  s.captainRoll=die();save()
  await toss({title:'Capitão Vurst',label:v.ally?'Aliado dos ratos':'Aliado dos lacaios',a:[s.captainRoll],move:true,result:dice[s.captainRoll].steps+' passos'})
 }
 const steps=dice[s.captainRoll].steps
 const end=()=>{delete s.sprintFace;delete s.captainRoll;delete s.captainMoved;delete s.pistol;return pass()}
 const act=async target=>{
  dialog.close()
  let again
  if(v.ally)again=await captainBattle(v,target)
  else{
   const rolls=Array.from({length:types.v[3]},die)
   await battle(target,v,true,{captainAttack:rolls})
   again=rolls.some(i=>dice[i].cheese)
  }
  if(await resolve())return
  if(!again||!IX.targets(s,v).length)return end()
  s.pistol=true;s.captainMoved=true;save();menu()
 }
 const move=(n,done)=>{
  const paths=IX.moves(s,v,n)
  pickSpace('Vurst · até '+n+' passos',p=>!!paths[p],async p=>{
   for(const j of paths[p]){stepPiece(v,j);draw();await wait(140)}
   s.captainMoved=true;delete v.down;save();done()
  },v.p,menu)
 }
 const menu=()=>{
  const targets=IX.targets(s,v),actions=[]
  if(!s.captainMoved&&!s.pistol){
   if(!v.down){
    const options=IX.moves(s,v,steps)
    if(Object.keys(options).length>1)actions.push(['Mover · '+steps+' passos',()=>move(steps,menu)])
   }
   else actions.push(['Levantar',()=>{delete v.down;s.captainMoved=true;save();menu()}])
  }
  if(!v.down)targets.forEach(u=>actions.push(['Atacar '+(v.ally?bug(u):name(u))+' · '+u.hp+' PV',()=>act(u)]))
  if(v.ally&&!s.pistol){
   if(v.down||v.trapped)actions.push(['Recuperar-se',()=>{delete v.down;delete v.trapped;dialog.close();end()}])
   else actions.push(['Correr',async()=>{
    if(!s.sprintFace){s.sprintFace=die();save()}
    const n=dice[s.sprintFace].steps
    await toss({title:'Vurst',label:'Correr',move:true,a:[s.sprintFace],result:n+' passos'})
    move(n,end)
   }])
  }
  if(v.ally||!targets.length||v.down)actions.push(['Encerrar turno',()=>{dialog.close();end()}])
  const side=v.ally?'Aliado dos ratos':'Aliado dos lacaios'
  modal(s.pistol?'Pistoleiro · ataque extra':'Capitão Vurst','<p>'+side+' · '+v.hp+' PV</p><p>'+(v.ally?'Escolha uma ação. Vurst ignora a correnteza.':'Aproxime-se dos ratos e ataque sempre que possível.')+'</p>',actions,'TURNO DO CAPITÃO')
  escapeTo=()=>flash('Conclua o turno de Vurst.')
 }
 menu()
}

async function enemies(){
 const slowed=s.slow;s.slow=false
 const used=new Set()
 const dist=f=>Math.min(...live(s).map(h=>routes(s,f.p)[h.p].length))
 const lane=s.order[0]
 for(const f of foes(s).filter(f=>!f.captain&&(XI.lane(lane)?f.final:!f.final)).sort((a,b)=>dist(a)-dist(b))){
  if(!live(s).length){
   if(book!==11)break
   if(XI.pursue(s,f))record(s,'Um lacaio seguiu pela corrente.')
   continue
  }
  if(!f.hp)continue
  if(f.final&&lane==='silk'){
   XI.retreat(s,f,dice[die()].steps);draw()
   const target=priority(s,f)[0]
   if(target){await battle(target,f,true,{silk:true});if(await resolve())return}
   continue
  }
  if(f.trapped){
   delete f.trapped
   const n=die(),stopped=dice[n].star
   await toss({title:bug(f),label:'Armadilha',a:[n],result:stopped?'Perdeu a vez':'Escapou'})
   if(stopped)continue
  }
  const fallen=f.down;delete f.down
  const roach=['b','g'].includes(kind(s,f))
  if(s.grape&&['r','e'].includes(kind(s,f))&&f.p===s.grape.p&&!live(s).some(h=>h.p===f.p)){
   const mice=live(s).sort((a,b)=>s.sequence.indexOf(a.t)-s.sequence.indexOf(b.t))
   const size=h=>mice.filter(v=>v.p===h.p).length
   mice.sort((a,b)=>size(b)-size(a))
   grapeHit(s.grape.id,mice[0].p,f);draw();if(await resolve())return
   continue
  }
  if(!s.grape&&s.room===2&&f.p<3&&s.counter>0&&['g','b'].includes(kind(s,f))&&!live(s).some(v=>v.p<3)){
   if(dice[die()].cheese){s.counter--;s.wheel++;record(s,'Barata comeu um queijo. Restam '+s.counter+' na bancada.')}
   continue
  }
  await follow(f,mix.fast?180:350,true)
  const v=book===9&&IX.captain(s)
  if(v?.ally&&v.hp&&(f.vanestra||routes(s,f.p)[v.p].length<=dist(f))){
   const path=approach(s,f,v.p)||[]
   for(const p of path.slice(0,fallen?0:dice[die()].steps)){
    if(routes(s,f.p)[v.p].length<=1||occupancy(s,p)+footprint(f.kind)>4)break
    stepPiece(f,p);draw();await wait(145)
   }
   if(routes(s,f.p)[v.p].length<=1&&IX.exposed(s,f,v)){
    await captainBattle(f,v)
    if(await resolve())return
   }
   continue
  }
  const options=priority(s,f)
  let h=options[0]
  if(!h)continue
  let n=fallen?0:dice[die()].steps
  if(Fields.dives(s,f,n)){
   if(await crowAttack(f))f.hp--
   if(!f.hp){record(s,'O corvo levou um inimigo.');flash('O corvo atacou a patrulha!');draw();await wait(550);continue}
  }
  const bait=roach&&s.grape
  let route=bait?approach(s,f,bait.p):approach(s,f,h.p)
  if(!route){
   h=options.find(v=>approach(s,f,v.p))
   if(!h)continue
   route=approach(s,f,h.p)
  }
  const steps=route.slice(0,fallen?0:Math.max(0,n-Number(!!slowed)))
  const gait=!['r','e','w','b','g','c'].includes(kind(s,f))?null:{unit:f,clip:steps.length>1?'Run':'Walk'}
  const before=f.p
  for(const p of steps){
   if(live(s).some(v=>!v.invisible&&v.p===f.p)||occupancy(s,p)+footprint(f.kind)>4)break
   stepPiece(f,p);draw(gait)
   const duration=gait?(scene?.pace?.(steps.length)??175):175
   follow(f,duration)
   await wait(duration)
   const counter=live(s).find(v=>v.p===p&&usable(v,'feint')&&twoWeapons(v))
   if(counter&&await reaction(counter,'feint','Atacar '+bug(f)+' ao entrar na sua casa?')){
    await battle(counter,f,false,{reaction:true})
    if(await resolve())return
    if(!f.hp)break
   }
  }
  if(!f.hp)continue
  if(f.p!==before){await dodge();if(await resolve())return}
  if(bait&&f.p===bait.p)continue
  h=priority(s,f,used).find(v=>IX.exposed(s,f,v)&&routes(s,f.p)[v.p].length<=1)
  if(h){
   await battle(h,f,true);used.add(h);draw();if(await resolve())return
  }
 }
 if(s.grape){
  const eaters=foes(s).filter(f=>f.p===s.grape.p&&['b','g'].includes(kind(s,f)))
  if(eaters.length){
   for(const f of eaters)f.hp=0
   s.deck=shuffle([...s.deck,s.grape.id]);delete s.grape
   record(s,'A uva retirou '+eaters.length+' barata(s).')
  }
 }
 if(!await resolve())pass()
}
async function pass(horn=false){
 session65?.control.end()
 if(s.turn?.command){
  s.order.shift();s.turn=s.turn.command;session65?.control.begin(s.order[0]);busy=false;mode='walk';update();return
 }
 for(const v of C.all(s))delete v.usedSkill
 const u=actor()
 if(u?.hp&&water(s,u.p)&&s.float==null){
  const next=downstream(s,u.p)
  if(book===11&&next<0){
   C.drift(s,u)
   if(s.over){s.turn=null;return finish()}
   flash(name(u)+(next===-1?' escapou!':' chegou ao Esgoto.'))
  }else if(next<0){wound(u,u.hp);flash('A correnteza levou '+name(u)+'.')}
  else if(next!==u.p){u.p=next;record(s,'A correnteza arrastou '+name(u)+'.')}
 }
 if(book===9&&IX.escape(s,u)){
  if(s.over)return finish()
  flash(name(u)+' escapou. Falta um rato!')
 }
 if(horn!==true&&u&&!foes(s).length&&(!s.away||!foes(s.away).length))s.wheel++
 busy=true;mode='walk';s.order.shift();s.turn=null
 if(await resolve())return
 advanceOrder();run()
}
function advanceOrder(){
 s.order=s.order.filter(i=>C.hasTurn(s,i))
 if(!s.order.length){
  s.round++
  
  s.order=s.sequence.filter(i=>C.hasTurn(s,i))
 }
 C.alignTurn(s)
}
const specialName=ref=>book===8&&ref===50?'Barbante Azul':({mission:'Monte de missão',scroll:'Pergaminho à escolha',brush:'Escova de Vanestra',elixir:'Elixir de Whiskerfroth'})[ref]||catalogue[ref]
function claim(h,ref){
 if(ref==='mission'&&Tome.eligible(s)){
  s.deck.unshift(s.mission.shift())
  return foundCard(h)
 }
 if(ref==='scroll'){
  const ids=(book===6||book===10?s.deck.concat(s.discard):s.deck).filter(i=>[9,10,18,37,41,45,56].includes(cards[i].ref))
  if(!ids.length)return foundCard(h)
  return modal('Pergaminho','<p>Escolha um pergaminho de uso único.</p>',[...new Set(ids.map(i=>cards[i].ref))].map(k=>[catalogue[k],()=>{s.specials.scroll=true;claim(h,k)}]))
 }
 const id=C.prize(s,h,ref)
 if(book===8&&ref===17){
  drawCard(s,h,id);delete s.permit;record(s,'Lâmina da Tristeza · +3 queijos');cue('loot');update()
  return modal('Lâmina da Tristeza',gear(17)+'<p>Três queijos entram na roda.'+(s.bladeWave?' Uma aranha e três guerreiros chegam à cama do rei.':'')+'</p>',[['Continuar',async()=>{dialog.close();busy=true;if(!await resolve()){busy=false;update()}}]])
 }
 if(id!=null){foundCard(h,id);return}
 record(s,specialName(ref));update()
 modal(specialName(ref),'<p>'+(book===8?'O elixir fica com '+name(h)+'. Reúnam o grupo na cama do rei.':ref==='brush'?'A escova vai para a reserva. O prazo aumentou uma página.':'Um ferimento curado.')+'</p>',[['Continuar',leave]])
}
function exitOptions(){
 const labels={...XI.labels,...X.labels,...IX.labels,...VIII.labels,release:'Libertar Lily',win:'Concluir capítulo',split:'Dividir os trios',bell:'Tocar campainha',grape:'Pegar a uva'}
 const options=C.choices(s,actor()).map(dest=>[book===7?Tome.label(s,dest):labels[dest]||'Ir para '+maps[dest].name,()=>advance(dest)])
 modal('O que fazer agora?','<p>'+C.note(s)+'</p>',[...options,['Continuar nesta sala',leave],['Encerrar turno aqui',pass]],map(s).name)
}
async function advance(dest){
 const h=actor()
 if(!C.choices(s,h).includes(dest))return
 if(book===11){
  if(dest==='rescueKing'){
   XI.rescue(s,h);mode='walk';update();await narrate()
   await fieldNotice('Andon está salvo','A escova se desfaz. Maginos transforma o rei em um pequeno rato branco. Nez o acolhe nos braços. O limite avança duas páginas.')
   return
  }
  const gate=XI.gates(s).find(([p,n])=>p===h.p&&n===dest)
  if(!gate)return
  C.visit(s,dest,gate[2]);zoom=1;fit();cue('loot');return run()
 }
 if(book===10){
  if(typeof dest==='number'){
   const gate=X.gates(s).find(([p,n])=>p===h.p&&n===dest)
   if(!gate)return
   C.visit(s,dest,gate[2]);zoom=1;fit();cue('loot');return run()
  }
  if(!X.act(s,h,dest,C.spawn,C.syncEnemies))return
  busy=true;mode='walk';save();draw()
  const planted=dest==='plant'
  cue(planted?'clack':'hit')
  if(!planted&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
   $('field').animate([{filter:'brightness(1)'},{filter:'brightness(1.8) sepia(.68)',offset:.16},{filter:'brightness(1)'}],{duration:570})
  }
  if(!planted)await narrate()
  await fieldNotice(planted?'A bomba está pronta':'A roda parou',planted?'A carga está presa à engrenagem. Qualquer rato pode usar uma ação para detoná-la.':'Um grito ecoa pelo castelo. Seis guerreiros invadem a Forja. Eliminem os lacaios antes que a ampulheta alcance a página 7.')
  if(!await resolve()){busy=false;update()}
  return
 }
 if(book===9){
  dialog.close()
  if(dest==='rescue'){IX.rescue(s);update();await narrate();return fieldNotice('Maggie leva o rei','Andon segue no bolso do avental. O limite avança para a página '+s.limit+'.')}
  if(dest==='wind'){
   busy=true
   const rolls=Array.from({length:roster[h.t][4]},die),midnight=IX.wind(s,rolls)
   save();draw()
   await toss({label:'Acertar o relógio',title:name(h),a:rolls,move:true,result:midnight?'Meia-noite!':'Ponteiros · '+(s.hands.join(' e ')||'nenhum')})
   if(midnight)await narrate()
   if(midnight)await fieldNotice('Doze badaladas','Vanestra assume a forma de aranha. Vurst chama sua atenção enquanto os ratos fogem. Encerre cada turno de fuga no canto inferior esquerdo.')
   busy=false;return update()
  }
  C.visit(s,dest,IX.gates(s).find(([p,n])=>p===h.p&&n===dest)[2]);zoom=1;fit();cue('loot');return run()
 }
 if(book===8){
  if(dest==='pipe')s.flew=true
  VIII.travel(s,h,dest,C.visit)
  if(dest==='heal'||dest==='saveKing'){
   update();await narrate()
   return modal(dest==='heal'?'Andon desperta':'O rei está a salvo','<p>'+(dest==='heal'?'O elixir fez efeito. Andon indica o baú ao pé da cama. A lâmina está lá.':'Maginos usa um fio da escova. Agora do tamanho de um rato, Andon pode fugir pelos túneis. Conquista Rei obtida.')+'</p>',[['Continuar',leave]])
  }
  zoom=1;fit();cue('loot');return run()
 }
 if(book===7){
  const step=Tome.explore(s,h.p,dest)
  if(step.blocked){
   delete s.turn.back;s.turn.acted=true;s.failedExit=true;busy=true;save();draw()
   await fieldNotice('Portas desencontradas',atlasVII()+'<b>'+maps[step.n].name+'</b> ficou no mapa, mas não há passagem deste lado. O turno termina aqui.')
   delete s.failedExit;return pass()
  }
  C.visit(s,step.n,step.entry);zoom=1;fit();cue('loot');return run()
 }
 if(dest==='win'){s.over='win';return finish()}
 if(dest==='split'){
  const pairs=[]
  for(const i of [1,3,4,5])for(const j of [1,3,4,5])if(i<j)pairs.push([roster[i][0]+' e '+roster[j][0],()=>{C.split(s,[i,j]);run()}])
  return modal('Quem segue Nez?','<p>Collin parte com os dois restantes. Os trios compartilham a iniciativa.</p>',[...pairs,['Voltar',leave]])
 }
 if(typeof dest==='number'){
  C.visit(s,dest);zoom=1;fit();cue('loot')
  s.pendingTransfer=!!s.away
  return run()
 }
 s.turn.acted=true;delete s.turn.back
 if(dest==='release'){C.freeLily(s);await narrate()}
 if(dest==='grape'){s.tableGrape=false;const id=cardId(47);if(s.deck.includes(id)){s.deck.splice(s.deck.indexOf(id),1);s.stash.push(id)}}
 if(dest==='bell'){
  h.cheese--;busy=true
  const d=die(),hit=dice[d].star
  await toss({title:'Campainha',label:'Garfo de Jantar',a:[d],result:hit?'Brodie chegou':'Errou',custom:{caption:'UMA ESTRELA',jade:{good:i=>dice[i].star}}})
  if(hit){const [cat]=C.spawn(s,'1f');if(cat)cat.p=map(s).enemies.filter(p=>occupancy(s,p)===0||cat.p===p).sort((a,b)=>Math.min(...live(s).map(u=>routes(s,b)[u.p].length))-Math.min(...live(s).map(u=>routes(s,a)[u.p].length)))[0]??cat.p;C.syncEnemies(s)}
 }
 busy=false;if(!await resolve())update()
}
function wagerMenu(h){
 const bet=n=>{
  const values=Array.from({length:4},die),max=roster[h.t][4],again=new Set()
  const show=()=>modal('Jogo de dados','<p>Conte estrelas. Escolha até '+max+' dados para rolar de novo uma vez.</p>',[
   ['Resolver aposta',async()=>{
    for(const i of again)values[i]=die()
    const rats=Array.from({length:5},die)
    const won=C.wager(s,h,n,values,rats)
    await toss({title:name(h)+' × Ratazana',label:'Aposta',a:values,d:rats,result:won?'Vitória · +'+(n||1)+' queijo':n?'Perdeu '+n+' queijo':'Disfarce revelado',custom:{caption:'SUAS ESTRELAS',def:'ESTRELAS DA RATAZANA',ember:{good:v=>dice[v].star},azure:{good:v=>dice[v].star}}})
    if(!await resolve())pass()
   }],...values.map((v,i)=>[(again.has(i)?'✓ ':'')+(i+1)+' · '+(dice[v].star?'Estrela':'Sem estrela'),()=>{if(again.has(i))again.delete(i);else if(again.size<max)again.add(i);show()}])])
  show()
 }
 modal('Aposta de '+name(h),'<p>'+foes(s).length+' ratazanas à mesa. Empates favorecem a casa. Se perder sem apostar, começa o combate.</p>',Array.from({length:1+Math.min(3,h.cheese)},(_,n)=>['Apostar '+n,()=>bet(n)]))
}

async function finish(){
 busy=true;update();await narrate();busy=false;const win=s.over==='win';cue(win?'win':'loss')
 const ends=['','Os ratos chegaram à árvore de Barksburg.','Lily está livre e o caminho de volta está seguro.','Meeps voltou para Maginos. As informações revelam os planos de Vanestra.','Os lacaios foram derrotados na Forja.','Brodie foi derrotado. A Garra de Brodie entra na reserva.','O Pátio está livre. O velho corvo parte com a mensagem para Nextor. Do alto da árvore, os heróis avistam um exército diante do castelo.','O tomo está a salvo. Maginos descobriu quando a rainha será obrigada a mostrar sua verdadeira forma.',s?.kingRescued?'Andon escapou com o grupo. A Lâmina da Tristeza está segura.':'Andon está curado. Os aposentos estão livres e a lâmina está com o grupo.','Os dois ratos escaparam com o Anel da Lembrança. Vurst ficou para enfrentar Vanestra. Seus equipamentos e queijos foram preservados.','A engrenagem está em ruínas e a Forja está livre. Nez ouve um grito de fúria. Vanestra está a caminho.','Os seis atravessam o fosso e voltam a Barksburg. O castelo arde, mas o velho carvalho permanece de pé. Mais tarde, Collin sobe à muralha. Um a um, os amigos se juntam a ele. Sob a lua, olham para além da cidade. Ainda há muito a fazer.']
 modal(win&&book===11?'Epílogo · Tristeza e Lembrança':win?'Capítulo concluído':'Fim da aventura',place(s.room)+'<p>'+(win?ends[book]:book===2&&C.all(s).some(h=>h.t===5&&!h.hp)?'Lily foi capturada.':s.page>=s.limit?'A ampulheta atingiu o limite.':'O grupo foi capturado.')+'</p>',[...(win&&book<11?[['Próximo capítulo',()=>openBook(book+1)]]:[]),['Jogar novamente',()=>select()],['Início',home]],chapters[book].title)

}
function checkWeb(h,steps){
 if(s.chapter===5&&s.room===8&&foes(s).length&&steps===1&&Status.apply(s,h,'web'))record(s,name(h)+' ficou preso na teia.')
 return !!h.web
}
function fieldNotice(title,body){
 return new Promise(done=>{
  const close=()=>{dialog.close();done()}
  modal(title,'<p>'+body+'</p>',[['Continuar',close]],chapters[book].title)
  escapeTo=close
 })
}
async function soundHorn(){
 const shots=Fields.volley(s)
 const cheese=shots.reduce((v,r)=>v+r.d.filter(n=>dice[n].cheese).length,0)
 const fallen=shots.filter(r=>!r.f.hp).length
 cue('magic')
 for(const r of shots){
  record(s,bug(r.f)+' · '+r.hits+' acertos · '+r.blocks+' bloqueios · −'+r.wounds+' PV')
  feedback(r.f,r.wounds?'−'+r.wounds:'Bloqueio',r.wounds?'hurt':'safe')
  await wait(mix.fast?50:150)
 }
 draw()
 await fieldNotice('Barksburg responde','Uma chuva de bolotas atinge o Pátio. Cada inimigo recebeu um ataque de três dados à distância.<br><br><b>'+shots.length+' ataques · '+fallen+' derrotados</b><br>Roda de queijo +'+(3+cheese)+' (3 do berrante e '+cheese+' das defesas).')
 if(!await resolve())return pass(true)
}
async function run(){
 session65?.control.end()
 busy=true;mode='walk';save();draw()
 if(s.over||(book===8||book>=10)&&C.fall(s))return finish()
 await narrate()
 if(book===7&&s.failedExit){delete s.failedExit;return pass()}
 if(book===7&&s.tome&&!s.readTome)return readTome()
 if(s.wheel>=6&&await resolve())return
 if(s.pendingTransfer){
  const enter=()=>{delete s.pendingTransfer;s.intro=false;s.encounter.pending=false;advanceOrder();run()}
  return modal(map(s).name,place(s.room)+'<p>'+C.note(s)+'</p><p>'+describeRow(s.encounter.row)+'</p>',[['Continuar',enter]],chapters[book].title)
 }
 if(s.intro){
  const info=s.vision&&s.room===10?'<p>Visão · '+s.vision+' · +1 página</p>':''
  return modal(map(s).name,place(s.room)+'<p>'+C.note(s)+'</p>'+info+'<p class="lesson14">'+C.goals[book]+'</p>',[['Entrar',()=>{s.intro=false;run()}],['Início',home]],chapters[book].title)

 }
 if(s.encounter.pending)return encounterView(true)
 if(book===9&&[2,6].includes(s.room)&&!s.maggieLeft&&!foes(s).length&&await resolve())return
 if((book===9||book===11)&&!C.hasTurn(s,s.order[0])){advanceOrder();save()}
 if(foes(s).some(f=>f.fresh)){await earlyShot();if(await resolve())return;save()}
 if(s.order[0]==='vurst')return captainTurn()
 if(typeof s.order[0]==='string'){if(!foes(s).length)return pass();await wait(260);return enemies()}
 let h=actor()
 session65?.control.begin(h.t)
 if(!s.turn)A.expire(s,h)
 if(!s.turn&&s.chapter===6&&s.room===3&&s.horn&&foes(s).length){
  const yes=await ask('Berrante de Garra de Gato',name(h)+' pode gastar este turno para atacar cada inimigo com três dados à distância. Uso único. A roda recebe três queijos mais os das defesas.',[['Tocar o berrante',true]],'Jogar turno normal')
  if(yes)return soundHorn()
 }
 if(s.wager&&!h.stun)return wagerMenu(h)
 if(C.locked(s,h)&&!s.turn)s.turn={steps:0,moved:true,acted:false}
 await follow(h,mix.fast?220:440,true)
 if(!s.turn){
  if(s.float===h.t)s.float=null
  let face=die(),roll=dice[face].steps,steps=roster[h.t][5]+roll
  checkWeb(h,roll)
  let crow=Fields.dives(s,h,roll)
  await toss({title:name(h),label:'Movimento',move:true,first:s.round===1&&s.room===0&&!s.team.some(v=>v.rolled),a:[face],result:crow?(book===6&&Fields.cat(s)?'Brodie intercepta!':'Corvo · −1 PV'):h.web?'Preso na teia':h.down?'Gaste o movimento para levantar':steps+' passos',custom:{caption:'AGILIDADE '+roster[h.t][5]+' + DADO'}})
  h.rolled=true;s.turn={steps,acted:false,moved:!steps}
  if(VIII.noise(s,roll)&&s.wheel>=6&&await resolve())return
  if(crow){if(await crowAttack(h)){record(s,'O corvo atingiu '+name(h)+' · −1 PV');wound(h,1)}let captured=!h.hp;if(await resolve())return;if(captured)return pass()}
 }
 busy=false;update()
}
$('loading').remove()
document.body.classList.toggle('numbers',!!mix.numbers)
if(remote69){
 studioDone=true;coverOpen=false;s=null
 const {guest}=await import('./guest.js?v=82')
 guest({paint(state,locked,selection,gait){
  s=state;book=s.chapter;busy=locked;mode=selection
  draw(gait)
 },effect(type,a,b,x,y){
  if(type==="sound"&&typeof x==="string")cue(x,Number.isFinite(y)?Math.min(5,y):1)
  if(type==='follow')follow(a,x,y,b)
  if(type==='strike'&&a&&b){
   const hit=()=>feedback(b,y?'−'+y+' PV':'Bloqueio',y?'hurt':'safe')
   if(a.kind==='f'&&scene?.pounce)scene.pounce(a,b,hit)
   else{
    let landed=false
    const onHit=()=>{if(!landed){landed=true;hit()}}
    Promise.resolve(scene?.strike?.(a,b,x,y,onHit)).then(onHit)
   }
  }
 },mute(){configure('muted',!mix.muted);soundIcon()}})
}else if(webTable){
 studioDone=true
 coverOpen=true
 campaign()
 score(null)
}else{
 home()
 showStudio(mix.muted?0:mix.fx,()=>{studioDone=true;score(null)})
}
