// O Tomo Perdido, pp. 31–33. Coordinates are in the book's orientation.
// Each physical tile is stored once. Flipping changes the visible side in place.
import {maps,shuffle,cardId,record,water} from './chapter.js?v=39'
import {cards} from './search.js?v=39'
const pairs=[[5,3],[4,2],[1,0],[9,6],[10,7],[12,11],[13,14],[15,8]]
const pair=n=>pairs.find(a=>a.includes(n))
export const orange=n=>pair(n)[1]===n
export const angle=n=>[1,4,5].includes(n)?-90:0
const dirs=[[0,-1],[1,0],[0,1],[-1,0]]
const names=['Norte','Leste','Sul','Oeste']
// Doorways, clockwise from north in the diagram. Numbers are local cell IDs.
const doors={
 5:[5,13,20,null],4:[3,13,16,0],1:[11,null,8,null],
 9:[null,11,null,0],10:[10,null,16,0],12:[null,6,11,null],
 13:[2,null,26,null],15:[2,null,null,null],
 0:[null,16,null,null],2:[null,14,23,9],6:[3,17,null,12],
 7:[null,11,19,null],8:[2,null,null,10],11:[null,null,null,12],14:[2,null,19,null]
}
const flips=[[4,8,2,18],[1,28,0,13],[9,4,6,8],[9,5,6,10],[10,5,7,8],[12,0,11,12],[13,17,14,7],[15,26,8,22]]
export function init(s){
 s.castle=[{x:0,y:0,n:5},{x:1,y:0,n:4}]
 s.pile=shuffle(pairs.slice(2).map(a=>a[0]))
 s.deck=s.deck.filter(id=>id!==cardId(29))
 s.claimed=[]
}
export function prepare(s,chosen,bonus=true){
 if(s.mission||chosen.length!==2||new Set(chosen).size!==2||!chosen.every(i=>s.deck.includes(i)))throw Error('Escolha duas cartas disponíveis')
 s.named=[cardId(29),...chosen]
 s.deck=shuffle(s.deck.filter(i=>!chosen.includes(i)))
 s.mission=shuffle([...s.named,s.deck.pop()])
 s.sideQuest=bonus
}
export const eligible=s=>orange(s.room)&&s.mission?.length&&!s.claimed.includes(s.room)
export const wet=(s,p)=>water(s,p)||s.room===13&&p>=12&&p<=15
export function reward(s,i){
 if(orange(s.room)&&!s.claimed.includes(s.room))s.claimed.push(s.room)
 if(i===cardId(29))s.tome=true
 if(s.sideQuest&&s.named.includes(i)&&!s.info.includes(i)){
  s.info.push(i);s.limit++;record(s,cards[i].name+' · +1 página')
 }
}
const current=s=>s.castle.find(t=>t.n===s.room)
function adjacent(s,d){
 const {x,y}=current(s),[dx,dy]=dirs[d]
 return [x+dx,y+dy]
}
export function gates(s){
 const n=s.room,out=[]
 for(const [a,p,b,q] of flips){
  if(n===a)out.push([p,b,q])
  if(n===b)out.push([q,a,p])
 }
 doors[n].forEach((p,d)=>{
  if(p==null)return
  const [x,y]=adjacent(s,d),tile=s.castle.find(t=>t.x===x&&t.y===y)
  if(!tile){if(s.pile.length)out.push([p,'draw'+d]);return}
  const entry=doors[tile.n][(d+2)%4]
  if(orange(tile.n)===orange(n)&&entry!=null)out.push([p,tile.n,entry])
 })
 return out
}
export function label(s,dest){
 if(typeof dest==='string')return names[+dest.slice(-1)]+' · Revelar bloco'
 return (pair(s.room).includes(dest)?'Virar para ':'Ir para ')+maps[dest].name
}
export function explore(s,p,dest){
 const gate=gates(s).find(g=>g[0]===p&&g[1]===dest)
 if(!gate)throw Error('Saída indisponível')
 if(typeof dest==='string'){
  const d=+dest.slice(-1),[x,y]=adjacent(s,d)
  const n=pair(s.pile.shift())[Number(orange(s.room))]
  s.castle.push({x,y,n})
  const entry=doors[n][(d+2)%4]
  record(s,names[d]+' · '+maps[n].name+(entry==null?' · Sem passagem':''))
  return {n,entry,blocked:entry==null}
 }
 if(pair(s.room).includes(dest))current(s).n=dest
 return {n:dest,entry:gate[2]}
}
export function note(s){
 const hint=s.room===5&&!s.visits[5]?'O livro de Maginos sumiu durante o saque. Seis baratas gananciosas guardam o túnel. A onda traz uma centopeia. O Pátio está fechado.':s.tome?'Eliminem os lacaios desta sala para levar o Tomo a salvo.':eligible(s)?'Na primeira busca bem-sucedida, escolha o monte de missão. Uma compra comum encerra essa oportunidade aqui.':orange(s.room)?'Esta sala já teve sua primeira busca. Procure outra face laranja.':'As marcas douradas indicam saídas ou passagens para o outro lado da peça.'
 return hint+' '+(s.room===1||s.room===13?'Na água, procure o Anzol e Linha. ':'')+'As saídas sem vizinho revelam um bloco da mesma cor. Se as portas não coincidirem, o turno termina.'
}
