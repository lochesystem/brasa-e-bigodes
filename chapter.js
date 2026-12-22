import {faces} from './faces.js'
// Each walkable space has its own position in the supplied tile, in 768-unit coordinates.
const layouts=[
 [[105,89],[237,91],[366,89],[500,91],[659,93],
 [102,201],[213,199],[333,198],[441,190],[548,189],[686,191],
 [110,310],[227,309],[362,310],[476,309],[590,303],[684,304],
 [101,434],[208,439],[353,438],[488,437],[584,437],[686,436],
 [107,568],[231,559],[369,558],[472,562],[665,570],
 [102,685],[232,684],[364,685],[479,685],[655,683]],
 // Two banks with a 2 × 4 channel between them.
 Array.from({length:24},(_,j)=>[[100,217,551,666][j%4],[106,225,348,461,572,660][Math.floor(j/4)]]).concat(Array.from({length:8},(_,i)=>[335+i%2*98,155+Math.floor(i/2)*139])),
 [[137,136],[403,144],[627,142],...Array.from({length:24},(_,i)=>[103+114*(i%6),335+112*Math.floor(i/6)])],
 [[142,112],[313,103],[422,98],[544,104],[647,103],
 [89,222],[206,228],[322,230],[429,236],[545,235],[658,229],
 [92,357],[202,358],[307,354],[432,365],[548,370],[655,363],
 [92,484],[205,481],[338,493],[452,488],[552,487],[674,486],
 [86,593],[214,595],[348,605],[463,598],[562,594],[655,602],
 [92,686],[222,685],[347,690],[456,685],[553,683],[650,689]],
 [[355,75],[411,147],[425,247],[681,333],[597,299],[607,380],[512,320],[407,333],[321,290],[336,409],[354,514],[320,628],[420,604],[400,690],[249,366],[168,404],[88,337],[90,427]],
 [[395,95],[377,189],[473,199],[563,265],[619,345],[682,353],[682,439],[605,435],[628,537],[556,521],[586,611],[514,623],[448,526],[415,651],[337,605],[341,499],[235,605],[229,505],[137,535],[116,432],[95,334],[145,226],[247,202]]
]
export const maps=[
 {name:'Sala da Guarda',art:'castle',q:2,spawn:[0,1,5,6],enemies:[2,28,32],goal:13,task:'Leve um herói até a grade.',intro:'Uma grade solta no centro da sala dá acesso às passagens do castelo. Derrote a patrulha e leve um herói até a grade.'},
 {name:'Esgoto',art:'under48',q:0,spawn:[28,28,28,28],enemies:[0,2,23],goal:8,task:'Reúna todos na margem esquerda.',intro:'A grade cede e os quatro caem na correnteza. Alcance a margem esquerda com todo o grupo e explore a saída azul.'},
 {name:'Cozinha',art:'castle',q:1,spawn:[18,18,18,18],enemies:[0,2,3,8,10,15,21,26],goal:18,task:'Volte pelo alçapão.',intro:'Ajude Maggie a combater as baratas. Cada barata derrotada dá uma chance de chamar a atenção dela. Conquiste sua amizade para ganhar uma página extra.'},
 {name:'Pátio',art:'castle',q:0,spawn:[16,16,16,16],enemies:[4,29,34],goal:0,task:'Leve todos à árvore.',intro:'A entrada da árvore fica entre as raízes, no alto à esquerda. Um corvo ronda o pátio. Quem tirar 1 no movimento sofre um ferimento, até os inimigos.'},
 {name:'Túneis da Cozinha',art:'under47',q:0,spawn:[3,3,3,3],enemies:[16,13],goal:0,flip:8,task:'Saída ao norte ou alçapão dourado.',intro:'A voz de Maggie ecoa nas galerias. Suba pelo alçapão dourado para ajudá-la ou siga pela passagem ao norte até a entrada do túnel.'},
 {name:'Entrada do Túnel',art:'under46',q:0,spawn:[13,13,13,13],enemies:[5,20,7],goal:0,task:'Alcance a passagem ao norte.',intro:'Dois caminhos contornam o paredão. Atravesse a galeria e vire a peça pela abertura ao norte para chegar ao pátio.'}
]
maps.forEach((m,k)=>{
 m.pts=layouts[k]
 m.edges=m.pts.map(([x,y],i)=>m.pts.flatMap(([u,v],j)=>{
  let dx=Math.abs(x-u),dy=Math.abs(y-v)
  if(i===j)return []
  if([1,4,5].includes(k))return []
  if(k===2&&(i<3||j<3)){
   return ['0,1','1,2','0,3','0,4','1,5','1,6','2,7','2,8'].includes([Math.min(i,j),Math.max(i,j)].join(','))?[j]:[]
  }
  if(k===3&&(i===0||j===0))return i+j===6?[j]:[]
  return dx+dy<197&&Math.hypot(dx,dy)<(k===2?135:165)&&(dx<74||dy<63)?[j]:[]
 }))
 const links={
  1:[[0,1],[2,3],[4,5],[6,7],[8,9],[10,11],[12,13],[14,15],[16,17],[18,19],[20,21],[22,23],
    [0,4,8,12,16,20],[1,5,9,13,17,21],[2,6,10,14,18,22],[3,7,11,15,19,23],
    [24,26,28,30],[25,27,29,31],[1,24,25,2],[5,24],[25,6],[5,26,27,6],[9,26],[27,10],[13,28,29,14],[17,30,31,18],[21,30],[31,22]],
  4:[[0,1,2,7,8,14,15,16],[16,17,15],[2,8,9,10,11,13,12,10],[9,7,6,4,3,5,6],[4,5],[14,9],[11,12]],
  5:[[0,1,2,3,4,5,6,7,9,10,11,13,14,16,18,19,20,21,22,1],[4,7,8,9,12,11],[8,10],[12,15,17,18],[15,14,17,16],[12,14]]
 }
 for(const row of links[k]||[]){
  for(let j=1;j<row.length;j++){
  let x=row[j-1],y=row[j];m.edges[x].push(y);m.edges[y].push(x)
 }
 }
})
export const roster=[
 ['Collin','Líder • Guerreiro',2,1,2,2,3,'Espada de Collin · Peitoral de couro','Líder nato','Recebe 1 queijo quando não fica em primeiro na iniciativa.'],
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
 ['Levitar','Até o próximo turno do usuário, todos ignoram a água e as armadilhas. Exige saber 2.'],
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

  for(let j of ns)if(!paths[j]){paths[j]=[...paths[i],j];q.push(j)}
 }
 return paths
}
export function record(s,msg){s.log.unshift(msg);s.log.length=Math.min(65,s.log.length)}
export function start(ids){
 let s={team:ids.map(t=>({t,hp:roster[t][6],cheese:0,items:[],weapon:-1})),page:1,limit:6,wheel:0,deck:shuffle([0,1,2,3,4,5]),log:[],maggie:false}
 enter(s,0);return s
}
export const itinerary=[0,1,4,2,5,3]
export const water=(s,p)=>s.room===1&&p>=24
export const bank=p=>p<24&&p%4<2
export function walkPaths(s,p){
 const paths=routes(s,p)
 if(s.room!==1||s.float!=null)return paths
 for(const [i,path] of Object.entries(paths)){
  if(water(s,p)?path.length>1||+i===p-2&&water(s,+i):path.slice(0,-1).some(j=>water(s,j)))delete paths[i]
 }
 return paths
}
export function exitFor(s){
 if(foes(s).length)return null
 const party=live(s),at=p=>party.some(v=>v.p===p)
 if(s.room===3)return party.every(v=>v.p===0)?'win':null
 if(s.room===1&&!party.every(v=>bank(v.p)))return null
 if(s.room===4&&!s.kitchen&&at(8))return 2
 if(!at(map(s).goal)&&!(s.room===1&&at(12)))return null
 return [1,4,4,'win',5,3][s.room]
}
export function track(s){
 return s.sequence.filter(i=>i==='foes'?foes(s).length:s.team.find(h=>h.t===i)?.hp)
}
export function enter(s,n){
 const returning=n===4&&s.room===2
 s.room=n;s.round=1;s.float=null;s.traps=n===4?(returning?s.tunnelTraps||[]:[10]):n===5?[2,22]:[]
 s.team.forEach((u,i)=>{u.p=returning?8:map(s).spawn[i];u.searched=false;u.stun=false;if(!u.hp)u.hp=roster[u.t][6]})
 s.foes=returning?[]:map(s).enemies.map(p=>({p,hp:1}))
 if(returning){
  s.kitchen=true
  s.sequence=s.sequence.filter(i=>i!=='foes')
  s.order=[...s.sequence]
 }else{
  s.order=shuffle([...s.team.map(u=>u.t),'foes'])
  const leader=s.team.find(u=>u.t===0)
  if(leader&&s.order[0]!==0)leader.cheese++
  s.sequence=[...s.order]
 }
 s.routeVersion=10;s.intro=true;s.turn=null;record(s,map(s).name+' · Página '+s.page)
}
export function equipment(u){
 const [,,atk,def,lore]=roster[u.t],ranged=u.weapon===1||u.t===1&&u.weapon<0
 return {atk:ranged?lore:atk+(u.weapon===0?1:u.t===2?2:1)+Number(u.items.includes(4)&&canUse(4,u.t)),def:def+Number([0,3].includes(u.t))+Number(u.items.includes(5)&&canUse(5,u.t)),ranged}
}
export function combatPool(s,u,enemy=false){
 let {atk,def,ranged}=equipment(u)
 return {attack:enemy?(s.room===2?1:2):atk+(s.turn?.boost?2:0),defense:enemy?def:s.room===2?0:1,bow:!enemy&&ranged}
}
export function rollCombat(s,u,enemy=false,incoming){
 const {attack,defense,bow}=combatPool(s,u,enemy)
 const a=incoming??Array.from({length:attack},die)
 const d=Array.from({length:defense},die)
 let hits=a.filter(n=>faces[n][bow?'bow':'sword']).length
 if(!enemy&&u.weapon===0)hits+=a.filter(n=>faces[n].sword&&faces[n].star).length
 const blocks=d.filter(n=>faces[n].shield).length
 const cheese=l=>l.filter(n=>faces[n].cheese).length
 u.cheese+=cheese(enemy?d:a)*(!enemy&&u.t===1?2:1)
 s.wheel+=cheese(enemy?a:d)
 return {a,d,hits,blocks,bow,damage:Math.max(0,hits-blocks)}
}
