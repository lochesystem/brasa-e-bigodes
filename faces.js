// Position in the supplied 4x4 UV, movement and the marks engraved on that face.
export const faces=[null,
 {x:1,y:2,steps:1,cheese:true},
 {x:0,y:1,steps:2,bow:true},
 {x:2,y:1,steps:1,bow:true,star:true},
 {x:0,y:3,steps:2,sword:true,star:true},
 {x:2,y:3,steps:3,sword:true,shield:true},
 {x:3,y:2,steps:3,sword:true,shield:true,star:true}]
const labels={bow:'arco',sword:'espada',shield:'escudo',star:'estrela',cheese:'queijo'}
export function describe(n){
 const f=faces[n]
 return f.steps+' · '+Object.keys(labels).filter(k=>f[k]).map(k=>labels[k]).join(' e ')
}
export function printFace(n){
 const f=faces[n]
 return '<i class="engraving" aria-label="'+describe(n)+'" role="img" style="background-position:'+f.x*100/3+'% '+f.y*100/3+'%"></i>'
}
