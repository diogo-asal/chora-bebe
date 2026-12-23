/* «Choraste?»: uma pergunta de cada vez (escolhida a 20/12/2026, a «d» do artefacto de opções).
   garrafa → quanto choraste → provaste mais alguma? → nome (se quiseres) e mensagem.
   Entrega { nome, msg, bot, provas: [{ molho, choro }] } a quem envia (enviarRecado em va.js), que devolve '' ou o erro.
   O nome não é obrigatório e vem antes da mensagem (20/12, 16:50). */
import { $, $$, cabecaSVG, vibra, faiscas, reduzido } from './comum.js';
import { MOLHOS } from './dados.js';
import { COM_FASE, FASES, faseSVG, CHORO } from './blocos.js';

const POR_ID = Object.fromEntries(MOLHOS.map((m) => [m.id, m]));
// as garrafas de 100 ml primeiro, depois as garrafinhas de 50 ml (20/12, 17:16)
const GARRAFAS = [...MOLHOS].sort((a, b) => b.ml - a.ml);
const ART = (m) => (m.id === 'bagaco' ? 'a' : 'o');
const mensagemHTML = () => `<div class="conta-passo">
    <label class="campo"><span class="campo-rotulo">O teu nome <i>se quiseres</i></span>
      <input name="nome" autocomplete="given-name" maxlength="80" placeholder="Como te chamas?"></label>
    <label class="campo"><span class="campo-rotulo">Com que comida? Como foi?</span>
      <textarea name="mensagem" rows="3" maxlength="2000" placeholder="Pus no caldo verde e ainda estou a chorar…"></textarea></label>
    <input type="checkbox" name="botcheck" class="conta-isco" tabindex="-1" autocomplete="off" aria-hidden="true">
    <div class="conta-fim"><p class="conta-estado" role="status"></p><button class="botao botao-vermelho" type="submit">Enviar</button></div>
  </div>`;
const pulsa = (el) => { el.classList.remove('pula'); void el.offsetWidth; el.classList.add('pula'); };
function avisador(form) {
  const estado = $('.conta-estado', form);
  return (t, el) => {
    estado.textContent = t; pulsa(estado);
    el?.focus({ preventScroll: true });
    el?.scrollIntoView?.({ block: 'center', behavior: reduzido ? 'auto' : 'smooth' });
  };
}
// fim comum: valida, entrega e espera pela resposta. aoEnviar devolve '' quando correu bem, ou o texto do erro;
// só se limpa o que foi escrito quando a mensagem foi mesmo enviada (se falhar, fica tudo para tentar outra vez).
// botcheck é um isco escondido: quem o marca é um robô, e a Web3Forms deita a mensagem fora.
async function entregar(form, provas, aoEnviar, avisar, fases = new Map()) {
  const msg = form.mensagem.value.trim(), nome = form.nome.value.trim();
  if (!provas.length && !msg) return avisar('Escolhe uma garrafa ou escreve qualquer coisa.'), false;
  const estado = $('.conta-estado', form), bt = $('button[type="submit"]', form);
  estado.textContent = 'A enviar…'; bt.disabled = true;
  const erro = await aoEnviar({ nome, msg, bot: form.botcheck.checked, provas: provas.map(([id, choro]) => ({ molho: POR_ID[id], choro, ...(fases.has(id) && { fase: fases.get(id) }) })) });
  bt.disabled = false;
  if (erro) { avisar(erro, bt); return false; }
  estado.textContent = '';
  const r = bt.getBoundingClientRect();
  faiscas(r.left + r.width / 2, r.top, 12);
  form.reset();
  return true;
}
const escolherCara = (grupo, f) => {
  $$('[data-choro]', grupo).forEach((b) => b.setAttribute('aria-pressed', String(b === f)));
  vibra(10);
  return +f.dataset.choro;
};

