/* Chora Bebé · protótipos: peças comuns às três versões
   (o bebé, o fogo, as garrafas, a janela que sobe e o botão de voltar) */
import { cara, cabeca, semTufo, chama, chamaD, chamaT, letras, malagueta, COR } from "./arte.js";
const FOGO_ROSA = '#e2526b'; // o rosa-vermelho da chama do logótipo (20/12)
import { CARAS_INICIO } from './dados.js';

export { COR };
export const $ = (s, el = document) => el.querySelector(s);
export const $$ = (s, el = document) => [...el.querySelectorAll(s)];
export const NS = 'http://www.w3.org/2000/svg';
export const reduzido = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const vibra = (p) => { try { if (!reduzido) navigator.vibrate?.(p); } catch (e) { /* sem vibração */ } };
export const rnd = (a, b) => a + Math.random() * (b - a);
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
// estatísticas: eventos com nome no Umami (script no index.html); sem Umami (bloqueador, protótipo) não faz nada
export const conta = (evento, dados) => { try { window.umami?.track(evento, dados); } catch (e) { /* sem estatísticas */ } };

export const espera = (ms) => new Promise((r) => setTimeout(r, ms));
let uid = 0;

export const ICONE = {
  x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5 19 19M19 5 5 19" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>',
  voltar: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4 7 12l8 8" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  seguir: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4l8 8-8 8" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  enviar: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12 20 4l-5 16-3.5-6.5Z" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
  /* 23/12 (pedido dele): as duas dicas da garrafa com ícones da mesma família, Phosphor Icons «bold» (licença MIT, phosphoricons.com) */
  abanar: '<svg viewBox="0 0 256 256" aria-hidden="true" fill="currentColor"><path d="M164,28H92A28,28,0,0,0,64,56V200a28,28,0,0,0,28,28h72a28,28,0,0,0,28-28V56A28,28,0,0,0,164,28Zm4,172a4,4,0,0,1-4,4H92a4,4,0,0,1-4-4V56a4,4,0,0,1,4-4h72a4,4,0,0,1,4,4Zm64-100v56a12,12,0,0,1-24,0V100a12,12,0,0,1,24,0ZM48,100v56a12,12,0,0,1-24,0V100a12,12,0,0,1,24,0Z"/></svg>',
  rodar: '<svg viewBox="0 0 256 256" aria-hidden="true" fill="currentColor"><path d="M220,148v36c0,13.85-1.63,26.52-4.58,35.68a12,12,0,0,1-22.84-7.36c2.14-6.65,3.42-17.24,3.42-28.32V148a8,8,0,0,0-16,0v4a12,12,0,0,1-24,0V132a8,8,0,0,0-16,0v12a12,12,0,0,1-24,0V76a8,8,0,0,0-16,0V184a12,12,0,0,1-22.18,6.34l-18.68-30-.21-.34A8,8,0,0,0,45,167.92L70.27,209.8a12,12,0,0,1-20.56,12.39l-25.31-42-.12-.2A32,32,0,0,1,76,142.83V76a32,32,0,0,1,64,0v25a32,32,0,0,1,36.78,17A32,32,0,0,1,220,148ZM252.48,47.51l-32-32a12,12,0,0,0-17,17L215,44H172a12,12,0,0,0,0,24h43L203.51,79.51a12,12,0,1,0,17,17l32-32A12,12,0,0,0,252.48,47.51Z"/></svg>'
};

/* ------------------------------------------------------------------
   Símbolos (logótipo, cabeça, malaguetas, gota) usados com <use>
------------------------------------------------------------------ */
export const CHILI_VB = ['98 339 62 82', '158 339 62 82', '218 339 62 82'];
export function montarSprite() {
  const c0 = CARAS_INICIO[0];
  $('#sprite').innerHTML =
    `<symbol id="cb-logo" viewBox="10 -80 336 432">${chama()}${letras()}${cabeca()}${cara(c0, { color: false })}</symbol>` +
    `<symbol id="cb-cabeca" viewBox="140 18 136 146">${cabeca()}${cara(c0, { color: false })}</symbol>` +
    CHILI_VB.map((vb, i) => `<symbol id="cb-chili-${i}" viewBox="${vb}">${malagueta(i)}</symbol>`).join('') +
    `<symbol id="cb-gota" viewBox="0 0 24 32"><path d="M12 1.5C12 1.5 2.5 14 2.5 21a9.5 9.5 0 0 0 19 0C21.5 14 12 1.5 12 1.5Z" fill="currentColor" stroke="#221f1f" stroke-width="2.4" stroke-linejoin="round"/><path d="M7.5 21.5a4.8 4.8 0 0 0 3 4.6" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity=".75"/></symbol>` +
    `<symbol id="cb-aviso" viewBox="0 0 32 32"><path d="M16 3 30 28H2Z" fill="#221f1f" stroke="#221f1f" stroke-width="3" stroke-linejoin="round"/><path d="M16 11v8" stroke="#ffd23f" stroke-width="3.4" stroke-linecap="round"/><circle cx="16" cy="23.6" r="2" fill="#ffd23f"/></symbol>`;
  const mini = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${CHILI_VB[0]}">${malagueta(0)}</svg>`;
  document.documentElement.style.setProperty('--malagueta', `url("data:image/svg+xml,${encodeURIComponent(mini)}")`);
}
export const useSVG = (id, vb, cls = '', extra = '') => {
  const [, , w, h] = vb.split(' ').map(Number);
  return `<svg class="${cls}" viewBox="0 0 ${w} ${h}" aria-hidden="true" ${extra}><use href="#${id}" width="${w}" height="${h}"/></svg>`;
};
export const chiliSVG = (tipo) => useSVG(`cb-chili-${tipo}`, CHILI_VB[0]);
/* 23/12 (pedido dele): a força passa a uma escala de 5 malaguetas (as do rótulo), pintadas conforme a força e as outras por pintar.
   Aceita meias: 1.5 pinta a segunda malagueta só até meio. */
