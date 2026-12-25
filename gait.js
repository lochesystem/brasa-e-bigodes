import * as T from './vendor.js'
import {Walk,Run} from './gaits.js?v=86'

// Map normalized humanoid rotations to the actual bind axes of each mouse.
export function locomotion(skin,id,idle){
 skin.updateMatrixWorld(true)
 const bone=k=>skin.getObjectByName('mixamorig'+k)
 const position=b=>b.getWorldPosition(new T.Vector3())
 const basis=new Map()
 for(const k of Object.keys(Walk).slice(1,-1)){
  const b=bone(k)
  if(!b)continue
  const q=b.getWorldQuaternion(new T.Quaternion())
  if(/Arm$|Leg$/.test(k)){
   const dir=position(b.children[0]).sub(position(b)).normalize()
   const ref=/Arm$/.test(k)?new T.Vector3(k.startsWith('Left')?1:-1,0,0):new T.Vector3(0,-1,0)
   q.premultiply(new T.Quaternion().setFromUnitVectors(dir,ref))
  }else if(/Hand$/.test(k)){
   q.copy(basis.get(b.parent)).multiply(b.quaternion)
  }
  basis.set(b,q)
 }
 // Measure each foot in the model's neutral stance. The sole is not
 // parallel to the ankle-to-toe bone on these rigs.
 const neutral=new Map()
 function idleWorld(b){
  if(!b)return new T.Quaternion()
  if(!neutral.has(b)){
   const track=idle.tracks.find(t=>t.name===b.name+'.quaternion')
   const rest=track?new T.Quaternion().fromArray(track.values).normalize():b.quaternion
   neutral.set(b,idleWorld(b.parent).clone().multiply(rest))
  }
  return neutral.get(b)
 }
 return [Walk,Run].map((data,i)=>{
  // The final source sample precedes the next footfall. Interpolate back to
  // the first key instead of snapping at the repeat boundary.
  const height=[...data.height,data.height[0]]
  const times=height.map((_,j)=>data.duration*j/data.height.length),tracks=[]
  for(const [b,bind] of basis){
   const parent=(basis.get(b.parent)??b.parent.getWorldQuaternion(new T.Quaternion())).clone().invert()
   const name=b.name.slice(9),keys=data[name],values=[]
   const armed=name.startsWith(id===5?'Left':'Right')
   const hold=/Arm$|Hand$/.test(name)&&(armed||id===0)
   const rest=hold&&idle.tracks.find(t=>t.name===b.name+'.quaternion')
   const guard=rest&&new T.Quaternion().fromArray(rest.values)
   for(let j=0;j<times.length;j++){
    const q=new T.Quaternion().fromArray(keys,4*(j%data.height.length)).normalize()
    const local=parent.clone().multiply(q).multiply(bind)
    if(guard)local.slerp(guard,armed?(i?.83:.64):.48)
    local.toArray(values,4*j)
   }
   tracks.push(new T.QuaternionKeyframeTrack(b.name+'.quaternion',times,values))
  }
  if(data===Walk){
   const pose=(b,j)=>{
    const track=tracks.find(t=>t.name===b.name+'.quaternion')
    return track?new T.Quaternion().fromArray(track.values,j*4).normalize():b.quaternion.clone()
   }
   const world=(b,j)=>b?world(b.parent,j).multiply(pose(b,j)):new T.Quaternion()
   for(const side of ['Left','Right']){
    const foot=bone(side+'Foot'),thigh=bone(side+'UpLeg'),sign=side==='Left'?1:-1
    const keys=b=>tracks.find(t=>t.name===b.name+'.quaternion').values
    const forward=new T.Vector3(0,0,1)
    const flat=new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),-sign*.21).multiply(idleWorld(foot))
    for(let j=0;j<times.length;j++){
     // Keep the sagittal roll of the step without twisting the paw sideways.
     const delta=world(foot,j).multiply(basis.get(foot).clone().invert())
     const dir=forward.clone().applyQuaternion(delta)
     const pitch=Math.atan2(-dir.y,dir.z)
     const roll=pitch>0?.52*Math.tanh(pitch*.82/.52):pitch*.75
     const spread=new T.Quaternion().setFromAxisAngle(forward,sign*.049)
     const hip=world(thigh.parent,j)
     hip.clone().invert().multiply(spread).multiply(hip).multiply(pose(thigh,j)).toArray(keys(thigh),j*4)
     const sole=new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),roll).multiply(flat)
     world(foot.parent,j).invert().multiply(sole).toArray(keys(foot),j*4)
    }
   }
  }
  const hips=bone('Hips'),p=hips.position
  tracks.push(new T.VectorKeyframeTrack(hips.name+'.position',times,height.flatMap(h=>[p.x,p.y+h*.55,p.z])))
  return new T.AnimationClip(i?'Run':'Walk',data.duration,tracks)
 })
}
