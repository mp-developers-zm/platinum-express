/* Platinum Books — core: store, numbers, accounting */
'use strict';
/* refuse to run inside another site's frame (clickjacking) */
if (window.top !== window.self) { document.documentElement.style.display = 'none'; try { window.top.location = window.self.location.href; } catch { } throw new Error('Framed'); }
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const r2 = n => Math.round((+n || 0) * 100) / 100;
const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const addDays = (d, n) => { const x = new Date(d + 'T00:00:00Z'); x.setUTCDate(x.getUTCDate() + (+n || 0)); return x.toISOString().slice(0, 10); };
const daysBetween = (a, b) => Math.round((new Date(b + 'T00:00:00Z') - new Date(a + 'T00:00:00Z')) / 864e5);
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const fDate = d => { if (!d) return '—'; const [y, m, dd] = d.split('-'); return `${+dd} ${MON[+m - 1]} ${y}`; };
const CUR = { ZMW: 'K', USD: 'US$', ZAR: 'R' };
const money = (n, c = 'ZMW') => { const v = r2(n); const s = Math.abs(v).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); return (v < 0 ? '−' : '') + (CUR[c] || c + ' ') + ' ' + s; };
const kmoney = n => { const v = Math.abs(n); const s = v >= 1e6 ? (v / 1e6).toFixed(2) + 'm' : v >= 1e4 ? (v / 1e3).toFixed(1) + 'k' : v.toLocaleString('en-US', { maximumFractionDigits: 0 }); return (n < 0 ? '−' : '') + 'K ' + s; };

