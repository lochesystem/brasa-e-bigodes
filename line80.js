// A wooden reel, braided cord and steel hook. Use the same anchors in both renderers.
import * as T from './vendor.js'
import {bar,cone,tube,merge} from './art.js?v=7'
import {loc} from './piece80.js'

export function anchors(s,m,high){
 const pair=s.hook
 if(!Array.isArray(pair)||pair.length!==2||pair[0]===pair[1]||pair.some(p=>!Number.isInteger(p)||!m.pts[p]))return
 const [[x,z],[a,b]]=pair.map(p=>loc(m,p))
 const length=Math.hypot(a-x,b-z)
 if(!length)return
 // Parallel offset leaves the centres free for bases, move targets and exit symbols.
 const dx=(z-b)/length,dz=(a-x)/length
 const side=dx*(x+a)+dz*(z+b)>0?-1:1
 return pair.map(p=>{
  const [u,v]=loc(m,p)
  const edge=n=>Math.max(-3.78,Math.min(3.78,n))
  return [edge(u+side*dx*.46),high(s.room,p)+.035,edge(v+side*dz*.46)]
 })
}
function token(reel){
 const g=new T.Group()
 cone(g,0x432011,0,.022,0,.272,.26,.044,32)
 cone(g,0xf3b854,0,.053,0,.265,.273,.032,32)
 cone(g,0x093944,0,.074,0,.237,.238,.025,32)
 if(reel){
  cone(g,0x9d4721,0,.105,0,.199,.21,.04,24)
  for(let j=0;j<5;j++)cone(g,j%2?0xbc7535:0xffdf95,0,.14+j*.032,0,.175,.175,.033,24)
  cone(g,0x8e3c19,0,.30,0,.21,.21,.048,24)
  cone(g,0xdb8d48,0,.33,0,.193,.207,.025,24)
  cone(g,0xffcf69,0,.35,0,.095,.095,.028)
  cone(g,0x371c11,0,.367,0,.049,.049,.01)
 }else{
  const silver=0xe0f2ff
  const eye=Array.from({length:13},(_,j)=>[-.146+.047*Math.cos(j*Math.PI/6),.135,-.065+.047*Math.sin(j*Math.PI/6)])
  tube(g,silver,eye,.018)
  tube(g,silver,[[-.11,.136,-.065],[.095,.136,-.065],[.163,.14,-.02],[.17,.15,.063],[.11,.155,.128],[.048,.16,.13]],.031)
  bar(g,silver,[.074,.16,.13],[-.028,.18,.108],.042,.002)
  bar(g,silver,[.047,.16,.128],[.066,.164,.074],.023,.002)
 }
 merge(g)
 return g
}
function model(){
 const root=new T.Group(),reel=token(true),hook=token(false),cord=new T.Group()
 root.name='Anzol e Linha'
 root.add(reel,hook,cord)
 // One reusable mesh, stretched along local X. No per-turn geometry allocations.
 bar(cord,0x603422,[0,0,0],[1,0,0],.042)
 bar(cord,0xffdf91,[0,.016,0],[1,.016,0],.031)
 for(let i=0;i<32;i++)bar(cord,0xb56b2f,[i/32,.014,0],[(i+.28)/32,.014,0],.033)
 merge(cord)
 return {root,reel,hook,cord}
}
export function lineToken(){
 let kit
 return (spots,s,m,high)=>{
  const points=anchors(s,m,high)
  if(!points)return
  const {root,reel,hook,cord}=kit??=model()
  reel.position.fromArray(points[0]);hook.position.fromArray(points[1])
  const d=hook.position.clone().sub(reel.position)
  const yaw=-Math.atan2(d.z,d.x)
  const scale=Math.min(1,Math.hypot(d.x,d.z)/.64)
  reel.scale.setScalar(scale);hook.scale.setScalar(scale)
  hook.rotation.y=yaw
  cord.position.copy(reel.position);cord.position.y+=.18*scale
  d.y-=.05*scale
  const length=d.length()
  cord.scale.x=length-.19*scale
  cord.rotation.set(0,yaw,Math.asin(d.y/length),'YXZ')
  spots.add(root)
 }
}
export function illustrateLine(marks,s,m,high,project){
 const points=anchors(s,m,high)
 if(!points)return
 const [[x,y],[u,v]]=points.map(([a,h,b])=>project(a,h+.13,b))
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg')
 svg.setAttribute('viewBox','0 0 100 100')
 svg.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible;filter:drop-shadow(0 2px 1px #120b04)'
 const path='M'+x+' '+y+' L'+u+' '+v
 svg.innerHTML='<path d="'+path+'" stroke="#542813" stroke-width="1.2"/><path d="'+path+'" stroke="#ffe09c" stroke-width=".73"/>'+
  '<g fill="#103942" stroke="#ffcf74" stroke-width=".32"><circle cx="'+x+'" cy="'+y+'" r="3"/><circle cx="'+u+'" cy="'+v+'" r="3"/></g>'+
  '<g transform="translate('+x+' '+y+')"><rect x="-1.55" y="-1.8" width="3.1" height="3.6" fill="#ffda91"/><path d="M-2.1 -1.8H2.1 M-2.1 1.8H2.1" stroke="#db7938" stroke-width=".9"/></g>'+
  '<g transform="translate('+u+' '+v+')" fill="none" stroke="#eef7ff" stroke-width=".52"><circle cx="-.7" cy="-1.65" r=".54"/><path d="M-.7 -1.1V.8 A1.11 1.11 0 0 0 1.52 .8V-.5 L.78 .34"/></g>'
 marks.append(svg)
}
