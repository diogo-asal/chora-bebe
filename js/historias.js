/* «Da semente à garrafa», contada de várias maneiras, com as fotos do processo.
   20/12 (16:50): escolhida a 3 (monte de fotos); 3b–3e são versões dela, para escolher.
   Cada maneira monta-se dentro de #va-hist e devolve { parar, retomar, desmontar }. */
import { $, $$, reduzido, vibra, rnd } from './comum.js';
import { MOLHOS } from './dados.js';
import { MOMENTOS, FIM, FOLHAS, NUMEROS, HISTORIA, FOTO, MINI, AUTO, SOLTAS } from './historia-fotos.js';

const POR_ID = Object.fromEntries([...MOMENTOS, FIM].map((m) => [m.id, m]));
const SETA = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d < 0 ? 'M15 4 7 12l8 8' : 'M9 4l8 8-8 8'}" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
// a tua mesa: as quatro garrafas desenhadas, com os rótulos finais
/* as quatro garrafas no fim: fotos da garrafa 3D, de frente e sem fundo (20/12, 18:29: «tem um toque mais profissional»;
   tiradas com teste-proto/fotos3d.js). As de 50 ml ficam por fora, as de 100 ml ao meio. */
const ORDEM_LEQUE = ['rum', 'azeite-leve', 'azeite-forte', 'bagaco'];
const leque = (cls = '') => `<div class="leque leque-3d ${cls}" aria-hidden="true">${ORDEM_LEQUE.map((id, i) => {
  const m = MOLHOS.find((x) => x.id === id);
  return `<span class="leque-g${m.ml === 50 ? ' g50' : ''}" style="--i:${i - 1.5}"><img src="img/garrafas/${id}.webp" alt="" draggable="false"></span>`;
}).join('')}</div>`;
const IR = () => '<button type="button" class="botao botao-vermelho hx-ir" data-ir="garrafas">Qual é a tua? →</button>';
const carregar = (img) => { if (img && !img.src && img.dataset.src) img.src = img.dataset.src; };

export const MODOS = [
  { nome: 'Stories', curto: 'stories', cheia: true,
    texto: 'Fotos em ecrã inteiro, como no Instagram. Avançam sozinhas; toca à direita para a seguinte, à esquerda para voltar, segura para parar.',
    montar: stories },
  { nome: 'Autocolantes', curto: 'autocolantes', cheia: false,
    texto: 'As fotos recortadas com borda branca, como os rótulos, coladas em folhas de cor. Puxa os autocolantes com o dedo; nas 550, toca para chover mais.',
    montar: autocolantes },
  { nome: 'Monte de fotos', curto: 'monte', cheia: false, monte: true, rot: '3', ver: 'Como está',
    texto: 'Um monte de fotografias em cima da mesa. Atira a de cima para o lado (ou toca nela) e aparece a seguinte, com o que aconteceu por baixo.',
    montar: (el) => monte(el) },
  { nome: 'Em números', curto: 'números', cheia: true,
    texto: 'A história contada pelos números: 1 planta, 550 malaguetas, 3 frascos-mãe… As fotos em duas cores, desliza para cima.',
    montar: numeros },
  { nome: 'Números em stories', curto: 'nº stories', cheia: true, nova: true,
    texto: 'Os números grandes da 4 com as fotos verdadeiras, a passar como nas stories: avançam sozinhas, toca para passar, segura para parar.',
    montar: (el) => storiesNumeros(el, false) },
  { nome: 'Números em stories, duas cores', curto: 'nº 2 cores', cheia: true, nova: true,
    texto: 'Igual à anterior, mas com as fotos em duas cores, como na 4.',
    montar: (el) => storiesNumeros(el, true) },
  // 20/12 (16:50): mais versões do monte de fotos, todas com a página escura
  { nome: 'Monte de fotos 1:1', curto: 'monte 1:1', cheia: false, monte: true, rot: '3b', ver: 'Fotos 1:1', nova: true,
    texto: 'Igual à 3, mas com as fotos quadradas. A foto fica mais baixa e sobra mais lugar para o texto, o que ajuda nos telemóveis pequenos.',
    montar: (el) => monte(el, { q: true }) },
  { nome: 'Monte de fotos com a barra da garrafa', curto: 'barra', cheia: false, monte: true, rot: '3c', ver: 'Barra da garrafa', nova: true,
    texto: 'Fotos 1:1 e, por baixo, a mesma barra da página «Qual é a tua?»: setas redondas, o título no meio em letra grande e os pontinhos.',
    montar: (el) => monte(el, { q: true, barra: true }) },
  { nome: 'Monte de fotos com o título na foto', curto: 'título na foto', cheia: false, monte: true, rot: '3d', ver: 'Título na foto', nova: true,
    texto: 'Fotos 1:1 com o título escrito à mão na borda da polaroide e a data num autocolante. Por baixo só o texto, e os pontinhos entre as setas.',
    montar: (el) => monte(el, { q: true, escrita: true }) },
  { nome: 'Fotos lado a lado', curto: 'lado a lado', cheia: false, monte: true, rot: '3e', ver: 'Lado a lado (escolhida)', nova: true,
    texto: 'A escolhida (20/12, 17:16). Fotos 3:4 sem legenda, em fila, com a anterior e a seguinte a espreitar. Por baixo, o texto e a barra feita como a da página das garrafas: setas, título a deslizar, data e pontinhos.',
    montar: lado }
];