/* ---------- reference data ---------- */
const ACCOUNTS = [
  ['1000', 'Cash on hand', 'asset'], ['1010', 'Bank — Stanbic', 'asset'], ['1020', 'Mobile money', 'asset'],
  ['1100', 'Accounts receivable (debtors)', 'asset'], ['1200', 'VAT input (claimable)', 'asset'], ['1300', 'Prepayments & deposits', 'asset'], ['1310', 'Driver advances (imprest)', 'asset'], ['1400', 'Spare parts & tyre stock', 'asset'],
  ['1500', 'Vehicles, trucks & plant', 'asset'], ['1510', 'Accumulated depreciation', 'asset'], ['1520', 'Office equipment', 'asset'],
  ['2000', 'Accounts payable (suppliers)', 'liability'], ['2100', 'VAT output (payable to ZRA)', 'liability'], ['2200', 'PAYE & NAPSA payable', 'liability'],
  ['2300', 'Loans & asset finance', 'liability'], ['2400', 'Customer deposits', 'liability'],
  ['3000', "Owner's capital", 'equity'], ['3100', 'Retained earnings', 'equity'], ['3200', 'Drawings', 'equity'],
  ['4000', 'Haulage & transport income', 'income'], ['4010', 'Vehicle hire & leasing income', 'income'], ['4020', 'Plant & equipment hire income', 'income'],
  ['4040', 'Tanker & fuel transport income', 'income'], ['4030', 'Other income', 'income'],
  ['5000', 'Fuel & lubricants', 'expense'], ['5010', 'Repairs & maintenance', 'expense'], ['5020', 'Tyres', 'expense'],
  ['5030', 'Driver allowances & per diem', 'expense'], ['5040', 'Salaries & wages', 'expense'], ['5050', 'Tolls, road & border fees', 'expense'],
  ['5060', 'Insurance', 'expense'], ['5070', 'Licences, permits & road tax', 'expense'], ['5080', 'Office & admin', 'expense'],
  ['5090', 'Rent & utilities', 'expense'], ['5100', 'Bank charges', 'expense'], ['5110', 'Depreciation', 'expense'],
  ['5120', 'Tracking & GPS', 'expense'], ['5130', 'Subcontracted transport', 'expense'], ['5140', 'Other expenses', 'expense'], ['5150', 'Loan interest & finance charges', 'expense'], ['5045', 'Employer NAPSA & NHIMA', 'expense']
];
const SERVICES = [['4000', 'Haulage / transport'], ['4010', 'Vehicle hire / leasing'], ['4020', 'Plant & equipment hire'], ['4040', 'Tanker / fuel transport'], ['4030', 'Other']];
const EXP_CATS = ACCOUNTS.filter(a => a[2] === 'expense').map(a => [a[0], a[1]]);
const PAY = { cash: ['1000', 'Cash'], bank: ['1010', 'Bank transfer'], cheque: ['1010', 'Cheque'], momo: ['1020', 'Mobile money'], card: ['1010', 'Card'], advance: ['1310', 'Driver advance (imprest)'] };
const KINDS = {
  quote: { t: 'Quotation', p: 'QUO', pl: 'Quotations' },
  proforma: { t: 'Pro-forma Invoice', p: 'PRO', pl: 'Pro-formas' },
  invoice: { t: 'Tax Invoice', p: 'INV', pl: 'Invoices' },
  receipt: { t: 'Receipt', p: 'RCT', pl: 'Receipts' },
  credit: { t: 'Credit Note', p: 'CRN', pl: 'Credit notes' },
  waybill: { t: 'Delivery Note', p: 'DN', pl: 'Delivery notes' }
};
const DEFAULTS = {
  name: 'Platinum Express Logistics Limited', short: 'Platinum Express', tpin: '2067834711', vatNo: '',
  address: 'Jubilee Court, Chikwa Road, Longacres, Lusaka', postal: 'P.O. Box 32062, Lusaka, Zambia',
  phone: '+260 97 970 2146', email: 'joeshimaala@gmail.com', web: '',
  bank: 'Stanbic Bank Zambia', bankBranch: 'East Park Mall', acctName: 'Platinum Express Logistics Ltd', acctNo: '9130005305016', branchCode: '1010', sortCode: '040010', swift: 'SBICZMLX',
  momo: '', vatRegistered: true, vatRate: 16, payDays: 30, quoteDays: 14, currency: 'ZMW', usdRate: 27.5,
  terms: 'Payment due within 30 days of invoice date. Goods in transit are insured per our carrier terms. Please quote the invoice number on all payments.',
  quoteTerms: 'This quotation is valid for 14 days. Rates include fuel and driver unless stated. Loading and offloading at client cost unless stated.',
  receiptNote: 'Thank you for choosing Platinum Express — taking you where you want to be.',
  signName: '', signTitle: 'Accounts', theme: 'light', fyStart: '01'
};
const acc = code => ACCOUNTS.find(a => a[0] === code) || (S.settings.customAccounts || []).find(a => a[0] === code) || [code, 'Account ' + code, 'expense'];
const allAccounts = () => [...ACCOUNTS, ...(S.settings.customAccounts || [])].sort((a, b) => a[0].localeCompare(b[0]));

/* ---------- store (Supabase) ---------- */
const SB_URL = 'https://asctcxkbhfigfdggksgi.supabase.co', SB_KEY = 'sb_publishable_JTrh7-6VogQwvCbNBntjeA_0HixxcgV', T_REC = 'pe_records', T_PROF = 'pe_profiles';
const COLS = ['clients', 'docs', 'expenses', 'vehicles', 'drivers', 'journals', 'log', 'trips', 'advances', 'services', 'tyres', 'papers', 'loans', 'parts', 'payruns', 'suppliers'];
const S = { settings: { ...DEFAULTS }, mode: 'starting', sb: null, session: null, me: null, profile: null, role: 'none', canWrite: false, loaded: 0, stale: false, staff: [] };
COLS.forEach(c => S[c] = []);
const ROLE_NAMES = { admin: 'Admin', accounts: 'Accounts', clerk: 'Clerk', viewer: 'View only', pending: 'Waiting for approval', disabled: 'Disabled' };
const can = what => ({
  write: ['clerk', 'accounts', 'admin'], books: ['accounts', 'admin'], money: ['accounts', 'admin'], edit: ['accounts', 'admin'], journal: ['accounts', 'admin'], void: ['accounts', 'admin'],
  delete: ['admin'], settings: ['admin'], staff: ['admin']
}[what] || []).includes(S.role);
let onChange = () => { }, channel = null;
const clean = o => JSON.parse(JSON.stringify(o));

