/* Blocos de conteúdo partilhados: o que se sabe de cada garrafa, a história e a caixa «Choraste? Conta.» */
import { $, $$, garrafaSVG, forcaHTML, picaTexto, duraCurto, maiuscula, useSVG, cabecaSVG, chiliSVG, vibra, faiscas, abrirFolha, reduzido } from './comum.js';
import { MOLHOS } from './dados.js';
import { PREFERIDAS } from './carinhas.js';
import { HISTORIA, cenaSVG, VALIDADE, VALIDADE_NOTA } from './conteudo.js';

/* ---------------- uma garrafa ---------------- */
export function cabecaFicha(m) {
  return `<header class="ficha-cabeca">${garrafaSVG(m, 'ficha-garrafa')}
    <div><p class="ficha-tipo">${m.tipo}</p><h2 class="ficha-nome" id="ficha-nome">${m.nome}</h2>
    <div class="ficha-meta">${forcaHTML(m.forca)}<span>${picaTexto(m.forca)}</span></div>
    <div class="ficha-pilulas"><span class="pilula">${m.ml} ml</span><span class="pilula pilula-forte">dura ${duraCurto(m)}</span></div></div></header>`;
}
export function blocoSabor(m) {
  return `<p class="sabor">${m.sabor}</p>
    <dl class="factos"><div><dt>Dura</dt><dd>${duraCurto(m)}</dd></div><div><dt>Guarda</dt><dd>${m.guarda}</dd></div></dl>
    <p class="cuidado">${useSVG('cb-aviso', '0 0 32 32')}<span>${m.cuidado}</span></p>`;
}
export function blocoUsa(m) {
  const gotas = m.usa.gotas
    ? `<div class="dose-gotas">${Array.from({ length: m.usa.gotas }, (_, i) => useSVG('cb-gota', '0 0 24 32', i < 2 ? '' : 'gota-v', `style="color:${m.liquido}"`)).join('')}</div>`
    : '';
  return `<div class="dose"><span class="dose-num">${m.usa.quanto}</span><span class="dose-txt">${m.usa.onde}</span></div>${gotas}
    <p class="dose-extra">${maiuscula(m.usa.extra)}.</p>`;
}
/* 23/12 (pedido dele): «Quantidade» como primeira secção de «Como se usa», escrita como as comidas (título a negrito + texto),
   com as gotinhas pequenas por baixo do título */
export function blocoQuantidade(m) {
  const gotas = m.usa.gotas
    ? `<span class="qt-gotas" aria-hidden="true">${Array.from({ length: m.usa.gotas }, (_, i) => useSVG('cb-gota', '0 0 24 32', i < 2 ? '' : 'gota-v', `style="color:${m.liquido}"`)).join('')}</span>`
    : '';
  return `<ul class="comidas quantidade"><li><b>${m.usa.titulo || `${m.usa.quanto} ${m.usa.onde}`}</b>${gotas}<span>${m.usa.texto || `${maiuscula(m.usa.extra)}.`}</span></li></ul>`;
}
export function blocoComidas(m) {
  return `<ul class="comidas">${m.comidas.map(([n, d]) => `<li><b>${n}</b><span>${d}</span></li>`).join('')}</ul>`;
}
export function blocoLeva(m) {
  return `<ul class="leva">${m.leva.map((l) => `<li>${l}</li>`).join('')}</ul>`;
}
export function blocoDura(m) {
  const [dura, ...resto] = m.dura.replace(/\.$/, '').split('. ');
  const [onde, ...como] = m.guarda.replace(/\.$/, '').split(', ');
  // 23/12 (11:36, pedido dele): a mesma estrutura de «Como se usa» (secções com risco, título a negrito e texto por baixo).
  // A data NÃO está no autocolante de trás (só tem o QR).
  return `<h3 class="folha-sub folha-sub-1">Até quando?</h3><ul class="comidas"><li><b>${dura}</b>${resto.length ? `<span>${resto.join('. ')}.</span>` : ''}</li></ul>
    <h3 class="folha-sub">Onde guardar?</h3><ul class="comidas"><li><b>${onde}</b>${como.length ? `<span>${maiuscula(como.join(', '))}.</span>` : ''}</li></ul>`;
}
// 23/12 (11:36, pedido dele): «O que leva» com as letras de «Como se usa»; ficam as malaguetas como marcas da lista
export function blocoSaborLeva(m) {
  const [sabor, ...mais] = m.sabor.split('. ');
  return `<h3 class="folha-sub folha-sub-1">Sabor</h3><ul class="comidas"><li><b>${sabor}${mais.length ? '.' : ''}</b>${mais.length ? `<span>${mais.join('. ')}</span>` : ''}</li>${m.porque ? `<li><b>${m.porque[0]}</b><span>${m.porque[1]}</span></li>` : ''}</ul>
    <h3 class="folha-sub">Ingredientes</h3>${blocoLeva(m)}`;
}

