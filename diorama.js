import {arrow,spell,attackMs,release} from './arms.js?v=89'
import {makeBrodie} from './brodie.js?v=50'
import {cue} from './sound.js?v=82'
import {effectFor} from './status-fx.js?v=41'
import {correnteza} from "./rio.js?v=83"
import {leg as lightLeg} from './lantern.js?v=29'
import {kind,types} from './encounters.js?v=37'
import * as T from './vendor.js'
import {group,box,bar,cone,ball,tube,merge,mouse,bug} from './art.js?v=7'
import {cards} from './search.js?v=39'
import {maps,canUse} from './chapter.js?v=37'
const pi=Math.PI, tau=2*pi, ink=0x221828,iron=0x475269,steel=0xa8b2be,oak=0x663726,brass=0xba7137,gold=0xf8b548,ivory=0xffe69b
const hue=[0xff493b,0xf9cd68,0xff952b,0xc594ff,0x62d3af,0xdc4436,0xe33328,0x81c548,0x9b63c5,0xec773d,0xd9b126]
import {loc,seat} from './piece80.js'
import {lineToken,illustrateLine} from './line80.js'
// Shared by the WebGL and illustrated boards. Occupancy only changes position.
const largeBase=1.12
const pawnSize=t=>t===5?.70:t===6?.62:.85
// Chapter X. Keep one set of meshes for the whole room, even during camera moves.
function forgeMechanism(m){
 const root=new T.Group(),[x,z]=loc(m,5)
 const pipe=group(root,x,.028,z)
 // A low, inset pipe and two brass bands under the arriving party.
 box(pipe,0x49261c,0,0,0,1.19,.04,.83,.02)
 for(let j=-3;j<=3;j++)box(pipe,j===0?0xc88041:0x90512c,0,.013, j*.108,1.24,.04,.105)
 for(const dx of [-.5,.48]){
  box(pipe,brass,dx,.036,0,.12,.05,.88)
  for(const dz of [-.34,.34])cone(pipe,gold,dx,.078,dz,.04,.04,.03,6)
 }
 for(let i=0;i<7;i++)box(pipe,iron,-.25+i*.08,.062,-.41+i*.13,.18,.054,.095,.02).rotation.y=i%2?.48:-.48
 const wheel=group(root,-2.05,.092,3.04)
 for(const [r,y,c] of [[1.09,0,ink],[1,.06,brass],[.87,.085,0x482a21],[.34,.12,iron],[.17,.17,gold]])cone(wheel,c,0,y,0,r,r,.085,28)
 for(let j=0;j<16;j++){
  const spoke=group(wheel);spoke.rotation.y=j*pi/8
  box(spoke,0x8b5330,0,.04,1.06,.22,.19,.22,.022)
  if(j%2===0)box(spoke,brass,0,.132,.58,.094,.07,.64)
 }
 const clock=group(root,-2.05,.32,3.04)
 cone(clock,iron,0,.04,0,.41,.37,.23,16)
 cone(clock,gold,0,.16,0,.34,.35,.07,24)
 cone(clock,0xffe9ae,0,.205,0,.284,.284,.035,24)
 bar(clock,ink,[0,.24,0],[0,.24,-.22],.021)
 bar(clock,0x982812,[0,.24,0],[.145,.24,0],.028)
 ball(clock,0xb81509,0,.255,0,.052)
 const rubble=group(root,-2.05,.07,3.04)
 wheel.scale.set(.72,.9,.72);rubble.scale.set(.66,1,.66)
 for(let i=0;i<15;i++){
  const a=i*2.4,r=.21+.32*(i%4)
  const chip=box(rubble,i%3===0?0xfb692a:0x53362a,Math.cos(a)*r,.045,Math.sin(a)*r*.62,.2,.12,.32,.022)
  chip.rotation.y=a;chip.rotation.z=.22*(i%3)
 }
 return {root,update(state){
  wheel.visible=state!=='spent';clock.visible=state==='planted';rubble.visible=!wheel.visible
 },tick(t){if(wheel.visible)wheel.rotation.y=t*.00032}}
}

