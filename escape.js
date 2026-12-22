import {copper,stageV,guardian,missionV,defenseV} from './copper.js?v=36'
import {showStudio} from './studio.js?v=16'
import {openCover} from './autumn.js?v=15'
import {swoop} from './rook.js?v=14'
import {faces as dice,printFace,describe} from './faces.js'
import {badge,atlas} from './emblems.js'
import {toss} from './roll.js?v=35'
import {mix,configure,cue,score,listen,tracks} from './sound.js?v=26'
import {lights,leg as lightLeg,boss,shell,kindle,choose,task as lampTask} from './lantern.js?v=29'
import {occupancy,footprint,types,kind,describeRow,decode,hard,sheets,spawnWave,prepareEncounter} from './encounters.js?v=34'
import {cards,catalogue,refs,kits,isWorn,isWeapon} from './search.js?v=34'
import {cardId,downstream,linked,targets as priority,specialAt,exchange,exchangeOptions,discardForCheese,approach,drawCard,playCard,upgradeDeck,watch,stage,remaining,releaseClasp,fireArrow,itinerary,rescue,insects,walkPaths,exitFor,track,water,bank,map,maps,roster,deck,canUse,die,shuffle,live,foes,record,routes,equipment,rollCombat,start,enter,combatPool} from './chapter.js?v=36'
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
 if(mix.followCam&&!s.over)return scene?.follow(unit,other,ms,turn)
}
function settings(back){
 modal('Ajustes','<div id="mix"><label>Música <output>'+mix.music+'%</output><input type="range" min="0" max="100" value="'+mix.music+'" id="music"></label><label>Efeitos <output>'+mix.fx+'%</output><input type="range" min="0" max="100" value="'+mix.fx+'" id="fx"></label><label>Silenciar tudo<input id="muted" type="checkbox"></label><label>Rolagem rápida<input id="fast" type="checkbox"></label><label>Acelerar animação de defesa<input id="brief" type="checkbox"></label><label>Mostrar custo em todas as casas<input id="numbers" type="checkbox"></label><label>Seguir personagem da vez<input id="followCam" type="checkbox"></label></div><p>No combate, toque em Jogar os dados para atacar ou se defender. Toque durante o giro para pulá-lo. O resultado fica na tela até você continuar.</p>',[['Pronto',typeof back==='function'?back:()=>{}]])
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
 for(const k of ['muted','fast','brief','numbers','followCam']){
  $(k).checked=mix[k];$(k).onchange=()=>{configure(k,$(k).checked)
   if(k==='followCam'&&s){
    if(!mix.followCam)scene?.camera('home')
    else follow(actor(),380,true)
   }
   document.body.classList.toggle('numbers',!!mix.numbers);soundIcon()}
 }
}
soundIcon();$('sound').onclick=settings
$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{flash('Tela cheia indisponível neste navegador.')}}
document.querySelectorAll('[data-icon]').forEach(el=>{el.innerHTML=icon(el.dataset.icon);if(el.title)el.setAttribute('aria-label',el.title)})
for(let i=0;i<85;i++)$('stars').insertAdjacentHTML('beforeend','<i style="top:'+Math.random()*100+'%;left:'+Math.random()*100+'%;animation-delay:-'+Math.random()*9+'s"></i>')
const dialog=$('popup'),wait=ms=>new Promise(r=>setTimeout(r,ms))
let s,busy=false,mode='walk',timer,zoom=1,tx=0,ty=0
const slots={}
let book=1
try{const id=+localStorage.getItem('barksburg-recent');if([2,3,4,5].includes(id))book=id}catch{}
for(const id of [1,2,3,4,5]){
 try{slots[id]=JSON.parse(localStorage.getItem('barksburg-fan-'+id))}catch{}
}
for(const slot of Object.values(slots))upgradeDeck(slot)
s=slots[1]
// Keep existing inventories and stable room ids. Only the obsolete Pipes board has no equivalent cells.
if(s&&s.routeVersion!==10){
 if(s.room===1&&!s.over){
  enter(s,1);s.choice=false
  record(s,'A antiga galeria foi substituída. A travessia recomeça no Esgoto.')
 }
 s.routeVersion=10
}
for(const slot of Object.values(slots))if(slot&&!slot.encounter)prepareEncounter(slot,map(slot),shuffle,false,true)
s=slots[book]
const save=()=>{
 slots[book]=s
 try{
  localStorage.setItem('barksburg-fan-'+book,JSON.stringify(s))
  localStorage.setItem('barksburg-recent',book)
 }catch{}
}
function openBook(id){
 book=id;s=slots[id];campaign()
}
const rescueAction=()=>['Pegar chave','Abrir piso','Libertar'][s.room-6]
const actor=()=>s.team.find(h=>h.t===s.order[0])
const name=h=>roster[h.t][0],bug=f=>types[kind(s,f)][0],enemy=f=>badge(['r','e'].includes(kind(s,f))?'rat':'insect')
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
function resume(){
 coverOpen=false;dialog.close();run()
}
function home(){
 if(studioDone)score(null)
 coverOpen=true
 const saved=s&&!s.over
 const btn=(id,symbol,label,sub,primary=false)=>'<button id="'+id+'" class="leaf '+(primary?'primary':'')+'">'+symbol+'<span>'+label+(sub?'<small>'+sub+'</small>':'')+'</span>'+icon('next')+'</button>'
 const sprig='<svg aria-hidden="true" viewBox="0 0 120 32"><path fill="none" stroke="currentColor" d="M3 17Q56 5 117 17M60 12Q76 17 88 27"/><path fill="currentColor" d="M25 13Q12 17 3 9Q17 8 25 13M46 12Q36 11 27 3Q41 3 46 12M58 12Q46 23 34 21Q45 13 58 12M78 13Q65 12 58 3Q73 3 78 13M89 27Q80 29 72 21Q83 21 89 27M93 14Q105 3 113 7Q105 14 93 14M100 16Q111 15 117 23Q107 23 100 16"/></svg>'
 const crest='<div class="crest15">'+sprig+'<svg class="crown15" viewBox="0 0 80 55" aria-hidden="true"><path fill="#a3291f" stroke="#f4c87f" stroke-width="2" d="M11 18L27 29L40 8L53 29L69 18L62 43Q39 37 18 43Z"/><path fill="#f7d091" d="M9 14L24 33L40 6L55 33L71 14L64 43Q40 37 16 43ZM18 46Q40 40 62 46V50Q40 45 18 50Z"/><path fill="#812116" stroke="#fff1bc" d="M40 20L46 29L40 38L34 29Z"/><circle fill="#ffdd92" cx="9" cy="14" r="3"/><circle fill="#ffdd92" cx="71" cy="14" r="3"/><circle fill="#ffdd92" cx="40" cy="6" r="3"/></svg>'+sprig+'</div>'
 screen('cover','<canvas id="autumn" aria-hidden="true"></canvas><div class="dusk15"></div><button id="motion15"><i></i></button><div class="coverBody">'+crest+'<h2>Mice <i>&amp;</i> Mystics</h2><p class="tagline">Crônicas de Barksburg</p><div class="homeLinks">'+
 (saved?btn('continue',icon('flag'),'Continuar',map(s).name+' · Rodada '+s.round,true):'')+
 btn('campaign',icon('book'),'Campanha',saved?'':'Capítulos I a V',!saved)+
 '<div class="twins"><button id="codex">'+icon('bag')+' Compêndio</button><button id="options">'+icon('sound')+' Ajustes</button></div></div></div><div class="bottomNote">Adaptação de fã　·　<a href="./farois.html">Brasa &amp; Bigodes</a></div>',{continue:resume,campaign:()=>campaign(),codex:()=>codex(),options:()=>settings(home)})
 openCover(dialog)
}
function campaign(n=s?.room??(book===5?6:book===4?7:book===3?5:book===2?6:0)){
 const second=book===2,third=book===3,fourth=book===4,fifth=book===5
 const tabs='<div class="bookTabs">'+[1,2,3,4,5].map(id=>'<button data-book="'+id+'" aria-pressed="'+(book===id)+'">'+(id===5?'V · O cobre':id===4?'IV · A luz':id===3?'III · O sino':id===1?'I · A fuga':'II · O resgate')+(slots[id]?.over==='win'?' ✓':'')+'</button>').join('')+'</div>'
 const saved=s&&!s.over
 const stops=(fifth?copper.map(v=>v.room):fourth?lights.map(m=>m.room):third?watch.map(m=>m.room):second?rescue:itinerary).map((i,j)=>'<button aria-pressed="'+(i===n)+'" data-stop="'+i+'"><span>'+(fifth?['I','II-A','II-B','III']:['I','II','III','IV','V','VI'])[j]+'</span><strong>'+maps[i].name+'</strong><small>'+(saved&&s.room===i?'Você está aqui':fifth?copper[j].label:fourth?lights[j].label:third?watch[j].label:second?['A chave','Duas runas','O casulo'][j]:['Peça 1 · Frente','Peça 1 · Verso','Peça 2 · Verso','Peça 2 · Opcional','Peça 3 · Verso','Peça 3 · Frente'][j])+'</small></button>').join('')
 screen('campaign','<div class="folio"><button class="goBack" id="back">‹　Início</button><small>LIVRO DE CAMPANHA</small>'+tabs+'<h2>'+(fifth?'O Coração de Cobre':fourth?'A última lanterna':third?'O sino de vigia':second?'O resgate de Lily':'Fuga para Barksburg')+'</h2><div class="spread"><div class="stops">'+stops+'</div><div class="roomPrint">'+(fifth?'<div class="pulse36">'+place(n)+'<i></i><i></i><i></i></div>':place(n))+'<p>'+(fifth?copper.find(m=>m.room===n).intro:fourth?lights.find(m=>m.room===n).intro:third?watch.find(m=>m.room===n).intro:maps[n].intro)+'</p></div></div><div class="chapterActions">'+(saved?'<button id="continue" class="primary">Continuar partida</button>':'')+'<button id="new" class="'+(saved?'':'primary')+'">'+(saved?'Novo grupo':s?.over?'Jogar novamente':'Escolher heróis')+icon('next')+'</button></div></div>',{back:home,continue:resume,new:()=>select()},home)
 dialog.querySelectorAll('[data-book]').forEach(el=>el.onclick=()=>openBook(+el.dataset.book))
 dialog.querySelectorAll('[data-stop]').forEach(el=>el.onclick=()=>campaign(+el.dataset.stop))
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
 if(document.querySelector('#field.depth:not(.baked)'))import('./miniatures.js?v=32').then(m=>m.preview(portrait,t)).catch(console.warn)
 dialog.querySelectorAll('[data-person]').forEach(b=>b.onclick=()=>characters(+b.dataset.person))
}
const villains=[
 ['Rato guerreiro','A patrulha se aproxima dos heróis para atacar de perto. Na sala da guarda, elimine os três antes de explorar a grade.'],
 ['Barata','Na cozinha, cada barata derrotada dá uma chance de chamar a atenção de Maggie. O grupo pode optar por evitar a sala.'],
 ['Rato de elite','Um soldado de armadura. Na mesa, tem base dourada, três dados de ataque e dois de defesa.'],
 ['Capitão Vurst','Comandante dos ratos. Seus soldados tornam os ataques do capitão mais perigosos.'],
 ['Brodie','O gato do castelo. Suas duas cartas de iniciativa representam a perseguição e o bote.'],
 ['Centopeia','Ocupa uma casa inteira. Ataca com três dados e se defende com dois.'],
 ['Aranha','Ataca com três dados e se defende com um.'],
 ['Skitter-Clak','Além das mandíbulas, a criatura usa uma couraça que pode bloquear mais de um golpe.'],
 ['Vanestra','Suas cartas de iniciativa representam convocação, encantamento, veneno e teia.']
]
function creature(i){return '<span class="creature9" style="background-position:'+i%3*50+'% '+Math.floor(i/3)*50+'%"></span>'}
function beasts(i,variant=false){
 const model=({0:6,1:variant?10:9,5:8,6:variant?7:null})[i]
 const [title,details]=variant?(i===1?['Barata voraz','Ao causar dano, rouba um queijo do herói se ele tiver algum.']:['Tecelã','Ocupa uma casa inteira. Acenda os braseiros para enfraquecer sua defesa.']):villains[i]
 const toggle=i===1||i===6?'<button data-variant>'+(variant?villains[i][0]:i===1?'Barata voraz':'Tecelã')+'</button>':''

 panel('collection beasts9','<button class="return9" data-back>‹ Compêndio</button><div class="zoo9">'+villains.map(([n],j)=>'<button aria-label="'+n+'" aria-pressed="'+(j===i)+'" data-beast="'+j+'">'+creature(j)+'</button>').join('')+'</div><div class="reader9">'+creature(i)+'<div><small>'+([0,1,2,5,6].includes(i)?'Inimigos':'Somente no acervo')+'</small><h2>'+title+'</h2><p>'+details+'</p>'+toggle+'</div></div>',codex)
 dialog.querySelector('[data-variant]')?.addEventListener('click',()=>beasts(i,!variant))
 if(model!=null&&document.querySelector('#field.depth:not(.baked)')){
  const target=dialog.querySelector('.reader9 .creature9')
  import('./miniatures.js?v=32').then(async m=>{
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
function begin(ids){
 const startGame=()=>{coverOpen=false;s=start(ids,book);cue('loot');run()}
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
  else if(!coverOpen&&s&&!s.over&&!s.intro&&!s.choice)dialog.close()
 }
})
dialog.oncancel=e=>{
 if(escapeTo){e.preventDefault();escapeTo();return}
 if(coverOpen||!s||s.over||s.intro||s.choice)e.preventDefault()
}
function select(ids=book>=3?[0,5,2,3]:[0,1,2,3]){
 const picks=roster.map(([n,c],i)=>{
  const chosen=ids.includes(i)
  return '<button class="pick p'+i+(chosen?' chosen':'')+'" aria-pressed="'+chosen+'" data-t="'+i+'" style="--pos:' +atlasPos(i)+'"><span class="painting"></span><span class="badge">'+(i===5&&book<3?icon('book'):chosen?'✓':'+')+'</span><b>'+n+'</b><em>'+c.split(' •')[0]+'</em></button>'
 }).join('')
 modal('Escolha quatro heróis','<div class="ruling"><span>Companhia</span> <b>'+ids.length+' / 4</b></div><div id="choose">'+picks+'</div><p class="fine">Toque para trocar os heróis. '+(book>=3?'Lily usa o arco, ignora ratoeiras e ganha 2 queijos por nova sala.':'A ficha de Lily está disponível para consulta.')+'</p>',[[book===5?'Seguir o sinal':book===4?'Acender a luz':book===3?'Iniciar vigia':book===2?'Iniciar resgate':'Iniciar fuga',()=>begin(ids)],['Voltar',()=>campaign()]],book===5?'CAPÍTULO V · MISSÃO AUTORAL':book===4?'CAPÍTULO IV · MISSÃO AUTORAL':book===3?'CAPÍTULO III · MISSÃO AUTORAL':book===2?'CAPÍTULO II · MISSÃO AUTORAL':'CAPÍTULO I',true)
 escapeTo=()=>campaign()
 dialog.querySelector('.cta').disabled=ids.length!==4
 dialog.querySelectorAll('.pick').forEach(b=>b.onclick=()=>{
  let i=+b.dataset.t
  if(i===5&&book<3)return panel('collection',sheet(5)+'<h2>'+roster[5][8]+'</h2><p>'+roster[5][9]+'</p><p>Disponível apenas para consulta neste capítulo.</p><button class="gold9" data-back>Voltar</button>',()=>select(ids))
  if(ids.includes(i))ids=ids.filter(v=>v!==i)
  else if(ids.length===4){
   modal('Incluir '+roster[i][0],sheet(i)+'<p>'+roster[i][9]+'</p><p>Quem vai ficar na reserva?</p><div class="replace">'+ids.map(t=>'<button data-swap="'+t+'">'+pic(t)+roster[t][0]+'</button>').join('')+'</div>',[['Voltar',()=>select(ids)]],'COMPANHIA')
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
 const [kind,ic,bonus,desc,req,color]=treasures[i],own=h&&h===actor()&&h.hp&&h.items.includes(i),usable=h&&canUse(i,h.t)
 const actions=[]
 const armed=h&&usable&&isWorn(h,i)
 let state=!h?(i>=6?'Busca · Efeito adaptado':'Baralho de busca'):cards[i].auto?'Evento resolvido · Descartado':i===2?(page===s.page?'Já na primeira página':'Página '+page+' → '+s.page):armed?'Equipado por '+name(h):'Na mochila de '+name(h)
 if(h&&cards[i].party)state='Na reserva do grupo'
 const apply=(msg,fx='clack')=>{record(s,msg);cue(fx);update();dialog.close();flash(msg)}
 if(own&&found)actions.push(['Descartar · +1 queijo',()=>{
  if(discardForCheese(s,h,i,previous))apply(name(h)+' trocou '+deck[i][0]+' por um queijo.')
 }])
 if(own&&cards[i].tinker&&h.t===2)actions.push(['Escolher equipamento',()=>{
  const opts=exchangeOptions(s).sort((a,b)=>deck[a][0].localeCompare(deck[b][0]))
  if(!opts.length)return flash('Não há armas ou armaduras na pilha.')
  panel('collection','<button data-back>Voltar</button><h2>Tesouro do Funileiro</h2><p>Escolha uma arma ou armadura. O tesouro será descartado.</p><div id="tiles9">'+opts.map(j=>'<button data-equip="'+j+'">'+relic(j)+'<b>'+deck[j][0]+'</b></button>').join('')+'</div>',()=>showItem(i,h,found,page,back,previous))
  dialog.querySelectorAll('[data-equip]').forEach(b=>b.onclick=()=>{
   const j=+b.dataset.equip
   if(!exchange(s,h,j))return
   delete s.turn.back;record(s,'Nez escolheu '+deck[j][0]);update();showItem(j,h,false,null,leave)
  })
 }])
 if(own&&usable&&(i===3||cards[i].use))actions.push([i===3?'Ler pergaminho':'Usar carta',async()=>{
  if(!playCard(s,h,i)){dialog.querySelector('.state9').textContent='Sem efeito agora · Carta preservada';return}
  const msg=deck[i][0]+' · '+treasures[i][2]
  record(s,msg);cue('magic');dialog.close();busy=true
  if(await resolve())return
  busy=false;update();follow(h,320);flash(msg)
 }])
 if(own&&usable&&isWeapon(i))actions.push([armed?'Usar arma inicial':'Equipar',()=>{h.weapon=armed?-1:i;apply(name(h)+' equipou '+(armed?roster[h.t][7].split(' · ')[0]:deck[i][0]))}])
 const allies=own?live(s).filter(v=>v!==h&&canUse(i,v.t)):[]
 const near=v=>!water(s,h.p)&&routes(s,h.p)[v.p].length<=1
 const give=v=>{
  delete s.turn.back;h.items=h.items.filter(v=>v!==i);if(h.weapon===i)h.weapon=-1
  v.items.push(i);if(isWeapon(i))v.weapon=i;apply(name(v)+' recebeu '+deck[i][0],'loot')
 }
 const title=deck[i][0]
 const art='<article class="item9 item'+i+'" style="--enamel:'+color+'"><div class="ribbon9">'+icon(ic)+kind+'</div>'+relic(i)+'<div class="paper9"><h2>'+title+'</h2><strong>'+bonus+'</strong><p>'+desc+'</p><div class="req9">'+req+'</div></div></article>'
 const recipients=allies.map(v=>'<button data-gift="'+v.t+'" '+(!near(v)?'disabled':'')+'>'+pic(v.t)+'<span>'+name(v)+'</span>'+(!near(v)?'<small>Distante</small>':'')+'</button>').join('')
 const info=cards[i].party?'':cards[i].tinker?'Entregue a Nez para escolher uma arma ou armadura.':i>=6&&h?'Efeito adaptado · '+(cards[i].auto?'Já aplicado':cards[i].slot&&!armed?'Outra proteção prevalece.':h===actor()?'Gerencie pela ficha.':'Use no turno de '+name(h)):!h||i===2?'':i===4&&usable&&equipment(h).ranged?'O bônus fica inativo enquanto você ataca à distância.':h!==actor()?'Gerencie no turno de '+name(h)+'.':allies.length&&!allies.some(near)?'Aproxime-se de um aliado para entregar.':!usable&&!allies.length?'Nenhum aliado disponível pode usar este item.':''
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
 const bag=h.items.map(i=>'<button data-card="'+i+'">'+relic(i)+'<div>'+deck[i][0]+'<small>'+(isWorn(h,i)&&canUse(i,t)?'Equipado':canUse(i,t)?'Disponível':'Para entregar')+'</small></div>›</button>').join('')
 const kitRow=kits[t].map((i,k)=>'<span class="'+(!k&&h.weapon>=0?'sheathed':'')+'">'+gear(i)+catalogue[i]+(!k&&h.weapon>=0?' · Guardada':'')+'</span>').join('')
 panel('dossier','<div class="profile9"><section>'+heroArt(t)+'<h2 class="sr9">'+n+'</h2><div class="life9">'+icon('heart')+h.hp+' / '+hp+icon('cheese')+h.cheese+'</div>'+stats(t)+'<div class="trait9"><b>'+skill+'</b><p>'+text+'</p></div></section><section class="gear9"><div class="total9">'+icon(e.ranged?'bow':'sword')+' Ataque '+(e.atk+(h.extra||0))+icon('shield')+' Defesa '+(e.def+(h.guard||0))+'</div><small>Alcance · '+e.range+(e.range===1?' casa':' casas')+((h.extra||h.guard)?' · Bônus temporário':'')+'</small><small>Equipamento inicial</small><div class="starter">'+kitRow+'</div><small>Mochila · '+h.items.length+'</small><div id="bag9">'+(bag||'<p>Use Buscar para encontrar cartas.</p>')+'</div><button class="gold9" data-back>Voltar à mesa</button></section></div>')
 dialog.querySelectorAll('[data-card]').forEach(b=>b.onclick=()=>showItem(+b.dataset.card,h))
}
function help(back){
 modal('Como jogar','<div class="list"><p><b>Busca</b> · Cada herói pode obter uma carta por sala. Falhou? Tente em outro turno. Procure o elmo no canto inferior direito da prisão ou busque na água do esgoto. O botão Especial aparece se a carta estiver na pilha.</p><p><b>Grupo</b> · Quando houver itens coletivos, abra Grupo no lugar de Poder. O ponto vermelho representa seu herói ao posicionar um item. Recolha o garfo e o anzol antes de sair.</p><p><b>Câmera</b> · '+(scene?.fixed?'Vista leve com ângulo fixo. Use + e − para ajustar a escala e arraste para deslocar.':'Arraste para girar e inclinar. Use dois dedos ou a roda do mouse para ampliar. Com zoom, arraste para deslocar. O olho alterna a vista de cima e a seta circular restaura a câmera.')+'</p><p><b>Turno</b> · Passe o cursor ou segure um ponto dourado por meio segundo para consultar o percurso sem andar. Um toque rápido move o herói uma vez, antes ou depois da ação. O dado soma de 1 a 3 à agilidade. Uma casa comporta até quatro peças. Você pode atacar no mesmo espaço ou ao lado. Consulte o alcance da arma na ficha.</p><p><b>Iniciativa</b> · Leia os retratos de cima para baixo. O aro dourado mostra quem age, o verde indica quem vem depois e ✓ marca quem já jogou. Os inimigos do mesmo tipo agem juntos. Ao fim da rodada, a vez volta ao primeiro.</p><p><b>Esgoto</b> · Entrar na água encerra o movimento. Para subir na margem, tire uma estrela. Cada aliado na casa de destino dá um dado extra. A corrente leva quem termina o turno na água uma casa para baixo. Se sair do mapa, o herói é capturado.</p><p><b>Combate</b> · Espadas acertam de perto e arcos à distância. Escudos cancelam acertos. Queijos dos heróis pagam poderes. Os dos inimigos enchem a roda. A estrela de busca aparece em três faces.</p><p><b>Explorar</b> · Sem inimigos, mande um herói até a marca dourada. No pátio todos devem entrar na árvore. No capítulo II, ocupe as duas marcas com heróis diferentes nas duas últimas salas. O botão Correr dá outro movimento e gasta a ação.</p><p><b>Tempo</b> · A cada seis queijos inimigos, avance a ampulheta e receba reforços. Sem inimigos, cada rodada acrescenta um queijo à roda. Uma captura avança uma página. Os capturados retornam após limpar a sala. Se todos forem capturados ou a ampulheta atingir o limite, a missão termina.</p><p><b>Adaptação</b> · Ao explorar, revele um encontro padrão nas páginas 1 e 2 ou difícil a partir da 3. A prisão, a cozinha e o ninho têm encontros de história. Toque em E para consultar a carta e os reforços. Os encontros, o alcance e os poderes são simplificados. O baralho tem 62 cartas, com cópias repetidas e efeitos adaptados. Uma estrela na busca dá uma carta. Cada herói só pode encontrar uma por sala. Eventos são imediatos. Itens de uso único vão para o descarte quando usados. Quando a pilha se esgota, os descartes voltam à busca. Toque em um retrato para gerenciar os achados. A câmera oculta a interface para observar as miniaturas.</p></div>',[['Voltar',typeof back==='function'?back:()=>{}]])
 if(typeof back==='function')escapeTo=back
}
$('book').onclick=help
function place(n){
 if(n>=6||[1,4,5].includes(n))return '<div class="under10"><img src="board'+n+'.webp?v=12" alt="'+maps[n].name+'"></div>'
 return '<div class="place9" style="background-position:'+n%2*100+'% '+Math.floor(n/2)*100+'%"></div>'
}
function pause(){
 const actions=[['flag','Continuar',leave],['book','Regras',()=>help(pause)],['bag','Cartas',()=>gallery(pause)],['star','Dados',()=>dicebook(pause)],['sound','Ajustes',()=>settings(pause)],['focus','Ver tabuleiro',()=>{leave();showBoard(true)}],['crown','Início',home]]
 panel('collection pause9',place(s.room)+'<h2>'+map(s).name+'</h2><small>Rodada '+s.round+' · Página '+s.page+' de '+s.limit+'</small><div class="pauseGrid">'+actions.map(([ic,n],i)=>'<button data-opt="'+i+'" class="'+(i?'':'gold9')+'">'+(ic==='crown'?badge('crown'):icon(ic))+' '+n+'</button>').join('')+'</div>')
 dialog.querySelectorAll('[data-opt]').forEach(b=>b.onclick=actions[+b.dataset.opt][2])
}
$('menu').onclick=pause
$('log').onclick=()=>modal('Diário','<div class="initiative9">'+track(s).map(i=>'<div class="'+(i===s.order[0]?'current10':'')+'">'+(i==='foes'?enemy():pic(i))+'<span>'+(i==='foes'?'Inimigos':roster[i][0])+'</span></div>').join('')+'</div><div class="list">'+s.log.map(m=>'<div class="line">'+m+'</div>').join('')+'</div>')
let scene
try{scene=(await import('./diorama.js?v=33')).diorama($('field'),$('board'))}catch(e){console.error(e)}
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
function exitReady(){return exitFor(s)!=null}
function moveGoal(i){
 if(book===5)return stageV(s).marks.includes(i)
 if(book===4)return i===lightLeg(s).goal
 if(book===3)return remaining(s).includes(i)
 return i===map(s).goal||i===map(s).second||(s.room===4&&!s.kitchen&&i===8)||(s.room===1&&i===12)
}
function objective(){
 if(book===5)return missionV(s)
 if(book===4)return lampTask(s)
 if(book===3)return s.room===0?'Fechos abertos · '+s.opened.length+'/2':stage(s).task
 if(map(s).second!=null){
  const occupied=[map(s).goal,map(s).second].filter(p=>live(s).some(h=>h.p===p)).length
  return (s.room===7?'Runas ocupadas':'Marcas na teia')+' · '+occupied+'/2'
 }
 if(s.room===1)return live(s).every(v=>bank(v.p))?'Saída azul à esquerda':'Na margem esquerda · '+live(s).filter(v=>bank(v.p)).length+'/4'
 if(s.room===4&&s.kitchen)return 'Siga para a saída norte.'
 return map(s).task
}
$('enc28').onclick=()=>{if(!busy)encounterView()}
function encounterView(first=false){
 const c=s.encounter,special=c.id<0
 const label=special?'História':hard(c.id)?'Difícil':'Padrão'
 const count=foes(s).reduce((a,v)=>{const k=kind(s,v);a[k]=(a[k]||0)+1;return a},{})
 const ranks=Object.entries(count).map(([k,n])=>{
  const [one,many,img,atk,base]=types[k],def=k==='c'&&guardian(s)?defenseV(s):k==='w'?shell(s):base
  return '<div class="host28">'+creature(img)+'<div><b>'+n+' × '+one+(k==='c'&&guardian(s)?' · '+guardian(s).hp+' PV':k==='w'?' · '+boss(s).hp+' PV':'')+'</b><span>Ataque '+atk+'　 Defesa '+def+'</span></div></div>'
 }).join('')
 const rows=special?'<div class="story28">'+creature(types[book===5?c.row[1]:book===4&&s.room===8?'w':kind(s)][2])+'<strong>'+describeRow(c.row)+'</strong></div>':sheets[c.id].slice(0,6).map((row,j)=>'<div class="line28 '+(j===Math.min(c.page,6)-1?'lit':'')+'"><b>'+['I','II','III','IV','V','VI+'][j]+'</b><span>'+describeRow(row)+'</span></div>').join('')
 const effect=book===5?stageV(s).rule:count.w?'Cada braseiro aceso retira um dado de defesa da Tecelã.':!first&&c.page!==s.page?'A formação foi definida na página '+c.page+'.':c.ambush?'Os inimigos começam a rodada.':!special&&c.id<12?'Duas ratoeiras extras foram armadas.':special?'Encontro especial desta sala.':'A iniciativa foi sorteada.'
 const msg=first?'Ao entrar':'Na sala agora'
 const body='<div class="face28"><div class="head28"><small>'+label+(special?'':'　◆　Nº '+String(c.id+1).padStart(2,'0'))+'</small><h2>'+c.title+'</h2></div><div class="paper28">'+rows+'<div class="surge28"><small>Quando a roda encher</small><strong>'+describeRow(c.surge)+'</strong></div></div></div>'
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

function initiative(h,go){
 const line=track(s),active=line.indexOf(s.order[0]),next=active<0?-1:line.indexOf(s.order.slice(1).find(id=>line.includes(id))??line[0])
 const title=i=>i==='foes'?'Inimigos':roster[i][0]
 const node=$('party')
 node.setAttribute('aria-label','Iniciativa da rodada '+s.round)
 node.style.setProperty('--slots',line.length)
 if(line.length>1&&next>=0)$('chapter').textContent='RODADA '+s.round+' · A SEGUIR '+title(line[next]).toUpperCase()
 const then=next===0?'Abre a próxima rodada':'A seguir'
 node.innerHTML='<small>Ordem</small>'+line.map((id,j)=>{
  const v=s.team.find(u=>u.t===id),now=j===active,soon=!now&&j===next,done=!s.order.includes(id)
  const label=now?'Agora':soon?next===0?'Reinicia':'A seguir':done?'Jogou':''
  const details=v?'<div class="hp">'+Array.from({length:roster[v.t][6]},(_,i)=>'<b class="'+(i<v.hp?'live':'')+'">'+icon('heart')+'</b>').join('')+'</div>':'<div class="count10">× '+foes(s).length+'</div>'
  const cls=(now?' now':soon?' upcoming':'')+(done&&!soon?' played':'')
  return '<button class="hero '+(v?'p'+id:'host10')+cls+'" data-h="'+id+'" aria-label="'+(j+1)+'. '+title(id)+' · '+(soon?then:label)+'" '+(now?'aria-current="step"':'')+'><i class="rank10">'+(done&&!soon?'✓':j+1)+'</i>'+(v?pic(id):creature(types[kind(s,foes(s)[0])][2]))+'<div><strong>'+title(id)+'</strong>'+details+'</div><span class="flag10">'+label+'</span>'+(v?(v.cheese?'<span class="spark">'+icon('cheese')+' '+v.cheese+'</span>':'')+(v.stun?'<i class="statusStun">'+badge('stun')+'</i>':'')+(v.items.length?'<i class="bagDot">'+icon('bag')+'</i>':''):'')+'</button>'
 }).join('')
 for(const b of node.querySelectorAll('button'))b.onclick=()=>{
  if(!go)return
  if(b.dataset.h==='foes')return encounterView()
  inspect(s.team.find(u=>u.t===+b.dataset.h))
 }
}
function update(){save();draw()}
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
 if(!coverOpen)score(book===5?{...s,room:s.room===6?0:s.room===7?2:s.room,brodie:!!guardian(s)}:book===4&&s.room!==5?{...s,room:s.room===7?4:2,brodie:!!boss(s)}:book===2?{...s,room:[0,4,2][s.room-6]}:s)
 previousTip=null
 const m=map(s),h=actor(),turn=s.turn,go=!busy&&turn&&h&&!s.over,paths=h?routes(s,h.p):{},walks=h?walkPaths(s,h.p):{},range=h?equipment(h).range:1
 document.querySelector('.brand small').textContent=book===5?'O CORAÇÃO DE COBRE':book===4?'A ÚLTIMA LANTERNA':book===3?'O SINO DE VIGIA':book===2?'O RESGATE DE LILY':'FUGA PARA BARKSBURG'
 $('title').textContent=m.name;$('chapter').textContent=book===5?'V · '+stageV(s).label:book===4?'CAPÍTULO IV · A LUZ':book===3?'CAPÍTULO III · VIGIA':book===2?'CAPÍTULO II · RESGATE': 'CAPÍTULO 1　·　'+['PRISÃO','ESGOTO','OPCIONAL','FUGA','TÚNEIS','PASSAGEM'][s.room]
 let count=foes(s).length
 $('mission').innerHTML=exitReady()?(s.room===3?'Fuja pela árvore':exitFor(s)===2?'Ajude Maggie ou siga ao norte':'Explore a passagem'):count?(s.room===2?(s.maggie?'Maggie aliada':'Bancada · '+(s.counter??0)+' queijos'):'Derrote a patrulha')+' <b>'+count+'</b>':objective()
 if(book===5)$('mission').textContent=missionV(s)
 if(book===4)$('mission').textContent=lampTask(s)
 if(book===3)$('mission').textContent=count?'Derrote a patrulha · '+count:exitReady()?({5:'Escolha o alvo da flecha',0:'Solte o fecho da grade',3:'Toque o sino'})[s.room]:objective()
 if(book===2)$('mission').textContent=count?(foes(s).every(f=>['b','g'].includes(kind(s,f)))?'Elimine as baratas':'Derrote a patrulha')+' · '+count:exitReady()?rescueAction():objective()
 $('round').innerHTML=badge('hour')+'<span>Ampulheta</span><strong>'+s.page+' / '+s.limit+'</strong>'
 $('alarm').innerHTML='<div class="wheel" style="--deg:'+Math.min(6,s.wheel)*60+'deg"></div><span>Roda de queijo</span><strong>'+s.wheel+' / 6</strong>'
 $('alarm').title='Quando a roda enche, chegam reforços.'
 $('mission').title=book===5?stageV(s).rule:m.task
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
  const attack=go&&!turn.acted&&guards.length&&paths[i].length<=range
  const walk=go&&!turn.moved&&i!==h.p&&walks[i]?.length<=turn.steps&&occ<4&&mode!=='attack'
  const hint=book===1&&s.room===0&&i===27&&s.deck.includes(cardId(3))&&!s.specials?.[3]
  const goal=s.grape?.p===i||((book===5||!count&&!occ)&&moveGoal(i))||hint||s.hook?.includes(i)||s.fork===i,trap=s.traps.includes(i)
  const front=(!scene||scene.fixed)&&m.pts.some(([a,b],j)=>b>y&&b-y<148&&Math.abs(a-x)<53&&live(s).concat(foes(s)).some(t=>t.p===j))
  let label=(attack?'Atacar':walk?'Mover '+walks[i].length:s.grape?.p===i?'Uva':hint?'Busca especial':s.hook?.includes(i)?'Anzol':s.fork===i?'Garfo':goal&&book===5?stageV(s).label+' · marca':goal?'Saída':'Casa '+i)+' '+party.map(name).concat(guards.map(bug)).join(', ')
  if(guards.some(f=>footprint(f.kind)===4))label+=' · Ocupa a casa inteira'
  if(trap)label+=s.float==null?' · Teste de ratoeira':' · Ratoeira, levitando'
  let inner=party.map(v=>'<i class="token '+(h===v?'current':'')+'">'+pic(v.t)+'</i>').join('')+guards.map(f=>'<i class="token foe">'+enemy(f)+'</i>').join('')
  return '<button aria-label="'+label+'" data-p="'+i+'" style="left:'+x/7.68+'%;top:'+y/7.68+'%" class="spot '+(front?'front ':'')+(occ?'hasPiece ':'')+(party.includes(h)?'activePiece ':'')+(guards.length?'hostile ':'')+(trap?'bait ':'')+(goal?'goal ':'')+(attack?'target ':walk?'available ':'')+(occ>1?'stack ':'')+(occ>2?'crowd ':'')+'">'+'<span class="mark">'+(attack?icon('sword'):goal?'✦':walk?walks[i].length:'')+'</span><span class="fallback">'+inner+'</span>'+'</button>'
 }).join('')
 scene?.sync(s,h,gait)
 field.querySelectorAll('.spot').forEach(b=>{
  let pressed=null,inspected=false
  b.onclick=e=>{if(e.detail&&inspected)return;if(!slid&&go&&!document.body.classList.contains('showcase'))tap(+b.dataset.p,b)}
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
 $('tip').innerHTML=go?'<strong>'+name(h)+'</strong> · '+(exitReady()?book===5?'Toque em '+stageV(s).action+' para continuar.':book===4?'Toque em '+lightLeg(s).action+' para continuar.':book===3?'Toque em '+stage(s).action+' para continuar.':exitFor(s)===2?'Suba para a cozinha ou ande até a saída norte.':'O grupo já pode avançar.':water(s,h.p)&&s.float==null&&!turn.moved?'Toque na margem para tentar sair da água.':mode==='attack'?(equipment(h).atk+(turn.boost?2:0))+' dados · '+(equipment(h).ranged?'Arco':'Espada')+' · Toque no alvo vermelho.':!turn.moved?(turn.acted?'Ação usada. Você ainda pode andar.':'Toque em um ponto para andar até '+turn.steps+' passos.') : !turn.acted?(field.querySelector('.target')?'Toque no inimigo em vermelho para atacar.':'Escolha uma ação ou corra mais uma vez.'):'Turno completo. Toque em Encerrar.'):(h?'Turno de '+name(h):'Turno dos inimigos')
 function button(id,label,ic,disabled,fn){
  let el=document.createElement('button');el.id=id;el.innerHTML=actionGlyph(ic)+label;el.disabled=!go||!!disabled;el.className=id==='end'?'next':id===mode&&!disabled?'on':'';el.onclick=fn;dock.append(el)
 }
 button('walk',turn?.moved?'Correr':'Mover','move',turn?.moved&&turn?.acted,async()=>{
  if(turn.moved){
   delete turn.back;turn.acted=true;busy=true;draw()
   const n=die();turn.steps=roster[h.t][5]+dice[n].steps
   await toss({label:'Correr',title:name(h),move:true,a:[n],result:turn.steps+' passos'})
   if(s.room===3&&dice[n].steps===1&&h.p!==0){
    await crowAttack(h);wound(h,1)
    if(await resolve())return
    if(!h.hp)return pass()
   }
   busy=false;turn.moved=false
  }
  mode='walk';update()
 })
 button('attack',mode==='attack'?'Cancelar':'Atacar','sword',turn?.acted||!foes(s).length,()=>{if(!field.querySelector('.target'))return flash('Nenhum alvo a até '+range+(range===1?' casa.':' casas.'));mode=mode==='attack'?'walk':'attack';draw()})
 const special=h?specialAt(s,h):null
 button('search',special!=null?'Especial':'Buscar','search',turn?.acted||h?.searched||!(s.deck.length+s.discard.length),search)
 $('search').title='Pilha de busca: '+s.deck.length+' · Descarte: '+s.discard.length
 $('search').dataset.left=special!=null?'★':s.deck.length
 if(go&&special!=null&&!turn.acted)$('tip').textContent='★ Busca especial · '+deck[special][0]
 if(go&&h.searched)$('search').title='Já encontrou uma carta nesta sala.'
 if(go&&s.hook?.includes(h.p)&&!turn.moved)$('tip').textContent='Anzol · escolha a outra ponta para atravessar em um passo.'
 const shared=!!(s.stash?.length||s.hook||s.fork!=null||s.grape)
 button('skill',shared?'Grupo':'Poder','star',turn?.acted&&!shared,shared?groupMenu:power)
 if(field.querySelector('.target'))$('attack').classList.add('ready')
 if(go&&turn.back!=null){
  const back=document.createElement('button')
  back.id='undo';back.innerHTML=icon('rotate')+' Desfazer'
  back.onclick=()=>{h.p=turn.back;turn.moved=false;delete turn.back;mode='walk';cue('steps',1);update();follow(h,240)}
  $('tip').append(back)
 }
 if(turn?.boost)$('skill').classList.add('on')
 button('end',exitReady()?book===5?stageV(s).action:book===4?lightLeg(s).action:book===3?stage(s).action:book===2?rescueAction():s.room===3?'Fugir':exitFor(s)===2?'Subir':s.room===2?'Descer':'Explorar':'Encerrar','next',false,()=>{if(exitReady())exitOptions();else pass()})
}
async function search(){
 let h=actor();busy=true;delete s.turn.back;s.turn.acted=true;mode='walk';draw()
 let n=die(),ok=!!dice[n].star
 await toss({label:'Busca',title:name(h),a:[n],result:ok?'Carta encontrada':'Nada encontrado',custom:{caption:'ENCONTRE UMA ESTRELA',jade:{good:n=>dice[n].star}}})
 busy=false
 if(!ok){feedback(h,'Nada aqui');record(s,name(h)+' não encontrou nada.');update();return}
 const special=specialAt(s,h)
 if(special!=null)return modal('Busca especial','<p>'+deck[special][0]+'</p><p>'+deck[special][1]+'</p><p>As duas opções contam como sua busca nesta sala.</p>',[['Pegar '+deck[special][0],()=>foundCard(h,special)],['Comprar do topo',()=>foundCard(h)]])
 foundCard(h)
}
function foundCard(h,chosen){
 const page=s.page,previous=h.weapon,i=drawCard(s,h,chosen)
 record(s,name(h)+' encontrou '+deck[i][0]);cue('loot');update()
 if(cards[i].auto){
  showItem(i,h,true,page,async()=>{dialog.close();busy=true;if(!await resolve()){busy=false;update()}})
 }else showItem(i,h,true,page,leave,previous)
}
function pickSpace(title,allowed,choose){
 const m=map(s),under=m.art.startsWith('under')
 const tile='<div class="select34" style="background-image:url('+m.art+'.webp);background-size:'+(under?'100%':'200%')+';background-position:'+m.q%2*100+'% '+(m.q>1?100:0)+'%">'+m.pts.map(([x,y],p)=>{
  const here=p===actor().p
  if(!allowed(p)&&!here)return ''
  return '<button data-cell="'+p+'" aria-label="Casa '+p+'" style="left:'+x/7.68+'%;top:'+y/7.68+'%" '+(here?'disabled':'')+'>'+(here?'●':s.traps.includes(p)?'!':'＋')+'</button>'
 }).join('')+'</div>'
 panel('collection','<h2>'+title+'</h2>'+tile+'<button data-back>Voltar</button>',groupMenu)
 dialog.querySelectorAll('[data-cell]').forEach(b=>b.onclick=()=>{dialog.close();choose(+b.dataset.cell)})
}
function grapeHit(id,p){
 const splat=die()<=3
 const units=[...live(s),...foes(s)].filter(u=>u.p===p&&footprint(u.kind)===1)
 for(const u of units){
  if(!splat){u.stun=true;continue}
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
 const commit=msg=>{delete s.turn.back;record(s,msg);update();flash(msg)}
 if(!s.turn.acted)actions.push(['Poder de '+name(h),power])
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
    grapeHit(grape,p)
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
 const list=stash.map(i=>cards[i].name).join(' · ')||'Reserva vazia'
 modal('Grupo e poderes','<p>'+list+'</p>'+(s.grape?'<p>Uva · casa '+s.grape.p+'</p>':'')+(s.hook?'<p>Anzol entre '+s.hook.join(' e ')+'. Use Mover em uma das pontas. Recolher custa uma ação.</p>':'')+(s.fork!=null?'<p>Garfo na casa '+s.fork+'. Lançar ou recolher custa uma ação.</p>':'')+(stash.includes(cardId(53))?'<p>Use os disfarces ao revelar um encontro.</p>':''),actions)
}
function power(){
 let h=actor(),heal=h.t===3,targets=live(s).filter(v=>v.hp<roster[v.t][6])
 let text=heal?'Gaste 1 queijo para curar um ferimento de um aliado.':'Gaste 1 queijo para lançar dois dados extras no próximo ataque deste turno.'
 let actions=[['Voltar',()=>{}]]
 if(h.cheese&&heal)for(let v of targets)actions.unshift(['Curar '+name(v),()=>{delete s.turn.back;v.hp++;h.cheese--;feedback(v,'+1 PV','safe');s.turn.acted=true;cue('heal');update()}])
 if(h.cheese&&!heal&&!s.turn.boost)actions.unshift(['Preparar golpe',()=>{h.cheese--;s.turn.boost=true;feedback(h,'+2 dados','safe');cue('magic');update()}])
 modal(heal?'Cura':'Golpe reforçado','<div class="power9">'+pic(h.t)+'<div><b>'+name(h)+'</b><p>'+text+'</p></div></div><p>'+icon('cheese')+' '+h.cheese+' · '+(heal&&!targets.length?'Grupo saudável':s.turn.boost?'Golpe preparado':h.cheese?'Disponível':'Falta queijo')+'</p>',actions)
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
 modal('A corrida contra o tempo',(book===5?'<p>'+stageV(s).rule+'</p>':'')+clockStrip()+'<p>Vocês estão na página '+s.page+'. Ao chegar à página '+s.limit+', a missão termina em derrota.</p><div class="list"><p><b>Captura</b> · Perder o último coração de um herói avança uma página.</p><p><b>Roda de queijo</b> · '+s.wheel+' de 6 fatias. Cada queijo inimigo e cada rodada encerrada sem inimigos acrescentam uma fatia. Ao completar a roda, a ampulheta avança e chegam reforços se ainda houver tempo.</p></div>',undefined,'PÁGINA '+s.page+' DE '+s.limit)
}
function timeNotice(events){
 return new Promise(done=>{
  const last=s.page>=s.limit||!live(s).length,warning=s.page===s.limit-1
  const note=document.createElement('dialog')
  note.className='notice14';note.setAttribute('aria-label','A ampulheta avançou')
  note.innerHTML=badge('hour')+'<small>Página '+(s.page-events.length)+' → '+s.page+' de '+s.limit+'</small><h2>A ampulheta avançou</h2>'+clockStrip()+'<p>'+events.join(' ')+'</p><strong>'+(last?(live(s).length?'O tempo acabou.':'Todos os heróis foram capturados.'):warning?'Última chance! Mais um avanço encerra a fuga.':(book===5?'Parem a forja':book===4?'Libertem os vaga-lumes':book===2?'Libertem Lily':book===3?'Toquem o sino':'Cheguem à árvore')+' antes da página '+s.limit+'.')+'</strong><button>'+(last?'Ver desfecho':'Continuar')+'</button>'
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
 feedback(v,v.t==null?'Capturado':'−1 PV','hurt')
}

function wound(h,n){
 h.hp=Math.max(0,h.hp-n)
 if(!h.hp){
  const lost=h.items.filter(i=>isWorn(h,i)&&canUse(i,h.t))
  h.items=h.items.filter(i=>!lost.includes(i));s.discard.push(...lost);h.weapon=-1
  if(lost.length)record(s,'Equipamento perdido · '+lost.map(i=>deck[i][0]).join(', '))
  h.stun=false
  if(s.float===h.t)s.float=null;advanceTime(name(h)+([3,5].includes(h.t)?' foi capturada.':' foi capturado.'));h.cheese=0}
}
async function resolve(){
 const ended=settle()
 if(s.timeEvents?.length){
  const events=s.timeEvents.splice(0)
  draw()
  await timeNotice(events)
 }
 if(ended)finish()
 return ended
}
function settle(){
 if(!live(s).length||s.page>=s.limit){s.over='loss';return true}
 while(s.wheel>=6){
  s.wheel-=6;advanceTime('A roda de queijo completou seis fatias.')
  if(s.page>=s.limit){s.over='loss';return true}
  const before=foes(s).length
  spawnWave(s,map(s),s.encounter.surge,shuffle)
  if(foes(s).length&&!s.sequence.includes('foes')){
   s.sequence.push('foes');s.order.push('foes')
  }
  if(foes(s).length>before){
   s.timeEvents[s.timeEvents.length-1]+=' Reforços · '+describeRow(s.encounter.surge)+'.'
   record(s,'Reforços · '+describeRow(s.encounter.surge))
  }
 }
 if(!foes(s).length){
  s.sequence=s.sequence.filter(i=>i!=='foes')
  s.order=s.order.filter((i,j)=>j===0||i!=='foes')
 }
 if(!foes(s).length)for(const h of s.team)if(!h.hp){
  h.hp=roster[h.t][6];h.p=live(s).find(v=>v!==h).p;record(s,name(h)+' voltou ao grupo.')
 }
 return false
}
async function battle(h,f,against){
 follow(against?f:h,260,false,against?h:f)
 const pool=combatPool(s,h,against,f)
 const incoming=against?Array.from({length:pool.attack},die):null
 const hits=incoming?.filter(n=>dice[n].sword).length
 const title=against?bug(f)+' × '+name(h):name(h)+' × '+bug(f)
 const prompt=against?(hits?hits+(hits===1?' acerto':' acertos')+' · Cada escudo bloqueia 1.':'O ataque errou. Ainda dá para ganhar queijo.'):pool.bow?'Cada arco vale um acerto.':'Cada espada vale um acerto.'+(h.weapon===0?' Com estrela, vale dois.':'')
 let r,result
 const outcome=await toss({cancellable:!against,label:against?'Sua defesa':'Seu ataque',title,first:true,enemy:against,
  a:incoming||Array(pool.attack).fill(1),d:Array(pool.defense).fill(1),
  custom:{battle:true,prompt,caption:against?'ATAQUE INIMIGO':pool.bow?'ATAQUE · ARCO':'ATAQUE · ESPADA',def:against?'SUA DEFESA':'DEFESA INIMIGA',ember:{good:n=>dice[n].sword}},
  roll:()=>{
   if(!against){delete s.turn.back;s.turn.acted=true}
   r=rollCombat(s,h,against,incoming,f)
   result=r.damage?(against?name(h):bug(f))+' −'+r.damage+' PV':'Sem dano'
   return {...r,result,custom:{hits:r.hits,blocks:r.blocks,cheese:r.a.concat(r.d).filter(v=>v===1).length,azure:{good:n=>dice[n].shield},ember:{good:n=>dice[n][r.bow?'bow':'sword']}}}
  }
 })
 if(outcome==='cancelled')return false
 cue(r.bow?'arrow':'swing')
 let src=against?f:h,dst=against?h:f
 const motion=scene?.strike?.(src,dst,r.bow,r.damage)
 await wait(mix.fast?110:211)
 feedback(dst,r.damage?'−'+r.damage+' PV':'Bloqueio',r.damage?'hurt':'safe')
 cue(r.damage?'hit':'block');record(s,title+' · '+result)
 await motion

 if(against){
  if(r.damage){
   if(kind(s,f)==='g'&&h.cheese){h.cheese--;s.wheel++;record(s,'A barata roubou um queijo.')}
   wound(h,r.damage)
  }
  return
 }
 if(!r.damage)return
 f.hp=Math.max(0,f.hp-r.damage)
 if(f.hp)return
 if(h.t===4){h.cheese++;if(['r','e'].includes(kind(s,f))&&s.wheel)s.wheel--}
 if(s.room===2&&!s.maggie&&['g','b'].includes(kind(s,f))){
  const n=die(),ok=!!dice[n].star
  await toss({title:'Maggie',label:'Chamar atenção',a:[n],result:ok?'Maggie ouviu!':'A barata volta à bancada',custom:{caption:'UMA ESTRELA',jade:{good:n=>dice[n].star}}})
  if(ok){s.maggie=true;s.limit++;record(s,'Maggie se tornou aliada. Limite ampliado.');cue('win');flash('Maggie ajudou o grupo! +1 página.')}
  else{
   const free=[0,1,2].find(p=>occupancy(s,p)<4)
   if(free!=null){f.hp=1;f.p=free}
   h.stun=true;let t=live(s).find(v=>v.t===3&&v!==h);if(t)t.cheese++;flash('O esfregão de Maggie derrubou '+name(h)+'.')}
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
  }else s.turn.back=h.p
  cue('steps',path.length)
  for(const i of path){
   h.p=i;draw(path.length>1?"Run":"Walk")
   follow(h,scene?.pace?.(path.length)??160)
   await wait(scene?.pace?.(path.length)??160)
   if(s.traps.includes(i)&&h.t!==5&&s.float==null){
    delete s.turn.back
    const a=Array.from({length:h.t===2?Math.max(roster[h.t][4],roster[h.t][5]):roster[h.t][5]},die)
    const safe=a.some(n=>dice[n].star)
    await toss({title:name(h),label:'Ratoeira',a,result:safe?'Escapou':'Disparou',custom:{caption:'UMA ESTRELA PARA ESCAPAR',jade:{good:n=>dice[n].star}}})
    if(safe)continue
    await scene?.snap?.(i);cue('clack')
    s.traps=s.traps.filter(j=>j!==i);h.cheese++;h.stun=true
    const t=live(s).find(v=>v.t===3&&v!==h);if(t)t.cheese++
    wound(h,1);record(s,'Ratoeira · '+name(h)+' ganhou 1 queijo e sofreu 1 ferimento.')
    if(!await resolve())return pass()
    return
   }
  }
 }else if(v&&occupancy(s,p)>=4)return flash(footprint(v.kind)===4?bug(v)+' ocupa a casa inteira. Ataque de uma casa vizinha.':'Casa cheia.')
 else if(v)return flash(bug(v)+' · '+(s.turn.acted?'Ação já usada.':'Aproxime-se para atacar.'))
 else if(live(s).some(t=>t.p===p))return inspect(live(s).find(t=>t.p===p))
 else return flash(moveGoal(p)&&!foes(s).length?objective():'Escolha uma casa marcada ou um alvo vermelho.')
 if(book===5&&h.hp&&stageV(s).marks.includes(h.p)){
  cue('magic');feedback(h,s.room===7?'Selo ativo':s.room===6?'Botão ativo':'Passagem','safe')
 }
 if(kindle(s,h)){
  cue('magic')
  const msg='Braseiro '+s.lit.length+'/2'+(boss(s)?' · Defesa da Tecelã −1':' · Sinal aceso')
  record(s,msg);flash(msg)
 }
 const captured=!h.hp
 if(await resolve())return
 if(captured)return pass()
 busy=false;update()
}
async function enemies(){
 const slowed=s.slow;s.slow=false
 const used=new Set()
 const dist=f=>Math.min(...live(s).map(h=>routes(s,f.p)[h.p].length))
 for(const f of foes(s).sort((a,b)=>dist(a)-dist(b))){
  if(!live(s).length)break
  if(!f.hp)continue
  const fallen=f.stun;f.stun=false
  const roach=['b','g'].includes(kind(s,f))
  if(s.grape&&['r','e'].includes(kind(s,f))&&f.p===s.grape.p&&!live(s).some(h=>h.p===f.p)){
   const mice=live(s).sort((a,b)=>s.sequence.indexOf(a.t)-s.sequence.indexOf(b.t))
   const size=h=>mice.filter(v=>v.p===h.p).length
   mice.sort((a,b)=>size(b)-size(a))
   grapeHit(s.grape.id,mice[0].p);draw();if(await resolve())return
   continue
  }
  if(!s.grape&&s.room===2&&f.p<3&&s.counter>0&&['g','b'].includes(kind(s,f))&&!live(s).some(v=>v.p<3)){
   if(dice[die()].cheese){s.counter--;s.wheel++;record(s,'Barata comeu um queijo. Restam '+s.counter+' na bancada.')}
   continue
  }
  await follow(f,mix.fast?180:350,true)
  const options=priority(s,f)
  let h=options[0]
  if(!h)continue
  let n=fallen?0:dice[die()].steps
  if(s.room===3&&n===1&&f.p!==0){
   await crowAttack(f);f.hp--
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
  for(const p of steps){
   if(live(s).some(v=>v.p===f.p)||occupancy(s,p)+footprint(f.kind)>4)break
   f.p=p;draw(gait)
   const duration=gait?(scene?.pace?.(steps.length)??175):175
   follow(f,duration)
   await wait(duration)
  }
  if(bait&&f.p===bait.p)continue
  h=priority(s,f,used).find(v=>routes(s,f.p)[v.p].length<=1)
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
async function pass(){
 const u=actor()
 if(u?.hp&&water(s,u.p)&&s.float==null){
  const next=downstream(s,u.p)
  if(next<0){wound(u,u.hp);flash('A correnteza levou '+name(u)+'.')}
  else if(next!==u.p){u.p=next;record(s,'A correnteza arrastou '+name(u)+'.')}
 }
 busy=true;mode='walk';s.order.shift();s.turn=null
 s.order=s.order.filter(i=>i==='foes'?foes(s).length:s.team.find(h=>h.t===i).hp)
 if(!s.order.length){
  s.round++;if(!foes(s).length)s.wheel++
  s.order=[...s.sequence].filter(i=>i==='foes'?foes(s).length:s.team.find(h=>h.t===i).hp)
 }
 if(!await resolve())run()
}
function exitOptions(){
 const dest=exitFor(s)
 if(dest==null)return
 const stay=[['Continuar nesta sala',leave],['Encerrar turno aqui',pass]]
 if(dest==='forkV')return modal('Duas passagens','<p>O sinal vem da forja. A água fria enfraquece a guardiã. Nos túneis, uma mola pode atrasar o relógio.</p>',[
  ['Esgoto · −2 PV da guardiã',()=>next(1)],['Túneis · +1 página',()=>next(4)],...stay
 ],'O CORAÇÃO DE COBRE')
 const label=dest==='win'&&guardian(s)?'Libertar a guardiã':dest==='win'?'Concluir capítulo':typeof dest==='number'?'Ir para '+maps[dest].name:
  dest==='clasp'?'Soltar fecho':dest==='arrow'?'Escolher alvo':'Escolher chama'
 const choices=[[label,advance]]
 if(dest===2&&live(s).some(v=>v.p===0))choices.push(['Seguir ao norte',()=>next(5)])
 modal('O que fazer agora?', '<p>Você pode ficar e usar as ações disponíveis ou passar a vez sem sair da sala.</p>',[...choices,...stay],map(s).name)
}
function advance(){
 const dest=exitFor(s)
 if(dest==='spark'){
  const light=c=>{if(!choose(s,c))return;cue('magic');record(s,c==='blue'?'Chama azul · A Tecelã perde 2 PV.':'Chama dourada · Proteção para todos.');next(5)}
  return modal('Uma chama, dois destinos','<div class="lantern29"></div><p>A chama dourada concede dois dados extras na próxima defesa de cada herói. A azul queima os fios do ninho e reduz a vida inicial da Tecelã de 5 para 3.</p>',[['Dourada · Proteger',()=>light('gold')],['Azul · Enfraquecer',()=>light('blue')],['Voltar',()=>{}]],'A CENTELHA')
 }
 if(dest==='arrow'){
  const shoot=choice=>{fireArrow(s,choice);cue('arrow');next(0)}
  return modal('Uma flecha, dois alvos',pic(5)+'<p>Trave o portão para ganhar uma página ou derrube a lanterna para atrair dois guardas para fora da prisão.</p>',[['Portão · +1 página',()=>shoot('delay')],['Lanterna · −2 guardas',()=>shoot('lure')],['Voltar',()=>{}]],'O SINO DE VIGIA')
 }
 if(dest==='clasp'){
  const n=releaseClasp(s)
  if(!n)return
  cue('clack')
  if(n===2)return next(3)
  delete s.turn.back
  update();flash('Primeiro fecho solto · Falta um')
  return
 }
 if(dest==='win'){s.over='win';return finish()}
 if(dest===null)return
 if(dest===2){
  s.tunnelCard=s.encounter;s.tunnelTraps=[...s.traps]

 }
 if(book===2)record(s,s.room===6?'A chave abriu a sala das runas.':'O piso se abriu sobre o ninho.')
 next(dest)
}
function next(n){s.choice=false;enter(s,n);zoom=1;fit();cue('loot');run()}
function finish(){
 busy=false;update();const win=s.over==='win';cue(win?(book===3?'bell':'win'):'loss')
 if(book===5){
  const freed=win&&!!guardian(s)
  const ending=freed?'Os três selos cedem. A centopeia se desenrola e, com uma delicadeza que ninguém esperava, devolve a Lily a primeira lanterna. Desta vez, as três piscadas querem dizer obrigada.':win?'O último elo se parte. A forja esfria e as janelas de Barksburg voltam a brilhar. Lily espera pelas três piscadas. Elas não vêm.':live(s).length?'O relógio deu a última volta. A passagem se fechou.':'A companhia foi capturada antes de parar a forja.'
  return modal(freed?'Três piscadas':win?'O silêncio da forja':'A última volta',place(s.room)+'<p>'+ending+'</p><p class="status">'+(s.routeV===1?'Rota da água':s.routeV===4?'Rota seca':'O chamado')+' · Página '+s.page+' de '+s.limit+'</p>',[['Livro de campanha',()=>campaign(6)],['Jogar novamente',()=>select()],['Início',home]],'CAPÍTULO V · '+(win?'VITÓRIA':'DERROTA'))
 }
 if(book===4)return modal(win?'A última janela':'No escuro',(win?'<div class="lantern29"></div>':place(s.room))+'<p>'+(win?'A lanterna se abre e os vaga-lumes sobem em espiral. Do outro lado do vale, a última janela de Barksburg enfim se ilumina. Lily conta os pontos de luz. Um deles pisca em resposta.':live(s).length?'A ampulheta se esgotou antes do resgate.':'A Tecelã capturou a companhia.')+'</p><p class="status">Página '+s.page+' de '+s.limit+'</p>',[...(win?[['Capítulo V',()=>openBook(5)]]:[]),['Campanha',()=>campaign(7)],['Início',home]],'CAPÍTULO IV · '+(win?'VITÓRIA':'DERROTA'))
 if(book===3)return modal(win?'Barksburg ouviu!':'O sino se calou',place(s.room)+'<div class="survivors">'+live(s).map(h=>pic(h.t)).join('')+'</div><p>'+(win?'A linha de Lily estica. O primeiro toque acorda os sentinelas. Ao segundo, as pontes já estão recolhidas. Ao terceiro, uma centena de lanternas responde das janelas.':live(s).length?'A patrulha chegou antes do aviso. A ampulheta alcançou a página '+s.limit+'.':'A patrulha capturou todo o grupo.')+'</p><p class="status">Página '+s.page+' de '+s.limit+'</p>',[...(win?[['Capítulo IV',()=>openBook(4)]]:[]),['Campanha',()=>campaign(5)],['Início',home]],'CAPÍTULO III · '+(win?'VITÓRIA':'DERROTA'))
 if(book===2)return modal(win?'Lily está livre!':'O resgate falhou',place(s.room)+'<div class="survivors">'+s.team.map(h=>pic(h.t)).join('')+(win?pic(5):'')+'</div><p>'+(win?'Um fio se rompe. A teia cede e Lily salta para o chão. “A próxima flecha vai com uma corda”, promete ela. Os cinco voltam juntos para a árvore.':live(s).length?'A ampulheta chegou ao limite.':'Todos foram capturados.')+'</p><p class="status">Página '+s.page+' de '+s.limit+'</p>',[...(win?[['Capítulo III',()=>openBook(3)]]:[]),['Campanha',()=>campaign(6)],['Início',home]],'CAPÍTULO II · '+(win?'VITÓRIA':'DERROTA'))
 modal(win?'A salvo na árvore':'Fim da fuga',place(win?3:s.room)+'<div class="survivors">'+s.team.map(h=>pic(h.t)).join('')+'</div><p>'+(win?'Os quatro heróis alcançaram o abrigo. '+(s.maggie?'Maggie agora é uma aliada.':''):(live(s).length?'A ampulheta chegou ao limite.':'Todos foram capturados.'))+'</p><p class="status">Página '+s.page+' de '+s.limit+' · '+map(s).name+'</p>',[...(win?[['Capítulo II',()=>openBook(2)]]:[]),['Início',home],['Jogar novamente',()=>campaign(0)]],'CAPÍTULO 1 · '+(win?'VITÓRIA':'DERROTA'))
}
async function run(){
 busy=true;mode='walk';save();draw()
 if(s.over)return finish()
 if(s.wheel>=6&&await resolve())return

 if(s.intro){
  if(book===5){
   const here=stageV(s)
   const trail=['O chamado',s.routeV===1?'Esgoto':s.routeV===4?'Túneis':'Duas rotas','A forja'].map((label,i)=>'<span class="'+(i===(s.room===6?0:s.room===7?2:1)?'here':'')+'">'+label+'</span>').join('')
   return modal(map(s).name,place(s.room)+'<div class="journey">'+trail+'</div><p>'+here.intro+'</p><p class="lesson14">'+here.rule+'</p>',[['Entrar',()=>{s.intro=false;run()}],['Início',home]],'V · '+here.label)
  }
  if(book===4){
   const here=lightLeg(s)
   const trail=lights.map(l=>'<span class="'+(here===l?'here':'')+'">'+l.label+'</span>').join('')
   const detail=s.room===7?'Libertem os vaga-lumes antes da página '+s.limit+'.':s.room===5?'Os braseiros podem ser acesos durante o combate.':'A Tecelã ocupa uma casa inteira. Ataque de uma casa vizinha ou à distância. Ela começa com '+boss(s).hp+' PV e 2 dados de defesa. Itens de ataque tiram 1 PV dela.'
   return modal(map(s).name,(s.room===8?'<div class="boss29">'+creature(6)+'</div>':place(s.room))+'<div class="journey">'+trail+'</div><p>'+here.intro+'</p><p class="lesson14">'+detail+'</p>',[['Entrar',()=>{s.intro=false;run()}],['Início',home]],'CAPÍTULO IV · SALA '+(lights.indexOf(here)+1)+' DE 3')
  }
  if(book===3){
   const leg=watch.indexOf(stage(s))
   const path=watch.map(m=>'<span class="'+(m.room===s.room?'here':'')+'">'+m.label+'</span>').join('')
   const note=leg===1?(s.shot==='delay'?'Portão travado · uma página extra.':'A lanterna caiu · dois guardas deixaram a prisão.'):'Toque o sino antes da página '+s.limit+'. Cada captura ou roda de queijo cheia avança a ampulheta.'
   return modal(map(s).name,place(s.room)+'<div class="journey">'+path+'</div><p>'+stage(s).intro+'</p><p class="lesson14">'+note+'</p>',[['Entrar',()=>{s.intro=false;run()}],['Início',home]],'CAPÍTULO III · SALA '+(leg+1)+' DE 3')
  }
  if(book===2){
   const m=map(s)
   const path=rescue.map((id,i)=>'<span class="'+(s.room===id?'here':'')+'">'+['Chave','Runas','Teia'][i]+'</span>').join('')
   return modal(m.name,place(s.room)+'<div class="journey">'+path+'</div><p>'+m.intro+'</p><p class="lesson14">'+(s.room===6?'Resgate Lily antes da página '+s.limit+'. Cada captura ou roda de queijo cheia avança a ampulheta.':'Mantenha um herói em cada marca e toque em “'+rescueAction()+'”.')+'</p>',[['Entrar',()=>{s.intro=false;run()}],['Início',home]],'CAPÍTULO II · SALA '+(s.room-5)+' DE 3')
  }
  const returning=s.room===4&&s.kitchen
  const story=returning?'De volta aos túneis. Siga pela passagem ao norte para chegar à entrada do túnel.':map(s).intro
  const leg=itinerary.indexOf(s.room)
  const header='PEÇA '+(Math.floor(leg/2)+1)+' DE 3 · '+(['FRENTE','VERSO','VERSO','FRENTE','VERSO','FRENTE'][leg])
  return modal(map(s).name,place(s.room)+'<div class="journey">'+['Guarda','Esgoto','Túneis','Cozinha','Entrada','Pátio'].map((n,i)=>'<span class="'+(i===leg?'here':'')+'">'+n+'</span>').join('')+'</div><p>'+story+'</p>'+(s.room===0?'<p class="lesson14">Fuja antes da página '+s.limit+'. Cada captura ou roda de queijo cheia avança a ampulheta.</p>':s.room===3?'<p class="lesson14">Fora da árvore, tirar 1 no movimento atrai o corvo.</p>':'')+'<p class="guide">Primeiro na trilha · '+(s.order[0]==='foes'?'Inimigos':name(actor()))+'</p>',[['Entrar',()=>{s.intro=false;run()}],['Início',home]],header)
 }
 if(s.encounter.pending)return encounterView(true)
 if(s.order[0]==='foes'){if(!foes(s).length)return pass();await wait(260);return enemies()}
 let h=actor()
 await follow(h,mix.fast?220:440,true)
 if(!s.turn){
  if(s.float===h.t)s.float=null
  let face=die(),roll=dice[face].steps,steps=roster[h.t][5]+roll
  if(h.stun){steps=0;h.stun=false}
  let crow=s.room===3&&roll===1&&h.p!==0
  await toss({title:name(h),label:'Movimento',move:true,first:s.round===1&&s.room===0&&!s.team.some(v=>v.rolled),a:[face],result:crow?'Corvo · −1 PV':steps?steps+' passos':'Derrubado',custom:{caption:'AGILIDADE '+roster[h.t][5]+' + DADO'}})
  h.rolled=true;s.turn={steps,acted:false,moved:!steps}
  if(crow){await crowAttack(h);record(s,'O corvo atingiu '+name(h)+' · −1 PV');wound(h,1);let captured=!h.hp;if(await resolve())return;if(captured)return pass()}
 }
 busy=false;update()
}
$('loading').remove()
document.body.classList.toggle('numbers',!!mix.numbers)
home()
showStudio(mix.muted?0:mix.fx,()=>{studioDone=true;score(null)})

