export const lights=[
 {room:7,label:'A centelha',goal:7,action:'Escolher',intro:'À terceira badalada, todas as janelas responderam com luz. Menos uma. Da casa dos vaga-lumes veio um fio de seda negra. Vença o encontro e leve um herói à runa marcada para despertar a chama.'},
 {room:5,label:'Os sinais',fires:[4,20],action:'Avançar',intro:'Dois caminhos levam ao ninho. Deixe um sinal em cada um para guiar os vaga-lumes de volta. Termine um movimento em cada braseiro e elimine a patrulha. Um mesmo herói pode acender os dois.'},
 {room:8,label:'A Tecelã',fires:[3,20],goal:14,action:'Libertar',intro:'A Tecelã guarda a última lanterna. Cada braseiro aceso retira um dado de defesa dela. Derrote todos os inimigos e leve um herói à marca junto ao botão vermelho para libertar os vaga-lumes.'}
]
export const leg=s=>lights.find(l=>l.room===s.room)
export const boss=s=>s.foes.find(f=>f.kind==='w'&&f.hp>0)
export const shell=s=>Math.max(0,2-s.lit.length)
export function kindle(s,h){
 if(s.chapter!==4||!h.hp||!leg(s).fires?.includes(h.p)||s.lit.includes(h.p))return false
 s.lit.push(h.p)
 if(s.turn)delete s.turn.back
 return true
}
export function lightExit(s){
 if(s.foes.some(f=>f.hp>0))return null
 if(s.room===5)return s.lit.length===2?8:null
 if(!s.team.some(v=>v.hp&&v.p===leg(s).goal))return null
 return s.room===7?'spark':'win'
}
export function choose(s,c){
 if(s.chapter!==4||s.spark||lightExit(s)!=='spark'||!['gold','blue'].includes(c))return false
 s.spark=c
 if(c==='gold')for(const h of s.team)h.guard=(h.guard||0)+2
 return true
}
export function setup(s){
 s.lit=[]
 if(s.room!==7)for(const h of s.team)if(h.t===5)h.cheese+=2
 if(s.room===8){
  s.foes=[{kind:'w',p:18,hp:s.spark==='blue'?3:5},{kind:'g',p:9,hp:1},{kind:'g',p:21,hp:1}]
  Object.assign(s.encounter,{title:'A Tecelã',row:'1w2g',surge:'2b'})
 }
 s.traps=s.traps.filter(i=>!leg(s).fires?.includes(i))
}
export function task(s){
 const n=s.foes.filter(v=>v.hp).length
 if(s.room===5)return 'Braseiros '+s.lit.length+'/2 · Inimigos '+n
 if(boss(s))return 'Tecelã '+boss(s).hp+' PV · Defesa '+shell(s)
 if(n)return 'Derrote os inimigos · '+n
 if(lightExit(s))return s.room===7?'Escolha sua chama':'Liberte os vaga-lumes'
 return s.room===7?'Alcance a runa marcada':'Alcance a lanterna'
}
