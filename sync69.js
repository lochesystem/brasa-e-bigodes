// O servidor retransmite a visão atual. A ordem das cartas e o histórico da campanha ficam no anfitrião.
export function sharedView(){
 const ids=new WeakMap(),events=[]
 let counter=0,seq=0,revision=0,motion=null
 function id(u){
  if(!u||typeof u!=='object')return null
  if(!ids.has(u))ids.set(u,++counter)
  return ids.get(u)
 }
 function paint(s,gait){
  revision++
  motion=typeof gait==='string'?gait:gait?{unit:id(gait.unit),clip:gait.clip}:null
 }
 function effect(type,a,b,x,y){
  events.push([++seq,type,id(a),id(b),x,y])
  if(events.length>8)events.shift()
 }
 function snapshot(s,busy,mode){
  if(!s)return
  const {deck,discard,log,mission,coopParty,story,encounters,pack,chronicle,...state}=s
  // O desenho usa apenas os totais e a presença do item de busca especial.
  state.deck=deck.slice().sort((a,b)=>a-b)
  state.discard=discard.slice().sort((a,b)=>a-b)
  state.log=[]
  if(Array.isArray(mission))state.mission=Array(mission.length).fill(0)
  if(state.turn?.back!=null)state.turn={...state.turn,back:true}
  return {state,revision,busy,mode,motion,ids:s.team.concat(s.foes).map(id),events:events.slice()}
 }
 return {paint,effect,snapshot}
}
export function replica({paint,effect}){
 let units=new Map(),lastRev=-1,lastEvent=0
 return view=>{
  if(!view)return
  const {state,revision,busy,mode,motion,ids,events}=view
  if(revision!==lastRev){
   const next=new Map()
   let i=0
   for(const group of [state.team,state.foes])for(const [j,data] of group.entries()){
    const key=ids[i++],u=units.get(key)||{}
    for(const prop of Object.keys(u))delete u[prop]
    group[j]=Object.assign(u,data);next.set(key,u)
   }
   units=next
   paint(state,busy,mode,motion&&typeof motion==='object'?{unit:units.get(motion.unit),clip:motion.clip}:motion)
   lastRev=revision
  }
  for(const [seq,type,a,b,x,y] of events)if(seq>lastEvent){
   lastEvent=seq
   if(type==='sound'||units.has(a))effect(type,units.get(a),units.get(b),x,y)
  }
 }
}
// Só dados estruturados. Nunca inserir HTML ou executar handlers vindos da rede.
export function packPanel(box){
 const buttons=[...box.querySelectorAll('button')]
 let budget=13500
 function pack(n){
  if(n.nodeType===3){budget-=n.data.length;return n.data}
  if(n.nodeType!==1||n.hidden||budget<0)return null
  if(n.dataset?.face&&n.classList.contains('rollSlot'))return ['die',+n.dataset.face,n.className]
  const tag=n.localName
  if(tag==='svg'||tag==='canvas')return null
  const attrs={}
  if(n.classList.contains('select34'))attrs.room=Number(n.dataset.room)
  if(tag==='button'&&n.hasAttribute('data-cell'))attrs.cell=Number(n.dataset.cell)
  for(const k of ['src','title','alt','aria-label','aria-pressed','style'])if(n.hasAttribute(k))attrs[k]=n.getAttribute(k)
  if(tag==='button')attrs.action='b'+buttons.indexOf(n)
  const head=[tag,n.className,attrs]
  budget-=JSON.stringify(head).length+4
  return [...head,...[...n.childNodes].map(pack).filter(Boolean)]
 }
 const nodes=[...box.childNodes].map(pack).filter(Boolean)
 return {dice:box.id==='tray',cls:box.className,title:box.getAttribute('aria-label'),nodes:budget>0?nodes:null}
}
