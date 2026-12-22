// Coordinates are in the 1672 × 941 cover painting. The character has its own
// local origin; the fabric, tail and brooch each have a different draw order.
const W=1672,H=941,TAU=Math.PI*2
const picture=async url=>{
 const im=new Image()
 im.src=url
 await im.decode()
 return im
}
function surface(w,h){
 const c=document.createElement('canvas')
 c.width=w;c.height=h
 return c.getContext('2d')
}
function cut(image,path,x,y,w,h){
 const ctx=surface(w,h)
 ctx.clip(new Path2D(path))
 ctx.drawImage(image,-x,-y)
 return ctx.canvas
}
const body=`M418 244L415 219L444 203Q444 177 469 182L481 173
 L461 169L473 166L465 160L477 154L468 150L480 141
 C444 165 405 126 412 88C420 44 472 35 501 66
 C476 12 548 27 556 77L574 78L581 81L591 82L597 88
 L622 92Q635 99 608 139L599 151L591 168L604 192L625 208L631 219L625 234L631 246L628 260L638 274L655 315L664 343
 L681 338L685 334L692 341L687 349L682 348L670 356L750 546L658 363L636 372L632 378L623 375L628 364L637 364L650 352
 L637 349L628 340L622 316L599 286L597 301L609 311L621 344L619 351L626 389L621 393
 Q613 425 584 451L590 461Q626 458 629 477L612 479L579 480L565 475L563 454L571 443L558 434L549 438L544 428L520 443L525 430L512 438L503 434L482 452L476 469L488 473L468 484L444 484L451 470L459 445L422 441L404 419L402 371L377 325Z`