function pawn(i){
 const root=new T.Group(),base=group(root),body=group(root)
 cone(base,ink,0,.05,0,.4,.42,.1,32)
 cone(base,i===7?brass:i>4?0xac2834:brass,0,.102,0,.4,.41,.052,32)
 cone(base,hue[i]??0xb51c26,0,.138,0,.375,.399,.045,32)
 cone(base,0x292434,0,.161,0,.33,.35,.025,32)
 for(let j=0;j<12;j++)ball(base,ivory,Math.sin(j*pi/6)*.369,.154,Math.cos(j*pi/6)*.369,.014,.013,.014,6)
 if(i===11){
  const fur=0x42342e
  ball(body,fur,0,.53,-.17,.38,.49,.46)
  ball(body,fur,0,.94,.13,.47,.41,.395)
  for(const a of [-1,1]){
   cone(body,fur,.275*a,1.31,.06,.012,.21,.45,3).rotation.z=-a*.26
   ball(body,0xdcc962,.19*a,.97,.477,.099,.078,.045)
   ball(body,ink,.19*a,.97,.514,.021,.065,.015)
   ball(body,ivory,.092*a,.824,.5,.119,.091,.074)
   ball(body,ivory,.24*a,.26,.31,.122,.102,.159)
   for(let j=0;j<3;j++)bar(body,ivory,[a*.1,.82,.55],[a*.59,.8+j*.066,.52],.008)
  }
  ball(body,0xdf9380,0,.888,.568,.066,.042,.039)
  tube(body,fur,[[0,.33,-.4],[.4,.48,-.56],[.62,.94,-.47],[.45,1.02,-.42]],.072)
 }else if(i===8){
  ball(body,0x572563,0,.47,-.13,.33,.32,.38)
  ball(body,ink,0,.4,.26,.25,.21,.22)
  for(const side of [-1,1]){
   ball(body,0xff4d2c,.1*side,.44,.45,.05)
   for(let j=0;j<4;j++){
    const z=(j-1.5)*.16
    bar(body,ink,[0,.33,z],[side*.46,.57,z*1.9],.05)
    bar(body,0x562758,[side*.46,.57,z*1.9],[side*.6,.16,z*2.4],.038,.012)
   }
  }
 }else if(i===9){
  for(let j=0;j<8;j++){
   const z=.48-j*.14,x=Math.sin(j*.85)*.17,y=.32+.24*Math.exp(-j)
   ball(body,j%2?0x9c3722:0xcb5426,x,y,z,.18,.16,.14)
   for(const side of [-1,1])bar(body,gold,[x,y,z],[x+.29*side,.17,z-.05],.035,.014)
  }
 }else if(i===6||i===10)bug(body,4)
 else if(i===0||i===1||i===3){
  mouse(body,[0,2,0,3][i])
  if(i===3){
   for(const o of body.children)if(o.material){
    let c=o.material.color.getHex()
    if(c===0xffbc44||c===0xe88439){o.material=o.material.clone();o.material.color.set(c===0xffbc44?0x7950bb:0xd6c5c0)}
   }
   ball(body,0x8060ce,0,.943,0,.315,.065,.293)
  }
 }
 else{
  const rat=i===5,c=rat?0x333041:i===4?0x314b4a:0x864025,fur=rat?0x666175:i===2?0x858698:0x94725a
  mouse(body,3)
  body.children.slice(-10).forEach(o=>body.remove(o))
  for(let o of body.children)if(o.material){
   const hex=o.material.color.getHex()
   if(hex===0xffbc44||hex===0xe88439||hex===0xff9985){
    o.material=o.material.clone();o.material.color.set(hex===0xffbc44?c:hex===0xe88439?fur:0xd7827a)
   }
  }
  if(rat){
   ball(body,iron,0,.94,-.044,.341,.233,.33)
   cone(body,ink,0,.955,0,.345,.361,.064)
   cone(body,brass,0,.982,0,.351,.354,.03)
   cone(body,steel,0,1.2,-.018,0,.096,.233,8)
   for(let a of [-1,1]){
    box(body,ink,.14*a,.86,.257,.17,.043,.043).rotation.z=.38*a
    ball(body,0xff3526,.137*a,.8,.264,.041,.027,.015)
    cone(body,ivory,.056*a,.612,.305,.033,0,.106,7)
   }
   ball(body,0xae2228,0,.54,0,.29,.076,.269)
   ball(body,iron,.3,.415,.267,.19,.209,.078)
   ball(body,0xbd2829,.3,.415,.30,.154,.175,.071)
   cone(body,steel,-.33,.723,.21,.075,.02,.55,4).rotation.z=.23
   bar(body,brass,[-.39,.46,.21],[-.16,.51,.21],.038)
  }else if(i===2){
   ball(body,0x5a3229,0,.955,0,.307,.09,.292)
   ball(body,gold,0,.957,.285,.07)
   bar(body,oak,[-.246,.19,.302],[-.507,1.011,.314],.047)
   box(body,iron,-.49,.963,.314,.516,.229,.26,.035).rotation.z=.19
   for(let a of [-1,1])box(body,steel,-.49+.215*a,.963+.04*a,.314,.08,.247,.275,.02).rotation.z=.19
  }else{
   ball(body,c,0,.937,-.086,.355,.246,.33)
   cone(body,c,0,1.116,-.14,.055,.31,.297).rotation.x=-.34
   for(let a of [-1,1]){
    cone(body,steel,.31*a,.63,.23,0,.069,.34,4).rotation.z=-a*.32
    box(body,gold,.255*a,.478,.23,.19,.035,.06)
   }
  }
 }
 body.position.y=.058
 merge(body);merge(base)
 return root
}
function lantern(g,x,y,z,lamps){
 const a=group(g,x,y,z)
 cone(a,ink,0,.04,0,.158,.206,.083,8)
 cone(a,brass,0,.116,0,.15,.133,.08,8)
 cone(a,0xffc44a,0,.335,0,.132,.11,.403,8)
 for(let j=0;j<4;j++)bar(a,ink,[Math.sin(j*pi/2)*.135,.13,Math.cos(j*pi/2)*.135],[Math.sin(j*pi/2)*.14,.53,Math.cos(j*pi/2)*.14],.018)
 cone(a,ink,0,.585,0,.056,.205,.17,8)
 ball(a,gold,0,.71,0,.045)
 lamps.push([x,y+.35,z])
}
function detail(g,k,lamps){
 const z=-3.94,stone=[0x534858,0x514653,0x615463,0x443f52]
 for(let side of [-1,1]){
  for(let i=0;i<11;i++){
   let t=(i-5)*.7
   if(k!==3&&side===1){
    box(g,stone[i%4],t,.19,z,.69,.48,.295,.035)
    if(k===0||k===1)box(g,stone[(i+1)%4],t,.593,z,.69,.31,.286,.03)
   }
   box(g,k===3?0x464835:stone[(i+2)%4],side*3.963,.083,t,.228,.248,.686,.038)
  }
  for(let end of [-1,1]){
   const x=side*3.96,v=end*3.96
   box(g,ink,x,.04,v,.58,.29,.58,.055)
   box(g,brass,x,.209,v,.56,.075,.56,.038)
   box(g,oak,x,.285,v,.467,.096,.467,.035)
   if(end<0){
    box(g,iron,x,.625,v,.483,.8,.476,.03)
    box(g,brass,x,1,v,.576,.113,.576,.02)
    lantern(g,x,1.05,v,lamps)
   }else{
    cone(g,gold,x,.367,v,.172,.204,.079,8)
    ball(g,0x33a8ac,x,.39,v,.127,.081,.127,8)
   }
  }
 }
 if(k===0){
  for(let i=-5;i<=5;i++){
   const x=i*.48
   cone(g,iron,x,1.02,-3.94,.052,.065,1.17,8)
   cone(g,brass,x,1.421,-3.94,.082,.082,.105,8)
  }
  box(g,ink,0,1.508,-3.94,5.2,.135,.16,.025)
  for(let a of [-1,1]){
   box(g,stone[3],a*2.7,.851,z,.381,1.72,.442,.033)
   box(g,brass,a*2.7,1.52,z,.416,.1,.468)
   box(g,stone[2],a*2.7,1.74,z,.501,.14,.5,.02)
  }
  let grate=group(g,-.247,0,-.771)
  box(grate,0x1a1220,0,.012,0,1.22,.046,1.17,.015)
  for(let i=-2;i<=2;i++)box(grate,iron,i*.193,.049,0,.073,.071,1.06,.018)
  for(let i of [-1,1]){
   box(grate,brass,i*.566,.065,0,.081,.1,1.17,.018)
   box(grate,brass,0,.065,i*.548,1.15,.1,.075,.018)
   for(let j of [-1,1])ball(grate,ivory,i*.553,.121,j*.538,.028)
  }
  const helmet=group(g,2.19,.02,1.95);helmet.rotation.y=-.59;helmet.rotation.z=.15
  ball(helmet,iron,0,.199,0,.553,.52,.493)
  cone(helmet,steel,0,.32,0,.546,.567,.101)
  for(let i=-3;i<=3;i++)box(helmet,ink,i*.088,.217,.48-i*i*.008,.049,.158,.05)
  for(let i=-3;i<=3;i++)ball(helmet,0x85a6b7,0,.724-i*i*.012,i*.094,.082,.176,.138)
  let sword=group(g,-2.18,.026,2.54);sword.rotation.y=-.81
  box(sword,steel,0,.033,-.245,.15,.044,1.31,.018)
  box(sword,gold,0,.076,.411,.514,.105,.093,.03)
  bar(sword,oak,[0,.06,.425],[0,.06,.81],.06);ball(sword,gold,0,.06,.827,.088)
  for(let i=0;i<2;i++)lantern(g,3.79,.17,-2.16+i*.66,lamps)
  for(let j of [-1,1]){
   box(g,iron,j*3.38,.54,-3.76,.44,.49,.061,.04)
   ball(g,brass,j*3.38,.659,-3.71,.074)
   for(let b=0;b<6;b++)ball(g,j<0?brass:steel,j*3.378,.51-b*.077,-3.71+b*.028,b%2?.038:.075,.069,.049,8)
  }
 }else if(k===1){
  // Masonry culvert, stone banks and foam along the sluice.
  for(let side of [-1,1]){
   for(let i=0;i<10;i++){
    let z=-3.22+i*.714
    box(g,i%2?0x48514a:0x343b3f,side*1.087,.062,z,.112,.128,.696,.028)
    if(i%2)ball(g,0x537149,side*1.134,.123,z,.091,.065,.22,7)
   }
   box(g,0x433b33,side*1.18,.39,-3.535,.37,.78,.55,.053)
   lantern(g,side*1.18,.78,-3.535,lamps)
  }
  for(let i=0;i<11;i++){
   const a=(i-5)*.27
   box(g,stone[i%4],1.2*Math.sin(a),.34+1.13*Math.cos(a),-3.58,.316,.32,.5,.027).rotation.z=-a
  }
  for(let i=-3;i<=3;i++)bar(g,iron,[i*.247,.03,-3.69],[i*.247,1.32-.042*i*i,-3.69],.034)
  for(let j=0;j<34;j++){
   let x=Math.sin(j*71)*.91,z=Math.sin(j*8.17)*2.94
   ball(g,j%3?0x87b7ad:0xf7eade,x,.05,z,.017,.012,.058+.064*(j%2),6)
  }
 }else if(k===4||k===5){
  // Cluster rocks only in the black portions of each tunnel.
  const islands=k===4?[[-2.23,-2.45,1.28],[2.38,-2.43,1.33],[-2.55,2.35,1.22],[2.62,2.22,1.17]]:[[0,-.07,1.08],[-2.94,-2.96,.65],[2.85,-2.93,.7]]
  for(const [x,z,r] of islands){
   for(let i=0;i<15;i++){
    const a=i*2.4,t=Math.sqrt(i/15)*r
    ball(g,[0x372825,0x271f23,0x503a2c,0x443431][i%4],x+t*Math.cos(a),.05,z+t*Math.sin(a),.48*r,.19+.5*r*(1-t/r),.48*r,6)
   }
  }
  for(const [x,z] of (k===4?[[-1.34,-1.56],[1.41,1.5]]:[[-1.1,-.54],[1.1,-.36]])){
   box(g,oak,x,.27,z,.135,.6,.135)
   lantern(g,x,.54,z,lamps)
  }
  for(let i=0;i<25;i++){
   const x=(i%2?1:-1)*(2.1+1.31*Math.cos(i*1.1)),z=(i%4<2?1:-1)*3.47
   ball(g,0x89735b,x,.062,z,.074,.065,.092,6)
  }
 }else if(k===2){
  box(g,oak,0,.234,-2.426,7.12,.4,2.056,.061)
  box(g,brass,0,.427,-1.395,7.15,.074,.042)
  for(let j of [-1,1])box(g,iron,j*3.25,.202,-1.395,.112,.435,.08)
  let knife=group(g,-2.02,.56,-2.17);knife.rotation.y=.245
  box(knife,steel,.095,.03,0,1.05,.055,.246,.019)
  box(knife,0x39202a,-.798,.03,0,.816,.104,.182,.034)
  for(let j of [-1,1])ball(knife,brass,-.786+.234*j,.08,0,.032)
  box(g,0xab6a32,-1.01,.538,-2.939,1.68,.066,1.03,.027).rotation.y=-.26
  for(let i=-2;i<=2;i++)box(g,i%2?0x9a5934:0x905035,0,.45,-2.43+i*.39,7.12,.102,.374,.024)
  let cheese=group(g,-1.04,.52,-2.869);cheese.rotation.y=-.26
  box(cheese,0xf0a63b,0,.257,0,.95,.5,.631,.063)
  for(let [x,y] of [[.24,.195],[-.217,.306],[-.026,.129]])ball(cheese,0xbb641d,x,y,.316,.07,.07,.01)
  for(let i=0;i<3;i++){
   ball(g,0xbd2920,1.84+i*.384,.746,-3.31+i*.069,.263)
   bar(g,0x425b21,[1.84+i*.384,.972,-3.31+i*.069],[1.89+i*.384,1.1,-3.31+i*.069],.039)
  }
  bar(g,oak,[2.01,.222,.86],[3.49,1.39,-2.87],.075)
  for(let i=-3;i<=3;i++)bar(g,0xb59154,[2.01,.222,.86],[1.846+i*.129,.06,1.42],.094,.113)
 }else if(k===6){
  // Table, crockery, brass key and the high-backed chairs
  for(let i=0;i<7;i++){
   box(g,[0x733b21,0x88472a,0x713822][i%3],-2.08,.158,.69+(i-3)*.49,3.53,.28,.48,.026)
   for(let x of [-3.71,-.45])ball(g,brass,x,.301,.69+(i-3)*.49,.032,.014,.032)
  }
  for(let [x,v] of [[-2.85,.61],[-1.45,.19],[-1.97,1.5]]){
   cone(g,ivory,x,.32,v,.306,.259,.065,22)
   for(let i=0;i<5;i++)ball(g,i%2?0x852139:0xbb642a,x+.13*Math.sin(i*3),.38,v+.106*Math.cos(i),.074)
  }
  for(const x of [-3.39,3.4])lantern(g,x,.43,-3.79,lamps)
  const key=group(g,-.66,.14,-1.5)
  key.rotation.y=-.65
  for(let j=0;j<12;j++)ball(key,gold,Math.sin(j*pi/6)*.132,0,Math.cos(j*pi/6)*.132,.049)
  box(key,gold,0,0,.34,.077,.08,.49)
  box(key,gold,.075,0,.54,.206,.08,.086)
 }else if(k===7){
  box(g,oak,-1.84,.46,-2.47,3.32,.85,1.77,.065).rotation.y=.22
  for(let i=0;i<5;i++)box(g,i%2?0x804027:0x925436,-1.84,.94,-2.47+(i-2)*.366,3.41,.13,.36,.018)
  for(let i=0;i<2;i++){
   box(g,0x874326,-2.56+i*1.38,.49,-1.394-i*.31,1.28,.44,.057,.024).rotation.y=.22
   ball(g,brass,-2.55+i*1.38,.49,-1.33-i*.31,.08)
  }
  for(let j=0;j<6;j++){
   let x=1.75+.34*j
   box(g,[0x6d2441,0x236468,0x835733][j%3],x,.56,-3.42,.31,1+j%3*.18,.64,.036)
   box(g,brass,x,.71,-3.084,.31,.05,.04)
  }
  for(let j=0;j<5;j++){
   let x=-3.1+j*.49,v=-2.52+.23*Math.cos(j*4)
   ball(g,[0x24bba9,0x812e65,0x3f97d3][j%3],x,1.17,v,.17,.21,.17)
   cone(g,brass,x,1.42,v,.066,.074,.21)
  }
  lantern(g,-.62,1.02,-2.68,lamps)
  for(let i of [7,10]){
   const [x,v]=loc(maps[k],i)
   for(let j=0;j<12;j++)box(g,0x85f5e9,x+.41*Math.sin(j*pi/6),.061,v+.41*Math.cos(j*pi/6),.126,.022,.053).rotation.y=j*pi/6
  }
 }else if(k===8){
  for(let j=0;j<8;j++){
   const u=pi*j/4,x=2.92,z=.3
   bar(g,ivory,[x,.8,z],[x+Math.sin(u)*1.08,.09,z+Math.cos(u)*1.2],.015)
   for(const r of [.42,.77])bar(g,ivory,[x+Math.sin(u)*r,.8-.6*r,z+Math.cos(u)*r],[x+Math.sin(u+pi/4)*r,.8-.6*r,z+Math.cos(u+pi/4)*r],.012)
  }
  for(let i=0;i<8;i++)ball(g,0xe4dbbb,3.22+.22*Math.sin(i*2),.19+.17*(i%3),-2.34+.3*Math.cos(i*2),.22,.32,.2)
  cone(g,0xb43627,1.15,.091,.44,.376,.39,.11,24)
  for(let x of [-1,1])ball(g,ink,1.15+x*.112,.153,.44,.048,.021,.048)
  lantern(g,-3.7,.21,2.16,lamps)
 }else if(k>=9){
  if(k===10||k===9||k===12){
   const bases=k===10?[[-2.46,-2.5],[2.59,-2.45],[2.98,1.72],[-1.87,2.38]]:k===9?[[0,1.5],[2.4,-2.9],[-2.4,2.8]]:[[-3,2.3],[2.32,-2.38]]
   for(const [x,z] of bases)for(let i=0;i<8;i++){
    const r=.18+i*.066,angle=i*2.4
    cone(g,k===10?[0x3fd1d1,0x558adc,0xb2faff][i%3]:[0x483537,0x64403b][i%2],x+r*Math.cos(angle),.22,z+r*Math.sin(angle),k===10?.008:.123,.24,.3+(i%4)*.26,5).rotation.z=.58*Math.cos(angle)
   }
  }
  if(k===11){
   for(let x of [-.85,3.42])for(let z of [1.47,3.65])cone(g,brass,x,.32,z,.08,.114,.68,10)
   box(g,0x732d29,1.32,.11,2.53,4.12,.18,2,.12)
   box(g,ivory,2.86,.23,2.55,.79,.18,1.78,.14)
   lantern(g,-2.83,.1,-3.47,lamps)
  }
  if(k===13||k===14){
   for(let i=0;i<5;i++)for(const x of [-3.67,3.67])cone(g,brass,x,.12,-2.8+i*1.4,.14,.14,.24,10)
   for(const x of [-3.67,3.67])bar(g,0x87503c,[x,.19,-3.25],[x,.19,3.25],.108)
  }
  if(k===15){
   for(let j=0;j<9;j++){
    const z=-2.4+j*.55,x=3.4-Math.pow(z,2)*.14
    box(g,iron,x,.4,z,.39,.88,.52,.06)
    box(g,0xff7523,x-.211,.4,z,.039,.6,.39)
    if(j%3===1)lamps.push([x-.26,.5,z])
   }
   for(let i=0;i<18;i++)ball(g,0x252634,3+.31*Math.sin(i*2),.16+(i%4)*.061,2.86+.4*Math.cos(i*3),.23,.21,.23,6)
  }
 }else{
  for(let i=0;i<23;i++){
   const x=(i%12-5.5)*.63,v=i<12?-3.89:3.897
   ball(g,[0x577039,0x365338,0x779349][i%3],x,.06,v,.36,.173+(i%3)*.05,.191,8)
  }
  for(let i=-2;i<=2;i++)cone(g,i%2?0x563629:0x6c4128,-2.78+i*.217,.885,-3.71,.227,.369,1.96-i*i*.126,9)
  for(let a of [-1,1])tube(g,oak,[[-2.77+.23*a,1,-3.66],[-2.74+.5*a,.29,-3.19],[-2.63+1.07*a,.039,-2.41]],.166)
  ball(g,ink,-2.722,.344,-3.241,.354,.564,.172)
  for(let i=0;i<7;i++)ball(g,i%2?0x547535:0x3c5d39,-2.795+Math.sin(i)*.686,1.91+.168*Math.cos(i*2),-3.612+Math.cos(i)*.31,.604,.382,.529,9)
  // The hollow and canopy frame the far edge, leaving the path clear.
  for(let side of [-1,1]){
   tube(g,0x835539,[[-2.72+.4*side,.065,-3.14],[-2.72+.36*side,.68,-3.15],[-2.72+.18*side,.91,-3.18],[-2.72,1,-3.19]],.075)
   tube(g,0x68472b,[[-2.77+.39*side,.74,-3.51],[-2.77+.73*side,.13,-3.23],[-2.77+1.1*side,.05,-3.31]],.087)
  }
  for(let i=0;i<34;i++){
   const a=i*2.4,r=.94*Math.sqrt((i+1)/34),x=-2.79+r*Math.sin(a),z=-3.6+.75*r*Math.cos(a),y=2.54-.56*r*r
   ball(g,[0x819738,0x638636,0x456638,0x9ca644][i%4],x,y,z,.26,.21,.24,7)
   if(i%4===0)ball(g,0xd95924,x+.08,y+.1,z+.19,.083,.1,.09)
  }
  for(let j=0;j<88;j++){
   const x=Math.sin(j*76)*3.67,v=(j%2?1:-1)*(3.64+.21*Math.sin(j*19))
   const a=group(g,x,.122,v);a.rotation.y=j*23
   ball(a,j%2?0x7f9942:0x5c842d,0,.109,0,.05,.193,.071,7).rotation.z=Math.sin(j*3.7)*1.16
   if(j%5===0){
    for(let i=0;i<5;i++)ball(a,0xffdbbf,Math.sin(i*1.257)*.065,.234,Math.cos(i*1.257)*.065,.053,.033,.053,7)
    ball(a,0xffb537,0,.256,0,.049)
   }
  }
  for(let [x,v] of [[-3.67,.5],[3.58,-2.5],[1.2,3.75],[-2.35,3.75]])for(let i=-1;i<=1;i++){
   cone(g,0xf3dfb4,x+i*.145,.133,v,.039,.068,.26)
   ball(g,0xb33920,x+i*.145,.244,v,.128,.086,.122)
  }
 }
}
// Both renderers place this seal on the floor, beneath moving miniatures.
function seal(){
 const c=document.createElement('canvas');c.width=c.height=128
 const ctx=c.getContext('2d')
 ctx.translate(64,64)
 const stroke=()=>{
  ctx.lineWidth=10;ctx.strokeStyle='#381a0eb0';ctx.stroke()
  ctx.lineWidth=4;ctx.strokeStyle='#ffde85';ctx.stroke()
 }
 ctx.beginPath()
 for(let i=0;i<4;i++){
  ctx.moveTo(54*Math.cos(.18),54*Math.sin(.18))
  ctx.arc(0,0,54,.18,pi/2-.18);ctx.rotate(pi/2)
 }
 stroke()
 ctx.beginPath()
 for(let i=0;i<8;i++){
  const r=i%2?12:39
  ctx.lineTo(r*Math.cos(i*pi/4),r*Math.sin(i*pi/4))
 }
 ctx.closePath();stroke();ctx.fillStyle='#fff1ae';ctx.fill()
 return c
}
const high=(k,i)=>k===2&&i<3?.516:k===6&&[12,13,14,18,19,20,24,25,26].includes(i)?.345:k===0&&i===13?.125:.044
const classic=new URLSearchParams(location.search).get('visual')==='classico'