async function startStore(cb) {
  onChange = cb;
  if (!window.supabase) { S.mode = 'offline'; showAuth('offline'); return; }
  S.sb = supabase.createClient(SB_URL, SB_KEY, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } });
  S.sb.auth.onAuthStateChange((ev, session) => { setTimeout(() => handleAuth(ev, session), 0); });
}
async function handleAuth(ev, session) {
  if (ev === 'PASSWORD_RECOVERY') { S.session = session; showAuth('newpass'); return; }
  if (!session) { S.session = null; S.me = null; S.role = 'none'; teardown(); showAuth('login'); return; }
  if (S.session && S.session.user.id === session.user.id && S.mode === 'cloud') { S.session = session; return; }
  S.session = session; S.me = session.user.id;
  let { data: prof } = await S.sb.from(T_PROF).select('id,email,name,role').eq('id', S.me).maybeSingle();
  if (!prof) {
    let code = null, nm = session.user.user_metadata?.name || null; try { code = localStorage.getItem('pe-setup-code'); } catch { }
    const { error } = await S.sb.rpc('pe_join', { setup_code: code, display_name: nm });
    if (!error) { try { localStorage.removeItem('pe-setup-code'); } catch { } ({ data: prof } = await S.sb.from(T_PROF).select('id,email,name,role').eq('id', S.me).maybeSingle()); }
  }
  S.profile = prof || { email: session.user.email, role: 'pending' }; S.role = S.profile.role;
  if (!['viewer', 'clerk', 'accounts', 'admin'].includes(S.role)) { showAuth(S.role === 'disabled' ? 'disabled' : 'pending'); return; }
  S.canWrite = can('write'); document.body.dataset.role = S.role;
  hideAuth(); S.mode = 'cloud'; S.loaded = 0; onChange();
  await loadAll(); subscribe(); if (can('staff')) loadStaff();
}
function teardown() { if (channel) { S.sb.removeChannel(channel); channel = null; } COLS.forEach(c => S[c] = []); S.settings = { ...DEFAULTS }; S.mode = 'starting'; }
async function loadAll() {
  const timer = setTimeout(() => { S.stale = true; onChange(); }, 12000), t0 = Date.now();
  try {
    /* fixed order, so no record is skipped or doubled when the books pass 1,000 records */
    const all = []; for (let from = 0; ; from += 1000) {
      const { data, error } = await S.sb.from(T_REC).select('col,id,data').neq('col', 'files').order('col').order('id').range(from, from + 999);
      if (error) throw error; all.push(...data); if (data.length < 1000) break;
    }
    COLS.forEach(c => S[c] = []);
    all.forEach(r => { if (r.col === 'settings') S.settings = { ...DEFAULTS, ...r.data }; else if (S[r.col]) S[r.col].push({ ...r.data, id: r.id }); });
    S.loaded = COLS.length + 1; S.stale = false;
    const ms = Date.now() - t0; if (ms > 5000) reportErr(`Slow start: books took ${(ms / 1000).toFixed(1)} s to load (${all.length} records)`);
  } catch (e) { toast('Could not load the books: ' + (e.message || e)); S.stale = true; S.loaded = COLS.length + 1; reportErr('Could not load the books: ' + (e.message || e)); }
  clearTimeout(timer); onChange();
}
function subscribe() {
  if (channel) return;
  channel = S.sb.channel('records-live').on('postgres_changes', { event: '*', schema: 'public', table: T_REC }, p => {
    const r = p.new && p.new.col ? p.new : p.old; if (!r) return;
    if (r.col === 'settings') { if (p.eventType !== 'DELETE') S.settings = { ...DEFAULTS, ...p.new.data }; onChange(); return; }
    if (!S[r.col]) return; const i = S[r.col].findIndex(x => x.id === r.id);
    if (p.eventType === 'DELETE') { if (i >= 0) S[r.col].splice(i, 1); }
    else { const o = { ...p.new.data, id: p.new.id }; if (i >= 0) S[r.col][i] = o; else S[r.col].push(o); }
    onChange();
  }).subscribe();
}
async function loadStaff() { const { data } = await S.sb.from(T_PROF).select('id,email,name,role,created_at,last_seen').order('created_at'); S.staff = data || []; onChange(); }
function errText(e) { const m = e?.message || String(e); return /only the admin/i.test(m) ? 'Only the admin can change saved records' : /row-level security|permission/i.test(m) ? 'Your role is not allowed to do that' : m; }
/* workers (clerk) may only move a saved record forward; the database enforces the same list */
const PROGRESS_KEYS = { trips: ['status', 'end', 'pod', 'odoEnd', 'dn'], runs: ['status', 'departed', 'arrived', 'borderIn', 'borderOut', 'loc', 'locAt', 'hist'], yango: ['loc', 'locAt', 'status'], vehicles: ['odo'], docs: ['status'] };
function workerMayChange(col, prev, obj) {
  if (S.role !== 'clerk') return true; const ok = PROGRESS_KEYS[col]; if (!ok || (col === 'docs' && prev.kind !== 'waybill')) return false;
  const keys = new Set([...Object.keys(prev), ...Object.keys(obj)]); keys.delete('updatedAt'); keys.delete('id');
  return [...keys].every(k => ok.includes(k) || JSON.stringify(prev[k] ?? null) === JSON.stringify(obj[k] ?? null));
}
/* app errors and slow loads go to the admin's Team activity page (pe_error, at most 5 a minute per person) */
const reportErr = what => { try { if (S.sb && S.me) S.sb.rpc('pe_error', { what: String(what).slice(0, 300) }).then(() => { }, () => { }); } catch { } };
addEventListener('error', e => { if (e.message) reportErr(`${e.message} (${String(e.filename || '').split('/').pop()}:${e.lineno || ''})`); });
addEventListener('unhandledrejection', e => reportErr('Unfinished task: ' + (e.reason?.message || e.reason || '')));
const denied = what => { try { S.sb && S.sb.rpc('pe_denied', { what: String(what).slice(0, 160) }).then(() => { }, () => { }); } catch { } };
async function put(col, obj) {
  if (!S.canWrite) { toast('Your role is view-only'); return false; }
  obj = clean(obj); const prev = S[col].find(x => x.id === obj.id); obj.updatedAt = new Date().toISOString();
  if (!prev) { if (!obj.createdAt) obj.createdAt = obj.updatedAt; if (S.me && !obj.by) obj.by = S.me; }
  if (prev && !workerMayChange(col, prev, { ...obj, updatedAt: prev.updatedAt })) { toast('Only the admin can change saved records'); denied('Tried to change ' + col + ' ' + (prev.no || prev.reg || prev.name || obj.id)); return false; }
  const i = S[col].findIndex(x => x.id === obj.id); if (i >= 0) S[col][i] = obj; else S[col].push(obj); onChange();
  const { id, ...body } = obj;
  const { error } = prev ? await S.sb.from(T_REC).upsert({ col, id, data: body }) : await S.sb.from(T_REC).insert({ col, id, data: body });
  if (error) { toast('Not saved — ' + errText(error)); if (/row-level security|permission|only the admin/i.test(error.message || '')) denied('Save refused: ' + col + ' ' + (obj.no || obj.reg || obj.name || id)); const j = S[col].findIndex(x => x.id === id); if (prev) S[col][j] = prev; else S[col].splice(j, 1); onChange(); return false; }
  return true;
}
async function del(col, id) {
  if (!can('delete') && col !== 'log') { const x = S[col].find(x => x.id === id); toast('Only the admin can delete'); denied('Tried to delete ' + col + ' ' + (x?.no || x?.reg || x?.name || id)); return; }
  const prev = S[col].find(x => x.id === id); S[col] = S[col].filter(x => x.id !== id); onChange();
  const { error } = await S.sb.from(T_REC).delete().eq('col', col).eq('id', id);
  if (error) { if (prev) S[col].push(prev); toast('Not deleted — ' + errText(error)); onChange(); }
}
async function saveSettings(patch) {
  if (!can('settings')) { toast('Only an admin can change settings'); return; }
  S.settings = { ...S.settings, ...patch }; onChange();
  const { error } = await S.sb.from(T_REC).upsert({ col: 'settings', id: 'main', data: clean(S.settings) });
  if (error) toast('Settings not saved — ' + errText(error));
}
function logIt(action, ref) {
  if (!S.canWrite) return;
  put('log', { id: uid(), at: new Date().toISOString(), action, ref: ref || '', who: S.profile?.name || S.profile?.email || '' });
  if (S.log.length > 400 && can('delete')) { const old = [...S.log].sort((a, b) => a.at.localeCompare(b.at)).slice(0, S.log.length - 400); old.forEach(o => del('log', o.id)); }
}

