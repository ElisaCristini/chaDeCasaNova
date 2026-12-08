// ============================================================
// Reserva de presentes — cole este arquivo no seu Apps Script
// ============================================================
//
// 1) No editor do Apps Script, clique em "+" > Script, dê o nome "presentes"
//    e cole este arquivo inteiro.
//
// 2) Na sua função doGet(e), coloque esta linha logo no começo:
//
//      if (e && e.parameter && e.parameter.presentes) return presentesListar_();
//
// 3) Na sua função doPost(e), coloque esta linha logo no começo:
//
//      if (e && e.parameter && /^(des)?marcar$/.test(e.parameter.acao || '')) return presentesAlternar_(e.parameter);
//
// 4) Salve e publique de novo: Implantar > Gerenciar implantações > lápis >
//    Versão: "Nova versão" > Implantar. (O link continua o mesmo.)
//
// As reservas ficam numa aba "Presentes", criada sozinha. Ela guarda só o
// código do produto e um identificador aleatório do navegador de quem
// reservou: nenhum nome e nenhum horário, para não dar para descobrir quem
// escolheu o quê.

function presentesAba_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet(); // se o seu script usa openById, troque aqui
  let aba = ss.getSheetByName('Presentes');
  if (!aba) {
    aba = ss.insertSheet('Presentes');
    aba.appendRow(['item', 'token']);
  }
  return aba;
}

function presentesJson_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function presentesListar_() {
  const linhas = presentesAba_().getDataRange().getValues().slice(1);
  return presentesJson_({ ok: true, marcados: linhas.map(l => String(l[0])).filter(Boolean) });
}

function presentesAlternar_(p) {
  const id = String(p.id || '');
  const token = String(p.token || '');
  if (!/^\d{7}$/.test(id) || !/^[0-9a-f-]{16,64}$/i.test(token)) return presentesJson_({ ok: false });

  const lock = LockService.getScriptLock();
  lock.waitLock(10000); // evita que duas pessoas reservem o mesmo item ao mesmo tempo
  try {
    const aba = presentesAba_();
    const linhas = aba.getDataRange().getValues();
    const i = linhas.findIndex((l, n) => n > 0 && String(l[0]) === id);

    if (p.acao === 'marcar') {
      if (i > 0) return presentesJson_({ ok: String(linhas[i][1]) === token, motivo: 'ja' });
      aba.appendRow([id, token]);
      return presentesJson_({ ok: true });
    }

    // desmarcar: só quem reservou (mesmo navegador) pode liberar
    if (i > 0 && String(linhas[i][1]) === token) {
      aba.deleteRow(i + 1);
      return presentesJson_({ ok: true });
    }
    return presentesJson_({ ok: i < 0 }); // já estava livre
  } finally {
    lock.releaseLock();
  }
}
