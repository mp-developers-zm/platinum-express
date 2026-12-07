/* Platinum Books — transport operations: trips, POD, advances, fuel, maintenance, tyres,
   documents, suppliers, parts store, payroll, loans, alerts and transport reports */
'use strict';
Object.assign(IC, {
  route: '<circle cx="6" cy="19" r="2.5"/><circle cx="18" cy="5" r="2.5"/><path d="M8.5 19H15a3.5 3.5 0 0 0 0-7H9a3.5 3.5 0 0 1 0-7h6.5"/>',
  doc: '<path d="M7 3h7l5 5v12a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M14 3v5h5"/><circle cx="12" cy="14" r="2.5"/><path d="m13.8 15.8 1.7 2.7"/>',
  store: '<path d="M4 9 5.5 4h13L20 9M4 9h16v11H4zM4 9a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0A2.7 2.7 0 0 0 20 9"/><path d="M10 20v-5h4v5"/>',
  box: '<path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5z"/><path d="M3 7.5 12 12l9-4.5M12 12v9"/>',
  pay: '<rect x="3" y="6" width="18" height="13" rx="2"/><circle cx="12" cy="12.5" r="2.5"/><path d="M6 9.5h.01M18 15.5h.01"/>',
  bank: '<path d="M3 10 12 4l9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/>',
  bell: '<path d="M6 16V11a6 6 0 1 1 12 0v5l2 2H4z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  up: '<path d="M12 19V6m-5 5 5-5 5 5M5 4h14"/>', fuel: '<path d="M4 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M3 21h12M4 10h10"/><path d="M14 8h2.5a1.5 1.5 0 0 1 1.5 1.5V16a1.5 1.5 0 0 0 3 0V8l-3-3"/>',
  pin: '<path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>'
});
const XNEW = {};
const addMonths = (d, n) => { const [y, m, dd] = d.split('-').map(Number); const x = new Date(Date.UTC(y, m - 1 + n, 1)); const last = new Date(Date.UTC(x.getUTCFullYear(), x.getUTCMonth() + 1, 0)).getUTCDate(); x.setUTCDate(Math.min(dd, last)); return x.toISOString().slice(0, 10); };
const sumBy = (a, f) => r2(a.reduce((s, x) => s + (+f(x) || 0), 0));
const vehName = id => byId('vehicles', id)?.reg || '';
const drvName = id => byId('drivers', id)?.name || '';
const inP = (d, f, t) => d && d >= f && d <= t;
const seg = (key, list, cur) => `<div class="seg" role="group">${list.map(([k, n]) => `<button data-a="${key}" data-k="${k}" class="${cur === k ? 'on' : ''}">${n}</button>`).join('')}</div>`;
const tbl = (head, rows, foot = '', cls = 'stack') => `<div class="tw"><table class="${cls}"><thead><tr>${head.map(h => `<th class="${/^[>]/.test(h) ? 'r' : ''}">${h.replace(/^>/, '')}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody>${foot ? `<tfoot>${foot}</tfoot>` : ''}</table></div>`;
const dh = (title, sub = '') => `<div class="dh"><div><h2>${title}</h2>${sub ? `<div style="margin-top:4px;display:flex;gap:8px;align-items:center;flex-wrap:wrap">${sub}</div>` : ''}</div><span class="sp"></span><button class="btn ib ghost" data-a="close" aria-label="Close">${ico('x')}</button></div>`;
const dueTxt = d => { if (!d) return { t: 'No date', c: 'p-mut', n: 9999 }; const n = daysBetween(today(), d); return n < 0 ? { t: 'Expired ' + fDate(d), c: 'p-bad', n } : n <= 30 ? { t: n === 0 ? 'Expires today' : 'In ' + n + ' day' + (n === 1 ? '' : 's'), c: 'p-warn', n } : { t: fDate(d), c: 'p-ok', n }; };
const empOpts = sel => `<option value="">—</option>${S.drivers.filter(d => d.status !== 'Left').map(v => `<option value="${esc(v.id)}" ${v.id === sel ? 'selected' : ''}>${esc(v.name)}${v.role && v.role !== 'Driver' ? ' · ' + esc(v.role) : ''}</option>`).join('')}`;
const payFrom = sel => opts([['cash', 'Cash'], ['bank', 'Bank'], ['momo', 'Mobile money']], sel || 'bank');
Object.assign(A, { tripFilt: 'all', papFilt: 'all', repTab: 'clients' });

/* ======================= TRIPS ======================= */
const TRIP_ST = { booked: ['Booked', 'p-warn'], loading: ['Loading', 'p-warn'], transit: ['In transit', 'p-info'], delivered: ['Delivered', 'p-ok'], cancelled: ['Cancelled', 'p-mut'] };
const BASIS = [['trip', 'per trip'], ['tonne', 'per tonne'], ['km', 'per km'], ['day', 'per day'], ['litre', 'per litre'], ['load', 'per load']];
const tripFreight = t => r2((+t.rate || 0) * (t.basis === 'trip' || !t.basis ? 1 : (+t.qty || 0)));
const tripFreightK = t => r2(tripFreight(t) * ((t.currency && t.currency !== 'ZMW') ? (+t.fx || S.settings.usdRate || 1) : 1));
const tripExps = t => S.expenses.filter(x => x.trip === t.id && !x.void);
const tripCost = t => r2(sumBy(tripExps(t), x => +x.amount - (+x.vat || 0)));
const tripAdv = t => S.advances.filter(a => a.trip === t.id && !a.void);
const tripInv = t => { const i = t.inv && byId('docs', t.inv); return i && !i.void ? i : null; };
const tripKm = t => (+t.odoEnd && +t.odoStart) ? Math.max(0, +t.odoEnd - +t.odoStart) : (+t.km || 0);
function tripState(t) {
  if (t.status === 'cancelled') return { k: 'cancelled', t: 'Cancelled', c: 'p-mut' };
  const i = tripInv(t); if (i) { const s = invState(i); return s.k === 'paid' ? { k: 'paid', t: 'Paid', c: 'p-ok' } : { k: 'invoiced', t: 'Invoiced · ' + i.no, c: 'p-info' }; }
  const s = TRIP_ST[t.status || 'booked']; return { k: t.status || 'booked', t: s[0], c: s[1] };
}
function tripNo(date) { const y = (date || today()).slice(0, 4), pre = (S.settings.pre_trip || 'TRP') + '-' + y + '-'; let m = 0; S.trips.forEach(t => { if (t.no && t.no.startsWith(pre)) m = Math.max(m, parseInt(t.no.slice(pre.length)) || 0); }); return pre + String(m + 1).padStart(4, '0'); }
const tripOpts = sel => `<option value="">— not for a trip —</option>${[...S.trips].filter(t => t.status !== 'cancelled' || t.id === sel).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 150).map(t => `<option value="${esc(t.id)}" ${t.id === sel ? 'selected' : ''}>${esc(t.no)} · ${esc(t.from || '')} → ${esc(t.to || '')}</option>`).join('')}`;
const truckLabel = t => t.hired ? `Hired · ${t.hireReg || '?'}` : vehName(t.veh) || '—';

XV.trips = () => {
  const [f, t, lbl] = period(); const q = A.q.toLowerCase();
  let L = S.trips.filter(x => inP(x.date, f, t));
  if (q) L = L.filter(x => [x.no, clientName(x.client), x.from, x.to, x.cargo, truckLabel(x), drvName(x.drv), x.po].join(' ').toLowerCase().includes(q));
  const F = A.tripFilt;
  if (F !== 'all') L = L.filter(x => { const s = tripState(x).k; return F === 'road' ? ['loading', 'transit'].includes(s) : F === 'toinv' ? s === 'delivered' : F === 'nopod' ? s !== 'cancelled' && ['delivered', 'invoiced', 'paid'].includes(s) && !x.pod : s === F; });
  L.sort((a, b) => b.date.localeCompare(a.date) || (b.no || '').localeCompare(a.no || ''));
  const live = S.trips.filter(x => inP(x.date, f, t) && x.status !== 'cancelled');
  const fr = sumBy(live, tripFreightK), co = sumBy(live, tripCost);
  const toInv = S.trips.filter(x => tripState(x).k === 'delivered'), noPod = S.trips.filter(x => ['delivered', 'invoiced', 'paid'].includes(tripState(x).k) && !x.pod);
  return topbar('Trips &amp; bookings', `<button class="btn" data-a="tripcsv">${ico('dl')}CSV</button><button class="btn" data-a="invtrips">${ico('inv')}Invoice trips</button><button class="btn pri" data-a="new" data-k="trip">${ico('plus')}New trip / booking</button>`) +
    `<div class="grid g4" style="margin-bottom:16px"><div class="card">${kpi('Trips · ' + esc(lbl), live.length, `${sumBy(live, tripKm).toLocaleString()} km driven`)}</div><div class="card">${kpi('Freight earned', money(fr), 'Before VAT')}</div><div class="card">${kpi('Trip costs', money(co), 'Fuel, tolls, allowances, hired trucks')}</div><div class="card">${kpi('Trip profit', money(fr - co), fr ? Math.round((fr - co) / fr * 100) + '% margin' : '')}</div></div>
${toInv.length || noPod.length ? `<div class="banner info">${ico('alert')}<span>${toInv.length ? `${toInv.length} delivered trip${toInv.length === 1 ? '' : 's'} not invoiced yet` : ''}${toInv.length && noPod.length ? ' · ' : ''}${noPod.length ? `${noPod.length} trip${noPod.length === 1 ? '' : 's'} without a signed POD` : ''}</span><span style="flex:1"></span>${toInv.length ? '<button class="btn sm pri" data-a="invtrips">Invoice them</button>' : ''}</div>` : ''}
<div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:14px;align-items:center"><label class="search">${ico('search')}<input class="inp" id="q" placeholder="Search trip, client, route, truck, driver…" value="${esc(A.q)}" aria-label="Search trips"></label>${periodPicker()}${seg('tfilt', [['all', 'All'], ['booked', 'Booked'], ['road', 'On the road'], ['toinv', 'To invoice'], ['nopod', 'No POD'], ['paid', 'Paid']], F)}</div>
<div class="card" style="padding:4px">${L.length ? tbl(['Trip', 'Date', 'Client', 'Route', 'Truck · driver', 'Status', '>Freight', '>Profit'], L.map(x => { const s = tripState(x), fk = tripFreightK(x), p = fk - tripCost(x); return `<tr class="row" data-a="trip" data-id="${esc(x.id)}" tabindex="0"><td><b class="num">${esc(x.no)}</b>${x.pod ? '<div class="small" style="color:var(--ok)">✓ POD</div>' : ''}</td><td class="nw">${fDate(x.date)}</td><td>${esc(clientName(x.client))}</td><td>${esc(x.from || '')} → ${esc(x.to || '')}<div class="small mut">${esc(x.cargo || '')}${x.qty && x.basis === 'tonne' ? ' · ' + esc(x.qty) + ' t' : ''}</div></td><td>${esc(truckLabel(x))}<div class="small mut">${esc(x.hired ? x.hireVendor || '' : drvName(x.drv))}</div></td><td>${pill(s)}</td><td class="r num nw">${money(tripFreight(x), x.currency)}</td><td class="r num nw"><b style="color:${p < 0 ? 'var(--bad)' : 'inherit'}">${x.status === 'cancelled' ? '—' : money(p)}</b></td></tr>`; }), `<tr><td colspan="6">${L.length} trips</td><td class="r num nw">${money(sumBy(L.filter(x => x.status !== 'cancelled'), tripFreightK))}</td><td class="r num nw">${money(sumBy(L.filter(x => x.status !== 'cancelled'), x => tripFreightK(x) - tripCost(x)))}</td></tr>`) : `<div class="empty"><h3>No trips ${A.q || F !== 'all' ? 'match' : 'in ' + esc(lbl)}</h3><p>Book a load, assign a truck and driver, then track it to delivery, POD and invoice.</p><button class="btn pri" data-a="new" data-k="trip">${ico('plus')}New trip / booking</button></div>`}</div>`;
};
XNEW.trip = client => editTrip({ id: uid(), date: today(), client: client || '', status: 'booked', basis: 'trip', qty: '', currency: 'ZMW', fx: S.settings.usdRate });
function editTrip(x) {
  A.tDraft = clean(x);
  openDrawer(dh(x.no ? 'Edit ' + esc(x.no) : 'New trip / booking') + `<div class="db" id="tf"><div class="fg">
<label class="f w2">Client<select class="inp" name="client" autofocus>${clientOpts(x.client).replace('<option value="__new">+ Add a new client</option>', '')}</select></label><label class="f">Loading date<input class="inp" type="date" name="date" value="${esc(x.date)}"></label><label class="f">Status<select class="inp" name="status">${opts(Object.entries(TRIP_ST).map(([k, v]) => [k, v[0]]), x.status || 'booked')}</select></label>
<label class="f w2">Loading point<input class="inp" name="from" value="${esc(x.from || '')}" list="places" placeholder="e.g. Lafarge, Chilanga"></label><label class="f w2">Delivery point<input class="inp" name="to" value="${esc(x.to || '')}" list="places" placeholder="e.g. Kitwe"></label>
<label class="f w2">Cargo<input class="inp" name="cargo" value="${esc(x.cargo || '')}" placeholder="e.g. Cement, 680 bags"></label><label class="f">Weight / volume<input class="inp" name="weight" value="${esc(x.weight || '')}" placeholder="34 t"></label><label class="f">Client order / PO<input class="inp" name="po" value="${esc(x.po || '')}"></label>
</div><h3 style="margin:20px 0 8px;font-size:17px">Freight charge</h3><div class="fg"><label class="f">Charged<select class="inp" name="basis" id="trBasis">${opts(BASIS, x.basis || 'trip')}</select></label><label class="f ${x.basis === 'trip' || !x.basis ? 'hide' : ''}" id="trQtyW">Quantity<input class="inp" type="number" step="any" name="qty" value="${esc(x.qty || '')}"></label><label class="f">Rate<input class="inp" type="number" step="0.01" name="rate" value="${esc(x.rate || '')}"></label><label class="f">Currency<select class="inp" name="currency">${opts([['ZMW', 'ZMW'], ['USD', 'USD'], ['ZAR', 'ZAR']], x.currency || 'ZMW')}</select></label><label class="f">Rate to ZMW<input class="inp" type="number" step="0.0001" name="fx" value="${esc(x.fx || S.settings.usdRate)}"></label></div>
<h3 style="margin:20px 0 8px;font-size:17px">Truck &amp; driver</h3><label class="f" style="flex-direction:row;align-items:center;gap:10px;margin-bottom:10px"><input type="checkbox" name="hired" id="trHired" ${x.hired ? 'checked' : ''} style="width:20px;height:20px">Hired / subcontracted truck (another transporter carries this load)</label>
<div class="fg ${x.hired ? 'hide' : ''}" id="trOwn"><label class="f">Our truck<select class="inp" name="veh">${vehOpts(x.veh)}</select></label><label class="f">Trailer<select class="inp" name="trailer">${vehOpts(x.trailer)}</select></label><label class="f">Driver<select class="inp" name="drv">${drvOpts(x.drv)}</select></label><label class="f">Odometer at start<input class="inp" type="number" name="odoStart" value="${esc(x.odoStart || '')}"></label><label class="f">Odometer at end<input class="inp" type="number" name="odoEnd" value="${esc(x.odoEnd || '')}"></label></div>
<div class="fg ${x.hired ? '' : 'hide'}" id="trHire"><label class="f w2">Transporter<input class="inp" name="hireVendor" value="${esc(x.hireVendor || '')}" list="supl"></label><label class="f">Their truck reg<input class="inp" name="hireReg" value="${esc(x.hireReg || '')}"></label><label class="f">Their driver<input class="inp" name="hireDriver" value="${esc(x.hireDriver || '')}"></label><label class="f">We pay them (K)<input class="inp" type="number" step="0.01" name="hireCost" value="${esc(x.hireCost || '')}"></label></div>
<div class="fg" style="margin-top:12px"><label class="f">Distance (km)<input class="inp" type="number" name="km" value="${esc(x.km || '')}" placeholder="planned"></label><label class="f">Delivered on<input class="inp" type="date" name="end" value="${esc(x.end || '')}"></label><label class="f wf">Notes<textarea class="inp" name="notes">${esc(x.notes || '')}</textarea></label></div></div>
<datalist id="places">${[...new Set(S.trips.flatMap(t => [t.from, t.to]).filter(Boolean))].map(v => `<option value="${esc(v)}">`).join('')}</datalist><datalist id="supl">${supplierNames().map(v => `<option value="${esc(v)}">`).join('')}</datalist>
<div class="df"><span class="small mut" id="edMsg"></span><span class="sp"></span><button class="btn" data-a="close">Cancel</button><button class="btn pri" data-a="savetrip">Save trip</button></div>`, true);
}
async function saveTrip() {
  const f = form($('#tf')); const x = { ...A.tDraft, ...f };
  if (!x.client) return $('#edMsg').textContent = 'Choose the client.';
  if (!x.from || !x.to) return $('#edMsg').textContent = 'Enter the loading and delivery points.';
  ['rate', 'qty', 'fx', 'hireCost', 'odoStart', 'odoEnd', 'km'].forEach(k => x[k] = x[k] === '' ? '' : +x[k]);
  if (x.hired) { x.veh = ''; x.drv = ''; }
  if (x.status === 'delivered' && !x.end) x.end = today();
  const isNew = !x.no; if (isNew) x.no = tripNo(x.date);
  if (!await put('trips', x)) return;
  if (x.hired && +x.hireCost) {
    const e = S.expenses.find(e => e.trip === x.id && e.hire);
    await put('expenses', { ...(e || { id: uid(), paidFrom: 'credit', vat: 0 }), hire: true, trip: x.id, date: e?.date || x.date, cat: '5130', vendor: x.hireVendor || 'Hired transporter', desc: `Hired truck ${x.hireReg || ''} · ${x.no} ${x.from} → ${x.to}`, amount: r2(x.hireCost), ref: x.no });
  }
  if (!x.hired) { const e = S.expenses.find(e => e.trip === x.id && e.hire); if (e) await del('expenses', e.id); }
  if (!x.hired && x.veh && +x.odoEnd) { const v = byId('vehicles', x.veh); if (v && +x.odoEnd > (+v.odo || 0)) await put('vehicles', { ...v, odo: +x.odoEnd }); }
  logIt((isNew ? 'Booked trip ' : 'Edited trip ') + x.from + ' → ' + x.to, x.no); toast(x.no + ' saved'); viewTrip(x.id);
}
function viewTrip(id) { A.tview = id; openDrawer('<div id="tvw" style="display:contents"></div>', true); drawTrip(); }
function drawTrip() {
  const x = byId('trips', A.tview), box = $('#tvw'); if (!box) return; if (!x) { closeDrawer(); return; }
  const s = tripState(x), c = byId('clients', x.client) || {}, E = tripExps(x), AD = tripAdv(x), fk = tripFreightK(x), co = tripCost(x), inv = tripInv(x), dn = x.dn && byId('docs', x.dn);
  const msg = `Hello ${c.contact || c.name || ''}, update on your load ${x.no} (${x.cargo || 'cargo'}) ${x.from} → ${x.to}: ${TRIP_ST[x.status || 'booked'][0].toLowerCase()}${x.hired ? '' : vehName(x.veh) ? ', truck ' + vehName(x.veh) : ''}${x.hired && x.hireReg ? ', truck ' + x.hireReg : ''}. — ${S.settings.short}`;
  const nextSt = { booked: 'loading', loading: 'transit', transit: 'delivered' }[x.status || 'booked'];
  const v = byId('vehicles', x.veh);
  box.innerHTML = dh(`<span class="num">${esc(x.no)}</span>`, `${pill(s)}<span class="small mut">${esc(clientName(x.client))} · ${esc(x.from)} → ${esc(x.to)}</span>`) +
    `<div class="df" style="border-top:0;border-bottom:1px solid var(--line);flex-wrap:wrap">${x.status !== 'cancelled' && nextSt && !inv ? `<button class="btn pri" data-a="tstat" data-k="${nextSt}">${ico('arrow')}Mark ${TRIP_ST[nextSt][0].toLowerCase()}</button>` : ''}${!inv && x.status === 'delivered' ? `<button class="btn pri" data-a="invtrip" data-id="${esc(x.id)}">${ico('inv')}Invoice this trip</button>` : ''}
