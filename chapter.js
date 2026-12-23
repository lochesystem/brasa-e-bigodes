import {effects} from './abilities.js?v=39'
import {addBoards} from './boards.js'
import {chapters} from './storybook.js'
import {setupV,exitV,defenseV} from './copper.js?v=36'
import {setup,lightExit,shell} from './lantern.js?v=29'
import {prepareEncounter,kind,types,occupancy,footprint} from './encounters.js?v=37'
import {cards,isWeapon} from './search.js?v=39'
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
 {name:'Sala da Guarda',art:'castle',q:2,spawn:[0,1,5,6],enemies:[2,28,32],goal:13,task:'Leve um herói até a grade.',intro:'Uma grade solta no centro da sala dá acesso às passagens do castelo. Derrote a patrulha e leve um herói até a grade. No elmo do canto inferior direito, uma busca com estrela permite escolher o Tesouro do Funileiro.'},
 {name:'Esgoto',art:'under48',q:0,spawn:[28,28,28,28],enemies:[0,2,23],goal:8,task:'Reúna todos na margem esquerda.',intro:'A correnteza segue as setas e arrasta cada herói uma casa no fim do turno. Busque na água para encontrar o Anzol e Linha. Alcance a margem esquerda com todo o grupo e explore a saída azul.'},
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
// Original side story using the supplied dining hall, laboratory and webbed cellar.
// Chapter III reuses the physical boards, with its own encounters and objectives.
export const watch=[
 {room:5,label:'A flecha',goals:[0],action:'Disparar',task:'Leve a flecha à saída norte.',
 intro:'Lily voltou com uma flecha e um carretel de linha. Do outro lado do muro, a patrulha marcha para Barksburg. Leve a flecha à saída norte e escolha onde prender a linha.'},
 {room:0,label:'O badalo',goals:[12,15],action:'Soltar',task:'Solte os dois fechos.',
 intro:'O badalo do sino serve de peso para a grade da prisão. Há um fecho de cada lado. Derrote os guardas, alcance uma marca e toque em Soltar. Repita na outra. Os fechos ficam abertos.'},
 {room:3,label:'O sino',goals:[0],action:'Tocar sino',task:'Leve o badalo até a árvore.',
 intro:'No alto da árvore, o sino espera em silêncio. Afaste a última patrulha e leve um herói até as raízes. Cuidado com o corvo! Um passo no dado custa uma vida fora da árvore.'}
]
export const stage=s=>watch.find(m=>m.room===s.room)
export const remaining=s=>stage(s).goals.filter(p=>!s.opened.includes(p))
export function releaseClasp(s){
 if(s.chapter!==3||s.room!==0||foes(s).length)return
 const p=remaining(s).find(p=>live(s).some(h=>h.p===p))
 if(p==null)return
 s.opened.push(p)
 record(s,'Fechos abertos · '+s.opened.length+'/2')
 return s.opened.length
}
export function fireArrow(s,choice){
 if(s.chapter!==3||exitFor(s)!=='arrow'||s.shot||!['delay','lure'].includes(choice))return
 s.shot=choice
 if(choice==='delay')s.limit++
 record(s,choice==='delay'?'Portão travado · limite na página 7.':'Distração · dois guardas saíram da prisão.')
}
export const rescue=[6,7,8]
const chapters2=[
 {name:'Salão do Banquete',art:'castle',q:3,spawn:[26,27,28,29],enemies:[0,6,11],goal:8,
 task:'Pegue a chave no tapete.',
 intro:'Uma flecha de Lily atravessou a janela da árvore. Na haste há um fio de teia e um recado: “Debaixo da sala das runas”. Vença a patrulha e leve um herói à chave, na ponta do tapete.',
 rows:[[110,95],[231,94],[355,92],[476,94],[592,92],[673,102],
 [98,222],[218,202],[321,240],[456,219],[563,217],[681,227],
 [104,345],[235,327],[352,323],[452,343],[548,319],[679,348],
 [104,450],[220,456],[342,445],[466,438],[553,451],[677,455],
 [105,564],[231,559],[342,556],[460,561],[560,554],[677,563],
 [98,681],[220,678],[343,676],[455,681],[575,673],[674,678]]},
 {name:'Sala das Runas',art:'resgate',q:0,spawn:[19,20,21,22],enemies:[0,5,12],goal:7,second:10,
 task:'Ocupe as duas runas ao mesmo tempo.',
 intro:'A chave gira, mas o chão continua fechado. Maginos lê a inscrição: “Duas vozes, uma só passagem”. Derrote os guardas e deixe um herói sobre cada uma das duas runas ao mesmo tempo.',
 rows:[[90,337],[190,346],[302,346],[421,336],[552,331],[666,334],
 [91,442],[191,449],[306,448],[410,430],[549,445],[665,432],
 [91,544],[204,548],[320,550],[467,543],[570,547],[672,551],
 [90,652],[191,662],[307,668],[437,665],[551,665],[662,663]]},
 {name:'Ninho de Seda',art:'resgate',q:2,spawn:[0,1,5,6],enemies:[4,9,13,18,22,24],goal:14,second:19,
 task:'Reúna dois heróis junto à teia.',
 intro:'Lily está presa na teia ao lado do botão vermelho. Elimine as baratas e ocupe as duas marcas junto à teia. Um herói sustenta os fios enquanto o outro corta o casulo.',
 rows:[[100,101],[226,105],[341,107],[454,101],[565,152],
 [91,217],[222,222],[333,231],[461,228],[579,265],
 [102,344],[211,335],[327,350],[426,335],[508,422],
 [107,473],[219,474],[330,474],[420,484],[562,531],
 [111,605],[227,604],[341,602],[450,607],[578,640]]}
]
for(const m of chapters2){
 m.pts=m.rows
 const cols=m===chapters2[2]?5:6
 m.edges=m.pts.map((_,i)=>[i-cols,i+cols,...(i%cols?[i-1]:[]),...((i+1)%cols?[i+1]:[])].filter(j=>m.pts[j]))
 maps.push(m)
}
addBoards(maps)
export const insects=s=>s.room===2||s.room===8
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
for(const c of cards.slice(6))deck.push([c.name,c.text])
export const canUse=(i,t)=>i>=6?!!cards[i]&&!cards[i].auto:[[0,1,2],[1,3],[],[0,1,2,3],[0,1,3,4,5],[0,2,3]][i].includes(t)
export const live=s=>s.team.filter(u=>u.hp>0),foes=s=>s.foes.filter(u=>u.hp>0&&!u.ally),map=s=>maps[s.room]
export const die=()=>Math.floor(Math.random()*6)+1
export function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
export function routes(s,p,allowed=()=>true){
 const m=map(s),paths={[p]:[]},q=[p]
 for(let i of q){
  let ns=m.edges[i]

  for(let j of ns)if(!paths[j]&&allowed(j)){paths[j]=[...paths[i],j];q.push(j)}
 }
 return paths
}
export function record(s,msg){s.log.unshift(msg);s.log.length=Math.min(65,s.log.length)}
export const cardId=ref=>cards.findIndex(c=>c.ref===ref)
export function migrateParty(s){
 s.stash??=[]
 for(const h of s.team){
  for(const i of h.items.filter(i=>cards[i]?.party)){
   if(!s.stash.includes(i))s.stash.push(i)
   if(h.weapon===i)h.weapon=-1
  }
  h.items=h.items.filter(i=>!cards[i]?.party)
  if(h.searched)remember(s,h)
 }
}
export function remember(s,h){
 h.searched=true
 ;(h.roomsFound??={})[s.room]=true
}
export function specialAt(s,h){
 if((s.chapter??1)!==1||h.searched)return
 const ref=s.room===0&&h.p===27?3:water(s,h.p)?50:null
 if(ref!=null&&!s.specials?.[ref]&&s.deck.includes(cardId(ref)))return cardId(ref)
}
export function exchangeOptions(s){
 return s.deck.filter(i=>s.chapter===11||cards[i].weapon||['Peitoral','Escudo','Elmo'].includes(cards[i].slot))
}
export function exchange(s,h,i){
 const id=cardId(3)
 if(h.t!==2||!h.items.includes(id)||!exchangeOptions(s).includes(i))return false
 h.items.splice(h.items.indexOf(id),1);s.discard.push(id)
 s.deck=shuffle(s.deck.filter(j=>j!==i))
 h.items.push(i)
 if(isWeapon(i)&&canUse(i,h.t))h.weapon=i
 return true
}
export function discardForCheese(s,h,i,previous){
 if(!h.items.includes(i)||cards[i].auto||cards[i].party)return false
 h.items.splice(h.items.indexOf(i),1)
 if(h.weapon===i)h.weapon=h.items.includes(previous)?previous:-1
 s.discard.push(i);h.cheese++
 return true
}
export function upgradeDeck(s){
 if(!s)return
 s.chapter??=1
 migrateParty(s)
 if(s.searchVersion===1)return
 // Retain old IDs, including any copies already held or consumed.
 s.discard=[]
 if(!s.deck.includes(3)&&!s.team.some(h=>h.items.includes(3)))s.discard.push(3)
 s.deck=shuffle([...s.deck,...cards.slice(6).map((_,i)=>i+6)])
 s.searchVersion=1
}
export function drawCard(s,h,chosen){
 if(chosen!=null&&!(s.story&&s.permit===chosen)&&chosen!==specialAt(s,h))return
 if(chosen!=null){
  ;(s.specials??={})[cards[chosen].ref]=true
  s.deck=[chosen,...shuffle(s.deck.filter(i=>i!==chosen))]
 }
 if(!s.deck.length||s.deck.length===1&&s.deck[0]===2&&s.discard.length){
  s.deck=shuffle([...s.deck,...s.discard]);s.discard=[]
 }
 if(!s.deck.length)return
 remember(s,h)
 const i=s.deck.shift(),card=cards[i]
 if(i===2){s.page=Math.max(1,s.page-1);s.deck=shuffle([...s.deck,i])}
 else if(card.party)(s.stash??=[]).push(i)
 else if(card.auto){card.auto(s,h);s.discard.push(i)}
 else{h.items.push(i);if(isWeapon(i)&&canUse(i,h.t))h.weapon=i}
 return i
}
export function playCard(s,h,i,bossDamage){
 if(s.chapter===10&&i===cardId(61))return false
 if(!s.turn||s.order[0]!==h.t||!h.hp||!h.items.includes(i)||!canUse(i,h.t))return false
 if(i===3)s.float=h.t
 else{
  const party=live(s),paths=routes(s,h.p)
  const heal=(v,n)=>{const prev=v.hp;v.hp=Math.min(roster[v.t][6]-(v.poison||0),v.hp+n);return v.hp>prev}
  const hit=(count,range=Infinity)=>{
   const targets=foes(s).filter(v=>paths[v.p].length<=range).sort((a,b)=>paths[a.p].length-paths[b.p].length).slice(0,count)
   targets.forEach(v=>{if(v.final&&bossDamage)bossDamage(s,v,1);else v.hp=Math.max(0,v.hp-1)})
   return !!targets.length
  }
  if(!cards[i].use||cards[i].use({s,h,party,heal,hit})===false)return false
 }
 delete s.turn.back
 h.items.splice(h.items.indexOf(i),1);s.discard.push(i)
 return true
}
export function start(ids,chapter=1){
 let s={team:ids.map(t=>({t,hp:roster[t][6],cheese:0,items:[],weapon:-1})),page:1,limit:chapter===1?chapters[1].limit:6,wheel:0,searchVersion:1,discard:[],stash:[],deck:shuffle(cards.map((_,i)=>i)),log:[],maggie:false}
 s.chapter=chapter;if(chapter===3)s.opened=[];enter(s,chapter===5?6:chapter===4?7:chapter===3?5:chapter===2?6:0);return s
}
export const itinerary=[0,1,4,2,5,3]
export const water=(s,p)=>s.chapter===11&&(s.room===13&&p>=12&&p<=15||s.room===12&&[3,4].includes(p))||s.chapter===10&&s.room===13&&p>=12&&p<=15||s.room===1&&p>=24||s.chapter===9&&s.room===12&&[3,4].includes(p)
// Channel indices increase toward the bottom. Painted arrows point toward rows 24/25.
export function downstream(s,p){
 if(!water(s,p)||s.float!=null)return p
 if(s.chapter===11&&(s.room===13&&p===12||s.room===12&&p===4))return -2
 if(s.room===13)return p>12&&occupancy(s,p-1)<4?p-1:p
 if(s.room===12)return p===3&&occupancy(s,4)<4?4:p
 if(p<26)return -1
 return occupancy(s,p-2)<4?p-2:p
}
export function linked(s,a,b){return a!==b&&s.hook?.includes(a)&&s.hook.includes(b)}
export function targets(s,f,used=new Set()){
 const path=routes(s,f.p)
 return live(s).filter(h=>!h.invisible&&(s.room!==3||h.p!==0)).sort((a,b)=>
  Number(used.has(a))-Number(used.has(b))||path[a.p].length-path[b.p].length||
  s.sequence.indexOf(a.t)-s.sequence.indexOf(b.t))
}
export const bank=p=>p<24&&p%4<2
// Attack distances use the original graph. Movement must respect capacity.
export function approach(s,f,target){
 const size=footprint(f.kind)
 const paths=routes(s,f.p,i=>occupancy(s,i)+size<=4&&!(s.room===3&&i===0))
 return paths[target]??map(s).edges[target].map(i=>paths[i]).filter(Boolean).sort((a,b)=>a.length-b.length)[0]
}
export function walkPaths(s,p){
 // Only heroes traverse the line. Do not let attacks or enemies use this shortcut.
 const paths={[p]:[]},queue=[p],air=s.float!=null
 for(const i of queue){
  if(!air&&i!==p&&(water(s,i)||water(s,p)))continue
  let edges=map(s).edges[i]
  if(s.hook?.includes(i))edges=[...edges,s.hook.find(j=>j!==i)]
  for(const j of edges){
   if(paths[j]||(!air&&occupancy(s,j)>=4))continue
   if(!air&&water(s,i)&&water(s,j)&&j===i+2)continue
   paths[j]=[...paths[i],j];queue.push(j)
  }
 }
 if(air)for(const i of queue)if(i!==p&&occupancy(s,i)>=4)delete paths[i]
 return paths
}
export function exitFor(s){
 if(s.chapter===5)return exitV(s)
 if(s.chapter===4)return lightExit(s)
 if(foes(s).length)return null
 const party=live(s),at=p=>party.some(v=>v.p===p)
 if(s.chapter===3){
  if(!remaining(s).some(at))return null
  return s.room===5?'arrow':s.room===0?'clasp':'win'
 }
 if(s.chapter===2){
  const m=map(s)
  if(!at(m.goal)||m.second!=null&&!at(m.second))return null
  return s.room===8?'win':s.room+1
 }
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
 const from=s.room
 if(s.grape){
  s.deck=shuffle([...s.deck,s.grape.id]);delete s.grape
 }
 for(const key of ['hook','fork']){
  if(s[key]!=null){
   const id=cards.findIndex(c=>c.party===key)
   s.deck=shuffle([...s.deck,id]);delete s[key]
  }
 }
 if(n===2)s.counter=6
 const returning=n===4&&s.room===2
 s.slow=false;s.room=n;s.round=1;s.float=null;s.traps=n===4?(returning?s.tunnelTraps||[]:[10]):n===5?[2,22]:n===6?[16]:n===7?[9,14]:n===8?[12]:[]
 s.team.forEach((u,i)=>{if(u.searched&&from!=null)(u.roomsFound??={})[from]=true;u.p=returning?8:s.chapter===1&&n===0?chapters[1].space:map(s).spawn[i];u.searched=!!u.roomsFound?.[n];u.stun=false;if(!u.hp)u.hp=roster[u.t][6]})
 s.foes=returning?[]:map(s).enemies.map(p=>({p,hp:1}))
 if(s.chapter===3){
  if(n===0){
   s.traps=[7,20]
   if(s.shot!=='lure')s.foes.push({p:10,hp:1},{p:26,hp:1})
  }
  if(n===3)s.foes.push({p:21,hp:1})

 }
 if(s.chapter!==4&&!returning&&s.log.length&&!s.visited?.[n]){
  for(const h of s.team)if(h.t===5)h.cheese+=2
 }
 ;(s.visited??={})[n]=true
 if(s.chapter===5)setupV(s)
 else prepareEncounter(s,map(s),shuffle,returning)
 if(s.chapter===4)setup(s)
 if(returning){
  s.kitchen=true
  s.sequence=s.sequence.filter(i=>i!=='foes')
  s.order=[...s.sequence]
 }else{
  s.order=s.encounter.ambush?['foes',...shuffle(s.team.map(u=>u.t))]:shuffle([...s.team.map(u=>u.t),'foes'])
  const leader=s.team.find(u=>u.t===0)
  if(leader&&s.order[0]!==0)leader.cheese++
  s.sequence=[...s.order]
 }
 s.routeVersion=10;s.intro=true;s.turn=null;record(s,map(s).name+' · Página '+s.page)
}
export function equipment(u){
 const [,,atk,def,lore]=roster[u.t],w=cards[u.weapon]
 const range=w?.range??(u.weapon===1||[1,5].includes(u.t)&&u.weapon<0?4:1)
 const protection={Peitoral:Number(!u.noBreastplate&&[0,3].includes(u.t))}
 for(const i of u.items){
  const c=cards[i]
  if(c.slot&&c.def&&canUse(i,u.t))protection[c.slot]=Math.max(protection[c.slot]||0,c.def)
 }
 const ranged=range>=4
 const damage=w?.atk!=null?atk+w.atk:ranged?(u.t===5?atk:lore):atk+(u.weapon===0?1:u.t===2?2:1)
 return {atk:damage+Number(!ranged&&u.items.includes(4)&&canUse(4,u.t)),def:def+(w?.def||0)+Object.values(protection).reduce((a,b)=>a+b,0),ranged,range}
}
export function combatPool(s,u,enemy=false,f,opt={}){
 const [,,,attack,defense]=types[kind(s,f)]
 let {atk,def,ranged}=equipment(u)
 const {extra,marked}=effects(s,u,f)
 const k=opt.skill
 if(enemy)return {attack,defense:def+(u.guard||0)+extra+(opt.resolve?2:0),bow:!!opt.silk}
 const armor=f?.copper?defenseV(s):f?.kind==="w"&&!s.story?shell(s):defense
 let value=atk+Number(!!s.valor)+(s.turn?.boost?2:0)+(u.extra||0)
 if(s.story&&u.t===2&&u.weapon<0&&u.p===f?.p)value--
 if(s.story&&u.t===3&&u.weapon<0)value+=Math.max(0,live(s).filter(v=>v!==u&&v.p===u.p&&v.hp<roster[v.t][6]).length-1)
 if(!ranged&&s.turn?.squeak)value++
 if(k==='aim')value++
 if(k==='power')value*=2
 if(['bolt','blast','chain'].includes(k)){
  ranged=true;value=k==='blast'?2:k==='chain'?3:roster[u.t][4]
 }
 if(k==='knife'){value=roster[u.t][2]+1;ranged=false}
 return {attack:value,defense:Math.max(0,armor-marked-(k==='accurate'?2:0)),bow:ranged}
}
export function rollCombat(s,u,enemy=false,incoming,f,opt={}){
 const {attack,defense,bow}=combatPool(s,u,enemy,f,opt)
 if(enemy)u.guard=0;else u.extra=0
 const a=incoming??Array.from({length:attack},die)
 const d=Array.from({length:defense},die)
 let hits=a.filter(n=>faces[n][bow?'bow':'sword']).length
 if(!enemy&&opt.skill==="blast")hits+=a.filter(n=>n===3).length
 if(!enemy&&!bow&&u.weapon===0)hits+=a.filter(n=>faces[n].sword&&faces[n].star).length
 const blocks=d.filter(n=>faces[n].shield).length+(enemy&&effects(s,u,f).double?d.filter(n=>n===6).length:0)
 const cheese=l=>l.filter(n=>faces[n].cheese).length
 if(!opt.shared)u.cheese+=cheese(enemy?d:a)*(!enemy&&u.t===1?2:1)
 if(!enemy&&u.t===5&&u.weapon<0&&s.story)u.cheese+=cheese(d)
 else if(!enemy||!f?.captain)s.wheel+=cheese(enemy?a:d)
 return {a,d,hits,blocks,bow,damage:Math.max(0,hits-blocks)}
}