/* ================================================================
   1 · Stories
================================================================ */
function stories(el) { return motorStories(el, [...MOMENTOS, FIM]); }

/* 5 e 6 · os números da 4, a passar como nas stories (fotos verdadeiras ou a duas cores) */
function storiesNumeros(el, duas) {
  const L = NUMEROS.map((x, i) => (x.f ? { ...x, num: true, pal: i % 2 ? 'nu-b' : 'nu-a' } : { ...x, num: true }));
  return motorStories(el, L, { duas });
}
const imgStory = (m) => `<img alt="" decoding="async" draggable="false" data-src="${FOTO(m.f)}" style="object-position:${m.foco};background-image:url(${MINI(m.f)});background-position:${m.foco}">`;
const contarAte = (b, alvo) => {
  b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop');
  if (reduzido || alvo < 10) { b.textContent = alvo; return; }
  const t0 = performance.now(), dur = 1100;
  const passo = (t) => { const k = Math.min(1, (t - t0) / dur); b.textContent = Math.round(alvo * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(passo); };
  requestAnimationFrame(passo);
};

function motorStories(el, L, { duas = false } = {}) {
  const N = L.length, DUR = 5200, NUM = !!L[0].num;
  const fimTxt = (m) => NUM
    ? `<b class="nu-n st-fim-n">${m.n}</b><p class="nu-l">${m.l}</p><p>${m.d}</p>`
    : `<p class="st-quando">${m.q}</p><h3>${m.t}</h3><p>${m.d}</p>`;
  el.innerHTML = `<div class="st${NUM ? ' st-num' : ''}${duas ? ' st-duas' : ''}" tabindex="0" aria-roledescription="histórias" aria-label="Da semente à garrafa, em ${N} ${NUM ? 'números' : 'fotos'}">
    <div class="st-barras" aria-hidden="true">${L.map(() => '<i><b></b></i>').join('')}</div>
    <div class="st-palco">${L.map((m, i) => m.f
      ? `<figure class="st-q ${m.pal || ''}" data-i="${i}">${duas ? `<div class="nu-foto">${imgStory(m)}</div>` : imgStory(m)}</figure>`
      : `<figure class="st-q st-fim" data-i="${i}">${leque()}<div class="st-fim-txt">${fimTxt(m)}
          <div class="hx-ir-fila">${IR()}<button type="button" class="botao botao-creme st-outra">Ver outra vez</button></div></div></figure>`).join('')}</div>
    <div class="st-txt" aria-live="polite">${NUM ? '<b class="nu-n"></b><p class="nu-l"></p>' : '<p class="st-quando"></p><h3></h3>'}<p class="st-d"></p></div>
    <button type="button" class="st-zona st-ant" aria-label="Foto anterior"></button>
    <button type="button" class="st-zona st-seg" aria-label="Foto seguinte"></button>
    <p class="st-pausa" aria-hidden="true"><b>em pausa</b></p>
  </div>`;
  const st = $('.st', el), qs = $$('.st-q', el), barras = $$('.st-barras b', el), txt = $('.st-txt', el);
  let i = -1, p = 0, pausa = false, parado = true, raf = 0, t0 = 0, segura = 0, segurou = false;
  const ir = (k) => {
    k = Math.max(0, Math.min(N - 1, k));
    if (k !== i) {
      qs[i]?.classList.remove('ativo');
      i = k; p = 0;
      qs[i].classList.add('ativo');
      [i, i + 1, i + 2].forEach((j) => qs[j] && carregar($('img[data-src]', qs[j])));
      const m = L[i];
      txt.hidden = !m.f;
      st.classList.toggle('fim', !m.f);
      if (m.f) {
        if (NUM) { st.dataset.pal = m.pal; $('.nu-l', txt).textContent = m.l; contarAte($('.nu-n', txt), m.n); }
        else { $('.st-quando', txt).textContent = m.q; $('h3', txt).textContent = m.t; }
        $('.st-d', txt).textContent = m.d;
        txt.classList.remove('entra'); void txt.offsetWidth; txt.classList.add('entra');
      }
    }
    p = 0; t0 = performance.now();
    barras.forEach((b, j) => b.style.transform = `scaleX(${j < i ? 1 : 0})`);
  };
  const quadro = (agora) => {
    raf = requestAnimationFrame(quadro);
    if (pausa || reduzido) { t0 = agora - p * DUR; return; }
    p = Math.min(1, (agora - t0) / DUR);
    barras[i].style.transform = `scaleX(${p})`;
    if (p >= 1 && i < N - 1) ir(i + 1);
  };
  const ligarPausa = (v) => { pausa = v; st.classList.toggle('pausa', v); };
  $('.st-seg', el).addEventListener('click', (e) => { if (segurou) return; ir(i + 1); vibra(4); });
  $('.st-ant', el).addEventListener('click', () => { if (segurou) return; ir(i - 1); vibra(4); });
  $('.st-outra', el).addEventListener('click', () => ir(0));
  st.addEventListener('pointerdown', (e) => {
    if (e.target.closest('.st-outra, .hx-ir')) return;
    segurou = false; clearTimeout(segura);
    segura = setTimeout(() => { segurou = true; ligarPausa(true); }, 220);
  });
  const larga = () => { clearTimeout(segura); if (segurou) { ligarPausa(false); setTimeout(() => (segurou = false), 0); } };
  st.addEventListener('pointerup', larga); st.addEventListener('pointercancel', larga); st.addEventListener('pointerleave', larga);
  st.addEventListener('contextmenu', (e) => e.preventDefault());
  st.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); ir(i + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); ir(i - 1); }
    if (e.key === ' ') { e.preventDefault(); ligarPausa(!pausa); }
  });
  ir(0);
  return {
    retomar() { if (!parado) return; parado = false; ir(0); cancelAnimationFrame(raf); raf = requestAnimationFrame(quadro); },
    parar() { parado = true; cancelAnimationFrame(raf); },
    desmontar() { cancelAnimationFrame(raf); clearTimeout(segura); }
  };
}

