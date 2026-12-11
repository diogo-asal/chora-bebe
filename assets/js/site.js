/* Chora Bebé · interações do site */
import { cara, cabeca, chama, chamaD, chamaT, letras, malagueta, COR } from './arte.js';
import { MOLHOS, molho, COMIDAS, NIVEIS, CALOR_MAX, CARA_LEITE, CARAS_INICIO, CARAS_CHORO } from './dados.js';

/* Chave da Web3Forms para a caixa de mensagens (não é secreta). Vazia = caixa fechada. */
const CHAVE_MENSAGENS = '';
/* Endereço do site (o do QR), para partilhar */
const SITE = 'https://diogo-asal.github.io/chora-bebe/';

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

/* palavras compridas (SOBREVIVÊNCIA) não podem sair do ecrã */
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
   Aparecer ao fazer scroll + contadores
------------------------------------------------------------------ */
function aparecer() {
  const io = new IntersectionObserver((es) => {
    es.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const irmaos = [...el.parentElement.children].filter((x) => x.hasAttribute('data-revela'));
      el.style.transitionDelay = `${Math.min(irmaos.indexOf(el), 6) * 70}ms`;
      el.classList.add('visto');
      el.querySelectorAll('[data-conta]').forEach(contar);
      io.unobserve(el);
    });
  }, { threshold: .12, rootMargin: '0px 0px -6% 0px' });
  $$('[data-revela]').forEach((el) => io.observe(el));
  const io2 = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target._mexe?.(); io2.unobserve(e.target); }
  }), { threshold: .6 });
  $$('.secao h2[data-titulo]').forEach((el) => io2.observe(el));
}
function contar(el) {
  const alvo = +el.dataset.conta, t0 = performance.now(), dur = alvo > 10 ? 1400 : 700;
  if (reduzido) { el.textContent = alvo; return; }
  const passo = (t) => {
    const k = clamp((t - t0) / dur, 0, 1), e = 1 - Math.pow(1 - k, 3);
    el.textContent = Math.round(alvo * e);
    if (k < 1) requestAnimationFrame(passo);
  };
  requestAnimationFrame(passo);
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
   Início: o bebé grande na chama
------------------------------------------------------------------ */
function inicio() {
  const svg = $('#hero-svg');
  const cx = 178, cy = 150;
  const brilho = (esc, cor) => `<g transform="translate(${cx} ${cy}) scale(${esc}) translate(${-cx} ${-cy})"><g transform="${chamaT()}"><path d="${chamaD()}" fill="${cor}"/></g></g>`;
  svg.innerHTML =
    `<g class="lume lume-1">${brilho(1.065, COR.orange)}</g>` +
    `<g class="lume lume-2">${brilho(1.032, COR.chiliR)}</g>` +
    `<g class="chama-preta">${chama()}</g>` +
    `<g class="letras-g">${letras()}</g>` +
    `<g class="cabeca-g" id="hero-cabeca">${cabeca()}<g id="hero-cara"></g></g>`;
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
   Molhos: escolher a garrafa e ver a ficha
------------------------------------------------------------------ */
const nomeComida = (n) => COMIDAS.find((c) => c.nome.toLowerCase() === n.toLowerCase());
function fichaHTML(m) {
  const gotas = m.usa.gotas
    ? `<div class="dose-gotas">${Array.from({ length: m.usa.gotas }, (_, i) => useSVG('cb-gota', '0 0 24 32', i < 2 ? '' : 'gota-v', `style="color:${m.liquido}"`)).join('')}</div>`
    : '';
  return `<article class="ficha" id="${m.id}" role="tabpanel" aria-label="${m.nome}" tabindex="-1">
    <div class="ficha-cabeca">${garrafaSVG(m)}
      <div><h3>${m.nome}</h3><p class="ficha-tipo">${m.tipo}</p>${forcaHTML(m.forca, 'forca-grande')}<p class="ficha-ml"><span>${m.ml} ml</span>${m.forca === 3 ? 'pica muito' : m.forca === 2 ? 'pica bem' : 'pica pouco'}</p></div>
    </div>
    <p class="ficha-sabor">${m.sabor}</p>
    <div class="ficha-bloco"><h4>Como se usa</h4>
      <div class="dose"><span class="dose-num">${m.usa.quanto}</span><span class="dose-txt">${m.usa.onde}</span></div>${gotas}
      <p class="dose-txt" style="margin:8px 0 0">${m.usa.extra[0].toUpperCase() + m.usa.extra.slice(1)}.</p></div>
    <div class="ficha-bloco"><h4>Vai bem com</h4><div class="chips">${m.comidas.map((c) => nomeComida(c)
      ? `<button class="chip" data-comida="${c}">${c}</button>` : `<span class="chip">${c}</span>`).join('')}</div></div>
    <div class="ficha-bloco"><h4>Leva</h4><ul class="leva">${m.leva.map((x, i) => `<li>${chiliSVG(i % 2)}<span>${x}</span></li>`).join('')}</ul></div>
    <div class="ficha-bloco ficha-duas"><div><h4>Guarda</h4><p>${m.guarda}</p></div><div><h4>Dura</h4><p>${m.dura}</p></div></div>
    <p class="cuidado">${useSVG('cb-aviso', '0 0 32 32')}<span>${m.cuidado}</span></p>
    <div class="ficha-acoes"><button class="botao botao-cheio" data-provar="${m.id}">Pôr à prova</button></div>
  </article>`;
}
let escolherMolho = () => {};
function molhos() {
  const tabs = $('#escolher'), fichas = $('#fichas'), pontos = $('#fichas-pontos');
  tabs.innerHTML = MOLHOS.map((m) => `<button role="tab" id="tab-${m.id}" aria-controls="${m.id}" aria-selected="false" data-id="${m.id}">${garrafaSVG(m)}<span class="escolher-nome">${m.nome}</span>${forcaHTML(m.forca)}</button>`).join('');
  fichas.innerHTML = MOLHOS.map(fichaHTML).join('');
  pontos.innerHTML = MOLHOS.map(() => '<i></i>').join('');
  let atual = null;
  const marcar = (id) => {
    if (id === atual) return;
    atual = id;
    $$('[role="tab"]', tabs).forEach((b) => b.setAttribute('aria-selected', b.dataset.id === id));
    $$('i', pontos).forEach((p, k) => p.classList.toggle('on', MOLHOS[k].id === id));
    const f = $(`#${id} .garrafa-g`);
    if (f && !reduzido) f.animate([{ transform: 'rotate(0)' }, { transform: 'rotate(-12deg)' }, { transform: 'rotate(7deg)' }, { transform: 'rotate(0)' }], { duration: 700, easing: 'ease-in-out' });
  };
  escolherMolho = (id, { rolar = true, foco = false } = {}) => {
    const f = $(`#${id}`);
    if (!f) return;
    marcar(id);
    fichas.scrollTo({ left: f.offsetLeft - parseFloat(getComputedStyle(fichas).paddingLeft), behavior: reduzido ? 'auto' : 'smooth' });
    history.replaceState(null, '', `#${id}`);
    if (rolar) $('#molhos').scrollIntoView({ behavior: reduzido ? 'auto' : 'smooth' });
    if (foco) f.focus({ preventScroll: true });
  };
  tabs.addEventListener('click', (e) => {
    const b = e.target.closest('[role="tab"]');
    if (!b) return;
    vibra(8);
    escolherMolho(b.dataset.id, { rolar: false });
    const f = $(`#${b.dataset.id}`);
    const r = f.getBoundingClientRect();
    if (r.top > innerHeight * .55 || r.top < 0) scrollBy({ top: r.top - 90, behavior: reduzido ? 'auto' : 'smooth' });
  });
  tabs.addEventListener('keydown', (e) => {
    if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
    const k = MOLHOS.findIndex((m) => m.id === atual), n = (k + (e.key === 'ArrowRight' ? 1 : MOLHOS.length - 1)) % MOLHOS.length;
    escolherMolho(MOLHOS[n].id, { rolar: false });
    $(`#tab-${MOLHOS[n].id}`).focus();
  });
  let rafF = 0;
  fichas.addEventListener('scroll', () => {
    cancelAnimationFrame(rafF);
    rafF = requestAnimationFrame(() => {
      const meio = fichas.scrollLeft + fichas.clientWidth / 2;
      let melhor = null, dist = 1e9;
      $$('.ficha', fichas).forEach((f) => { const d = Math.abs(f.offsetLeft + f.offsetWidth / 2 - meio); if (d < dist) { dist = d; melhor = f.id; } });
      if (melhor && melhor !== atual) { marcar(melhor); history.replaceState(null, '', `#${melhor}`); }
    });
  }, { passive: true });
  fichas.addEventListener('click', (e) => {
    const c = e.target.closest('[data-comida]');
    if (c) { escolherComida(c.dataset.comida, true); return; }
    const p = e.target.closest('[data-provar]');
    if (p) { escolherJogo(p.dataset.provar); $('#aguentas').scrollIntoView({ behavior: reduzido ? 'auto' : 'smooth' }); }
  });
  marcar(MOLHOS[0].id);
  const h = decodeURIComponent(location.hash.slice(1));
  if (molho(h)) setTimeout(() => escolherMolho(h, { rolar: true, foco: true }), 60);
}

/* ------------------------------------------------------------------
   Quanto aguentas?
------------------------------------------------------------------ */
let escolherJogo = () => {};
function jogo() {
  const sec = $('#aguentas'), palco = $('#jogo-palco'), bebe = $('#jogo-bebe'), garrafa = $('#jogo-garrafa');
  const frase = $('#jogo-frase'), conta = $('#jogo-conta'), bGota = $('#jogo-gota'), bLeite = $('#jogo-leite'), bPart = $('#jogo-partilhar');
  const ficha = $('#jogo-molhos');
  // fogo no fundo do palco
  const fogoCores = [COR.orange, COR.chiliR, COR.yellow, COR.chiliR, COR.orange, COR.red, COR.yellow];
  $('.jogo-fogo').innerHTML = fogoCores.map((c) => useSVG('cb-chama-forma', '21 -66 315 406', '', `style="color:${c}"`)).join('');
  bebe.innerHTML = `<g class="cabeca-g">${cabeca({ tufo: COR.green })}<g id="jogo-cara"></g></g><circle id="jogo-boca" cx="176" cy="122" r=".5" fill="none"/>`;
  ficha.innerHTML = MOLHOS.map((m) => `<button role="radio" aria-checked="false" data-id="${m.id}"><span>${m.nome}</span>${forcaHTML(m.forca)}</button>`).join('');

  const S = { m: molho('bagaco'), calor: 0, gotas: 0, nivel: -1, ultima: 0, leite: false, depoisKO: 0, piada: false };
  const de = (n) => `${n} ${n === 1 ? S.m.unidade[0] : S.m.unidade[1]}`;
  const quente = [0x2a, 0x14, 0x14], ferve = [0x9c, 0x1c, 0x14];
  const pintarCalor = () => {
    const k = clamp(S.calor / CALOR_MAX, 0, 1);
    const c = quente.map((a, i) => Math.round(a + (ferve[i] - a) * k));
    const rgb = `rgb(${c.join(',')})`;
    sec.style.backgroundColor = rgb;
    sec.style.setProperty('--quente-atual', rgb);
    sec.style.setProperty('--calor', k.toFixed(3));
    palco.style.setProperty('--calor', k.toFixed(3));
  };
  const porFrase = (t) => { frase.textContent = t; frase.classList.remove('novo'); void frase.offsetWidth; frase.classList.add('novo'); };
  const porCara = (c) => { $('#jogo-cara').innerHTML = cara(c, { color: true }); };
  const atualizar = (forcar = false) => {
    let n = 0;
    NIVEIS.forEach((l, k) => { if (S.calor >= l.min) n = k; });
    if (n !== S.nivel || forcar) {
      const subiu = n > S.nivel;
      S.nivel = n;
      porCara(NIVEIS[n].cara);
      porFrase(NIVEIS[n].texto);
      if (subiu && n >= 3 && !reduzido) { palco.classList.remove('treme', 'treme-forte'); void palco.offsetWidth; palco.classList.add(n >= 5 ? 'treme-forte' : 'treme'); }
      if (subiu && n >= 4) vibra(n >= 6 ? [60, 40, 90] : 40);
    }
    conta.textContent = S.gotas ? `${de(S.gotas)} de ${S.m.nome.toLowerCase()}` : `0 ${S.m.unidade[1]}`;
    bLeite.hidden = S.calor <= 0;
    bPart.hidden = S.nivel < 4;
    pintarCalor();
  };
  palco.addEventListener('animationend', () => palco.classList.remove('treme', 'treme-forte'));
  const pintarGarrafa = () => { garrafa.innerHTML = garrafaSVG(S.m).replace(/^<svg[^>]*>|<\/svg>$/g, ''); garrafa.setAttribute('viewBox', S.m.ml === 50 ? '0 0 100 200' : '0 0 100 244'); };
  escolherJogo = (id) => {
    S.m = molho(id) || S.m;
    $$('button', ficha).forEach((b) => b.setAttribute('aria-checked', b.dataset.id === S.m.id));
    bGota.textContent = S.m.unidade[0] === 'gota' ? 'Mais uma gota' : 'Mais um fio';
    pintarGarrafa();
    S.piada = false;
    atualizar(true);
  };
  ficha.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { vibra(8); escolherJogo(b.dataset.id); } });

  const KO = ['Ainda?!', 'O bebé já não responde.', 'Isto já é maldade.', 'Chamem a avó.', 'Leite. Agora.'];
  const pingar = () => {
    if (S.leite) return;
    vibra(10);
    garrafa.classList.add('aperta');
    setTimeout(() => garrafa.classList.remove('aperta'), 140);
    const pr = palco.getBoundingClientRect(), b = garrafa.querySelector('.bico').getBoundingClientRect(), m = $('#jogo-boca').getBoundingClientRect();
    const x0 = b.left - pr.left, y0 = b.top - pr.top, x1 = m.left - pr.left, y1 = m.top - pr.top;
    const g = document.createElement('div');
    g.className = 'gota';
    g.style.cssText = `--gx:${x0}px;--gy:${y0}px;--gd:${(y1 - y0).toFixed(0)}px;color:${S.m.liquido}`;
    g.innerHTML = useSVG('cb-gota', '0 0 24 32', '', 'width="16" height="22"');
    if (!reduzido) g.animate([{ translate: '0 0' }, { translate: `${(x1 - x0).toFixed(0)}px 0` }], { duration: 420, easing: 'linear', fill: 'forwards' });
    $('#jogo-gotas').appendChild(g);
    setTimeout(() => {
      g.remove();
      for (let k = 0; k < 5; k++) {
        const s = document.createElement('i');
        s.className = 'salpico';
        const a = rnd(Math.PI * 1.05, Math.PI * 1.95), d = rnd(16, 34);
        s.style.cssText = `left:${x1 - 4}px;top:${y1 - 4}px;--cor:${S.m.liquido};--sx:${(Math.cos(a) * d).toFixed(0)}px;--sy:${(Math.sin(a) * d).toFixed(0)}px`;
        $('#jogo-gotas').appendChild(s);
        setTimeout(() => s.remove(), 480);
      }
      bebe.classList.remove('engole'); void bebe.getBoundingClientRect(); bebe.classList.add('engole');
      const antes = S.nivel;
      S.calor = Math.min(CALOR_MAX + 3, S.calor + S.m.calor);
      S.gotas++;
      S.ultima = performance.now();
      atualizar();
      if (S.nivel === NIVEIS.length - 1 && antes === S.nivel) porFrase(KO[S.depoisKO++ % KO.length]);
      else if (S.m.id === 'azeite-leve' && S.gotas >= 7 && S.nivel <= 3 && !S.piada) { S.piada = true; porFrase('O leve é para bebés. Experimenta o bagaço.'); }
    }, reduzido ? 0 : 420);
  };
  bebe.addEventListener('animationend', () => bebe.classList.remove('engole'));
  bGota.addEventListener('click', (e) => { e.stopPropagation(); pingar(); });
  palco.addEventListener('click', pingar);
  bLeite.addEventListener('click', () => {
    if (S.leite) return;
    S.leite = true;
    vibra(20);
    porCara(CARA_LEITE);
    porFrase('Salvo pelo leite.');
    const ini = S.calor, t0 = performance.now(), dur = reduzido ? 1 : 1300;
    const desce = (t) => {
      const k = clamp((t - t0) / dur, 0, 1);
      S.calor = ini * (1 - k);
      pintarCalor();
      if (k < 1) requestAnimationFrame(desce);
      else setTimeout(() => { S.leite = false; S.calor = 0; S.gotas = 0; S.depoisKO = 0; S.piada = false; S.nivel = -1; atualizar(true); }, 900);
    };
    requestAnimationFrame(desce);
  });
  bPart.addEventListener('click', async () => {
    const texto = `Aguentei ${de(S.gotas)} de Chora Bebé ${S.m.nome.toLowerCase()}. E tu, aguentas quantas?`;
    const url = SITE + '#aguentas';
    if (navigator.share) {
      try { await navigator.share({ title: 'Chora Bebé', text: texto, url }); return; }
      catch (e) { if (e.name === 'AbortError') return; /* sem partilha aqui: copia */ }
    }
    try {
      await navigator.clipboard.writeText(`${texto} ${url}`);
      porFrase('Copiado! Agora manda a alguém.');
    } catch (e) { porFrase('Manda a alguém: diogo-asal.github.io/chora-bebe'); }
  });
  // arrefece devagar quando paras de dar gotas
  let vivo = false;
  new IntersectionObserver((es) => { vivo = es[0].isIntersecting; }).observe(sec);
  setInterval(() => {
    if (!vivo || S.leite || S.calor <= 0) return;
    if (performance.now() - S.ultima < 2600) return;
    S.calor = Math.max(0, S.calor - 1);
    if (S.calor === 0) { S.gotas = 0; S.depoisKO = 0; }
    atualizar();
  }, 900);
  escolherJogo('bagaco');
}

