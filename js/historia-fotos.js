/* As fotos do processo e o que conta cada uma.
   Fotos: img/hist/f-*.webp (cor afinada, ao alto 9:16), p-*.webp (miniatura para enquanto carrega),
   a-*.webp (autocolantes recortados, com borda branca), soltas/s*.webp (malaguetas da foto das 550).
   Os números vêm do plano no Notion («Plano 2026»). */
export const FOTO = (n) => `img/hist/f-${n}.webp`;
export const MINI = (n) => `img/hist/p-${n}.webp`;
export const AUTO = (n) => `img/hist/a-${n}.webp`;
export const SOLTAS = Array.from({ length: 14 }, (_, i) => `img/hist/soltas/s${i}.webp`);
export const ROTULOS = ['aguardente', 'rum', 'azeite-fraco', 'azeite-forte'].map((r) => `img/rotulo-${r}.webp`);

export const MOMENTOS = [
  { id: 'avo', f: '37678', q: 'o começo', t: 'A planta da avó', leg: 'a planta', foco: '50% 62%',
    d: 'Tudo começou com uma planta de piri-piri que a minha avó me deu. A planta morreu, mas as sementes vieram com força e deram plantas novas.' },
  { id: 'varanda', f: '37677', q: 'a varanda', t: 'Fogo na varanda', leg: 'na varanda', foco: '35% 45%',
    d: 'As plantas novas encheram-se de malaguetas: verdes primeiro, vermelhas depois.' },
  { id: 'colheita', f: '38054', q: '5 nov', t: 'A colheita', leg: '5 nov · a colheita', foco: '50% 55%',
    d: 'Cortei os ramos com tesoura e tirei-as uma a uma para a taça.' },
  { id: '550', f: '38099', q: '5 nov', t: '550 malaguetas', leg: '550!', foco: '50% 50%',
    d: 'Espalhadas no papel e contadas. Deram para tudo: aguardente, azeite e ainda um molho para cá de casa.' },
  { id: 'escolher', f: '38101', q: 'a escolher', t: 'As mais bonitas', leg: 'as mais bonitas', foco: '50% 72%',
    d: 'As mais bonitas ficaram inteiras, para irem dentro das garrafinhas. As do azeite foram secar.' },
  { id: 'abrir', f: '38135', q: '7 nov', t: 'Abrir ao meio', leg: '7 nov · faca e tábua', foco: '40% 62%',
    d: 'Faca, tábua e paciência: abertas ao meio, para o picante passar para a aguardente.' },
  { id: 'frasco', f: '38136', q: '7 nov', t: 'Até acima', leg: 'até acima', foco: '50% 50%',
    d: 'Para dentro do frasco, bem apertadinhas.' },
  { id: 'rum', f: '38137', q: '7 nov', t: 'O frasco do rum', leg: 'o do rum', foco: '45% 62%',
    d: 'Rum por cima até as tapar. Elas sobem e ficam ali a boiar.' },
  { id: 'tres', f: '38138', q: '7 nov', t: 'Três frascos-mãe', leg: '2 de bagaço, 1 de rum', foco: '50% 55%',
    d: 'Dois de bagaço e um de rum, fechados e guardados no escuro.' },
  { id: 'coar', f: '38684', q: '24 nov', t: 'Coar', leg: '24 nov · coar', foco: '35% 52%',
    d: '17 dias depois, tudo pelo funil e pelo coador. O picante ficou no líquido.' },
  { id: 'ronda', f: '38685', q: '24 nov', t: 'Segunda ronda', leg: 'segunda ronda', foco: '62% 50%',
    d: 'O líquido ficou à espera das garrafinhas e os frascos-mãe voltaram a encher para uma segunda ronda.' },
  { id: 'forno', f: '39975', q: 'dez', t: 'Ao forno', leg: 'dez · ao forno', foco: '55% 50%',
    d: 'As malaguetas do azeite foram ao forno até tostarem.' },
  { id: 'furar', f: '39974', q: 'dez', t: 'Uma a uma', leg: 'furadas com um palito', foco: '55% 45%',
    d: 'Depois furei-as uma a uma com um palito, para o azeite entrar lá dentro.' }
];
/* 23/12 (pedido dele ao telefone): a história em 7 ecrãs, com o texto dele. Cada ecrã tem título (t), data (q), texto (d)
   e uma ou mais fotos: a primeira em grande, as outras pequenas por cima (tocar numa pequena troca-a com a grande).
   prov: true = foto antiga a fazer de conta, à espera da dele. postit = papelinho colado no canto (f = foto, ou só o texto).
   leque = as garrafas 3D no lugar da foto (até chegar a da caixa). ir = botão «Qual é a tua?» por baixo do texto. */
