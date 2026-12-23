import {heroCard,showHall,seats} from './hall.js?v=73'
import {Table,plan} from './coop-core.js?v=72'
import {peer,link,copy,service,relay} from './coop-net.js?v=76'
import {controls,turnBanner} from './control75.js'
import {sharedView,packPanel} from './sync69.js?v=76'
import {roster,routes,foes,live,map} from './chapter.js?v=56'
import * as C from './campaign.js?v=59'
const $=id=>document.getElementById(id),name=t=>roster[t]?.[0]||'Equipe'
// Use as casas liberadas pelo tabuleiro. A decisão de explorar fica com os jogadores.
export function cpuAction(s,h,actions){
 const points=cls=>Object.entries(actions).filter(([k,b])=>k.startsWith('p')&&b.el.classList.contains(cls)).map(([k])=>Number(k.slice(1)))
 const enemies=foes(s)
 const stand=h.down&&actions.walk
 const dist=(i,j)=>routes(s,i)[j]?.length??Infinity
 const moves=points('available')
 if(!enemies.length){
  if(stand)return 'walk'
  if(!moves.length||s.turn?.moved||s.turn?.command||C.choices(s,h).length)return 'pass'
  const goals=s.chapter===1&&s.room===4&&s.visits?.[2]?[0]:C.marks(s)
  if(!goals?.length||goals.includes(h.p))return 'pass'
  const cmd=plan({targets:[],moves,goals,dist,here:h.p,traps:s.traps})
  return cmd==='end'?'pass':cmd
 }
 return plan({targets:points('target'),moves,goals:enemies.map(f=>f.p),dist,here:h.p,traps:s.traps,
  exit:C.choices(s,h).length||actions.end.label!=='Encerrar',special:actions.search&&C.specials(s,h).length,stand,search:!!actions.search})
}
export function host({party,title,start,read,back,endTurn}){
 const table=new Table(party),peers=new Map(),dialog=$('popup')
 let no=0,current,stamp=0,actions={},previous='',last=0,sending=false,destroyed=false,pending=null,botAt=0,manual=false,locked=false
 const control=controls(),banner=turnBanner()
 let activeHero=null
 const shared=sharedView()
 const audio=e=>{if(table.live&&!$("chronicle57"))shared.effect("sound",null,null,...e.detail)}
 window.addEventListener("game-sound69",audio)
 const badge=document.createElement('button')
 badge.id='room65';badge.hidden=true;document.body.append(badge)
 function lobby(){
  if(destroyed||table.live)return
  showHall(dialog,title,true,`
   <div class="policy73">
    <button id="extra72" role="switch" aria-checked="false" aria-label="Assumir os heróis livres ao iniciar"><i></i>Assumir os heróis livres</button>
    <span id="members65"></span>
   </div>
   <div id="ready72" role="status"></div>
   <div id="exchange65"></div>
   <div class="actions73"><button id="invite65">Convidar amigo</button><button class="cta" id="go65">Iniciar</button></div>`)
  $('back65').onclick=()=>{stop();back()}
  $('extra72').onclick=()=>{table.hostExtras=!table.hostExtras;refresh()}
  $('invite65').onclick=invite
  $('go65').onclick=()=>{
   if(pending||!table.start())return
   pending?.stop();pending=null
   dialog.close();badge.hidden=false
   start()
  }
  refresh()
 }
 function refresh(){
  if(table.live||destroyed||!$('seats65'))return
  const grid=seats(table.seats.size,party.length)
  for(const t of party){
   const owner=table.owner(t),mine=owner==='host',locked=owner!=='cpu'&&!mine
   grid.append(heroCard(t,mine?'Você':locked?'Amigo '+owner:'Livre',mine,locked,()=>{
    table.choose('host',t);refresh()
    grid.children[party.indexOf(t)]?.focus({preventScroll:true})
   }))
  }
  const free=table.free()
  $('members65').textContent=free.length?(table.hostExtras?'Você':'Computador')+' ao iniciar · '+free.map(name).join(', '):'Todos os heróis têm jogador'
  $('extra72').setAttribute('aria-checked',table.hostExtras)
  $('extra72').hidden=!free.length&&!table.hostExtras
  $('go65').disabled=!table.ready()||!!pending
  $('ready72').textContent=!table.seats.get('host').size?'Toque em um retrato para escolher. Toque de novo para liberar.':!table.ready()?
   (free.length?'Aguardando a escolha dos amigos.':'Liberem um herói para quem ainda não escolheu.'):
   pending?'Aguardando o convite ser aceito ou cancelado.':table.seats.size>party.length?'Quem ficar sem herói acompanha como espectador.':''
  $('invite65').disabled=!!pending||table.seats.size>=5
  broadcast()
 }
 function broadcast(frame={}){
  for(const [id,p] of peers){
   const mine=[...table.seats.get(id)]
   const owners=party.map(t=>table.owner(t))
   p.send({type:'view',title,count:table.seats.size,live:table.live,party,owners,mine,hostExtras:table.hostExtras,activeHero,...frame,
    actions:table.live&&id===current?Object.entries(actions).map(([k,b])=>({k,label:b.label})):[]})
  }
 }
 async function invite(){
  const id=++no,box=$('exchange65')
  box.innerHTML='<p id="msg65">Preparando convite…</p><button id="cancel65">Cancelar convite</button>'
  const msg=$('msg65')
  let p
  try{
   p=(service?relay:peer)(()=>{
    if(destroyed||pending!==p||!table.join(id))return p.stop()
    pending=null;peers.set(id,p);box.innerHTML='';refresh()
   },data=>{
    if(!peers.has(id)||!data)return
    if(!table.live){table.choose(id,data.pick);refresh();return}
    if(typeof data.action!=='string')return
    update()
    if(id!==current||!table.allowed(id,activeHero,data.stamp,stamp)||!Object.hasOwn(actions,data.action))return
    const cmd=actions[data.action];stamp++;previous='';execute(cmd,true)
   },()=>{
    if(destroyed)return
    if(pending===p){pending=null;box.textContent='Convite encerrado. Gere outro se necessário.'}
    table.seats.delete(id);peers.delete(id);previous='';refresh()
   })
   pending=p;refresh();box.scrollIntoView({block:'nearest'})
   $('cancel65').onclick=p.stop
   const offer=await p.offer()
   if(pending!==p)return
   const ticket=service&&{id:offer}
   if(pending!==p)return
   msg.textContent=ticket?'Um link por amigo. Expira em 5 minutos. Mantenha a sala aberta.':'Envie o link e cole a resposta do amigo abaixo.'
   box.insertAdjacentHTML('beforeend','<textarea id="url65" readonly aria-label="Convite"></textarea><button id="copy65">Copiar convite</button>')
   const url=$('url65')
   url.value=link(ticket?'id-'+ticket.id:offer)
   box.scrollIntoView({block:'nearest'})
   $('copy65').onclick=async e=>{const b=e.currentTarget;b.textContent=await copy(url)}
   if(!ticket){
    box.insertAdjacentHTML('beforeend','<textarea id="reply65" placeholder="Resposta do amigo"></textarea><button id="confirm65">Conectar</button>')
    $('confirm65').onclick=async()=>{
     try{await p.confirm($('reply65').value);msg.textContent='Conectando…';setTimeout(()=>{if(pending===p){p.stop();box.textContent='Não foi possível estabelecer a conexão direta. Use outra rede ou a versão do servidor.'}},20000)}
     catch{msg.textContent='Resposta inválida. Confira se pertence a este convite.'}
    }
   }
  }catch{p?.stop();box.textContent='Não foi possível conectar. Verifique a rede e tente um novo convite.'}
 }
 function execute(cmd,remote=false){
  if((locked&&!remote)||!cmd?.el?.isConnected||cmd.el.disabled)return
  locked=true
  try{sending=true;cmd.el.click()}finally{sending=false;setTimeout(()=>{locked=false;previous=''},300)}
 }
 function update(){
  if(!table.live||destroyed)return
  const {s,busy,mode}=read(),now=Date.now()
  const story=$('chronicle57'),tray=$('tray')
  if(!s)return
  const box=dialog.open?dialog:!tray.hidden?tray:null
  const {t,turnId}=control.resolve(s,box)
  const h=s.team.find(u=>u.t===t)
  const active=t!=null&&!s.over&&!story&&!!(box||h&&s.turn)
  activeHero=active?t:null
  const owner=active?table.owner(t):'host'
  const restricted=box===dialog&&(dialog.classList.contains('bookPage')||dialog.querySelector('#mix,[data-opt],#coop65'))
  current=restricted?'host':owner
  if(current!=='cpu')manual=false
  const auto=current==='cpu'&&!manual
  const frame={turnId,notice:active?name(t)+' · '+(owner==='host'?'Anfitrião':owner==='cpu'?(manual?'IA pausada':'Computador'):'Amigo '+owner):'Anfitrião conduz a cena',board:false}
  actions={}
  function add(k,el,label){
   if(el&&!el.disabled&&!el.hidden&&el.getClientRects().length)actions[k]={el,label:(label||el.innerText||el.getAttribute('aria-label')||el.title||'Confirmar').trim().slice(0,260)}
  }
  if(story){
   frame.story=story.playback
  }else if(box){
   frame.text=restricted?'Aguardando o anfitrião…':box.innerText.slice(0,2400)
   if(active&&!restricted)box.querySelectorAll('button').forEach((b,i)=>{
    if(!b.matches('#menu,#options,[data-opt]')&&!/^(Início|Recomeçar|Próximo capítulo|Sair|Menu|Jogar novamente)$/i.test(b.innerText.trim()))add('b'+i,b)
   })
  }else if(s){
   frame.board=true
   frame.text=map(s).name+' · '+C.objective(s)+' · '+$('tip').innerText
   if(active&&!busy){
    for(const b of $('board').querySelectorAll('.spot.available,.spot.target'))add('p'+b.dataset.p,b,b.getAttribute('aria-label'))
    for(const b of $('party').querySelectorAll('button[data-h]'))add('hero'+b.dataset.h,b)
    for(const id of ['actor','walk','attack','search','skill','undo','recover40','end'])add(id,$(id))
   }
  }else frame.text='Preparando a companhia…'
  if(box&&!story&&!restricted)frame.panel=packPanel(box)
  frame.view=shared.snapshot(s,busy,mode)
  if(current==='host'&&!restricted&&Object.keys(actions).length)banner.show(turnId,t)
  const sig=JSON.stringify([frame,current,t,s?.round,s?.turn?.steps,mode,Object.entries(actions).map(([k,b])=>[k,b.label])])
  if(sig!==previous){previous=sig;stamp++;botAt=now+1100;last=0}
  if(now-last>6500){broadcast({...frame,stamp});last=now}
  badge.textContent=frame.notice+' · '+table.seats.size+'/5'+(owner==='cpu'?(manual?' · Retomar IA':' · Pausar IA'):'')
  if(!auto||locked||now<botAt)return
  botAt=now+1400
  if(box){
   if(box===tray)execute(Object.values(actions).find(b=>b.el.classList.contains('rollButton')))
   else execute(Object.values(actions).find(b=>['Passar','Jogar turno normal'].includes(b.label)))
   // As escolhas de missão e de inventário da IA continuam com o anfitrião.
   return
  }
  if(!frame.board||busy||!actions.end)return
  const cmd=cpuAction(s,h,actions)
  // O botão Encerrar vira Explorar sobre a saída. Use a rotina normal de fim de turno.
  if(cmd==='pass'){endTurn();return}
  execute(actions[cmd])
 }
 badge.onclick=()=>{
  if(current==='cpu'){manual=!manual;previous='';return}
  if(peers.has(current)&&confirm('Desconectar este jogador? O computador assumirá o camundongo até a sala ser reaberta.'))peers.get(current)?.stop()
 }
 function guard(e){
  if(!table.live||sending||destroyed||e.target===badge)return
  update()
  if(!current||current==='host'||current==='cpu'&&(manual||dialog.open))return
  if(e.target.closest('#board,#dock,#tip,#popup,#tray,#party,#menu,#quest,#log,#book,#sound,#enc28,#focus')){e.preventDefault();e.stopImmediatePropagation()}
 }
 function key(e){
  if(!table.live||destroyed||!(e.type==='cancel'||['Escape','Enter',' '].includes(e.key)))return
  update()
  if(current!=='host'&&!(current==='cpu'&&(manual||dialog.open))){e.preventDefault();e.stopImmediatePropagation()}
 }
 function stop(){
  if(destroyed)return
  window.removeEventListener("game-sound69",audio)
  destroyed=true;clearInterval(timer);badge.remove();banner.clear();dialog.removeEventListener('cancel',key,true)
  pending?.stop();for(const p of peers.values())p.stop()
  document.removeEventListener('click',guard,true);window.removeEventListener('keydown',key,true)
  window.removeEventListener('pagehide',stop)
 }
 dialog.addEventListener('cancel',key,true);document.addEventListener('click',guard,true);window.addEventListener('keydown',key,true);window.addEventListener('pagehide',stop)
 const timer=setInterval(update,100)
 lobby()
 return {stop,table,control,paint:shared.paint,effect:shared.effect}
}
