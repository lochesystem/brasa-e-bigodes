export class Table{
 constructor(party){
  this.party=party
  this.seats=new Map([['host',null]])
  this.live=false
 }
 join(id){
  if(this.seats.size>=5||this.seats.has(id))return false
  this.seats.set(id,null)
  return true
 }
 choose(id,t){
  if(this.live||!this.seats.has(id))return false
  if(t!==null&&(!this.party.includes(t)||this.owner(t)!=='cpu'))return false
  this.seats.set(id,t)
  return true
 }
 owner(t){
  if(!this.party.includes(t))return 'host'
  for(const [id,p] of this.seats)if(p===t)return id
  return 'cpu'
 }
 start(){
  if(this.live||this.seats.get('host')==null)return false
  const picked=[...this.seats.values()].filter(v=>v!==null)
  if(picked.length<Math.min(this.party.length,this.seats.size))return false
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
