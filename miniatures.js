import {locomotion} from './gait.js?v=87'
import {equip} from './arms.js?v=89'
import * as T from './vendor.js'
import {GLTFLoader,clone} from './model-loader.js'
import {roster} from './chapter.js?v=30'

const cache=new Map(), loader=new GLTFLoader()
const offsets=[[.041,-.18],[.057,-.21],[0,-.166],[.05,-.17],[.006,-.09],[.018,-.147],[0,-.156],[0,0],[.11,0],[0,.08],[0,.045],[0,-.13]]
export async function miniature(id){
 const label=['Ratazana','Tecela','Centopeia','Barata','Voraz','Vurst'][id-6]??roster[id][0]
 if(!cache.has(id)){
  const file=new URL(label+'.glb',import.meta.url)
  cache.set(id,loader.loadAsync(file.href).catch(error=>{cache.delete(id);throw error}))
 }
 const asset=await cache.get(id),root=new T.Group(),skin=clone(asset.scene)
 const [x,z]=offsets[id]
 skin.position.set(x,0,z)
 if(id===8)skin.rotation.y=1.32
 skin.traverse(o=>{
  if(!o.isMesh)return
  o.castShadow=true
  o.frustumCulled=false
 })
 root.add(skin)
 const mixer=new T.AnimationMixer(skin)
 const clips=id<6?[...asset.animations.filter(c=>c.name==="Idle"),...locomotion(skin,id,asset.animations.find(c=>c.name==="Idle"))]:asset.animations
 const actions=Object.fromEntries(clips.map(c=>[c.name,mixer.clipAction(c)]))
 const gear=id<6?equip(root,id):null
 let current,blend=0
 const lowCarry=[0,3,4].includes(id)
 function tick(dt,clip='Idle',speed=1,phase){
  gear?.restore()
  const attacking=gear&&clip==='Attack'
  const next=actions[attacking?'Idle':clip]
  if(current!==next){
   const walking=next===actions.Walk||current===actions.Walk
   const fade=lowCarry&&walking&&!attacking?.2:gear?.12:.075
   if(current){current.fadeOut(fade);blend=fade}
   next.reset().play()
   if(current)next.fadeIn(fade)
   current=next
  }
  current.timeScale=speed
  const step=Math.max(0,Math.min(dt,.1))
  // Keep breathing underneath the attack and blend out any remaining stride.
  if(!attacking&&phase!=null){
   blend=0
   current.stopFading().setEffectiveWeight(1)
   for(const action of Object.values(actions))if(action!==current)action.stop()
   current.time=phase*current.getClip().duration
   mixer.update(0)
  }else{
   mixer.update(step)
   blend=Math.max(0,blend-step)
  }
  root.userData.blending=blend>0
  if(gear){
   const weight=a=>a?.isRunning()?a.getEffectiveWeight():0
   gear.pose(attacking?phase:0,weight(actions.Idle),weight(actions.Walk))
  }
  root.userData.pose=clip
 }
 tick(.01)
 actions.Idle.time=id*.57
 root.name=label
 function setShield(on,coin=false){
  gear?.shield?.userData.variant(coin)
  if(!gear?.shield||gear.shield.visible===on)return
  gear.shield.visible=on
  tick(0)
 }
 return {root,tick,tip:gear?.tip,setShield}
}

// Reuse a single viewer across entries. Keep the painted card until a model is ready.
let viewer,stage,camera,active,raf
export async function preview(el,id){
 const rig=await miniature(id)
 if(!el.isConnected||!el.closest('dialog[open]'))return
 if(!viewer){
  viewer=new T.WebGLRenderer({alpha:true,antialias:true})
  stage=new T.Scene()
  camera=new T.OrthographicCamera(-.84,.84,.84,-.84,.1,20)
  camera.position.set(0,1.06,4);camera.lookAt(0,.37,0)
  const key=new T.DirectionalLight(0xffefd4,2.25),rim=new T.DirectionalLight(0xbadfff,2.6)
  key.position.set(-3,4,4);rim.position.set(2,3,-4)
  stage.add(key,rim,new T.HemisphereLight(0xfff3df,0xbbbadb,1.85))
  viewer.setSize(512,512,false)
 }
 cancelAnimationFrame(raf)
 if(active)stage.remove(active)
 active=rig.root;stage.add(active)
 const low=id===7||id===9||id===10
 camera.position.set(0,low?4.4:1.06,4)
 camera.lookAt(0,low?.14:.37,0)
 camera.zoom=low?1.26:1
 camera.updateProjectionMatrix()
 const canvas=viewer.domElement
 el.prepend(canvas);el.classList.add('sculpt')
 el.querySelector('span').append(' · Arraste para girar')
 canvas.style.cssText='width:100%;height:100%;touch-action:none;cursor:grab'
 canvas.tabIndex=0
 canvas.setAttribute('aria-label',active.name+' em 3D. Arraste ou use as setas para girar.')
 let lastX,last=0
 active.rotation.y=.35
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);lastX=e.clientX}
 canvas.onpointermove=e=>{if(canvas.hasPointerCapture(e.pointerId)){active.rotation.y+=(e.clientX-lastX)*.024;lastX=e.clientX;render()}}
 canvas.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();active.rotation.y+=e.key==='ArrowLeft'?-.32:.32;render()}}
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 function render(){viewer.render(stage,camera)}
 function loop(now){
  if(!el.isConnected||!el.closest('dialog[open]'))return
  if(!last||now-last>=33){rig.tick((now-last)/1000);last=now;render()}
  if(!reduced.matches)raf=requestAnimationFrame(loop)
 }
 loop(performance.now())
}
