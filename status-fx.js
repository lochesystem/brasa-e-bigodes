// One screen-facing layer per affected piece. CSS animation keeps running
// even when the 3D board has stopped redrawing to conserve battery.
const star='<svg viewBox="0 0 24 24"><path d="M12 1 15 8 23 9 17 15 19 23 12 19 5 23 7 15 1 9 9 8Z" fill="#ffda43" stroke="#fff8b7" stroke-linejoin="round" stroke-width="1.7"/></svg>'
function spun(){
 const spokes=[],silk=[]
 const point=(i,r)=>[50+Math.cos(i*Math.PI/4)*r,53+Math.sin(i*Math.PI/4)*r*.83]
 for(let i=0;i<8;i++){
  spokes.push('M50 53L'+point(i,i%2?61:48))
  for(let r of [16,31,46])silk.push('M'+point(i,r)+'Q'+point(i+.5,r*.69)+' '+point(i+1,r))
 }
 return '<svg class="silk41" viewBox="0 0 100 100" fill="none" stroke="#e7faff" stroke-linecap="round"><path stroke-width="3.5" d="'+spokes.join('')+'"/><path stroke-width="2.9" d="'+silk.join('')+'"/></svg>'
}
const art={
 stun:'<span class="stars41">'+star.repeat(3)+'</span>',
 web:spun(),
 poison:'<span class="mist41">'+'<span></span>'.repeat(6)+'</span>',
 down:'<svg class="fall41" viewBox="0 0 40 24" fill="none" stroke-linecap="round"><path d="M3 20H37M12 4L20 12 28 4" stroke="#ff7539" stroke-width="7"/><path d="M3 20H37M12 4L20 12 28 4" stroke="#fff1c2" stroke-width="3"/></svg>'
}
export function effectFor(unit,parent,old){
 const key=Object.keys(art).filter(k=>unit[k]).join(' ')
 if(!key){old?.remove();return}
 if(old?.dataset.fx===key)return old
 old?.remove()
 const el=document.createElement('span')
 el.setAttribute('aria-hidden','true')
 el.className='condition41'
 el.dataset.fx=key
 el.innerHTML=key.split(' ').map(k=>art[k]).join('')
 parent.append(el)
 return el
}