/* A ficha com separadores que se passam para o lado (sem scroll para baixo) */
const SEPARADORES = [['Sabor', blocoSabor], ['Como usar', blocoUsa], ['Comidas', blocoComidas], ['Leva', blocoLeva]];
export function fichaSeparadores(m) {
  return `<div class="ficha">${cabecaFicha(m)}
    <div class="separadores" role="tablist" aria-label="Sobre o ${m.nome}">${SEPARADORES.map(([n], i) =>
      `<button type="button" role="tab" id="sep-${i}" aria-controls="pain-${i}" aria-selected="${i === 0}">${n}</button>`).join('')}<i class="separador-risco"></i></div>
    <div class="paineis" id="paineis">${SEPARADORES.map(([n, f], i) =>
      `<section class="painel" role="tabpanel" id="pain-${i}" aria-labelledby="sep-${i}">${f(m)}</section>`).join('')}</div></div>`;
}
export function ligarSeparadores(raiz) {
  const tabs = $$('[role="tab"]', raiz), lista = $('#paineis', raiz), risco = $('.separador-risco', raiz);
  let atual = 0;
  const marcar = (i) => {
    atual = i;
    tabs.forEach((t, k) => { t.setAttribute('aria-selected', k === i); t.tabIndex = k === i ? 0 : -1; });
    const t = tabs[i];
    risco.style.transform = `translateX(${t.offsetLeft}px)`;
    risco.style.width = `${t.offsetWidth}px`;
  };
  tabs.forEach((t, i) => t.addEventListener('click', () => {
    lista.scrollTo({ left: i * lista.clientWidth, behavior: reduzido ? 'auto' : 'smooth' });
    marcar(i); vibra(6);
  }));
  raiz.querySelector('.separadores').addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const i = (atual + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length;
    tabs[i].click(); tabs[i].focus();
  });
  let p = 0;
  lista.addEventListener('scroll', () => {
    if (p) return;
    p = requestAnimationFrame(() => { p = 0; const i = Math.round(lista.scrollLeft / lista.clientWidth); if (i !== atual) marcar(i); });
  }, { passive: true });
  requestAnimationFrame(() => marcar(0));
}

/* ---------------- a história, em cartões que se passam para o lado ---------------- */
export function historiaHTML(id) {
  return `<div class="hist" id="${id}">
    <div class="hist-barras" aria-hidden="true">${HISTORIA.map(() => '<i></i>').join('')}</div>
    <div class="hist-lista" tabindex="0" aria-label="Da semente à garrafa, ${HISTORIA.length} passos">${HISTORIA.map((h, i) =>
      `<article class="cap" aria-label="${i + 1} de ${HISTORIA.length}"><div class="polaroide" style="--r:${i % 2 ? 1.6 : -1.8}deg">${cenaSVG(i)}<span>a foto entra aqui</span></div>
        <p class="quando">${h.q}</p><h3>${h.t}</h3><p>${h.d}</p></article>`).join('')}</div>
    <div class="hist-nav"><button type="button" class="redondo" data-hist="-1" aria-label="Passo anterior">${'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4 7 12l8 8" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'}</button>
      <span class="hist-conta" aria-live="polite">1 / ${HISTORIA.length}</span>
      <button type="button" class="redondo" data-hist="1" aria-label="Passo seguinte">${'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4l8 8-8 8" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'}</button></div>
  </div>`;
}
export function ligarHistoria(raiz) {
  const lista = $('.hist-lista', raiz), barras = $$('.hist-barras i', raiz), conta = $('.hist-conta', raiz);
  const ant = $('[data-hist="-1"]', raiz), seg = $('[data-hist="1"]', raiz);
  let atual = -1;
  const marcar = (i) => {
    if (i === atual) return;
    atual = i;
    barras.forEach((b, k) => b.classList.toggle('feita', k <= i));
    conta.textContent = `${i + 1} / ${HISTORIA.length}`;
    ant.disabled = i === 0; seg.disabled = i === HISTORIA.length - 1;
  };
  const ir = (i) => lista.scrollTo({ left: Math.max(0, Math.min(HISTORIA.length - 1, i)) * lista.clientWidth, behavior: reduzido ? 'auto' : 'smooth' });
  ant.addEventListener('click', () => ir(atual - 1));
  seg.addEventListener('click', () => ir(atual + 1));
  lista.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); ir(atual + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); ir(atual - 1); }
  });
  let p = 0;
  lista.addEventListener('scroll', () => {
    if (p) return;
    p = requestAnimationFrame(() => { p = 0; marcar(Math.round(lista.scrollLeft / Math.max(1, lista.clientWidth))); });
  }, { passive: true });
  marcar(0);
}

