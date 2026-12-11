/* Gera assets/img/favicon.svg, icone-180.png e partilha.png a partir de ferramentas/icones.html.
   Precisa de um servidor na pasta acima do repositório, por exemplo:
     npx http-server -p 8123 -s ..   (a partir da pasta do repositório)
   e depois: node ferramentas/gerar_icones.js [http://localhost:8123/chora-bebe/ferramentas/icones.html] */
const path = require('path');
const fs = require('fs');
const { chromium } = require(process.env.PLAYWRIGHT || 'playwright');
const url = process.argv[2] || 'http://localhost:8123/chora-bebe/ferramentas/icones.html';
const img = path.join(__dirname, '..', 'assets', 'img');
(async () => {
  const b = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
  const p = await b.newPage({ viewport: { width: 1300, height: 1200 }, deviceScaleFactor: 1 });
  await p.goto(url);
  await p.waitForSelector('body[data-pronto="1"]');
  await p.waitForTimeout(300);
  const svg = await p.$eval('#favicon', (s) => s.outerHTML.replace(/ id="favicon"/, ''));
  fs.writeFileSync(path.join(img, 'favicon.svg'), svg + '\n');
  await (await p.$('#icone')).screenshot({ path: path.join(img, 'icone-180.png') });
  await (await p.$('#partilha')).screenshot({ path: path.join(img, 'partilha.png') });
  await b.close();
  console.log('feito:', fs.readdirSync(img).join(', '));
})();
