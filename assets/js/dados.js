/* Conteúdo do site: molhos, comidas e níveis do jogo.
   Para mudar textos, doses ou validades, é aqui. */

export const MOLHOS = [
  {
    id: 'bagaco',
    nome: 'Bagaço',
    tipo: 'Piri-piri em aguardente de bagaço',
    rotulo: 'BAGAÇO',
    forca: 3,
    ml: 50,
    liquido: '#ef9f2c',
    dentro: 'aguardente',
    sabor: 'Seco e intenso. O mais bruto da família.',
    usa: { quanto: '2 a 5 gotas', onde: 'por prato', gotas: 5, extra: '1 colher de chá numa marinada' },
    comidas: ['Feijoada', 'Cabidela', 'Chouriço assado', 'Sopa', 'Marinadas'],
    leva: ['Malaguetas piri-piri frescas, abertas ao meio', 'Aguardente de bagaço', 'Uma pitada de sal', 'Uma malagueta inteira em cada garrafa, para enfeitar'],
    guarda: 'No armário, bem fechado.',
    dura: '6 meses. O bagaço aguenta mais tempo, até cerca de um ano.',
    cuidado: 'Tem álcool: nunca o deites sobre brasas nem chama, porque pega fogo.',
    unidade: ['gota', 'gotas'],
    calor: 3
  },
  {
    id: 'rum',
    nome: 'Rum',
    tipo: 'Piri-piri em rum especiado',
    rotulo: 'RUM',
    forca: 3,
    ml: 50,
    liquido: '#c45a1c',
    dentro: 'aguardente',
    sabor: 'Doce e especiado. Pica à mesma, mas com mais charme.',
    usa: { quanto: '2 a 5 gotas', onde: 'por prato', gotas: 5, extra: '1 colher de chá numa marinada' },
    comidas: ['Frango', 'Entremeada', 'Costeletas', 'Churrasco', 'Marinadas'],
    leva: ['Malaguetas piri-piri frescas, abertas ao meio', 'Rum especiado', 'Uma pitada de sal', 'Uma malagueta inteira em cada garrafa, para enfeitar'],
    guarda: 'No armário, bem fechado.',
    dura: '6 meses.',
    cuidado: 'Tem álcool: nunca o deites sobre brasas nem chama, porque pega fogo.',
    unidade: ['gota', 'gotas'],
    calor: 3
  },
  {
    id: 'azeite-leve',
    nome: 'Azeite leve',
    tipo: 'Piri-piri em azeite, versão leve',
    rotulo: 'AZEITE',
    forca: 1,
    ml: 100,
    liquido: '#d8b93a',
    dentro: 'leve',
    sabor: 'Suave, a azeite, com um cheirinho a louro. Para quem está a começar.',
    usa: { quanto: '½ a 1 colher de chá', onde: 'por pessoa', gotas: 0, extra: 'ou um fio por cima da comida já pronta' },
    comidas: ['Pizza', 'Ovos', 'Arroz', 'Caldo verde', 'Frango', 'Bifana'],
    leva: ['Azeite virgem extra suave', '8 malaguetas piri-piri secas', '1 folha de louro'],
    guarda: 'No armário, longe da luz e do fogão.',
    dura: '3 a 6 meses.',
    cuidado: 'Agita antes de usar. Se ficar turvo no frio, é normal: passa à temperatura ambiente.',
    unidade: ['fio', 'fios'],
    calor: 1
  },
  {
    id: 'azeite-forte',
    nome: 'Azeite forte',
    tipo: 'Piri-piri em azeite, versão forte',
    rotulo: 'AZEITE',
    forca: 2,
    ml: 100,
    liquido: '#cf8f22',
    dentro: 'forte',
    sabor: 'Tostado e com mais garra. O dobro das malaguetas, passadas pelo forno.',
    usa: { quanto: '½ a 1 colher de chá', onde: 'por pessoa', gotas: 0, extra: 'ou um fio por cima da comida já pronta' },
    comidas: ['Bifana', 'Prego', 'Pizza', 'Frango', 'Caldo verde', 'Arroz'],
    leva: ['Azeite virgem extra suave', '16 malaguetas piri-piri secas, tostadas no forno'],
    guarda: 'No armário, longe da luz e do fogão.',
    dura: '3 a 6 meses.',
    cuidado: 'Agita antes de usar. Para pincelar a grelha, deita primeiro numa taça.',
    unidade: ['fio', 'fios'],
    calor: 2
  }
];

export const molho = (id) => MOLHOS.find((m) => m.id === id);

