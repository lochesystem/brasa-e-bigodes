import {roster} from './chapter.js?v=56'

// As mesmas pinturas e posições da seleção de heróis da campanha.
export function heroCard(t,owner,mine,locked,onPick){
 const [name,role]=roster[t]
 const card=document.createElement('button')
 card.type='button'
 card.className='pick p'+t+(mine?' chosen':'')
 card.style.setProperty('--pos',(t%3)*50+'% '+Math.floor(t/3)*100+'%')
 card.setAttribute('aria-pressed',mine)
 card.setAttribute('aria-label',name+' · '+owner)
 card.disabled=locked
 card.innerHTML='<span class="painting" aria-hidden="true"></span><span class="badge" aria-hidden="true"></span><b></b><em></em><span class="owner73"></span>'
 card.querySelector('.badge').textContent=mine?'✓':locked?'':'＋'
 card.querySelector('b').textContent=name
 card.querySelector('em').textContent=role.split(' •')[0]
 card.querySelector('.owner73').textContent=owner
 card.onclick=onPick
 return card
}
export function showHall(dialog,title,host,content){
 dialog.className='wide'
 dialog.setAttribute('aria-label','Sala cooperativa')
 dialog.innerHTML='<div id="coop65"><div class="top73"><button id="'+(host?'back65':'leave69')+'">'+(host?'‹ Voltar':'‹ Sair da sala')+'</button><span>'+(host?'Anfitrião':'Convidado')+'</span><span id="count73"></span></div><h2></h2><div class="hint73">Escolha seus heróis</div><div id="seats65"></div>'+content+'</div>'
 dialog.querySelector('h2').textContent=title
 if(!dialog.open)dialog.showModal()
}
export function seats(count,size){
 const counter=document.getElementById('count73')
 counter.textContent=count+' / 5'
 counter.setAttribute('aria-label',count+' de 5 participantes')
 const grid=document.getElementById('seats65')
 grid.dataset.count=size
 grid.style.setProperty('--cards',size)
 grid.replaceChildren()
 return grid
}
