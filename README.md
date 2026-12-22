# Fuga para Barksburg

[Iniciar a fuga](https://lochesystem.github.io/brasa-e-bigodes/)

Protótipo de fã em português, com fichas, cartas e tabuleiros fornecidos pelo jogador. Escolha quatro dos cinco heróis disponíveis. Lily tem ficha para consulta. Toque em um retrato para conferir equipamentos e passar achados a aliados próximos. A música pode precisar do primeiro toque para começar.

A grade da Sala da Guarda leva ao Esgoto. Atravesse o canal até a margem esquerda e siga pelos Túneis da Cozinha. O alçapão leva à Cozinha e permite voltar aos túneis. A saída norte leva à Entrada do Túnel e depois ao Pátio. Partidas antigas na Galeria dos Canos retomam a travessia no Esgoto.

A trilha mostra a ordem da rodada de cima para baixo na lateral esquerda. O dourado marca a vez atual e o verde indica a próxima. A marca de verificação identifica quem já agiu. Toque no grupo inimigo para consultar a ordem completa.

O jogo usa miniaturas em 3D e seis cartas de busca. Os poderes, encontros e regras de movimento foram simplificados. A aventura anterior continua disponível com salvamento independente.

## Livro de campanha

A capa oferece acesso à partida salva e ao roteiro do primeiro capítulo. As prévias mostram os locais, inclusive o desvio opcional, sem avançar a partida. O Compêndio reúne os seis heróis, nove entradas do bestiário, o dado de ação, os marcadores, as regras e o acervo de busca. Cada local tem uma abertura ilustrada.

## Combate e tempo

Escolha um inimigo ao alcance e toque em **Jogar os dados**. A defesa inimiga é automática. Quando um inimigo atacar, confira os acertos e role a defesa do herói. A opção de defesa rápida acelera o giro e mantém o comando manual.

Toque no objetivo para consultar a ampulheta e a roda. Cada captura ou roda completa avança a página. A faixa informa a causa, a página atual e o limite. No Pátio, tirar 1 no movimento fora da árvore atrai o corvo.

## Cartas e dados

- O baralho jogável contém seis cartas. A aba Acervo agrupa as ilustrações de busca em 61 nomes, com traduções de trabalho. As demais cartas servem para consulta.
- Depois de uma busca bem-sucedida, toque no retrato de um aliado compatível para entregar o item. O destinatário deve estar na mesma casa ou em uma casa adjacente. Também é possível administrar a mochila pelo retrato na mesa.
- No turno do herói, abra a arma equipada para voltar à inicial. Abra o pergaminho para ativar a levitação. Armaduras e acessórios compatíveis entram em uso automaticamente.
- A textura fornecida em DiceUV define os números e símbolos das faces. O módulo faces.js é compartilhado por chapter.js e roll.js. Execute `npm test` para verificar as seis combinações, a busca, ataques, bloqueios e bônus de equipamento.

| Movimento | Símbolos |
| --- | --- |
| 1 | Queijo |
| 1 | Arco e estrela |
| 2 | Arco |
| 2 | Espada e estrela |
| 3 | Espada e escudo |
| 3 | Espada, escudo e estrela |

## Materiais do protótipo

As pranchas de busca e iniciativa fornecidas pelo jogador foram separadas em ilustrações para o acervo e o bestiário. Os retratos, os seis itens jogáveis, os ícones de ação e os ambientes receberam novas pinturas. Os arquivos originais do Drive não são necessários para jogar.

## Controles do tabuleiro

Arraste para girar ou inclinar e use dois dedos ou a roda do mouse para ampliar. Com zoom, arraste para deslocar. O olho alterna a vista de cima. A seta circular restaura o enquadramento. A câmera esconde os controles para observar a mesa. Em navegadores sem WebGL 2, a versão leve usa as mesmas cenas pré-renderizadas com ângulo fixo.

Passe o cursor ou segure um ponto dourado por meio segundo para consultar o caminho e seu custo. Toque rapidamente no ponto para andar ou num alvo vermelho para atacar. Um movimento pode ser desfeito antes de agir, desde que não tenha ativado uma ratoeira. A opção de resumir os combates dos inimigos fica em Ajustes. A partida é salva neste navegador.

# Brasa & Bigodes — Os três faróis

[Abrir o jogo](https://lochesystem.github.io/brasa-e-bigodes/farois.html)

Uma aventura tática original para navegador em português. Conduza quatro camundongos por três dioramas e acenda os faróis do vale. Jogo local por turnos, com salvamento automático no navegador. Não é adaptação oficial de outro jogo.

## Teste local

Use um servidor HTTP estático, por exemplo `python -m http.server 8000`, e abra http://localhost:8000 em um navegador moderno. Quando WebGL 2 está indisponível, lite.js usa Canvas 2D com as miniaturas pré-renderizadas de figures.webp. Consulte o livro no cabeçalho para as regras. A lupa + permite ampliar e arrastar o mapa.

## Organização

- rules.js contém o estado e a resolução das ações.
- play.js controla entrada, áudio, interface, turnos e salvamento.
- art.js cria miniaturas, tabuleiros e animações proceduralmente em Three.js.
- vendor.js reúne Three.js 0.178.0, RoundedBoxGeometry e mergeGeometries em um módulo ES local. Tipografia Cinzel e Nunito Sans. Veja licenses.txt.
- Execute `node sim.mjs` com Node 24 para simular duzentas aventuras, sem interface gráfica.

## Som e dados

Toque em Rolar dado para iniciar. Toque na animação para adiantar o resultado. Em Som e dados ajuste música, efeitos e velocidade. As preferências ficam no dispositivo.

- vale.mp3 é a música instrumental original deste protótipo. Para substituir a trilha, troque o arquivo ou altere a URL em sound.js.
- sound.js sintetiza percussão, impactos e sinais por evento usando Web Audio.
- dice.js e dice.css apresentam os resultados já calculados, sem sortear novamente.
