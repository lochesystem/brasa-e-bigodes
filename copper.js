// Chapter V uses the existing board coordinates. One of the two middle rooms is visited.
export const copper=[
 {room:6,label:'O chamado',marks:[7,16],action:'Escolher',
  intro:'Três piscadas. Uma pausa. Outras três. Lily segue o sinal até o salão. Sob a toalha, dois botões de cobre vibram no mesmo ritmo.',
  rule:'Vença a patrulha e mantenha um herói em cada um dos dois botões. Escolha uma das passagens antes da página 7.',
  title:'Vigias da mesa',surge:'2r',units:[['e',2],['r',9],['r',11]],traps:[]},
 {room:1,label:'Rota da água',marks:[8,12],action:'Entrar',
  intro:'Uma corrente de água gelada passa sob a forja. Nez abre a válvula. Ao longe, uma carapaça de metal estala.',
  rule:'Vença os guardas, reúna os quatro na margem esquerda e alcance uma das duas marcas. A corrente segue as setas. A guardiã perde 2 PV iniciais.',
  title:'Sentinelas do canal',surge:'2b',units:[['r',0],['r',23]],traps:[]},
 {room:4,label:'Rota seca',marks:[0],action:'Entrar',
  intro:'Há uma mola presa entre as pedras. Nez a encaixa no relógio da forja. O ponteiro dos minutos para por um instante.',
  rule:'O limite passa à página 8. Atravesse as ratoeiras, derrote a patrulha e leve um herói à marca ao norte.',
  title:'Dentes de aço',surge:'1e1r',units:[['e',1],['g',15],['b',10]],traps:[2,8]},
 {room:7,label:'O coração',marks:[6,11,15],action:'Concluir',
  intro:'Fios de cobre apertam a centopeia a cada pulsação da forja. É ela quem pede socorro. Lily percebe que os três selos batem no ritmo do coração da criatura.',
  rule:'Ocupe os três selos ao mesmo tempo para libertar a guardiã viva, mesmo em combate. Cada selo ocupado reduz a defesa dela em 1. Outra saída é derrotar todos os inimigos.',
  title:'Guardiã de cobre',surge:'2g',units:[['c',3],['g',1],['g',5]],traps:[]}
]
export const stageV=s=>copper.find(v=>v.room===s.room)
export const guardian=s=>s.foes.find(f=>f.copper&&f.hp>0)
export const held=s=>stageV(s).marks.filter(i=>s.team.some(h=>h.hp>0&&h.p===i)).length
export const defenseV=s=>Math.max(0,2-held(s))
export function setupV(s){
 const v=stageV(s)
 if(s.room===6)s.limit=7
 if(s.room===1||s.room===4){
  s.routeV=s.room
  if(s.room===4)s.limit=8
 }
 s.foes=v.units.map(([kind,p])=>kind==='c'?{kind,p,copper:true,hp:s.routeV===1?3:5}:{kind,p,hp:1})
 s.traps=[...v.traps]
 s.encounter={id:-1,title:v.title,row:v.units.map(([k])=>'1'+k).join(''),surge:v.surge,page:s.page,pending:true,ambush:false}
}
export function exitV(s){
 const alive=s.team.filter(h=>h.hp)
 if(!alive.length||s.page>=s.limit)return null
 if(s.room===7&&guardian(s)&&held(s)===3)return 'win'
 if(s.foes.some(f=>f.hp))return null
 switch(s.room){
  case 6:return held(s)===2?'forkV':null
  case 1:return alive.length===4&&alive.every(h=>h.p<24&&h.p%4<2)&&held(s)?7:null
  case 4:return held(s)?7:null
  case 7:return 'win'
 }
 return null
}
export function missionV(s){
 const n=s.foes.filter(f=>f.hp).length,g=guardian(s)
 if(g)return held(s)===3?'Liberte a guardiã':g.hp+' PV · Defesa '+defenseV(s)+' · Selos '+held(s)+'/3'
 if(s.room===6)return 'Botões '+held(s)+'/2 · Inimigos '+n
 if(n)return 'Inimigos restantes · '+n
 if(s.room===1&&!exitV(s))return 'Margem esquerda · '+s.team.filter(h=>h.hp&&h.p<24&&h.p%4<2).length+'/4'
 return s.room===7?'A forja parou':exitV(s)?'Entre na forja':'Alcance a marca ao norte'
}