<label class="btn">${ico('up')}${x.pod ? 'Replace POD' : 'Upload signed POD'}<input type="file" accept="${FILE_ACCEPT}" class="hide" data-up="pod" data-id="${esc(x.id)}"></label>${x.pod ? `<button class="btn" data-a="file" data-id="${esc(x.pod.file)}">${ico('eye')}View POD</button>` : ''}
<button class="btn dk" data-a="tsheet">${ico('dl')}Trip sheet PDF</button>${dn ? `<button class="btn" data-a="open" data-id="${esc(dn.id)}">${ico('wb')}${esc(dn.no)}</button>` : `<button class="btn" data-a="tdn">${ico('wb')}Make delivery note</button>`}${c.phone ? `<a class="btn" target="_blank" rel="noopener" href="${waLink(c.phone, msg)}">${ico('wa')}Update client</a>` : ''}${safeUrl(v?.track) ? `<a class="btn" target="_blank" rel="noopener noreferrer" href="${esc(safeUrl(v.track))}">${ico('pin')}Live tracking</a>` : ''}
<span class="sp"></span><button class="btn ghost" data-a="tedit">${ico('edit')}Edit</button>${x.status !== 'cancelled' && !inv ? `<button class="btn ghost bad" data-a="tcancel">Cancel trip</button>` : ''}${can('delete') && !inv ? `<button class="btn ghost bad" data-a="tdel">${ico('trash')}Delete</button>` : ''}</div>
<div class="db"><div class="grid g4" style="margin-bottom:16px"><div class="card">${kpi('Freight', money(tripFreight(x), x.currency), x.basis !== 'trip' ? `${esc(x.qty || 0)} × ${money(x.rate, x.currency)} ${esc((BASIS.find(b => b[0] === x.basis) || [, ''])[1])}` : 'Flat rate')}</div><div class="card">${kpi('Trip costs', money(co), E.length + ' cost' + (E.length === 1 ? '' : 's'))}</div><div class="card">${kpi('Trip profit', money(fk - co), fk ? Math.round((fk - co) / fk * 100) + '% margin' : '')}</div><div class="card">${kpi('Distance', tripKm(x) ? tripKm(x).toLocaleString() + ' km' : '—', tripKm(x) && co ? money(co / tripKm(x)) + ' cost per km' : '')}</div></div>
<div class="grid g2" style="margin-bottom:16px"><div class="card pad"><div class="sec-h"><h2>Load</h2></div>${[['Client', esc(clientName(x.client))], ['Cargo', esc(x.cargo || '—') + (x.weight ? ' · ' + esc(x.weight) : '')], ['Loading', esc(x.from) + ' · ' + fDate(x.date)], ['Delivery', esc(x.to) + (x.end ? ' · delivered ' + fDate(x.end) : '')], ['Order / PO', esc(x.po || '—')], ['Invoice', inv ? `<a href="#" data-a="open" data-id="${esc(inv.id)}">${esc(inv.no)}</a> · ${pill(invState(inv))}` : 'Not invoiced'], ['POD', x.pod ? `Received ${fDate(x.pod.at)}${x.pod.name ? ' · ' + esc(x.pod.name) : ''}` : '<span style="color:var(--warn)">Not uploaded</span>']].map(([k, v]) => `<div class="list-row"><span class="mut" style="width:110px">${k}</span><span style="flex:1">${v}</span></div>`).join('')}${x.notes ? `<p class="small mut">${esc(x.notes)}</p>` : ''}</div>
<div class="card pad"><div class="sec-h"><h2>Truck &amp; crew</h2></div>${(x.hired ? [['Transporter', esc(x.hireVendor || '—')], ['Truck', esc(x.hireReg || '—')], ['Driver', esc(x.hireDriver || '—')], ['We pay', money(x.hireCost || 0)]] : [['Truck', esc(vehName(x.veh) || '—') + (v?.make ? ' · ' + esc(v.make) : '')], ['Trailer', esc(vehName(x.trailer) || '—')], ['Driver', esc(drvName(x.drv) || '—')], ['Odometer', x.odoStart ? (+x.odoStart).toLocaleString() + ' → ' + (x.odoEnd ? (+x.odoEnd).toLocaleString() : '…') + ' km' : '—']]).map(([k, v]) => `<div class="list-row"><span class="mut" style="width:110px">${k}</span><span style="flex:1">${v}</span></div>`).join('')}</div></div>
<div class="card pad" style="margin-bottom:16px"><div class="sec-h"><h2>Trip costs</h2><span class="sp"></span><div class="chips">${[['5000', 'Fuel'], ['5050', 'Toll / border'], ['5030', 'Allowance'], ['5010', 'Breakdown repair'], ['5140', 'Other']].map(([c, n]) => `<button class="btn sm" data-a="texp" data-k="${c}">${ico('plus')}${n}</button>`).join('')}</div></div>${E.length ? tbl(['Date', 'Cost', 'Supplier / detail', 'Paid from', '>Amount'], E.sort((a, b) => a.date.localeCompare(b.date)).map(e => `<tr class="row" data-a="expense" data-id="${esc(e.id)}"><td class="nw">${fDate(e.date)}</td><td>${esc(acc(e.cat)[1])}</td><td><b>${esc(e.vendor || '')}</b><div class="small mut">${esc(e.desc || '')}${e.litres ? ' · ' + esc(e.litres) + ' L' : ''}</div></td><td>${e.paidFrom === 'credit' ? pill(e.settled ? { t: 'Paid', c: 'p-ok' } : { t: 'Unpaid bill', c: 'p-warn' }) : esc((PAY[e.paidFrom] || PAY.cash)[1])}</td><td class="r num nw">${money(e.amount)}</td></tr>`), `<tr><td colspan="4">Total (excl. VAT ${money(sumBy(E, e => e.vat))})</td><td class="r num nw">${money(co)}</td></tr>`) : '<p class="mut">No costs yet. Add fuel, tolls, border fees and allowances as they happen.</p>'}</div>
${x.hired ? '' : `<div class="card pad"><div class="sec-h"><h2>Driver advance (imprest)</h2><span class="sp"></span><button class="btn sm" data-a="tadv">${ico('plus')}Give advance</button></div>${AD.length ? tbl(['Date', 'Driver', 'Type', '>Amount'], AD.map(a => `<tr class="row" data-a="adv" data-id="${esc(a.id)}"><td class="nw">${fDate(a.date)}</td><td>${esc(drvName(a.drv))}</td><td>${a.kind === 'returned' ? 'Change returned' : 'Advance given'}</td><td class="r num nw">${money(a.amount)}</td></tr>`)) : '<p class="mut">Cash given to the driver for the road. Costs he pays from it are recorded with “Paid from: Driver advance”.</p>'}${x.drv ? `<p class="small" style="margin-bottom:0">${esc(drvName(x.drv))} still holds <b class="num">${money(advBal(x.drv))}</b> of advances in total.</p>` : ''}</div>`}</div>`;
}
function tripSheet(x) {
  const E = tripExps(x), AD = tripAdv(x), fk = tripFreightK(x), co = tripCost(x), v = byId('vehicles', x.veh);
  return { id: 'ts' + x.id, kind: 'tripsheet', no: x.no, date: x.date, client: x.client, cs: byId('clients', x.client), x, E, AD, fk, co, v };
}
async function podUpload(id, file) {
  const x = byId('trips', id); if (!x) return;
  const fid = await uploadFile(file, { trip: id, what: 'POD ' + x.no }); if (!fid) return;
  await put('trips', { ...x, pod: { file: fid, name: String(file.name).slice(0, 120), at: today(), by: S.profile?.name || '' }, status: ['booked', 'loading', 'transit'].includes(x.status) ? 'delivered' : x.status, end: x.end || today() });
  logIt('Uploaded POD', x.no); toast('POD saved on ' + x.no);
}
function invoiceTrips(client, ids) {
  const T = ids.map(i => byId('trips', i)).filter(Boolean); if (!T.length) return;
  const inv = blankDoc('invoice', client); inv.currency = T[0].currency || 'ZMW'; inv.fx = T[0].fx || S.settings.usdRate;
  inv.items = T.map(t => ({ desc: `Transport: ${t.from} → ${t.to}`, note: [t.no, t.cargo, t.weight, t.hired ? t.hireReg : vehName(t.veh), t.po ? 'PO ' + t.po : ''].filter(Boolean).join(' · '), qty: t.basis === 'trip' ? 1 : +t.qty || 0, unit: t.basis || 'trip', rate: +t.rate || 0, acc: '4000', veh: t.hired ? '' : t.veh || '', vat: true }));
  const pos = [...new Set(T.map(t => t.po).filter(Boolean))]; if (pos.length === 1) inv.po = pos[0];
  A.tripInv = { doc: inv.id, trips: T.map(t => t.id) }; editDoc(inv);
}
function pickTripsToInvoice(client) {
  const cl = [...new Set(S.trips.filter(t => tripState(t).k === 'delivered').map(t => t.client))];
  client = client || A.pickClient || cl[0] || '';
  const L = S.trips.filter(t => t.client === client && ['delivered', 'transit'].includes(tripState(t).k)).sort((a, b) => a.date.localeCompare(b.date));
  openDrawer(dh('Invoice trips') + `<div class="db"><p class="mut" style="margin-top:0">Pick a client, tick the trips, and one invoice is made with a line per trip. Each line keeps the truck, so profit per truck stays right.</p><label class="f" style="max-width:420px">Client<select class="inp" id="pickCl">${opts([['', 'Choose…'], ...S.clients.map(c => [c.id, c.name + (cl.includes(c.id) ? ' · ' + S.trips.filter(t => t.client === c.id && tripState(t).k === 'delivered').length + ' to invoice' : '')])], client)}</select></label>
<div class="card" style="padding:4px;margin-top:14px">${L.length ? tbl(['', 'Trip', 'Date', 'Route', 'Truck', 'Status', '>Freight'], L.map(t => `<tr><td><input type="checkbox" data-pick="${esc(t.id)}" ${tripState(t).k === 'delivered' ? 'checked' : ''} style="width:20px;height:20px" aria-label="Include ${esc(t.no)}"></td><td><b>${esc(t.no)}</b></td><td class="nw">${fDate(t.date)}</td><td>${esc(t.from)} → ${esc(t.to)}</td><td>${esc(truckLabel(t))}</td><td>${pill(tripState(t))}${t.pod ? '' : ' <span class="small" style="color:var(--warn)">no POD</span>'}</td><td class="r num nw">${money(tripFreight(t), t.currency)}</td></tr>`)) : '<div class="empty">No delivered trips waiting for an invoice for this client.</div>'}</div></div>
<div class="df"><span class="sp"></span><button class="btn" data-a="close">Cancel</button><button class="btn pri" data-a="mkinvtrips" ${L.length ? '' : 'disabled'}>Create invoice</button></div>`, true);
  A.pickClient = client;
}

/* ======================= DRIVER ADVANCES ======================= */
function advBal(drv) {
  let b = 0;
  S.advances.forEach(a => { if (a.void || a.drv !== drv) return; b += a.kind === 'returned' ? -a.amount : +a.amount; });
  S.expenses.forEach(x => { if (!x.void && x.paidFrom === 'advance' && x.drv === drv) b -= +x.amount; });
  S.payruns.forEach(p => { if (!p.void) (p.lines || []).forEach(l => { if (l.emp === drv) b -= +l.adv || 0; }); });
  return r2(b);
}
function editAdvance(a) {
  A.aDraft = clean(a);
  openDrawer(dh(a.createdAt ? 'Driver advance' : 'Give driver an advance') + `<div class="db" id="af"><div class="fg"><label class="f">Date<input class="inp" type="date" name="date" value="${esc(a.date)}"></label><label class="f w2">Driver<select class="inp" name="drv" autofocus>${empOpts(a.drv)}</select></label><label class="f">Type<select class="inp" name="kind">${opts([['given', 'Advance given to driver'], ['returned', 'Unused cash returned']], a.kind || 'given')}</select></label>
<label class="f">Amount (K)<input class="inp" type="number" step="0.01" name="amount" value="${esc(a.amount || '')}"></label><label class="f">From / into<select class="inp" name="paidFrom">${payFrom(a.paidFrom || 'cash')}</select></label><label class="f w2">Trip<select class="inp" name="trip">${tripOpts(a.trip)}</select></label><label class="f wf">Note<input class="inp" name="note" value="${esc(a.note || '')}" placeholder="e.g. Fuel top-up and border fees, Kasumbalesa"></label></div>
<p class="small mut">The advance sits on the driver's imprest account until he brings receipts (expenses “paid from driver advance”), returns the change, or it is recovered from his pay.</p></div>
<div class="df"><span class="small mut" id="edMsg"></span>${a.createdAt && can('delete') ? `<button class="btn ghost bad" data-a="advdel" data-id="${esc(a.id)}">${ico('trash')}Delete</button>` : ''}<span class="sp"></span><button class="btn" data-a="close">Cancel</button><button class="btn pri" data-a="saveadv">Save</button></div>`);
}

/* ======================= FILES (POD, permits) ======================= */
async function shrinkImage(file) {
  const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = URL.createObjectURL(file); });
  const s = Math.min(1, 1600 / Math.max(img.width, img.height)); const c = document.createElement('canvas'); c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
  c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(img.src);
  return new Promise((res, rej) => c.toBlob(b => b ? res(b) : rej(new Error('shrink')), 'image/jpeg', .72));
}
/* Files live in the private Storage bucket pe-files (limit and allowed types are also enforced by the bucket);
   pe_records col 'files' keeps only the name, type, path and who/when. Old files kept base64 in data.data still open. */
const FILE_BUCKET = 'pe-files', FILE_MAX = 30 * 1024 * 1024;
const FILE_TYPES = { pdf: 'application/pdf', doc: 'application/msword', docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', xls: 'application/vnd.ms-excel', xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp', gif: 'image/gif', heic: 'image/heic', heif: 'image/heif' };
const FILE_ACCEPT = 'image/*,.pdf,.doc,.docx,.xls,.xlsx';
const FILE_VIEW = /^(image\/(jpeg|png|webp|gif)|application\/pdf)$/;
const mb = n => (n / 1048576).toFixed(1) + ' MB';
async function uploadFile(file, meta = {}) {
  if (!S.canWrite) { toast('Your role is view-only'); return null; }
  try {
    let ext = (file.name.split('.').pop() || '').toLowerCase();
    let type = FILE_TYPES[ext] || (Object.values(FILE_TYPES).includes(file.type) ? file.type : '');
    if (!type) { toast('Only photos, PDF, Word or Excel files can be attached'); return null; }
    let body = file;
    if (/^image\//.test(type)) { body = await shrinkImage(file); type = 'image/jpeg'; ext = 'jpg'; }
    else if (file.size > FILE_MAX) { toast('That file is ' + mb(file.size) + ' — the limit is 30 MB. Scan it at a lower quality or split it into parts'); return null; }
    if (!Object.keys(FILE_TYPES).includes(ext)) ext = Object.keys(FILE_TYPES).find(k => FILE_TYPES[k] === type);
    const id = 'f' + uid(), path = id + '.' + ext;
    toast('Uploading ' + mb(body.size) + '… keep this page open');
    const up = await S.sb.storage.from(FILE_BUCKET).upload(path, body, { contentType: type, upsert: false });
    if (up.error) { const m = up.error.message || ''; toast(/size|large|413/i.test(m) ? 'That file is over the 30 MB limit' : /mime|type/i.test(m) ? 'That type of file cannot be attached' : /security|policy|permission|403/i.test(m) ? 'Your role is not allowed to attach files' : /fetch|network|timeout/i.test(m) ? 'Upload stopped — check the internet connection and try again' : 'Upload failed — ' + m); return null; }
    const { error } = await S.sb.from(T_REC).upsert({ col: 'files', id, data: { name: file.name, type, path, size: body.size, at: new Date().toISOString(), by: S.me, ...meta } });
    if (error) { toast('Upload failed — ' + errText(error)); return null; }
    return id;
  } catch (e) { toast('Could not read that file'); return null; }
}
const FILE_OK = /^data:(image\/(jpeg|png|webp|gif)|application\/pdf);base64,[A-Za-z0-9+/=]+$/;
async function openFile(id) {
  const w = window.open('', '_blank'); if (w) { w.opener = null; w.document.write('<p style="font:16px sans-serif;padding:20px">Opening…</p>'); }
  const fail = m => { if (w) w.close(); toast(m); };
  const { data, error } = await S.sb.from(T_REC).select('data').eq('col', 'files').eq('id', id).maybeSingle();
  if (error || !data) return fail('File not found');
  const f = data.data || {}, name = (f.name || 'file').replace(/[^\w. -]+/g, '_');
  let blob, type;
  if (f.path) {
    const dl = await S.sb.storage.from(FILE_BUCKET).download(f.path);
    if (dl.error || !dl.data) return fail('Could not open that file — ' + (dl.error?.message || 'not found'));
    type = Object.values(FILE_TYPES).includes(f.type) ? f.type : 'application/octet-stream'; blob = new Blob([dl.data], { type });
  } else {
    const src = f.data || '';
    if (!FILE_OK.test(src)) return fail('That file is not a photo or PDF, so it was not opened');
    type = src.slice(5, src.indexOf(';')); const bin = atob(src.slice(src.indexOf(',') + 1)); const u8 = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
    blob = new Blob([u8], { type });
  }
  const u = URL.createObjectURL(blob); setTimeout(() => URL.revokeObjectURL(u), 60000);
  if (w && FILE_VIEW.test(type)) w.location.href = u;
  else { if (w) w.close(); const a = document.createElement('a'); a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); toast('Downloaded ' + name); }
}

/* ======================= FUEL ======================= */
function fuelFills(vid) {
  const F = S.expenses.filter(x => !x.void && x.cat === '5000' && x.veh === vid && +x.litres).sort((a, b) => (a.date + String(+a.odo || 0).padStart(9, '0')).localeCompare(b.date + String(+b.odo || 0).padStart(9, '0')));
  let prev = null; return F.map(x => { const o = { x, km: 0, kmpl: 0 }; if (prev && +x.odo && +prev.odo && +x.odo > +prev.odo) { o.km = +x.odo - +prev.odo; o.kmpl = r2(o.km / +x.litres); } if (+x.odo) prev = x; return o; });
}
function fuelStats(vid, f, t) {
  const v = byId('vehicles', vid); const F = fuelFills(vid).filter(o => inP(o.x.date, f, t));
  const litres = sumBy(F, o => o.x.litres), cost = sumBy(F, o => +o.x.amount - (+o.x.vat || 0)), measured = F.filter(o => o.km), km = sumBy(measured, o => o.km), ml = sumBy(measured, o => o.x.litres);
  const kmpl = ml ? r2(km / ml) : 0, exp = +v?.kmpl || 0;
  return { v, F, litres, cost, km, kmpl, exp, cpk: km ? r2(sumBy(measured, o => +o.x.amount - (+o.x.vat || 0)) / km) : 0, low: exp && kmpl && kmpl < exp * .85, ppl: litres ? r2(cost / litres) : 0 };
}
XF.fuel = (f, t, lbl) => {
  const R = S.vehicles.map(v => fuelStats(v.id, f, t)).filter(s => s.litres);
  const all = S.vehicles.flatMap(v => fuelFills(v.id)).filter(o => inP(o.x.date, f, t)).sort((a, b) => b.x.date.localeCompare(a.x.date));
  return `<div style="margin-bottom:14px;display:flex;gap:10px;flex-wrap:wrap;align-items:center">${periodPicker()}<span class="sp"></span><button class="btn pri" data-a="fuelfill">${ico('fuel')}Record fuel</button></div>
