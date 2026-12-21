import {room,alive,active} from './rules.js'
export async function lite(canvas,tap){
 const ctx=canvas.getContext('2d'),img=new Image(),pi=Math.PI
 img.src='./figures.webp';await img.decode()
 const portraits=Array.from({length:7},(_,i)=>{
  const b=document.createElement('canvas');b.width=b.height=128
  b.getContext('2d').drawImage(img,i*128,0,128,128,0,0,128,128);return b.toDataURL()
 })
 let previous={},width,height,size,angle=.37,zoom=1,s,moves,targets,motion,dx=0,dy=0,drag,skip=false
 const vec=(x,y,h=0)=>[(x*Math.cos(angle)-y*Math.sin(angle))*size+width/2+dx,((x*Math.sin(angle)+y*Math.cos(angle))*.71-h*.78)*size+height/2+dy]
 const screen=(i,h=0)=>vec(i%8-3.5,(i>>3)-2.5,h)
 function fit(){
  width=canvas.clientWidth;height=canvas.clientHeight
  let a=Math.abs(Math.cos(angle)),b=Math.abs(Math.sin(angle))
  size=zoom*Math.min(width/(9.25*a+7.25*b),height/((9.25*b+7.25*a)*.71+1.6))
  canvas.width=width*2;canvas.height=height*2;ctx.setTransform(2,0,0,2,0,0)
 }
 new ResizeObserver(fit).observe(canvas)
 function poly(points,c,line,w=1){
  ctx.beginPath();points.forEach(v=>ctx.lineTo(...v));ctx.closePath();ctx.fillStyle=c;ctx.fill()
  if(line){ctx.strokeStyle=line;ctx.lineWidth=w;ctx.stroke()}
 }
 function oval(x,y,r,h,color){
  ctx.beginPath();ctx.ellipse(x,y,r*size,h*size,0,0,2*pi);ctx.fillStyle=color;ctx.fill()
 }
 function block(x,y,w,d,h,z,c,side,edge){
  let pts=[[-w,-d],[w,-d],[w,d],[-w,d]].map(([a,b])=>vec(x+a/2,y+b/2,z))
  let top=pts.map(([a,b])=>[a,b-h*size*.78])
  for(let i=0;i<4;i++){let j=(i+1)%4;if(pts[i][0]>pts[j][0])poly([pts[i],pts[j],top[j],top[i]],side,'#23192966')}
  poly(top,c,edge,.9);return top
 }
 function draw(t){
  requestAnimationFrame(draw);if(!s||!size)return
  ctx.clearRect(0,0,width,height)
  block(0,0,8.7,6.7,.26,-.72,'#382234','#2a1925')
  block(0,0,8.7,6.7,.06,-.46,'#eca55a','#ca8036')
  block(0,0,8.67,6.67,.29,-.4,'#493444','#724548','#c29456')
  let items=[]
  for(let i=0;i<48;i++){
   let x=i%8-3.5,y=(i>>3)-2.5,[u,v]=screen(i),wall=room(s).walls.includes(i),water=s.level===1&&Math.abs(x)<1
   let c=water?(wall?'#238ca9':'#a96b3e'):['#756064','#627473','#89595b'][s.level]
   let pts=block(x,y,.975,.975,.1,-.1,c,'#403341','#bf9f8577')
   if(moves.includes(i))poly(pts,'#54f3df44','#81eddf',1.3)
   if(wall&&!water)items.push([v,()=>{
    if(i%3===0){
     let a=block(x,y,.71,.71,.56,0,'#bf7239','#864328','#e3984b')
     for(let k=0;k<2;k++){ctx.beginPath();ctx.moveTo(...a[k]);ctx.lineTo(...a[k+2]);ctx.strokeStyle='#72371d';ctx.lineWidth=size*.06;ctx.stroke()}
    }else{
     block(x,y,.66,.66,.48,0,'#675567','#433947')
     block(x,y,.75,.75,.052,.48,'#ffca68','#ba7632')
     block(x,y,.78,.78,.14,.53,'#735d73','#4b3a54','#b68d76')
    }
   }])
   if(i===room(s).beacon){oval(u,v,.47,.33,'#ffce58');oval(u,v,.39,.28,'#392332');oval(u,v,.22,.16,'#ffe888')}
   if(i===room(s).loot&&s.loot){
    block(x,y,.54,.42,.3,0,'#de8b40','#904627','#ffb749');block(x,y,.1,.44,.318,0,'#ffca4a','#ffb437')
   }
  }
  for(let a of [-1,1]){
   for(let j=0;j<64;j++){
    let [x,y]=j%2?vec(a*4.16,j/11-2.9):vec(j/8-3.91,a*3.16)
    oval(x,y,.085+j%4*.018,.11,(s.level===2?['#a64135','#d4702c','#ffb227']:['#265747','#468347','#78ab54'])[j%3])
   }
   for(let b of [-1,1]){
    let [x,y]=vec(a*4,b*3,.86)
    items.push([y+.67*size,()=>{
     block(a*4,b*3,.61,.61,.54,0,'#cb813d','#563745','#ffbd5d')
     const r=ctx.createRadialGradient(x,y,0,x,y,.74*size)
     r.addColorStop(0,'#ffe974');r.addColorStop(.24,'#ff9c39aa');r.addColorStop(1,'#ff752300')
     oval(x,y,.74,.74,r);oval(x,y,.126,.19+Math.sin(t*.009)*.04,'#ffef87')
    }])
   }
  }
  for(let u of alive(s)){
   let [x,y]=screen(u.p)
   if(motion&&motion.u===u){
    let f=Math.max(0,Math.min(.99999,(t-motion.time)/motion.duration)),k=f*(motion.path.length-1),j=Math.floor(k)
    let a=screen(motion.path[j]),b=screen(motion.path[j+1]),d=k-j
    if(motion.hit)d=Math.sin(pi*f)*Math.min(.4,size*.32/Math.hypot(a[0]-b[0],a[1]-b[1]))
    x=a[0]+(b[0]-a[0])*d;y=a[1]+(b[1]-a[1])*d-Math.sin(pi*d)*.13*size
    if(f>=.99999){motion.done();motion=null}
   }
   let label=document.querySelector('[data-id="'+u.id+'"]')
   if(label)label.style.transform='translate(-50%,-50%) translate('+x+'px,'+(y-(u.t<4?1.28:1.07)*size)+'px)'
   items.push([y,()=>{
    oval(x,y,.465,.31,u===active(s)?'#ffdf53':targets.includes(u)?'#ff5142':'#0d102270')
    let w=size*(u.t===6?1.55:1.35)
    ctx.drawImage(img,u.t*128,0,128,128,x-w/2,y-w*.825+size*.016*Math.sin(t*.004+u.id),w,w)
   }])
  }
  items.sort((a,b)=>a[0]-b[0]).forEach(v=>v[1]())
  document.getElementById('loading')?.remove()
 }
 canvas.style.touchAction='none'
 canvas.onpointerdown=e=>{drag=[e.clientX,e.clientY,dx,dy];skip=false;canvas.setPointerCapture(e.pointerId)}
 canvas.onpointermove=e=>{
  if(!drag||zoom<=1)return
  let a=e.clientX-drag[0],b=e.clientY-drag[1]
  if(Math.abs(a)+Math.abs(b)<6)return
  skip=true;let clamp=(n,k)=>Math.max(-k,Math.min(n,k))
  dx=clamp(drag[2]+a,width*.55*(zoom-1));dy=clamp(drag[3]+b,height*.55*(zoom-1))
 }
 canvas.onpointerup=()=>drag=null
 canvas.onclick=e=>{
  if(skip)return
  let rect=canvas.getBoundingClientRect(),u=e.clientX-rect.left,v=e.clientY-rect.top
  let found=alive(s).filter(a=>{let [x,y]=screen(a.p);return Math.abs(x-u)<size*.34&&v>=y-size*.84&&v<=y+size*.15}).sort((a,b)=>screen(b.p)[1]-screen(a.p)[1])[0]
  if(found)return tap(found.p)
  let x=(u-width/2-dx)/size,y=(v-height/2-dy)/size/.71
  let i=Math.floor(4+x*Math.cos(angle)+y*Math.sin(angle)),j=Math.floor(3+y*Math.cos(angle)-x*Math.sin(angle))
  if(i>=0&&j>=0&&i<8&&j<6)tap(i+8*j)
 }
 fit();requestAnimationFrame(draw)
 return {portraits,screen,set(state,m=[],a=[]){previous=Object.fromEntries(state.units.map(u=>[u.id,u.p]));s=state;moves=m.map(Number);targets=a},
 turn(n){angle+=n*pi/2;fit()},zoom(n){zoom=n?Math.max(.76,Math.min(1.85,zoom+n)):1;if(zoom<=1)dx=dy=0;fit()},
 animate(u,points,hit=false){return new Promise(done=>{motion={u,path:[hit?u.p:previous[u.id],...points],hit,done,time:performance.now(),duration:hit?300:points.length*170}})}}
}
