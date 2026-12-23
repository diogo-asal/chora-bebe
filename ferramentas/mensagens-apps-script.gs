/* «Choraste?» → Google Sheet do Diogo.
   Este código vive na folha «Chora Bebé · mensagens» (Extensões → Apps Script) e está publicado como aplicação web
   (executar como: eu; quem tem acesso: qualquer pessoa). O site (js/va.js, URL_MENSAGENS) envia para o URL /exec.
   Cada mensagem é uma linha. Também manda um email curto ao dono da folha (AVISAR_POR_EMAIL = false desliga).
   Depois de mudar este código: Implementar → Gerir implementações → editar → Nova versão (o URL fica igual).

   O que o site manda (JSON em text/plain):
     { nome, mensagem, provas: { 'Aguardente': 'Chorei', ... }, fases: { 'Aguardente': 'Primeira fase', 'Rum': 'Segunda fase' },
       botcheck, ecra, lingua }
   provas e fases usam o nome da garrafa como no site; os valores são texto, gravados tal como chegam.
   fases é opcional (23/12/2026: só a aguardente e o rum perguntam a fase; o site antigo não a manda).

   As linhas escrevem-se pelo NOME da coluna (cabeçalho da linha 1), por isso pode-se mudar a ordem das colunas
   à mão na folha. Uma coluna que falte é criada: a «Fase …» logo a seguir à coluna da garrafa, as outras no fim. */
const AVISAR_POR_EMAIL = true;
const FOLHA = 'Mensagens';
const GARRAFAS = ['Aguardente', 'Rum', 'Azeite fraco', 'Azeite forte'];
const COM_FASE = ['Aguardente', 'Rum'];
const fase_ = (g) => 'Fase ' + g.toLowerCase();
const COLUNAS = ['Data', 'Nome'].concat(...GARRAFAS.map((g) => (COM_FASE.includes(g) ? [g, fase_(g)] : [g])), ['Mensagem', 'Ecrã', 'Língua']);

/* Corre esta à mão (botão ▶ Executar) para dar a autorização e criar ou acertar o cabeçalho. */
function preparar() { folha_(); MailApp.getRemainingDailyQuota(); }

function doPost(e) {
  const resposta = (o) => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
  let d;
  try { d = JSON.parse(e.postData.contents); } catch (err) { return resposta({ success: false, message: 'json' }); }
  if (d.botcheck) return resposta({ success: true }); // isco escondido marcado: é um robô, finge que correu bem
  const corta = (s, n) => String(s || '').slice(0, n);
  const provas = d.provas || {}, fases = d.fases || {};
  const valores = { 'Data': new Date(), 'Nome': corta(d.nome, 80), 'Mensagem': corta(d.mensagem, 2000), 'Ecrã': corta(d.ecra, 20), 'Língua': corta(d.lingua, 20) };
  GARRAFAS.forEach((g) => { valores[g] = corta(provas[g], 40); });
  COM_FASE.forEach((g) => { valores[fase_(g)] = corta(fases[g], 40); });
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sh = folha_();
    const cab = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0];
    sh.appendRow(cab.map((c) => (c in valores ? valores[c] : '')));
  } finally { lock.releaseLock(); }
  if (AVISAR_POR_EMAIL) {
    try {
      const linhas = Object.keys(provas).map((k) => k + ': ' + provas[k] + (fases[k] ? ' (' + fases[k].toLowerCase() + ')' : ''));
      MailApp.sendEmail(Session.getEffectiveUser().getEmail(),
        'Chora Bebé: mensagem de ' + (corta(d.nome, 80) || 'alguém'),
        ['De: ' + (d.nome || '(sem nome)')].concat(linhas, ['', d.mensagem || '(sem mensagem)', '', 'Tudo na folha: ' + SpreadsheetApp.getActive().getUrl()]).join('\n'));
    } catch (err) { /* o email é só um aviso; a linha já ficou na folha */ }
  }
  return resposta({ success: true });
}

function doGet() { return ContentService.createTextOutput('Chora Bebé: caixa de mensagens ligada.'); }

/* A folha com o cabeçalho certo. Nunca apaga nem move dados: só acrescenta colunas que faltem. */
function folha_() {
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName(FOLHA);
  if (!sh) { sh = ss.getSheets()[0]; sh.setName(FOLHA); }
  if (sh.getLastRow() === 0) { sh.appendRow(COLUNAS); sh.setFrozenRows(1); }
  const cab = () => sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0];
  COLUNAS.forEach((c, i) => {
    let h = cab();
    if (h.includes(c)) return;
    const antes = i > 0 ? h.indexOf(COLUNAS[i - 1]) : -1;
    const col = antes >= 0 ? antes + 2 : h.length + 1; // logo a seguir à coluna anterior da lista, ou no fim
    if (col <= h.length) sh.insertColumnBefore(col);
    sh.getRange(1, col).setValue(c);
  });
  sh.getRange(1, 1, 1, sh.getLastColumn()).setFontWeight('bold');
  return sh;
}
