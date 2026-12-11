# Chora Bebé · piri-piri feito em casa

Site dos molhos Chora Bebé (Natal 2026): **https://diogo-asal.github.io/chora-bebe/**

É o endereço do QR code impresso nas garrafas. Não mudes o nome do repositório, porque o GitHub Pages não redireciona.

## Como está feito

HTML, CSS e JavaScript simples, sem compilação. O GitHub Pages publica a branch `main` a partir da raiz.

| Ficheiro | O que tem |
| --- | --- |
| `index.html` | Todas as secções e os textos fixos (manual, validade, história) |
| `assets/js/dados.js` | **Os molhos**: nome, sabor, dose, comidas, ingredientes, validade, cuidados. Também os pratos de «Vai bem com quê?» e as caras do jogo |
| `assets/js/site.js` | Interações: bebé do início, fichas, jogo das gotas, pratos, linha do tempo, mensagens |
| `assets/css/site.css` | Estilos (pensados primeiro para o telemóvel) |
| `assets/js/arte.js` | Monta o logótipo, a cabeça, as caras e as malaguetas em SVG |
| `assets/js/arte-dados.js` | Traçados dos desenhos originais (gerado, não editar à mão) |
| `assets/fonts/` | Lilita One e Bricolage Grotesque (licença SIL Open Font) |
| `assets/img/` | Ícone, ícone do iPhone e imagem de partilha |

## Mudar textos

- Molhos, doses, validade e comidas: `assets/js/dados.js`.
- Regras do manual, caixa «Até quando?» e linha do tempo: `index.html`.

## Caixa de mensagens

Usa a [Web3Forms](https://web3forms.com) (grátis, 250 mensagens por mês). A chave vai em `CHAVE_MENSAGENS`, no topo de `assets/js/site.js`. A chave não é secreta: só serve para enviar mensagens para o email associado. Com a chave vazia, a caixa aparece fechada.

## Regenerar desenhos

- Traçados (`arte-dados.js`), a partir do `data3.json` do construtor da cara:
  `python3 ferramentas/gerar_arte.py caminho/para/data3.json`
- Ícones e imagem de partilha: servir a pasta acima do repositório (`npx http-server -p 8123 ..`) e correr `node ferramentas/gerar_icones.js` (precisa do Playwright).

## Ver no computador

Os módulos JavaScript não abrem com `file://`. Serve a pasta, por exemplo `npx http-server -p 8123 .`, e abre `http://localhost:8123/`.