<div class="grid g4" style="margin-bottom:16px"><div class="card">${kpi('Litres · ' + esc(lbl), sumBy(R, s => s.litres).toLocaleString() + ' L')}</div><div class="card">${kpi('Fuel spend', money(sumBy(R, s => s.cost)), 'Excl. VAT')}</div><div class="card">${kpi('Average price', money(sumBy(R, s => s.litres) ? sumBy(R, s => s.cost) / sumBy(R, s => s.litres) : 0), 'per litre')}</div><div class="card">${kpi('Trucks below target', R.filter(s => s.low).length, 'More than 15% under expected km/L')}</div></div>
<div class="card" style="padding:4px;margin-bottom:16px">${R.length ? tbl(['Truck', '>Fills', '>Litres', '>Km measured', '>Km per litre', '>Target', '>Fuel cost / km', 'Check'], R.map(s => `<tr><td><b>${esc(s.v.reg)}</b><div class="small mut">${esc(s.v.make || '')}</div></td><td class="r">${s.F.length}</td><td class="r num">${s.litres.toLocaleString()}</td><td class="r num">${s.km.toLocaleString()}</td><td class="r num"><b>${s.kmpl || '—'}</b></td><td class="r num">${s.exp || '—'}</td><td class="r num nw">${s.cpk ? money(s.cpk) : '—'}</td><td>${s.low ? pill({ t: 'Check for theft / leaks', c: 'p-bad' }) : s.kmpl && s.exp ? pill({ t: 'On target', c: 'p-ok' }) : s.exp ? pill({ t: 'Needs odometer', c: 'p-mut' }) : pill({ t: 'Set target', c: 'p-mut' })}</td></tr>`)) : '<div class="empty"><h3>No fuel with litres recorded</h3><p>Record each fill with litres and the odometer reading. The app works out km per litre between fills and flags trucks using too much.</p></div>'}</div>
${all.length ? `<div class="card" style="padding:4px"><div class="sec-h" style="padding:14px 14px 0"><h2>Fills</h2></div>${tbl(['Date', 'Truck', 'Station', '>Litres', '>Odometer', '>Km since last', '>Km/L', '>Amount'], all.slice(0, 80).map(o => { const v = byId('vehicles', o.x.veh); const bad = v?.kmpl && o.kmpl && o.kmpl < v.kmpl * .85; return `<tr class="row" data-a="expense" data-id="${esc(o.x.id)}"><td class="nw">${fDate(o.x.date)}</td><td>${esc(v?.reg || '')}</td><td>${esc(o.x.vendor || '')}<div class="small mut">${esc(drvName(o.x.drv))}</div></td><td class="r num">${esc(o.x.litres)}</td><td class="r num">${o.x.odo ? (+o.x.odo).toLocaleString() : '—'}</td><td class="r num">${o.km ? o.km.toLocaleString() : '—'}</td><td class="r num" style="${bad ? 'color:var(--bad);font-weight:700' : ''}">${o.kmpl || '—'}</td><td class="r num nw">${money(o.x.amount)}</td></tr>`; }))}</div>` : ''}<p class="small mut">Set each truck's target km per litre in the vehicle form. Fills with litres and odometer are taken from Expenses (category Fuel).</p>`;
};

/* ======================= MAINTENANCE ======================= */
const SVC_KINDS = ['Service', 'Repair', 'Breakdown', 'Tyres', 'Inspection / fitness', 'Body & paint', 'Electrical', 'Other'];
function svcDue(v) {
  const last = S.services.filter(s => s.veh === v.id && !s.void).sort((a, b) => b.date.localeCompare(a.date))[0];
  const nk = +(last?.nextKm || v.nextService || 0), nd = last?.nextDate || '', odo = +v.odo || 0;
  let lvl = 'ok', txt = 'Not scheduled';
  const kmLeft = nk ? nk - odo : null, dLeft = nd ? daysBetween(today(), nd) : null;
  if (nk || nd) { txt = [nk ? `at ${nk.toLocaleString()} km (${kmLeft < 0 ? (-kmLeft).toLocaleString() + ' km over' : kmLeft.toLocaleString() + ' km to go'})` : '', nd ? (dLeft < 0 ? 'was due ' + fDate(nd) : 'by ' + fDate(nd)) : ''].filter(Boolean).join(' · '); lvl = (kmLeft !== null && kmLeft <= 0) || (dLeft !== null && dLeft < 0) ? 'bad' : (kmLeft !== null && kmLeft <= 1000) || (dLeft !== null && dLeft <= 14) ? 'warn' : 'ok'; }
  return { last, lvl, txt, nk, nd };
}
XF.service = (f, t, lbl) => {
  const H = S.services.filter(s => !s.void && inP(s.date, f, t)).sort((a, b) => b.date.localeCompare(a.date));
  const byV = {}; H.forEach(s => byV[s.veh] = (byV[s.veh] || 0) + +s.cost);
  return `<div style="margin-bottom:14px;display:flex;gap:10px;flex-wrap:wrap;align-items:center">${periodPicker()}<span class="sp"></span><button class="btn pri" data-a="new" data-k="service">${ico('plus')}Log service / repair</button></div>
<div class="card pad" style="margin-bottom:16px"><div class="sec-h"><h2>Service reminders</h2></div>${S.vehicles.length ? S.vehicles.filter(v => v.status !== 'Sold').map(v => { const d = svcDue(v); return `<div class="list-row" style="cursor:pointer" data-a="vehicle" data-id="${esc(v.id)}"><span class="dot" style="background:var(--${d.lvl === 'bad' ? 'bad' : d.lvl === 'warn' ? 'warn' : 'ok'})"></span><div style="width:120px"><b>${esc(v.reg)}</b><div class="small mut">${v.odo ? (+v.odo).toLocaleString() + ' km' : ''}</div></div><div style="flex:1">${d.lvl === 'bad' ? '<b style="color:var(--bad)">Overdue</b> · ' : d.lvl === 'warn' ? '<b style="color:var(--warn)">Due soon</b> · ' : ''}Next service ${esc(d.txt)}<div class="small mut">${d.last ? 'Last: ' + esc(d.last.kind) + ' ' + fDate(d.last.date) + ' · ' + esc(d.last.workshop || '') : 'No service logged yet'}</div></div><b class="num nw">${byV[v.id] ? money(byV[v.id]) : ''}</b></div>`; }).join('') : '<p class="mut">Add vehicles first.</p>'}</div>
<div class="card" style="padding:4px">${H.length ? tbl(['Date', 'Truck', 'Work', 'Workshop', '>Odometer', 'Paid', '>Cost'], H.map(s => { const e = byId('expenses', s.exp); return `<tr class="row" data-a="svc" data-id="${esc(s.id)}"><td class="nw">${fDate(s.date)}</td><td><b>${esc(vehName(s.veh))}</b></td><td>${esc(s.kind)}<div class="small mut">${esc(s.desc || '')}</div></td><td>${esc(s.workshop || '')}</td><td class="r num">${s.odo ? (+s.odo).toLocaleString() : ''}</td><td>${e && e.paidFrom === 'credit' ? pill(e.settled ? { t: 'Paid', c: 'p-ok' } : { t: 'On credit', c: 'p-warn' }) : esc((PAY[e?.paidFrom] || PAY.cash)[1])}</td><td class="r num nw">${money(s.cost)}</td></tr>`; }), `<tr><td colspan="6">${H.length} jobs · ${esc(lbl)}</td><td class="r num nw">${money(sumBy(H, s => s.cost))}</td></tr>`) : `<div class="empty"><h3>No maintenance in ${esc(lbl)}</h3><p>Log services and repairs here — each one posts as an expense on the truck and sets the next reminder.</p></div>`}</div>`;
};
XNEW.service = () => editService({ id: uid(), date: today(), kind: 'Service', paidFrom: 'bank' });
function editService(s) {
  A.sDraft = clean(s); const e = byId('expenses', s.exp) || {};
  openDrawer(dh(s.createdAt ? 'Maintenance job' : 'Log service / repair') + `<div class="db" id="sf"><div class="fg"><label class="f">Date<input class="inp" type="date" name="date" value="${esc(s.date)}"></label><label class="f">Truck<select class="inp" name="veh" autofocus>${vehOpts(s.veh)}</select></label><label class="f">Type of work<select class="inp" name="kind">${opts(SVC_KINDS.map(k => [k, k]), s.kind)}</select></label><label class="f">Odometer (km)<input class="inp" type="number" name="odo" value="${esc(s.odo || '')}"></label>
<label class="f w2">Workshop / mechanic<input class="inp" name="workshop" value="${esc(s.workshop || '')}" list="supl2"></label><label class="f w2">Work done &amp; parts<input class="inp" name="desc" value="${esc(s.desc || '')}" placeholder="e.g. Oil, filters, brake pads front"></label>
<label class="f">Cost (incl. VAT)<input class="inp" type="number" step="0.01" name="cost" value="${esc(s.cost || '')}"></label><label class="f">VAT in it<input class="inp" type="number" step="0.01" name="vat" value="${esc(e.vat || s.vat || '')}"></label><label class="f">Paid from<select class="inp" name="paidFrom">${opts([['cash', 'Cash'], ['bank', 'Bank'], ['momo', 'Mobile money'], ['credit', 'On credit (mechanic bill)']], e.paidFrom || s.paidFrom || 'bank')}</select></label><label class="f">Job card / invoice no.<input class="inp" name="ref" value="${esc(s.ref || '')}"></label>
<label class="f">Next service at (km)<input class="inp" type="number" name="nextKm" value="${esc(s.nextKm || '')}" placeholder="e.g. +10,000 km"></label><label class="f">or next service by date<input class="inp" type="date" name="nextDate" value="${esc(s.nextDate || '')}"></label><label class="f">Days off the road<input class="inp" type="number" name="down" value="${esc(s.down || '')}"></label></div>
<p class="small mut">Saving posts the cost as an expense on this truck (Repairs, or Tyres for tyre jobs). On credit, it shows under the supplier's unpaid bills.</p></div><datalist id="supl2">${supplierNames().map(v => `<option value="${esc(v)}">`).join('')}</datalist>
<div class="df"><span class="small mut" id="edMsg"></span>${s.createdAt && can('delete') ? `<button class="btn ghost bad" data-a="svcdel" data-id="${esc(s.id)}">${ico('trash')}Delete</button>` : ''}<span class="sp"></span><button class="btn" data-a="close">Cancel</button><button class="btn pri" data-a="savesvc">Save job</button></div>`);
}

