import {faces} from './faces.js'
// Each walkable space has its own position in the supplied tile, in 768-unit coordinates.
const layouts=[
 [[105,89],[237,91],[366,89],[500,91],[659,93],
 [102,201],[213,199],[333,198],[441,190],[548,189],[686,191],
 [110,310],[227,309],[362,310],[476,309],[590,303],[684,304],
 [101,434],[208,439],[353,438],[488,437],[584,437],[686,436],
 [107,568],[231,559],[369,558],[472,562],[665,570],
 [102,685],[232,684],[364,685],[479,685],[655,683]],
 [[92,85],[204,89],[337,91],[463,91],[596,91],[690,89],
 [89,195],[213,191],[334,194],[460,195],[593,193],[690,188],
 [78,303],[196,302],[447,308],[584,309],[686,319],
 [80,429],[195,426],[585,428],[684,423],
 [199,535],[585,549],[205,679],[454,676],[583,678],[688,676]],
 [[137,136],[403,144],[627,142],...Array.from({length:24},(_,i)=>[103+114*(i%6),335+112*Math.floor(i/6)])],
 [[142,112],[313,103],[422,98],[544,104],[647,103],
 [89,222],[206,228],[322,230],[429,236],[545,235],[658,229],
 [92,357],[202,358],[307,354],[432,365],[548,370],[655,363],
 [92,484],[205,481],[338,493],[452,488],[552,487],[674,486],
 [86,593],[214,595],[348,605],[463,598],[562,594],[655,602],
 [92,686],[222,685],[347,690],[456,685],[553,683],[650,689]]
]
export const maps=[
 {name:'Sala da Guarda',art:'castle',q:2,spawn:[0,1,5,6],enemies:[2,28,32],goal:13,task:'Leve um herói até a grade.',intro:'Uma grade solta no centro da sala dá acesso às passagens do castelo. Derrote a patrulha e leve um herói até a grade.'},
 {name:'Galeria dos Canos',art:'rooms',q:3,spawn:[0,1,6,7],enemies:[4,18,25],goal:26,task:'Alcance a saída dourada.',intro:'Os canos levam ao pátio. Cuidado com as marcas vermelhas. Uma voz pede ajuda na cozinha acima de vocês. Ao chegar à saída, escolha se quer investigar.'},
 {name:'Cozinha',art:'castle',q:1,spawn:[23,22,24,17],enemies:[0,2,3,8,10,15,21,26],goal:18,task:'Chame a atenção de Maggie.',intro:'Ajude Maggie a combater as baratas. Cada barata derrotada dá uma chance de chamar a atenção dela. Conquiste sua amizade para ganhar uma página extra.'},
 {name:'Pátio',art:'castle',q:0,spawn:[16,22,28,21],enemies:[4,29,34],goal:0,task:'Leve todos à árvore.',intro:'A entrada da árvore fica entre as raízes, no alto à esquerda. Um corvo ronda o pátio. Quem tirar 1 no movimento sofre um ferimento, até os inimigos.'}
]
maps.forEach((m,k)=>{
 m.pts=layouts[k]
 m.edges=m.pts.map(([x,y],i)=>m.pts.flatMap(([u,v],j)=>{
  let dx=Math.abs(x-u),dy=Math.abs(y-v)
  if(i===j)return []
  if(k===1)return []
  if(k===2&&(i<3||j<3)){
   return ['0,1','1,2','0,3','0,4','1,5','1,6','2,7','2,8'].includes([Math.min(i,j),Math.max(i,j)].join(','))?[j]:[]
  }
  if(k===3&&(i===0||j===0))return i+j===6?[j]:[]
  return dx+dy<197&&Math.hypot(dx,dy)<(k===2?135:165)&&(dx<74||dy<63)?[j]:[]
 }))
 if(k===1)for(const row of [[0,1,2,3,4,5,11,16,20,19,22,25,26],[0,6,12,17,18,21,23],[6,7,8,9,3],[7,13,18],[9,14,15,19],[15,16],[24,25],[4,10,11],[10,15],[12,13],[1,7]])for(let j=1;j<row.length;j++){
  let x=row[j-1],y=row[j];m.edges[x].push(y);m.edges[y].push(x)
 }
})
export const roster=[
 ['Collin','Líder • Guerreiro',2,1,2,2,3,'Espada de Collin · Peitoral de couro','Líder nato','Recebe 1 queijo ao ficar em primeiro na iniciativa.'],
 ['Maginos','Místico',1,1,3,2,3,'Cajado de Maginos','Canalizar poder','Ao atacar, ganha 2 queijos por símbolo de queijo.'],
 ['Nez','Inventor • Guerreiro',2,1,2,1,4,'Martelo de Nez','Resistência','Imune a atordoamento e teias.'],
 ['Tilda','Curandeira',2,1,2,2,3,'Maça de Tilda · Peitoral de couro','Empatia','Ganha 1 queijo quando outro herói sofre uma condição negativa.'],
 ['Filch','Ladino',2,2,1,3,3,'Adagas','Pilhagem','Ganha 1 queijo por inimigo derrotado. Contra ratos, rouba da roda se possível.'],
 ['Lily','Arqueira',2,2,1,2,3,'Arco de Lily','Exploradora','Ignora ratoeiras e recebe 2 queijos ao explorar uma nova sala.']
]
export const deck=[
 ['Lâmina mística','+1 dado corpo a corpo. Espada com estrela vale dois acertos. Guerreiro ou saber 3.'],
 ['Varinha ardente','Ataque à distância usando o saber. Místico ou curandeira.'],
 ['Planos revelados','Recue a ampulheta uma página, se possível. A carta volta ao baralho.'],
 ['Levitar','Até o próximo turno do usuário, todos cruzam os vãos dos canos e ignoram armadilhas. Exige saber 2.'],
 ['Anel da força felina','+1 dado em ataques corpo a corpo. Exige agilidade 2.'],
 ['Escudo de botão','+1 dado de defesa. Guerreiro ou curandeira.']
]
export const canUse=(i,t)=>[[0,1,2],[1,3],[],[0,1,2,3],[0,1,3,4],[0,2,3]][i].includes(t)
export const live=s=>s.team.filter(u=>u.hp>0),foes=s=>s.foes.filter(u=>u.hp>0),map=s=>maps[s.room]
export const die=()=>Math.floor(Math.random()*6)+1
export function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
export function routes(s,p){
 const m=map(s),paths={[p]:[]},q=[p]
 for(let i of q){
  let ns=m.edges[i]
  if(s.room===1&&s.float!=null)ns=m.pts.flatMap(([x,y],j)=>Math.hypot(x-m.pts[i][0],y-m.pts[i][1])<270?[j]:[])
  for(let j of ns)if(!paths[j]){paths[j]=[...paths[i],j];q.push(j)}
 }
 return paths
}
export function record(s,msg){s.log.unshift(msg);s.log.length=Math.min(65,s.log.length)}
export function start(ids){
 let s={team:ids.map(t=>({t,hp:roster[t][6],cheese:0,items:[],weapon:-1})),page:1,limit:6,wheel:0,deck:shuffle([0,1,2,3,4,5]),log:[],maggie:false}
 enter(s,0);return s
}
export function enter(s,n){
 s.room=n;s.round=1;s.float=null;s.traps=n===1?[14,18]:[]
 s.team.forEach((u,i)=>{u.p=map(s).spawn[i];u.searched=false;u.stun=false;if(!u.hp)u.hp=roster[u.t][6]})
 s.foes=map(s).enemies.map(p=>({p,hp:1}))
 s.order=shuffle([...s.team.map(u=>u.t),'foes'])
 if(s.order[0]===0)s.team.find(u=>u.t===0).cheese++
 s.sequence=[...s.order];s.intro=true;s.turn=null;record(s,map(s).name+' · Página '+s.page)
}
export function equipment(u){
 const [,,atk,def,lore]=roster[u.t],ranged=u.weapon===1||u.t===1&&u.weapon<0
 return {atk:ranged?lore:atk+(u.weapon===0?1:u.t===2?2:1)+Number(u.items.includes(4)&&canUse(4,u.t)),def:def+Number([0,3].includes(u.t))+Number(u.items.includes(5)&&canUse(5,u.t)),ranged}
}
export function rollCombat(s,u,enemy=false){
 let {atk,def,ranged}=equipment(u)
 const a=Array.from({length:enemy?(s.room===2?1:2):atk+(s.turn?.boost?2:0)},die)
 const d=Array.from({length:enemy?def:s.room===2?0:1},die)
 const bow=!enemy&&ranged
 let hits=a.filter(n=>faces[n][bow?'bow':'sword']).length
 if(!enemy&&u.weapon===0)hits+=a.filter(n=>faces[n].sword&&faces[n].star).length
 const blocks=d.filter(n=>faces[n].shield).length
 const cheese=l=>l.filter(n=>faces[n].cheese).length
 u.cheese+=cheese(enemy?d:a)*(!enemy&&u.t===1?2:1)
 s.wheel+=cheese(enemy?a:d)
 return {a,d,hits,blocks,bow,damage:Math.max(0,hits-blocks)}
}