const fabric=`M71 336Q100 280 163 263Q225 228 280 243C328 251 340 270 384 257L415 239L423 256L436 212L489 196L560 178L563 202L513 269L483 332L454 376L417 421L392 438L452 451L424 453L402 482L374 473L366 463L341 454L320 493Q297 491 291 478L280 455L263 447L251 449L247 430L223 418L208 420L186 430L185 405L169 394L159 398L142 387L133 359Q143 287 86 319Z`
const tail=`M519 376C511 409 487 438 450 451C404 466 373 434 334 407C294 378 266 387 244 413C219 446 228 491 278 506C215 498 213 436 238 404C270 362 317 376 350 402C416 456 479 446 503 378Z`
const collar='M414 211L444 204L451 181L499 171L552 167L590 175L604 193L566 220L526 250L487 284L502 244L470 247L425 261L413 237Z'
const maple='M0 13Q1 7 0 4L-7 7L-6 4L-14 0L-11-1L-13-6L-6-3L-7-10L-3-8L0-16L3-8L6-10L5-2L12-6L11-2L14 0L7 4L8 7L1 4L1 13Z'
function makeLeaf(color){
 const ctx=surface(68,68)
 ctx.translate(34,34);ctx.scale(2,2)
 const grad=ctx.createLinearGradient(-8,-11,8,8)
 grad.addColorStop(0,'#ffd486');grad.addColorStop(.32,color);grad.addColorStop(1,'#67140d')
 ctx.fillStyle=grad;ctx.fill(new Path2D(maple))
 ctx.lineWidth=.6;ctx.strokeStyle='#702013aa'
 ctx.stroke(new Path2D('M0 11V-12M0 3L-10-3M0 3L9-3M0-1L5-7M0-1L-5-7'))
 return ctx.canvas
}
function layers([im,valley]){
 const fore=surface(W,H)
 fore.drawImage(valley,0,0,W,H)
 // A feathered aperture keeps the leaves, arch and lantern in front of the sky.
 fore.globalCompositeOperation='destination-out';fore.filter='blur(10px)'
 fore.fill(new Path2D('M864 400L884 298L993 261L1067 159L1124 148L1158 173L1248 149L1261 68L1344 70L1409 6L1489 18L1560 87L1590 223L1577 390L1520 438L1432 530L1438 685L1330 717L1162 659L983 661L874 705Z'))
 const figure=cut(im,body,530,210,760,560)
 const fc=figure.getContext('2d')
 fc.strokeStyle='#fff0bcaa';fc.lineWidth=1.25
 fc.stroke(new Path2D('M615 102Q643 91 689 101M614 108Q649 105 676 123M611 114Q645 119 659 146M605 90Q625 73 649 72M594 84L590 53'))
 const cloth=cut(im,fabric,530,210,576,512)
 // Keep the slim curved tail in front of the hem. Recess the fabric behind it.
 const cc=cloth.getContext('2d')
 cc.save();cc.clip(new Path2D(tail));cc.globalCompositeOperation='source-atop'
 cc.fillStyle='#4c1117';cc.fillRect(0,0,576,512);cc.restore()
 const front=cut(im,tail+' '+collar,530,210,720,550)
 return {valley,arch:fore.canvas,figure,cloth,front,leaves:['#c33117','#e76815','#8c201b'].map(makeLeaf)}
}
// Triangles are projected from a pleated cloth surface in local coordinates.
// Texture coordinates remain attached to each vertex as the wind travels out.
function sail(ctx,cloth,t){
 const nodes=[],cols=16,rows=8,sx=36,sy=44
 for(let j=0;j<=rows;j++){
  for(let i=0;i<=cols;i++){
   const u=i*sx,v=160+j*sy
   const loose=Math.pow(Math.max(0,1-u/472),1.35)
   const phase=t*2.35+u*.018+v*.009
   const z=loose*(27*Math.sin(phase)+10*Math.sin(phase*1.7)+14*Math.sin(v*.073+u*.024-t))
   const gust=loose*(15*Math.sin(phase)+9*Math.sin(t*1.4+u*.011)-6)
   const perspective=1150/(1150-z)
   nodes.push([u,v,470+(u-470)*perspective+loose*3*Math.cos(phase),240+(v-240+gust)*perspective])
  }
 }
 function triangle(a,b,c){
  const ax=(b[2]-a[2])/(b[0]-a[0]),ay=(b[3]-a[3])/(b[0]-a[0])
  const bx=(c[2]-a[2])/(c[1]-a[1]),by=(c[3]-a[3])/(c[1]-a[1])
  const cx=(b[2]+a[2]+c[2])/3,cy=(b[3]+a[3]+c[3])/3
  ctx.save()
  ctx.beginPath()
  for(const p of [a,b,c]){
   ctx.lineTo(cx+(p[2]-cx)*1.095,cy+(p[3]-cy)*1.095)
  }
  ctx.closePath();ctx.clip()
  ctx.transform(ax,ay,bx,by,a[2]-ax*a[0]-bx*a[1],a[3]-ay*a[0]-by*a[1])
  const x=Math.min(a[0],b[0])-4,y=Math.min(a[1],c[1])-4
  ctx.drawImage(cloth,x,y,sx+8,sy+8,x,y,sx+8,sy+8)
  ctx.restore()
 }
 for(let j=0;j<rows;j++)for(let i=1;i<cols;i++){
  const k=j*(cols+1)+i
  triangle(nodes[k],nodes[k+1],nodes[k+cols+1])
  triangle(nodes[k+cols+2],nodes[k+cols+1],nodes[k+1])
 }
}
let resources
export function openCover(dialog){
 const canvas=dialog.querySelector('#autumn'),toggle=dialog.querySelector('#motion15')
 const ctx=canvas.getContext('2d')
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let paused=false
 try{paused=localStorage.getItem('barksburg-still')==='1'}catch{}
 let still=reduced.matches||paused
 let tx=0,ty=0,dx=0,dy=0,frame=0,last=0,clock=0,scene,dead=false,width,height,portrait,scale,ox,oy
 const wind=(x,t)=>Math.sin(t*1.23+x)*.6+Math.sin(t*.63+x*.3)*.4
 const leafData=Array.from({length:21},(_,i)=>({
  x:770+(i*509)%1050,depth:i%4,cycle:7.8+i%7*1.2,seed:(i*.618+.13)%1,angle:i*1.73
 }))
 function resize(){
  width=canvas.clientWidth;height=canvas.clientHeight
  if(!width||!height)return
  const resolution=Math.min(devicePixelRatio,2,Math.sqrt(2050000/(width*height)))
  canvas.width=Math.round(width*resolution);canvas.height=Math.round(height*resolution)
  portrait=innerHeight>=innerWidth
  scale=portrait?Math.max(width/1090,height/H):Math.max(width/W,height/H)
  ox=portrait?width*.5-1070*scale:Math.min(0,Math.max(width-1650*scale,width*.666-1100*scale))
  oy=portrait?0:Math.min(0,Math.max(height-scale*H,(height-scale*H)*.16))
  paint()
 }
 function leaves(depth,t){
  for(const l of leafData){
   if(l.depth!==depth)continue
   const p=(l.seed+t/l.cycle)%1,k=t*1.58+l.angle
   const x=l.x-260*p+Math.sin(k)*49+wind(l.angle,t)*36+dx*(depth+1)*9
   const y=-57+p*1065+Math.sin(k*2.1)*11+dy*depth*10
   const radius=7+depth*4+(depth===3?8:0)
   ctx.save();ctx.translate(x,y);ctx.rotate(Math.sin(k)*.98+p*5+l.angle)
   ctx.scale(Math.cos(k*1.7)*.8+.14,1)
   const clear=Math.min(1,Math.max(0,(Math.hypot(x-1090,y-326)-82)/80))
   ctx.globalAlpha=Math.min(1,p*12,(1-p)*9)*(depth===3?.74:.92)*(depth>1?clear:1)
   ctx.drawImage(scene.leaves[(l.depth+Math.floor(l.angle))%3],-radius,-radius,radius*2,radius*2)
   ctx.restore()
  }
 }
 function glow(x,y,r,color,strength){
  const g=ctx.createRadialGradient(x,y,0,x,y,r)
  g.addColorStop(0,color);g.addColorStop(1,'transparent')
  ctx.globalAlpha=strength;ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2)
 }
 function paint(){
  if(!scene||!width||dead)return
  const t=clock
  const x=dx+.35*Math.sin(.38*t),y=dy+.24*Math.sin(.56*t)
  const zoom=1.035+.006*Math.sin(t*.42)
  ctx.setTransform(canvas.width/width,0,0,canvas.height/height,0,0)
  ctx.fillStyle='#07101c';ctx.fillRect(0,0,width,height)
  ctx.translate(ox,oy);ctx.scale(scale,scale)
  ctx.translate(1110+10*x,434+9*y);ctx.scale(zoom,zoom);ctx.translate(-1110,-434)
  ctx.drawImage(scene.valley,-22*x,-17*y,W,H)
  ctx.drawImage(scene.arch,0,0)
  leaves(0,t);leaves(1,t)
  ctx.save();ctx.translate(530+5*x,210+2*y)
  ctx.drawImage(scene.figure,0,0)
  sail(ctx,scene.cloth,t)
  ctx.drawImage(scene.front,0,0)
  ctx.restore()
  leaves(2,t)
  ctx.save();ctx.globalCompositeOperation='lighter'
  glow(1530,654,136,'#ff7a24',.19+.06*Math.sin(t*7)+.048*Math.sin(t*13))
  glow(1404-22*x,263-17*y,67,'#ffa441',.14+wind(7,t)*.09)
  glow(1097+5*x,406+2*y,33,'#ffe5a4',Math.pow(Math.max(0,Math.cos(t*1.5)),28)*.7)
  for(let i=0;i<49;i++){
   const p=(i*.618+t*.059)%1
   const u=400+(i*179)%1210+wind(i,t)*21,v=855-p*510+Math.cos(i+t)*8
   glow(u,v,3+i%6,'#ffb339',Math.sin(p*Math.PI)**2*(.49+.33*Math.sin(t*1.8+i)))
  }
  ctx.restore()
  leaves(3,t)
 }
 function loop(now){
  frame=0
  if(dead||document.hidden||!scene)return
  if(now-last>=32){
   const dt=Math.min(.08,(now-last)/1000)
   clock+=dt;last=now
   const f=1-Math.exp(-4*dt)
   dx+=(tx-dx)*f;dy+=(ty-dy)*f
   paint()
  }
  if(!still)frame=requestAnimationFrame(loop)
 }
 function resume(){
  cancelAnimationFrame(frame)
  toggle.setAttribute('aria-label',still?'Animar a cena':'Pausar animação')
  toggle.title=toggle.getAttribute('aria-label')
  toggle.classList.toggle('still',still)
  if(still)paint()
  else if(!dead&&scene&&!document.hidden){last=performance.now();frame=requestAnimationFrame(loop)}
 }
 const events=new AbortController(),on=(el,event,fn)=>el.addEventListener(event,fn,{signal:events.signal,passive:true})
 const point=e=>{tx=e.clientX/innerWidth*2-1;ty=e.clientY/innerHeight*2-1}
 const reset=()=>{tx=ty=0}
 on(dialog,'pointermove',point);on(dialog,'pointerdown',point)
 on(dialog,'pointerleave',reset);on(dialog,'pointercancel',reset)
 on(dialog,'pointerup',e=>{if(e.pointerType!=='mouse')reset()})
 on(window,'resize',resize);on(document,'visibilitychange',resume)
 on(reduced,'change',()=>{still=reduced.matches||paused;resume()})
 toggle.onclick=()=>{
  still=!still;paused=still
  try{localStorage.setItem('barksburg-still',still?'1':'0')}catch{}
  resume()
 }
 const off=()=>{dead=true;observer.disconnect();cancelAnimationFrame(frame);events.abort()}
 const observer=new MutationObserver(()=>{if(!canvas.isConnected||!dialog.open)off()})
 observer.observe(dialog,{childList:true,attributes:true,attributeFilter:['open']})
 resume()
 resources??=Promise.all([picture('cover.webp'),picture('valley.webp')]).then(layers)
 resources.then(data=>{
  if(dead)return
  scene=data;resize();canvas.classList.add('ready');resume()
 }).catch(()=>{resources=null;toggle.hidden=true;canvas.classList.add('fallback')})
}