/* ================================================================
   2 · Autocolantes
================================================================ */
function autocolantes(el) {
  const N = FOLHAS.length;
  const arte = (f) => {
    if (f.chuva) return `<div class="ac-550"><b>550</b><small>toca para chover</small><div class="ac-chuva"></div></div>`;
    if (f.rotulos) return leque('ac-leque');
    return f.autos.map(([n, w, r], k) =>
      `<span class="ac-pega" style="--w:${w}%;--r:${r}deg;--k:${k}"><img class="ac-auto" alt="" data-src="${AUTO(n)}" draggable="false"></span>`).join('');
  };
  el.innerHTML = `<div class="ac">
    <div class="ac-lista" tabindex="0" aria-label="Da semente à garrafa, ${N} autocolantes">${FOLHAS.map((f, i) => {
      const m = POR_ID[f.m];
      return `<article class="ac-folha ac-${f.cor}${f.autos?.length > 1 ? ' ac-dois' : ''}" data-i="${i}" aria-label="${i + 1} de ${N}: ${m.t}">
        <div class="ac-arte">${arte(f)}</div>
        <div class="ac-txt"><p class="ac-quando">${m.q}</p><h3>${m.t}</h3><p>${m.d}</p>${f.rotulos ? IR() : ''}</div></article>`;
    }).join('')}</div>
    <div class="hist-nav"><button type="button" class="redondo" data-ac="-1" aria-label="Anterior">${SETA(-1)}</button>
      <div class="ac-pontos" aria-hidden="true">${FOLHAS.map(() => '<i></i>').join('')}</div>
      <button type="button" class="redondo" data-ac="1" aria-label="Seguinte">${SETA(1)}</button></div>
  </div>`;
  const lista = $('.ac-lista', el), folhas = $$('.ac-folha', el), pontos = $$('.ac-pontos i', el);
  const ant = $('[data-ac="-1"]', el), seg = $('[data-ac="1"]', el);
  let atual = -1;
  const marcar = (i) => {
    if (i === atual) return;
    atual = i;
    pontos.forEach((p, k) => p.classList.toggle('feito', k === i));
    ant.disabled = i === 0; seg.disabled = i === N - 1;
    [i, i + 1].forEach((k) => folhas[k] && $$('img[data-src]', folhas[k]).forEach(carregar));
    folhas.forEach((f, k) => f.classList.toggle('cola', k === i));
    if (FOLHAS[i].chuva) chover(folhas[i], 10);
  };
  const ir = (i) => lista.scrollTo({ left: Math.max(0, Math.min(N - 1, i)) * lista.clientWidth, behavior: reduzido ? 'auto' : 'smooth' });
  ant.addEventListener('click', () => ir(atual - 1));
  seg.addEventListener('click', () => ir(atual + 1));
  lista.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); ir(atual + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); ir(atual - 1); }
  });
  let q = 0;
  lista.addEventListener('scroll', () => {
    clearTimeout(q);
    q = setTimeout(() => marcar(Math.round(lista.scrollLeft / Math.max(1, lista.clientWidth))), 70);
  }, { passive: true });

  // puxar um autocolante: segue o dedo e volta ao sítio com mola
  $$('.ac-pega', el).forEach((pg) => {
    let x0 = 0, y0 = 0, id = null;
    pg.addEventListener('pointerdown', (e) => {
      id = e.pointerId; x0 = e.clientX; y0 = e.clientY;
      pg.setPointerCapture(id); pg.classList.add('puxa'); vibra(5);
    });
    pg.addEventListener('pointermove', (e) => {
      if (e.pointerId !== id) return;
      const dx = e.clientX - x0, dy = e.clientY - y0;
      pg.style.setProperty('--dx', dx + 'px'); pg.style.setProperty('--dy', dy + 'px'); pg.style.setProperty('--dr', dx * .05 + 'deg');
    });
    const solta = () => { id = null; pg.classList.remove('puxa'); ['--dx', '--dy', '--dr'].forEach((v) => pg.style.removeProperty(v)); };
    pg.addEventListener('pointerup', solta); pg.addEventListener('pointercancel', solta);
  });

  // as 550: malaguetas a sério (recortadas da foto) a cair e a amontoar
  function chover(folha, n) {
    const ch = $('.ac-chuva', folha);
    if (!ch) return;
    const W = ch.clientWidth, H = ch.clientHeight;
    for (let k = 0; k < n; k++) {
      const im = new Image(); im.src = SOLTAS[(Math.random() * SOLTAS.length) | 0]; im.alt = ''; im.draggable = false;
      const s = rnd(38, 60), x = rnd(0, W - s), y = H - s * .7 - rnd(0, H * .42), r = rnd(-180, 180);
      im.style.cssText = `width:${s}px;left:${x}px;top:${y}px;--r:${r}deg;--atraso:${(k * rnd(40, 90)) | 0}ms;--de:${-(y + 120)}px`;
      ch.appendChild(im);
    }
    while (ch.children.length > 90) ch.firstChild.remove();
  }
  $('.ac-550', el).addEventListener('click', (e) => { chover(e.currentTarget.closest('.ac-folha'), 8); vibra(8); });

  requestAnimationFrame(() => marcar(0));
  return {
    retomar() { const f = folhas[atual]; if (f) { f.classList.remove('cola'); void f.offsetWidth; f.classList.add('cola'); } },
    parar() {},
    desmontar() {}
  };
}