/* ---------------- a validade ---------------- */
export function validadeHTML() {
  return `<div class="validade"><p class="validade-titulo">Até quando?</p>
    <dl>${VALIDADE.map((v) => `<div><dt>${v.o} <small>${v.s}</small></dt><dd>${v.d}</dd></div>`).join('')}</dl>
    <p class="validade-nota">${VALIDADE_NOTA}</p></div>`;
}

/* ---------------- «Choraste? Conta.» ----------------
   1 escolhe a garrafa (uma ou mais) · 2 quanto choraste com cada uma · 3 mensagem e nome (obrigatório).
   As caras vêm das 56 preferidas (carinhas.js). */
export const CHORO = [
  // 20/12 (19:42): quatro, escolhidos por ele (saíram «Um bocadinho», «Quase» e «Chorei»)
  { c: PREFERIDAS[0], n: 'Nada', d: 'nem senti' },
  { c: PREFERIDAS[29], n: 'Aqueceu', d: 'suei um pouco' },
  { c: PREFERIDAS[5], n: 'Lacrimejei', d: 'uma lágrima ou duas' },
  { c: PREFERIDAS[8], n: 'Deitei fogo', d: 'KO' }
];
/* 23/12 (pedido dele): na aguardente e no rum, o «Choraste?» pergunta primeiro a fase da receita.
   Dá para ver na garrafa: na 1.ª fase só boiam uma ou duas malaguetas; na 2.ª há várias, inteiras e às metades. */
