import * as T from './vendor.js'

const vec=(...a)=>new T.Vector3(...a)
const oak=0xa35b29, brass=0xe8ad52, iron=0x46516a, steel=0xc7d9e7
function part(parent,geo,color,y,x=0,z=0){
 const mesh=new T.Mesh(geo,new T.MeshStandardMaterial({color,metalness:color===oak?.04:.36,roughness:.46}))
 mesh.position.set(x,y,z)
 parent.add(mesh)
 return mesh
}
function rod(parent,r,h,y,color,top=r){
 return part(parent,new T.CylinderGeometry(top,r,h,10),color,y)
}
function box(parent,w,h,d,y,color){
 return part(parent,new T.BoxGeometry(w,h,d),color,y)
}
export function arrow(){
 const a=new T.Group()
 rod(a,.006,.45,0,oak)
 part(a,new T.OctahedronGeometry(.024),steel,.257).scale.set(1,1.68,.65)
 rod(a,.008,.028,.218,brass)
 box(a,.039,.07,.005,-.18,0xad3832)
 a.rotation.x=Math.PI/2
 return a
}
function curve(parent,coords,r,color){
 return part(parent,new T.TubeGeometry(new T.CatmullRomCurve3(coords.map(p=>vec(...p))),24,r,8),color,0)
}
function grip(w,start,n,color=0x67392d){
 for(let i=0;i<n;i++){
  const wrap=rod(w,.021,.014,start+i*.014,i%2?color:0x4a2921)
  wrap.rotation.z=.12
 }
 for(const y of [start-.009,start+.014*n])rod(w,.023,.01,y,brass)
}
function sword(w,short){
 const h=short?.248:.49,width=short?.033:.035
 grip(w,-.071,10)
 rod(w,.024,.035,-.095,iron,.019)
 part(w,new T.SphereGeometry(.026,12,8),steel,-.116).scale.set(1,.72,.73)
 const span=short?.075:.106
 curve(w,[[-span,.095,0],[-span*.63,.082,0],[0,.076,0],[span*.63,.082,0],[span,.095,0]],.012,iron)
 for(const s of [-1,1])part(w,new T.SphereGeometry(.014,10,6),brass,.095,s*span)
 rod(w,.037,.028,.081,brass,.032).scale.z=.66
 // Continuous diamond cross-section with a central ridge and honed edges.
 const rings=[[0,.93],[.08,1],[.77,.72],[.92,.37],[1,0]]
 const geo=new T.BufferGeometry(),pos=[],idx=[]
 for(const [y,k] of rings){
  for(const [x,z] of [[-1,0],[-.79,.19],[0,.36],[.79,.19],[1,0],[.79,-.19],[0,-.36],[-.79,-.19]]){
   pos.push(x*k*width,.094+y*h,z*k*width)
  }
 }
 for(let i=0;i<4;i++)for(let j=0;j<8;j++){
  const a=i*8+j,b=i*8+(j+1)%8
  idx.push(a,b,a+8,b,b+8,a+8)
 }
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setIndex(idx)
 const flat=geo.toNonIndexed();flat.computeVertexNormals()
 const blade=part(w,flat,0xd3e4ed,0)
 blade.material.roughness=.23;blade.material.metalness=.29
 for(let s of [-1,1])curve(w,[[s*width*.93,.094,0],[s*width,.094+h*.08,0],[s*width*.72,.094+h*.77,0],[s*width*.37,.094+h*.92,0],[0,.094+h,0]],.0017,0xf0f8ff)
}
let halo
function glow(parent,y,size){
 if(!halo){
  const canvas=document.createElement('canvas');canvas.width=canvas.height=128
  const ctx=canvas.getContext('2d'),gradient=ctx.createRadialGradient(64,64,0,64,64,64)
  for(const [d,c] of [[0,'#fff'],[.14,'#beffff'],[.4,'#1bbcff88'],[1,'#007aff00']])gradient.addColorStop(d,c)
  ctx.fillStyle=gradient;ctx.fillRect(0,0,128,128);halo=new T.CanvasTexture(canvas)
 }
 const s=new T.Sprite(new T.SpriteMaterial({map:halo,blending:T.AdditiveBlending,depthWrite:false}))
 s.position.y=y;s.scale.setScalar(size);parent.add(s);return s
}
export function spell(){
 const orb=new T.Group()
 glow(orb,0,.44)
 part(orb,new T.SphereGeometry(.042,12,8),0xbfeeff,0).material.emissive.setHex(0xc7ffff)
 const tail=new T.Group();orb.add(tail)
 for(let i=0;i<3;i++){
  const path=Array.from({length:39},(_,k)=>{
   const f=k/38,a=f*10+i*2.094,r=.05*Math.sin(f*Math.PI)
   return [r*Math.cos(a),r*Math.sin(a),-f*.86]
  })
  const line=curve(tail,path,.004,i===0?0xeaffff:0x68dfff)
  line.material.emissive.setHex(i===0?0xafffff:0x128bff)
 }
 const dust=new T.BufferGeometry()
 dust.setAttribute('position',new T.Float32BufferAttribute(Array.from({length:42},(_,i)=>[.054*Math.cos(i*23),.05*Math.sin(i*7),-i*.026]).flat(),3))
 tail.add(new T.Points(dust,new T.PointsMaterial({size:.013,color:0xb1faff,transparent:true,depthWrite:false})))
 orb.userData.fly=(f,d)=>{tail.rotation.z=f*5;tail.scale.z=Math.min(1,d*f*.91)}
 return orb
}
function weapon(id){
 const w=new T.Group()
 w.name=['Espada','Cajado','Marreta','Maça','Adaga','Arco'][id]
 if(id===5){
  const points=[[-.36,-.15],[-.29,-.059],[-.15,0],[0,0],[.15,0],[.29,-.059],[.36,-.15]]
  part(w,new T.TubeGeometry(new T.CatmullRomCurve3(points.map(([y,z])=>vec(0,y,z))),24,.013,7),oak,0)
  grip(w,-.052,8,0x336443)
  for(const sign of [-1,1])rod(w,.021,.022,sign*.063,brass)
 }else if(id===0||id===4){
  sword(w,id===4)
 }else if(id===1){
  curve(w,[[0,-.36,0],[.008,.04,0],[-.012,.42,0],[0,.54,0],[.013,.59,0]],.019,oak)
  grip(w,-.091,14,0x923c2d)
  for(const y of [-.355,.525,.562])rod(w,.026,.021,y,brass)
  for(const s of [-1,1]){
   curve(w,[[0,.565,0],[s*.066,.61,0],[s*.078,.684,0],[s*.053,.728,0]],.012,brass)
   part(w,new T.SphereGeometry(.014,8,6),brass,.728,s*.053)
  }
  const gem=part(w,new T.OctahedronGeometry(.064),0x50dfff,.673)
  gem.scale.y=1.4;gem.material.emissive.setHex(0x16cfff);gem.name='Cristal'
  glow(w,.68,.28).name='Aura'
 }else{
  const heavy=id===2,h=heavy?.426:.316
  grip(w,-.128,14)
  rod(w,.019,h+.16,(h-.16)/2,oak)
  for(const y of [-.15,.086,h-.094])rod(w,.026,.029,y,brass)
  if(heavy){
   const head=part(w,new T.CylinderGeometry(.108,.108,.276,8,1,false,Math.PI/8),iron,h)
   head.rotation.x=Math.PI/2
   for(const side of [-1,1]){
    part(w,new T.OctahedronGeometry(.042),brass,h,side*.1).scale.x=.42
    for(const z of [-.083,.083])part(w,new T.SphereGeometry(.012,8,6),steel,h,side*.1,z)
   }
   for(const sign of [-1,1]){
    const end=part(w,new T.CylinderGeometry(.114,.108,.04,8,1,false,Math.PI/8),steel,h,0,sign*.143)
    end.rotation.x=sign*Math.PI/2
    part(w,new T.CylinderGeometry(.111,.111,.017,8,1,false,Math.PI/8),brass,h,0,sign*.103).rotation.x=Math.PI/2
   }
   rod(w,.035,.019,h+.082,brass)
  }else{
   part(w,new T.SphereGeometry(.069,10,8),iron,h)
   for(let i=0;i<3;i++)part(w,new T.OctahedronGeometry(.101),steel,h).scale.set(1,1.05,.22)
   w.children.slice(-3).forEach((p,i)=>p.rotation.y=i*Math.PI/3)
   rod(w,.025,.05,h+.09,brass,0)
   for(const y of [h-.084,h+.084])rod(w,.04,.017,y,brass)
  }
 }
 return w
}
function smooth(t,a,b){
 const f=Math.max(0,Math.min(1,(t-a)/(b-a)))
 return f*f*(3-2*f)
}
// Apply offsets in miniature coordinates. Remove them before the next mixer
// sample so partial tracks and paused poses never accumulate rotations.
// Build the fading ribbon from the actual path of the weapon in model space.
function sweep(root,w,id){
 const history=[],length=[.584,0,.43,.401,.342][id]
 const geo=new T.BufferGeometry(),pos=new T.Float32BufferAttribute(new Float32Array(3*3*12),3)
 const indices=[],colors=[]
 for(let i=0;i<12;i++){
  const k=i*3,fade=(1-i/11)**1.3
  colors.push(1,1,1,0, .7,.91,1,.21*fade, 1,1,1,fade)
  if(i<11)for(let j=k;j<k+2;j++)indices.push(j,j+1,j+3,j+1,j+4,j+3)
 }
 geo.setIndex(indices);geo.setAttribute('position',pos);geo.setAttribute('color',new T.Float32BufferAttribute(colors,4))
 const trail=new T.Mesh(geo,new T.MeshBasicMaterial({vertexColors:true,color:id===2||id===3?0xffaf51:0xcbecff,side:T.DoubleSide,transparent:true,depthWrite:false}))
 root.add(trail);trail.frustumCulled=false
 return t=>{
  trail.visible=false
  if(t<.24||t>.69){history.length=0;return}
  if(history.length&&history[0].t>=t)history.length=0
  const point=k=>vec(0,k*length,0).applyQuaternion(w.quaternion).add(w.position)
  history.unshift({t,inner:point(.54),outer:point(1)})
  while(history.length>1&&history.at(-1).t<t-.19)history.pop()
  if(history.length<2)return
  const a=new T.CatmullRomCurve3(history.map(h=>h.inner)),b=new T.CatmullRomCurve3(history.map(h=>h.outer))
  for(let i=0;i<12;i++){
   const f=i/11,p=a.getPoint(f),q=b.getPoint(f)
   pos.setXYZ(i*3,p.x,p.y,p.z);p.lerp(q,.963)
   pos.setXYZ(i*3+1,p.x,p.y,p.z);pos.setXYZ(i*3+2,q.x,q.y,q.z)
  }
  pos.needsUpdate=true;trail.visible=true
  trail.material.opacity=.78*smooth(t,.28,.4)*(1-smooth(t,.49,.67))
 }
}
export const attackMs=[850,1420,1100,900,660,1360]
export const release=[0,.49,0,0,0,.48]
function buttonShield(){
 const shield=new T.Group()
 shield.name='Escudo de botão'
 const button=new T.Group(),coin=new T.Group()
 shield.add(button,coin)
 coin.visible=false
 shield.userData.variant=isCoin=>{
  coin.visible=isCoin;button.visible=!isCoin
  shield.name=isCoin?'Escudo de moeda':'Escudo de botão'
 }
 part(coin,new T.CircleGeometry(.204,48),0xb57928,0,0,.031)
 part(coin,new T.CircleGeometry(.153,48),0x885026,0,0,.034)
 for(let i=0;i<8;i++){
  const a=i*Math.PI/4,r=i%2?.08:.115
  const ray=part(coin,new T.OctahedronGeometry(.031),0xfbd678,r*.54*Math.cos(a),r*.54*Math.sin(a),.051)
  ray.scale.y=r*16;ray.rotation.z=-a
 }
 part(coin,new T.SphereGeometry(.046,16,10),0xffd885,0,0,.055)
 const disc=(r,h,z,color)=>{
  const m=rod(shield,r,h,0,color)
  m.rotation.x=Math.PI/2;m.position.z=z
  return m
 }
 disc(.214,.038,0,0x63321e)
 disc(.209,.015,.022,0x233c55)
 for(const r of [.205,.163,.09])part(shield,new T.TorusGeometry(r,r>.19?.012:.005,8,48),brass,0,0,.032)
 for(let i=0;i<12;i++){
  const a=i*Math.PI/6
  part(shield,new T.SphereGeometry(.009,8,6),brass,.183*Math.sin(a),.183*Math.cos(a),.033)
 }
 for(const x of [-.039,.039])for(const y of [-.039,.039]){
  part(button,new T.TorusGeometry(.019,.004,6,20),brass,y,x,.034)
  part(button,new T.CircleGeometry(.018,20),0x171219,y,x,.032)
 }
 for(const sign of [-1,1])curve(button,[vec(-.039,.039*sign,.036),vec(0,0,sign>0?.071:.052),vec(.039,-.039*sign,.036)],.009,0xc45332)
 box(shield,.025,.13,.04,0,0,-.043,oak)
 return shield
}
export function equip(root,id){
 const bone=name=>root.getObjectByName('mixamorig'+name)
 const bow=id===5,staff=id===1,heavy=id===2,knife=id===4
 const shield=id===0?buttonShield():null
 if(shield){shield.scale.setScalar(.94);shield.visible=false;root.add(shield)}
 const w=weapon(id),tip=new T.Group()
 root.add(w);w.add(tip);tip.position.y=staff?.681:0
 const trail=bow||staff?null:sweep(root,w,id)
 const joints=['Spine1','RightArm','RightForeArm','LeftArm','LeftForeArm'].map(bone)
 const grip=bow?'LeftHand':'RightHand'
 const fingers=['Index','Middle','Ring','Pinky'].map(f=>[1,2,3].map(n=>bone(grip+f+n)))
 const drawFingers=bow||shield?['Index','Middle','Ring','Pinky'].map(f=>[1,2,3].map(n=>bone((bow?'RightHand':'LeftHand')+f+n))):[]
 joints.push(...drawFingers.flat().filter(Boolean))
 const knuckles=fingers.flat().filter(Boolean)
 joints.push(...knuckles)
 const thumb=bone(grip+'Thumb2')
 if(thumb)joints.push(thumb)
 joints.push(bone(grip))
 const hips=bone('Hips'),base=hips.position.clone()
 const legs=['Left','Right'].map(side=>['UpLeg','Leg','Foot'].map(k=>bone(side+k)))
 joints.push(hips,bone('Neck'),bone('Spine'),...legs.flat())
 const saved=joints.map(b=>b.quaternion.clone())
 const strings=bow?[-1,1].map(()=>rod(root,.0025,1,0,0xffefca)):[]
 const shaft=bow?arrow():null
 if(shaft)root.add(shaft)
 const local=o=>root.worldToLocal(o.getWorldPosition(vec()))
 function palm(side){
  return local(bone(side+'Hand')).lerp(local(bone(side+'HandMiddle1')),.9)
 }
 function turn(i,x,y=0,z=0){
  const b=joints[i]
  const q=b.parent.getWorldQuaternion(new T.Quaternion()).invert().multiply(root.getWorldQuaternion(new T.Quaternion()))
  const r=new T.Quaternion().setFromEuler(new T.Euler(x,y,z,'YXZ'))
  b.quaternion.premultiply(q.clone().multiply(r).multiply(q.invert()))
 }
 function closeGrip(fingers,grip,thumb,weight=1){
  if(!weight||fingers.flat().filter(Boolean).length!==12)return
  const hand=bone(grip)
  const point=b=>hand.worldToLocal(b.getWorldPosition(vec()))
  const across=point(fingers[0][0]).sub(point(fingers[3][0])).normalize()
  const forward=point(fingers[1][0]).normalize()
  const normal=across.clone().cross(forward).normalize()
  if(normal.dot(point(bone(grip+'Thumb3')))<0)across.negate()
 if(thumb){
   const target=point(fingers[0][0]).sub(point(thumb)).normalize()
   const axis=point(bone(grip+'Thumb3')).sub(point(thumb)).normalize()
   const offset=new T.Quaternion().setFromUnitVectors(axis,target)
   const parent=thumb.parent.quaternion
   thumb.quaternion.premultiply(parent.clone().invert().multiply(new T.Quaternion().slerp(offset,.62)).multiply(parent))
  }
  // Bend each segment around the same palm axis, independent of joint roll.
  for(const chain of fingers){
   const axis=across.clone()
   chain.forEach((joint,i)=>{
    const bend=new T.Quaternion().setFromAxisAngle(axis,weight*[1.1,1.05,.84][i])
    joint.quaternion.premultiply(bend)
    axis.applyQuaternion(joint.quaternion.clone().invert())
   })
  }
 }
 // Solve both legs from the sampled pose, preserving ankle orientation on contact.
 function stepInto(t,prep,hit,stance){
  const plant=smooth(t,0,.29)-smooth(t,.69,1)
  const lift=Math.sin(Math.PI*plant)
  const depth=heavy?.056:knife?.049:.034
  const length=legs[0][1].position.length()+legs[0][2].position.length()
  const stride=length*(bow||staff?.29:.36)
  const targets=legs.map(([,,foot])=>[local(foot),foot.getWorldQuaternion(new T.Quaternion())])
  hips.position.y-=plant*depth+.038*stance
  hips.position.z+=stride*(.24*plant+.36*hit-.14*prep)
  function aim(b,end,target){
   const p=local(b),from=local(end).sub(p).normalize()
   const r=new T.Quaternion().setFromUnitVectors(from,target.clone().sub(p).normalize())
   const q=b.parent.getWorldQuaternion(new T.Quaternion()).invert().multiply(root.getWorldQuaternion(new T.Quaternion()))
   b.quaternion.premultiply(q.clone().multiply(r).multiply(q.invert()))
  }
  legs.forEach(([thigh,knee,foot],i)=>{
   const [goal,orientation]=targets[i],start=local(thigh)
   goal.x+=(i?-1:1)*(.024*plant+.051*stance)
   goal.z+=(i?1:-1)*(shield?.visible?-.054:.068)*stance+stride*plant*(i?-.17:1)
   goal.y+=i?.025*hit:.045*lift
   const dir=goal.clone().sub(start),a=knee.position.length(),b=foot.position.length()
   const d=Math.min(dir.length(),a+b-.00001),along=(a*a-b*b+d*d)/(2*d)
   dir.normalize()
   const pole=vec(i?-.28:.28,0,1)
   pole.addScaledVector(dir,-pole.dot(dir)).normalize()
   const pivot=start.addScaledVector(dir,along).addScaledVector(pole,Math.sqrt(Math.max(0,a*a-along*along)))
   const weight=smooth(plant+stance,0,.48)
   const before=thigh.quaternion.clone(),shin=knee.quaternion.clone()
   aim(thigh,knee,pivot);aim(knee,foot,goal)
   thigh.quaternion.slerp(before,1-weight);knee.quaternion.slerp(shin,1-weight)
   foot.quaternion.copy(knee.getWorldQuaternion(new T.Quaternion()).invert().multiply(orientation))
   turn(joints.indexOf(foot),i?.33*hit:-.12*lift)
  })
  turn(joints.indexOf(bone('Spine')),.08*hit-.045*prep,.09*(hit-prep))
  turn(joints.indexOf(bone('Neck')),-.19*hit+.07*prep,bow?.37*plant:.21*prep-.36*hit)
 }
 function pose(t,idle,walk){
  base.copy(hips.position)
  joints.forEach((b,i)=>saved[i].copy(b.quaternion))
  const wind=smooth(t,0,.29),strike=smooth(t,.29,staff?.45:.51),reset=smooth(t,.55,1)
  const prep=wind-strike,hit=strike-reset,active=wind-reset
  const draw=smooth(t,.04,.39)-smooth(t,release[id],.535)
  const carry=(id===0||knife||id===3)?smooth(walk,0,1)*(1-active):0
  const stance=id===0?idle*(1-smooth(t,0,.25)+smooth(t,.72,1)):0
  if(stance||t>0&&t<1)stepInto(t,prep,hit,stance)
  if(bow){
   turn(0,.055*hit,-.42*active)
   turn(3,-.31-.91*active,-.36*active)
   turn(4,-.52+.32*active,-.27*active)
   turn(1,-.15-.53*active+.41*draw,.76*draw)
   turn(2,-.49-.7*active-.74*draw,1.19*draw)
  }else if(id===0){
   const guard=shield.visible,twist=(guard?-.17:.34)*stance
   turn(0,.25*hit-.09*prep+.08*stance,-.22*prep+.43*hit+twist)
   turn(joints.indexOf(bone('Neck')),-.06*stance,-twist*.87)
   turn(1,-.52+.49*carry-.76*prep-.49*hit+.1*stance,.3-.3*carry-.59*prep+.23*hit-.38*stance,-.09*prep-.14*stance-.16*carry)
   turn(2,-1.02+.9*carry-.2*prep+.84*hit+.41*stance,.38-.38*carry-.22*prep-.24*hit-.29*stance)
   if(guard){
    turn(3,-.34+.64*hit,-.12,.21+.19*hit)
    turn(4,-.77+.31*hit,-.38)
    shield.rotation.set(-.07,.67+.42*hit-.13*prep,0,'YXZ')
    closeGrip(drawFingers,'LeftHand',null,.92)
    shield.position.copy(palm('Left')).add(vec(0,0,.065).applyQuaternion(shield.quaternion))
   }else{
    turn(3,.23*hit+.22*stance,-.08,.77*stance+.12*active)
    turn(4,-.16-.14*active,-.06)
   }
  }else{
   turn(0,.19*hit-.08*prep,(knife?-.19:-.39)*prep+.44*hit)
   turn(1,-.22+.2*carry-(heavy?1.6:knife?.14:1.04)*prep-(heavy?.64:.94)*hit,.49*hit-.14*prep,-.12*prep-.18*carry)
   turn(2,-.71+.59*carry-.42*prep+.55*hit,.14+.19*hit-.14*carry)
   turn(3,.32*hit-.42*prep,-.21*prep)
   turn(4,-.24-.54*prep)
  }
  closeGrip(fingers,grip,thumb)
  if(bow)closeGrip(drawFingers,"RightHand",null,.82*draw)
  w.position.copy(palm(bow?'Left':'Right'))
  if(bow){
   const nock=w.position.clone().add(vec(0,0,-.15)).lerp(palm('Right'),draw)
   strings.forEach((s,i)=>{
    const end=w.position.clone().add(vec(0,i?.36:-.36,-.15))
    s.position.lerpVectors(nock,end,.5);s.scale.y=end.distanceTo(nock)
    s.quaternion.setFromUnitVectors(vec(0,1,0),end.sub(nock).normalize())
   })
   shaft.visible=t<release[id]||t>.8
   shaft.scale.setScalar(t<release[id]?1:smooth(t,.8,1))
   const axis=w.position.clone().sub(nock).normalize()
   shaft.position.copy(nock).addScaledVector(axis,.225)
   shaft.quaternion.setFromUnitVectors(vec(0,1,0),axis)
  }else{
   const rest=[.74,.09,.45,.5,1.03][id]
   w.rotation.set(rest*(1-active)+(knife?.74:-.48)*prep+
     [1.83,1.37,1.94,1.64,1.55][id]*hit,
     (id===0?.66:id===3?.52:.09)*hit,.18*prep+(staff?.16:heavy?.55:.35)*(1-active),'YXZ')
   if(staff){
    w.getObjectByName('Cristal').material.emissiveIntensity=.42+2.3*active
    w.getObjectByName('Aura').scale.setScalar(.28+.34*prep+.14*hit)
   }
   if(id===0){
    // The cutting edge follows the descending diagonal, with the point ahead.
    const axis=vec(-.53,.68,.53).lerp(vec(-.49,.54,.69),stance).lerp(vec(-.61,.78,.1),prep)
    axis.lerp(vec(.24,-.42,.88),hit).normalize()
    const normal=vec(.76,.52,.39)
    const edge=axis.clone().cross(normal).normalize()
    w.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(edge,axis,edge.clone().cross(axis)))
    w.rotateY(.72*(1-hit))
   }
   // Lower the grip alongside the thigh, keeping the long blade clear of the floor.
   if(carry){
    const swing=w.position.z-.04
    const down=id===0?Math.min(.73,(w.position.y-.069)/.584):knife?.84:.82
    const yaw=(knife?-.56:-.48)+.36*swing
    const low=new T.Quaternion().setFromEuler(new T.Euler(Math.acos(-down),yaw,.025,'YXZ'))
    const axis=vec(0,1,0).applyQuaternion(w.quaternion)
    const target=vec(0,1,0).applyQuaternion(low)
    w.quaternion.premultiply(new T.Quaternion().slerp(new T.Quaternion().setFromUnitVectors(axis,target),carry))
   }
   if(id===0||carry){
    const hand=bone(grip),across=local(fingers[0][0]).sub(local(fingers[3][0])).normalize()
    const axis=vec(0,1,0).applyQuaternion(w.quaternion)
    const correction=new T.Quaternion().setFromUnitVectors(across,axis)
    const q=hand.parent.getWorldQuaternion(new T.Quaternion()).invert().multiply(root.getWorldQuaternion(new T.Quaternion()))
    const bend=new T.Quaternion().slerp(correction,(id===0?1:carry)*Math.min(.9,1.08/Math.max(.001,across.angleTo(axis))))
    hand.quaternion.premultiply(q.clone().multiply(bend).multiply(q.invert()))
    w.position.copy(palm('Right'))
   }
   trail?.(t)
  }
 }
 return {pose,tip,shield,restore(){hips.position.copy(base);joints.forEach((b,i)=>b.quaternion.copy(saved[i]))}}
}
