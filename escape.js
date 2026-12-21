import {toss} from './roll.js'
import {mix,configure,cue} from './sound.js?v=5'
import {map,maps,roster,deck,canUse,die,shuffle,live,foes,record,routes,equipment,rollCombat,start,enter} from './chapter.js'
const $=id=>document.getElementById(id)
const icons={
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
function settings(){
 modal('Som e dados','<div id="mix"><label>Música <output>'+mix.music+'%</output><input type="range" min="0" max="100" value="'+mix.music+'" id="music"></label><label>Efeitos <output>'+mix.fx+'%</output><input type="range" min="0" max="100" value="'+mix.fx+'" id="fx"></label><label>Silenciar tudo<input id="muted" type="checkbox"></label><label>Rolagem rápida<input id="fast" type="checkbox"></label></div><p>Toque para pular o giro. O resultado fica na tela até você continuar.</p>',[['Pronto',()=>{}]])
 for(const k of ['music','fx']){
  $(k).oninput=()=>{configure(k,+$(k).value);$(k).previousElementSibling.value=mix[k]+'%';soundIcon()}
 }
 $('fx').onchange=()=>cue('clack')
 for(const k of ['muted','fast']){
  $(k).checked=mix[k];$(k).onchange=()=>{configure(k,$(k).checked);soundIcon()}
 }
}
soundIcon();$('sound').onclick=settings
$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{flash('Tela cheia indisponível neste navegador.')}}
document.querySelectorAll('[data-icon]').forEach(el=>{el.innerHTML=icon(el.dataset.icon);if(el.title)el.setAttribute('aria-label',el.title)})
for(let i=0;i<85;i++)$('stars').insertAdjacentHTML('beforeend','<i style="top:'+Math.random()*100+'%;left:'+Math.random()*100+'%;animation-delay:-'+Math.random()*9+'s"></i>')
const key='barksburg-fan-1',dialog=$('popup'),wait=ms=>new Promise(r=>setTimeout(r,ms))
let s,busy=false,mode='walk',timer,zoom=1,tx=0,ty=0
try{s=JSON.parse(localStorage.getItem(key))}catch{}
const save=()=>{try{localStorage.setItem(key,JSON.stringify(s))}catch{}}
const actor=()=>s.team.find(h=>h.t===s.order[0])
const name=h=>roster[h.t][0],bug=()=>s.room===2?'Barata':'Rato guerreiro',enemy=()=>s.room===2?'🪳':'🐀'
const faces=[[606,131],[1317,125],[570,632],[1304,600],[588,1107],[1323,1137]]
function pic(t){
 let [x,y]=faces[t]
 return '<span class="portrait p'+t+'" style="background-position:'+100*(x-104)/(1536-208)+'% '+100*(y-104)/(1459-208)+'%"></span>'
}
function sheet(t){return '<div class="sheet" style="background-position:'+(t%2*100)+'% '+(Math.floor(t/2)*50)+'%"></div>'}
function card(i){return '<div class="cardPic" style="background-position:'+([0,49,100,0,51,100][i])+'% '+(i>2?100:0)+'%"></div>'}
function flash(msg){
 clearTimeout(timer);$('result').textContent=msg;timer=setTimeout(()=>$('result').textContent='',2700)
}
function modal(title,body,actions=[['Voltar',()=>{}]],top='MICE & MYSTICS',wide=false){
 dialog.className=wide?'wide':''
 dialog.innerHTML='<small>'+top+'</small><h2>'+title+'</h2>'+body+'<div class="answers"></div>'
 actions.forEach(([label,cb],i)=>{
  const b=document.createElement('button');b.textContent=label;b.className=i?'':'cta';b.onclick=()=>{dialog.close();cb()};dialog.lastChild.append(b)
 })
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
}
dialog.oncancel=e=>{if(!s||s.over||s.intro||s.choice)e.preventDefault()}
function select(ids=[0,1,2,3]){
 modal('Escolha quatro heróis','<p>Fuja da prisão e alcance a árvore no pátio.</p><div id="choose">'+roster.map(([n,c],i)=>'<button class="pick '+(ids.includes(i)?'chosen':'')+'" data-t="'+i+'">'+pic(i)+'<b>'+n+'</b><em>'+(i===5?'Entra depois':c)+'</em><small>'+(i===5?'FICHA':ids.includes(i)?'✓ NO GRUPO':'RESERVA')+'</small></button>').join('')+'</div><p class="fine">Adaptação de fã · Cenários e regras simplificados</p><a href="./farois.html">Jogar Brasa &amp; Bigodes</a>',[['Iniciar fuga',()=>{s=start(ids);run()}],...(s&&!s.over?[['Cancelar',()=>{}]]:[])],'CAPÍTULO 1 · FUGA PARA BARKSBURG',true)
 dialog.querySelector('.cta').disabled=ids.length!==4
 dialog.querySelectorAll('.pick').forEach(b=>b.onclick=()=>{
  let i=+b.dataset.t
  if(i===5)return modal('Lily',sheet(5)+'<p>A arqueira ainda não entrou na história.</p>',[['Voltar',()=>select(ids)]])
  if(ids.includes(i))ids=ids.filter(v=>v!==i)
  else{if(ids.length===4)ids.pop();ids.push(i)}
  select(ids)
 })
}
function showItem(i,h){
 const actions=[],back=()=>inspect(h)
 if(h.items.includes(i)&&h===actor()&&h.hp){
  if(i===3&&canUse(i,h.t))actions.push(['Ler pergaminho',()=>{s.float=h.t;h.items=h.items.filter(v=>v!==3);cue('magic');record(s,'Levitação ativa até o próximo turno de '+name(h));update()}])
  if(i<2&&canUse(i,h.t))actions.push([h.weapon===i?'Usar arma inicial':'Equipar',()=>{h.weapon=h.weapon===i?-1:i;update()}])
  for(const v of live(s))if(v!==h&&canUse(i,v.t)&&routes(s,h.p)[v.p].length<=1)actions.push(['Dar a '+name(v),()=>{h.items=h.items.filter(v=>v!==i);if(h.weapon===i)h.weapon=-1;receive(v,i);update()}])
 }
 modal(deck[i][0],card(i)+'<p>'+deck[i][1]+'</p>',[...actions,['Voltar',back]],'CARTA DE BUSCA')
}
function inspect(h){
 let t=h.t,[n,c,a,d,l,v,hp,kit,skill,text]=roster[t],e=equipment(h)
 modal(n,sheet(t)+'<p>'+c+' · '+h.hp+'/'+hp+' PV · 🧀 '+h.cheese+'</p><p>Combate '+a+' · Defesa '+d+' · Saber '+l+' · Agilidade '+v+'</p><b>'+skill+'</b><p>'+text+'</p><b>Equipamento inicial</b><p>'+kit+'</p><p>Dados atuais · Ataque '+e.atk+' · Defesa '+e.def+'</p><div id="bag">'+h.items.map(i=>'<button data-card="'+i+'">'+deck[i][0]+(h.weapon===i||i>3&&canUse(i,t)?' ✓':'')+'</button>').join('')+'</div>',[['Voltar',()=>{}]],'FICHA DO HERÓI')
 dialog.querySelectorAll('[data-card]').forEach(b=>b.onclick=()=>showItem(+b.dataset.card,h))
}
function help(){
 modal('Como jogar','<div class="list"><p><b>Turno</b> · Toque em uma casa azul para andar uma vez, antes ou depois da ação. O dado soma de 1 a 3 à agilidade. Uma casa comporta até quatro peças. Você pode atacar no mesmo espaço ou ao lado. O cajado e a varinha alcançam até quatro conexões.</p><p><b>Combate</b> · Espadas acertam de perto e arcos à distância. Escudos cancelam acertos. Queijos dos heróis pagam poderes. Os dos inimigos enchem a roda. A estrela de busca aparece em duas faces.</p><p><b>Explorar</b> · Sem inimigos, mande um herói até a marca dourada. No pátio todos devem entrar na árvore. O botão Correr dá outro movimento e gasta a ação.</p><p><b>Tempo</b> · A cada seis queijos inimigos, avance a ampulheta e receba reforços. Sem inimigos, cada rodada acrescenta um queijo à roda. Uma captura avança uma página. Os capturados retornam após limpar a sala. Se todos forem capturados ou a ampulheta atingir o limite, a fuga termina.</p><p><b>Adaptação</b> · Os canos substituem os trechos subterrâneos ausentes. Os encontros, o alcance, os poderes e as faces dos dados são simplificados. Há seis cartas de busca. Toque em um retrato para gerenciar os achados.</p></div>')
}
$('book').onclick=help
$('menu').onclick=()=>modal('Fuga para Barksburg','<p>'+map(s).intro+'</p><a href="./farois.html">Abrir a aventura anterior</a>',[['Continuar',()=>{}],['Regras',help],['Som e dados',settings],['Novo grupo',()=>select()]])
$('log').onclick=()=>modal('Diário','<p>Iniciativa · '+s.order.map(i=>i==='foes'?bug():roster[i][0]).join(' → ')+'</p><div class="list">'+s.log.map(m=>'<div class="line">'+m+'</div>').join('')+'</div>')
function fit(){
 const field=$('field'),size=Math.min(field.clientWidth,field.clientHeight)*.985
 const b=$('board');b.style.width=b.style.height=size+'px'
 const lim=size*(zoom-1)*.53
 tx=Math.min(lim,Math.max(-lim,tx));ty=Math.min(lim,Math.max(-lim,ty))
 b.style.transform='translate('+tx+'px,'+ty+'px) scale('+zoom+')'
}
new ResizeObserver(fit).observe($('field'))
$('plus').onclick=()=>{zoom=Math.min(2.4,zoom+.25);fit()}
$('minus').onclick=()=>{zoom=Math.max(1,zoom-.25);fit()}
$('rotate').onclick=()=>{zoom=1;fit()}
let drag,slid=false
$('board').onpointerdown=e=>{slid=false;drag=[e.clientX,e.clientY,tx,ty]}
$('board').onpointermove=e=>{
 if(!drag||zoom===1)return
 let x=e.clientX-drag[0],y=e.clientY-drag[1]
 if(Math.abs(x)+Math.abs(y)>6){slid=true;tx=drag[2]+x;ty=drag[3]+y;fit()}
}
window.addEventListener('pointerup',()=>drag=null)
window.addEventListener('pointercancel',()=>drag=null)
function exitReady(){
 return !foes(s).length&&(s.room===3?live(s).every(v=>v.p===0):s.room===2||live(s).some(v=>v.p===map(s).goal))
}
function update(){save();draw()}
function draw(){
 const m=map(s),h=actor(),turn=s.turn,go=!busy&&turn&&h&&!s.over,paths=h?routes(s,h.p):{},range=h&&equipment(h).ranged?4:1
 $('title').textContent=m.name;$('chapter').textContent='CAPÍTULO 1　·　'+['PRISÃO','PASSAGEM','OPCIONAL','FUGA'][s.room]
 $('mission').textContent=exitReady()?'Toque em '+(s.room===3?'Fugir.':'Explorar.'):foes(s).length?(s.room===2?m.task:'Derrote a patrulha. ')+ ' ('+foes(s).length+')':m.task
 $('round').innerHTML='Ampulheta <strong>'+s.page+' / '+s.limit+'</strong>'
 $('alarm').innerHTML='🧀 <b>'+ '●'.repeat(Math.min(6,s.wheel))+'○'.repeat(Math.max(0,6-s.wheel))+'</b> '+(s.maggie?'★ Maggie':'')
 $('queue').innerHTML='<small>INICIATIVA</small><div>'+s.order.map(i=>i==='foes'?'<span>'+enemy()+'</span>':pic(i)).join('')+'</div>'
 $('party').innerHTML='<small>COMPANHIA</small>'+s.team.map(v=>'<button class="hero '+(h===v?'now':'')+(!v.hp?' down':'')+'" data-h="'+v.t+'">'+pic(v.t)+'<div><strong>'+name(v)+'</strong><em>'+(v.hp?roster[v.t][1].split(' •')[0]:'Capturado')+'</em><div class="hp">'+Array.from({length:roster[v.t][6]},(_,i)=>'<b class="'+(i<v.hp?'live':'')+'"></b>').join('')+'</div></div><span class="spark">🧀 '+v.cheese+'</span></button>').join('')
 for(let b of $('party').querySelectorAll('button'))b.onclick=()=>{if(go)inspect(s.team.find(v=>v.t===+b.dataset.h))}
 for(let k of ['menu','book','log','sound'])$(k).disabled=!go
 const field=$('board')
 field.style.backgroundImage='url('+m.art+'.webp)'
 field.style.backgroundPosition=(m.q%2*100)+'% '+(m.q>1?100:0)+'%'
 field.innerHTML=m.pts.map(([x,y],i)=>{
  const party=live(s).filter(v=>v.p===i),guards=foes(s).filter(v=>v.p===i),occ=party.length+guards.length
  const attack=go&&!turn.acted&&guards.length&&paths[i].length<=range
  const walk=go&&!turn.moved&&i!==h.p&&paths[i].length<=turn.steps&&occ<4&&mode!=='attack'
  const goal=i===m.goal,trap=s.traps.includes(i)
  let label=attack?'Atacar':walk?'Mover '+paths[i].length:goal?'Saída':'Casa '+i
  let inner=party.map(v=>'<i class="token '+(h===v?'current':'')+'">'+pic(v.t)+'</i>').join('')+guards.map(()=>'<i class="token foe">'+enemy()+'</i>').join('')
  return '<button aria-label="'+label+'" data-p="'+i+'" style="left:'+x/7.68+'%;top:'+y/7.68+'%" class="spot '+(goal?'goal ':'')+(attack?'target ':walk?'available ':'')+(occ>1?'stack ':'')+(occ>2?'crowd ':'')+'">'+(inner||(goal?'✦':trap?'×':walk?paths[i].length:''))+'</button>'
 }).join('')
 field.querySelectorAll('.spot').forEach(b=>b.onclick=()=>{if(!slid&&go)tap(+b.dataset.p,b)})
 let dock=$('dock');dock.innerHTML=h?'<div id="actor">'+pic(h.t)+'<div><strong>'+name(h)+'</strong><br>'+(turn?(turn.moved?'Já moveu':turn.steps+' passos'):'')+'</div></div>':''
 $('tip').innerHTML=go?'<strong>'+name(h)+'</strong> · '+(exitReady()?'O grupo já pode avançar.':mode==='attack'?'Toque em um inimigo marcado em vermelho.':!turn.moved?'Ande até '+turn.steps+' casas ou faça uma ação.':!turn.acted?'Escolha uma ação ou encerre.':'Encerre o turno.'):(h?'Turno de '+name(h):'Turno dos inimigos')
 function button(id,label,ic,disabled,fn){
  let el=document.createElement('button');el.id=id;el.innerHTML=icon(ic)+label;el.disabled=!go||!!disabled;el.className=id==='end'?'next':id===mode&&!disabled?'on':'';el.onclick=fn;dock.append(el)
 }
 button('walk',turn?.moved?'Correr':'Mover','move',turn?.moved&&turn?.acted,()=>{if(turn.moved){turn.acted=true;turn.moved=false}mode='walk';update()})
 button('attack','Atacar','sword',turn?.acted,()=>{if(!field.querySelector('.target'))return flash('Sem alvo. Alcance de '+range+' casa(s).');mode=mode==='attack'?'walk':'attack';draw()})
 button('search','Buscar','search',turn?.acted||h?.searched||!s.deck.length,search)
 button('skill','Poder','star',turn?.acted,power)
 button('end',exitReady()?s.room===3?'Fugir':'Explorar':'Encerrar','next',false,()=>{if(exitReady())advance();else pass()})
}
function receive(h,i){
 if(i===2){s.page=Math.max(1,s.page-1);s.deck=shuffle([...s.deck,i]);return}
 h.items.push(i);if(i<2&&canUse(i,h.t))h.weapon=i
}
async function search(){
 let h=actor();busy=true;s.turn.acted=true;mode='walk';draw()
 let n=die(),ok=n>=5
 await toss({label:'Busca',title:name(h),a:[n],result:ok?'Carta encontrada':'Nada encontrado',custom:{caption:'ENCONTRE UMA ESTRELA',jade:{good:n=>n>=5,face:n=>n>=5?'★':'·'}}})
 busy=false
 if(!ok){record(s,name(h)+' não encontrou nada.');update();return}
 h.searched=true;let i=s.deck.shift();receive(h,i)
 record(s,name(h)+' encontrou '+deck[i][0]);cue('loot');update()
 modal(deck[i][0],card(i)+'<p>'+deck[i][1]+'</p><p>'+(i===2?'Evento resolvido':canUse(i,h.t)?i===3?'Use pela ficha do herói.':'Equipado por '+name(h):'Na mochila. Entregue a um aliado compatível pela ficha.')+'</p>')
}
function power(){
 let h=actor(),heal=h.t===3,targets=live(s).filter(v=>v.hp<roster[v.t][6])
 let text=heal?'Gaste 1 queijo para curar um ferimento de um aliado.':'Gaste 1 queijo para lançar dois dados extras no próximo ataque deste turno.'
 let actions=[['Voltar',()=>{}]]
 if(h.cheese&&heal)for(let v of targets)actions.unshift(['Curar '+name(v),()=>{v.hp++;h.cheese--;s.turn.acted=true;cue('heal');update()}])
 if(h.cheese&&!heal&&!s.turn.boost)actions.unshift(['Preparar golpe',()=>{h.cheese--;s.turn.boost=true;cue('magic');update()}])
 modal(heal?'Cura':'Golpe reforçado','<p>'+text+'</p><p>🧀 '+h.cheese+' · '+(heal&&!targets.length?'Grupo saudável':s.turn.boost?'Golpe preparado':'Poder provisório')+'</p>',actions)
}
function wound(h,n){
 h.hp=Math.max(0,h.hp-n)
 if(!h.hp){s.page++;h.cheese=0;record(s,name(h)+' foi capturado. Avance uma página.')}
}
function resolve(){
 if(!live(s).length||s.page>=s.limit){s.over='loss';finish();return true}
 while(s.wheel>=6){
  s.wheel-=6;s.page++
  if(s.page>=s.limit){s.over='loss';finish();return true}
  const points=map(s).enemies.slice(0,2)
  for(let p of points){if(live(s).concat(foes(s)).filter(v=>v.p===p).length<4)s.foes.push({p,hp:1})}
  if(!s.order.includes('foes'))s.order.push('foes')
  record(s,'Reforços! Página '+s.page);flash('A roda encheu. Chegaram reforços!');cue('block')
 }
 if(!foes(s).length)for(const h of s.team)if(!h.hp){
  h.hp=roster[h.t][6];h.p=live(s).find(v=>v!==h).p;record(s,name(h)+' voltou ao grupo.')
 }
 return false
}
async function battle(h,f,against){
 let r=rollCombat(s,h,against)
 const a={good:n=>r.bow?n===3||n===6:n>=4,face:n=>n===1?'🧀':r.bow?n===3||n===6?'🏹':'·':n===6?'⚔⁕':n>=4?'⚔':'·'}
 const d={good:n=>n>=5,face:n=>n===1?'🧀':n>=5?'🛡':'·'}
 const title=against?bug()+' × '+name(h):name(h)+' × '+bug()
 const result=r.damage?'−'+r.damage+' PV':'Sem dano'
 await toss({label:'Combate',title,a:r.a,d:r.d,result,custom:{battle:true,caption:r.bow?'ATAQUE · ARCO':'ATAQUE · ESPADA',def:'DEFESA · ESCUDO',hits:r.hits,blocks:r.blocks,azure:d,ember:a,jade:a}})
 cue(r.damage?'hit':'block');record(s,title+' · '+result)
 if(against){if(r.damage)wound(h,r.damage);return}
 if(!r.damage)return
 f.hp=0
 if(h.t===4){h.cheese++;if(s.room!==2&&s.wheel)s.wheel--}
 if(s.room===2&&!s.maggie){
  let n=die(),ok=n>=5||!foes(s).length
  if(ok){s.maggie=true;s.limit++;s.foes=[];record(s,'Maggie se tornou aliada. Limite ampliado.');cue('win');flash('Maggie ajudou o grupo! +1 página.')}
  else if(h.t!==2){h.stun=true;let t=live(s).find(v=>v.t===3&&v!==h);if(t)t.cheese++;flash('O esfregão de Maggie derrubou '+name(h)+'.')}
 }
}
async function tap(p,b){
 let h=actor(),v=foes(s).find(v=>v.p===p)
 if(b.classList.contains('target')){
  busy=true;mode='walk';s.turn.acted=true;draw();await battle(h,v,false)
 }else if(b.classList.contains('available')){
  busy=true;s.turn.moved=true
  const path=routes(s,h.p)[p];cue('steps',path.length)
  for(const i of path){h.p=i;draw();await wait(160)}
  if(s.traps.includes(p)&&s.float==null){
   s.traps=s.traps.filter(i=>i!==p);wound(h,1);flash('Ratoeira · 1 ferimento')
  }
 }else if(v&&live(s).concat(foes(s)).filter(v=>v.p===p).length>=4)return flash('Casa cheia.')
 else return flash(p===map(s).goal?map(s).task:'Escolha uma casa azul ou um alvo vermelho.')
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
  let n=(die()-1)%3+1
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
 busy=true;mode='walk';s.order.shift();s.turn=null
 s.order=s.order.filter(i=>i==='foes'?foes(s).length:s.team.find(h=>h.t===i).hp)
 if(!s.order.length){
  s.round++;if(!foes(s).length)s.wheel++
  s.order=[...s.sequence].filter(i=>i==='foes'?foes(s).length:s.team.find(h=>h.t===i).hp)
 }
 if(!resolve())run()
}
function advance(){
 if(s.room===3){s.over='win';return finish()}
 if(s.room===1){
  s.choice=true;save()
  return modal('Vozes na cozinha','<p>Há uma saída para o pátio. No andar de cima, Maggie luta contra uma infestação. Se ela confiar no grupo, vocês ganham uma página extra.</p>',[['Ajudar Maggie',()=>next(2)],['Seguir ao pátio',()=>next(3)]],'DESVIO OPCIONAL')
 }
 next(s.room===0?1:3)
}
function next(n){s.choice=false;enter(s,n);zoom=1;fit();run()}
function finish(){
 busy=false;update();const win=s.over==='win';cue(win?'win':'loss')
 modal(win?'A salvo na árvore':'Fim da fuga','<p>'+(win?'Os quatro heróis alcançaram o abrigo. '+(s.maggie?'Maggie agora é uma aliada.':''):(live(s).length?'A ampulheta chegou ao limite.':'Todos foram capturados.'))+'</p>',[['Novo grupo',()=>select()]],'CAPÍTULO 1 · '+(win?'VITÓRIA':'DERROTA'))
}
async function run(){
 busy=true;mode='walk';save();draw()
 if(s.over)return finish()
 if(s.choice)return advance()
 if(s.intro)return modal(map(s).name,'<p>'+map(s).intro+'</p>',[['Entrar',()=>{s.intro=false;run()}]],'FUGA PARA BARKSBURG')
 if(s.order[0]==='foes'){if(!foes(s).length)return pass();await wait(260);return enemies()}
 let h=actor()
 if(!s.turn){
  if(s.float===h.t)s.float=null
  let roll=1+(die()-1)%3,steps=roster[h.t][5]+roll
  if(h.stun){steps=0;h.stun=false}
  let crow=s.room===3&&roll===1&&h.p!==0
  await toss({title:name(h),label:'Movimento',move:true,first:s.round===1&&s.room===0&&!s.team.some(v=>v.rolled),a:[roll],result:crow?'Corvo · −1 PV':steps?steps+' passos':'Derrubado',custom:{caption:'AGILIDADE '+roster[h.t][5]+' + DADO'}})
  h.rolled=true;s.turn={steps,acted:false,moved:!steps}
  if(crow){wound(h,1);let captured=!h.hp;if(resolve())return;if(captured)return pass()}
 }
 busy=false;update()
}
$('loading').remove()
if(s)run();else select()
