import {types} from './encounters.js?v=37'
export const health={v:3,k:3,f:6,s:2,c:2}
export function ceiling(s,f){
 return f.maxHp??(f.final?8:f.vanestra?6:f.kind==='w'?(s.spark==='blue'?3:5):f.copper?(s.routeV===1?3:5):health[f.kind]||1)
}
export function stats(s,f){
 const t=types[f.kind]||types.r
 return {name:f.vanestra?'Vanestra':t[0],face:f.vanestra?8:t[2],hp:f.hp,max:Math.max(f.hp,ceiling(s,f))}
}
// A single activation can include several durable enemies and ordinary minions.
// Use the board that owns the slot, even while another team is playing.
export function rail(s,id){
 if(id==='fang'||id==='silk'){
  const f=s.foes.find(f=>f.final)
  return {units:[{face:8,name:'Vanestra · '+(id==='fang'?'Presas':'Teia'),hp:f.stacks[id].reduce((a,b)=>a+b,0),max:4}],count:0}
 }
 const area=s.away&&((id==='other')===(s.side===s.mainSide))?s.away:s
 const group=area.foes.filter(f=>f.hp>0&&(id==='vurst'?f.captain:!f.ally&&!f.captain&&!f.final))
 const units=group.map(f=>stats(s,f)).filter(u=>u.max>1)
 return {units,count:group.length-units.length,face:types[group[0]?.kind||'r'][2]}
}
