// Animated water in board UVs. Keeps the game's existing lights, depth and shadows.
export function correnteza(material,room=1){
 const drain=room===13
 // Both maps share the current shader. Its local +Y points upstream.
 if(drain)material.defines={...material.defines,DRAIN_CHANNEL:1}
 const time={value:0},centers={value:new Float32Array(16)},count={value:0}
 material.onBeforeCompile=shader=>{
  if(!material.map)return
  Object.assign(shader.uniforms,{riverTime:time,centers,countRiver:count})
  shader.fragmentShader=`
 uniform float riverTime;
 uniform int countRiver;
 uniform vec2 centers[8];
 float wh(vec2 p){
   vec3 a=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
   a+=dot(a,a.yzx+33.33);
   return fract((a.x+a.y)*a.z);
 }
 float wn(vec2 p){
   vec2 i=floor(p),f=fract(p);
   f=f*f*(3.-2.*f);
   return mix(mix(wh(i),wh(i+vec2(1.,0.)),f.x),mix(wh(i+vec2(0.,1.)),wh(i+1.),f.x),f.y);
 }
 vec3 river(vec2 uv,vec3 base){
   float t=riverTime;
   #ifdef DRAIN_CHANNEL
   vec2 tile=vec2(uv.x,1.-uv.y)*768.;
   vec2 p=(tile.yx-vec2(394.,316.))*(3.82/768.);
   float bank=.427-abs(p.x)+.026*sin(13.*p.y)+.017*sin(31.*p.y+3.*p.x);
   float end=min(p.y+1.34-.62*p.x*p.x,1.317-p.y);
   #else
   vec2 p=vec2((uv.x-.505)*3.82,(1.-uv.y-.5)*3.82);
   float side=abs(p.x);
   float bank=.49-side+.012*sin(15.*p.y);
   float end=1.51-.39*p.x*p.x-abs(p.y);
   #endif
   float wet=smoothstep(-.012,.027,min(bank,end));
   if(wet<=0.)return base;
   vec2 q=p+vec2(.02*sin(p.y*5.+t*1.8),.328*t);
   q.y-=.14*p.x*p.x;
   float n=wn(q*vec2(5.,4.)+vec2(-.27*t,0.));
   float a=wn(q*vec2(8.,16.)+1.7*n+vec2(.21*t,.52*t));
   float b=wn(q*vec2(19.,33.)+vec2(n,a)*1.38-vec2(.43*t,.68*t));
   float c=wn(q*vec2(48.,63.)+vec2(a,b)*1.3);
   float chop=.49*a+.33*b+.18*c;
   float front=sin(q.y*23.+5.9*n+2.35*a+.95*b+.76*t);
   float ridges=smoothstep(.72,1.,front)*smoothstep(.35,.78,chop);
   float edge=1.-smoothstep(.015,.135,bank);
   float white=smoothstep(.68,.86,chop+edge*.14+.057*front);
   float foam=clamp(white*.8+ridges*.93,0.,1.);
   vec3 col=mix(vec3(.004,.025,.036),vec3(.021,.145,.166),.15+.78*n);
   col*=.62+.74*chop+.20*front;
   col+=vec3(.12,.30,.36)*smoothstep(.54,.87,chop);
   float sun=smoothstep(.04,.46,p.x+.18*(a-.5))*(1.-smoothstep(.45,1.11,abs(p.y)));
   float glitter=smoothstep(.63,.81,.66*chop+.34*b+.055*front);
   col+=vec3(1.,.61,.18)*sun*(.048+.99*glitter);
   col=mix(col,vec3(.54,.78,.76)+sun*vec3(.51,.22,.04),foam*.89);
   vec2 bubble=q*vec2(14.,12.);
   vec2 cell=floor(bubble);
   float h=wh(cell+2.);
   vec2 d=fract(bubble)-.5+.26*sin(vec2(22.,51.)*h+vec2(t*2.,0.));
   col+=vec3(.77,.96,.97)*smoothstep(.79,.98,h)*(1.-smoothstep(.045,.135,length(d)))*(.55+.4*sin(t*3.+13.*h));
   for(int j=0;j<8;j++){
      if(j>=countRiver)break;
      vec2 delta=p-centers[j];
      float r=length(delta+vec2(0.,.02));
      float wake=sin(134.*r-6.*t+2.*a);
      col+=vec3(.19,.37,.39)*(1.-smoothstep(.155,.278,r))*smoothstep(.40,1.,wake)*(.48+.52*b);
   }
   col*=.6+.4*smoothstep(.0,.07,min(bank,end));
   // Thin seams remain still so water spaces stay legible.
   #ifdef DRAIN_CHANNEL
   float seam=min(abs(p.x),min(abs(p.y+.706),min(abs(p.y+.05),abs(p.y-.566))));
   // Let the painted whitewater and the two direction arrows show through.
   float spray=smoothstep(.08,.55,min(base.g,base.b));
   col+=base*spray*.38;
   vec2 arrow=abs(vec2(tile.x-547.,abs(tile.y-398.)-34.));
   wet*=1.-smoothstep(0.,4.,min(34.-arrow.x,16.-arrow.y))*smoothstep(.09,.33,base.g);
   #else
   float seam=min(abs(p.x),min(abs(p.y+.795),min(abs(p.y+.148),abs(p.y-.587))));
   #endif
   col=mix(col,vec3(.62,.77,.72),.32*(1.-smoothstep(.002,.009,seam)));
   return mix(base,col,wet*.965);
 }
`+shader.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\ndiffuseColor.rgb=river(vMapUv,diffuseColor.rgb);')
 }
 return (now,actors)=>{
  time.value=now*.001
  let n=0
  for(const actor of actors){
   const {x,z}=actor.position
   if(drain){
    if(Math.abs(z-10/96)>1.12||x< -3.06||x>2.23)continue
    centers.value[2*n]=(z/8-10/768)*3.82
    centers.value[2*n+1]=(x/8+68/768)*3.82
   }else{
    if(Math.abs(x)>.99||Math.abs(z)>3.15)continue
    centers.value[2*n]=(x/8-.005)*3.82
    centers.value[2*n+1]=z/8*3.82
   }
   if(++n===8)break
  }
  count.value=n
 }
}
