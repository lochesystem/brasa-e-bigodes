// Project the dive onto the same live tile that handles movement and attacks.
const bird=`<svg viewBox="-165 -110 330 220" aria-hidden="true" style="width:100%;height:100%;overflow:visible">
<defs>
 <linearGradient id="flight14" x2="0" y2="1"><stop stop-color="#475775"/><stop offset=".4" stop-color="#202639"/><stop offset="1" stop-color="#080911"/></linearGradient>
 <linearGradient id="beak14" x2=".7" y2=".3"><stop stop-color="#bac0c9"/><stop offset=".44" stop-color="#515564"/><stop offset="1" stop-color="#141323"/></linearGradient>
 <radialGradient id="head14" cx=".3" cy=".2" r=".8"><stop stop-color="#525d79"/><stop offset=".48" stop-color="#242840"/><stop offset="1" stop-color="#090813"/></radialGradient>
</defs>
<path d="M-11-25L-31-75L-17-78L-12-71L-14-81L-2-84L0-76L3-84L18-82L15-71L21-79L31-74L11-23Z" fill="url(#flight14)" stroke="#14121c"/>
${[-1,1].map(sign=>`<g transform="scale(${sign} 1)"><g class="shoulder">
 <g class="primaries" transform="translate(59 -19)">
 ${Array.from({length:9},(_,i)=>`<path transform="translate(${-i*5} ${i*2}) rotate(${-32+6*i}) scale(${1-i*.043} 1)" d="M-5-10 Q38-18 105-8 Q88 5 39 7 L-7 10Z" fill="url(#flight14)" stroke="#0c0e1c" stroke-width="1.4"/>`).join('')}
 </g>
 <path d="M4-17Q37-39 59-41 Q92-38 115-55 L89-31L100-32L67-15L80-17L48-5L57-3L25 12L8 19Z" fill="url(#flight14)"/>
 <path d="M10-17Q36-34 63-37L83-41L62-31L47-28L20-12Z" fill="#8190a5" opacity=".53"/>
 ${[0,1,2,3,4].map(i=>`<path transform="translate(${i*10} ${-i*4})" d="M17-12Q36-21 58-19Q42-9 21-6Z" fill="url(#flight14)"/>`).join('')}
 </g></g>`).join('')}
<path d="M0-53C-21-46-34-6-23 17L-18 11L-17 31L-11 24L0 40L14 25L18 31L18 11L24 17C33-15 16-45 0-53" fill="url(#head14)"/>
${[-1,1].map(sign=>`<g transform="scale(${sign} 1)"><g class="talon" stroke-linecap="round" fill="none">
 <path d="M12 19L21 32L21 48M21 46Q9 51 13 61M21 46Q20 58 24 62M21 46Q34 48 33 58" stroke="#100e17" stroke-width="5"/>
 <path d="M12 19L21 32L21 48M21 46Q9 51 13 61M21 46Q20 58 24 62M21 46Q34 48 33 58" stroke="#c39860" stroke-width="2"/>
 </g></g>`).join('')}
<ellipse cy="13" rx="21" ry="22" fill="url(#head14)"/>
<path fill="#060611" d="M-20 13L0 19L20 13L6 31H-6Z"/>
<path fill="#ffad4b" d="M-16 17L-8 21Q-16 25-16 17M16 17L8 21Q16 25 16 17"/>
<path fill="url(#beak14)" stroke="#101019" d="M-10 25Q0 8 10 25L1 49Z"/>
<path fill="#9494a0" d="M0 19L2 29L1 46L-2 27Z"/>
</svg>`
export async function swoop(field,tile,cue){
 const layer=document.createElement('div')
 layer.style.cssText='position:absolute;inset:0;z-index:5000;pointer-events:none;overflow:hidden'
 layer.innerHTML='<div style="position:absolute;aspect-ratio:2;border-radius:50%;background:radial-gradient(#04020cd9,transparent 70%)"></div><div style="position:absolute;aspect-ratio:1.5;filter:drop-shadow(1px 3px 2px #090817aa)">'+bird+'</div>'
 field.append(layer)
 const [shadow,rook]=layer.children
 const arms=rook.querySelectorAll('.shoulder'),tips=rook.querySelectorAll('.primaries'),feet=rook.querySelectorAll('.talon')
 const still=matchMedia('(prefers-reduced-motion: reduce)').matches
 const start=performance.now(),duration=still?410:1380
 // Choose the approach once so a camera pan cannot reverse the dive.
 const bounds=field.getBoundingClientRect(),target=tile.getBoundingClientRect()
 const side=target.left+target.width/2<bounds.left+bounds.width/2?-1:1
 // Talons at (0,60) in the 330 × 220 SVG stay on the target at impact.
 rook.style.transformOrigin='50% '+(170/220*100)+'%'
 let hit=false
 cue('rook')
 await new Promise(done=>{
  function frame(now){
   const t=Math.min(1,(now-start)/duration),u=still?0:(t-.48)*2
   const zone=field.getBoundingClientRect(),box=tile.getBoundingClientRect()
   const x=box.left+box.width/2-zone.left,y=box.top+box.height/2-zone.top
   const size=Math.min(zone.width*.79,box.width*5.6)
   const flap=Math.sin(17*u-.9),lift=Math.min(1,Math.abs(u)*2)
   // Approach from inside the board, especially for pieces near the rim.
   const vx=zone.width*.58*side,dx=vx*u
   const dy=-(zone.height+size)*u*u
   // The beak points along +Y. Follow the tangent of (dx,dy) in screen space.
   const angle=still?0:Math.atan2(-vx,-2*(zone.height+size)*u)
   rook.style.width=shadow.style.width=size+'px'
   rook.style.transform='translate('+ (x+dx-size/2)+'px,'+(y+dy-size*170/330)+'px) rotate('+angle+'rad)'
   shadow.style.transform='translate('+(x+dx-size/2)+'px,'+(y-size*.25)+'px) scale('+(1-.48*lift)+')'
   shadow.style.opacity=1-lift
   for(const arm of arms)arm.setAttribute('transform','rotate('+(flap*16-3)+') scale('+(1-.2*flap*flap)+' 1)')
   for(const tip of tips)tip.setAttribute('transform','translate(59 -19) rotate('+(Math.sin(17*u-1.65)*22)+')')
   for(const foot of feet)foot.setAttribute('transform','translate(0 18) scale(1 '+(1-lift*.82)+') translate(0 -18)')
   if(!hit&&t>=.48){hit=true;cue('hit')}
   if(t<1)requestAnimationFrame(frame)
   else done()
  }
  frame(start)
 })
 layer.remove()
}