export function forcaHTML(n, cls = '') {
  let s = '';
  for (let i = 0; i < 5; i++) {
    const cheia = chiliSVG(i === 0 ? 0 : 1), vazia = chiliSVG(2);
    s += i + 1 <= n ? cheia : i < n ? `<span class="meia">${vazia}${cheia}</span>` : vazia;
  }
  return `<span class="forca ${cls}" role="img" aria-label="Picante: ${String(n).replace('.', ',')} em 5">${s}</span>`;
}
// 23/12 (palavras dele): fraco «pica pouco», forte «pica um bocadinho», aguardente e rum «pica muito»
export const picaTexto = (n) => (n >= 4 ? 'pica muito' : n >= 3 ? 'pica bem' : n > 1 ? 'pica um bocadinho' : 'pica pouco');
export const duraCurto = (m) => m.dura.replace(/\.$/, '').split('. ')[0];
export const maiuscula = (t) => t[0].toUpperCase() + t.slice(1);

/* Cara com os extras à parte (o coração pulsa). A cara 0 é a do rótulo, a preto e creme. */
export function caraHTML(c, cor = true) {
  const o = { color: cor };
  const lista = c.ex || c.extra || [];
  const base = cara({ ...c, ex: [], extra: [] }, o);
  const extras = lista.map((k) => `<g class="${k === 'coracao_esq' ? 'coracao-pulsa' : ''}">${cara({ ex: [k] }, o)}</g>`).join('');
  return base + extras;
}
export const cabecaSVG = (c, cor = true, cls = '') =>
  `<svg class="${cls}" viewBox="140 18 136 146" aria-hidden="true">${cabeca({ semTufo: semTufo(c) })}${caraHTML(c, cor)}</svg>`;

/* ------------------------------------------------------------------
   Garrafas desenhadas (50 ml de aguardente, 100 ml de azeite)
------------------------------------------------------------------ */
function onda(y, amp = 2.6) {
  let d = `M-40 ${y}`;
  for (let x = -40; x < 180; x += 40) d += ` q10 ${-amp} 20 0 t20 0`;
  return d + ' V260 H-40 Z';
}
function malaguetaDentro(x, y, rot, esc, cor) {
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${esc})"><path d="M0 0c4-9 14-14 24-13 3 0 4 3 1 4-9 3-15 9-19 17-2 4-7 2-6-8z" fill="${cor}" stroke="#221f1f" stroke-width="1.6" stroke-linejoin="round"/><path d="M23-13c2-3 5-4 8-3" stroke="#221f1f" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>`;
}
export function garrafaSVG(m, cls = '') {
  const id = `g${++uid}`;
  const g = m.ml === 50
    ? { vb: '0 0 100 200', vidro: 'M33 44H67V50C67 55 86 58 86 70V180Q86 192 74 192H26Q14 192 14 180V70C14 58 33 55 33 50Z',
        dentro: 'M35.5 47H64.5V51C64.5 57 83 59.5 83 70.5V180Q83 189 74 189H26Q17 189 17 180V70.5C17 59.5 35.5 57 35.5 51Z',
        nivel: 63, img: [20, 73, 60, 104], fundo: 192, brilho: 'M21.5 80V176' }
    : { vb: '0 0 100 244', vidro: 'M33 44H67V50C67 57 94 60 94 76V224Q94 238 80 238H20Q6 238 6 224V76C6 60 33 57 33 50Z',
        dentro: 'M35.5 47H64.5V51C64.5 59 91 62 91 76.5V224Q91 235 80 235H20Q9 235 9 224V76.5C9 62 35.5 59 35.5 51Z',
        nivel: 70, img: [10.5, 81, 79, 135], fundo: 238, brilho: 'M13.5 90V222' };
  const [ix, iy, iw, ih] = g.img;
  let coisas = '';
  if (m.dentro === 'aguardente') {
    coisas = '<path d="M61 70C54 102 38 144 25 186C42 152 62 112 73 77C72 71 65 67 61 70Z" fill="#c22e2e" stroke="#221f1f" stroke-width="1.8" stroke-linejoin="round"/>' +
      '<path d="M58 72C61 64 70 64 74 74" fill="none" stroke="#3fb33f" stroke-width="4.2" stroke-linecap="round"/><path d="M66 66C67 60 71 57 76 58" fill="none" stroke="#3fb33f" stroke-width="3" stroke-linecap="round"/>';
  } else {
    const n = m.dentro === 'forte' ? 9 : 5, cor = m.dentro === 'forte' ? '#7a1a14' : '#a32a22';
    const alto = g.nivel + 10, baixo = g.fundo - 12;
    for (let i = 0; i < n; i++) {
      const t = (i + .5) / n;
      coisas += malaguetaDentro(18 + ((i * 37) % 54), alto + t * (baixo - alto), (i * 67) % 140 - 70, .9, cor);
    }
    if (m.dentro === 'leve') coisas += `<path d="M66 ${baixo - 30}c10-14 20-18 22-16 1 8-8 20-22 16z" fill="#6b7a2a" stroke="#221f1f" stroke-width="1.6"/>`;
  }
  const estrias = Array.from({ length: 8 }, (_, i) => `<path d="M${34.5 + i * 4.4} 9V40" stroke="#3b3836" stroke-width="1.6" stroke-linecap="round"/>`).join('');
  return `<svg class="garrafa ${cls}" viewBox="${g.vb}" aria-hidden="true"><defs><clipPath id="${id}c"><path d="${g.dentro}"/></clipPath>` +
    `<linearGradient id="${id}s" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/><stop offset=".8" stop-color="#000" stop-opacity=".12"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></linearGradient></defs>` +
    '<g class="garrafa-g">' +
    `<path d="${g.vidro}" fill="rgba(255,255,255,.4)"/>` +
    `<g clip-path="url(#${id}c)"><g class="onda"><path d="${onda(g.nivel)}" fill="${m.liquido}"/></g>${coisas}<rect x="0" y="0" width="100" height="260" fill="url(#${id}s)"/></g>` +
    `<path d="${g.vidro}" fill="none" stroke="#221f1f" stroke-width="3.2" stroke-linejoin="round"/>` +
    `<image href="img/rotulo-${m.img}.webp" x="${ix}" y="${iy}" width="${iw}" height="${ih}" preserveAspectRatio="none"/>` +
    `<path d="${g.brilho}" stroke="#fff" stroke-width="3.4" stroke-linecap="round" opacity=".55"/>` +
    `<rect x="30" y="4" width="40" height="40" rx="5" fill="#221f1f"/>${estrias}<rect x="29" y="38" width="42" height="7" rx="2.5" fill="#221f1f"/>` +
    '</g></svg>';
}

