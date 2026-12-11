# Chora Bebé · piri-piri feito em casa

Site dos molhos Chora Bebé (Natal 2026): **https://diogo-asal.github.io/chora-bebe/**

É o endereço do QR code impresso nas garrafas. Não mudes o nome do repositório, porque o GitHub Pages não redireciona.

## Como está feito

HTML, CSS e JavaScript simples, sem compilação. O GitHub Pages publica a branch `main` a partir da raiz.

| Ficheiro | O que tem |
| --- | --- |
| `index.html` | Todas as secções e os textos fixos («Lê antes de chorar», validade, «Da semente à garrafa») |
| `assets/js/dados.js` | **Os molhos**: nome, sabor, dose, comidas de cada um, ingredientes, validade, cuidados. Também as caras do bebé |
| `assets/js/site.js` | Interações: chamas e caras do início, estante e janela de cada garrafa, linha do tempo, mensagens |
| `assets/css/site.css` | Estilos (pensados primeiro para o telemóvel) |
| `assets/js/arte.js` | Monta o logótipo, a cabeça, as caras e as malaguetas em SVG |
| `assets/js/arte-dados.js` | Traçados dos desenhos originais (gerado, não editar à mão) |
| `assets/fonts/` | Lilita One, Bricolage Grotesque e Freckle Face (licença SIL Open Font) |
| `assets/img/` | Ícone, ícone do iPhone e imagem de partilha |

## Como funciona

- **Garrafas**: cada pessoa recebe uma garrafa, por isso a estante mostra as quatro e cada uma abre uma janela com tudo: sabor, validade, dose, comidas e ingredientes. No telemóvel a janela sobe de baixo; no computador aparece ao centro.
- **Ligações diretas**: `#bagaco`, `#rum`, `#azeite-leve` e `#azeite-forte` abrem logo a janela dessa garrafa. O botão de voltar do telemóvel fecha a janela.
- **Chamas do início**: o contorno da chama preta é desenhado de novo a cada fotograma com ruído, para as labaredas parecerem fogo a sério. Param quando o início sai do ecrã e ficam quietas para quem pede menos movimento.
- **Letras**: Lilita One nos títulos, Bricolage Grotesque no texto e Freckle Face nos pormenores escritos à mão (botões, etiquetas, datas).

## Mudar textos

- Molhos, doses, validade e comidas: `assets/js/dados.js` (cada molho tem a sua lista `comidas`).
- Regras de «Lê antes de chorar», caixa «Até quando?» e linha do tempo: `index.html`.

## Fotos do processo

As fotos da linha do tempo ficam em `assets/img/processo/` (JPEG ou WebP com uns 700 px de largura). Para pôr uma foto num passo da história, junta dentro do `<li>` desse passo:

```html
<div class="fotos"><figure><img src="assets/img/processo/colheita.jpg" alt="Taça com as malaguetas colhidas" loading="lazy" width="700" height="525"><figcaption>A colheita</figcaption></figure></div>
```

## Caixa de mensagens

Usa a [Web3Forms](https://web3forms.com) (grátis, 250 mensagens por mês). A chave vai em `CHAVE_MENSAGENS`, no topo de `assets/js/site.js`. A chave não é secreta: só serve para enviar mensagens para o email associado. Com a chave vazia, a caixa aparece fechada.

## Regenerar desenhos

- Traçados (`arte-dados.js`), a partir do `data3.json` do construtor da cara:
  `python3 ferramentas/gerar_arte.py caminho/para/data3.json`
- Ícones e imagem de partilha: servir a pasta acima do repositório (`npx http-server -p 8123 ..`) e correr `node ferramentas/gerar_icones.js` (precisa do Playwright).

## Ver no computador

Os módulos JavaScript não abrem com `file://`. Serve a pasta, por exemplo `npx http-server -p 8123 .`, e abre `http://localhost:8123/`.
