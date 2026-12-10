/* Platinum Books — staff control: what workers can see, team activity, staff logins, approvals, presence */
'use strict';
Object.assign(IC, {
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  check: '<path d="m5 12 5 5 9-10"/>',
  team: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.6 3.3-5.5 6.5-5.5s5.9 1.9 6.5 5.5"/><circle cx="18" cy="9" r="2.5"/><path d="M16.5 14.6c2.4.3 4.4 2 5 5.4"/>'
});
{ const i = NAV.findIndex(n => n && n[0] === 'settings'); NAV.splice(i, 0, ['team', 'Team activity', 'team']); }
const MONEY_TABS = ['quotes', 'proformas', 'invoices', 'receipts', 'credits', 'expenses', 'books', 'payroll', 'loans', 'suppliers', 'reports', 'hires'];
const tabLocked = t => (MONEY_TABS.includes(t) && !can('money')) || (t === 'team' && S.role !== 'admin') || (t === 'settings' && !can('settings'));
const ROLE_HELP = { clerk: 'Worker — adds trips, trucks, cash-ins and letters, updates progress. Sees no money. Cannot change or delete what is saved.', viewer: 'View only — can look at trips, trucks and cars. Sees no money. Cannot add anything.', accounts: 'Accounts — sees all money, can add and correct records. Cannot delete.', admin: 'Admin — everything, including deleting, staff logins and Team activity.' };
const SECTION = { trips: 'Trips', runs: 'Route trucks', yango: 'Yango cars', ycash: 'Yango cash-ins', hires: 'Hired trucks', docs: 'Documents', expenses: 'Expenses', vehicles: 'Vehicles', drivers: 'Drivers & staff', clients: 'Clients', journals: 'Journals', payruns: 'Payroll', loans: 'Loans', letters: 'Letters', files: 'Uploads', papers: 'Documents & permits', parts: 'Parts store', services: 'Maintenance', tyres: 'Tyres', advances: 'Driver advances', suppliers: 'Suppliers', settings: 'Settings', staff: 'Staff', session: 'Sign-in', attempt: 'Blocked attempt' };
const ACTN = { add: ['Added', 'p-ok'], change: ['Changed', 'p-info'], delete: ['Deleted', 'p-bad'], blocked: ['Blocked', 'p-bad'], open: ['Opened the app', 'p-mut'], 'staff added': ['New login', 'p-ok'], 'staff changed': ['Staff change', 'p-warn'], 'password reset': ['Password reset', 'p-warn'], 'signed out': ['Signed out', 'p-warn'], error: ['App problem', 'p-bad'] };
const noAccess = (title = 'This page') => `<div class="card pad noacc">${ico('lock')}<h2>You do not have access to this</h2><p class="mut">${esc(title)} is only for the admin${MONEY_TABS.includes(A.tab) ? ' and accounts' : ''}. Ask the admin if you need it.</p><button class="btn" data-a="go" data-k="overview">${ico('home')}Back to home</button></div>`;

/* ---------- side menu: locked items stay visible with a padlock ---------- */
shell = function () {
  const od = can('money') ? docsOf('invoice').filter(i => invState(i).k === 'overdue').length : 0, al = alerts().length;
  const badge = { invoices: od, alerts: al, team: S.role === 'admin' ? teamFlags().length : 0 };
  $('#side').innerHTML = `<div class="brand">${MARK('nav')}<div><b>Platinum <span>Express</span></b><i>BOOKS</i></div></div>` +
    NAV.filter(n => !n || typeof n === 'string' || !((n[0] === 'team' || n[0] === 'settings') && tabLocked(n[0]))).map(n => n === null ? '' : typeof n === 'string' ? `<div class="nav-h">${n}</div>` : `<button class="nav ${A.tab === n[0] ? 'on' : ''} ${tabLocked(n[0]) ? 'locked' : ''}" data-a="go" data-k="${n[0]}" ${A.tab === n[0] ? 'aria-current="page"' : ''}>${ico(n[2])}<span>${n[1]}</span>${tabLocked(n[0]) ? `<span class="lk" aria-label="no access">${ico('lock')}</span>` : badge[n[0]] ? `<span class="ct">${badge[n[0]]}</span>` : ''}</button>`).join('') +
    `<div class="side-ft"><div class="me"><span class="av">${esc((S.profile?.name || S.profile?.email || '?').slice(0, 1).toUpperCase())}</span><div style="flex:1;min-width:0"><b>${esc(S.profile?.name || '')}</b><span>${esc(ROLE_NAMES[S.role] || '')}</span></div><button class="btn ib ghost" data-auth="newpass" aria-label="Change password" title="Change password">${ico('lock')}</button><button class="btn ib ghost" data-a="signout" aria-label="Sign out" title="Sign out">${ico('out')}</button></div></div>`;
};
const _renderStaff = render;
render = function () {
  const ready = S.mode === 'cloud' && !(S.loaded < COLS.length + 1 && !S.stale);
  const vb = A.viewAs ? `<div class="banner info viewas">${ico('eye')}<span>You are seeing what a <b>${esc(ROLE_NAMES[A.viewAs])}</b> sees. Nothing can be saved in this view.</span><span style="flex:1"></span><button class="btn sm pri" data-a="viewas" data-k="">Back to admin</button></div>` : '';
  if (ready && tabLocked(A.tab)) {
    document.documentElement.dataset.theme = S.settings.theme === 'dark' ? 'dark' : 'light'; shell();
    const n = NAV.find(x => x && x[0] === A.tab); $('#main').innerHTML = vb + topbar(n ? esc(n[1]) : 'No access') + noAccess(n ? n[1] : 'This page'); return;
  }
  _renderStaff(); if (ready && vb) $('#main').insertAdjacentHTML('afterbegin', vb);
};

