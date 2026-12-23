export const loc=(m,i)=>m.pts[i].map(n=>n/96-4)
const formation=[
 [],[[0,0]],
 [[-.36,-.04],[.36,.04]],
 [[0,-.38],[-.36,.29],[.36,.29]],
 [[-.36,-.36],[.36,-.36],[-.36,.36],[.36,.36]]
]
export function seat(m,units,u){
 const [x,z]=loc(m,u.p),same=units.filter(v=>v.p===u.p)
 const a=same.indexOf(u)*Math.PI*2/same.length
 const [dx,dz]=same.length>4?[Math.cos(a)*.85,Math.sin(a)*.68]:formation[same.length][same.indexOf(u)]
 return [x+dx,z+dz]
}

// Use the same offsets as the miniatures, including two units sharing a space.
export function faceAttack(m,s,source,target){
 const units=s.team.concat(s.foes).filter(u=>u.hp)
 const [x,z]=seat(m,units,source),[a,b]=seat(m,units,target)
 if(x!==a||z!==b)source.facing=Math.atan2(a-x,b-z)
}
export function faceSpace(m,unit,p){
 const [x,z]=m.pts[unit.p],[a,b]=m.pts[p]
 if(x!==a||z!==b)unit.facing=Math.atan2(a-x,b-z)
}
