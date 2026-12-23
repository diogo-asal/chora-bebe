/* Textos fixos do site (os mesmos do GitHub) e os desenhos da história.
   Os desenhos ficam no lugar das fotos do processo até elas chegarem. */
import { garrafaSVG } from './comum.js';
import { MOLHOS } from './dados.js';

export const VALIDADE = [
  { o: 'Aguardente', s: 'bagaço e rum', d: 'outono de 2027' },
  { o: 'Azeite', s: 'fraco e forte', d: 'verão de 2027' }
];
export const VALIDADE_NOTA = 'Guarda a garrafa no armário, à temperatura ambiente, bem fechada, longe da luz e do fogão.';   // 23/12: o autocolante de trás só tem o QR, não tem data

export const REGRAS = [
  { p: 'aguardente', t: 'Às gotas, não aos golos.', d: 'É para pingar: 2 a 5 gotas por prato chegam bem.' },
  { p: 'aguardente', t: 'Longe do lume.', d: 'A aguardente pega fogo: nunca a deites sobre brasas nem chama. No churrasco, só na marinada, de véspera.' },
  { p: 'azeite', t: 'Agita o azeite.', d: 'Agita antes de usar. Se ficar turvo no frio, é normal: passa à temperatura ambiente.' },
  // 23/12 (pedido dele): saiu «O pincel não entra na garrafa» (no gargalo não cabe um pincel)
  { p: 'validade', t: 'Na dúvida, deita fora.', d: 'Bolor, bolhas ou cheiro estranho? Não arrisques.' },
  { p: 'aguardente', t: 'Ardeu demais?', d: 'Leite, iogurte ou pão. A água quase não ajuda.' },
  { p: 'azeite', t: 'Ardeu demais?', d: 'Em princípio, não. Pode ter arranhado só um pouco a garganta.' }   // 23/12 (pedido dele)
];

export const HISTORIA = [
  { q: 'o começo', t: 'A planta da avó', d: 'Tudo começou com uma planta de piri-piri que a minha avó me deu. A planta acabou por morrer, mas as sementes vieram com força e deram plantas novas.' },
  { q: 'a varanda', t: 'As plantas novas', d: 'Cresceram na varanda e encheram-se de malaguetas, verdes primeiro e depois vermelhas.' },
  { q: '5 nov', t: 'A colheita', d: '550 malaguetas, vermelhas e firmes, cortadas com tesoura (e luvas).' },
  { q: '7 nov', t: 'Os frascos-mãe', d: 'Dois frascos de bagaço e um de rum, cheios de malaguetas abertas ao meio, a curtir no escuro. As do azeite foram secar.' },
  { q: 'dez', t: 'As garrafas', d: 'A aguardente coada para as garrafinhas, cada uma com uma malagueta inteira. O azeite com malaguetas secas: 8 no leve, 16 tostadas no forte.' },
  { q: '25 dez', t: 'A tua mesa', d: 'Rótulo, laço e cá está. Agora é contigo.' }
];

/* ---------- desenhos (viewBox 0 0 240 170, traço grosso como o do rótulo) ---------- */
const T = '#221f1f';
const piri = (x, y, rot, s, cor = '#d94d55') =>
  `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M0 0c4-9 14-14 24-13 3 0 4 3 1 4-9 3-15 9-19 17-2 4-7 2-6-8z" fill="${cor}" stroke="${T}" stroke-width="1.8" stroke-linejoin="round"/><path d="M23-13c2-3 5-4 8-3" stroke="#2e7d32" stroke-width="2.6" fill="none" stroke-linecap="round"/></g>`;
const folha = (x, y, rot, s = 1) =>
  `<path transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" d="M0 0C6-9 18-11 27-6C20 3 8 5 0 0Z" fill="#3fb33f" stroke="${T}" stroke-width="2.2" stroke-linejoin="round"/>`;
