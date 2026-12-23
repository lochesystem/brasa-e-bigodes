import * as T from './vendor.js'

const V=(...a)=>new T.Vector3(...a),C=c=>new T.Color(c),pi=Math.PI,{sin,cos,sqrt,abs,pow,max,min}=Math
let seed=2421;function rand(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
const clamp=n=>max(0,min(1,n)),smooth=n=>clamp(n)**2*(3-2*clamp(n))
function add(p,o,x=0,y=0,z=0){p.add(o);o.position.set(x,y,z);return o}
const group=(p,...xyz)=>add(p,new T.Group(),...xyz)
const mat=c=>new T.MeshStandardMaterial({color:c,roughness:.8})
const flat=c=>new T.MeshBasicMaterial({color:c})
function mesh(p,g,m,...xyz){return add(p,new T.Mesh(g,m.isMaterial?m:mat(m)),...xyz)}
const sphere=new T.SphereGeometry(1,16,10)
function ball(p,m,x,y,z,a,b=a,c=a){const o=mesh(p,sphere,m,x,y,z);o.scale.set(a,b,c);return o}
function box(p,m,x,y,z,a,b,c){return mesh(p,new T.BoxGeometry(a,b,c),m,x,y,z)}
function path(p,m,pts,rad){return mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(v=>V(...v))),10,rad,5),m)}
function geo(P,F,I){
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(F,3));if(I)g.setIndex(I);g.computeVertexNormals();return g
}
const coat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
const hair=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})
const dark=0x251416,coal=0x130f17,tan=0xb46430,cream=0xffd799
function fur(p,x,y,z,a,b,c,color,n,len=.08,dir=0){
 const g=new T.SphereGeometry(1,42,28),points=g.attributes.position,cols=[]
 function shade(u,v,t){return typeof color==='function'?color(u,v,t):C(color)}
 for(let j=0;j<points.count;j++)cols.push(...shade(points.getX(j),points.getY(j),points.getZ(j)).toArray())
 g.setAttribute('color',new T.Float32BufferAttribute(cols,3))
 let root=group(p,x,y,z)
 mesh(root,g,coat).scale.set(a,b,c)
 const P=[],F=[]
 for(let i=0;i<n*.34;i++){
  const v=rand()*2-1,l=rand()*pi*2,u=sqrt(1-v*v)*sin(l),t=sqrt(1-v*v)*cos(l)
  if(t<-.5&&dir===0)continue
  const N=V(u/a,v/b,t/c).normalize(),base=V(a*u,b*v,c*t)
  let d=dir===1?V(.18*u,-.9,.5):dir===2?V(u*.3,1,.2):V(u*1.3,v*.9-.44,-.24)
  d.addScaledVector(N,-d.dot(N)).normalize().addScaledVector(N,.36+rand()*.55)
  const W=V().crossVectors(N,d).normalize().multiplyScalar(len*(.045+rand()*.09))
  const tip=base.clone().addScaledVector(d,len*(.6+rand()*.75)).addScaledVector(W,rand()*2-1)
  let col=shade(u,v,t).multiplyScalar((.22+rand()*1.05)*(.74+.5*v-.25*u+.45*(1-abs(t))))
  P.push(...base.clone().sub(W).toArray(),...base.add(W).toArray(),...tip.toArray())
  F.push(...col.toArray(),...col.toArray(),...col.multiplyScalar(1.85).toArray())
 }
 mesh(root,geo(P,F),hair)
 return root
}
const tabby=(u,v,t)=>{
 let x=abs(u),side=x+.028*sin(v*14+x*9)
 let col=C(0xb36434).lerp(C(0x643626),clamp(v+.05)).lerp(C(0xe4a55e),clamp(.6-v))
 let stripe=0
 if(v>.17)stripe=max(stripe,clamp((cos(27*side+sin(6*v)*1.3)-.05)*3)*smooth((v-.18-x*.2)*5))
 if(x>.52)stripe=max(stripe,clamp((cos(23*v-10*side+1)-.18)*3)*smooth((x-.52)*6))
 if(t>.45){
 col.lerp(C(cream),clamp((-v-.23)*3))
 const eye=Math.hypot((x-.39)*1.7,(v-.08)*2)
 col.lerp(C(0xffdc9f),clamp(1-abs(eye-.52)*6)*.9)
 stripe=max(stripe,clamp(1-abs(v-.14-(x-.56)*.53)*23)*smooth((x-.48)*12))
 }
 return col.lerp(C(0x221621),stripe*.98)
}

