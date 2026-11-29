/**
 * Selah early access: saves website signups into this Google Sheet.
 * Standalone Apps Script project that writes to the "Selah · Early access signups" sheet.
 * then Deploy > New deployment > Web app (Execute as: Me, Who has access: Anyone).
 */
const SHEET_ID = '1mmCGNdYtU1cAx545M9GxunizC8MJ51H0K2oXCynNBvw';
const SHEET_NAME = ''; // leave empty to use the first tab

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.tryLock(10000);
  try {
    const p = (e && e.parameter) || {};
    if (p.website) return reply({ ok: true }); // hidden field filled: a bot

    const name = clean(p.name, 80);
    const email = clean(p.email, 120).toLowerCase();
    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return reply({ ok: false, error: 'invalid' });

    const ss = SpreadsheetApp.openById(SHEET_ID);
    const sheet = SHEET_NAME ? ss.getSheetByName(SHEET_NAME) : ss.getSheets()[0];

    // Skip exact duplicate emails
    const last = sheet.getLastRow();
    if (last > 1) {
      const emails = sheet.getRange(2, 3, last - 1, 1).getValues().map(r => String(r[0]).toLowerCase());
      if (emails.indexOf(email) !== -1) return reply({ ok: true, duplicate: true });
    }

    sheet.appendRow([
      new Date(),
      name,
      email,
      clean(p.canon, 20),
      p.tester === 'Yes' ? 'Yes' : 'No',
      p.tester === 'Yes' ? 'Yes' : '',
      clean(p.source, 40),
      clean(p.page, 200)
    ]);
    return reply({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

function doGet() { return reply({ ok: true, service: 'selah-signups' }); }

function clean(v, max) {
  // Strip characters that would make a cell run as a formula
  return String(v || '').replace(/^[=+\-@]+/, '').trim().slice(0, max);
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