/* ================================================================
   3 · Monte de fotos
================================================================ */
/* as versões: q = fotos 1:1; barra = a barra da página das garrafas (setas, título no meio, pontinhos);
   escrita = título escrito na borda da polaroide e a data num autocolante */
const PONTOS = (n) => `<div class="slider-pontos mf-pontos" aria-hidden="true">${'<i></i>'.repeat(n)}</div>`;
const BARRA = (o) => `<div class="slider mf-barra"><button class="slider-seta" type="button" data-mf="-1" aria-label="${o} anterior">${SETA(-1)}</button>
      <div class="mf-nome" aria-live="polite"><b></b><small></small></div>
      <button class="slider-seta" type="button" data-mf="1" aria-label="${o} seguinte">${SETA(1)}</button></div>`;
function monte(el, { q = false, barra = false, escrita = false } = {}) {
  const L = MOMENTOS, N = L.length;
  const cls = ['mf', q && 'mf-q', barra && 'mf-bar', escrita && 'mf-escrita'].filter(Boolean).join(' ');
  const legenda = (m) => (escrita ? `<span class="mf-data">${m.q}</span><figcaption>${m.t}</figcaption>` : `<figcaption>${m.leg}</figcaption>`);
  const nav = barra ? BARRA('Foto') + PONTOS(N)
    : escrita ? `<div class="mf-nav-p"><button class="slider-seta" type="button" data-mf="-1" aria-label="Foto anterior">${SETA(-1)}</button>
      ${PONTOS(N)}<button class="slider-seta" type="button" data-mf="1" aria-label="Foto seguinte">${SETA(1)}</button></div>`
    : `<div class="hist-nav"><button type="button" class="redondo" data-mf="-1" aria-label="Foto anterior">${SETA(-1)}</button>
      <span class="hist-conta"></span>
      <button type="button" class="redondo" data-mf="1" aria-label="Foto seguinte">${SETA(1)}</button></div>`;
  el.innerHTML = `<div class="${cls}">
    <div class="mf-mesa">
      <div class="mf-fim"><p>Já viste todas.</p>${IR()}<button type="button" class="botao botao-creme mf-outra">Baralhar outra vez</button></div>
      ${L.map((m, i) => `<figure class="mf-p" data-i="${i}" style="--r:${(rnd(-7, 7)).toFixed(1)}deg;--x:${rnd(-10, 10) | 0}px;--y:${rnd(-6, 6) | 0}px;z-index:${N - i}">
        <img alt="${m.t}" data-src="${FOTO(m.f)}" draggable="false" style="object-position:${m.foco};background-image:url(${MINI(m.f)});background-position:${m.foco}">
        ${legenda(m)}</figure>`).join('')}
    </div>
    <div class="mf-txt" aria-live="polite">${barra || escrita ? '' : '<p class="mf-quando"></p><h3></h3>'}<p class="mf-d"></p></div>
    ${nav}
  </div>`;
  const ps = $$('.mf-p', el), txt = $('.mf-txt', el), conta = $('.hist-conta', el), nome = $('.mf-nome', el), pontos = $$('.mf-pontos i', el);
  const ant = $('[data-mf="-1"]', el), seg = $('[data-mf="1"]', el), mf = $('.mf', el);
  let atual = 0;
  const entra = (x) => { if (!x) return; x.classList.remove('entra'); void x.offsetWidth; x.classList.add('entra'); };
  const arrumar = () => {
    ps.forEach((p, i) => {
      const k = i - atual;
      p.classList.toggle('topo', k === 0);
      if (k < 0) return;
      p.style.setProperty('--k', Math.min(k, 4));
      p.classList.toggle('fundo', k > 3);
      if (k < 3) carregar($('img', p));
    });
    const fim = atual >= N, m = fim ? FIM : L[atual];
    mf.classList.toggle('acabou', fim);
    if (!fim || barra || escrita) {
      $('.mf-d', txt).textContent = m.d;
      if (!barra && !escrita) { $('.mf-quando', txt).textContent = m.q; $('h3', txt).textContent = m.t; }
      entra(txt);
    }
    if (nome) { $('b', nome).textContent = m.t; $('small', nome).textContent = fim ? m.q : `${m.q} · ${atual + 1} de ${N}`; entra(nome); }
    if (conta) conta.textContent = fim ? `${N} / ${N}` : `${atual + 1} / ${N}`;
    pontos.forEach((p, i) => { p.classList.toggle('feito', i === Math.min(atual, N - 1)); p.classList.toggle('visto', i < atual); });
    ant.disabled = atual === 0; seg.disabled = fim;
  };
  const atirar = (dx = 1, dy = -.2) => {
    if (atual >= N) return;
    const p = ps[atual], d = Math.hypot(dx, dy) || 1;
    p.style.setProperty('--fx', (dx / d * 560).toFixed(0) + 'px');
    p.style.setProperty('--fy', (dy / d * 560).toFixed(0) + 'px');
    p.style.setProperty('--fr', (dx > 0 ? 1 : -1) * rnd(18, 40) + 'deg');
    p.classList.add('foi'); ['--dx', '--dy', '--dr'].forEach((v) => p.style.removeProperty(v));
    atual++; arrumar(); vibra(6);
  };
  const trazer = () => {
    if (atual === 0) return;
    atual--; ps[atual].classList.remove('foi'); arrumar();
  };
  ant.addEventListener('click', trazer);
  seg.addEventListener('click', () => atirar(rnd(.6, 1), rnd(-.5, .3)));
  $('.mf-outra', el).addEventListener('click', () => {
    ps.forEach((p, i) => { p.style.transitionDelay = `${(N - i) * 35}ms`; p.classList.remove('foi'); });
    setTimeout(() => ps.forEach((p) => (p.style.transitionDelay = '')), N * 35 + 500);
    atual = 0; arrumar();
  });
  // arrastar a de cima e largar com força para a atirar
  ps.forEach((p) => {
    let x0, y0, id = null, ult = [];
    p.addEventListener('pointerdown', (e) => {
      if (!p.classList.contains('topo')) return;
      id = e.pointerId; x0 = e.clientX; y0 = e.clientY; ult = [[x0, y0, e.timeStamp]];
      p.setPointerCapture(id); p.classList.add('agarra');
    });
    p.addEventListener('pointermove', (e) => {
      if (e.pointerId !== id) return;
      p.style.setProperty('--dx', e.clientX - x0 + 'px'); p.style.setProperty('--dy', e.clientY - y0 + 'px'); p.style.setProperty('--dr', (e.clientX - x0) * .06 + 'deg');
      ult.push([e.clientX, e.clientY, e.timeStamp]); if (ult.length > 5) ult.shift();
    });
    const larga = (e) => {
      if (e.pointerId !== id) return;
      id = null; p.classList.remove('agarra');
      const dx = e.clientX - x0, dy = e.clientY - y0, [a, b] = [ult[0], ult[ult.length - 1]];
      const dt = Math.max(1, b[2] - a[2]), vx = (b[0] - a[0]) / dt, vy = (b[1] - a[1]) / dt;
      if (Math.hypot(dx, dy) < 8) atirar(rnd(.6, 1), rnd(-.5, .3));            // um toque também a atira
      else if (Math.hypot(dx, dy) > 90 || Math.hypot(vx, vy) > .55) atirar(dx + vx * 200, dy + vy * 200);
      else ['--dx', '--dy', '--dr'].forEach((v) => p.style.removeProperty(v));
    };
    p.addEventListener('pointerup', larga); p.addEventListener('pointercancel', larga);
  });
  $('.mf-mesa', el).addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); atirar(); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); trazer(); }
  });
  $('.mf-mesa', el).tabIndex = 0;
  arrumar();
  return { retomar() {}, parar() {}, desmontar() {} };
}

