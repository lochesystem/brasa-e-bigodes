// Tristeza e Lembrança. Adaptação para leitura interativa, páginas do PDF.
// # = faixa ilustrada. As demais falas usam o par de retratos da cena.
export const cast=['Collin','Maginos','Nez','Tilda','Filch','Lily','Ratazana','Vurst','Vanestra','Andon','Miz Maggie','Linera','Daz Bellows','Tip']
export const scenes={
// 3–9
1:{
 prologue:[
 '#an0|A neve se acumulava entre as raízes da árvore. Lá dentro, uma janelinha ainda brilhava.|wind',
 '#an1|Daz Bellows ajeitou a manta sobre o filho e alisou o pelo entre as orelhas dele. Quando se virou para apagar a vela, Tip se sentou.',
 'dc|Papai… deixa a vela acesa mais um pouquinho?',
 'cd|Até agora você estava bocejando. O que foi, meu rapaz?',
 'dc|Escuta o vento. Parece que tem alguma coisa lá fora. Fica aqui e me conta uma história?',
 'cd|E qual vai ser desta vez?',
 'dc|A do valente Collin! Aquela do Reino dos Homens!',
 '#an1|Daz riu e se acomodou na cadeira de balanço feita de casca de noz. Sabia de cor cada palavra que seu pai lhe contara tantas noites atrás.',
 'cd|Então deite, pequeno. Quando esta história começa, Collin era um menino mais ou menos da sua idade.',
 'cd|E pode esquecer esse vento. Naquele dia, Tip, era verão…',
 '#en0|Era uma vez um rei chamado Andon. Desde a morte da rainha, criara o príncipe Collin sozinho. Tinha orgulho do filho, mas sentia falta dela.|heal',
 '#en1|Um dia, o capitão Vurst, velho amigo do rei, trouxe uma visita. Era Vanestra, rainha de Dahrklend. Atrás dela marchavam centenas de soldados.|steps',
 '#en1|Fazia anos que Collin não via o pai tão feliz. Em quinze dias, Andon se declarou apaixonado. Na semana seguinte, anunciou o casamento.',
 '#en2|Então veio a tosse. Em poucos dias, Andon já não conseguia sair da cama. Tilda tentou todos os remédios que conhecia. Nenhum funcionou.|hour',
 '#en2|Vanestra passou a governar. Vurst trocou a guarda pelos soldados da rainha. E, noite adentro, ouvia-se o martelar da forja de onde Nez fora expulso.|clack',
 '#en3|Collin chamou Nez, Tilda e Maginos ao laboratório. À luz de velas, os quatro traçaram um plano para expulsar Vanestra e seu exército.',
 '#en3|Uma pancada escancarou a porta. Vurst entrou à frente dos guardas. “Em nome do rei, estão todos presos por conspiração!”|hit'
 ],
 start:[
 '#a0|Nos calabouços do castelo, Collin e seus amigos encontraram um quinto companheiro de cela. Era Filch, um ladrão.|hour',
 '#a1|Meeps trouxe um fio do cabelo de Vanestra. Maginos ergueu a mecha e uma luz azul envolveu os cinco prisioneiros.|magic',
 '#a2|Cinco ratinhos passaram pelas grades. Sob a cadeira do guarda, o castelo parecia pertencer a um gigante.|steps',
 '#c0|Ali estavam as armas que Vurst havia confiscado. Sem fazer barulho, Maginos e Tilda abriram a bolsa.|loot',
 '#c1|“Ela é minha”, sussurrou Collin. E a espada encolheu até caber nas suas pequenas mãos.|magic',
 '#d0|Filch saiu de trás da bolsa com um punhal enroscado na cauda. Apontou para o guarda adormecido.',
 '24|De onde é que você tirou esse punhal, seu pilantrinha?',
 '42|Ele não vai sentir falta. Ou você quer subir lá e devolver?',
 '14|Não pode. O encanto acabou. Nossos pertences mudaram para sempre… assim como nós.',
 '#d1|“Ratos!” O guarda despertou num salto. “Depressa, para os esgotos!”, gritou Maginos.|bell',
 '#c2|Um grito fez o grupo parar. Os guardas encolhiam. No lugar deles, três ratazanas avançavam.|hit',
 '06|Vanestra! Ela sabe!'],
 r4:['20|Aposto que foram ratos que cavaram estes túneis. Sabe-se lá há quantos séculos…','#t|Um grito familiar ecoou lá no fundo dos túneis.|hour','02|Essa é a voz de Miz Maggie!','30|Estamos perto da cozinha. A coitada parece aflita. Vamos encontrá-la, depressa!'],
 r2:['#e01|Filch empurrou uma laje. Lá em cima, Miz Maggie tentava esmagar as baratas que invadiam a cozinha.','04|Vamos ajudá-la!','40|Podemos ao menos discutir isso antes?','a4|Raaaaatos!','4a|Pronto. Agora estou com medo.'],
 r3:['#a0|Do outro lado do pátio, o velho carvalho parecia tocar o céu. E havia uma sombra dando voltas sobre ele.|rook','10|Experimente as unhas novas, rapaz. Aposto que agora conseguimos subir pelo tronco.'],
 end:['#e00|Dois ratos do campo conduziram os viajantes por dentro do carvalho. No coração da árvore havia uma cidade inteira.','b0|Sou Linera, prefeita de Barksburg.','0b|Somos do castelo.','#e00|Entre migalhas de queijo e xícaras de bolota, Collin percebeu que a prefeita procurava alguém entre os recém-chegados.']
},
// 11–14
2:{start:['#q20|Collin apertou a fivela da espada e jogou a capa sobre os ombros. Nez suspirou.','20|Você tem um bom coração, rapaz. Mas voltar ao castelo é loucura.','02|Meu pai voltaria. Ele faria o que é certo.','12|O ferro só endurece quando o martelo bate, Nez.','#e30|Lily, a filha de Linera, não voltara para casa. Nos Túneis de Cristal, a barra de uma ratoeira prendia sua cauda.|clack'],
 r10:['21|Essa luz azul não é natural.','#e30|Lily! Antes que pudessem alcançá-la, os cristais mostraram uma jovem enferma, cercada pelas irmãs da ordem de Tilda.|magic','41|O que foi aquilo?','14|Depois, Filch. Primeiro temos que chegar até Lily!'],
 free:['#t|A barra se ergueu. Lily puxou a cauda para longe da armadilha.|loot'],
 end:['#e31|O caminho de volta estava livre. Desta vez, Linera encontrou na multidão o rosto que tanto procurava.']},
// 15–19
3:{start:['#q22|Na câmara do conselho, o chá esfriava. Maginos ainda tentava entender por que Vanestra mantinha Andon vivo.','10|Se quisesse apenas o trono, teria esperado pelo casamento. O que ela pretende fazer com seu pai?','01|Por menores que sejamos, temos de salvar meu pai e o reino.','50|Eu vou também. Depois do que fizeram por mim, é o mínimo que posso fazer.','#q23|Entre as ratazanas do castelo, talvez alguém soubesse dos planos da rainha.'],
 r2:['#e01|A cozinha voltara a ser um campo de batalha.','3a|As duas coisas que Maggie mais detesta são bagunça e ratos. Hoje ela tem de sobra das duas.'],
 r6:['#q23|Gritos e risadas enchiam a sala de jantar. As ratazanas bebiam e apostavam queijo nos dados.|roll'],
 dice:['#q23|Entre uma aposta e outra, uma ratazana falou demais. Vurst procurava um tomo que guardava um segredo capaz de tornar Vanestra vulnerável.'],
 vision:['#e10|Nos cristais, as torres de Nextor brilhavam. Uma besta de ferro soltou um jato de fogo contra as muralhas dos elfos.|magic'],
 meeps:['#e03|Mesmo derrotado, o capitão riu. Alguma coisa se mexia na bolsa dele.','71|Quando Sua Majestade descobrir o segredo de vocês, quero ver o que vão fazer!','#e02|Maginos cortou a bolsa. Um pequeno dragão rubi saltou para seu ombro.|loot','17|Meeps! Meu velho amigo!','05|Deixe Vurst fugir. Ele já foi amigo de meu pai.'],
 end:['#q22|Meeps estava a salvo. Com o que descobriram no castelo, os ratos já podiam planejar o próximo passo.']},
// 20–24
4:{start:['#q30|Duas missões, seis ratos. Nez baixou os olhos. Collin pousou a mão no ombro do amigo.','20|Deixar você ir sem mim… Não sei, rapaz. Me sinto um covarde.','02|As duas missões são igualmente importantes. Eu vou atrás de meu pai. Você precisa descobrir o que fizeram com suas invenções.','20|Então nos vemos na forja. E trate de não demorar!'],
 shelf:['#q42|Na estante, uma marca na poeira desenhava o contorno de um livro desaparecido.','10|Meu tomo! A resposta que procuramos pode estar dentro dele.'],
 king:['#e11|Livre das duas aranhas, Collin subiu no travesseiro. O peito de Andon mal se movia.','09|Pai…','#e11|O rei ainda respirava. As marcas vermelhas no pescoço de Andon confirmavam a suspeita de Collin. Veneno.'],
 r14:['#t|Nez forçou a conexão com o martelo e aparou a peça antes que batesse no chão. Atrás dela havia uma passagem.|clack'],
 r15:['#q31|Dezenas de patas martelavam e apertavam parafusos. A máquina de ferro e aço teria parecido enorme até para um homem.|hit','20|Santa Ratolina… Olha o tamanho disso!'],
 end:['#q31|O barulho dos martelos cessou. Ali estava a Besta de Vanestra, construída com as invenções de Nez.']},
// 25–28
5:{start:['#q32|Andon vivia. Mas Vanestra estava prestes a iniciar uma guerra contra Nextor em nome do rei.','14|Precisamos avisar os elfos. Conheço alguém que pode chegar a tempo. Convencê-lo é outra história.','41|Bom, foi um prazer conhecer vocês.','21|Pode contar com a gente, Maginos. Do que precisa?','12|Precisamos de Brodie.','#q33|Pela primeira vez, Nez se arrependeu de ter falado por todos.|pounce'],
 r8:['08|Estes eram os aposentos de minha mãe.','#t|Fios de teia cobriam os móveis. Do outro lado do quarto, Lily distinguiu uma penteadeira de bronze.'],
 r7:['#e12|Maginos parou na soleira. Vanestra em pessoa revirava sua escrivaninha.','18|Quietos…','#e12|As campainhas do relógio soaram nos aposentos da rainha. Vanestra se levantou de um salto.|bell','81|Maginos… velho tolo!'],
 end:['#q33|O grupo tinha uma garra de Brodie. Agora precisava da ajuda do próprio gato.']},
// 29–33
6:{start:['#q41|O aviso precisava alcançar Nextor antes do exército. Nenhum dos ratos corria tão depressa.','14|Se atrairmos Brodie com a promessa de erva de gato, talvez o velho corvo nos faça um favor.','41|Que plano excelente. Se o gato não nos comer, o corvo come.','24|O pior é que, pela primeira vez, você pode ter razão.'],
 r3:['#a0|Pelo buraco na muralha, os ratos viram o campo de batalha. Uma sombra cruzou o pátio.|rook'],
 crow:['#q40|O bico desceu. Antes que acertasse o alvo, uma pata gigantesca interceptou o corvo.|pounce','#e13|Com Brodie vigiando, os ratos ataram um pergaminho à perna do corvo. O próprio rei dos elfos deveria recebê-lo.'],
 end:['#e13|A mensagem partiu nas asas do corvo. Linera recebeu os heróis e apontou para o alto da árvore.','#e00|Do alto do carvalho, viram um exército diante do castelo.']},
// 34–36
7:{start:['#q42|Por Nextor, os ratos tinham feito o que podiam. Restava a rainha.','31|E como se resolve um problema como Vanestra?','13|Meu velho tomo. Há anos não o abro, mas os sábios registraram nele segredos que já esquecemos.','#q43|Depois do saque, o livro podia estar em qualquer lugar. Se é que ainda estava inteiro.'],
 tome:['#e20|Juntos, abriram a capa pesada. À luz de uma vela, Maginos virou as folhas frágeis até encontrar o relato de uma guerra antiga.','14|Os metamorfos podem tomar qualquer aparência. Só o fogo pode destruí-los.','21|E como se faz um deles revelar a forma verdadeira?','12|Aqui! À meia-noite, todos são obrigados a permanecer uma hora na forma natural.','51|Então encontramos a resposta?','15|Não. Mas é um começo magnífico.'],
 end:['#e20|O tomo estava seguro. Pela primeira vez, os ratos sabiam a hora exata em que a rainha estaria vulnerável.']},
// 37–42
8:{start:['#q50|Nez já tinha um plano para a meia-noite.','21|Pegamos umas tochas e pronto. Por que essa cara?','12|Antes que o fogo possa alcançá-la, precisamos vencer as defesas dela. Com a Lâmina da Tristeza.','21|Aquela espada é amaldiçoada!','03|É a espada de meu pai. Por que todo mundo sabe disso menos eu?','#q51|Tilda contou que Andon estava ausente quando a rainha morreu. Ele voltou dois dias depois.','30|Seu pai se culpava por ter escolhido a guerra. Ergueu a espada e a amaldiçoou. Desde então, dizem que ela fere também quem a empunha.'],
 r1:['#t|Nas passarelas do esgoto, todos taparam o focinho.','43|Já seria horrível com um nariz humano. Agora…'],
 levitate:['#t|Leves como o ar, os ratos flutuaram pelos túneis. Filch segurou a barriga.|magic','34|Nem pense nisso, Filch!'],
 tray:['#e01|Com o elixir a bordo, o grupo se escondeu na bandeja de Miz Maggie. A cozinheira levou os passageiros até o quarto do rei.'],
 heal:['#e11|Andon abriu os olhos. Ao lado do travesseiro, um minúsculo rato falava com a voz de seu filho.|heal','90|Collin? Como…?','09|Não há tempo, pai. O reino precisa da sua espada!','90|Meu baú… Ao pé da cama.'],
 save:['#e11|Com um fio da escova de Vanestra, Maginos deu ao rei uma forma pequena o bastante para fugir pelos túneis.|magic'],
 end:['#e32|A Lâmina da Tristeza estava nas mãos dos ratos. O plano para enfrentar Vanestra podia começar.']},
// 43–47
9:{start:['#q52|Uma sombra se moveu nos Túneis Reais. Vurst esperava com a espada em punho.','70|A bruxa não acreditou que viessem por aqui. Um soldado confia nos próprios instintos. Renda-se com honra, príncipe.','07|Honra? Você era amigo de meu pai. Como pôde trair seu juramento?','#q53|Por um instante, o desprezo no rosto do capitão deu lugar ao arrependimento.','70|Seu pai foi um guerreiro. Depois que sua mãe morreu, ele só quis saber de paz.'],
 ally:['#q53|Vurst baixou a espada. Desta vez, caminharia ao lado dos ratos.'],
 maggie:['#e01|Foi preciso insistir. Por fim, Maggie aceitou que ficar no castelo podia piorar as coisas.'],
 away:['#e01|Maggie beijou a cabeça branca do rei. Ele agradeceu baixinho. Ela o embrulhou num guardanapo e o acomodou no bolso do avental.'],
 midnight:['#e21|O martelo do relógio bateu doze vezes. Suspensa em fios de teia, Vanestra começou a mudar.|bell','78|Sinto muito, mas…','#e22|O capitão sacou a pistola e se colocou entre os ratos e a aranha.|clack','87|Vuuurst!'],
 end:['#e22|Vurst ficou para trás, atraindo a atenção da aranha. Os dois ratos escaparam com o Anel da Lembrança.']},
// 48–51
10:{start:['#q60|Collin desapareceu nos túneis. Nez apertou o cinto.','24|Vamos voltar à barriga da Besta. Um faz-tudo sabe respeitar o fogo. Hoje vamos acender o maior incêndio que aquela forja já viu.','#q61|Primeiro, precisavam de explosivos. Depois, de uma distração que levasse Vanestra à forja ao soar da meia-noite.'],
 r10:['#q51|Cada cristal mostrou o mesmo quarto de um ângulo diferente. A rainha, muito doente, oferecia ao jovem Andon um anel de safiras.','#q51|“Não, meu amor”, insistiu Andon. “Guarde o anel para você e a criança.”','#q51|A rainha sorriu. O anel nunca protegera quem o usava. Servia para proteger aqueles que seu dono amava.'],
 r15:['#q31|Até os inimigos pararam para ouvir. Lá no alto, um relógio começou a bater. Nez olhou para os companheiros e assentiu.|bell'],
 blast:['#e33|A roda seca explodiu em lascas ardentes. As engrenagens travaram de uma vez e as ratazanas voaram pelos ares.|hit'],
 end:['#q62|Muito acima deles, um grito de fúria atravessou o castelo. Vanestra vinha a caminho.']},
// 52–58
11:{start:['#q62|“Pelo rei!” O martelo de Nez abriu caminho na forja em chamas. De repente, os lacaios começaram a recuar.|swing','20|Calma! É o nosso castelo. Quem vem atrás do príncipe é que devia estar com medo.','#q63|Collin e seu companheiro corriam a toda velocidade. A criatura atrás deles parou ao ver o que restava da Besta.|pounce'],
 fallen:['#q63|Golpe após golpe, a Lâmina da Tristeza empurrou Vanestra até o fogo. O anel caiu nas chamas.','80|Não!','#q62|Uma mão espectral agarrou a feiticeira e a puxou de volta para o fogo. A forja começou a desabar.|magic'],
 save:['#e11|A escova se desfez. Nez acolheu nos braços um minúsculo rato branco. Era o rei.|magic'],
 end:['#e23|Os canos os lançaram no fosso. Filch foi o primeiro a alcançar a margem e ajudou os outros a subir. O castelo ardia, mas o carvalho permanecia de pé.','#e00|Em Barksburg, brindaram aos heróis. As feridas sararam. A preocupação de Collin com o reino, não.','#e23|Uma noite, Collin subiu sozinho à muralha. Um a um, os amigos chegaram.','40|Há coisas perigosas lá fora à noite.','24|E você achou que a gente não ia perceber?','01|Já está na hora. Ainda há muito a fazer.','10|Sem dúvida. Nossa história acaba de começar.']}
}

