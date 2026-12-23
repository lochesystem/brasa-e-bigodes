// De volta à barriga da besta, pp. 45–48. Indices use the artwork's own orientation.
import {live,foes,water,bank,cardId,record,roster} from './chapter.js?v=54'
export const bomb=cardId(61)
export const wheel=[20,21,22,27],pipe=5
export const labels={plant:'Nez · Plantar a Bomba Relógio',ignite:'Detonar a Bomba Relógio'}
const links=[
 [0,13,1,28],[1,8,10,10],[10,5,7,8],[10,16,13,2],[7,19,14,2],[13,17,14,7]
]
export function gates(s){
 const a=links.flatMap(([r,p,n,q])=>s.room===r?[[p,n,q]]:s.room===n?[[q,r,p]]:[])
 // The special pipe entrance is one-way. The reverse of the Forge is forbidden.
 if(s.room===14)a.push([12,15,pipe])
 return a
}
export function reserve(prev){
 if(prev?.chapter!==9||prev.over!=='win')return []
 const pair=prev.continuation||[...prev.escaped||[],...prev.team||[]]
 return pair.length===2&&pair.some(h=>h.t===0)&&!pair.some(h=>h.t===2)?pair:[]
}
export function group(prev){
 const pair=reserve(prev)
 return [2,1,3,4,5].filter(t=>!pair.some(h=>h.t===t)).slice(0,4)
}
export function init(s,prev){
 const pair=reserve(prev)
 if(pair.some(v=>s.team.some(h=>h.t===v.t)))throw Error('Esse herói está com Collin no capítulo IX.')
 s.reserve=JSON.parse(JSON.stringify(pair))
 s.deck=s.deck.filter(i=>i!==bomb&&!pair.some(h=>h.items?.includes(i)))
 s.team.find(h=>h.t===2).items.push(bomb)
 s.device='packed'
}
export function choices(s,h){
 if(s.room===15){
  if(s.device==='planted')return ['ignite']
  return h.t===2&&s.device==='packed'&&h.items.includes(bomb)&&wheel.includes(h.p)?['plant']:[]
 }
 if(foes(s).length)return []
 if(s.room===1&&!live(s).every(v=>!water(s,v.p)&&bank(v.p)===bank(h.p)))return []
 return gates(s).filter(([p])=>p===h.p).map(g=>g[1])
}
export function special(s,p){
 if(s.room===1&&water(s,p))return [54]
 if(s.room===7&&[2,4,5,19].includes(p))return ['scroll']
 if(s.room===14)return [25]
 return []
}
export function act(s,h,action,spawn,sync){
 if(!h?.hp||h.stun||!s.turn||s.order[0]!==h.t||s.turn.acted||s.turn.command||!labels[action]||!choices(s,h).includes(action))return false
 s.turn.acted=true;delete s.turn.back
 if(action==='plant'){
  h.items.splice(h.items.indexOf(bomb),1)
  s.device='planted'
  record(s,'Nez encaixou a Bomba Relógio na engrenagem.')
 }else{
  s.device='spent'
  spawn(s,'6r');sync(s)
  record(s,'A roda parou. Seis guerreiros entraram na Forja.')
 }
 return true
}
export function debris(s,wound){
 const last=[...s.sequence].reverse().map(id=>live(s).find(h=>h.t===id)).find(Boolean)
 if(!last)return 'A engrenagem desabou.'
 const victims=live(s).filter(h=>h.p===last.p),enemies=foes(s).filter(f=>f.p===last.p)
 for(const f of enemies)f.hp--
 for(const h of victims){
  if(wound)wound(h,1)
  else {h.hp--;if(!h.hp){h.cheese=0;s.page++}}
 }
 return 'Destroços atingiram '+roster[last.t][0]+' e as demais miniaturas na casa. '+(victims.length+enemies.length)+' atingida(s) · −1 PV cada.'
}
export function complete(s){
 if(s.room!==15||s.device!=='spent'||foes(s).length||s.wheel>=6||s.page>=s.limit||!live(s).length)return false
 s.continuation=[...s.reserve,...s.team].map(h=>({t:h.t,items:[...h.items],weapon:h.weapon,skills:[...h.skills||[]],cheese:h.cheese}))
 s.over='win';return true
}
export function note(s){
 switch(s.room){
 case 0:return 'Nez guarda a Bomba Relógio na mochila. Derrotem os quatro guardas e desçam pela grade central.'
 case 1:return 'Na água, procurem o Garfo de Jantar. Para sair rumo aos cristais, reúnam todos na margem da passagem, fora da água.'
 case 10:return 'Em cada cristal, a rainha entrega a Andon um anel de safiras. Seu encanto protege quem o dono ama. Sigam pelo cano ao sul ou virem o bloco para o laboratório.'
 case 7:return 'Procurem um pergaminho de uso único nas áreas marcadas. A saída inferior leva aos Encanamentos.'
 case 13:return 'Atravessem o Cano de Drenagem e explorem a conexão à direita para chegar aos Encanamentos.'
 case 14:return 'Procurem o Ponto de Descanso. A boca do cano na direita leva à Forja mesmo com a diferença de cores. Não há volta por essa passagem.'
 case 15:return (s.device==='packed'?'As badaladas soam ao longe. Leve Nez até uma marca junto à roda, embaixo à esquerda. Plantar substitui um ataque.':s.device==='planted'?'Qualquer rato com a ação disponível pode detonar a bomba. Seis guerreiros virão defender a Forja.':'A roda parou. Derrotem todos os lacaios da Forja.')+' Em uma onda, o último rato ativo da iniciativa e todos na casa dele sofrem um ferimento.'
 }
}
export function objective(s){
 const n=foes(s).length
 const goal=s.room===15?({packed:'Plantar com Nez',planted:'Detonar a bomba',spent:'Limpar a Forja'})[s.device]:({0:'Abrir a grade',1:'Reunir na margem',10:'Atravessar os cristais',7:'Ir aos Encanamentos',13:'Atravessar o cano',14:'Entrar na Forja'})[s.room]
 return goal+(n?' · ⚔ '+n:'')
}
