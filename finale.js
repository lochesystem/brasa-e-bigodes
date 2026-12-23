// O incêndio final, livro I, pp. 49–55. Positions follow the stored tile textures.
import {live,foes,record,cardId,shuffle,map,routes,roster,water,die,equipment} from './chapter.js?v=55'
import {occupancy,footprint,types} from './encounters.js?v=37'
import {faces} from './faces.js'
import {bed} from './sorrow.js?v=52'
export const blade=cardId(17),ring=cardId(23)
export const labels={rescueKing:'Maginos · Usar a escova'}
export const grid=rescue=>rescue?[['guard','king'],['pipes','forge']]:[['sewer','pipes','forge']]
export function needsRescue(a,b){
 const history=[a,b].filter(v=>v?.over==='win')
 return history.length>0&&!history.some(v=>v.kingRescued||v.kingAway)
}
export function init(s,a){
 s.rescue=needsRescue(a.eighth,a.ninth)
 s.kingRescued=!s.rescue;s.brush=s.rescue
 s.partner=a.ninth?.continuation?.find(h=>h.t!==0)?.t??a.tenth?.reserve?.find(h=>h.t!==0)?.t??5
 s.escaped=[];s.burned=[]
 const c=s.team.find(h=>!h.t)
 c.items.push(blade,ring);c.weapon=blade
}
export const boss=s=>s.foes.find(f=>f.final)
export const lane=id=>id==='fang'||id==='silk'
export function enter(s){
 if(s.room!==15)return
 let i=0
 for(const h of s.team)h.p=h.t===0?12:h.t===s.partner?13:i++
 s.foes.forEach((f,j)=>f.p=[15,22,28][j])
 s.foes.push({kind:'w',vanestra:true,final:true,p:27,hp:8,stacks:{fang:[2,2],silk:[2,2]}})
 s.encounter.title='Vanestra · Quatro cartas'
}
export function initiative(s){
 const a=shuffle(s.team.map(h=>h.t))
 a.splice(2,0,'fang');a.splice(6,0,'silk');a.splice(4,0,'foes')
 s.sequence=a;s.order=[...a];s.turn=null
 if(a[0]!==0)s.team.find(h=>!h.t).cheese++
}
export function status(f){
 return ['fang','silk'].map(k=>(k==='fang'?'Presas':'Teia')+' '+(f.stacks[k].join(' / ')||'—')).join(' · ')
}
export function damage(s,f,n,k){
 const a=f.stacks
 if(!a[k]?.length||a[k].length<Math.max(a.fang.length,a.silk.length))k=a.fang.length>=a.silk.length?'fang':'silk'
 if(!a[k].length)return
 a[k][0]-=n
 if(a[k][0]<=0){a[k].shift();record(s,'Vanestra perdeu uma carta · '+status(f))}
 f.hp=[...a.fang,...a.silk].reduce((x,y)=>x+y,0)
 if(!f.hp){
  s.defeated=true
  const c=s.team.find(h=>!h.t);c.items=c.items.filter(i=>i!==ring)
  s.notice='O anel cai nas chamas. Uma mão espectral arrasta Vanestra para o fogo e a Forja começa a ruir. Procurem as correntes à esquerda!'
 }
}
export function push(s,h,f){
 const d=routes(s,h.p),m=map(s)
 return m.edges[f.p].filter(p=>d[p].length>d[f.p].length&&!occupancy(s,p)&&![2,5,27].includes(p)&&p!==s.pipe)
}
export function retreat(s,f,n){
 for(const p of routes(s,f.p,p=>!occupancy(s,p))[29]?.slice(0,n)||[]){
  if(live(s).some(h=>routes(s,p)[h.p].length<=1))break
  f.p=p
 }
}
export function transfer(s,h,v){
 h.items=h.items.filter(i=>i!==blade)
 if(!v)return
 v.items.push(blade);v.weapon=blade
 record(s,roster[v.t][0]+' empunhou a Lâmina da Tristeza.')
}
export function reveal(s){
 if(s.room!==15||s.pipe!=null||!live(s).some(h=>h.p===5))return
 const p=[10,0,6].find(i=>map(s).edges[5].includes(i)&&!occupancy(s,i))
 if(p!=null){s.pipe=p;record(s,'A corrente revelou a entrada dos Encanamentos.')}
}
export function gates(s){
 switch(s.room){
 case 15:return [[s.pipe??5,14,12]]
 case 14:return s.rescue?[[2,0,26]]:[[7,13,15]]
 case 0:return [[22,11,10]]
 case 11:return [[12,12,0]]
 default:return []
 }
}
export function choices(s,h){
 if(s.room===11&&!s.kingRescued)return h.t===1&&bed.includes(h.p)&&s.brush?['rescueKing']:[]
 if(foes(s).length||s.room===15&&(!s.defeated||s.pipe==null))return []
 return gates(s).filter(g=>g[0]===h.p).map(g=>g[1])
}
export function rescue(s,h){
 if(!choices(s,h).includes('rescueKing'))return
 s.brush=false;s.kingRescued=true;s.limit+=2;s.turn.acted=true;delete s.turn.back
 record(s,'Maginos transformou Andon em um rato branco. Limite +2 páginas.')
}
export const special=(s,p)=>s.room===0&&p===27?[3]:s.room===13&&p===13?[49]:[]
export function marks(s){
 return gates(s).map(g=>g[0]).concat(s.room===11&&!s.kingRescued?bed:s.room===0?[27]:s.room===13?[13]:s.room===12?[3,4]:s.room===1?[24,25]:[])
}
export function objective(s){
 const f=boss(s)
 return s.room===15?(f?.hp?'Vanestra · '+(f.stacks.fang.length+f.stacks.silk.length)+'/4 cartas':s.pipe==null?'Revelar o cano':'Alcançar o cano'):s.room===11&&!s.kingRescued?'Salvar Andon':[1,12,13].includes(s.room)?'Fuga · '+s.escaped.length+'/6':'Escapar das chamas'
}
export function note(s){
 return ({
 15:'Collin volta à Forja com o anel e a lâmina. Um acerto da lâmina pode empurrar Vanestra mesmo se bloqueado. Se não houver espaço, ela sofre mais uma ferida. Derrubem as duas cartas superiores antes das internas. Pise nas correntes à esquerda e limpe a sala para sair pelo cano. Onda · dois guerreiros.',
 14:'Duas patrulhas protegem cada sala nova. A partir daqui, cada onda de fogo exige uma defesa por miniatura. '+(s.rescue?'Saiam pelo alto para a Casa da Guarda.':'Virem este bloco para o Cano de Drenagem.'),
 0:'O cano desemboca perto da espada. Busque o Tesouro do Faz-tudo na lâmina. Sigam pela direita para salvar Andon.',
 11:s.kingRescued?'A passagem da guarda está em chamas. Virem o bloco no centro da sala.':'Leve Maginos até a cama para usar a escova de Vanestra. O resgate concede mais duas páginas.',
 12:'Entrem na corrente no centro e encerrem o turno na água. Ela leva cada rato ao Esgoto. Os lacaios podem seguir pela água.',
 13:'Busquem a Armadura de Escamas na segunda casa de água a partir da esquerda. A corrente leva cada rato ao Esgoto ao fim do turno.',
 1:'Deixem a corrente levar cada rato pela borda da água. Quem sair está salvo. Se todos os que ficaram forem capturados, a companhia perde.'
 })[s.room]
}
export function surge(s,wound,spawn){
 if(s.room===15){spawn(s,'2r');return 'Dois guerreiros ratazanas entram na Forja.'}
 const group=[...live(s),...foes(s)]
 let count=0
 for(const u of group){
  const n=u.kind?types[u.kind][4]:equipment(u).def
  const rolls=Array.from({length:n},die)
  const hit=!rolls.some(i=>faces[i].shield)
  record(s,(u.kind?types[u.kind][0]:roster[u.t][0])+' · '+n+' dados · '+(hit?'−1 PV':'bloqueou o fogo'))
  if(hit){count++;if(u.kind)u.hp--;else wound(u,1)}
 }
 const removed=({0:1,12:15,13:15,1:13})[s.room]
 if(removed!=null&&!s.burned.includes(removed)){
  s.burned.push(removed)
  if(s.away?.room===removed){
   for(const h of live(s.away))wound(h,h.hp)
   s.team.push(...s.away.team);delete s.away;s.mainSide=s.side
   s.sequence=s.sequence.filter(id=>id!=='other');s.order=s.order.filter(id=>id!=='other')
  }
 }
 return 'Incêndio · '+count+' de '+group.length+' atingidos.'+(removed==null?'':' Bloco perdido · '+({1:'Esgoto',13:'Drenagem',15:'Forja'})[removed]+'.')
}
export function fall(s){
 if(s.over)return true
 if(s.page>=s.limit)s.over='loss'
 else if(!s.team.length&&!s.away?.team.length&&s.escaped.length===6)s.over='win'
 else if(!live(s).length&&!s.away?.team.some(h=>h.hp))s.over='loss'
 return !!s.over
}
export function escape(s,h){
 s.escaped.push(h);s.team=s.team.filter(v=>v!==h)
 s.sequence=s.sequence.filter(id=>id!==h.t)
 record(s,roster[h.t][0]+' escapou do castelo · '+s.escaped.length+'/6')
 fall(s)
}
export function pursue(s,f){
 if(!s.away||!live(s.away).length||![1,12,13].includes(s.room))return false
 if(!water(s,f.p)){
  const closest=map(s).pts.map((_,p)=>p).filter(p=>water(s,p)&&occupancy(s,p)+footprint(f.kind)<=4)
    .map(p=>routes(s,f.p,i=>occupancy(s,i)+footprint(f.kind)<=4)[p]).filter(Boolean).sort((a,b)=>a.length-b.length)[0]
  if(!closest)return false
  f.p=closest[Math.min(closest.length,faces[die()].steps)-1]??f.p
  if(!water(s,f.p))return false
 }
 const p=(s.room===1?s.away.room===12?[4,3]:[12,13,14,15]:[30,31,28,29]).find(p=>occupancy(s.away,p)+footprint(f.kind)<=4)
 if(p==null)return false
 s.foes.splice(s.foes.indexOf(f),1);s.away.foes.push(f);f.p=p
 return true
}