// Bake light spill once in board coordinates. Keep the original pixels for elevation.
function shadeFloor(ctx,lamps){
 const n=ctx.canvas.width
 ctx.save()
 for(let side=0;side<4;side++){
  const edge=ctx.createLinearGradient(0,0,0,n*.085)
  edge.addColorStop(0,'rgba(20,10,26,.52)')
  edge.addColorStop(.42,'rgba(23,12,29,.14)')
  edge.addColorStop(1,'rgba(23,12,29,0)')
  ctx.fillStyle=edge
  ctx.fillRect(0,0,n,n*.085)
  ctx.translate(n,0);ctx.rotate(pi/2)
 }
 ctx.restore()
 ctx.save()
 ctx.globalCompositeOperation='screen'
 for(const [x,,z] of lamps){
  const u=(x+4)*n/8,v=(z+4)*n/8,r=n*.21
  const pool=ctx.createRadialGradient(u,v,0,u,v,r)
  pool.addColorStop(0,'rgba(255,162,60,.49)')
  pool.addColorStop(.4,'rgba(255,133,35,.19)')
  pool.addColorStop(1,'rgba(255,115,25,0)')
  ctx.fillStyle=pool
  ctx.fillRect(u-r,v-r,r*2,r*2)
 }
 ctx.restore()
}