const vaso = (cx, base, w, h, cor = '#c8643c') => {
  const top = base - h, bw = w * .76;
  return `<path d="M${cx - w / 2 + 4} ${top + 10}H${cx + w / 2 - 4}L${cx + bw / 2} ${base}H${cx - bw / 2}Z" fill="${cor}" stroke="${T}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M${cx - w / 2 + 12} ${top + 18}L${cx - bw / 2 + 7} ${base - 6}" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".35"/>` +
    `<rect x="${cx - w / 2}" y="${top}" width="${w}" height="13" rx="4" fill="${cor}" stroke="${T}" stroke-width="3"/>`;
};
const caule = (d) => `<path d="${d}" fill="none" stroke="#2e7d32" stroke-width="4" stroke-linecap="round"/>`;
const sombra = (cx, cy, rx) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="7" fill="${T}" opacity=".13"/>`;
const brilho = (x, y, s = 1, cor = '#ffd23f') =>
  `<path transform="translate(${x} ${y}) scale(${s})" d="M0-9C1-3 3-1 9 0 3 1 1 3 0 9-1 3-3 1-9 0-3-1-1-3 0-9Z" fill="${cor}" stroke="${T}" stroke-width="1.6" stroke-linejoin="round"/>`;
const coracao = (x, y, s = 1) =>
  `<path transform="translate(${x} ${y}) scale(${s})" d="M0 4C-2-3-12-3-12 4-12 11-3 15 0 19 3 15 12 11 12 4 12-3 2-3 0 4Z" fill="#d94d55" stroke="${T}" stroke-width="2.4" stroke-linejoin="round"/>`;

/* garrafa do site posta dentro de um desenho */
const garrafaEm = (m, x, y, h) => {
  const w = h * (m.ml === 50 ? 100 / 200 : 100 / 244);
  return garrafaSVG(m).replace('<svg class="garrafa', `<svg x="${x}" y="${y}" width="${w.toFixed(1)}" height="${h}" class="garrafa`);
};

