// Mudanças por cena e índice de fala (a partir de zero).
const N='conto-ninho',T='conto-travessura',S='conto-sombra',F='conto-fuga',L='conto-lembranca'
export const themes={
 [N]:'À luz da vela',[T]:'Um punhal na cauda',[S]:'Passos na torre',
 [F]:'Por um fio',[L]:'O anel de Andon'
}
export const cues={
 1:{prologue:{0:N,11:S,16:F},start:{0:S,5:T,9:F},r4:S,r2:{0:T,3:F},r3:S,end:{0:N,3:L}},
 2:{start:L,r10:S,free:N,end:L},
 3:{start:S,r2:T,r6:T,dice:T,vision:S,meeps:{0:S,2:N},end:N},
 4:{start:L,shelf:S,king:L,r14:S,r15:F,end:S},
 5:{start:{0:S,2:T},r8:L,r7:{0:S,2:F},end:T},
 6:{start:T,r3:S,crow:F,end:{0:N,1:S}},
 7:{start:S,tome:{0:S,4:T},end:N},
 8:{start:{0:S,4:L},r1:T,levitate:T,tray:F,heal:L,save:N,end:S},
 9:{start:{0:S,3:L},ally:L,maggie:N,away:L,midnight:{0:S,2:F},end:L},
 10:{start:F,r10:L,r15:S,blast:F,end:S},
 11:{start:F,fallen:{0:F,2:S},save:L,end:{0:L,1:N}}
}
export function storyTheme(n,key,index){
 const changes=cues[n]?.[key]
 if(typeof changes==='string')return changes
 for(let i=index;i>=0;i--)if(changes?.[i])return changes[i]
 return N
}
