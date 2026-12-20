/* «Choraste?» → Google Sheet do Diogo.
   Este código vive na folha «Chora Bebé · mensagens» (Extensões → Apps Script) e está publicado como aplicação web
   (executar como: eu; quem tem acesso: qualquer pessoa). O site (js/va.js, URL_MENSAGENS) envia para o URL /exec.
   Cada mensagem é uma linha. Também manda um email curto ao dono da folha (AVISAR_POR_EMAIL = false desliga).
   Depois de mudar este código: Implementar → Gerir implementações → editar → Nova versão (o URL fica igual). */
const AVISAR_POR_EMAIL = true;
const FOLHA = 'Mensagens';
const COLUNAS = ['Data', 'Nome', 'Aguardente', 'Rum', 'Azeite fraco', 'Azeite forte', 'Mensagem', 'Ecrã', 'Língua'];

/* Corre esta uma vez à mão (botão ▶ Executar) para dar a autorização e criar o cabeçalho. */
function preparar() { folha_(); MailApp.getRemainingDailyQuota(); }

function doPost(e) {
  const resposta = (o) => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
  let d;
  try { d = JSON.parse(e.postData.contents); } catch (err) { return resposta({ success: false, message: 'json' }); }
  if (d.botcheck) return resposta({ success: true }); // isco escondido marcado: é um robô, finge que correu bem
  const corta = (s, n) => String(s || '').slice(0, n);
  const provas = d.provas || {};
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sh = folha_();
    sh.appendRow([new Date(), corta(d.nome, 80),
      ...COLUNAS.slice(2, 6).map((c) => corta(provas[c], 40)),
      corta(d.mensagem, 2000), corta(d.ecra, 20), corta(d.lingua, 20)]);
  } finally { lock.releaseLock(); }
  if (AVISAR_POR_EMAIL) {
    try {
      const linhas = Object.keys(provas).map((k) => k + ': ' + provas[k]);
      MailApp.sendEmail(Session.getEffectiveUser().getEmail(),
        'Chora Bebé: mensagem de ' + (corta(d.nome, 80) || 'alguém'),
        ['De: ' + (d.nome || '(sem nome)')].concat(linhas, ['', d.mensagem || '(sem mensagem)', '', 'Tudo na folha: ' + SpreadsheetApp.getActive().getUrl()]).join('\n'));
    } catch (err) { /* o email é só um aviso; a linha já ficou na folha */ }
  }
  return resposta({ success: true });
}

function doGet() { return ContentService.createTextOutput('Chora Bebé: caixa de mensagens ligada.'); }

function folha_() {
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName(FOLHA);
  if (!sh) { sh = ss.getSheets()[0]; sh.setName(FOLHA); }
  if (sh.getLastRow() === 0) { sh.appendRow(COLUNAS); sh.setFrozenRows(1); sh.getRange(1, 1, 1, COLUNAS.length).setFontWeight('bold'); }
  return sh;
}

