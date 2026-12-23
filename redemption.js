// A Redenção de Vurst, pp. 40–44. Board indices refer to unrotated images.
import {cardId,live,foes,maps,record,routes,roster,die} from './chapter.js?v=53'
import {types,occupancy} from './encounters.js?v=37'
import {faces} from './faces.js'
export const captain=s=>s.foes?.find(f=>f.captain)
export const clock=4,exit=20,dresser=[14,19,23,24]
export const labels={wind:'Acertar o relógio',rescue:'Entregar o rei a Maggie'}
const links=[[12,11,4,0],[4,16,9,11],[4,8,2,18],[9,4,6,8],[9,5,6,10],[2,14,6,12],[6,3,8,2]]
export function gates(s){
 return links.flatMap(([a,p,b,q])=>s.room===a?[[p,b,q]]:s.room===b&&b!==8?[[q,a,p]]:[])
}
export function init(s,awards){
 const h=s.team.find(u=>u.t===0)
 h.items.push(cardId(17));h.weapon=cardId(17);h.noBreastplate=true
 s.kingRescued=!!awards.kingRescued;s.brush=!!awards.brush
 s.hands=[];s.escaped=[]
}
export function enter(s,previous){
 const v=previous||{kind:'v',captain:true,hp:3,ally:false}
 v.p=previous?s.team[0].p:4
 if(occupancy(s,v.p)>=4)v.p=maps[s.room].edges[v.p].find(p=>occupancy(s,p)<4)??v.p
 s.foes.push(v)
 s.encounter.surge=''
}
export function initiative(s){
 const ids=s.team.map(v=>v.t)
 if(s.room===12)return [0,ids.find(t=>t!==0),'vurst']
 const order=[...ids,'vurst']
 if(s.foes.some(f=>!f.captain&&f.hp))order.splice(s.encounter.ambush?0:order.length,0,'foes')
 return order
}
export function surge(s){
 if(s.room===8)return 'A ampulheta avança. Vurst mantém a lealdade.'
 const v=captain(s)
 if(!v.ally)return 'Vurst já luta pelos lacaios.'
 v.ally=false
 return 'Vurst traiu o grupo! Derrotem o capitão para trazê-lo de volta.'
}
export function fall(s,spawn){
 const v=captain(s)
 if(v&&!v.hp&&!v.ally){v.ally=true;v.hp=3;delete v.down;record(s,'Vurst baixou a espada. Agora luta pelos ratos.')}
 if(!live(s).length||s.page>=s.limit){s.over='loss';return true}
 if(v?.ally&&!v.hp&&!foes(s).length&&!s.midnight){
  v.hp=3;v.p=live(s)[0].p;record(s,'Vurst voltou ao grupo.')
 }
 if([2,6].includes(s.room)&&!foes(s).length&&!s.maggieLeft){
  s.maggie=false;s.maggieLeft=true;s.limit++
  record(s,'Maggie aceitou partir · +1 página.')
  s.notice='Maggie aceita deixar o castelo. O limite avança uma página.'+(s.kingRescued?' Antes de sair, use Explorar para confiar o rei a ela.':'')
 }
 if(s.room===8&&!s.midnight&&!foes(s).length){
  s.foes=s.foes.filter(f=>f.captain)
  spawn(s,'2r')
  record(s,'A patrulha foi substituída. Acerte o relógio para deter os reforços.')
 }
 return false
}
export const ready=s=>s.ring&&(s.brush||s.kingRescued)&&s.midnight
export function choices(s,h){
 const v=captain(s)
 if(s.room===8)return h.p===clock&&!s.midnight?['wind']:[]
 if(foes(s).length||!v.ally)return []
 const a=[]
 if([2,6].includes(s.room)&&s.maggieLeft&&s.kingRescued&&!s.kingAway)a.push('rescue')
 if(s.room===12&&![...live(s),v].every(u=>u.p>=7))return a
 return a.concat(gates(s).filter(([p])=>p===h.p).map(g=>g[1]))
}
export function special(s,p){
 if(s.room===8&&dresser.includes(p))return [...(!s.ring?[23]:[]),...(!s.brush&&!s.kingRescued?['brush']:[])]
 return s.room===12&&[3,4].includes(p)||[4,9].includes(s.room)?[50]:[]
}
export function rescue(s){
 s.kingAway=true;s.limit++;record(s,'Maggie levou Andon em segurança · +1 página.')
}
export function wind(s,rolls){
 s.turn.acted=true;delete s.turn.back
 for(const n of rolls){
  const value=faces[n].steps
  if(value<=2&&!s.hands.includes(value))s.hands.push(value)
 }
 if(s.hands.length<2)return false
 s.midnight=true
 const v=captain(s)
 v.ally=true;v.hp=Math.max(1,v.hp);v.p=[1,5,6].find(i=>!live(s).some(u=>u.p===i))??1
 const spider={kind:'w',vanestra:true,hp:6,p:0}
 for(const u of live(s))if(u.p===0)u.p=[1,5,6].find(i=>i!==v.p)
 s.foes=[v,spider]
 s.encounter={id:-1,title:'Ferrões de Vanestra',row:'1w',surge:'',pending:false}
 s.sequence=s.sequence.filter(i=>i!=='foes');s.order=s.order.filter(i=>i!=='foes')
 s.sequence.splice(s.sequence.indexOf(s.order[0])+1,0,'foes');s.order.splice(1,0,'foes')
 record(s,'Meia-noite! Vurst enfrenta Vanestra. Os guardas se retiram.')
 return true
}
export function escape(s,h){
 if(!h?.hp||h.p!==exit||s.room!==8||!ready(s))return false
 s.escaped.push(h);s.team=s.team.filter(u=>u!==h)
 record(s,roster[h.t][0]+' escapou.')
 if(!live(s).length){
  s.over='win'
  s.continuation=[...s.escaped,...s.team].map(h=>({...h,items:[...h.items],skills:[...h.skills||[]]}))
 }
 return true
}
export const exposed=(s,a,b)=>s.chapter!==9||s.room!==8||b.p!==clock||a.p===clock
export function moves(s,v,n){
 const enemies=v.ally?foes(s):live(s)
 const path={[v.p]:[]},queue=[v.p]
 for(const i of queue){
  if(path[i].length>=n||i!==v.p&&enemies.some(u=>u.p===i))continue
  for(const j of maps[s.room].edges[i])if(!path[j]&&occupancy(s,j)<4){
   path[j]=path[i].concat(j);queue.push(j)
  }
 }
 return path
}
export function targets(s,v){
 const path=routes(s,v.p)
 return (v.ally?foes(s):live(s)).filter(u=>path[u.p]?.length<=1&&exposed(s,v,u))
}
export function strike(s,a,b,roll=die){
 const attack=Array.from({length:types[a.kind][3]},roll)
 const defense=Array.from({length:types[b.kind][4]},roll)
 const hits=attack.filter(n=>faces[n].sword).length,blocks=defense.filter(n=>faces[n].shield).length
 s.wheel+=defense.filter(n=>faces[n].cheese).length
 if(!a.captain)s.wheel+=attack.filter(n=>faces[n].cheese).length
 const damage=Math.max(0,hits-blocks)
 b.hp=Math.max(0,b.hp-damage)
 return {a:attack,d:defense,hits,blocks,damage,again:a.captain&&attack.some(n=>faces[n].cheese)}
}
export function note(s){
 const v=captain(s)
 if(s.room===12)return (v.ally?'Vurst está com vocês.':'Derrotem Vurst para que se junte ao grupo.')+' Reúnam todos, inclusive o capitão, na margem inferior. Na água, procurem o anzol.'
 if(s.room===8)return (s.midnight?'Vurst distrai Vanestra.':'No relógio, no alto à direita, escolha Explorar e obtenha 1 e 2 com dados de sabedoria. Só quem está no relógio pode atacar alguém ali.')+' '+(!s.ring||!s.brush&&!s.kingRescued?'Busquem '+[!s.ring?'o anel':'',!s.brush&&!s.kingRescued?'a escova':''].filter(Boolean).join(' e ')+' na penteadeira, embaixo à direita.':'')+' Depois, cada rato deve encerrar o turno na saída inferior esquerda.'
 if([2,6].includes(s.room))return (s.maggieLeft?'Maggie está de partida.':'Eliminem a patrulha para convencer Maggie a partir.')+(s.kingRescued&&!s.kingAway?' Entreguem Andon a Maggie antes de sair.':'')+(s.room===6?' A borda superior do tabuleiro leva à rainha.':'')
 return 'Procurem o anzol nos túneis. Uma onda pode fazer Vurst trocar de lado. Virem o bloco para alcançar '+(s.room===4?'a Cozinha.':'a Sala de Jantar.')
}
export function objective(s){
 if(s.room!==8)return 'Vurst '+(captain(s)?.ally?'aliado':'hostil')+' · '+(captain(s)?.hp??0)+' PV'
 return ready(s)?'Fuga · '+s.escaped.length+'/2':'Relógio '+(s.hands.includes(1)?'1':'–')+(s.hands.includes(2)?'2':'–')+' · '+(s.ring?'✓':'○')+' Anel'+(s.kingRescued?'':s.brush?' · ✓ Escova':' · ○ Escova')
}