const CENAS = [
  // 1. a planta da avó
  () => `<circle cx="120" cy="80" r="68" fill="#fdadae" opacity=".55"/>` + sombra(120, 152, 50) +
    caule('M120 106C119 84 116 66 104 46M119 92C126 74 136 60 152 50M118 80C108 74 98 72 86 74') +
    folha(104, 46, -130, 1) + folha(104, 47, -60, .9) + folha(152, 50, -40, 1) + folha(150, 51, -120, .8) +
    folha(86, 74, -170, .9) + folha(124, 70, -20, .8) + folha(113, 60, -100, .7) +
    piri(140, 64, 95, 1.05) + piri(97, 76, 75, .95) + piri(126, 84, 105, .9, '#c22e2e') +
    vaso(120, 150, 78, 46) + coracao(176, 24, 1.05) + coracao(194, 46, .6),
  // 2. as plantas novas, na varanda
  () => `<circle cx="204" cy="34" r="17" fill="#ffd23f" stroke="${T}" stroke-width="3"/>` +
    caule('M52 118C51 100 49 88 42 76M52 104C58 96 64 90 72 86') + folha(42, 76, -120, .9) + folha(72, 86, -30, .8) + folha(50, 96, -160, .7) +
    piri(60, 96, 100, .8, '#3fb33f') +
    caule('M120 118C119 92 117 70 108 50M120 96C128 82 138 72 150 66M119 76C112 70 104 68 96 70') +
    folha(108, 50, -120, 1) + folha(150, 66, -30, .9) + folha(96, 70, -170, .9) + folha(118, 62, -70, .8) +
    piri(130, 78, 95, .95) + piri(103, 84, 80, .85) + piri(140, 92, 110, .8, '#3fb33f') +
    caule('M188 118C188 104 186 94 180 84M188 106C194 98 200 94 206 92') + folha(180, 84, -110, .85) + folha(206, 92, -30, .75) +
    piri(196, 100, 100, .75, '#c22e2e') +
    vaso(52, 150, 50, 34) + vaso(120, 150, 58, 38) + vaso(188, 150, 50, 34) +
    `<path d="M8 128H232" stroke="${T}" stroke-width="5" stroke-linecap="round"/>` +
    Array.from({ length: 11 }, (_, i) => `<path d="M${14 + i * 21.2} 128V166" stroke="${T}" stroke-width="3" stroke-linecap="round"/>`).join('') +
    `<path d="M8 166H232" stroke="${T}" stroke-width="3" stroke-linecap="round"/>`,
  // 3. a colheita: a taça cheia
  () => sombra(120, 156, 74) +
    `<ellipse cx="120" cy="104" rx="80" ry="14" fill="#efe3cf" stroke="${T}" stroke-width="3"/>` +
    [[62, 100, -20], [80, 94, 10], [98, 99, -40], [116, 92, 20], [134, 98, -10], [152, 93, 30], [170, 100, -30],
      [70, 86, 40], [92, 84, -60], [110, 80, 15], [128, 82, -25], [146, 84, 50], [162, 88, -5], [100, 72, 70], [124, 70, -35], [140, 72, 25]]
      .map(([x, y, r], i) => piri(x, y, r, 1.15, i % 4 === 3 ? '#c22e2e' : '#d94d55')).join('') +
    `<path d="M40 104C42 140 76 158 120 158S198 140 200 104C178 114 152 118 120 118S62 114 40 104Z" fill="#fff" stroke="${T}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M58 124C70 140 90 148 110 150" fill="none" stroke="#d94d55" stroke-width="3" stroke-linecap="round" stroke-dasharray="1 9"/>` +
    `<text x="196" y="40" transform="rotate(10 196 40)" font-family="'Freckle Face', cursive" font-size="26" fill="#c22e2e" text-anchor="middle">550</text>`,
  // 4. os frascos-mãe, no escuro
  () => `<rect x="4" y="4" width="232" height="162" rx="18" fill="#2b2422"/>` +
    `<circle cx="204" cy="34" r="12" fill="#f8f4ea" opacity=".9"/><circle cx="210" cy="30" r="11" fill="#2b2422"/>` +
    [[36, '#ef9f2c', 'bagaço'], [100, '#ef9f2c', 'bagaço'], [164, '#c45a1c', 'rum']].map(([x, cor, nome], k) =>
      `<rect x="${x - 2}" y="44" width="48" height="12" rx="3" fill="#8f8a83" stroke="${T}" stroke-width="2.6"/>` +
      `<path d="M${x} 56H${x + 44}V146Q${x + 44} 154 ${x + 36} 154H${x + 8}Q${x} 154 ${x} 146Z" fill="rgba(255,255,255,.16)" stroke="#f8f4ea" stroke-width="2.6"/>` +
      `<path d="M${x + 3} 76H${x + 41}V145Q${x + 41} 151 ${x + 35} 151H${x + 9}Q${x + 3} 151 ${x + 3} 145Z" fill="${cor}" opacity=".9"/>` +
      [0, 1, 2, 3].map((i) => piri(x + 8 + ((i * 13 + k * 7) % 26), 98 + i * 13, (i * 70 + k * 30) % 180 - 60, .7, '#d94d55')).join('') +
      `<rect x="${x + 6}" y="116" width="32" height="15" rx="3" fill="#f8f4ea" stroke="${T}" stroke-width="2"/>` +
      `<text x="${x + 22}" y="127.5" text-anchor="middle" font-family="'Freckle Face', cursive" font-size="10.5" fill="${T}">${nome}</text>`
    ).join(''),
  // 5. as garrafas
  () => `<path d="M10 160H230" stroke="${T}" stroke-width="3" stroke-linecap="round"/>` + sombra(120, 162, 100) +
    garrafaEm(MOLHOS[0], 12, 50, 110) + garrafaEm(MOLHOS[1], 66, 50, 110) + garrafaEm(MOLHOS[2], 120, 26, 134) + garrafaEm(MOLHOS[3], 176, 26, 134) +
    brilho(36, 26, .9) + brilho(214, 14, .7),
  // 6. a tua mesa
  () => `<rect x="0" y="124" width="240" height="46" fill="#d98c5f"/><path d="M0 124H240" stroke="${T}" stroke-width="3"/>` +
    `<path d="M0 146H240" stroke="${T}" stroke-width="2" opacity=".25"/>` +
    `<ellipse cx="82" cy="128" rx="58" ry="15" fill="#fff" stroke="${T}" stroke-width="3"/><ellipse cx="82" cy="127" rx="40" ry="9" fill="none" stroke="${T}" stroke-width="1.6" opacity=".3"/>` +
    `<path d="M50 124L114 112 104 128Z" fill="#ffd23f" stroke="${T}" stroke-width="2.6" stroke-linejoin="round"/><path d="M110 110C116 112 118 118 114 124" fill="none" stroke="#e0a040" stroke-width="5" stroke-linecap="round"/>` +
    `<circle cx="78" cy="121" r="3.6" fill="#c22e2e" stroke="${T}" stroke-width="1.4"/><circle cx="94" cy="118" r="3.2" fill="#c22e2e" stroke="${T}" stroke-width="1.4"/><circle cx="96" cy="125" r="2.6" fill="#c22e2e" stroke="${T}" stroke-width="1.4"/>` +
    garrafaEm(MOLHOS[1], 150, 14, 116) +
    `<path d="M179 47C168 38 160 46 166 52 170 56 176 52 179 49ZM181 47C192 38 200 46 194 52 190 56 184 52 181 49Z" fill="#c22e2e" stroke="${T}" stroke-width="2.2" stroke-linejoin="round"/>` +
    `<path d="M178 50L170 66M182 50L190 66" stroke="#c22e2e" stroke-width="4" stroke-linecap="round"/><circle cx="180" cy="48" r="4" fill="#c22e2e" stroke="${T}" stroke-width="2"/>` +
    brilho(140, 30, .8) + brilho(222, 70, .7) + brilho(30, 60, .7, '#fdadae')
];

export const cenaSVG = (i, cls = 'cena') =>
  `<svg class="${cls}" viewBox="0 0 240 170" role="img" aria-label="Desenho: ${HISTORIA[i].t.toLowerCase()}">${CENAS[i]()}</svg>`;
