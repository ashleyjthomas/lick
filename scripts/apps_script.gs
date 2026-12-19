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

/**
 * GET has two jobs.
 *
 *   ?alloc=1[&callback=fn]   return the between-subjects cell the study is
 *                            currently SHORT of, so the game can assign the
 *                            next child to it instead of flipping a coin
 *   (anything else)          plain-text liveness check, as before
 *
 * The game asks for this with a <script src> tag rather than fetch(), so the
 * answer has to be executable JavaScript: with &callback=fn we return
 * `fn({...});`. Without a callback it returns plain JSON, which is what you
 * want when testing the URL by hand in a browser.
 *
 * No lock here. This is a read, and the write that would settle it (the
 * session row) doesn't happen until the child finishes their first trial, so
 * locking the read would buy nothing — two children who start within a few
 * minutes of each other can still land in the same cell. Over a study this
 * size that costs at most a child or two of imbalance, which the next
 * allocation corrects.
 */
function doGet(e) {
  const p = (e && e.parameter) || {};

  if (p.alloc !== '1') {
    return ContentService
      .createTextOutput('LICK-4 receiver is live.')
      .setMimeType(ContentService.MimeType.TEXT);
  }

  let out;
  try {
    out = allocate_();
  } catch (err) {
    // Fail open: the game treats a missing/!ok answer as "flip a coin".
    out = { ok: false, error: String(err) };
  }

  const cb = p.callback;
  if (cb && /^[A-Za-z_$][A-Za-z0-9_$]{0,63}$/.test(cb)) {
    return ContentService
      .createTextOutput(cb + '(' + JSON.stringify(out) + ');')
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  }
  return json(out);
}

/**
 * Count the real children already in Sessions and return the emptiest cell.
 *
 * Relation is chosen first, on the whole sample. Consent order is then chosen
 * WITHIN the relation just picked, and only among children who have a
 * cbConsentFirst at all — the 30 children collected before the 2026-12-12
 * amendment have that field blank, and counting them as a third category
 * would skew every later child toward whichever value looked rarer.
 *
 * Ties are broken at random, so the very first child of a fresh sheet is still
 * a coin flip rather than always Mom.
 */
function allocate_() {
  const RELATIONS = ['Mom', 'Teacher'];
  const CONSENTS  = ['Absent', 'Present'];

  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SESSION_SHEET);

  const rel = { Mom: 0, Teacher: 0 };
  const cf  = { Mom:     { Absent: 0, Present: 0 },
                Teacher: { Absent: 0, Present: 0 } };

  if (sheet && sheet.getLastRow() > 1) {
    const width   = sheet.getLastColumn();
    const headers = sheet.getRange(1, 1, 1, width).getValues()[0];
    const iPid  = headers.indexOf('participantId');
    const iTest = headers.indexOf('isTest');
    const iRel  = headers.indexOf('relationCondition');
    const iCf   = headers.indexOf('cbConsentFirst');

    const values = sheet.getRange(2, 1, sheet.getLastRow() - 1, width).getValues();
    for (let i = 0; i < values.length; i++) {
      const row = values[i];

      // Skip anything that isn't a real participant, by the same rules the
      // analysis uses: blank id, researcher/local ids, isTest set.
      const pid = iPid >= 0 ? String(row[iPid] || '') : '';
      if (!pid) continue;
      if (pid.indexOf('ZZ_') === 0 || pid.indexOf('LOCAL_') === 0) continue;
      // isTest arrives as a real boolean from the game, but a hand-edited cell
      // may be the string "TRUE", so normalise before comparing.
      if (iTest >= 0 && String(row[iTest]).toUpperCase() === 'TRUE') continue;

      const r = iRel >= 0 ? String(row[iRel] || '') : '';
      if (!(r in rel)) continue;
      rel[r]++;

      const c = iCf >= 0 ? String(row[iCf] || '') : '';
      if (c in cf[r]) cf[r][c]++;
    }
  }

  const relation = emptiest_(rel, RELATIONS);
  const cfirst   = emptiest_(cf[relation], CONSENTS);

  return {
    ok:       true,
    relation: relation,
    cfirst:   cfirst,
    counts:   rel,          // echoed back so the game logs what it was told
    cfCounts: cf[relation]
  };
}

/** The option with the lowest count; ties broken at random. */
function emptiest_(tally, options) {
  let best = [];
  let lowest = Infinity;
  for (let i = 0; i < options.length; i++) {
    const n = tally[options[i]] || 0;
    if (n < lowest) { lowest = n; best = [options[i]]; }
    else if (n === lowest) { best.push(options[i]); }
  }
  return best[Math.floor(Math.random() * best.length)];
}
