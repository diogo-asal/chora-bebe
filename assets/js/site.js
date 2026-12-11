/* Chora Bebé · interações do site */
import { cara, cabeca, chama, chamaD, chamaT, letras, malagueta, COR } from './arte.js';
import { MOLHOS, molho, CARAS_INICIO, CARAS_CHORO } from './dados.js';

/* Chave da Web3Forms para a caixa de mensagens (não é secreta). Vazia = caixa fechada. */
const CHAVE_MENSAGENS = '';

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const NS = 'http://www.w3.org/2000/svg';
const reduzido = matchMedia('(prefers-reduced-motion: reduce)').matches;
const vibra = (p) => { try { if (!reduzido) navigator.vibrate?.(p); } catch (e) { /* sem vibração */ } };
const rnd = (a, b) => a + Math.random() * (b - a);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
let uid = 0;

/* ------------------------------------------------------------------
   Símbolos: logótipo, cabeça, malaguetas, chama e gota (usados com <use>)
------------------------------------------------------------------ */
const CHILI_VB = ['98 339 62 82', '158 339 62 82', '218 339 62 82'];
function montarSprite() {
  const caraRotulo = CARAS_INICIO[0];
  $('#sprite').innerHTML =
    `<symbol id="cb-logo" viewBox="10 -80 336 432">${chama()}${letras()}${cabeca()}${cara(caraRotulo, { color: false })}</symbol>` +
    `<symbol id="cb-cabeca" viewBox="140 18 136 146">${cabeca()}${cara(caraRotulo, { color: false })}</symbol>` +
    CHILI_VB.map((vb, i) => `<symbol id="cb-chili-${i}" viewBox="${vb}">${malagueta(i)}</symbol>`).join('') +
    `<symbol id="cb-chili-escura" viewBox="${CHILI_VB[0]}">${malagueta(0, { color: false })}</symbol>` +
    `<symbol id="cb-chama-forma" viewBox="21 -66 315 406"><g transform="${chamaT()}"><path d="${chamaD()}" fill="currentColor"/></g></symbol>` +
    `<symbol id="cb-gota" viewBox="0 0 24 32"><path d="M12 1.5C12 1.5 2.5 14 2.5 21a9.5 9.5 0 0 0 19 0C21.5 14 12 1.5 12 1.5Z" fill="currentColor" stroke="#1e1e1e" stroke-width="2.4" stroke-linejoin="round"/><path d="M7.5 21.5a4.8 4.8 0 0 0 3 4.6" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity=".75"/></symbol>` +
    `<symbol id="cb-aviso" viewBox="0 0 32 32"><path d="M16 3 30 28H2Z" fill="#1e1e1e" stroke="#1e1e1e" stroke-width="3" stroke-linejoin="round"/><path d="M16 11v8" stroke="#ffd23f" stroke-width="3.4" stroke-linecap="round"/><circle cx="16" cy="23.6" r="2" fill="#ffd23f"/></symbol>`;
  // malagueta pequena para usar em CSS (marcadores das regras)
  const mini = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${CHILI_VB[0]}">${malagueta(0)}</svg>`;
  document.documentElement.style.setProperty('--malagueta', `url("data:image/svg+xml,${encodeURIComponent(mini)}")`);
}
/* <use> de um <symbol>: o viewBox de fora começa sempre em 0 0, senão o desenho sai do quadro */
const useSVG = (id, vb, cls = '', extra = '') => {
  const [, , w, h] = vb.split(' ').map(Number);
  return `<svg class="${cls}" viewBox="0 0 ${w} ${h}" aria-hidden="true" ${extra}><use href="#${id}" width="${w}" height="${h}"/></svg>`;
};
const chiliSVG = (tipo) => useSVG(`cb-chili-${tipo}`, CHILI_VB[0]);
function forcaHTML(n, cls = '') {
  let s = '';
  for (let i = 0; i < 3; i++) s += i < n ? chiliSVG(Math.min(i, 1)) : chiliSVG(2);
  return `<span class="forca ${cls}" role="img" aria-label="Força ${n} de 3">${s}</span>`;
}

