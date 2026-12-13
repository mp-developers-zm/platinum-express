/* Platinum Books — interface */
'use strict';
const IC = {
  home: '<path d="M3 11.5 12 4l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
  quote: '<path d="M7 3h7l5 5v12a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
  pro: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
  inv: '<path d="M6 2h12v20l-3-2-3 2-3-2-3 2z"/><path d="M9 7h6M9 11h6M9 15h3"/>',
  rct: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
  crn: '<path d="M6 2h12v20l-3-2-3 2-3-2-3 2z"/><path d="M9 11h6"/>',
  truck: '<path d="M2 6h11v10H2zM13 9h4l4 4v3h-8z"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
  wb: '<path d="M4 4h16v16H4z"/><path d="M4 9h16M9 9v11"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.6 3.3-5.5 6.5-5.5s5.9 1.9 6.5 5.5"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14.6c2 .7 3.2 2.5 3.5 5.4"/>',
  exp: '<path d="M3 7h18v12H3z"/><path d="M3 11h18M7 15h3"/><path d="M6 7V5h12v2"/>',
  book: '<path d="M4 4h10a4 4 0 0 1 4 4v12H8a4 4 0 0 1-4-4z"/><path d="M4 16a4 4 0 0 1 4-4h10"/>',
  cog: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>', search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  dl: '<path d="M12 4v11m-5-5 5 5 5-5M5 20h14"/>', wa: '<path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8c-1-.4-1.9-1.3-2.3-2.3l.8-1-1-2z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>', edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/>', copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>', arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>', menu: '<path d="M4 7h16M4 12h16M4 17h16"/>', moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/>', alert: '<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17h.01"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>', out: '<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10"/>'
};
const ico = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]}</svg>`;
const NAV = [
  ['overview', 'Overview', 'home'], null, 'Sales',
  ['quotes', 'Quotations', 'quote'], ['proformas', 'Pro-formas', 'pro'], ['invoices', 'Invoices', 'inv'], ['receipts', 'Receipts', 'rct'], ['credits', 'Credit notes', 'crn'], ['clients', 'Clients', 'users'],
  null, 'Operations', ['trips', 'Trips & bookings', 'route'], ['waybills', 'Delivery notes', 'wb'], ['fleet', 'Fleet & drivers', 'truck'], ['papers', 'Documents & permits', 'doc'], ['expenses', 'Expenses', 'exp'], ['suppliers', 'Suppliers', 'store'], ['parts', 'Parts store', 'box'],
  null, 'Money', ['payroll', 'Payroll', 'pay'], ['loans', 'Loans', 'bank'],
  null, 'Insights', ['alerts', 'Alerts', 'bell'], ['reports', 'Transport reports', 'chart'],
  null, 'Accounting', ['books', 'Books & reports', 'book'], ['settings', 'Settings', 'cog']
];
const XV = {}, XACT = {}, XF = {};
const TAB_KIND = { quotes: 'quote', proformas: 'proforma', invoices: 'invoice', receipts: 'receipt', credits: 'credit', waybills: 'waybill' };
const A = { tab: 'overview', q: '', period: 'month', from: '', to: '', booksTab: 'pnl', fleetTab: 'vehicles', filt: 'all', ledger: '1010', ed: null, view: null };

/* ---------- helpers ---------- */
let toastT; function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2600); }
function confirmBox(msg, ok = 'Confirm', danger) {
  return new Promise(res => {
    const m = $('#modal'); m.innerHTML = `<div class="card" role="dialog" aria-modal="true"><h3 style="font-size:20px">${esc(msg)}</h3><div style="display:flex;gap:10px;justify-content:flex-end;margin-top:20px"><button class="btn" id="mno">Cancel</button><button class="btn ${danger ? 'dk' : 'pri'}" id="myes">${esc(ok)}</button></div></div>`;
    $('#scrim2').classList.add('on'); const done = v => { m.innerHTML = ''; $('#scrim2').classList.remove('on'); res(v); };
    $('#mno').onclick = () => done(false); $('#myes').onclick = () => done(true); $('#myes').focus();
  });
}
function openDrawer(html, wide) { const d = $('#drawer'); d.innerHTML = html; d.classList.remove('xwide'); d.classList.toggle('wide', !!wide); d.classList.add('on'); $('#scrim').classList.add('on'); setTimeout(() => (d.querySelector('[autofocus]') || d.querySelector('.inp'))?.focus(), 300); }
function closeDrawer() { $('#drawer').classList.remove('on', 'xwide'); $('#scrim').classList.remove('on'); A.ed = null; A.view = null; }
function period(key = A.period) {
  const t = today(), y = +t.slice(0, 4), m = +t.slice(5, 7);
  const ms = (yy, mm) => `${yy}-${String(mm).padStart(2, '0')}-01`, me = (yy, mm) => new Date(Date.UTC(yy, mm, 0)).toISOString().slice(0, 10);
  if (key === 'month') return [ms(y, m), me(y, m), MON[m - 1] + ' ' + y];
  if (key === 'last') { const yy = m === 1 ? y - 1 : y, mm = m === 1 ? 12 : m - 1; return [ms(yy, mm), me(yy, mm), MON[mm - 1] + ' ' + yy]; }
  if (key === 'quarter') { const q = Math.floor((m - 1) / 3); return [ms(y, q * 3 + 1), me(y, q * 3 + 3), 'Q' + (q + 1) + ' ' + y]; }
  if (key === 'year') return [y + '-01-01', y + '-12-31', 'Year ' + y];
  if (key === 'lastyear') return [(y - 1) + '-01-01', (y - 1) + '-12-31', 'Year ' + (y - 1)];
  if (key === 'all') return ['1900-01-01', '2999-12-31', 'All time'];
  return [A.from || ms(y, m), A.to || t, fDate(A.from) + ' – ' + fDate(A.to)];
}
const periodPicker = () => `<div class="seg" role="group" aria-label="Period">${[['month', 'This month'], ['last', 'Last month'], ['quarter', 'Quarter'], ['year', 'This year'], ['lastyear', 'Last year'], ['all', 'All']].map(([k, n]) => `<button data-a="period" data-k="${k}" class="${A.period === k ? 'on' : ''}">${n}</button>`).join('')}</div>`;
const clientOpts = sel => `<option value="">Choose a client…</option>${[...S.clients].sort((a, b) => a.name.localeCompare(b.name)).map(c => `<option value="${esc(c.id)}" ${c.id === sel ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}<option value="__new">+ Add a new client</option>`;
const vehOpts = sel => `<option value="">—</option>${S.vehicles.map(v => `<option value="${esc(v.id)}" ${v.id === sel ? 'selected' : ''}>${esc(v.reg)}${v.make ? ' · ' + esc(v.make) : ''}</option>`).join('')}`;
const drvOpts = sel => `<option value="">—</option>${S.drivers.map(v => `<option value="${esc(v.id)}" ${v.id === sel ? 'selected' : ''}>${esc(v.name)}</option>`).join('')}`;
const opts = (list, sel) => list.map(([v, n]) => `<option value="${esc(v)}" ${v === sel ? 'selected' : ''}>${esc(n)}</option>`).join('');
function form(el) { const o = {}; $$('[name]', el).forEach(i => { o[i.name] = i.type === 'checkbox' ? i.checked : i.value.trim(); }); return o; }
const waLink = (phone, text) => { const p = String(phone || '').replace(/\D/g, '').replace(/^0/, '260'); return `https://wa.me/${p}?text=${encodeURIComponent(text)}`; };
const pill = s => `<span class="pill ${s.c}">${esc(s.t)}</span>`;
const kpi = (l, v, s, cls = '') => `<div class="kpi ${cls}"><div class="l">${l}</div><div class="v num">${v}</div>${s ? `<div class="s">${s}</div>` : ''}</div>`;

/* ---------- shell ---------- */
function shell() {
  const od = docsOf('invoice').filter(i => invState(i).k === 'overdue').length, al = alerts().length;
  const badge = { invoices: od, alerts: al };
  $('#side').innerHTML = `<div class="brand">${MARK('nav')}<div><b>Platinum <span>Express</span></b><i>BOOKS</i></div></div>` +
    NAV.filter(n => !n || typeof n === 'string' || (!['books', 'payroll', 'loans'].includes(n[0]) || can('books')) && (n[0] !== 'settings' || can('settings'))).map(n => n === null ? '' : typeof n === 'string' ? `<div class="nav-h">${n}</div>` : `<button class="nav ${A.tab === n[0] ? 'on' : ''}" data-a="go" data-k="${n[0]}" ${A.tab === n[0] ? 'aria-current="page"' : ''}>${ico(n[2])}<span>${n[1]}</span>${badge[n[0]] ? `<span class="ct">${badge[n[0]]}</span>` : ''}</button>`).join('') +
    `<div class="side-ft"><div class="me"><span class="av">${esc((S.profile?.name || S.profile?.email || '?').slice(0, 1).toUpperCase())}</span><div style="flex:1;min-width:0"><b>${esc(S.profile?.name || '')}</b><span>${esc(ROLE_NAMES[S.role] || '')}</span></div><button class="btn ib ghost" data-a="signout" aria-label="Sign out" title="Sign out">${ico('out')}</button></div></div>`;
}
/* one broken page must not blank the whole app: show a notice there and report it; every other page keeps working */
function safeView(fn, tab) {
  try { return fn(); } catch (e) {
    reportErr(`Page "${tab}" failed: ${e.message || e}`);
    return `<div class="card pad empty"><h3>This page hit a problem</h3><p>The rest of the books still work — pick another page from the menu. The problem has been reported to the admin.</p></div>`;
  }
}
function render() {
  if (S.settings.theme === 'dark') document.documentElement.dataset.theme = 'dark'; else document.documentElement.dataset.theme = 'light';
  shell();
  if (!can('books') && ['books', 'payroll', 'loans'].includes(A.tab) || !can('settings') && A.tab === 'settings') A.tab = 'overview';
  const V = { overview, quotes: () => docList('quote'), proformas: () => docList('proforma'), invoices: () => docList('invoice'), receipts: () => docList('receipt'), credits: () => docList('credit'), waybills: () => docList('waybill'), clients, expenses, fleet, books, settings, ...XV };
  const loading = S.mode !== 'cloud' || (S.loaded < COLS.length + 1 && !S.stale);
  $('#main').innerHTML = loading ? `<div class="cr-loading" aria-busy="true"><span class="sr-only" role="status">Opening the books… loading Platinum Express records.</span><div class="row" aria-hidden="true"><i class="cr-skel"></i><i class="cr-skel"></i><i class="cr-skel"></i><i class="cr-skel"></i></div><i class="cr-skel line" aria-hidden="true"></i><i class="cr-skel line" aria-hidden="true"></i><i class="cr-skel line s" aria-hidden="true"></i></div>` : (S.stale ? `<div class="banner">${ico('alert')}<span>The books can't be reached right now — what you see may be out of date.</span></div>` : '') + safeView(V[A.tab] || overview, A.tab);
  if (A.view && $('#drawer').classList.contains('on')) refreshView();
}
const topbar = (title, actions = '') => `<div class="top"><button class="btn ib menu-b" data-a="menu" aria-label="Open menu">${ico('menu')}</button><h1>${title}</h1><span class="sp"></span>${actions}</div>`;

/* ---------- overview ---------- */
function overview() {
  const [f, t, lbl] = period('month');
  const B = balances(); const cash = natural('1000', B['1000']) + natural('1010', B['1010']) + natural('1020', B['1020']);
  const ar = natural('1100', B['1100']); const p = pnl(f, t); const vat = vatReport(f, t);
  const invM = docsOf('invoice').filter(d => !d.void && d.date >= f && d.date <= t).reduce((s, d) => s + totals(d).total * fx(d), 0);
  const colM = docsOf('receipt').filter(d => !d.void && d.date >= f && d.date <= t).reduce((s, d) => s + +d.amount * fx(d), 0);
  const expM = S.expenses.filter(x => !x.void && x.date >= f && x.date <= t).reduce((s, x) => s + +x.amount, 0);
  const overdue = docsOf('invoice').map(i => ({ i, s: invState(i) })).filter(x => x.s.k === 'overdue').sort((a, b) => a.i.due.localeCompare(b.i.due));
  const al = alerts();
  // 12 months in/out
  const now = today(); const months = []; for (let k = 11; k >= 0; k--) { let y = +now.slice(0, 4), m = +now.slice(5, 7) - k; while (m < 1) { m += 12; y--; } months.push(y + '-' + String(m).padStart(2, '0')); }
  const inn = {}, out = {}; docsOf('receipt').forEach(d => { if (!d.void) inn[d.date.slice(0, 7)] = (inn[d.date.slice(0, 7)] || 0) + +d.amount * fx(d); });
  S.expenses.forEach(x => { if (!x.void) out[x.date.slice(0, 7)] = (out[x.date.slice(0, 7)] || 0) + +x.amount; });
  const mx = Math.max(1, ...months.map(m => Math.max(inn[m] || 0, out[m] || 0)));
  const trucks = truckPL(f, t).filter(x => x.rev || x.cost).slice(0, 5); const tmax = Math.max(1, ...trucks.map(x => Math.max(x.rev, x.cost)));
  const empty = !S.docs.length && !S.expenses.length && !S.clients.length;
  return topbar(`Good ${new Date().getHours() < 12 ? 'morning' : new Date().getHours() < 17 ? 'afternoon' : 'evening'}, <b>Platinum Express</b>`, `<button class="btn" data-a="new" data-k="trip">${ico('route')}New trip</button><button class="btn" data-a="new" data-k="quote">${ico('quote')}Quote</button><button class="btn" data-a="new" data-k="receipt">${ico('rct')}Receipt</button><button class="btn pri" data-a="new" data-k="invoice">${ico('plus')}New invoice</button>`) +
    (empty ? `<div class="banner info">${ico('book')}<span>Your books are empty. Add your first client and invoice, or look around with sample data first (you can clear it in Settings).</span><span style="flex:1"></span>${can('settings') ? '<button class="btn sm" data-a="sample">Load sample data</button>' : ''}<button class="btn sm pri" data-a="new" data-k="client">Add first client</button></div>` : '') +
    `<div class="dark-card hero" style="margin-bottom:16px">${kpi('Cash &amp; bank today', money(cash), 'Cash, Stanbic and mobile money', 'big')}${kpi('Owed to you', money(ar), overdue.length ? `<span style="color:#FFB3C0">${overdue.length} overdue · ${money(overdue.reduce((s, x) => s + x.s.bal * fx(x.i), 0))}</span>` : 'Nothing overdue')}${kpi('Profit · ' + lbl, money(p.np), `Income ${kmoney(p.ti)} · costs ${kmoney(p.te)}`)}</div>
<div class="grid g4" style="margin-bottom:16px"><div class="card">${kpi('Invoiced this month', money(invM), docsOf('invoice').filter(d => !d.void && d.date >= f && d.date <= t).length + ' invoices')}</div><div class="card">${kpi('Collected this month', money(colM), docsOf('receipt').filter(d => !d.void && d.date >= f && d.date <= t).length + ' receipts')}</div><div class="card">${kpi('Spent this month', money(expM), 'Fuel, repairs, wages and more')}</div><div class="card">${kpi('VAT to ZRA this month', money(vat.due), `Output ${kmoney(vat.out)} · input ${kmoney(vat.inp)}`)}</div></div>
<div class="grid g21" style="margin-bottom:16px"><div class="card pad"><div class="sec-h"><h2>Money in and out, last 12 months</h2><span class="sp"></span><div class="legend"><span><i style="background:#5FAE33"></i>Collected</span><span><i style="background:#A9AFB6"></i>Spent</span></div></div>
<div class="bars" role="img" aria-label="Monthly money collected versus spent">${months.map(m => `<div class="c" title="${MON[+m.slice(5) - 1]}: in ${money(inn[m] || 0)}, out ${money(out[m] || 0)}"><div style="display:flex;gap:3px;align-items:flex-end;height:100%;width:100%;justify-content:center"><div class="b in" style="height:${(inn[m] || 0) / mx * 100}%;width:42%"></div><div class="b out" style="height:${(out[m] || 0) / mx * 100}%;width:42%"></div></div><div class="x">${MON[+m.slice(5) - 1].slice(0, 1)}</div></div>`).join('')}</div></div>
<div class="card pad"><div class="sec-h"><h2>Needs attention</h2></div>${(overdue.length || al.length) ? [...overdue.slice(0, 5).map(x => `<div class="list-row" style="cursor:pointer" data-a="open" data-id="${esc(x.i.id)}"><span class="dot" style="background:var(--bad)"></span><div style="flex:1"><b>${esc(x.i.no)}</b> · ${esc(clientName(x.i.client))}<div class="small mut">${daysBetween(x.i.due, today())} days overdue</div></div><b class="num nw">${money(x.s.bal, x.i.currency)}</b></div>`), ...al.slice(0, 6).map(a => `<div class="list-row"><span class="dot" style="background:var(--${a.lvl === 'bad' ? 'bad' : 'warn'})"></span><div style="flex:1">${esc(a.text)}</div></div>`)].join('') : '<div class="empty" style="padding:20px">All clear — no overdue invoices or expiring vehicle papers.</div>'}</div></div>
<div class="grid g2"><div class="card pad"><div class="sec-h"><h2>Trucks this month</h2><span class="sp"></span><button class="btn sm ghost" data-a="go" data-k="fleet" data-sub="profit">All trucks ${ico('arrow')}</button></div>${trucks.length ? trucks.map(x => `<div class="list-row"><div style="width:110px"><b>${esc(x.v.reg)}</b><div class="small mut">${esc(x.v.type || '')}</div></div><div style="flex:1;display:grid;gap:4px"><div class="meter"><i style="width:${x.rev / tmax * 100}%"></i></div><div class="meter"><i style="width:${x.cost / tmax * 100}%;background:linear-gradient(90deg,#C9CED4,#8D949C)"></i></div></div><b class="num nw" style="width:120px;text-align:right;color:${x.margin < 0 ? 'var(--bad)' : 'inherit'}">${money(x.margin)}</b></div>`).join('') : '<div class="empty" style="padding:20px">Tag invoice lines and expenses with a vehicle to see what each truck earns.</div>'}</div>
<div class="card pad"><div class="sec-h"><h2>Latest documents</h2></div>${[...S.docs].sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || '')).slice(0, 6).map(d => `<div class="list-row" style="cursor:pointer" data-a="open" data-id="${esc(d.id)}"><span class="dot" style="background:var(--g)"></span><div style="flex:1"><b>${esc(d.no)}</b> · ${esc(KINDS[d.kind].t)}<div class="small mut">${esc(clientName(d.client))} · ${fDate(d.date)}</div></div><b class="num nw">${d.kind === 'receipt' ? money(d.amount, d.currency) : d.kind === 'waybill' ? '' : money(totals(d).total, d.currency)}</b></div>`).join('') || '<div class="empty" style="padding:20px">Nothing yet.</div>'}</div></div>`;
}

/* ---------- document lists ---------- */
function docList(kind) {
  const K = KINDS[kind]; const q = A.q.toLowerCase(); const [f, t] = period();
  let L = docsOf(kind).filter(d => d.date >= f && d.date <= t);
  if (q) L = L.filter(d => [d.no, clientName(d.client), d.po, d.ref, d.from, d.to, ...(d.items || []).map(i => i.desc)].join(' ').toLowerCase().includes(q));
  const stOf = d => kind === 'invoice' ? invState(d) : kind === 'quote' || kind === 'proforma' ? quoteState(d) : kind === 'waybill' ? wbState(d) : d.void ? { t: 'Void', c: 'p-mut' } : { t: kind === 'receipt' ? 'Received' : 'Issued', c: 'p-ok' };
  if (kind === 'invoice' && A.filt !== 'all') L = L.filter(d => { const s = invState(d).k; return A.filt === 'unpaid' ? ['open', 'part', 'overdue'].includes(s) : s === A.filt; });
  L.sort((a, b) => b.date.localeCompare(a.date) || (b.no || '').localeCompare(a.no || ''));
  const amt = d => kind === 'receipt' ? +d.amount : kind === 'waybill' ? +d.charge || 0 : totals(d).total;
  const sum = L.filter(d => !d.void).reduce((s, d) => s + amt(d) * fx(d), 0);
  const extra = kind === 'invoice' ? `<div class="seg" role="group" aria-label="Status">${[['all', 'All'], ['unpaid', 'Unpaid'], ['overdue', 'Overdue'], ['paid', 'Paid']].map(([k, n]) => `<button data-a="filt" data-k="${k}" class="${A.filt === k ? 'on' : ''}">${n}</button>`).join('')}</div>` : '';
  const sub = kind === 'invoice' ? (() => { const all = docsOf('invoice').map(invState); const o = all.filter(s => ['open', 'part', 'overdue'].includes(s.k)); return `<div class="grid g4" style="margin-bottom:16px"><div class="card">${kpi('Invoiced · ' + period()[2], money(sum), L.length + ' invoices')}</div><div class="card">${kpi('Still to collect', money(o.reduce((s, x) => s + x.bal, 0)), o.length + (o.length === 1 ? ' open invoice' : ' open invoices'))}</div><div class="card">${kpi('Overdue', money(all.filter(s => s.k === 'overdue').reduce((s, x) => s + x.bal, 0)), (n => n + (n === 1 ? ' invoice' : ' invoices'))(all.filter(s => s.k === 'overdue').length))}</div><div class="card">${kpi('Average days to pay', avgDays() + ' days', 'From invoice to final receipt')}</div></div>`; })() : '';
  return topbar(K.pl, `<button class="btn" data-a="csv" data-k="${kind}">${ico('dl')}CSV</button><button class="btn pri" data-a="new" data-k="${kind}">${ico('plus')}New ${K.t.toLowerCase()}</button>`) + sub +
    `<div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:14px;align-items:center"><label class="search">${ico('search')}<input class="inp" id="q" placeholder="Search number, client, route…" value="${esc(A.q)}" aria-label="Search"></label>${periodPicker()}${extra}</div>
<div class="card" style="padding:4px">${L.length ? `<div class="tw"><table class="stack"><thead><tr><th>Number</th><th>Date</th><th>Client</th>${kind === 'waybill' ? '<th>Route</th><th>Truck</th>' : kind === 'invoice' ? '<th>Due</th>' : kind === 'receipt' ? '<th>Method</th>' : ''}<th>Status</th><th class="r">${kind === 'invoice' ? 'Total / balance' : kind === 'waybill' ? 'Charge' : 'Amount'}</th></tr></thead><tbody>${L.map(d => {
      const s = stOf(d); const v = byId('vehicles', d.veh);
      return `<tr class="row" data-a="open" data-id="${esc(d.id)}" tabindex="0"><td><b class="num">${esc(d.no)}</b></td><td class="nw">${fDate(d.date)}</td><td>${esc(clientName(d.client))}</td>${kind === 'waybill' ? `<td>${esc(d.from || '')} → ${esc(d.to || '')}</td><td>${esc(v?.reg || '')}</td>` : kind === 'invoice' ? `<td class="nw">${fDate(d.due)}</td>` : kind === 'receipt' ? `<td>${esc((PAY[d.method] || PAY.bank)[1])}</td>` : ''}<td>${pill(s)}</td><td class="r num nw"><b>${amt(d) ? money(amt(d), d.currency) : '—'}</b>${kind === 'invoice' && s.bal && s.k !== 'void' && s.paid ? `<div class="small mut">${money(s.bal, d.currency)} left</div>` : ''}</td></tr>`;
    }).join('')}</tbody><tfoot><tr><td colspan="${kind === 'waybill' ? 5 : 4}">${L.length} ${K.pl.toLowerCase()}</td><td class="r num nw" colspan="2">${money(sum)}</td></tr></tfoot></table></div>` : `<div class="empty"><h3>No ${K.pl.toLowerCase()} ${A.q ? 'match' : 'in ' + period()[2]}</h3><p>${A.q ? 'Try another search.' : 'Change the period above, or create one now.'}</p><button class="btn pri" data-a="new" data-k="${kind}">${ico('plus')}New ${K.t.toLowerCase()}</button></div>`}</div>`;
}
function avgDays() {
  const ds = []; docsOf('invoice').forEach(inv => { if (invState(inv).k !== 'paid') return; let last = ''; S.docs.forEach(r => { if (r.kind === 'receipt' && !r.void && (r.alloc || []).some(a => a.inv === inv.id) && r.date > last) last = r.date; }); if (last) ds.push(Math.max(0, daysBetween(inv.date, last))); });
  return ds.length ? Math.round(ds.reduce((a, b) => a + b, 0) / ds.length) : '—';
}

/* ---------- document editor (quote / proforma / invoice / credit) ---------- */
function blankDoc(kind, client) {
  const s = S.settings, d = today();
  return { id: uid(), kind, no: '', date: d, due: kind === 'quote' || kind === 'proforma' ? addDays(d, +s.quoteDays || 14) : kind === 'invoice' ? addDays(d, +(byId('clients', client)?.days || s.payDays || 30)) : '', client: client || '', currency: s.currency || 'ZMW', fx: s.usdRate, vatRate: s.vatRegistered ? +s.vatRate : 0, discount: 0, items: [{ desc: '', qty: 1, unit: 'trip', rate: '', acc: '4000', veh: '', vat: true }], notes: '', terms: '', po: '' };
}
function editDoc(d) {
  A.ed = clean(d); const K = KINDS[d.kind];
  if (d.kind === 'receipt') return editReceipt(); if (d.kind === 'waybill') return editWaybill();
  const isC = d.kind === 'credit';
  openDrawer(`<div class="dh"><h2>${d.no ? 'Edit ' + esc(d.no) : 'New ' + esc(K.t.toLowerCase())}</h2><span class="sp"></span><button class="btn ib ghost" data-a="close" aria-label="Close">${ico('x')}</button></div>
<div class="db" id="edf"><div class="fg"><label class="f w2">Client<select class="inp" name="client" id="edClient" autofocus>${clientOpts(d.client)}</select></label>
<label class="f">${d.kind === 'quote' || d.kind === 'proforma' ? 'Quote date' : 'Date'}<input class="inp" type="date" name="date" value="${esc(d.date)}"></label>
${isC ? `<label class="f">Against invoice<select class="inp" name="inv">${opts([['', '—'], ...docsOf('invoice').filter(i => !i.void && (!d.client || i.client === d.client)).map(i => [i.id, i.no + ' · ' + money(totals(i).total, i.currency)])], d.inv)}</select></label>` : `<label class="f">${d.kind === 'invoice' ? 'Due date' : 'Valid until'}<input class="inp" type="date" name="due" value="${esc(d.due)}"></label>`}
<label class="f">Order / PO no.<input class="inp" name="po" value="${esc(d.po || '')}" placeholder="Optional"></label>
<label class="f">Currency<select class="inp" name="currency" id="edCur">${opts([['ZMW', 'Kwacha (ZMW)'], ['USD', 'US Dollar (USD)'], ['ZAR', 'Rand (ZAR)']], d.currency)}</select></label>
<label class="f ${d.currency === 'ZMW' ? 'hide' : ''}" id="fxw">Rate to ZMW<input class="inp" type="number" step="0.0001" name="fx" value="${esc(d.fx || S.settings.usdRate)}"></label>
<label class="f">VAT rate %<input class="inp" type="number" step="0.01" name="vatRate" value="${esc(d.vatRate)}"></label>${isC ? '' : `<label class="f">Stamp<select class="inp" name="stamp">${opts(STAMP_OPTS, d.stamp || 'auto')}</select></label>`}</div>
<h3 style="margin:22px 0 8px;font-size:17px">Lines</h3><div class="tw"><table class="lines"><thead><tr><th style="min-width:220px">Description</th><th>Service</th><th>Vehicle</th><th style="width:80px">Qty</th><th style="width:90px">Unit</th><th style="width:130px">Rate</th><th>VAT</th><th class="r">Amount</th><th></th></tr></thead><tbody id="lines"></tbody></table></div>
<div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap"><button class="btn sm" data-a="addline">${ico('plus')}Add line</button>${['Haulage: Lusaka → Ndola', 'Truck hire per day', 'Tipper hire per load', 'Excavator hire per hour', 'Fuel tanker transport per litre'].map(p => `<button class="btn sm" data-a="preset" data-k="${esc(p)}">${esc(p)}</button>`).join('')}</div>
<div class="fg" style="margin-top:16px"><label class="f">Discount (amount)<input class="inp" type="number" step="0.01" name="discount" value="${esc(d.discount || 0)}"></label><label class="f w2">Notes on the document<input class="inp" name="notes" value="${esc(d.notes || '')}" placeholder="e.g. 3 trucks, 30 t each"></label>
<label class="f wf">Terms<textarea class="inp" name="terms" placeholder="${esc(d.kind === 'quote' ? S.settings.quoteTerms : S.settings.terms)}">${esc(d.terms || '')}</textarea></label></div>
<div class="etot" id="edTot"></div></div>
<div class="df"><span class="small mut" id="edMsg"></span><span class="sp"></span><button class="btn" data-a="close">Cancel</button><button class="btn pri" data-a="savedoc">Save ${esc(K.t.toLowerCase())}</button></div>`, true);
  drawLines(); edTotals(); attachPreview();
}
function drawLines() {
  const d = A.ed; $('#lines').innerHTML = d.items.map((it, i) => `<tr data-i="${i}"><td><input class="inp" data-f="desc" value="${esc(it.desc)}" placeholder="What you are charging for" aria-label="Description"><input class="inp" data-f="note" value="${esc(it.note || '')}" placeholder="Detail (optional)" style="margin-top:4px;min-height:34px;font-size:13.5px" aria-label="Detail"></td>
<td><select class="inp" data-f="acc" aria-label="Service">${opts(SERVICES, it.acc)}</select></td><td><select class="inp" data-f="veh" aria-label="Vehicle">${vehOpts(it.veh)}</select></td>
<td><input class="inp" type="number" step="any" data-f="qty" value="${esc(it.qty)}" aria-label="Quantity"></td><td><input class="inp" data-f="unit" value="${esc(it.unit || '')}" list="units" aria-label="Unit"></td><td><input class="inp" type="number" step="0.01" data-f="rate" value="${esc(it.rate)}" aria-label="Rate"></td>
<td style="text-align:center"><input type="checkbox" data-f="vat" ${it.vat !== false ? 'checked' : ''} aria-label="VAT applies" style="width:20px;height:20px"></td><td class="r num nw" data-amt>${money((+it.qty || 0) * (+it.rate || 0), d.currency)}</td>
<td><button class="btn ib ghost" data-a="rmline" data-i="${i}" aria-label="Remove line">${ico('trash')}</button></td></tr>`).join('');
}
function edTotals() { const d = A.ed; Object.assign(d, pickEd()); const t = totals(d); $('#edTot').innerHTML = `<div><span>Subtotal</span><b class="num">${money(t.sub, d.currency)}</b></div>${t.disc ? `<div><span>Discount</span><b class="num">− ${money(t.disc, d.currency)}</b></div>` : ''}<div><span>VAT ${t.vr}%</span><b class="num">${money(t.vat, d.currency)}</b></div><div class="gt"><span>Total</span><span class="num">${money(t.total, d.currency)}</span></div>`; }
function pickEd() {
  const f = form($('#edf')); const o = {};
  ['client', 'date', 'due', 'po', 'currency', 'notes', 'terms', 'inv', 'stamp'].forEach(k => { if (k in f) o[k] = f[k]; });
  ['fx', 'vatRate', 'discount'].forEach(k => { if (k in f) o[k] = +f[k] || 0; });
  return o;
}
async function saveDoc() {
  const d = A.ed; Object.assign(d, pickEd());
  d.items = d.items.filter(i => i.desc || +i.rate);
  if (!d.client) { $('#edMsg').textContent = 'Choose a client first.'; return; }
  if (!d.items.length) { $('#edMsg').textContent = 'Add at least one line.'; return; }
  const c = byId('clients', d.client); d.cs = c ? { name: c.name, contact: c.contact, address: c.address, phone: c.phone, email: c.email, tpin: c.tpin } : d.cs;
  const isNew = !d.no; if (isNew) d.no = nextNo(d.kind, d.date);
  await put('docs', d); logIt((isNew ? 'Created ' : 'Edited ') + KINDS[d.kind].t.toLowerCase(), d.no);
  toast(d.no + ' saved'); viewDoc(d.id);
}

/* ---------- receipt editor ---------- */
function editReceipt() {
  const d = A.ed;
  openDrawer(`<div class="dh"><h2>${d.no ? 'Edit ' + esc(d.no) : 'Record a payment'}</h2><span class="sp"></span><button class="btn ib ghost" data-a="close" aria-label="Close">${ico('x')}</button></div>
<div class="db" id="edf"><div class="fg"><label class="f w2">Received from<select class="inp" name="client" id="rcClient" autofocus>${clientOpts(d.client)}</select></label><label class="f">Date<input class="inp" type="date" name="date" value="${esc(d.date)}"></label>
<label class="f">Method<select class="inp" name="method">${opts(Object.entries(PAY).map(([k, v]) => [k, v[1]]), d.method || 'bank')}</select></label><label class="f">Amount received<input class="inp" type="number" step="0.01" name="amount" id="rcAmt" value="${esc(d.amount || '')}" placeholder="0.00"></label>
<label class="f">Currency<select class="inp" name="currency">${opts([['ZMW', 'ZMW'], ['USD', 'USD'], ['ZAR', 'ZAR']], d.currency || 'ZMW')}</select></label><label class="f">Rate to ZMW<input class="inp" type="number" step="0.0001" name="fx" value="${esc(d.fx || S.settings.usdRate)}"></label>
<label class="f">Bank / transaction ref<input class="inp" name="ref" value="${esc(d.ref || '')}" placeholder="e.g. FT2633…"></label><label class="f">Bank charges deducted<input class="inp" type="number" step="0.01" name="charges" value="${esc(d.charges || '')}" placeholder="0.00"></label><label class="f">Stamp<select class="inp" name="stamp">${opts([['auto', 'Payment-received seal'], ['paid', 'PAID stamp'], ['none', 'No stamp']], d.stamp || 'auto')}</select></label>
<label class="f wf">What it was for (shows on receipt)<input class="inp" name="memo" value="${esc(d.memo || '')}" placeholder="e.g. Payment on account"></label>
<label class="f" style="flex-direction:row;align-items:center;gap:10px"><input type="checkbox" name="deposit" ${d.deposit ? 'checked' : ''} style="width:20px;height:20px"> Advance deposit (not for an invoice yet)</label></div>
<div class="sec-h" style="margin-top:22px"><h2>Apply to invoices</h2><span class="sp"></span><button class="btn sm" data-a="autoalloc">Apply oldest first</button></div><div id="alloc"></div></div>
<div class="df"><span class="small mut" id="edMsg"></span><span class="sp"></span><button class="btn" data-a="close">Cancel</button><button class="btn pri" data-a="savercpt">Save receipt</button></div>`);
  drawAlloc(); attachPreview();
}
function drawAlloc() {
  const d = A.ed; const cid = $('#rcClient')?.value || d.client;
  const open = docsOf('invoice').filter(i => i.client === cid && !i.void && (invState(i).bal > 0 || (d.alloc || []).some(a => a.inv === i.id))).sort((a, b) => a.date.localeCompare(b.date));
  const cur = a => (d.alloc || []).find(x => x.inv === a)?.amt || '';
  $('#alloc').innerHTML = !cid ? '<p class="mut">Choose who paid to see their open invoices.</p>' : open.length ? `<table><thead><tr><th>Invoice</th><th>Date</th><th class="r">Balance</th><th style="width:160px">Apply</th></tr></thead><tbody>${open.map(i => { const own = +cur(i.id) || 0; return `<tr><td><b>${esc(i.no)}</b></td><td>${fDate(i.date)}</td><td class="r num">${money(invState(i).bal + own, i.currency)}</td><td><input class="inp" type="number" step="0.01" data-alloc="${esc(i.id)}" data-max="${invState(i).bal + own}" value="${esc(cur(i.id))}" aria-label="Amount for ${esc(i.no)}"></td></tr>`; }).join('')}</tbody></table><p class="small mut" id="allocSum"></p>` : '<p class="mut">This client has no unpaid invoices — the payment will be held on their account.</p>';
  allocSum(); schedulePreview();
}
function allocSum() { const s = $$('[data-alloc]').reduce((t, i) => t + (+i.value || 0), 0); const a = +($('#rcAmt')?.value) || 0; const e = $('#allocSum'); if (e) e.textContent = `Applied ${money(s)} of ${money(a)}${a - s > 0.004 ? ' · ' + money(a - s) + ' stays as credit on account' : a - s < -0.004 ? ' · more than received!' : ''}`; }
async function saveReceipt() {
  const d = A.ed; const f = form($('#edf'));
  Object.assign(d, { client: f.client, date: f.date, method: f.method, amount: r2(f.amount), currency: f.currency, fx: +f.fx || 1, ref: f.ref, charges: r2(f.charges), memo: f.memo, deposit: f.deposit, stamp: f.stamp });
  d.alloc = d.deposit ? [] : $$('[data-alloc]').map(i => ({ inv: i.dataset.alloc, amt: r2(i.value) })).filter(a => a.amt > 0);
  if (!d.client) return $('#edMsg').textContent = 'Choose who paid.';
  if (!(d.amount > 0)) return $('#edMsg').textContent = 'Enter the amount received.';
  if (d.alloc.reduce((s, a) => s + a.amt, 0) - d.amount > 0.004) return $('#edMsg').textContent = 'You applied more than was received.';
  const c = byId('clients', d.client); d.cs = c ? { name: c.name, contact: c.contact, address: c.address, phone: c.phone, email: c.email, tpin: c.tpin } : d.cs;
  const isNew = !d.no; if (isNew) d.no = nextNo('receipt', d.date);
  await put('docs', d); logIt((isNew ? 'Recorded ' : 'Edited ') + 'receipt', d.no); toast('Receipt ' + d.no + ' saved'); viewDoc(d.id);
}

/* ---------- waybill editor ---------- */
function editWaybill() {
  const d = A.ed; d.cargo = d.cargo?.length ? d.cargo : [{ desc: '', qty: '', unit: 't', weight: '', seal: '' }];
  openDrawer(`<div class="dh"><h2>${d.no ? 'Edit ' + esc(d.no) : 'New delivery note'}</h2><span class="sp"></span><button class="btn ib ghost" data-a="close" aria-label="Close">${ico('x')}</button></div>
<div class="db" id="edf"><div class="fg"><label class="f w2">Client<select class="inp" name="client" autofocus>${clientOpts(d.client)}</select></label><label class="f">Dispatch date<input class="inp" type="date" name="date" value="${esc(d.date)}"></label><label class="f">Status<select class="inp" name="status">${opts(Object.entries(WB_ST).filter(x => x[0] !== 'invoiced').map(([k, v]) => [k, v[0]]), d.status || 'scheduled')}</select></label>
<label class="f w2">Loading point<input class="inp" name="from" value="${esc(d.from || '')}" placeholder="e.g. Lafarge, Chilanga"></label><label class="f w2">Delivery point<input class="inp" name="to" value="${esc(d.to || '')}" placeholder="e.g. Kitwe site"></label>
<label class="f">Truck<select class="inp" name="veh">${vehOpts(d.veh)}</select></label><label class="f">Driver<select class="inp" name="drv">${drvOpts(d.drv)}</select></label><label class="f">Order / PO<input class="inp" name="po" value="${esc(d.po || '')}"></label><label class="f">Distance (km)<input class="inp" type="number" name="km" value="${esc(d.km || '')}"></label>
<label class="f">Agreed charge (for invoicing)<input class="inp" type="number" step="0.01" name="charge" value="${esc(d.charge || '')}"></label><label class="f">Currency<select class="inp" name="currency">${opts([['ZMW', 'ZMW'], ['USD', 'USD']], d.currency || 'ZMW')}</select></label></div>
<h3 style="margin:22px 0 8px;font-size:17px">Cargo</h3><div class="tw"><table class="lines"><thead><tr><th style="min-width:200px">Description</th><th>Qty</th><th>Unit</th><th>Weight</th><th>Seal / ref</th><th></th></tr></thead><tbody id="cargo">${d.cargo.map((c, i) => `<tr data-i="${i}"><td><input class="inp" data-c="desc" value="${esc(c.desc)}" aria-label="Cargo"></td><td><input class="inp" data-c="qty" value="${esc(c.qty)}" aria-label="Qty"></td><td><input class="inp" data-c="unit" value="${esc(c.unit)}" aria-label="Unit"></td><td><input class="inp" data-c="weight" value="${esc(c.weight)}" aria-label="Weight"></td><td><input class="inp" data-c="seal" value="${esc(c.seal)}" aria-label="Seal"></td><td><button class="btn ib ghost" data-a="rmcargo" data-i="${i}" aria-label="Remove">${ico('trash')}</button></td></tr>`).join('')}</tbody></table></div>
<button class="btn sm" data-a="addcargo" style="margin-top:8px">${ico('plus')}Add cargo line</button>
<label class="f" style="margin-top:16px">Instructions<textarea class="inp" name="notes">${esc(d.notes || '')}</textarea></label></div>
<div class="df"><span class="small mut" id="edMsg"></span><span class="sp"></span><button class="btn" data-a="close">Cancel</button><button class="btn pri" data-a="savewb">Save delivery note</button></div>`, true);
  attachPreview();
}
const readCargo = () => $$('#cargo tr').map(tr => { const o = {}; $$('[data-c]', tr).forEach(i => o[i.dataset.c] = i.value.trim()); return o; });
async function saveWaybill() {
  const d = A.ed; const f = form($('#edf')); Object.assign(d, f); d.charge = r2(f.charge); d.cargo = readCargo().filter(c => c.desc);
  if (!d.client) return $('#edMsg').textContent = 'Choose a client.';
  const c = byId('clients', d.client); d.cs = c ? { name: c.name, contact: c.contact, address: c.address, phone: c.phone, email: c.email, tpin: c.tpin } : d.cs;
  const isNew = !d.no; if (isNew) d.no = nextNo('waybill', d.date);
  await put('docs', d); logIt((isNew ? 'Created ' : 'Edited ') + 'delivery note', d.no); toast(d.no + ' saved'); viewDoc(d.id);
}

/* ---------- document viewer ---------- */
function viewDoc(id) { A.view = id; A.ed = null; openDrawer('<div id="vw" style="display:contents"></div>', true); refreshView(); }
function refreshView() {
  const d = byId('docs', A.view); if (!d) { if ($('#vw')) closeDrawer(); return; }
  const c = byId('clients', d.client) || {}; const K = KINDS[d.kind];
  const st = d.kind === 'invoice' ? invState(d) : d.kind === 'quote' || d.kind === 'proforma' ? quoteState(d) : d.kind === 'waybill' ? wbState(d) : d.void ? { t: 'Void', c: 'p-mut' } : { t: 'Issued', c: 'p-ok' };
  const amount = d.kind === 'receipt' ? money(d.amount, d.currency) : d.kind === 'waybill' ? '' : money(totals(d).total, d.currency);
  const msg = d.kind === 'receipt' ? `Hello ${c.contact || c.name || ''}, thank you. We have received ${amount} (receipt ${d.no}). — ${S.settings.short}` : d.kind === 'invoice' ? `Hello ${c.contact || c.name || ''}, please find invoice ${d.no} for ${amount}${st.bal ? ', balance ' + money(st.bal, d.currency) + ' due ' + fDate(d.due) : ''}. Bank: ${S.settings.bank}, acc ${S.settings.acctNo}. — ${S.settings.short}` : `Hello ${c.contact || c.name || ''}, please find our ${K.t.toLowerCase()} ${d.no}${amount ? ' for ' + amount : ''}. — ${S.settings.short}`;
  const acts = [];
  if (!d.void) {
    if (d.kind === 'invoice' && st.bal) acts.push(`<button class="btn pri" data-a="pay" data-id="${esc(d.id)}">${ico('rct')}Record payment</button>`);
    if ((d.kind === 'quote' || d.kind === 'proforma' || d.kind === 'waybill') && !d.converted) acts.push(`<button class="btn pri" data-a="convert" data-id="${esc(d.id)}">${ico('inv')}Turn into invoice</button>`);
    if (d.kind === 'quote' && !d.converted) acts.push(`<button class="btn" data-a="qstat" data-k="accepted">Accepted</button><button class="btn" data-a="qstat" data-k="declined">Declined</button>`);
    if (d.kind === 'waybill' && !d.converted) acts.push(`<select class="inp" style="width:auto" id="wbst" aria-label="Trip status">${opts(Object.entries(WB_ST).filter(x => x[0] !== 'invoiced').map(([k, v]) => [k, v[0]]), d.status || 'scheduled')}</select>`);
    if (['invoice', 'proforma', 'quote', 'receipt'].includes(d.kind)) acts.push(`<button class="btn" data-a="stamp" data-id="${esc(d.id)}">${d.stamp === 'paid' ? 'Remove PAID stamp' : 'Stamp PAID'}</button>`);
    if (d.kind === 'invoice') acts.push(`<button class="btn" data-a="mkcredit" data-id="${esc(d.id)}">${ico('crn')}Credit note</button>`);
  }
  $('#vw').innerHTML = `<div class="dh"><div><h2 class="num">${esc(d.no)}</h2><div style="margin-top:4px;display:flex;gap:8px;align-items:center;flex-wrap:wrap">${pill(st)}<span class="small mut">${esc(K.t)} · ${esc(c.name || d.cs?.name || '')}</span></div></div><span class="sp"></span><button class="btn ib ghost" data-a="close" aria-label="Close">${ico('x')}</button></div>
<div class="df" style="border-top:0;border-bottom:1px solid var(--line)"><button class="btn dk" data-a="pdf" data-id="${esc(d.id)}">${ico('dl')}Download PDF</button><a class="btn" href="${waLink(c.phone, msg)}" target="_blank" rel="noopener">${ico('wa')}WhatsApp</a><button class="btn" data-a="copymsg" data-k="${esc(msg)}">${ico('copy')}Copy message</button>${acts.join('')}<span class="sp"></span>${d.void ? '' : `<button class="btn ghost" data-a="edit" data-id="${esc(d.id)}">${ico('edit')}Edit</button>`}<button class="btn ghost" data-a="dup" data-id="${esc(d.id)}">${ico('copy')}Duplicate</button><button class="btn ghost bad" data-a="${d.void ? 'delete' : 'void'}" data-id="${esc(d.id)}">${ico('trash')}${d.void ? 'Delete' : 'Void'}</button></div>
<div class="db" style="padding:0"><div class="preview-wrap" id="pw"><div class="preview-scale" id="ps">${renderDoc(d)}</div></div>${related(d)}</div>`;
  fitPreview();
  const sel = $('#wbst'); if (sel) sel.onchange = async () => { await put('docs', { ...d, status: sel.value }); logIt('Trip status → ' + WB_ST[sel.value][0], d.no); };
}
function fitPreview() { const w = $('#pw'), p = $('#ps'); if (!w || !p) return; const avail = w.clientWidth - 40; const s = Math.min(1, avail / 794); p.style.transform = `scale(${s})`; p.style.height = (p.firstElementChild.offsetHeight * s) + 'px'; p.style.width = 794 * s + 'px'; p.style.transformOrigin = 'top left'; }
function related(d) {
  const rel = S.docs.filter(x => x.id !== d.id && (x.src === d.id || d.src === x.id || x.inv === d.id || (x.alloc || []).some(a => a.inv === d.id) || (d.alloc || []).some(a => a.inv === x.id)));
  if (!rel.length) return '';
  return `<div style="padding:18px 22px"><div class="sec-h"><h2>Linked documents</h2></div>${rel.map(x => `<div class="list-row" style="cursor:pointer" data-a="open" data-id="${esc(x.id)}"><span class="dot" style="background:var(--g)"></span><div style="flex:1"><b>${esc(x.no)}</b> · ${esc(KINDS[x.kind].t)} · ${fDate(x.date)}</div><b class="num">${x.kind === 'receipt' ? money(x.amount, x.currency) : x.kind === 'waybill' ? '' : money(totals(x).total, x.currency)}</b></div>`).join('')}</div>`;
}
function convertDoc(src) {
  const inv = blankDoc('invoice', src.client); inv.src = src.id;
  if (src.kind === 'waybill') { inv.items = [{ desc: `Transport: ${src.from || ''} → ${src.to || ''}`, note: [src.no, (src.cargo || []).map(c => [c.qty, c.unit, c.desc].filter(Boolean).join(' ')).join(', ')].filter(Boolean).join(' · '), qty: 1, unit: 'trip', rate: src.charge || '', acc: '4000', veh: src.veh || '', vat: true }]; inv.po = src.po || ''; inv.currency = src.currency || 'ZMW'; }
  else { inv.items = clean(src.items); inv.discount = src.discount; inv.currency = src.currency; inv.fx = src.fx; inv.po = src.po; inv.notes = src.notes; inv.vatRate = src.vatRate; }
  A.convertFrom = src.id; editDoc(inv);
}

/* ---------- clients ---------- */
function clients() {
  const q = A.q.toLowerCase(); let L = S.clients.filter(c => !q || [c.name, c.contact, c.phone, c.email, c.tpin].join(' ').toLowerCase().includes(q));
  L = L.map(c => ({ c, bal: clientBalance(c.id), n: S.docs.filter(d => d.client === c.id && d.kind === 'invoice' && !d.void).length })).sort((a, b) => b.bal - a.bal || a.c.name.localeCompare(b.c.name));
  return topbar('Clients', `<button class="btn" data-a="csv" data-k="clients">${ico('dl')}CSV</button><button class="btn pri" data-a="new" data-k="client">${ico('plus')}New client</button>`) +
    `<div style="display:flex;gap:10px;margin-bottom:14px"><label class="search">${ico('search')}<input class="inp" id="q" placeholder="Search clients" value="${esc(A.q)}" aria-label="Search clients"></label></div>
<div class="card" style="padding:4px">${L.length ? `<div class="tw"><table class="stack"><thead><tr><th>Client</th><th>Contact</th><th>Phone</th><th>TPIN</th><th class="r">Invoices</th><th class="r">Balance owed</th></tr></thead><tbody>${L.map(({ c, bal, n }) => `<tr class="row" data-a="client" data-id="${esc(c.id)}" tabindex="0"><td><b>${esc(c.name)}</b></td><td>${esc(c.contact || '')}</td><td class="nw">${esc(c.phone || '')}</td><td>${esc(c.tpin || '')}</td><td class="r">${n}</td><td class="r num nw"><b style="color:${bal > 0 ? 'inherit' : 'var(--ink3)'}">${money(bal)}</b></td></tr>`).join('')}</tbody></table></div>` : `<div class="empty"><h3>No clients yet</h3><p>Add the companies and ministries you work for.</p><button class="btn pri" data-a="new" data-k="client">${ico('plus')}New client</button></div>`}</div>`;
}
function editClient(c = { id: uid(), name: '', days: S.settings.payDays }, back) {
  openDrawer(`<div class="dh"><h2>${c.name ? 'Edit ' + esc(c.name) : 'New client'}</h2><span class="sp"></span><button class="btn ib ghost" data-a="close" aria-label="Close">${ico('x')}</button></div>
<div class="db" id="cf"><div class="fg"><label class="f wf">Company / client name<input class="inp" name="name" value="${esc(c.name)}" autofocus></label><label class="f">Contact person<input class="inp" name="contact" value="${esc(c.contact || '')}"></label><label class="f">Phone (WhatsApp)<input class="inp" name="phone" value="${esc(c.phone || '')}" placeholder="+260…"></label>
<label class="f">Email<input class="inp" type="email" name="email" value="${esc(c.email || '')}"></label><label class="f">TPIN<input class="inp" name="tpin" value="${esc(c.tpin || '')}"></label><label class="f wf">Address<input class="inp" name="address" value="${esc(c.address || '')}"></label><label class="f">Payment terms (days)<input class="inp" type="number" name="days" value="${esc(c.days ?? S.settings.payDays)}"></label><label class="f w2">Notes<input class="inp" name="notes" value="${esc(c.notes || '')}"></label></div></div>
<div class="df"><span class="small mut" id="edMsg"></span><span class="sp"></span><button class="btn" data-a="close">Cancel</button><button class="btn pri" data-a="saveclient" data-id="${esc(c.id)}" data-back="${back || ''}">Save client</button></div>`);
  A.clientDraft = c;
}
function viewClient(id) {
  const c = byId('clients', id); if (!c) return; const [f, t] = period('year'); const st = statement(id, f, t);
  const docs = S.docs.filter(d => d.client === id).sort((a, b) => b.date.localeCompare(a.date));
  openDrawer(`<div class="dh"><div><h2>${esc(c.name)}</h2><div class="small mut">${[c.contact, c.phone, c.email].filter(Boolean).map(esc).join(' · ')}</div></div><span class="sp"></span><button class="btn ib ghost" data-a="close" aria-label="Close">${ico('x')}</button></div>
<div class="df" style="border-top:0;border-bottom:1px solid var(--line)"><button class="btn pri" data-a="newfor" data-k="invoice" data-id="${esc(id)}">${ico('plus')}Invoice</button><button class="btn" data-a="newfor" data-k="quote" data-id="${esc(id)}">Quote</button><button class="btn" data-a="newfor" data-k="receipt" data-id="${esc(id)}">Receipt</button><button class="btn dk" data-a="stmt" data-id="${esc(id)}">${ico('dl')}Statement PDF</button>${c.phone ? `<a class="btn" target="_blank" rel="noopener" href="${waLink(c.phone, `Hello ${c.contact || c.name}, your balance with ${S.settings.short} is ${money(clientBalance(id))}. Bank: ${S.settings.bank}, acc ${S.settings.acctNo}. Thank you.`)}">${ico('wa')}Balance reminder</a>` : ''}<span class="sp"></span><button class="btn ghost" data-a="editclient" data-id="${esc(id)}">${ico('edit')}Edit</button></div>
<div class="db"><div class="grid g3" style="margin-bottom:16px"><div class="card">${kpi('Balance owed', money(clientBalance(id)))}</div><div class="card">${kpi('Invoiced this year', money(st.rows.reduce((s, r) => s + r.dr, 0)))}</div><div class="card">${kpi('Paid this year', money(st.rows.reduce((s, r) => s + r.cr, 0)))}</div></div>
<div class="card" style="padding:4px"><table><thead><tr><th>Document</th><th>Date</th><th>Status</th><th class="r">Amount</th></tr></thead><tbody>${docs.map(d => `<tr class="row" data-a="open" data-id="${esc(d.id)}"><td><b>${esc(d.no)}</b><div class="small mut">${esc(KINDS[d.kind].t)}</div></td><td class="nw">${fDate(d.date)}</td><td>${pill(d.kind === 'invoice' ? invState(d) : d.kind === 'waybill' ? wbState(d) : d.kind === 'quote' || d.kind === 'proforma' ? quoteState(d) : { t: d.void ? 'Void' : 'Issued', c: d.void ? 'p-mut' : 'p-ok' })}</td><td class="r num nw">${d.kind === 'receipt' ? money(d.amount, d.currency) : d.kind === 'waybill' ? '' : money(totals(d).total, d.currency)}</td></tr>`).join('') || '<tr><td colspan="4" class="empty">No documents yet.</td></tr>'}</tbody></table></div></div>`, true);
}

/* ---------- expenses ---------- */
function expenses() {
  const [f, t, lbl] = period(); const q = A.q.toLowerCase();
  let L = S.expenses.filter(x => x.date >= f && x.date <= t && (!q || [x.vendor, x.desc, acc(x.cat)[1], byId('vehicles', x.veh)?.reg, x.ref].join(' ').toLowerCase().includes(q)));
  if (A.filt === 'unpaid') L = L.filter(x => x.paidFrom === 'credit' && !x.settled);
  L.sort((a, b) => b.date.localeCompare(a.date));
  const live = L.filter(x => !x.void); const tot = live.reduce((s, x) => s + +x.amount, 0);
  const byCat = {}; live.forEach(x => byCat[x.cat] = (byCat[x.cat] || 0) + +x.amount); const cats = Object.entries(byCat).sort((a, b) => b[1] - a[1]); const cm = Math.max(1, ...cats.map(c => c[1]));
  const unpaid = S.expenses.filter(x => !x.void && x.paidFrom === 'credit' && !x.settled);
  return topbar('Expenses', `<button class="btn" data-a="csv" data-k="expenses">${ico('dl')}CSV</button><button class="btn pri" data-a="new" data-k="expense">${ico('plus')}Add expense</button>`) +
    `<div class="grid g21" style="margin-bottom:16px"><div class="card pad"><div class="sec-h"><h2>Where the money went · ${esc(lbl)}</h2><span class="sp"></span><b class="num" style="font-size:20px">${money(tot)}</b></div>${cats.length ? cats.slice(0, 8).map(([c, v]) => `<div class="list-row"><div style="width:200px">${esc(acc(c)[1])}</div><div style="flex:1" class="meter"><i style="width:${v / cm * 100}%"></i></div><b class="num nw" style="width:120px;text-align:right">${money(v)}</b></div>`).join('') : '<p class="mut">No expenses in this period.</p>'}</div>
<div class="card pad"><div class="sec-h"><h2>Unpaid supplier bills</h2></div>${unpaid.length ? unpaid.map(x => `<div class="list-row"><div style="flex:1"><b>${esc(x.vendor || acc(x.cat)[1])}</b><div class="small mut">${fDate(x.date)}</div></div><b class="num">${money(x.amount)}</b><button class="btn sm" data-a="settle" data-id="${esc(x.id)}">Pay</button></div>`).join('') : '<p class="mut">None — every bill is paid.</p>'}</div></div>
<div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:14px;align-items:center"><label class="search">${ico('search')}<input class="inp" id="q" placeholder="Search supplier, truck, category" value="${esc(A.q)}" aria-label="Search expenses"></label>${periodPicker()}<div class="seg">${[['all', 'All'], ['unpaid', 'Unpaid bills']].map(([k, n]) => `<button data-a="filt" data-k="${k}" class="${A.filt === k ? 'on' : ''}">${n}</button>`).join('')}</div></div>
<div class="card" style="padding:4px">${L.length ? `<div class="tw"><table class="stack"><thead><tr><th>Date</th><th>Category</th><th>Supplier / detail</th><th>Truck</th><th>Paid from</th><th class="r">VAT</th><th class="r">Amount</th></tr></thead><tbody>${L.map(x => `<tr class="row" data-a="expense" data-id="${esc(x.id)}" tabindex="0" style="${x.void ? 'opacity:.5' : ''}"><td class="nw">${fDate(x.date)}</td><td>${esc(acc(x.cat)[1])}</td><td><b>${esc(x.vendor || '')}</b><div class="small mut">${esc(x.desc || '')}${x.litres ? ' · ' + esc(x.litres) + ' L' : ''}</div></td><td>${esc(byId('vehicles', x.veh)?.reg || '')}</td><td>${x.paidFrom === 'credit' ? pill(x.settled ? { t: 'Paid ' + fDate(x.settled), c: 'p-ok' } : { t: 'Unpaid bill', c: 'p-warn' }) : esc((PAY[x.paidFrom] || PAY.cash)[1])}</td><td class="r num nw">${+x.vat ? money(x.vat) : ''}</td><td class="r num nw"><b>${money(x.amount)}</b></td></tr>`).join('')}</tbody><tfoot><tr><td colspan="5">${L.length} expenses</td><td class="r num nw">${money(live.reduce((s, x) => s + (+x.vat || 0), 0))}</td><td class="r num nw">${money(tot)}</td></tr></tfoot></table></div>` : `<div class="empty"><h3>No expenses in ${esc(lbl)}</h3><button class="btn pri" data-a="new" data-k="expense">${ico('plus')}Add expense</button></div>`}</div>`;
}
function editExpense(x = { id: uid(), date: today(), cat: '5000', paidFrom: 'cash', amount: '', vat: '' }) {
  openDrawer(`<div class="dh"><h2>${x.createdAt ? 'Edit expense' : 'Add expense'}</h2><span class="sp"></span><button class="btn ib ghost" data-a="close" aria-label="Close">${ico('x')}</button></div>
<div class="db" id="xf"><div class="fg"><label class="f">Date<input class="inp" type="date" name="date" value="${esc(x.date)}"></label><label class="f w2">Category<select class="inp" name="cat" id="xcat">${opts(EXP_CATS.concat((S.settings.customAccounts || []).filter(a => a[2] === 'expense').map(a => [a[0], a[1]])), x.cat)}</select></label>
<label class="f w2">Supplier<input class="inp" name="vendor" value="${esc(x.vendor || '')}" list="vendors" autofocus placeholder="e.g. Puma Energy"></label><label class="f w2">Detail<input class="inp" name="desc" value="${esc(x.desc || '')}" placeholder="e.g. Diesel, Lusaka–Ndola trip"></label>
<label class="f">Amount paid (incl. VAT)<input class="inp" type="number" step="0.01" name="amount" id="xamt" value="${esc(x.amount)}"></label><label class="f">VAT in it<input class="inp" type="number" step="0.01" name="vat" id="xvat" value="${esc(x.vat || '')}" placeholder="0.00"></label>
<div class="f" style="justify-content:flex-end"><button class="btn sm" data-a="vat16" type="button">Has 16% VAT</button></div>
<label class="f">Paid from<select class="inp" name="paidFrom">${opts([['cash', 'Cash'], ['bank', 'Bank'], ['momo', 'Mobile money'], ['card', 'Card'], ['advance', 'Driver advance (imprest)'], ['credit', 'Not paid yet (supplier bill)']], x.paidFrom)}</select></label>
<label class="f">Truck<select class="inp" name="veh">${vehOpts(x.veh)}</select></label><label class="f">Driver<select class="inp" name="drv">${drvOpts(x.drv)}</select></label>
<label class="f">Litres (fuel)<input class="inp" type="number" step="0.01" name="litres" value="${esc(x.litres || '')}"></label><label class="f">Odometer (km)<input class="inp" type="number" name="odo" value="${esc(x.odo || '')}"></label><label class="f">Receipt / ref no.<input class="inp" name="ref" value="${esc(x.ref || '')}"></label><label class="f w2">Trip<select class="inp" name="trip">${tripOpts(x.trip)}</select></label></div></div>
<datalist id="vendors">${[...new Set(S.expenses.map(e => e.vendor).filter(Boolean))].map(v => `<option value="${esc(v)}">`).join('')}</datalist>
<div class="df"><span class="small mut" id="edMsg"></span>${x.createdAt ? `<button class="btn ghost bad" data-a="xdel" data-id="${esc(x.id)}">${ico('trash')}Delete</button>` : ''}<span class="sp"></span><button class="btn" data-a="close">Cancel</button><button class="btn pri" data-a="saveexp" data-id="${esc(x.id)}">Save expense</button></div>`);
  A.xDraft = x;
}

/* ---------- fleet ---------- */
function fleet() {
  const T = A.fleetTab; const [f, t, lbl] = period();
  const tabs = `<div class="seg" style="margin-bottom:16px">${[['vehicles', 'Vehicles'], ['drivers', 'Drivers & staff'], ['fuel', 'Fuel'], ['service', 'Maintenance'], ['tyres', 'Tyres'], ['profit', 'Profit per truck'], ['trips', 'Trip board']].map(([k, n]) => `<button data-a="ftab" data-k="${k}" class="${T === k ? 'on' : ''}">${n}</button>`).join('')}</div>`;
  const al = alerts();
  let body = '';
  if (T === 'vehicles') body = `${al.length ? `<div class="card pad" style="margin-bottom:16px"><div class="sec-h"><h2>Papers &amp; service due</h2></div>${al.map(a => `<div class="list-row"><span class="dot" style="background:var(--${a.lvl === 'bad' ? 'bad' : 'warn'})"></span>${esc(a.text)}</div>`).join('')}</div>` : ''}<div class="card" style="padding:4px">${S.vehicles.length ? `<div class="tw"><table class="stack"><thead><tr><th>Registration</th><th>Make / model</th><th>Type</th><th>Status</th><th>Insurance</th><th>Road tax</th><th>Fitness</th><th class="r">Odometer</th></tr></thead><tbody>${S.vehicles.map(v => { const ex = k => { if (!v[k]) return '—'; const d = daysBetween(today(), v[k]); return `<span style="color:${d < 0 ? 'var(--bad)' : d <= 30 ? 'var(--warn)' : 'inherit'}">${fDate(v[k])}</span>`; }; return `<tr class="row" data-a="vehicle" data-id="${esc(v.id)}" tabindex="0"><td><b>${esc(v.reg)}</b></td><td>${esc(v.make || '')}</td><td>${esc(v.type || '')}</td><td>${pill({ t: v.status || 'Active', c: (v.status || 'Active') === 'Active' ? 'p-ok' : v.status === 'In workshop' ? 'p-warn' : 'p-mut' })}</td><td class="nw">${ex('insExp')}</td><td class="nw">${ex('taxExp')}</td><td class="nw">${ex('fitExp')}</td><td class="r num">${v.odo ? (+v.odo).toLocaleString() + ' km' : ''}</td></tr>`; }).join('')}</tbody></table></div>` : `<div class="empty"><h3>No vehicles yet</h3><p>Add trucks, tippers, tankers, cars and plant.</p></div>`}</div>`;
  if (T === 'drivers') body = `<div class="card" style="padding:4px">${S.drivers.length ? `<div class="tw"><table class="stack"><thead><tr><th>Name</th><th>Phone</th><th>Licence</th><th>Class</th><th>Expires</th><th class="r">Trips</th></tr></thead><tbody>${S.drivers.map(d => `<tr class="row" data-a="driver" data-id="${esc(d.id)}" tabindex="0"><td><b>${esc(d.name)}</b></td><td>${esc(d.phone || '')}</td><td>${esc(d.lic || '')}</td><td>${esc(d.cls || '')}</td><td class="nw">${d.licExp ? fDate(d.licExp) : '—'}</td><td class="r">${docsOf('waybill').filter(w => w.drv === d.id && !w.void).length}</td></tr>`).join('')}</tbody></table></div>` : `<div class="empty"><h3>No drivers yet</h3></div>`}</div>`;
  if (T === 'profit') { const P = truckPL(f, t); body = `<div style="margin-bottom:14px">${periodPicker()}</div><div class="card" style="padding:4px">${P.length ? `<div class="tw"><table class="stack"><thead><tr><th>Truck</th><th class="r">Trips</th><th class="r">Income</th><th class="r">Fuel</th><th class="r">All costs</th><th class="r">Profit</th><th class="r">Margin</th></tr></thead><tbody>${P.map(x => `<tr><td><b>${esc(x.v.reg)}</b><div class="small mut">${esc(x.v.type || '')}</div></td><td class="r">${x.trips}</td><td class="r num nw">${money(x.rev)}</td><td class="r num nw">${money(x.fuel)}${x.litres ? `<div class="small mut">${x.litres.toLocaleString()} L</div>` : ''}</td><td class="r num nw">${money(x.cost)}</td><td class="r num nw"><b style="color:${x.margin < 0 ? 'var(--bad)' : 'inherit'}">${money(x.margin)}</b></td><td class="r">${x.rev ? Math.round(x.margin / x.rev * 100) + '%' : '—'}</td></tr>`).join('')}</tbody><tfoot><tr><td>All trucks · ${esc(lbl)}</td><td class="r">${P.reduce((s, x) => s + x.trips, 0)}</td><td class="r num nw">${money(P.reduce((s, x) => s + x.rev, 0))}</td><td class="r num nw">${money(P.reduce((s, x) => s + x.fuel, 0))}</td><td class="r num nw">${money(P.reduce((s, x) => s + x.cost, 0))}</td><td class="r num nw">${money(P.reduce((s, x) => s + x.margin, 0))}</td><td></td></tr></tfoot></table></div><p class="small mut" style="padding:10px 14px">Income comes from invoice lines tagged with the truck; costs from expenses tagged with it.</p>` : '<div class="empty"><h3>Add vehicles first</h3></div>'}</div>`; }
  if (T === 'trips') { const W = docsOf('waybill').filter(w => !w.void).sort((a, b) => b.date.localeCompare(a.date)); body = `<div class="grid g4">${Object.entries(WB_ST).map(([k, [n, c]]) => { const L = W.filter(w => (w.converted ? 'invoiced' : (w.status || 'scheduled')) === k); return `<div class="card pad"><div class="sec-h"><h2>${n}</h2><span class="sp"></span><span class="pill ${c}">${L.length}</span></div>${L.slice(0, 12).map(w => `<div class="list-row" style="cursor:pointer;display:block" data-a="open" data-id="${esc(w.id)}"><b>${esc(w.from || '?')} → ${esc(w.to || '?')}</b><div class="small mut">${esc(w.no)} · ${esc(byId('vehicles', w.veh)?.reg || 'no truck')} · ${fDate(w.date)}</div></div>`).join('') || '<p class="small mut">None</p>'}</div>`; }).join('')}</div>`; }
  if (XF[T]) body = XF[T](f, t, lbl);
  return topbar('Fleet &amp; drivers', `<button class="btn" data-a="new" data-k="driver">${ico('plus')}Driver</button><button class="btn" data-a="new" data-k="waybill">${ico('wb')}Delivery note</button><button class="btn pri" data-a="new" data-k="vehicle">${ico('plus')}Vehicle</button>`) + tabs + body;
}
function editVehicle(v = { id: uid(), status: 'Active' }) {
  openDrawer(`<div class="dh"><h2>${v.reg ? esc(v.reg) : 'New vehicle'}</h2><span class="sp"></span><button class="btn ib ghost" data-a="close" aria-label="Close">${ico('x')}</button></div>
<div class="db" id="vf"><div class="fg"><label class="f">Registration<input class="inp" name="reg" value="${esc(v.reg || '')}" autofocus placeholder="ABZ 1234"></label><label class="f">Make / model<input class="inp" name="make" value="${esc(v.make || '')}" placeholder="Howo 371"></label>
<label class="f">Type<select class="inp" name="type">${opts(['Truck', 'Tipper', 'Tanker', 'Light truck', 'Car / SUV', 'Bus', 'Excavator / plant', 'Trailer', 'Other'].map(x => [x, x]), v.type || 'Truck')}</select></label><label class="f">Capacity<input class="inp" name="cap" value="${esc(v.cap || '')}" placeholder="30 t / 36,000 L"></label>
<label class="f">Year<input class="inp" name="year" value="${esc(v.year || '')}"></label><label class="f">Status<select class="inp" name="status">${opts(['Active', 'In workshop', 'Off the road', 'Sold'].map(x => [x, x]), v.status)}</select></label>
<label class="f">Odometer (km)<input class="inp" type="number" name="odo" value="${esc(v.odo || '')}"></label><label class="f">Next service at (km)<input class="inp" type="number" name="nextService" value="${esc(v.nextService || '')}"></label>
<label class="f">Insurance expires<input class="inp" type="date" name="insExp" value="${esc(v.insExp || '')}"></label><label class="f">Road tax expires<input class="inp" type="date" name="taxExp" value="${esc(v.taxExp || '')}"></label><label class="f">Fitness expires<input class="inp" type="date" name="fitExp" value="${esc(v.fitExp || '')}"></label><label class="f">Permit expires<input class="inp" type="date" name="permitExp" value="${esc(v.permitExp || '')}"></label>
<label class="f">Tracker / GPS ID<input class="inp" name="gps" value="${esc(v.gps || '')}"></label><label class="f">Purchase cost (K)<input class="inp" type="number" name="cost" value="${esc(v.cost || '')}"></label></div></div>
<div class="df">${v.reg ? `<button class="btn ghost bad" data-a="vdel" data-id="${esc(v.id)}">${ico('trash')}Delete</button>` : ''}<span class="sp"></span><button class="btn" data-a="close">Cancel</button><button class="btn pri" data-a="saveveh" data-id="${esc(v.id)}">Save vehicle</button></div>`);
  A.vDraft = v;
}
function editDriver(d = { id: uid() }) {
  openDrawer(`<div class="dh"><h2>${d.name ? esc(d.name) : 'New driver'}</h2><span class="sp"></span><button class="btn ib ghost" data-a="close" aria-label="Close">${ico('x')}</button></div>
<div class="db" id="drf"><div class="fg"><label class="f w2">Full name<input class="inp" name="name" value="${esc(d.name || '')}" autofocus></label><label class="f">Phone<input class="inp" name="phone" value="${esc(d.phone || '')}"></label><label class="f">Licence no.<input class="inp" name="lic" value="${esc(d.lic || '')}"></label><label class="f">Class<input class="inp" name="cls" value="${esc(d.cls || '')}" placeholder="e.g. E"></label><label class="f">Licence expires<input class="inp" type="date" name="licExp" value="${esc(d.licExp || '')}"></label><label class="f">Daily allowance (K)<input class="inp" type="number" name="allow" value="${esc(d.allow || '')}"></label></div></div>
<div class="df">${d.name ? `<button class="btn ghost bad" data-a="ddel" data-id="${esc(d.id)}">${ico('trash')}Delete</button>` : ''}<span class="sp"></span><button class="btn" data-a="close">Cancel</button><button class="btn pri" data-a="savedrv" data-id="${esc(d.id)}">Save driver</button></div>`);
  A.dDraft = d;
}

/* ---------- books ---------- */
function books() {
  const T = A.booksTab; let [f, t, lbl] = period(); if ((T === 'bs' || T === 'tb') && t > today()) t = today();
  const tabs = [['pnl', 'Profit & loss'], ['bs', 'Balance sheet'], ['tb', 'Trial balance'], ['gl', 'General ledger'], ['cash', 'Cash & bank'], ['vat', 'VAT return'], ['aging', 'Debtors aging'], ['jnl', 'Journals']];
  const row = (n, v, b, c = '') => `<tr><td style="${b ? 'font-weight:700' : ''}">${c ? `<span class="mut num" style="display:inline-block;width:52px">${esc(c)}</span>` : ''}${esc(n)}</td><td class="r num nw" style="${b ? 'font-weight:800' : ''}">${money(v)}</td></tr>`;
  let body = '', exp = '';
  if (T === 'pnl') { const p = pnl(f, t); exp = 'pnl'; body = `<div class="grid g3" style="margin-bottom:16px"><div class="card">${kpi('Income', money(p.ti))}</div><div class="card">${kpi('Costs', money(p.te))}</div><div class="card">${kpi(p.np >= 0 ? 'Net profit' : 'Net loss', money(p.np), p.ti ? Math.round(p.np / p.ti * 100) + '% of income' : '')}</div></div><div class="card pad"><h2 style="font-size:22px;margin-bottom:4px">Profit &amp; loss</h2><p class="mut" style="margin:0 0 12px">${esc(lbl)} · ${fDate(f)} to ${fDate(t)}</p><table><tbody><tr><td colspan="2" class="k"><b>Income</b></td></tr>${p.inc.map(x => row(x[1], x[2], 0, x[0])).join('') || '<tr><td colspan="2" class="mut">No income</td></tr>'}${row('Total income', p.ti, 1)}<tr><td colspan="2" style="padding-top:20px"><b>Costs</b></td></tr>${p.exp.map(x => row(x[1], x[2], 0, x[0])).join('') || '<tr><td colspan="2" class="mut">No costs</td></tr>'}${row('Total costs', p.te, 1)}</tbody><tfoot><tr><td style="font-size:18px">${p.np >= 0 ? 'Net profit' : 'Net loss'}</td><td class="r num" style="font-size:20px;color:${p.np < 0 ? 'var(--bad)' : 'var(--g2)'}">${money(p.np)}</td></tr></tfoot></table></div>`; }
  if (T === 'bs') { const b = balanceSheet(t); exp = 'bs'; const ok = Math.abs(b.ta - b.tl - b.te) < 0.05; body = `<div class="card pad"><h2 style="font-size:22px;margin-bottom:4px">Balance sheet</h2><p class="mut" style="margin:0 0 12px">As at ${fDate(t)} ${ok ? pill({ t: 'Balanced', c: 'p-ok' }) : pill({ t: 'Out by ' + money(b.ta - b.tl - b.te), c: 'p-bad' })}</p><div class="grid g2"><table><tbody><tr><td colspan="2"><b>What the business owns</b></td></tr>${b.asset.map(x => row(x[1], x[2], 0, x[0])).join('')}</tbody><tfoot><tr><td>Total assets</td><td class="r num">${money(b.ta)}</td></tr></tfoot></table>
<table><tbody><tr><td colspan="2"><b>What it owes</b></td></tr>${b.liability.map(x => row(x[1], x[2], 0, x[0])).join('') || '<tr><td colspan="2" class="mut">Nothing</td></tr>'}${row('Total liabilities', b.tl, 1)}<tr><td colspan="2" style="padding-top:18px"><b>Owner's equity</b></td></tr>${b.equity.map(x => row(x[1], x[2], 0, x[0])).join('')}${row('Total equity', b.te, 1)}</tbody><tfoot><tr><td>Liabilities + equity</td><td class="r num">${money(b.tl + b.te)}</td></tr></tfoot></table></div></div>`; }
  if (T === 'tb') { const B = balances(null, t); exp = 'tb'; let dr = 0, cr = 0; const R = allAccounts().map(([c, n]) => { const x = B[c]; if (!x) return ''; const v = r2(x.dr - x.cr); if (!v) return ''; v > 0 ? dr += v : cr -= v; return `<tr class="row" data-a="ledger" data-k="${c}"><td class="num mut">${c}</td><td>${esc(n)}</td><td class="r num nw">${v > 0 ? money(v) : ''}</td><td class="r num nw">${v < 0 ? money(-v) : ''}</td></tr>`; }).join(''); body = `<div class="card" style="padding:4px"><div class="tw"><table><thead><tr><th>Code</th><th>Account</th><th class="r">Debit</th><th class="r">Credit</th></tr></thead><tbody>${R}</tbody><tfoot><tr><td></td><td>Totals at ${fDate(t)} ${Math.abs(dr - cr) < .05 ? pill({ t: 'Balanced', c: 'p-ok' }) : pill({ t: 'Not balanced', c: 'p-bad' })}</td><td class="r num nw">${money(dr)}</td><td class="r num nw">${money(cr)}</td></tr></tfoot></table></div></div>`; }
  if (T === 'gl' || T === 'cash') {
    const code = T === 'cash' ? (['1000', '1010', '1020'].includes(A.ledger) ? A.ledger : '1010') : A.ledger; exp = 'gl';
    const E = entries(); let open = 0; const rows = [];
    E.forEach(e => e.L.forEach(l => { if (l.a !== code) return; const v = l.dr - l.cr; if (e.date < f) open += v; else if (e.date <= t) rows.push({ e, l }); }));
    const sign = ['asset', 'expense'].includes(acc(code)[2]) ? 1 : -1; let run = open;
    const picker = T === 'cash' ? `<div class="seg">${[['1010', 'Bank — Stanbic'], ['1000', 'Cash'], ['1020', 'Mobile money']].map(([c, n]) => `<button data-a="ledger" data-k="${c}" data-stay="1" class="${code === c ? 'on' : ''}">${n} · ${money(natural(c, balances(null, today())[c]))}</button>`).join('')}</div>` : `<select class="inp" style="width:auto;max-width:340px" id="glacc" aria-label="Account">${allAccounts().map(([c, n]) => `<option value="${c}" ${c === code ? 'selected' : ''}>${c} · ${esc(n)}</option>`).join('')}</select>`;
    body = `<div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:14px">${picker}</div><div class="card" style="padding:4px"><div class="tw"><table class="stack"><thead><tr><th>Date</th><th>Ref</th><th>Detail</th><th class="r">Debit</th><th class="r">Credit</th><th class="r">Balance</th></tr></thead><tbody><tr><td>${fDate(f === '1900-01-01' ? '' : f)}</td><td></td><td><b>Opening balance</b></td><td></td><td></td><td class="r num nw">${money(open * sign)}</td></tr>${rows.map(({ e, l }) => { run += l.dr - l.cr; return `<tr class="${e.src ? 'row' : ''}" ${e.src && !e.exp && !e.jnl ? `data-a="open" data-id="${esc(e.src)}"` : e.exp ? `data-a="expense" data-id="${esc(e.src)}"` : ''}><td class="nw">${fDate(e.date)}</td><td class="num">${esc(e.ref)}</td><td>${esc(e.memo)}</td><td class="r num nw">${l.dr ? money(l.dr) : ''}</td><td class="r num nw">${l.cr ? money(l.cr) : ''}</td><td class="r num nw">${money(run * sign)}</td></tr>`; }).join('')}</tbody><tfoot><tr><td colspan="5">${esc(acc(code)[1])} · closing balance</td><td class="r num nw">${money(run * sign)}</td></tr></tfoot></table></div></div>`;
  }
  if (T === 'vat') { const v = vatReport(f, t); body = `<div class="grid g4" style="margin-bottom:16px"><div class="card">${kpi('Taxable sales', money(v.sales))}</div><div class="card">${kpi('Output VAT (charged)', money(v.out))}</div><div class="card">${kpi('Input VAT (paid)', money(v.inp))}</div><div class="dark-card">${kpi(v.due >= 0 ? 'Pay to ZRA' : 'Refund due', money(Math.abs(v.due)), esc(period()[2]))}</div></div><div class="card" style="padding:4px"><div class="tw"><table class="stack"><thead><tr><th>Date</th><th>Document</th><th>Party</th><th class="r">Net</th><th class="r">VAT</th></tr></thead><tbody>${[...S.docs.filter(d => !d.void && (d.kind === 'invoice' || d.kind === 'credit') && d.date >= f && d.date <= t).map(d => { const x = totals(d), r = fx(d), s = d.kind === 'credit' ? -1 : 1; return `<tr class="row" data-a="open" data-id="${esc(d.id)}"><td class="nw">${fDate(d.date)}</td><td>${esc(d.no)}</td><td>${esc(clientName(d.client))}</td><td class="r num nw">${money(s * x.net * r)}</td><td class="r num nw">${money(s * x.vat * r)}</td></tr>`; }), ...S.expenses.filter(x => !x.void && +x.vat && x.date >= f && x.date <= t).map(x => `<tr class="row" data-a="expense" data-id="${esc(x.id)}"><td class="nw">${fDate(x.date)}</td><td>Expense ${esc(x.ref || '')}</td><td>${esc(x.vendor || '')}</td><td class="r num nw">${money(-(x.amount - x.vat))}</td><td class="r num nw">${money(-x.vat)}</td></tr>`)].join('') || '<tr><td colspan="5" class="empty">No VAT in this period.</td></tr>'}</tbody></table></div></div><p class="small mut">Figures for your ZRA VAT return. Check against your TaxOnline return before filing.</p>`; }
  if (T === 'aging') { const G = aging(); exp = 'aging'; const tot = [0, 0, 0, 0, 0, 0]; G.forEach(g => g.v.forEach((x, i) => tot[i] += x)); body = `<div class="card" style="padding:4px"><div class="tw"><table class="stack"><thead><tr><th>Client</th><th class="r">Not yet due</th><th class="r">1–30 days</th><th class="r">31–60</th><th class="r">61–90</th><th class="r">90+</th><th class="r">Total</th></tr></thead><tbody>${G.map(g => `<tr class="row" data-a="client" data-id="${esc(g.c)}"><td><b>${esc(clientName(g.c))}</b></td>${g.v.map((x, i) => `<td class="r num nw" style="${i === 4 && x ? 'color:var(--bad);font-weight:700' : i === 5 ? 'font-weight:800' : ''}">${x ? money(x) : '—'}</td>`).join('')}</tr>`).join('') || '<tr><td colspan="7" class="empty">Nobody owes you money.</td></tr>'}</tbody><tfoot><tr><td>Total</td>${tot.map(x => `<td class="r num nw">${money(x)}</td>`).join('')}</tr></tfoot></table></div></div>`; }
  if (T === 'jnl') body = `<div class="banner info">${ico('book')}<span>Use journals for opening balances, owner's capital, loans, asset purchases, depreciation and corrections. Invoices, receipts and expenses post themselves.</span></div><div class="card" style="padding:4px">${S.journals.length ? `<div class="tw"><table><thead><tr><th>Date</th><th>No.</th><th>Description</th><th class="r">Amount</th></tr></thead><tbody>${[...S.journals].sort((a, b) => b.date.localeCompare(a.date)).map(j => `<tr class="row" data-a="journal" data-id="${esc(j.id)}" style="${j.void ? 'opacity:.5' : ''}"><td class="nw">${fDate(j.date)}</td><td class="num">${esc(j.no)}</td><td>${esc(j.memo)}</td><td class="r num nw">${money(j.lines.reduce((s, l) => s + (+l.dr || 0), 0))}</td></tr>`).join('')}</tbody></table></div>` : '<div class="empty"><h3>No journals yet</h3><p>Start with an opening-balances journal for your bank, cash, trucks and loans.</p></div>'}</div>`;
  return topbar('Books &amp; reports', `${exp ? `<button class="btn" data-a="repcsv" data-k="${exp}">${ico('dl')}CSV</button>` : ''}<button class="btn pri" data-a="new" data-k="journal">${ico('plus')}Journal entry</button>`) +
    `<div class="tabs2">${tabs.map(([k, n]) => `<button class="btn sm ${T === k ? 'pri' : ''}" data-a="btab" data-k="${k}">${n}</button>`).join('')}</div>${['pnl', 'gl', 'cash', 'vat', 'bs', 'tb'].includes(T) ? `<div style="margin-bottom:14px">${periodPicker()}${T === 'bs' || T === 'tb' ? ' <span class="small mut">Uses the end of the period</span>' : ''}</div>` : ''}${body}`;
}
function editJournal(j = { id: uid(), date: today(), memo: '', lines: [{ a: '1010', dr: '', cr: '' }, { a: '3000', dr: '', cr: '' }] }) {
  A.jDraft = clean(j);
  const draw = () => { $('#jl').innerHTML = A.jDraft.lines.map((l, i) => `<tr data-i="${i}"><td><select class="inp" data-j="a" aria-label="Account">${allAccounts().map(([c, n]) => `<option value="${c}" ${c === l.a ? 'selected' : ''}>${c} · ${esc(n)}</option>`).join('')}</select></td><td><input class="inp" type="number" step="0.01" data-j="dr" value="${esc(l.dr)}" aria-label="Debit"></td><td><input class="inp" type="number" step="0.01" data-j="cr" value="${esc(l.cr)}" aria-label="Credit"></td><td><button class="btn ib ghost" data-a="jrm" data-i="${i}" aria-label="Remove">${ico('trash')}</button></td></tr>`).join(''); jsum(); };
  openDrawer(`<div class="dh"><h2>${j.no ? esc(j.no) : 'Journal entry'}</h2><span class="sp"></span><button class="btn ib ghost" data-a="close" aria-label="Close">${ico('x')}</button></div>
<div class="db" id="jf"><div class="fg"><label class="f">Date<input class="inp" type="date" name="date" value="${esc(j.date)}"></label><label class="f w2">Description<input class="inp" name="memo" value="${esc(j.memo)}" placeholder="e.g. Opening balances 1 Jan 2027" autofocus></label></div>
<div class="tw" style="margin-top:16px"><table class="lines"><thead><tr><th>Account</th><th style="width:150px">Debit</th><th style="width:150px">Credit</th><th></th></tr></thead><tbody id="jl"></tbody></table></div><button class="btn sm" data-a="jadd" style="margin-top:8px">${ico('plus')}Add line</button><p class="small" id="jsum" style="margin-top:12px"></p></div>
<div class="df">${j.no ? `<button class="btn ghost bad" data-a="jvoid" data-id="${esc(j.id)}">${j.void ? 'Delete' : 'Void'}</button>` : ''}<span class="sp"></span><button class="btn" data-a="close">Cancel</button><button class="btn pri" data-a="savej">Post journal</button></div>`);
  A.jDraw = draw; draw();
}
function readJ() { A.jDraft.lines = $$('#jl tr').map(tr => ({ a: $('[data-j=a]', tr).value, dr: $('[data-j=dr]', tr).value, cr: $('[data-j=cr]', tr).value })); }
function jsum() { const L = $$('#jl tr').map(tr => [+$('[data-j=dr]', tr).value || 0, +$('[data-j=cr]', tr).value || 0]); const d = r2(L.reduce((s, x) => s + x[0], 0)), c = r2(L.reduce((s, x) => s + x[1], 0)); $('#jsum').innerHTML = `Debits ${money(d)} · Credits ${money(c)} ${Math.abs(d - c) < .005 && d ? pill({ t: 'Balanced', c: 'p-ok' }) : pill({ t: 'Must balance', c: 'p-bad' })}`; }

/* ---------- settings ---------- */
function settings() {
  const s = S.settings; const F = (k, l, t = 'text', w = '') => `<label class="f ${w}">${l}<input class="inp" type="${t}" name="${k}" value="${esc(s[k] ?? '')}"></label>`;
  const logs = [...S.log].sort((a, b) => b.at.localeCompare(a.at)).slice(0, 40);
  return topbar('Settings', `<button class="btn pri" data-a="saveset">Save settings</button>`) +
    `<div class="card pad" style="margin-bottom:16px"><div class="sec-h"><h2>Staff &amp; logins</h2><span class="sp"></span><span class="small mut">New staff tap “Request access” on the sign-in page, then you give them a role here.</span></div>
<div class="tw"><table class="stack"><thead><tr><th>Name</th><th>Email</th><th>Joined</th><th>Role</th></tr></thead><tbody>${S.staff.map(p => `<tr><td><b>${esc(p.name || '')}</b>${p.id === S.me ? ' <span class="pill p-info">You</span>' : ''}${p.role === 'pending' ? ' <span class="pill p-warn">Needs approval</span>' : ''}</td><td>${esc(p.email || '')}</td><td class="nw">${fDate((p.created_at || '').slice(0, 10))}</td><td><select class="inp" style="width:auto" data-rolesel="${esc(p.id)}" aria-label="Role for ${esc(p.name || p.email)}">${opts(Object.entries(ROLE_NAMES), p.role)}</select></td></tr>`).join('')}</tbody></table></div>
<p class="small mut" style="margin-bottom:0"><b>Admin</b>: everything, incl. settings and staff · <b>Accounts</b>: all records and books, can void and delete · <b>Clerk</b>: quotes, invoices, receipts, delivery notes, expenses and fleet — no books, no deleting · <b>View only</b>: can look, can't change anything.</p></div>
<div class="grid g2" id="setf"><div class="card pad"><div class="sec-h"><h2>Company on documents</h2></div><div class="fg">${F('name', 'Registered name', 'text', 'wf')}${F('short', 'Short name')}${F('tpin', 'ZRA TPIN')}${F('vatNo', 'VAT reg. no.')}${F('phone', 'Phone')}${F('email', 'Email', 'email')}${F('address', 'Physical address', 'text', 'wf')}${F('postal', 'Postal address', 'text', 'wf')}${F('signName', 'Signed by (name)')}${F('signTitle', 'Title')}</div></div>
<div class="card pad"><div class="sec-h"><h2>Bank details</h2></div><div class="fg">${F('bank', 'Bank')}${F('bankBranch', 'Branch')}${F('acctName', 'Account name', 'text', 'w2')}${F('acctNo', 'Account no.')}${F('branchCode', 'Branch code')}${F('sortCode', 'Sort code')}${F('swift', 'SWIFT')}${F('momo', 'Mobile money no.')}</div>
<div class="sec-h" style="margin-top:20px"><h2>Tax &amp; defaults</h2></div><div class="fg"><label class="f" style="flex-direction:row;align-items:center;gap:10px"><input type="checkbox" name="vatRegistered" ${s.vatRegistered ? 'checked' : ''} style="width:20px;height:20px">VAT registered</label>${F('vatRate', 'VAT %', 'number')}${F('payDays', 'Invoice due (days)', 'number')}${F('quoteDays', 'Quote valid (days)', 'number')}${F('usdRate', 'USD → ZMW rate', 'number')}<label class="f">Theme<select class="inp" name="theme">${opts([['light', 'Platinum light'], ['dark', 'Night']], s.theme)}</select></label></div></div>
<div class="card pad"><div class="sec-h"><h2>Wording on documents</h2></div><div class="fg"><label class="f wf">Invoice terms<textarea class="inp" name="terms">${esc(s.terms)}</textarea></label><label class="f wf">Quotation terms<textarea class="inp" name="quoteTerms">${esc(s.quoteTerms)}</textarea></label><label class="f wf">Thank-you line on receipts<input class="inp" name="receiptNote" value="${esc(s.receiptNote)}"></label></div>
<div class="sec-h" style="margin-top:20px"><h2>Number prefixes</h2></div><div class="fg">${Object.entries(KINDS).map(([k, v]) => `<label class="f">${v.pl}<input class="inp" name="pre_${k}" value="${esc(s['pre_' + k] || v.p)}"></label>`).join('')}</div></div>
<div class="card pad"><div class="sec-h"><h2>Data &amp; backup</h2></div><p class="mut" style="margin-top:0">Books are stored securely online and update live on every signed-in device. Download a backup every month.</p>
<div class="chips"><button class="btn" data-a="backup">${ico('dl')}Download full backup</button><label class="btn">${ico('arrow')}Restore backup<input type="file" accept=".json" id="restore" class="hide"></label><button class="btn" data-a="sample">Load sample data</button><button class="btn bad" data-a="clearsample">Clear sample data</button></div>
<div class="sec-h" style="margin-top:20px"><h2>Recent activity</h2></div><div id="logl">${logs.map(l => `<div class="list-row small"><span class="mut nw" style="width:130px">${fDate(l.at.slice(0, 10))} ${l.at.slice(11, 16)}</span><span style="flex:1">${esc(l.action)} <b>${esc(l.ref)}</b></span><span class="mut">${esc(l.who || '')}</span></div>`).join('') || '<p class="mut">Nothing yet.</p>'}</div></div></div>`;
}
async function nameLog() { if (!S.user || A.tab !== 'settings') return; const ids = [...new Set($$('[data-uid]').map(e => e.dataset.uid).filter(Boolean))]; if (!ids.length) return; try { const ps = await S.user.profiles(ids); $$('[data-uid]').forEach(e => { const p = ps[e.dataset.uid]; e.textContent = p?.name || ''; }); } catch { } }

/* ---------- live document preview inside every editor ---------- */
function attachPreview() {
  const db = $('#edf'); if (!db || db.classList.contains('ed-split')) return;
  const f = document.createElement('div'); f.className = 'ed-form'; while (db.firstChild) f.appendChild(db.firstChild);
  const pv = document.createElement('div'); pv.className = 'ed-prev';
  pv.innerHTML = `<div class="ed-ph"><span class="pill p-ok">Live preview</span><span class="small mut">Updates as you type — this is how it prints and downloads</span></div><div class="preview-wrap" id="epw"><div class="preview-scale" id="eps"></div></div>`;
  db.classList.add('ed-split'); db.append(f, pv); $('#drawer').classList.add('xwide'); livePreview();
}
function draftFromForm() {
  const d = clean(A.ed); const f = form($('#edf'));
  if (['quote', 'proforma', 'invoice', 'credit'].includes(d.kind)) { syncLines(); Object.assign(d, pickEd()); d.items = clean(A.ed.items).filter(i => i.desc || +i.rate); if (!d.items.length) d.items = [{ desc: 'Your first line appears here', qty: 1, unit: 'trip', rate: 0 }]; }
  if (d.kind === 'receipt') { Object.assign(d, { client: f.client, date: f.date, method: f.method, amount: r2(f.amount), currency: f.currency, fx: +f.fx || 1, ref: f.ref, charges: r2(f.charges), memo: f.memo, deposit: f.deposit, stamp: f.stamp }); d.alloc = d.deposit ? [] : $$('[data-alloc]').map(i => ({ inv: i.dataset.alloc, amt: r2(i.value) })).filter(a => a.amt > 0); }
  if (d.kind === 'waybill') { Object.assign(d, f); d.cargo = readCargo().filter(c => c.desc); }
  if (d.client === '__new') d.client = '';
  const c = byId('clients', d.client); d.cs = c ? { name: c.name, contact: c.contact, address: c.address, phone: c.phone, email: c.email, tpin: c.tpin } : { name: 'Choose a client' };
  if (!d.no) d.no = nextNo(d.kind, d.date || today());
  d._preview = true; return d;
}
let _pvT;
function schedulePreview() { clearTimeout(_pvT); _pvT = setTimeout(livePreview, 120); }
function livePreview() {
  const box = $('#eps'); if (!box || !A.ed) return;
  try { box.innerHTML = renderDoc(draftFromForm()); } catch (e) { console.error(e); return; }
  const w = $('#epw'); const s = Math.min(1, (w.clientWidth - 32) / 794); box.style.transform = `scale(${s})`; box.style.transformOrigin = 'top left'; box.style.width = 794 * s + 'px'; box.style.height = box.firstElementChild.offsetHeight * s + 'px';
}
