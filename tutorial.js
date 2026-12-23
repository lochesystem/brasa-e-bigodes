import * as C from './campaign.js?v=40'
import {roster,maps,walkPaths,routes,combatPool,equipment,drawCard,downstream} from './chapter.js?v=39'
import {cards,catalogue} from './search.js?v=39'
import {toss} from './roll.js?v=69'
import {faces} from './faces.js'

const lessons=[
 ['Primeiros passos',0,30],['Corpo a corpo',0,19],['Defesa',0,19],
 ['Ataque à distância',1,12],['Busca comum',3,18],['Busca especial',2,22],
 ['A passagem',0,19],['A correnteza',2,28,1],['A ratoeira',3,10,4]
]
const $=id=>document.getElementById(id)
const key='brasa-tutorial-1'
export function tutorial({screen,pic,scene,stepPiece,draw,modal,showItem,wait,mount,quit}){
 let done=new Set(),last=0,lesson,request,hero,state,locked=false
 try{
  const data=JSON.parse(localStorage.getItem(key))
  done=new Set(data.done.filter(i=>lessons[i]))
  last=lessons[data.last]?data.last:0
 }catch{}
 function save(){try{localStorage.setItem(key,JSON.stringify({done:[...done],last}))}catch{}}
 function leave(){
  document.removeEventListener('keydown',back,true)
  document.body.classList.remove('practice')
  $('guide')?.remove()
  quit()
 }
 function back(e){
  if(e.key!=='Escape'||$('popup').open||!$('tray').hidden)return
  e.preventDefault();e.stopImmediatePropagation()
  if(!locked)index()
 }
 document.addEventListener('keydown',back,true)
 function index(){
  request=null
  const all=done.size===lessons.length
  const actions={schoolExit:leave,schoolGo:()=>start(all?0:last)}
  const rows=lessons.map(([title,t],i)=>{
   actions['lesson'+i]=()=>start(i)
   return '<button id="lesson'+i+'" class="'+(done.has(i)?'passed':i===last?'current':'')+'">'+pic(t)+'<span><small>0'+(i+1)+'　·　'+roster[t][0]+'</small>'+title+'</span><b>'+(done.has(i)?'✓':'›')+'</b></button>'
  }).join('')
  screen('school','<section><button id="schoolExit">‹ Início</button><small>'+done.size+' / '+lessons.length+'</small><h2>'+(all?'Treino completo':'Escola de heróis')+'</h2><p>Dados preparados para aprender jogando. Sua campanha fica intacta.</p><div>'+rows+'</div><button class="primary" id="schoolGo">'+(all?'Recomeçar':done.size||last?'Retomar · '+lessons[last][0]:'Começar com Collin')+' →</button></section>',actions,leave)
 }
 function paint(){
  for(const b of document.querySelectorAll('#board .spot,#dock button')){
   for(const k of ['onclick','onpointerenter','onpointerdown','onpointerup','onfocus','onblur','onpointerleave'])b[k]=null
   b.classList.remove('available','target','on','ready')
   b.disabled=true
  }
  if(!request)return
  const {target,resolve}=request
  const b=typeof target==='number'?document.querySelector('#board [data-p="'+target+'"]'):$(target)
  b.disabled=false;b.classList.add('guided')
  if(b.closest('#board,#dock'))b.insertAdjacentHTML('beforeend','<i class="lessonArrow" aria-hidden="true"></i>')
  if(b.dataset.p!=null)b.setAttribute('aria-label','Alvo do treino · '+b.getAttribute('aria-label'))
  b.onclick=()=>{
   if(locked||request?.resolve!==resolve)return
   request=null;lock(true);b.classList.remove('guided');b.disabled=true
   resolve()
  }
 }
 function lock(value){
  locked=value
  $('guide').querySelectorAll('button').forEach(b=>b.disabled=value)
 }
 function ask(text,target,action=''){
  $('instruction').innerHTML=text
  $('practiceActions').innerHTML=action?'<button id="doLesson">'+action+' →</button>':''
  lock(false)
  return new Promise(resolve=>{request={resolve,target};draw()})
 }
 async function walk(dest){
  const path=walkPaths(state,hero.p)[dest]
  for(const p of path){
   stepPiece(hero,p);draw(path.length>1?'Run':'Walk')
   await wait(scene?.pace?.(path.length)??230)
  }
  state.turn.moved=true
 }
 function finish(text){
  done.add(lesson)
  const next=lesson+1
  last=next<lessons.length?next:Math.max(0,lessons.findIndex((_,i)=>!done.has(i)))
  save();draw()
  $('guide').classList.add('success')
  $('instruction').innerHTML=text
  $('practiceActions').innerHTML='<button id="retry">Repetir</button><button id="nextLesson">'+(next<lessons.length?'Próxima lição →':'Ver progresso →')+'</button>'
  $('retry').onclick=()=>start(lesson)
  $('nextLesson').onclick=()=>next<lessons.length?start(next):index()
  lock(false)
 }
 async function fight(defending){
  const f=state.foes[0],name=roster[hero.t][0]
  const {attack,defense,bow}=combatPool(state,hero,defending,f)
  const symbol=bow?'bow':'sword'
  // Fixed examples use only starting equipment and unmodified dice.
  const a=Array(attack).fill(bow?5:2),d=Array(defense).fill(2)
  a[0]=bow?3:5
  if(defending)d[0]=5
  const hits=a.filter(n=>faces[n][symbol]).length,blocks=d.filter(n=>faces[n].shield).length
  const damage=Math.max(0,hits-blocks)
  const custom={battle:true,prompt:defending?'Um escudo anula um acerto.':bow?'Conte os arcos.':'Conte as espadas.',
   caption:defending?'ATAQUE INIMIGO':bow?'ATAQUE · ARCO':'ATAQUE · ESPADA',def:defending?'SUA DEFESA':'DEFESA INIMIGA',
   ember:{good:n=>faces[n][symbol]},azure:{good:n=>faces[n].shield},hits,blocks}
  await toss({title:defending?'Rato guerreiro × Collin':name+' × Barata',label:defending?'Sua defesa':'Seu ataque',first:true,enemy:defending,a,d,custom,
   roll:()=>({a,d,result:damage?'Barata −1 PV':'Sem dano',custom})})
  const [src,dst]=defending?[f,hero]:[hero,f]
  await scene?.strike?.(src,dst,bow,damage)
  dst.hp-=damage
 }
 async function find(special){
  await ask(special?'O elmo liberou <b>Especial</b>. Toque no botão e procure uma estrela no dado.':'Toque em <b>Buscar</b>. Uma estrela permite comprar uma carta. Se falhar, tente de novo em outro turno.','search')
  await toss({title:roster[hero.t][0],label:'Busca',first:true,a:[3],result:'Carta encontrada',custom:{caption:'ENCONTRE UMA ESTRELA',jade:{good:n=>faces[n].star}}})
  let chosen
  if(special){
   const ref=C.specials(state,hero)[0]
   await ask('Com a estrela, você pode comprar do monte ou escolher a recompensa da sala. Pegue o tesouro.','doLesson',catalogue[ref])
   chosen=C.prize(state,hero,ref)
  }else state.deck=[5,...state.deck.filter(i=>i!==5)]
  const id=drawCard(state,hero,chosen)
  delete state.permit
  hero.searched=true
  await new Promise(resolve=>showItem(id,null,true,null,()=>{$('popup').close();resolve()}))
  finish(special?'Nez pode trocar o tesouro por uma arma ou armadura. A recompensa especial só sai uma vez.':'Tilda guardou <b>'+cards[id].name+'</b>. Cada herói pode ter uma busca bem-sucedida por sala.')
 }
 async function start(i){
  lesson=last=i;save();request=null
  const [title,t,p,room=0]=lessons[i]
  state=C.beginBook([0,1,2,3],1)
  state.team=state.team.filter(u=>u.t===t)
  if(room)C.visit(state,room)
  hero=state.team[0];hero.p=p;hero.skills=[]
  const f=i===2?{kind:'r',p:20,hp:1}:{kind:'b',p:i===3?15:20,hp:1}
  state.foes=i>=1&&i<=3?[f]:[]
  state.order=state.sequence=[t,...(state.foes.length?['foes']:[])]
  function turn(){
   state.intro=false;state.encounter.pending=false
   state.turn={steps:3,moved:false,acted:false}
  }
  turn()
  document.body.classList.add('practice')
  $('guide')?.remove()
  document.body.insertAdjacentHTML('beforeend','<section id="guide"><div class="lessonHead">'+pic(t)+'<div><small>'+roster[t][0]+'　·　LIÇÃO '+(i+1)+' DE '+lessons.length+'</small><strong>'+title+'</strong></div><button id="syllabus">Lições</button><button id="exitSchool" aria-label="Sair do treino">×</button></div><div class="ruler">'+lessons.map((_,j)=>'<i class="'+(j===i?'here':done.has(j)?'passed':'')+'"></i>').join('')+'</div><div id="instruction" aria-live="polite"></div><div id="practiceActions"></div></section>')
  $('syllabus').onclick=index;$('exitSchool').onclick=leave
  mount(state)
  switch(i){
   case 0:{
    await ask('Cada sala do tabuleiro é dividida em casas. No início do turno, some a <b>Agilidade</b> ao número do dado.','doLesson','Rolar movimento')
    const agility=roster[t][5],n=1
    state.turn.steps=agility+faces[n].steps
    await toss({title:'Collin',label:'Movimento',move:true,a:[n],result:state.turn.steps+' passos',custom:{caption:'AGILIDADE '+agility+' + DADO'}})
    await ask('<b>2 + 1 = 3 passos.</b> Toque na casa iluminada. Collin vai percorrer três casas conectadas.',13)
    await walk(13)
    finish('Você pode andar menos que o total. O movimento ainda deixa uma ação livre para atacar ou buscar.')
    break
   }
   case 1:case 3:{
    const range=equipment(hero).range
    await ask(i===1?'A barata está ao lado. Toque em <b>Atacar</b>. A espada alcança a própria casa e as vizinhas conectadas.':'Maginos alcança até <b>'+range+' casas</b> com o cajado. Toque em <b>Atacar</b> sem se aproximar.','attack')
    await ask((i===1?'Toque na barata ao lado. Cada <b>espada</b> vale um acerto.':'Toque na barata a '+routes(state,p)[f.p].length+' casas. Agora conte os <b>arcos</b>, mesmo usando um cajado.'),f.p)
    await fight(false)
    finish(i===1?'Uma espada e nenhum bloqueio. A barata perdeu seu único ponto de vida.':'Um arco acertou a barata. As espadas não contam neste ataque à distância.')
    break
   }
   case 2:
    await ask('O rato guerreiro é o próximo a agir. Toque em <b>Encerrar</b> para passar o turno. A defesa começa quando ele atacar.','end')
    await fight(true)
    finish('O rato acertou uma vez e Collin rolou um escudo. Cada escudo anula um acerto. Collin manteve todos os pontos de vida.')
    break
   case 4:return find(false)
   case 5:
    await ask('Alguns desenhos escondem uma busca especial. Toque no <b>elmo</b> para levar Nez até ele.',27)
    await walk(27);return find(true)
   case 6:
    await ask('Com a sala livre de inimigos, leve Collin até a <b>passagem</b> marcada. Guarde uma ação para explorar.',13)
    await walk(13)
    await ask('Chegar à saída não encerra a sala. Toque em <b>Explorar</b> para ver suas opções.','end')
    await new Promise(resolve=>{
     const dest=C.choices(state,hero)[0]
     function choose(){modal('O que fazer agora?','<p>Você pode ficar para investigar ou seguir para a próxima sala.</p>',[['Ir para '+maps[dest].name,()=>{C.visit(state,dest);turn();resolve()}],['Continuar nesta sala',stay]],maps[0].name)}
     async function stay(){await ask('Collin ficou na sala. Quando estiver pronto, toque em <b>Explorar</b> e escolha o Esgoto.','end');choose()}
     choose()
    })
    finish('Você chegou ao Esgoto. Cada sala pode ter requisitos próprios para liberar a próxima passagem.')
    break
   case 7:
    await ask('Toque na <b>água</b> sob Nez. No Esgoto, essas casas permitem procurar Anzol e Linha.',p)
    await ask('Veja a direção da espuma. Toque em <b>Encerrar</b> para ver a correnteza empurrar Nez no fim do turno.','end')
    stepPiece(hero,downstream(state,p));draw('Walk');await wait(500)
    finish('Nez foi arrastado uma casa. Saia da água antes de chegar ao fim do canal para evitar a captura.')
    break
   case 8:
    await ask('Nem todo piso especial guarda tesouro. Leve Tilda até a <b>ratoeira</b> marcada para praticar a fuga.',state.traps[0])
    await walk(state.traps[0])
    await toss({title:'Tilda',label:'Ratoeira',a:[2,3],first:true,result:'Escapou',custom:{caption:'UMA ESTRELA PARA ESCAPAR',jade:{good:n=>faces[n].star}}})
    finish('Uma estrela salvou Tilda. Se falhasse, ela cairia, sofreria um ferimento e ganharia um queijo.')
  }
 }
 return {index,paint}
}
