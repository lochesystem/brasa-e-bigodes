// Campos de Barksburg, pp. 26–30. Coordinates use each local board's orientation.
import {maps,foes,live,water,bank,cardId,roster,die,record} from './chapter.js?v=39'
import {types,occupancy} from './encounters.js?v=37'
import {faces} from './faces.js'
export const startRoom=prev=>prev?.over==='win'&&[2,7].includes(prev.room)?2:6
// [room, exit, room, arrival] includes the reverse faces of the four tiles.
export const links=[
 [6,3,2,23],[6,10,9,5],[2,18,4,8],[2,9,0,16],[0,13,1,28],
 [4,13,9,11],[4,16,1,11],[1,8,5,5],[9,0,5,13],[5,0,3,16]
]
export function gates(room){
 return links.flatMap(([a,p,b,q])=>a===room?[[p,b,q]]:b===room&&room!==3&&!(room===1&&q>=24)?[[q,a,p]]:[])
}
export const together=(s,h)=>!water(s,h.p)&&live(s).every(v=>!water(s,v.p)&&bank(h.p)===bank(v.p))
export function special(s,p){
 switch(s.room){
  case 6:return [13,14,19,20].includes(p)?['scroll']:[]
  case 2:return [8,14].includes(p)?[50,3]:[3]
  case 4:return [54]
  case 9:return [47]
  case 1:return water(s,p)?[49]:[]
  case 5:return [25]
  case 3:return [65]
  default:return []
 }
}
const brief={
 6:'É preciso avisar Nextor. Abram caminho até a árvore de Barksburg. Procurem um pergaminho sobre a mesa ou sigam para a Cozinha para preparar o berrante.',
 2:'Procurem o Tesouro do Funileiro em qualquer casa. Entreguem a Nez e preservem a carta para construir o berrante em vez de correr. Junto à vassoura também há Anzol e Linha.',
 0:'A grade abre o caminho para o Esgoto. A porta lateral leva à Cozinha.',
 4:'Procurem o Garfo de Jantar em qualquer casa. As passagens levam ao Esgoto e aos túneis sob a Sala de Jantar.',
 9:'Procurem uma uva em qualquer casa. A saída lateral leva à Entrada do Túnel.',
 1:'Reúnam todos na mesma margem antes de explorar. A correnteza arrasta quem termina o turno na água. Busquem ali a Armadura de Escamas.',
 5:'Uma busca especial aqui rende Descanso. Preparem o grupo antes de subir ao Pátio. A batalha final impede o retorno.',
 3:'Seis guerreiros e oito baratas cercam a árvore. O tronco protege do corvo, mas só permite atacar a casa junto à entrada. A onda traz Brodie. Quando sair 1 de movimento fora da árvore, o corvo mergulha. Com Brodie presente, o gato intercepta o ataque. Só então usem a Erva de gato para afastá-lo.'
}
export function note(s){
 const hint=s.horn?' O berrante pode ser tocado no início de um turno no Pátio.':s.claw?' A Garra de Brodie está na reserva.':''
 return brief[s.room]+hint
}
export function deploy(s,units){
 const m=maps[3],overflow=m.enemies.flatMap(p=>m.edges[p]).filter(p=>p!==0)
 // Fill spawn spaces first, then use adjacent spaces without stacking over heroes.
 units.forEach(f=>f.p=-1)
 for(const f of units)f.p=[...m.enemies,...overflow].find(p=>occupancy(s,p)<4&&!s.team.some(h=>h.p===p))
}
export function canBuild(s,h){
 return s.chapter===6&&s.claw&&h.t===2&&h.items.includes(cardId(3))&&
  s.turn&&!s.turn.command&&!s.turn.acted&&!h.stun
}
export function build(s,h,roll=die){
 if(!canBuild(s,h))return
 const a=Array.from({length:roster[h.t][4]},()=>roll())
 const total=a.reduce((v,n)=>v+faces[n].steps,0),ok=total>=5
 delete s.turn.back;s.turn.acted=true
 if(ok){
  const id=cardId(3)
  h.items.splice(h.items.indexOf(id),1);s.discard.push(id)
  s.horn=true;s.claw=false;s.limit++
 }else s.wheel+=a.filter(n=>faces[n].cheese).length
 record(s,ok?'Berrante construído · +1 página':'Berrante incompleto · '+total+'/5')
 return {a,total,ok}
}
export function volley(s,roll=die){
 if(!s.horn||s.room!==3||s.chapter!==6)return
 s.horn=false
 const shots=foes(s).map(f=>{
  const a=Array.from({length:3},()=>roll()),d=Array.from({length:types[f.kind][4]},()=>roll())
  const hits=a.filter(n=>faces[n].bow).length,blocks=d.filter(n=>faces[n].shield).length
  const wounds=Math.min(f.hp,Math.max(0,hits-blocks))
  f.hp-=wounds
  s.wheel+=d.filter(n=>faces[n].cheese).length
  return {f,a,d,hits,blocks,wounds}
 })
 s.wheel+=3
 record(s,'Barksburg respondeu ao berrante · '+shots.length+' ataques · +3 queijos na roda')
 return shots
}
export const dives=(s,v,n)=>s.room===3&&!s.crowGone&&v.p!==0&&n===1&&(s.chapter!==6||v.kind!=='f')
export const cat=s=>foes(s).find(f=>f.kind==='f')
export function intercept(s,v){
 const f=cat(s)
 if(s.chapter!==6||s.room!==3||!f||s.crowGone||f===v)return false
 const edges=maps[3].edges[v.p].filter(p=>p!==0)
 const to=edges.find(p=>!occupancy(s,p)||p===f.p)
 if(to!=null)f.p=to
 s.crowGone=true
 record(s,'Brodie interceptou o corvo. O mensageiro está a salvo.')
 return true
}
