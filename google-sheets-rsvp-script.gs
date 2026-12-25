/**
 * Sumit & Sona — Groom Side Wedding RSVP → Google Sheets Webhook
 * Spreadsheet: https://docs.google.com/spreadsheets/d/19rEx4okfH3yJ4sRHOxiYRsTz9GxD5ZbV76vWiVBGr9g/edit
 *
 * SETUP (takes ~30 seconds):
 * 1. Open the spreadsheet above.
 * 2. Go to Extensions → Apps Script.
 * 3. Delete any default code, paste this entire file, and press Ctrl+S (Save).
 * 4. Click Deploy → New deployment → Select type: Web app.
 * 5. Set:
 *    - Execute as: Me (shahroshan8437@gmail.com)
 *    - Who has access: Anyone
 * 6. Click Deploy → Authorize access → copy the "Web app URL" (ends with /exec).
 * 7. Paste that URL into RSVP_SHEET_WEBHOOK_URL in app.js (or send it in chat to connect & redeploy).
 */

const SHEET_NAME = 'RSVPs';

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(SHEET_NAME) || ss.getSheets()[0];
    const data = JSON.parse((e && e.postData && e.postData.contents) || '{}');

    const timestamp = Utilities.formatDate(
      new Date(),
      'Asia/Kolkata',
      'dd MMM yyyy, hh:mm a'
    );
    const name = String(data.name || '').trim();
    const phone = String(data.phone || '').trim();
    const status = data.attending ? 'Attending' : 'Declined';
    const guests = data.attending ? (Number(data.guests) || 1) : 0;
    const events = data.attending && Array.isArray(data.events)
      ? data.events.join(', ')
      : '';
    const wishes = String(data.note || '').trim();
    const source = String(data.source || 'Website').trim();

    if (!name) {
      return ContentService
        .createTextOutput(JSON.stringify({ ok: false, error: 'Missing name' }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    sheet.appendRow([
      timestamp,
      name,
      phone ? "'" + phone : '',
      status,
      guests,
      events,
      wishes,
      source
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true, service: 'Sumit & Sona RSVP Webhook' }))
    .setMimeType(ContentService.MimeType.JSON);
}
