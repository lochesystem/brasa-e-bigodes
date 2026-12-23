// Servidor opcional de convites de uso único. Nunca recebe a partida.
import {createServer} from 'node:http'
import {randomBytes} from 'node:crypto'
import {readFile} from 'node:fs/promises'
const invites=new Map(),token=()=>randomBytes(24).toString('hex')
const mime={js:'text/javascript',css:'text/css',html:'text/html',mp3:'audio/mpeg',woff2:'font/woff2',webp:'image/webp',png:'image/png',svg:'image/svg+xml',glb:'model/gltf-binary',jpg:'image/jpeg',json:'application/json',webm:'video/webm',mp4:'video/mp4',bin:'application/octet-stream'}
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
  if(req.method!=='POST'||req.headers['content-type']!=='application/json'||new URL(req.headers.origin).host!==req.headers.host)return end(403)
  let b=''
  for await(const chunk of req){b+=chunk;if(b.length>26000)return end(413)}
  const {offer,answer,id,secret}=JSON.parse(b)
  const valid=s=>typeof s==='string'&&/^[\w-]{20,24000}$/.test(s)
  for(const [key,v] of invites)if(v.until<Date.now())invites.delete(key)
  if(path==='/signal/create'&&valid(offer)){
   if(invites.size>=300)return end(429)
   const key=token(),pass=token()
   invites.set(key,{offer,secret:pass,until:Date.now()+300000})
   return end(200,{id:key,secret:pass})
  }
  const item=invites.get(id)
  if(!item)return end(404)
  if(path==='/signal/take'&&!item.taken){item.taken=true;return end(200,{offer:item.offer})}
  if(path==='/signal/answer'&&item.taken&&!item.answer&&valid(answer)){item.answer=answer;return end(200)}
  if(path==='/signal/poll'&&secret===item.secret){
   if(item.answer)invites.delete(id)
   return end(200,{answer:item.answer})
  }
  end(403)
 }catch{end(400)}
})
if(process.argv[1]===new URL(import.meta.url).pathname)server.listen(Number(process.env.PORT)||8787,'0.0.0.0')