/* ------------------------------------------------------------------
   Garrafas (50 ml de aguardente, 100 ml de azeite)
------------------------------------------------------------------ */
function onda(y, amp = 2.6) {
  let d = `M-40 ${y}`;
  for (let x = -40; x < 180; x += 40) d += ` q10 ${-amp} 20 0 t20 0`;
  return d + ` V260 H-40 Z`;
}
function malaguetaDentro(x, y, rot, esc, cor) {
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${esc})"><path d="M0 0c4-9 14-14 24-13 3 0 4 3 1 4-9 3-15 9-19 17-2 4-7 2-6-8z" fill="${cor}" stroke="#1e1e1e" stroke-width="1.6" stroke-linejoin="round"/><path d="M23-13c2-3 5-4 8-3" stroke="#1e1e1e" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>`;
}
export function garrafaSVG(m, cls = '') {
  const id = `g${++uid}`;
  const g = m.ml === 50
    ? { vb: '0 0 100 200', vidro: 'M33 44H67V50C67 55 86 58 86 70V180Q86 192 74 192H26Q14 192 14 180V70C14 58 33 55 33 50Z',
        dentro: 'M35.5 47H64.5V51C64.5 57 83 59.5 83 70.5V180Q83 189 74 189H26Q17 189 17 180V70.5C17 59.5 35.5 57 35.5 51Z',
        nivel: 63, rotulo: [22, 73, 56, 72], forca: [145, 11], titulo: [24, 164, 52, 18], fundo: 192, brilho: 'M21.5 80V176' }
    : { vb: '0 0 100 244', vidro: 'M33 44H67V50C67 57 94 60 94 76V224Q94 238 80 238H20Q6 238 6 224V76C6 60 33 57 33 50Z',
        dentro: 'M35.5 47H64.5V51C64.5 59 91 62 91 76.5V224Q91 235 80 235H20Q9 235 9 224V76.5C9 62 35.5 59 35.5 51Z',
        nivel: 70, rotulo: [19, 84, 62, 80], forca: [165, 12.5], titulo: [21, 188, 58, 21], fundo: 238, brilho: 'M13.5 90V222' };
  const [rx, ry, rw, rh] = g.rotulo;
  const [tx, ty, tw, th] = g.titulo;
  // o que está dentro do líquido
  let coisas = '';
  if (m.dentro === 'aguardente') {
    // uma malagueta inteira, comprida, de alto a baixo (o pé verde aparece por cima do rótulo)
    coisas = `<path d="M61 70C54 102 38 144 25 186C42 152 62 112 73 77C72 71 65 67 61 70Z" fill="#c22e2e" stroke="#1e1e1e" stroke-width="1.8" stroke-linejoin="round"/>` +
      `<path d="M58 72C61 64 70 64 74 74" fill="none" stroke="#3fb33f" stroke-width="4.2" stroke-linecap="round"/><path d="M66 66C67 60 71 57 76 58" fill="none" stroke="#3fb33f" stroke-width="3" stroke-linecap="round"/>`;
  } else {
    const n = m.dentro === 'forte' ? 9 : 5, cor = m.dentro === 'forte' ? '#7a1a14' : '#a32a22';
    const alto = g.nivel + 10, baixo = g.fundo - 12;
    for (let i = 0; i < n; i++) {
      const t = (i + .5) / n;
      coisas += malaguetaDentro(18 + ((i * 37) % 54), alto + t * (baixo - alto), (i * 67) % 140 - 70, .9, cor);
    }
    if (m.dentro === 'leve') coisas += `<path d="M66 ${baixo - 30}c10-14 20-18 22-16 1 8-8 20-22 16z" fill="#6b7a2a" stroke="#1e1e1e" stroke-width="1.6"/>`;
  }
  const estrias = Array.from({ length: 8 }, (_, i) => `<path d="M${34.5 + i * 4.4} 9V40" stroke="#3b3836" stroke-width="1.6" stroke-linecap="round"/>`).join('');
  const nomeTam = m.rotulo.length > 5 ? th * .5 : th * .56;
  return `<svg class="garrafa ${cls}" viewBox="${g.vb}" aria-hidden="true"><defs><clipPath id="${id}c"><path d="${g.dentro}"/></clipPath>` +
    `<linearGradient id="${id}s" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/><stop offset=".8" stop-color="#000" stop-opacity=".12"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></linearGradient></defs>` +
    `<g class="garrafa-g">` +
    `<path d="${g.vidro}" fill="rgba(255,255,255,.4)"/>` +
    `<g clip-path="url(#${id}c)"><g class="onda"><path d="${onda(g.nivel)}" fill="${m.liquido}"/></g>${coisas}<rect x="0" y="0" width="100" height="260" fill="url(#${id}s)"/></g>` +
    `<path d="${g.vidro}" fill="none" stroke="#1e1e1e" stroke-width="3.2" stroke-linejoin="round"/>` +
    `<use href="#cb-logo" x="${rx}" y="${ry}" width="${rw}" height="${rh}"/>` +
    [0, 1, 2].map((i) => `<use href="#cb-chili-${i < m.forca ? Math.min(i, 1) : 2}" x="${50 - g.forca[1] * 1.5 + i * g.forca[1]}" y="${g.forca[0]}" width="${g.forca[1]}" height="${g.forca[1] * 1.32}"/>`).join('') +
    `<rect x="${tx}" y="${ty}" width="${tw}" height="${th}" rx="6" fill="#1e1e1e"/>` +
    `<text x="50" y="${ty + th * .36}" text-anchor="middle" font-family="Lilita, sans-serif" font-size="${th * .26}" fill="#f8f4ea" letter-spacing=".3">PIRI-PIRI</text>` +
    `<text x="50" y="${ty + th * .86}" text-anchor="middle" font-family="Lilita, sans-serif" font-size="${nomeTam}" fill="#f8f4ea">${m.rotulo}</text>` +
    `<path d="${g.brilho}" stroke="#fff" stroke-width="3.4" stroke-linecap="round" opacity=".55"/>` +
    `<rect x="30" y="4" width="40" height="40" rx="5" fill="#1e1e1e"/>${estrias}<rect x="29" y="38" width="42" height="7" rx="2.5" fill="#1e1e1e"/>` +
    `<circle class="bico" cx="50" cy="4" r=".5" fill="none"/>` +
    `</g></svg>`;
}