function floor(k,m,refresh){
 const root=new T.Group(),frame=group(root)
 box(frame,ink,0,-.34,0,8.33,.48,8.33,.131)
 box(frame,brass,0,-.418,0,8.386,.071,8.386,.034)
 box(frame,oak,0,-.174,0,8.361,.253,8.361,.066)
 box(frame,0xb4783f,0,-.063,0,8.373,.051,8.373,.021)
 box(frame,0x2a1b20,0,-.026,0,8.195,.048,8.195,.02)
 for(let i of [-1,1]){
  box(frame,gold,0,.008,i*4.068,8.114,.027,.024)
  box(frame,gold,i*4.068,.008,0,.024,.027,8.114)
  for(let j=-6;j<=6;j++){
   ball(frame,gold,j*.58,-.207,i*4.18,.035,.035,.021,6)
   ball(frame,gold,i*4.18,-.207,j*.58,.021,.035,.035,6)
  }
 }
 const lamps=[]
 detail(frame,k,lamps);merge(frame)
 const captive=group(root)
 if(k===8&&!m.name.includes('Rainha'))import("./miniatures.js?v=89").then(mod=>mod.miniature(5)).then(lily=>{
  lily.root.scale.setScalar(1.02);lily.root.position.set(2.98,.09,.15);lily.root.rotation.y=-.65
  captive.add(lily.root);refresh()
 }).catch(e=>console.warn("Lily",e))
 const canvas=document.createElement('canvas');canvas.width=canvas.height=768
 const ctx=canvas.getContext('2d',{willReadFrequently:true})
 const mat=new T.MeshStandardMaterial({roughness:.88})
 const waterFX=(k===1||k===13)?correnteza(mat,k):null
 const steps=classic?144:96
 const geom=new T.PlaneGeometry(8,8,steps,steps);geom.rotateX(-pi/2)
 const slab=new T.Mesh(geom,mat);slab.receiveShadow=true;root.add(slab)
 const img=new Image()
 img.onload=()=>{
  let parts=m.art.startsWith("under")?1:2,w=img.width/parts,h=img.height/parts
  ctx.drawImage(img,m.q%2*w,Math.floor(m.q/2)*h,w,h,0,0,768,768)
  const pixels=ctx.getImageData(0,0,768,768).data
  for(let i=0;i<geom.attributes.position.count;i++){
   const p=(Math.round(i%(steps+1)*767/steps)+Math.round(Math.floor(i/(steps+1))*767/steps)*768)*4
   let v=(pixels[p]*.3+pixels[p+1]*.54+pixels[p+2]*.16)/255
   geom.attributes.position.setY(i,.004+Math.min(v,.67)*.053)
  }
  geom.attributes.position.needsUpdate=true;geom.computeVertexNormals()
  if(!classic)shadeFloor(ctx,lamps)
  const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
  mat.map=tex;mat.needsUpdate=true;refresh()
 }
 img.src=m.art+'.webp'
 // Only these buffers belong exclusively to this room. Three reuploads on return.
 function releaseFloor(){
  frame.children[0].geometry.dispose()
  geom.dispose()
  mat.map?.dispose()
  mat.dispose()
 }
 return {root,lamps,captive,waterFX,releaseFloor}
}
// The hinge turns toward the bait around the local X axis.
function mousetrap(){
 const root=new T.Group(),base=group(root),jaw=group(root,0,.114,0)
 root.rotation.y=-.38
 box(base,0x512411,0,.026,0,.63,.075,.95,.028)
 box(base,0xc0793c,0,.069,0,.61,.048,.93,.019)
 for(let j=-2;j<3;j++)box(base,0x995027,j*.108,.094,.01,.009,.004,.85)
 for(const side of [-1,1]){
  for(const z of [-.396,.396])ball(base,brass,side*.243,.095,z,.027,.012,.027,8)
  bar(jaw,0xdbe7f3,[side*.224,0,0],[side*.224,0,-.387],.028)
 }
 bar(jaw,0xf1f4ff,[-.224,0,-.387],[.224,0,-.387],.032)
 bar(base,ink,[-.27,.116,0],[.27,.116,0],.042)
 for(let i=-3;i<=3;i++)bar(base,steel,[i*.056-.019,.116,0],[i*.056+.019,.116,0],.062)
 box(base,0x98391e,0,.104,.235,.33,.024,.26,.012)
 box(base,0xffbf22,0,.18,.232,.272,.147,.2,.023)
 for(const [x,z,r] of [[-.073,.19,.037],[.053,.249,.049],[-.064,.29,.018]])
  ball(base,0xae570a,x,.254,z,r,.006,r,10)
 merge(base);merge(jaw)
 return root
}
const snapFrames=[0,.09,.28,.55,.83,1,.94,1]
function spring(render){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){render(7);return Promise.resolve()}
 return new Promise(done=>{
  const start=performance.now()
  function tick(now){
   const i=Math.min(7,Math.floor((now-start)/31))
   render(i)
   if(i===7)done()
   else requestAnimationFrame(tick)
  }
  tick(start)
 })
}
function soft(){
 const c=document.createElement('canvas');c.width=c.height=96
 const p=c.getContext('2d'),gr=p.createRadialGradient(48,48,0,48,48,48)
 gr.addColorStop(0,'white');gr.addColorStop(.17,'#ffffffaa');gr.addColorStop(.45,'#ffffff44');gr.addColorStop(1,'#fff0')
 p.fillStyle=gr;p.fillRect(0,0,96,96);return new T.CanvasTexture(c)
}
// Frame the resting board beside the portraits, but draw across the entire left edge.
function railWidth(){
 const rail=document.getElementById('party')
 return rail?.offsetWidth ? rail.offsetLeft+rail.offsetWidth+7 : 0
}
// A manual gesture owns the camera until the next miniature takes its turn.
function tracking(read,apply,frame){
 let cancel,manual=false
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 function interrupt(){manual=true;cancel?.()}
 function follow(unit,other,ms,turn){
  if(turn)manual=false
  if(manual||!unit||document.body.classList.contains('showcase')||reduced.matches)return
  cancel?.()
  const end=frame(unit,other)
  if(!end)return
  const start=read(),now=performance.now()
  if(start.every((v,i)=>Math.abs(end[i]-v)<.001))return
  return new Promise(resolve=>{
   let id
   function stop(){cancelAnimationFrame(id);cancel=null;resolve()}
   cancel=stop
   function tick(time){
    const p=Math.min(1,Math.max(0,(time-now)/Math.max(1,ms)))
    const f=turn||other?p*p*(3-2*p):p
    apply(...start.map((v,i)=>v+(end[i]-v)*f))
    if(p<1)id=requestAnimationFrame(tick)
    else stop()
   }
   id=requestAnimationFrame(tick)
  })
 }
 return {follow,interrupt}
}

