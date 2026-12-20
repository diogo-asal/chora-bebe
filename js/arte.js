/* Desenho do Chora Bebé a partir dos traçados originais (arte-dados.js).
   Tudo devolve texto SVG, para meter dentro de um <svg> ou de um <g>. */
import { ARTE } from './arte-dados.js';
import { PECAS } from './carinhas.js';

export const COR = {
  tinta: '#1e1e1e', creme: '#f8f4ea', branco: '#ffffff',
  red: '#c22e2e', pink: '#d5507a', blush: '#f59aa2', tongue: '#e0708f',
  blue: '#8fcbe8', pale: '#cfeaf6', orange: '#f08a2c', yellow: '#ffd23f',
  green: '#3fb33f', brown: '#b8714f', beige: '#eac39a', chiliR: '#d94d55', chiliR2: '#b73b42'
};

const BASE = { ink: COR.tinta, light: COR.creme, color: true, tufo: null };
const op = (o) => ({ ...BASE, ...o });

function fillOf(k, o) {
  if (k === 'dark') return o.ink;
  if (k === 'cream') return o.light;
  if (k === 'white') return o.light === COR.creme ? COR.branco : o.light;
  if (k === 'mouthP') return COR.pink;
  if (k === 'mouthR') return COR.red;
  return COR[k] || o.ink;
}

const lay = (ls, o, c = o.color) =>
  ls.map(([d, nc, cc]) => {
    const f = c ? cc : nc;
    return f && d ? `<path d="${d}" fill="${fillOf(f, o)}"/>` : '';
  }).join('');

const P = (d, f) => (d ? `<path d="${d}" fill="${f}"/>` : '');
const wrap = (t, g) => (t ? `<g transform="${t}">${g}</g>` : g);
const inM = (g) => `<g transform="${ARTE.M}">${g}</g>`;
const inML = (g) => `<g transform="${ARTE.label.ML}">${g}</g>`;

/* Uma peça da cara: cat = eyes | gls | nose | mouth | cheek | extra | acc.
   Primeiro as peças da página das carinhas (carinhas.js), depois as do construtor (arte-dados.js). */
export function peca(cat, key, o = {}) {
  o = op(o);
  if (!key) return '';
  const n = PECAS[cat] && PECAS[cat][key];
  if (n) {
    if (cat === 'cheek') return (o.cside === 'right' ? '' : lay(n[0], o)) + lay(n[1] || [], o);
    return lay(cat === 'gls' || cat === 'acc' ? n[0] : n, o);
  }
  const it = ARTE[cat] && ARTE[cat][key];
  if (!it) return '';
  if (cat === 'cheek') return lay(it[0], o) + lay(it[1] || [], o);
  return lay(it[0], o);
}
const extrasDe = (c) => c.ex || c.extra || [];
const acessorios = (c, grupo) => (c.acc || []).filter((k) => PECAS.acc[k] && PECAS.acc[k][1] === grupo);
/* gorro de Natal, coroa e chapéu de festa ficam no lugar do tufo */
export const semTufo = (c) => !!c && (c.acc || []).some((k) => PECAS.acc[k] && PECAS.acc[k][2]);

/* Cara: { eyes, gls, nose, mouth, cheek, cside, acc: [], ex: [] } (o formato antigo usa extra: []) */
export function cara(c, o = {}) {
  o = op({ cside: c.cside, ...o });
  const tapa = c.gls && PECAS.gls[c.gls] && PECAS.gls[c.gls][1];
  const g = peca('cheek', c.cheek, o) + peca('mouth', c.mouth, o) + (tapa ? '' : peca('eyes', c.eyes, o)) +
    peca('nose', c.nose, o) + peca('gls', c.gls, o) + extrasDe(c).map((k) => peca('extra', k, o)).join('') +
    acessorios(c, 'cara').map((k) => peca('acc', k, o)).join('') + acessorios(c, 'cabeca').map((k) => peca('acc', k, o)).join('');
  return inM(g);
}

export function cabeca(o = {}) {
  o = op(o);
  return inM(P(ARTE.base.head, o.light) + (o.semTufo ? '' : P(ARTE.base.tuft, o.tufo || o.light)));
}

export function chama(o = {}) {
  o = op(o);
  return inML(P(ARTE.label.flame, o.ink));
}

/* Só o traçado da chama (para clipes, brilhos e sombras) */
export const chamaD = () => ARTE.label.flame;
export const chamaT = () => ARTE.label.ML;

export function letras(o = {}) {
  o = op(o);
  const L = ARTE.label, b = ARTE.base;
  return wrap(L.TCH, inM(P(b.chora, o.light))) + wrap(L.TBE, inM(P(b.bebeA, o.light)));
}

/* Malagueta da força. tipo: 0 ou 1 = cheia (dois desenhos dele), 2 = vazia.
   Devolve o grupo já posto na origem do desenho; usa malaguetaVB para o viewBox. */
export function malagueta(tipo = 0, o = {}) {
  o = op(o);
  const L = ARTE.label;
  const ls = tipo === 2 ? L.chili_empty : L.chili_full[tipo];
  return inML(lay(ls, o, o.color !== false));
}
export const malaguetaCentro = (tipo) => ARTE.label.chili_c[tipo];

export const VB = ARTE.label.VB;