/* ------------------------------------------------------------------
   Fogo vivo à volta da chama preta (o mesmo do site)
------------------------------------------------------------------ */
const ruido = (() => {
  const p = [...Array(256).keys()], perm = new Uint8Array(512);
  let sd = 1234567;
  const r = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  for (let i = 255; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [p[i], p[j]] = [p[j], p[i]]; }
  for (let i = 0; i < 512; i++) perm[i] = p[i & 255];
  const g = (h, x, y) => ((h & 1) ? -x : x) + ((h & 2) ? -y : y) * ((h & 4) ? .5 : 1);
  const f = (t) => t * t * t * (t * (t * 6 - 15) + 10);
  return (x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y), X = xi & 255, Y = yi & 255;
    x -= xi; y -= yi;
    const u = f(x), v = f(y);
    const a = perm[X + perm[Y]], b = perm[X + 1 + perm[Y]], c = perm[X + perm[Y + 1]], d = perm[X + 1 + perm[Y + 1]];
    const l1 = g(a, x, y) + u * (g(b, x - 1, y) - g(a, x, y));
    const l2 = g(c, x, y - 1) + u * (g(d, x - 1, y - 1) - g(c, x, y - 1));
    return l1 + v * (l2 - l1);
  };
})();
let CONTORNO = null;
function contornoChama() {
  if (CONTORNO) return CONTORNO;
  const svg = document.createElementNS(NS, 'svg'), tmp = document.createElementNS(NS, 'path');
  svg.setAttribute('style', 'position:absolute;width:0;height:0;visibility:hidden');
  tmp.setAttribute('d', chamaD());
  svg.appendChild(tmp); document.body.appendChild(svg);
  const [a, b, c, d, e, f] = chamaT().match(/-?[\d.]+/g).map(Number);
  const total = tmp.getTotalLength(), K = 1600, passo = total / K;
  const lacos = []; let atual = [], ant = null;
  for (let k = 0; k <= K; k++) {
    const q = tmp.getPointAtLength(k * passo);
    if (ant && Math.hypot(q.x - ant.x, q.y - ant.y) > passo * 4) { lacos.push(atual); atual = []; }
    atual.push({ x: a * q.x + c * q.y + e, y: b * q.x + d * q.y + f });
    ant = q;
  }
  lacos.push(atual);
  svg.remove();
  const area = (l) => { let s = 0; for (let i = 0; i < l.length; i++) { const p = l[i], q = l[(i + 1) % l.length]; s += p.x * q.y - q.x * p.y; } return s / 2; };
  const laco = lacos.reduce((m, l) => (Math.abs(area(l)) > Math.abs(area(m)) ? l : m));
  const sinal = area(laco) > 0 ? 1 : -1;
  const ac = [0];
  for (let i = 1; i < laco.length; i++) ac.push(ac[i - 1] + Math.hypot(laco[i].x - laco[i - 1].x, laco[i].y - laco[i - 1].y));
  const N = 170, L = ac[ac.length - 1], pts = [];
  for (let k = 0, j = 0; k < N; k++) {
    const alvo = (k / N) * L;
    while (j < ac.length - 2 && ac[j + 1] < alvo) j++;
    const t = (alvo - ac[j]) / ((ac[j + 1] - ac[j]) || 1);
    pts.push({ x: laco[j].x + (laco[j + 1].x - laco[j].x) * t, y: laco[j].y + (laco[j + 1].y - laco[j].y) * t });
  }
  let y0 = Infinity, y1 = -Infinity;
  pts.forEach((p) => { y0 = Math.min(y0, p.y); y1 = Math.max(y1, p.y); });
  CONTORNO = pts.map((p, i) => {
    let tx = 0, ty = 0;
    for (let k = 1; k <= 3; k++) { const q = pts[(i + k) % N], o = pts[(i - k + N) % N]; tx += q.x - o.x; ty += q.y - o.y; }
    const l = Math.hypot(tx, ty) || 1;
    return { x: p.x, y: p.y, nx: sinal * ty / l, ny: -sinal * tx / l, h: (y1 - p.y) / (y1 - y0) };
  });
  return CONTORNO;
}
const curva = (q) => {
  const n = q.length, F = (v) => v.toFixed(1);
  let s = `M${F(q[0][0])} ${F(q[0][1])}`;
  for (let i = 0; i < n; i++) {
    const p0 = q[(i - 1 + n) % n], p1 = q[i], p2 = q[(i + 1) % n], p3 = q[(i + 2) % n];
    s += `C${F(p1[0] + (p2[0] - p0[0]) / 6)} ${F(p1[1] + (p2[1] - p0[1]) / 6)} ${F(p2[0] - (p3[0] - p1[0]) / 6)} ${F(p2[1] - (p3[1] - p1[1]) / 6)} ${F(p2[0])} ${F(p2[1])}`;
  }
  return s + 'Z';
};
export function fogoVivo(svg, forca = 1) {
  const P = contornoChama();
  const camadas = [
    { el: $('.fogo-1', svg), base: 5, amp: 44 * forca, v: 70, s: 0 },
    { el: $('.fogo-2', svg), base: 2.6, amp: 24 * forca, v: 88, s: 41.7 }
  ];
  const brasas = $('.brasas', svg), vivas = [];
  const cores = [COR.yellow, COR.orange, COR.orange, FOGO_ROSA];
  let topo1 = [];
  const desenha = (t) => {
    camadas.forEach((C, ci) => {
      const q = P.map((p) => {
        const up = p.h * p.h * .8;
        let dx = p.nx * (1 - up), dy = p.ny * (1 - up) - up;
        const l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l;
        const y = p.y + t * C.v;
        const n = ruido(p.x * .032 + C.s, y * .022) * .72 + ruido(p.x * .09 + C.s * 2, y * .07 + 7.3) * .28;
        const k = clamp(.42 + n * 1.7, 0, 1);
        const dist = C.base * (.55 + .45 * p.h) + C.amp * Math.pow(k, 1.6) * (.1 + .9 * p.h * p.h);
        return [p.x + dx * dist, p.y + dy * dist];
      });
      if (ci === 0) topo1 = q.filter((_, i) => P[i].h > .45);
      C.el.setAttribute('d', curva(q));
    });
  };
  const brasa = (dt) => {
    if (vivas.length < 12 && Math.random() < dt * 4.5 && topo1.length) {
      const [x, y] = topo1[Math.floor(Math.random() * topo1.length)];
      const c = document.createElementNS(NS, 'circle');
      c.setAttribute('fill', cores[Math.floor(Math.random() * cores.length)]);
      brasas.appendChild(c);
      vivas.push({ c, x, y, vx: rnd(-16, 16), vy: -rnd(45, 90), r: rnd(1.8, 3.8), vida: rnd(.8, 1.7), idade: 0, fase: rnd(0, 6) });
    }
    for (let i = vivas.length - 1; i >= 0; i--) {
      const b = vivas[i];
      b.idade += dt;
      if (b.idade >= b.vida) { b.c.remove(); vivas.splice(i, 1); continue; }
      b.x += (b.vx + Math.sin(b.idade * 7 + b.fase) * 10) * dt; b.y += b.vy * dt;
      const k = b.idade / b.vida;
      b.c.setAttribute('cx', b.x.toFixed(1)); b.c.setAttribute('cy', b.y.toFixed(1));
      b.c.setAttribute('r', (b.r * (1 - k * .6)).toFixed(2));
      b.c.setAttribute('opacity', (1 - k * k).toFixed(2));
    }
  };
  desenha(0);
  if (reduzido) return;
  let raf = 0, ultimo = 0, ligado = false, aVista = false;
  const passo = (now) => {
    raf = requestAnimationFrame(passo);
    if (now - ultimo < 30) return;
    const dt = ultimo ? Math.min(.08, (now - ultimo) / 1000) : .03;
    ultimo = now;
    desenha(now / 1000);
    brasa(dt);
  };
  const ligar = (sim) => {
    if (sim === ligado) return;
    ligado = sim;
    if (sim) { ultimo = 0; raf = requestAnimationFrame(passo); } else cancelAnimationFrame(raf);
  };
  new IntersectionObserver(([e]) => { aVista = e.isIntersecting; ligar(aVista && !document.hidden); }).observe(svg);
  document.addEventListener('visibilitychange', () => ligar(aVista && !document.hidden));
}

