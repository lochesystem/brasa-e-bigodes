export const catalogue='Cajado de proteção|Peitoral de casca de noz|Palitos|Tesouro do funileiro|Maça de Tilda|Adagas de arremesso|Elmo de dedal|Eles sabem que estamos aqui|Eles sabem que estamos aqui|Teleporte|Elo de caudas|Elo de caudas|Elo de caudas|Chicote|Invocar gato|Queijo roubado|Lança|Lâmina da tristeza|Lentidão|Adaga cortante|Inseto estridente|Capa mutável|Varinha ardente|Anel da lembrança|Anel da força felina|Descanso|Queijo envenenado|Planos revelados|Martelo de Nez|Tomo místico|Lâmina mística|Queijo mofado|Cajado de Maginos|Cajado da sorte|Elmo da sorte|Arco longo|Arco de Lily|Levitar|Peitoral de couro|Peitoral de couro|Peitoral de couro|Invocar golem de queijo|Cobertura intensa|Cobertura intensa|Sacrifício heroico|Curar todos|Martelo de Nandon|Uva|Uva|Armadura de escamas|Anzol e Linha|Amuleto instável|Arco encantado|Disfarces|Garfo de mesa|Determinação|Resgate desesperado|Adagas|Adagas|Espada de Collin|Escudo de moeda|Granada mecânica|Morde-garras|Reserva de queijo|Reserva de queijo|Erva de gato|Escudo de botão|Elmo de bolota|Elixir do infortúnio|Emboscada'.split('|')
export const refs=[30,22,27,37,24,66]
// IDs 0–5 are stored in pre-expansion saves. All other copies have a distinct ID.
export const kits=[[59,38],[32],[28],[4,39],[57],[36]]
for(let r=0;r<catalogue.length;r++)if(!kits.flat().includes(r)&&!refs.includes(r))refs.push(r)
const defs={}
function add(ids,type,bonus,text,props={}){
 for(const id of ids)defs[id]={type,bonus,text,...props}
}
function weapon(ids,atk,range=1,def=0){
 add(ids,'Arma','+'+atk+' dado'+(atk===1?'':'s')+' de ataque',
 (range>=4?'Use arcos':'Use espadas')+' a até '+range+(range===1?' casa.':' casas.')+(def?' +1 dado de defesa.':''),{weapon:true,atk,range,def})
}
weapon([0],1,1,1)
weapon([2,58],1)
weapon([5],1,4)
weapon([13],1,3)
weapon([16],2,2)
add([54],'Grupo','Catapulta','Coloque em terra. Gaste uma ação para lançar um aliado na mesma casa. Acesse pelo menu Grupo.',{party:'fork'})
weapon([17,46],3)
weapon([19,62],2)
weapon([33],1,4,1)
weapon([35],1,6)
weapon([52],2,5)
function armor(ids,slot,def){
 add(ids,slot,'+'+def+' em defesa','Vale apenas a melhor proteção de cada tipo.',{slot,def})
}
armor([1,49],'Peitoral',2)
armor([40],'Peitoral',1)
armor([6,67],'Elmo',1)
armor([34],'Elmo',2)
armor([60],'Escudo',1)
armor([21],'Capa',1)
function event(ids,title,text,auto){add(ids,'Evento',title,text,{auto})}
event([7,8],'Alerta','Avance a roda dos inimigos em duas fatias.',(s,h)=>s.wheel+=2)
event([15],'Furto','Perca um queijo, se tiver. A roda inimiga ganha uma fatia.',(s,h)=>{h.cheese=Math.max(0,h.cheese-1);s.wheel++})
event([26],'Veneno','Sofra uma ferida envenenada. Use Purificar para curá-la.',(s,h)=>{h.poison=(h.poison||0)+1;const v=s.team.find(u=>u.t===3&&u.hp&&u!==h);if(v)v.cheese++})
event([31],'Queijo estragado','A roda dos inimigos ganha uma fatia.',s=>s.wheel++)
event([69],'Alarme','Acrescente três fatias à roda dos inimigos.',s=>s.wheel+=3)
add([3],'Item','Tesouro','Nez pode trocar esta carta por uma arma ou armadura da pilha de busca.',{tinker:true})
event([63,64],'Provisões','Cada herói em pé recebe um queijo.',s=>s.team.forEach(h=>{if(h.hp)h.cheese++}))
function use(ids,title,text,fn){add(ids,'Uso único',title,text,{use:fn})}
use([9],'Teleporte','Vá até um aliado em outra casa com espaço livre.',({h,party,s})=>{
 const v=party.find(a=>a.p!==h.p&&[...party,...s.foes].filter(u=>u.hp&&u.p===a.p).length<4)
 if(!v)return false
 h.p=v.p
})
use([10,11,12],'Elo de caudas','Ganhe três passos e recupere o movimento deste turno.',({s})=>{s.turn.steps=3;s.turn.moved=false})
use([14],'Garras','Elimine o inimigo mais próximo.',({hit})=>hit(1))
use([18],'Lentidão','Os inimigos andam um passo a menos na próxima ativação desta sala.',({s})=>{if(s.slow||!s.foes.some(v=>v.hp))return false;s.slow=true})
use([20],'Distração','Retire até duas fatias da roda inimiga.',({s})=>{if(!s.wheel)return false;s.wheel=Math.max(0,s.wheel-2)})
use([23],'Memória','Recupere a ação já usada neste turno.',({s})=>{if(!s.turn.acted)return false;s.turn.acted=false})
use([25],'Descanso','Cure até dois ferimentos seus.',({heal,h})=>heal(h,2))
use([29],'Estudo','Ganhe dois queijos e um dado no próximo ataque.',({h})=>{h.cheese+=2;h.extra=(h.extra||0)+1})
use([41],'Guardião','Ganhe três dados na próxima defesa.',({h})=>h.guard=(h.guard||0)+3)
use([42,43],'Cobertura','Todos em pé ganham um dado na próxima defesa.',({party})=>party.forEach(h=>h.guard=(h.guard||0)+1))
use([44],'Sacrifício','Gaste 1 PV para curar os outros heróis em até 2 PV cada. Você precisa ter 2 PV ou mais.',({h,heal,party})=>{
 if(h.hp<2||!party.filter(a=>a!==h).map(a=>heal(a,2)).some(Boolean))return false
 h.hp--
})
use([45],'Cura coletiva','Cure um ferimento de cada herói em pé.',({party,heal})=>party.map(a=>heal(a,1)).some(Boolean))
add([47,48],'Grupo','Isca','Atraia baratas para uma casa vizinha livre ou use o garfo para lançar a uva.',{party:'grape'})
add([50],'Grupo','Travessia','Ligue duas casas, pelo menos uma em terra. Use Grupo para colocar ou recolher o anzol.',{party:'hook'})
use([51],'Pulso arcano','Ganhe dois dados no próximo ataque e dois na próxima defesa.',({h})=>{h.guard=(h.guard||0)+2;h.extra=(h.extra||0)+2})
add([53],'Grupo','Disfarces','Ao revelar um encontro, ignore os ratos guerreiros comuns. Não vale contra reforços.',{party:'disguise'})
use([55],'Determinação','Ganhe três dados no próximo ataque.',({h})=>h.extra=(h.extra||0)+3)
use([56],'Resgate','Traga um aliado capturado à sua casa com 1 PV. Exige espaço livre.',({s,h,party})=>{
 const a=s.team.find(u=>!u.hp)
 if(!a||[...party,...s.foes].filter(u=>u.hp&&u.p===h.p).length>=4)return false
 a.hp=1;a.p=h.p
})
use([61],'Explosão','Elimine até dois inimigos a até duas casas.',({hit})=>hit(2,2))
use([65],'Isca','Remova uma fatia da roda e ganhe um queijo.',({s,h})=>{s.wheel=Math.max(0,s.wheel-1);h.cheese++})
use([68],'Infortúnio','Elimine até dois inimigos. Custa dois queijos.',({h,hit})=>{if(h.cheese<2||!hit(2))return false;h.cheese-=2})
export const cards=refs.map((ref,i)=>({ref,name:catalogue[ref],...(i<6?[{weapon:true},{weapon:true},{},{},{slot:'Anel'},{slot:'Escudo',def:1}][i]:defs[ref])}))
export const isWeapon=i=>!!cards[i]?.weapon
export const isWorn=(h,i)=>h.weapon===i||!!cards[i].slot&&!h.items.some(j=>cards[j].slot===cards[i].slot&&
 ((cards[j].def||0)>(cards[i].def||0)||cards[j].def===cards[i].def&&j>i))

