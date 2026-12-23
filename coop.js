import {Table,plan} from './coop-core.js'
import {peer,link,copy,service,relay} from './coop-net.js?v=67'
import {roster,routes,foes,live,map} from './chapter.js?v=56'
import * as C from './campaign.js?v=59'
const $=id=>document.getElementById(id),name=t=>roster[t]?.[0]||'Equipe'
const html=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
export function host({party,title,start,read,back}){
 const table=new Table(party),peers=new Map(),dialog=$('popup')
 let no=0,current,stamp=0,actions={},previous='',last=0,sending=false,destroyed=false,pending=null,botAt=0,manual=false,locked=false
 const badge=document.createElement('button')
 badge.id='room65';badge.hidden=true;document.body.append(badge)
 const taken=()=>[...table.seats.values()].filter(x=>x!=null)
 const notice=()=>[...table.seats].map(([key,t])=>(key==='host'?'Você':'Amigo '+key)+' · '+(t==null?'Espectador':name(t))).join('　')
 function lobby(){
  if(destroyed||table.live)return
  dialog.className='wide';dialog.setAttribute('aria-label','Sala cooperativa')
  dialog.innerHTML='<div id="coop65"><small>'+html(title)+' · '+table.seats.size+' / 5</small><h2>Companhia</h2><p>Escolha seu camundongo. O computador joga com os que sobrarem.</p><div id="seats65"></div><p id="members65"></p><button id="invite65">Convidar amigo</button><div id="exchange65"></div><small>Um convite por amigo. '+(service?'A sala é temporária. O servidor recebe somente os comandos e a visão compartilhada.':'Conexão direta WebRTC com descoberta de rede via Google STUN.')+' Compartilhe só com pessoas de confiança. Mantenha esta aba aberta.</small><button class="seat65" id="go65">Iniciar</button><button id="back65">Voltar</button></div>'
  if(!dialog.open)dialog.showModal()
  $('back65').onclick=()=>{stop();back()}
  $('invite65').onclick=invite
  $('go65').onclick=()=>{
   if(!table.start())return
   pending?.stop();pending=null
   dialog.close();badge.hidden=false
   start()
  }
  refresh()
 }
 function refresh(){
  if(table.live||destroyed||!$('seats65'))return
  $('coop65').querySelector('small').textContent=title+' · '+table.seats.size+' / 5'
  $('seats65').replaceChildren()
  for(const t of party){
   const b=document.createElement('button'),owner=table.owner(t)
   b.textContent=name(t);b.disabled=owner!=='cpu'&&owner!=='host'
   if(owner==='host')b.className='seat65'
   b.onclick=()=>{table.choose('host',owner==='host'?null:t);refresh()}
   $('seats65').append(b)
  }
  $('members65').textContent=notice()
  $('go65').disabled=table.seats.get('host')==null||taken().length<Math.min(table.seats.size,party.length)||!!pending
  $('invite65').disabled=!!pending||table.seats.size>=5
  broadcast()
 }
 function broadcast(frame={}){
  for(const [id,p] of peers){
   const mine=table.seats.get(id)
   p.send({type:'view',title,count:table.seats.size,live:table.live,party,taken:taken(),mine,...frame,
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
    if(!table.live){if(table.choose(id,data.pick))refresh();return}
    if(typeof data.action!=='string'||!table.allowed(id,read().s?.order?.[0],data.stamp,stamp))return
    update()
    if(id!==current||stamp!==data.stamp||!Object.hasOwn(actions,data.action))return
    const cmd=actions[data.action];stamp++;previous='';execute(cmd)
   },()=>{
    if(destroyed)return
    if(pending===p){pending=null;box.textContent='Convite encerrado. Gere outro se necessário.'}
    table.seats.delete(id);peers.delete(id);previous='';refresh()
   })
   pending=p;refresh()
   $('cancel65').onclick=p.stop
   const offer=await p.offer()
   if(pending!==p)return
   const ticket=service&&{id:offer}
   if(pending!==p)return
   msg.textContent=ticket?'Envie o link. Expira em 5 minutos.':'Envie o link e cole a resposta do amigo abaixo.'
   box.insertAdjacentHTML('beforeend','<textarea id="url65" readonly aria-label="Convite"></textarea><button id="copy65">Copiar convite</button>')
   const url=$('url65')
   url.value=link(ticket?'id-'+ticket.id:offer)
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
 function execute(cmd){
  if(locked||!cmd?.el?.isConnected||cmd.el.disabled)return
  locked=true
  try{sending=true;cmd.el.click()}finally{sending=false;setTimeout(()=>{locked=false;previous=''},300)}
 }
 function update(){
  if(!table.live||destroyed)return
  const {s,busy,mode}=read(),now=Date.now()
  const story=$('chronicle57'),tray=$('tray')
  const h=s?.team.find(u=>u.t===s.order[0]),t=h?.t
  const rolling=!tray.hidden&&tray.querySelector('small')?.textContent.includes('MOVIMENTO')
  const active=!!(h&&(s.turn||rolling)&&!s.over&&!s.intro&&!story)
  const owner=active?table.owner(t):'host'
  const box=dialog.open?dialog:!tray.hidden?tray:null
  const restricted=box===dialog&&(dialog.classList.contains('bookPage')||dialog.querySelector('#mix,[data-opt],#coop65'))
  current=restricted?'host':owner
  if(current!=='cpu')manual=false
  const auto=current==='cpu'&&!manual
  const frame={notice:active?name(t)+' · '+(owner==='host'?'Anfitrião':owner==='cpu'?(manual?'IA pausada':'Computador'):'Amigo '+owner):'Anfitrião conduz a cena',board:false}
  actions={}
  function add(k,el,label){
   if(el&&!el.disabled&&!el.hidden&&el.getClientRects().length)actions[k]={el,label:(label||el.innerText||el.getAttribute('aria-label')||el.title||'Confirmar').trim().slice(0,260)}
  }
  if(story){
   frame.text=[story.querySelector('b')?.offsetWidth?story.querySelector('b').textContent:'',story.querySelector('p').textContent].join(' ')
   frame.art=story.querySelector(story.classList.contains('comic')?'.panelart':'.lit')?.style.backgroundImage.match(/hq-([a-z0-9]+)\.webp/)?.[1]
  }else if(box){
   frame.text=restricted?'Aguardando o anfitrião…':box.innerText.slice(0,2400)
   if(active&&!restricted)box.querySelectorAll('button').forEach((b,i)=>{
    if(!b.matches('#menu,#options,[data-opt]')&&!/^(Início|Recomeçar|Próximo capítulo|Sair|Menu|Jogar novamente)$/i.test(b.innerText.trim()))add('b'+i,b)
   })
  }else if(s){
   frame.board=true;frame.room=s.room;frame.goals=C.marks(s);frame.traps=s.traps
   frame.units=[...live(s).map(u=>({name:name(u.t),t:u.t,hp:u.hp,p:u.p})),...foes(s).map(u=>({name:read().bug(u),enemy:true,hp:u.hp,p:u.p}))]
   frame.text=map(s).name+' · '+C.objective(s)+' · '+$('tip').innerText
   frame.log=s.log.slice(0,2).join(' · ')
   if(active&&!busy){
    for(const b of $('board').querySelectorAll('.spot.available,.spot.target'))add('p'+b.dataset.p,b,b.getAttribute('aria-label'))
    for(const id of ['actor','walk','attack','search','skill','undo','end'])add(id,$(id))
   }
  }else frame.text='Preparando a companhia…'
  const sig=JSON.stringify([frame,current,t,s?.round,s?.turn?.steps,mode,Object.entries(actions).map(([k,b])=>[k,b.label])])
  if(sig!==previous){previous=sig;stamp++;botAt=now+1100;last=0}
  if(now-last>3000){broadcast({...frame,stamp});last=now}
  badge.textContent=frame.notice+' · '+table.seats.size+'/5'+(owner==='cpu'?(manual?' · Retomar IA':' · Pausar IA'):'')
  if(!auto||locked||now<botAt)return
  botAt=now+1400
  if(box){
   if(box===tray)execute(Object.values(actions).find(b=>b.el.classList.contains('rollButton')))
   // Decisões de missão e de inventário são confirmadas pelo anfitrião.
   return
  }
  if(!frame.board||busy||!actions.end)return
  const points=cls=>Object.entries(actions).filter(([k,b])=>k.startsWith('p')&&b.el.classList.contains(cls)).map(([k])=>Number(k.slice(1)))
  const goals=foes(s).length?foes(s).map(f=>f.p):s.chapter===1&&s.room===4&&s.visits?.[2]?[0]:frame.goals
  const cmd=plan({targets:points('target'),moves:points('available'),goals,dist:(i,j)=>routes(s,i)[j]?.length??100,here:h.p,traps:s.traps,
   exit:C.choices(s,h).length||actions.end.label!=='Encerrar',special:actions.search&&C.specials(s,h).length,stand:h.down&&actions.walk,search:!!actions.search})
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
 function key(e){if(table.live&&current!=='host'&&current!=='cpu'&&['Escape','Enter',' '].includes(e.key)){e.preventDefault();e.stopImmediatePropagation()}}
 function stop(){
  if(destroyed)return
  destroyed=true;clearInterval(timer);badge.remove()
  pending?.stop();for(const p of peers.values())p.stop()
  document.removeEventListener('click',guard,true);window.removeEventListener('keydown',key,true)
  window.removeEventListener('pagehide',stop)
 }
 document.addEventListener('click',guard,true);window.addEventListener('keydown',key,true);window.addEventListener('pagehide',stop)
 const timer=setInterval(update,180)
 lobby()
 return {stop,table}
}
