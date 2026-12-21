// Original scalable emblems, grouped by their role in the player interface.
const brass='#f6c675',shade='#733528',glint='#fff0b9'
const mouse='<path fill="#d9bd94" d="M22 31C-7 34 7 0 23 15Q32 20 41 15C57 0 71 34 42 31L36 48Q32 55 28 48Z"/><path fill="#281721" d="m21 32 8 6q-9 5-8-6m22 0-8 6q9 5 8-6"/>'
const glyphs={
 crown:'<path fill="#cc7e37" d="M6 20L18 28L23 14L32 24L41 14L46 28L58 20L51 45Q32 53 13 45Z"/><path fill="'+brass+'" d="M6 20L15 37L22 32L32 45L42 32L49 37L58 20L51 45L32 50L13 45Z"/><path fill="#b52b21" d="M25 30Q32 18 39 30V40L32 46L25 40Z"/><path d="M29 31V38" stroke="'+glint+'" stroke-width="3"/><path fill="#55b5d8" d="M13 32L19 35V42L14 40ZM51 32L45 35V42L50 40Z"/>',
 hour:'<path stroke="'+brass+'" stroke-width="4" d="M15 10V54M49 10V54M10 9H54M10 55H54"/><path fill="#fff3d4" d="M19 13H45C44 26 35 25 35 32S44 38 45 51H19C20 38 29 39 29 32S20 26 19 13"/><path fill="'+shade+'" d="M21 19Q32 23 43 19L32 32Z M21 50L32 42L43 50Z"/>',
 key:'<path fill="#a4f0dd" d="M9 24L32 9L55 24L49 46L37 53L39 38A10 10 0 1 0 25 38L27 53L15 46Z"/><path fill="#498483" d="M9 24L22 29L27 53L15 46ZM55 24L42 29L37 53L49 46"/>',
 insect:'<g stroke="#ba9aef" stroke-width="3" stroke-linejoin="round" fill="none"><path d="M23 23H7M41 23H57M22 29L15 31L7 40M42 29L49 31L57 40M23 38L17 42L18 53M41 38L47 42L46 53"/></g><path fill="#8156ba" d="M21 18L32 10L43 18L47 30L41 46L32 55L23 46L17 30Z"/><path fill="#d6bdff" d="M21 18L32 10L43 18L32 29ZM19 31L30 27V49Z"/>',
 rat:'<path fill="#b04635" d="M7 46L23 36L46 30L57 50L32 55Z"/><path fill="#988276" d="M7 29L24 20L38 9L39 19L49 12L43 28L29 44L15 40L17 36L9 35Z"/><path fill="#ff493a" d="M22 26L35 20L31 27Z"/><path fill="'+glint+'" d="M11 34H17L15 41Z"/><path fill="#2e2531" d="M5 28L12 27L8 34Z"/>',
 claw:'<path fill="'+glint+'" d="M9 55Q17 18 48 11L55 24Q24 30 9 55"/><path fill="#c7a88b" d="M9 55Q21 25 55 24Q24 32 9 55"/>',
 stun:mouse+'<path d="M32 26Q35 22 36 26C37 31 27 32 27 25C27 16 42 16 42 26Q42 34 32 35" fill="none" stroke="#512432" stroke-width="3"/>',
 charm:mouse+'<path fill="#ff592e" stroke="#ffb037" stroke-width="2" d="M19 30L29 37Q19 43 19 30ZM45 30L35 37Q45 43 45 30Z"/>',
 ability:'<path d="M32 4L39 21L52 12L47 27L61 32L47 37L52 52L39 43L32 60L25 43L12 52L17 37L3 32L17 27L12 12L25 21Z" fill="#ffcc69"/><path d="M21 42H25L33 19L41 42H45M27 34H39" stroke="#692919" fill="none" stroke-width="4"/>'
}
export function badge(k){
 const edge=['key','insect'].includes(k)?'<path d="M32 2L58 17V47L32 62L6 47V17Z"/>':k==='ability'?'<rect x="4" y="10" width="56" height="44" rx="6"/>':'<circle cx="32" cy="32" r="29"/>'
 return '<svg class="badgeArt" viewBox="0 0 64 64" aria-hidden="true"><g stroke="#c39257" stroke-width="2" fill="#2c1e25">'+edge+'</g>'+glyphs[k]+'</svg>'
}
export const atlas=[
 ['crown','Coroa','Campanha','Identifica o capítulo e a companhia de heróis.'],
 ['hour','Ampulheta','Tempo','Quando a página chega ao limite, a fuga termina. Cada captura avança uma página.'],
 ['key','Fechadura','Exploração','Na mesa, a estrela indica a saída. Livre a sala e leve um herói até ela. No Pátio, reúna todos.'],
 ['nez','Nez','Companhia','Inventor e guerreiro. Seu martelo é uma boa escolha para o combate de perto.'],
 ['ability','Habilidade','Ações','Use Poder para gastar queijo. Tilda pode curar. Os outros heróis reforçam o próximo ataque.'],
 ['insect','Inseto','Cozinha','A infestação de baratas aparece no desvio opcional da Cozinha.'],
 ['stun','Atordoado','Condição','O herói perde o movimento no próximo turno. Nez é imune.'],
 ['rat','Rato de elite','Acervo','Referência para o símbolo da patrulha. A variante de elite ainda não participa dos encontros.'],
 ['charm','Enfeitiçado','Acervo','Condição reservada para aventuras futuras. Não afeta a partida atual.'],
 ['claw','Garra de Brodie','Acervo','Peça de referência. Brodie ainda não participa deste capítulo.']
]
