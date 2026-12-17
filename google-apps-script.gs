// Sri Raghavendra sync – version 5 (adds PDF bill links)
// Paste into Extensions > Apps Script of your Google Sheet, set KEY, save, then Deploy > Manage deployments > edit > New version.
const KEY = 'abcd';

function doPost(e) {
  if (!e || !e.postData) return out({ ok: false, error: 'Run testPost in the editor, or sync from the app' });
  const props = PropertiesService.getScriptProperties();
  const peek = (function () { try { return JSON.parse(e.postData.contents); } catch (x) { return {}; } })();
  if (peek.action === 'billpdf') return saveBillPdf(peek);
  props.setProperty('attempt', new Date().toISOString());
  const lock = LockService.getScriptLock();
  lock.waitLock(60000);
  try {
    const body = JSON.parse(e.postData.contents);
    if (body.key !== KEY) throw new Error('Wrong sync key sent by the app');
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    if (!ss) throw new Error('Script is not attached to a Google Sheet – create it from Extensions > Apps Script inside the sheet');
    const tz = ss.getSpreadsheetTimeZone();

    // 1. Small tables: replaced in full
    const sheets = body.sheets || {};
    Object.keys(sheets).forEach(function (name) { writeSheet(ss, name, sheets[name]); });

    // 2. Delivery rows: only the days that changed, one tab per month (e.g. "Milk Delivery 2026-12")
    const tabs = body.dayTabs || {};
    Object.keys(tabs).forEach(function (base) {
      const t = tabs[base], byMonth = {};
      Object.keys(t.dates || {}).forEach(function (d) { const m = d.slice(0, 7); (byMonth[m] = byMonth[m] || {})[d] = t.dates[d]; });
      Object.keys(byMonth).forEach(function (m) { upsertDays(ss, base + ' ' + m, t.header, byMonth[m], tz); });
    });

    // 3. Backup for "Restore from Sheets"
    const bk = backupSheet(ss);
    if (body.backup) savePart(bk, 'core', body.backup);          // older app versions send everything at once
    const parts = body.parts || {};
    Object.keys(parts).forEach(function (k) { savePart(bk, k, parts[k]); });
    (body.drop || []).forEach(function (k) { dropPart(bk, k); });

    const now = new Date().toISOString();
    props.setProperty('last', now);
    props.deleteProperty('error');
    return out({ ok: true, time: now, v: 5 });
  } catch (err) {
    const msg = String(err && err.message ? err.message : err);
    props.setProperty('error', msg);
    return out({ ok: false, error: msg });
  } finally {
    lock.releaseLock();
  }
}

function doGet(e) {
  if (!e) return out({ ok: false, error: 'Sync from the app' });
  const cb = e.parameter.callback;
  if (e.parameter.key !== KEY) return out({ ok: false, error: 'Wrong sync key' }, cb);
  const props = PropertiesService.getScriptProperties();
  const action = e.parameter.action;
  if (action === 'status') {
    return out({ ok: true, v: 5, last: props.getProperty('last') || 'never', attempt: props.getProperty('attempt') || 'never', error: props.getProperty('error') || '' }, cb);
  }
  if (action === 'billurl') {
    const it = billFolder().getFilesByName(String(e.parameter.name || ''));
    let f = null;
    while (it.hasNext()) { const x = it.next(); if (!x.isTrashed() && (!f || x.getDateCreated() > f.getDateCreated())) f = x; }
    return out(f ? { ok: true, url: billUrl(f) } : { ok: false, error: 'not found' }, cb);
  }
  const bk = backupSheet(SpreadsheetApp.getActiveSpreadsheet());
  const n = Math.max(0, bk.getLastRow() - 1);
  if (action === 'parts') {
    const keys = n ? bk.getRange(2, 1, n, 1).getValues().map(function (r) { return String(r[0]); }).filter(String) : [];
    return out({ ok: true, v: 4, rows: n, keys: keys }, cb);
  }
  if (action === 'backup') {
    const from = Math.max(0, parseInt(e.parameter.from || '0', 10)), cnt = Math.min(Math.max(1, parseInt(e.parameter.n || '40', 10)), n - from);
    const parts = {};
    if (cnt > 0) {
      bk.getRange(2 + from, 1, cnt, bk.getLastColumn()).getValues().forEach(function (r) {
        if (r[0]) parts[String(r[0])] = r.slice(1).join('');
      });
    }
    return out({ ok: true, parts: parts }, cb);
  }
  return out({ ok: false, error: 'Unknown action' }, cb);
}

function writeSheet(ss, name, rows) {
  if (!rows || !rows.length) return;
  const width = rows[0].length;
  const data = rows.map(function (r) { r = r.map(function (v) { return v === null || v === undefined ? '' : v; }); while (r.length < width) r.push(''); return r.slice(0, width); });
  const sh = ss.getSheetByName(name) || ss.insertSheet(name);
  sh.clearContents();
  sh.getRange(1, 1, data.length, width).setValues(data);
  sh.getRange(1, 1, 1, width).setFontWeight('bold');
  sh.setFrozenRows(1);
}

