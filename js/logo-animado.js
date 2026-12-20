/* Logótipo animado do início (20/12/2026): «Tudo junto 2» com a boca «Sorriso aberto», o fim de desenho animado
   e a cara a preto e branco, tal como ficou escolhido na página do logótipo. Anima-se sozinho (CSS + SMIL, ciclo de 21,3 s).

   Por cima, o toque: uma das 56 carinhas preferidas aparece na cabeça uns 2 s (a cabeça dá um saltinho)
   e depois volta a animação, que nunca parou. Se tocares quando o logótipo já desapareceu (fim do ciclo), volta a acender.
   As carinhas são as peças do construtor, postas na cabeça do logótipo final com a mesma matriz que a animação usa. */
import SVG from './logo-animado-svg.js';
import { cara, semTufo } from './arte.js';
import { PREFERIDAS } from './carinhas.js';
import { reduzido, vibra } from './comum.js';

const NS = 'http://www.w3.org/2000/svg';
const MA = 'matrix(.30981 0 0 .30981 15.3136 52.844)'; // peças do construtor → cabeça do logótipo final
const CICLO = 21.3;      // s, o ciclo inteiro
const CABECA_JA = 1.5;   // s, a cabeça já saltou para dentro (entrada)
const FIM = 18.55;       // s, o círculo do fim começa a fechar-se; daí até ao recomeço não há cabeça
const MOSTRA = 2000;     // ms que a carinha do toque fica
const PARADO = 3;        // s, com «menos movimento» o logótipo fica parado neste instante (calma, cara do rótulo)
const CX = 80.5, CY = 86; // centro da cara, para a carinha nova aparecer a crescer
const TINTA = { color: false, ink: '#211e1e', light: '#f8f4ea' };
/* ecrã preto no fim (20/12, 17:16, para experimentar): quando o círculo do fim se fecha, tudo à volta fica preto,
   não só o logótipo; ao recomeçar, a faísca acende no preto e o ecrã volta a creme quando a chama aparece */
const IX = 80.5, IY = 85, R0 = 116, R1 = 28;   // o círculo do fim, nas medidas do SVG (como em junto.js)
const ABRE = [0.26, 0.9];                       // s do ciclo novo em que o ecrã volta a abrir (a chama cresce de 0,26 a 0,64)

const CSS = `
.cb-noite { position: absolute; inset: 0; z-index: 1; pointer-events: none; opacity: 0; }
.com-noite .va-logo-caixa { z-index: 2; }
.com-noite.noite .va-toca { opacity: 0; transition: opacity .2s; }
.logo-animado .cb-toque { visibility: hidden; }
.logo-animado.toque .cb-toque { visibility: visible; }
.logo-animado.toque .cb-cara-anim, .logo-animado.toque.sem-tufo .cb-tufo { visibility: hidden; }
.logo-animado .cb-pula.pula { animation: cbPula .55s cubic-bezier(.3, 1.5, .5, 1); }
.logo-animado .cb-toque-pop { animation: cbPop .42s cubic-bezier(.3, 1.7, .5, 1); }
@keyframes cbPula { 0% { transform: none; } 22% { transform: scale(1.07, .9); } 55% { transform: translate(0, -3px) scale(.97, 1.05); } 100% { transform: none; } }
@keyframes cbPop { from { transform: scale(.5) rotate(-10deg); } to { transform: none; } }
@media (prefers-reduced-motion: reduce) { .logo-animado .cb-pula.pula, .logo-animado .cb-toque-pop { animation: none; } }`;