/* ------------------------------------------------------------------
   Vai bem com quê?
------------------------------------------------------------------ */
let escolherComida = () => {};
function comida() {
  const caixa = $('#pratos'), resp = $('#prato-resposta'), roleta = $('#roleta');
  caixa.innerHTML = COMIDAS.map((c, i) => `<button class="prato" aria-pressed="false" style="--r:${(((i * 47) % 7) - 3) * .8}deg">${c.nome}</button>`).join('');
  const bots = $$('.prato', caixa);
  const mostrar = (c) => {
    bots.forEach((b) => b.setAttribute('aria-pressed', b.textContent === c.nome));
    resp.innerHTML = `<h3>${c.nome}?</h3><p>${c.dica}</p><div class="resposta-molhos">${c.molhos.map((id) => {
      const m = molho(id);
      return `<a class="resposta-molho" href="#${m.id}" data-ir="${m.id}">${garrafaSVG(m)}<span>${m.nome}<small>${m.ml} ml · força ${m.forca}</small></span></a>`;
    }).join('')}</div>`;
  };
  escolherComida = (nome, rolar = false) => {
    const c = COMIDAS.find((x) => x.nome === nome);
    if (!c) return;
    mostrar(c);
    if (rolar) $('#comida').scrollIntoView({ behavior: reduzido ? 'auto' : 'smooth' });
  };
  caixa.addEventListener('click', (e) => { const b = e.target.closest('.prato'); if (b) { vibra(8); escolherComida(b.textContent); } });
  resp.addEventListener('click', (e) => {
    const a = e.target.closest('[data-ir]');
    if (!a) return;
    e.preventDefault();
    escolherMolho(a.dataset.ir, { rolar: true });
  });
  roleta.addEventListener('click', () => {
    if (roleta.disabled) return;
    roleta.disabled = true;
    const fim = Math.floor(Math.random() * COMIDAS.length);
    const voltas = reduzido ? 1 : COMIDAS.length + 6 + ((fim - COMIDAS.length - 6) % COMIDAS.length + COMIDAS.length) % COMIDAS.length;
    let k = 0, i = 0;
    bots.forEach((b) => b.setAttribute('aria-pressed', 'false'));
    const passo = () => {
      bots.forEach((b) => b.classList.remove('roda'));
      i = (fim - voltas + k + COMIDAS.length * 10) % COMIDAS.length;
      bots[i].classList.add('roda');
      vibra(4);
      k++;
      if (k <= voltas) setTimeout(passo, 50 + Math.pow(k / voltas, 3) * 320);
      else { bots[i].classList.remove('roda'); mostrar(COMIDAS[fim]); roleta.disabled = false; roleta.textContent = 'Roda outra vez'; vibra(30); }
    };
    passo();
  });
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
  molhos();
  jogo();
  comida();
  linha();
  mensagens();
  aparecer();
  caberTitulos();
  document.fonts?.ready.then(caberTitulos);
  let t = 0;
  addEventListener('resize', () => { clearTimeout(t); t = setTimeout(caberTitulos, 150); });
}
arrancar();
