import {maps,roster} from './chapter.js?v=56'
import {peer,copy,signal,service} from './coop-net.js'
const $=id=>document.getElementById(id),view=$('view'),status=$('status')
const name=i=>roster[i]?.[0]||'Equipe'
const invite=location.hash.slice(1)
history.replaceState(null,'',location.pathname)
let send,closed=false,last=0,waiting=false,seen=-1
function add(tag,label,parent=view){
 const n=document.createElement(tag);n.textContent=label;parent.append(n);return n
}
function button(label,fn,parent){
 const b=add('button',label,parent)
 b.disabled=!fn
 b.onclick=fn
 return b
}
function show(d){
 if(closed||!d)return
 if(d.type==='full'){status.textContent='Sala lotada ou convite expirado.';return}
 if(d.type!=='view')return
 last=Date.now()
 if(d.live&&seen===d.stamp&&view.childElementCount)return
 seen=d.stamp
 $('reply').hidden=true
 document.querySelector('h1').textContent=d.title
 view.replaceChildren()
 if(!d.live){
  status.textContent=d.count+' / 5 na sala · Escolha um camundongo'
  for(const t of d.party){
   const label=d.mine===t?'Você':d.taken.includes(t)?'Ocupado':'Livre'
   button(name(t)+' · '+label,label==='Ocupado'?null:()=>send({pick:d.mine===t?null:t})).className=d.mine===t?'seat65':''
  }
  add('p',d.mine==null?'Sem personagem, você acompanha como espectador.':'Aguardando o anfitrião iniciar.')
  return
 }
 status.textContent=(d.mine==null?'Espectador':name(d.mine))+' · '+d.notice
 const cmd=k=>{if(!waiting){waiting=true;send({action:k,stamp:d.stamp});setTimeout(()=>waiting=false,350)}}
 if(d.art&&/^[a-z0-9]{1,8}$/.test(d.art)){
  const img=add('img','');img.className='strip65';img.src='./hq-'+d.art+'.webp'
 }
 if(d.board){
  const m=maps[d.room],board=add('div','')
  board.className='map65'
  board.style.backgroundImage='url('+m.art+'.webp)'
  board.style.backgroundSize=m.art.startsWith('under')?'100% 100%':'200% 200%'
  board.style.backgroundPosition=m.q%2*100+'% '+(m.q>1?100:0)+'%'
  for(let [p,[x,y]] of m.pts.entries()){
   const k='p'+p,foe=d.units.filter(u=>u.p===p&&u.enemy),friends=d.units.filter(u=>u.p===p&&!u.enemy)
   const active=d.actions.some(a=>a.k===k),goal=d.goals.includes(p)
   if(!active&&!foe.length&&!friends.length&&!goal&&!d.traps.includes(p))continue
   const label=foe.length?'⚔'+foe.length:friends.map(u=>name(u.t)[0]).join('')||(goal?'✦':d.traps.includes(p)?'!':'•')
   const b=button(label,active?()=>cmd(k):null,board)
   b.style.left=x/7.68+'%';b.style.top=y/7.68+'%'
   if(foe.length)b.className='foe'
   b.setAttribute('aria-label',d.actions.find(a=>a.k===k)?.label||label)
  }
  add('small',d.units.map(u=>u.name+' ♥'+u.hp).join(' · '))
 }
 add('p',d.text).className='read65'
 for(const {k,label} of d.actions)if(!/^p\d+$/.test(k))button(label,()=>cmd(k))
 if(d.log)add('p',d.log)
}
async function join(){
 status.textContent='Conectando…'
 const channel=peer(fn=>{send=fn;last=Date.now();$('reply').hidden=true},show,()=>{
  closed=true;view.replaceChildren();$('reply').hidden=true;status.textContent='Conexão encerrada. Peça um novo convite ao anfitrião.'
 })
 const auto=invite.startsWith('id-')&&service
 const offer=auto?(await signal('take',{id:invite.slice(3)})).offer:invite
 const answer=await channel.respond(offer)
 if(auto)await signal('answer',{id:invite.slice(3),answer})
 else{
  $('reply').hidden=false
  const field=document.querySelector('textarea')
  field.value=answer
  $('copy').onclick=async()=>{$('copy').textContent=await copy(field)}
 }
 setInterval(()=>{
  if(!closed&&last&&Date.now()-last>12000){status.textContent='Aguardando o anfitrião…';view.replaceChildren()}
 },3000)
}
if(invite)join().catch(()=>{status.textContent='Convite inválido ou expirado. Peça um novo link.'})