// O registro pertence a cada partida. Nunca depende de índices na iniciativa.
export function events(s){
 const n=s.chapter,r=s.room,list=[]
 if(s.over==='loss')return list
 if(s.opening&&n===1&&!s.chronicle?.includes('start'))list.push('prologue')
 if(s.opening)list.push('start')
 if(s.intro)list.push('r'+r)
 if(n===2&&s.free)list.push('free')
 if(n===3){
  if(s.info.includes('dice'))list.push('dice')
  if(s.vision)list.push('vision')
  if(s.meeps)list.push('meeps')
 }
 if(n===4){
  if(r===7&&!s.split&&!s.foes.some(f=>f.hp))list.push('shelf')
  if(s.kingSaved)list.push('king')
 }
 if(n===6&&s.crowGone)list.push('crow')
 if(n===7&&s.tome&&!s.readTome)list.push('tome')
 if(n===8){
  if(s.flew)list.push('levitate')
  if(s.tray)list.push('tray')
  if(s.cured)list.push('heal')
  if(s.kingRescued)list.push('save')
 }
 if(n===9){
  if(s.foes.some(f=>f.captain&&f.ally))list.push('ally')
  if(s.maggieLeft)list.push('maggie')
  if(s.kingAway)list.push('away')
  if(s.midnight)list.push('midnight')
 }
 if(n===10&&s.device==='spent')list.push('blast')
 if(n===11){
  if(s.defeated)list.push('fallen')
  if(s.rescue&&s.kingRescued)list.push('save')
 }
 if(s.over==='win')list.push('end')
 return list.filter(k=>scenes[n]?.[k]&&!s.chronicle?.includes(k))
}
