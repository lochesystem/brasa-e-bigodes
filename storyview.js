import {enterStory} from './story-orientation.js?v=58'
import {cast,scenes} from './chronicle.js?v=60'
import {chapters} from './storybook.js'
import {storyTheme} from './story-score.js?v=62'
import {cue,storyMusic} from './sound.js?v=81'
const artPath=id=>'./hq-'+id+'.webp'+(id==='c1'?'?v=79':id==='p2'?'?v=61':'')
const art=id=>'url("'+artPath(id)+'")'
const roman=' I II III IV V VI VII VIII IX X XI'.split(' ')
export function playStory(n,keys,room='',record=null,remote=null){
 const frames=keys.flatMap(key=>(scenes[n][key]||[]).map((line,i)=>({key,line,theme:storyTheme(n,key,i)})))
 if(!frames.length)return Promise.resolve()
 return new Promise(done=>{
 const el=document.createElement('dialog')
 el.id='chronicle57'
 el.setAttribute('aria-label',chapters[n].title)
 el.innerHTML='<div class="scenery"></div><div class="panelart"></div><div class="pair"><i></i><i></i></div><div class="nvheader"><strong></strong><button data-history>Histórico</button><button data-auto aria-pressed="false">Auto</button><button data-skip>Pular ›</button></div><div class="nvsection"><b></b><p></p><div class="nvfooter"><span></span><em></em></div></div><div class="nvarticle" hidden></div>'
 document.body.append(el)
 const q=v=>el.querySelector(v),text=q('p'),history=q('.nvarticle'),autoBtn=q('[data-auto]'),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
 let at=0,auto=false,typing,delay,full='',left,right,back='t',closed=false
 if(!record)q('[data-skip]').textContent='Fechar ×'
 const stop=()=>{clearInterval(typing);clearTimeout(delay)}
 const end=()=>{
  if(closed)return
  closed=true;stop();storyMusic('');release();el.close();el.remove();done()
 }
 function skip(){
  if(!record)return end()
  const key=frames[at].key
  record?.(key)
  while(frames[at]?.key===key)at++
  if(at===frames.length)return end()
  history.hidden=true;render()
 }
 function schedule(){
  clearTimeout(delay)
  if(auto&&history.hidden&&text.textContent===full)delay=setTimeout(next,Math.max(2100,full.length*48))
 }
 function complete(){clearInterval(typing);text.textContent=full;schedule()}
 function next(){
  if(!history.hidden||closed)return
  if(text.textContent!==full)return complete()
  const key=frames[at].key
  if(frames[++at]?.key!==key)record?.(key)
  if(at===frames.length)return end()
  render()
 }
 function render(){
  stop()
  const {line,key}=frames[at],[id,body,sound]=line.split('|'),panel=id.startsWith('#')
  el.playback={n,keys,room,at}
  storyMusic(frames[at].theme)
  if(panel)back=id.slice(1)
  else if(!at||frames[at-1].key!==key)back=room||'t'
  el.className=panel?'comic':'talk'
  const title=key==='prologue'?'Prólogo · A hora de Tip dormir':roman[n]+'  ·  '+chapters[n].title
  q('strong').textContent=title
  el.setAttribute('aria-label',title)
  if(record)q('[data-skip]').textContent=key==='prologue'?'Pular prólogo ›':'Pular ›'
  q('.scenery').style.backgroundImage=art(back)
  q('span').textContent=(at+1)+' / '+frames.length
  q('em').textContent=at===frames.length-1?'Concluir  ◆':'Avançar  ›'
  if(panel){
   const box=q('.panelart');box.style.backgroundImage=art(back)
   el.style.setProperty('--ratio','calc(var(--sw) * '+(back==='t'||back==='guard'?56.25:back.startsWith('d')?48.6:/^[ac]/.test(back)?32:23.6)+')')
   if(!reduce&&back==='en0'){
    const glow=document.createElement('div')
    glow.style.cssText='position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 94% 34%,#fffde2 2%,#ffc567 23%,#ffb64600 72%);transform-origin:94% 34%'
    el.append(glow)
    glow.animate([{transform:'scale(.04)',opacity:.8},{transform:'scale(2.3)',opacity:.93,offset:.4},{transform:'scale(3)',opacity:0}],{duration:850}).onfinish=()=>glow.remove()
    box.animate([{opacity:0,filter:'brightness(4) sepia(1)'},{opacity:1,filter:'brightness(1) sepia(0)'}],{duration:850})
   }else if(!reduce&&frames[at-1]?.line.split('|')[0]!==id)box.animate([{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0)'}],{duration:390,easing:'ease-out'})
  }else{
   const speaker=parseInt(id[0],16),other=parseInt(id[1],16)
   if(left===speaker||right===other||speaker!==right&&other!==left&&(speaker<6||speaker===12)){left=speaker;right=other}
   else{right=speaker;left=other}
   for(const [j,v] of [left,right].entries()){
    const face=q('.pair').children[j]
    // Tip já olha para a esquerda no retrato original.
    face.style.scale=cast[v]==='Tip'?(j===1?'1':'-1 1'):''
    face.style.backgroundImage=art('p'+v);face.className=v===speaker?'lit':''
   }
   q('b').textContent=cast[speaker]
   q('b').className=right===speaker?'right':''
  }
  cue(sound||'tap',sound==='steps'?4:1)
  full=body;text.textContent=''
  if(panel||reduce)complete()
  else{
   let i=0
   typing=setInterval(()=>{text.textContent=full.slice(0,++i);if(i>=full.length)complete()},26)
  }
  const nextID=frames[at+1]?.line.split('|')[0]
  if(nextID?.startsWith('#'))new Image().src=artPath(nextID.slice(1))
 }
 function toggle(){
  history.hidden=!history.hidden
  if(history.hidden){schedule();return}
  stop();text.textContent=full
  history.replaceChildren()
  for(const f of frames.slice(0,at+1)){
   const [id,v]=f.line.split('|'),row=document.createElement('div')
   row.textContent=(id[0]==='#'?'':cast[parseInt(id[0],16)]+'  •  ')+v
   history.append(row)
  }
  history.scrollTop=history.scrollHeight
 }
 el.onclick=e=>{
  const b=e.target.closest('button')
  if(b===q('[data-skip]'))return skip()
  if(b===autoBtn){el.focus();auto=!auto;autoBtn.setAttribute('aria-pressed',auto);schedule();return}
  if(b===q('[data-history]')){el.focus();return toggle()}
  if(!history.hidden)return toggle()
  if(!e.target.closest('.nvheader'))next()
 }
 el.onkeydown=e=>{
  e.stopPropagation()
  if(e.key==='Escape'){e.preventDefault();if(!e.repeat)history.hidden?skip():toggle()}
  else if(e.key==='ArrowRight'||(['Enter',' '].includes(e.key)&&e.target.tagName!=='BUTTON')){e.preventDefault();if(!e.repeat)next()}
 }
 el.oncancel=e=>{e.preventDefault();history.hidden?skip():toggle()}
 el.showModal()
 const release=enterStory(el)
 el.onclose=end
 if(remote){
  el.onclick=null;el.onkeydown=null;el.oncancel=e=>e.preventDefault()
  el.querySelectorAll('button').forEach(b=>b.disabled=true)
  remote.close=end
  remote.seek=i=>{
   if(closed||!frames[i]||i===at)return
   at=i;render()
  }
 }
 el.focus();render()
 })
}