/* ================================================================
   3e · Fotos lado a lado (escolhida a 20/12, 17:16): uma fila de fotos 3:4, sem legenda, com a anterior e a seguinte
   a espreitar. Por baixo, a barra feita como a da página das garrafas (as mesmas classes: .slider, .slider-faixa,
   .slide, .slider-pontos): setas redondas, o título a deslizar no meio, a data por baixo e os pontinhos.
   As fotos e os títulos andam juntos: desliza qualquer um dos dois, ou usa as setas.
================================================================ */
function lado(el) {
  // 23/12: a história nova em 7 ecrãs (HISTORIA). Cada ecrã: uma foto grande e, às vezes, fotos pequenas por cima
  // (tocar numa pequena troca-a com a grande), um papelinho colado no canto, ou as garrafas no lugar da foto.
  const L = HISTORIA, T = L.length;
  const junto = (t) => t.replace(/-/g, '-\u2060');   // não parte a linha a seguir ao hífen (t-shirts, frascos-mãe)
  const img = (x, cls = '') => `<img class="${cls}" alt="" data-src="${FOTO(x.f)}" draggable="false" style="object-position:${x.foco};background-image:url(${MINI(x.f)});background-position:${x.foco}">`;
  const postit = (m) => !m.postit ? '' : `<span class="mfl-postit${m.postit.f ? ' com-foto' : ''}" aria-hidden="true">${m.postit.f ? img(m.postit) : ''}<i>${m.postit.txt}</i></span>`;
  const extras = (m) => m.fotos.slice(1).map((x, k) => `<span class="mfl-x mfl-x${k + 1}" data-k="${k + 1}" role="button" aria-label="Ver esta foto em grande">${img(x)}</span>`).join('');
  el.innerHTML = `<div class="mfl">
    <div class="mfl-caixa"><div class="mfl-faixa" tabindex="0" role="group" aria-roledescription="carrossel" aria-label="Fotos da semente à garrafa">
      ${L.map((m, i) => `<figure class="mfl-p${m.leque ? ' mfl-sem-foto' : ''}" data-i="${i}" data-n="${m.fotos.length}" style="--r:${i % 2 ? 1.6 : -1.4}deg">
        ${m.leque ? `<div class="mfl-garrafas">${leque('mfl-leque')}</div>` : img(m.fotos[0], 'mfl-g')}${extras(m)}${postit(m)}</figure>`).join('')}
    </div></div>
    <div class="mf-txt" aria-live="polite"><p class="mf-d"></p>${IR()}</div>
    <div class="slider" role="group" aria-roledescription="carrossel" aria-label="Da semente à garrafa">
      <button class="slider-seta" type="button" data-mf="-1" aria-label="Foto anterior">${SETA(-1)}</button>
      <div class="slider-faixa mfl-nomes" tabindex="0">${L.map((m, i) =>
        `<div class="slide" aria-label="${i + 1} de ${T}: ${m.t}"><b>${m.t}</b><small>${m.q}</small></div>`).join('')}</div>
      <button class="slider-seta" type="button" data-mf="1" aria-label="Foto seguinte">${SETA(1)}</button>
    </div>
    <div class="slider-pontos" aria-hidden="true">${'<i></i>'.repeat(T)}</div>
  </div>`;
  const fotos = $('.mfl-faixa', el), nomes = $('.mfl-nomes', el), ps = $$('.mfl-p', el), txt = $('.mf-txt', el), pontos = $$('.slider-pontos i', el);
  const ant = $('[data-mf="-1"]', el), seg = $('[data-mf="1"]', el), ir1 = $('.hx-ir', txt);
  // 20/12 (20:14): o texto fica ao meio entre a foto e a barra de baixo. --folga = o vazio por baixo da foto, dentro da caixa
  // (a foto está ao centro da caixa); o CSS sobe o texto metade disso, sem mexer no resto da página
  const caixa = $('.mfl-caixa', el), mfl = $('.mfl', el), barra = $('.slider', el);
  // 23/12: os textos têm tamanhos muito diferentes (1 a 6 linhas); o bloco fica com a altura do maior, para a foto não saltar
  const medirTexto = () => {
    const d = $('.mf-d', txt), agora = d.textContent, vis = ir1.hidden;
    let h = 0;
    L.forEach((m) => { d.textContent = junto(m.d); ir1.hidden = !m.ir; h = Math.max(h, d.offsetHeight + (m.ir ? ir1.offsetHeight + 14 : 0)); });
    d.textContent = agora; ir1.hidden = vis;
    mfl.style.setProperty('--txt', `${Math.ceil(h)}px`);
    // os títulos da barra numa linha só: o que não cabe (ex. «Onde tudo começou» no iPhone SE) encolhe só o preciso
    $$('.mfl-nomes .slide b', el).forEach((b) => {
      b.style.fontSize = '';
      const cabe = b.parentElement.clientWidth - 4, mede = b.scrollWidth;
      if (mede > cabe) b.style.fontSize = `${Math.floor(parseFloat(getComputedStyle(b).fontSize) * cabe / mede * 10) / 10}px`;
    });
  };
  const medirFolga = () => {
    mfl.style.setProperty('--folga', `${Math.max(0, (caixa.clientHeight - ps[0].offsetHeight) / 2)}px`);
    mfl.style.setProperty('--barra', `${Math.max(0, ant.getBoundingClientRect().top - barra.getBoundingClientRect().top)}px`);   // do topo da barra ao das setas
  };
  let lt = 0;
  new ResizeObserver(() => { if (txt.clientWidth !== lt) { lt = txt.clientWidth; medirTexto(); } medirFolga(); }).observe(mfl);
  document.fonts?.ready.then(() => { medirTexto(); medirFolga(); });
  let atual = -1, alvo = null;
  const passo = () => (ps[1] ? ps[1].offsetLeft - ps[0].offsetLeft : fotos.clientWidth);
  const marcar = (i) => {
    if (i === atual) return;
    atual = i;
    ps.forEach((p, k) => { p.classList.toggle('ativo', k === i); if (Math.abs(k - i) < 3) $$('img', p).forEach(carregar); });
    $('.mf-d', txt).textContent = junto(L[i].d);
    ir1.hidden = !L[i].ir;
    txt.classList.remove('entra'); void txt.offsetWidth; txt.classList.add('entra');
    pontos.forEach((p, k) => p.classList.toggle('feito', k === i));
    ant.disabled = i === 0; seg.disabled = i === T - 1;
  };
  // tocar numa foto pequena: troca com a grande (foto, foco e miniatura)
  const trocar = (p, x) => {
    const g = $('.mfl-g', p), s = $('img', x);
    if (!g || !s) return;
    const a = ['src', 'style'].map((k) => g.getAttribute(k)), b = ['src', 'style'].map((k) => s.getAttribute(k));
    const da = g.dataset.src, db = s.dataset.src;
    g.dataset.src = db; s.dataset.src = da;
    ['src', 'style'].forEach((k, j) => { g.setAttribute(k, b[j] || ''); s.setAttribute(k, a[j] || ''); });
    carregar(g); carregar(s);
    [g, x].forEach((n) => { n.classList.remove('mfl-troca'); void n.offsetWidth; n.classList.add('mfl-troca'); });
    vibra(6);
  };
  const suave = () => (reduzido ? 'auto' : 'smooth');
  // leva as duas faixas a i; enquanto lá não chegam, a outra não é puxada para trás
  let ta = 0;
  const ir = (i, quem) => {
    i = Math.max(0, Math.min(T - 1, i));
    if (i === atual && !quem) return;
    alvo = i; clearTimeout(ta); ta = setTimeout(() => (alvo = null), 900);
    if (quem !== fotos) fotos.scrollTo({ left: i * passo(), behavior: suave() });
    if (quem !== nomes) nomes.scrollTo({ left: i * nomes.clientWidth, behavior: suave() });
    marcar(i);
  };
  ant.addEventListener('click', () => { ir(atual - 1); vibra(6); });
  seg.addEventListener('click', () => { ir(atual + 1); vibra(6); });
  [fotos, nomes].forEach((f) => f.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); ir(atual + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); ir(atual - 1); }
  }));
  fotos.addEventListener('pointerdown', () => { alvo = null; }, { passive: true });   // quem desliza manda
  // tocar na foto do lado leva a ela; na foto ativa, tocar numa pequena troca-a com a grande
  fotos.addEventListener('click', (e) => {
    const p = e.target.closest('.mfl-p'); if (!p || e.target.closest('button')) return;
    if (+p.dataset.i !== atual) return ir(+p.dataset.i);
    const x = e.target.closest('.mfl-x'); if (x) trocar(p, x);
  });
  fotos.addEventListener('keydown', (e) => {
    const x = e.target.closest?.('.mfl-x');
    if (x && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); trocar(x.closest('.mfl-p'), x); }
  });
  // a deslizar as fotos: o título segue logo; a deslizar os títulos (como na página das garrafas): as fotos seguem quando param
  let raf = 0, tn = 0;
  fotos.addEventListener('scroll', () => {
    if (raf) return;
    raf = requestAnimationFrame(() => {
      raf = 0;
      const i = Math.round(fotos.scrollLeft / Math.max(1, passo()));
      if (alvo !== null) { if (i === alvo) alvo = null; return; }
      if (i !== atual) { marcar(i); nomes.scrollTo({ left: i * nomes.clientWidth, behavior: suave() }); }
    });
  }, { passive: true });
  nomes.addEventListener('scroll', () => {
    clearTimeout(tn);
    tn = setTimeout(() => {
      const i = Math.round(nomes.scrollLeft / Math.max(1, nomes.clientWidth));
      if (alvo === null && i !== atual) { vibra(6); ir(i, nomes); }
    }, 90);
  }, { passive: true });
  medirTexto(); medirFolga();
  marcar(0);
  return { retomar() {}, parar() {}, desmontar() { cancelAnimationFrame(raf); clearTimeout(tn); clearTimeout(ta); } };
}

