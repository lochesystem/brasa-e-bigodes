import * as T from './vendor.js'

const vec=(...a)=>new T.Vector3(...a)
const oak=0x804324, brass=0xe8ad52, iron=0x46516a, steel=0xc7d9e7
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
 rod(a,.023,.065,.255,steel,0)
 box(a,.039,.07,.005,-.18,0xad3832)
 a.rotation.x=Math.PI/2
 return a
}
function weapon(id){
 const w=new T.Group()
 w.name=['Espada','Cajado','Marreta','Maça','Adaga','Arco'][id]
 if(id===5){
  const points=[[-.36,-.15],[-.29,-.059],[-.15,0],[0,0],[.15,0],[.29,-.059],[.36,-.15]]
  part(w,new T.TubeGeometry(new T.CatmullRomCurve3(points.map(([y,z])=>vec(0,y,z))),24,.013,7),oak,0)
  rod(w,.019,.115,0,iron)
  for(const sign of [-1,1])rod(w,.021,.022,sign*.063,brass)
 }else if(id===0||id===4){
  const h=id===0?.43:.208
  rod(w,.018,.16,0,oak)
  box(w,id===0?.175:.125,.026,.033,.08,brass)
  part(w,new T.OctahedronGeometry(.029),brass,-.088)
  const blade=part(w,new T.CylinderGeometry(.023,.043,h*.82,4),steel,.09+h*.41)
  blade.scale.z=.36
  part(w,new T.ConeGeometry(.023,h*.18,4),steel,.09+h*.91).scale.z=.36
 }else if(id===1){
  rod(w,.018,.99,.109,oak,.023)
  for(const y of [-.37,.51,.58])rod(w,.029,.031,y,brass)
  for(const s of [-1,1]){
   const claw=rod(w,.017,.15,.622,brass,.006)
   claw.position.x=s*.047;claw.rotation.z=-s*.53
  }
  const gem=part(w,new T.OctahedronGeometry(.069),0x77edff,.681)
  gem.scale.y=1.44;gem.material.emissive.setHex(0x16cfff)
  gem.name='Cristal'
 }else{
  const heavy=id===2,h=heavy?.426:.316
  rod(w,.021,h+.16,(h-.16)/2,oak)
  for(const y of [-.15,.086,h-.094])rod(w,.026,.029,y,brass)
  if(heavy){
   box(w,.157,.157,.294,h,iron)
   for(const sign of [-1,1]){
    box(w,.17,.17,.033,h,steel).position.z=sign*.14
    box(w,.163,.163,.018,h,brass).position.z=sign*.097
   }
   rod(w,.035,.019,h+.082,brass)
  }else{
   part(w,new T.SphereGeometry(.069,10,8),iron,h)
   for(let i=0;i<3;i++)part(w,new T.OctahedronGeometry(.101),steel,h).scale.set(1,1.05,.22)
   w.children.slice(-3).forEach((p,i)=>p.rotation.y=i*Math.PI/3)
   rod(w,.025,.05,h+.09,brass,0)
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
export function equip(root,id){
 const bone=name=>root.getObjectByName('mixamorig'+name)
 const bow=id===5,staff=id===1,heavy=id===2,knife=id===4
 const w=weapon(id),tip=new T.Group()
 root.add(w);w.add(tip);tip.position.y=staff?.681:0
 const joints=['Spine1','RightArm','RightForeArm','LeftArm','LeftForeArm'].map(bone)
 const grip=bow?'LeftHand':'RightHand'
 const fingers=['Index','Middle','Ring','Pinky'].map(f=>[1,2,3].map(n=>bone(grip+f+n)))
 const knuckles=fingers.flat().filter(Boolean)
 joints.push(...knuckles)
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
 function closeGrip(){
  if(knuckles.length!==12)return
  const hand=bone(grip)
  const point=b=>hand.worldToLocal(b.getWorldPosition(vec()))
  const across=point(fingers[0][0]).sub(point(fingers[3][0])).normalize()
  const forward=point(fingers[1][0]).normalize()
  const normal=across.clone().cross(forward).normalize()
  if(normal.dot(point(bone(grip+'Thumb3')))<0)across.negate()
  // Bend each segment around the same palm axis, independent of joint roll.
  for(const chain of fingers){
   const axis=across.clone()
   chain.forEach((joint,i)=>{
    const bend=new T.Quaternion().setFromAxisAngle(axis,[1.1,1.05,.84][i])
    joint.quaternion.premultiply(bend)
    axis.applyQuaternion(joint.quaternion.clone().invert())
   })
  }
 }
 function pose(t){
  joints.forEach((b,i)=>saved[i].copy(b.quaternion))
  const wind=smooth(t,0,.29),strike=smooth(t,.29,staff?.45:.51),reset=smooth(t,.55,1)
  const prep=wind-strike,hit=strike-reset,active=wind-reset
  const draw=smooth(t,0,.32)-smooth(t,.35,.41)
  if(bow){
   turn(0,.09*hit,-.42*active)
   turn(3,-.31-.91*active,-.36*active)
   turn(4,-.52+.32*active,-.27*active)
   turn(1,-.15-.42*draw,.58*draw)
   turn(2,-.49-1.03*draw,1.12*draw)
  }else{
   turn(0,.19*hit-.08*prep,(knife?-.19:-.39)*prep+.44*hit)
   turn(1,-.22-(heavy?1.6:knife?.14:1.04)*prep-(heavy?.64:.94)*hit,.49*hit-.14*prep,-.12*prep)
   turn(2,-.71-.42*prep+.55*hit,.14+.19*hit)
   turn(3,.32*hit-.42*prep,-.21*prep)
   turn(4,-.24-.54*prep)
  }
  closeGrip()
  w.position.copy(palm(bow?'Left':'Right'))
  if(bow){
   const nock=w.position.clone().add(vec(0,0,-.15)).lerp(palm('Right'),draw)
   strings.forEach((s,i)=>{
    const end=w.position.clone().add(vec(0,i?.36:-.36,-.15))
    s.position.lerpVectors(nock,end,.5);s.scale.y=end.distanceTo(nock)
    s.quaternion.setFromUnitVectors(vec(0,1,0),end.sub(nock).normalize())
   })
   shaft.visible=t>0&&t<.35
   const axis=w.position.clone().sub(nock).normalize()
   shaft.position.copy(nock).addScaledVector(axis,.225)
   shaft.quaternion.setFromUnitVectors(vec(0,1,0),axis)
  }else{
   const rest=[.74,.09,.45,.5,1.03][id]
   w.rotation.set(rest*(1-active)+(knife?.74:-.48)*prep+
     [1.83,1.37,1.94,1.64,1.55][id]*hit,
     (id===0?.66:id===3?.52:.09)*hit,.18*prep+(staff?.16:heavy?.55:.35)*(1-active),'YXZ')
   if(staff)w.getObjectByName('Cristal').material.emissiveIntensity=.55+3.2*active
  }
 }
 return {pose,tip,restore(){joints.forEach((b,i)=>b.quaternion.copy(saved[i]))}}
}
