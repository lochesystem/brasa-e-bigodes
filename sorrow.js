// Procurando pela Tristeza, pp. 34–39. Local cell indices stay in texture orientation.
import {live,foes,cardId,record,water} from './chapter.js?v=39'
import {occupancy} from './encounters.js?v=37'
export const bed=[17,18,19,22,23,24], chest=[16,21]
const tunnels=[4,9,10,12]
const links=[
 [7,0,6,17],[6,3,2,23],[2,14,0,11],[0,22,11,10],
 [7,8,10,5],[6,8,9,4],[6,10,9,5],[2,18,4,8],[0,13,1,28],[11,12,12,0],
 [9,11,10,0],[10,10,1,8]
]
export const labels={tray:'Pedir ajuda a Miz Maggie',pipe:'Levitar até os Túneis Reais',heal:'Dar o elixir ao rei',saveKing:'Usar a escova de Vanestra'}
export function enter(s){
 if(tunnels.includes(s.room))s.firstTunnel??=s.room
}
export function gates(s){
 const a=links.flatMap(([r,p,n,q])=>s.room===r?[[p,n,q]]:s.room===n?[[q,r,p]]:[])
 if(s.room===1)for(const p of [21,22,30,31])a.push([p,'pipe',9])
 return a
}
const carrier=s=>live(s).some(h=>h.t===s.elixir)
export function choices(s,h){
 const a=[]
 if(s.room===2&&s.maggie&&carrier(s)&&!s.tray)a.push('tray')
 if(s.room===11){
  if(!s.cured&&carrier(s)&&live(s).every(v=>bed.includes(v.p)))a.push('heal')
  if(s.cured&&s.brush&&live(s).some(v=>v.t===1))a.push('saveKing')
 }
 if(foes(s).length)return a.filter(k=>k==='tray')
 if(s.room===12&&!live(s).every(v=>v.p<3))return a
 for(const [p,n] of gates(s)){
  if(p!==h.p)continue
  if(n==='pipe'&&s.float!==h.t)continue
  if(s.room===1&&n===10&&!live(s).every(v=>!water(s,v.p)&&v.p%4<2))continue
  a.push(n)
 }
 return a
}
export function travel(s,h,dest,visit){
 if(dest==='heal'){s.cured=true;delete s.elixir;record(s,'Andon despertou. A lâmina está no baú.');return}
 if(dest==='saveKing'){s.brush=false;s.kingRescued=true;record(s,'Maginos transformou Andon em rato. Conquista Rei.');return}
 if(dest==='tray'){
  s.tray=true;s.limit++;s.sneak=!s.visits[11]
  visit(s,11,14)
 }else if(dest==='pipe')visit(s,12,9)
 else visit(s,dest,gates(s).find(([p,n])=>p===h.p&&n===dest)[2])
}
export function special(s,p){
 const a=[]
 if(s.room===7){
  a.push('elixir')
  if([0,2,3,4,5,11,19].includes(p))a.push('scroll')
 }
 if(s.room===s.firstTunnel&&!s.groupTaken)a.push(...[47,48,50,53,54].filter(ref=>s.deck.includes(cardId(ref))))
 if(s.room===1&&water(s,p))a.push(50)
 if(s.room===6){a.push(47);if([12,13,18,19].includes(p))a.push(37)}
 if(s.room===2)a.push(54)
 if(s.room===11&&s.cured&&chest.includes(p)&&!s.blade)a.push(17)
 return a
}
export function deploy(s,units,wave=false){
 const spaces=wave?bed:[...bed,0,1,2,3,4,5,6,7,8,9]
 for(const u of units){
  const zone=wave||u.kind==='s'?bed:u.kind==='e'?[0,1,5,6]:[4,9,14,15,20]
  const p=[...zone,...spaces].find(p=>occupancy(s,p)-(u.p===p?(u.kind==='s'?4:1):0)<=(u.kind==='s'?0:3))
  if(p!=null)u.p=p
 }
}
export function noise(s,steps){
 if(s.chapter===8&&s.room===11&&s.sneak&&steps===1){s.wheel++;record(s,'Ruído na bandeja · +1 queijo');return true}
 return false
}
export function note(s){
 const text={
 7:'Procurem o elixir antes de sair. Os pergaminhos ficam nas marcas da bancada e do chão. A oeste fica a Sala de Jantar. A passagem central leva aos cristais.',
 6:'Procurem Levitar à esquerda da mesa ou uma uva em qualquer casa. Uma onda atrai Brodie.',
 2:s.maggie?'Com o elixir, use Explorar para pedir a bandeja de Maggie e ganhar uma página.':'Procurem o garfo. A porta da direita leva à guarda.',
 0:'Os disfarces enganam dois guerreiros comuns. Sigam à direita para os Aposentos do Rei.',
 1:'Derrotar Skitter-Clak dá uma página. Leiam Levitar junto à grade na extremidade da correnteza e explorem o cano. Na água há um Barbante Azul.',
 12:'Atravessem a água e reúnam todos na margem superior esquerda para explorar a passagem.',
 11:s.blade?'Eliminem os últimos lacaios.':s.cured?'Busquem a lâmina no baú embaixo à esquerda. A roda receberá três queijos.'+(s.brush?' Maginos pode usar a escova antes da busca.':''):(s.sneak?'Cada 1 de movimento soma um queijo até a primeira onda. ':'')+'Sem lacaios, reúnam todos na cama embaixo à direita e usem Explorar para dar o elixir.'
 }
 return (text[s.room]||'Sigam as marcas douradas para explorar.')+(s.room===s.firstTunnel&&!s.groupTaken?' Primeiros túneis · procurem um item de grupo.':'')
}