// The head stays behind the far rim. The paw is positioned in board coordinates.
export function makeBrodie(parent){
const root=group(parent),scene=group(root)
const rig=group(scene),head=group(rig),eyes=[],ears=[]
fur(head,0,0,0,2.25,1.81,1.64,tabby,32000,.119)
const noseInk=mat(0x301a1a)
for(const s of [-1,1]){
 let ear=group(head,s*1.45,.89,-.14);ears.push([ear,s])
 const P=[],F=[],I=[]
 for(let j=0;j<=28;j++)for(let i=0;i<=36;i++){
   let v=j/28,u=i/18-1
   let width=.89*(1-v)**.68+.02
   let x=s*(v*.55+width*u),y=1.65*v-.26*u*u*(1-v),z=.58-.33*v+.33*u*u-.38*sin(v*pi)
   let edge=max(abs(u),1-5*v,v)
   P.push(x,y,z);F.push(...C(0xd88165).lerp(C(0x6c3235),1-v).lerp(C(0xf3bd83),smooth((edge-.61)*7)).lerp(C(0x3b2224),smooth((edge-.82)*7)).toArray())
   let k=j*37+i;if(i*j)I.push(k-38,k-1,k,k-38,k,k-37)
 }
 mesh(ear,geo(P,F,I),coat)
 for(let u of [-1,1])path(ear,0x492923,Array.from({length:16},(_,i)=>{
  const v=i/15;return [s*(v*.55+(.89*(1-v)**.68+.02)*u),1.65*v-.26*(1-v),.91-.33*v-.38*sin(v*pi)]
 }),.071)
 for(let i=0;i<15;i++){
 let v=rand()*.76,u=rand()>.5?1:-1,x=s*(v*.55+.74*u*(1-v)**.68)
 path(ear,0xdba77c,[[x,v*1.65,.74-v*.27],[x-s*u*.13,v*1.65+.09,.74-v*.33],[x-s*u*.26,v*1.65+.21,.7-v*.31]],.009)
 }
 fur(head,s*1.39,-.52,.84,.8,.76,.54,(u,v,t)=>C(0xe2ac78).lerp(C(0x412323),smooth((sin(v*11-u*s*4)-.42)*3)*smooth(v+1)),4400,.145)
 const eye=group(head,s*.87,.11,1.51);eye.rotation.y=s*.31;eye.rotation.z=s*.18;eyes.push(eye)
 // Convex almond-shaped cornea with a radially streaked iris.
 const ep=[],ef=[],ei=[]
 for(let j=0;j<=44;j++)for(let i=0;i<=80;i++){
  let u=i/40-1,v=j/22-1,y=v*(1-u*u)**.72,x=u+.08*s
  let a=Math.atan2(y,x),d=Math.hypot(x*.99,y*.91)
  let iris=C(0xffb729).lerp(C(0x818339),.5+.45*sin(a*23+sin(a*63))+rand()*.15).multiplyScalar((1.3-y*.73)*(.72+.38*rand()))
  iris.lerp(C(0xf8d859),smooth((.72-d)*3)).lerp(C(0x151318),smooth((d-.78)*7))
  iris.lerp(C(0x080810),smooth((.98-Math.hypot(x/.25,y/.82))*10))
  iris.lerp(C(0x151017),smooth((abs(v)-.7)*5));iris.multiplyScalar(1-.7*smooth((v-.14)*1.5))
  ep.push(u*.69,y*.43,.26*(1-u*u)*(1-v*v));ef.push(...iris.toArray())
  let k=j*81+i;if(i*j)ei.push(k-82,k-81,k,k-82,k,k-1)
 }
 mesh(eye,geo(ep,ef,ei),hair)
 for(let sign of [-1,1])path(eye,coal,Array.from({length:15},(_,i)=>{let u=i/7-1;return [u*.69,sign*.43*(1-u*u)**.72,.005]}),sign>0?.055:.034)
 ball(eye,flat(0xfff6db),-.155,.11,.248,.062,.053,.026)
 ball(eye,flat(0xfffbe3),-.055,.176,.223,.024)
 ball(eye,flat(0xffef89),.21,-.16,.204,.025,.019,.012)
}
fur(head,0,-.39,1.57,.47,.65,.35,(u,v)=>C(0xd58a4b).lerp(C(0xf4c080),clamp(-v)),2700,.052)
fur(head,0,-1.14,1.49,.67,.37,.4,cream,2800,.073)
for(let s of [-1,1]){
 fur(head,s*.46,-.82,1.69,.63,.46,.46,0xffdbac,5400,.056)
 for(let j=0;j<4;j++)for(let i=0;i<3;i++)ball(head,0x684433,s*(.4+.14*i+.05*(j%2)),-.74-.098*j,2.145-.025*i-.015*j,.023)
 for(let j=0;j<8;j++){
  const x=2.25+rand()*.68,y=(j-3.5)*.22
  path(head,flat(0xdfc9a3),[[s*.57,-.81-.023*j,2.1],[s*1.18,-.78+y*.44,2.29],[s*1.87,-.78+y*.86,2.32],[s*x,-.9+y*1.17,2.16+rand()*.22]],.007)
 }
 path(head,noseInk,[[0,-.96,2.11],[s*.23,-1.13,2.037],[s*.55,-1.22,1.88]],.023)
}
let nose=ball(head,0x9c4c42,0,-.61,2.108,.37,.22,.174);nose.geometry=sphere.clone()
let att=nose.geometry.attributes.position;for(let i=0;i<att.count;i++)att.setX(i,att.getX(i)*(.79+.48*att.getY(i)))
for(let s of [-1,1])ball(head,noseInk,s*.181,-.608,2.238,.073,.031,.04).rotation.z=s*.51
path(head,noseInk,[[0,-.79,2.14],[0,-.94,2.12],[0,-1,2.07]],.021)
const limb=(u,v,t)=>C(0xb86a33).lerp(C(0x311f21),smooth((sin(17*v+1.8*u+sin(t*3))-.01)*1.7)).lerp(C(0xeca75e),smooth((-v-.45)*1.3))
const shoulder=fur(scene,1.15,.88,-5.0,1.66,1.55,1.73,limb,6000,.11,1)
const farShoulder=shoulder.clone();scene.add(farShoulder)
const arm=fur(scene,0,0,0,.73,1,.68,limb,9300,.085,1)
const neck=fur(scene,-.83,.13,-4.89,2.35,1.98,1.45,(u,v,t)=>C(0x583320).lerp(C(0xe4b77c),smooth((t-.51)*2.4)),6500,.14,1)
const hand=group(scene)
fur(hand,0,.47,-.19,.81,.52,.76,(u,v,t)=>C(0xb86a33).lerp(C(0x522520),smooth((-t-.1)*3)*smooth(sin(t*16+u*u*2)*2)),6500,.078,1)
const claws=[]
for(let j=0;j<4;j++){
 let x=(j-1.5)*.441,z=.43-.55*x*x
 const toe=group(hand,x,.314,z-.26)
 fur(toe,0,0,.26,.314,.34-.06*abs(x),.5,(u,v,t)=>C(0xd58a4c).lerp(C(0xffd492),smooth(t*.8-v*.65)),2000,.052,1)
 ball(toe,0x583031,0,-.268,.27,.18,.075,.27)
 const claw=group(toe,0,.012,.48)
 let g=new T.TubeGeometry(new T.QuadraticBezierCurve3(V(),V(x*.08,.08,.46),V(x*.15,-.34,.60)),14,.098,10)
 let pos=g.attributes.position
 for(let i=0;i<pos.count;i++){
  let t=Math.floor(i/11)/14,d=g.parameters.path.getPointAt(t),a=V().fromBufferAttribute(pos,i).lerp(d,t*t)
  pos.setXYZ(i,a.x,a.y,a.z)
 }
 g.computeVertexNormals()
 const enamel=new T.MeshStandardMaterial({color:0xffedc9,metalness:.17,roughness:.2,emissive:0xffebc1})
 mesh(claw,g,enamel)
 const shine=ball(claw,flat(0xfffdf3),0,0,0,.01)
 claws.push({claw,toe,x,enamel,shine,g})
}
const target=group(scene)
function ring(rad,tube,col){let m=mesh(target,new T.TorusGeometry(rad,tube,8,80),flat(col));m.rotation.x=pi/2;return m}
ring(1.075,.046,0xc61a11);ring(1.08,.02,0xffb35b).position.y=.04
for(let j=0;j<4;j++)box(target,flat(0xff4621),1.09*sin(j*pi/2),.045,1.09*cos(j*pi/2),.08,.04,.24).rotation.y=j*pi/2

const strikeMark=target.clone()
const scratches=group(root)
for(let j=-1;j<=1;j++){
 const x=j*.19
 path(scratches,flat(0xffcb73),[[x-.17,0,-.42],[x,.01,0],[x+.1,.01,.43]],.024)
}
root.add(strikeMark,target,hand,arm)
const halo=add(root,new T.PointLight(0xff8b37,0,2.35))
const up=V(0,-1,0)
const step=(t,a,b)=>smooth((t-a)/(b-a))
const point=V(),base=V(),wrist=V(),offset=V(),local=V()
const yaxis=V(0,1,0)

let action=null
// The foreleg only spans the play area while controls are locked.
function pose(now,anchor,yaw,pitch,span,rest,room){
 const clock=rest?now*.001:0
 const t=action?.progress??0
 const wind=step(t,0,.24)-step(t,.58,.77)
 const hit=step(t,.58,.77)-step(t,.81,1)
 const power=wind+hit
 const lift=wind+(.45*step(t,.77,.89)*(1-step(t,.89,1)))
 const dist=span*.5
 const sy=sin(yaw),cy=cos(yaw)
 local.copy(anchor).applyAxisAngle(yaxis,-yaw)
 const lean=clamp(local.x*.085+.5)-.5
 root.visible=true
 scene.rotation.y=yaw
 scene.scale.setScalar(.88)
 const depth=dist+1.33
 scene.position.set(-sy*depth,.26,-cy*depth)
 const cant=-pitch+.29+.05*hit
 rig.position.set(.34+lean*.95,1.34+.06*cos(clock*2)-.19*hit,.14)
 head.rotation.set(cant,lean*.47,-.04+.055*sin(clock*.97)+.09*wind)
 for(let [e,s] of ears)e.rotation.z=-s*(.09+.15*pow(max(0,cos(clock*2+s)),22))
 for(let e of eyes)e.scale.y=1-.94*pow(max(0,cos(clock*1.43-1.03)),94)-.12*power
 // Keep the shoulder behind the same edge at every camera angle.
 shoulder.position.set(1.54,-.54,1.04)
 shoulder.scale.setScalar(.81)

 neck.position.set(.24,-.66,1.03)
 neck.scale.set(1.07,1.01,1.03)
 const side=local.x<-.4?-1:1
 shoulder.position.x=1.81
 farShoulder.position.set(-1.52,-.56,1.02)
 farShoulder.scale.setScalar(.79)
 base.set(1.64*side,.58,-depth+1.13).applyAxisAngle(yaxis,yaw)
 const size=room===2?.51:room===3?.55:.53
 target.position.copy(anchor);target.position.y+=.045
 target.scale.setScalar(size*(1.04+.026*sin(clock*5)))
 scratches.visible=t>.77&&t<1
 if(scratches.visible){
  scratches.position.copy(action.dest);scratches.position.y+=.09
  scratches.rotation.y=yaw+.22
  scratches.scale.setScalar(step(t,.77,.83)-step(t,.92,1))
 }
 strikeMark.visible=!!action
 point.copy(anchor)
 if(action){
  point.lerp(action.dest,step(t,.49,.77)-step(t,.805,1))
  strikeMark.position.copy(action.dest);strikeMark.position.y+=.078
  strikeMark.scale.setScalar(size*(1.36-.24*hit))
 }
 // Lift the toes well clear of the adjacent miniatures before extending.
 point.y+=.035+lift*1.51+hit*.21
 point.x-=sy*.34*wind;point.z-=cy*.34*wind
 const facing=yaw-.18*side
 hand.position.copy(point)
 hand.scale.setScalar(size*(1+.33*power))
 hand.rotation.order='YXZ'
 hand.rotation.set(.31*lift,facing,-side*.11*lift)
 arm.visible=power>.015||lift>.035
 if(arm.visible){
  wrist.copy(point).add(offset.set(0,.32,-.19).applyAxisAngle(yaxis,facing))
  const extension=step(t,0,.27)-step(t,.81,1)
  base.lerp(wrist,1-extension)
  arm.position.lerpVectors(base,wrist,.5)
  arm.quaternion.setFromUnitVectors(up,offset.copy(wrist).sub(base).normalize())
  arm.scale.set(.59,base.distanceTo(wrist)*.565,.58)
 }
 halo.position.copy(point);halo.position.y+=.7
 halo.intensity=.4+wind*1.05+hit*2
 claws.forEach(({claw,toe,x,enamel,shine,g},j)=>{
  let delay=j*.016,dt=(t-.165)*1.68-delay
  let extend=step(dt,0,.195)-step(t,.83,.985)
  let spread=wind*(.32+.68*extend)
  toe.position.x=x*(1+.17*spread)
  toe.rotation.set(-.37*spread+.15*extend,x*.42*spread,-x*.12*spread)
  claw.position.z=.41+.24*extend
  claw.rotation.x=-.91*(1-extend)+.16*extend*lift-.08*hit
  claw.visible=extend>.02
  const flex=.9-.14*hit
  claw.scale.set(1,flex,flex)
  const u=clamp((dt-.126)/.165)
  const light=sin(pi*u)
  enamel.emissiveIntensity=.095+light*.7
  shine.position.copy(g.parameters.path.getPoint(u));shine.position.y+=.09*(1-u)
  shine.scale.set(.024*light,.103*light,.035*light)
 })

}
return {pose,hide(){root.visible=false},attack(v){action=v}}
}