/* Comidas: que molho(s) e como. */
export const COMIDAS = [
  { nome: 'Feijoada', molhos: ['bagaco'], dica: '3 a 5 gotas no prato, já servido. Mexe e prova.' },
  { nome: 'Cabidela', molhos: ['bagaco'], dica: '2 a 4 gotas no prato. Quem sabe, sabe.' },
  { nome: 'Chouriço assado', molhos: ['bagaco'], dica: 'Umas gotas depois de assado. Para cima da chama, nunca: o álcool pega fogo.' },
  { nome: 'Sopa', molhos: ['bagaco'], dica: '2 gotas no prato chegam para acordar qualquer sopa.' },
  { nome: 'Caldo verde', molhos: ['azeite-leve', 'azeite-forte'], dica: 'Um fio por cima, como manda a tradição. O forte, se és corajoso.' },
  { nome: 'Frango', molhos: ['rum', 'azeite-forte'], dica: 'Rum: 1 colher de chá na marinada. Azeite: um fio quando sai do forno.' },
  { nome: 'Entremeada', molhos: ['rum'], dica: '1 colher de chá na marinada, ou umas gotas no fim.' },
  { nome: 'Costeletas', molhos: ['rum'], dica: '3 ou 4 gotas antes de comer. O doce do rum fica bem na carne.' },
  { nome: 'Churrasco', molhos: ['rum', 'bagaco'], dica: '1 colher de chá na marinada, de véspera. Na grelha, nunca: o álcool pega fogo.' },
  { nome: 'Bifana', molhos: ['azeite-forte'], dica: 'Um fio no pão antes de fechar. Mostarda opcional.' },
  { nome: 'Prego', molhos: ['azeite-forte'], dica: 'Um fio na carne, mesmo antes de fechar o pão.' },
  { nome: 'Pizza', molhos: ['azeite-leve', 'azeite-forte'], dica: 'Um fio por cima, fatia a fatia. Vicia.' },
  { nome: 'Ovos', molhos: ['azeite-leve'], dica: 'Meia colher de chá nos ovos estrelados ou mexidos.' },
  { nome: 'Arroz', molhos: ['azeite-leve', 'azeite-forte'], dica: 'Um fio no prato, como se fosse azeite normal (não é).' },
  { nome: 'Marinadas', molhos: ['rum', 'bagaco'], dica: '1 colher de chá por marinada. Deixa a carne descansar umas horas.' }
];

/* Jogo «Quanto aguentas?»: o calor sobe com cada gota (calor do molho). */
export const NIVEIS = [
  { min: 0, texto: 'Abre a boca, bebé.', cara: { eyes: 'm_brilho', nose: 'ponto', mouth: 'lingua', extra: [] } },
  { min: 1, texto: 'Quentinho. Nada de especial.', cara: { eyes: 'felizes', nose: 'ponto', mouth: 'sorriso_grande', cheek: 'pinta', extra: [] } },
  { min: 3, texto: 'Hmm. Já se sente.', cara: { eyes: 'maroto', nose: 'ponto', mouth: 'sorriso_lado', cheek: 'm_redondas', extra: ['m_suor'] } },
  { min: 5, texto: 'Ai. Ai ai ai.', cara: { eyes: 'm_conter', nose: 'm_fungar', mouth: 'm_beicinho', cheek: 'm_coradas_riscos', extra: ['m_suor'] } },
  { min: 8, texto: 'Chora, bebé!', cara: { eyes: 'choro', nose: 'm_ranho', mouth: 'aberta', cheek: 'm_redondas', extra: ['m_lagrimas', 'm_berreiro'] } },
  { min: 11, texto: 'Avisámos.', cara: { eyes: 'm_panico', nose: 'ponto', mouth: 'm_fogo', cheek: 'm_redondas', extra: ['m_chamas', 'm_suor'] } },
  { min: 14, texto: 'KO. Vai buscar leite.', cara: { eyes: 'm_cruz', nose: 'ponto', mouth: 'm_onda', extra: ['m_vapor'] } }
];
export const CALOR_MAX = 15;
export const CARA_LEITE = { eyes: 'm_estrela', nose: 'ponto', mouth: 'sorriso_grande', cheek: 'pinta', extra: ['m_brilhos'] };

/* Caras do bebé grande do início (toca para trocar). A primeira é a do rótulo. */
export const CARAS_INICIO = [
  { eyes: 'oculos_quad', nose: 'ponto', mouth: 'rir', extra: ['coracao_esq'] },
  { eyes: 'choro', nose: 'm_ranho', mouth: 'aberta', extra: ['drops'] },
  { eyes: 'm_panico', nose: 'ponto', mouth: 'm_fogo', extra: ['m_chamas'] },
  { eyes: 'm_coracao', nose: 'ponto', mouth: 'coracao', extra: ['m_coracoes'] },
  { eyes: 'm_espiral', nose: 'ponto', mouth: 'm_onda', extra: ['m_vapor'] },
  { eyes: 'm_estrela', nose: 'ponto', mouth: 'sorriso_grande', extra: ['m_brilhos'] },
  { eyes: 'm_pisca', nose: 'ponto', mouth: 'lingua', extra: ['coracao_esq'] },
  { eyes: 'serenos', nose: 'ponto', mouth: 'oh', extra: ['zzz'] }
];

/* Caras para «Quanto choraste?» na caixa de mensagens (1 a 5). */
export const CARAS_CHORO = [
  { eyes: 'felizes', nose: 'ponto', mouth: 'sorriso_grande', extra: [] },
  { eyes: 'maroto', nose: 'ponto', mouth: 'sorriso_lado', extra: ['m_suor'] },
  { eyes: 'm_conter', nose: 'm_fungar', mouth: 'm_beicinho', extra: [] },
  { eyes: 'choro', nose: 'm_ranho', mouth: 'aberta', extra: ['m_lagrimas'] },
  { eyes: 'm_cruz', nose: 'ponto', mouth: 'm_onda', extra: ['m_vapor'] }
];
