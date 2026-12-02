/**
 * Selah early access: saves website signups into a private Google Sheet.
 * Standalone Apps Script project deployed as Web app:
 *   Execute as: Me
 *   Who has access: Anyone
 *
 * Required Script Property (Project Settings > Script properties):
 *   SHEET_ID = <Google Sheet ID>
 *
 * Abuse/spam note: Because Apps Script doPost(e) does not expose caller IP
 * addresses and the site avoids third-party CAPTCHAs/trackers, protection relies
 * on the client/server honeypot, strict input validation & truncation,
 * formula-injection sanitization, duplicate suppression, and Google Apps Script
 * execution quotas.
 */
const SHEET_NAME = ''; // leave empty to use the first tab

function getSheetId() {
  const sheetId = PropertiesService.getScriptProperties().getProperty('SHEET_ID');
  if (!sheetId) {
    throw new Error('Missing SHEET_ID in Apps Script Properties');
  }
  return sheetId.trim();
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) {
    return reply({ ok: false, error: 'busy' });
  }
  try {
    const p = (e && e.parameter) || {};
    if (p.website) return reply({ ok: true }); // hidden field filled: likely bot

    const name = clean(p.name, 80);
    const email = clean(p.email, 120).toLowerCase();
    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return reply({ ok: false, error: 'invalid' });
    }

    const canonRaw = clean(p.canon, 20);
    const canon = (canonRaw === 'Catholic' || canonRaw === 'Protestant' || canonRaw === 'Not sure') ? canonRaw : '';

    const ss = SpreadsheetApp.openById(getSheetId());
    const sheet = SHEET_NAME ? ss.getSheetByName(SHEET_NAME) : ss.getSheets()[0];

    // Skip exact duplicate emails
    const last = sheet.getLastRow();
    if (last > 1) {
      const emails = sheet.getRange(2, 3, last - 1, 1).getValues().map(r => String(r[0]).toLowerCase());
      if (emails.indexOf(email) !== -1) return reply({ ok: true, duplicate: true });
    }

    const tester = p.tester === 'Yes';
    // Preserve 8-column layout compatibility with existing rows; column 8 stays empty (page URL no longer collected).
    sheet.appendRow([
      new Date(),
      name,
      email,
      canon,
      tester ? 'Yes' : 'No',
      tester ? 'Yes' : '',
      clean(p.source, 40),
      ''
    ]);
    return reply({ ok: true });
  } finally {
    if (lock.hasLock()) {
      lock.releaseLock();
    }
  }
}

function doGet() {
  return reply({ ok: true, service: 'selah-signups' });
}

function clean(v, max) {
  // Collapse newlines/tabs and strip leading formula-trigger characters (=, +, -, @)
  return String(v || '')
    .replace(/[\r\n\t]+/g, ' ')
    .replace(/^[\s=+\-@]+/, '')
    .trim()
    .slice(0, max);
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