function dayKey(v, tz) {
  if (v instanceof Date) return Utilities.formatDate(v, tz, 'yyyy-MM-dd');
  return String(v).replace(/^'/, '').slice(0, 10);
}

function upsertDays(ss, name, header, days, tz) {
  const w = header.length;
  const sh = ss.getSheetByName(name) || ss.insertSheet(name);
  const last = sh.getLastRow();
  let rows = last > 1 ? sh.getRange(2, 1, last - 1, w).getValues() : [];
  rows = rows.filter(function (r) { return !days.hasOwnProperty(dayKey(r[1], tz)); });
  Object.keys(days).forEach(function (d) {
    days[d].forEach(function (r) { r = r.map(function (v) { return v === null || v === undefined ? '' : v; }); while (r.length < w) r.push(''); rows.push(r.slice(0, w)); });
  });
  const keyed = rows.map(function (r, i) { return [dayKey(r[1], tz), i, r]; });
  keyed.sort(function (a, b) { return a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : a[1] - b[1]; });
  rows = keyed.map(function (k) { return k[2]; });
  sh.clearContents();
  sh.getRange(1, 1, 1, w).setValues([header]).setFontWeight('bold');
  sh.setFrozenRows(1);
  if (rows.length) sh.getRange(2, 1, rows.length, w).setValues(rows);
  if (!rows.length && last <= 1) ss.deleteSheet(sh);
}

function backupSheet(ss) {
  let b = ss.getSheetByName('_backup');
  if (!b) b = ss.insertSheet('_backup');
  if (b.getRange(1, 1).getValue() !== '#v4') { b.clear(); b.getRange(1, 1).setValue('#v4'); }
  if (!b.isSheetHidden() && ss.getSheets().length > 1) b.hideSheet();
  return b;
}

function rowOfPart(b, k) {
  const n = b.getLastRow() - 1;
  if (n < 1) return -1;
  const keys = b.getRange(2, 1, n, 1).getValues();
  for (let i = 0; i < keys.length; i++) if (String(keys[i][0]) === k) return i + 2;
  return -1;
}

function savePart(b, k, text) {
  const chunks = [];
  for (let i = 0; i < text.length; i += 45000) chunks.push(text.slice(i, i + 45000));
  if (!chunks.length) chunks.push('');
  let row = rowOfPart(b, k);
  if (row < 0) row = b.getLastRow() + 1;
  const need = chunks.length + 1;
  if (b.getMaxColumns() < need) b.insertColumnsAfter(b.getMaxColumns(), need - b.getMaxColumns());
  if (b.getMaxColumns() > 1) b.getRange(row, 1, 1, b.getMaxColumns()).clearContent();
  b.getRange(row, 1, 1, need).setValues([[k].concat(chunks)]);
}

function dropPart(b, k) {
  const row = rowOfPart(b, k);
  if (row > 0) b.getRange(row, 1, 1, b.getMaxColumns()).clearContent();
}

function out(o, cb) {
  const s = JSON.stringify(o);
  if (cb && /^[A-Za-z0-9_$]+$/.test(cb)) {
    return ContentService.createTextOutput(cb + '(' + s + ')').setMimeType(ContentService.MimeType.JAVASCRIPT);
  }
  return ContentService.createTextOutput(s).setMimeType(ContentService.MimeType.JSON);
}

// ---------- PDF bills in Google Drive ----------
// Each bill is a separate file. Only that file is shared ("anyone with the link can view");
// the folder itself stays private. Bill files older than 60 days are deleted automatically.
const BILL_FOLDER = 'Sri Raghavendra Bills';
const KEEP_DAYS = 60;

function billFolder() {
  const props = PropertiesService.getScriptProperties();
  const id = props.getProperty('billFolder');
  if (id) { try { const f = DriveApp.getFolderById(id); if (!f.isTrashed()) return f; } catch (x) {} }
  const it = DriveApp.getFoldersByName(BILL_FOLDER);
  const f = it.hasNext() ? it.next() : DriveApp.createFolder(BILL_FOLDER);
  props.setProperty('billFolder', f.getId());
  return f;
}
function billUrl(f) { return 'https://drive.google.com/file/d/' + f.getId() + '/view?usp=sharing'; }

function saveBillPdf(body) {
  try {
    if (body.key !== KEY) throw new Error('Wrong sync key sent by the app');
    const name = String(body.name || '').replace(/[^A-Za-z0-9_.-]/g, '_');
    if (!/\.pdf$/.test(name) || !body.data) throw new Error('No PDF sent');
    const folder = billFolder();
    const old = folder.getFilesByName(name);
    while (old.hasNext()) old.next().setTrashed(true);
    const f = folder.createFile(Utilities.newBlob(Utilities.base64Decode(body.data), 'application/pdf', name));
    f.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
    cleanOldBills(folder);
    return out({ ok: true, url: billUrl(f) });
  } catch (err) {
    return out({ ok: false, error: String(err && err.message ? err.message : err) });
  }
}

function cleanOldBills(folder) {
  const props = PropertiesService.getScriptProperties();
  const today = new Date().toISOString().slice(0, 10);
  if (props.getProperty('cleaned') === today) return;          // once a day is enough
  props.setProperty('cleaned', today);
  const limit = Date.now() - KEEP_DAYS * 86400000, it = folder.getFiles();
  while (it.hasNext()) { const f = it.next(); if (f.getDateCreated().getTime() < limit) f.setTrashed(true); }
}

// Run this once from the editor so Google asks you to allow Drive access
function testDrive() {
  const f = billFolder();
  Logger.log('Bill folder ready: ' + f.getName() + ' – ' + f.getUrl());
}

// Test from the editor: choose testPost and press Run
function testPost() {
  const res = doPost({ postData: { contents: JSON.stringify({ key: KEY, v: 4, sheets: { 'Customers': [['Customer ID', 'Name'], ['test1', 'Test Customer']] }, parts: { core: '{}' } }) } });
  Logger.log(res.getContent());
}