export function logoAnimado(lugar) {
  if (!document.getElementById('cb-logo-css')) {
    const st = document.createElement('style');
    st.id = 'cb-logo-css';
    st.textContent = CSS;
    document.head.appendChild(st);
  }
  const svg = document.importNode(new DOMParser().parseFromString(SVG, 'image/svg+xml').documentElement, true);
  lugar.replaceWith(svg);

  // a cabeça: primeiro o desenho da cabeça (silhueta, cara creme e o tufo), depois as caras da animação
  const cab = svg.querySelector('use[href="#cbhs"]').parentNode;
  const filhos = [...cab.children], iCaras = filhos.findIndex((k) => k.tagName === 'g');
  filhos.forEach((k, i) => k.classList.add(i >= iCaras ? 'cb-cara-anim' : i >= 3 ? 'cb-tufo' : 'cb-cabeca'));
  // um grupo à volta da cabeça para o saltinho do toque (a origem é o queixo, o pivô da animação)
  const pula = document.createElementNS(NS, 'g');
  pula.setAttribute('class', 'cb-pula');
  cab.parentNode.insertBefore(pula, cab);
  pula.appendChild(cab);
  pula.addEventListener('animationend', () => pula.classList.remove('pula'));
  // a carinha do toque fica por cima de tudo, dentro da cabeça (mexe-se com ela)
  const toque = document.createElementNS(NS, 'g');
  toque.setAttribute('class', 'cb-toque');
  cab.appendChild(toque);

  // relógio: a animação CSS e o SMIL andam juntos; ao parar, retomar e recomeçar acertam-se pelo SMIL
  const anims = () => svg.getAnimations({ subtree: true }).filter((a) => String(a.animationName || '').startsWith('cba'));
  const agora = () => svg.getCurrentTime();
  const acertar = () => { const t = agora() * 1000; for (const a of anims()) a.currentTime = t; };
  const irPara = (t) => { svg.setCurrentTime(t); acertar(); };
  let parado = false;
  const parar = () => { if (parado) return; parado = true; svg.pauseAnimations(); for (const a of anims()) a.pause(); };
  const retomar = () => {
    if (!parado || reduzido) return;
    parado = false;
    for (const a of anims()) a.play();
    svg.unpauseAnimations();
    // o play() do CSS só arranca no fotograma seguinte: acerta-se aí, para não se ir atrasando a cada página aberta
    requestAnimationFrame(() => requestAnimationFrame(() => { if (!parado) acertar(); }));
  };
  requestAnimationFrame(() => {
    if (reduzido) { irPara(PARADO); parar(); } else acertar();
  });

  let i = 0, tempo = 0;
  const esconder = () => { clearTimeout(tempo); svg.classList.remove('toque', 'sem-tufo'); };
  function mostrar(c) {
    toque.innerHTML = `<g transform="translate(${CX} ${CY})"><g class="cb-toque-pop"><g transform="translate(${-CX} ${-CY})">` +
      `<g transform="${MA}">${cara(c, TINTA)}</g></g></g></g>`;
    svg.classList.toggle('sem-tufo', semTufo(c));
    svg.classList.add('toque');
    pula.classList.remove('pula');
    void pula.getBoundingClientRect();
    pula.classList.add('pula');
    clearTimeout(tempo);
    tempo = setTimeout(esconder, MOSTRA);
  }

  // ---------- o ecrã preto no fim (opcional: noite(casa) liga, noite(null) desliga) ----------
  const circ = svg.querySelector('clipPath[id$="ir"] circle');
  const grupoCirc = circ && svg.querySelector(`[clip-path="url(#${circ.parentNode.id})"]`);
  // o anel de tinta do círculo fica sempre: tapa a costura de píxeis claros entre o círculo e o preto (20/12, 18:07)
  let casa = null, veu = null, vemDoFim = false, rafN = 0;
  function pintarNoite() {
    rafN = 0;
    if (!casa || parado) return;
    const t = agora() % CICLO;
    let R = null;
    if (t >= FIM || (vemDoFim && t < ABRE[1])) {
      const cx = casa.getBoundingClientRect(), M = grupoCirc.getScreenCTM(), k = Math.hypot(M.a, M.b);
      const px = M.a * IX + M.c * IY + M.e - cx.left, py = M.b * IX + M.d * IY + M.f - cx.top;
      const longe = Math.hypot(Math.max(px, cx.width - px), Math.max(py, cx.height - py)) + 4;
      if (t >= FIM) {
        // o preto vem das bordas do ecrã ao mesmo ritmo do círculo do logótipo, e daí em diante é o próprio círculo
        vemDoFim = true;
        const r = circ.r.animVal.value;
        R = r * k + Math.max(0, (r - R1) / (R0 - R1)) * Math.max(0, longe - R0 * k);
      } else {
        const v = Math.max(0, (t - ABRE[0]) / (ABRE[1] - ABRE[0]));
        R = longe * (1 - Math.pow(1 - v, 3));
      }
      // com o círculo quase fechado (menos de 1,5 px) o gradiente deixava um ponto claro no meio: aí fica tudo preto (20/12, 18:18)
      veu.style.background = R < 1.5 ? TINTA.ink : `radial-gradient(circle at ${px.toFixed(1)}px ${py.toFixed(1)}px, transparent ${R.toFixed(1)}px, ${TINTA.ink} ${(R + 0.8).toFixed(1)}px)`;
    } else vemDoFim = false;
    veu.style.opacity = R === null ? '0' : '1';
    casa.classList.toggle('noite', R !== null);
    rafN = requestAnimationFrame(pintarNoite);
  }
  const acordarNoite = () => { if (casa && !rafN && !parado) rafN = requestAnimationFrame(pintarNoite); };
  function noite(c) {
    cancelAnimationFrame(rafN); rafN = 0;
    if (casa) { casa.classList.remove('com-noite', 'noite'); veu?.remove(); }
    casa = c && circ && grupoCirc && !reduzido ? c : null;
    if (!casa) return;
    veu = document.createElement('div');
    veu.className = 'cb-noite';
    casa.prepend(veu);
    casa.classList.add('com-noite');
    acordarNoite();
  }

  return {
    /* devolve o que aconteceu: 'cara' (mostrou uma carinha), 'acende' (recomeçou) ou 'cedo' (ainda a acender) */
    tocar() {
      vibra(12);
      const t = reduzido ? PARADO : agora() % CICLO;
      if (t >= FIM) { esconder(); irPara(0); return 'acende'; }
      if (t < CABECA_JA) return 'cedo';
      // a 0 é a cara do rótulo, que é a da animação: no toque vem sempre outra
      let n = i;
      while (n === i) n = 1 + Math.floor(Math.random() * (PREFERIDAS.length - 1));
      i = n;
      mostrar(PREFERIDAS[i]);
      return 'cara';
    },
    parar() { parar(); cancelAnimationFrame(rafN); rafN = 0; },
    retomar() { retomar(); acordarNoite(); },
    noite,
    verFim() { if (!reduzido) irPara(FIM - 0.8); },   // para o painel de opções: salta para pouco antes do fim
    get indice() { return i; },
    get tempo() { return agora() % CICLO; },
    svg
  };
}