/* O logótipo grande com fogo; toca e o bebé muda de cara. viewBox alargado para caber o fogo. */
export const VB_FOGO = '-22 -128 400 492';
/* caras: a lista (a primeira é a do rótulo); aoAcaso: cada toque escolhe outra ao acaso em vez da seguinte */
export function logoVivo(svg, { comChama = true, comLetras = true, comCara = true, forca = 1, caras = CARAS_INICIO, aoAcaso = false } = {}) {
  svg.setAttribute('viewBox', VB_FOGO);
  svg.innerHTML =
    `<g class="fogo"><path class="fogo-1" fill="${COR.orange}"/><path class="fogo-2" fill="${FOGO_ROSA}"/></g>` +
    (comChama ? `<g class="chama-preta">${chama()}</g>` : '') +
    (comLetras ? `<g class="letras-g">${letras()}</g>` : '') +
    (comCara ? '<g class="cabeca-g"><g class="cabeca-base"></g><g class="cara-g"></g></g>' : '') +
    '<g class="brasas"></g>';
  fogoVivo(svg, forca);
  let i = 0;
  const pintar = () => {
    const g = $('.cara-g', svg), c = caras[i];
    if (!g) return;
    $('.cabeca-base', svg).innerHTML = cabeca({ semTufo: semTufo(c) });
    g.innerHTML = caraHTML(c, i !== 0);
  };
  pintar();
  const cab = $('.cabeca-g', svg);
  cab?.addEventListener('animationend', () => cab.classList.remove('pula'));
  return {
    proxima() {
      if (aoAcaso && caras.length > 1) { let n = i; while (n === i) n = Math.floor(Math.random() * caras.length); i = n; }
      else i = (i + 1) % caras.length;
      pintar();
      if (cab) { cab.classList.remove('pula'); void cab.getBoundingClientRect(); cab.classList.add('pula'); }
      vibra(12);
      return i;
    },
    get indice() { return i; }
  };
}