/* ------------------------------------------------------------------
   Títulos tortos, letra a letra
------------------------------------------------------------------ */
function titulosTortos() {
  $$('[data-titulo]').forEach((el) => {
    const txt = el.textContent.trim();
    el.setAttribute('aria-label', txt);
    let i = 0;
    const palavras = txt.split(' ').map((p) => `<span class="p">${[...p].map((c) => {
      const r = rnd(-5, 5).toFixed(1), y = rnd(-2.5, 2.5).toFixed(1);
      return `<span class="l" style="--r:${r}deg;--y:${y}px;--i:${i++}">${c}</span>`;
    }).join('')}</span>`).join(' ');
    el.innerHTML = `<span aria-hidden="true">${palavras}</span>`;
    const mexe = () => { el.classList.remove('mexe'); void el.offsetWidth; el.classList.add('mexe'); };
    el.addEventListener('pointerdown', mexe);
    el.addEventListener('animationend', () => el.classList.remove('mexe'));
    el._mexe = mexe;
  });
}

/* palavras compridas não podem sair do ecrã */
function caberTitulos() {
  $$('.secao h2[data-titulo], .hero-lema, .rodape-dito').forEach((h) => {
    h.style.fontSize = '';
    const larg = h.clientWidth;
    let maior = 0;
    h.querySelectorAll('.p').forEach((p) => { maior = Math.max(maior, p.getBoundingClientRect().width); });
    if (maior > larg) h.style.fontSize = `${(parseFloat(getComputedStyle(h).fontSize) * larg / maior * .97).toFixed(1)}px`;
  });
}