/* ---------- numbering ---------- */
function nextNo(kind, date) {
  const k = KINDS[kind], y = (date || today()).slice(0, 4), pre = (S.settings['pre_' + kind] || k.p) + '-' + y + '-';
  let max = 0; S.docs.forEach(d => { if (d.kind === kind && d.no && d.no.startsWith(pre)) max = Math.max(max, parseInt(d.no.slice(pre.length)) || 0); });
  return pre + String(max + 1).padStart(4, '0');
}

/* ---------- document maths ---------- */
function totals(d) {
  const vr = d.vatRate ?? (S.settings.vatRegistered ? S.settings.vatRate : 0);
  let sub = 0, taxable = 0; const byAcc = {};
  (d.items || []).forEach(it => { const n = r2((+it.qty || 0) * (+it.rate || 0)); sub += n; if (it.vat !== false) taxable += n; const a = it.acc || '4000'; byAcc[a] = (byAcc[a] || 0) + n; });
  sub = r2(sub); const disc = r2(Math.min(+d.discount || 0, sub)); const f = sub ? (sub - disc) / sub : 1;
  const net = r2(sub - disc), vat = r2(taxable * f * vr / 100), total = r2(net + vat);
  Object.keys(byAcc).forEach(a => byAcc[a] = r2(byAcc[a] * f));
  return { sub, disc, net, vat, total, vr, byAcc };
}
const fx = d => (d.currency && d.currency !== 'ZMW') ? (+d.fx || S.settings.usdRate || 1) : 1;
const docsOf = kind => S.docs.filter(d => d.kind === kind);
const byId = (col, id) => S[col].find(x => x.id === id);
const clientName = id => byId('clients', id)?.name || '—';
function paidOn(inv) {
  let p = 0;
  S.docs.forEach(d => {
    if (d.void) return;
    if (d.kind === 'receipt') (d.alloc || []).forEach(a => { if (a.inv === inv.id) p += +a.amt || 0; });
    if (d.kind === 'credit' && d.inv === inv.id) p += totals(d).total;
  });
  return r2(p);
}
function invState(inv) {
  if (inv.void) return { k: 'void', t: 'Void', c: 'p-mut', bal: 0 };
  const t = totals(inv).total, p = paidOn(inv), bal = r2(t - p);
  if (bal <= 0.004) return { k: 'paid', t: 'Paid', c: 'p-ok', bal: 0, paid: p, total: t };
  const od = inv.due && inv.due < today();
  if (p > 0) return { k: od ? 'overdue' : 'part', t: od ? 'Overdue · part-paid' : 'Part-paid', c: od ? 'p-bad' : 'p-info', bal, paid: p, total: t };
  return { k: od ? 'overdue' : 'open', t: od ? 'Overdue' : (inv.sent ? 'Sent' : 'Unpaid'), c: od ? 'p-bad' : 'p-warn', bal, paid: p, total: t };
}
function quoteState(q) {
  if (q.void) return { t: 'Void', c: 'p-mut' };
  if (q.converted) return { t: 'Invoiced', c: 'p-ok' };
  if (q.status === 'accepted') return { t: 'Accepted', c: 'p-ok' };
  if (q.status === 'declined') return { t: 'Declined', c: 'p-mut' };
  if (q.due && q.due < today()) return { t: 'Expired', c: 'p-bad' };
  return { t: q.sent ? 'Sent' : 'Draft', c: q.sent ? 'p-info' : 'p-warn' };
}
const WB_ST = { scheduled: ['Scheduled', 'p-warn'], transit: ['In transit', 'p-info'], delivered: ['Delivered', 'p-ok'], invoiced: ['Invoiced', 'p-mut'] };
function wbState(w) { if (w.void) return { t: 'Void', c: 'p-mut' }; if (w.converted) return { t: 'Invoiced', c: 'p-ok' }; const s = WB_ST[w.status || 'scheduled']; return { t: s[0], c: s[1] }; }