export function faiscas(x, y, n = 8) {
  if (reduzido) return;
  for (let k = 0; k < n; k++) {
    const el = document.createElement('div');
    el.className = 'faisca';
    const ang = (k / n) * Math.PI * 2 + rnd(-.3, .3), dist = rnd(60, 130);
    el.style.cssText = `left:${x}px;top:${y}px;--dx:${(Math.cos(ang) * dist).toFixed(0)}px;--dy:${(Math.sin(ang) * dist - 30).toFixed(0)}px;--rot:${rnd(-300, 300).toFixed(0)}deg;width:${rnd(18, 30).toFixed(0)}px`;
    el.innerHTML = chiliSVG(k % 3 === 2 ? 2 : k % 2);
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 950);
  }
}

/* ------------------------------------------------------------------
   Camadas (páginas e janelas) ligadas ao botão de voltar do telemóvel
------------------------------------------------------------------ */
const pilha = [];
let depoisDeLimpar = null;
/* Usa o histórico do browser (para o botão de recuar do telemóvel), mas não depende dele:
   em alguns visualizadores (dentro de um iframe) o histórico não anda, e aí fecha-se a camada à mão. */
let usaHist = true;
const fecharTudo = () => {
  while (pilha.length) pilha.pop()();
  if (depoisDeLimpar) { const d = depoisDeLimpar; depoisDeLimpar = null; d(); }
};
const seNaoAndar = (n, plano) => setTimeout(() => { if (pilha.length >= n && pilha.length) { usaHist = false; plano(); } }, 350);
export function empurrar(fechar) {
  pilha.push(fechar);
  if (usaHist) { try { history.pushState({ camada: pilha.length }, ''); } catch (e) { usaHist = false; } }
}
export const voltar = () => {
  if (!pilha.length) return;
  if (!usaHist) { pilha.pop()(); return; }
  const n = pilha.length;
  try { history.back(); } catch (e) { /* segue para o plano B */ }
  seNaoAndar(n, () => pilha.pop()());
};
export function limparPilha(depois) {
  if (!pilha.length) { depois?.(); return; }
  depoisDeLimpar = depois || null;
  if (!usaHist) { fecharTudo(); return; }
  const n = pilha.length;
  try { history.go(-n); } catch (e) { /* segue para o plano B */ }
  seNaoAndar(n, fecharTudo);
}
addEventListener('popstate', (e) => {
  if (!usaHist) return;
  const n = e.state?.camada || 0;
  while (pilha.length > n) pilha.pop()();
  if (!pilha.length && depoisDeLimpar) { const d = depoisDeLimpar; depoisDeLimpar = null; d(); }
});

