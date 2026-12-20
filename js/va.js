/* Versão A · Um ecrã só.
   Padrão: os sítios entram de lado (e voltam), as coisas sobem de baixo numa janela. Nunca há scroll. */
import { logoAnimado } from './logo-animado.js';
import { $, $$, ICONE, BOLINHAS_TOSCAS, garrafaSVG, picaTexto, useSVG, faiscas, vibra, empurrar, voltar, limparPilha, abrirFolha, reduzido } from './comum.js';
import { criarGarrafa } from './garrafa3d.js';
import { MOLHOS } from './dados.js';
import { REGRAS } from './conteudo.js';
import { blocoUsa, blocoComidas, blocoLeva, blocoDura, abrirRecebido } from './blocos.js';
import { montarConta } from './conta-passos.js';
import { montarHistoria, MODOS } from './historias.js';

const PORTAS = [
  ['garrafas', 'as quatro garrafas', 'Qual é a tua?'],
  ['historia', 'a história', 'Da semente à garrafa'],
  ['conta', 'conta-nos', 'Choraste?']
];

const SETA = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d < 0 ? 'M15 4 7 12l8 8' : 'M9 4l8 8-8 8'}" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const garrafasHTML = () => `<div class="va-g3" id="va-g3"></div>
  <div class="slider" role="group" aria-roledescription="carrossel" aria-label="As quatro garrafas">
    <button class="slider-seta" type="button" data-passo="-1" aria-label="Garrafa anterior">${SETA(-1)}</button>
    <div class="slider-faixa" id="va-faixa" tabindex="0" aria-live="polite">${MOLHOS.map((m, i) =>
      `<div class="slide" data-m="${m.id}" aria-label="${i + 1} de ${MOLHOS.length}: ${m.nome}"><b>${m.nome}</b><small>${m.ml} ml · ${picaTexto(m.forca)}</small></div>`).join('')}</div>
    <button class="slider-seta" type="button" data-passo="1" aria-label="Garrafa seguinte">${SETA(1)}</button>
  </div>
  <div class="slider-pontos" aria-hidden="true">${MOLHOS.map(() => '<i></i>').join('')}</div>`;

/* «Choraste? Conta.» vai para o email de quem fez os molhos.
   Com a chave do Web3Forms (grátis, em web3forms.com) envia sem sair do site.
   Sem chave mas com EMAIL, abre o email de quem escreve com a mensagem já escrita.
   Sem nenhum dos dois, no site a sério a caixa fica fechada («abre muito em breve») e não finge que enviou;
   no protótipo (que tem o painel #lado) deixa ver o fim, sem enviar nada. */
const CHAVE_MENSAGENS = '5da16551-f64d-4868-9b21-e7b023990cd3';
const EMAIL = '';
const CAIXA_FECHADA = !CHAVE_MENSAGENS && !EMAIL && !document.getElementById('lado');
const CAIXA_NOTA = 'A caixa de mensagens abre muito em breve.';

const PAGINAS = {
  garrafas: { classe: 'pag-creme pag-garrafa', kicker: 'as quatro garrafas', titulo: 'Qual é a tua?', corpo: garrafasHTML },
  historia: { classe: 'pag-rosa pag-hist', kicker: 'a história', titulo: 'Da semente à garrafa', corpo: () => '<div class="hx" id="va-hist"></div>' },
  conta: {
    classe: 'pag-escura escuro', kicker: 'conta-nos', titulo: 'Conta-nos, choraste?',
    corpo: () => `<p class="va-lead">Diz que garrafa provaste, quanto choraste e conta como foi.${CAIXA_FECHADA ? ' ' + CAIXA_NOTA : ''}</p><div id="va-conta-forma"></div>`
  }
};

let R = null, G = null, H = null, LOGO = null, atual = 0, dirForcada = 0, aberta = null;
const aoMudarModo = new Set();

/* ---------------- a tua garrafa: 3D, perguntas à volta e slider para trocar ---------------- */
const cab = (m, titulo) => `<header class="mini-cab">${garrafaSVG(m)}<div><p class="kicker">${m.nome}</p><h2>${titulo}</h2></div></header>`;
const tipo = (m) => (m.id.startsWith('azeite') ? 'azeite' : 'aguardente');
const regrasDe = (m) => REGRAS.filter((r) => r.p === 'todas' || r.p === tipo(m));
const aviso = (html) => `<p class="cuidado">${useSVG('cb-aviso', '0 0 32 32')}<span>${html}</span></p>`;
const DUVIDA = REGRAS.find((r) => r.p === 'validade');
const FOLHAS = {
  dura: (m) => [cab(m, 'Até quando dura?') + blocoDura(m) + aviso(`<b>${DUVIDA.t}</b> ${DUVIDA.d}`), 'Até quando dura?'],
  usa: (m) => [cab(m, 'Como se usa') + blocoUsa(m)
    + '<h3 class="folha-sub">Vai bem com</h3>' + blocoComidas(m)
    + `<h3 class="folha-sub">Cuidados</h3><ul class="regras-lista">${regrasDe(m).map((r) => `<li><b>${r.t}</b><span>${r.d}</span></li>`).join('')}</ul>`
    + '<button type="button" class="botao botao-vermelho folha-ir" data-ir="conta">Já provaste? Conta.</button>', 'Como se usa'],
  leva: (m) => [cab(m, 'O que leva') + `<p class="sabor">${m.sabor}</p>` + blocoLeva(m), 'O que leva']
};
function ligarGarrafas() {
  const faixa = $('#va-faixa', R), pontos = $$('.slider-pontos i', R);
  G = criarGarrafa($('#va-g3', R), {
    m: MOLHOS[0],
    aoPino: (id) => { const [html, rotulo] = FOLHAS[id](MOLHOS[atual]); abrirFolha(html, { rotulo }); }
  });
  const marcar = (i) => {
    const dir = dirForcada || Math.sign(i - atual) || 1, muda = i !== atual;
    dirForcada = 0;
    atual = i;
    pontos.forEach((p, k) => p.classList.toggle('feito', k === i));
    if (muda) { G.mudar(MOLHOS[i], dir); $$('[data-pino]', R).forEach((b) => b.classList.remove('visto')); }
  };
  // carrossel sem fim: da última volta à primeira (e ao contrário), sempre no sentido da seta
  const ir = (i, passo) => {
    const n = MOLHOS.length, j = ((i % n) + n) % n, salta = j !== i;
    if (salta) dirForcada = passo;
    faixa.scrollTo({ left: j * faixa.clientWidth, behavior: reduzido || salta ? 'auto' : 'smooth' });
  };
  $$('[data-passo]', R).forEach((b) => b.addEventListener('click', () => { const d = Number(b.dataset.passo); ir(atual + d, d); vibra(6); }));
  faixa.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); ir(atual + 1, 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); ir(atual - 1, -1); }
  });
  let t = 0;
  faixa.addEventListener('scroll', () => {
    clearTimeout(t);
    t = setTimeout(() => { const i = Math.round(faixa.scrollLeft / Math.max(1, faixa.clientWidth)); if (i !== atual) marcar(i); }, 90);
  }, { passive: true });
  marcar(0);
}


export function montar(raiz) {
  R = raiz;
  raiz.dataset.inicio = 'e';   // início «só letras» (escolhido a 20/12)
  raiz.innerHTML = `
  <div class="va-casa" id="va-casa">
    <div class="va-topo"><p class="selo">Piri-piri feito em casa · Natal 2026</p></div>
    <div class="va-logo-caixa">
      <button class="va-logo" id="va-logo" type="button" aria-label="Toca no bebé para lhe mudar a cara"><svg id="va-svg" aria-hidden="true"></svg></button>
      <span class="toca va-toca" id="va-toca" aria-hidden="true"><b>toca-me</b></span>
    </div>
    <h1 class="sr">Chora Bebé, piri-piri feito em casa</h1>
    <nav class="va-portas" aria-label="Sítios">${PORTAS.map(([id, k, t], i) =>
      `<button class="porta porta-${i + 1}" type="button" data-porta="${id}" style="--rb:${[-1.2, 1, .8, -1][i]}deg"><small>${k}</small><b>${t}</b><span class="porta-seta" aria-hidden="true">${BOLINHAS_TOSCAS[i % BOLINHAS_TOSCAS.length]}</span>${id === 'historia' ? '<span class="novo" aria-hidden="true">fotos!</span>' : ''}</button>`).join('')}</nav>
    <p class="va-dito">Pimenta no cu dos outros é refresco.</p>
  </div>
  ${Object.entries(PAGINAS).map(([id, p]) => `<section class="va-pag ${p.classe}" id="va-${id}" aria-labelledby="va-${id}-titulo" hidden>
    <header class="va-barra"><h2 class="va-titulo" id="va-${id}-titulo">${p.titulo}</h2>
      <button class="redondo va-fechar" type="button" data-voltar aria-label="Fechar e voltar ao início">${ICONE.x}</button></header>
    <div class="va-corpo">${p.corpo()}</div></section>`).join('')}`;

  // logótipo animado (a escolha final da página do logótipo); o toque mostra uma das 56 carinhas por cima
  LOGO = logoAnimado($('#va-svg', raiz));
  LOGO.noite($('#va-casa', raiz));   // 20/12 (18:34, escolha dele): no fim do logótipo o ecrã todo fica preto
  $('#va-logo', raiz).addEventListener('click', (e) => {
    LOGO.tocar();
    $('#va-toca', raiz).classList.add('foi');
    const r = e.currentTarget.getBoundingClientRect();
    faiscas(e.clientX || r.left + r.width / 2, e.clientY || r.top + r.height / 2, 9);
  });
  $$('[data-porta]', raiz).forEach((b) => b.addEventListener('click', () => abrirPagina(b.dataset.porta)));
  $$('[data-voltar]', raiz).forEach((b) => b.addEventListener('click', voltar));
  ligarGarrafas();
  // ligações entre páginas: botões com data-ir, na história e nas janelas da garrafa
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-ir]'); if (b) { vibra(6); irPara(b.dataset.ir); } });
  H = montarHistoria($('#va-hist', raiz), $('#va-historia', raiz), {
    aoMudar: (k) => {
      $$('[data-modo]', raiz).forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.modo === k)));
      aoMudarModo.forEach((f) => f(k));
    }
  });
  // 20/12 (17:16): a história é só a 3e, «fotos lado a lado» (as outras maneiras ficam no artefacto de opções)
  H.usar(MODOS.findIndex((m) => m.rot === '3e') + 1);
  montarConta($('#va-conta-forma', raiz), enviarRecado, CAIXA_FECHADA && CAIXA_NOTA);
  $$('.va-pag', raiz).forEach(puxarDaBorda);
}

/* fecha o que estiver aberto (janela e página) e abre outra página */
function irPara(id) {
  const vinha = aberta;
  limparPilha(() => setTimeout(() => abrirPagina(id), vinha ? (reduzido ? 30 : 380) : 0));
}

const CHORO_N = ['Nada', 'Um bocadinho', 'Quase', 'Chorei', 'Deitei fogo'];
const recadoTexto = ({ nome, msg, provas }) =>
  [`De: ${nome || '(sem nome)'}`, ...provas.map((p) => `${p.molho.nome}: ${CHORO_N[p.choro]}`), '', msg || '(sem mensagem)'].join('\n');
// devolve '' quando a mensagem seguiu (e abre a janela «Recebido!»), ou o texto do erro para mostrar no formulário
async function enviarRecado(r) {
  const assunto = `Chora Bebé: mensagem de ${r.nome || 'alguém'}`;
  if (CHAVE_MENSAGENS) {
    try {
      const resp = await fetch('https://api.web3forms.com/submit', {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: CHAVE_MENSAGENS, subject: assunto, from_name: 'Site Chora Bebé',
          name: r.nome || '(sem nome)', message: recadoTexto(r), botcheck: r.bot ? true : ''
        })
      });
      const j = await resp.json().catch(() => ({}));
      if (!resp.ok || j.success === false) throw new Error(j.message || resp.status);
      abrirRecebido(r, '');
      return '';
    } catch (e) { if (!EMAIL) return 'Não deu para enviar agora. Tenta outra vez daqui a pouco.'; }
  }
  if (EMAIL) {
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(assunto)}&body=${encodeURIComponent(recadoTexto(r))}`;
    abrirRecebido(r, 'Abrimos o teu email com a mensagem já escrita. Só falta carregar em enviar.');
    return '';
  }
  abrirRecebido(r);
  return '';
}

