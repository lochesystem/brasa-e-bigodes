import {heroCard,showHall,seats} from './hall.js?v=73'
import {roster} from './chapter.js?v=56'
import {peer,copy,relay,service} from './coop-net.js?v=76'
import {turnBanner,restoreMap} from './control75.js'
import {replica} from './sync69.js?v=76'
import {playStory} from './storyview.js?v=82'
import {cube} from './roll.js?v=82'
import {scenes} from './chronicle.js?v=60'
import {score} from './sound.js?v=82'
const $=id=>document.getElementById(id)
const tags=new Set('button div span strong small h1 h2 h3 h4 i b p br img section article aside ul ol li header footer em output label table thead tbody tr th td hr figure figcaption progress'.split(' '))
function unpack(node){
 if(typeof node==='string')return document.createTextNode(node)
 const [tag,cls,attrs,...children]=node
 if(tag==='die'){
  const kind=attrs.split(' ').find(x=>['ember','azure','jade'].includes(x))
  const tmp=document.createElement('div')
  tmp.innerHTML=cube([1,2,3,4,5,6].includes(cls)?cls:1,kind||'jade',{good:()=>attrs.includes('success')})
  return tmp.firstElementChild
 }
 const el=document.createElement(tags.has(tag)?tag:'span')
 el.className=String(cls)
 for(const [key,v] of Object.entries(attrs)){
  if(key==='cell'&&tag==='button'&&Number.isInteger(v))el.dataset.cell=v
  if(key==='action'&&tag==='button'&&/^b\d+$/.test(v))el.dataset.action=v
  if(['title','alt','aria-label','aria-pressed'].includes(key))el.setAttribute(key,v)
  if(key==='src'&&/^(\.\/)?[\w.-]+\.(webp|png|jpg)$/i.test(v))el.src=v
  if(key==='style')for(const pair of v.split(';')){
   const [prop,value]=pair.split(':').map(x=>x.trim())
   if(/^(--[\w-]+|background-position|background-size|color|width|height|grid-column|opacity|transform)$/.test(prop)&&/^[\w#.% ,()_-]+$/.test(value)&&!/url/i.test(value))el.style.setProperty(prop,value)
  }
 }
 el.append(...children.map(unpack))
 if(el.classList.contains('select34'))restoreMap(el,attrs.room)
 return el
}
function cleanState(o){
 if(typeof o==='string')return o.replace(/[<>"'&]/g,'')
 if(o&&typeof o==='object')for(const k of Object.keys(o)){
  if(['__proto__','constructor','prototype'].includes(k))delete o[k]
  else o[k]=cleanState(o[k])
 }
 return o
}
export async function guest(engine){
 const invite=location.hash.slice(1),paint=replica(engine),dialog=$('popup'),tray=$('tray')
 history.replaceState(null,'',location.pathname+'?guest=1')
 let send,story,live=false,closed=false,last=Date.now(),stamp=-1,actions=new Set(),pending=false,oldPanel='',channel
 const banner=turnBanner()
 const badge=document.createElement('button')
 badge.id='room65';badge.hidden=true;document.body.append(badge)
 const exit=()=>{channel?.stop();location.replace('./')}
 badge.onclick=()=>{if(confirm('Sair da companhia? Para voltar será preciso outro convite.'))exit()}
 function lobby(message,title='Brasa e Bigodes'){
  showHall(dialog,title,false,'<section aria-live="polite"></section>')
  dialog.querySelector('section').textContent=message
  $('leave69').onclick=exit
 }
 function stop(){
  if(closed)return
  closed=true;live=false;banner.clear();story?.close();score(null);badge.hidden=true;tray.hidden=true
  document.body.classList.remove('showcase')
  lobby('Conexão encerrada. Peça um novo convite ao anfitrião.')
 }
 function panel(d){
  const p=d.panel,token=JSON.stringify(p)
  if(token===oldPanel)return
  oldPanel=token
  if(!p?.dice){tray.hidden=true;tray.replaceChildren()}
  if(!p||p.dice){dialog.close();dialog.replaceChildren()}
  if(!p)return
  const root=p.dice?tray:dialog
  root.className=p.cls;root.setAttribute('aria-label',p.title||'Companhia')
  if(p.nodes)root.replaceChildren(...p.nodes.map(unpack))
  else{
   root.textContent=d.text||''
   for(const {k,label} of d.actions){
    const b=document.createElement('button');b.dataset.action=k;b.textContent=label;root.append(b)
   }
  }
  if(p.dice){
   tray.hidden=false
   const count=Math.max(1,...[...tray.querySelectorAll('.diceRow')].map(r=>r.childElementCount))
   const size=tray.classList.contains('many')?Math.min(75,innerWidth/(count*1.55+1.5),innerHeight*.146):Math.min(128,innerHeight*.25,innerWidth*.28)
   tray.style.setProperty('--size',size+'px')
   if(!tray.matches('.waiting,.settled')&&tray.querySelector('.rollButton')?.textContent==='Pular')
    tray.querySelectorAll('.tumble').forEach((el,i)=>el.animate([{transform:'translateY(-80%) rotateX(550deg) rotateY(620deg)'},{transform:'translateY(0) rotateX(210deg) rotateY(240deg)',offset:.46},{transform:'translateY(-15%) rotateX(92deg) rotateY(75deg)',offset:.65},{transform:'none'}],{duration:1120,delay:i*18}))
  }else if(!dialog.open)dialog.showModal()
 }
 function show(d){
  if(closed||d?.type!=='view')return
  last=Date.now()
  const multiple=Array.isArray(d.mine)
  const myHeroes=multiple?d.mine:d.mine==null?[]:[d.mine]
  if(!d.live){
   if(!$('seats65')?.dataset.count)lobby('',d.title)
   const grid=seats(d.count,d.party.length)
   if(!multiple)dialog.querySelector('section').textContent='Escolha um herói.'
   const reserved=multiple&&!d.owners.includes('host')&&d.owners.filter(x=>x==='cpu').length===1
   for(const [i,t] of d.party.entries()){
    const mine=myHeroes.includes(t)
    const owner=multiple?d.owners[i]:d.taken.includes(t)?'taken':'cpu'
    const locked=!mine&&(owner!=='cpu'||reserved)
    const label=mine?'Você':owner==='host'||owner==='cpu'&&reserved?'Anfitrião':owner==='cpu'?'Livre':owner==='taken'?'Ocupado':'Amigo '+owner
    grid.append(heroCard(t,label,mine,locked,()=>send({pick:mine&&!multiple?null:t})))
   }
   if(multiple){
    const free=d.party.filter((t,i)=>d.owners[i]==='cpu')
    dialog.querySelector('section').textContent=free.length?
     'Ao iniciar, '+(d.hostExtras?'o anfitrião':'o computador')+' assume os heróis livres.':
     myHeroes.length?'Aguardando o anfitrião iniciar.':d.count>d.party.length?'Você acompanha como espectador.':'Peça para liberarem um herói.'
   }
   return
  }
  if(stamp===d.stamp)return
  if(!live){dialog.close();dialog.replaceChildren();live=true;badge.hidden=false}
  stamp=d.stamp;pending=false;actions=new Set(d.actions.map(a=>a.k))
  badge.textContent=(actions.size&&myHeroes.length?roster[myHeroes.includes(d.activeHero)?d.activeHero:myHeroes[0]][0]+' · Sua vez':(myHeroes.length?'':'Espectador · ')+d.notice)+' · '+d.count+'/5'
  badge.title='Sair da sala'
  if(!d.story&&story){story.close();story=null}
  paint(cleanState(d.view))
  panel(d)
  if(actions.size&&myHeroes.includes(d.activeHero))banner.show(d.turnId,d.activeHero)
  if(d.story){
   const {n,keys,room,at}=d.story,key=JSON.stringify([n,keys,room])
   if(!Number.isInteger(n)||!keys.every(k=>Array.isArray(scenes[n]?.[k]))||!/^[a-z0-9]*$/i.test(room))return
   if(story?.key!==key){
    story?.close();story={key}
    playStory(n,keys,room,()=>{},story)
   }
   story.seek?.(at)
  }
  for(const b of document.querySelectorAll('#tray button,#popup button'))b.disabled=!actions.has(b.dataset.action)
 }
 function command(e){
  if(!live)return
  const el=e.target.closest('button')
  if(el===badge||['full','topview','rotate','plus','minus','focus','return','enableAudio'].includes(el?.id))return
  e.preventDefault();e.stopImmediatePropagation()
  if(!el||dragged&&e.detail&&el.classList.contains('spot'))return
  if(el.id==='sound')return engine.mute()
  const action=el.dataset.action||(el.classList.contains('spot')?'p'+el.dataset.p:el.dataset.h!=null?'hero'+el.dataset.h:el.id)
  if(actions.has(action)&&!pending){
   pending=true;send({action,stamp})
   setTimeout(()=>pending=false,650)
  }
 }
 // Arrastar a câmera não deve enviar um movimento de peça.
 let start,dragged
 $('field').addEventListener('pointerdown',e=>{start=[e.clientX,e.clientY];dragged=false},true)
 $('field').addEventListener('pointermove',e=>{
  if(start&&Math.hypot(e.clientX-start[0],e.clientY-start[1])>7)dragged=true
 },true)
 window.addEventListener('pointerup',()=>start=null,true)
 document.addEventListener('click',command,true)
 window.addEventListener('keydown',e=>{if(live&&e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation()}},true)
 dialog.addEventListener('cancel',e=>e.preventDefault())
 lobby(invite?'Conectando…':'Peça um novo convite ao anfitrião.')
 if(!invite)return
 const auto=invite.startsWith('id-')&&service
 channel=(auto?relay:peer)(fn=>{send=fn;last=Date.now()},show,stop)
 addEventListener('pagehide',()=>channel.stop(),{once:true})
 try{
  if(auto)await channel.respond(invite.slice(3))
  else{
   const answer=await channel.respond(invite)
   const section=dialog.querySelector('section')
   section.innerHTML='<p>Devolva a resposta ao anfitrião.</p><textarea readonly></textarea><button>Copiar resposta</button>'
   const field=section.querySelector('textarea');field.value=answer
   section.querySelector('button').onclick=()=>copy(field)
  }
  setInterval(()=>{if(live&&!closed&&Date.now()-last>16000)channel.stop()},2500)
 }catch{stop()}
}
