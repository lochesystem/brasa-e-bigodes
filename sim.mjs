import {start,active,bad,plan,targets,finish,strike,heroes,walk,cast,paths,dist,room,alive} from './rules.js'
let stats=[0,0,0,0],times=[0,0,0],lost=[0,0,0],runs=200
for(let i=0;i<runs;i++){
 let s=start()
 for(let j=0;j<500;j++){
  let u=active(s)
  if(!u||s.over){lost[s.level]++;break}
  if(new Set(alive(s).map(u=>u.p)).size!==alive(s).length)throw Error('overlap')
  if(!bad(s).length){
   let g=room(s).beacon
   if(!heroes(s).some(v=>v.hp&&v.p===g))walk(s,Object.keys(paths(s)).map(Number).sort((a,b)=>dist(a,g)-dist(b,g))[0])
   if(heroes(s).some(v=>v.hp&&v.p===g)){times[s.level]+=s.round;stats[s.level]++;if(s.level===2)break;s=start(s);continue}
  }else{
   walk(s,plan(s))
   if(u.spark>=2&&(u.t===2||u.t===3&&heroes(s).some(v=>v.hp<=2)))cast(s)
   const v=targets(s)[0];if(v&&!s.acted)strike(s,v,u.t<2&&u.spark>=2)
  }
  finish(s)
 }
}
console.log(stats,times.map((n,i)=>n/stats[i]),lost)
