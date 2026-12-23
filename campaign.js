import {health as hp} from './vitality.js?v=56'
import * as XI from './finale.js?v=55'
import * as X from './beast.js?v=55'
import * as IX from './redemption.js?v=53'
import * as VIII from './sorrow.js?v=52'
import * as Tome from './tome.js?v=51'
import * as Fields from './fields.js?v=49'
import * as Status from './conditions.js?v=40'
import {chapters,setupBook,splitAfterLab} from './storybook.js?v=55'
import {maps,map,roster,shuffle,cardId,live,foes,record,die,routes,bank,water} from './chapter.js?v=55'
import {cards} from './search.js?v=39'
import {sheets,hard,spawnWave,occupancy,types} from './encounters.js?v=37'
import {faces} from './faces.js'
export {chapters}
export const titles=['','I','II','III','IV','V','VI','VII','VIII','IX','X','XI']
export const tile={pipes:14,sewer:1,royal:12,queen:8,galley:2,guard:0,entrance:5,kitchen:4,yard:3,passage:9,dining:6,crystal:10,lab:7,king:11,drain:13,forge:15}
export const goals=['','Escapem da prisão e reúnam todos na árvore do Pátio.','Libertem Lily da ratoeira e derrotem os lacaios nos Túneis de Cristal.','Reúnam duas informações e derrotem a guarda de Vurst no laboratório.','Dividam a companhia em dois trios e eliminem os lacaios da Forja.','Encontrem e derrotem Brodie. A campainha da cozinha pode atraí-lo.','Derrotem o corvo e todos os lacaios no Pátio antes que o tempo termine.','Encontrem o Tomo Místico e eliminem os lacaios dessa sala antes que a ampulheta chegue ao fim.','Curem Andon, encontrem a Lâmina da Tristeza e eliminem todos os lacaios dos Aposentos do Rei.','Encontrem o Anel da Lembrança, obtenham a escova se necessário e acertem o relógio. Cada rato deve terminar seu turno na saída.','Plantem a Bomba Relógio com Nez, detonem a carga e derrotem todos os lacaios na Forja.','Derrotem Vanestra e fujam do castelo pela correnteza antes que o fogo alcance o grupo.']
export const rules=['','Escolha quatro heróis, exceto Lily. A visita à Cozinha é opcional.','Lily começa presa, mas pode atirar. Levem Nez ou procurem o Garfo de Jantar.','Maginos é obrigatório. Os disfarces permitem jogar dados com as ratazanas.','Todos participam. Collin e Nez devem partir em grupos diferentes.','Escolha quatro heróis. O monte começa com dois confrontos padrão sobre os difíceis.','Escolha quatro heróis, incluindo Nez. Busquem o Tesouro do Funileiro na Cozinha para transformar a garra em berrante.','Escolha quatro heróis. Explore blocos aleatórios e procure o Tomo na primeira busca bem-sucedida de cada face laranja.','Quatro heróis começam no Laboratório de Alquimia. Busquem o elixir e escolham entre a guarda, os túneis e a ajuda de Miz Maggie.','Escolha um companheiro para Collin. Nez fica na reserva. Controle também Vurst, que começa hostil e muda de lado quando derrotado.','Nez lidera os quatro ratos que ficaram no castelo. Collin e o companheiro do capítulo IX continuam em outra missão.','Os seis lutam juntos. Collin traz a Lâmina da Tristeza e o Anel da Lembrança. Se Andon ainda estiver no castelo, Maginos precisa resgatá-lo.']
const story={
 '2.3':'Lily está presa longe da árvore. Nesta versão, ela começa com Cobertura intensa e um queijo. Três companheiros saem em busca dela. Cuidado com o corvo e procure gataria nos cogumelos.',
 '2.9':'Uma passagem leva a Lily. Pelo outro lado do piso fica a Sala de Jantar. Sem um faz-tudo, o grupo precisa do garfo.',
 '2.6':'Procurem o Garfo de Jantar sobre a mesa. A descoberta acrescenta duas páginas ao prazo. Voltem pelo mesmo alçapão.',
 '2.10':'Skitter-Clak guarda os cristais. Na casa de Lily, use uma ação de Nez ou de um herói com o garfo para soltá-la.',
 '3.4':'Os planos de Vanestra continuam um mistério. Investiguem o castelo. Um desvio pela Cozinha pode render disfarces.',
 '3.2':'Há guardas na prateleira. Procurem o garfo ou os disfarces antes de voltar aos túneis.',
 '3.6':'As ratazanas bebem e apostam queijo. Com disfarces, participem do jogo para descobrir o que sabem.',
 '3.9':'Na escuridão sob a mesa, os ratos podem procurar um ponto de descanso depois do confronto.',
 '3.10':'A luz azul provoca visões. Cada herói testa seu saber. Quem vê uma estrela fica atordoado.',
 '3.7':'O capitão Vurst guarda a mesa de alquimia. Derrotem o capitão e sua escolta para resgatar Meeps.',
 '4.7':'A mesa de alquimia está cercada. Depois da luta, escolham dois companheiros para cada líder.',
 '4.11':'Uma aranha desce sobre o rei. Outra espreita na cabeceira. Protejam Andon antes de seguir para os túneis.',
 '4.10':'Os cristais agitam as baratas. Elas agem primeiro. Centopeias substituem as aranhas nos confrontos.',
 '4.12':'Reúnam o trio na mesma margem antes de entrar na Forja.',
 '4.13':'Nez pode soltar a conexão do cano e abrir uma passagem para os Encanamentos.',
 '4.14':'O cano dá acesso à Forja, junto à pilha de correntes. Não é preciso combinar as cores das saídas.',
 '4.15':'Duas cartas de confronto defendem a Forja. A pilha de carvão serve de entrada adicional.',
 '5.15':'Brodie precisa ser detido. A patrulha de elite vigia as correntes. Um ladino pode procurar disfarces.',
 '5.9':'As passagens sob a sala de jantar levam à mesa e aos túneis da cozinha. Procurem uma uva.',
 '5.8':'A penteadeira de Vanestra guarda uma escova. Enquanto houver inimigos, um movimento de 1 prende o herói nas teias.',
 '5.6':'Procurem o garfo. A primeira onda aqui traz um dos três chefes sorteados. Outras ondas trazem a guarda de elite.',
 '5.2':'Na prateleira, usem um queijo e o Garfo de Jantar para tentar tocar a campainha. Uma estrela chama Brodie.',
 '5.4':'As pedras soltas escondem uma reserva de queijo. A passagem leva ao laboratório.',
 '5.7':'Vanestra acaba de deixar a sala. Procurem um pergaminho. A primeira onda aqui revela um chefe.'
}
export function note(s){if(s.chapter===11)return XI.note(s);if(s.chapter===10)return X.note(s);if(s.chapter===9)return IX.note(s);if(s.chapter===8)return VIII.note(s);if(s.chapter===7)return Tome.note(s);if(s.chapter===6)return Fields.note(s);return story[s.chapter+'.'+s.room]||map(s).intro}
export const all=s=>s.team.concat(s.away?.team||[])
export const locked=(s,h)=>s.chapter===2&&h?.t===5&&!s.free
const alive=s=>s.foes.some(v=>v.hp&&!v.ally)
const fork=s=>s.stash.includes(cardId(54))||s.fork!=null
const roomKeys=['room','foes','team','stash','traps','encounter','slow','float','grape','fork','hook','valor','side','intro']
function pack(s){return Object.fromEntries(roomKeys.map(k=>[k,s[k]]))}
export function swap(s){
 if(!s.away)return
 const b=s.away;s.away=pack(s)
 for(const k of roomKeys)s[k]=b[k]
}
export function alignTurn(s){
 const id=s.order[0]
 if(s.away&&(s.away.team.some(h=>h.t===id)||id==='foes'&&s.side!==s.mainSide||id==='other'&&s.side===s.mainSide))swap(s)
}
export const hasTurn=(s,id)=>XI.lane(id)?!!XI.boss(s)?.stacks[id].length:s.chapter===11&&id==='foes'&&s.room===15?foes(s).some(f=>!f.final):id==='vurst'?!!IX.captain(s)?.hp:s.chapter===9&&id==='foes'?foes(s).some(f=>!f.captain):typeof id==='number'?all(s).some(h=>h.hp&&h.t===id):id==='other'?!!s.away&&alive(s.side===s.mainSide?s.away:s):alive(s.away&&s.side!==s.mainSide?s.away:s)
export function turns(s,first){
 if(s.chapter===11&&s.room===15)return XI.initiative(s)
 if(s.chapter===9){s.sequence=IX.initiative(s);s.order=[...s.sequence];s.turn=null;return}
 let line=shuffle(all(s).map(h=>h.t))
 if(first!=null)line=[first,...line.filter(i=>i!==first)]
 if(alive(s)&&!s.wager)line.splice(s.encounter.ambush?0:Math.max(first==null?0:1,Math.floor(Math.random()*(line.length+1))),0,'foes')
 if(s.away&&alive(s.away))line.push('other')
 s.sequence=line;s.order=[...line];s.turn=null
 const col=all(s).find(h=>h.t===0)
 if(col&&line[0]!==0)col.cheese++
}
const standard=sheets.map((_,i)=>i).filter(i=>!hard(i)),difficult=sheets.map((_,i)=>i).filter(hard)
export function beginBook(ids,n,awards={}){
 const config=setupBook(n,ids),team=ids.map(t=>({t,hp:roster[t][6],items:[],cheese:0,weapon:-1}))
 const s={story:37,conditions:40,chapter:n,team,page:1,limit:config.limit,round:1,deck:shuffle(cards.map((c,i)=>i).filter(i=>![17,23].includes(cards[i].ref))),discard:[],stash:[],searchVersion:1,routeVersion:10,log:[],wheel:0,visits:{},info:[],specials:{},surged:{},maggie:!!awards.maggie,pack:n>=5&&n!==9?[...shuffle(standard).slice(0,chapters[n].standardOnTop),...shuffle(difficult)]:shuffle(standard),chiefs:shuffle(['v','k','f']),side:0,mainSide:0}
 if(n===2){
  let lily=team.splice(team.findIndex(h=>h.t===5),1)[0]
  // In the supplied digital deck, the defensive one-use card is ref. 42.
  const cover=cardId(42)
  s.deck=s.deck.filter(id=>id!==cover)
  Object.assign(lily,{p:5,cheese:1,items:[cover]})
  s.away={side:5,team:[lily],foes:[{kind:'b',hp:1,p:0}],stash:[],traps:[5],room:10,encounter:{id:-1,row:'1b',surge:'1r',title:'Lily presa',page:1}}
 }
 if(n===11){XI.init(s,awards);s.pack=shuffle([...standard,...difficult])}
 if(n===10)X.init(s,awards.ninth)
 if(n===9)IX.init(s,awards)
 if(n===8)s.brush=!!awards.brush
 if(n===7)Tome.init(s)
 if(n===6){s.claw=true;visit(s,Fields.startRoom(awards.previous))}
 else visit(s,tile[chapters[n].start])
 return s
}
const specific={'11.15':'3r','10.0':'4r','9.12':'1v','9.8':'2r','8.0':'3r 3e','8.1':'3r 1k','8.11':'1s 2e 3r','7.5':'6g','6.3':'6r 8b','1.0':'3r','1.2':'8b','2.3':'3r','2.10':'1k 3r','3.2':'2e 2r','3.6':'3r 2e','3.7':'1v 4e','4.7':'5r','4.11':'1s','5.15':'3e'}
const waves={'11.15':'2r','10.0':'2r','10.15':'','8.0':'2r','8.6':'1f','8.11':'1s','7.5':'1c','6.3':'1f','1.0':'2r','1.2':'1f','2.3':'1s','2.6':'1f','2.10':'1r','3.2':'1f','3.6':'1f','3.7':'1e','4.7':'2r','4.11':'','4.15':'1v','5.15':'2r','5.8':'1s','5.2':'3e','5.6':'3e','5.7':'3r'}

