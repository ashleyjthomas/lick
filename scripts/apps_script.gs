/**
 * LICK-4 — Google Sheets receiver
 *
 * Writes TWO tabs, joined on participantId:
 *
 *   Sessions   one row per child   — condition, age, attention check,
 *                                    timestamps, isTest, userAgent
 *   Trials     one row per trial   — trialNum, cell, the judgments, replays
 *
 * The game re-posts the whole (growing) payload after every trial, so a
 * session that drops out partway still leaves its partial data behind. Both
 * tabs are therefore UPSERTS, not appends: Sessions is keyed on
 * participantId, Trials on participantId + trialNum.
 *
 * Reading it in R:
 *
 *   sessions <- read_sheet(url, sheet = "Sessions")
 *   trials   <- read_sheet(url, sheet = "Trials")
 *   dat <- trials |>
 *     left_join(sessions, by = "participantId") |>
 *     filter(isTest == "FALSE")
 *
 * Setup — paste this whole file into your Google Sheet:
 *   Extensions > Apps Script > replace the default code > Save.
 *
 * Then Deploy > New deployment:
 *   Type:           Web app
 *   Description:    LICK-4 data receiver
 *   Execute as:     Me (your account)
 *   Who has access: Anyone
 *
 * Copy the Web app URL and paste it into index.html as SHEETS_WEBHOOK.
 *
 * NOTE: after ANY edit to this file you must Deploy > Manage deployments >
 * edit the existing deployment > Version: New version. Saving alone does not
 * update the live URL.
 */

const SESSION_SHEET = 'Sessions';
const TRIAL_SHEET   = 'Trials';

function doPost(e) {
  // Serialize concurrent submissions so two children finishing at the same
  // moment can't both read "lastRow" and write over each other.
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(30000);

    const ss   = SpreadsheetApp.getActiveSpreadsheet();
    const data = JSON.parse(e.postData.contents);

    const session = data.session || {};
    const trials  = data.trials  || [];

    // One session row, keyed on participantId.
    const sessionRow = upsert(
      ss,
      SESSION_SHEET,
      data.sessionHeaders || Object.keys(session),
      [session],
      function (r) { return String(r.participantId || ''); }
    );

    // One row per trial, keyed on participantId + trialNum. The game posts
    // every trial so far on each update, so a trial already in the sheet is
    // rewritten in place rather than duplicated.
    const trialRows = upsert(
      ss,
      TRIAL_SHEET,
      data.trialHeaders || (trials.length ? Object.keys(trials[0]) : []),
      trials,
      function (r) { return String(r.participantId || '') + '|' + String(r.trialNum || ''); }
    );

    return json({ ok: true, sessionRow: sessionRow, trialRows: trialRows });

  } catch (err) {
    return json({ ok: false, error: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (ignored) {}
  }
}

/**
 * Write `rows` into the named tab, replacing any row whose key already
 * matches and appending the rest. Returns the 1-based sheet row numbers
 * written, in the order given.
 *
 * Reads the key column once and appends in a single setValues, so a
 * six-trial payload costs two Sheets calls rather than twelve.
 */
function upsert(ss, name, headers, rows, keyOf) {
  if (!rows.length || !headers.length) return [];

  let sheet = ss.getSheetByName(name);
  if (!sheet) sheet = ss.insertSheet(name);

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
    sheet.setFrozenRows(1);
  }

  // Use the sheet's own header order, in case column order ever drifts.
  const sheetHeaders = sheet
    .getRange(1, 1, 1, Math.max(sheet.getLastColumn(), 1))
    .getValues()[0];

  // Any column the game sends that the sheet doesn't have yet gets appended
  // to the header row, so adding a measure later doesn't silently drop data.
  const missing = headers.filter(function (h) {
    return h && sheetHeaders.indexOf(h) === -1;
  });
  if (missing.length) {
    sheet.getRange(1, sheetHeaders.length + 1, 1, missing.length)
         .setValues([missing]);
    Array.prototype.push.apply(sheetHeaders, missing);
  }

  // Existing keys, read once. The key may span two columns (participantId +
  // trialNum), so rebuild each existing row as an object and run keyOf on it,
  // which keeps the key definition in exactly one place.
  const lastRow  = sheet.getLastRow();
  const existing = {};
  if (lastRow > 1) {
    const values = sheet.getRange(2, 1, lastRow - 1, sheetHeaders.length).getValues();
    for (let i = 0; i < values.length; i++) {
      const obj = {};
      for (let c = 0; c < sheetHeaders.length; c++) obj[sheetHeaders[c]] = values[i][c];
      const k = keyOf(obj);
      if (k && k !== '|' && !(k in existing)) existing[k] = i + 2;
    }
  }

  const written  = [];
  const toAppend = [];

  rows.forEach(function (row) {
    const values = sheetHeaders.map(function (h) {
      const v = row[h];
      return v === undefined || v === null ? '' : v;
    });
    const k      = keyOf(row);
    const target = k ? existing[k] : undefined;

    if (target) {
      sheet.getRange(target, 1, 1, values.length).setValues([values]);
      written.push(target);
    } else {
      toAppend.push(values);
      written.push(null);          // filled in below, once we know the row
    }
  });

  if (toAppend.length) {
    const start = sheet.getLastRow() + 1;
    sheet.getRange(start, 1, toAppend.length, sheetHeaders.length).setValues(toAppend);
    let n = 0;
    for (let i = 0; i < written.length; i++) {
      if (written[i] === null) written[i] = start + n++;
    }
  }

  return written;
}

function json(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

// Sanity check: visit the deployed URL in a browser to confirm it's reachable.
function doGet() {
  return ContentService
    .createTextOutput('LICK-4 receiver is live.')
    .setMimeType(ContentService.MimeType.TEXT);
}
