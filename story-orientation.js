// O painel continua horizontal mesmo quando o navegador recusa a rotação.
let active
export function enterStory(el,env=window){
 const nav=env.navigator
 const bridge=env.BrasaScene
 const mobile=bridge||nav?.userAgentData?.mobile||/Android|iPhone|iPod|Mobile/i.test(nav?.userAgent||'')||
  (nav?.maxTouchPoints>0&&env.matchMedia?.('(pointer: coarse) and (max-width: 600px)').matches)
 if(!mobile)return ()=>{}
 el.setAttribute('data-handheld','')
 const owner={}
 active=owner
 const orientation=env.screen?.orientation
 let requested=false,native=false
 const unlock=()=>{try{orientation.unlock()}catch{}}
 try{
  if(bridge){
   bridge.landscape(true)
   native=true
  }else if(orientation?.lock&&orientation.unlock){
   requested=true
   Promise.resolve(orientation.lock('landscape')).then(()=>{
    // Uma promessa tardia não deve liberar o bloqueio da cena seguinte.
    if(!active)unlock()
   },()=>{requested=false})
  }
 }catch{requested=false}
 return ()=>{
  if(active!==owner)return
  active=null
  if(native){try{bridge.landscape(false)}catch{}}
  if(requested)unlock()
 }
}
