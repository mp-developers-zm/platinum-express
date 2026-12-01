/* Platinum Books — actions, sample data, boot */
'use strict';
function newOf(kind, client) {
  if (XNEW[kind]) return XNEW[kind](client);
  if (kind === 'client') return editClient();
  if (kind === 'expense') return editExpense();
  if (kind === 'vehicle') return editVehicle();
  if (kind === 'driver') return editDriver();
  if (kind === 'journal') return editJournal();
  const d = blankDoc(kind, client);
  if (kind === 'receipt') Object.assign(d, { method: 'bank', amount: '', alloc: [] });
  if (kind === 'waybill') Object.assign(d, { status: 'scheduled', cargo: [] });
  editDoc(d);
}
const ACT = {
  signout: async () => { if (await confirmBox('Sign out of Platinum Express Books?', 'Sign out')) { closeDrawer(); await S.sb.auth.signOut(); } },
  go: b => { A.tab = b.dataset.k; A.q = ''; A.filt = 'all'; if (b.dataset.sub) A.fleetTab = b.dataset.sub; location.hash = A.tab; $('#side').classList.remove('on'); render(); window.scrollTo(0, 0); },
  menu: () => $('#side').classList.toggle('on'),
  period: b => { A.period = b.dataset.k; render(); },
  filt: b => { A.filt = b.dataset.k; render(); },
  ftab: b => { A.fleetTab = b.dataset.k; render(); },
  btab: b => { A.booksTab = b.dataset.k; render(); },
  ledger: b => { A.ledger = b.dataset.k; if (!b.dataset.stay) A.booksTab = 'gl'; render(); },
  new: b => newOf(b.dataset.k),
  newfor: b => { const k = b.dataset.k, id = b.dataset.id; closeDrawer(); setTimeout(() => newOf(k, id), 60); },
  close: () => closeDrawer(),
  open: b => viewDoc(b.dataset.id),
  edit: b => editDoc(byId('docs', b.dataset.id)),
  pdf: b => docPDF(byId('docs', b.dataset.id)),
  copymsg: async b => { try { await navigator.clipboard.writeText(b.dataset.k); toast('Message copied'); } catch { toast('Copy not allowed here'); } },
  dup: b => { const s = byId('docs', b.dataset.id); const d = clean(s); Object.assign(d, { id: uid(), no: '', date: today(), void: false, converted: false, sent: false, status: d.kind === 'waybill' ? 'scheduled' : '', src: '', createdAt: '', by: '' }); if (d.due) d.due = addDays(today(), daysBetween(s.date, s.due)); editDoc(d); },
  void: async b => { const d = byId('docs', b.dataset.id); if (!await confirmBox(`Void ${d.no}? It stays on record but no longer counts in the books.`, 'Void it', 1)) return; await put('docs', { ...d, void: true }); logIt('Voided', d.no); toast(d.no + ' voided'); },
  delete: async b => { const d = byId('docs', b.dataset.id); if (!await confirmBox(`Delete ${d.no} for good? This cannot be undone.`, 'Delete', 1)) return; await del('docs', d.id); logIt('Deleted', d.no); closeDrawer(); },
  pay: b => { const inv = byId('docs', b.dataset.id); const d = blankDoc('receipt', inv.client); Object.assign(d, { method: 'bank', amount: invState(inv).bal, currency: inv.currency, fx: inv.fx, alloc: [{ inv: inv.id, amt: invState(inv).bal }], memo: '' }); editDoc(d); },
  stamp: async b => { const d = byId('docs', b.dataset.id); const on = d.stamp !== 'paid'; await put('docs', { ...d, stamp: on ? 'paid' : 'auto', paidOn: on ? (d.paidOn || today()) : d.paidOn }); logIt(on ? 'Stamped PAID' : 'Removed PAID stamp', d.no); toast(on ? d.no + ' stamped PAID' : 'Stamp removed'); },
  convert: b => convertDoc(byId('docs', b.dataset.id)),
  mkcredit: b => { const inv = byId('docs', b.dataset.id); const d = blankDoc('credit', inv.client); Object.assign(d, { inv: inv.id, items: clean(inv.items), currency: inv.currency, fx: inv.fx, vatRate: inv.vatRate, src: inv.id, notes: 'Credit against ' + inv.no }); editDoc(d); },
  qstat: async b => { const d = byId('docs', A.view); await put('docs', { ...d, status: b.dataset.k }); logIt('Quote ' + b.dataset.k, d.no); },
  addline: () => { syncLines(); A.ed.items.push({ desc: '', qty: 1, unit: 'trip', rate: '', acc: '4000', veh: '', vat: true }); drawLines(); edTotals(); schedulePreview(); $$('#lines [data-f=desc]').pop()?.focus(); },
  preset: b => { syncLines(); const p = b.dataset.k; const m = { 'Haulage: Lusaka → Ndola': ['trip', '4000'], 'Truck hire per day': ['day', '4010'], 'Tipper hire per load': ['load', '4020'], 'Excavator hire per hour': ['hour', '4020'], 'Fuel tanker transport per litre': ['litre', '4040'] }[p]; const empty = A.ed.items.find(i => !i.desc && !i.rate); const it = { desc: p, qty: 1, unit: m[0], rate: '', acc: m[1], veh: '', vat: true }; if (empty) Object.assign(empty, it); else A.ed.items.push(it); drawLines(); edTotals(); schedulePreview(); },
  rmline: b => { syncLines(); A.ed.items.splice(+b.dataset.i, 1); if (!A.ed.items.length) A.ed.items.push({ desc: '', qty: 1, unit: 'trip', rate: '', acc: '4000', vat: true }); drawLines(); edTotals(); schedulePreview(); },
  savedoc: () => saveDoc().then(async () => { if (A.convertFrom) { const s = byId('docs', A.convertFrom); if (s) await put('docs', { ...s, converted: true, status: s.kind === 'quote' ? 'accepted' : s.status }); A.convertFrom = null; } }),
  autoalloc: () => { setTimeout(schedulePreview, 0); let left = +($('#rcAmt').value) || 0; $$('[data-alloc]').forEach(i => { const m = +i.dataset.max; const v = Math.min(m, left); i.value = v > 0 ? r2(v) : ''; left = r2(left - Math.max(v, 0)); }); allocSum(); },
  savercpt: () => saveReceipt(),
  addcargo: () => { const c = readCargo(); c.push({ desc: '', qty: '', unit: 't', weight: '', seal: '' }); A.ed.cargo = c; Object.assign(A.ed, form($('#edf'))); editWaybill(); },
  rmcargo: b => { const c = readCargo(); c.splice(+b.dataset.i, 1); A.ed.cargo = c; Object.assign(A.ed, form($('#edf'))); editWaybill(); },
  savewb: () => saveWaybill(),
  client: b => viewClient(b.dataset.id),
  editclient: b => editClient(byId('clients', b.dataset.id)),
  saveclient: async b => { const f = form($('#cf')); if (!f.name) return $('#edMsg').textContent = 'Enter the client name.'; const c = { ...A.clientDraft, ...f, days: +f.days || 30 }; const isNew = !byId('clients', c.id); await put('clients', c); logIt(isNew ? 'Added client' : 'Edited client', c.name); toast(c.name + ' saved');
    if (A.pendingDoc) { const d = A.pendingDoc; A.pendingDoc = null; d.client = c.id; if (d.kind === 'invoice') d.due = addDays(d.date, c.days); editDoc(d); } else viewClient(c.id); },
  stmt: b => { const [f, t] = period('year'); const st = statement(b.dataset.id, f, t); docPDF({ id: 'st' + b.dataset.id, kind: 'statement', no: 'STATEMENT · ' + today(), client: b.dataset.id, from: f, to: t, st, date: today() }); },
  expense: b => editExpense(byId('expenses', b.dataset.id)),
  vat16: () => { const a = +$('#xamt').value || 0; $('#xvat').value = r2(a * (S.settings.vatRate || 16) / (100 + (+S.settings.vatRate || 16))); },
  saveexp: async () => { const f = form($('#xf')); if (!(+f.amount > 0)) return $('#edMsg').textContent = 'Enter the amount.'; const x = { ...A.xDraft, ...f, amount: r2(f.amount), vat: r2(f.vat) }; if (x.vat > x.amount) return $('#edMsg').textContent = 'VAT cannot be more than the amount.'; if (x.paidFrom === 'advance' && !x.drv) return $('#edMsg').textContent = 'Choose the driver whose advance paid for this.'; const isNew = !x.createdAt; await put('expenses', x); logIt(isNew ? 'Added expense' : 'Edited expense', (x.vendor || acc(x.cat)[1]) + ' ' + money(x.amount));
    if (x.veh && +x.odo) { const v = byId('vehicles', x.veh); if (v && +x.odo > (+v.odo || 0)) await put('vehicles', { ...v, odo: +x.odo }); } toast('Expense saved'); if (x.trip && A.tview === x.trip) viewTrip(x.trip); else closeDrawer(); },
  xdel: async b => { if (!await confirmBox('Delete this expense?', 'Delete', 1)) return; await del('expenses', b.dataset.id); logIt('Deleted expense'); closeDrawer(); },
  settle: async b => { const x = byId('expenses', b.dataset.id); if (!await confirmBox(`Mark ${money(x.amount)} to ${x.vendor || 'supplier'} as paid from the bank today?`, 'Mark paid')) return; await put('expenses', { ...x, settled: today(), settledFrom: 'bank' }); logIt('Paid supplier bill', x.vendor); },
  vehicle: b => editVehicle(byId('vehicles', b.dataset.id)),
  saveveh: async () => { const f = form($('#vf')); if (!f.reg) return toast('Enter the registration'); const v = { ...A.vDraft, ...f, reg: f.reg.toUpperCase() }; await put('vehicles', v); logIt('Saved vehicle', v.reg); toast(v.reg + ' saved'); closeDrawer(); },
  vdel: async b => { if (!await confirmBox('Delete this vehicle? Past invoices and expenses keep their records.', 'Delete', 1)) return; await del('vehicles', b.dataset.id); closeDrawer(); },
  driver: b => editDriver(byId('drivers', b.dataset.id)),
  savedrv: async () => { const f = form($('#drf')); if (!f.name) return toast('Enter the name'); const d = { ...A.dDraft, ...f }; await put('drivers', d); logIt('Saved driver', d.name); toast(d.name + ' saved'); closeDrawer(); },
  ddel: async b => { if (!await confirmBox('Delete this driver?', 'Delete', 1)) return; await del('drivers', b.dataset.id); closeDrawer(); },
  journal: b => editJournal(byId('journals', b.dataset.id)),
  jadd: () => { readJ(); A.jDraft.lines.push({ a: '1010', dr: '', cr: '' }); A.jDraw(); },
  jrm: b => { readJ(); A.jDraft.lines.splice(+b.dataset.i, 1); A.jDraw(); },
  savej: async () => { readJ(); const f = form($('#jf')); const j = { ...A.jDraft, date: f.date, memo: f.memo, lines: A.jDraft.lines.filter(l => +l.dr || +l.cr).map(l => ({ a: l.a, dr: r2(l.dr), cr: r2(l.cr) })) }; const d = r2(j.lines.reduce((s, l) => s + l.dr, 0)), c = r2(j.lines.reduce((s, l) => s + l.cr, 0)); if (!d || Math.abs(d - c) > .005) return toast('Debits and credits must be equal'); if (!j.no) { let m = 0; S.journals.forEach(x => m = Math.max(m, parseInt((x.no || '').split('-').pop()) || 0)); j.no = 'JNL-' + String(m + 1).padStart(4, '0'); } await put('journals', j); logIt('Posted journal', j.no); toast(j.no + ' posted'); closeDrawer(); },
  jvoid: async b => { const j = byId('journals', b.dataset.id); if (j.void) { if (await confirmBox('Delete this journal?', 'Delete', 1)) { await del('journals', j.id); closeDrawer(); } return; } await put('journals', { ...j, void: true }); logIt('Voided journal', j.no); closeDrawer(); },
  saveset: async () => { const f = form($('#setf')); ['vatRate', 'payDays', 'quoteDays', 'usdRate'].forEach(k => f[k] = +f[k] || 0); await saveSettings(f); logIt('Updated settings'); toast('Settings saved'); },
  csv: b => exportCSV(b.dataset.k),
  repcsv: b => exportReport(b.dataset.k),
  backup: () => { const o = { app: 'platinum-books', at: new Date().toISOString(), settings: S.settings }; COLS.forEach(c => o[c] = S[c]); saveFile(`platinum-express-books-backup-${today()}.json`, JSON.stringify(o, null, 1)); },
  sample: async () => { if (!can('settings')) return toast('Only an admin can load sample data'); if (S.docs.some(d => !d.sample) || S.clients.some(c => !c.sample)) { if (!await confirmBox('You already have real records. Add sample records alongside them?', 'Add sample')) return; } await loadSample(); toast('Sample data loaded — clear it in Settings before going live'); },
  clearsample: async () => { if (!can('settings')) return toast('Only an admin can load sample data'); if (!await confirmBox('Remove every sample record? Your own records stay.', 'Clear sample', 1)) return; for (const c of COLS) for (const x of S[c].filter(x => x.sample)) await del(c, x.id); toast('Sample data cleared'); }
};
Object.assign(ACT, XACT);
function syncLines() {
  if (!A.ed || !$('#lines')) return;
  $$('#lines tr').forEach(tr => { const it = A.ed.items[+tr.dataset.i]; if (!it) return; $$('[data-f]', tr).forEach(i => { const k = i.dataset.f; it[k] = i.type === 'checkbox' ? i.checked : (k === 'qty' || k === 'rate') ? i.value : i.value; }); });
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-a]'); if (!b) { if (e.target.id === 'scrim') closeDrawer(); return; }
  const f = ACT[b.dataset.a]; if (f) { if (b.tagName !== 'A') e.preventDefault(); f(b); }
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { if ($('#modal').innerHTML) return; if ($('#drawer').classList.contains('on')) closeDrawer(); }
  if (e.key === 'Enter' && e.target.matches('tr.row[data-a]')) e.target.click();
});
document.addEventListener('input', e => {
  const t = e.target;
  if (t.id === 'q') { A.q = t.value; const pos = t.selectionStart; render(); const n = $('#q'); if (n) { n.focus(); n.setSelectionRange(pos, pos); } return; }
  if (t.closest('#lines')) { syncLines(); const tr = t.closest('tr'); const it = A.ed.items[+tr.dataset.i]; const c = $('[data-amt]', tr); if (c) c.textContent = money((+it.qty || 0) * (+it.rate || 0), A.ed.currency); edTotals(); return; }
  if (t.closest('#edf') && A.ed && $('#edTot')) edTotals();
  if (t.dataset.alloc !== undefined || t.id === 'rcAmt') allocSum();
  if (t.closest('#jl')) jsum();
  if ($('#eps') && t.closest('#edf')) schedulePreview();
});
document.addEventListener('change', async e => {
  const t = e.target;
  if ((t.id === 'edClient' || t.id === 'rcClient' || (t.name === 'client' && t.closest('#edf'))) && t.value === '__new') { syncLines(); if (A.ed) { Object.assign(A.ed, A.ed.kind === 'receipt' || A.ed.kind === 'waybill' ? {} : pickEd()); A.ed.client = ''; A.pendingDoc = A.ed; } editClient(undefined); return; }
  if (t.id === 'edClient' && A.ed && A.ed.kind === 'invoice') { const c = byId('clients', t.value); if (c) { const due = $('[name=due]'); if (due) due.value = addDays($('[name=date]').value, +c.days || 30); } }
  if (t.id === 'rcClient') { A.ed.client = t.value; A.ed.alloc = []; drawAlloc(); }
  if (t.id === 'edCur') { $('#fxw').classList.toggle('hide', t.value === 'ZMW'); A.ed.currency = t.value; edTotals(); $$('#lines tr').forEach(tr => { const it = A.ed.items[+tr.dataset.i]; $('[data-amt]', tr).textContent = money((+it.qty || 0) * (+it.rate || 0), t.value); }); }
  if (t.closest('#lines')) { syncLines(); edTotals(); }
  if ($('#eps') && t.closest('#edf')) schedulePreview();
  if (t.id === 'glacc') { A.ledger = t.value; render(); }
  if (t.dataset.rolesel) { const { error } = await S.sb.rpc('pe_set_role', { target: t.dataset.rolesel, new_role: t.value }); if (error) { toast(error.message); } else { toast('Role updated'); logIt('Changed staff role', ROLE_NAMES[t.value]); } loadStaff(); }
  if (t.id === 'restore' && t.files[0]) {
    try { const o = JSON.parse(await t.files[0].text()); if (o.app !== 'platinum-books') throw 0; if (!await confirmBox('Restore this backup? Records with the same ID are replaced; nothing is deleted.', 'Restore')) return; for (const c of COLS) for (const x of (o[c] || [])) await put(c, x); if (o.settings) await saveSettings(o.settings); toast('Backup restored'); } catch { toast('That file is not a Platinum Books backup'); }
  }
});
addEventListener('resize', () => { fitPreview(); livePreview(); });
addEventListener('hashchange', () => { const h = location.hash.slice(1); if (h && h !== A.tab && NAV.some(n => n && n[0] === h)) { A.tab = h; render(); } });