/* ---------- worker home: today's work, no money ---------- */
XV.overview = () => {
  if (can('money')) return overview();
  const t = today(), al = alerts(), road = S.runs.filter(onRoad), soon = S.runs.filter(r => ['planned', 'loading'].includes(r.status || 'planned') && (r.depart || '').slice(0, 10) <= addDays(t, 1)).sort((a, b) => (a.depart || '').localeCompare(b.depart || ''));
  const tripsRoad = S.trips.filter(x => ['loading', 'transit'].includes(x.status)), mine = [...S.runs, ...S.trips, ...S.letters].filter(x => x.by === S.me && (x.createdAt || '').slice(0, 10) === t);
  const h = new Date().getHours();
  return topbar(`Good ${h < 12 ? 'morning' : h < 17 ? 'afternoon' : 'evening'}, <b>${esc((S.profile?.name || '').split(' ')[0] || 'there')}</b>`, S.canWrite ? `<button class="btn" data-a="new" data-k="ycash">${ico('cash')}Yango cash-in</button><button class="btn" data-a="new" data-k="trip">${ico('route')}New trip</button><button class="btn pri" data-a="go" data-k="cdz">${ico('truck')}Dispatch a truck</button>` : '') +
    `<div class="grid g4" style="margin-bottom:16px"><div class="card">${kpi('Trucks on the road', road.length + tripsRoad.length, road.filter(r => runT(r).late).length + ' running late')}</div><div class="card">${kpi('Departing by tomorrow', soon.length, 'Congo and Ndola routes')}</div><div class="card">${kpi('Yango cars working', S.yango.filter(c => c.status === 'working').length, S.yango.length + ' car' + (S.yango.length === 1 ? '' : 's'))}</div><div class="card">${kpi('You entered today', mine.length, 'Trucks, trips and letters')}</div></div>
<div class="grid g2"><div class="card pad"><div class="sec-h"><h2>On the road</h2></div>${road.length ? road.map(r => { const tt = runT(r); return `<div class="list-row" style="cursor:pointer" data-a="fxrun" data-id="${esc(r.id)}"><span class="dot" style="background:${tcol(tt.c)}"></span><div style="flex:1"><b>${esc(runTruck(r))}</b> · ${esc(r.from)} → ${esc(r.to)}<div class="small mut">${esc(tt.t)}${r.loc ? ' · ' + esc(r.loc) : ''}</div></div></div>`; }).join('') : '<div class="empty" style="padding:20px">No truck on the road.</div>'}</div>
<div class="card pad"><div class="sec-h"><h2>Needs attention</h2></div>${al.length ? al.slice(0, 10).map(a => `<div class="list-row"${a.go ? ` style="cursor:pointer" data-a="${a.go[0]}" ${a.go[0] === 'go' || a.go[0] === 'ftabgo' ? `data-k="${esc(a.go[1])}"` : `data-id="${esc(a.go[1])}"`}` : ''}><span class="dot" style="background:var(--${a.lvl === 'bad' ? 'bad' : 'warn'})"></span><div style="flex:1">${esc(a.text)}</div></div>`).join('') : '<div class="empty" style="padding:20px">All clear.</div>'}</div></div>`;
};
XV.clients = () => {
  if (can('money')) return clients();
  const q = A.q.toLowerCase(), L = S.clients.filter(c => !q || [c.name, c.contact, c.phone].join(' ').toLowerCase().includes(q)).sort((a, b) => a.name.localeCompare(b.name));
  return topbar('Clients', S.canWrite ? `<button class="btn pri" data-a="new" data-k="client">${ico('plus')}New client</button>` : '') + `<div style="display:flex;gap:10px;margin-bottom:14px"><label class="search">${ico('search')}<input class="inp" id="q" placeholder="Search clients" value="${esc(A.q)}" aria-label="Search clients"></label></div>
<div class="card" style="padding:4px">${L.length ? tbl(['Client', 'Contact', 'Phone', 'Email'], L.map(c => `<tr><td><b>${esc(c.name)}</b></td><td>${esc(c.contact || '')}</td><td class="nw">${esc(c.phone || '')}</td><td>${esc(c.email || '')}</td></tr>`)) : '<div class="empty">No clients.</div>'}</div><p class="small mut" style="margin:10px 4px">${ico('lock')} Balances and invoices: you do not have access to this.</p>`;
};
const _tripsView = XV.trips;
XV.trips = () => {
  if (can('money')) return _tripsView();
  const q = A.q.toLowerCase(), F = A.tripFilt;
  let L = [...S.trips];
  if (q) L = L.filter(x => [x.no, clientName(x.client), x.from, x.to, x.cargo, truckLabel(x), drvName(x.drv)].join(' ').toLowerCase().includes(q));
  if (F !== 'all') L = L.filter(x => { const s = x.status || 'booked'; return F === 'road' ? ['loading', 'transit'].includes(s) : F === 'nopod' ? s === 'delivered' && !x.pod : s === F; });
  L.sort((a, b) => b.date.localeCompare(a.date));
  return topbar('Trips &amp; bookings', S.canWrite ? `<button class="btn pri" data-a="new" data-k="trip">${ico('plus')}New trip / booking</button>` : '') +
    `<div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:14px;align-items:center"><label class="search">${ico('search')}<input class="inp" id="q" placeholder="Search trip, client, route, truck, driver…" value="${esc(A.q)}" aria-label="Search trips"></label>${seg('tfilt', [['all', 'All'], ['booked', 'Booked'], ['road', 'On the road'], ['delivered', 'Delivered'], ['nopod', 'No POD']], F)}</div>
<div class="card" style="padding:4px">${L.length ? tbl(['Trip', 'Date', 'Client', 'Route', 'Truck · driver', 'Status', 'POD'], L.map(x => `<tr class="row" data-a="trip" data-id="${esc(x.id)}" tabindex="0"><td><b class="num">${esc(x.no)}</b></td><td class="nw">${fDate(x.date)}</td><td>${esc(clientName(x.client))}</td><td>${esc(x.from || '')} → ${esc(x.to || '')}<div class="small mut">${esc(x.cargo || '')}</div></td><td>${esc(truckLabel(x))}<div class="small mut">${esc(x.hired ? x.hireDriver || '' : drvName(x.drv))}</div></td><td>${pill({ t: (TRIP_ST[x.status || 'booked'] || TRIP_ST.booked)[0], c: (TRIP_ST[x.status || 'booked'] || TRIP_ST.booked)[1] })}</td><td>${x.pod ? '<span style="color:var(--ok)">✓</span>' : '—'}</td></tr>`)) : '<div class="empty"><h3>No trips</h3></div>'}</div>`;
};
const _editTripS = editTrip;
editTrip = function (x) {
  if (S.role === 'clerk' && x.no) { toast('Only the admin can change saved records'); return; }
  _editTripS(x); if (can('money')) return;
  const h = [...$$('#tf h3')].find(e => /Freight charge/.test(e.textContent)); if (h) { h.nextElementSibling?.remove(); h.remove(); }
  $('#tf [name=hireCost]')?.closest('label')?.remove();
};
const _drawTripS = drawTrip;
drawTrip = function () {
  _drawTripS(); const box = $('#tvw'), x = byId('trips', A.tview); if (!box || !x) return;
  if (!can('money')) {
    box.querySelector('.db > .grid.g4')?.remove();
    $$('.db .card', box).forEach(c => { const t = c.querySelector('h2')?.textContent || ''; if (/Trip costs|Driver advance/.test(t)) c.remove(); });
    $$('.list-row', box).forEach(r => { if (/^(Invoice|We pay)$/.test(r.firstElementChild?.textContent || '')) r.remove(); });
    $$('[data-a=tedit],[data-a=invtrip]', box).forEach(b => { if (S.role === 'clerk' || !can('money')) b.remove(); });
  }
  const db = box.querySelector('.db'); if (db) db.insertAdjacentHTML('afterbegin', apprLine(x));
  if (S.role === 'admin' && !x.appr) box.querySelector('.df .sp')?.insertAdjacentHTML('afterend', `<button class="btn" data-a="fxapprove" data-k="trips" data-id="${esc(x.id)}">${ico('check')}Approve</button>`);
};
const _fleetS = XV.fleet || fleet;
XV.fleet = () => {
  if (!can('money') && ['profit', 'fuel', 'service'].includes(A.fleetTab)) A.fleetTab = 'vehicles';
  let h = _fleetS(); if (can('money')) return h;
  ['profit', 'fuel', 'service'].forEach(k => { h = h.replace(new RegExp(`<button data-a="ftab" data-k="${k}"[^>]*>[^<]*</button>`), ''); });
  return h;
};
const _alertsS = alerts;
alerts = function () { const L = _alertsS(); return can('money') ? L : L.filter(a => !/^(Money|Hired trucks|Fuel)$/.test(a.grp || '')); };

