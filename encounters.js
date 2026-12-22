// Row-major order of the supplied 18-card sheet. Six pages, then surge.
// r rat, e elite, b roach, g greedy roach, c centipede, s spider.
export const sheets=[
 '5b 1e2r 1c2r 3e 1s3r 4r 1c',
 '6g 2r4b 1s4b 1c2e 4e 1s3r 1c',
 '7b 6g 1s3r 3e 1c4r 2r2e 1s',
 '6b 6g 1c3r 3e 1s4r 4e 1c',
 '2e3b 3r 3e 1c5b 5r 3r2e 1s',
 '2r1e 6g 2r4b 1s2e 1c3r 4e 2r',
 '3r 6g 3r3b 1s1c 1c3r 4e 1s',
 '5b 3e 1c3r 4r 2r2e 1s2e 2e',
 '1r2e 7b 1s4b 4r 1s1c 1s2e 1c',
 '6g 3r 2r5b 2e4b 1c3e 1s3e 2r',
 '5g 2r3b 1s 1c2e 3e 1s3r 1c',
 '2r3b 3r 3e 1c4b 4r 2r2e 1s',
 '4g 6b 1s3b 3r 3e 1s2e 2r',
 '4b 2e2b 1c2r 3r 2r2e 1s2e 2r',
 '6b 5g 1s2r 3e 1c3r 4r 1s',
 '3r 5g 2r4b 1s2e 1c3r 3e 1c',
 '3r 5g 2r4b 1s1c 1c3r 3e 1s',
 '5g 3r 2r4b 2e3b 1c3r 1s2e 2r'
].map(row=>row.split(' '))
export const types={
 v:['Capitão Vurst','Capitães',3,4,3],f:['Brodie','Brodie',4,4,2],k:['Skitter-Clak','Skitter-Clak',5,3,2],
 w:['Tecelã','Tecelãs',6,3,2],
 r:['Rato guerreiro','Ratos guerreiros',0,2,1],
 e:['Rato de elite','Ratos de elite',2,3,2],
 b:['Barata','Baratas',1,1,0],
 g:['Barata voraz','Baratas vorazes',1,1,0],
 s:['Aranha','Aranhas',6,3,1],
 c:['Centopeia','Centopeias',5,3,2]
}
export const kind=(s,f)=>f?.kind||([2,8].includes(s.room)?'b':'r')
export const footprint=k=>['s','c','w','f','k'].includes(k)?4:1
export function occupancy(s,p){
 return [...s.team,...s.foes].reduce((n,u)=>n+(u.hp>0&&u.p===p?footprint(u.kind):0),0)
}
export const decode=row=>Array.from(row.matchAll(/(\d+)([rebgscwvfk])/g),m=>[+m[1],m[2]])
export const describeRow=row=>decode(row).map(([n,k])=>n+' '+types[k][n===1?0:1].toLowerCase()).join(' e ')
export const hard=id=>id>=1&&id<=9
export function prepareEncounter(s,m,shuffle,back=false,legacy=false){
 if(!s.packs)s.packs=[false,true].map(d=>shuffle(sheets.map((_,i)=>i).filter(i=>hard(i)===d)))
 if(back&&s.tunnelCard){s.encounter=s.tunnelCard;s.encounter.pending=false;return}
 const special=legacy||back||[0,2,8].includes(s.room)
 const tier=s.chapter===1?0:Number(s.page>=3)
 if(!s.packs[tier].length)s.packs[tier]=shuffle(sheets.map((_,i)=>i).filter(i=>hard(i)===!!tier))
 const id=special?-1:s.packs[tier].pop()
 const title=legacy?'Encontro em curso':special?({0:s.chapter===3?'A guarda do badalo':'A guarda da prisão',2:'O jantar de Maggie',8:'O casulo de Lily'}[s.room]||'Caminho de volta'):id<12?'Ratoeiras':id<15?'Emboscada':'Patrulha'
 const row=special?s.foes.length+kind(s):sheets[id][Math.min(5,s.page-1)]
 const surge=special?({0:'2r',2:'3g',8:'1s'}[s.room]||'2r'):sheets[id][6]
 s.encounter={id,title,row,surge,page:s.page,pending:!legacy&&!back,ambush:id>=12&&id<15}
 if(!special){
  s.foes=[]
  spawnWave(s,m,row,shuffle)
  if(id<12){
   const clear=m.pts.map((_,i)=>i).filter(i=>![...s.traps,...m.spawn,m.goal,m.second].includes(i)&&!s.foes.some(f=>f.p===i)&&!(s.room===1&&i>=24))
   s.traps.push(...shuffle(clear).slice(0,2))
  }
 }
 if(s.room===4)s.tunnelCard=s.encounter
}
export function spawnWave(s,m,row,shuffle){
 const free=m.pts.map((_,i)=>i).filter(i=>!m.enemies.includes(i)&&i!==m.goal&&i!==m.second&&!m.spawn.includes(i)&&!(s.room===1&&i>=24))
 const spaces=[...shuffle(m.enemies),...shuffle(free)]
 const count=p=>occupancy(s,p)
 const added=[]
 for(const [n,k] of decode(row))for(let j=0;j<n;j++){
  const p=spaces.find(i=>!count(i))??spaces.find(i=>count(i)+footprint(k)<=4)
  if(p==null)continue
  s.foes.push({p,hp:1,kind:k});added.push(k)
 }
 return added.length
}

