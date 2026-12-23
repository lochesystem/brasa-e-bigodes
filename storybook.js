// Tristeza e Lembrança. Páginas contadas a partir da capa do PDF.
// Matrizes na orientação dos diagramas, de cima para baixo. Não são itinerários.
// Nenhuma permissão de passagem é inferida só pela proximidade das peças.
export const rooms={
 sewer:'Esgoto',pipes:'Encanamentos',royal:'Túneis Reais',queen:'Aposentos da Rainha',galley:'Cozinha',guard:'Casa de Guarda',kitchen:'Túneis da Cozinha',entrance:'Entrada do Túnel',
 yard:'Pátio',dining:'Sala de Jantar',passage:'Túneis da Sala de Jantar',
 crystal:'Túneis de Cristal',lab:'Laboratório de Alquimia',drain:'Cano de Drenagem do Esgoto',
 king:'Aposentos do Rei',forge:'Forja'
}
export const chapters={
 1:{title:'Voo para Barksburg',pdf:6,limit:6,start:'guard',count:4,exclude:[5],
    grid:[['entrance','kitchen'],[null,'guard']],space:30},
 2:{title:'A cauda de Lily',pdf:12,limit:5,start:'yard',count:4,require:[5],
    grid:[['yard','passage','crystal']],separate:{hero:5,room:'crystal',trapped:true,cheese:1,card:'Covardia Intensa'}},
 3:{title:'As uvas das ratazanas',pdf:16,limit:5,start:'kitchen',count:4,require:[1],
    grid:[['kitchen',null],['dining','crystal']]},
 4:{title:'A Forja da Besta',pdf:21,limit:6,start:'lab',count:6,
    grid:[['lab','king'],['drain','forge']],splitAfter:'lab'},
 5:{title:'Gato-e-rato',pdf:26,limit:6,start:'forge',count:4,
    grid:[['lab','kitchen','passage'],[null,null,'forge']],blocked:['crystal'],standardOnTop:2},
 6:{title:'Campos de Barksburg',pdf:29,limit:6,start:'dining',count:4,require:[2],
    grid:[['guard','galley'],['entrance','dining']],standardOnTop:3},
 7:{title:'O Tomo Perdido',pdf:34,limit:4,start:'entrance',count:4,
    grid:[['entrance','kitchen']],standardOnTop:2,space:0},
 8:{title:'Procurando pela Tristeza',pdf:37,limit:6,start:'lab',count:4,standardOnTop:2,space:11,
    grid:[['galley','guard','king'],['dining','lab',null]]},
 9:{title:'A Redenção de Vurst',pdf:43,limit:5,start:'royal',count:2,require:[0],exclude:[2],space:0,
    grid:[[null,'royal'],['passage','kitchen'],['queen',null]]},
 10:{title:'De volta à barriga da besta',pdf:48,limit:7,start:'guard',count:4,require:[2],exclude:[0],space:27,
    grid:[['guard',null],['crystal',null],['drain','forge']],standardOnTop:2,blocked:['queen']},
 11:{title:'O incêndio final',pdf:52,limit:6,start:'forge',count:6,grid:[['sewer','pipes','forge']],standardOnTop:0}
}
export function setupBook(n,ids){
 const c=chapters[n]
 if(!c||!Array.isArray(ids)||ids.length!==c.count||new Set(ids).size!==c.count||
   ids.some(i=>!Number.isInteger(i)||i<0||i>5||c.exclude?.includes(i))||
   c.require?.some(i=>!ids.includes(i)))throw Error('Grupo incompatível com o capítulo')
 const tiles=c.grid.flatMap((row,y)=>row.flatMap((id,x)=>id?[{id,x,y}]:[]))
 const heroes=ids.map(id=>id===c.separate?.hero?{...c.separate}:{hero:id,room:c.start})
 return {tiles,heroes,limit:c.limit}
}
export function splitAfterLab(ids){
 setupBook(4,ids)
 const a=ids.slice(0,3),b=ids.slice(3)
 if(a.includes(0)===a.includes(2))throw Error('Collin e Nez devem ficar em grupos diferentes')
 return [a,b]
}
