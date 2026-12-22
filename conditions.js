import {faces} from './faces.js'
export const effects={
 stun:['Atordoamento','Pode andar. Use a ação Recuperar para remover o atordoamento.'],
 web:['Teia','Impede andar e correr. Use Recuperar e tire uma estrela para se soltar.'],
 down:['Queda','Gaste o movimento para se levantar. Você ainda pode atacar e defender.'],
 poison:['Veneno','Cada coração verde é uma ferida que exige Purificar. Cura comum só recupera as demais.']
}
export const active=h=>Object.keys(effects).filter(k=>h?.[k])
export const removable=h=>['stun','web','poison'].flatMap(k=>Array.from({length:Number(h[k]||0)},()=>({v:h,key:k,kind:effects[k][0]})))
export function apply(s,h,k,n=1){
 if(!h.hp||!effects[k]||h.t===2&&(k==='web'||k==='stun')||k!=='poison'&&h[k])return false
 h[k]=k==='poison'?(h.poison||0)+n:true
 if(k!=='down'){
  const healer=s.team.find(v=>v.t===3&&v!==h&&v.hp)
  if(healer)healer.cheese++
 }
 return true
}
export function hit(s,h,kind,damage){
 if(damage<=0||damage>=h.hp)return
 const k=kind==='s'?'poison':kind==='c'?'stun':null
 if(k&&apply(s,h,k,damage))return k
}
export function remove(h,k){
 if(!h[k])return
 if(k==='poison'){h.poison--;h.hp++}
 else delete h[k]
}
export function recover(h,t,face){
 if(!t||t.acted||(!h.stun&&!h.web))return false
 t.acted=true;t.started=true;delete t.back
 if(h.stun){remove(h,'stun');return true}
 if(!faces[face]?.star)return false
 remove(h,'web');return true
}
export function stand(h,t){
 if(!h.down||t.moved)return false
 t.moved=true;t.started=true;delete t.back
 remove(h,'down');return true
}
export function clear(h){for(const k in effects)delete h[k]}
export function migrate(s){
 if(s.conditions===40)return
 for(const v of [s,s.away].filter(Boolean)){
  for(const h of v.team)if(h.stun&&(s.chapter!==3||v.room!==10||h.t===2)){
   h.down=true;delete h.stun
  }
  for(const f of v.foes)if(f.stun){f.down=true;delete f.stun}
 }
 s.conditions=40
}
