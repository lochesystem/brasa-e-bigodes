export const rooms=[
 {name:'Pátio das Brasas',story:'O vento apagou os três faróis do vale. Sem eles, a caravana vai se perder na neblina. Quatro pequenos guardiões ainda carregam uma faísca.',walls:[2,6,11,29,33,38,44],beacon:15,loot:35,foes:[[4,13],[4,22],[4,36]]},
 {name:'Ponte do Orvalho',story:'A correnteza levou as pedras da velha ponte. Duas passagens ainda resistem. Do outro lado, os atiradores preparam uma emboscada.',walls:[3,4,19,20,27,28,43,44,14,33],beacon:31,loot:2,foes:[[4,12],[5,7],[5,47],[4,35]]},
 {name:'Torre da Aurora',story:'O último farol fica no alto da torre. A Matriarca de Ferro tomou conta do sino. Derrotem a guarda e acendam a chama antes do amanhecer.',walls:[1,6,18,21,26,29,41,46],beacon:7,loot:43,foes:[[6,23],[4,12],[4,36],[5,39],[5,5]]}
]
export const types=[
 ['Bento','Guardião','#f15a43',6,4,3,1,'Impacto','Golpe com +3 dados e 1 dano extra.'],
 ['Íris','Arqueira','#47cea2',4,4,1,5,'Flecha solar','Disparo de alcance 7 que ignora a defesa.'],
 ['Nilo','Feiticeiro','#b190ff',4,3,2,4,'Tempestade','Atinge todos os inimigos em até 4 casas com 2 de dano.'],
 ['Mel','Curandeira','#ffbc44',5,3,2,3,'Orvalho','Recupera 2 de vida de cada aliado, inclusive caídos.'],
 ['Casco','Besouro','#f05949',2,2,1,1],['Dardo','Vespa','#ff8e48',2,3,1,4],['Matriarca','Rainha','#e04786',11,5,3,2]
]
export const xy=i=>[i%8,Math.floor(i/8)],dist=(a,b)=>Math.abs(a%8-b%8)+Math.abs((a>>3)-(b>>3))
const die=()=>1+Math.floor(Math.random()*6),dice=n=>Array.from({length:n},die)
export const heroes=s=>s.units.filter(u=>u.t<4),alive=s=>s.units.filter(u=>u.hp>0),bad=s=>alive(s).filter(u=>u.t>=4),active=s=>s.units.find(u=>u.id===s.order[0]),room=s=>rooms[s.level]
function unit(t,p,id){return {t,p,id,hp:types[t][3],spark:1,gear:0}}
function order(s){s.order=alive(s).map(u=>[u.id,die()+(u.t<4?2:0)]).sort((a,b)=>b[1]-a[1]).map(x=>x[0])}
export function start(prev){
 let level=prev?prev.level+1:0
 const units=[25,9,40,16].map((p,i)=>prev?{...prev.units[i],p,hp:Math.min(types[i][3],prev.units[i].hp+2),spark:prev.units[i].spark+1}:unit(i,p,i))
 rooms[level].foes.forEach(([t,p],i)=>units.push(unit(t,p,i+4)))
 let s={level,units,round:1,order:[],loot:true,history:prev?.history||[],intro:!!prev,storm:0}
 order(s);if(!prev)s.order=[0,...s.order.filter(x=>x!==0)]
 begin(s);return s
}
function begin(s){
 s.roll=1+Math.floor(Math.random()*3);s.steps=s.roll+2;s.acted=false;s.moved=false;s.guard=false
 s.units.forEach(u=>{if(u.id===s.order[0])u.guard=false})
}
export function paths(s,u=active(s),limit=s.steps){
 let blocked=new Set([...room(s).walls,...alive(s).map(v=>v.p)])
 let routes={[u.p]:[]},q=[u.p]
 for(let pos of q){
  if(routes[pos].length>=limit)continue
  for(let i of [pos+1,pos-1,pos-8,pos+8])if(i>=0&&i<48&&dist(pos,i)===1&&!blocked.has(i)&&!routes[i]){
   routes[i]=[...routes[pos],i];q.push(i)
  }
 }
 return routes
}
export function sight(s,p,q){
 let [x,y]=xy(p),[a,b]=xy(q),n=dist(p,q)*4
 for(let j=1;j<n;j++){
  let k=Math.round(x+(a-x)*j/n)+8*Math.round(y+(b-y)*j/n)
  if(room(s).walls.includes(k)&&!(s.level===1&&[3,4].includes(k%8)))return false
 }
 return true
}
export function targets(s,u=active(s),p=u.p,skill=false){
 return alive(s).filter(v=>(v.t<4)!==(u.t<4)&&dist(p,v.p)<=(skill&&u.t===1?7:types[u.t][6])&&sight(s,p,v.p))
}
export function note(s,msg){s.history.unshift(msg);s.history.length=Math.min(55,s.history.length)}
export function walk(s,to){
 let u=active(s),route=paths(s)[to]
 if(!route?.length||s.moved)return
 s.moved=true;u.p=to
 if(u.t<4&&s.loot&&to===room(s).loot){
  u.gear++;s.loot=false;note(s,types[u.t][0]+' encontrou uma runa. +1 dado de ataque permanente.')
 }
 return route
}
export function strike(s,v,special=false){
 const u=active(s),t=u.t
 if(s.acted||!targets(s,u,u.p,special).includes(v)||(special&&(u.spark<2||t>1)))return
 s.acted=true
 if(special)u.spark-=2
 let a=dice(types[t][4]+u.gear+(special&&t===0?3:0)),d=dice(special&&t===1?0:types[v.t][5]+(v.guard?3:0))
 let hits=a.filter(i=>i>=4).length,shield=d.filter(i=>i>=5).length
 let damage=Math.max(0,hits-shield)+(special&&t===0?1:0)
 v.hp=Math.max(0,v.hp-damage)
 
 if(t<4)u.spark+=a.filter(i=>i===1).length
 else v.spark+=d.filter(i=>i===1).length
 s.storm+=(t<4?d:a).filter(i=>i===1).length
 if(t<4&&!v.hp)u.spark++
 let msg=types[t][0]+' → '+types[v.t][0]+' · '+(damage? '−'+damage+' PV':'sem dano')
 note(s,msg+'  ['+a.join(' ')+'] × ['+d.join(' ')+']')
 return {a,d,damage,msg}
}
export function cast(s){
 let u=active(s)
 if(s.acted||u.spark<2||![2,3].includes(u.t))return
 let list=u.t===2?targets(s):heroes(s)
 if(!list.length)return
 s.acted=true;u.spark-=2
 for(let v of list){
  if(u.t===2)v.hp=Math.max(0,v.hp-2)
  else {
   if(!v.hp&&alive(s).some(w=>w.p===v.p)){
    let p=Array.from({length:48},(_,i)=>i).filter(p=>!room(s).walls.includes(p)&&!alive(s).some(w=>w.p===p)).sort((a,b)=>dist(a,v.p)-dist(b,v.p))[0]
    v.p=p
   }
   v.hp=Math.min(types[v.t][3],v.hp+2)
  }
 }
 note(s,types[u.t][7]+' · '+types[u.t][8]);return list
}
export function finish(s){
 const u=active(s)
 if(!s.acted&&u?.t<4){u.guard=true;u.spark++;note(s,types[u.t][0]+' em guarda · +1 brasa')}
 s.order.shift();s.order=s.order.filter(id=>s.units[id].hp)
 if(!heroes(s).some(h=>h.hp))s.over='loss'
 if(!s.order.length&&!s.over){
  s.round++
  if(s.round>10)s.over='loss'
  order(s)
 }
 if(s.storm>=6&&bad(s).length&&s.round<10){
  s.storm-=6
  const pos=[7,47,15,31,0,40,39].find(i=>!room(s).walls.includes(i)&&!alive(s).some(u=>u.p===i))
  if(pos!=null){s.order.push(s.units.length);s.units.push(unit(4,pos,s.units.length));note(s,'Alarme! Um besouro entrou no campo.')}
 }
 begin(s)
}
export function plan(s){
 let u=active(s),options=Object.keys(paths(s,u)).map(Number),foes=heroes(s).filter(h=>h.hp)
 const score=p=>(targets(s,u,p).length?0:100)+Math.min(...foes.map(h=>dist(p,h.p)))+(p===u.p&&targets(s).length?-10:0)
 return options.sort((a,b)=>score(a)-score(b))[0]
}
