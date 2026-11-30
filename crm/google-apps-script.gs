/**
 * CRM unificado em Google Planilhas
 * ---------------------------------
 * 1. Crie uma planilha nova no Google Sheets.
 * 2. Extensões > Apps Script > cole este arquivo inteiro.
 * 3. Troque TOKEN por uma senha sua (a mesma vai em CONFIG.crmToken no data.js).
 * 4. Implantar > Nova implantação > Tipo "App da Web"
 *      Executar como: Eu  |  Quem pode acessar: Qualquer pessoa
 * 5. Copie a URL gerada e cole em CONFIG.crmEndpoint no data.js.
 */
const TOKEN = "troque-esta-senha";
const SHEET = "Leads";
const COLS = ["id", "criadoEm", "empreendimento", "empreendimentoSlug", "nome", "telefone", "email",
              "tipologia", "busca", "origem", "utm_source", "utm_medium", "utm_campaign", "aceiteContato", "status"];

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET);
  if (!sh) { sh = ss.insertSheet(SHEET); sh.appendRow(COLS); sh.setFrozenRows(1); }
  return sh;
}

function doPost(e) {
  const body = JSON.parse(e.postData.contents || "{}");
  const sh = sheet_();
  if (body.action === "add" && body.lead) {
    const l = body.lead, u = l.utm || {};
    const row = COLS.map(function (c) {
      if (c.indexOf("utm_") === 0) return u[c] || "";
      return l[c] === undefined ? "" : l[c];
    });
    sh.appendRow(row);
    // Opcional: avisar a equipe por e-mail a cada lead
    // MailApp.sendEmail("vendas@suaempresa.com.br", "Novo lead: " + l.empreendimento, l.nome + " - " + l.telefone);
  }
  if (body.action === "status" && body.token === TOKEN) {
    const ids = sh.getRange(2, 1, Math.max(sh.getLastRow() - 1, 1), 1).getValues().map(function (r) { return r[0]; });
    const i = ids.indexOf(body.id);
    if (i >= 0) sh.getRange(i + 2, COLS.indexOf("status") + 1).setValue(body.status);
  }
  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  if ((e.parameter.token || "") !== TOKEN) {
    return ContentService.createTextOutput(JSON.stringify({ error: "token inválido" })).setMimeType(ContentService.MimeType.JSON);
  }
  const values = sheet_().getDataRange().getValues();
  const head = values.shift();
  const leads = values.map(function (r) {
    const o = {}; head.forEach(function (h, i) { o[h] = r[i] instanceof Date ? r[i].toISOString() : r[i]; }); return o;
  });
  return ContentService.createTextOutput(JSON.stringify({ leads: leads })).setMimeType(ContentService.MimeType.JSON);
}
