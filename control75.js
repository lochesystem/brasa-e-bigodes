import {maps,roster} from './chapter.js?v=56'

// A iniciativa continua no atacante. A decisão temporária pertence ao herói envolvido.
export function controls(){
 let turn=null,serial=0,decision=null
 return {
  begin(t){turn=t;serial++},
  end(){turn=null},
  async decide(t,fn){
   const prior=decision
   decision=t
   try{return await fn()}finally{decision=prior}
  },
  resolve(s,box){
   const normal=turn!=null&&turn===s.order[0]
   const t=box&&decision!=null?decision:normal?turn:null
   return {t,turnId:normal&&t===turn&&decision==null?serial:null}
  }
 }
}
export function turnBanner(){
 let previous=0,node,timer
 function clear(){clearTimeout(timer);node?.remove();node=null}
 function show(id,t){
  if(!id||id<=previous||!roster[t])return
  previous=id;clear()
  node=document.createElement('div')
  node.className='yourTurn75'
  node.setAttribute('role','status')
  node.innerHTML='<b>SUA VEZ</b><span></span>'
  node.lastChild.textContent=roster[t][0]
  document.body.append(node)
  if(node.showPopover)try{node.popover='manual';node.showPopover()}catch{node.removeAttribute('popover')}
  timer=setTimeout(clear,1000)
 }
 return {show,clear}
}
// Só recursos locais. A rede informa o número da sala e os índices das casas.
export function restoreMap(el,room){
 const m=Number.isInteger(room)&&maps[room]
 if(!m)return
 el.style.backgroundImage='url("'+m.art+'.webp")'
 el.style.backgroundSize=m.art.startsWith('under')?'100%':'200%'
 el.style.backgroundPosition=(m.q%2*100)+'% '+(m.q>1?100:0)+'%'
 for(const b of el.querySelectorAll('[data-cell]')){
  const pt=m.pts[Number(b.dataset.cell)]
  if(!pt){b.remove();continue}
  b.style.left=pt[0]/7.68+'%'
  b.style.top=pt[1]/7.68+'%'
 }
}