export function diorama(field,board,settings={}){
 const canvas=document.createElement('canvas'),gl=canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'high-performance'})
 if(!gl)return illustrated(field,board)
 const renderer=new T.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true})
 renderer.shadowMap.enabled=true;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.type=T.PCFSoftShadowMap
 const scene=new T.Scene(),cam=new T.OrthographicCamera(-6,6,5,-5,.1,60)
 const sun=new T.DirectionalLight(0xffdeac,classic?2.11:2.36);sun.position.set(-5,8,4);sun.castShadow=true
 sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-6,right:6,bottom:-6,top:6,near:.1,far:24})
 sun.shadow.bias=-.00028;sun.shadow.normalBias=.015
 const rim=new T.DirectionalLight(0x88caff,classic?1.79:1.57);rim.position.set(2,4,-6)
 scene.add(sun,rim,new T.HemisphereLight(0xfff3e4,0xb3a3de,classic?1.61:1.34))
 const tex=soft(),lampMat=new T.SpriteMaterial({map:tex,color:0xff8416,transparent:true,opacity:.9,blending:T.AdditiveBlending,depthWrite:false})
 const shadowMat=new T.MeshBasicMaterial({map:tex,color:0x140915,transparent:true,opacity:.96,depthWrite:false})
 const plane=new T.PlaneGeometry(1.6,1.6);plane.rotateX(-pi/2)
 const fireModels=new Map()
 function brazier(color){
  if(fireModels.has(color))return fireModels.get(color)
  const g=new T.Group()
  cone(g,ink,0,.052,0,.27,.325,.095,12)
  cone(g,brass,0,.112,0,.32,.28,.06,12)
  cone(g,iron,0,.204,0,.34,.18,.15,12)
  cone(g,gold,0,.295,0,.365,.365,.05,12)
  cone(g,ink,0,.33,0,.325,.305,.035,12)
  for(let j=0;j<8;j++)ball(g,brass,.32*Math.cos(j*pi/4),.26,.32*Math.sin(j*pi/4),.039)
  if(color){
   const flame=new T.MeshBasicMaterial({color})
   for(let j=-1;j<=1;j++){
    const fire=new T.Mesh(new T.ConeGeometry(.145,.52-.17*Math.abs(j),8),flame)
    fire.position.set(j*.102,.53,0);fire.rotation.z=-j*.31;g.add(fire)
   }
   const glow=new T.Sprite(new T.SpriteMaterial({map:tex,color,blending:T.AdditiveBlending,depthWrite:false}))
   glow.position.y=.57;glow.scale.setScalar(1.8);g.add(glow)
  }else{
   for(let j=0;j<12;j++)box(g,ivory,.43*Math.sin(j*pi/6),.035,.43*Math.cos(j*pi/6),.135,.038,.044).rotation.y=j*pi/6
  }
  fireModels.set(color,g)
  return g
 }
 const bell=new T.Group()
 box(bell,oak,-.43,.58,0,1.35,.11,.12,.02)
 cone(bell,brass,0,.41,0,.048,.05,.3)
 ball(bell,gold,0,.22,0,.229,.178,.229)
 cone(bell,0xe59630,0,.094,0,.219,.282,.303,24)
 cone(bell,gold,0,-.088,0,.282,.377,.104,24)
 cone(bell,brass,0,-.147,0,.38,.368,.04,24)
 ball(bell,gold,0,-.21,0,.101,.12,.101)
 for(let y of [.18,.098])cone(bell,ivory,0,y,0,.249,.256,.028,24)
 tube(bell,0xb22e21,[[0,.42,0],[.14,.55,.09],[.28,.4,.13],[.52,.47,.07]],.04)
 merge(bell);bell.position.set(-1.6,1.29,-3.59)
 const crossing=lineToken()
 const recentFloors=new Set()
 const templates=[],rooms=[],actors=group(scene),spots=group(scene)
 let trapModel
 const traps=new Map()
 function snap(p){
  const trap=traps.get(p)
  if(trap)return spring(i=>{
   trap.children[1].rotation.x=pi*snapFrames[i]
   renderer.shadowMap.needsUpdate=true
   refresh()
  })
 }
 const stamp=new T.CanvasTexture(seal());stamp.colorSpace=T.SRGBColorSpace
 const sealMat=new T.MeshBasicMaterial({map:stamp,transparent:true,depthTest:true,depthWrite:false})
 const ringGeo=new T.RingGeometry(.465,.493,52);ringGeo.rotateX(-pi/2)
 const rings=[0xffde74,0xff6554].map(color=>new T.MeshBasicMaterial({color,side:T.DoubleSide}))
 const light=new T.PointLight(0xff9a49,4.2,6);scene.add(light)
 const glows=group(scene)
 let bookAngle=0,home=true,room=-1,m,panX=0,panY=0,mag=1,yaw=-.116,pitch=.852,w=0,h=0,scale,prev=new Map(),frame=0,animating=false,drag,slid=false,lastTouch=0
 const pointer=new T.Vector3()
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 // Respect the OS default until the player chooses an explicit preference.
 let brodie,catActor
 const animatePieces=()=>settings.idleMotion??!reduced.matches
 const animateBoard=()=>animatePieces()||(!reduced.matches&&(!!rooms[room]?.waterFX||slow<3))
 let last=0,slow=0,idle=0
 const idleTick=()=>{
  idle=0
  if(document.hidden||!m||canvas.hidden||!animateBoard())return
  if(document.querySelector('dialog[open],#tray:not([hidden])')){idle=setTimeout(idleTick,420);return}
  refresh()
 }
 function resume(){last=0;clearTimeout(idle);idle=setTimeout(idleTick,60)}
 document.addEventListener('visibilitychange',resume)
 reduced.addEventListener?.('change',resume)
 function project(x,y,z){
  pointer.set(x,y,z).project(cam)
  return [(pointer.x+1)*w/2,(1-pointer.y)*h/2]
 }
 function align(){
  if(!m)return
  
  if(home){
   const wide=innerWidth>innerHeight
   yaw=bookAngle+(wide?-.695:-.15);pitch=wide?.625:.885
   if(catActor){yaw=wide?-.28:-.1;pitch=wide?.66:.81}
  }
  const span=8.55*(Math.abs(Math.sin(yaw))+Math.abs(Math.cos(yaw)))
  const sy=Math.sin(pitch),cy=Math.cos(pitch)
  const rail=railWidth(),free=w-rail
  const maxWidth=document.body.classList.contains('showcase')||innerWidth<=innerHeight?free:Math.min(free,innerWidth*(innerWidth<760?.58:.618))
  const extra=catActor?3.5:0
  scale=Math.min(maxWidth/(span+.12),h/(span*sy+2.25*cy+.28+extra))*mag
  panX=Math.max(-w*(mag-1)*.5,Math.min(w*(mag-1)*.5,panX))
  panY=Math.max(-h*(mag-1)*.5,Math.min(h*(mag-1)*.5,panY))
  let cx=-(panX+rail/2)/scale,cy0=panY/scale+extra*.48/mag
  Object.assign(cam,{left:cx-w/2/scale,right:cx+w/2/scale,top:cy0+h/2/scale,bottom:cy0-h/2/scale})
  cam.position.set(16*Math.sin(yaw)*cy,16*sy+.57,16*Math.cos(yaw)*cy);cam.lookAt(0,.57,0);cam.updateProjectionMatrix();cam.updateMatrixWorld()
  board.style.setProperty('--unit',scale+'px')
  board.style.setProperty('--tilt',sy)
  for(let b of board.children){
   const i=+b.dataset.p,[x,z]=loc(m,i)
   const y=high(room,i)
   const [u,v]=project(x,y,z)
   b.style.left=u+'px';b.style.top=v+'px';b.style.zIndex=Math.round(v+1500)
   if(b.matches('.hasPiece'))b.style.setProperty('--lift',(cy*(b.matches('.crowd,.stack')?.84:1.32))+'')
  }
  for(const a of actors.children)if(!animating)a.rotation.y=a.userData.facing
  const all=Array.from(board.children)
  for(const b of all){
   if(!b.classList.contains('available'))continue
   const covered=all.some(c=>c.classList.contains('hasPiece')&&parseFloat(c.style.top)>parseFloat(b.style.top)&&parseFloat(c.style.top)-parseFloat(b.style.top)<scale*cy*1.55&&Math.abs(parseFloat(c.style.left)-parseFloat(b.style.left))<scale*.48)
   b.classList.toggle('front',covered)
  }
 }
 const bolt=new T.Sprite(new T.SpriteMaterial({map:tex,color:0x70f9ff,blending:T.AdditiveBlending,depthWrite:false}))
 const arcane=spell();scene.add(arcane);arcane.visible=false
 const dart=arrow();scene.add(dart);dart.visible=false
 scene.add(bolt);bolt.visible=false
 const flare=new T.Sprite(new T.SpriteMaterial({map:tex,blending:T.AdditiveBlending,depthWrite:false}))
 scene.add(flare);flare.visible=false
 const motes=group(scene)
 for(let i=0;i<12;i++){
  const shard=new T.Mesh(new T.OctahedronGeometry(.049),new T.MeshBasicMaterial({color:i%2?0xffcd83:0xfff5bc}))
  motes.add(shard)
 }
 motes.visible=false
 function pounce(source,victim,impact,intercept=false){
  const dst=actors.children.find(a=>a.userData.unit===victim)
  if(!dst||catActor?.userData.unit!==source||reduced.matches){impact();return Promise.resolve()}
  const duration=settings.fast?960:1560,stroke={dest:dst.userData.to.clone(),progress:0}
  tracker.interrupt()
  if(intercept)stroke.dest.y+=.79
  let start,unsheathed=false,landed=false
  brodie.attack(stroke)
  return new Promise(done=>{
   animating=now=>{
    start??=now
    const t=stroke.progress=Math.min(1,(now-start)/duration)
    if(t>=.165&&!unsheathed){cue('claws');unsheathed=true}
    if(t>=.77&&!landed){cue('pounce');impact();landed=true}
    if(landed){
     const f=(t-.77)/.23
     if(!intercept)dst.position.y+=Math.sin(pi*f)*.15
     flare.visible=true;flare.position.copy(stroke.dest);flare.position.y+=.32
     flare.material.color.setHex(0xffaf50);flare.scale.setScalar(2.4*(1-f))
    }
    if(t===1){brodie.attack(null);animating=false;flare.visible=false;align();done()}
   }
   refresh()
  })
 }
 function strike(source,victim,bow,damage,impact){
  let a=actors.children.find(x=>x.userData.unit===source),b=actors.children.find(x=>x.userData.unit===victim)
  if(!a||!b)return Promise.resolve()
  const delta=b.userData.to.clone().sub(a.userData.to)
  // Keep the final heading through paint(), align() and the tutorial.
  if(delta.x||delta.z){
   a.rotation.y=a.userData.facing=source.facing=Math.atan2(delta.x,delta.z)
   renderer.shadowMap.needsUpdate=true;refresh()
  }
  if(reduced.matches)return Promise.resolve()
  const rig=a.userData.rig,hero=rig&&!a.userData.foe
  const archer=hero&&source.t===5,magic=hero&&source.t===1
  const ranged=bow&&(archer||magic)
  const duration=hero?attackMs[source.t]*(settings.fast?.72:1):510
  const contact=ranged?.72:hero?.51:.44
  const launch=release[source.t]
  let elapsed=0,previous=performance.now(),origin,landed=false
  a.userData.striking=!!rig
  return new Promise(done=>{
   animating=now=>{
    const step=Math.max(0,Math.min(125,now-previous))
    elapsed+=step;previous=now
    const t=Math.min(1,elapsed/duration),rush=Math.min(t/contact,1),hit=Math.max(0,(t-contact)/(1-contact))
    const reach=Math.sin(pi*(rush*.5+hit*.5))
    a.rotation.y=a.userData.facing+(rig?0:reach*1.03)
    if(rig)rig.tick(hero?step/1000:0,t===1?'Idle':'Attack',1,t===1?(hero?undefined:0):t)
    a.children[0].rotation.x=reach*(hero?0:rig?.055:.21)
    if(bow){
     const projectile=archer?dart:magic?arcane:bolt
     const flight=ranged?(t-launch)/(contact-launch):rush
     projectile.visible=flight>=0&&flight<1
     if(projectile.visible){
      if(!origin){
       origin=ranged?scene.worldToLocal(rig.tip.getWorldPosition(new T.Vector3())):a.userData.to.clone()
       if(!ranged)origin.y+=.71
      }
      const end=b.userData.to.clone();end.y+=.71
      projectile.position.lerpVectors(origin,end,flight)
      projectile.position.y+=Math.sin(pi*flight)*(ranged?.08:.47)
      if(archer){
       const dir=end.sub(origin);dir.y+=.08*pi*Math.cos(pi*flight)
       dart.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),dir.normalize())
      }else if(magic){
       const dir=end.sub(origin)
       arcane.userData.fly(flight,dir.length())
       if(dir.lengthSq()>0)arcane.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),dir.normalize())
      }else bolt.scale.setScalar(.76)
     }
    }else{
     a.position.addScaledVector(delta,hero?.26*Math.sin(Math.PI*.5*Math.max(0,(rush-.43)/.57))**2*Math.cos(Math.PI*.5*hit)**2:.45*reach)
     a.position.y+=(hero?0:rig?.025:.16)*reach
    }
    if(!landed&&t>=contact){landed=true;impact?.()}
    if(hit>0){
     const recoil=Math.sin(pi*hit)
     b.children[0].rotation.z=recoil*(damage?-.41:.14)
     b.position.y+=recoil*(damage?.24:.055)
     flare.visible=true;flare.position.copy(b.position);flare.position.y+=.5
     flare.material.color.set(damage?0xff9d42:0x95dcff);flare.scale.setScalar(2.6*(1-hit))
     motes.visible=true;motes.position.copy(flare.position)
     motes.children.forEach((x,i)=>{
      const v=2.4*i,r=(.46+i%4*.192)*hit
      x.position.set(Math.sin(v)*r,hit*(1.94+i%3*.35)-2.41*hit*hit,Math.cos(v)*r)
      x.scale.setScalar(1-hit*hit);x.rotation.z=v+hit*6
     })
    }
    if(t>=1){
     a.userData.striking=false
     animating=false;arcane.visible=dart.visible=bolt.visible=flare.visible=motes.visible=false;align();done()
    }
   }
   refresh()
  })
 }
 function paint(){
  frame=0
  if(!w||!m)return
  let moving=false
  const now=performance.now()
  const resting=animatePieces(),t=now*.001
  if(!reduced.matches&&slow<3){
   lampMat.opacity=.874+.051*Math.sin(t*4)+.032*Math.sin(t*13.3)
   light.intensity=4.15+.22*Math.sin(t*3)+.09*Math.sin(t*11)
  }
  if(resting){
   let i=0
   for(let a of actors.children){
    if(a.userData.rig)continue
    const body=a.children[0].children[1],v=Math.sin(t*2.89+i++*1.768)
    body.rotation.y=v*.037
    body.position.y=.059+.006*v
   }
  }
  for(let a of actors.children){
   const d=a.userData
   let f=reduced.matches||d.start<0?1:Math.min(1,(now-d.start)/d.duration)
   if(d.rig){
    const walking=f<1&&d.gait
    // Finish the transition out of Walk/Run even when idle motion is disabled.
    const state=d.rig.root.userData
    const settle=!walking&&(state.pose!=='Idle'||state.blending)
    if(!d.striking&&(walking||resting||settle))d.rig.tick((now-d.last)/1000,walking||'Idle',walking?1.13:1)
    if(state.blending)moving=true
    d.last=now
   }
   a.rotation.y=d.facing
   if(f<1){moving=true;f=Math.max(0,f)}
   a.position.lerpVectors(d.from,d.to,f)
   if(!d.rig)a.position.y+=Math.sin(f*pi)*.25
  }
  if(animating)animating(now)
  if(catActor)brodie.pose(now,catActor.position,yaw,pitch,8.55*(Math.abs(Math.sin(yaw))+Math.abs(Math.cos(yaw))),resting,room)
  if(moving||animating)renderer.shadowMap.needsUpdate=true
  if(room===15&&!reduced.matches)rooms[room]?.device?.tick(now)
  rooms[room]?.waterFX?.(reduced.matches?0:now,actors.children)
  for(const a of actors.children){
   const el=a.userData.fx
   if(!el)continue
   const {x,y,z}=a.position,[px,py]=project(x,y,z)
   const size=a.scale.x*scale
   el.style.transform='translate('+px+'px,'+py+'px)'
   el.style.fontSize=Math.max(23,size)+'px'
   el.style.setProperty('--head',Math.max(size*.56,size*1.43*Math.cos(pitch))+'px')
  }
  renderer.render(scene,cam)
  if(moving||animating){renderer.shadowMap.needsUpdate=true;refresh()}
  else if(animateBoard()){
   // Lower the idle frame rate under load, never retire the pieces permanently.
   const elapsed=performance.now()-now
   if(elapsed>41||last&&now-last>150&&now-last<400)slow=Math.min(6,slow+1)
   else if(elapsed<26&&last&&now-last<125)slow=Math.max(0,slow-1)
   last=now
   clearTimeout(idle)
   idle=setTimeout(idleTick,Math.max(12,(slow>=3?80:34)-elapsed))
  }
 }
 function refresh(){if(!frame)frame=requestAnimationFrame(paint)}
 function resize(){
  w=field.clientWidth;h=field.clientHeight
  if(!w||!h)return
  renderer.setPixelRatio(Math.min(devicePixelRatio,2,1610/Math.max(w,h)))
  renderer.setSize(w,h,false);align();refresh()
 }
 const tracker=tracking(()=>[mag,panX,panY],(z,x,y)=>{
  mag=z;panX=x;panY=y;align();refresh()
 },(unit,other)=>{
  const a=prev.get(unit),b=prev.get(other)||a
  if(!a||!scale)return
  // Project the midpoint of both chests with the current camera rotation.
  const dx=Math.cos(yaw),dz=Math.sin(yaw),sy=Math.sin(pitch),cy=Math.cos(pitch)
  const x=(a.x+b.x)/2,d=(a.z+b.z)/2
  if(catActor)return [1,0,0]
  const z=a.distanceTo(b)>2.5?1.18:1.55,k=scale*z/mag
  const clamp=(v,n)=>Math.max(-n*(z-1)/2,Math.min(n*(z-1)/2,v))
  return [z,clamp(-k*(x*dx-d*dz),w),clamp(-k*((x*dz+d*dx)*sy-(a.y+b.y)*.5*cy),Math.min(h,w*.8))]
 })
 function camera(action){
  tracker.interrupt()
  if(action==='home'){home=true;mag=1;panX=panY=0}
  if(action==='top'){home=pitch>1.2;pitch=1.5;yaw=0;mag=1;panX=panY=0}
  
  if(typeof action==='number')mag=Math.min(2.7,Math.max(1,mag+action))
  align();refresh()
 }
 const rigs=new Map(),loading=new Set()
 const pace=count=>reduced.matches?0:count>1?295:490
 function bind(actor){
  const d=actor.userData,id=d.slot
  if(id==null||d.rig)return
  if(rigs.has(id)){
   const model=actor.children[0]
   model.children[1].visible=false
   d.rig=rigs.get(id)
   if(d.asset===0){
    const item=d.unit.items.find(i=>cards[i]?.slot==='Escudo'&&cards[i].def&&canUse(i,0))
    d.rig.setShield(item!=null,cards[item]?.ref===60)
   }
   if(d.crown)d.crown.visible=!!d.unit.final
   model.add(d.rig.root)
   d.rig.root.position.y=.174
   d.rig.root.scale.setScalar(d.modelScale)
   return
  }
  if(loading.has(id))return
  loading.add(id)
  import('./miniatures.js?v=89').then(m=>m.miniature(d.asset)).then(rig=>{
   // Give identical enemies different points in their idle cycles.
   const copy=Number(id.split('-')[1])
   if(copy)rig.tick(0,'Idle',1,(copy*.618034)%1)
   rigs.set(id,rig)
   for(const a of actors.children)if(a.userData.slot===id)bind(a)
   renderer.shadowMap.needsUpdate=true;refresh()
  }).catch(e=>console.warn('Miniatura indisponível',e)).finally(()=>loading.delete(id))
 }
 function sync(s,current,gait){
  bookAngle=s.chapter===7&&[1,4,5].includes(s.room)?-pi/2:0
  if(room!==s.room){
   if(room>=0)scene.remove(rooms[room].root)
   room=s.room;m=maps[room];prev.clear()
   let d=rooms[room]??=floor(room,m,refresh);scene.add(d.root)
   if(!classic){
    recentFloors.delete(d)
    recentFloors.add(d)
    if(recentFloors.size>2){
     const oldest=recentFloors.values().next().value
     recentFloors.delete(oldest)
     oldest.releaseFloor()
    }
   }
   glows.clear()
   for(let p of d.lamps){
    let a=new T.Sprite(lampMat);a.position.set(...p);a.position.z+=.12;a.scale.setScalar(1.91);glows.add(a)
   }
   light.position.set(...(room===0?[-2.1,2,-1.9]:[2.8,1.8,-2.7]))
   camera('home')
  }
  const hadCat=!!catActor
  catActor=null
  const next=new Map()
  const previousFX=new Map(actors.children.filter(a=>a.userData.fx).map(a=>[a.userData.unit,a.userData.fx]))
  actors.clear()
  rooms[room].captive.visible=s.chapter!==4
  spots.clear()
  crossing(spots,s,m,high)
  if(s.chapter===11){
   if(room===15||room===0){
    const p=room===15?s.pipe:26
    if(p!=null){
     const [x,z]=loc(m,p),g=group(spots,x,.03,z)
     cone(g,brass,0,0,0,.43,.49,.065,24)
     cone(g,ink,0,.045,0,.36,.37,.04,24)
     for(let j=-2;j<=2;j++)box(g,steel,0,.075,j*.117,.65-Math.abs(j)*.071,.034,.041)
    }
   }
   if(room===15){
    const [x,z]=loc(m,5)
    for(let i=0;i<6;i++)box(spots,i%2?brass:gold,x-.25+i*.09,.066,z-.31+i*.1,.16,.053,.09,.02).rotation.y=i%2?.52:-.52
   }
  }
  if(room===15&&s.chapter===10){
   const device=rooms[room].device??=forgeMechanism(m)
   device.update(s.device);spots.add(device.root)
  }
  if(s.chapter===4&&!s.story){
   for(const p of lightLeg(s).fires||[]){
    const [x,z]=loc(m,p)
    const g=brazier(s.lit.includes(p)?(s.spark==='blue'?0x46ebff:0xffab25):0).clone()
    g.position.set(x+.22,.035,z-.23);g.scale.setScalar(.83);spots.add(g)
   }
  }
  if(s.chapter===3&&room===3)spots.add(bell)
  traps.clear()
  for(const i of s.traps||[]){
   const trap=(trapModel??=mousetrap()).clone(),[x,z]=loc(m,i)
   trap.position.set(x,high(room,i),z)
   spots.add(trap);traps.set(i,trap)
  }
  for(const el of board.querySelectorAll('.goal')){
   const i=+el.dataset.p,[x,z]=loc(m,i)
   const decal=new T.Mesh(plane,sealMat)
   decal.scale.setScalar(.49);decal.position.set(x,high(room,i)+.017,z)
   spots.add(decal)
  }
  const copies=new Map()
  const enemies={v:[11,1.59],k:[8,1.41],s:[7,1.35],r:[6,1.38],e:[6,1.38],w:[7,1.48],c:[8,1.31],b:[9,1.21],g:[10,1.27]}
  const units=s.team.concat(s.foes).filter(a=>a.hp)
  for(const u of units){
   const t=u.t===5?7:u.t??({v:5,k:9,f:11,w:8,s:8,c:9,g:10,b:6,r:5,e:5}[kind(s,u)]),i=u.p,[x,z]=seat(m,units,u)
   const dest=new T.Vector3(x,high(room,i),z)
   const model=(templates[t]??=pawn(t)).clone(),size=['w','s','k','f'].includes(u.kind)?largeBase:t===10?.65:pawnSize(t)
   let a=group(actors),crown;a.add(model)
   if(u.kind==='f'){
    brodie??=makeBrodie(scene)
    catActor=a;model.visible=false
   }
   // Match the Weaver's footprint without stretching the centipede or its gait.
   const baseScale=u.kind==='c'?largeBase/size:1
   if(u.kind==='c'||u.kind==='w'){
    model.children[0].scale.set(baseScale,1,baseScale)
    cone(a,gold,0,.112,0,.435*baseScale,.44*baseScale,.054,32)
   }
   if(u.kind==='w'){
    crown=group(a,0,u.final?.29:0,0)
    cone(crown,brass,0,.738,-.12,.179,.15,.095,10)
    for(let j=0;j<5;j++)cone(crown,gold,.15*Math.cos(j*tau/5),.838,-.12+.15*Math.sin(j*tau/5),.006,.065,.176,5)
    ball(crown,0xf74136,0,.815,.05,.053)
   }
   if(['v','e','k'].includes(u.kind))cone(a,gold,0,.13,0,.44,.44,.07,32)
   a.scale.setScalar(size)
   if(u.kind!=='f'&&(u===current||board.children[i]?.classList.contains('target'))){
    const ring=new T.Mesh(ringGeo,rings[u===current?0:1]);ring.scale.set(baseScale,1,baseScale);ring.position.y=.045;a.add(ring)
   }
   const shadow=new T.Mesh(plane,shadowMat);shadow.position.y=.029;a.add(shadow)
   const from=prev.get(u)||dest
   a.userData={crown,unit:u,foe:u.t==null,from,to:dest,start:from.equals(dest)?-200:performance.now()}
   const d=a.userData
   // Initial pose for unmoved pieces and saves predating per-piece headings.
   d.facing=Number.isFinite(u.facing)?u.facing:(d.foe?-.62:.19)
   // One skeleton per living piece. Share geometry and textures by species.
   const spec=d.foe?enemies[kind(s,u)]:[u.t,1.25]
   if(spec){
    const [asset,scale]=spec
    const index=copies.get(asset)||0
    copies.set(asset,index+1)
    d.asset=asset
    d.modelScale=scale
    d.slot=asset+'-'+index
   }
   d.gait=gait?.unit===u?gait.clip:u===current&&typeof gait==='string'&&['Walk','Run'].includes(gait)?gait:null
   d.duration=d.gait?pace(d.gait==='Run'?2:1):157
   d.last=performance.now()
   d.fx=effectFor(u,canvas.parentNode,previousFX.get(u))
   previousFX.delete(u)
   bind(a)
   next.set(u,dest)
  }
  for(const el of previousFX.values())el.remove()
  if(!catActor)brodie?.hide()
  if(hadCat!==!!catActor&&home){tracker.interrupt();mag=1;panX=panY=0}
  prev=next;renderer.shadowMap.needsUpdate=true;align();refresh()
 }
 field.prepend(canvas);field.classList.add('depth')
 new ResizeObserver(resize).observe(field)
 const touches=new Map()
 const distance=()=>{const [a,b]=touches.values();return Math.hypot(a[0]-b[0],a[1]-b[1])}
 field.onpointerdown=e=>{
  touches.set(e.pointerId,[e.clientX,e.clientY])
  if(touches.size===1){slid=false;drag=[e.clientX,e.clientY,yaw,pitch,panX,panY]}
  if(touches.size===2){slid=true;lastTouch=distance()}
 }
 field.onpointermove=e=>{
  if(!touches.has(e.pointerId)||!drag)return
  touches.set(e.pointerId,[e.clientX,e.clientY])
  if(touches.size===2){let d=distance();camera((d-lastTouch)*.006);lastTouch=d;return}
  let dx=e.clientX-drag[0],dy=e.clientY-drag[1]
  if(Math.abs(dx)+Math.abs(dy)<7&&!slid)return
  slid=true;tracker.interrupt()
  if(mag>1){panX=drag[4]+dx;panY=drag[5]+dy}
  else{home=false;yaw=drag[2]-dx*.008;pitch=Math.max(.55,Math.min(1.52,drag[3]+dy*.006))}
  align();refresh()
 }
 const end=e=>{touches.delete(e.pointerId);drag=null}
 window.addEventListener('pointerup',end);window.addEventListener('pointercancel',end)
 field.addEventListener('click',e=>{if(slid&&e.detail){e.stopPropagation();slid=false}},true)
 field.addEventListener('wheel',e=>{e.preventDefault();camera(e.deltaY>0?-.17:.17)},{passive:false})
 canvas.onwebglcontextlost=e=>{e.preventDefault();canvas.hidden=true;clearTimeout(idle);field.classList.remove('depth');board.removeAttribute('style');board.style.backgroundImage='url('+m.art+'.webp)';board.style.backgroundPosition=(m.q%2*100)+'% '+(m.q>1?100:0)+'%';window.dispatchEvent(new Event('resize'))}
 canvas.onwebglcontextrestored=()=>{field.classList.add('depth');canvas.hidden=false;renderer.shadowMap.needsUpdate=true;resize()}
 resize()
 return {sync,camera,resize,strike,pounce,snap,pace,follow:tracker.follow,resumeIdle:resume}
}