/* ------------------------------------------------------------------
   Aparecer ao fazer scroll
------------------------------------------------------------------ */
function aparecer() {
  const io = new IntersectionObserver((es) => {
    es.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const irmaos = [...el.parentElement.children].filter((x) => x.hasAttribute('data-revela'));
      el.style.transitionDelay = `${Math.min(irmaos.indexOf(el), 6) * 70}ms`;
      el.classList.add('visto');
      io.unobserve(el);
    });
  }, { threshold: .12, rootMargin: '0px 0px -6% 0px' });
  $$('[data-revela]').forEach((el) => io.observe(el));
  const io2 = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target._mexe?.(); io2.unobserve(e.target); }
  }), { threshold: .6 });
  $$('.secao h2[data-titulo]').forEach((el) => io2.observe(el));
}
/* ------------------------------------------------------------------
   Topo e menu
------------------------------------------------------------------ */
function topoEMenu() {
  const topo = $('#topo'), hero = $('#inicio'), meta = $('meta[name="theme-color"]');
  let solido = null;
  const ver = () => {
    const s = scrollY > hero.offsetHeight - 90;
    if (s !== solido) {
      solido = s;
      topo.classList.toggle('solido', s);
      meta.setAttribute('content', s ? '#1e1e1e' : '#f8f4ea');
    }
  };
  addEventListener('scroll', () => requestAnimationFrame(ver), { passive: true });
  ver();

  const bot = $('#abrir-menu'), menu = $('#menu');
  const cores = ['#f08a2c', '#d94d55', '#ffd23f', '#d94d55', '#f08a2c'];
  $('.menu-chamas').innerHTML = cores.map((c) => useSVG('cb-chama-forma', '21 -66 315 406', '', `style="color:${c}"`)).join('');
  const abrir = (sim) => {
    bot.setAttribute('aria-expanded', sim);
    bot.querySelector('.topo-menu-txt').textContent = sim ? 'Fechar' : 'Menu';
    document.body.classList.toggle('menu-aberto', sim);
    if (sim) {
      menu.hidden = false;
      requestAnimationFrame(() => requestAnimationFrame(() => menu.classList.add('aberto')));
      setTimeout(() => menu.querySelector('a')?.focus({ preventScroll: true }), 350);
    } else {
      menu.classList.remove('aberto');
      setTimeout(() => { if (!menu.classList.contains('aberto')) menu.hidden = true; }, 560);
    }
  };
  bot.addEventListener('click', () => abrir(bot.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) abrir(false); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.classList.contains('aberto')) { abrir(false); bot.focus(); } });
}