function exportCSV(k) {
  let rows;
  if (k === 'clients') rows = [['Name', 'Contact', 'Phone', 'Email', 'TPIN', 'Address', 'Balance'], ...S.clients.map(c => [c.name, c.contact, c.phone, c.email, c.tpin, c.address, clientBalance(c.id)])];
  else if (k === 'expenses') rows = [['Date', 'Category', 'Supplier', 'Detail', 'Truck', 'Paid from', 'VAT', 'Amount', 'Litres', 'Ref', 'Void'], ...S.expenses.map(x => [x.date, acc(x.cat)[1], x.vendor, x.desc, byId('vehicles', x.veh)?.reg, x.paidFrom, x.vat, x.amount, x.litres, x.ref, x.void ? 'yes' : ''])];
  else rows = [['Number', 'Date', 'Due', 'Client', 'TPIN', 'Currency', 'Net', 'VAT', 'Total', 'Paid', 'Balance', 'Status', 'Ref/PO'], ...docsOf(k).map(d => { const t = d.kind === 'receipt' ? { net: d.amount, vat: 0, total: d.amount } : totals(d); const s = d.kind === 'invoice' ? invState(d) : null; return [d.no, d.date, d.due, clientName(d.client), d.cs?.tpin, d.currency, t.net, t.vat, t.total, s?.paid || '', s ? s.bal : '', s ? s.t : d.void ? 'Void' : '', d.ref || d.po]; })];
  saveFile(`platinum-express-${k}-${today()}.csv`, csv(rows));
}
function exportReport(k) {
  const [f, t, lbl] = period(); let rows;
  if (k === 'pnl') { const p = pnl(f, t); rows = [['Profit & loss', lbl], [], ['Code', 'Account', 'Amount'], ...p.inc.map(x => [x[0], x[1], x[2]]), ['', 'Total income', p.ti], ...p.exp.map(x => [x[0], x[1], x[2]]), ['', 'Total costs', p.te], ['', 'Net profit', p.np]]; }
  if (k === 'bs') { const b = balanceSheet(t); rows = [['Balance sheet as at', t], ...['asset', 'liability', 'equity'].flatMap(g => [[g.toUpperCase()], ...b[g].map(x => [x[0], x[1], x[2]])])]; }
  if (k === 'tb') { const B = balances(null, t); rows = [['Code', 'Account', 'Debit', 'Credit'], ...allAccounts().map(([c, n]) => { const x = B[c]; if (!x) return null; const v = r2(x.dr - x.cr); return v ? [c, n, v > 0 ? v : '', v < 0 ? -v : ''] : null; }).filter(Boolean)]; }
  if (k === 'gl') { rows = [['Date', 'Ref', 'Detail', 'Account', 'Debit', 'Credit'], ...entries().filter(e => e.date >= f && e.date <= t).flatMap(e => e.L.map(l => [e.date, e.ref, e.memo, l.a + ' ' + acc(l.a)[1], l.dr || '', l.cr || '']))]; }
  if (k === 'aging') rows = [['Client', 'Not due', '1-30', '31-60', '61-90', '90+', 'Total'], ...aging().map(g => [clientName(g.c), ...g.v])];
  saveFile(`platinum-express-${k}-${today()}.csv`, csv(rows));
}