// Fixed-angle projection of the same models for browsers without WebGL 2.
function illustrated(field,board){
 const plate=document.createElement('div')
 field.prepend(plate);plate.className='plate';field.classList.add('depth','baked')
 const layer=document.createElement('div')
 const marks=document.createElement('div'),src=seal().toDataURL()
 plate.append(marks,layer)
 function snap(p){
  const trap=marks.querySelector('[data-spring="'+p+'"]')
  if(trap)return spring(i=>trap.style.backgroundPosition=(i*100/7)+'% 0')
 }
 let state,zoom=1,x=0,y=0,drag=null,moved=false,old=new Map()
 const yaw=-.116,pitch=.852,sy=Math.sin(yaw),cy=Math.cos(yaw),sp=Math.sin(pitch),cp=Math.cos(pitch)
 const scale=1/(8.55*(Math.abs(sy)+cy)+.12)
 function project(u,v,z){
  return [50+100*scale*(u*cy-z*sy),50+100*scale*((u*sy+z*cy)*sp-(v-.57)*cp)]
 }
 function resize(){
  if(!state)return
  const w=field.clientWidth,h=field.clientHeight,rail=railWidth(),size=Math.min(w-rail,h)
  const bound=d=>Math.min(size,d)*(zoom-1)*.5
  x=Math.max(-bound(w-rail),Math.min(bound(w-rail),x));y=Math.max(-bound(h),Math.min(bound(h),y))
  for(let el of [plate,board]){
   el.style.setProperty('width',size+'px','important');el.style.setProperty('height',size+'px','important')
   el.style.setProperty('transform','translate('+((w+rail-size)/2+x)+'px,'+((h-size)/2+y)+'px) scale('+zoom+')','important')
  }
  plate.style.setProperty('--piece41',scale*size+'px')
  board.style.setProperty('--unit',scale*size+'px');board.style.setProperty('--tilt',sp)
 }
 const tracker=tracking(()=>[zoom,x,y],(z,a,b)=>{zoom=z;x=a;y=b;resize()},(unit,other)=>{
  const a=old.get(unit),b=old.get(other)||a
  if(!a)return
  const delta=key=>parseFloat(a.style[key])-parseFloat(b.style[key])
  const z=Math.hypot(delta('left'),delta('top'))>23?1.18:1.55
  const size=Math.min(field.clientWidth-railWidth(),field.clientHeight)
  const center=key=>(.5-(parseFloat(a.style[key])+parseFloat(b.style[key]))/200)*size*z
  return [z,center('left'),center('top')]
 })
 function camera(v){
  tracker.interrupt()
  if(v==='home'){zoom=1;x=y=0}
  if(typeof v==='number')zoom=Math.min(2.7,Math.max(1,zoom+v))
  resize()
 }
 function sync(s,current){
  const k=s.room,m=maps[k]
  if(plate.dataset.room!==String(k)){
   plate.style.backgroundImage='url('+m.art+'.webp)';plate.style.backgroundSize=m.art.startsWith('under')?'100% 100%':'200% 200%';plate.style.backgroundPosition=m.q%2*100+'% '+(m.q>1?100:0)+'%';plate.dataset.room=k;camera('home');old.clear();layer.replaceChildren()
  }
  state=s
  marks.replaceChildren()
  illustrateLine(marks,s,m,high,project)
  if(s.chapter===11){
   const markers=({15:[[s.pipe??5,s.pipe==null?'Correntes':'Cano']],0:[[26,'Cano'],[27,'Tesouro']],11:s.kingRescued?[[12,'Túneis']]:[[18,'Andon']],12:[[4,'Corrente']],13:[[12,'Corrente']],1:[[24,'Fuga']]})[k]||[]
   for(const [p,title] of markers){
    const [x,z]=loc(m,p),[px,py]=project(x,.05,z),tag=document.createElement('span')
    tag.textContent=title
    tag.style.cssText='position:absolute;pointer-events:none;left:'+px+'%;top:'+py+'%;transform:translate(-50%,40%);font:bold 11px system-ui;color:#ffe4a6;background:#26170eed;border-radius:5px;padding:2px 5px'
    marks.append(tag)
   }
  }
  if(k===15&&s.chapter===10){
   for(const [i,label] of [[5,'Cano'],[26,s.device==='spent'?'Ruínas':s.device==='planted'?'Bomba':'Roda']]){
    const [x,z]=loc(m,i),[px,py]=project(x,.04,z),tag=document.createElement('span')
    tag.textContent=label
    tag.style.cssText='position:absolute;pointer-events:none;left:'+px+'%;top:'+py+'%;transform:translate(-50%,35%);font:bold 11px system-ui;color:#ffe4a6;background:#26170eed;border-radius:5px;padding:2px 5px'
    marks.append(tag)
   }
  }
  if(s.chapter===4&&!s.story)for(const p of lightLeg(s).fires||[]){
   const [a,b]=loc(m,p),[px,py]=project(a,high(k,p),b)
   const lamp=document.createElement('i')
   lamp.className='fire29 '+(s.lit.includes(p)?s.spark:'')
   lamp.style.left=px+'%';lamp.style.top=py+'%'
   marks.append(lamp)
  }
  for(const i of s.traps||[]){
   const [a,b]=loc(m,i),[px,py]=project(a,high(k,i),b)
   const trap=document.createElement('span')
   trap.dataset.spring=i
   Object.assign(trap.style,{position:'absolute',left:px+'%',top:py+'%',width:144*scale+'%',aspectRatio:'1',transform:'translate(-50%,-50%)',background:'url(spring.webp) 0 0/800% 100% no-repeat',pointerEvents:'none',filter:'drop-shadow(1px 2px 2px #170804aa)'})
   marks.append(trap)
  }
  for(const el of board.querySelectorAll('.goal')){
   const i=+el.dataset.p,[a,b]=loc(m,i),[px,py]=project(a,high(k,i)+.017,b)
   const mark=new Image();mark.src=src;mark.alt=''
   Object.assign(mark.style,{position:'absolute',left:px+'%',top:py+'%',width:78.4*scale+'%',transform:'translate(-50%,-50%) scaleY('+sp+')',pointerEvents:'none'})
   marks.append(mark)
  }
  const units=s.team.concat(s.foes).filter(u=>u.hp)
  const next=new Map()
  for(const u of units){
   const [a,b]=seat(m,units,u)
   let [px,py]=project(a,high(k,u.p),b)
   let el=old.get(u)||document.createElement('i'),t=u.t??(['r','e'].includes(kind(s,u))?5:6)
   el.style.width=scale*164*pawnSize(t)+'%'
   if(u.t===5)el.style.cssText+=';background:url(company.webp) 100% 100%/300% 200%;border-radius:50%;box-shadow:0 0 0 2px #89c65a;aspect-ratio:1;height:auto'
   else if(['w','s','c','e','g','v','f','k'].includes(u.kind)){
    const idx=types[u.kind][2]
    el.style.cssText+=';background:url(foes.webp) '+idx%3*50+'% '+Math.floor(idx/3)*50+'%/300% 300%;border-radius:50%;box-shadow:0 0 0 2px #f99a49;aspect-ratio:1;height:auto'
   }else el.style.backgroundPosition=(t*100/6)+'% 0'
   el.style.left=px+'%';el.style.top=py+'%';el.style.zIndex=Math.round(py*20)
   const effect=effectFor(u,el,el.querySelector('.condition41'))
   if(effect){effect.style.setProperty('--size41',pawnSize(t));effect.style.setProperty('--head','1.03em')}
   if(!old.has(u))layer.append(el)
   next.set(u,el)
  }
  for(let [u,el] of old)if(!next.has(u))el.remove()
  old=next
  for(const el of board.children){
   let i=+el.dataset.p,[a,b]=loc(m,i),[px,py]=project(a,high(k,i),b)
   el.style.left=px+'%';el.style.top=py+'%';el.style.setProperty('--lift',cp*1.32+'')
  }
  resize()
 }
 field.onpointerdown=e=>{drag=[e.clientX,e.clientY,x,y];moved=false}
 field.onpointermove=e=>{
  if(!drag||zoom===1)return
  const dx=e.clientX-drag[0],dy=e.clientY-drag[1]
  if(Math.abs(dx)+Math.abs(dy)<6&&!moved)return
  tracker.interrupt();moved=true;x=drag[2]+dx;y=drag[3]+dy;resize()
 }
 window.addEventListener('pointerup',()=>drag=null);window.addEventListener('pointercancel',()=>drag=null)
 field.addEventListener('click',e=>{if(moved&&e.detail){e.stopPropagation();moved=false}},true)
 field.addEventListener('wheel',e=>{e.preventDefault();camera(e.deltaY>0?-.2:.2)},{passive:false})
 new ResizeObserver(resize).observe(field)
 return {sync,camera,resize,snap,follow:tracker.follow,fixed:true}
}