/* ---------------- d · uma pergunta de cada vez ---------------- */
/* fechada: texto a mostrar quando ainda não há para onde enviar (o botão fica desligado, como no site antigo) */
export function montarConta(caixa, aoEnviar, fechada = '') {
  const nomeBotao = (m) => `<button type="button" class="cd-nome${m.ml === 50 ? ' g50' : ''}" data-molho="${m.id}"><b>${m.nome}</b><small>${m.ml} ml</small></button>`;
  caixa.innerHTML = `<div class="cd">
    <ul class="cd-feitas" aria-label="Já disseste"></ul>
    <section class="cd-passo" data-p="garrafa"><h3 class="cd-q">Que garrafa provaste?</h3>
      <div class="cd-nomes">${GARRAFAS.map(nomeBotao).join('')}</div>
      <button type="button" class="cd-salta">Ainda não provei, só quero dizer olá</button></section>
    <section class="cd-passo" data-p="fase" hidden><h3 class="cd-q">Qual era a fase da receita?</h3>
      <div class="cd-caras cd-fases">${FASES.map((x, i) => `<button type="button" data-fase="${i + 1}" aria-pressed="false">${faseSVG(i)}<b>${x.n}</b><small>${x.d}</small></button>`).join('')}</div>
      <button type="button" class="cd-salta" data-ir-p="garrafa">← era outra garrafa</button></section>
    <section class="cd-passo" data-p="choro" hidden><h3 class="cd-q">Quanto choraste com <span class="cd-qual"></span>?</h3>
      <div class="cd-caras">${CHORO.map((x, i) => `<button type="button" data-choro="${i}" aria-pressed="false">${cabecaSVG(x.c)}<b>${x.n}</b><small>${x.d}</small></button>`).join('')}</div>
      <button type="button" class="cd-salta" data-ir-p="garrafa">← era outra garrafa</button></section>
    <section class="cd-passo" data-p="mais" hidden><h3 class="cd-q">Provaste mais alguma?</h3>
      <div class="cd-nomes cd-restantes"></div>
      <button type="button" class="botao botao-vermelho cd-nao">Não, era só esta</button></section>
    <form class="cd-passo conta" data-p="msg" novalidate hidden><h3 class="cd-q">Conta-nos como foi</h3>
      ${mensagemHTML()}
      <button type="button" class="cd-salta" data-volta data-ir-p="mais">← juntar outra garrafa</button></form>
  </div>`;
  const cd = $('.cd', caixa), form = $('form', cd), feitas = $('.cd-feitas', cd), avisar = avisador(form);
  const provas = new Map(), fases = new Map();   // fases: só aguardente e rum (23/12)
  let atual = null;
  const ir = (p) => {
    $$('.cd-passo', cd).forEach((s) => {
      const v = s.dataset.p === p;
      if (v && s.hidden) { s.hidden = false; s.classList.remove('entra'); void s.offsetWidth; s.classList.add('entra'); }
      else if (!v) s.hidden = true;
    });
    if (p === 'mais') {
      const resto = GARRAFAS.filter((m) => !provas.has(m.id));
      if (!resto.length) return ir('msg');
      $('.cd-restantes', cd).innerHTML = resto.map(nomeBotao).join('');
      $('.cd-nao', cd).textContent = provas.size > 1 ? 'Não, eram só estas' : 'Não, era só esta';   // 20/12 (20:10): plural com duas ou mais
    }
    const volta = $('.cd-salta[data-volta]', cd);
    volta.hidden = provas.size >= MOLHOS.length;
    volta.dataset.irP = provas.size ? 'mais' : 'garrafa';
    volta.textContent = provas.size ? '← juntar outra garrafa' : '← escolher uma garrafa';
  };
  const desenharFeitas = () => {
    feitas.innerHTML = [...provas].map(([id, c]) => `<li><span class="cd-mini">${cabecaSVG(CHORO[c].c)}</span><b>${POR_ID[id].nome}</b>${fases.has(id) ? ` <i>${fases.get(id)}.ª fase</i>` : ''} ${CHORO[c].n}
      <button type="button" class="cd-tira" data-tira="${id}" aria-label="Tirar ${POR_ID[id].nome}">×</button></li>`).join('');
  };
  cd.addEventListener('click', (e) => {
    const nb = e.target.closest('.cd-nome');
    if (nb) {
      atual = nb.dataset.molho; const m = POR_ID[atual];
      $('.cd-qual', cd).textContent = `${ART(m)} ${m.nome}`;
      $$('[data-choro], [data-fase]', cd).forEach((b) => b.setAttribute('aria-pressed', 'false'));
      vibra(6); return ir(COM_FASE.has(atual) ? 'fase' : 'choro');   // 23/12: aguardente e rum perguntam a fase primeiro
    }
    const fz = e.target.closest('[data-fase]');
    if (fz && atual) {
      $$('[data-fase]', cd).forEach((b) => b.setAttribute('aria-pressed', String(b === fz)));
      fases.set(atual, +fz.dataset.fase); vibra(10);
      setTimeout(() => ir('choro'), reduzido ? 0 : 280);
      return;
    }
    const f = e.target.closest('[data-choro]');
    if (f && atual) {
      provas.set(atual, escolherCara(cd, f)); desenharFeitas();
      setTimeout(() => ir('mais'), reduzido ? 0 : 280);
      return;
    }
    const t = e.target.closest('[data-tira]');
    if (t) { provas.delete(t.dataset.tira); fases.delete(t.dataset.tira); desenharFeitas(); if (!$('[data-p="msg"]', cd).hidden || !$('[data-p="mais"]', cd).hidden) ir(provas.size ? 'mais' : 'garrafa'); return; }
    if (e.target.closest('.cd-nao')) return ir('msg');
    const s = e.target.closest('.cd-salta');
    if (s) return ir(s.dataset.irP || (provas.size ? 'mais' : 'msg'));
  });
  form.nome.addEventListener('input', () => form.nome.removeAttribute('aria-invalid'));
  if (fechada) { $('button[type="submit"]', form).disabled = true; $('.conta-estado', form).textContent = fechada; }
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (fechada || $('button[type="submit"]', form).disabled) return;
    if (await entregar(form, [...provas], aoEnviar, avisar, fases)) { provas.clear(); fases.clear(); desenharFeitas(); ir('garrafa'); }
  });
}