/* ---------- sample data (clearly flagged, removable) ---------- */
async function loadSample() {
  const T = today(), D = n => addDays(T, n), sm = { sample: true };
  const C = [
    { id: 's-c1', name: 'Ministry of Infrastructure, Housing & Urban Development', contact: 'Procurement Unit', phone: '+260211000001', email: 'procurement@example.gov.zm', tpin: '1000000001', address: 'Mulungushi House, Lusaka', days: 60 },
    { id: 's-c2', name: 'Copperbelt Cement Distributors Ltd', contact: 'Mwila Banda', phone: '+260966000002', email: 'accounts@example.co.zm', tpin: '1000000002', address: 'Plot 12, Kitwe', days: 30 },
    { id: 's-c3', name: 'Kafue Agro Supplies', contact: 'Chanda Phiri', phone: '+260977000003', tpin: '1000000003', address: 'Kafue Road, Lusaka', days: 14 },
    { id: 's-c4', name: 'Zambezi Fuel Traders', contact: 'Grace Mulenga', phone: '+260955000004', tpin: '1000000004', address: 'Ndola', days: 30 }];
  const V = [{ id: 's-v1', reg: 'BAP 4417', make: 'Howo 371', type: 'Tipper', cap: '30 t', status: 'Active', odo: 184200, nextService: 184500, insExp: D(12), taxExp: D(140), fitExp: D(200) },
    { id: 's-v2', reg: 'BCF 2290', make: 'Scania R460', type: 'Truck', cap: '34 t', status: 'Active', odo: 302150, nextService: 310000, insExp: D(90), taxExp: D(-3), fitExp: D(180) },
    { id: 's-v3', reg: 'BAX 7781', make: 'Mercedes Actros', type: 'Tanker', cap: '36,000 L', status: 'Active', odo: 221000, nextService: 230000, insExp: D(160), taxExp: D(160), fitExp: D(25) },
    { id: 's-v4', reg: 'ALK 3302', make: 'Toyota Land Cruiser', type: 'Car / SUV', status: 'Active', odo: 88000, nextService: 95000, insExp: D(220), taxExp: D(220) }];
  const R = [{ id: 's-d1', name: 'Joseph Mwale', phone: '+260977111111', lic: 'ZM-DL-0001', cls: 'E', licExp: D(400) }, { id: 's-d2', name: 'Peter Zulu', phone: '+260966222222', lic: 'ZM-DL-0002', cls: 'E', licExp: D(21) }];
  for (const x of C) await put('clients', { ...x, ...sm }); for (const x of V) await put('vehicles', { ...x, ...sm }); for (const x of R) await put('drivers', { ...x, ...sm });
  const cs = id => { const c = C.find(x => x.id === id); return { name: c.name, contact: c.contact, address: c.address, phone: c.phone, email: c.email, tpin: c.tpin }; };
  const inv = (id, n, client, date, items, extra = {}) => ({ id, kind: 'invoice', no: 'INV-' + date.slice(0, 4) + '-' + String(n).padStart(4, '0'), date, due: addDays(date, C.find(c => c.id === client).days), client, cs: cs(client), currency: 'ZMW', vatRate: 16, discount: 0, items, sent: true, ...sm, ...extra });
  const it = (desc, qty, unit, rate, acc, veh, note) => ({ desc, qty, unit, rate, acc, veh, note: note || '', vat: true });
  const docs = [
    inv('s-i1', 1, 's-c1', D(-75), [it('Tipper hire — road works, Chongwe', 20, 'day', 6500, '4020', 's-v1', 'Howo tipper with operator'), it('Land Cruiser hire — site supervision', 20, 'day', 1800, '4010', 's-v4')]),
    inv('s-i2', 2, 's-c2', D(-40), [it('Haulage: Chilanga → Kitwe, 34 t cement', 3, 'trip', 18500, '4000', 's-v2')]),
    inv('s-i3', 3, 's-c3', D(-20), [it('Haulage: Lusaka → Mazabuka, fertiliser 30 t', 2, 'trip', 9200, '4000', 's-v1')], { discount: 400 }),
    inv('s-i4', 4, 's-c4', D(-9), [it('Fuel tanker transport: Ndola → Lusaka', 36000, 'litre', 0.85, '4040', 's-v3')]),
    inv('s-i5', 5, 's-c2', D(-3), [it('Haulage: Chilanga → Ndola, 34 t cement', 2, 'trip', 16800, '4000', 's-v2')])];
  const t1 = totals(docs[0]).total, t2 = totals(docs[1]).total, t3 = totals(docs[2]).total;
  docs.push({ id: 's-r1', kind: 'receipt', no: 'RCT-' + D(-30).slice(0, 4) + '-0001', date: D(-30), client: 's-c1', cs: cs('s-c1'), method: 'bank', amount: r2(t1 * 0.6), currency: 'ZMW', ref: 'IFMIS 88213', alloc: [{ inv: 's-i1', amt: r2(t1 * 0.6) }], ...sm });
  docs.push({ id: 's-r2', kind: 'receipt', no: 'RCT-' + D(-12).slice(0, 4) + '-0002', date: D(-12), client: 's-c2', cs: cs('s-c2'), method: 'bank', amount: t2, currency: 'ZMW', ref: 'FT26330041', alloc: [{ inv: 's-i2', amt: t2 }], ...sm });
  docs.push({ id: 's-r3', kind: 'receipt', no: 'RCT-' + D(-5).slice(0, 4) + '-0003', date: D(-5), client: 's-c3', cs: cs('s-c3'), method: 'momo', amount: t3, currency: 'ZMW', ref: 'MTN 7781200', alloc: [{ inv: 's-i3', amt: t3 }], ...sm });
  docs.push({ id: 's-q1', kind: 'quote', no: 'QUO-' + D(-2).slice(0, 4) + '-0001', date: D(-2), due: D(12), client: 's-c1', cs: cs('s-c1'), currency: 'ZMW', vatRate: 16, discount: 0, items: [it('Excavator hire — drainage works', 120, 'hour', 1450, '4020', ''), it('Tipper hire — spoil removal', 15, 'day', 6500, '4020', 's-v1')], sent: true, ...sm });
  docs.push({ id: 's-w1', kind: 'waybill', no: 'DN-' + D(0).slice(0, 4) + '-0001', date: D(0), client: 's-c2', cs: cs('s-c2'), from: 'Lafarge, Chilanga', to: 'Copperbelt Cement, Kitwe', veh: 's-v2', drv: 's-d1', status: 'transit', charge: 18500, currency: 'ZMW', km: 360, cargo: [{ desc: 'Cement, 50 kg bags', qty: '680', unit: 'bags', weight: '34 t', seal: 'SL-0921' }], ...sm });
  docs.push({ id: 's-w2', kind: 'waybill', no: 'DN-' + D(1).slice(0, 4) + '-0002', date: D(1), client: 's-c3', cs: cs('s-c3'), from: 'Lusaka depot', to: 'Mazabuka', veh: 's-v1', drv: 's-d2', status: 'scheduled', charge: 9200, currency: 'ZMW', cargo: [{ desc: 'Compound D fertiliser', qty: '600', unit: 'bags', weight: '30 t' }], ...sm });
  for (const d of docs) await put('docs', d);
  const X = [[-70, '5000', 'Puma Energy', 'Diesel', 9800, 1, 's-v1', 'cash', 420], [-60, '5010', 'Afri-Truck Services', 'Brake overhaul', 7400, 1, 's-v2', 'bank'], [-45, '5040', 'Payroll', 'Driver wages', 18500, 0, '', 'bank'], [-38, '5000', 'Total Energies', 'Diesel', 14600, 1, 's-v2', 'bank', 620], [-35, '5050', 'RDA toll gates', 'Tolls Lusaka–Kitwe', 1350, 0, 's-v2', 'cash'], [-30, '5060', 'Madison Insurance', 'Fleet insurance', 22000, 0, '', 'bank'], [-22, '5020', 'Tyre World', '2 steer tyres', 11600, 1, 's-v1', 'credit'], [-18, '5000', 'Puma Energy', 'Diesel', 12100, 1, 's-v3', 'bank', 520], [-14, '5030', 'Drivers', 'Per diem Kitwe trips', 2400, 0, 's-v2', 'cash'], [-10, '5040', 'Payroll', 'Driver wages', 18500, 0, '', 'bank'], [-6, '5000', 'Puma Energy', 'Diesel', 8900, 1, 's-v1', 'momo', 380], [-4, '5120', 'Tracker Zambia', 'GPS subscription', 1200, 1, '', 'bank'], [-2, '5090', 'Jubilee Court', 'Office rent', 8000, 0, '', 'bank']];
  let n = 0; for (const [d, cat, vendor, desc, amount, v, veh, paidFrom, litres] of X) await put('expenses', { id: 's-x' + (++n), date: D(d), cat, vendor, desc, amount, vat: v ? r2(amount * 16 / 116) : 0, veh, paidFrom, litres: litres || '', ...sm });
  await put('journals', { id: 's-j1', no: 'JNL-0001', date: D(-90), memo: 'Opening balances (sample)', lines: [{ a: '1010', dr: 185000, cr: 0 }, { a: '1000', dr: 40000, cr: 0 }, { a: '1500', dr: 2450000, cr: 0 }, { a: '2300', dr: 0, cr: 900000 }, { a: '3000', dr: 0, cr: 1775000 }], ...sm });
  await xSample(D, sm);
  logIt('Loaded sample data');
}

/* ---------- boot ---------- */
(function boot() {
  const h = location.hash.slice(1); if (h && NAV.some(n => n && n[0] === h)) A.tab = h;
  render();
  let raf; startStore(() => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { const ae = document.activeElement; const inDrawer = ae && ae.closest && ae.closest('#drawer'); render(); if (A.tab === 'settings') nameLog(); if (inDrawer && document.contains(ae)) ae.focus(); }); });
})();