export const COM_FASE = new Set(['bagaco', 'rum']);
export const FASES = [
  { n: 'Primeira fase', d: 'Se só tiver uma ou duas malaguetas a flutuar no piri-⁠piri.' },
  { n: 'Segunda fase', d: 'Se tiver várias malaguetas e metades de malaguetas no piri-⁠piri.' }
];
const piri = (x, y, r, e, metade) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${e})"><path d="M0 0c4-9 14-14 24-13 3 0 4 3 1 4-9 3-15 9-19 17-2 4-7 2-6-8z" fill="#d6372b" stroke="#221f1f" stroke-width="1.8" stroke-linejoin="round"/>${metade
  ? '<path d="M4-2.5c4-4.5 10-7.5 16-8" stroke="#ffd7a1" stroke-width="2.2" fill="none" stroke-linecap="round"/>'
  : '<path d="M23-13c2-3 5-4 8-3" stroke="#3fb33f" stroke-width="2.6" fill="none" stroke-linecap="round"/>'}</g>`;
let faseN = 0;
export function faseSVG(k) {
  const id = `fase-liq-${++faseN}`;
  const pecas = k === 0
    ? [piri(24, 90, -16, 1.2), piri(48, 99, 14, 1.1)]
    : [piri(22, 86, -14, 1.05), piri(50, 82, 22, .95), piri(26, 124, 30, .8, true), piri(54, 132, -28, 1), piri(30, 166, 6, .85, true), piri(58, 172, -42, .75, true)];
  return `<svg class="fase-g" viewBox="0 0 100 200" aria-hidden="true"><defs><clipPath id="${id}"><path d="M35.5 47H64.5V51C64.5 57 83 59.5 83 70.5V180Q83 189 74 189H26Q17 189 17 180V70.5C17 59.5 35.5 57 35.5 51Z"/></clipPath></defs>
    <rect x="31" y="12" width="38" height="31" rx="4" fill="#f8f4ea"/>
    <g clip-path="url(#${id})"><rect x="0" y="63" width="100" height="140" fill="#f0a63a" opacity=".9"/>${pecas.join('')}</g>
    <path d="M33 44H67V50C67 55 86 58 86 70V180Q86 192 74 192H26Q14 192 14 180V70C14 58 33 55 33 50Z" fill="none" stroke="#f8f4ea" stroke-width="4" stroke-linejoin="round"/></svg>`;
}
const VISTO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5 10 17l9-10" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const PASSO = (n, t, ajuda = '') => `<h3 class="conta-q"><span class="conta-n" aria-hidden="true">${n}</span>${t}</h3>${ajuda ? `<p class="conta-ajuda">${ajuda}</p>` : ''}`;
export function contaHTML(id) {
  return `<form class="conta" id="${id}" novalidate>
    <fieldset class="conta-passo">
      <legend class="sr">Que garrafa provaste?</legend>
      ${PASSO(1, 'Que garrafa provaste?', 'Podes escolher mais do que uma.')}
      <div class="conta-garrafas">${MOLHOS.map((m) =>
        `<button type="button" class="cg${m.ml === 50 ? ' g50' : ''}" data-molho="${m.id}" aria-pressed="false"><span class="cg-visto">${VISTO}</span>
          <span class="cg-g">${garrafaSVG(m)}</span><small>${m.ml} ml</small><b>${m.nome}</b></button>`).join('')}</div>
    </fieldset>
    <div class="conta-passo conta-choros" hidden>
      ${PASSO(2, 'E quanto choraste?')}
      ${MOLHOS.map((m) => `<fieldset class="cl${m.ml === 50 ? ' g50' : ''}" data-linha="${m.id}" hidden>
        <legend class="cl-cab"><span class="cl-g">${garrafaSVG(m)}</span><b>${m.nome}</b><em class="cl-nivel">toca numa cara</em></legend>
        <div class="caras">${CHORO.map((x, i) =>
          `<button type="button" aria-pressed="false" data-choro="${i}" aria-label="${m.nome}: ${x.n}" title="${x.n}">${cabecaSVG(x.c)}</button>`).join('')}</div>
      </fieldset>`).join('')}
    </div>
    <div class="conta-passo">
      ${PASSO('✎', 'Conta-nos')}
      <label class="campo"><span class="campo-rotulo">Com que comida? Como foi?</span>
        <textarea name="mensagem" rows="3" maxlength="2000" placeholder="Pus no caldo verde e ainda estou a chorar…"></textarea></label>
      <label class="campo"><span class="campo-rotulo">O teu nome <i>obrigatório</i></span>
        <input name="nome" required aria-required="true" autocomplete="given-name" maxlength="80" placeholder="Como te chamas?"></label>
      <div class="conta-fim"><p class="conta-estado" role="status"></p><button class="botao botao-vermelho" type="submit">Enviar</button></div>
    </div>
  </form>`;
}
export function ligarConta(form, aoEnviar) {
  const choros = $('.conta-choros', form), estado = $('.conta-estado', form);
  const escolhidas = () => $$('.cg[aria-pressed="true"]', form).map((b) => b.dataset.molho);
  const nivel = (id) => { const f = $(`[data-linha="${id}"] [data-choro][aria-pressed="true"]`, form); return f ? +f.dataset.choro : null; };
  const avisar = (t, el) => {
    estado.textContent = t;
    estado.classList.remove('pula'); void estado.offsetWidth; estado.classList.add('pula');
    el?.focus({ preventScroll: true });
    el?.scrollIntoView?.({ block: 'center', behavior: reduzido ? 'auto' : 'smooth' });
  };
  const mostrarLinhas = () => {
    const ids = escolhidas();
    $$('[data-linha]', form).forEach((l) => {
      const v = ids.includes(l.dataset.linha);
      if (v && l.hidden) { l.hidden = false; l.classList.remove('entra'); void l.offsetWidth; l.classList.add('entra'); }
      else if (!v) l.hidden = true;
    });
    choros.hidden = !ids.length;
  };
  form.addEventListener('click', (e) => {
    const g = e.target.closest('.cg');
    if (g) {
      g.setAttribute('aria-pressed', String(g.getAttribute('aria-pressed') !== 'true'));
      mostrarLinhas(); vibra(6); estado.textContent = '';
      return;
    }
    const f = e.target.closest('[data-choro]');
    if (f) {
      const linha = f.closest('[data-linha]');
      $$('[data-choro]', linha).forEach((b) => b.setAttribute('aria-pressed', String(b === f)));
      const n = $('.cl-nivel', linha);
      n.textContent = CHORO[+f.dataset.choro].n; n.classList.add('tem');
      n.classList.remove('pula'); void n.offsetWidth; n.classList.add('pula');
      vibra(10); estado.textContent = '';
    }
  });
  form.nome.addEventListener('input', () => form.nome.removeAttribute('aria-invalid'));
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const ids = escolhidas(), msg = form.mensagem.value.trim(), nome = form.nome.value.trim();
    const falta = ids.find((id) => nivel(id) == null);
    if (falta) {
      const m = MOLHOS.find((x) => x.id === falta);
      return avisar(`Quanto choraste com ${m.id === 'bagaco' ? 'a' : 'o'} ${m.nome}?`, $(`[data-linha="${falta}"] [data-choro]`, form));
    }
    if (!ids.length && !msg) return avisar('Escolhe uma garrafa ou escreve qualquer coisa.', $('.cg', form));
    if (!nome) { form.nome.setAttribute('aria-invalid', 'true'); return avisar('Falta o teu nome.', form.nome); }
    estado.textContent = '';
    const b = $('button[type="submit"]', form).getBoundingClientRect();
    faiscas(b.left + b.width / 2, b.top, 12);
    aoEnviar({ nome, msg, provas: ids.map((id) => ({ molho: MOLHOS.find((x) => x.id === id), choro: nivel(id) })) });
    form.reset();
    $$('[aria-pressed="true"]', form).forEach((x) => x.setAttribute('aria-pressed', 'false'));
    $$('.cl-nivel', form).forEach((n) => { n.textContent = 'toca numa cara'; n.classList.remove('tem'); });
    mostrarLinhas();
  });
}
export function abrirRecebido({ nome, provas = [] }, nota = 'Protótipo: a mensagem não foi enviada a ninguém.') {
  const lista = provas.length ? `<ul class="recebido-lista">${provas.map((p) =>
    `<li>${cabecaSVG(CHORO[p.choro].c, true, 'rl-cara')}<span><b>${p.molho.nome}${p.fase ? ` · ${p.fase}.ª fase` : ''}</b>${CHORO[p.choro].n}</span></li>`).join('')}</ul>` : '';
  // 23/12 (11:48, pedido dele): em cima, o recorte da foto dele e da Colette (era a carinha); «Obrigado, nome!» em vez de «Recebido»;
  // sai «Obrigado, e as melhoras.»; o provérbio fica no fim
  abrirFolha(`<div class="recebido"><img class="recebido-foto" src="img/hist/recorte-colette.webp" alt="" width="320" height="320" draggable="false">
    <h2>${nome ? `Obrigado, ${nome.replace(/[<>&"']/g, '')}!` : 'Obrigado!'}</h2>
    ${lista}
    ${nota ? `<p class="nota">${nota}</p>` : ''}
    <p class="dito">Pimenta no cu dos outros é refresco.</p></div>`, { rotulo: 'Obrigado pela mensagem', classe: 'folha-pequena' });
}

/* ---------------- regras (janela pequena) ---------------- */
export function abrirRegra(r) {
  abrirFolha(`<div class="regra-folha"><span class="regra-icone">${chiliSVG(0)}</span><h2>${r.t}</h2><p>${r.d}</p></div>`,
    { rotulo: r.t, classe: 'folha-pequena' });
}