export function spawn(s,row){
 const pre=s.foes.length
 spawnWave(s,map(s),row,shuffle)
 for(const f of s.foes.slice(pre)){f.hp=f.maxHp=hp[f.kind]||1;f.fresh=true}
 return s.foes.slice(pre)
}
function encounter(s){
 const key=s.chapter+'.'+s.room
 let row=specific[key],id=-1,extra=false,normal=''
 if(!row){
  const draw=()=>{if(!s.pack.length)s.pack=shuffle(s.chapter===11?[...standard,...difficult]:s.chapter>=5&&s.chapter!==9?difficult:standard);return s.pack.shift()}
  id=draw();row=sheets[id][Math.min(5,s.page-1)];normal=sheets[id][6]
  if(s.chapter===11||key==='4.15'){const j=draw();row+=' '+sheets[j][Math.min(5,s.page-1)];extra=true;s.forgeCards=[id,j]}
  if(key==='4.10'){row=row.replaceAll('s','c');normal=normal.replaceAll('s','c')}
  if(key==='5.8')row+=' 1s'
  if(s.chapter===2&&!s.free&&s.away){
   row=row.replace(/(\d+)([rebg])/,(_,a,b)=>a>1?(a-1)+b:'').trim()
   const [roach]=spawn(s.away,'1b')
   if(roach){
    const dist=routes(s.away,5)
    roach.p=[...map(s.away).enemies].sort((a,b)=>dist[b].length-dist[a].length).find(p=>occupancy(s.away,p)<4)??roach.p
   }
  }
 }
 if(key==='3.6'&&s.stash.includes(cardId(53))){
  s.wager=true;s.team.forEach((h,i)=>h.p=[12,14,18,20][i]);row='6r';s.stash.splice(s.stash.indexOf(cardId(53)),1)
 }
 if(key==='8.11'&&s.sneak)row=''
 if(key==='8.0'&&s.stash.includes(cardId(53))){
  s.stash.splice(s.stash.indexOf(cardId(53)),1);s.discard.push(cardId(53))
  row='1r 3e';record(s,'Disfarces consumidos · dois guardas enganados.')
 }
 const units=key==='9.12'?[]:spawn(s,row)
 if(key==='8.11')VIII.deploy(s,units)
 if(key==='6.3')Fields.deploy(s,units)
 const positions={'1.2':[0,2,3,8,10,15,21,26],'3.2':[0,2,3,8],'3.7':[8,7,9,4,5],'4.11':[17],'3.6':s.wager?[12,13,14,18,19,20]:[0,6,11,13,19]}[key]
 if(positions)units.forEach((v,i)=>v.p=positions[i])
 if(key==='3.6'&&!s.wager)s.tableGrape=true
 for(const drawn of s.chapter===11&&extra?s.forgeCards:[id])if(drawn>=0&&drawn<12)s.traps.push(...shuffle(map(s).pts.map((_,i)=>i).filter(i=>!occupancy(s,i)&&!s.traps.includes(i)&&!water(s,i)&&!marks(s).includes(i))).slice(0,2))
 s.encounter={id:extra?-1:id,page:s.page,row,surge:waves[key]??normal,pending:true,title:extra?'Dois confrontos':id<0?map(s).name:'Confronto',ambush:s.chapter===11&&extra?s.forgeCards.some(v=>v>=12&&v<15):id>=12&&id<15||key==='4.10'&&s.foes.some(f=>['b','g'].includes(f.kind))}
}
export function clue(s,key,label){
 if(s.info.includes(key))return
 s.info.push(key);s.limit++;record(s,label+' · +1 página')
}
function unite(s,p){
 let b=s.away
 s.team.push(...b.team);s.stash.push(...b.stash)
 for(const h of b.team)h.p=p
 delete s.away;s.side=s.mainSide=0
}
export function visit(s,n,arrival){
 const from=s.room,previousCaptain=s.chapter===9?IX.captain(s):null
 if(from!=null){
  s.visits[from]={traps:s.traps,encounter:s.encounter}
  for(const u of s.team)if(u.searched)(u.roomsFound??={})[from]=true
  for(const key of ['hook','fork'])if(s[key]!=null){s.stash.push(cardId(key==='hook'?50:54));delete s[key]}
  if(s.grape){s.deck=shuffle([...s.deck,s.grape.id]);delete s.grape}
 }
 s.room=n;s.foes=[];s.turn=null;s.intro=true;s.slow=false;s.float=null;s.valor=false
 const m=map(s),old=s.visits[n]
 const pos=({'1.0':30,'2.3':0,'3.4':0,'4.7':8,'5.15':26})[s.chapter+'.'+n]
 const entry=({'2.4':8,'6.9':4,'9.6':8,'6.4':13,'4.6':2,'10.9':11,'9.10':0,'10.7':8,'7.10':5,'11.12':0,'12.15':1,'14.15':25,'13.14':7,'9.4':3,'4.9':0,'4.7':11,'7.4':16,'2.8':22,'8.2':18,'9.3':16,'6.10':0,'10.6':17,'15.9':4})[from+'.'+n]
 s.traps=old?.traps??(n===4?[11]:n===5?[2,22]:n===9?[8]:n===10?[3]:n===14?[9,7]:[])
 s.team.forEach((u,i)=>{
  u.p=s.chapter===11?(i<4?arrival??0:m.edges[arrival??0][0]):s.chapter===10?(arrival??chapters[10].space):s.chapter===9?(arrival??0):s.chapter===8?(arrival??11):s.chapter===7?(arrival??(n===5?0:m.spawn[0])):s.chapter===6?(from==null?(n===2?18:10):Fields.gates(from).find(g=>g[1]===n)?.[2]??m.spawn[0]):entry??pos??m.spawn[i]??m.spawn[0];u.searched=!!u.roomsFound?.[n]
  if(u.t===5&&from!=null&&!old)u.cheese+=2
 })
 if(s.chapter===8)VIII.enter(s)
 if(n===2&&s.chapter===1)s.counter??=6
 if(n===13&&s.chapter===4)record(s,'Nez procura o encaixe do cano.')
 if(n===14&&!old&&s.chapter!==7&&s.chapter<10)s.limit++
 if(n===15&&s.away?.room===15)s.encounter=s.away.encounter;else if(old)s.encounter={...old.encounter,pending:false}
 else encounter(s)
 if(s.chapter===11)XI.enter(s)
 if(s.chapter===9)IX.enter(s,previousCaptain)
 if(n===10&&s.chapter===2&&s.away){
  const lily=s.away.team[0];s.foes.push(...foes(s.away));unite(s,5);lily.p=5;s.traps.push(5)
 }
 if(n===15&&s.away?.room===15){
  const other=s.away;unite(s,from===14?1:25);s.foes=other.foes;s.traps=other.traps;s.encounter={...other.encounter,pending:false}
 }
 if(n===15&&s.chapter===4)s.forgeStarted=true
 for(const u of all(s))delete u.usedSkill
 if(!s.away||from==null)turns(s,s.chapter===2&&from==null?s.team[0].t:undefined)
 else{
  s.order.shift();s.turn=null;syncEnemies(s)
  if(s.encounter.ambush||n===11){
   const id=s.side===s.mainSide?'foes':'other'
   if(alive(s))s.order=[id,...s.order.filter(i=>i!==id)]
  }
 }
 if(n===10&&s.chapter===3&&!old){
  const visions=[]
  for(const id of s.sequence){
   const h=s.team.find(h=>h.t===id)
   if(h&&Array.from({length:roster[id][4]},die).some(i=>faces[i].star)){Status.apply(s,h,'stun');visions.push(roster[id][0])}
  }
  if(visions.length){s.vision=visions.join(', ');clue(s,'vision','Visão nos cristais')}
 }
 record(s,m.name+' · Página '+s.page)
}
export function syncEnemies(s){
 const id=s.side===s.mainSide?'foes':'other'
 if(alive(s)&&!s.wager&&!s.sequence.includes(id)){s.sequence.push(id);s.order.push(id)}
}
export function split(s,pair){
 const [a,b]=splitAfterLab([2,...pair,...s.team.map(u=>u.t).filter(i=>i!==2&&!pair.includes(i))])
 const team=s.team
 s.team=team.filter(h=>b.includes(h.t));s.team.forEach(h=>h.p=11)
 s.away={...pack(s),side:2,team:team.filter(h=>a.includes(h.t)),foes:[],stash:[],traps:[],encounter:{...s.encounter}}
 s.away.team.forEach(h=>h.p=8)
 s.side=s.mainSide=0;s.split=true;s.groups=[a,b];for(const v of team)delete v.usedSkill;turns(s,0)
}
// [space on the local, unrotated board, destination]. Reversing a tile
// restores the traps and searches already resolved on each face.
const paths={
 1:{0:[[13,1]],1:[[8,4],[12,4]],4:[[8,2],[0,5]],2:[[18,4]],5:[[0,3]],3:[[0,'win']]},
 2:{3:[[16,9]],9:[[4,6],[7,6],[11,10]],6:[[8,9]]},
 3:{4:[[8,2],[13,6]],2:[[18,4]],6:[[8,9],[17,10]],9:[[4,6],[11,10]],10:[[5,7],[0,9]],7:[[8,10]]},
 4:{7:[[11,11],[8,10]],11:[[12,12]],12:[[11,15]],10:[[16,13]],13:[[17,14]],14:[[16,15]]},
 5:{15:[[2,9],[26,8]],8:[[22,15]],9:[[4,6],[0,4]],6:[[8,9],[12,2]],4:[[3,9],[8,2]],2:[[18,4],[14,6],[9,7]],7:[[11,2]]}
}
export function gates(s){
 if(s.chapter===11)return XI.gates(s)
 if(s.chapter===10)return X.gates(s)
 if(s.chapter===9)return IX.gates(s)
 if(s.chapter===8)return VIII.gates(s)
 if(s.chapter===7)return Tome.gates(s)
 if(s.chapter===6)return Fields.gates(s.room)
 const conditions=paths[s.chapter]?.[s.room]||[]
 if(s.chapter===4&&s.room===7)return s.split?conditions.filter(([,n])=>n===(s.side===2?10:11)):[]
 if(s.chapter===2&&s.room===9&&!fork(s)&&!s.team.some(h=>h.t===2))return conditions.filter(([,n])=>n===6)
 return conditions
}
export function northExit(s,i){
 return s.chapter===1&&s.room===4&&i===0
}
export function marks(s){
 if(s.chapter===11)return XI.marks(s)
 if(s.chapter===10){
  const a=gates(s).map(([p])=>p)
  if(s.room===15)return s.device==='packed'?X.wheel:[]
  if(s.room===7&&!s.specials.scroll)return [...a,2,4,5,19]
  return a
 }
 if(s.chapter===9&&s.room===8)return [...(s.midnight?[]:[IX.clock]),...(!s.ring||!s.brush&&!s.kingRescued?IX.dresser:[]),IX.exit]
 if(s.chapter===8&&s.room===11)return [...gates(s).map(g=>g[0]),...(s.cured?VIII.chest:VIII.bed)]
 if(s.room===10&&s.chapter===2)return s.free?[]:[5]
 if(s.room===8&&s.chapter===5)return [19,24,22]
 return gates(s).map(([p])=>p)
}
export function choices(s,h){
 if(!h||!h.hp||h.stun||s.turn?.command||s.turn?.acted||locked(s,h)||s.wager)return []
 const c=s.chapter,r=s.room,a=[]
 if(c===11)return XI.choices(s,h)
 if(c===10)return X.choices(s,h)
 if(c===9)return IX.choices(s,h)
 if(c===8)return VIII.choices(s,h)
 if(c===2&&r===10&&!s.free&&h.p===5&&(h.t===2||fork(s)))a.push('release')
 if(c===5&&r===2&&h.p<3&&fork(s)&&h.cheese&&!foes(s).some(f=>f.kind==='f'))a.push('bell')
 if(s.tableGrape&&r===6&&[12,13,14,18,19,20].includes(h.p))a.push('grape')
 if(alive(s))return a
 if(c===4&&r===7&&!s.split)return ['split']
 if(c===7)return gates(s).filter(([p,id])=>p===h.p&&(r!==1||id===0||Fields.together(s,h))).map(g=>g[1])
 if(r===1&&(c===6?!Fields.together(s,h):!live(s).every(v=>bank(v.p))))return a
 if(c===1&&r===3&&!live(s).every(v=>v.p===0))return a
 if(r===12&&!live(s).every(v=>v.p>=7))return a
 if(c===4&&r===7&&s.side===0&&h.t!==0)return a
 if(r===13&&h.t!==2)return a
 for(const [p,id] of gates(s))if(h.p===p)a.push(id)
 return a
}
export function objective(s){
 if(s.chapter===11)return XI.objective(s)
 if(s.chapter===10)return X.objective(s)
 if(s.chapter===9)return IX.objective(s)
 if(s.chapter===8)return (s.blade?'Lâmina obtida':s.cured?'Buscar no baú':s.elixir!=null?'Elixir · '+roster[s.elixir][0]:'Buscar elixir')+' · ⚔ '+foes(s).length
 const n=foes(s).length,r=s.room
 if(s.chapter===7)return (s.tome?'Tomo obtido':'Missão · '+(s.mission?.length??4)+'/4')+(n?'　⚔ '+n:' · Explorar')
 if(s.chapter===6&&r===3)return (s.crowGone?'Corvo derrotado':Fields.cat(s)?'Brodie no Pátio':'Aguarde Brodie')+' · '+n+' inimigos'
 if(s.chapter===6&&r===1&&!n)return 'Reúnam o grupo na mesma margem'
 if(s.chapter===3&&s.room===7&&!n&&s.info.length<2)return 'Falta uma informação · volte aos túneis'
 if(s.chapter===3)return 'Informações '+s.info.length+'/2 · '+(n?n+' inimigos':'Explorar')
 if(s.chapter===2&&r===10)return (s.free?'Lily livre':'Lily presa')+' · '+n+' inimigos'
 if(s.chapter===4&&s.split)return (s.away?'Trio de '+(s.side?'Nez':'Collin'):'Reencontro')+' · '+n+' inimigos'
 if(r===2&&s.chapter===1)return (s.maggie?'Maggie aliada':'Balcão '+s.counter+'/6')+' · '+n+' inimigos'
 if(n)return 'Inimigos · '+n
 if(northExit(s,0))return s.visits?.[2]?'Saída norte · Entrada do Túnel':'Norte · Entrada do Túnel ou alçapão · Cozinha'
 if(r===1)return 'Reunir na margem esquerda'
 if(r===3&&s.chapter===1)return 'Árvore · '+live(s).filter(h=>!h.p).length+'/4'
 if(s.chapter===5&&[2,6,7].includes(r))return 'Aguarde a onda ou explore'
 return 'Explore a marca dourada'
}
export function specials(s,h){
 if(!h||h.searched||locked(s,h))return []
 const p=h.p,clear=!alive(s),key=s.chapter+'.'+s.room
 if(s.chapter===7){
  const a=Tome.eligible(s)?['mission']:[]
  if(Tome.wet(s,p)&&!s.specials[50]&&(s.deck.includes(cardId(50))||s.discard.includes(cardId(50))))a.push(50)
  return a
 }
 const refs=s.chapter===11?XI.special(s,p):s.chapter===10?X.special(s,p):s.chapter===9?IX.special(s,p):s.chapter===8?VIII.special(s,p):s.chapter===6?Fields.special(s,p):{
 '1.0':p===27?[3]:[],'1.1':water(s,p)?[50]:[],
 '2.3':[4,10,28,34].includes(p)?[65]:[],'2.9':[47],'2.6':[12,13,14,18,19,20,24,25,26].includes(p)?[54]:p===10?['elixir']:[],
 '3.2':[54,53],'3.9':clear?[25]:[],'3.7':['elixir','scroll'],
 '4.11':p===14?[47]:[],'4.12':clear?[63]:[],'4.13':[54],'4.14':clear?[25]:[],
 '5.15':h.t===4?[53]:[],'5.4':[63],'5.9':[47],'5.8':[19,24].includes(p)?['brush']:[],
 '5.6':[54],'5.7':['scroll']
 }[key]||[]
 return refs.filter(ref=>!s.specials[ref]&&(typeof ref==='string'||ref===17||ref===23||s.deck.includes(cardId(ref))||s.discard.includes(cardId(ref))))
}
export function prize(s,h,ref){
 s.specials[ref]=true
 if(s.chapter===9&&ref===23)s.ring=true
 if(ref===54&&s.chapter===2)s.limit+=2
 if(ref==='brush'){s.limit++;s.brush=true}
 if(s.chapter===8&&s.room===s.firstTunnel)s.groupTaken=true
 if(s.chapter===8&&ref===17){s.blade=true;s.wheel+=3;s.bladeWave=s.wheel>=6}
 if(s.chapter===8&&ref==='elixir')s.elixir=h.t
 else if(ref==='elixir')h.hp=Math.min(roster[h.t][6]-(h.poison||0),h.hp+1)
 if(typeof ref==='number'){
  const id=cardId(ref)
  if(!s.deck.includes(id)&&s.discard.includes(id)){s.discard.splice(s.discard.indexOf(id),1);s.deck.push(id)}
  s.permit=id;return id
 }
 h.searched=true
}
export function surge(s,wound){
 if(s.chapter===11)return XI.surge(s,wound,spawn)
 if(s.chapter===10&&s.room===15)return X.debris(s,wound)
 if(s.chapter===9)return IX.surge(s)
 const c=s.chapter,n=s.room
 let row=s.encounter.surge
 if(c===4&&n===11){s.valor=true;return 'A coragem de Andon concede +1 em combate.'}
 if(c===5&&[2,6,7].includes(n)&&!s.surged[n]&&s.chiefs.length){
  row='1'+s.chiefs.shift();s.surged[n]=true
 }
 if(row==='1f'&&foes(s).some(f=>f.kind==='f'))return 'Brodie continua na sala.'
 if(c===8&&n===11){s.sneak=false;if(s.bladeWave)row='1s 3r';delete s.bladeWave}
 const added=spawn(s,row)
 if(c===8&&n===11)VIII.deploy(s,added,true)
 if(c===5&&n===8&&added.length)added[0].p=19
 if(c===3&&n===7&&added.length)added[0].p=8
 syncEnemies(s)
 return added.map(f=>types[f.kind][0]).join(', ')||'Sem novos inimigos.'
}
export function fall(s){
 if(s.chapter===11){XI.reveal(s);return XI.fall(s)}
 if(s.chapter===9){
  if(!s.over)IX.fall(s,spawn)
  return !!s.over
 }
 for(const f of s.foes.filter(v=>!v.hp&&!v.resolved)){
  f.resolved=true
  if(s.chapter===8&&s.room===1&&f.kind==='k'&&!s.skitter){s.skitter=true;s.limit++;record(s,'Skitter-Clak derrotado · +1 página.')}
  if(f.kind==='f'&&s.chapter===5){s.claw=true;s.over='win'}
  if(f.kind==='v'){
   if(s.chapter===3){s.meeps=true;clue(s,'vurst','Meeps livre')}
   for(const u of foes(s))if(u.kind===(s.chapter===4?'r':'e')&&faces[die()].star)u.hp=0
  }
  if(s.chapter===4&&f.kind==='s'){
   if(s.room===11&&!s.second){s.second=true;s.foes.push({p:17,hp:2,kind:'s',fresh:true})}
   else if(s.room===11)s.kingSaved=true
   else if(s.kingSaved)s.limit++
  }
 }
 if(s.chapter===3&&s.room===6&&s.played&&!alive(s))clue(s,'dice','Segredo à mesa')
 if(s.chapter===2&&all(s).some(h=>h.t===5&&!h.hp))s.over='loss'
 if(!live(s).length||s.page>=s.limit||s.chapter===4&&s.groups?.some(g=>!all(s).some(h=>g.includes(h.t)&&h.hp)))s.over='loss'
 if(!s.over&&!alive(s)){
  if(s.chapter===10)X.complete(s)
  if(s.chapter===8&&s.room===11&&s.cured&&s.blade&&s.wheel<6)s.over='win'
  if(s.chapter===7&&s.tome)s.over='win'
  if(s.chapter===6&&s.room===3&&s.crowGone)s.over='win'
  if(s.chapter===2&&s.free&&s.room===10)s.over='win'
  if(s.chapter===3&&s.room===7&&s.info.length>=2&&s.meeps)s.over='win'
  if(s.chapter===4&&s.room===15)s.over='win'
 }
 return !!s.over
}
export function freeLily(s){
 s.free=true;s.traps=s.traps.filter(i=>i!==5)
 record(s,'Lily está livre.')
}
export function wager(s,h,bet,mice,rats){
 const stars=roll=>roll.filter(i=>faces[i].star).length
 const won=stars(mice)>stars(rats)
 s.played=true
 if(won){h.cheese+=bet||1;foes(s)[0].hp=0;if(!alive(s))s.wager=false}
 else if(bet)h.cheese-=bet
 else{s.wager=false;s.sequence.unshift('foes');s.order.splice(1,0,'foes')}
 record(s,roster[h.t][0]+(won?' venceu a aposta.':bet?' perdeu a aposta.':' revelou o disfarce.'))
 return won
}

// A current moves one figure at a time. Preserve both boards and the round.
export function drift(s,h){
 if(s.chapter!==11||!h?.hp)return
 if(s.room===1){XI.escape(s,h);return}
 if(![12,13].includes(s.room))return
 if(!s.away){
  const from=pack(s)
  s.team=[];s.foes=[];s.stash=[];s.traps=[];s.room=1;s.side=1;s.float=null;s.slow=false;s.intro=true
  encounter(s)
  s.away=from
  if(!s.sequence.includes('foes'))s.sequence.push('foes')
  if(!s.sequence.includes('other')){s.sequence.push('other');s.order.push('other')}
  swap(s)
 }
 const p=[30,31,28,29,26,27,24,25].find(i=>occupancy(s.away,i)<4)
 if(p==null)return
 s.team=s.team.filter(v=>v!==h)
 h.p=p;h.searched=false;s.away.team.push(h)
 if(h.t===5)h.cheese+=2
 record(s,roster[h.t][0]+' entrou no Esgoto.')
}
