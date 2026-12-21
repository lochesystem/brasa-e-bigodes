import * as T from './vendor.js'
import {types,xy,room,alive,active} from './rules.js'
const pi=Math.PI, gold=0xffb744,bronze=0x995028,coal=0x19162a,blue=0x384560,ivory=0xffefce
const mats=new Map(),geos=new Map()
function cache(k,f){if(!geos.has(k))geos.set(k,f());return geos.get(k)}
function make(g,geom,c,x,y,z){
 if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.78,metalness:c===gold?.42:0}))
 let o=new T.Mesh(geom,mats.get(c));o.position.set(x,y,z);g.add(o);return o
}
function group(g,x=0,y=0,z=0){let a=new T.Group();g.add(a);a.position.set(x,y,z);return a}
function box(g,c,x,y,z,w,h,d,r=0){let o=make(g,cache('b'+[w,h,d,r],()=>r?new T.RoundedBoxGeometry(w,h,d,1,r):new T.BoxGeometry(w,h,d)),c,x,y,z);return o}
function ball(g,c,x,y,z,r,h=r,d=r,n=14){let o=make(g,cache('s'+n,()=>new T.SphereGeometry(1,n,n>10?10:6)),c,x,y,z);o.scale.set(r,h,d);return o}
function cone(g,c,x,y,z,a,b,h,n=16){return make(g,cache('c'+[a,b,h,n],()=>new T.CylinderGeometry(a,b,h,n)),c,x,y,z)}
function bar(g,c,p,q,r=.025,top=r){
 let v=new T.Vector3(...p),w=new T.Vector3(...q),mid=v.clone().lerp(w,.5)
 let o=cone(g,c,...mid,top,r,v.distanceTo(w),8);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),w.sub(v).normalize());return o
}
function tube(g,c,pts,r){
 let path=new T.CatmullRomCurve3(pts.map(v=>new T.Vector3(...v)))
 make(g,new T.TubeGeometry(path,16,r,7,false),c,0,0,0)
}
const shaded=new T.MeshStandardMaterial({vertexColors:true,roughness:.78})
function merge(root){
 root.updateWorldMatrix(true,true)
 const inv=root.matrixWorld.clone().invert(),ls=[]
 root.traverse(o=>{
  if(!o.isMesh)return
  const a=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()
  a.applyMatrix4(new T.Matrix4().multiplyMatrices(inv,o.matrixWorld))
  let n=a.attributes.position.count,color=new Float32Array(n*3)
  for(let i=0;i<n;i++)o.material.color.toArray(color,i*3)
  a.setAttribute('color',new T.BufferAttribute(color,3));a.deleteAttribute('uv');ls.push(a)
 })
 root.clear()
 let m=new T.Mesh(T.mergeGeometries(ls),shaded);m.castShadow=m.receiveShadow=true;root.add(m)
}
function mouse(g,t){
 const fur=[0xbc6838,0xffdb9e,0x8e99ae,0xe88439][t],cloth=types[t][2],pink=0xff9985
 tube(g,pink,[[0,.27,-.13],[-.3,.14,-.36],[-.46,.15,-.19],[-.44,.2,-.06]],.025)
 cone(g,cloth,0,.43,0,.17,.275,.45)
 cone(g,0x572830,0,.39,0,.237,.25,.085)
 box(g,gold,0,.39,.24,.1,.09,.04,.01)
 for(let i of [-1,1]){
  ball(g,0x4d2b30,i*.133,.18,.05,.113,.1,.15)
  ball(g,cloth,i*.205,.49,.03,.095,.14,.115)
  ball(g,fur,i*.235,.448,.125,.075)
  ball(g,fur,i*.246,.945,-.045,.177,.185,.082).rotation.y=i*.27
  ball(g,pink,i*.25,.956,.002,.13,.137,.055).rotation.y=i*.27
 }
 ball(g,fur,0,.777,0,.3,.267,.271)
 ball(g,ivory,0,.72,.195,.192,.124,.17)
 for(let i of [-1,1]){
  ball(g,coal,i*.139,.812,.229,.046,.062,.04)
  ball(g,0xffffff,i*.137,.839,.262,.016)
  for(let j of [-1,1])bar(g,ivory,[.1*i,.724,.31],[.3*i,.72+j*.03,.35],.006,.002)
 }
 ball(g,0x3e2029,0,.759,.354,.055,.039,.042)
 ball(g,cloth,0,.572,0,.254,.078,.247)
 ball(g,gold,0,.566,.246,.05)
 if(t===0){
  cone(g,blue,0,.966,0,.14,.268,.17)
  cone(g,gold,0,.916,0,.25,.27,.04)
  ball(g,cloth,0,1.108,-.09,.064,.11,.2)
  let arm=group(g,-.31,.46,.216);arm.rotation.z=.23
  box(arm,0xe3f8ff,0,.278,0,.092,.51,.04,.012)
  cone(arm,ivory,0,.571,0,0,.05,.087,4)
  box(arm,gold,0,.04,0,.253,.052,.08,.02)
  bar(arm,bronze,[0,.04,0],[0,-.15,0],.032)
  ball(g,gold,.291,.423,.236,.195,.202,.057)
  ball(g,0xb42720,.291,.423,.263,.167,.17,.051)
  box(g,gold,.291,.423,.323,.091,.091,.023).rotation.z=.78
 }else if(t===1){
  cone(g,0x227958,0,1,0,.077,.245,.175)
  ball(g,cloth,0,.95,0,.31,.046,.299)
  ball(g,0xf45436,.14,1.117,0,.05,.172,.036).rotation.z=-.65
  tube(g,bronze,[[-.28,.17,.21],[-.43,.48,.23],[-.31,.8,.21]],.031)
  bar(g,ivory,[-.28,.17,.21],[-.31,.8,.21],.009)
  for(let i=0;i<3;i++)bar(g,gold,[.21,.43,-.21],[.39+i*.046,.82-i*.048,-.23],.016)
 }else{
  if(t===2){
   ball(g,0x472676,0,.967,-.015,.37,.059,.325)
   cone(g,0x6837ae,0,1.134,0,.022,.256,.39).rotation.z=.18
   cone(g,gold,0,1.032,0,.186,.232,.062)
   ball(g,gold,-.045,1.326,0,.047)
  }else{
   for(let i=0;i<5;i++)ball(g,ivory,Math.sin(i*1.257)*.078,1.033+Math.cos(i*1.257)*.078,.071,.055)
   ball(g,gold,0,1.035,.123,.05)
  }
  bar(g,bronze,[-.28,.1,.18],[-.337,.919,.175],.034)
  cone(g,gold,-.337,.83,.175,.089,.043,.14)
  ball(g,t===2?0x70faff:0xfff389,-.337,.925,.175,.088,.12,.088,8)
 }
}
function bug(g,t){
 const shell=t===4?0xc62e2e:t===5?0xff981a:0x742063
 if(t===5)g.position.y=.19
 for(let i of [-1,1]){
  for(let j=-1;j<2;j++){
   bar(g,coal,[i*.16,.34,j*.13],[i*.35,.29,j*.235],.049)
   bar(g,coal,[i*.35,.29,j*.235],[i*.42,.105,j*.31],.045,.014)
  }
  ball(g,shell,i*.134,.41,-.082,.178,.221,.319)
  if(t===5)ball(g,0xaceafa,i*.27,.6,-.13,.114,.28,.061).rotation.z=-.89*i
 }
 ball(g,coal,0,.385,.19,.241,.205,.202)
 for(let i of [-1,1]){
  ball(g,0xffcf42,i*.115,.415,.36,.059,.032,.027).rotation.z=i*.33
  bar(g,ivory,[i*.135,.311,.31],[i*.091,.222,.451],.04,.001)
  bar(g,coal,[i*.1,.48,.272],[i*.244,.663,.274],.023,.012)
  ball(g,shell,i*.244,.663,.274,.035)
 }
 if(t===6){
  cone(g,gold,0,.659,0,.238,.179,.13)
  for(let i=-1;i<=1;i++)cone(g,gold,i*.155,.776,.129,0,.066,.2)
  g.scale.setScalar(1.35)
 }
}
function figure(root,t){
 const base=group(root),body=group(root)
 cone(base,coal,0,.04,0,.35,.387,.08,28)
 cone(base,t>=4?0xff5246:types[t][2],0,.074,0,.354,.365,.037,28)
 cone(base,0x393346,0,.1,0,.315,.35,.03,28)
 if(t<4)mouse(body,t);else bug(body,t)
 merge(base);merge(body)
 return body
}
export function stage(canvas,tap){
 const R=new T.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance',preserveDrawingBuffer:true})
 R.shadowMap.enabled=true;R.shadowMap.autoUpdate=false;R.shadowMap.needsUpdate=true;R.shadowMap.type=T.PCFSoftShadowMap
 const scene=new T.Scene(),cam=new T.OrthographicCamera(-6,6,5,-5,.1,80)
 scene.add(new T.HemisphereLight(0xfffaff,0xafa2cf,1.97))
 const sun=new T.DirectionalLight(0xffe2b1,2.25);sun.position.set(-4,9,5);scene.add(sun)
 sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-7,right:7,bottom:-6,top:6,near:.1,far:24})
 sun.shadow.bias=-.00035;sun.shadow.normalBias=.018
 const rim=new T.DirectionalLight(0x98ddff,1.5);rim.position.set(3,4,-5);scene.add(rim)
 const portraits=[]
 for(let t=0;t<7;t++){
  let o=group(scene);figure(o,t);o.rotation.y=.29
  R.setSize(160,160,false);cam.position.set(0,1.54,6);cam.lookAt(0,t<4?.786:.47,0)
  cam.zoom=10;cam.updateProjectionMatrix();R.render(scene,cam)
  portraits.push(canvas.toDataURL());scene.remove(o)
 }
 const world=group(scene),decor=group(world),markers=group(world),models=group(world)
 let s,which=-1,theta=.44,goal=.44,zoom=1,width,height,top,left,scale,panX=0,panY=0,map=new Map(),glow=[],fires=[],frame=0
 let seed=1583
 const rnd=()=>((seed=seed*16807%2147483647)/2147483647),pick=a=>a[Math.floor(rnd()*a.length)]
 const loc=i=>[i%8-3.5,0,(i>>3)-2.5]
 let c=document.createElement('canvas');c.width=c.height=96;let ctx=c.getContext('2d')
 let grad=ctx.createRadialGradient(48,48,0,48,48,48);grad.addColorStop(0,'#fff');grad.addColorStop(.22,'#ffffff77');grad.addColorStop(1,'#ffffff00');ctx.fillStyle=grad;ctx.fillRect(0,0,96,96)
 const tex=new T.CanvasTexture(c)
 const missile=new T.Sprite(new T.SpriteMaterial({map:tex,color:0xffde72,blending:T.AdditiveBlending,transparent:true,depthWrite:false}))
 missile.visible=false;scene.add(missile)
 function flame(x,y,z,col){
  let m=new T.Sprite(new T.SpriteMaterial({map:tex,color:col,blending:T.AdditiveBlending,transparent:true,depthWrite:false}))
  m.position.set(x,y,z);world.add(m);glow.push(m)
 }
 function stone(g,x,z,h){
  for(let j=0;j<h;j++){
   let q=box(g,pick([0x555467,0x524767,0x786277,0x705767]),x,.135+j*.265,z,.74,.274,.7,.043)
   q.rotation.y=rnd()*.17-.08
  }
  box(g,0x918187,x,h*.264,z,.805,.151,.79,.049)
  box(g,0xb29453,x,h*.264-.092,z,.759,.056,.733)
 }
 function lamp(g,x,z){
  stone(g,x,z,2)
  cone(g,bronze,x,.7,z,.285,.145,.22,8)
  cone(g,gold,x,.8,z,.31,.31,.062,8)
  for(let i=0;i<5;i++)cone(g,i%2?0xff8b19:0xffd65c,x+rnd()*.2-.1,1,z+rnd()*.2-.1,.01,.1,.4+rnd()*.2,6).rotation.z=rnd()*.45-.225
  flame(x,1,z,0xff8a24)
  let l=new T.PointLight(0xff8025,5.8,3.8);world.add(l);l.position.set(x,1.15,z);fires.push(l)
 }
 function shrub(g,x,z,r){
  let green=which===2?[0xb34a28,0xe59124,0x8c3844,0xf6bc37]:[0x195845,0x268052,0x78aa40,0x487b38]
  for(let j=0;j<6;j++){
   let a=j*1.047
   let l=ball(g,pick(green),x+Math.sin(a)*r*.45,r*.37,z+Math.cos(a)*r*.45,r*.28,r*(.5+rnd()*.5),r*.31,6)
   l.rotation.order='YXZ';l.rotation.y=a;l.rotation.x=.55
  }
 }
 function terrain(){
  seed=102+which
  decor.children.forEach(o=>o.geometry.dispose());decor.clear()
  glow.concat(fires).forEach(o=>world.remove(o));glow=[];fires=[]
  let g=decor,water=which===1
  box(g,0x160f20,0,-.64,0,9.33,.34,7.33,.13)
  box(g,0xc88940,0,-.505,0,9.29,.093,7.29,.035)
  box(g,0x543041,0,-.334,0,9.24,.31,7.24,.061)
  box(g,0x342b39,0,-.187,0,9.2,.14,7.2,.036)
  for(let i=0;i<48;i++){
   let [x,,z]=loc(i),wall=room(s).walls.includes(i)
   let deck=water&&Math.abs(x)<1
   if(deck&&wall){
    box(g,0x1588a6,x,-.112,z,1,.134,1)
    for(let j=0;j<6;j++)box(g,pick([0x51c9d0,0x97ede5,0x2da3bf]),x+rnd()*.85-.425,-.035,z+rnd()*.67-.33,.024,.012,rnd()*.28)
    continue
   }
   let palette=[[0xb79c83,0xc2a786,0xb69b86,0xbaa08e],[0x94a799,0x879e92,0xa8ac9f],[0xba9390,0xc5a39a,0xb28b87]][which]
   let col=pick(palette)
   if(deck){
    for(let j=0;j<4;j++)box(g,pick([0x975435,0xbb8040,0xc58141]),x-.37+j*.25,-.08,z,.235,.16,.98,.017)
   }else{
    box(g,col,x,-.112,z,.97,.224,.97,.052)
    for(let j=0;j<6;j++)ball(g,pick([0x96806c,0xd2b396]),x+.8*rnd()-.4,.001,z+.8*rnd()-.4,rnd()*.034,.003,.014,5)
    for(let j of [-1,1])box(g,0xe8c898,x+.405*j,.002,z+.405*j,.045,.009,.045).rotation.y=.785
   }
   if(wall){
    if(i%3===0){
     box(g,0x93472a,x,.322,z,.735,.65,.72,.038)
     for(let a of [-1,1]){
      box(g,0xbd7639,x+a*.289,.35,z,.108,.694,.756,.018)
      box(g,0xdf9751,x,.35,z+a*.305,.78,.69,.098,.018)
      box(g,0x8e4928,x,.687,z,.79,.05,.088).rotation.y=a*.768
     }
    }else{
     stone(g,x,z,2+i%2);shrub(g,x+.12,z,.28);shrub(g,x-.27,z+.33,.24)
    }
   }
  }
  for(let sign of [-1,1]){
   for(let axis=0;axis<2;axis++){
    let n=axis?6:8
    for(let j=0;j<n;j++){
     let x=axis?sign*4.27:j-3.5,z=axis?j-2.5:sign*3.27
     box(g,pick([0x625263,0x786475,0x594b61]),x,-.048,z,axis?.51:.98,.29,axis?.98:.51,.047)
     for(let k=0;k<3;k++)if(rnd()<.8)shrub(g,x+rnd()*.48-.24,z+rnd()*.43-.22,.14+rnd()*.24)
     if(j%3===1)for(let k=0;k<3;k++)ball(g,0xffbd44,x+rnd()*.4-.2,.305,z+rnd()*.31-.15,.051,.068,.051,7)
    }
   }
   for(let j of [-1,1])lamp(g,4.18*sign,3.18*j)
  }
  let [x,,z]=loc(room(s).beacon)
  cone(g,bronze,x,.026,z,.47,.48,.049,8);cone(g,gold,x,.054,z,.41,.43,.034,8);cone(g,coal,x,.071,z,.359,.36,.025,8)
  for(let i=0;i<8;i++)box(g,gold,x+Math.sin(i*.785)*.268,.09,z+Math.cos(i*.785)*.268,.071,.025,.071).rotation.y=.785
  merge(g)
 }
 const ring=(pos,color,r=.412)=>{
  let m=new T.Mesh(cache('ring'+r,()=>new T.RingGeometry(r-.046,r,40)),new T.MeshBasicMaterial({color,side:T.DoubleSide}))
  m.rotation.x=-pi/2;m.position.set(...loc(pos));m.position.y=.103;markers.add(m)
 }
 const beacon=group(world)
 for(let a=0;a<4;a++){
  let shard=cone(beacon,0xffd673,0,0,0,.01,.105,.3,5)
  shard.position.set(Math.sin(a*1.57)*.19,0,Math.cos(a*1.57)*.19)
  shard.rotation.z=Math.PI
 }
 let core=make(beacon,new T.OctahedronGeometry(.18),gold,0,.18,0)
 core.scale.y=1.45
 merge(beacon)
 let chest=group(world)
 box(chest,0x783e26,0,.18,0,.571,.329,.43,.042)
 ball(chest,0xcb7431,0,.311,0,.29,.141,.211)
 for(let i of [-1,1])box(chest,gold,i*.197,.213,0,.057,.427,.447,.024)
 box(chest,gold,0,.237,.225,.117,.127,.033)
 merge(chest)
 const overlay=new T.MeshBasicMaterial({color:0x37f3e4,transparent:true,opacity:.26,depthWrite:false})
 const outline=new T.LineBasicMaterial({color:0x65fff6,transparent:true,opacity:.82})
 const geom=new T.PlaneGeometry(.909,.909),edges=new T.EdgesGeometry(geom)
 function set(state,moves=[],attack=[]){
  s=state;R.shadowMap.needsUpdate=true
  if(which!==s.level){panX=panY=0;goal=.44}
  if(which!==s.level||map.size>s.units.length){which=s.level;terrain();map.clear();models.clear()}
  beacon.position.set(...loc(room(s).beacon));beacon.visible=!alive(s).some(u=>u.p===room(s).beacon);chest.position.set(...loc(room(s).loot));chest.visible=s.loot
  markers.children.forEach(o=>{if(o.material!==overlay&&o.material!==outline)o.material.dispose()});markers.clear()
  for(let u of s.units){
   if(!map.has(u.id)||map.get(u.id).t!==u.t){
    if(map.has(u.id))models.remove(map.get(u.id).root)
    let root=group(models),body=figure(root,u.t)
    let angle=u.t<4?1.13:-.94;root.rotation.y=angle
    map.set(u.id,{root,body,t:u.t,angle})
   }
   let o=map.get(u.id);o.root.visible=u.hp>0
   if(!o.motion)o.root.position.set(...loc(u.p))
   if(!o.motion&&u.hp){
    let enemies=alive(s).filter(v=>(u.t<4)!==(v.t<4))
    let near=enemies.sort((a,b)=>Math.hypot(a.p%8-u.p%8,(a.p>>3)-(u.p>>3))-Math.hypot(b.p%8-u.p%8,(b.p>>3)-(u.p>>3)))[0]
    if(near&&s.round>1)o.root.rotation.y=Math.atan2(near.p%8-u.p%8,(near.p>>3)-(u.p>>3))
    else o.root.rotation.y=o.angle
   }
   if(u.hp&&u===active(s))ring(u.p,0xffec66,.474)
  }
  for(let p of moves){
   let m=new T.Mesh(geom,overlay);m.rotation.x=-pi/2;m.position.set(...loc(+p));m.position.y=.017
   m.add(new T.LineSegments(edges,outline));markers.add(m)
  }
  attack.forEach(u=>ring(u.p,0xff382a,.473))
  fit()
 }
 function fit(){
  const rect=canvas.getBoundingClientRect()
  if(!rect.width||!rect.height)return
  width=rect.width;height=rect.height;left=rect.left;top=rect.top
  if(canvas.width!==Math.floor(width*R.getPixelRatio())||canvas.height!==Math.floor(height*R.getPixelRatio())){
   R.setPixelRatio(Math.min(devicePixelRatio,1.7));R.setSize(width,height,false)
  }
  const cs=Math.abs(Math.cos(theta)),sn=Math.abs(Math.sin(theta))
  let slope=width/height>1.6?.59:width<height?.84:.71
  scale=Math.min(width/(9.66*cs+7.75*sn),height/((9.66*sn+7.75*cs)*slope+1.56))*zoom
  cam.zoom=1;cam.left=-width/scale/2;cam.right=-cam.left;cam.top=height/scale/2;cam.bottom=-cam.top
  let len=Math.sqrt(1-slope*slope)*20
  cam.position.set(Math.sin(theta)*len,20*slope+.18,Math.cos(theta)*len);cam.lookAt(0,.18,0)
  cam.left-=panX/scale;cam.right-=panX/scale;cam.top+=panY/scale;cam.bottom+=panY/scale
  cam.updateProjectionMatrix();cam.updateMatrixWorld()
 }
 new ResizeObserver(fit).observe(canvas)
 function screen(p,h=0){
  let v=new T.Vector3(...loc(p));v.y=h;v.project(cam);return [(v.x+1)*width*.5,(1-v.y)*height*.5]
 }
 const ray=new T.Raycaster()
 let drag=null,dragged=false
 canvas.style.touchAction='none'
 canvas.onpointerdown=e=>{drag=[e.clientX,e.clientY,panX,panY];dragged=false;canvas.setPointerCapture(e.pointerId)}
 canvas.onpointermove=e=>{
  if(!drag||zoom<=1)return
  let dx=e.clientX-drag[0],dy=e.clientY-drag[1]
  if(Math.abs(dx)+Math.abs(dy)<6&&!dragged)return
  dragged=true
  panX=T.MathUtils.clamp(drag[2]+dx,-(zoom-1)*width*.65,(zoom-1)*width*.65)
  panY=T.MathUtils.clamp(drag[3]+dy,-(zoom-1)*height*.65,(zoom-1)*height*.65)
  fit()
 }
 canvas.onpointerup=canvas.onpointercancel=()=>drag=null
 function adjust(i){zoom=i?Math.min(1.85,Math.max(.76,zoom+i)):1;if(zoom<=1)panX=panY=0;fit()}
 canvas.onwheel=e=>{e.preventDefault();adjust(e.deltaY>0?-.12:.12)}
 canvas.onclick=e=>{
  if(dragged)return
  let x=e.clientX-left,y=e.clientY-top
  ray.setFromCamera({x:x*2/width-1,y:1-y*2/height},cam)
  let hit=ray.intersectObjects(alive(s).map(u=>map.get(u.id).root),true)[0]
  if(hit){for(let u of alive(s))if(map.get(u.id).root.getObjectById(hit.object.id))return tap(u.p)}
  let v=new T.Vector3();ray.ray.intersectPlane(new T.Plane(new T.Vector3(0,1,0),0),v)
  if(Math.abs(v.x)<4&&Math.abs(v.z)<3)tap(Math.floor(v.x+4)+8*Math.floor(v.z+3))
 }
 let labels=document.querySelector('#labels')
 function paint(t){
  requestAnimationFrame(paint)
  if(!s)return
  let moving=false
  if(Math.abs(goal-theta)>.001){theta+=(goal-theta)*.16;fit();moving=true}
  for(let [id,o] of map){
   let {body,root,motion}=o
   if(!root.visible)continue
   const f=t*.003+id
   body.position.y=(o.t===5?.22+.06*Math.sin(f*2):0)+.012*Math.sin(f)
   body.rotation.z=.025*Math.sin(f)
   body.rotation.x=.021*Math.cos(f*.73)
   if(motion){
    moving=true
    let k=Math.min(.99999,(t-motion.start)/motion.ms),q=Math.max(0,k)*(motion.path.length-1)
    let idx=Math.floor(q),a=motion.path[idx],b=motion.path[idx+1],part=q-idx
    root.position.lerpVectors(a,b,part);root.position.y+=Math.sin(part*pi)*(motion.hit?.08:.19)
    if(!motion.hit||idx===0)root.rotation.y=Math.atan2(b.x-a.x,b.z-a.z)
    body.rotation.x=motion.hit?Math.sin(k*pi)*.38:.1;body.rotation.z=.124*Math.sin(q*pi*2)
    if(motion.target){
     missile.visible=k>.14&&k<.98
     let f=Math.max(0,(k-.14)/.84)
     missile.position.lerpVectors(motion.path[0],motion.target,f)
     missile.position.y=.63+.4*Math.sin(f*pi)
     missile.material.color.set(o.t<4?types[o.t][2]:0xff902e)
     missile.scale.setScalar(.7)
    }
    if(k>=.99999){root.position.copy(motion.path.at(-1));o.motion=null;motion.resolve()}
   }else if(o.t<4&&o===map.get(active(s)?.id))body.position.y+=.04+.035*Math.sin(t*.005)
   const l=labels.querySelector('[data-id="'+id+'"]')
   if(l){
    let v=root.position.clone();v.y+=(o.t<4?1.34:o.t===4?.88:1.16);v.project(cam)
    l.style.transform='translate(-50%,-50%) translate('+((v.x+1)*width*.5)+'px,'+((1-v.y)*height*.5)+'px)'
   }
  }
  if(!moving&&t-frame<32)return
  if(moving)R.shadowMap.needsUpdate=true
  frame=t;beacon.rotation.y=t*.0017;beacon.position.y=.48+Math.sin(t*.003)*.065
  glow.forEach((o,i)=>o.scale.setScalar(1.64+.15*Math.cos(t*.009+i)))
  overlay.opacity=.24+Math.sin(t*.003)*.044
  R.render(scene,cam)
  document.getElementById('loading')?.remove()
 }
 requestAnimationFrame(paint)
 function animate(u,points,hit=false){
  const o=map.get(u.id),p=o.root.position.clone()
  let path=[p,...points.map(i=>new T.Vector3(...loc(i)))]
  let target=hit&&p.distanceTo(path[1])>1.1?path[1]:null
  if(hit)path=[p,p.clone().lerp(path[1],.32/p.distanceTo(path[1])),p]
  return new Promise(resolve=>o.motion={start:performance.now(),target,ms:target?440:hit?310:points.length*174,resolve,path,hit})
 }
 return {set,portraits,screen,animate,turn:i=>goal+=i*pi/2,zoom:adjust}
}
export {group,box,bar,cone,ball,tube,merge,mouse,bug}
