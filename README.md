# Chora Bebé · piri-piri feito em casa

Site dos molhos Chora Bebé (Natal 2026): **https://diogo-asal.github.io/chora-bebe/**

É o endereço do QR code impresso nas garrafas. Não mudes o nome do repositório, porque o GitHub Pages não redireciona.

## Como está feito

HTML, CSS e JavaScript simples, sem compilação. O GitHub Pages publica a branch `main` a partir da raiz.
A garrafa 3D usa o three.js 0.170, que vem do jsDelivr (importmap no `index.html`).

É o protótipo da «versão A» (um ecrã só) com as escolhas de 20/12/2026, sem a moldura do telemóvel:

- **Início**: o logótipo animado (toca-lhe para ver uma das 56 carinhas; no fim do ciclo o ecrã fica todo preto)
  e três botões só com letras, cada um com uma bolinha tosca diferente.
- **Qual é a tua?**: as quatro garrafas em 3D a rodar, com os balões «Como se usa», «Até quando?» e «O que leva».
  Arrasta para rodar; no telemóvel, abana-o para agitar o molho (no iPhone, toca na dica para dar licença).
- **Da semente à garrafa**: as fotos do processo lado a lado, fundo escuro, a mesma barra de baixo da garrafa.
- **Choraste?**: uma pergunta de cada vez (garrafa, quanto choraste, mais alguma, nome se quiseres e mensagem).

No computador é o mesmo site, tudo ao centro: o conteúdo cresce até 500 px e o fundo de cada página ocupa o ecrã todo.
Na história, a faixa das fotos ocupa a largura toda e desvanece-se dos lados.

| Ficheiro | O que tem |
| --- | --- |
| `index.html` | A página (vazia: o JavaScript monta tudo) |
| `js/app.js` | Arranque |
| `js/va.js` | O início, as três páginas e o envio das mensagens (`URL_MENSAGENS`) |
| `js/dados.js` | **Os molhos**: nome, sabor, dose, comidas, ingredientes, validade |
| `js/conteudo.js` | Textos dos balões e regras de cuidado |
| `js/historias.js`, `js/historia-fotos.js` | A história com as fotos (textos de cada passo em `historia-fotos.js`) |
| `js/garrafa3d.js` | A garrafa 3D (líquido, malaguetas, espuma, abanar o telemóvel) |
| `js/conta-passos.js` | As perguntas do «Choraste?» |
| `js/logo-animado.js`, `js/logo-animado-svg.js` | O logótipo animado (o SVG é gerado, não editar à mão) |
| `js/carinhas.js`, `js/arte.js`, `js/arte-dados.js` | Desenhos da cara do bebé (gerados, não editar à mão) |
| `js/comum.js`, `js/blocos.js` | Peças comuns: ícones, bolinhas toscas, janela que sobe de baixo |
| `css/proto.css` | Estilos (primeiro o telemóvel; o bloco RESPONSIVE no fim trata do computador) |
| `css/historia.css`, `css/conta.css` | Estilos da história e do «Choraste?» |
| `css/fontes.css`, `assets/fonts/` | Freckle Face (títulos), Nunito (texto) e, de reserva, Lilita One e Bricolage Grotesque (licença SIL Open Font) |
| `img/` | Rótulos para a garrafa 3D, fotos das garrafas e fotos do processo |
| `assets/img/` | Ícone, ícone do iPhone e imagem de partilha |

## Caixa de mensagens

As mensagens vão para a Google Sheet «Chora Bebé · mensagens» do Diogo: uma linha por mensagem, com data, nome,
uma coluna por garrafa (quanto chorou: Nada, Aqueceu, Lacrimejei ou Deitei fogo), a fase da receita na aguardente e no rum, mensagem, tamanho do ecrã e língua. A folha também manda um email de aviso.
O código da folha (Apps Script, publicado como aplicação web) está em `ferramentas/mensagens-apps-script.gs`;
o URL `/exec` vai em `URL_MENSAGENS`, no topo de `js/va.js`. Sem URL, a caixa aparece fechada e nada é enviado.
Depois de mudar o script: Implementar → Gerir implementações → editar → Nova versão (o URL fica igual).

## Estatísticas

[Umami Cloud](https://cloud.umami.is) (conta do Diogo, sem cookies): visitas, país, aparelho, tempo no site.
O código está no `<head>` de `index.html`. Cliques com nome via `conta()` em `js/comum.js`:
`página`, `garrafa`, `balão` e `mensagem enviada`.

## Regenerar desenhos

- Traçados (`js/arte-dados.js`), a partir do `data3.json` do construtor da cara:
  `python3 ferramentas/gerar_arte.py caminho/para/data3.json`
- Ícones e imagem de partilha: servir a pasta acima do repositório (`npx http-server -p 8123 ..`) e correr `node ferramentas/gerar_icones.js` (precisa do Playwright).

## Ver no computador

Os módulos JavaScript não abrem com `file://`. Serve a pasta, por exemplo `npx http-server -p 8123 .`, e abre `http://localhost:8123/`.