/* ======================= TYRES ======================= */
const TYRE_ST = { store: ['In store', 'p-info'], fitted: ['Fitted', 'p-ok'], retread: ['Out for retread', 'p-warn'], scrapped: ['Scrapped', 'p-mut'] };
const tyreKm = ty => r2((+ty.kmPrev || 0) + (ty.status === 'fitted' && byId('vehicles', ty.veh) ? Math.max(0, (+byId('vehicles', ty.veh).odo || 0) - (+ty.fitOdo || 0)) : 0));
XF.tyres = () => {
  const L = [...S.tyres].sort((a, b) => (a.status === 'scrapped') - (b.status === 'scrapped') || vehName(a.veh).localeCompare(vehName(b.veh)) || (a.pos || '').localeCompare(b.pos || ''));
  return `<div style="margin-bottom:14px;display:flex;gap:10px;align-items:center"><span class="small mut">Every tyre by serial number — where it is, how far it has run and what it costs per km.</span><span class="sp"></span><button class="btn pri" data-a="new" data-k="tyre">${ico('plus')}Add tyre</button></div>
<div class="grid g4" style="margin-bottom:16px">${Object.entries(TYRE_ST).map(([k, [n]]) => `<div class="card">${kpi(n, S.tyres.filter(t => t.status === k).length)}</div>`).join('')}</div>
<div class="card" style="padding:4px">${L.length ? tbl(['Serial', 'Brand / size', 'Status', 'Truck · position', '>Km run', 'Life used', '>Cost / km'], L.map(ty => { const km = tyreKm(ty), life = +ty.life || 0, pc = life ? Math.min(100, Math.round(km / life * 100)) : 0; return `<tr class="row" data-a="tyre" data-id="${esc(ty.id)}"><td><b class="num">${esc(ty.serial)}</b></td><td>${esc(ty.brand || '')}<div class="small mut">${esc(ty.size || '')}</div></td><td>${pill({ t: TYRE_ST[ty.status || 'store'][0], c: TYRE_ST[ty.status || 'store'][1] })}</td><td>${ty.status === 'fitted' ? esc(vehName(ty.veh)) + ' · ' + esc(ty.pos || '') : '—'}</td><td class="r num">${km.toLocaleString()}</td><td style="min-width:120px">${life ? `<div class="meter"><i style="width:${pc}%;${pc >= 90 ? 'background:linear-gradient(90deg,#F2A0AE,#B4233C)' : ''}"></i></div><div class="small mut">${pc}% of ${life.toLocaleString()} km</div>` : '<span class="small mut">Set expected life</span>'}</td><td class="r num nw">${km && +ty.cost ? money(+ty.cost / km) : '—'}</td></tr>`; })) : '<div class="empty"><h3>No tyres registered</h3><p>Register tyres by serial number when you buy them, then fit, rotate, retread and scrap them here.</p></div>'}</div>`;
};
XNEW.tyre = () => editTyre({ id: uid(), status: 'store', bought: today(), life: 100000 });
function editTyre(ty) {
  A.tyDraft = clean(ty); const v = byId('vehicles', ty.veh);
  openDrawer(dh(ty.serial ? 'Tyre ' + esc(ty.serial) : 'Add tyre', ty.serial ? pill({ t: TYRE_ST[ty.status][0], c: TYRE_ST[ty.status][1] }) + `<span class="small mut">${tyreKm(ty).toLocaleString()} km run</span>` : '') + `<div class="db" id="tyf"><div class="fg"><label class="f">Serial no.<input class="inp" name="serial" value="${esc(ty.serial || '')}" autofocus></label><label class="f">Brand<input class="inp" name="brand" value="${esc(ty.brand || '')}" placeholder="Bridgestone"></label><label class="f">Size<input class="inp" name="size" value="${esc(ty.size || '')}" placeholder="315/80R22.5"></label><label class="f">Bought<input class="inp" type="date" name="bought" value="${esc(ty.bought || '')}"></label>
<label class="f">Cost (K, excl. VAT)<input class="inp" type="number" step="0.01" name="cost" value="${esc(ty.cost || '')}"></label><label class="f">Supplier<input class="inp" name="vendor" value="${esc(ty.vendor || '')}" list="supl3"></label><label class="f">Expected life (km)<input class="inp" type="number" name="life" value="${esc(ty.life || '')}"></label><label class="f">Tread depth (mm)<input class="inp" type="number" step="0.1" name="tread" value="${esc(ty.tread || '')}"></label></div>
<h3 style="margin:20px 0 8px;font-size:17px">Where is it now?</h3><div class="fg"><label class="f">Status<select class="inp" name="status">${opts(Object.entries(TYRE_ST).map(([k, v]) => [k, v[0]]), ty.status)}</select></label><label class="f">Truck<select class="inp" name="veh">${vehOpts(ty.veh)}</select></label><label class="f">Position<input class="inp" name="pos" value="${esc(ty.pos || '')}" list="tpos" placeholder="e.g. Steer left"></label><label class="f">Odometer when fitted<input class="inp" type="number" name="fitOdo" value="${esc(ty.fitOdo || (v ? v.odo : '') || '')}"></label>
${ty.status === 'fitted' ? `<label class="f w2">If removing: truck odometer now<input class="inp" type="number" name="remOdo" value="${esc(v?.odo || '')}"></label>` : ''}</div>
${!ty.createdAt ? `<label class="f" style="flex-direction:row;align-items:center;gap:10px;margin-top:14px"><input type="checkbox" name="postExp" style="width:20px;height:20px">Also record the purchase as a Tyres expense (skip if it's already in Expenses)</label>` : ''}
${(ty.hist || []).length ? `<h3 style="margin:20px 0 8px;font-size:17px">History</h3>${ty.hist.slice().reverse().map(h => `<div class="list-row small"><span class="mut nw" style="width:110px">${fDate(h.date)}</span><span style="flex:1">${esc(h.t)}</span></div>`).join('')}` : ''}</div>
<datalist id="tpos">${['Steer left', 'Steer right', 'Drive 1 left outer', 'Drive 1 left inner', 'Drive 1 right inner', 'Drive 1 right outer', 'Drive 2 left outer', 'Drive 2 left inner', 'Drive 2 right inner', 'Drive 2 right outer', 'Trailer axle 1', 'Trailer axle 2', 'Trailer axle 3', 'Spare'].map(p => `<option value="${p}">`).join('')}</datalist><datalist id="supl3">${supplierNames().map(v => `<option value="${esc(v)}">`).join('')}</datalist>
<div class="df"><span class="small mut" id="edMsg"></span>${ty.createdAt && can('delete') ? `<button class="btn ghost bad" data-a="tydel" data-id="${esc(ty.id)}">${ico('trash')}Delete</button>` : ''}<span class="sp"></span><button class="btn" data-a="close">Cancel</button><button class="btn pri" data-a="savetyre">Save tyre</button></div>`);
}

/* ======================= DOCUMENTS & PERMITS ======================= */
const PAPER_PRESETS = ['ZRA tax clearance certificate', 'PACRA annual return', 'RTSA road service licence', 'Carrier / goods vehicle permit', 'COMESA yellow card', 'Goods-in-transit insurance', 'Fleet insurance', 'NAPSA compliance certificate', "Workers' compensation certificate", 'ZPPA supplier registration', 'Fire certificate', 'Council trading licence', 'Abnormal load permit', 'Cross-border permit', 'Hazardous / fuel transport permit (ERB)', 'Road tax', 'Fitness certificate', 'Insurance certificate', 'Driving licence', 'Medical certificate', 'Defensive driving certificate', 'Passport'];
function complianceList() {
  const R = [];
  S.papers.forEach(p => R.push({ src: 'paper', id: p.id, owner: p.owner || 'company', ref: p.ref, name: p.name, number: p.number, exp: p.expires, file: p.file, cost: p.cost }));
  S.vehicles.filter(v => v.status !== 'Sold').forEach(v => [['insExp', 'Insurance'], ['taxExp', 'Road tax'], ['fitExp', 'Fitness certificate'], ['permitExp', 'Permit']].forEach(([k, n]) => { if (v[k]) R.push({ src: 'veh', id: v.id, owner: 'vehicle', ref: v.id, name: n, exp: v[k] }); }));
  S.drivers.filter(d => d.status !== 'Left').forEach(d => { if (d.licExp) R.push({ src: 'drv', id: d.id, owner: 'driver', ref: d.id, name: 'Driving licence', number: d.lic, exp: d.licExp }); });
  return R.map(r => ({ ...r, who: r.owner === 'company' ? S.settings.short : r.owner === 'vehicle' ? vehName(r.ref) : drvName(r.ref), st: dueTxt(r.exp) }));
}
XV.papers = () => {
  const q = A.q.toLowerCase(); let L = complianceList(); const F = A.papFilt;
  const ex = L.filter(r => r.st.n < 0).length, soon = L.filter(r => r.st.n >= 0 && r.st.n <= 30).length;
  if (F !== 'all') L = L.filter(r => F === 'due' ? r.st.n <= 30 : r.owner === F);
  if (q) L = L.filter(r => [r.name, r.who, r.number].join(' ').toLowerCase().includes(q));
  L.sort((a, b) => a.st.n - b.st.n);
  return topbar('Documents &amp; permits', `<button class="btn pri" data-a="new" data-k="paper">${ico('plus')}Add document</button>`) +
    `<div class="grid g3" style="margin-bottom:16px"><div class="card">${kpi('Expired', ex, ex ? '<span style="color:var(--bad)">Renew now — trucks may be stopped</span>' : 'None')}</div><div class="card">${kpi('Expiring in 30 days', soon)}</div><div class="card">${kpi('On file', complianceList().length, 'Company, vehicle and driver papers')}</div></div>
<div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:14px;align-items:center"><label class="search">${ico('search')}<input class="inp" id="q" placeholder="Search documents" value="${esc(A.q)}" aria-label="Search documents"></label>${seg('pfilt', [['all', 'All'], ['due', 'Expired / due'], ['company', 'Company'], ['vehicle', 'Vehicles'], ['driver', 'Drivers']], F)}</div>
<div class="card" style="padding:4px">${L.length ? tbl(['Document', 'Belongs to', 'Number', 'Expires', 'File'], L.map(r => `<tr class="row" data-a="paper" data-k="${r.src}" data-id="${esc(r.id)}"><td><b>${esc(r.name)}</b></td><td>${esc(r.who)}<div class="small mut">${r.owner === 'company' ? 'Company' : r.owner === 'vehicle' ? 'Vehicle' : 'Driver'}</div></td><td>${esc(r.number || '')}</td><td>${pill(r.st)}</td><td>${r.file ? `<button class="btn sm" data-a="file" data-id="${esc(r.file)}">${ico('eye')}View</button>` : ''}</td></tr>`)) : '<div class="empty"><h3>Nothing here</h3><p>Keep the company\'s tax clearance, PACRA, RTSA, insurance and permits here with their expiry dates — you get a warning 30 days before.</p></div>'}</div><p class="small mut">Vehicle insurance, road tax and fitness dates and driving licences come from the vehicle and driver records.</p>`;
};
XNEW.paper = () => editPaper({ id: uid(), owner: 'company' });
function editPaper(p) {
  A.pDraft = clean(p);
  openDrawer(dh(p.name ? esc(p.name) : 'Add document') + `<div class="db" id="pf"><div class="fg"><label class="f">Belongs to<select class="inp" name="owner" id="pOwner">${opts([['company', 'The company'], ['vehicle', 'A vehicle'], ['driver', 'A driver / staff']], p.owner)}</select></label><label class="f w2 ${p.owner === 'company' ? 'hide' : ''}" id="pRefW">Which one<select class="inp" name="ref">${p.owner === 'driver' ? empOpts(p.ref) : vehOpts(p.ref)}</select></label>
<label class="f w2">Document<input class="inp" name="name" value="${esc(p.name || '')}" list="ppre" autofocus></label><label class="f">Number<input class="inp" name="number" value="${esc(p.number || '')}"></label><label class="f">Issued<input class="inp" type="date" name="issued" value="${esc(p.issued || '')}"></label><label class="f">Expires<input class="inp" type="date" name="expires" value="${esc(p.expires || '')}"></label><label class="f">Renewal cost (K)<input class="inp" type="number" step="0.01" name="cost" value="${esc(p.cost || '')}"></label><label class="f wf">Note<input class="inp" name="note" value="${esc(p.note || '')}"></label></div>
<div class="chips" style="margin-top:14px"><label class="btn">${ico('up')}${p.file ? 'Replace file' : 'Attach file (photo, PDF, Word, Excel)'}<input type="file" accept="${FILE_ACCEPT}" class="hide" data-up="paper"></label>${p.file ? `<button class="btn" data-a="file" data-id="${esc(p.file)}">${ico('eye')}View attached</button>` : ''}<span class="small mut" id="pFileMsg"></span></div>
<label class="f" style="flex-direction:row;align-items:center;gap:10px;margin-top:14px"><input type="checkbox" name="postExp" style="width:20px;height:20px">Record the renewal cost as an expense (Licences, permits &amp; road tax)</label></div>
<datalist id="ppre">${PAPER_PRESETS.map(v => `<option value="${esc(v)}">`).join('')}</datalist>
<div class="df"><span class="small mut" id="edMsg"></span>${p.createdAt && can('delete') ? `<button class="btn ghost bad" data-a="pdel" data-id="${esc(p.id)}">${ico('trash')}Delete</button>` : ''}<span class="sp"></span><button class="btn" data-a="close">Cancel</button><button class="btn pri" data-a="savepaper">Save document</button></div>`);
}

/* ======================= SUPPLIERS ======================= */
const SUP_KINDS = ['Transporter (hired trucks)', 'Workshop / mechanic', 'Fuel station', 'Tyres & parts', 'Insurance', 'Clearing agent', 'Other'];
const supplierNames = () => [...new Set([...S.suppliers.map(s => s.name), ...S.expenses.map(e => e.vendor), ...S.trips.map(t => t.hireVendor)].filter(Boolean))].sort();
const same = (a, b) => String(a || '').trim().toLowerCase() === String(b || '').trim().toLowerCase();
function supplierBills(name) {
  const B = [];
  S.expenses.forEach(x => { if (!x.void && x.paidFrom === 'credit' && (!name || same(x.vendor, name))) B.push({ k: 'exp', id: x.id, vendor: x.vendor, date: x.date, desc: x.desc || acc(x.cat)[1], amount: +x.amount, settled: x.settled }); });
  S.parts.forEach(p => (p.moves || []).forEach(m => { if (m.type === 'in' && m.paidFrom === 'credit' && (!name || same(m.vendor, name))) B.push({ k: 'part', id: p.id, mid: m.id, vendor: m.vendor, date: m.date, desc: p.name + ' × ' + m.qty, amount: r2(m.qty * m.cost), settled: m.settled }); }));
  return B.sort((a, b) => b.date.localeCompare(a.date));
}
XV.suppliers = () => {
  const q = A.q.toLowerCase(); const yr = today().slice(0, 4);
  const L = supplierNames().filter(n => !q || n.toLowerCase().includes(q)).map(n => { const s = S.suppliers.find(x => same(x.name, n)); const B = supplierBills(n); return { n, s, owed: sumBy(B.filter(b => !b.settled), b => b.amount), open: B.filter(b => !b.settled).length, spent: sumBy(S.expenses.filter(x => !x.void && same(x.vendor, n) && x.date.startsWith(yr)), x => x.amount) }; }).sort((a, b) => b.owed - a.owed || b.spent - a.spent);
  return topbar('Suppliers', `<button class="btn pri" data-a="new" data-k="supplier">${ico('plus')}New supplier</button>`) +
    `<div class="grid g3" style="margin-bottom:16px"><div class="card">${kpi('You owe suppliers', money(sumBy(L, x => x.owed)), L.filter(x => x.owed).length + ' suppliers with unpaid bills')}</div><div class="card">${kpi('Hired-truck costs this year', money(sumBy(S.expenses.filter(x => !x.void && x.cat === '5130' && x.date.startsWith(yr)), x => x.amount)))}</div><div class="card">${kpi('Suppliers', L.length)}</div></div>
<div style="display:flex;gap:10px;margin-bottom:14px"><label class="search">${ico('search')}<input class="inp" id="q" placeholder="Search suppliers" value="${esc(A.q)}" aria-label="Search suppliers"></label></div>
<div class="card" style="padding:4px">${L.length ? tbl(['Supplier', 'Type', 'Phone', '>Spent this year', '>Unpaid bills', '>You owe'], L.map(x => `<tr class="row" data-a="supplier" data-k="${esc(x.n)}"><td><b>${esc(x.n)}</b></td><td>${esc(x.s?.kind || '')}</td><td class="nw">${esc(x.s?.phone || '')}</td><td class="r num nw">${money(x.spent)}</td><td class="r">${x.open || ''}</td><td class="r num nw"><b style="color:${x.owed ? 'var(--bad)' : 'var(--ink3)'}">${money(x.owed)}</b></td></tr>`)) : '<div class="empty"><h3>No suppliers yet</h3><p>Transporters, workshops, fuel stations and parts dealers appear here as you record costs.</p></div>'}</div>`;
};
XNEW.supplier = () => editSupplier({ id: uid(), kind: 'Other' });
function editSupplier(s) {
  A.supDraft = clean(s);
  openDrawer(dh(s.name ? 'Edit ' + esc(s.name) : 'New supplier') + `<div class="db" id="supf"><div class="fg"><label class="f wf">Name<input class="inp" name="name" value="${esc(s.name || '')}" autofocus></label><label class="f w2">Type<select class="inp" name="kind">${opts(SUP_KINDS.map(k => [k, k]), s.kind)}</select></label><label class="f">Contact<input class="inp" name="contact" value="${esc(s.contact || '')}"></label><label class="f">Phone<input class="inp" name="phone" value="${esc(s.phone || '')}"></label><label class="f">Email<input class="inp" name="email" value="${esc(s.email || '')}"></label><label class="f">TPIN<input class="inp" name="tpin" value="${esc(s.tpin || '')}"></label><label class="f wf">Bank / mobile money details<input class="inp" name="bank" value="${esc(s.bank || '')}"></label><label class="f wf">Notes<input class="inp" name="notes" value="${esc(s.notes || '')}"></label></div></div>
<div class="df"><span class="small mut" id="edMsg"></span><span class="sp"></span><button class="btn" data-a="close">Cancel</button><button class="btn pri" data-a="savesup">Save supplier</button></div>`);
}
function viewSupplier(name) {
  const s = S.suppliers.find(x => same(x.name, name)); const B = supplierBills(name); const owed = sumBy(B.filter(b => !b.settled), b => b.amount);
  const H = S.expenses.filter(x => !x.void && same(x.vendor, name)).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 40);
  A.supView = name;
  openDrawer(dh(esc(name), `<span class="small mut">${esc([s?.kind, s?.phone, s?.email].filter(Boolean).join(' · '))}</span>`) + `<div class="df" style="border-top:0;border-bottom:1px solid var(--line)"><button class="btn" data-a="supedit">${ico('edit')}${s ? 'Edit details' : 'Add details'}</button>${s?.phone ? `<a class="btn" target="_blank" rel="noopener" href="${waLink(s.phone, 'Hello ' + (s.contact || name) + ', ')}">${ico('wa')}WhatsApp</a>` : ''}</div>
<div class="db"><div class="grid g2" style="margin-bottom:16px"><div class="card">${kpi('You owe', money(owed), B.filter(b => !b.settled).length + ' unpaid')}</div><div class="card">${kpi('Bank / mobile money', esc(s?.bank || '—'))}</div></div>
<div class="card pad" style="margin-bottom:16px"><div class="sec-h"><h2>Bills on credit</h2></div>${B.length ? B.map(b => `<div class="list-row"><div style="flex:1"><b>${esc(b.desc)}</b><div class="small mut">${fDate(b.date)}${b.settled ? ' · paid ' + fDate(b.settled) : ''}</div></div><b class="num nw">${money(b.amount)}</b>${b.settled ? pill({ t: 'Paid', c: 'p-ok' }) : `<button class="btn sm pri" data-a="paybill" data-k="${b.k}" data-id="${esc(b.id)}" data-m="${esc(b.mid || '')}">Pay</button>`}</div>`).join('') : '<p class="mut">No credit bills.</p>'}</div>
<div class="card" style="padding:4px">${H.length ? tbl(['Date', 'Cost', 'Detail', '>Amount'], H.map(x => `<tr class="row" data-a="expense" data-id="${esc(x.id)}"><td class="nw">${fDate(x.date)}</td><td>${esc(acc(x.cat)[1])}</td><td>${esc(x.desc || '')}<div class="small mut">${esc(vehName(x.veh))}</div></td><td class="r num nw">${money(x.amount)}</td></tr>`)) : '<p class="mut" style="padding:14px">No expenses yet.</p>'}</div></div>`, true);
}
function payBill(k, id, mid) {
  openDrawer(dh('Pay supplier bill') + `<div class="db" id="pbf"><div class="fg"><label class="f">Paid on<input class="inp" type="date" name="date" value="${today()}"></label><label class="f">Paid from<select class="inp" name="from">${payFrom('bank')}</select></label></div></div><div class="df"><span class="sp"></span><button class="btn" data-a="close">Cancel</button><button class="btn pri" data-a="dopaybill" data-k="${k}" data-id="${esc(id)}" data-m="${esc(mid || '')}">Mark paid</button></div>`);
}

/* ======================= PARTS STORE ======================= */
function partStock(p) { let q = 0, v = 0; [...(p.moves || [])].sort((a, b) => a.date.localeCompare(b.date)).forEach(m => { if (m.type === 'in') { q += +m.qty; v += +m.qty * +m.cost; } else { q -= +m.qty; v -= +m.qty * +m.cost; } }); return { qty: r2(q), value: r2(v), avg: q > 0 ? r2(v / q) : r2(+p.lastCost || 0) }; }
XV.parts = () => {
  const q = A.q.toLowerCase(); const L = S.parts.filter(p => !q || [p.name, p.sku, p.cat].join(' ').toLowerCase().includes(q)).map(p => ({ p, s: partStock(p) })).sort((a, b) => a.p.name.localeCompare(b.p.name));
  const low = L.filter(x => +x.p.reorder && x.s.qty <= +x.p.reorder);
  return topbar('Parts store', `<button class="btn pri" data-a="new" data-k="part">${ico('plus')}New part</button>`) +
    `<div class="grid g3" style="margin-bottom:16px"><div class="card">${kpi('Stock value', money(sumBy(L, x => x.s.value)), 'At average cost')}</div><div class="card">${kpi('Items', L.length)}</div><div class="card">${kpi('Low stock', low.length, low.length ? esc(low.slice(0, 3).map(x => x.p.name).join(', ')) : 'All above reorder level')}</div></div>
<div style="display:flex;gap:10px;margin-bottom:14px"><label class="search">${ico('search')}<input class="inp" id="q" placeholder="Search parts" value="${esc(A.q)}" aria-label="Search parts"></label></div>
<div class="card" style="padding:4px">${L.length ? tbl(['Part', 'Code', '>In stock', '>Average cost', '>Value', 'Status'], L.map(({ p, s }) => `<tr class="row" data-a="part" data-id="${esc(p.id)}"><td><b>${esc(p.name)}</b><div class="small mut">${esc(p.cat || '')}</div></td><td>${esc(p.sku || '')}</td><td class="r num">${s.qty} ${esc(p.unit || '')}</td><td class="r num nw">${money(s.avg)}</td><td class="r num nw">${money(s.value)}</td><td>${+p.reorder && s.qty <= +p.reorder ? pill({ t: 'Reorder', c: 'p-bad' }) : pill({ t: 'OK', c: 'p-ok' })}</td></tr>`)) : '<div class="empty"><h3>No parts yet</h3><p>Keep filters, oil, brake pads, bearings and other spares. Buying puts them in stock; issuing them to a truck charges that truck.</p></div>'}</div>`;
};
XNEW.part = () => editPart({ id: uid(), unit: 'each', moves: [] });
function editPart(p) {
  A.ptDraft = clean(p); const s = partStock(p);
  openDrawer(dh(p.name ? esc(p.name) : 'New part', p.name ? `<span class="small mut">${s.qty} ${esc(p.unit || '')} in stock · ${money(s.value)}</span>` : '') + `<div class="db"><div id="ptf" class="fg"><label class="f w2">Name<input class="inp" name="name" value="${esc(p.name || '')}" autofocus placeholder="e.g. Oil filter Howo"></label><label class="f">Code / part no.<input class="inp" name="sku" value="${esc(p.sku || '')}"></label><label class="f">Category<input class="inp" name="cat" value="${esc(p.cat || '')}" placeholder="Filters, Brakes, Lubricants…"></label><label class="f">Unit<input class="inp" name="unit" value="${esc(p.unit || 'each')}"></label><label class="f">Reorder when at or below<input class="inp" type="number" name="reorder" value="${esc(p.reorder || '')}"></label><label class="f">Shelf / bin<input class="inp" name="bin" value="${esc(p.bin || '')}"></label></div>
${p.createdAt ? `<div class="grid g2" style="margin-top:18px"><div class="card pad" id="pin"><div class="sec-h"><h2>Stock in (purchase)</h2></div><div class="fg"><label class="f">Date<input class="inp" type="date" name="date" value="${today()}"></label><label class="f">Qty<input class="inp" type="number" step="any" name="qty"></label><label class="f">Unit cost (excl. VAT)<input class="inp" type="number" step="0.01" name="cost" value="${esc(s.avg || '')}"></label><label class="f w2">Supplier<input class="inp" name="vendor" list="supl4"></label><label class="f">Paid from<select class="inp" name="paidFrom">${opts([['cash', 'Cash'], ['bank', 'Bank'], ['momo', 'Mobile money'], ['credit', 'On credit']], 'bank')}</select></label></div><button class="btn sm pri" data-a="pmove" data-k="in" style="margin-top:10px">Add to stock</button></div>
<div class="card pad" id="pout"><div class="sec-h"><h2>Issue to a truck</h2></div><div class="fg"><label class="f">Date<input class="inp" type="date" name="date" value="${today()}"></label><label class="f">Qty<input class="inp" type="number" step="any" name="qty"></label><label class="f">Truck<select class="inp" name="veh">${vehOpts('')}</select></label><label class="f w2">Note<input class="inp" name="note" placeholder="e.g. 20,000 km service"></label></div><button class="btn sm pri" data-a="pmove" data-k="out" style="margin-top:10px">Issue</button></div></div>
<h3 style="margin:20px 0 8px;font-size:17px">Movements</h3>${(p.moves || []).length ? tbl(['Date', 'Movement', 'Detail', '>Qty', '>Value'], [...p.moves].sort((a, b) => b.date.localeCompare(a.date)).map(m => `<tr><td class="nw">${fDate(m.date)}</td><td>${m.type === 'in' ? pill({ t: 'In', c: 'p-ok' }) : pill({ t: 'Out', c: 'p-info' })}</td><td>${m.type === 'in' ? esc(m.vendor || '') + (m.paidFrom === 'credit' ? (m.settled ? ' · paid' : ' · on credit') : '') : esc(vehName(m.veh)) + (m.note ? ' · ' + esc(m.note) : '')}</td><td class="r num">${m.type === 'in' ? '+' : '−'}${esc(m.qty)}</td><td class="r num nw">${money(m.qty * m.cost)}</td></tr>`)) : '<p class="mut">No movements yet.</p>'}` : '<p class="small mut" style="margin-top:14px">Save the part first, then add stock.</p>'}</div><datalist id="supl4">${supplierNames().map(v => `<option value="${esc(v)}">`).join('')}</datalist>
<div class="df"><span class="small mut" id="edMsg"></span>${p.createdAt && can('delete') ? `<button class="btn ghost bad" data-a="ptdel" data-id="${esc(p.id)}">${ico('trash')}Delete</button>` : ''}<span class="sp"></span><button class="btn" data-a="close">Close</button><button class="btn pri" data-a="savepart">Save part</button></div>`, !!p.createdAt);
}

/* ======================= PAYROLL ======================= */
const payeBands = () => String(S.settings.payeBands || '5100:0,7100:20,9200:30,*:37').split(',').map(x => { const [a, b] = x.split(':'); return [a.trim() === '*' ? Infinity : +a, +b]; });
function payeOf(gross) { let tax = 0, lo = 0; for (const [hi, rate] of payeBands()) { if (gross > lo) tax += (Math.min(gross, hi) - lo) * rate / 100; lo = hi; } return r2(tax); }
function payLine(e, o = {}) {
  const st = S.settings; const basic = +(o.basic ?? e.salary ?? 0), allow = +(o.allow ?? 0), ot = +(o.ot ?? 0), gross = r2(basic + allow + ot);
  const nb = Math.min(gross, +st.napsaCeil || 37236), napsa = r2(nb * (+st.napsaRate || 5) / 100), nhima = r2(basic * (+st.nhimaRate || 1) / 100), paye = o.payeManual ? +o.paye : payeOf(gross);
  const adv = Math.max(0, +(o.adv ?? 0)), other = +(o.other || 0); const net = r2(gross - napsa - nhima - paye - adv - other);
  return { emp: e.id, name: e.name, role: e.role || 'Driver', basic, allow, ot, gross, napsa, nhima, paye, adv, other, net, erNapsa: napsa, erNhima: nhima, payeManual: !!o.payeManual };
}
XV.payroll = () => {
  const R = [...S.payruns].sort((a, b) => b.month.localeCompare(a.month)); const st = S.settings;
  const emp = S.drivers.filter(d => d.status !== 'Left');
  return topbar('Payroll', `<button class="btn" data-a="remit">Pay PAYE / NAPSA / NHIMA</button><button class="btn pri" data-a="new" data-k="payrun">${ico('plus')}Run payroll</button>`) +
    `<div class="grid g4" style="margin-bottom:16px"><div class="card">${kpi('Staff on payroll', emp.filter(e => +e.salary).length, emp.length + ' people in Drivers &amp; staff')}</div><div class="card">${kpi('Monthly basic pay', money(sumBy(emp, e => e.salary)))}</div><div class="card">${kpi('Last net pay', R[0] ? money(sumBy(R[0].lines, l => l.net)) : '—', R[0] ? monthName(R[0].month) : '')}</div><div class="card">${kpi('Owed to ZRA / NAPSA / NHIMA', money(natural('2200', balances()['2200'])), 'Due by the 10th')}</div></div>
<div class="card" style="padding:4px;margin-bottom:16px">${R.length ? tbl(['Month', 'Paid on', '>People', '>Gross', '>PAYE', '>NAPSA + NHIMA', '>Advances recovered', '>Net paid'], R.map(p => `<tr class="row" data-a="payrun" data-id="${esc(p.id)}" style="${p.void ? 'opacity:.5' : ''}"><td><b>${monthName(p.month)}</b>${p.void ? ' ' + pill({ t: 'Void', c: 'p-mut' }) : ''}</td><td class="nw">${fDate(p.date)}</td><td class="r">${p.lines.length}</td><td class="r num nw">${money(sumBy(p.lines, l => l.gross))}</td><td class="r num nw">${money(sumBy(p.lines, l => l.paye))}</td><td class="r num nw">${money(sumBy(p.lines, l => l.napsa + l.nhima + l.erNapsa + l.erNhima))}</td><td class="r num nw">${money(sumBy(p.lines, l => l.adv))}</td><td class="r num nw"><b>${money(sumBy(p.lines, l => l.net))}</b></td></tr>`)) : '<div class="empty"><h3>No payroll yet</h3><p>Put each person\'s basic salary on their record in Fleet › Drivers &amp; staff, then run payroll. Payslips, PAYE, NAPSA, NHIMA and advance recovery are worked out for you.</p></div>'}</div>
${can('settings') ? `<div class="card pad" id="prset"><div class="sec-h"><h2>Payroll rates</h2><span class="sp"></span><button class="btn sm pri" data-a="savepayset">Save rates</button></div><div class="fg"><label class="f w2">PAYE bands (monthly K up to : %)<input class="inp" name="payeBands" value="${esc(st.payeBands || '5100:0,7100:20,9200:30,*:37')}"></label><label class="f">NAPSA % (each side)<input class="inp" type="number" step="0.01" name="napsaRate" value="${esc(st.napsaRate || 5)}"></label><label class="f">NAPSA ceiling (K/month)<input class="inp" type="number" name="napsaCeil" value="${esc(st.napsaCeil || 37236)}"></label><label class="f">NHIMA % (each side)<input class="inp" type="number" step="0.01" name="nhimaRate" value="${esc(st.nhimaRate || 1)}"></label></div><p class="small mut" style="margin-bottom:0">Check these against ZRA and NAPSA each January — the 2027 budget changes the PAYE bands. PAYE is worked out on gross pay; you can override it per person on a payroll run.</p></div>` : ''}`;
};
const monthName = m => m ? MON[+m.slice(5, 7) - 1] + ' ' + m.slice(0, 4) : '';
XNEW.payrun = () => {
  const m = today().slice(0, 7); const emp = S.drivers.filter(d => d.status !== 'Left' && +d.salary);
  if (!emp.length) return toast('Add a basic salary to staff first (Fleet › Drivers & staff)');
  editPayrun({ id: uid(), month: m, date: today(), paidFrom: 'bank', lines: emp.map(e => payLine(e, { adv: 0 })) });
};
function editPayrun(p) {
  A.prDraft = clean(p);
  openDrawer(dh(p.createdAt ? 'Payroll · ' + monthName(p.month) : 'Run payroll') + `<div class="db" id="prf"><div class="fg"><label class="f">Month<input class="inp" type="month" name="month" value="${esc(p.month)}"></label><label class="f">Pay date<input class="inp" type="date" name="date" value="${esc(p.date)}"></label><label class="f">Paid from<select class="inp" name="paidFrom">${payFrom(p.paidFrom)}</select></label></div>
<div class="tw" style="margin-top:16px"><table class="lines" id="prl"><thead><tr><th>Name</th><th>Basic</th><th>Allowances</th><th>Overtime</th><th>Advance recovery</th><th class="r">Gross</th><th class="r">NAPSA</th><th class="r">NHIMA</th><th>PAYE</th><th class="r">Net pay</th></tr></thead><tbody>${p.lines.map((l, i) => { const ab = advBal(l.emp) + (p.createdAt ? +l.adv : 0); return `<tr data-i="${i}"><td><b>${esc(l.name)}</b><div class="small mut">${esc(l.role)}${ab > 0 ? ' · holds ' + money(ab) + ' advance' : ''}</div></td><td><input class="inp" type="number" step="0.01" data-p="basic" value="${esc(l.basic)}" aria-label="Basic"></td><td><input class="inp" type="number" step="0.01" data-p="allow" value="${esc(l.allow || '')}" aria-label="Allowances"></td><td><input class="inp" type="number" step="0.01" data-p="ot" value="${esc(l.ot || '')}" aria-label="Overtime"></td><td><input class="inp" type="number" step="0.01" data-p="adv" value="${esc(l.adv || '')}" placeholder="${ab > 0 ? 'up to ' + r2(ab) : ''}" aria-label="Advance recovery"></td><td class="r num nw" data-o="gross"></td><td class="r num nw" data-o="napsa"></td><td class="r num nw" data-o="nhima"></td><td><input class="inp" type="number" step="0.01" data-p="paye" value="${l.payeManual ? esc(l.paye) : ''}" aria-label="PAYE override" style="width:110px"></td><td class="r num nw" data-o="net"></td></tr>`; }).join('')}</tbody><tfoot><tr><td colspan="5">Totals</td><td class="r num nw" id="prG"></td><td class="r num nw" id="prN"></td><td class="r num nw" id="prH"></td><td class="r num nw" id="prP"></td><td class="r num nw" id="prT"></td></tr></tfoot></table></div>
<p class="small mut">Leave PAYE blank to use the bands; type a figure to override. Employer NAPSA and NHIMA (matching amounts) are added to the cost and the amount owed.</p></div>
<div class="df"><span class="small mut" id="edMsg"></span>${p.createdAt ? `<button class="btn ghost bad" data-a="prvoid" data-id="${esc(p.id)}">${p.void ? 'Delete' : 'Void'}</button><button class="btn dk" data-a="payslips">${ico('dl')}All payslips</button>` : ''}<span class="sp"></span><button class="btn" data-a="close">Cancel</button>${p.void ? '' : `<button class="btn pri" data-a="savepr">${p.createdAt ? 'Save changes' : 'Post payroll'}</button>`}</div>`, true);
  prCalc();
}
function readPr() { return $$('#prl tbody tr').map(tr => { const l = A.prDraft.lines[+tr.dataset.i]; const g = k => $(`[data-p=${k}]`, tr).value; const e = byId('drivers', l.emp) || { id: l.emp, name: l.name, role: l.role }; const pv = g('paye'); return payLine(e, { basic: +g('basic') || 0, allow: +g('allow') || 0, ot: +g('ot') || 0, adv: +g('adv') || 0, paye: +pv || 0, payeManual: pv !== '' }); }); }
function prCalc() {
  const L = readPr();
  $$('#prl tbody tr').forEach((tr, i) => { ['gross', 'napsa', 'nhima', 'net'].forEach(k => $(`[data-o=${k}]`, tr).textContent = money(L[i][k])); $('[data-p=paye]', tr).placeholder = r2(payeOf(L[i].gross)); });
  [['prG', 'gross'], ['prN', 'napsa'], ['prH', 'nhima'], ['prP', 'paye'], ['prT', 'net']].forEach(([id, k]) => $('#' + id).textContent = money(sumBy(L, l => l[k])));
}
function payslipDoc(p, l) { return { id: 'ps' + p.id + l.emp, kind: 'payslip', no: 'PAY-' + p.month + '-' + (l.name || '').split(' ')[0].toUpperCase(), date: p.date, p, l, e: byId('drivers', l.emp) || {} }; }

/* ======================= LOANS ======================= */
const emi = l => { const n = +l.months || 1, r = (+l.rate || 0) / 1200, P = +l.principal || 0; return r2(r ? P * r / (1 - Math.pow(1 + r, -n)) : P / n); };
function loanState(l) { const paidP = sumBy(l.pays || [], p => p.principal), out = r2(+l.principal - paidP); const n = (l.pays || []).length; const next = out > 0.5 ? addMonths(l.start || today(), n) : ''; return { out, paidP, n, next, emi: +l.emiOverride || emi(l), interest: sumBy(l.pays || [], p => p.interest) }; }
XV.loans = () => {
  const L = S.loans.map(l => ({ l, s: loanState(l) })).sort((a, b) => (a.s.next || '9').localeCompare(b.s.next || '9'));
  return topbar('Loans &amp; asset finance', `<button class="btn pri" data-a="new" data-k="loan">${ico('plus')}New loan</button>`) +
    `<div class="grid g3" style="margin-bottom:16px"><div class="card">${kpi('Still owed', money(sumBy(L, x => x.s.out)), L.filter(x => x.s.out > 0).length + ' active loans')}</div><div class="card">${kpi('Monthly instalments', money(sumBy(L.filter(x => x.s.out > 0), x => x.s.emi)))}</div><div class="card">${kpi('Next instalment', L.find(x => x.s.next) ? fDate(L.find(x => x.s.next).s.next) : '—', L.find(x => x.s.next) ? esc(L.find(x => x.s.next).l.lender) : '')}</div></div>
<div class="card" style="padding:4px">${L.length ? tbl(['Lender', 'For', '>Borrowed', '>Rate', '>Instalment', 'Paid', '>Still owed', 'Next due'], L.map(({ l, s }) => `<tr class="row" data-a="loan" data-id="${esc(l.id)}"><td><b>${esc(l.lender)}</b><div class="small mut">${esc(l.kind || '')}</div></td><td>${esc(vehName(l.veh) || l.purpose || '')}</td><td class="r num nw">${money(l.principal)}</td><td class="r">${esc(l.rate)}%</td><td class="r num nw">${money(s.emi)}</td><td>${s.n} of ${esc(l.months)}</td><td class="r num nw"><b>${money(s.out)}</b></td><td>${s.next ? pill(daysBetween(today(), s.next) < 0 ? { t: 'Overdue ' + fDate(s.next), c: 'p-bad' } : daysBetween(today(), s.next) <= 7 ? { t: fDate(s.next), c: 'p-warn' } : { t: fDate(s.next), c: 'p-info' }) : pill({ t: 'Paid off', c: 'p-ok' })}</td></tr>`)) : '<div class="empty"><h3>No loans recorded</h3><p>Add bank loans and truck asset finance. The app works out the instalment, splits each payment into interest and capital, and reminds you before it is due.</p></div>'}</div>`;
};
XNEW.loan = () => editLoan({ id: uid(), kind: 'Asset finance', drawn: today(), start: addMonths(today(), 1), months: 36, rate: 24, into: 'asset', pays: [] });
function editLoan(l) {
  A.lDraft = clean(l);
  openDrawer(dh(l.lender ? esc(l.lender) : 'New loan') + `<div class="db" id="lf"><div class="fg"><label class="f w2">Lender<input class="inp" name="lender" value="${esc(l.lender || '')}" autofocus placeholder="e.g. Stanbic Bank"></label><label class="f">Type<select class="inp" name="kind">${opts(['Asset finance', 'Bank loan', 'Overdraft facility', 'Director / shareholder loan', 'Other'].map(k => [k, k]), l.kind)}</select></label><label class="f">Truck (if asset finance)<select class="inp" name="veh">${vehOpts(l.veh)}</select></label>
<label class="f">Amount borrowed (K)<input class="inp" type="number" step="0.01" name="principal" value="${esc(l.principal || '')}"></label><label class="f">Interest % per year<input class="inp" type="number" step="0.01" name="rate" value="${esc(l.rate)}"></label><label class="f">Months<input class="inp" type="number" name="months" value="${esc(l.months)}"></label><label class="f">Fixed instalment (optional)<input class="inp" type="number" step="0.01" name="emiOverride" value="${esc(l.emiOverride || '')}" placeholder="worked out"></label>
<label class="f">Date drawn<input class="inp" type="date" name="drawn" value="${esc(l.drawn || '')}"></label><label class="f">First instalment<input class="inp" type="date" name="start" value="${esc(l.start || '')}"></label><label class="f w2">The money went<select class="inp" name="into">${opts([['asset', 'Straight to buying the truck / asset'], ['bank', 'Into our bank account'], ['none', 'Already in opening balances — don\'t post']], l.into)}</select></label><label class="f wf">Purpose / account no.<input class="inp" name="purpose" value="${esc(l.purpose || '')}"></label></div>
<p class="small mut" id="lEmi"></p></div>
<div class="df"><span class="small mut" id="edMsg"></span>${l.createdAt && can('delete') ? `<button class="btn ghost bad" data-a="ldel" data-id="${esc(l.id)}">${ico('trash')}Delete</button>` : ''}<span class="sp"></span><button class="btn" data-a="close">Cancel</button><button class="btn pri" data-a="saveloan">Save loan</button></div>`);
  lEmi();
}
function lEmi() { const el = $('#lEmi'); if (!el) return; const f = form($('#lf')); const e = +f.emiOverride || emi(f); el.innerHTML = `Monthly instalment <b class="num">${money(e)}</b> · total repaid ${money(e * (+f.months || 0))} · interest ${money(e * (+f.months || 0) - (+f.principal || 0))}`; }
function viewLoan(id) {
  const l = byId('loans', id); if (!l) return closeDrawer(); const s = loanState(l), r = (+l.rate || 0) / 1200; A.lview = id;
  let bal = +l.principal; const sched = []; for (let i = 0; i < (+l.months || 0) && bal > 0.5; i++) { const p = l.pays?.[i]; const int = p ? +p.interest : r2(bal * r); const pr = p ? +p.principal : r2(Math.min(bal, s.emi - int)); bal = r2(bal - pr); sched.push({ i, date: p?.date || addMonths(l.start, i), int, pr, bal, paid: !!p }); }
  openDrawer(dh(esc(l.lender), `<span class="small mut">${esc(l.kind)} · ${esc(l.rate)}% · ${esc(l.months)} months${l.veh ? ' · ' + esc(vehName(l.veh)) : ''}</span>`) + `<div class="df" style="border-top:0;border-bottom:1px solid var(--line)">${s.out > 0.5 ? `<button class="btn pri" data-a="lpay">${ico('rct')}Record instalment</button>` : ''}<span class="sp"></span><button class="btn ghost" data-a="ledit">${ico('edit')}Edit</button>${(l.pays || []).length && can('void') ? `<button class="btn ghost bad" data-a="lundo">Undo last payment</button>` : ''}</div>
<div class="db"><div class="grid g4" style="margin-bottom:16px"><div class="card">${kpi('Borrowed', money(l.principal))}</div><div class="card">${kpi('Still owed', money(s.out))}</div><div class="card">${kpi('Interest paid', money(s.interest))}</div><div class="card">${kpi('Instalment', money(s.emi), s.next ? 'Next ' + fDate(s.next) : 'Paid off')}</div></div>
<div class="card" style="padding:4px">${tbl(['#', 'Due', '>Interest', '>Capital', '>Balance after', ''], sched.map(x => `<tr style="${x.paid ? '' : 'opacity:.7'}"><td>${x.i + 1}</td><td class="nw">${fDate(x.date)}</td><td class="r num nw">${money(x.int)}</td><td class="r num nw">${money(x.pr)}</td><td class="r num nw">${money(x.bal)}</td><td>${x.paid ? pill({ t: 'Paid', c: 'p-ok' }) : ''}</td></tr>`))}</div></div>`, true);
}
function loanPay(l) {
  const s = loanState(l); const int = r2(s.out * (+l.rate || 0) / 1200);
  openDrawer(dh('Instalment · ' + esc(l.lender)) + `<div class="db" id="lpf"><div class="fg"><label class="f">Paid on<input class="inp" type="date" name="date" value="${esc(s.next && s.next < today() ? s.next : today())}"></label><label class="f">Paid from<select class="inp" name="from">${payFrom('bank')}</select></label><label class="f">Interest part<input class="inp" type="number" step="0.01" name="interest" value="${int}"></label><label class="f">Capital part<input class="inp" type="number" step="0.01" name="principal" value="${r2(Math.min(s.out, s.emi - int))}"></label></div><p class="small mut">Use the lender's statement figures if they differ. Interest goes to costs; capital reduces the loan.</p></div>
<div class="df"><span class="sp"></span><button class="btn" data-a="close">Cancel</button><button class="btn pri" data-a="savelpay">Record payment</button></div>`);
}

/* ======================= ALERTS (autopilot) ======================= */
const _alerts = alerts;
alerts = function () {
  const out = _alerts().map(a => ({ ...a, grp: a.drv ? 'Drivers' : 'Vehicle papers & service', go: a.veh ? ['vehicle', a.veh] : a.drv ? ['driver', a.drv] : null }))
    .filter(a => !/service due at/.test(a.text) || !S.services.some(s => s.veh === a.veh));
  const t = today();
  S.vehicles.forEach(v => { if (v.status === 'Sold' || !S.services.some(s => s.veh === v.id)) return; const d = svcDue(v); if (d.lvl !== 'ok') out.push({ lvl: d.lvl, grp: 'Vehicle papers & service', text: `${v.reg} · service ${d.lvl === 'bad' ? 'overdue' : 'due soon'} — ${d.txt}`, go: ['ftabgo', 'service'] }); });
  S.trips.forEach(x => { const s = tripState(x).k; if (s === 'delivered') { const n = daysBetween(x.end || x.date, t); if (n >= 2) out.push({ lvl: n > 7 ? 'bad' : 'warn', grp: 'Trips', text: `${x.no} · delivered ${n} days ago, not invoiced · ${clientName(x.client)}`, go: ['trip', x.id] }); } if (['delivered', 'invoiced', 'paid'].includes(s) && !x.pod && daysBetween(x.end || x.date, t) >= 1) out.push({ lvl: 'warn', grp: 'Trips', text: `${x.no} · no signed POD uploaded`, go: ['trip', x.id] }); if (['loading', 'transit'].includes(s) && daysBetween(x.date, t) > 10) out.push({ lvl: 'warn', grp: 'Trips', text: `${x.no} · on the road for ${daysBetween(x.date, t)} days — still open?`, go: ['trip', x.id] }); });
  S.papers.forEach(p => { if (!p.expires) return; const n = daysBetween(t, p.expires); if (n <= 30) out.push({ lvl: n < 0 ? 'bad' : 'warn', grp: 'Company documents', text: `${p.name}${p.ref ? ' · ' + (vehName(p.ref) || drvName(p.ref)) : ''} · ${n < 0 ? 'expired ' + fDate(p.expires) : 'expires in ' + n + ' days'}`, go: ['paper', p.id] }); });
  S.tyres.forEach(ty => { if (ty.status !== 'fitted' || !+ty.life) return; const pc = tyreKm(ty) / +ty.life; if (pc >= .9) out.push({ lvl: pc >= 1 ? 'bad' : 'warn', grp: 'Tyres', text: `Tyre ${ty.serial} on ${vehName(ty.veh)} (${ty.pos || ''}) · ${Math.round(pc * 100)}% of expected life`, go: ['tyre', ty.id] }); });
  S.parts.forEach(p => { const s = partStock(p); if (+p.reorder && s.qty <= +p.reorder) out.push({ lvl: s.qty <= 0 ? 'bad' : 'warn', grp: 'Parts store', text: `${p.name} · ${s.qty} ${p.unit || ''} left (reorder at ${p.reorder})`, go: ['part', p.id] }); });
  S.loans.forEach(l => { const s = loanState(l); if (!s.next) return; const n = daysBetween(t, s.next); if (n <= 7) out.push({ lvl: n < 0 ? 'bad' : 'warn', grp: 'Money', text: `${l.lender} instalment ${money(s.emi)} ${n < 0 ? 'overdue since ' + fDate(s.next) : n === 0 ? 'due today' : 'due in ' + n + ' days'}`, go: ['loan', l.id] }); });
  S.drivers.forEach(d => { const b = advBal(d.id); if (b <= 0) return; const last = S.advances.filter(a => a.drv === d.id && a.kind !== 'returned' && !a.void).sort((a, b) => b.date.localeCompare(a.date))[0]; if (last && daysBetween(last.date, t) > 14) out.push({ lvl: 'warn', grp: 'Drivers', text: `${d.name} has held ${money(b)} of trip advances for ${daysBetween(last.date, t)} days — collect receipts or change`, go: ['driver', d.id] }); });
  const [f] = period('month'); S.vehicles.forEach(v => { const s = fuelStats(v.id, addDays(t, -60), t); if (s.low) out.push({ lvl: 'warn', grp: 'Fuel', text: `${v.reg} · ${s.kmpl} km/L in the last 60 days against a target of ${s.exp} — check for siphoning or leaks`, go: ['ftabgo', 'fuel'] }); });
  const m = +t.slice(8, 10); if (m <= 10 && can('books') && S.payruns.length) { const owe = natural('2200', balances()['2200']); if (owe > 1) out.push({ lvl: m >= 8 ? 'bad' : 'warn', grp: 'Money', text: `${money(owe)} PAYE / NAPSA / NHIMA to pay by the 10th`, go: ['go', 'payroll'] }); }
  return out;
};
XV.alerts = () => {
  const L = alerts(); const od = docsOf('invoice').map(i => ({ i, s: invState(i) })).filter(x => x.s.k === 'overdue');
  const G = {}; L.forEach(a => (G[a.grp || 'Other'] = G[a.grp || 'Other'] || []).push(a));
  if (od.length) G['Money owed to you'] = od.map(x => ({ lvl: 'bad', text: `${x.i.no} · ${clientName(x.i.client)} · ${money(x.s.bal, x.i.currency)} overdue ${daysBetween(x.i.due, today())} days`, go: ['open', x.i.id] }));
  const row = a => `<div class="list-row" ${a.go ? `style="cursor:pointer" data-a="${a.go[0]}" ${a.go[0] === 'go' || a.go[0] === 'ftabgo' ? `data-k="${esc(a.go[1])}"` : `data-id="${esc(a.go[1])}"`}` : ''}><span class="dot" style="background:var(--${a.lvl === 'bad' ? 'bad' : 'warn'})"></span><div style="flex:1">${esc(a.text)}</div>${a.go ? `<span class="ico16">${ico('arrow')}</span>` : ''}</div>`;
  const keys = Object.keys(G).sort((a, b) => G[b].filter(x => x.lvl === 'bad').length - G[a].filter(x => x.lvl === 'bad').length);
  return topbar('Alerts', '') + `<p class="mut" style="margin-top:0">Everything that needs a decision, checked every time the books change: unpaid invoices, trips not invoiced or missing PODs, expiring papers, services, tyres, stock, loan instalments, driver advances and fuel use.</p>` +
    (keys.length ? `<div class="grid g2">${keys.map(k => `<div class="card pad"><div class="sec-h"><h2>${esc(k)}</h2><span class="sp"></span><span class="pill ${G[k].some(x => x.lvl === 'bad') ? 'p-bad' : 'p-warn'}">${G[k].length}</span></div>${G[k].map(row).join('')}</div>`).join('')}</div>` : `<div class="card pad empty"><h3>All clear</h3><p>Nothing needs attention right now.</p></div>`);
};

/* ======================= TRANSPORT REPORTS ======================= */
function repData(k, f, t) {
  const T = S.trips.filter(x => x.status !== 'cancelled' && inP(x.date, f, t));
  const grp = (key, label) => { const G = {}; T.forEach(x => { const g = key(x); (G[g] = G[g] || []).push(x); }); return Object.entries(G).map(([g, L]) => { const fr = sumBy(L, tripFreightK), co = sumBy(L, tripCost), km = sumBy(L, tripKm); return [label(g, L), L.length, km, fr, co, r2(fr - co), fr ? Math.round((fr - co) / fr * 100) + '%' : '—']; }).sort((a, b) => b[3] - a[3]); };
  const H = ['', 'Trips', 'Km', 'Freight', 'Trip costs', 'Profit', 'Margin'];
  if (k === 'clients') return { H: ['Client', ...H.slice(1)], R: grp(x => x.client, g => clientName(g)), m: [3, 4, 5] };
  if (k === 'routes') return { H: ['Route', ...H.slice(1)], R: grp(x => (x.from || '?') + ' → ' + (x.to || '?'), g => g), m: [3, 4, 5] };
  if (k === 'drivers') return { H: ['Driver', 'Trips', 'Km', 'Freight', 'Trip costs', 'Profit', 'Margin', 'Advance held'], R: grp(x => x.hired ? '__hired' : x.drv || '__none', g => g === '__hired' ? 'Hired trucks' : g === '__none' ? 'No driver set' : drvName(g)).map(r => [...r, (S.drivers.find(d => d.name === r[0]) ? advBal(S.drivers.find(d => d.name === r[0]).id) : '')]), m: [3, 4, 5, 7] };
  if (k === 'trucks') { const days = Math.max(1, daysBetween(f < '2000' ? (S.trips.map(x => x.date).sort()[0] || today()) : f, t > today() ? today() : t) + 1); return { H: ['Truck', 'Trips', 'Km (trips)', 'Days on trips', 'Use %', 'Income', 'All costs', 'Profit', 'Cost per km'], R: truckPL(f, t).map(x => { const TT = T.filter(y => y.veh === x.v.id); const km = sumBy(TT, tripKm); const dd = sumBy(TT, y => Math.max(1, daysBetween(y.date, y.end || y.date) + 1)); return [x.v.reg, TT.length, km, dd, Math.min(100, Math.round(dd / days * 100)) + '%', x.rev, x.cost, x.margin, km ? r2(x.cost / km) : '—']; }), m: [5, 6, 7, 8] }; }
  if (k === 'fuel') return { H: ['Truck', 'Litres', 'Fuel cost', 'Km measured', 'Km/L', 'Target', 'Cost/km'], R: S.vehicles.map(v => fuelStats(v.id, f, t)).filter(s => s.litres).map(s => [s.v.reg, s.litres, s.cost, s.km, s.kmpl || '—', s.exp || '—', s.cpk || '—']), m: [2, 6] };
  if (k === 'maint') return { H: ['Truck', 'Jobs', 'Days off road', 'Maintenance', 'Tyres', 'Parts issued', 'Total'], R: S.vehicles.map(v => { const J = S.services.filter(s => !s.void && s.veh === v.id && inP(s.date, f, t)); const mc = sumBy(S.expenses.filter(x => !x.void && x.veh === v.id && x.cat === '5010' && inP(x.date, f, t)), x => +x.amount - (+x.vat || 0)), tc = sumBy(S.expenses.filter(x => !x.void && x.veh === v.id && x.cat === '5020' && inP(x.date, f, t)), x => +x.amount - (+x.vat || 0)), pc = sumBy(S.parts.flatMap(p => p.moves || []).filter(m => m.type === 'out' && m.veh === v.id && inP(m.date, f, t)), m => m.qty * m.cost); return [v.reg, J.length, sumBy(J, j => j.down), mc, tc, pc, r2(mc + tc + pc)]; }).filter(r => r[6] || r[1]), m: [3, 4, 5, 6] };
  return { H: [], R: [], m: [] };
}
XV.reports = () => {
  const [f, t, lbl] = period(); const k = A.repTab; const D = repData(k, f, t);
  const cell = (v, i) => D.m.includes(i) && typeof v === 'number' ? money(v) : typeof v === 'number' ? v.toLocaleString() : esc(v);
  return topbar('Transport reports', `<button class="btn" data-a="xrepcsv">${ico('dl')}CSV</button>`) +
    `<div class="tabs2">${[['clients', 'By client'], ['routes', 'By route'], ['drivers', 'Driver performance'], ['trucks', 'Truck use & cost per km'], ['fuel', 'Fuel efficiency'], ['maint', 'Maintenance cost']].map(([a, n]) => `<button class="btn sm ${k === a ? 'pri' : ''}" data-a="reptab" data-k="${a}">${n}</button>`).join('')}</div><div style="margin-bottom:14px">${periodPicker()}</div>
<div class="card" style="padding:4px">${D.R.length ? tbl(D.H.map((h, i) => i ? '>' + h : h), D.R.map(r => `<tr>${r.map((v, i) => `<td class="${i ? 'r num nw' : ''}">${i ? cell(v, i) : '<b>' + esc(v) + '</b>'}</td>`).join('')}</tr>`)) : `<div class="empty"><h3>Nothing in ${esc(lbl)}</h3><p>Reports fill in as you record trips, fuel and maintenance.</p></div>`}</div><p class="small mut">${esc(lbl)} · trip figures come from Trips &amp; bookings (excl. cancelled); costs exclude VAT.</p>`;
};

/* ======================= DRIVERS & STAFF ======================= */
XF.drivers = () => `<div class="card" style="padding:4px">${S.drivers.length ? tbl(['Name', 'Role', 'Phone', 'Licence expires', '>Trips', '>Advance held', ...(can('books') ? ['>Basic pay'] : [])], [...S.drivers].sort((a, b) => (a.status === 'Left') - (b.status === 'Left') || a.name.localeCompare(b.name)).map(d => { const b = advBal(d.id); return `<tr class="row" data-a="driver" data-id="${esc(d.id)}" tabindex="0" style="${d.status === 'Left' ? 'opacity:.5' : ''}"><td><b>${esc(d.name)}</b>${d.status === 'Left' ? ' <span class="small mut">left</span>' : ''}</td><td>${esc(d.role || 'Driver')}</td><td>${esc(d.phone || '')}</td><td>${d.licExp ? pill(dueTxt(d.licExp)) : '—'}</td><td class="r">${S.trips.filter(t => t.drv === d.id && t.status !== 'cancelled').length + docsOf('waybill').filter(w => w.drv === d.id && !w.void && !w.trip).length}</td><td class="r num nw">${b ? money(b) : ''}</td>${can('books') ? `<td class="r num nw">${+d.salary ? money(d.salary) : ''}</td>` : ''}</tr>`; })) : '<div class="empty"><h3>No drivers or staff yet</h3></div>'}</div>`;
editDriver = function (d = { id: uid(), role: 'Driver', status: 'Active' }) {
  const b = d.name ? advBal(d.id) : 0;
  openDrawer(dh(d.name ? esc(d.name) : 'New driver / staff member', d.name && b ? `<span class="small">Holds <b class="num">${money(b)}</b> of trip advances</span>` : '') + `<div class="db" id="drf"><div class="fg"><label class="f w2">Full name<input class="inp" name="name" value="${esc(d.name || '')}" autofocus></label><label class="f">Role<select class="inp" name="role">${opts(['Driver', 'Turn boy / assistant', 'Mechanic', 'Dispatcher', 'Office', 'Manager', 'Other'].map(x => [x, x]), d.role || 'Driver')}</select></label><label class="f">Status<select class="inp" name="status">${opts([['Active', 'Active'], ['Left', 'Left the company']], d.status || 'Active')}</select></label>
<label class="f">Phone<input class="inp" name="phone" value="${esc(d.phone || '')}"></label><label class="f">Licence no.<input class="inp" name="lic" value="${esc(d.lic || '')}"></label><label class="f">Class<input class="inp" name="cls" value="${esc(d.cls || '')}" placeholder="e.g. E"></label><label class="f">Licence expires<input class="inp" type="date" name="licExp" value="${esc(d.licExp || '')}"></label>
<label class="f">Started<input class="inp" type="date" name="started" value="${esc(d.started || '')}"></label><label class="f">Daily trip allowance (K)<input class="inp" type="number" name="allow" value="${esc(d.allow || '')}"></label>${can('books') ? `<label class="f">Basic pay per month (K)<input class="inp" type="number" step="0.01" name="salary" value="${esc(d.salary || '')}"></label><label class="f">NAPSA no.<input class="inp" name="napsaNo" value="${esc(d.napsaNo || '')}"></label><label class="f w2">Pay into (bank / mobile money)<input class="inp" name="payTo" value="${esc(d.payTo || '')}"></label>` : ''}<label class="f wf">Emergency contact<input class="inp" name="emerg" value="${esc(d.emerg || '')}"></label></div>
${d.name ? `<div class="chips" style="margin-top:14px"><button class="btn sm" data-a="dadv" data-id="${esc(d.id)}">${ico('plus')}Give advance</button><button class="btn sm" data-a="dpaper" data-id="${esc(d.id)}">${ico('doc')}Add document</button></div>` : ''}</div>
<div class="df">${d.name && can('delete') ? `<button class="btn ghost bad" data-a="ddel" data-id="${esc(d.id)}">${ico('trash')}Delete</button>` : ''}<span class="sp"></span><button class="btn" data-a="close">Cancel</button><button class="btn pri" data-a="savedrv" data-id="${esc(d.id)}">Save</button></div>`);
  A.dDraft = d;
};

/* ======================= BOOKS: postings for the new records ======================= */
const _entries = entries;
entries = function () {
  const E = _entries(); const P = k => (PAY[k] || PAY.bank)[0]; const add = e => { e.L.forEach(l => { l.dr = r2(l.dr || 0); l.cr = r2(l.cr || 0); }); E.push(e); };
  S.advances.forEach(a => { if (a.void || !+a.amount) return; const g = a.kind !== 'returned'; add({ date: a.date, ref: 'ADV', src: a.id, adv: 1, memo: (g ? 'Advance to ' : 'Advance returned by ') + drvName(a.drv), L: g ? [{ a: '1310', dr: +a.amount }, { a: P(a.paidFrom), cr: +a.amount }] : [{ a: P(a.paidFrom), dr: +a.amount }, { a: '1310', cr: +a.amount }] }); });
  S.parts.forEach(p => (p.moves || []).forEach(m => { const v = r2(m.qty * m.cost); if (!v) return; if (m.type === 'in') { add({ date: m.date, ref: 'STK', src: p.id, part: 1, memo: 'Stock in · ' + p.name + (m.vendor ? ' · ' + m.vendor : ''), L: [{ a: '1400', dr: v }, { a: m.paidFrom === 'credit' ? '2000' : P(m.paidFrom), cr: v }] }); if (m.paidFrom === 'credit' && m.settled) add({ date: m.settled, ref: 'PAY', src: p.id, part: 1, memo: 'Supplier paid · ' + (m.vendor || ''), L: [{ a: '2000', dr: v }, { a: P(m.settledFrom), cr: v }] }); } else add({ date: m.date, ref: 'ISS', src: p.id, part: 1, memo: 'Parts issued · ' + p.name + ' → ' + vehName(m.veh), L: [{ a: '5010', dr: v }, { a: '1400', cr: v }] }); }));
  S.payruns.forEach(p => { if (p.void) return; const g = k => sumBy(p.lines, l => l[k]); const er = r2(g('erNapsa') + g('erNhima')), stat = r2(g('paye') + g('napsa') + g('nhima') + er); const L = [{ a: '5040', dr: g('gross') }]; if (er) L.push({ a: '5045', dr: er }); if (stat) L.push({ a: '2200', cr: stat }); if (g('adv')) L.push({ a: '1310', cr: g('adv') }); if (g('other')) L.push({ a: '4030', cr: g('other') }); L.push({ a: P(p.paidFrom), cr: g('net') }); add({ date: p.date, ref: 'PAY-' + p.month, src: p.id, pr: 1, memo: 'Payroll ' + monthName(p.month), L }); });
  S.loans.forEach(l => { if (l.into !== 'none' && +l.principal) add({ date: l.drawn || l.start, ref: 'LOAN', src: l.id, loan: 1, memo: 'Loan drawn · ' + l.lender, L: [{ a: l.into === 'asset' ? '1500' : '1010', dr: +l.principal }, { a: '2300', cr: +l.principal }] }); (l.pays || []).forEach(p => add({ date: p.date, ref: 'LOAN', src: l.id, loan: 1, memo: 'Instalment · ' + l.lender, L: [{ a: '2300', dr: +p.principal }, { a: '5150', dr: +p.interest }, { a: P(p.from), cr: r2(+p.principal + +p.interest) }].filter(x => x.dr || x.cr) })); });
  return E.sort((a, b) => (a.date || '').localeCompare(b.date || ''));
};
const _truckPL = truckPL;
truckPL = function (from, to) {
  return _truckPL(from, to).map(x => {
    const parts = sumBy(S.parts.flatMap(p => p.moves || []).filter(m => m.type === 'out' && m.veh === x.v.id && inP(m.date, from, to)), m => m.qty * m.cost);
    const trips = S.trips.filter(t => t.veh === x.v.id && !t.hired && t.status !== 'cancelled' && inP(t.date, from, to)).length;
    const wb = docsOf('waybill').filter(w => w.veh === x.v.id && !w.void && !w.trip && inP(w.date, from, to)).length;
    return { ...x, cost: r2(x.cost + parts), margin: r2(x.margin - parts), trips: trips + wb };
  }).sort((a, b) => b.margin - a.margin);
};

/* ======================= PDFs: trip sheet & payslip ======================= */
const _renderDoc = renderDoc;
renderDoc = function (d) {
  if (d.kind === 'tripsheet') {
    const x = d.x, s = S.settings, row = (k, v) => `<div><div class="k">${k}</div><div class="v">${v}</div></div>`;
    const body = `<div class="sh-body"><div class="sh-meta"><div class="glass sh-to"><div class="k">Client</div><div class="n">${esc(clientName(x.client))}</div><div class="a">${esc(x.cargo || '')}${x.weight ? '<br>' + esc(x.weight) : ''}${x.po ? '<br>PO ' + esc(x.po) : ''}</div></div><div class="glass sh-det">${row('Loading date', fDate(x.date))}${row('Delivered', x.end ? fDate(x.end) : '—')}${row('Truck', esc(x.hired ? 'Hired · ' + (x.hireReg || '') : (d.v ? d.v.reg + (d.v.make ? ' · ' + d.v.make : '') : '—')))}${row('Driver', esc(x.hired ? x.hireDriver || '' : drvName(x.drv) || '—'))}</div></div>
<div class="trip"><div class="glass"><div class="k">Loading point</div><div class="v hd">${esc(x.from)}</div></div><svg viewBox="0 0 40 20"><path d="M2 10h32m-7-6 7 6-7 6" fill="none" stroke="#4E9A27" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg><div class="glass"><div class="k">Delivery point</div><div class="v hd">${esc(x.to)}</div></div></div>
<div class="glass sh-det" style="margin-top:16px;grid-template-columns:repeat(4,1fr)">${row('Odometer out', x.odoStart ? (+x.odoStart).toLocaleString() : '—')}${row('Odometer in', x.odoEnd ? (+x.odoEnd).toLocaleString() : '—')}${row('Distance', tripKm(x) ? tripKm(x).toLocaleString() + ' km' : '—')}${row('POD', x.pod ? 'Received ' + fDate(x.pod.at) : 'Outstanding')}</div>
<table class="it"><thead><tr><th>#</th><th>Trip cost</th><th class="r">Paid from</th><th class="r">Amount</th></tr></thead><tbody>${d.E.map((e, i) => `<tr><td class="ix">${String(i + 1).padStart(2, '0')}</td><td class="d"><b>${esc(acc(e.cat)[1])}</b><span>${esc([fDate(e.date), e.vendor, e.desc, e.litres ? e.litres + ' L' : ''].filter(Boolean).join(' · '))}</span></td><td class="r">${esc(e.paidFrom === 'credit' ? 'Supplier credit' : (PAY[e.paidFrom] || PAY.cash)[1])}</td><td class="r"><b>${money(e.amount)}</b></td></tr>`).join('') || '<tr><td></td><td class="d">No costs recorded</td><td></td><td></td></tr>'}</tbody></table>
${d.AD.length ? `<table class="it" style="margin-top:12px"><thead><tr><th>#</th><th>Driver advance</th><th class="r">Date</th><th class="r">Amount</th></tr></thead><tbody>${d.AD.map((a, i) => `<tr><td class="ix">${String(i + 1).padStart(2, '0')}</td><td class="d"><b>${a.kind === 'returned' ? 'Change returned' : 'Advance given'}</b><span>${esc(drvName(a.drv))}${a.note ? ' · ' + esc(a.note) : ''}</span></td><td class="r">${fDate(a.date)}</td><td class="r"><b>${money(a.amount)}</b></td></tr>`).join('')}</tbody></table>` : ''}
<div class="sum"><div class="notes"><div class="k">Notes</div><div style="margin-top:4px">${esc(x.notes || '—')}</div></div><div class="tot"><div class="l"><span>Freight</span><b>${money(d.fk)}</b></div><div class="l"><span>Trip costs (excl. VAT)</span><b>− ${money(d.co)}</b></div><div class="grand"><span class="k">Trip profit</span><span class="v">${money(d.fk - d.co)}</span></div></div></div>
<div class="sign"><div>Driver (name &amp; signature)</div><div>Dispatcher / operations</div><div>Accounts — checked</div></div><div class="pad-b"></div></div>`;
    return `<div class="sheet" id="sheet">${head(d, 'Trip Sheet')}${body}${foot()}</div>`;
  }
  if (d.kind === 'payslip') {
    const l = d.l, e = d.e, row = (k, v) => `<div><div class="k">${k}</div><div class="v">${v}</div></div>`;
    const ln = (n, v) => v ? `<tr><td class="d"><b>${n}</b></td><td class="r">${money(v)}</td></tr>` : '';
    const body = `<div class="sh-body"><div class="sh-meta"><div class="glass sh-to"><div class="k">Employee</div><div class="n">${esc(l.name)}</div><div class="a">${esc(l.role)}${e.napsaNo ? '<br>NAPSA ' + esc(e.napsaNo) : ''}${e.payTo ? '<br>Paid to ' + esc(e.payTo) : ''}</div></div><div class="glass sh-det">${row('Pay period', monthName(d.p.month))}${row('Pay date', fDate(d.p.date))}${row('Paid by', esc((PAY[d.p.paidFrom] || PAY.bank)[1]))}${row('Employer TPIN', esc(S.settings.tpin))}</div></div>
<div class="grid2" style="display:grid;grid-template-columns:1fr 1fr;gap:18px;margin-top:20px"><table class="it"><thead><tr><th>Earnings</th><th class="r">K</th></tr></thead><tbody>${ln('Basic pay', l.basic)}${ln('Allowances', l.allow)}${ln('Overtime', l.ot)}<tr><td class="d"><b>Gross pay</b></td><td class="r"><b>${money(l.gross)}</b></td></tr></tbody></table>
<table class="it"><thead><tr><th>Deductions</th><th class="r">K</th></tr></thead><tbody>${ln('PAYE', l.paye)}${ln('NAPSA', l.napsa)}${ln('NHIMA', l.nhima)}${ln('Advance recovered', l.adv)}${ln('Other', l.other)}<tr><td class="d"><b>Total deductions</b></td><td class="r"><b>${money(l.gross - l.net)}</b></td></tr></tbody></table></div>
<div class="rc-amt" style="margin-top:22px"><div class="k">Net pay</div><div class="big">${money(l.net)}</div><div class="wd">${esc(amountWords(l.net))}</div></div>
<p style="font-size:11px;color:#4A5057;margin-top:14px">Employer contributions this month: NAPSA ${money(l.erNapsa)} · NHIMA ${money(l.erNhima)}.</p>
<div class="sign"><div>For ${esc(S.settings.short)}</div><div>Employee signature</div></div><div class="pad-b"></div></div>`;
    return `<div class="sheet" id="sheet">${head(d, 'Pay Slip')}${body}${foot()}</div>`;
  }
  return _renderDoc(d);
};

/* ======================= hooks into existing screens ======================= */
const _saveDoc = saveDoc;
saveDoc = async function () {
  const id = A.ed?.id; await _saveDoc(); const d = id && byId('docs', id);
  if (d && d.no && A.tripInv && A.tripInv.doc === id) { for (const tid of A.tripInv.trips) { const t = byId('trips', tid); if (t) await put('trips', { ...t, inv: id, status: 'delivered', end: t.end || today() }); } logIt('Invoiced trips', d.no); A.tripInv = null; }
};
const _render = render;
render = function () { _render(); if (A.tview && $('#tvw') && $('#drawer').classList.contains('on')) drawTrip(); };
const _editVehicle = editVehicle;
editVehicle = function (v) {
  _editVehicle(v); const g = $('#vf .fg'); if (!g) return; v = A.vDraft;
  g.insertAdjacentHTML('beforeend', `<label class="f">Target km per litre<input class="inp" type="number" step="0.01" name="kmpl" value="${esc(v.kmpl || '')}" placeholder="e.g. 2.4"></label><label class="f w2">Live tracking link (GPS portal)<input class="inp" name="track" value="${esc(v.track || '')}" placeholder="https://…"></label>`);
  if (v.reg) { const svc = S.services.filter(s => s.veh === v.id && !s.void).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5); const T = S.trips.filter(t => t.veh === v.id).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5);
    $('#vf').insertAdjacentHTML('beforeend', `<div class="chips" style="margin-top:16px"><button class="btn sm" data-a="vsvc" data-id="${esc(v.id)}">${ico('plus')}Log service</button><button class="btn sm" data-a="vpaper" data-id="${esc(v.id)}">${ico('doc')}Add document</button>${safeUrl(v.track) ? `<a class="btn sm" target="_blank" rel="noopener noreferrer" href="${esc(safeUrl(v.track))}">${ico('pin')}Live tracking</a>` : ''}</div>${svc.length ? `<h3 style="margin:18px 0 6px;font-size:16px">Recent maintenance</h3>${svc.map(s => `<div class="list-row small" style="cursor:pointer" data-a="svc" data-id="${esc(s.id)}"><span class="mut nw" style="width:100px">${fDate(s.date)}</span><span style="flex:1">${esc(s.kind)} · ${esc(s.desc || '')}</span><b class="num">${money(s.cost)}</b></div>`).join('')}` : ''}${T.length ? `<h3 style="margin:18px 0 6px;font-size:16px">Recent trips</h3>${T.map(t => `<div class="list-row small" style="cursor:pointer" data-a="trip" data-id="${esc(t.id)}"><span class="mut nw" style="width:100px">${fDate(t.date)}</span><span style="flex:1">${esc(t.no)} · ${esc(t.from)} → ${esc(t.to)}</span>${pill(tripState(t))}</div>`).join('')}` : ''}`); }
};

/* ======================= actions ======================= */
const reopen = () => { if (A.tview && byId('trips', A.tview)) viewTrip(A.tview); else closeDrawer(); };
Object.assign(XACT, {
  tfilt: b => { A.tripFilt = b.dataset.k; render(); }, pfilt: b => { A.papFilt = b.dataset.k; render(); }, reptab: b => { A.repTab = b.dataset.k; render(); },
  ftabgo: b => { A.tab = 'fleet'; A.fleetTab = b.dataset.k; location.hash = 'fleet'; closeDrawer(); render(); },
  trip: b => viewTrip(b.dataset.id), savetrip: () => saveTrip(), tedit: () => editTrip(byId('trips', A.tview)),
  tstat: async b => { const x = byId('trips', A.tview); const st = b.dataset.k; await put('trips', { ...x, status: st, end: st === 'delivered' ? (x.end || today()) : x.end }); logIt('Trip ' + TRIP_ST[st][0].toLowerCase(), x.no); toast(x.no + ' · ' + TRIP_ST[st][0]); },
  tcancel: async () => { const x = byId('trips', A.tview); if (!await confirmBox(`Cancel ${x.no}? It stays on record but leaves the reports.`, 'Cancel trip', 1)) return; await put('trips', { ...x, status: 'cancelled' }); logIt('Cancelled trip', x.no); },
  tdel: async () => { const x = byId('trips', A.tview); if (!await confirmBox(`Delete ${x.no} for good? Its costs stay in Expenses.`, 'Delete', 1)) return; await del('trips', x.id); logIt('Deleted trip', x.no); A.tview = null; closeDrawer(); },
  texp: b => { const x = byId('trips', A.tview); editExpense({ id: uid(), date: today(), cat: b.dataset.k, paidFrom: x.drv && advBal(x.drv) > 0 ? 'advance' : 'cash', amount: '', vat: '', trip: x.id, veh: x.veh || '', drv: x.drv || '', desc: `${x.no} ${x.from} → ${x.to}`, ref: '' }); },
  tadv: () => { const x = byId('trips', A.tview); editAdvance({ id: uid(), date: today(), drv: x.drv, trip: x.id, kind: 'given', paidFrom: 'cash' }); },
  tsheet: () => docPDF(tripSheet(byId('trips', A.tview))),
  tdn: async () => { const x = byId('trips', A.tview); const c = byId('clients', x.client) || {}; const d = { id: uid(), kind: 'waybill', no: nextNo('waybill', x.date), date: x.date, client: x.client, cs: { name: c.name, contact: c.contact, address: c.address, phone: c.phone, email: c.email, tpin: c.tpin }, from: x.from, to: x.to, veh: x.hired ? '' : x.veh, drv: x.hired ? '' : x.drv, vehText: x.hired ? x.hireReg : '', drvText: x.hired ? x.hireDriver : '', po: x.po, km: tripKm(x) || '', status: { booked: 'scheduled', loading: 'scheduled', transit: 'transit' }[x.status] || 'delivered', charge: tripFreight(x), currency: x.currency, cargo: [{ desc: x.cargo || 'Cargo', qty: x.basis === 'tonne' ? x.qty : '', unit: x.basis === 'tonne' ? 't' : '', weight: x.weight || '', seal: '' }], notes: x.notes || '', trip: x.id, converted: !!x.inv };
    if (!await put('docs', d)) return; await put('trips', { ...x, dn: d.id }); logIt('Delivery note for trip', x.no); toast(d.no + ' made'); },
  invtrip: b => { const x = byId('trips', b.dataset.id); invoiceTrips(x.client, [x.id]); },
  invtrips: () => pickTripsToInvoice(), mkinvtrips: () => { const ids = $$('[data-pick]').filter(i => i.checked).map(i => i.dataset.pick); if (!ids.length) return toast('Tick at least one trip'); const T = ids.map(i => byId('trips', i)); if (new Set(T.map(t => t.currency || 'ZMW')).size > 1) return toast('Pick trips in one currency per invoice'); invoiceTrips(A.pickClient, ids); },
  tripcsv: () => { const [f, t] = period(); saveFile(`platinum-express-trips-${today()}.csv`, csv([['Trip', 'Date', 'Delivered', 'Client', 'From', 'To', 'Cargo', 'Weight', 'Truck', 'Driver', 'Hired from', 'Basis', 'Qty', 'Rate', 'Currency', 'Freight', 'Freight ZMW', 'Trip costs', 'Profit', 'Km', 'Status', 'POD', 'Invoice'], ...S.trips.filter(x => inP(x.date, f, t)).sort((a, b) => a.date.localeCompare(b.date)).map(x => [x.no, x.date, x.end, clientName(x.client), x.from, x.to, x.cargo, x.weight, truckLabel(x), x.hired ? x.hireDriver : drvName(x.drv), x.hireVendor, x.basis, x.qty, x.rate, x.currency, tripFreight(x), tripFreightK(x), tripCost(x), r2(tripFreightK(x) - tripCost(x)), tripKm(x), tripState(x).t, x.pod ? 'yes' : '', tripInv(x)?.no || ''])])); },
  file: b => openFile(b.dataset.id),
  adv: b => editAdvance(byId('advances', b.dataset.id)),
  dadv: b => editAdvance({ id: uid(), date: today(), drv: b.dataset.id, kind: 'given', paidFrom: 'cash' }),
  saveadv: async () => { const f = form($('#af')); if (!f.drv) return $('#edMsg').textContent = 'Choose the driver.'; if (!(+f.amount > 0)) return $('#edMsg').textContent = 'Enter the amount.'; const a = { ...A.aDraft, ...f, amount: r2(f.amount) }; await put('advances', a); logIt(a.kind === 'returned' ? 'Advance returned' : 'Gave advance', drvName(a.drv) + ' ' + money(a.amount)); toast('Saved'); if (a.trip) viewTrip(a.trip); else closeDrawer(); },
  advdel: async b => { if (!await confirmBox('Delete this advance?', 'Delete', 1)) return; const a = byId('advances', b.dataset.id); await del('advances', a.id); if (a.trip) viewTrip(a.trip); else closeDrawer(); },
  fuelfill: () => editExpense({ id: uid(), date: today(), cat: '5000', paidFrom: 'cash', amount: '', vat: '' }),
  svc: b => editService(byId('services', b.dataset.id)), vsvc: b => editService({ id: uid(), date: today(), kind: 'Service', paidFrom: 'bank', veh: b.dataset.id, odo: byId('vehicles', b.dataset.id)?.odo || '' }),
  savesvc: async () => { const f = form($('#sf')); if (!f.veh) return $('#edMsg').textContent = 'Choose the truck.'; if (!(+f.cost > 0)) return $('#edMsg').textContent = 'Enter the cost.'; if (+f.vat > +f.cost) return $('#edMsg').textContent = 'VAT cannot be more than the cost.';
    const s = { ...A.sDraft, ...f, cost: r2(f.cost), vat: r2(f.vat), odo: +f.odo || '', nextKm: +f.nextKm || '', down: +f.down || '' }; const old = byId('expenses', s.exp);
    const e = { ...(old || { id: uid() }), date: s.date, cat: s.kind === 'Tyres' ? '5020' : '5010', vendor: s.workshop, desc: s.kind + (s.desc ? ' · ' + s.desc : ''), amount: s.cost, vat: s.vat, paidFrom: f.paidFrom, veh: s.veh, odo: s.odo, ref: s.ref, svc: s.id };
    delete s.paidFrom; s.exp = e.id; await put('expenses', e); await put('services', s);
    const v = byId('vehicles', s.veh); if (v) { const nv = { ...v }; if (+s.odo > (+v.odo || 0)) nv.odo = +s.odo; if (+s.nextKm) nv.nextService = +s.nextKm; await put('vehicles', nv); }
    logIt('Logged ' + s.kind.toLowerCase(), vehName(s.veh) + ' ' + money(s.cost)); toast('Maintenance saved'); closeDrawer(); },
  svcdel: async b => { if (!await confirmBox('Delete this job and its expense?', 'Delete', 1)) return; const s = byId('services', b.dataset.id); if (s.exp) await del('expenses', s.exp); await del('services', s.id); closeDrawer(); },
  tyre: b => editTyre(byId('tyres', b.dataset.id)),
  savetyre: async () => { const f = form($('#tyf')); if (!f.serial) return $('#edMsg').textContent = 'Enter the serial number.'; const o = A.tyDraft, ty = { ...o, ...f, cost: r2(f.cost), life: +f.life || '', fitOdo: +f.fitOdo || '' }; const post = ty.postExp; delete ty.postExp; delete ty.remOdo; ty.hist = ty.hist || []; const d = today();
    if (f.status === 'fitted' && !f.veh) return $('#edMsg').textContent = 'Choose the truck it is fitted to.';
    const moved = o.status === 'fitted' && (f.status !== 'fitted' || f.veh !== o.veh || f.pos !== o.pos);
    if (moved) { const rem = +f.remOdo || +byId('vehicles', o.veh)?.odo || 0; ty.kmPrev = r2((+o.kmPrev || 0) + Math.max(0, rem - (+o.fitOdo || 0))); ty.hist.push({ date: d, t: `Removed from ${vehName(o.veh)} ${o.pos || ''} at ${rem.toLocaleString()} km` }); if (f.status === 'fitted') ty.fitOdo = +byId('vehicles', f.veh)?.odo || +f.fitOdo || 0; }
    if (f.status === 'fitted' && (o.status !== 'fitted' || moved)) ty.hist.push({ date: d, t: `Fitted to ${vehName(f.veh)} ${f.pos || ''} at ${(+ty.fitOdo || 0).toLocaleString()} km` });
    if (f.status !== o.status && f.status !== 'fitted') ty.hist.push({ date: d, t: TYRE_ST[f.status][0] });
    if (!o.createdAt) ty.hist.unshift({ date: ty.bought || d, t: 'Bought' + (ty.vendor ? ' from ' + ty.vendor : '') + (ty.cost ? ' · ' + money(ty.cost) : '') });
    if (f.status !== 'fitted') { ty.veh = ''; ty.pos = ''; }
    if (S.tyres.some(t => t.id !== ty.id && same(t.serial, ty.serial))) return $('#edMsg').textContent = 'A tyre with that serial is already registered.';
    await put('tyres', ty); if (post && +ty.cost) await put('expenses', { id: uid(), date: ty.bought || d, cat: '5020', vendor: ty.vendor, desc: `Tyre ${ty.brand || ''} ${ty.size || ''} s/n ${ty.serial}`, amount: r2(ty.cost * 1.16), vat: r2(ty.cost * .16), paidFrom: 'bank', veh: f.status === 'fitted' ? ty.veh : '' });
    logIt('Saved tyre', ty.serial); toast('Tyre saved'); closeDrawer(); },
  tydel: async b => { if (!await confirmBox('Delete this tyre record?', 'Delete', 1)) return; await del('tyres', b.dataset.id); closeDrawer(); },
  paper: b => { const k = b.dataset.k, id = b.dataset.id; if (k === 'veh') return editVehicle(byId('vehicles', id)); if (k === 'drv') return editDriver(byId('drivers', id)); editPaper(byId('papers', id)); },
  vpaper: b => editPaper({ id: uid(), owner: 'vehicle', ref: b.dataset.id }), dpaper: b => editPaper({ id: uid(), owner: 'driver', ref: b.dataset.id }),
  savepaper: async () => { const f = form($('#pf')); if (!f.name) return $('#edMsg').textContent = 'Enter the document name.'; if (f.owner !== 'company' && !f.ref) return $('#edMsg').textContent = 'Choose which vehicle or person.'; const p = { ...A.pDraft, ...f, cost: r2(f.cost) }; if (p.owner === 'company') p.ref = ''; const post = p.postExp; delete p.postExp; await put('papers', p);
    if (post && +p.cost) await put('expenses', { id: uid(), date: p.issued || today(), cat: '5070', vendor: '', desc: p.name + (p.number ? ' ' + p.number : ''), amount: p.cost, vat: 0, paidFrom: 'bank', veh: p.owner === 'vehicle' ? p.ref : '' });
    logIt('Saved document', p.name); toast('Document saved'); closeDrawer(); },
  pdel: async b => { if (!await confirmBox('Delete this document record?', 'Delete', 1)) return; await del('papers', b.dataset.id); closeDrawer(); },
  supplier: b => viewSupplier(b.dataset.k), supedit: () => { const s = S.suppliers.find(x => same(x.name, A.supView)); editSupplier(s || { id: uid(), name: A.supView, kind: 'Other' }); },
  savesup: async () => { const f = form($('#supf')); if (!f.name) return $('#edMsg').textContent = 'Enter the name.'; const s = { ...A.supDraft, ...f }; await put('suppliers', s); logIt('Saved supplier', s.name); toast(s.name + ' saved'); viewSupplier(s.name); },
  paybill: b => payBill(b.dataset.k, b.dataset.id, b.dataset.m),
  dopaybill: async b => { const f = form($('#pbf')); if (b.dataset.k === 'exp') { const x = byId('expenses', b.dataset.id); await put('expenses', { ...x, settled: f.date, settledFrom: f.from }); logIt('Paid supplier bill', x.vendor); } else { const p = byId('parts', b.dataset.id); await put('parts', { ...p, moves: p.moves.map(m => m.id === b.dataset.m ? { ...m, settled: f.date, settledFrom: f.from } : m) }); logIt('Paid parts supplier', p.name); } toast('Marked paid'); A.supView ? viewSupplier(A.supView) : closeDrawer(); },
  part: b => editPart(byId('parts', b.dataset.id)),
  savepart: async () => { const f = form($('#ptf')); if (!f.name) return $('#edMsg').textContent = 'Enter the part name.'; const p = { ...A.ptDraft, ...f, reorder: +f.reorder || '' }; const isNew = !p.createdAt; await put('parts', p); toast(p.name + ' saved'); if (isNew) editPart(byId('parts', p.id)); else closeDrawer(); },
  pmove: async b => { const k = b.dataset.k; const f = form($(k === 'in' ? '#pin' : '#pout')); const p = byId('parts', A.ptDraft.id); const s = partStock(p); const qty = +f.qty;
    if (!(qty > 0)) return toast('Enter the quantity'); if (k === 'out' && qty > s.qty) return toast(`Only ${s.qty} in stock`); if (k === 'out' && !f.veh) return toast('Choose the truck'); if (k === 'in' && !(+f.cost > 0)) return toast('Enter the unit cost');
    const m = k === 'in' ? { id: uid(), type: 'in', date: f.date, qty, cost: r2(f.cost), vendor: f.vendor, paidFrom: f.paidFrom } : { id: uid(), type: 'out', date: f.date, qty, cost: s.avg, veh: f.veh, note: f.note };
    await put('parts', { ...p, lastCost: k === 'in' ? m.cost : p.lastCost, moves: [...(p.moves || []), m] }); logIt(k === 'in' ? 'Stock in' : 'Issued part', p.name + ' × ' + qty); toast(k === 'in' ? 'Added to stock' : 'Issued to ' + vehName(f.veh)); editPart(byId('parts', p.id)); },
  ptdel: async b => { if (!await confirmBox('Delete this part and all its movements? The books lose those postings.', 'Delete', 1)) return; await del('parts', b.dataset.id); closeDrawer(); },
  payrun: b => editPayrun(byId('payruns', b.dataset.id)),
  savepr: async () => { const f = form($('#prf')); const lines = readPr(); if (lines.some(l => l.net < 0)) return $('#edMsg').textContent = 'Someone\'s net pay is below zero — lower the advance recovery.';
    const dup = S.payruns.find(p => p.month === f.month && !p.void && p.id !== A.prDraft.id); if (dup && !await confirmBox(`There is already a payroll for ${monthName(f.month)}. Post another one?`, 'Post anyway')) return;
    const p = { ...A.prDraft, ...f, lines }; await put('payruns', p); logIt('Posted payroll', monthName(p.month) + ' ' + money(sumBy(lines, l => l.net))); toast('Payroll posted'); editPayrun(byId('payruns', p.id)); },
  prvoid: async b => { const p = byId('payruns', b.dataset.id); if (p.void) { if (await confirmBox('Delete this payroll for good?', 'Delete', 1)) { await del('payruns', p.id); closeDrawer(); } return; } if (!await confirmBox(`Void the ${monthName(p.month)} payroll? It stops counting in the books.`, 'Void', 1)) return; await put('payruns', { ...p, void: true }); closeDrawer(); },
  payslips: async () => { const p = byId('payruns', A.prDraft.id); for (const l of p.lines) await docPDF(payslipDoc(p, l)); },
  savepayset: async () => { const f = form($('#prset')); try { String(f.payeBands).split(',').forEach(x => { const [a, b] = x.split(':'); if (!(a.trim() === '*' || +a > 0) || isNaN(+b)) throw 0; }); } catch { return toast('PAYE bands look wrong — use e.g. 5100:0,7100:20,9200:30,*:37'); } await saveSettings({ payeBands: f.payeBands.replace(/\s/g, ''), napsaRate: +f.napsaRate, napsaCeil: +f.napsaCeil, nhimaRate: +f.nhimaRate }); toast('Payroll rates saved'); },
  remit: async () => { const owe = natural('2200', balances()['2200']); if (!(owe > 0)) return toast('Nothing owed to ZRA / NAPSA / NHIMA'); if (!can('journal')) return toast('Only Accounts or Admin can post this'); if (!await confirmBox(`Record paying ${money(owe)} PAYE / NAPSA / NHIMA from the bank today?`, 'Record payment')) return; let m = 0; S.journals.forEach(x => m = Math.max(m, parseInt((x.no || '').split('-').pop()) || 0)); await put('journals', { id: uid(), no: 'JNL-' + String(m + 1).padStart(4, '0'), date: today(), memo: 'PAYE, NAPSA & NHIMA paid', lines: [{ a: '2200', dr: owe, cr: 0 }, { a: '1010', dr: 0, cr: owe }] }); logIt('Paid statutory deductions', money(owe)); toast('Recorded'); },
  loan: b => viewLoan(b.dataset.id), ledit: () => editLoan(byId('loans', A.lview)), lpay: () => loanPay(byId('loans', A.lview)),
  saveloan: async () => { const f = form($('#lf')); if (!f.lender) return $('#edMsg').textContent = 'Enter the lender.'; if (!(+f.principal > 0) || !(+f.months > 0)) return $('#edMsg').textContent = 'Enter the amount and number of months.'; if (!f.start) return $('#edMsg').textContent = 'Enter the first instalment date.'; const l = { ...A.lDraft, ...f, principal: r2(f.principal), rate: +f.rate || 0, months: +f.months, emiOverride: +f.emiOverride || '' }; await put('loans', l); logIt('Saved loan', l.lender); toast('Loan saved'); viewLoan(l.id); },
  savelpay: async () => { const f = form($('#lpf')); const l = byId('loans', A.lview); if (!(+f.principal + +f.interest > 0)) return toast('Enter the amounts'); await put('loans', { ...l, pays: [...(l.pays || []), { date: f.date, from: f.from, interest: r2(f.interest), principal: r2(f.principal) }] }); logIt('Loan instalment', l.lender + ' ' + money(+f.principal + +f.interest)); toast('Instalment recorded'); viewLoan(l.id); },
  lundo: async () => { const l = byId('loans', A.lview); if (!await confirmBox('Remove the last recorded instalment?', 'Remove', 1)) return; await put('loans', { ...l, pays: l.pays.slice(0, -1) }); viewLoan(l.id); },
  ldel: async b => { if (!await confirmBox('Delete this loan and its payments from the books?', 'Delete', 1)) return; await del('loans', b.dataset.id); closeDrawer(); },
  xrepcsv: () => { const [f, t] = period(); const D = repData(A.repTab, f, t); saveFile(`platinum-express-report-${A.repTab}-${today()}.csv`, csv([D.H, ...D.R])); }
});
document.addEventListener('change', async e => {
  const t = e.target;
  if (t.id === 'trHired') { $('#trOwn').classList.toggle('hide', t.checked); $('#trHire').classList.toggle('hide', !t.checked); }
  if (t.id === 'trBasis') $('#trQtyW').classList.toggle('hide', t.value === 'trip');
  if (t.id === 'pOwner') { $('#pRefW').classList.toggle('hide', t.value === 'company'); const s = $('#pRefW select'); s.innerHTML = t.value === 'driver' ? empOpts('') : vehOpts(''); }
  if (t.id === 'pickCl') { A.pickClient = t.value; pickTripsToInvoice(t.value); }
  if (t.dataset.up && t.files[0]) {
    const file = t.files[0]; t.value = '';
    if (t.dataset.up === 'pod') await podUpload(t.dataset.id, file);
    if (t.dataset.up === 'paper') { $('#pFileMsg').textContent = 'Uploading…'; const id = await uploadFile(file, { what: 'Document ' + (form($('#pf')).name || '') }); if (id) { A.pDraft.file = id; $('#pFileMsg').textContent = '✓ ' + file.name + ' attached — save to keep it'; } else $('#pFileMsg').textContent = ''; }
  }
});
document.addEventListener('input', e => { if (e.target.closest('#prl')) prCalc(); if (e.target.closest('#lf')) lEmi(); });

/* ======================= sample data ======================= */
async function xSample(D, sm) {
  const S1 = [{ id: 's-sp1', name: 'Kalulushi Haulage Ltd', kind: 'Transporter (hired trucks)', phone: '+260966333444' }, { id: 's-sp2', name: 'Afri-Truck Services', kind: 'Workshop / mechanic', phone: '+260977555666' }, { id: 's-sp3', name: 'Puma Energy', kind: 'Fuel station' }];
  for (const x of S1) await put('suppliers', { ...x, ...sm });
  for (const [id, sal, role] of [['s-d1', 6500, 'Driver'], ['s-d2', 6000, 'Driver']]) { const d = byId('drivers', id); if (d) await put('drivers', { ...d, salary: sal, role, status: 'Active' }); }
  await put('drivers', { id: 's-d3', name: 'Mary Tembo', role: 'Office', phone: '+260955777888', salary: 8500, status: 'Active', ...sm });
  for (const [id, odo] of [['s-x1', 183100], ['s-x11', 184150], ['s-x4', 299700], ['s-x8', 219880]]) { const x = byId('expenses', id); if (x) await put('expenses', { ...x, odo }); }
  for (const [id, k] of [['s-v1', 2.6], ['s-v2', 2.3], ['s-v3', 2.1]]) { const v = byId('vehicles', id); if (v) await put('vehicles', { ...v, kmpl: k }); }
  const T = [
    { id: 's-t1', no: 'TRP-' + D(-40).slice(0, 4) + '-0001', date: D(-42), end: D(-40), client: 's-c2', from: 'Lafarge, Chilanga', to: 'Kitwe', cargo: 'Cement, 680 bags', weight: '34 t', basis: 'trip', rate: 18500, currency: 'ZMW', veh: 's-v2', drv: 's-d1', odoStart: 299800, odoEnd: 300520, status: 'delivered', inv: 's-i2', pod: null },
    { id: 's-t2', no: 'TRP-' + D(-6).slice(0, 4) + '-0002', date: D(-6), end: D(-4), client: 's-c4', from: 'Ndola', to: 'Lusaka', cargo: 'Diesel', weight: '36,000 L', basis: 'litre', qty: 36000, rate: 0.85, currency: 'ZMW', veh: 's-v3', drv: 's-d2', odoStart: 220400, odoEnd: 221000, status: 'delivered' },
    { id: 's-t3', no: 'TRP-' + D(-1).slice(0, 4) + '-0003', date: D(-1), client: 's-c2', from: 'Lafarge, Chilanga', to: 'Solwezi', cargo: 'Cement, 600 bags', weight: '30 t', basis: 'tonne', qty: 30, rate: 950, currency: 'ZMW', hired: true, hireVendor: 'Kalulushi Haulage Ltd', hireReg: 'BCD 8812', hireDriver: 'Moses Lungu', hireCost: 21000, status: 'transit' },
    { id: 's-t4', no: 'TRP-' + D(2).slice(0, 4) + '-0004', date: D(2), client: 's-c3', from: 'Lusaka depot', to: 'Mazabuka', cargo: 'Compound D fertiliser', weight: '30 t', basis: 'trip', rate: 9200, currency: 'ZMW', veh: 's-v1', drv: 's-d2', status: 'booked' }];
  for (const x of T) await put('trips', { ...x, ...sm });
  await put('expenses', { id: 's-x20', date: D(-1), cat: '5130', vendor: 'Kalulushi Haulage Ltd', desc: 'Hired truck BCD 8812 · Chilanga → Solwezi', amount: 21000, vat: 0, paidFrom: 'credit', trip: 's-t3', hire: true, ...sm });
  await put('expenses', { id: 's-x21', date: D(-6), cat: '5000', vendor: 'Puma Energy', desc: 'Diesel Ndola', amount: 5600, vat: r2(5600 * 16 / 116), paidFrom: 'advance', litres: 240, odo: 220400, veh: 's-v3', drv: 's-d2', trip: 's-t2', ...sm });
  await put('expenses', { id: 's-x22', date: D(-5), cat: '5050', vendor: 'RDA toll gates', desc: 'Tolls Ndola–Lusaka', amount: 640, vat: 0, paidFrom: 'advance', veh: 's-v3', drv: 's-d2', trip: 's-t2', ...sm });
  await put('advances', { id: 's-a1', date: D(-6), drv: 's-d2', trip: 's-t2', kind: 'given', amount: 7000, paidFrom: 'cash', note: 'Fuel and tolls', ...sm });
  await put('services', { id: 's-s1', veh: 's-v2', date: D(-60), kind: 'Repair', workshop: 'Afri-Truck Services', desc: 'Brake overhaul', cost: 7400, odo: 298000, nextKm: 310000, exp: 's-x2', ...sm });
  await put('tyres', { id: 's-ty1', serial: 'BS22-77810', brand: 'Bridgestone', size: '315/80R22.5', cost: 10000, bought: D(-22), status: 'fitted', veh: 's-v1', pos: 'Steer left', fitOdo: 171000, kmPrev: 0, life: 100000, hist: [{ date: D(-22), t: 'Bought from Tyre World' }], ...sm });
  await put('papers', { id: 's-p1', owner: 'company', name: 'ZRA tax clearance certificate', number: 'TCC-2026-55120', issued: D(-340), expires: D(25), ...sm });
  await put('papers', { id: 's-p2', owner: 'company', name: 'RTSA road service licence', number: 'RSL-88123', expires: D(210), ...sm });
  await put('loans', { id: 's-l1', lender: 'Stanbic Bank', kind: 'Asset finance', veh: 's-v2', principal: 900000, rate: 24, months: 48, drawn: D(-90), start: D(-60), into: 'none', pays: [{ date: D(-60), from: 'bank', interest: 18000, principal: 11341.65 }, { date: D(-30), from: 'bank', interest: 17773.17, principal: 11568.48 }], ...sm });
  await put('parts', { id: 's-pt1', name: 'Oil filter — Howo', sku: 'VG1540070007', cat: 'Filters', unit: 'each', reorder: 4, moves: [{ id: 's-m1', type: 'in', date: D(-30), qty: 10, cost: 220, vendor: 'Afri-Truck Services', paidFrom: 'bank' }, { id: 's-m2', type: 'out', date: D(-10), qty: 7, cost: 220, veh: 's-v1', note: 'Service' }], ...sm });
}