/* ------------------------------------------------------------------
   Fogo vivo: o contorno da chama preta, empurrado para fora por um
   ruído que sobe, redesenhado a cada momento (como labaredas a sério)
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
function contornoChama(svg) {
  const g = document.createElementNS(NS, 'g'), tmp = document.createElementNS(NS, 'path');
  g.setAttribute('visibility', 'hidden');
  tmp.setAttribute('d', chamaD());
  g.appendChild(tmp); svg.appendChild(g);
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
  g.remove();
  const area = (l) => { let s = 0; for (let i = 0; i < l.length; i++) { const p = l[i], q = l[(i + 1) % l.length]; s += p.x * q.y - q.x * p.y; } return s / 2; };
  const laco = lacos.reduce((m, l) => (Math.abs(area(l)) > Math.abs(area(m)) ? l : m));
  const sinal = area(laco) > 0 ? 1 : -1;
  // pontos à mesma distância uns dos outros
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
  return pts.map((p, i) => {
    let tx = 0, ty = 0;
    for (let k = 1; k <= 3; k++) { const q = pts[(i + k) % N], o = pts[(i - k + N) % N]; tx += q.x - o.x; ty += q.y - o.y; }
    const l = Math.hypot(tx, ty) || 1;
    return { x: p.x, y: p.y, nx: sinal * ty / l, ny: -sinal * tx / l, h: (y1 - p.y) / (y1 - y0) };
  });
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
function fogoVivo(svg) {
  const P = contornoChama(svg);
  const camadas = [
    { el: $('.fogo-1', svg), base: 5, amp: 44, v: 70, s: 0 },
    { el: $('.fogo-2', svg), base: 2.6, amp: 24, v: 88, s: 41.7 }
  ];
  const brasas = $('.brasas', svg), vivas = [];
  const cores = [COR.yellow, COR.orange, COR.orange, COR.chiliR];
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
  let raf = 0, ultimo = 0, ligado = false;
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
  let aVista = true;
  new IntersectionObserver(([e]) => { aVista = e.isIntersecting; ligar(aVista && !document.hidden); }).observe(svg);
  document.addEventListener('visibilitychange', () => ligar(aVista && !document.hidden));
  ligar(true);
}

/* ------------------------------------------------------------------
   Início: o bebé grande na chama
------------------------------------------------------------------ */
function inicio() {
  const svg = $('#hero-svg');
  svg.innerHTML =
    `<g class="fogo"><path class="fogo-1" fill="${COR.orange}"/><path class="fogo-2" fill="${COR.chiliR}"/></g>` +
    `<g class="chama-preta">${chama()}</g>` +
    `<g class="letras-g">${letras()}</g>` +
    `<g class="cabeca-g" id="hero-cabeca">${cabeca()}<g id="hero-cara"></g></g>` +
    '<g class="brasas"></g>';
  fogoVivo(svg);
  let i = 0;
  const pintar = () => {
    const c = CARAS_INICIO[i];
    const o = i === 0 ? { color: false } : { color: true };
    const base = cara({ ...c, extra: [] }, o);
    const extras = (c.extra || []).map((k) => `<g class="${k === 'coracao_esq' ? 'coracao-pulsa' : ''}">${cara({ extra: [k] }, o)}</g>`).join('');
    $('#hero-cara').innerHTML = base + extras;
  };
  pintar();
  const cab = $('#hero-cabeca'), toca = $('.hero-toca');
  cab.addEventListener('animationend', () => cab.classList.remove('pula'));
  $('#hero-logo').addEventListener('click', (e) => {
    i = (i + 1) % CARAS_INICIO.length;
    pintar();
    cab.classList.remove('pula'); void cab.getBoundingClientRect(); cab.classList.add('pula');
    toca.classList.add('foi');
    vibra(12);
    const r = cab.getBoundingClientRect();
    faiscas(e.clientX || r.left + r.width / 2, e.clientY || r.top + r.height / 2, 9);
  });

  // malaguetas a flutuar
  if (!reduzido) {
    const caixa = $('.hero-flutua');
    for (let k = 0; k < 7; k++) {
      const el = document.createElement('div');
      el.className = 'flutua';
      el.style.cssText = `left:${(k * 14 + rnd(0, 8)).toFixed(1)}%;--d:${rnd(13, 22).toFixed(1)}s;--a:${(-rnd(0, 20)).toFixed(1)}s;--x:${rnd(-60, 60).toFixed(0)}px;--g:${rnd(-360, 360).toFixed(0)}deg;width:${rnd(26, 40).toFixed(0)}px`;
      el.innerHTML = chiliSVG(k % 3 === 2 ? 2 : k % 2);
      caixa.appendChild(el);
    }
  }

  // inclina um pouco com o rato (só em computador)
  if (matchMedia('(hover: hover) and (pointer: fine)').matches && !reduzido) {
    const logo = $('#hero-logo');
    logo.style.transition = 'transform .4s cubic-bezier(.2,.8,.2,1)';
    $('#inicio').addEventListener('pointermove', (e) => {
      const r = logo.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / r.width, dy = (e.clientY - (r.top + r.height / 2)) / r.height;
      logo.style.transform = `perspective(900px) rotateY(${clamp(dx, -1, 1) * 8}deg) rotateX(${clamp(-dy, -1, 1) * 6}deg)`;
    });
    $('#inicio').addEventListener('pointerleave', () => { logo.style.transform = ''; });
  }
}
function faiscas(x, y, n = 8) {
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
   Garrafas: a estante e a folha com os detalhes de cada uma
------------------------------------------------------------------ */
const maiuscula = (t) => t[0].toUpperCase() + t.slice(1);
function folhaHTML(m) {
  const gotas = m.usa.gotas
    ? `<div class="dose-gotas">${Array.from({ length: m.usa.gotas }, (_, i) => useSVG('cb-gota', '0 0 24 32', i < 2 ? '' : 'gota-v', `style="color:${m.liquido}"`)).join('')}</div>`
    : '';
  const pica = m.forca === 3 ? 'pica muito' : m.forca === 2 ? 'pica bem' : 'pica pouco';
  const [dura, ...resto] = m.dura.replace(/\.$/, '').split('. ');
  return `<div class="folha-colunas"><header class="folha-cabeca">${garrafaSVG(m)}
      <div><p class="folha-tipo">${m.tipo}</p><h2 id="folha-nome">${m.nome}</h2>${forcaHTML(m.forca, 'forca-grande')}<p class="folha-ml"><span>${m.ml} ml</span>${pica}</p></div>
    </header>
    <p class="folha-sabor">${m.sabor}</p>
    <div class="folha-factos">
      <div><h3>Dura</h3><p class="facto">${dura}</p>${resto.length ? `<p>${resto.join('. ')}.</p>` : ''}</div>
      <div><h3>Guarda</h3><p>${m.guarda}</p></div>
    </div>
    <section class="folha-bloco"><h3>Como se usa</h3>
      <div class="dose"><span class="dose-num">${m.usa.quanto}</span><span class="dose-txt">${m.usa.onde}</span></div>${gotas}
      <p class="dose-extra">${maiuscula(m.usa.extra)}.</p></section>
    <section class="folha-bloco"><h3>Vai bem com</h3>
      <ul class="comidas">${m.comidas.map(([n, d]) => `<li><b>${n}</b><span>${d}</span></li>`).join('')}</ul></section>
    <section class="folha-bloco"><h3>Leva</h3>
      <ul class="leva">${m.leva.map((x, i) => `<li>${chiliSVG(i % 2)}<span>${x}</span></li>`).join('')}</ul></section>
    <p class="cuidado">${useSVG('cb-aviso', '0 0 32 32')}<span>${m.cuidado}</span></p></div>`;
}
function garrafas() {
  const est = $('#estante'), dlg = $('#folha'), corpo = $('#folha-corpo');
  const rot = [-1.4, 1, -.7, 1.3];
  est.innerHTML = MOLHOS.map((m, i) => `<button class="prateleira" data-id="${m.id}" aria-haspopup="dialog" style="--r:${rot[i]}deg">
      ${garrafaSVG(m)}<span class="prateleira-nome">${m.nome}</span>
      <span class="prateleira-info">${m.ml} ml · ${m.dentro === 'aguardente' ? 'aguardente' : 'azeite'}</span>${forcaHTML(m.forca)}</button>`).join('');
  let aberta = null, fechando = false;
  const travar = (sim) => document.documentElement.classList.toggle('sem-scroll', sim);
  const abrir = (id, { historico = true } = {}) => {
    const m = molho(id);
    if (!m) return;
    corpo.innerHTML = folhaHTML(m);
    corpo.scrollTop = 0;
    aberta = id;
    if (!dlg.open) {
      dlg.showModal();
      travar(true);
      requestAnimationFrame(() => requestAnimationFrame(() => dlg.classList.add('dentro')));
    }
    if (historico) history.pushState({ folha: id }, '', `#${id}`);
    const gg = $('.garrafa-g', corpo);
    if (gg && !reduzido) gg.animate([{ transform: 'rotate(0)' }, { transform: 'rotate(-10deg)' }, { transform: 'rotate(6deg)' }, { transform: 'rotate(0)' }], { duration: 750, delay: 220, easing: 'ease-in-out' });
  };
  const fechar = ({ historico = true } = {}) => {
    if (!dlg.open || fechando) return;
    fechando = true;
    dlg.classList.remove('dentro');
    dlg.style.transform = '';
    const fim = () => {
      dlg.close();
      travar(false);
      fechando = false;
      $(`[data-id="${aberta}"]`, est)?.focus({ preventScroll: true });
      aberta = null;
    };
    if (reduzido) fim(); else setTimeout(fim, 360);
    if (historico && history.state?.folha) history.back();
  };
  est.addEventListener('click', (e) => {
    const b = e.target.closest('[data-id]');
    if (!b) return;
    vibra(8);
    if (!reduzido) b.animate([{ transform: 'rotate(var(--r)) scale(1)' }, { transform: 'rotate(0deg) scale(.93)' }, { transform: 'rotate(var(--r)) scale(1)' }], { duration: 320, easing: 'ease-out' });
    abrir(b.dataset.id);
  });
  $('#folha-fechar').addEventListener('click', () => fechar());
  dlg.addEventListener('cancel', (e) => { e.preventDefault(); fechar(); });
  dlg.addEventListener('click', (e) => { if (e.target === dlg) fechar(); });
  addEventListener('popstate', () => {
    const id = history.state?.folha;
    if (id && molho(id)) abrir(id, { historico: false });
    else if (dlg.open) fechar({ historico: false });
  });
  // arrastar a pega para baixo fecha a folha
  const pega = $('#folha-pega');
  let y0 = null, dy = 0;
  pega.addEventListener('pointerdown', (e) => { y0 = e.clientY; dy = 0; pega.setPointerCapture(e.pointerId); dlg.style.transition = 'none'; });
  pega.addEventListener('pointermove', (e) => {
    if (y0 === null) return;
    dy = Math.max(0, e.clientY - y0);
    dlg.style.transform = `translateY(${dy}px)`;
  });
  const solta = () => {
    if (y0 === null) return;
    y0 = null;
    dlg.style.transition = '';
    if (dy > 110) fechar(); else dlg.style.transform = '';
  };
  pega.addEventListener('pointerup', solta);
  pega.addEventListener('pointercancel', solta);
  // ligação direta para uma garrafa (por exemplo …/chora-bebe/#rum)
  const h = decodeURIComponent(location.hash.slice(1));
  if (molho(h)) {
    history.replaceState(null, '', `${location.pathname}${location.search}#garrafas`);
    $('#garrafas').scrollIntoView();
    abrir(h);
  }
}

/* ------------------------------------------------------------------
   Linha do tempo: a malagueta desce com o scroll
------------------------------------------------------------------ */
function linha() {
  const ol = $('#linha');
  const m = document.createElement('div');
  m.className = 'linha-malagueta';
  m.innerHTML = useSVG('cb-chili-0', CHILI_VB[0]);
  ol.appendChild(m);
  const itens = $$('li', ol);
  let pedido = 0;
  const mexer = () => {
    pedido = 0;
    const r = ol.getBoundingClientRect();
    const p = clamp((innerHeight * .6 - r.top) / r.height, 0, 1);
    const y = p * (r.height - 44);
    m.style.transform = `translateY(${y.toFixed(1)}px) rotate(${(Math.sin(p * 18) * 18 + 160).toFixed(1)}deg)`;
    itens.forEach((li) => li.classList.toggle('passou', li.offsetTop < y + 10));
  };
  addEventListener('scroll', () => { if (!pedido) pedido = requestAnimationFrame(mexer); }, { passive: true });
  mexer();
}

/* ------------------------------------------------------------------
   Mensagens
------------------------------------------------------------------ */
function mensagens() {
  const form = $('#recado'), estado = $('#recado-estado'), enviar = $('#recado-enviar');
  $('#recado-molhos').innerHTML = MOLHOS.map((m) => `<button type="button" class="chip" aria-pressed="false" data-molho="${m.nome}">${m.nome}</button>`).join('');
  const NOMES = ['Nada', 'Um bocadinho', 'Quase', 'Chorei', 'KO'];
  $('#recado-caras').innerHTML = CARAS_CHORO.map((c, i) => `<button type="button" aria-pressed="false" data-choro="${i + 1}" aria-label="${i + 1} de 5: ${NOMES[i]}" title="${NOMES[i]}"><svg viewBox="140 18 136 146">${cabeca()}${cara(c, { color: true })}</svg></button>`).join('');
  form.addEventListener('click', (e) => {
    const c = e.target.closest('[data-molho]');
    if (c) { c.setAttribute('aria-pressed', c.getAttribute('aria-pressed') !== 'true'); vibra(6); }
    const f = e.target.closest('[data-choro]');
    if (f) { $$('[data-choro]', form).forEach((b) => b.setAttribute('aria-pressed', b === f)); vibra(10); }
  });
  if (!CHAVE_MENSAGENS) {
    enviar.disabled = true;
    estado.textContent = 'A caixa de mensagens abre muito em breve.';
  }
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!CHAVE_MENSAGENS) return;
    const dados = new FormData(form);
    const msg = (dados.get('mensagem') || '').toString().trim();
    if (!msg) { estado.className = 'recado-estado erro'; estado.textContent = 'Escreve qualquer coisa primeiro.'; form.mensagem.focus(); return; }
    const provou = $$('[data-molho][aria-pressed="true"]', form).map((b) => b.dataset.molho);
    const choro = $('[data-choro][aria-pressed="true"]', form);
    const nome = (dados.get('nome') || '').toString().trim();
    enviar.disabled = true;
    estado.className = 'recado-estado';
    estado.textContent = 'A enviar…';
    try {
      const r = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: CHAVE_MENSAGENS,
          subject: `Chora Bebé: mensagem${nome ? ' de ' + nome : ''}`,
          from_name: 'Site Chora Bebé',
          name: nome || 'Anónimo',
          molhos: provou.join(', ') || '(não disse)',
          choro: choro ? `${choro.dataset.choro} de 5 (${NOMES[choro.dataset.choro - 1]})` : '(não disse)',
          message: msg,
          botcheck: dados.get('botcheck') ? true : ''
        })
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || j.success === false) throw new Error(j.message || r.status);
      estado.className = 'recado-estado ok';
      estado.textContent = 'Recebido! Obrigado, e as melhoras.';
      form.reset();
      $$('[aria-pressed="true"]', form).forEach((b) => b.setAttribute('aria-pressed', 'false'));
      const r2 = enviar.getBoundingClientRect();
      faiscas(r2.left + r2.width / 2, r2.top, 12);
    } catch (err) {
      estado.className = 'recado-estado erro';
      estado.textContent = 'Não foi possível enviar. Tenta outra vez daqui a pouco.';
    } finally {
      enviar.disabled = false;
    }
  });
}

/* ------------------------------------------------------------------ */
function arrancar() {
  montarSprite();
  titulosTortos();
  topoEMenu();
  inicio();
  garrafas();
  linha();
  mensagens();
  aparecer();
  caberTitulos();
  document.fonts?.ready.then(caberTitulos);
  let t = 0;
  addEventListener('resize', () => { clearTimeout(t); t = setTimeout(caberTitulos, 150); });
}
arrancar();
