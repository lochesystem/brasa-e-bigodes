export class Table{
 constructor(party){
  this.party=party
  this.seats=new Map([['host',new Set()]])
  this.live=false
  this.hostExtras=false
 }
 join(id){
  if(this.live||this.seats.size>=5||this.seats.has(id))return false
  this.seats.set(id,new Set())
  return true
 }
 free(){return this.party.filter(t=>this.owner(t)==='cpu')}
 owner(t){
  if(!this.party.includes(t))return 'host'
  for(const [id,heroes] of this.seats)if(heroes.has(t))return id
  return 'cpu'
 }
 choose(id,t){
  const heroes=this.seats.get(id)
  if(this.live||!heroes||!this.party.includes(t))return false
  if(heroes.has(t))return heroes.delete(t)
  if(this.owner(t)!=='cpu')return false
  if(id!=='host'&&!this.seats.get('host').size&&this.free().length===1)return false
  heroes.add(t)
  return true
 }
 ready(){
  const players=[...this.seats.values()].filter(h=>h.size).length
  return !this.live&&this.seats.get('host').size>0&&players>=Math.min(this.party.length,this.seats.size)
 }
 start(){
  if(!this.ready())return false
  if(this.hostExtras)for(const t of this.free())this.seats.get('host').add(t)
  this.live=true
  return true
 }
 allowed(id,who,stamp,expected){
  return this.live&&this.seats.has(id)&&this.owner(who)===id&&stamp===expected
 }
}
// O computador escolhe apenas ações habilitadas pelo motor da partida.
export function plan({targets,moves,goals,dist,here,traps,exit,special,stand,search}){
 if(stand)return 'walk'
 if(targets.length)return 'p'+targets[0]
 if(exit)return 'end'
 if(special)return 'search'
 const score=i=>Math.min(...goals.map(g=>dist(i,g)))+(traps.includes(i)?1.5:0)
 const best=moves.slice().sort((a,b)=>score(a)-score(b))[0]
 if(best!=null&&score(best)<score(here))return 'p'+best
 return search?'search':'end'
}
