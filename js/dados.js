/* Conteúdo do site: os molhos e as caras do bebé.
   Para mudar textos, doses, comidas ou validades, é aqui. */

export const MOLHOS = [
  {
    id: 'bagaco',
    nome: 'Aguardente',
    tipo: 'Piri-piri em aguardente de bagaço',
    rotulo: 'AGUARDENTE',
    img: 'aguardente',
    forca: 4,   // 23/12: escala de 5 (pedido dele)
    ml: 50,
    liquido: '#ef9f2c',
    dentro: 'aguardente',
    sabor: 'Seco e intenso. O mais bruto da família.',
    usa: { quanto: '2 a 5 gotas', onde: 'por prato', gotas: 5, extra: '1 colher de chá numa marinada' },
    comidas: [
      ['Feijoada', '3 a 5 gotas no prato, já servido. Mexe e prova.'],
      ['Cabidela', '2 a 4 gotas no prato. Quem sabe, sabe.'],
      ['Chouriço assado', 'Umas gotas depois de assado, nunca para cima da chama.'],
      ['Sopa', '2 gotas no prato chegam para acordar qualquer sopa.'],
      ['Marinadas', '1 colher de chá. Deixa a carne descansar umas horas.']
    ],
    leva: ['Malaguetas piri-piri frescas, abertas ao meio', 'Aguardente de bagaço', 'Pimenta preta em grão', 'Uma pitada de sal', 'Primeira fase: uma malagueta inteira em cada garrafa, para enfeitar', 'Segunda fase: vários pedaços de malagueta'], // 23/12 (pedido dele): as duas fases
    guarda: 'No armário, à temperatura ambiente, bem fechada e longe do fogão.',
    dura: 'Outono de 2027.',   // 23/12: pedido dele (era «6 meses»)
    cuidado: 'Tem álcool: nunca o deites sobre brasas nem chama, porque pega fogo.'
  },
  {
    id: 'rum',
    nome: 'Rum',
    tipo: 'Piri-piri em rum especiado',
    rotulo: 'RUM',
    img: 'rum',
    forca: 4,   // 23/12: escala de 5 (pedido dele)
    ml: 50,
    liquido: '#c45a1c',
    dentro: 'aguardente',
    sabor: 'Doce e especiado. Pica à mesma, mas com mais charme.',
    usa: { quanto: '2 a 5 gotas', onde: 'por prato', gotas: 5, extra: '1 colher de chá numa marinada' },
    comidas: [
      ['Frango', '1 colher de chá na marinada.'],
      ['Entremeada', 'Na marinada, ou umas gotas no fim.'],
      ['Costeletas', '3 ou 4 gotas antes de comer. O doce do rum fica bem na carne.'],
      ['Churrasco', 'Na marinada, de véspera. Na grelha nunca: o álcool pega fogo.']
    ],
    leva: ['Malaguetas piri-piri frescas, abertas ao meio', 'Rum especiado', 'Pimenta preta em grão', 'Uma pitada de sal', 'Primeira fase: uma malagueta inteira em cada garrafa, para enfeitar', 'Segunda fase: vários pedaços de malagueta'], // 23/12 (pedido dele): as duas fases
    guarda: 'No armário, à temperatura ambiente, bem fechada e longe do fogão.',
    dura: 'Outono de 2027.',   // 23/12: pedido dele (era «6 meses»)
    cuidado: 'Tem álcool: nunca o deites sobre brasas nem chama, porque pega fogo.'
  },
  {
    id: 'azeite-leve',
    nome: 'Azeite fraco',
    tipo: 'Piri-piri em azeite, versão fraca',
    rotulo: 'AZEITE FRACO',
    img: 'azeite-fraco',
    forca: 1,   // 23/12: escala de 5 (pedido dele)
    ml: 100,
    liquido: '#d8b93a',
    dentro: 'leve',
    sabor: 'Suave, a azeite, com um cheirinho a louro. Para quem está a começar.',
    porque: ['Porquê «fraco»?', 'Não é o tipo de azeite. É o piri-piri, que pica menos do que o do azeite forte.'], // 23/12 (pedido dele)
    usa: { quanto: '½ a 1 colher de chá', onde: 'por pessoa', gotas: 0, extra: 'ou um fio por cima da comida já pronta',
      // 23/12 (11:44, palavras dele): a «Quantidade» do «Como se usa» diz isto nos azeites
      titulo: 'Um fio de azeite, à vontadinha', texto: 'Este piri-piri ficou muito mais fraco do que estávamos a pensar. Podes até tirar o redutor da garrafa e usar sem moderação.' },
    comidas: [
      ['Pizza', 'Um fio por cima, fatia a fatia. Vicia.'],
      ['Ovos', 'Um fio nos estrelados ou nos mexidos.'],   // 23/12 (pedido dele): era «Meia colher de chá»
      ['Caldo verde', 'Um fio por cima, como manda a tradição.'],
      ['Arroz', 'Um fio no prato, como se fosse azeite normal (não é).'],
      ['Frango', 'Um fio quando sai do forno.']
    ],
    leva: ['Azeite virgem extra suave', '8 malaguetas piri-piri secas', '1 folha de louro'],
    guarda: 'No armário, à temperatura ambiente, longe da luz e do fogão.',
    dura: 'Verão de 2027.',   // 23/12: pedido dele (era «3 a 6 meses»)
    cuidado: 'Agita antes de usar. Se ficar turvo no frio, é normal: passa à temperatura ambiente.'
  },
  {
    id: 'azeite-forte',
    nome: 'Azeite forte',
    tipo: 'Piri-piri em azeite, versão forte',
    rotulo: 'AZEITE FORTE',
    img: 'azeite-forte',
    forca: 1.5,   // 23/12: escala de 5 (pedido dele)
    ml: 100,
    liquido: '#cf8f22',
    dentro: 'forte',
    sabor: 'Tostado e com mais garra. O dobro das malaguetas, passadas pelo forno.',
    porque: ['Porquê «forte»?', 'Não é o tipo de azeite. É o piri-piri, que pica mais do que o do azeite fraco.'], // 23/12 (pedido dele)
    usa: { quanto: '½ a 1 colher de chá', onde: 'por pessoa', gotas: 0, extra: 'ou um fio por cima da comida já pronta',
      // 23/12 (11:44, palavras dele): a «Quantidade» do «Como se usa» diz isto nos azeites
      titulo: 'Um fio de azeite, à vontadinha', texto: 'Este piri-piri ficou muito mais fraco do que estávamos a pensar. Podes até tirar o redutor da garrafa e usar sem moderação.' },
    comidas: [
      ['Bifana', 'Um fio no pão antes de fechar.'],
      ['Prego', 'Um fio na carne, mesmo antes de fechar o pão.'],
      ['Pizza', 'Um fio por cima. Para quem já não é bebé.'],
      ['Frango', 'Pincela no fim da grelha (deita primeiro numa taça).'],
      ['Caldo verde', 'Um fio por cima, se és corajoso.']
    ],
    leva: ['Azeite virgem extra suave', '16 malaguetas piri-piri secas, tostadas no forno'],
    guarda: 'No armário, à temperatura ambiente, longe da luz e do fogão.',
    dura: 'Verão de 2027.',   // 23/12: pedido dele (era «3 a 6 meses»)
    cuidado: 'Agita antes de usar. Para pincelar a grelha, deita primeiro numa taça.'
  }
];

export const molho = (id) => MOLHOS.find((m) => m.id === id);

/* Caras do bebé grande do início (toca para trocar). A primeira é a do rótulo. */
export const CARAS_INICIO = [
  { eyes: 'oculos_quad', nose: 'ponto', mouth: 'lingua', extra: [] },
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
