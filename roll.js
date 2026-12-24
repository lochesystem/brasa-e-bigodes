import {printFace,describe} from './faces.js'
import {cue,hush,mix} from './sound.js?v=82'
const tray=document.createElement('div')
tray.id='tray';tray.hidden=true;tray.setAttribute('role','dialog');tray.setAttribute('aria-label','Rolagem de dados')
document.body.append(tray)
const faces=['','rotateY(90deg)','rotateX(90deg)','rotateX(-90deg)','rotateY(-90deg)','rotateY(180deg)']
// Front, right, bottom, top, left, back. Rotate the same set for each result.
const orientations=[null,[1,2,3,4,5,6],[2,6,3,4,1,5],[3,2,6,1,5,4],
 [4,2,1,6,5,3],[5,1,3,4,6,2],[6,5,3,4,2,1]]
export function cube(n,kind,symbols){
 const success=!symbols||symbols.good(n)
 const sides=orientations[n].map((v,i)=>{
  const rotation=faces[i]+' translateZ(calc(var(--size)*.499))'
  return '<div class="facet" aria-hidden="'+(i!==0)+'" style="transform:'+rotation+'"><span>'+printFace(v)+'</span><div class="previewDice" aria-hidden="true">'+printFace(orientations[4][i])+'</div></div>'
 })
 return '<div data-face="'+n+'" class="rollSlot '+kind+(success?' success':'')+'"><div class="tumble">'+sides.join('')+'</div></div>'
}
const pose=(dx,dy,rx,ry,rz,scale=1)=>'translate3d('+dx+'%,'+dy+'%,0) rotateZ('+rz+'deg) rotateX('+rx+'deg) rotateY('+ry+'deg) scale('+scale+')'
export function toss({title,label,a,d=[],result,first=false,move=false,enemy=false,custom,roll,cancellable=false}){
 return new Promise(resolve=>{
 const battle=custom?custom.battle:!move&&label!=='Busca',many=a.length+d.length>1
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 const short=mix.fast||enemy&&mix.brief
 const duration=reduced?110:short?510:move?1250:1450
 const resizeDice=()=>{
 const size=many?Math.min(75,Math.floor(innerWidth/(Math.max(a.length,d.length)*1.55+1.5)),Math.floor(innerHeight*.146)):Math.min(128,innerHeight*.25,innerWidth*.28)
 tray.style.setProperty('--size',size+'px')
 }
 resizeDice();window.addEventListener('resize',resizeDice)
 tray.className=(many?'many ':'')+(roll?'duel '+(enemy?'defending ':'striking '):'')+(first?'waiting':'')
 const group=(list,cls,caption)=>'<div class="throwSet"><div class="rollLabel">'+(custom?(cls==='azure'?custom.def:custom.caption):caption)+'</div><div class="diceRow">'+list.map(n=>cube(n,cls,custom?.[cls])).join('')+'</div></div>'
 tray.innerHTML='<div class="throwInner"><small>◆　'+label.toUpperCase()+'　◆</small><h2>'+title+'</h2>'+
 (roll?'<div class="duelInfo">'+custom.prompt+'</div>':'')+
 group(a,battle?'ember':'jade',battle?'Ataque':move?'Movimento':'Busca')+
 (d.length?group(d,'azure','Defesa'):'')+
 '<div class="verdict" aria-live="polite"></div><button class="rollButton">'+(roll?'Jogar os dados':first?'Rolar dado':'Pular')+'</button></div>'
 tray.hidden=false;document.querySelectorAll('body>header,body>main,body>footer').forEach(el=>el.inert=true)
 const cubes=[...tray.querySelectorAll('.tumble')],btn=tray.querySelector('button'),verdict=tray.querySelector('.verdict')
 const cancel=cancellable&&first&&roll&&!enemy?document.createElement('button'):null
 if(cancel){
  cancel.type='button';cancel.className='cancelAttack';cancel.textContent='Cancelar ataque'
  btn.after(cancel)
 }
 let phase='wait',timeouts=[],anims=[],landedAt=0
 const later=(fn,ms)=>timeouts.push(setTimeout(fn,ms))
 function clear(){timeouts.forEach(clearTimeout);timeouts=[]}
 function done(cancelled=false){
  clear();document.querySelectorAll('body>header,body>main,body>footer').forEach(el=>el.inert=false);window.removeEventListener('resize',resizeDice);tray.hidden=true;tray.innerHTML='';hush(false);tray.onclick=null;document.removeEventListener('keydown',key);resolve(cancelled?'cancelled':undefined)
 }
 function land(){
  clear();phase='land';anims.forEach(a=>a.finish());tray.classList.add('settled')
  verdict.textContent=result;btn.textContent='Continuar';cue('clack',.52);cue('reveal')
  landedAt=performance.now()
  hush(false)
  if(!battle){
   const note=document.createElement('div')
   note.className='rollBreakdown'
   note.textContent=describe(a[0])
   verdict.before(note)
  }
  if(battle){
   const hits=custom?.hits??a.filter(n=>n>=4).length,blocks=custom?.blocks??d.filter(n=>n>=5).length
   const detail=document.createElement('div')
   detail.className='rollBreakdown'
   detail.textContent=hits+(hits===1?' acerto':' acertos')+' · '+blocks+(blocks===1?' bloqueio':' bloqueios')
   if(custom?.cheese)detail.textContent+=' · '+custom.cheese+(custom.cheese===1?' queijo':' queijos')
   verdict.before(detail)
  }
 }
 function spin(){
  cancel?.remove()
  if(roll){
   const outcome=roll()
   result=outcome.result
   Object.assign(custom,outcome.custom)
   const values=outcome.a.concat(outcome.d)
   cubes.forEach((c,i)=>{
    const cls=i<a.length?'ember':'azure',slot=c.parentElement
    slot.outerHTML=cube(values[i],cls,custom[cls])
   })
   cubes.splice(0,cubes.length,...tray.querySelectorAll('.tumble'))
   if(enemy)cubes.splice(0,a.length)
  }
  phase='roll';tray.classList.remove('waiting');btn.textContent='Pular';hush(true);cue('roll')
  cubes.forEach((c,i)=>{
   let sign=i%2?-1:1,offset=Math.random()*40+15
   const motion=[
    [0,pose(-sign*offset,-84,564,sign*628,sign*184,.73)],
    [.32,pose(-sign*17,3,301,sign*365,sign*105,.97)],
    [.49,pose(-sign*11,-32,211,sign*239,sign*79,1.04)],
    [.66,pose(-sign*4,3,95,sign*114,sign*32)],
    [.77,pose(sign*3,-9,38,sign*58,sign*15)],
    [.88,pose(0,0,-10,sign*-6,-sign*5)],
    [.94,pose(0,-1,4,sign*3,sign*2)],
    [1,pose(0,0,0,0,0)]
   ]
   if(!reduced&&c.animate)anims.push(c.animate(motion.map(([offset,transform])=>({offset,transform})),{duration:duration*.91,delay:duration*.085*(i%4)/3,fill:'forwards'}))
  })
  if(!reduced)for(let [when,v] of [[.31,1],[.64,.78],[.84,.5]]){later(()=>cue('clack',v),when*duration);if(many)later(()=>cue('clack',v*.55),when*duration+33)}
  later(land,duration)
 }
 function advance(){if(phase==='wait')spin();else if(phase==='roll')land();else if(performance.now()-landedAt>280)done()}
 function key(e){
  if(e.target.id==='enableAudio'||!['Enter',' ','Escape'].includes(e.key))return
  e.preventDefault()
  if(e.repeat)return
  if(phase==='wait'&&cancel&&(e.key==='Escape'||e.target===cancel))return done(true)
  if(!(phase==='wait'&&roll&&e.key==='Escape'))advance()
 }
 tray.onclick=e=>{if(phase==='wait'&&cancel?.contains(e.target))return done(true);if(phase!=='wait'||!roll||btn.contains(e.target))advance()};document.addEventListener('keydown',key)
 btn.focus({preventScroll:true});if(!first)spin()
 })
}

