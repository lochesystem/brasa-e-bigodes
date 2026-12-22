// Card identifiers are stable across saves. A card has only one owner per campaign.
export const skills={
 order:['Dar ordens','0',1,'Movimento','Em vez de andar, permita que outro herói da sala faça uma ação.'],
 lead:['Líder de batalha','0',2,'Fim do turno','Troque de lugar na iniciativa com um aliado anterior. Ele joga novamente agora.'],
 inspire:['Inspirar','0',2,'Início do turno','Até o fim da rodada, cada herói pode pagar 1 queijo por uma ação extra após agir.'],
 squeak:['Grito de batalha','02',1,'Livre','Some um dado aos seus ataques corpo a corpo neste turno.'],
 protect:['Proteger','02',1,'Início do turno','Até seu próximo turno, o escudo com estrela bloqueia dois golpes para todos na sua casa.'],
 resolve:['Determinação','02',2,'Reação','Antes da defesa, você pode lançar dois dados extras.'],
 slash:['Golpe de retorno','02',1,'Reação','Ao derrotar um inimigo com uma lâmina corpo a corpo, ataque de novo.'],
 feint:['Finta','02',2,'Reação','Com duas armas disponíveis, ataque um inimigo que entrar na sua casa.'],
 trap:['Preparar armadilha','2',2,'Ação','Escolha um tipo de inimigo. Na próxima ativação, cada um que tirar estrela perde a vez. Não afeta Brodie.'],
 thunder:['Golpe trovejante','23',0,'Ataque','Com martelo ou maça, ataque todos os inimigos na sua casa. Pague 1 queijo por alvo.'],
 bolt:['Raio místico','1',1,'Ataque','Ataque um inimigo da sala à distância usando seu Saber.'],
 chain:['Relâmpago em cadeia','1',3,'Ataque','Escolha até seu Saber em inimigos. Uma rolagem de três dados de arco, com defesas separadas.'],
 blast:['Explosão mística','1',2,'Ataque','Ataque todos na casa escolhida, inclusive aliados. Dois dados de arco. Arco com estrela vale dois.'],
 cloak:['Invisibilidade','1',1,'Fim do turno','Inimigos ignoram você até o começo do seu próximo turno.'],
 meeps:['Meeps','1',1,'Livre','Marque um inimigo. Ele perde um dado de defesa contra o grupo até seu próximo turno.'],
 heal:['Cura maior','3',2,'Ação','Recupere até 2 PV de um herói ou 1 PV de dois. Na mesma casa ou em casas vizinhas.'],
 cure:['Purificar','3',0,'Ação','Remova até três condições de heróis na sua casa. Pague 1 queijo por condição.'],
 fortify:['Fortalecer','3',2,'Livre','Todos os heróis da sala recebem um dado de defesa até seu próximo turno.'],
 aid:['Primeiros socorros','012345',2,'Livre','Recupere 1 PV seu ou de um aliado na sua casa. Tilda paga apenas 1 queijo.'],
 dodge:['Esquiva','4',1,'Reação','Após o movimento de uma figura, mova até duas casas.'],
 rush:['Surto de energia','4',2,'Após agir','Faça uma ação adicional neste turno.'],
 find:['Garimpar','4',2,'Reação','Após uma busca bem-sucedida, escolha uma das três primeiras cartas. As outras voltam ao monte.'],
 knife:['Ataque de adagas','4',2,'Ataque','Faça um ataque por adaga disponível, escolhendo o alvo de cada golpe.'],
 eye:['Olhar atento','45',1,'Busca','Faça uma busca agora. Qualquer resultado sem queijo é um sucesso.'],
 accurate:['Flecha precisa','5',2,'Ataque','O alvo do seu disparo perde dois dados de defesa.'],
 aim:['Disparo mirado','5',1,'Ataque','Atire com um dado de ataque adicional.'],
 power:['Disparo potente','5',3,'Ataque','Dobre os dados de ataque do seu disparo.'],
 preempt:['Tiro preventivo','5',1,'Reação','Quando surgirem inimigos, dispare contra um dos recém-chegados.']
}
export const all=s=>s.team.concat(s.away?.team||[])
export const knows=(h,k)=>!!h?.skills?.includes(k)
export const cost=(h,k)=>k==='aid'&&h.t===3?1:skills[k][2]
export const usable=(h,k)=>knows(h,k)&&h.hp>0&&!h.usedSkill&&h.cheese>=cost(h,k)
export function available(s,h){
 const taken=new Set([...all(s).flatMap(v=>v.skills||[]),...Object.values(s.legacy||{}).flatMap(v=>v.skills||[])])
 return Object.keys(skills).filter(k=>skills[k][1].includes(h.t)&&!taken.has(k)&&(k!=='meeps'||s.meepsUnlocked))
}
export function learn(s,h,k){
 const initial=!h.skills?.length
 if(!available(s,h).includes(k))return false
 if(!initial){
  if(s.order[0]!==h.t||!s.turn||s.turn.leveled||s.turn.command||h.cheese<6||!h.hp)return false
  h.cheese-=6;s.turn.leveled=true;delete s.turn.back
 }
 ;(h.skills??=[]).push(k)
 return true
}
export function spend(h,k,n=cost(h,k)){
 if(!usable(h,k)||n<1||h.cheese<n)return false
 h.cheese-=n;h.usedSkill=k
 return true
}
export function inherit(s,prev){
 if(prev?.over!=='win'||prev.chapter!==s.chapter-1)return
 s.legacy={...prev.legacy}
 for(const v of all(prev))s.legacy[v.t]={skills:[...v.skills||[]],items:[...v.items]}
 s.meepsUnlocked=!!(prev.meepsUnlocked||prev.chapter===3&&prev.meeps)
 s.maggie=!!prev.maggie
 for(const h of all(s)){
  const prior=s.legacy[h.t]
  if(!prior)continue
  h.skills=prior.skills.slice()
  h.carry=prior.items.filter(id=>s.deck.includes(id))
 }
}
export function keep(s,h,id){
 if(id!=null){
  if(!h.carry?.includes(id)||!s.deck.includes(id))return false
  h.items.push(id);s.deck.splice(s.deck.indexOf(id),1)
 }
 delete h.carry
 return true
}
export function expire(s,h){
 delete h.invisible;delete h.fortify;delete h.protect
 if(h.t===1)for(const f of s.foes)delete f.meeps
}
export function effects(s,h,f){
 return {extra:s.team.some(v=>v.hp&&v.fortify)?1:0,double:s.team.some(v=>v.hp&&v.protect&&v.p===h.p),marked:f?.meeps?1:0}
}
