import {faces as dice,printFace,describe} from './faces.js'
import {badge,atlas} from './emblems.js'
import {toss} from './roll.js?v=9'
import {mix,configure,cue} from './sound.js?v=5'
import {itinerary,walkPaths,exitFor,track,water,bank,map,maps,roster,deck,canUse,die,shuffle,live,foes,record,routes,equipment,rollCombat,start,enter} from './chapter.js?v=10'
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
function soundIcon(){
 $('sound').innerHTML=icon(mix.muted||!mix.music&&!mix.fx?'mute':'sound')
}
function settings(back){
 modal('Ajustes','<div id="mix"><label>Música <output>'+mix.music+'%</output><input type="range" min="0" max="100" value="'+mix.music+'" id="music"></label><label>Efeitos <output>'+mix.fx+'%</output><input type="range" min="0" max="100" value="'+mix.fx+'" id="fx"></label><label>Silenciar tudo<input id="muted" type="checkbox"></label><label>Rolagem rápida<input id="fast" type="checkbox"></label><label>Resumir ataques inimigos<input id="brief" type="checkbox"></label><label>Mostrar custo em todas as casas<input id="numbers" type="checkbox"></label></div><p>Toque para pular o giro. O resultado fica na tela até você continuar.</p>',[['Pronto',typeof back==='function'?back:()=>{}]])
 if(typeof back==='function')escapeTo=back
 for(const k of ['music','fx']){
  $(k).oninput=()=>{configure(k,+$(k).value);$(k).previousElementSibling.value=mix[k]+'%';soundIcon()}
 }
 $('fx').onchange=()=>cue('clack')
 for(const k of ['muted','fast','brief','numbers']){
  $(k).checked=mix[k];$(k).onchange=()=>{configure(k,$(k).checked);document.body.classList.toggle('numbers',!!mix.numbers);soundIcon()}
 }
}
soundIcon();$('sound').onclick=settings
$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{flash('Tela cheia indisponível neste navegador.')}}
document.querySelectorAll('[data-icon]').forEach(el=>{el.innerHTML=icon(el.dataset.icon);if(el.title)el.setAttribute('aria-label',el.title)})
for(let i=0;i<85;i++)$('stars').insertAdjacentHTML('beforeend','<i style="top:'+Math.random()*100+'%;left:'+Math.random()*100+'%;animation-delay:-'+Math.random()*9+'s"></i>')
const key='barksburg-fan-1',dialog=$('popup'),wait=ms=>new Promise(r=>setTimeout(r,ms))
let s,busy=false,mode='walk',timer,zoom=1,tx=0,ty=0
try{s=JSON.parse(localStorage.getItem(key))}catch{}
// Keep existing inventories and stable room ids. Only the obsolete Pipes board has no equivalent cells.
if(s&&s.routeVersion!==10){
 if(s.room===1&&!s.over){
  enter(s,1);s.choice=false
  record(s,'A antiga galeria foi substituída. A travessia recomeça no Esgoto.')
 }
 s.routeVersion=10
}
const save=()=>{try{localStorage.setItem(key,JSON.stringify(s))}catch{}}
const actor=()=>s.team.find(h=>h.t===s.order[0])
const name=h=>roster[h.t][0],bug=()=>s.room===2?'Barata':'Rato guerreiro',enemy=()=>badge(s.room===2?'insect':'rat')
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
let coverOpen=false,escapeTo=null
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
 coverOpen=true
 const saved=s&&!s.over
 const btn=(id,symbol,label,sub,primary=false)=>'<button id="'+id+'" class="leaf '+(primary?'primary':'')+'">'+symbol+'<span>'+label+(sub?'<small>'+sub+'</small>':'')+'</span>'+icon('next')+'</button>'
 screen('cover','<div class="coverBody"><div class="royal">'+badge('crown')+'</div><h2>Mice <i>&amp;</i> Mystics</h2><p class="tagline">Fuga para Barksburg</p><div class="homeLinks">'+
 (saved?btn('continue',icon('flag'),'Continuar',map(s).name+' · Rodada '+s.round,true):'')+
 btn('campaign',icon('book'),'Campanha',saved?'Capítulo I':'Capítulo I · Uma fuga pelo castelo',!saved)+
 '<div class="twins"><button id="codex">'+icon('bag')+' Compêndio</button><button id="options">'+icon('sound')+' Ajustes</button></div></div></div><div class="bottomNote">Adaptação de fã　·　<a href="./farois.html">Brasa &amp; Bigodes</a></div>',{continue:resume,campaign:()=>campaign(),codex:()=>codex(),options:()=>settings(home)})
}
function campaign(n=s?.room??0){
 const saved=s&&!s.over
 const stops=itinerary.map((i,j)=>'<button aria-pressed="'+(i===n)+'" data-stop="'+i+'"><span>'+['I','II','III','IV','V','VI'][j]+'</span><strong>'+maps[i].name+'</strong><small>'+(saved&&s.room===i?'Você está aqui':['Peça 1 · Frente','Peça 1 · Verso','Peça 2 · Verso','Peça 2 · Opcional','Peça 3 · Verso','Peça 3 · Frente'][j])+'</small></button>').join('')
 screen('campaign','<div class="folio"><button class="goBack" id="back">‹　Início</button><small>LIVRO DE CAMPANHA　·　CAPÍTULO I</small><h2>Fuga para Barksburg</h2><div class="spread"><div class="stops">'+stops+'</div><div class="roomPrint">'+place(n)+'<p>'+maps[n].intro+'</p></div></div><div class="chapterActions">'+(saved?'<button id="continue" class="primary">Continuar partida</button>':'')+'<button id="new" class="'+(saved?'':'primary')+'">'+(saved?'Novo grupo':s?.over?'Jogar novamente':'Escolher heróis')+icon('next')+'</button></div></div>',{back:home,continue:resume,new:()=>select()},home)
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
 dialog.querySelectorAll('[data-person]').forEach(b=>b.onclick=()=>characters(+b.dataset.person))
}
const villains=[
 ['Rato guerreiro','A patrulha se aproxima dos heróis para atacar de perto. Na sala da guarda, elimine os três antes de explorar a grade.'],
 ['Barata','Na cozinha, cada barata derrotada dá uma chance de chamar a atenção de Maggie. O grupo pode optar por evitar a sala.'],
 ['Rato de elite','Um soldado de armadura. Sua carta de iniciativa indica que ele sobe uma posição depois de atacar.'],
 ['Capitão Vurst','Comandante dos ratos. Seus soldados tornam os ataques do capitão mais perigosos.'],
 ['Brodie','O gato do castelo. Suas duas cartas de iniciativa representam a perseguição e o bote.'],
 ['Centopeia','Uma mordida pode deixar o herói atordoado.'],
 ['Aranha','As feridas causadas pelas presas da aranha são venenosas.'],
 ['Skitter-Clak','Além das mandíbulas, a criatura usa uma couraça que pode bloquear mais de um golpe.'],
 ['Vanestra','Suas cartas de iniciativa representam convocação, encantamento, veneno e teia.']
]
function creature(i){return '<span class="creature9" style="background-position:'+i%3*50+'% '+Math.floor(i/3)*50+'%"></span>'}
function beasts(i){
 panel('collection beasts9','<button class="return9" data-back>‹ Compêndio</button><div class="zoo9">'+villains.map(([n],j)=>'<button aria-label="'+n+'" aria-pressed="'+(j===i)+'" data-beast="'+j+'">'+creature(j)+'</button>').join('')+'</div><div class="reader9">'+creature(i)+'<div><small>'+(i<2?'No capítulo I':'Somente no acervo')+'</small><h2>'+villains[i][0]+'</h2><p>'+villains[i][1]+'</p></div></div>',codex)
 dialog.querySelectorAll('[data-beast]').forEach(b=>b.onclick=()=>beasts(+b.dataset.beast))
}
function tokens(i=0){
 const art=k=>k==='nez'?'<span class="portrait oldNez"></span>':badge(k)
 const [k,name,category,desc]=atlas[i]
 screen('codex','<div class="folio"><button class="goBack" id="back">‹　Compêndio</button><small>GUIA DA MESA</small><h2>Marcadores</h2><div class="gloss">'+atlas.map(([t,n],j)=>'<button data-entry="'+j+'" aria-pressed="'+(i===j)+'">'+art(t)+'<span>'+n+'</span></button>').join('')+'</div><div class="detail">'+art(k)+'<div><small>'+category+'</small><h3>'+name+'</h3><p>'+desc+'</p></div></div></div>',{back:codex},codex)
 dialog.querySelectorAll('[data-entry]').forEach(el=>el.onclick=()=>tokens(+el.dataset.entry))
}
function begin(ids){
 const startGame=()=>{coverOpen=false;s=start(ids);cue('loot');run()}
 if(!s||s.over)return startGame()
 modal('Recomeçar a fuga?','<p>O novo grupo vai substituir a partida salva em '+map(s).name+'.</p>',[['Manter partida',()=>select(ids)],['Recomeçar',startGame]])
 escapeTo=()=>select(ids)
}
document.addEventListener('keydown',e=>{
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
function select(ids=[0,1,2,3]){
 const picks=roster.map(([n,c],i)=>{
  const chosen=ids.includes(i)
  return '<button class="pick p'+i+(chosen?' chosen':'')+'" aria-pressed="'+chosen+'" data-t="'+i+'" style="--pos:' +atlasPos(i)+'"><span class="painting"></span><span class="badge">'+(i===5?icon('book'):chosen?'✓':'+')+'</span><b>'+n+'</b><em>'+c.split(' •')[0]+'</em></button>'
 }).join('')
 modal('Escolha quatro heróis','<div class="ruling"><span>Companhia</span> <b>'+ids.length+' / 4</b></div><div id="choose">'+picks+'</div><p class="fine">Toque para trocar os heróis. A ficha de Lily está disponível para consulta.</p>',[['Iniciar fuga',()=>begin(ids)],['Voltar',()=>campaign()]],'CAPÍTULO I',true)
 escapeTo=()=>campaign()
 dialog.querySelector('.cta').disabled=ids.length!==4
 dialog.querySelectorAll('.pick').forEach(b=>b.onclick=()=>{
  let i=+b.dataset.t
  if(i===5)return panel('collection',sheet(5)+'<h2>'+roster[5][8]+'</h2><p>'+roster[5][9]+'</p><p>Disponível apenas para consulta neste capítulo.</p><button class="gold9" data-back>Voltar</button>',()=>select(ids))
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
const catalogue='Cajado de proteção|Peitoral de casca de noz|Palitos|Tesouro do funileiro|Maça de Tilda|Adagas de arremesso|Elmo de dedal|Eles sabem que estamos aqui|Eles sabem que estamos aqui|Teleporte|Elo de caudas|Elo de caudas|Elo de caudas|Chicote|Invocar gato|Queijo roubado|Lança|Lâmina da tristeza|Lentidão|Adaga cortante|Inseto estridente|Capa mutável|Varinha ardente|Anel da lembrança|Anel da força felina|Descanso|Queijo envenenado|Planos revelados|Martelo de Nez|Tomo místico|Lâmina mística|Queijo mofado|Cajado de Maginos|Cajado da sorte|Elmo da sorte|Arco longo|Arco de Lily|Levitar|Peitoral de couro|Peitoral de couro|Peitoral de couro|Invocar golem de queijo|Cobertura intensa|Cobertura intensa|Sacrifício heroico|Curar todos|Martelo de Nandon|Uva|Uva|Armadura de escamas|Agulha e linha|Amuleto instável|Arco encantado|Disfarces|Garfo de mesa|Determinação|Resgate desesperado|Adagas|Adagas|Espada de Collin|Escudo de moeda|Granada mecânica|Morde-garras|Reserva de queijo|Reserva de queijo|Erva de gato|Escudo de botão|Elmo de bolota|Elixir do infortúnio|Emboscada'.split('|')
const original=[30,22,27,37,24,66]
const kits=[[59,38],[32],[28],[4,38],[57],[36]]
const relic=i=>'<span class="relic" style="--art:'+atlasPos(i)+'"></span>'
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
 panel('collection','<button class="return9" data-back>‹ Voltar</button><h2>Cartas de busca</h2><div class="shelf"><button id="used" aria-pressed="'+!all+'">Na partida · 6</button><button id="all" aria-pressed="'+all+'">Acervo · '+new Set(catalogue).size+'</button></div>'+(all?'<input id="filter9" type="search" placeholder="Pesquisar pelo nome" aria-label="Pesquisar carta"><p>Ilustrações de referência. Cartas repetidas aparecem uma vez.</p>':'')+'<div id="tiles9"></div>',back)
 $('used').onclick=()=>gallery(back)
 $('all').onclick=()=>gallery(back,true)
 const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
 function render(){
  const list=all?catalogue.map((n,i)=>i).filter(i=>catalogue.indexOf(catalogue[i])===i&&norm(catalogue[i]).includes(norm(query))):original
  $('tiles9').innerHTML=list.map(i=>{
   const j=original.indexOf(i)
   return '<button data-ref="'+i+'">'+(j<0?gear(i):relic(j))+'<b>'+catalogue[i]+'</b></button>'
  }).join('')||'<p>Nenhuma carta encontrada.</p>'
  dialog.querySelectorAll('[data-ref]').forEach(b=>b.onclick=()=>{
   const i=+b.dataset.ref,j=original.indexOf(i),pos=dialog.scrollTop,go=()=>gallery(back,all,query,pos)
   if(j>=0)return showItem(j,null,false,null,go)
   panel('collection','<button class="return9" data-back>‹ Acervo</button><h2>'+catalogue[i]+'</h2>'+gear(i)+'<p>Ilustração do acervo · Fora do baralho desta partida</p>',go)
  })
 }
 if(all){$('filter9').value=query;$('filter9').oninput=e=>{query=e.target.value;render()}}
 render();dialog.scrollTop=scroll
}
function showItem(i,h,found=false,page=null,back=found?leave:()=>inspect(h)){
 const [kind,ic,bonus,desc,req,color]=treasures[i],own=h&&h===actor()&&h.hp&&h.items.includes(i),usable=h&&canUse(i,h.t)
 const actions=[]
 const armed=h&&(h.weapon===i||i>3&&usable)
 let state=!h?'Baralho de busca':i===2?(page===s.page?'Já na primeira página':'Página '+page+' → '+s.page):armed?'Equipado por '+name(h):'Na mochila de '+name(h)
 const apply=(msg,fx='clack')=>{record(s,msg);cue(fx);update();dialog.close();flash(msg)}
 if(own&&usable&&i===3)actions.push(['Ler pergaminho',()=>{delete s.turn.back;s.float=h.t;h.items=h.items.filter(v=>v!==3);apply('Levitação ativa até o próximo turno de '+name(h),'magic')}])
 if(own&&usable&&i<2)actions.push([armed?'Usar arma inicial':'Equipar',()=>{h.weapon=armed?-1:i;apply(name(h)+' equipou '+(armed?roster[h.t][7].split(' · ')[0]:deck[i][0]))}])
 const allies=own?live(s).filter(v=>v!==h&&canUse(i,v.t)):[]
 const near=v=>routes(s,h.p)[v.p].length<=1
 const give=v=>{
  delete s.turn.back;h.items=h.items.filter(v=>v!==i);if(h.weapon===i)h.weapon=-1
  receive(v,i);apply(name(v)+' recebeu '+deck[i][0],'loot')
 }
 const title=deck[i][0]
 const art='<article class="item9 item'+i+'" style="--enamel:'+color+'"><div class="ribbon9">'+icon(ic)+kind+'</div>'+relic(i)+'<div class="paper9"><h2>'+title+'</h2><strong>'+bonus+'</strong><p>'+desc+'</p><div class="req9">'+req+'</div></div></article>'
 const recipients=allies.map(v=>'<button data-gift="'+v.t+'" '+(!near(v)?'disabled':'')+'>'+pic(v.t)+'<span>'+name(v)+'</span>'+(!near(v)?'<small>Distante</small>':'')+'</button>').join('')
 const info=!h||i===2?'':i===4&&usable&&equipment(h).ranged?'O bônus fica inativo enquanto você ataca à distância.':h!==actor()?'Gerencie no turno de '+name(h)+'.':allies.length&&!allies.some(near)?'Aproxime-se de um aliado para entregar.':!usable&&!allies.length?'Nenhum aliado disponível pode usar este item.':''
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
 const bag=h.items.map(i=>'<button data-card="'+i+'">'+relic(i)+'<div>'+deck[i][0]+'<small>'+(h.weapon===i||i>3&&canUse(i,t)?'Equipado':canUse(i,t)?'Disponível':'Para entregar')+'</small></div>›</button>').join('')
 const kitRow=kits[t].map((i,k)=>'<span class="'+(!k&&h.weapon>=0?'sheathed':'')+'">'+gear(i)+catalogue[i]+(!k&&h.weapon>=0?' · Guardada':'')+'</span>').join('')
 panel('dossier','<div class="profile9"><section>'+heroArt(t)+'<h2 class="sr9">'+n+'</h2><div class="life9">'+icon('heart')+h.hp+' / '+hp+icon('cheese')+h.cheese+'</div>'+stats(t)+'<div class="trait9"><b>'+skill+'</b><p>'+text+'</p></div></section><section class="gear9"><div class="total9">'+icon(e.ranged?'bow':'sword')+' Ataque '+e.atk+icon('shield')+' Defesa '+e.def+'</div><small>Equipamento inicial</small><div class="starter">'+kitRow+'</div><small>Mochila · '+h.items.length+'</small><div id="bag9">'+(bag||'<p>Use Buscar para encontrar cartas.</p>')+'</div><button class="gold9" data-back>Voltar à mesa</button></section></div>')
 dialog.querySelectorAll('[data-card]').forEach(b=>b.onclick=()=>showItem(+b.dataset.card,h))
}
function help(back){
 modal('Como jogar','<div class="list"><p><b>Câmera</b> · '+(scene?.fixed?'Vista leve com ângulo fixo. Use + e − para ajustar a escala e arraste para deslocar.':'Arraste para girar e inclinar. Use dois dedos ou a roda do mouse para ampliar. Com zoom, arraste para deslocar. O olho alterna a vista de cima e a seta circular restaura a câmera.')+'</p><p><b>Turno</b> · Passe o cursor ou segure um ponto dourado por meio segundo para consultar o percurso sem andar. Um toque rápido move o herói uma vez, antes ou depois da ação. O dado soma de 1 a 3 à agilidade. Uma casa comporta até quatro peças. Você pode atacar no mesmo espaço ou ao lado. O cajado e a varinha alcançam até quatro conexões.</p><p><b>Iniciativa</b> · Siga os retratos numerados. A faixa dourada mostra quem age, a verde indica quem vem depois e ✓ marca quem já jogou. Os inimigos do mesmo tipo agem juntos. Ao fim da rodada, a vez volta ao primeiro.</p><p><b>Esgoto</b> · Entrar na água encerra o movimento. Para subir na margem, tire uma estrela. Cada aliado na casa de destino dá um dado extra. A corrente leva quem termina o turno na água uma casa para baixo. Se sair do mapa, o herói é capturado.</p><p><b>Combate</b> · Espadas acertam de perto e arcos à distância. Escudos cancelam acertos. Queijos dos heróis pagam poderes. Os dos inimigos enchem a roda. A estrela de busca aparece em três faces.</p><p><b>Explorar</b> · Sem inimigos, mande um herói até a marca dourada. No pátio todos devem entrar na árvore. O botão Correr dá outro movimento e gasta a ação.</p><p><b>Tempo</b> · A cada seis queijos inimigos, avance a ampulheta e receba reforços. Sem inimigos, cada rodada acrescenta um queijo à roda. Uma captura avança uma página. Os capturados retornam após limpar a sala. Se todos forem capturados ou a ampulheta atingir o limite, a fuga termina.</p><p><b>Adaptação</b> · As salas usam encontros fixos. Os encontros, o alcance e os poderes são simplificados. Há seis cartas de busca. Toque em um retrato para gerenciar os achados. A câmera oculta a interface para observar as miniaturas.</p></div>',[['Voltar',typeof back==='function'?back:()=>{}]])
 if(typeof back==='function')escapeTo=back
}
$('book').onclick=help
function place(n){
 if([1,4,5].includes(n))return '<div class="under10"><img src="board'+n+'.webp?v=12" alt="'+maps[n].name+'"></div>'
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
try{scene=(await import('./diorama.js?v=13')).diorama($('field'),$('board'))}catch(e){console.error(e)}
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
 return i===map(s).goal||(s.room===4&&!s.kitchen&&i===8)||(s.room===1&&i===12)
}
function objective(){
 if(s.room===1)return live(s).every(v=>bank(v.p))?'Saída azul à esquerda':'Na margem esquerda · '+live(s).filter(v=>bank(v.p)).length+'/4'
 if(s.room===4&&s.kitchen)return 'Siga para a saída norte.'
 return map(s).task
}
function initiative(h,go){
 const line=track(s),active=line.indexOf(s.order[0]),next=active<0?-1:line.indexOf(s.order.slice(1).find(id=>line.includes(id))??line[0])
 const title=i=>i==='foes'?(s.room===2?'Baratas':'Ratos'):roster[i][0]
 const node=$('party')
 node.setAttribute('aria-label','Iniciativa da rodada '+s.round)
 node.style.setProperty('--slots',line.length)
 const then=next===0?'Abre a próxima rodada':'A seguir'
 node.innerHTML='<small>INICIATIVA · RODADA '+s.round+'</small>'+line.map((id,j)=>{
  const v=s.team.find(u=>u.t===id),now=j===active,soon=!now&&j===next,done=!s.order.includes(id)
  const label=now?'Agora':soon?next===0?'Reinicia':'A seguir':done?'Jogou':''
  const details=v?'<div class="hp">'+Array.from({length:roster[v.t][6]},(_,i)=>'<b class="'+(i<v.hp?'live':'')+'">'+icon('heart')+'</b>').join('')+'</div>':'<div class="count10">× '+foes(s).length+'</div>'
  const cls=(now?' now':soon?' upcoming':'')+(done&&!soon?' played':'')
  return '<button class="hero '+(v?'p'+id:'host10')+cls+'" data-h="'+id+'" aria-label="'+(j+1)+'. '+title(id)+' · '+(soon?then:label)+'" '+(now?'aria-current="step"':'')+'><i class="rank10">'+(done&&!soon?'✓':j+1)+'</i>'+(v?pic(id):creature(s.room===2?1:0))+'<div><strong>'+title(id)+'</strong>'+details+'</div><span class="flag10">'+label+'</span>'+(v?'<span class="spark">'+icon('cheese')+' '+v.cheese+'</span>'+(v.stun?'<i class="statusStun">'+badge('stun')+'</i>':'')+(v.items.length?'<i class="bagDot">'+icon('bag')+'</i>':''):'')+'</button>'
 }).join('')
 for(const b of node.querySelectorAll('button'))b.onclick=()=>{
  if(!go)return
  if(b.dataset.h==='foes')return modal('Iniciativa', '<p>Todos os '+title('foes').toLowerCase()+' agem na mesma vez, um por um.</p><p>'+line.map((id,j)=>(j+1)+' · '+title(id)+(j===active?' — agora':j===next?' — '+then:'')).join('<br>')+'</p>')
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
  $('tip').textContent=s.float==null?'Ratoeira · Parar aqui causa 1 ferimento.':'Levitação · Pode passar pela ratoeira.'
 }
 $('board').children[i].classList.add('dest')
 for(let p of walkPaths(s,actor().p)[i]||[])$('board').children[p].classList.add('path')
}
function draw(){
 previousTip=null
 const m=map(s),h=actor(),turn=s.turn,go=!busy&&turn&&h&&!s.over,paths=h?routes(s,h.p):{},walks=h?walkPaths(s,h.p):{},range=h&&equipment(h).ranged?4:1
 $('title').textContent=m.name;$('chapter').textContent='CAPÍTULO 1　·　'+['PRISÃO','ESGOTO','OPCIONAL','FUGA','TÚNEIS','PASSAGEM'][s.room]
 let count=foes(s).length
 $('mission').innerHTML=exitReady()?(s.room===3?'Fuja pela árvore':exitFor(s)===2?'Ajude Maggie ou siga ao norte':'Explore a passagem'):count?(s.room===2?'Ajude Maggie':'Derrote a patrulha')+' <b>'+count+'</b>':objective()
 $('round').innerHTML=badge('hour')+'<span>Ampulheta</span><strong>'+s.page+' / '+s.limit+'</strong>'
 $('alarm').innerHTML='<div class="wheel" style="--deg:'+Math.min(6,s.wheel)*60+'deg"></div><span>Roda de queijo</span><strong>'+s.wheel+' / 6</strong>'
 $('alarm').title='Quando a roda enche, chegam reforços.'
 $('mission').title=m.task
 $('quest').classList.toggle('ally',s.maggie)
 initiative(h,go)
 for(let k of ['menu','book','log','sound','focus'])$(k).disabled=!go
 const field=$('board')
 field.style.backgroundSize=m.art.startsWith('under')?'100% 100%':'200% 200%'
 field.style.backgroundImage='url('+m.art+'.webp)'
 field.style.backgroundPosition=(m.q%2*100)+'% '+(m.q>1?100:0)+'%'
 field.innerHTML=m.pts.map(([x,y],i)=>{
  const party=live(s).filter(v=>v.p===i),guards=foes(s).filter(v=>v.p===i),occ=party.length+guards.length
  const attack=go&&!turn.acted&&guards.length&&paths[i].length<=range
  const walk=go&&!turn.moved&&i!==h.p&&walks[i]?.length<=turn.steps&&occ<4&&mode!=='attack'
  const goal=!count&&!occ&&moveGoal(i),trap=s.traps.includes(i)
  const front=(!scene||scene.fixed)&&m.pts.some(([a,b],j)=>b>y&&b-y<148&&Math.abs(a-x)<53&&live(s).concat(foes(s)).some(t=>t.p===j))
  let label=(attack?'Atacar':walk?'Mover '+paths[i].length:goal?'Saída':'Casa '+i)+' '+party.map(name).concat(guards.map(bug)).join(', ')
  if(trap)label+=s.float==null?' · Ratoeira, 1 ferimento':' · Ratoeira, levitando'
  let inner=party.map(v=>'<i class="token '+(h===v?'current':'')+'">'+pic(v.t)+'</i>').join('')+guards.map(()=>'<i class="token foe">'+enemy()+'</i>').join('')
  return '<button aria-label="'+label+'" data-p="'+i+'" style="left:'+x/7.68+'%;top:'+y/7.68+'%" class="spot '+(front?'front ':'')+(occ?'hasPiece ':'')+(party.includes(h)?'activePiece ':'')+(guards.length?'hostile ':'')+(trap?'bait ':'')+(goal?'goal ':'')+(attack?'target ':walk?'available ':'')+(occ>1?'stack ':'')+(occ>2?'crowd ':'')+'">'+'<span class="mark">'+(attack?icon('sword'):goal?'✦':walk?paths[i].length:'')+'</span><span class="fallback">'+inner+'</span>'+'</button>'
 }).join('')
 scene?.sync(s,h)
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
 $('tip').innerHTML=go?'<strong>'+name(h)+'</strong> · '+(exitReady()?exitFor(s)===2?'Suba para a cozinha ou ande até a saída norte.':'O grupo já pode avançar.':water(s,h.p)&&s.float==null&&!turn.moved?'Toque na margem para tentar sair da água.':mode==='attack'?(equipment(h).atk+(turn.boost?2:0))+' dados · '+(equipment(h).ranged?'Arco':'Espada')+' · Toque no alvo vermelho.':!turn.moved?(turn.acted?'Ação usada. Você ainda pode andar.':'Toque em um ponto para andar até '+turn.steps+' passos.') : !turn.acted?(field.querySelector('.target')?'Toque no inimigo em vermelho para atacar.':'Escolha uma ação ou corra mais uma vez.'):'Turno completo. Toque em Encerrar.'):(h?'Turno de '+name(h):'Turno dos inimigos')
 function button(id,label,ic,disabled,fn){
  let el=document.createElement('button');el.id=id;el.innerHTML=icon(ic)+label;el.disabled=!go||!!disabled;el.className=id==='end'?'next':id===mode&&!disabled?'on':'';el.onclick=fn;dock.append(el)
 }
 button('walk',turn?.moved?'Correr':'Mover','move',turn?.moved&&turn?.acted,()=>{if(turn.moved){delete turn.back;turn.acted=true;turn.moved=false}mode='walk';update()})
 button('attack','Atacar','sword',turn?.acted||!foes(s).length,()=>{if(!field.querySelector('.target'))return flash('Nenhum alvo a até '+range+(range===1?' casa.':' casas.'));mode=mode==='attack'?'walk':'attack';draw()})
 button('search','Buscar','search',turn?.acted||h?.searched||!s.deck.length,search)
 button('skill','Poder','star',turn?.acted,power)
 if(field.querySelector('.target'))$('attack').classList.add('ready')
 if(go&&turn.back!=null){
  const back=document.createElement('button')
  back.id='undo';back.innerHTML=icon('rotate')+' Desfazer'
  back.onclick=()=>{h.p=turn.back;turn.moved=false;delete turn.back;mode='walk';cue('steps',1);update()}
  $('tip').append(back)
 }
 if(turn?.boost)$('skill').classList.add('on')
 button('end',exitReady()?s.room===3?'Fugir':exitFor(s)===2?'Subir':s.room===2?'Descer':'Explorar':'Encerrar','next',false,()=>{if(exitReady())advance();else pass()})
}
function receive(h,i){
 if(i===2){s.page=Math.max(1,s.page-1);s.deck=shuffle([...s.deck,i]);return}
 h.items.push(i);if(i<2&&canUse(i,h.t))h.weapon=i
}
async function search(){
 let h=actor();busy=true;delete s.turn.back;s.turn.acted=true;mode='walk';draw()
 let n=die(),ok=!!dice[n].star
 await toss({label:'Busca',title:name(h),a:[n],result:ok?'Carta encontrada':'Nada encontrado',custom:{caption:'ENCONTRE UMA ESTRELA',jade:{good:n=>dice[n].star}}})
 busy=false
 if(!ok){feedback(h,'Nada aqui');record(s,name(h)+' não encontrou nada.');update();return}
 h.searched=true;let i=s.deck.shift(),page=s.page;receive(h,i)
 record(s,name(h)+' encontrou '+deck[i][0]);cue('loot');update()
 showItem(i,h,true,page)
}
function power(){
 let h=actor(),heal=h.t===3,targets=live(s).filter(v=>v.hp<roster[v.t][6])
 let text=heal?'Gaste 1 queijo para curar um ferimento de um aliado.':'Gaste 1 queijo para lançar dois dados extras no próximo ataque deste turno.'
 let actions=[['Voltar',()=>{}]]
 if(h.cheese&&heal)for(let v of targets)actions.unshift(['Curar '+name(v),()=>{delete s.turn.back;v.hp++;h.cheese--;feedback(v,'+1 PV','safe');s.turn.acted=true;cue('heal');update()}])
 if(h.cheese&&!heal&&!s.turn.boost)actions.unshift(['Preparar golpe',()=>{h.cheese--;s.turn.boost=true;feedback(h,'+2 dados','safe');cue('magic');update()}])
 modal(heal?'Cura':'Golpe reforçado','<div class="power9">'+pic(h.t)+'<div><b>'+name(h)+'</b><p>'+text+'</p></div></div><p>'+icon('cheese')+' '+h.cheese+' · '+(heal&&!targets.length?'Grupo saudável':s.turn.boost?'Golpe preparado':h.cheese?'Disponível':'Falta queijo')+'</p>',actions)
}
function wound(h,n){
 h.hp=Math.max(0,h.hp-n)
 if(!h.hp){if(s.float===h.t)s.float=null;s.page++;h.cheese=0;record(s,name(h)+' foi capturado. Avance uma página.')}
}
function resolve(){
 if(!live(s).length||s.page>=s.limit){s.over='loss';finish();return true}
 while(s.wheel>=6){
  s.wheel-=6;s.page++
  if(s.page>=s.limit){s.over='loss';finish();return true}
  const points=map(s).enemies.slice(0,2)
  for(let p of points){if(live(s).concat(foes(s)).filter(v=>v.p===p).length<4)s.foes.push({p,hp:1})}
  if(!s.sequence.includes('foes')){
   s.sequence.push('foes');s.order.push('foes')
  }
  record(s,'Reforços! Página '+s.page);flash('A roda encheu. Chegaram reforços!');cue('block')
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
 let r=rollCombat(s,h,against)
 const a={good:n=>dice[n][r.bow?'bow':'sword']}
 const d={good:n=>dice[n].shield}
 const title=against?bug()+' × '+name(h):name(h)+' × '+bug()
 const result=r.damage?(against?name(h):bug())+' −'+r.damage+' PV':'Sem dano'
 if(!against||!mix.brief)await toss({label:'Combate',title,a:r.a,d:r.d,result,custom:{battle:true,caption:r.bow?'ATAQUE · ARCO':'ATAQUE · ESPADA',def:'DEFESA · ESCUDO',hits:r.hits,blocks:r.blocks,cheese:r.a.concat(r.d).filter(v=>v===1).length,azure:d,ember:a,jade:a}})
 cue(r.bow?'arrow':'swing')
 let src=against?f:h,dst=against?h:f
 const motion=scene?.strike?.(src,dst,r.bow,r.damage)
 await wait(mix.fast?110:211)
 feedback(dst,r.damage?'−'+r.damage+' PV':'Bloqueio',r.damage?'hurt':'safe')
 cue(r.damage?'hit':'block');record(s,title+' · '+result)
 await motion
 if(against&&mix.brief)await wait(315)
 if(against){if(r.damage)wound(h,r.damage);return}
 if(!r.damage)return
 f.hp=0
 if(h.t===4){h.cheese++;if(s.room!==2&&s.wheel)s.wheel--}
 if(s.room===2&&!s.maggie){
  let n=die(),ok=!!dice[n].star||!foes(s).length
  if(ok){s.maggie=true;s.limit++;s.foes=[];record(s,'Maggie se tornou aliada. Limite ampliado.');cue('win');flash('Maggie ajudou o grupo! +1 página.')}
  else if(h.t!==2){h.stun=true;let t=live(s).find(v=>v.t===3&&v!==h);if(t)t.cheese++;flash('O esfregão de Maggie derrubou '+name(h)+'.')}
 }
}
async function tap(p,b){
 let h=actor(),v=foes(s).find(v=>v.p===p)
 if(b.classList.contains('target')){
  busy=true;mode='walk';delete s.turn.back;s.turn.acted=true;draw();await battle(h,v,false)
 }else if(b.classList.contains('available')){
  busy=true;s.turn.moved=true
  const path=walkPaths(s,h.p)[p]
  if(water(s,h.p)&&!water(s,p)&&s.float==null){
   delete s.turn.back
   const rolls=Array.from({length:1+live(s).filter(u=>u.p===p).length},die)
   const ok=rolls.some(n=>dice[n].star)
   await toss({title:name(h),label:'Sair da água',a:rolls,result:ok?'Na margem':'Continua na água',custom:{caption:'UMA ESTRELA PARA SUBIR',jade:{good:n=>dice[n].star}}})
   if(!ok){busy=false;update();return}
  }else s.turn.back=h.p
  cue('steps',path.length)
  for(const i of path){
   h.p=i;draw()
   if(i===p&&s.traps.includes(p)&&s.float==null){
    await wait(55)
    await scene?.snap?.(p)
    cue('clack')
   }else await wait(160)
  }
  if(s.traps.includes(p)&&s.float==null){
   delete s.turn.back;s.traps=s.traps.filter(i=>i!==p);wound(h,1);flash('Ratoeira · 1 ferimento')
  }
 }else if(v&&live(s).concat(foes(s)).filter(v=>v.p===p).length>=4)return flash('Casa cheia.')
 else if(v)return flash(bug()+' · '+(s.turn.acted?'Ação já usada.':'Aproxime-se para atacar.'))
 else if(live(s).some(t=>t.p===p))return inspect(live(s).find(t=>t.p===p))
 else return flash(moveGoal(p)&&!foes(s).length?objective():'Escolha uma casa marcada ou um alvo vermelho.')
 const captured=!h.hp
 if(resolve())return
 if(captured)return pass()
 busy=false;update()
}
async function enemies(){
 const used=new Set()
 for(const f of foes(s)){
  if(!live(s).length)break
  let path=routes(s,f.p)
  const options=live(s).sort((a,b)=>path[a.p].length-path[b.p].length)
  let h=options.find(v=>!used.has(v)&&(path[v.p].length<=1))||options[0]
  let n=dice[die()].steps
  if(s.room===3&&n===1){f.hp=0;record(s,'O corvo levou um rato.');flash('O corvo atacou a patrulha!');draw();await wait(550);continue}
  for(const p of path[h.p].slice(0,n)){
   if(s.room===3&&p===0||foes(s).concat(live(s)).filter(v=>v.p===p).length>=4)break
   f.p=p;draw();await wait(175)
  }
  if(routes(s,f.p)[h.p].length<=1&&!(s.room===3&&h.p===0)){
   await battle(h,f,true);used.add(h);draw();if(resolve())return
  }
 }
 if(!resolve())pass()
}
function pass(){
 const u=actor()
 if(u?.hp&&water(s,u.p)&&s.float==null){
  if(u.p>=30){wound(u,u.hp);flash('A correnteza levou '+name(u)+'.')}
  else if(live(s).concat(foes(s)).filter(v=>v.p===u.p+2).length<4){u.p+=2;record(s,'A correnteza arrastou '+name(u)+'.')}
 }
 busy=true;mode='walk';s.order.shift();s.turn=null
 s.order=s.order.filter(i=>i==='foes'?foes(s).length:s.team.find(h=>h.t===i).hp)
 if(!s.order.length){
  s.round++;if(!foes(s).length)s.wheel++
  s.order=[...s.sequence].filter(i=>i==='foes'?foes(s).length:s.team.find(h=>h.t===i).hp)
 }
 if(!resolve())run()
}
function advance(){
 const dest=exitFor(s)
 if(dest==='win'){s.over='win';return finish()}
 if(dest===null)return
 if(dest===2){
  s.tunnelTraps=[...s.traps]
  if(live(s).some(v=>v.p===0))return modal('Dois caminhos',place(2)+'<p>Suba para ajudar Maggie ou siga ao norte com o grupo.</p>',[['Ajudar Maggie',()=>next(2)],['Seguir ao norte',()=>next(5)]],'TÚNEIS DA COZINHA')
 }
 next(dest)
}
function next(n){s.choice=false;enter(s,n);zoom=1;fit();cue('loot');run()}
function finish(){
 busy=false;update();const win=s.over==='win';cue(win?'win':'loss')
 modal(win?'A salvo na árvore':'Fim da fuga',place(win?3:s.room)+'<div class="survivors">'+s.team.map(h=>pic(h.t)).join('')+'</div><p>'+(win?'Os quatro heróis alcançaram o abrigo. '+(s.maggie?'Maggie agora é uma aliada.':''):(live(s).length?'A ampulheta chegou ao limite.':'Todos foram capturados.'))+'</p><p class="status">Página '+s.page+' de '+s.limit+' · '+map(s).name+'</p>',[['Início',home],['Jogar novamente',()=>campaign(0)]],'CAPÍTULO 1 · '+(win?'VITÓRIA':'DERROTA'))
}
async function run(){
 busy=true;mode='walk';save();draw()
 if(s.over)return finish()

 if(s.intro){
  const returning=s.room===4&&s.kitchen
  const story=returning?'De volta aos túneis. Siga pela passagem ao norte para chegar à entrada do túnel.':map(s).intro
  const leg=itinerary.indexOf(s.room)
  const header='PEÇA '+(Math.floor(leg/2)+1)+' DE 3 · '+(['FRENTE','VERSO','VERSO','FRENTE','VERSO','FRENTE'][leg])
  return modal(map(s).name,place(s.room)+'<div class="journey">'+['Guarda','Esgoto','Túneis','Cozinha','Entrada','Pátio'].map((n,i)=>'<span class="'+(i===leg?'here':'')+'">'+n+'</span>').join('')+'</div><p>'+story+'</p><p class="guide">Primeiro na trilha · '+(s.order[0]==='foes'?bug():name(actor()))+'</p>',[['Entrar',()=>{s.intro=false;run()}],['Início',home]],header)
 }
 if(s.order[0]==='foes'){if(!foes(s).length)return pass();await wait(260);return enemies()}
 let h=actor()
 if(!s.turn){
  if(s.float===h.t)s.float=null
  let face=die(),roll=dice[face].steps,steps=roster[h.t][5]+roll
  if(h.stun){steps=0;h.stun=false}
  let crow=s.room===3&&roll===1&&h.p!==0
  await toss({title:name(h),label:'Movimento',move:true,first:s.round===1&&s.room===0&&!s.team.some(v=>v.rolled),a:[face],result:crow?'Corvo · −1 PV':steps?steps+' passos':'Derrubado',custom:{caption:'AGILIDADE '+roster[h.t][5]+' + DADO'}})
  h.rolled=true;s.turn={steps,acted:false,moved:!steps}
  if(crow){wound(h,1);let captured=!h.hp;if(resolve())return;if(captured)return pass()}
 }
 busy=false;update()
}
$('loading').remove()
document.body.classList.toggle('numbers',!!mix.numbers)
home()