export const HISTORIA = [
  { id: 'comeco', t: 'Onde tudo começou', q: '2023', postit: { f: 'avo', foco: '50% 40%', txt: 'avó Idalina' },
    fotos: [{ f: '37678', foco: '50% 62%', prov: true }],
    d: 'Em 2023, a avó Idalina deu-nos uma planta de malagueta piri-piri, vinda do quintal dela.' },
  { id: 'novo', t: 'Um novo começo', q: '2026',
    fotos: [{ f: '37677', foco: '35% 45%', prov: true }],
    d: 'No segundo verão cresceu o dobro. No terceiro, apesar de tudo, a planta morreu. Semanas depois de a tirarmos da terra, começaram a nascer várias plantinhas novas, que cresceram o triplo da original.' },
  { id: 'colheita', t: 'A colheita', q: '5 nov 2026',
    fotos: [{ f: '38054', foco: '50% 40%' }, { f: '38099', foco: '50% 50%' }],
    d: 'Com tantas plantas, a colheita foi tão farta que deu para encher os nossos primeiros frascos-mãe.' },
  { id: 'fase1', t: 'Primeira fase', q: '7 nov 2026',
    fotos: [{ f: '38135', foco: '40% 50%' }, { f: '38138', foco: '50% 55%' }, { f: '38136', foco: '50% 50%' }],   // 23/12 11:11: grande = a mesa com o rum (pedido dele)
    d: 'As malaguetas foram para os frascos-mãe, onde ficaram a apurar o sabor com calma.' },
  { id: 'fase2', t: 'Segunda fase', q: '24 nov 2026',
    fotos: [{ f: '38685', foco: '55% 45%' }, { f: '39975', foco: '55% 50%' }, { f: '39974', foco: '55% 45%' }],
    d: 'Terminámos a primeira fase e começámos a segunda: voltámos a encher os frascos-mãe de rum e de aguardente sobre as mesmas malaguetas. No mesmo dia, começámos o azeite: tostámos as malaguetas no forno e furámo-las uma a uma com um palito.' },
  { id: 'engarrafar', t: 'Engarrafamento', q: '21 dez 2026',
    fotos: [{ f: '40215', foco: '50% 40%' }],
    d: 'Por fim, engarrafámos tudo. Quatro receitas diferentes, cada uma com o seu rótulo.' },   // 23/12 11:12: sem caixa nem t-shirts (nem todos as recebem)
  { id: 'festas', t: 'Boas festas', q: '22 dez 2026', ir: true,
    fotos: [{ f: '40245', foco: '50% 74%' }],
    d: 'Este ano fizemos piri-piri. No próximo, apresentamos-te a bebé.' }
];
export const FIM = { id: 'mesa', q: '25 dez', t: 'A tua mesa', d: 'Rótulo, laço e cá está. Agora é contigo.' };

/* «Autocolantes»: uma folha por passo, com o recorte da foto */
export const FOLHAS = [
  { cor: 'rosa', m: 'avo', autos: [['37678', 64, -3]] },
  { cor: 'creme', m: 'colheita', autos: [['38054', 74, 3]] },
  { cor: 'tinta', m: '550', chuva: true },
  { cor: 'rosa', m: 'frasco', autos: [['38136', 76, -6]] },
  { cor: 'creme', m: 'tres', autos: [['38138', 86, 2]] },
  { cor: 'tinta', m: 'coar', autos: [['38684', 80, -4]] },
  { cor: 'rosa', m: 'furar', autos: [['39974', 62, -8], ['39976', 50, 10]] },
  { cor: 'vermelho', m: 'mesa', rotulos: true }
];

/* «Em números» */
export const NUMEROS = [
  { n: 1, f: '37678', l: 'planta da avó', d: 'Morreu, mas deixou as sementes.', foco: '50% 55%' },
  { n: 550, f: '38099', l: 'malaguetas', d: 'Colhidas na varanda a 5 de novembro.', foco: '50% 45%' },
  { n: 296, f: '38135', l: 'frescas para a aguardente', d: 'Quase todas abertas ao meio, à faca.', foco: '40% 60%' },
  { n: 3, f: '38138', l: 'frascos-mãe', d: 'Dois de bagaço e um de rum.', foco: '50% 55%' },
  { n: 17, f: '38139', l: 'dias no escuro', d: 'Depois, coadas pelo funil e pelo coador.', foco: '50% 55%' },
  { n: 248, f: '39974', l: 'secas para o azeite', d: 'Tostadas no forno e furadas uma a uma.', foco: '55% 45%' },
  { n: 1, f: null, l: 'garrafa é tua', d: 'Feita à mão para este Natal.' }
];