/* ---------- double entry ---------- */
function entries() {
  const E = [];
  S.docs.forEach(d => {
    if (d.void) return;
    const r = fx(d);
    if (d.kind === 'invoice') {
      const t = totals(d); const L = [{ a: '1100', dr: t.total * r }];
      Object.entries(t.byAcc).forEach(([a, v]) => L.push({ a, cr: v * r })); if (t.vat) L.push({ a: '2100', cr: t.vat * r });
      E.push({ date: d.date, ref: d.no, src: d.id, memo: 'Invoice · ' + clientName(d.client), L });
    } else if (d.kind === 'credit') {
      const t = totals(d); const L = [{ a: '1100', cr: t.total * r }];
      Object.entries(t.byAcc).forEach(([a, v]) => L.push({ a, dr: v * r })); if (t.vat) L.push({ a: '2100', dr: t.vat * r });
      E.push({ date: d.date, ref: d.no, src: d.id, memo: 'Credit note · ' + clientName(d.client), L });
    } else if (d.kind === 'receipt') {
      const a = (PAY[d.method] || PAY.bank)[0], amt = +d.amount * r;
      const L = [{ a, dr: amt }]; if (+d.charges) { L.push({ a: '5100', dr: +d.charges * r }); }
      L.push({ a: d.deposit ? '2400' : '1100', cr: amt + (+d.charges || 0) * r });
      E.push({ date: d.date, ref: d.no, src: d.id, memo: 'Receipt · ' + clientName(d.client), L });
    }
  });
  S.expenses.forEach(x => {
    if (x.void) return;
    const net = r2(+x.amount - (+x.vat || 0));
    const credit = x.paidFrom === 'credit';
    const L = [{ a: x.cat || '5140', dr: net }]; if (+x.vat) L.push({ a: '1200', dr: +x.vat });
    L.push({ a: credit ? '2000' : (PAY[x.paidFrom] || PAY.cash)[0], cr: +x.amount });
    E.push({ date: x.date, ref: x.ref || 'EXP', src: x.id, memo: acc(x.cat)[1] + (x.vendor ? ' · ' + x.vendor : ''), L, exp: 1 });
    if (credit && x.settled) E.push({ date: x.settled, ref: x.ref || 'PAY', src: x.id, memo: 'Supplier paid · ' + (x.vendor || ''), L: [{ a: '2000', dr: +x.amount }, { a: (PAY[x.settledFrom] || PAY.bank)[0], cr: +x.amount }] });
  });
  S.journals.forEach(j => { if (!j.void) E.push({ date: j.date, ref: j.no || 'JNL', src: j.id, memo: j.memo || 'Journal', L: j.lines.map(l => ({ a: l.a, dr: +l.dr || 0, cr: +l.cr || 0 })), jnl: 1 }); });
  E.forEach(e => e.L.forEach(l => { l.dr = r2(l.dr || 0); l.cr = r2(l.cr || 0); }));
  return E.sort((a, b) => (a.date || '').localeCompare(b.date || ''));
}
function balances(from, to) {
  const B = {};
  entries().forEach(e => { if ((from && e.date < from) || (to && e.date > to)) return; e.L.forEach(l => { B[l.a] = B[l.a] || { dr: 0, cr: 0 }; B[l.a].dr += l.dr; B[l.a].cr += l.cr; }); });
  return B;
}
const natural = (code, b) => { const t = acc(code)[2]; const v = b ? b.dr - b.cr : 0; return r2(['asset', 'expense'].includes(t) ? v : -v); };
function pnl(from, to) {
  const B = balances(from, to); const inc = [], exp = [];
  allAccounts().forEach(([c, n, t]) => { const v = natural(c, B[c]); if (!v) return; if (t === 'income') inc.push([c, n, v]); if (t === 'expense') exp.push([c, n, v]); });
  const ti = r2(inc.reduce((s, x) => s + x[2], 0)), te = r2(exp.reduce((s, x) => s + x[2], 0));
  return { inc, exp, ti, te, np: r2(ti - te) };
}
function balanceSheet(asAt) {
  const B = balances(null, asAt); const g = { asset: [], liability: [], equity: [] };
  allAccounts().forEach(([c, n, t]) => { if (!g[t]) return; const v = natural(c, B[c]); if (v) g[t].push([c, n, v]); });
  const earn = pnl(null, asAt).np; g.equity.push(['', 'Profit to date (unclosed)', earn]);
  const sum = a => r2(a.reduce((s, x) => s + x[2], 0));
  return { ...g, ta: sum(g.asset), tl: sum(g.liability), te: sum(g.equity) };
}
function vatReport(from, to) {
  let out = 0, inp = 0, sales = 0, purch = 0;
  S.docs.forEach(d => { if (d.void || d.date < from || d.date > to) return; const t = totals(d), r = fx(d); if (d.kind === 'invoice') { out += t.vat * r; sales += t.net * r; } if (d.kind === 'credit') { out -= t.vat * r; sales -= t.net * r; } });
  S.expenses.forEach(x => { if (x.void || x.date < from || x.date > to) return; inp += +x.vat || 0; purch += +x.amount - (+x.vat || 0); });
  return { out: r2(out), inp: r2(inp), sales: r2(sales), purch: r2(purch), due: r2(out - inp) };
}
function aging(asAt = today()) {
  const rows = {};
  docsOf('invoice').forEach(inv => {
    const s = invState(inv); if (!s.bal || s.k === 'void') return; const age = inv.due ? daysBetween(inv.due, asAt) : 0;
    const b = age <= 0 ? 0 : age <= 30 ? 1 : age <= 60 ? 2 : age <= 90 ? 3 : 4; const r = fx(inv);
    rows[inv.client] = rows[inv.client] || [0, 0, 0, 0, 0, 0]; rows[inv.client][b] += s.bal * r; rows[inv.client][5] += s.bal * r;
  });
  return Object.entries(rows).map(([c, v]) => ({ c, v: v.map(r2) })).sort((a, b) => b.v[5] - a.v[5]);
}
function clientBalance(cid) {
  let b = 0; S.docs.forEach(d => { if (d.void || d.client !== cid) return; const r = fx(d); if (d.kind === 'invoice') b += totals(d).total * r; if (d.kind === 'credit') b -= totals(d).total * r; if (d.kind === 'receipt' && !d.deposit) b -= (+d.amount + (+d.charges || 0)) * r; });
  return r2(b);
}
function statement(cid, from, to) {
  const rows = []; let open = 0;
  S.docs.filter(d => !d.void && d.client === cid && ['invoice', 'credit', 'receipt'].includes(d.kind) && !(d.kind === 'receipt' && d.deposit)).sort((a, b) => a.date.localeCompare(b.date) || (a.no || '').localeCompare(b.no || '')).forEach(d => {
    const r = fx(d); const amt = d.kind === 'invoice' ? totals(d).total * r : d.kind === 'credit' ? -totals(d).total * r : -(+d.amount + (+d.charges || 0)) * r;
    if (from && d.date < from) { open += amt; return; } if (to && d.date > to) return;
    rows.push({ date: d.date, no: d.no, kind: d.kind, dr: amt > 0 ? r2(amt) : 0, cr: amt < 0 ? r2(-amt) : 0 });
  });
  let run = r2(open); rows.forEach(x => { run = r2(run + x.dr - x.cr); x.bal = run; });
  return { open: r2(open), rows, close: run };
}
function truckPL(from, to) {
  return S.vehicles.map(v => {
    let rev = 0, cost = 0, fuel = 0, trips = 0, litres = 0;
    S.docs.forEach(d => { if (d.void || d.date < from || d.date > to) return; const r = fx(d); const t = totals(d); const f = t.sub ? t.net / t.sub : 1;
      (d.items || []).forEach(it => { if (it.veh !== v.id) return; const n = (+it.qty || 0) * (+it.rate || 0) * f * r; if (d.kind === 'invoice') rev += n; if (d.kind === 'credit') rev -= n; }); });
    S.docs.forEach(d => { if (d.kind === 'waybill' && !d.void && d.veh === v.id && d.date >= from && d.date <= to) trips++; });
    S.expenses.forEach(x => { if (x.void || x.veh !== v.id || x.date < from || x.date > to) return; const n = +x.amount - (+x.vat || 0); cost += n; if (x.cat === '5000') { fuel += n; litres += +x.litres || 0; } });
    return { v, rev: r2(rev), cost: r2(cost), fuel: r2(fuel), litres, trips, margin: r2(rev - cost) };
  }).sort((a, b) => b.margin - a.margin);
}
function alerts() {
  const out = [], t = today();
  S.vehicles.forEach(v => [['insExp', 'Insurance'], ['taxExp', 'Road tax'], ['fitExp', 'Fitness certificate'], ['permitExp', 'Permit']].forEach(([k, n]) => {
    if (!v[k]) return; const d = daysBetween(t, v[k]); if (d <= 30) out.push({ lvl: d < 0 ? 'bad' : 'warn', text: `${v.reg} · ${n} ${d < 0 ? 'expired ' + fDate(v[k]) : 'expires in ' + d + ' day' + (d === 1 ? '' : 's')}`, veh: v.id });
  }));
  S.vehicles.forEach(v => { if (v.nextService && v.odo && +v.odo >= +v.nextService - 500) out.push({ lvl: +v.odo >= +v.nextService ? 'bad' : 'warn', text: `${v.reg} · service due at ${(+v.nextService).toLocaleString()} km (now ${(+v.odo).toLocaleString()})`, veh: v.id }); });
  S.drivers.forEach(d => { if (!d.licExp) return; const n = daysBetween(t, d.licExp); if (n <= 30) out.push({ lvl: n < 0 ? 'bad' : 'warn', text: `${d.name} · driving licence ${n < 0 ? 'expired' : 'expires in ' + n + ' days'}`, drv: d.id }); });
  return out;
}

