// Uma caixa em memória por convidado. Sem login, banco ou arquivos de campanha.
import {createServer} from 'node:http'
import {randomBytes} from 'node:crypto'
import {readFile} from 'node:fs/promises'
const invites=new Map(),token=()=>randomBytes(24).toString('hex')
const mime={js:'text/javascript',css:'text/css',html:'text/html',mp3:'audio/mpeg',woff2:'font/woff2',webp:'image/webp',png:'image/png',svg:'image/svg+xml',glb:'model/gltf-binary',jpg:'image/jpeg',json:'application/json',webm:'video/webm',mp4:'video/mp4',bin:'application/octet-stream'}
function drop(id){
 const item=invites.get(id)
 invites.delete(id)
 for(const side of [item?.host,item?.guest])side?.wake?.(410)
}
const clean=setInterval(()=>{
 for(const [id,v] of invites)if(v.host.until<Date.now()||v.guest?.until<Date.now())drop(id)
},5000)
clean.unref()
function member(ttl=45000){return {key:token(),queue:[],until:Date.now()+ttl}}
export const server=createServer(async(req,res)=>{
 res.setHeader('Cache-Control','no-store')
 res.setHeader('Referrer-Policy','no-referrer')
 res.setHeader('X-Content-Type-Options','nosniff')
 function end(code,obj={}){res.writeHead(code,{'Content-Type':'application/json'});res.end(JSON.stringify(obj))}
 const path=req.url.split('?')[0]
 try{
  if(path==='/health')return end(200,{ok:true})
  if(req.method==='GET'||req.method==='HEAD'){
   const file=path==='/'?'index.html':path.slice(1),type=mime[file.split('.').pop()]
   if(!/^[a-zA-Z0-9_.-]+$/.test(file)||!type)return end(404)
   const body=await readFile(new URL(file,import.meta.url))
   res.writeHead(200,{'Content-Type':type});return res.end(body)
  }
  const pages=['https://lochesystem.github.io','https://brasa-e-bigodes.vercel.app'].includes(req.headers.origin)
  if(pages && path.startsWith('/signal/')){
   res.setHeader('Vary','Origin')
   res.setHeader('Access-Control-Allow-Origin',req.headers.origin)
   res.setHeader('Access-Control-Allow-Methods','POST')
   res.setHeader('Access-Control-Allow-Headers','Content-Type')
   res.setHeader('Access-Control-Max-Age','600')
   if(req.method==='OPTIONS')return end(204)
  }
  if(req.method!=='POST'||req.headers['content-type']!=='application/json'||(!pages && (!req.headers.origin || new URL(req.headers.origin).host!==req.headers.host)))return end(403)
  let b=''
  req.setEncoding('utf8')
  for await(const chunk of req){b+=chunk;if(b.length>32000)return end(413)}
  const {id,secret,msg}=JSON.parse(b)
  if(path==='/signal/create'){
   if(invites.size>=300)return end(429)
   const key=token(),host=member(300000)
   invites.set(key,{host})
   return end(200,{id:key,secret:host.key})
  }
  const room=invites.get(id)
  if(!room||room.host.until<Date.now())return end(404)
  if(path==='/signal/take'&&!room.guest){
   room.guest=member()
   room.host.queue.push({type:'connected'})
   room.host.wake?.()
   return end(200,{id,secret:room.guest.key})
  }
  const me=secret===room.host.key?room.host:room.guest&&secret===room.guest.key?room.guest:null
  if(!me)return end(403)
  if(path==='/signal/leave'){drop(id);return end(200)}
  const other=me===room.host?room.guest:room.host
  if(other)me.until=Date.now()+45000
  if(path==='/signal/send'&&other){
   if(me===room.host){
    if(msg?.type!=='view')return end(400)
    other.queue=[msg]
   }else{
    if(other.queue.length>=12)return end(429)
    if(msg?.pick===null||Number.isInteger(msg?.pick))other.queue.push({pick:msg.pick})
    else if(typeof msg?.action==='string'&&msg.action.length<32&&Number.isSafeInteger(msg.stamp))other.queue.push({action:msg.action,stamp:msg.stamp})
    else return end(400)
   }
   other.wake?.()
   return end(200)
  }
  if(path!=='/signal/poll')return end(403)
  if(me.wake)return end(409)
  if(me.queue.length)return end(200,{messages:me.queue.splice(0)})
  const timer=setTimeout(()=>wake(),6500)
  function wake(code=200){
   clearTimeout(timer)
   delete me.wake
   end(code,{messages:me.queue.splice(0)})
  }
  me.wake=wake
  res.on('close',()=>{if(me.wake===wake){clearTimeout(timer);delete me.wake}})
 }catch{end(400)}
})
if(process.argv[1]===new URL(import.meta.url).pathname)server.listen(Number(process.env.PORT)||8787,'0.0.0.0')
