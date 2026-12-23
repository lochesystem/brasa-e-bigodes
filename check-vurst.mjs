import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {rail} from './vitality.js'
import {beginBook} from './campaign.js'
import {damage,boss} from './finale.js'
import * as T from './vendor.js'
import {GLTFLoader} from './model-loader.js'
const s=beginBook([0,1],9)
const v=s.foes.find(f=>f.captain)
v.hp=1
assert.equal(rail(s,'vurst').units[0].max,3)
v.ally=true
assert.equal(rail(s,'vurst').units[0].hp,1)
s.foes.push({kind:'c',hp:1},{kind:'r',hp:1},{kind:'f',hp:4},{kind:'s',hp:0})
assert.deepEqual(rail(s,'foes').units.map(u=>[u.hp,u.max]),[[1,2],[4,6]])
assert.equal(rail(s,'foes').count,1)
s.away={foes:[{kind:'s',hp:1}]}
assert.equal(rail(s,'other').units[0].max,2)
const x=beginBook([0,1,2,3,4,5],11)
damage(x,boss(x),1,'silk')
assert.equal(rail(x,'silk').units[0].hp,3)
assert.equal(rail(x,'fang').units[0].hp,4)
assert.equal(rail(x,'foes').count,3)
assert.equal(rail(x,'foes').units.length,0)
// Exercise the same GLTF decoder and rig as the board, omitting only the browser texture.
globalThis.self=globalThis
globalThis.createImageBitmap=async()=>({width:2048,height:2048})
const data=await readFile(new URL('Vurst.glb',import.meta.url))
const {scene,animations}=await new GLTFLoader().parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.length),'')
assert.deepEqual(animations.map(c=>c.name),['Idle','Walk','Run','Attack'])
let mesh
scene.traverse(o=>{if(o.isSkinnedMesh)mesh=o})
const pos=mesh.geometry.attributes.position
const face=[]
for(let i=0;i<pos.count;i++)if(pos.getY(i)>.765&&Math.abs(pos.getX(i))<.125&&pos.getZ(i)>.12)face.push(i)
assert(face.length>80)
const mix=new T.AnimationMixer(scene)
let worst=0
for(const clip of animations){
 const action=mix.clipAction(clip).play()
 for(let k=0;k<=32;k++){
  mix.setTime(clip.duration*k/32)
  scene.updateMatrixWorld(true)
  const anchor=mesh.getVertexPosition(face[0],new T.Vector3())
  for(const i of face){
   const expected=new T.Vector3().fromBufferAttribute(pos,i).distanceTo(new T.Vector3().fromBufferAttribute(pos,face[0]))
   worst=Math.max(worst,Math.abs(anchor.distanceTo(mesh.getVertexPosition(i,new T.Vector3()))-expected))
  }
 }
 action.stop()
}
console.log('Vurst',face.length,'face vertices, max deviation',worst)
assert(worst<.00001)
const {playCard,cardId}=await import('./chapter.js')
const h=x.team[0];x.order=[0];x.turn={}
h.items.push(cardId(14));x.foes=[boss(x)]
assert(playCard(x,h,cardId(14),damage))
assert.equal(rail(x,'fang').units[0].hp+rail(x,'silk').units[0].hp,boss(x).hp)