/* ---------- words ---------- */
function words(n) {
  const a = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  const b = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  const h = x => { let s = ''; if (x >= 100) { s += a[Math.floor(x / 100)] + ' hundred'; x %= 100; if (x) s += ' and '; } if (x >= 20) { s += b[Math.floor(x / 10)]; if (x % 10) s += '-' + a[x % 10]; } else if (x) s += a[x]; return s; };
  if (!n) return 'zero'; const sc = ['', ' thousand', ' million', ' billion']; let out = [], i = 0;
  while (n > 0) { const c = n % 1000; if (c) out.unshift(h(c) + sc[i]); n = Math.floor(n / 1000); i++; }
  return out.join(', ');
}
function amountWords(v, c = 'ZMW') {
  const whole = Math.floor(Math.abs(v) + 1e-9), cents = Math.round((Math.abs(v) - whole) * 100);
  const U = { ZMW: ['Kwacha', 'Ngwee'], USD: ['US Dollars', 'Cents'], ZAR: ['Rand', 'Cents'] }[c] || [c, 'cents'];
  const s = words(whole) + ' ' + U[0] + (cents ? ' and ' + words(cents) + ' ' + U[1] : ' only');
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/* ---------- csv ---------- */
/* links typed by staff: only real web addresses, never javascript: or data: */
const safeUrl = u => { try { const x = new URL(String(u || '').trim()); return /^https?:$/.test(x.protocol) ? x.href : ''; } catch { return ''; } };
/* spreadsheet formula injection guard for CSV exports */
const csvCell = v => { const s = String(v ?? ''); return /^[=+\-@\t\r]/.test(s) && !/^-?\d+(\.\d+)?$/.test(s) ? "'" + s : s; };
const csv = rows => rows.map(r => r.map(v => { const s = csvCell(v); return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; }).join(',')).join('\n');
