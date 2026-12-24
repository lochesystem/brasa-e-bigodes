// Salas do Pages e do Render usam o mesmo servidor.
const base=new URL('./index.html?guest=1&v=76',location.href)
export const service=['https://lochesystem.github.io','https://brasa-e-bigodes.vercel.app'].includes(location.origin)?'https://brasa-e-bigodes-coop.onrender.com':location.port==='8787'||location.hostname.endsWith('.onrender.com')||['localhost','127.0.0.1'].includes(location.hostname)?location.origin:''
const encode=d=>btoa(JSON.stringify({type:d.type,sdp:d.sdp})).replaceAll('/','_').replaceAll('+','-').replace(/=+$/,'')
async function accept(pc,value,type){
 const raw=value.trim().split('#').at(-1)
 if(raw.length>24000)throw Error()
 const d=JSON.parse(atob(raw.replaceAll('_','/').replaceAll('-','+')))
 if(d.type!==type||typeof d.sdp!=='string'||/m=(audio|video)/.test(d.sdp))throw Error()
 await pc.setRemoteDescription(d)
}
async function describe(pc,d){
 await pc.setLocalDescription(d)
 if(pc.iceGatheringState!=='complete')await new Promise(resolve=>{
  const done=()=>{clearTimeout(timer);pc.onicegatheringstatechange=null;resolve()}
  const timer=setTimeout(done,6000)
  pc.onicegatheringstatechange=()=>{if(pc.iceGatheringState==='complete')done()}
 })
 return encode(pc.localDescription)
}
export async function signal(path,data){
 const r=await fetch(service+'/signal/'+path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),keepalive:path==='leave',signal:AbortSignal.timeout(path==='create'?90000:15000)})
 if(!r.ok)throw Error()
 return r.json()
}
export function link(value){return base.href+'#'+value}
export function peer(open,receive,close){
 const pc=new RTCPeerConnection({iceServers:[{urls:'stun:stun.l.google.com:19302'}]})
 let dc,ended=false
 const stop=()=>{if(ended)return;ended=true;pc.close();close()}
 const send=x=>{if(dc?.readyState==='open'&&dc.bufferedAmount<65536)dc.send(JSON.stringify(x))}
 function bind(c){
  if(dc){c.close();return}
  dc=c
  c.onopen=()=>open(send)
  c.onmessage=e=>{
   if(typeof e.data!=='string'||e.data.length>32000)return stop()
   try{receive(JSON.parse(e.data))}catch{stop()}
  }
  c.onclose=c.onerror=stop
 }
 pc.onconnectionstatechange=()=>{if(['failed','closed'].includes(pc.connectionState))stop()}
 pc.ondatachannel=e=>bind(e.channel)
 return {stop,send,offer:async()=>{bind(pc.createDataChannel('mesa'));return describe(pc,await pc.createOffer())},
 respond:async value=>{await accept(pc,value,'offer');return describe(pc,await pc.createAnswer())},
 confirm:value=>accept(pc,value,'answer')}
}
export async function copy(input){
 input.select()
 try{await navigator.clipboard.writeText(input.value);return 'Copiado!'}catch{return 'Selecione e copie o texto'}
}

// Canal privado pelo servidor para redes que não admitem conexões diretas.
export function relay(open,receive,close){
 let ticket,ended=false,queue=Promise.resolve()
 function stop(){
  if(ended)return
  ended=true
  if(ticket)signal('leave',ticket).catch(()=>{})
  close()
 }
 function send(msg){
  queue=queue.then(()=>ended?null:signal('send',{...ticket,msg})).catch(stop)
 }
 async function poll(master){
  try{
   while(!ended){
    const {messages}=await signal('poll',ticket)
    for(const msg of messages){
     if(ended)return
     if(master&&msg.type==='connected')open(send)
     else receive(msg)
    }
   }
  }catch{stop()}
 }
 return {stop,send,offer:async()=>{
  ticket=await signal('create',{})
  if(ended){signal('leave',ticket).catch(()=>{});return}
  poll(true)
  return ticket.id
 },respond:async id=>{
  ticket=await signal('take',{id})
  open(send);poll(false)
 }}
}