/* ================================================================
   4 · Em números
================================================================ */
function numeros(el) {
  const N = NUMEROS.length;
  el.innerHTML = `<div class="nu" tabindex="0" aria-label="A história em ${N} números">${NUMEROS.map((x, i) =>
    `<section class="nu-s nu-${i % 2 ? 'b' : 'a'}${x.f ? '' : ' nu-ult'}" data-i="${i}" aria-label="${x.n} ${x.l}">
      ${x.f ? `<div class="nu-foto"><img alt="" data-src="${FOTO(x.f)}" style="object-position:${x.foco}" draggable="false"></div>` : leque('nu-leque')}
      <div class="nu-txt"><b class="nu-n" data-n="${x.n}">${x.n}</b><p class="nu-l">${x.l}</p><p class="nu-d">${x.d}</p>${x.f ? '' : IR()}</div>
    </section>`).join('')}</div>
    <div class="nu-pontos" aria-hidden="true">${NUMEROS.map(() => '<i></i>').join('')}</div>
    <p class="nu-dica" aria-hidden="true"><b>desliza para cima</b></p>`;
  const nu = $('.nu', el), ss = $$('.nu-s', el), pontos = $$('.nu-pontos i', el), dica = $('.nu-dica', el);
  let atual = -1;
  const contar = (b) => {
    const alvo = +b.dataset.n;
    b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop');
    if (reduzido || alvo < 10) { b.textContent = alvo; return; }
    const t0 = performance.now(), dur = 1100;
    const passo = (t) => {
      const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      b.textContent = Math.round(alvo * e);
      if (k < 1) requestAnimationFrame(passo);
    };
    requestAnimationFrame(passo);
  };
  const marcar = (i) => {
    if (i === atual) return;
    atual = i;
    pontos.forEach((p, k) => p.classList.toggle('feito', k === i));
    [i, i + 1].forEach((k) => ss[k] && carregar($('img', ss[k])));
    ss.forEach((s, k) => s.classList.toggle('ativo', k === i));
    contar($('.nu-n', ss[i]));
    if (i > 0) dica.classList.add('foi');
  };
  let q = 0;
  nu.addEventListener('scroll', () => {
    clearTimeout(q);
    q = setTimeout(() => marcar(Math.round(nu.scrollTop / Math.max(1, nu.clientHeight))), 60);
  }, { passive: true });
  nu.addEventListener('keydown', (e) => {
    const d = e.key === 'ArrowDown' || e.key === 'PageDown' ? 1 : e.key === 'ArrowUp' || e.key === 'PageUp' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    nu.scrollTo({ top: Math.max(0, Math.min(N - 1, atual + d)) * nu.clientHeight, behavior: reduzido ? 'auto' : 'smooth' });
  });
  return {
    retomar() { if (atual < 0) requestAnimationFrame(() => marcar(0)); else contar($('.nu-n', ss[atual])); },
    parar() {},
    desmontar() {}
  };
}

/* ================================================================
   Montagem e troca de maneira
================================================================ */
export function montarHistoria(caixa, pagina, { aoMudar } = {}) {
  let n = 0, atual = null, visivel = false;
  const usar = (k) => {
    k = Math.max(1, Math.min(MODOS.length, k));
    if (k === n) return;
    atual?.desmontar();
    n = k;
    const M = MODOS[k - 1];
    caixa.dataset.modo = k;
    pagina.classList.toggle('hx-cheia', M.cheia);
    pagina.dataset.modo = k;
    atual = M.montar(caixa);
    if (visivel) atual.retomar();
    aoMudar?.(k);
  };
  return {
    usar,
    get modo() { return n; },
    retomar() { visivel = true; atual?.retomar(); },
    parar() { visivel = false; atual?.parar(); }
  };
}
