/**
 * Google Apps Script Web App for "GET IN TOUCH -> Send a Message"
 * Target Spreadsheet: https://docs.google.com/spreadsheets/d/1fQV32cDp5ua6ukjASzP3B742mKxiGXwezcIxiTe4_EQ/edit?gid=0#gid=0
 * Target Columns (Row 1): name | email | type | message | createdAt
 *
 * Deployment Steps:
 * 1. Open your Google Sheet -> Extensions -> Apps Script.
 * 2. Replace any existing code in Code.gs with this script and Save.
 * 3. Click Deploy -> New deployment -> Select type: Web app.
 * 4. Execute as: "Me" | Who has access: "Anyone".
 * 5. Click Deploy, authorize permissions, and copy the Web App URL.
 * 6. Set VITE_GOOGLE_SCRIPT_URL=<your_web_app_url> (or paste it into GOOGLE_SCRIPT_WEB_APP_URL in ContactFooter.tsx).
 */

var SPREADSHEET_ID = '1fQV32cDp5ua6ukjASzP3B742mKxiGXwezcIxiTe4_EQ';
var EXPECTED_HEADERS = ['name', 'email', 'type', 'message', 'createdAt'];

function getTargetSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) {
    ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  }
  var sheet = ss.getSheets()[0];
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(EXPECTED_HEADERS);
  }
  return sheet;
}

function sanitizeCell_(value) {
  var str = value == null ? '' : String(value).trim();
  // Prevent Google Sheets formula injection on untrusted user input
  if (/^[=+\-@\t\r]/.test(str)) {
    return "'" + str;
  }
  return str;
}

function parsePayload_(e) {
  if (e && e.postData && e.postData.contents) {
    try {
      return JSON.parse(e.postData.contents);
    } catch (jsonErr) {
      // Fall through to form parameter parsing
    }
  }
  if (e && e.parameter) {
    return e.parameter;
  }
  return {};
}

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({
      status: 'ok',
      message: 'Get In Touch Google Sheets webhook is active.'
    }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    var data = parsePayload_(e);

    var name = sanitizeCell_(data.name);
    var email = sanitizeCell_(data.email);
    var type = sanitizeCell_(data.type || 'Consultation');
    var message = sanitizeCell_(data.message);
    var createdAt = sanitizeCell_(data.createdAt || new Date().toISOString());

    if (!name || !email || !message) {
      return ContentService
        .createTextOutput(JSON.stringify({
          status: 'error',
          message: 'Missing required fields: name, email, or message.'
        }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    var sheet = getTargetSheet_();
    sheet.appendRow([name, email, type, message, createdAt]);

    return ContentService
      .createTextOutput(JSON.stringify({
        status: 'success',
        createdAt: createdAt
      }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({
        status: 'error',
        message: err && err.message ? err.message : 'Unknown error'
      }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
