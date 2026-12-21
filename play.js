import {toss} from './dice.js?v=5'
import {mix,configure,cue} from './sound.js?v=5'
import {room,active,start,paths,targets,types,heroes,alive,bad,walk,cast,strike,finish,plan,note,dist} from './rules.js'
import {stage} from './art.js?v=3'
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
document.querySelectorAll('[data-icon]').forEach(el=>{el.innerHTML=icon(el.dataset.icon);if(el.title)el.setAttribute('aria-label',el.title)})
for(let i=0;i<85;i++)$('stars').insertAdjacentHTML('beforeend','<i style="top:'+Math.random()*100+'%;left:'+Math.random()*100+'%;animation-delay:-'+Math.random()*9+'s"></i>')
let s,mode='move',locked=false,timer,saveOK=true
const key='brasa-guardians-v1',sleep=ms=>new Promise(r=>setTimeout(r,ms))
try{s=JSON.parse(localStorage.getItem(key))}catch{}
if(!s)s=start()
function save(){try{localStorage.setItem(key,JSON.stringify(s))}catch{saveOK=false}}
const popup=$('popup')
function modal(title,content,actions=[['Voltar',()=>{}]],top='BRASA & BIGODES'){
 popup.innerHTML='<small>'+top+'</small><h2>'+title+'</h2>'+content
 actions.forEach(([name,fn],i)=>{let b=document.createElement('button');b.textContent=name;if(!i)b.className='cta';b.onclick=()=>{popup.close();fn()};popup.append(b)})
 if(!popup.open)popup.showModal()
}
popup.oncancel=e=>{if(s.over||s.intro)e.preventDefault()}
let board
try{
 const canvas=$('scene')
 if(!canvas.getContext('webgl2',{antialias:true,alpha:true,preserveDrawingBuffer:true,powerPreference:'high-performance'}))throw Error('WebGL 2 indisponível')
 board=stage(canvas,tap)
}catch(err){
 const canvas=$('scene').cloneNode(false)
 $('scene').replaceWith(canvas)
 board=await (await import('./lite.js')).lite(canvas,tap)
}
function avatar(t){return '<img class="avatar" alt="" style="--c:'+types[t][2]+'" src="'+board.portraits[t]+'">'}
function bars(u){return Array.from({length:types[u.t][3]},(_,i)=>'<b class="'+(i<u.hp?'live':'')+'"></b>').join('')}
function inspect(u){
 const [name,role,color,max,dice,armor,range,skill,desc]=types[u.t]
 modal(name,avatar(u.t)+'<p>'+role+' • '+u.hp+'/'+max+' PV<br>Ataque '+(dice+u.gear)+' · Defesa '+armor+' · Alcance '+range+'</p>'+(skill?'<b>'+skill+' · 2 brasas</b><p>'+desc+'</p><p>'+u.spark+' brasas · '+u.gear+' runa(s)'+(u.guard?' · Em guarda':'')+'</p>':'<p>Age por conta própria. Procura um alvo próximo e ataca quando há linha de visão.</p>'),undefined,'FICHA')
}
function flash(msg,ms=2150){
 clearTimeout(timer);$('result').innerHTML=msg;timer=setTimeout(()=>$('result').innerHTML='',ms)
}
function float(p,text,color){
 const [x,y]=board.screen(p,.9),el=document.createElement('span');el.style.cssText='left:'+x+'px;top:'+y+'px;color:'+color;el.textContent=text;$('float').append(el);setTimeout(()=>el.remove(),1300)
}
function info(){
 modal('Como jogar','<div class="list"><p><b>1 · Acenda os três faróis.</b> Em cada mapa, derrote todos os inimigos e leve um herói ao disco dourado. Toque em Acender até o fim da 10ª rodada.</p><p><b>2 · Mova e aja.</b> Cada herói tem um movimento de 2 + um dado com valores de 1 a 3, e uma ação, em qualquer ordem. Toque numa casa azul para andar ou num alvo vermelho para atacar. Caixas e pilares bloqueiam a visão. Pare sobre o baú para ganhar +1 dado de ataque.</p><p><b>3 · Resolva os dados.</b> Cada 4, 5 ou 6 acerta. Cada 5 ou 6 de defesa cancela um acerto. Um 1 nos seus dados rende brasa. Seis resultados 1 dos inimigos disparam reforços. Abater com um golpe também dá uma brasa.</p><p><b>4 · Escolha sua ação.</b> Buscar dá 1 brasa, ou 2 e uma cura se sair 5 ou 6. Use uma vez por herói em cada sala. Defender concede +3 dados de defesa até o próximo turno e 1 brasa. Habilidades custam 2 brasas.</p><p><b>5 · Reúna o grupo.</b> Mel pode reviver aliados. Ao trocar de sala todos recuperam 2 PV e 1 brasa. A iniciativa muda a cada rodada. Toque num retrato para ler a ficha. Use + para aproximar e arraste para explorar o mapa ampliado.</p></div>')
}
$('book').onclick=info
$('log').onclick=()=>modal('Diário','<p>Ordem restante<br>'+s.order.map(id=>types[s.units[id].t][0]).join(' → ')+'</p><div class="list">'+(s.history.map(x=>'<div class="line">'+x+'</div>').join('')||'A aventura começa agora.')+'</div>')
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
$('rotate').onclick=()=>board.turn(1);$('plus').onclick=()=>board.zoom(.12);$('minus').onclick=()=>board.zoom(-.12)
function reset(){s=start();mode='move';board.zoom(0);flash('Uma nova jornada começa.');run()}
$('menu').onclick=()=>modal('Os três faróis','<p>'+room(s).story+'</p><p>'+(saveOK?'Progresso salvo neste navegador.':'Armazenamento local indisponível.')+'</p>',[['Continuar',()=>{}],['Como jogar',info],['Som e dados',settings],['Reiniciar',()=>modal('Recomeçar?','<p>O progresso da aventura atual será apagado.</p>',[['Cancelar',()=>{}],['Recomeçar',reset]])]])
function ready(){return !bad(s).length&&heroes(s).some(h=>h.hp&&h.p===room(s).beacon)}
function ui(){
 const u=active(s),enemy=u?.t>=4,busy=locked||enemy||s.over,t=u?.t||0,data=types[t]
 const goal=room(s).beacon
 $('chapter').textContent='FAROL 0'+(s.level+1)+'  /  03'
 $('title').textContent=room(s).name
 $('round').innerHTML='Rodada <strong>'+Math.min(10,s.round)+' / 10</strong>'
 $('alarm').innerHTML='Alarme <b>'+'◆'.repeat(Math.min(6,s.storm))+'◇'.repeat(Math.max(0,6-s.storm))+'</b>'
 $('mission').textContent=bad(s).length?'Derrote a guarda e acenda o farol. ('+bad(s).length+' restantes)':ready()?'Acenda o farol!':'Leve um herói ao disco dourado.'
 $('menu').disabled=!!busy;$('log').disabled=!!busy;$('book').disabled=!!busy
 $('queue').innerHTML='<small>INICIATIVA</small><div>'+s.order.filter(id=>s.units[id].hp).map(id=>'<span title="'+types[s.units[id].t][0]+'">'+avatar(s.units[id].t)+'</span>').join('')+'</div>'
 let order=heroes(s)
 $('party').innerHTML='<small>COMPANHIA</small>'+order.map(h=>'<button class="hero '+(h===u?'now':'')+(!h.hp?' down':'')+'" data-hero="'+h.id+'">'+avatar(h.t)+'<div><strong>'+types[h.t][0]+'</strong><em>'+types[h.t][1]+'</em><div class="hp">'+bars(h)+'</div></div><span class="spark">'+icon('flame')+h.spark+'</span></button>').join('')
 $('party').querySelectorAll('button').forEach(b=>b.onclick=()=>{if(!busy)inspect(s.units[+b.dataset.hero])})
 $('labels').innerHTML=alive(s).map(v=>'<i class="'+(v.t>=4?'red ':'')+(v===u?'current':'')+'" data-id="'+v.id+'">'+bars(v)+'</i>').join('')
 let list=busy||s.acted?[]:targets(s,u,u.p,mode==='skill')
 let moves=busy||s.moved||mode!=='move'?[]:Object.keys(paths(s)).filter(p=>+p!==u.p)
 board.set(s,moves,list)
 let tip=busy?enemy?data[0]+' está agindo…':'Resolvendo turno…':ready()?'A chama está ao seu alcance!':mode==='skill'?data[7]+' · '+data[8]:mode==='attack'?'Toque em um alvo vermelho para atacar.':!s.moved?'Toque numa casa azul para mover até '+s.steps+' casas.'+(list.length?' Ou ataque em vermelho.':''):list.length?'Toque em um alvo vermelho para atacar.':s.acted?'Termine o turno.':'Sem alvo. Busque recursos ou entre em guarda.'
 $('tip').innerHTML=(!busy?'<strong>'+data[0]+'</strong> · ':'')+tip
 let dock=$('dock');dock.innerHTML='<div id="actor">'+avatar(t)+'<div><strong>'+data[0]+'</strong><br>'+(enemy?'Inimigo':s.moved?'Já moveu':'Passos 2 + '+s.roll)+'</div></div>'
 function btn(id,label,ic,on,off,fn){
  let el=document.createElement('button');el.id=id;el.innerHTML=icon(ic)+label;el.className=id==='end'?'next':on?'on':'';el.disabled=!!(busy||off);el.onclick=fn;dock.append(el)
 }
 btn('move','Mover','move',mode==='move'&&!s.moved,s.moved,()=>{mode='move';ui()})
 btn('attack','Atacar','sword',mode==='attack',s.acted,()=>{if(!targets(s).length)return flash('Alcance de '+data[6]+' casa(s). Aproxime-se ou mude de posição.');mode=mode==='attack'?'move':'attack';ui()})
 btn('skill','Poder · 2','star',mode==='skill',s.acted||u?.spark<2,()=>{
  if(t!==3&&!targets(s,u,u.p,true).length)return flash('Nenhum inimigo ao alcance do poder.')
  if(t<2){mode=mode==='skill'?'move':'skill';ui();return}
  modal(data[7],'<p>'+data[8]+'</p>',[['Usar · 2 brasas',()=>{let list=cast(s);if(!list)return;list.forEach(v=>float(v.p,t===2?'−2':'+2',t===2?'#ff9354':'#8dffda'));cue(t===2?'magic':'heal');refresh()}],['Cancelar',()=>{}]])
 })
 btn('search','Buscar','search',false,s.acted||u?.searched,async()=>{
  locked=true;ui()
  let n=1+Math.floor(Math.random()*6);u.searched=true;u.spark+=n>=5?2:1;s.acted=true
  if(n>=5)u.hp=Math.min(data[3],u.hp+1)
  let msg=data[0]+' · Dado '+n+(n>=5?' · +2 brasas e cura':' · +1 brasa')
  note(s,msg);save()
  await toss({title:data[0],label:'Busca',a:[n],result:n>=5?'+2 brasas e cura':'+1 brasa'})
  cue('loot');locked=false;refresh()
 })
 btn('end',ready()?'Acender':s.acted?'Encerrar':'Defender',ready()?'flame':s.acted?'next':'shield',false,false,()=>{
  if(ready()){cue('heal');return advance()}
  if(!s.acted&&!s.moved)return modal('Entrar em guarda?','<p>Encerra o turno, ganha 1 brasa e +3 dados de defesa até seu próximo turno.</p>',[['Guardar',pass],['Cancelar',()=>{}]])
  pass()
 })
}
function refresh(){mode=s.moved&&!s.acted&&targets(s).length?'attack':'move';save();ui()}
function pass(){cue('pass');finish(s);s.revealed=false;run()}
function advance(){
 if(s.level===2){s.over='win';save();return ending()}
 note(s,room(s).name+' · Farol aceso');s=start(s);s.units.forEach(u=>u.searched=false);board.zoom(0);run()
}
function ending(){
 let win=s.over==='win';cue(win?'win':'loss')
 modal(win?'O vale despertou':s.round>10?'O tempo acabou':'A guarda venceu','<p>'+(win?'Os três faróis brilham sobre a névoa. Um a um, os sinos da caravana respondem ao chamado dos guardiões.':'A névoa cobriu o caminho. Proteja a curandeira e busque as runas dos baús.')+'</p>',[['Jogar novamente',reset]],win?'VITÓRIA':'FIM DA JORNADA')
}
async function fight(u,v,special){
 let r=strike(s,v,special);if(!r)return
 if(u.t<4)save()
 await toss({title:types[u.t][0]+' × '+types[v.t][0],label:special?types[u.t][7]:'Combate',a:r.a,d:r.d,result:r.damage?'−'+r.damage+' PV · '+types[v.t][0]:'Sem dano',enemy:u.t>=4})
 cue(special||u.t===2?'magic':types[u.t][6]>1?'arrow':'swing')
 await board.animate(u,[v.p],true)
 float(v.p,r.damage?'−'+r.damage:'Bloqueio',r.damage?'#ffab6c':'#94eeff');cue(r.damage?'hit':'block')
}
async function tap(p){
 if(locked||s.over||s.intro||popup.open)return
 let u=active(s),v=alive(s).find(v=>v.p===p)
 if(v){
  if(v.t<4||s.acted)return inspect(v)
  const special=mode==='skill'
  if(!targets(s,u,u.p,special).includes(v))return inspect(v)
  locked=true;ui();await fight(u,v,special);locked=false;refresh();return
 }
 if(s.moved||mode!=='move')return flash(s.moved?'Você já se moveu neste turno.':'Selecione Mover para caminhar.')
 if(p===room(s).beacon&&bad(s).length&&(!paths(s)[p]))return flash('Farol · Elimine a guarda e leve um herói até aqui.')
 let loot=s.loot&&p===room(s).loot,route=walk(s,p)
 if(!route)return flash(p===room(s).loot&&s.loot?'Baú · Pare aqui para ganhar +1 dado de ataque.':'Escolha uma casa azul.')
 locked=true;cue('steps',route.length);await board.animate(u,route);locked=false
 if(loot){flash('Runa encontrada · +1 dado de ataque');cue('loot')}
 refresh()
}
async function run(){
 save()
 if(s.over){locked=false;ui();return ending()}
 if(s.intro){ui();modal(room(s).name,'<p>'+room(s).story+'</p><p>O grupo recuperou até 2 PV e 1 brasa por herói.</p>',[['Avançar',()=>{s.intro=false;run()}]],'FAROL 0'+(s.level+1));return}
 locked=true
 while(active(s)?.t>=4&&!s.over){
  let u=active(s);ui();await sleep(270)
  let route=walk(s,plan(s));if(route){cue("steps",route.length);await board.animate(u,route)}
  let v=targets(s).sort((a,b)=>dist(a.p,u.p)-dist(b.p,u.p))[0]
  if(v){await fight(u,v,false);ui();await sleep(350)}
  finish(s);save()
 }
 if(s.over){locked=false;ui();return ending()}
 if(!s.moved&&!s.acted&&!s.revealed){
  const first=s.level===0&&s.round===1&&active(s).id===0&&!s.history.length
  ui()
  await toss({title:types[active(s).t][0],label:'Movimento',a:[s.roll],result:'2 + '+s.roll+' = '+s.steps+' passos',move:true,first})
  s.revealed=true
 }
 locked=false
 refresh()
}
run()