/* ------------------------------------------------------------------
   A janela que sobe de baixo (usada pelas três versões)
------------------------------------------------------------------ */
let F = null;
export function montarFolha(palco) {
  palco.insertAdjacentHTML('beforeend',
    '<div class="folha-fundo" id="folha-fundo" hidden></div>' +
    '<div class="folha" id="folha" role="dialog" aria-modal="true" tabindex="-1" hidden>' +
    '<div class="folha-pega" id="folha-pega" aria-hidden="true"><i></i></div>' +
    `<button class="folha-x" id="folha-x" type="button" aria-label="Fechar">${ICONE.x}</button>` +
    '<div class="folha-corpo" id="folha-corpo"></div></div>');
  F = { palco, el: $('#folha'), fundo: $('#folha-fundo'), corpo: $('#folha-corpo'), aberta: false, antes: null, t: 0 };
  F.fundo.addEventListener('click', voltar);
  $('#folha-x').addEventListener('click', voltar);
  F.el.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { e.preventDefault(); voltar(); return; }
    // 23/12: no computador, as setas do teclado fazem o mesmo que deslizar
    if (F.lado && (e.key === 'ArrowRight' || e.key === 'ArrowLeft') && !e.target.closest('input, textarea')) { e.preventDefault(); F.lado(e.key === 'ArrowRight' ? 1 : -1); }
  });
  /* 23/12 (pedido dele): com a janela aberta, deslizar para o lado passa à garrafa do lado e fica a mesma janela.
     Só conta se o dedo for claramente para o lado (o scroll para baixo e a pega para fechar ficam como estavam). */
  let sx = null, sy = 0, st = 0, eixo = '';
  const repoe = (anima) => { F.corpo.style.transition = anima ? 'transform .2s, opacity .2s' : ''; F.corpo.style.transform = ''; F.corpo.style.opacity = ''; };
  F.el.addEventListener('touchstart', (e) => {
    sx = null;
    if (!F.lado || e.touches.length > 1 || e.target.closest('.folha-pega')) return;
    sx = e.touches[0].clientX; sy = e.touches[0].clientY; st = performance.now(); eixo = '';
  }, { passive: true });
  F.el.addEventListener('touchmove', (e) => {
    if (sx == null) return;
    const dx = e.touches[0].clientX - sx, dy = e.touches[0].clientY - sy;
    if (!eixo && Math.hypot(dx, dy) > 10) eixo = Math.abs(dx) > Math.abs(dy) * 1.3 ? 'x' : 'y';
    if (eixo === 'x') { F.corpo.style.transition = 'none'; F.corpo.style.transform = `translateX(${dx * .6}px)`; F.corpo.style.opacity = String(1 - Math.min(.6, Math.abs(dx) / 400)); }
  }, { passive: true });
  const fimToque = (e) => {
    if (sx == null) return;
    const t = e.changedTouches?.[0], dx = t && e.type === 'touchend' ? t.clientX - sx : 0, rapido = performance.now() - st < 350, era = eixo;
    sx = null; eixo = '';
    if (era !== 'x') return;
    if (Math.abs(dx) > 70 || (rapido && Math.abs(dx) > 35)) { repoe(false); F.lado(dx < 0 ? 1 : -1); }   // da direita para a esquerda = a garrafa seguinte
    else repoe(true);
  };
  F.el.addEventListener('touchend', fimToque);
  F.el.addEventListener('touchcancel', fimToque);
  // trackpad do computador (deslizar com dois dedos para o lado)
  let somaX = 0, parado = 0;
  F.el.addEventListener('wheel', (e) => {
    if (!F.lado || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    const agora = performance.now();
    if (agora < parado) return;
    somaX += e.deltaX;
    if (Math.abs(somaX) > 80) { const d = somaX > 0 ? 1 : -1; somaX = 0; parado = agora + 700; F.lado(d); }
  }, { passive: true });
  // puxar a pega para baixo fecha
  const pega = $('#folha-pega');
  let y0 = null, dy = 0;
  pega.addEventListener('pointerdown', (e) => { y0 = e.clientY; dy = 0; pega.setPointerCapture(e.pointerId); F.el.style.transition = 'none'; });
  pega.addEventListener('pointermove', (e) => { if (y0 == null) return; dy = Math.max(0, e.clientY - y0); F.el.style.transform = `translateY(${dy}px)`; });
  const solta = () => {
    if (y0 == null) return;
    y0 = null; F.el.style.transition = ''; F.el.style.transform = '';
    if (dy > 100) voltar();
  };
  pega.addEventListener('pointerup', solta);
  pega.addEventListener('pointercancel', solta);
}
function fecharAgora() {
  if (!F.aberta) return;
  F.aberta = false; F.lado = null;
  F.fundo.classList.remove('mostra'); F.el.classList.remove('mostra');
  [...F.palco.children].forEach((el) => { el.inert = false; });
  clearTimeout(F.t);
  F.t = setTimeout(() => { if (!F.aberta) { F.el.hidden = true; F.fundo.hidden = true; F.corpo.innerHTML = ''; } }, reduzido ? 0 : 340);
  F.antes?.focus?.({ preventScroll: true });
  F.aoFechar?.();
}
export function abrirFolha(html, { rotulo = '', classe = '', depois, aoFechar, lado = null, entra = 0 } = {}) {
  F.corpo.innerHTML = html;
  F.lado = lado;   // 23/12: (d) => passa à garrafa do lado (deslizar ou setas)
  if (entra && F.aberta && !reduzido) F.corpo.animate([{ transform: `translateX(${entra * 56}px)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 260, easing: 'cubic-bezier(.2,.8,.2,1)' });
  F.el.className = `folha ${classe}${F.aberta ? ' mostra' : ''}`;
  F.el.setAttribute('aria-label', rotulo);
  F.aoFechar = aoFechar;
  F.corpo.scrollTop = 0;
  if (!F.aberta) {
    F.aberta = true;
    clearTimeout(F.t);
    F.antes = document.activeElement;
    F.fundo.hidden = false; F.el.hidden = false;
    [...F.palco.children].forEach((el) => { if (el !== F.el && el !== F.fundo) el.inert = true; });
    void F.el.offsetHeight;
    F.fundo.classList.add('mostra'); F.el.classList.add('mostra');
    F.el.focus({ preventScroll: true });
    empurrar(fecharAgora);
  }
  depois?.(F.corpo);
}
export const folhaAberta = () => !!F?.aberta;

/* seta desenhada com as formas da própria Freckle Face (o hífen esticado e o «>»), para ir com os títulos.
   Feita por fonte-seta/faz_seta.py (20/12). */
export const SETA_MAO = '<svg class="seta-mao" viewBox="-12 -1212 1623 1034" aria-hidden="true"><path fill="currentColor" d="M1200-707Q1200-692 1199-674Q1199-656 1194-641Q1188-626 1177-616Q1165-606 1142-606Q1124-606 1100-609Q1076-612 1051-616Q1027-619 1003-622Q979-625 962-625Q938-623 912-616Q887-610 861-602Q835-593 808-584Q780-574 750-567Q697-555 632-549Q568-543 503-535Q429-525 358-516Q286-508 220-508Q178-508 139-516Q100-523 69-537Q38-551 19-571Q0-591 0-616Q0-642 12-666Q23-691 30-719Q32-734 34-753Q35-772 37-791Q39-810 44-826Q49-843 61-852Q80-867 124-873Q168-879 216-880Q264-882 306-880Q348-879 363-879Q400-879 443-878Q486-877 531-876Q577-875 621-873Q666-871 707-870Q756-868 805-863Q853-858 887-858Q919-858 943-868Q967-877 993-877Q1068-877 1108-868Q1148-859 1168-838Q1187-818 1192-786Q1197-753 1200-707ZM915-970Q917-983 925-993Q934-1003 944-1012Q953-1021 963-1030Q973-1038 981-1048Q990-1061 993-1076Q996-1091 1004-1102Q1013-1112 1027-1123Q1041-1133 1053-1144Q1063-1155 1070-1165Q1078-1175 1086-1182Q1095-1190 1105-1195Q1116-1200 1131-1200Q1142-1200 1161-1193Q1181-1186 1202-1174Q1223-1162 1245-1147Q1266-1131 1280-1113Q1288-1106 1293-1093Q1298-1080 1306-1072Q1316-1062 1335-1053Q1354-1045 1372-1030Q1386-1018 1396-1001Q1407-984 1419-975Q1429-970 1444-968Q1459-967 1467-958Q1475-952 1481-936Q1486-921 1499-909Q1506-901 1519-899Q1532-897 1540-892Q1542-890 1544-883Q1545-876 1551-868Q1555-864 1561-858Q1568-852 1575-845Q1581-838 1587-830Q1592-823 1594-820Q1596-814 1597-799Q1599-784 1599-769Q1599-753 1599-741Q1599-729 1599-730Q1595-706 1578-685Q1561-664 1538-645Q1516-627 1493-609Q1470-592 1456-573Q1447-562 1445-548Q1444-535 1438-526Q1427-510 1406-497Q1386-483 1372-465Q1362-451 1357-433Q1352-416 1341-405Q1329-394 1308-384Q1287-373 1269-357Q1263-351 1258-340Q1253-329 1245-322Q1225-302 1203-279Q1181-255 1157-235Q1134-215 1111-203Q1088-190 1067-190Q1051-190 1034-199Q1017-208 1003-222Q989-237 979-257Q970-276 970-296Q970-310 981-330Q991-350 1007-372Q1022-393 1038-413Q1054-434 1065-448Q1072-457 1086-463Q1100-470 1107-478Q1113-485 1120-500Q1127-515 1137-526Q1143-533 1158-550Q1174-568 1190-587Q1207-606 1220-623Q1233-640 1234-647Q1234-661 1226-669Q1218-678 1206-683Q1195-688 1182-693Q1170-697 1162-705Q1156-711 1151-726Q1145-741 1131-754Q1118-765 1097-775Q1076-785 1051-797Q1027-808 1001-821Q976-834 956-850Q936-867 924-888Q911-909 911-936Q911-944 911-953Q912-961 915-970Z"/></svg>';

/* bolinha tosca do início (20/12, 18:18: escolhida): uma forma diferente em cada botão, para nunca parecerem iguais.
   As mesmas três formas recortam as setas e o X das páginas (proto.css). Fonte: historia-fotos/fonte/faz_bolinha2.py */
export const BOLINHAS_TOSCAS = [
  '<svg viewBox="0 0 100 100" aria-hidden="true"><path class="bt-fundo" d="M97.4 50.0C97.5 52.4 97.6 55.0 97.0 57.3C96.3 59.6 94.8 61.9 93.5 63.9C92.2 66.0 90.3 67.6 89.2 69.7C88.2 71.8 88.6 74.8 87.4 76.8C86.2 78.8 83.8 79.9 82.2 81.7C80.5 83.5 79.5 85.9 77.7 87.6C76.0 89.3 73.9 90.8 71.7 91.9C69.5 93.0 67.1 94.0 64.7 94.4C62.2 94.8 59.6 94.5 57.1 94.4C54.7 94.4 52.4 94.1 50.0 94.2C47.6 94.3 45.2 95.0 42.7 95.1C40.3 95.2 37.6 95.3 35.3 94.7C32.9 94.1 30.7 92.7 28.5 91.5C26.4 90.3 24.4 88.8 22.5 87.3C20.5 85.9 18.4 84.5 16.8 82.7C15.1 81.0 13.5 79.0 12.6 76.8C11.6 74.6 12.2 71.7 10.9 69.6C9.7 67.5 6.5 66.4 5.0 64.4C3.5 62.4 2.4 59.9 2.0 57.5C1.5 55.1 1.9 52.5 2.1 50.0C2.3 47.5 2.8 45.1 3.1 42.7C3.4 40.2 3.3 37.7 3.9 35.3C4.5 32.9 5.4 30.4 6.7 28.3C8.0 26.2 10.0 24.4 11.8 22.7C13.6 21.0 15.6 19.5 17.5 18.0C19.4 16.5 21.2 14.9 23.2 13.7C25.2 12.5 27.5 11.6 29.6 10.6C31.7 9.6 33.9 8.7 36.0 7.7C38.2 6.7 40.3 5.2 42.7 4.4C45.0 3.6 47.6 2.8 50.0 2.9C52.4 2.9 54.9 3.9 57.3 4.6C59.6 5.4 61.8 6.5 64.1 7.2C66.4 8.0 68.8 8.4 71.1 9.2C73.4 10.0 75.8 11.0 77.9 12.2C80.0 13.5 81.8 15.2 83.7 16.8C85.6 18.4 87.6 20.1 89.2 21.9C90.8 23.8 92.5 25.9 93.5 28.2C94.6 30.4 95.0 33.0 95.4 35.5C95.9 37.9 95.9 40.4 96.2 42.8C96.6 45.2 97.3 47.6 97.4 50.0Z"/><path d="M44 34.5l15.5 15.5-15.5 15.5" fill="none" stroke="currentColor" stroke-width="6.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  '<svg viewBox="0 0 100 100" aria-hidden="true"><path class="bt-fundo" d="M95.8 50.0C95.5 52.3 93.8 54.5 93.4 56.8C93.0 59.1 93.6 61.5 93.5 63.9C93.4 66.4 93.4 69.0 92.9 71.5C92.4 74.0 91.7 76.8 90.4 78.9C89.1 81.1 87.0 82.9 85.1 84.5C83.1 86.2 80.9 87.5 78.7 88.9C76.5 90.3 74.5 91.8 72.1 92.8C69.8 93.7 67.2 94.4 64.7 94.6C62.2 94.7 59.5 93.4 57.0 93.6C54.6 93.8 52.4 95.6 50.0 96.0C47.6 96.4 45.0 96.3 42.6 95.9C40.2 95.4 37.9 94.3 35.7 93.3C33.5 92.4 31.5 91.1 29.3 90.0C27.1 89.0 24.8 88.3 22.7 87.0C20.6 85.8 18.5 84.4 16.9 82.6C15.3 80.8 14.3 78.5 13.1 76.4C11.9 74.3 11.0 72.2 9.9 70.1C8.8 68.0 7.5 66.1 6.5 63.9C5.6 61.8 4.8 59.5 4.3 57.1C3.7 54.8 3.6 52.4 3.3 50.0C3.0 47.6 2.6 45.1 2.7 42.6C2.7 40.2 3.0 37.5 3.8 35.2C4.7 32.9 6.5 30.9 7.9 28.9C9.4 26.9 11.2 25.2 12.7 23.3C14.2 21.4 15.3 19.2 16.8 17.3C18.3 15.3 19.9 13.3 21.8 11.7C23.7 10.1 25.9 8.8 28.2 7.8C30.5 6.8 33.0 6.5 35.4 5.8C37.8 5.1 40.1 3.9 42.5 3.4C44.9 2.8 47.5 2.2 50.0 2.3C52.5 2.4 55.0 3.5 57.4 4.0C59.8 4.6 62.3 5.0 64.6 5.8C66.9 6.5 69.3 7.4 71.4 8.7C73.4 10.1 75.0 12.1 76.7 13.8C78.4 15.5 79.9 17.3 81.5 18.9C83.2 20.6 85.2 21.9 86.8 23.6C88.4 25.4 90.0 27.3 91.2 29.3C92.3 31.4 92.8 33.8 93.5 36.1C94.1 38.4 94.7 40.6 95.1 43.0C95.5 45.3 96.1 47.7 95.8 50.0Z"/><path d="M44 34.5l15.5 15.5-15.5 15.5" fill="none" stroke="currentColor" stroke-width="6.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  '<svg viewBox="0 0 100 100" aria-hidden="true"><path class="bt-fundo" d="M95.3 50.0C95.5 52.4 97.3 55.0 97.1 57.4C96.9 59.7 95.3 62.0 94.2 64.2C93.2 66.4 92.1 68.4 91.0 70.6C90.0 72.8 89.4 75.3 88.2 77.3C86.9 79.4 85.5 81.7 83.5 83.0C81.4 84.3 78.2 84.3 76.0 85.2C73.8 86.2 72.1 87.5 70.1 88.9C68.2 90.2 66.5 92.4 64.3 93.4C62.2 94.3 59.6 94.5 57.2 94.7C54.8 94.8 52.4 94.1 50.0 94.3C47.6 94.5 45.1 95.7 42.6 95.7C40.2 95.7 37.7 95.0 35.4 94.2C33.1 93.4 31.1 91.8 28.9 90.7C26.7 89.6 24.6 88.6 22.3 87.5C20.0 86.5 17.2 85.8 15.0 84.5C12.8 83.1 10.7 81.3 9.2 79.2C7.8 77.1 7.0 74.4 6.3 71.9C5.5 69.5 5.0 67.0 4.6 64.5C4.2 62.1 3.8 59.6 3.7 57.2C3.7 54.8 4.1 52.4 4.4 50.0C4.7 47.6 5.1 45.4 5.4 43.0C5.7 40.7 5.5 38.2 6.1 35.9C6.7 33.7 7.5 31.3 8.7 29.3C9.9 27.3 11.9 25.7 13.5 23.9C15.1 22.1 16.7 20.5 18.2 18.7C19.7 16.9 21.0 14.7 22.7 13.0C24.4 11.3 26.4 9.7 28.5 8.5C30.7 7.3 33.1 6.7 35.5 5.9C37.8 5.1 40.2 4.4 42.6 3.9C45.0 3.3 47.5 2.8 50.0 2.7C52.5 2.6 55.0 3.1 57.5 3.5C60.0 3.8 62.4 4.3 64.9 4.9C67.3 5.5 70.0 5.8 72.3 6.8C74.6 7.9 76.8 9.5 78.6 11.3C80.3 13.1 81.3 15.7 82.7 17.8C84.0 19.9 85.1 22.0 86.5 23.9C87.8 25.8 89.6 27.5 91.0 29.4C92.3 31.4 93.7 33.5 94.6 35.7C95.4 38.0 95.9 40.4 96.1 42.8C96.2 45.2 95.1 47.6 95.3 50.0Z"/><path d="M44 34.5l15.5 15.5-15.5 15.5" fill="none" stroke="currentColor" stroke-width="6.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
];
