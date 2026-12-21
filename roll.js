import {cue,hush,mix} from './sound.js?v=5'
const tray=document.createElement('div')
tray.id='tray';tray.hidden=true;tray.setAttribute('role','dialog');tray.setAttribute('aria-label','Rolagem de dados')
document.body.append(tray)
const faces=['','rotateY(90deg)','rotateX(90deg)','rotateX(-90deg)','rotateY(-90deg)','rotateY(180deg)']
function cube(n,kind,threshold,d3,symbols){
 let values=d3?[n,n%3+1,(n+1)%3+1,(n+1)%3+1,n%3+1,n]:[n,...[1,2,3].filter(i=>i!==Math.min(n,7-n)),...[3,2,1].filter(i=>i!==Math.min(n,7-n)).map(i=>7-i),7-n]
 return '<div class="rollSlot '+kind+((symbols?symbols.good(n):n>=threshold)?' success':'')+'"><div class="tumble">'+values.map((v,i)=>'<div class="facet" style="transform:'+faces[i]+' translateZ(calc(var(--size)*.499))"><span>'+(symbols?symbols.face(v):v)+'</span></div>').join('')+'</div></div>'
}
const pose=(dx,dy,rx,ry,rz,scale=1)=>'translate3d('+dx+'%,'+dy+'%,0) rotateZ('+rz+'deg) rotateX('+rx+'deg) rotateY('+ry+'deg) scale('+scale+')'
export function toss({title,label,a,d=[],result,first=false,move=false,enemy=false,custom}){
 return new Promise(resolve=>{
 const battle=custom?custom.battle:!move&&label!=='Busca',many=a.length+d.length>1
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 const short=mix.fast
 const duration=reduced?110:short?510:move?1250:1450
 const resizeDice=()=>{
 const size=many?Math.min(75,Math.floor(innerWidth/(Math.max(a.length,d.length)*1.55+1.5)),Math.floor(innerHeight*.146)):Math.min(128,innerHeight*.25,innerWidth*.28)
 tray.style.setProperty('--size',size+'px')
 }
 resizeDice();window.addEventListener('resize',resizeDice)
 tray.className=(many?'many ':'')+(first?'waiting':'')
 const group=(list,cls,caption,threshold)=>'<div class="throwSet"><div class="rollLabel">'+(custom?(cls==='azure'?custom.def:custom.caption):caption)+'</div><div class="diceRow">'+list.map(n=>cube(n,cls,threshold,move,custom?.[cls])).join('')+'</div></div>'
 tray.innerHTML='<div class="throwInner"><small>◆　'+label.toUpperCase()+'　◆</small><h2>'+title+'</h2>'+
 group(a,battle?'ember':'jade',battle?'ATAQUE　·　4+':move?'2 PASSOS + DADO (1 A 3)':'BÔNUS COM 5 OU 6',battle?4:move?1:5)+
 (d.length?group(d,'azure','DEFESA　·　5+',5):'')+
 '<div class="verdict" aria-live="polite"></div><button class="rollButton">'+(first?'Rolar dado':'Pular')+'</button></div>'
 tray.hidden=false
 const cubes=[...tray.querySelectorAll('.tumble')],btn=tray.querySelector('button'),verdict=tray.querySelector('.verdict')
 let phase='wait',timeouts=[],anims=[],landedAt=0
 const later=(fn,ms)=>timeouts.push(setTimeout(fn,ms))
 function clear(){timeouts.forEach(clearTimeout);timeouts=[]}
 function done(){
  clear();window.removeEventListener('resize',resizeDice);tray.hidden=true;tray.innerHTML='';hush(false);tray.onclick=null;document.removeEventListener('keydown',key);resolve()
 }
 function land(){
  clear();phase='land';anims.forEach(a=>a.finish());tray.classList.add('settled')
  verdict.textContent=result;btn.textContent='Continuar';cue('clack',.52);cue('reveal')
  landedAt=performance.now()
  hush(false)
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
 function key(e){if(e.target.id!=='enableAudio'&&['Enter',' ','Escape'].includes(e.key)){e.preventDefault();if(!e.repeat)advance()}}
 tray.onclick=advance;document.addEventListener('keydown',key)
 if(first)btn.focus({preventScroll:true});else spin()
 })
}