function abrirPagina(id) {
  const p = $('#va-' + id, R), casa = $('#va-casa', R);
  p.hidden = false;
  void p.offsetWidth;
  p.classList.add('dentro');
  casa.classList.add('atras');
  casa.inert = true;
  setTimeout(() => $('[data-voltar]', p).focus({ preventScroll: true }), reduzido ? 0 : 60);
  if (id === 'garrafas') G.mostrar();
  if (id === 'historia') H.retomar();
  aberta = id;
  // o início fica tapado: o logótipo pára (poupa a bateria e não pesa ao 3D)
  setTimeout(() => { if (aberta) LOGO.parar(); }, reduzido ? 0 : 420);
  empurrar(() => fecharPagina(p));
}
function fecharPagina(p) {
  const casa = $('#va-casa', R);
  p.classList.remove('dentro');
  casa.classList.remove('atras');
  if (p.id === 'va-historia') H.parar();
  aberta = null;
  LOGO.retomar();
  casa.inert = false;
  setTimeout(() => { if (!p.classList.contains('dentro')) { p.hidden = true; if (p.id === 'va-garrafas') G.esconder(); } }, reduzido ? 0 : 420);
}

/* puxar da borda esquerda para voltar, como numa app */
function puxarDaBorda(p) {
  let x0 = null, dx = 0, w = 1;
  p.addEventListener('pointerdown', (e) => {
    const r = p.getBoundingClientRect();
    if (e.pointerType === 'mouse' || e.clientX - r.left > 26) return;
    x0 = e.clientX; dx = 0; w = r.width;
    p.setPointerCapture(e.pointerId);
    p.style.transition = 'none';
  });
  p.addEventListener('pointermove', (e) => {
    if (x0 == null) return;
    dx = Math.max(0, e.clientX - x0);
    p.style.transform = `translateX(${dx}px)`;
  });
  const solta = () => {
    if (x0 == null) return;
    x0 = null;
    p.style.transition = ''; p.style.transform = '';
    if (dx > w * .28) voltar();
  };
  p.addEventListener('pointerup', solta);
  p.addEventListener('pointercancel', solta);
}

export function mostrar() {
  // o 3D começa a acender em segundo plano, para já estar pronto quando se abrir «Qual é a tua?»
  if (!G || mostrar.agendado) return;
  mostrar.agendado = true;
  const vai = () => G.preparar();
  setTimeout(() => (window.requestIdleCallback ? requestIdleCallback(vai, { timeout: 2500 }) : vai()), 900);
}
export function esconder() {}

/* abrir a história (aqui já não se escolhe a maneira: é sempre a 3e) */
export function verHistoria(k) {
  H.usar(k);
  if (aberta === 'historia') return;
  if (aberta) { voltar(); setTimeout(() => abrirPagina('historia'), reduzido ? 30 : 460); }
  else abrirPagina('historia');
}
export const quandoMudarModo = (f) => aoMudarModo.add(f);
export const modoAtual = () => H?.modo || 1;
