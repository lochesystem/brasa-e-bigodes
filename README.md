# Brasa & Bigodes — Os três faróis

[Abrir o jogo](https://lochesystem.github.io/brasa-e-bigodes/)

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