/* ---------- presence: when each person is active, and sign-ins ---------- */
let _pres = null;
function startPresence() {
  if (_pres || !S.sb) return; const ping = ev => S.sb.rpc('pe_seen', { ev }).then(() => { }, () => { });
  ping('open'); _pres = setInterval(() => { if (document.visibilityState === 'visible' && S.mode === 'cloud') ping('ping'); }, 4 * 60e3);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && S.mode === 'cloud') ping('ping'); });
}
const _handleAuthS = handleAuth;
handleAuth = async function (ev, session) {
  if (session && session.user?.user_metadata?.must_change && ev !== 'PASSWORD_RECOVERY') { S.session = session; S.profile = { email: session.user.email }; showAuth('newpass', 'Welcome! Your admin made this login for you. Choose your own password to finish.'); return; }
  await _handleAuthS(ev, session);
  if (S.mode === 'cloud' && !A.viewAs) { startPresence(); if (S.role === 'admin') loadStaff(); }
};

/* ======================= TEAM ACTIVITY (admin only) ======================= */
Object.assign(A, { team: { rows: [], loaded: false, loading: false, days: 7, who: '', col: '', act: '' } });
async function loadAudit() {
  const T = A.team; if (T.loading || S.role !== 'admin') return; T.loading = true;
  const since = new Date(Date.now() - T.days * 864e5).toISOString();
  const { data, error } = await S.sb.from('pe_audit').select('id,at,uid,who,role,action,col,rec_id,summary,changes').gte('at', since).order('at', { ascending: false }).limit(2000);
  T.loading = false; T.loaded = true; T.err = error ? errText(error) : ''; T.rows = data || []; if (A.tab === 'team') render();
}
const isOnline = p => p.last_seen && Date.now() - Date.parse(p.last_seen) < 6 * 60e3;
const localHour = iso => new Date(iso).getHours();
const device = ua => { ua = ua || ''; const b = /Edg\//.test(ua) ? 'Edge' : /Chrome\//.test(ua) ? 'Chrome' : /Firefox\//.test(ua) ? 'Firefox' : /Safari\//.test(ua) ? 'Safari' : 'Browser'; const o = /Windows/.test(ua) ? 'Windows' : /Android/.test(ua) ? 'Android' : /iPhone|iPad/.test(ua) ? 'iPhone' : /Mac OS/.test(ua) ? 'Mac' : /Linux/.test(ua) ? 'Linux' : ''; return b + (o ? ' on ' + o : ''); };
const MONEYKEYS = ['amount', 'rate', 'earned', 'handed', 'fuel', 'hireCost', 'agreed', 'pays', 'items', 'alloc', 'qty', 'discount', 'basic', 'principal', 'charges', 'vat', 'cost', 'target'];
const fmtVal = v => v == null || v === '' ? '—' : typeof v === 'object' ? (Array.isArray(v) ? v.length + ' item' + (v.length === 1 ? '' : 's') : '…') : String(v).slice(0, 60);
function changeText(r) {
  const c = r.changes || {};
  if (r.action === 'change') return Object.entries(c).slice(0, 4).map(([k, [o, n]]) => `${k}: ${fmtVal(o)} → ${fmtVal(n)}`).join(' · ') + (Object.keys(c).length > 4 ? ' …' : '');
  if (r.action === 'add' || r.action === 'delete') return ['from', 'to', 'status', 'amount', 'earned', 'driver', 'reg', 'cargo', 'subject'].filter(k => c[k] != null && c[k] !== '').slice(0, 4).map(k => `${k}: ${fmtVal(c[k])}`).join(' · ');
  if (r.action === 'open') return device(r.summary);
  if (r.action === 'staff added' || r.action === 'staff changed') return Object.entries(c).map(([k, v]) => `${k}: ${fmtVal(v[0])} → ${fmtVal(v[1])}`).join(' · ');
  return '';
}
function teamFlags() {
  const R = A.team.rows || [], out = [], seenUA = {};
  [...R].reverse().forEach(r => {
    if (r.action === 'open' && r.uid) { const d = device(r.summary); if (seenUA[r.uid] && !seenUA[r.uid].has(d)) out.push({ r, lvl: 'warn', t: `${r.who} signed in from a new device: ${d}` }); (seenUA[r.uid] = seenUA[r.uid] || new Set()).add(d); }
  });
  const hours = {};
  R.forEach(r => {
    if (r.role === 'admin') return;
    if (r.action === 'blocked') out.push({ r, lvl: 'bad', t: `${r.who} was blocked: ${r.summary || ''}` });
    if (r.action === 'error') out.push({ r, lvl: 'warn', t: `App problem for ${r.who}: ${r.summary || ''}` });
    if (r.action === 'delete') out.push({ r, lvl: 'warn', t: `${r.who} deleted ${SECTION[r.col] || r.col} ${r.summary || ''}` });
    if (['add', 'change', 'delete'].includes(r.action)) { const h = localHour(r.at); if (h < 6 || h >= 20) out.push({ r, lvl: 'warn', t: `${r.who} worked after hours (${new Date(r.at).toTimeString().slice(0, 5)}): ${ACTN[r.action][0].toLowerCase()} ${SECTION[r.col] || r.col} ${r.summary || ''}` });
      const k = r.uid + r.at.slice(0, 13); hours[k] = (hours[k] || 0) + 1; if (hours[k] === 41) out.push({ r, lvl: 'warn', t: `${r.who} made over 40 entries within one hour` }); }
    if (r.action === 'change' && Object.keys(r.changes || {}).some(k => MONEYKEYS.includes(k))) out.push({ r, lvl: 'warn', t: `${r.who} changed an amount in ${SECTION[r.col] || r.col} ${r.summary || ''}` });
  });
  return out.sort((a, b) => b.r.at.localeCompare(a.r.at));
}
XV.team = () => {
  if (S.role !== 'admin') return noAccess('Team activity');
  const T = A.team; if (!T.loaded && !T.loading) loadAudit();
  const staff = (S.staff || []).filter(p => p.role !== 'pending' || true), t = today();
  let R = T.rows; if (T.who) R = R.filter(r => r.uid === T.who); if (T.col) R = R.filter(r => r.col === T.col); if (T.act) R = R.filter(r => T.act === 'edits' ? ['add', 'change', 'delete'].includes(r.action) : r.action === T.act);
  const F = teamFlags(), todayRows = T.rows.filter(r => new Date(r.at).toDateString() === new Date().toDateString());
  const waiting = [...S.runs.filter(r => !r.appr && r.status !== 'cancelled').map(r => ({ col: 'runs', r, t: `${runTruck(r)} · ${r.from} → ${r.to}`, s: ROUTES[r.route]?.name || '' })), ...S.trips.filter(x => !x.appr && x.status !== 'cancelled').map(x => ({ col: 'trips', r: x, t: `${x.no} · ${x.from} → ${x.to}`, s: 'Trip · ' + clientName(x.client) }))].sort((a, b) => (b.r.createdAt || '').localeCompare(a.r.createdAt || ''));
  const card = p => { const mine = todayRows.filter(r => r.uid === p.id && ['add', 'change', 'delete'].includes(r.action)), last = T.rows.find(r => r.uid === p.id && r.action !== 'open'), fl = F.filter(f => f.r.uid === p.id).length;
    return `<div class="card pad tcard"><div class="sec-h" style="margin:0 0 6px"><span class="av">${esc((p.name || p.email || '?').slice(0, 1).toUpperCase())}</span><div style="flex:1;min-width:0"><b>${esc(p.name || shownLogin(p.email))}</b><div class="small mut">${esc(shownLogin(p.email))}</div></div>${pill({ t: ROLE_NAMES[p.role] || p.role, c: p.role === 'admin' ? 'p-ok' : p.role === 'disabled' ? 'p-bad' : p.role === 'pending' ? 'p-warn' : 'p-info' })}</div>
<div class="small" style="margin:8px 0"><span class="dot" style="background:${isOnline(p) ? 'var(--ok)' : 'var(--ink3)'}"></span> ${isOnline(p) ? '<b style="color:var(--ok)">Online now</b>' : p.last_seen ? 'Last seen ' + ago(fromMs(Date.parse(p.last_seen))) : 'Never signed in'}</div>
<div class="small">Today: <b>${mine.length}</b> entr${mine.length === 1 ? 'y' : 'ies'}${fl ? ` · <b style="color:var(--warn)">${fl} to check</b>` : ''}</div><div class="small mut" style="margin-top:2px">${last ? esc(ACTN[last.action]?.[0] || last.action) + ' ' + esc(SECTION[last.col] || last.col || '') + ' ' + esc(last.summary || '') + ' · ' + ago(fromMs(Date.parse(last.at))) : 'No activity in this period'}</div>
<div class="chips" style="margin-top:12px"><button class="btn sm" data-a="tmwho" data-id="${esc(p.id)}">${ico('eye')}Activity</button>${p.id !== S.me ? `<button class="btn sm" data-a="tmstaff" data-id="${esc(p.id)}">${ico('cog')}Manage</button>` : ''}</div></div>`; };
  const rows = R.slice(0, 400);
  return topbar('Team activity', `<button class="btn" data-a="tmcsv">${ico('dl')}CSV</button><button class="btn" data-a="viewas" data-k="clerk">${ico('eye')}View as a worker</button><button class="btn" data-a="tmreload">Refresh</button><button class="btn pri" data-a="tmadd">${ico('plus')}Add a worker</button>`) +
    `<p class="mut" style="margin-top:0">${ico('lock')} Only you can see this page. Workers can't see it, and nothing tells them when you look. Every entry, change, deletion and sign-in is written by the database itself, so it can't be edited or erased — not even from here.</p>${T.err ? `<div class="banner">${ico('alert')}<span>Activity could not load: ${esc(T.err)}</span></div>` : ''}
<div class="grid g4" style="margin-bottom:16px"><div class="card">${kpi('Online now', staff.filter(isOnline).length, staff.filter(p => !['disabled', 'pending'].includes(p.role)).length + ' active logins')}</div><div class="card">${kpi('Entries today', todayRows.filter(r => ['add', 'change', 'delete'].includes(r.action)).length, todayRows.filter(r => r.action === 'open').length + ' sign-ins')}</div><div class="card ${F.some(f => f.lvl === 'bad') ? 'kbad' : ''}">${kpi('Worth a look', F.length, 'Last ' + T.days + ' days')}</div><div class="card">${kpi('Waiting for approval', waiting.length, 'Truck movements and trips')}</div></div>
<div class="grid g3" style="margin-bottom:18px">${staff.map(card).join('') || '<div class="card pad">No staff yet.</div>'}</div>
<div class="grid g2" style="margin-bottom:18px"><div class="card pad"><div class="sec-h"><h2>Worth a look</h2><span class="sp"></span><span class="pill ${F.length ? 'p-warn' : 'p-ok'}">${F.length}</span></div>${F.length ? F.slice(0, 12).map(f => `<div class="list-row" style="cursor:pointer" data-a="tmrow" data-id="${esc(f.r.id)}"><span class="dot" style="background:var(--${f.lvl === 'bad' ? 'bad' : 'warn'})"></span><div style="flex:1">${esc(f.t)}<div class="small mut">${fDT(fromMs(Date.parse(f.r.at)))}</div></div></div>`).join('') : '<div class="empty" style="padding:20px">Nothing unusual. App problems, blocked attempts, deletions, after-hours work (before 06:00 or after 20:00), amount changes and new devices show here.</div>'}</div>
<div class="card pad"><div class="sec-h"><h2>Waiting for approval</h2><span class="sp"></span>${waiting.length > 1 ? '<button class="btn sm" data-a="tmapproveall">Approve all</button>' : ''}</div>${waiting.length ? waiting.slice(0, 12).map(w => `<div class="list-row"><div style="flex:1;cursor:pointer" data-a="${w.col === 'runs' ? 'fxrun' : 'trip'}" data-id="${esc(w.r.id)}"><b>${esc(w.t)}</b><div class="small mut">${esc(w.s)}${w.r.by ? ' · entered by ' + esc(staffName(w.r.by) || '?') : ''}${w.r.createdAt ? ' · ' + ago(fromMs(Date.parse(w.r.createdAt))) : ''}</div></div><button class="btn sm pri" data-a="fxapprove" data-k="${w.col}" data-id="${esc(w.r.id)}">${ico('check')}Approve</button></div>`).join('') : '<div class="empty" style="padding:20px">Everything is approved.</div>'}</div></div>
<div class="sec-h"><h2>Everything that happened</h2></div>
<div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:14px;align-items:center"><select class="inp" id="tmWho" style="max-width:220px" aria-label="Person">${opts([['', 'Everyone'], ...staff.map(p => [p.id, p.name || p.email])], T.who)}</select><select class="inp" id="tmCol" style="max-width:200px" aria-label="Section">${opts([['', 'All sections'], ...Object.entries(SECTION).sort((a, b) => a[1].localeCompare(b[1]))], T.col)}</select><select class="inp" id="tmAct" style="max-width:200px" aria-label="Kind">${opts([['', 'Everything'], ['edits', 'Entries & changes'], ['add', 'Added'], ['change', 'Changed'], ['delete', 'Deleted'], ['blocked', 'Blocked'], ['error', 'App problems'], ['open', 'Sign-ins']], T.act)}</select>${seg('tmdays', [['1', 'Today'], ['7', '7 days'], ['30', '30 days'], ['90', '90 days']], String(T.days))}</div>
<div class="card" style="padding:4px">${T.loading && !T.rows.length ? '<div class="empty">Loading activity…</div>' : rows.length ? tbl(['When', 'Who', 'What', 'Section', 'Record', 'Details'], rows.map(r => `<tr class="row" data-a="tmrow" data-id="${esc(r.id)}" tabindex="0"><td class="nw">${fDT(fromMs(Date.parse(r.at)))}</td><td><b>${esc(r.who || '—')}</b><div class="small mut">${esc(ROLE_NAMES[r.role] || r.role || '')}</div></td><td>${pill({ t: ACTN[r.action]?.[0] || r.action, c: ACTN[r.action]?.[1] || 'p-mut' })}</td><td>${esc(SECTION[r.col] || r.col || '')}</td><td>${esc(r.summary && r.action !== 'open' ? r.summary : '')}</td><td class="small">${esc(changeText(r))}</td></tr>`)) + (R.length > 400 ? `<p class="small mut" style="padding:10px 14px">Showing the latest 400 of ${R.length}. Narrow it with the filters or download the CSV.</p>` : '') : '<div class="empty">Nothing in this period.</div>'}</div>`;
};
function viewAuditRow(id) {
  const r = A.team.rows.find(x => String(x.id) === String(id)); if (!r) return;
  const c = r.changes || {}, entries = r.action === 'change' ? Object.entries(c).map(([k, [o, n]]) => [k, o, n]) : Object.entries(c).map(([k, v]) => [k, r.action === 'delete' ? v : null, r.action === 'delete' ? null : v]);
  const show = v => v == null ? '<span class="mut">—</span>' : `<code>${esc(typeof v === 'object' ? JSON.stringify(v, null, 1).slice(0, 600) : String(v).slice(0, 600))}</code>`;
  openDrawer(`<div class="dh"><div><h2>${esc(ACTN[r.action]?.[0] || r.action)} · ${esc(SECTION[r.col] || r.col || '')}</h2><div class="small mut" style="margin-top:4px">${esc(r.who || '—')} (${esc(ROLE_NAMES[r.role] || r.role || '—')}) · ${fDT(fromMs(Date.parse(r.at)))}</div></div><span class="sp"></span><button class="btn ib ghost" data-a="close" aria-label="Close">${ico('x')}</button></div>
<div class="db">${r.summary ? `<p><b>${esc(r.action === 'open' ? device(r.summary) : r.summary)}</b></p>` : ''}${r.action === 'open' ? `<p class="small mut">${esc(r.summary || '')}</p>` : ''}${entries.length ? tbl(['Field', 'Before', 'After'], entries.filter(e => !['updatedAt', 'createdAt', 'by', 'id'].includes(e[0])).map(([k, o, n]) => `<tr><td><b>${esc(k)}</b></td><td>${show(o)}</td><td>${show(n)}</td></tr>`), '', 'plain') : ''}
${r.rec_id && r.col === 'runs' && byId('runs', r.rec_id) ? `<button class="btn" data-a="fxrun" data-id="${esc(r.rec_id)}">Open this truck</button>` : ''}${r.rec_id && r.col === 'trips' && byId('trips', r.rec_id) ? `<button class="btn" data-a="trip" data-id="${esc(r.rec_id)}">Open this trip</button>` : ''}</div>`, true);
}
function viewPerson(id) {
  const p = (S.staff || []).find(x => x.id === id); if (!p) return; const R = A.team.rows.filter(r => r.uid === id);
  const days = []; for (let i = 13; i >= 0; i--) days.push(addDays(today(), -i));
  const per = d => R.filter(r => ['add', 'change', 'delete'].includes(r.action) && fromMs(Date.parse(r.at)).slice(0, 10) === d).length, mx = Math.max(1, ...days.map(per));
  const devs = [...new Set(R.filter(r => r.action === 'open').map(r => device(r.summary)))];
  openDrawer(`<div class="dh"><div><h2>${esc(p.name || shownLogin(p.email))}</h2><div style="margin-top:4px;display:flex;gap:8px;align-items:center">${pill({ t: ROLE_NAMES[p.role] || p.role, c: 'p-info' })}<span class="small mut">${isOnline(p) ? 'Online now' : p.last_seen ? 'Last seen ' + ago(fromMs(Date.parse(p.last_seen))) : 'Never signed in'}</span></div></div><span class="sp"></span><button class="btn ib ghost" data-a="close" aria-label="Close">${ico('x')}</button></div>
<div class="db"><div class="grid g4" style="margin-bottom:16px"><div class="card">${kpi('Added', R.filter(r => r.action === 'add').length, 'Last ' + A.team.days + ' days')}</div><div class="card">${kpi('Changed', R.filter(r => r.action === 'change').length, '')}</div><div class="card">${kpi('Blocked', R.filter(r => r.action === 'blocked').length, 'Tried what they may not')}</div><div class="card">${kpi('Sign-ins', R.filter(r => r.action === 'open').length, devs.join(', ') || 'No devices yet')}</div></div>
<div class="card pad" style="margin-bottom:16px"><div class="sec-h"><h2>Entries per day, last 14 days</h2></div><div class="bars" role="img" aria-label="Entries per day">${days.map(d => `<div class="c" title="${fDate(d)}: ${per(d)}"><div class="b in" style="height:${per(d) / mx * 100}%;width:60%;margin:0 auto"></div><div class="x">${+d.slice(8)}</div></div>`).join('')}</div></div>
<div class="card" style="padding:4px">${R.length ? tbl(['When', 'What', 'Section', 'Record', 'Details'], R.slice(0, 150).map(r => `<tr class="row" data-a="tmrow" data-id="${esc(r.id)}"><td class="nw">${fDT(fromMs(Date.parse(r.at)))}</td><td>${pill({ t: ACTN[r.action]?.[0] || r.action, c: ACTN[r.action]?.[1] || 'p-mut' })}</td><td>${esc(SECTION[r.col] || r.col || '')}</td><td>${esc(r.action === 'open' ? '' : r.summary || '')}</td><td class="small">${esc(changeText(r))}</td></tr>`)) : '<div class="empty">No activity in this period.</div>'}</div></div>`, true);
}
const genPass = () => { const w = ['kite', 'river', 'cargo', 'eagle', 'baobab', 'falcon', 'zambezi', 'copper', 'lion', 'mango', 'diesel', 'convoy']; const r = n => crypto.getRandomValues(new Uint32Array(1))[0] % n; return 'Platinum-' + (1000 + r(9000)) + '-' + w[r(w.length)]; };
function addWorker() {
  openDrawer(dh('Add a worker') + `<div class="db" id="sf"><p class="mut" style="margin-top:0">Make a login for someone. Give them the email and starting password; the first time they sign in they choose their own password.</p><div class="fg">
<label class="f w2">Full name<input class="inp" name="name" autofocus autocomplete="off"></label><label class="f w2">Email (their login)<input class="inp" type="email" name="email" autocomplete="off"></label>
<label class="f w2">What they can do<select class="inp" name="role" id="sRole">${opts([['clerk', 'Worker'], ['viewer', 'View only'], ['accounts', 'Accounts'], ['admin', 'Admin']], 'clerk')}</select></label><label class="f w2">Starting password<input class="inp" name="password" value="${esc(genPass())}" autocomplete="new-password"></label></div>
<p class="small" id="sHelp" style="margin:10px 0 0">${esc(ROLE_HELP.clerk)}</p></div>
<div class="df"><span class="small mut" id="edMsg" role="alert"></span><span class="sp"></span><button class="btn" data-a="close">Cancel</button><button class="btn pri" data-a="tmcreate">Create login</button></div>`);
}
async function createWorker() {
  const f = form($('#sf')), msg = t => $('#edMsg').textContent = t;
  if (!f.name) return msg('Enter their name.'); if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email)) return msg('Enter a real email address.'); if (f.password.length < 8) return msg('The password needs at least 8 characters.');
  if (A.busy) return; A.busy = true; const b = $('[data-a=tmcreate]'); if (b) b.disabled = true;
  const { error } = await S.sb.rpc('pe_create_staff', { p_email: f.email, p_password: f.password, p_name: f.name, p_role: f.role }); A.busy = false;
  if (error) { msg(error.message); if (b) b.disabled = false; return; }
  await loadStaff(); A.team.loaded = false; logIt('Created login for ' + f.name, ROLE_NAMES[f.role]);
  const txt = `Platinum Express Books\n${location.origin + location.pathname}\nEmail: ${f.email}\nStarting password: ${f.password}\nYou will choose your own password when you first sign in.`;
  openDrawer(dh('Login ready') + `<div class="db"><p>${esc(f.name)} can sign in now as <b>${esc(ROLE_NAMES[f.role])}</b>.</p><div class="card pad"><div class="list-row"><span class="mut" style="width:150px">Website</span><b>${esc(location.origin + location.pathname)}</b></div><div class="list-row"><span class="mut" style="width:150px">Email</span><b>${esc(f.email)}</b></div><div class="list-row"><span class="mut" style="width:150px">Starting password</span><b class="num">${esc(f.password)}</b></div></div>
<p class="small mut">Give these to them in person or by message. They'll be asked to choose their own password the first time they sign in.</p><div class="chips"><button class="btn pri" data-a="tmcopy" data-k="${esc(txt)}">${ico('copy')}Copy login details</button><button class="btn" data-a="close">Done</button></div></div>`);
}
function manageStaff(id) {
  const p = (S.staff || []).find(x => x.id === id); if (!p) return;
  openDrawer(dh(esc(p.name || shownLogin(p.email)), `<span class="small mut">${esc(shownLogin(p.email))}</span>`) + `<div class="db"><div class="card pad" style="margin-bottom:14px"><div class="sec-h"><h2>What they can do</h2></div><select class="inp" data-rolesel="${esc(p.id)}" aria-label="Role">${opts([['clerk', 'Worker'], ['viewer', 'View only'], ['accounts', 'Accounts'], ['admin', 'Admin'], ['pending', 'Waiting for approval'], ['disabled', 'Disabled — no access']], p.role)}</select><p class="small mut" style="margin-bottom:0">${esc(ROLE_HELP[p.role] || '')}</p></div>
<div class="card pad" style="margin-bottom:14px"><div class="sec-h"><h2>Password</h2></div><p class="small mut" style="margin-top:0">Give them a new starting password. They are signed out everywhere and must choose their own password when they next sign in.</p><div class="fg" style="align-items:end"><label class="f w2">New starting password<input class="inp" id="rpw" value="${esc(genPass())}" autocomplete="new-password"></label><button class="btn" data-a="tmreset" data-id="${esc(p.id)}">Reset password</button></div></div>
<div class="card pad"><div class="sec-h"><h2>Access</h2></div><div class="chips"><button class="btn" data-a="tmkick" data-id="${esc(p.id)}">${ico('out')}Sign them out now</button>${p.role !== 'disabled' ? `<button class="btn bad" data-a="tmdisable" data-id="${esc(p.id)}">${ico('lock')}Switch off access</button>` : ''}</div><p class="small mut">Switching off works immediately: the database refuses them even if their screen is still open.</p></div></div>`);
}
Object.assign(XACT, {
  tmreload: () => { A.team.loaded = false; loadStaff(); loadAudit(); },
  tmdays: b => { A.team.days = +b.dataset.k; A.team.loaded = false; loadAudit(); render(); },
  tmwho: b => { A.team.who = b.dataset.id; viewPerson(b.dataset.id); render(); },
  tmrow: b => viewAuditRow(b.dataset.id),
  tmstaff: b => manageStaff(b.dataset.id),
  tmadd: () => addWorker(),
  tmcreate: () => createWorker(),
  tmcopy: async b => { try { await navigator.clipboard.writeText(b.dataset.k); toast('Copied'); } catch { toast('Copy did not work — select the text instead'); } },
  tmreset: async b => { const pw = $('#rpw')?.value || ''; if (pw.length < 8) return toast('The password needs at least 8 characters'); if (!await confirmBox('Reset this password? They are signed out everywhere and must choose a new one.', 'Reset')) return; const { error } = await S.sb.rpc('pe_reset_staff_password', { target: b.dataset.id, p_password: pw }); if (error) return toast(error.message); A.team.loaded = false; const p = S.staff.find(x => x.id === b.dataset.id); openDrawer(dh('Password reset') + `<div class="db"><p>New starting password for <b>${esc(p?.name || p?.email || '')}</b>:</p><p class="num" style="font-size:22px"><b>${esc(pw)}</b></p><div class="chips"><button class="btn pri" data-a="tmcopy" data-k="${esc(pw)}">${ico('copy')}Copy</button><button class="btn" data-a="close">Done</button></div></div>`); },
  tmkick: async b => { const { error } = await S.sb.rpc('pe_sign_out_staff', { target: b.dataset.id }); toast(error ? error.message : 'Signed out on every device'); A.team.loaded = false; },
  tmdisable: async b => { if (!await confirmBox('Switch off this person’s access now? You can switch it back on later.', 'Switch off', true)) return; const { error } = await S.sb.rpc('pe_set_role', { target: b.dataset.id, new_role: 'disabled' }); if (error) return toast(error.message); await S.sb.rpc('pe_sign_out_staff', { target: b.dataset.id }); toast('Access switched off'); await loadStaff(); A.team.loaded = false; manageStaff(b.dataset.id); },
  tmapproveall: async () => { const W = [...S.runs.filter(r => !r.appr && r.status !== 'cancelled').map(r => ['runs', r.id]), ...S.trips.filter(x => !x.appr && x.status !== 'cancelled').map(x => ['trips', x.id])]; if (!await confirmBox(`Approve all ${W.length}?`, 'Approve all')) return; for (const [c, id] of W) await approve(c, id); toast('All approved'); render(); },
  tmcsv: () => { const R = A.team.rows; saveFile(`platinum-express-activity-${today()}.csv`, csv([['When', 'Who', 'Role', 'What', 'Section', 'Record', 'Details'], ...R.map(r => [r.at, r.who, r.role, ACTN[r.action]?.[0] || r.action, SECTION[r.col] || r.col, r.action === 'open' ? '' : r.summary, changeText(r)])])); },
  viewas: b => { if (!b.dataset.k) { A.viewAs = ''; S.role = S.profile.role; S.canWrite = can('write'); toast('Back to admin'); } else if (S.profile?.role === 'admin') { A.viewAs = b.dataset.k; S.role = b.dataset.k; S.canWrite = false; A.tab = 'overview'; toast('Viewing as a worker'); } closeDrawer(); render(); window.scrollTo(0, 0); }
});
document.addEventListener('change', e => {
  const t = e.target;
  if (t.id === 'tmWho') { A.team.who = t.value; render(); } if (t.id === 'tmCol') { A.team.col = t.value; render(); } if (t.id === 'tmAct') { A.team.act = t.value; render(); }
  if (t.id === 'sRole') { const h = $('#sHelp'); if (h) h.textContent = ROLE_HELP[t.value] || ''; }
  if (t.dataset.rolesel && A.tab === 'team') setTimeout(() => { A.team.loaded = false; loadStaff(); }, 800);
});
