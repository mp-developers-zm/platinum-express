/* Platinum Books — Fleet: Yango cars, Congo ⇄ Zambia and Lusaka ⇄ Ndola route boards, hired trucks */
'use strict';
['runs', 'yango', 'ycash', 'hires'].forEach(c => { if (!COLS.includes(c)) { COLS.push(c); S[c] = []; } });
Object.assign(IC, {
  car: '<path d="M5 16V11l2-5h10l2 5v5"/><path d="M3 16h18v3H3zM5 11h14"/><circle cx="7.5" cy="19" r="1.5"/><circle cx="16.5" cy="19" r="1.5"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M17 6l3 3M14 9l2 2"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
  cash: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.01M18 12h.01"/>'
});
{ const i = NAV.indexOf('Money'); NAV.splice(i - 1, 0, null, 'Fleet', ['yango', 'Yango cars', 'car'], ['cdz', 'Congo ⇄ Zambia', 'globe'], ['lsn', 'Lusaka ⇄ Ndola', 'route'], ['hires', 'Hired trucks', 'key']); }
Object.assign(A, { runFilt: 'active', hireFilt: 'open' });

/* ---------- time helpers (local date-time strings, YYYY-MM-DDTHH:MM) ---------- */
const pad2 = n => String(n).padStart(2, '0');
const fromMs = ms => { const d = new Date(ms); return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}T${pad2(d.getHours())}:${pad2(d.getMinutes())}`; };
const nowL = () => fromMs(Date.now());
const toMs = s => { if (!s) return NaN; const t = new Date(s.length === 10 ? s + 'T00:00' : s).getTime(); return t; };
const fDT = s => s ? fDate(s.slice(0, 10)) + (s.length > 10 ? ' · ' + s.slice(11, 16) : '') : '—';
const dur = ms => { ms = Math.abs(ms); const d = Math.floor(ms / 864e5), h = Math.floor(ms % 864e5 / 36e5), m = Math.floor(ms % 36e5 / 6e4); return d ? `${d}d ${h}h` : h ? `${h}h ${m}m` : `${m} min`; };
const ago = s => { const m = toMs(s); return isNaN(m) ? '' : dur(Date.now() - m) + ' ago'; };
const telLink = p => { const d = String(p || '').replace(/[^\d+]/g, ''); return d ? 'tel:' + d : ''; };
const who = () => S.profile?.name || S.profile?.email || '';
const fnum = v => v === '' || v == null ? '' : +v;
const weekStart = d => { const x = new Date(d + 'T00:00:00Z'); const w = (x.getUTCDay() + 6) % 7; return addDays(d, -w); };
const M = () => can('money');
const staffName = id => { const p = (S.staff || []).find(x => x.id === id); return p ? (p.name || p.email) : ''; };
const lockNote = t => `<div class="card pad lockcard">${ico('lock')}<div><b>${t}</b><div class="small mut">You do not have access to this.</div></div></div>`;
const nameOpts = () => [...new Set([...S.drivers.map(d => d.name), ...S.runs.map(r => r.resp)].filter(Boolean))].sort();

/* ======================= BANNERS ======================= */
const FB = {
  yango: () => `<svg class="fbn-art" viewBox="0 0 600 260" aria-hidden="true"><defs><linearGradient id="ygR" x1="0" x2="1"><stop offset="0" stop-color="#ff1a1a" stop-opacity="0"/><stop offset="1" stop-color="#b80000" stop-opacity=".55"/></linearGradient></defs>
<rect width="600" height="260" fill="url(#ygR)"/>
<g stroke="#fff" stroke-opacity=".22" stroke-width="2" fill="none"><path d="M40 230 C160 170 220 210 330 150 S520 90 600 60"/><path d="M80 260 C190 200 300 240 420 180 S560 140 600 130" stroke-dasharray="6 10"/></g>
<g fill="#fff"><path d="M418 70a20 20 0 0 1 20 20c0 15-20 36-20 36s-20-21-20-36a20 20 0 0 1 20-20z" opacity=".95"/><circle cx="418" cy="90" r="7" fill="#e00000"/>
<path d="M540 34a13 13 0 0 1 13 13c0 10-13 24-13 24s-13-14-13-24a13 13 0 0 1 13-13z" opacity=".7"/><path d="M300 104a11 11 0 0 1 11 11c0 8-11 20-11 20s-11-12-11-20a11 11 0 0 1 11-11z" opacity=".55"/></g>
<g transform="translate(250 150)"><path d="M10 62h300l-6-30c-3-12-12-18-24-20l-58-8-40-34c-8-6-16-8-26-8H86c-12 0-20 4-28 12L30 8l-14 4C6 15 0 24 0 34v22c0 4 4 6 10 6z" fill="#fff"/>
<path d="M92 -10h58c6 0 12 2 16 6l28 26H70l12-24c2-5 6-8 10-8z" fill="#e00000" opacity=".9"/><circle cx="72" cy="62" r="24" fill="#2a0000"/><circle cx="72" cy="62" r="10" fill="#fff"/><circle cx="248" cy="62" r="24" fill="#2a0000"/><circle cx="248" cy="62" r="10" fill="#fff"/></g>
<g transform="translate(470 120) rotate(-12)"><rect width="84" height="44" rx="6" fill="#fff"/><rect x="6" y="6" width="72" height="32" rx="4" fill="none" stroke="#e00000" stroke-width="2"/><text x="42" y="29" text-anchor="middle" font-family="Urbanist,sans-serif" font-weight="800" font-size="18" fill="#e00000">K</text></g></svg>`,
  cdz: () => `<svg class="fbn-art" viewBox="0 0 600 260" aria-hidden="true">
<path d="M0 0h600v118c-90 22-160-10-250 18S120 150 0 186z" fill="#0b6fd6" opacity=".9"/>
<path d="M-20 150 260 -20h60L20 170z" fill="#f7d618"/><path d="M-10 156 270 -14h36L6 166z" fill="#ce1021"/>
<path d="m78 32 7 21h22l-18 13 7 21-18-13-18 13 7-21-18-13h22z" fill="#f7d618"/>
<path d="M0 186c120-36 190-28 350-50s160 4 250-18v142H0z" fill="#198a00"/>
<g transform="translate(520 176)"><rect width="22" height="70" fill="#de2010"/><rect x="22" width="22" height="70" fill="#000"/><rect x="44" width="22" height="70" fill="#ef7d00"/></g>
<path d="M0 186c120-36 190-28 350-50s160 4 250-18" fill="none" stroke="#fff" stroke-width="2.5" stroke-dasharray="8 7"/>
<path d="M150 70 C210 95 240 120 262 150 S300 190 330 196 S400 214 470 234" fill="none" stroke="#141618" stroke-width="9" stroke-linecap="round" opacity=".55"/>
<path d="M150 70 C210 95 240 120 262 150 S300 190 330 196 S400 214 470 234" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="10 8" stroke-linecap="round"/>
<g font-family="Inter,sans-serif" font-size="13" font-weight="700" fill="#fff" stroke="#141618" stroke-width="3" paint-order="stroke">
<circle cx="150" cy="70" r="7" fill="#fff"/><text x="162" y="66">Lubumbashi</text>
<circle cx="262" cy="150" r="7" fill="#f7d618"/><text x="274" y="146">Kasumbalesa border</text>
<circle cx="330" cy="196" r="6" fill="#fff"/><text x="340" y="190">Chingola · Kitwe · Ndola</text>
<circle cx="470" cy="234" r="7" fill="#fff"/><text x="400" y="254">Lusaka</text>
<text x="20" y="24" font-size="11" letter-spacing="2">DR CONGO</text><text x="20" y="246" font-size="11" letter-spacing="2">ZAMBIA</text></g>
<g transform="translate(212 108) rotate(30)"><rect x="0" y="0" width="34" height="16" rx="2" fill="#fff"/><rect x="34" y="3" width="13" height="13" rx="2" fill="#fff"/><circle cx="8" cy="18" r="3.5" fill="#141618"/><circle cx="38" cy="18" r="3.5" fill="#141618"/></g></svg>`,
  lsn: () => `<svg class="fbn-art" viewBox="0 0 600 260" aria-hidden="true"><defs><linearGradient id="lsG" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#0f5c06"/><stop offset="1" stop-color="#2f8f1d"/></linearGradient></defs>
<rect width="600" height="260" fill="url(#lsG)"/>
<g transform="translate(536 182)"><rect width="21" height="78" fill="#de2010"/><rect x="21" width="21" height="78" fill="#000"/><rect x="42" width="22" height="78" fill="#ef7d00"/></g>
<path d="M40 236 C140 214 190 176 260 160 S360 132 420 104 S500 60 560 40" fill="none" stroke="#141618" stroke-width="26" stroke-linecap="round" opacity=".85"/>
<path d="M40 236 C140 214 190 176 260 160 S360 132 420 104 S500 60 560 40" fill="none" stroke="#f7d618" stroke-width="2.5" stroke-dasharray="14 12"/>
<g font-family="Inter,sans-serif" font-size="13" font-weight="700" fill="#fff" stroke="#0b3d05" stroke-width="3" paint-order="stroke">
<circle cx="40" cy="236" r="9" fill="#fff" stroke="#141618" stroke-width="3"/><text x="58" y="250">Lusaka · 0 km</text>
<circle cx="200" cy="174" r="6" fill="#fff"/><text x="160" y="204">Kabwe · 140</text>
<circle cx="330" cy="140" r="6" fill="#fff"/><text x="344" y="170">Kapiri Mposhi · 200</text>
<circle cx="560" cy="40" r="9" fill="#fff" stroke="#141618" stroke-width="3"/><text x="440" y="26">Ndola · 320 km</text></g>
<g transform="translate(400 98) rotate(-28)"><rect x="0" y="-16" width="40" height="18" rx="2" fill="#fff"/><rect x="40" y="-12" width="15" height="14" rx="2" fill="#e6f4dc"/><circle cx="10" cy="4" r="4" fill="#141618"/><circle cx="45" cy="4" r="4" fill="#141618"/></g></svg>`,
  hires: () => `<svg class="fbn-art" viewBox="0 0 600 260" aria-hidden="true"><defs><linearGradient id="hrG" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#2a2d31"/><stop offset="1" stop-color="#101214"/></linearGradient></defs>
<rect width="600" height="260" fill="url(#hrG)"/><g stroke="#f2b233" stroke-opacity=".18"><path d="M0 220h600M0 180h600"/></g>
<g transform="translate(150 96)"><rect width="230" height="96" rx="6" fill="#d6dadf"/><path d="M230 26h62l40 36v34H230z" fill="#f2b233"/><path d="M244 36h40l26 24h-66z" fill="#2a2d31"/>
<rect x="18" y="18" width="194" height="58" rx="4" fill="none" stroke="#9aa1a8" stroke-width="2" stroke-dasharray="6 6"/><text x="115" y="56" text-anchor="middle" font-family="Urbanist,sans-serif" font-weight="800" font-size="26" fill="#2a2d31" letter-spacing="3">FOR HIRE</text>
<circle cx="50" cy="104" r="20" fill="#101214"/><circle cx="50" cy="104" r="8" fill="#d6dadf"/><circle cx="190" cy="104" r="20" fill="#101214"/><circle cx="190" cy="104" r="8" fill="#d6dadf"/><circle cx="290" cy="104" r="20" fill="#101214"/><circle cx="290" cy="104" r="8" fill="#f2b233"/></g>
<g transform="translate(470 40) rotate(18)"><path d="M0 0h70l14 14v60H0z" fill="#f2b233"/><circle cx="58" cy="16" r="6" fill="#101214"/><text x="34" y="52" text-anchor="middle" font-family="Urbanist,sans-serif" font-weight="800" font-size="22" fill="#101214">K</text></g>
<g transform="translate(60 30)" fill="none" stroke="#f2b233" stroke-width="3"><rect width="64" height="58" rx="6"/><path d="M0 18h64M16 -6v14M48 -6v14"/><path d="m18 36 8 8 16-16" stroke-linecap="round"/></g></svg>`
};
const fbanner = (k, kicker, title, sub, chips = []) => `<section class="fbn fbn-${k}" aria-label="${esc(title)}"><div class="fbn-t"><span class="fbn-k">${kicker}</span><h2>${title}</h2><p>${sub}</p>${chips.length ? `<div class="fbn-c">${chips.map(c => `<span>${c}</span>`).join('')}</div>` : ''}</div>${FB[k]()}</section>`;

/* ======================= ROUTE BOARDS (Congo ⇄ Zambia, Lusaka ⇄ Ndola) ======================= */
const ROUTES = {
  cdz: { name: 'Congo ⇄ Zambia', pre: 'CDZ', hrs: 72, border: true, dirs: [['cdzm', 'Congo → Zambia', 'Lubumbashi', 'Lusaka'], ['zmcd', 'Zambia → Congo', 'Lusaka', 'Lubumbashi']],
    places: ['Lusaka', 'Kapiri Mposhi', 'Ndola', 'Kitwe', 'Chingola', 'Chililabombwe', 'Kasumbalesa border', 'Lubumbashi', 'Likasi', 'Kolwezi', 'Kipushi', 'Sakania', 'Mokambo'] },
  lsn: { name: 'Lusaka ⇄ Ndola', pre: 'LSN', hrs: 7, dirs: [['ln', 'Lusaka → Ndola', 'Lusaka', 'Ndola'], ['nl', 'Ndola → Lusaka', 'Ndola', 'Lusaka']],
    places: ['Lusaka', 'Chisamba', 'Kabwe', 'Kapiri Mposhi', 'Luanshya', 'Ndola'] }
};
const BORDERS = ['Kasumbalesa', 'Mokambo', 'Sakania', 'Kipushi', 'Other'];
const RUN_ST = { planned: ['Planned', 'p-warn'], loading: ['Loading', 'p-warn'], road: ['On the road', 'p-info'], border: ['At the border', 'p-info'], arrived: ['Arrived', 'p-ok'], cancelled: ['Cancelled', 'p-mut'] };
const runSt = r => { const s = RUN_ST[r.status || 'planned'] || RUN_ST.planned; return { t: s[0], c: s[1] }; };
const runTruck = r => vehName(r.veh) || r.truckReg || '—';
const runDriver = r => drvName(r.drv) || r.drvName || '—';
const dirName = r => (ROUTES[r.route]?.dirs.find(d => d[0] === r.dir) || [, ''])[1];
function runNo(route, date) { const pre = ROUTES[route].pre + '-' + (date || today()).slice(0, 4) + '-'; let m = 0; S.runs.forEach(r => { if (r.no && r.no.startsWith(pre)) m = Math.max(m, parseInt(r.no.slice(pre.length)) || 0); }); return pre + String(m + 1).padStart(4, '0'); }
const runHours = r => { const a = toMs(r.arrived), d = toMs(r.departed); return a > d ? (a - d) / 36e5 : NaN; };
function hrsFor(route, dir) {
  const H = S.runs.filter(r => r.route === route && r.dir === dir && r.status === 'arrived').map(runHours).filter(h => h > 0).sort((a, b) => a - b);
  if (H.length >= 3) return Math.round(H[Math.floor(H.length / 2)] * 2) / 2;
  return ROUTES[route].hrs;
}
function runEta(r) { if (r.etaSet) return r.etaSet; const s = r.departed || r.depart; if (!s) return ''; return fromMs(toMs(s) + (+r.hrs || hrsFor(r.route, r.dir)) * 36e5); }
function runT(r) {
  const now = Date.now(), eta = runEta(r), em = toMs(eta);
  if (r.status === 'cancelled') return { t: 'Cancelled', c: 'mut' };
  if (r.status === 'arrived') { const am = toMs(r.arrived); const late = em && am > em + 9e5; return { t: (late ? dur(am - em) + ' late' : 'On time'), c: late ? 'warn' : 'ok', late, done: 1 }; }
  if (!r.departed && ['planned', 'loading'].includes(r.status || 'planned')) { const dm = toMs(r.depart); if (isNaN(dm)) return { t: 'No departure time', c: 'mut' }; return dm < now ? { t: 'Departure overdue by ' + dur(now - dm), c: 'bad', late: 1 } : { t: 'Departs in ' + dur(dm - now), c: dm - now < 6 * 36e5 ? 'warn' : 'info' }; }
  if (isNaN(em)) return { t: 'No ETA', c: 'mut' };
  return em < now ? { t: 'Late by ' + dur(now - em), c: 'bad', late: 1 } : { t: 'ETA in ' + dur(em - now), c: 'info' };
}
const runPct = r => { const d = toMs(r.departed), e = toMs(runEta(r)); if (isNaN(d) || isNaN(e) || e <= d) return 0; return Math.max(0, Math.min(1, (Date.now() - d) / (e - d))); };
const tcol = c => ({ bad: 'var(--bad)', warn: 'var(--warn)', ok: 'var(--ok)', info: 'var(--info)' }[c] || 'var(--ink3)');
const onRoad = r => ['road', 'border'].includes(r.status);

function routeView(rk) {
  const R = ROUTES[rk], all = S.runs.filter(r => r.route === rk), q = A.q.toLowerCase(), now = Date.now();
  const road = all.filter(onRoad).sort((a, b) => toMs(runEta(a)) - toMs(runEta(b)));
  const soon = all.filter(r => ['planned', 'loading'].includes(r.status || 'planned')).sort((a, b) => (a.depart || '').localeCompare(b.depart || ''));
  const late = all.filter(r => runT(r).late && !runT(r).done);
  const [mf, mt] = period('month'); const arrM = all.filter(r => r.status === 'arrived' && inP((r.arrived || '').slice(0, 10), mf, mt));
  const done = all.filter(r => r.status === 'arrived' && r.departed), onTime = done.filter(r => !runT(r).late);
  const avgH = done.length ? done.reduce((s, r) => s + (runHours(r) || 0), 0) / done.length : 0;
  const bw = all.filter(r => r.borderIn && r.borderOut).map(r => (toMs(r.borderOut) - toMs(r.borderIn)) / 36e5).filter(h => h >= 0);
  const in48 = soon.filter(r => toMs(r.depart) - now < 48 * 36e5);
  const F = A.runFilt;
  let L = all.filter(r => F === 'all' ? true : F === 'active' ? !['arrived', 'cancelled'].includes(r.status) : F === 'late' ? runT(r).late && !runT(r).done : r.status === F);
  if (q) L = L.filter(r => [r.no, runTruck(r), runDriver(r), r.resp, r.from, r.to, r.cargo, clientName(r.client), r.loc, r.docRef, r.agent].join(' ').toLowerCase().includes(q));
  L.sort((a, b) => (b.depart || '').localeCompare(a.depart || ''));
  const banner = rk === 'cdz'
    ? fbanner('cdz', 'Cross-border route', 'Congo ⇄ Zambia', 'Lubumbashi · Kasumbalesa border · Copperbelt · Lusaka. Every truck on this corridor, where it is and when it lands.', ['DR Congo', 'Zambia', 'Planned ' + hrsFor('cdz', 'cdzm') + ' h one way'])
    : fbanner('lsn', 'Local route · T2 / T3', 'Lusaka ⇄ Ndola', 'About 320 km through Kabwe and Kapiri Mposhi. Who is driving, who is responsible and when the load arrives.', ['Zambia', '≈ 320 km', 'Planned ' + hrsFor('lsn', 'ln') + ' h one way']);
  const card = r => { const tt = runT(r), p = runPct(r); return `<div class="card pad fcard" data-a="fxrun" data-id="${esc(r.id)}" tabindex="0" role="button"><div class="sec-h" style="margin:0 0 6px"><b class="num">${esc(runTruck(r))}</b><span class="sp"></span>${pill(runSt(r))}</div>
<div class="small mut">${esc(r.no)} · ${esc(r.from)} → ${esc(r.to)}</div><div class="meter" style="margin:10px 0 6px"><i style="width:${Math.round(p * 100)}%;${tt.late ? 'background:var(--bad)' : ''}"></i></div>
<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:baseline"><b style="color:${tcol(tt.c)}">${esc(tt.t)}</b><span class="small mut">ETA ${fDT(runEta(r))}</span></div>
<div class="small" style="margin-top:8px">${ico('pin')} ${esc(r.loc || 'No location yet')}${r.locAt ? ` <span class="mut">· ${ago(r.locAt)}</span>` : ''}</div>
<div class="small mut" style="margin-top:4px">Driver ${esc(runDriver(r))} · Responsible ${esc(r.resp || '—')}</div></div>`; };
  return topbar(esc(R.name), `<button class="btn" data-a="fxcsv" data-k="${rk}">${ico('dl')}CSV</button><button class="btn pri" data-a="new" data-k="${rk}">${ico('plus')}Dispatch a truck</button>`) + banner +
    `<div class="grid g4" style="margin-bottom:16px"><div class="card">${kpi('On the road now', road.length, road.length ? road.filter(r => runT(r).late).length + ' running late' : 'Nothing moving')}</div><div class="card">${kpi('Departing in 48 h', in48.length, soon.length + ' planned in total')}</div><div class="card">${kpi('Arrived this month', arrM.length, done.length ? Math.round(onTime.length / done.length * 100) + '% on time overall' : 'No arrivals yet')}</div><div class="card">${kpi(R.border ? 'Border wait (avg)' : 'Transit time (avg)', R.border ? (bw.length ? (bw.reduce((s, h) => s + h, 0) / bw.length).toFixed(1) + ' h' : '—') : (avgH ? avgH.toFixed(1) + ' h' : '—'), R.border ? (avgH ? 'Door to door ' + avgH.toFixed(1) + ' h' : 'Logged at the border') : 'Departure to arrival')}</div></div>
${late.length ? `<div class="banner" style="background:var(--badbg);color:var(--bad)">${ico('alert')}<span>${late.length} truck${late.length === 1 ? ' is' : 's are'} behind schedule: ${late.slice(0, 4).map(r => esc(runTruck(r))).join(', ')}${late.length > 4 ? '…' : ''}</span></div>` : ''}
<div class="sec-h"><h2>On the road</h2></div>${road.length ? `<div class="grid g3" style="margin-bottom:18px">${road.map(card).join('')}</div>` : `<div class="card pad empty" style="margin-bottom:18px"><p>No truck on this route right now.</p></div>`}
<div class="card pad" style="margin-bottom:18px"><div class="sec-h"><h2>Departure board</h2><span class="sp"></span><span class="pill p-warn">${soon.length}</span></div>${soon.length ? tbl(['Departure', 'Truck', 'Driver', 'Responsible', 'Route', 'Cargo', 'Status'], soon.map(r => { const tt = runT(r); return `<tr class="row" data-a="fxrun" data-id="${esc(r.id)}" tabindex="0"><td class="nw"><b>${fDT(r.depart)}</b><div class="small" style="color:${tcol(tt.c)}">${esc(tt.t)}</div></td><td><b>${esc(runTruck(r))}</b>${r.trailer ? `<div class="small mut">${esc(r.trailer)}</div>` : ''}</td><td>${esc(runDriver(r))}</td><td>${esc(r.resp || '—')}</td><td>${esc(r.from)} → ${esc(r.to)}</td><td>${esc(r.cargo || '')}${r.client ? `<div class="small mut">${esc(clientName(r.client))}</div>` : ''}</td><td>${pill(runSt(r))}</td></tr>`; })) : '<p class="mut">No departures planned. Use “Dispatch a truck” to plan one.</p>'}</div>
<div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:14px;align-items:center"><label class="search">${ico('search')}<input class="inp" id="q" placeholder="Search truck, driver, responsible, cargo…" value="${esc(A.q)}" aria-label="Search trucks on this route"></label>${seg('fxrfilt', [['active', 'Active'], ['late', 'Late'], ['arrived', 'Arrived'], ['cancelled', 'Cancelled'], ['all', 'All']], F)}</div>
<div class="card" style="padding:4px">${L.length ? tbl(['Truck', 'Direction', 'Departure', 'ETA / arrival', 'Driver · responsible', 'Location', 'Status'], L.map(r => { const tt = runT(r); return `<tr class="row" data-a="fxrun" data-id="${esc(r.id)}" tabindex="0"><td><b>${esc(runTruck(r))}</b><div class="small mut num">${esc(r.no)}</div></td><td>${esc(dirName(r))}<div class="small mut">${esc(r.from)} → ${esc(r.to)}</div></td><td class="nw">${fDT(r.departed || r.depart)}${r.departed ? '' : '<div class="small mut">planned</div>'}</td><td class="nw">${r.status === 'arrived' ? fDT(r.arrived) : fDT(runEta(r))}<div class="small" style="color:${tcol(tt.c)}">${esc(tt.t)}</div></td><td>${esc(runDriver(r))}<div class="small mut">${esc(r.resp || '')}</div></td><td>${esc(r.loc || '—')}${r.locAt ? `<div class="small mut">${ago(r.locAt)}</div>` : ''}</td><td>${pill(runSt(r))}</td></tr>`; })) : `<div class="empty"><h3>No trucks ${A.q || F !== 'all' ? 'match' : 'yet'}</h3><p>Dispatch a truck to see it here with its driver, the person responsible, departure time and ETA.</p><button class="btn pri" data-a="new" data-k="${rk}">${ico('plus')}Dispatch a truck</button></div>`}</div>`;
}
XV.cdz = () => routeView('cdz');
XV.lsn = () => routeView('lsn');
const newRun = rk => { const d = ROUTES[rk].dirs[0]; editRun({ id: uid(), route: rk, dir: d[0], from: d[2], to: d[3], status: 'planned', depart: today() + 'T08:00', hist: [] }); };
XNEW.cdz = () => newRun('cdz'); XNEW.lsn = () => newRun('lsn');

function editRun(r) {
  A.rDraft = clean(r); const R = ROUTES[r.route];
  openDrawer(dh(r.no ? 'Edit ' + esc(r.no) : 'Dispatch a truck · ' + esc(R.name)) + `<div class="db" id="rf"><div class="fg">
<label class="f">Direction<select class="inp" name="dir" id="rDir" autofocus>${opts(R.dirs.map(d => [d[0], d[1]]), r.dir)}</select></label><label class="f">From<input class="inp" name="from" id="rFrom" value="${esc(r.from || '')}" list="rplaces"></label><label class="f">To<input class="inp" name="to" id="rTo" value="${esc(r.to || '')}" list="rplaces"></label>
<label class="f">Departure (planned)<input class="inp" type="datetime-local" name="depart" value="${esc(r.depart || '')}"></label><label class="f">Status<select class="inp" name="status">${opts(Object.entries(RUN_ST).filter(([k]) => R.border || k !== 'border').map(([k, v]) => [k, v[0]]), r.status || 'planned')}</select></label></div>
<h3 class="fh">Truck &amp; people</h3><div class="fg"><label class="f">Our truck<select class="inp" name="veh">${vehOpts(r.veh)}</select></label><label class="f">…or truck reg (hired / other)<input class="inp" name="truckReg" value="${esc(r.truckReg || '')}" placeholder="e.g. BAF 4521"></label><label class="f">Trailer reg<input class="inp" name="trailer" value="${esc(r.trailer || '')}"></label>
<label class="f">Driver<select class="inp" name="drv">${drvOpts(r.drv)}</select></label><label class="f">…or driver name<input class="inp" name="drvName" value="${esc(r.drvName || '')}"></label><label class="f">Driver phone<input class="inp" type="tel" name="drvPhone" value="${esc(r.drvPhone || '')}" placeholder="097…"></label>
<label class="f">Responsible for the goods<input class="inp" name="resp" value="${esc(r.resp || '')}" list="rpeople" placeholder="Name"></label><label class="f">Their phone<input class="inp" type="tel" name="respPhone" value="${esc(r.respPhone || '')}"></label></div>
<h3 class="fh">Load</h3><div class="fg"><label class="f w2">Client (optional)<select class="inp" name="client">${clientOpts(r.client).replace('<option value="__new">+ Add a new client</option>', '').replace('Choose a client…', '— none —')}</select></label><label class="f w2">Cargo<input class="inp" name="cargo" value="${esc(r.cargo || '')}" placeholder="e.g. Copper cathodes, 32 t"></label><label class="f">Weight / volume<input class="inp" name="weight" value="${esc(r.weight || '')}"></label><label class="f w2">Linked trip / booking (for invoicing)<select class="inp" name="trip">${tripOpts(r.trip)}</select></label></div>
<h3 class="fh">ETA</h3><div class="fg"><label class="f">Hours on the road<input class="inp" type="number" step="0.5" min="0" name="hrs" value="${esc(r.hrs || '')}" placeholder="${hrsFor(r.route, r.dir)} (usual)"></label><label class="f">…or set the ETA yourself<input class="inp" type="datetime-local" name="etaSet" value="${esc(r.etaSet || '')}"></label><label class="f">Actually left<input class="inp" type="datetime-local" name="departed" value="${esc(r.departed || '')}"></label><label class="f">Actually arrived<input class="inp" type="datetime-local" name="arrived" value="${esc(r.arrived || '')}"></label></div>
<p class="small mut" style="margin:6px 0 0">Leave the hours empty to use the usual time for this route — it learns from your last trucks once three have arrived.</p>
${R.border ? `<h3 class="fh">Border &amp; customs</h3><div class="fg"><label class="f">Border post<select class="inp" name="border">${opts(BORDERS.map(b => [b, b]), r.border || 'Kasumbalesa')}</select></label><label class="f">Clearing agent<input class="inp" name="agent" value="${esc(r.agent || '')}" list="supl2"></label><label class="f">Customs / T1 ref<input class="inp" name="docRef" value="${esc(r.docRef || '')}"></label><label class="f">Reached border<input class="inp" type="datetime-local" name="borderIn" value="${esc(r.borderIn || '')}"></label><label class="f">Cleared border<input class="inp" type="datetime-local" name="borderOut" value="${esc(r.borderOut || '')}"></label></div>` : ''}
<div class="fg" style="margin-top:12px"><label class="f wf">Notes<textarea class="inp" name="notes">${esc(r.notes || '')}</textarea></label></div></div>
<datalist id="rplaces">${[...new Set([...R.places, ...S.runs.flatMap(x => [x.from, x.to])].filter(Boolean))].map(v => `<option value="${esc(v)}">`).join('')}</datalist><datalist id="rpeople">${nameOpts().map(v => `<option value="${esc(v)}">`).join('')}</datalist><datalist id="supl2">${supplierNames().map(v => `<option value="${esc(v)}">`).join('')}</datalist>
<div class="df"><span class="small mut" id="edMsg" role="alert"></span><span class="sp"></span><button class="btn" data-a="close">Cancel</button><button class="btn pri" data-a="fxrsave">${r.no ? 'Save' : 'Dispatch'}</button></div>`, true);
}
async function saveRun() {
  const f = form($('#rf')), x = { ...A.rDraft, ...f }, msg = t => $('#edMsg').textContent = t;
  if (!x.from || !x.to) return msg('Enter where the truck leaves from and where it goes.');
  if (!x.veh && !x.truckReg) return msg('Choose our truck or type the truck registration.');
  if (!x.depart) return msg('Enter the planned departure date and time.');
  if (x.arrived && x.departed && x.arrived < x.departed) return msg('Arrival can’t be before departure.');
  if (x.hrs !== '' && (+x.hrs <= 0 || +x.hrs > 720)) return msg('Hours on the road should be between 0.5 and 720.');
  x.hrs = fnum(x.hrs); x.truckReg = x.truckReg.toUpperCase(); x.trailer = x.trailer.toUpperCase();
  const prev = byId('runs', x.id); x.hist = x.hist || [];
  if (x.status === 'arrived' && !x.arrived) x.arrived = nowL();
  if (onRoad(x) && !x.departed) x.departed = nowL();
  if (!prev || prev.status !== x.status) x.hist.push({ at: nowL(), st: x.status, who: who() });
  const isNew = !x.no; if (isNew) x.no = runNo(x.route, x.depart.slice(0, 10));
  if (!await put('runs', x)) return;
  logIt((isNew ? 'Dispatched ' : 'Edited ') + runTruck(x) + ' ' + x.from + ' → ' + x.to, x.no); toast(x.no + ' saved'); viewRun(x.id);
}
function viewRun(id) { A.rview = id; openDrawer('<div id="rvw" style="display:contents"></div>', true); drawRun(); }
function drawRun() {
  const r = byId('runs', A.rview), box = $('#rvw'); if (!box) return; if (!r) { closeDrawer(); return; }
  const R = ROUTES[r.route], tt = runT(r), st = r.status || 'planned', v = byId('vehicles', r.veh), d = byId('drivers', r.drv), trip = r.trip && byId('trips', r.trip);
  const phoneD = r.drvPhone || d?.phone, msgR = `Hello ${r.resp || ''}, update on ${r.no}: truck ${runTruck(r)} ${r.from} → ${r.to} is ${RUN_ST[st][0].toLowerCase()}${r.loc ? ', last seen at ' + r.loc : ''}. ETA ${fDT(runEta(r))}. — ${S.settings.short}`;
  const next = { planned: [['loading', 'Mark loading'], ['road', 'Departed now']], loading: [['road', 'Departed now']], road: R.border && !r.borderOut ? [['border', 'At the border'], ['arrived', 'Arrived now']] : [['arrived', 'Arrived now']], border: [['road', 'Cleared the border'], ['arrived', 'Arrived now']] }[st] || [];
  const row = (k, val) => `<div class="list-row"><span class="mut" style="width:130px">${k}</span><span style="flex:1">${val}</span></div>`;
  box.innerHTML = dh(`<span class="num">${esc(r.no)}</span> · ${esc(runTruck(r))}`, `${pill(runSt(r))}<span class="small mut">${esc(R.name)} · ${esc(r.from)} → ${esc(r.to)}</span>`) +
    `<div class="df" style="border-top:0;border-bottom:1px solid var(--line);flex-wrap:wrap">${S.canWrite ? next.map(([k, n], i) => `<button class="btn ${i ? '' : 'pri'}" data-a="fxrstat" data-k="${k}">${ico('arrow')}${n}</button>`).join('') : ''}
${phoneD ? `<a class="btn" href="${esc(telLink(phoneD))}">${ico('phone')}Call driver</a>` : ''}${r.respPhone ? `<a class="btn" target="_blank" rel="noopener noreferrer" href="${esc(waLink(r.respPhone, msgR))}">${ico('wa')}Update ${esc(r.resp || 'responsible')}</a>` : ''}${safeUrl(v?.track) ? `<a class="btn" target="_blank" rel="noopener noreferrer" href="${esc(safeUrl(v.track))}">${ico('pin')}Live tracking</a>` : ''}${trip ? `<button class="btn" data-a="trip" data-id="${esc(trip.id)}">${ico('route')}${esc(trip.no)}</button>` : ''}
<span class="sp"></span>${S.role === 'admin' && !r.appr ? `<button class="btn" data-a="fxapprove" data-k="runs">${ico('check')}Approve</button>` : ''}${can('edit') ? `<button class="btn ghost" data-a="fxredit">${ico('edit')}Edit</button>` : ''}${S.canWrite && !['arrived', 'cancelled'].includes(st) ? '<button class="btn ghost bad" data-a="fxrstat" data-k="cancelled">Cancel</button>' : ''}${can('delete') ? `<button class="btn ghost bad" data-a="fxrdel">${ico('trash')}Delete</button>` : ''}</div>
<div class="db">${apprLine(r)}<div class="card pad" style="margin-bottom:16px"><div style="display:flex;gap:10px;align-items:baseline;flex-wrap:wrap"><b style="font-size:20px;color:${tcol(tt.c)}">${esc(tt.t)}</b><span class="mut">ETA ${fDT(runEta(r))}${r.etaSet ? ' (set by hand)' : ` (${+r.hrs || hrsFor(r.route, r.dir)} h on the road)`}</span></div>${onRoad(r) ? `<div class="meter" style="margin-top:10px"><i style="width:${Math.round(runPct(r) * 100)}%;${tt.late ? 'background:var(--bad)' : ''}"></i></div>` : ''}
${S.canWrite && !['arrived', 'cancelled'].includes(st) ? `<div class="fg" style="margin-top:14px;align-items:end"><label class="f w2">Where is the truck now?<input class="inp" id="rlocIn" placeholder="e.g. Kapiri Mposhi weighbridge" list="rplaces2"></label><label class="f w2">Note<input class="inp" id="rlocNote" placeholder="optional"></label><button class="btn pri" data-a="fxrloc">${ico('pin')}Update location</button></div><datalist id="rplaces2">${R.places.map(p => `<option value="${esc(p)}">`).join('')}</datalist>` : ''}</div>
<div class="grid g2" style="margin-bottom:16px"><div class="card pad"><div class="sec-h"><h2>Truck &amp; people</h2></div>${row('Truck', esc(runTruck(r)) + (v?.make ? ' · ' + esc(v.make) : '') + (r.trailer ? ' · trailer ' + esc(r.trailer) : ''))}${row('Driver', esc(runDriver(r)) + (phoneD ? ' · ' + esc(phoneD) : ''))}${row('Responsible', esc(r.resp || '—') + (r.respPhone ? ' · ' + esc(r.respPhone) : ''))}${row('Cargo', esc(r.cargo || '—') + (r.weight ? ' · ' + esc(r.weight) : ''))}${row('Client', r.client ? esc(clientName(r.client)) : '—')}</div>
<div class="card pad"><div class="sec-h"><h2>Timing</h2></div>${row('Planned departure', fDT(r.depart))}${row('Left', fDT(r.departed))}${row('ETA', fDT(runEta(r)))}${row('Arrived', fDT(r.arrived))}${runHours(r) ? row('Time on the road', runHours(r).toFixed(1) + ' h') : ''}${R.border ? row('Border', esc(r.border || '—') + (r.agent ? ' · agent ' + esc(r.agent) : '') + (r.docRef ? ' · ref ' + esc(r.docRef) : '')) + row('At the border', r.borderIn ? fDT(r.borderIn) + ' → ' + (r.borderOut ? fDT(r.borderOut) + ' (' + dur(toMs(r.borderOut) - toMs(r.borderIn)) + ')' : 'still there') : '—') : ''}</div></div>
<div class="card pad"><div class="sec-h"><h2>Timeline</h2></div>${(r.hist || []).length ? [...r.hist].reverse().map(h => `<div class="list-row"><span class="dot" style="background:var(--${h.loc ? 'info' : 'g'})"></span><div style="flex:1">${h.st ? `<b>${esc(RUN_ST[h.st]?.[0] || h.st)}</b>` : ''}${h.loc ? `${h.st ? ' · ' : ''}${ico('pin')} ${esc(h.loc)}` : ''}${h.note ? ` <span class="mut">— ${esc(h.note)}</span>` : ''}<div class="small mut">${fDT(h.at)}${h.who ? ' · ' + esc(h.who) : ''}</div></div></div>`).join('') : '<p class="mut">Nothing logged yet.</p>'}${r.notes ? `<p class="small mut">${esc(r.notes)}</p>` : ''}</div></div>`;
}
function apprLine(r) {
  const by = r.by && staffName(r.by);
  return `<div class="apprline">${r.appr ? `<span class="pill p-ok">${ico('check')} Approved by ${esc(r.appr.name || 'admin')} · ${fDT(r.appr.at)}</span>` : '<span class="pill p-warn">Not approved yet</span>'}${S.role === 'admin' && by ? `<span class="small mut">Entered by ${esc(by)}${r.createdAt ? ' · ' + fDT(fromMs(Date.parse(r.createdAt))) : ''}</span>` : ''}</div>`;
}
async function approve(col, id) {
  const r = byId(col, id); if (!r || S.role !== 'admin') return;
  if (await put(col, { ...clean(r), appr: { by: S.me, name: who(), at: nowL() } })) { logIt('Approved ' + (r.no || ''), r.no || ''); toast((r.no || 'Record') + ' approved'); return true; }
}
async function runStatus(k) {
  const r = byId('runs', A.rview); if (!r) return;
  if (k === 'cancelled' && !await confirmBox(`Cancel ${r.no}? It stays in the list as cancelled.`, 'Cancel trip', true)) return;
  const x = clean(r), n = nowL(); x.hist = x.hist || [];
  if (k === 'road' && !x.departed) x.departed = n;
  if (k === 'road' && r.status === 'border') x.borderOut = n;
  if (k === 'border') x.borderIn = n;
  if (k === 'arrived') { x.arrived = n; if (r.status === 'border' && !x.borderOut) x.borderOut = n; if (!x.departed) x.departed = x.depart; }
  x.status = k; x.hist.push({ at: n, st: k, who: who() });
  if (await put('runs', x)) { logIt(RUN_ST[k][0] + ' · ' + runTruck(x), x.no); drawRun(); }
}

/* ======================= YANGO CARS ======================= */
const YG_ST = { working: ['Working', 'p-ok'], off: ['Off today', 'p-mut'], workshop: ['In workshop', 'p-warn'], free: ['No driver', 'p-warn'], suspended: ['Suspended', 'p-bad'] };
const ygSt = c => { const s = YG_ST[c.status || 'working'] || YG_ST.working; return { t: s[0], c: s[1] }; };
const carReg = c => vehName(c.veh) || c.reg || '—';
const carCash = (id, f, t) => S.ycash.filter(x => x.car === id && !x.void && (!f || inP(x.date, f, t)));
const cashSum = L => ({ earned: sumBy(L, x => x.earned), handed: sumBy(L, x => x.handed), fuel: sumBy(L, x => x.fuel), trips: sumBy(L, x => x.trips), days: new Set(L.map(x => x.date)).size });
const carOpts = sel => S.yango.map(c => `<option value="${esc(c.id)}" ${c.id === sel ? 'selected' : ''}>${esc(carReg(c))}${c.driver ? ' · ' + esc(c.driver) : ''}</option>`).join('');
XV.yango = () => {
  const t = today(), ws = weekStart(t), [mf, mt] = period('month'), [f, to, lbl] = period();
  const cars = [...S.yango].sort((a, b) => carReg(a).localeCompare(carReg(b)));
  const W = cashSum(S.ycash.filter(x => !x.void && inP(x.date, ws, t))), Mo = cashSum(S.ycash.filter(x => !x.void && inP(x.date, mf, mt)));
  const Td = cashSum(S.ycash.filter(x => !x.void && x.date === t));
  const target = sumBy(cars.filter(c => c.status !== 'free'), c => c.target);
  const board = {}; S.ycash.filter(x => !x.void && inP(x.date, f, to)).forEach(x => { const k = (x.driver || '?') + '|' + x.car; (board[k] = board[k] || []).push(x); });
  const B = Object.entries(board).map(([k, L]) => ({ driver: k.split('|')[0], car: byId('yango', k.split('|')[1]), ...cashSum(L) })).sort((a, b) => b.earned - a.earned);
  const recent = [...S.ycash].filter(x => !x.void).sort((a, b) => b.date.localeCompare(a.date) || (b.createdAt || '').localeCompare(a.createdAt || '')).slice(0, 25);
  const quiet = !M() ? [] : cars.filter(c => c.status === 'working' && !S.ycash.some(x => x.car === c.id && !x.void && daysBetween(x.date, t) < 3));
  const carCard = c => { const w = cashSum(carCash(c.id, ws, t)), last = carCash(c.id).sort((a, b) => b.date.localeCompare(a.date))[0], tg = +c.target || 0;
    return `<div class="card pad fcard" data-a="fxycar" data-id="${esc(c.id)}" tabindex="0" role="button"><div class="sec-h" style="margin:0 0 4px"><b class="num">${esc(carReg(c))}</b><span class="sp"></span>${pill(ygSt(c))}</div><div class="small mut">${esc([c.make, c.colour].filter(Boolean).join(' · ') || 'Car')}</div>
<div style="margin-top:10px"><b>${esc(c.driver || 'No driver')}</b>${c.phone ? ` <span class="small mut">${esc(c.phone)}</span>` : ''}</div><div class="small" style="margin-top:4px">${ico('pin')} ${esc(c.loc || 'Location not set')}${c.locAt ? ` <span class="mut">· ${ago(c.locAt)}</span>` : ''}</div>
${!M() ? '' : `<div style="display:flex;justify-content:space-between;margin-top:12px" class="small"><span>This week cashed <b class="num">${money(w.earned)}</b></span><span class="mut">${w.days} day${w.days === 1 ? '' : 's'}</span></div>
${tg ? `<div class="meter" style="margin:6px 0 4px"><i style="width:${Math.min(100, Math.round(w.handed / tg * 100))}%"></i></div><div class="small mut">Handed in ${money(w.handed)} of ${money(tg)} weekly target</div>` : `<div class="small mut" style="margin-top:6px">Handed in ${money(w.handed)} this week</div>`}
<div class="small mut" style="margin-top:4px">${last ? 'Last cash-in ' + fDate(last.date) : 'No cash-ins yet'}</div>`}</div>`; };
  return topbar('Yango cars', `${M() ? `<button class="btn" data-a="fxcsv" data-k="yango">${ico('dl')}CSV</button>` : ''}<button class="btn" data-a="new" data-k="ycar">${ico('plus')}Add car</button><button class="btn pri" data-a="new" data-k="ycash">${ico('cash')}Record cash-in</button>`) +
    fbanner('yango', 'Ride-hailing fleet', 'Yango cars', 'Which car each driver has, where it is, and how much every driver is cashing.', [cars.length + ' car' + (cars.length === 1 ? '' : 's'), cars.filter(c => c.status === 'working').length + ' working now']) +
    (!M() ? `<div class="grid g4" style="margin-bottom:16px"><div class="card">${kpi('Cars working', `${cars.filter(c => c.status === 'working').length} / ${cars.length}`, cars.filter(c => c.status === 'workshop').length + ' in workshop')}</div><div class="card">${kpi('Without a driver', cars.filter(c => c.status === 'free').length, 'Ready to hand over')}</div><div class="card">${kpi('Off today', cars.filter(c => c.status === 'off').length, '')}</div><div class="card">${kpi('Suspended', cars.filter(c => c.status === 'suspended').length, '')}</div></div>` : '') +
    (!M() ? '' : `<div class="grid g4" style="margin-bottom:16px"><div class="card">${kpi('Cars working', `${cars.filter(c => c.status === 'working').length} / ${cars.length}`, cars.filter(c => c.status === 'workshop').length + ' in workshop')}</div><div class="card">${kpi('Drivers cashed today', money(Td.earned), `Handed in ${money(Td.handed)}`)}</div><div class="card">${kpi('Cashed this week', money(W.earned), target ? `Handed in ${money(W.handed)} of ${money(target)} target` : `Handed in ${money(W.handed)}`)}</div><div class="card">${kpi('Cashed this month', money(Mo.earned), `Handed in ${money(Mo.handed)} · fuel ${kmoney(Mo.fuel)}`)}</div></div>`) + `
${quiet.length ? `<div class="banner">${ico('alert')}<span>No cash-in for 3+ days: ${quiet.map(c => esc(carReg(c) + (c.driver ? ' (' + c.driver + ')' : ''))).join(', ')}</span></div>` : ''}
${cars.length ? `<div class="grid g3" style="margin-bottom:18px">${cars.map(carCard).join('')}</div>` : `<div class="card pad empty" style="margin-bottom:18px"><h3>No Yango cars yet</h3><p>Add each car with its driver, then record what the driver cashes every day.</p><button class="btn pri" data-a="new" data-k="ycar">${ico('plus')}Add car</button></div>`}
${!M() ? lockNote('Driver cash totals and earnings') : `<div class="card pad" style="margin-bottom:18px"><div class="sec-h"><h2>What each driver is cashing</h2><span class="sp"></span>${periodPicker()}</div>${B.length ? tbl(['Driver', 'Car', '>Days', '>Trips', '>Cashed', '>Per day', '>Handed in', '>Fuel', '>Kept by driver'], B.map(b => `<tr><td><b>${esc(b.driver)}</b></td><td>${esc(b.car ? carReg(b.car) : '—')}</td><td class="r">${b.days}</td><td class="r">${b.trips || '—'}</td><td class="r num nw"><b>${money(b.earned)}</b></td><td class="r num nw">${money(b.days ? b.earned / b.days : 0)}</td><td class="r num nw">${money(b.handed)}</td><td class="r num nw">${money(b.fuel)}</td><td class="r num nw">${money(b.earned - b.handed - b.fuel)}</td></tr>`), `<tr><td colspan="4">All drivers · ${esc(lbl)}</td><td class="r num nw">${money(sumBy(B, b => b.earned))}</td><td></td><td class="r num nw">${money(sumBy(B, b => b.handed))}</td><td class="r num nw">${money(sumBy(B, b => b.fuel))}</td><td class="r num nw">${money(sumBy(B, b => b.earned - b.handed - b.fuel))}</td></tr>`) : `<p class="mut">No cash-ins in ${esc(lbl.toLowerCase())}.</p>`}</div>
<div class="card pad"><div class="sec-h"><h2>Latest cash-ins</h2></div>${recent.length ? tbl(['Date', 'Car', 'Driver', '>Trips', '>Cashed', '>Handed in', '>Fuel', 'Paid via'], recent.map(x => `<tr class="row" data-a="fxcash" data-id="${esc(x.id)}" tabindex="0"><td class="nw">${fDate(x.date)}</td><td>${esc(byId('yango', x.car) ? carReg(byId('yango', x.car)) : '—')}</td><td>${esc(x.driver || '')}</td><td class="r">${esc(x.trips || '')}</td><td class="r num nw"><b>${money(x.earned)}</b></td><td class="r num nw">${money(x.handed)}</td><td class="r num nw">${money(x.fuel)}</td><td>${esc({ cash: 'Cash', momo: 'Mobile money', bank: 'Bank' }[x.method] || '')}</td></tr>`)) : '<p class="mut">Nothing recorded yet.</p>'}</div>`}`;
};
XNEW.ycar = () => editCar({ id: uid(), status: 'working', since: today(), hist: [] });
XNEW.ycash = car => editCash({ id: uid(), date: today(), car: (typeof car === 'string' && byId('yango', car)) ? car : (S.yango[0]?.id || ''), method: 'cash' });
function editCar(c) {
  A.cDraft = clean(c);
  openDrawer(dh(c.reg || c.veh ? 'Edit ' + esc(carReg(c)) : 'New Yango car') + `<div class="db" id="cf"><div class="fg">
<label class="f">Car reg<input class="inp" name="reg" value="${esc(c.reg || '')}" autofocus placeholder="e.g. BAK 1234"></label><label class="f">…or a car from Fleet<select class="inp" name="veh">${vehOpts(c.veh)}</select></label><label class="f">Make / model<input class="inp" name="make" value="${esc(c.make || '')}" placeholder="Toyota Axio"></label><label class="f">Colour<input class="inp" name="colour" value="${esc(c.colour || '')}"></label><label class="f">Year<input class="inp" name="year" value="${esc(c.year || '')}" inputmode="numeric"></label><label class="f">Status<select class="inp" name="status">${opts(Object.entries(YG_ST).map(([k, v]) => [k, v[0]]), c.status || 'working')}</select></label></div>
<h3 class="fh">Driver using it</h3><div class="fg"><label class="f w2">Driver name<input class="inp" name="driver" value="${esc(c.driver || '')}" list="ydrv"></label><label class="f">Phone<input class="inp" type="tel" name="phone" value="${esc(c.phone || '')}"></label><label class="f">Yango driver ID<input class="inp" name="yid" value="${esc(c.yid || '')}"></label><label class="f">Has the car since<input class="inp" type="date" name="since" value="${esc(c.since || '')}"></label><label class="f">Licence expires<input class="inp" type="date" name="licExp" value="${esc(c.licExp || '')}"></label><label class="f">Weekly target to hand in (K)<input class="inp" type="number" step="0.01" min="0" name="target" value="${esc(c.target || '')}"></label><label class="f">Odometer at handover<input class="inp" type="number" min="0" name="odo" value="${esc(c.odo || '')}"></label></div>
<h3 class="fh">Where it is</h3><div class="fg"><label class="f w2">Location / area<input class="inp" name="loc" value="${esc(c.loc || '')}" placeholder="e.g. Kabulonga, Lusaka"></label><label class="f wf">Notes<textarea class="inp" name="notes">${esc(c.notes || '')}</textarea></label></div>
${(c.hist || []).length ? `<h3 class="fh">Earlier drivers</h3>${c.hist.map(h => `<div class="list-row"><span style="flex:1"><b>${esc(h.driver)}</b></span><span class="small mut">${fDate(h.from)} → ${fDate(h.to)}</span></div>`).join('')}` : ''}</div>
<datalist id="ydrv">${[...new Set([...S.drivers.map(d => d.name), ...S.yango.map(y => y.driver)].filter(Boolean))].map(v => `<option value="${esc(v)}">`).join('')}</datalist>
<div class="df"><span class="small mut" id="edMsg" role="alert"></span><span class="sp"></span><button class="btn" data-a="close">Cancel</button><button class="btn pri" data-a="fxycsave">Save car</button></div>`, true);
}
async function saveCar() {
  const f = form($('#cf')), x = { ...A.cDraft, ...f }, prev = byId('yango', x.id);
  if (!x.reg && !x.veh) return $('#edMsg').textContent = 'Type the car registration or pick a car from Fleet.';
  if (x.target !== '' && +x.target < 0) return $('#edMsg').textContent = 'The weekly target can’t be negative.';
  x.reg = x.reg.toUpperCase(); x.target = fnum(x.target); x.odo = fnum(x.odo); x.hist = x.hist || [];
  if (!x.driver && x.status === 'working') x.status = 'free';
  if (prev && prev.driver && !same(prev.driver, x.driver)) { x.hist.push({ driver: prev.driver, from: prev.since || '', to: today() }); if (x.since === prev.since) x.since = today(); }
  if (!prev || prev.loc !== x.loc) x.locAt = x.loc ? nowL() : '';
  if (!await put('yango', x)) return;
  logIt((prev ? 'Edited' : 'Added') + ' Yango car ' + carReg(x), x.driver || ''); toast(carReg(x) + ' saved'); viewCar(x.id);
}
function viewCar(id) {
  const c = byId('yango', id); if (!c) return; A.yview = id; const t = today(), ws = weekStart(t), [mf, mt] = period('month');
  const W = cashSum(carCash(id, ws, t)), Mo = cashSum(carCash(id, mf, mt)), all = carCash(id).sort((a, b) => b.date.localeCompare(a.date));
  const msg = `Hello ${c.driver || ''}, this is ${S.settings.short} about car ${carReg(c)}.`;
  openDrawer(dh(esc(carReg(c)), `${pill(ygSt(c))}<span class="small mut">${esc([c.make, c.colour, c.year].filter(Boolean).join(' · '))}</span>`) +
    `<div class="df" style="border-top:0;border-bottom:1px solid var(--line);flex-wrap:wrap">${S.canWrite ? `<button class="btn pri" data-a="fxcashnew" data-id="${esc(id)}">${ico('cash')}Record cash-in</button>` : ''}${c.phone ? `<a class="btn" href="${esc(telLink(c.phone))}">${ico('phone')}Call</a><a class="btn" target="_blank" rel="noopener noreferrer" href="${esc(waLink(c.phone, msg))}">${ico('wa')}WhatsApp</a>` : ''}<span class="sp"></span>${can('edit') ? `<button class="btn ghost" data-a="fxyedit">${ico('edit')}Edit</button>` : ''}${can('delete') ? `<button class="btn ghost bad" data-a="fxycdel">${ico('trash')}Delete</button>` : ''}</div>
<div class="db">${!M() ? '' : `<div class="grid g3" style="margin-bottom:16px"><div class="card">${kpi('Cashed this week', money(W.earned), `${W.days} days · ${W.trips || 0} trips`)}</div><div class="card">${kpi('Handed in this week', money(W.handed), +c.target ? (W.handed >= +c.target ? 'Target reached' : money(+c.target - W.handed) + ' short of target') : 'No weekly target set')}</div><div class="card">${kpi('Cashed this month', money(Mo.earned), `Handed in ${money(Mo.handed)}`)}</div></div>`}
<div class="grid g2" style="margin-bottom:16px"><div class="card pad"><div class="sec-h"><h2>Driver</h2></div>${[['Name', esc(c.driver || '—')], ['Phone', esc(c.phone || '—')], ['Yango ID', esc(c.yid || '—')], ['Since', fDate(c.since)], ['Licence', c.licExp ? pill(dueTxt(c.licExp)) : '—'], ['Weekly target', c.target ? money(c.target) : '—']].map(([k, v]) => `<div class="list-row"><span class="mut" style="width:120px">${k}</span><span style="flex:1">${v}</span></div>`).join('')}</div>
<div class="card pad"><div class="sec-h"><h2>Location</h2></div><p style="margin:0 0 10px">${ico('pin')} <b>${esc(c.loc || 'Not set')}</b>${c.locAt ? ` <span class="small mut">· ${ago(c.locAt)}</span>` : ''}</p>${S.canWrite ? `<div class="fg" style="align-items:end"><label class="f w2">New location<input class="inp" id="ylocIn" placeholder="e.g. East Park Mall"></label><button class="btn" data-a="fxyloc">${ico('pin')}Update</button></div>` : ''}
${(c.hist || []).length ? `<div class="sec-h" style="margin-top:14px"><h2>Earlier drivers</h2></div>${c.hist.map(h => `<div class="list-row"><span style="flex:1">${esc(h.driver)}</span><span class="small mut">${fDate(h.from)} → ${fDate(h.to)}</span></div>`).join('')}` : ''}</div></div>
${!M() ? lockNote('Cash-ins for this car') + (c.notes ? `<p class="small mut">${esc(c.notes)}</p>` : '') + '</div>' : `<div class="card pad"><div class="sec-h"><h2>Cash-ins</h2></div>${all.length ? tbl(['Date', 'Driver', '>Trips', '>Cashed', '>Handed in', '>Fuel'], all.slice(0, 60).map(x => `<tr class="row" data-a="fxcash" data-id="${esc(x.id)}"><td class="nw">${fDate(x.date)}</td><td>${esc(x.driver || '')}</td><td class="r">${esc(x.trips || '')}</td><td class="r num nw">${money(x.earned)}</td><td class="r num nw">${money(x.handed)}</td><td class="r num nw">${money(x.fuel)}</td></tr>`)) : '<p class="mut">No cash-ins yet.</p>'}${c.notes ? `<p class="small mut">${esc(c.notes)}</p>` : ''}</div></div>`}`, true);
}
function editCash(x) {
  if (!S.yango.length) { toast('Add a Yango car first'); return XNEW.ycar(); }
  A.xDraft = clean(x);
  openDrawer(dh(x.createdAt ? 'Edit cash-in' : 'Record cash-in') + `<div class="db" id="xf"><p class="mut" style="margin-top:0">What the driver made on Yango and what they handed over.</p><div class="fg">
<label class="f w2">Car · driver<select class="inp" name="car" autofocus>${carOpts(x.car)}</select></label><label class="f">Date<input class="inp" type="date" name="date" value="${esc(x.date)}" max="${today()}"></label>
<label class="f">Cashed / earned (K)<input class="inp" type="number" step="0.01" min="0" name="earned" value="${esc(x.earned ?? '')}" inputmode="decimal"></label><label class="f">Handed to company (K)<input class="inp" type="number" step="0.01" min="0" name="handed" value="${esc(x.handed ?? '')}" inputmode="decimal"></label><label class="f">Fuel bought by driver (K)<input class="inp" type="number" step="0.01" min="0" name="fuel" value="${esc(x.fuel ?? '')}" inputmode="decimal"></label>
<label class="f">Trips done<input class="inp" type="number" min="0" step="1" name="trips" value="${esc(x.trips ?? '')}" inputmode="numeric"></label><label class="f">Hours online<input class="inp" type="number" min="0" step="0.5" name="hours" value="${esc(x.hours ?? '')}"></label><label class="f">Handed over by<select class="inp" name="method">${opts([['cash', 'Cash'], ['momo', 'Mobile money'], ['bank', 'Bank']], x.method || 'cash')}</select></label><label class="f wf">Note<input class="inp" name="note" value="${esc(x.note || '')}"></label></div></div>
<div class="df"><span class="small mut" id="edMsg" role="alert"></span>${x.createdAt && can('delete') ? `<button class="btn ghost bad" data-a="fxcashdel">${ico('trash')}Delete</button>` : ''}<span class="sp"></span><button class="btn" data-a="close">Cancel</button><button class="btn pri" data-a="fxcashsave">Save</button></div>`);
}
async function saveCash() {
  const f = form($('#xf')), x = { ...A.xDraft, ...f }, msg = t => $('#edMsg').textContent = t, c = byId('yango', x.car);
  if (!c) return msg('Choose the car.');
  if (!x.date || x.date > today()) return msg('Choose a date that is not in the future.');
  ['earned', 'handed', 'fuel', 'trips', 'hours'].forEach(k => x[k] = x[k] === '' ? 0 : +x[k]);
  if (['earned', 'handed', 'fuel', 'trips', 'hours'].some(k => !(x[k] >= 0) || x[k] > 1e7)) return msg('Amounts must be zero or more.');
  if (!x.earned && !x.handed) return msg('Enter what the driver cashed or handed in.');
  x.driver = x.driver && A.xDraft.createdAt ? x.driver : (c.driver || '');
  if (!await put('ycash', x)) return;
  logIt('Yango cash-in ' + money(x.earned) + ' · ' + carReg(c), x.driver); toast('Cash-in saved'); if (A.tab === 'yango' && A.yview === c.id) viewCar(c.id); else closeDrawer();
}

/* ======================= HIRED TRUCKS ======================= */
const HBASIS = [['trip', 'per trip'], ['day', 'per day'], ['week', 'per week'], ['month', 'per month'], ['tonne', 'per tonne'], ['km', 'per km']];
const hireTotal = h => r2(+h.agreed || (+h.rate || 0) * (+h.qty || 1));
const hireFx = h => h.currency && h.currency !== 'ZMW' ? (+h.fx || S.settings.usdRate || 1) : 1;
function hireNo(date) { const pre = 'HIR-' + (date || today()).slice(0, 4) + '-'; let m = 0; S.hires.forEach(h => { if (h.no && h.no.startsWith(pre)) m = Math.max(m, parseInt(h.no.slice(pre.length)) || 0); }); return pre + String(m + 1).padStart(4, '0'); }
function hState(h) {
  const total = hireTotal(h), paid = sumBy(h.pays || [], p => p.amount), bal = r2(total - paid), t = today();
  let cum = 0, next = null; for (const p of [...(h.plan || [])].sort((a, b) => a.date.localeCompare(b.date))) { cum = r2(cum + +p.amount); if (cum > paid + 0.004) { next = { date: p.date, amount: r2(cum - paid) }; break; } }
  if (!next && bal > 0.004) next = { date: h.payBy || '', amount: bal };
  if (h.status === 'cancelled') return { total, paid, bal, next: null, k: 'cancelled', t: 'Cancelled', c: 'p-mut' };
  if (bal <= 0.004 && total > 0) return { total, paid, bal: 0, next: null, k: 'paid', t: 'Paid off', c: 'p-ok' };
  if (next && next.date && next.date < t) return { total, paid, bal, next, k: 'overdue', t: 'Payment overdue', c: 'p-bad' };
  if (next && next.date && daysBetween(t, next.date) <= 7) return { total, paid, bal, next, k: 'soon', t: 'Payment due soon', c: 'p-warn' };
  return { total, paid, bal, next, k: 'open', t: paid ? 'Part-paid' : 'Owing', c: 'p-info' };
}
const hireTrips = h => S.trips.filter(t => t.hired && h.reg && same(t.hireReg, h.reg));
XV.hires = () => {
  const t = today(), [mf, mt] = period('month'), q = A.q.toLowerCase();
  const H = S.hires.map(h => ({ h, s: hState(h) }));
  const open = H.filter(x => x.s.bal > 0 && x.s.k !== 'cancelled'), owe = r2(sumBy(open, x => x.s.bal * hireFx(x.h)));
  const due7 = open.filter(x => x.s.next && x.s.next.date && daysBetween(t, x.s.next.date) <= 7), od = open.filter(x => x.s.k === 'overdue');
  const paidM = sumBy(S.hires.flatMap(h => (h.pays || []).filter(p => inP(p.date, mf, mt)).map(p => +p.amount * hireFx(h))), v => v);
  const F = A.hireFilt;
  let L = H.filter(x => F === 'all' ? true : F === 'open' ? x.s.k !== 'cancelled' && (x.s.bal > 0 || (x.h.status || 'active') === 'active') : F === 'overdue' ? x.s.k === 'overdue' : F === 'paid' ? x.s.k === 'paid' : x.s.k === 'cancelled');
  if (q) L = L.filter(x => [x.h.no, x.h.reg, x.h.owner, x.h.driver, x.h.purpose, x.h.type].join(' ').toLowerCase().includes(q));
  L.sort((a, b) => (a.s.next?.date || '9999').localeCompare(b.s.next?.date || '9999') || (b.h.start || '').localeCompare(a.h.start || ''));
  const byOwner = {}; H.filter(x => x.s.k !== 'cancelled').forEach(x => { const o = (x.h.owner || '—').trim(); const r = byOwner[o] = byOwner[o] || { o, n: 0, total: 0, paid: 0, bal: 0 }; const k = hireFx(x.h); r.n++; r.total += x.s.total * k; r.paid += x.s.paid * k; r.bal += x.s.bal * k; });
  const owners = Object.values(byOwner).sort((a, b) => b.bal - a.bal);
  const upcoming = open.filter(x => x.s.next).sort((a, b) => (a.s.next.date || '9999').localeCompare(b.s.next.date || '9999')).slice(0, 8);
  return topbar('Hired trucks', `<button class="btn" data-a="fxcsv" data-k="hires">${ico('dl')}CSV</button><button class="btn pri" data-a="new" data-k="hire">${ico('plus')}Hire a truck</button>`) +
    fbanner('hires', 'Subcontracted fleet', 'Hired trucks', 'Every truck you hired, what you agreed to pay, what you have paid and when the next payment is due.', [S.hires.filter(h => (h.status || 'active') === 'active').length + ' on hire now', open.length + ' still owed']) +
    `<div class="grid g4" style="margin-bottom:16px"><div class="card">${kpi('You owe transporters', money(owe), open.length + ' hire' + (open.length === 1 ? '' : 's') + ' not fully paid')}</div><div class="card">${kpi('Due in the next 7 days', money(sumBy(due7, x => x.s.next.amount * hireFx(x.h))), due7.length + ' payment' + (due7.length === 1 ? '' : 's'))}</div><div class="card ${od.length ? 'kbad' : ''}">${kpi('Overdue', money(sumBy(od, x => x.s.next.amount * hireFx(x.h))), od.length ? od.length + ' late — pay these first' : 'Nothing late')}</div><div class="card">${kpi('Paid this month', money(paidM), 'To all transporters')}</div></div>
<div class="grid g21" style="margin-bottom:18px"><div class="card pad"><div class="sec-h"><h2>Payments coming up</h2></div>${upcoming.length ? upcoming.map(x => { const n = x.s.next.date ? daysBetween(t, x.s.next.date) : null; return `<div class="list-row" style="cursor:pointer" data-a="fxhire" data-id="${esc(x.h.id)}"><span class="dot" style="background:var(--${n !== null && n < 0 ? 'bad' : n !== null && n <= 7 ? 'warn' : 'info'})"></span><div style="flex:1"><b>${esc(x.h.reg || '?')}</b> · ${esc(x.h.owner || '')}<div class="small mut">${x.s.next.date ? (n < 0 ? 'Overdue since ' + fDate(x.s.next.date) : n === 0 ? 'Due today' : 'Due ' + fDate(x.s.next.date) + ' · in ' + n + ' day' + (n === 1 ? '' : 's')) : 'No pay date set'}</div></div><b class="num nw">${money(x.s.next.amount, x.h.currency)}</b></div>`; }).join('') : '<div class="empty" style="padding:20px">Nothing owed. 👍</div>'}</div>
<div class="card pad"><div class="sec-h"><h2>By transporter</h2></div>${owners.length ? owners.map(o => `<div class="list-row"><div style="flex:1"><b>${esc(o.o)}</b><div class="small mut">${o.n} hire${o.n === 1 ? '' : 's'} · paid ${money(o.paid)} of ${money(o.total)}</div></div><b class="num nw" style="color:${o.bal > 0 ? 'var(--warn)' : 'inherit'}">${money(o.bal)}</b></div>`).join('') : '<p class="mut">No hires yet.</p>'}</div></div>
<div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:14px;align-items:center"><label class="search">${ico('search')}<input class="inp" id="q" placeholder="Search reg, transporter, driver…" value="${esc(A.q)}" aria-label="Search hired trucks"></label>${seg('fxhfilt', [['open', 'Open'], ['overdue', 'Overdue'], ['paid', 'Paid off'], ['cancelled', 'Cancelled'], ['all', 'All']], F)}</div>
<div class="card" style="padding:4px">${L.length ? tbl(['Truck', 'Transporter', 'Job', 'Hire period', '>Agreed', '>Paid', '>Balance', 'Next payment', 'Status'], L.map(({ h, s }) => `<tr class="row" data-a="fxhire" data-id="${esc(h.id)}" tabindex="0"><td><b>${esc(h.reg || '—')}</b><div class="small mut num">${esc(h.no)}${h.type ? ' · ' + esc(h.type) : ''}</div></td><td>${esc(h.owner || '—')}</td><td>${esc(h.purpose || '')}</td><td class="nw">${fDate(h.start)}${h.end ? ' → ' + fDate(h.end) : ''}</td><td class="r num nw">${money(s.total, h.currency)}</td><td class="r num nw">${money(s.paid, h.currency)}</td><td class="r num nw"><b>${money(s.bal, h.currency)}</b></td><td class="nw">${s.next ? (s.next.date ? fDate(s.next.date) : 'No date') + `<div class="small mut">${money(s.next.amount, h.currency)}</div>` : '—'}</td><td>${pill(s)}</td></tr>`)) : `<div class="empty"><h3>No hired trucks ${A.q || F !== 'all' ? 'match' : 'yet'}</h3><p>Record a hired truck with what you agreed to pay and when, then tick off payments as you make them.</p><button class="btn pri" data-a="new" data-k="hire">${ico('plus')}Hire a truck</button></div>`}</div>`;
};
XNEW.hire = () => editHire({ id: uid(), start: today(), basis: 'trip', qty: 1, currency: 'ZMW', fx: S.settings.usdRate, status: 'active', pays: [], plan: [], inst: 1, every: 'month' });
function editHire(h) {
  A.hDraft = clean(h);
  openDrawer(dh(h.no ? 'Edit ' + esc(h.no) : 'Hire a truck') + `<div class="db" id="hf"><div class="fg">
<label class="f w2">Transporter / owner<input class="inp" name="owner" value="${esc(h.owner || '')}" list="supl3" autofocus></label><label class="f">Owner phone<input class="inp" type="tel" name="ownerPhone" value="${esc(h.ownerPhone || '')}"></label><label class="f">Status<select class="inp" name="status">${opts([['active', 'On hire'], ['done', 'Returned'], ['cancelled', 'Cancelled']], h.status || 'active')}</select></label>
<label class="f">Truck reg<input class="inp" name="reg" value="${esc(h.reg || '')}" placeholder="e.g. BAF 4521"></label><label class="f">Trailer reg<input class="inp" name="trailer" value="${esc(h.trailer || '')}"></label><label class="f">Type<select class="inp" name="type">${opts(['Truck', 'Flatbed', 'Tipper', 'Tanker', 'Side-tipper', 'Lowbed', 'Box body', 'Other'].map(x => [x, x]), h.type || 'Truck')}</select></label>
<label class="f">Their driver<input class="inp" name="driver" value="${esc(h.driver || '')}"></label><label class="f">Driver phone<input class="inp" type="tel" name="driverPhone" value="${esc(h.driverPhone || '')}"></label><label class="f w2">Job / route<input class="inp" name="purpose" value="${esc(h.purpose || '')}" placeholder="e.g. Lubumbashi → Lusaka, copper"></label>
<label class="f">Hired from<input class="inp" type="date" name="start" value="${esc(h.start || '')}"></label><label class="f">Hired until<input class="inp" type="date" name="end" value="${esc(h.end || '')}"></label><label class="f">Their insurance expires<input class="inp" type="date" name="insExp" value="${esc(h.insExp || '')}"></label></div>
<h3 class="fh">What you pay</h3><div class="fg"><label class="f">Charged<select class="inp" name="basis">${opts(HBASIS, h.basis || 'trip')}</select></label><label class="f">Rate<input class="inp" type="number" step="0.01" min="0" name="rate" value="${esc(h.rate ?? '')}"></label><label class="f">How many (trips / days…)<input class="inp" type="number" step="any" min="0" name="qty" value="${esc(h.qty ?? 1)}"></label><label class="f">Currency<select class="inp" name="currency">${opts([['ZMW', 'ZMW'], ['USD', 'USD'], ['ZAR', 'ZAR']], h.currency || 'ZMW')}</select></label><label class="f">Rate to ZMW<input class="inp" type="number" step="0.0001" min="0" name="fx" value="${esc(h.fx || S.settings.usdRate)}"></label><label class="f">…or agreed total<input class="inp" type="number" step="0.01" min="0" name="agreed" value="${esc(h.agreed ?? '')}" placeholder="optional"></label></div>
<div class="small" id="hTot" style="margin:8px 0 0"></div>
<h3 class="fh">When you pay</h3><div class="fg"><label class="f">First / only payment due<input class="inp" type="date" name="payBy" value="${esc(h.payBy || '')}"></label><label class="f">Split into<select class="inp" name="inst">${opts([1, 2, 3, 4, 6, 8, 12].map(n => [String(n), n === 1 ? 'One payment' : n + ' payments']), String(h.inst || 1))}</select></label><label class="f">Every<select class="inp" name="every">${opts([['week', 'Week'], ['2week', '2 weeks'], ['month', 'Month']], h.every || 'month')}</select></label><label class="f wf">Notes<textarea class="inp" name="notes">${esc(h.notes || '')}</textarea></label></div></div>
<datalist id="supl3">${supplierNames().map(v => `<option value="${esc(v)}">`).join('')}</datalist>
<div class="df"><span class="small mut" id="edMsg" role="alert"></span><span class="sp"></span><button class="btn" data-a="close">Cancel</button><button class="btn pri" data-a="fxhsave">Save</button></div>`, true);
  hTotal();
}
function hTotal() { const el = $('#hTot'); if (!el) return; const f = form($('#hf')); const tot = hireTotal(f), n = +f.inst || 1; el.innerHTML = tot ? `Total <b class="num">${money(tot, f.currency)}</b>${n > 1 ? ` · ${n} payments of about <b class="num">${money(tot / n, f.currency)}</b>` : ''}${f.currency !== 'ZMW' ? ` · ≈ ${money(tot * (+f.fx || 1))}` : ''}` : '<span class="mut">Enter the rate or the agreed total.</span>'; }
function makePlan(h) {
  const tot = hireTotal(h), n = Math.max(1, +h.inst || 1); if (!h.payBy || !tot) return [];
  const step = d => h.every === 'week' ? addDays(d, 7) : h.every === '2week' ? addDays(d, 14) : addMonths(d, 1);
  const each = r2(Math.floor(tot / n * 100) / 100); const P = []; let d = h.payBy;
  for (let i = 0; i < n; i++) { P.push({ date: d, amount: i === n - 1 ? r2(tot - each * (n - 1)) : each }); d = step(d); }
  return P;
}
async function saveHire() {
  const f = form($('#hf')), x = { ...A.hDraft, ...f }, msg = t => $('#edMsg').textContent = t;
  if (!x.owner) return msg('Enter who you hired the truck from.');
  if (!x.reg) return msg('Enter the truck registration.');
  ['rate', 'qty', 'fx', 'agreed', 'inst'].forEach(k => x[k] = fnum(x[k]));
  if (['rate', 'qty', 'agreed'].some(k => x[k] !== '' && !(x[k] >= 0))) return msg('Amounts can’t be negative.');
  if (!hireTotal(x)) return msg('Enter the rate or the agreed total.');
  if (x.end && x.start && x.end < x.start) return msg('“Hired until” can’t be before “Hired from”.');
  if (hireTotal(x) < sumBy(x.pays || [], p => p.amount) - 0.004) return msg('The total is less than what you have already paid.');
  x.reg = x.reg.toUpperCase(); x.trailer = (x.trailer || '').toUpperCase(); x.plan = makePlan(x);
  const isNew = !x.no; if (isNew) x.no = hireNo(x.start);
  if (!await put('hires', x)) return;
  logIt((isNew ? 'Hired truck ' : 'Edited hire ') + x.reg + ' from ' + x.owner, x.no); toast(x.no + ' saved'); viewHire(x.id);
}
function viewHire(id) {
  const h = byId('hires', id); if (!h) return closeDrawer(); A.hview = id; const s = hState(h), T = hireTrips(h), pays = [...(h.pays || [])].sort((a, b) => b.date.localeCompare(a.date));
  let cum = 0; const paid = s.paid; const plan = [...(h.plan || [])].sort((a, b) => a.date.localeCompare(b.date)).map(p => { cum = r2(cum + +p.amount); return { ...p, done: cum <= paid + 0.004 }; });
  const tripCostSum = sumBy(T, t => t.hireCost);
  openDrawer(dh(`<span class="num">${esc(h.no)}</span> · ${esc(h.reg)}`, `${pill(s)}<span class="small mut">${esc(h.owner || '')}${h.purpose ? ' · ' + esc(h.purpose) : ''}</span>`) +
    `<div class="df" style="border-top:0;border-bottom:1px solid var(--line);flex-wrap:wrap">${h.ownerPhone ? `<a class="btn" href="${esc(telLink(h.ownerPhone))}">${ico('phone')}Call owner</a><a class="btn" target="_blank" rel="noopener noreferrer" href="${esc(waLink(h.ownerPhone, `Hello ${h.owner || ''}, about your truck ${h.reg} (${h.no}) with ${S.settings.short}.`))}">${ico('wa')}WhatsApp owner</a>` : ''}${h.driverPhone ? `<a class="btn" href="${esc(telLink(h.driverPhone))}">${ico('phone')}Call driver</a>` : ''}<span class="sp"></span>${S.canWrite ? `<button class="btn ghost" data-a="fxhedit">${ico('edit')}Edit</button>` : ''}${can('delete') ? `<button class="btn ghost bad" data-a="fxhdel">${ico('trash')}Delete</button>` : ''}</div>
<div class="db"><div class="grid g4" style="margin-bottom:16px"><div class="card">${kpi('Agreed', money(s.total, h.currency), (HBASIS.find(b => b[0] === h.basis) || [, ''])[1] && !+h.agreed ? `${h.qty || 1} × ${money(h.rate, h.currency)} ${HBASIS.find(b => b[0] === h.basis)[1]}` : 'Fixed total')}</div><div class="card">${kpi('Paid', money(s.paid, h.currency), (h.pays || []).length + ' payment' + ((h.pays || []).length === 1 ? '' : 's'))}</div><div class="card">${kpi('Balance', money(s.bal, h.currency), h.currency !== 'ZMW' && s.bal ? '≈ ' + money(s.bal * hireFx(h)) : '')}</div><div class="card ${s.k === 'overdue' ? 'kbad' : ''}">${kpi('Next payment', s.next ? money(s.next.amount, h.currency) : '—', s.next ? (s.next.date ? fDate(s.next.date) : 'No date set') : 'Nothing due')}</div></div>
<div class="meter" style="margin-bottom:16px" role="img" aria-label="Paid ${Math.round(s.total ? s.paid / s.total * 100 : 0)} percent"><i style="width:${s.total ? Math.min(100, Math.round(s.paid / s.total * 100)) : 0}%"></i></div>
${S.canWrite && s.bal > 0 && s.k !== 'cancelled' ? `<div class="card pad" style="margin-bottom:16px"><div class="sec-h"><h2>Record a payment</h2></div><div class="fg" id="hpf" style="align-items:end"><label class="f">Date<input class="inp" type="date" name="date" value="${today()}" max="${today()}"></label><label class="f">Amount (${esc(h.currency || 'ZMW')})<input class="inp" type="number" step="0.01" min="0" name="amount" value="${s.next ? s.next.amount : s.bal}"></label><label class="f">Paid from<select class="inp" name="method">${payFrom('bank')}</select></label><label class="f">Reference<input class="inp" name="ref" placeholder="e.g. bank ref"></label>
<label class="f wf" style="flex-direction:row;align-items:center;gap:10px"><input type="checkbox" name="books" ${tripCostSum ? '' : 'checked'} style="width:20px;height:20px">Also record it as an expense in the books (subcontracted transport)</label>${tripCostSum ? `<p class="small" style="color:var(--warn);margin:0">Trips with this truck already put ${money(tripCostSum)} in the books as a bill — leave the box empty so it isn’t counted twice.</p>` : ''}<span class="small mut" id="hpMsg" role="alert"></span><button class="btn pri" data-a="fxhpay">${ico('cash')}Save payment</button></div></div>` : ''}
<div class="grid g2" style="margin-bottom:16px"><div class="card pad"><div class="sec-h"><h2>Payment plan</h2></div>${plan.length ? plan.map(p => `<div class="list-row"><span class="dot" style="background:var(--${p.done ? 'ok' : p.date < today() ? 'bad' : 'warn'})"></span><span style="flex:1">${fDate(p.date)}${p.done ? ' · <span class="small" style="color:var(--ok)">paid</span>' : p.date < today() ? ' · <span class="small" style="color:var(--bad)">overdue</span>' : ''}</span><b class="num">${money(p.amount, h.currency)}</b></div>`).join('') : '<p class="mut">No pay date set. Edit the hire to add one.</p>'}</div>
<div class="card pad"><div class="sec-h"><h2>Payments made</h2></div>${pays.length ? pays.map(p => `<div class="list-row"><span style="flex:1">${fDate(p.date)}<div class="small mut">${esc((PAY[p.method] || PAY.bank)[1])}${p.ref ? ' · ' + esc(p.ref) : ''}${p.exp ? ' · in the books' : ''}</div></span><b class="num">${money(p.amount, h.currency)}</b>${can('delete') ? `<button class="btn ib ghost bad" data-a="fxhpaydel" data-id="${esc(p.id)}" aria-label="Remove payment of ${esc(money(p.amount, h.currency))}">${ico('x')}</button>` : ''}</div>`).join('') : '<p class="mut">Nothing paid yet.</p>'}</div></div>
<div class="grid g2"><div class="card pad"><div class="sec-h"><h2>Truck</h2></div>${[['Truck', esc(h.reg) + (h.trailer ? ' · trailer ' + esc(h.trailer) : '') + (h.type ? ' · ' + esc(h.type) : '')], ['Owner', esc(h.owner || '—') + (h.ownerPhone ? ' · ' + esc(h.ownerPhone) : '')], ['Driver', esc(h.driver || '—') + (h.driverPhone ? ' · ' + esc(h.driverPhone) : '')], ['On hire', fDate(h.start) + (h.end ? ' → ' + fDate(h.end) : ' → open')], ['Insurance', h.insExp ? pill(dueTxt(h.insExp)) : '—']].map(([k, v]) => `<div class="list-row"><span class="mut" style="width:110px">${k}</span><span style="flex:1">${v}</span></div>`).join('')}${h.notes ? `<p class="small mut">${esc(h.notes)}</p>` : ''}</div>
<div class="card pad"><div class="sec-h"><h2>Trips with this truck</h2></div>${T.length ? T.map(t => `<div class="list-row" style="cursor:pointer" data-a="trip" data-id="${esc(t.id)}"><span style="flex:1"><b>${esc(t.no)}</b> · ${esc(t.from)} → ${esc(t.to)}<div class="small mut">${fDate(t.date)} · ${esc(clientName(t.client))}</div></span><span class="num">${money(t.hireCost || 0)}</span></div>`).join('') : '<p class="mut">No trips booked with this truck reg yet.</p>'}</div></div></div>`, true);
}
async function hirePay() {
  const h = byId('hires', A.hview); if (!h) return; const f = form($('#hpf')), s = hState(h), msg = t => $('#hpMsg').textContent = t;
  if (A.payLock && Date.now() - A.payLock < 2500) return;
  const amt = r2(+f.amount); if (!(amt > 0)) return msg('Enter the amount paid.'); if (amt > s.bal + 0.004) return msg(`That is more than the balance of ${money(s.bal, h.currency)}.`);
  if (!f.date || f.date > today()) return msg('Choose a date that is not in the future.');
  A.payLock = Date.now(); const btn = $('[data-a=fxhpay]'); if (btn) btn.disabled = true;
  const p = { id: uid(), date: f.date, amount: amt, method: f.method, ref: f.ref };
  if (f.books) { const eid = uid(); if (await put('expenses', { id: eid, date: f.date, cat: '5130', vendor: h.owner, desc: `Hired truck ${h.reg} · ${h.no}${h.currency !== 'ZMW' ? ` (${money(amt, h.currency)})` : ''}`, amount: r2(amt * hireFx(h)), vat: 0, paidFrom: f.method, ref: f.ref || h.no, hirePay: h.id })) p.exp = eid; }
  const ok = await put('hires', { ...clean(h), pays: [...(h.pays || []), p] });
  A.payLock = Date.now();
  if (ok) { logIt('Paid ' + money(amt, h.currency) + ' for hired truck ' + h.reg, h.no); toast('Payment saved'); viewHire(h.id); } else if (btn) btn.disabled = false;
}

/* ======================= CSV ======================= */
function fleetCsv(k) {
  let rows;
  if (k === 'cdz' || k === 'lsn') rows = [['No', 'Direction', 'From', 'To', 'Truck', 'Trailer', 'Driver', 'Responsible', 'Phone', 'Client', 'Cargo', 'Planned departure', 'Left', 'ETA', 'Arrived', 'Hours', 'Status', 'Location', 'Border', 'Agent', 'Customs ref'],
    ...S.runs.filter(r => r.route === k).sort((a, b) => (a.depart || '').localeCompare(b.depart || '')).map(r => [r.no, dirName(r), r.from, r.to, runTruck(r), r.trailer, runDriver(r), r.resp, r.respPhone, r.client ? clientName(r.client) : '', r.cargo, r.depart, r.departed, runEta(r), r.arrived, runHours(r) ? runHours(r).toFixed(1) : '', RUN_ST[r.status || 'planned'][0], r.loc, r.border, r.agent, r.docRef])];
  if (k === 'yango') rows = [['Date', 'Car', 'Driver', 'Trips', 'Hours', 'Cashed', 'Handed in', 'Fuel', 'Kept by driver', 'Paid via', 'Note'], ...S.ycash.filter(x => !x.void).sort((a, b) => a.date.localeCompare(b.date)).map(x => { const c = byId('yango', x.car); return [x.date, c ? carReg(c) : '', x.driver, x.trips, x.hours, x.earned, x.handed, x.fuel, r2(x.earned - x.handed - x.fuel), x.method, x.note]; })];
  if (k === 'hires') rows = [['No', 'Truck', 'Transporter', 'Driver', 'Job', 'From', 'Until', 'Currency', 'Agreed', 'Paid', 'Balance', 'Next payment', 'Next amount', 'Status'], ...S.hires.map(h => { const s = hState(h); return [h.no, h.reg, h.owner, h.driver, h.purpose, h.start, h.end, h.currency, s.total, s.paid, s.bal, s.next?.date || '', s.next?.amount || '', s.t]; })];
  if (rows) saveFile(`platinum-express-${k}-${today()}.csv`, csv(rows));
}

/* ======================= ALERTS ======================= */
const _alertsF = alerts;
alerts = function () {
  const out = _alertsF(), t = today();
  S.runs.forEach(r => { const tt = runT(r); if (tt.late && !tt.done && r.status !== 'cancelled') out.push({ lvl: 'bad', grp: 'Trucks on the road', text: `${runTruck(r)} · ${r.from} → ${r.to} · ${tt.t.toLowerCase()}`, go: ['fxrun', r.id] }); });
  if (M()) S.hires.forEach(h => { const s = hState(h); if (s.next && s.next.date && s.k !== 'cancelled') { const n = daysBetween(t, s.next.date); if (n <= 3) out.push({ lvl: n < 0 ? 'bad' : 'warn', grp: 'Hired trucks', text: `${h.reg} · ${h.owner} · ${money(s.next.amount, h.currency)} ${n < 0 ? 'overdue since ' + fDate(s.next.date) : n === 0 ? 'due today' : 'due in ' + n + ' day' + (n === 1 ? '' : 's')}`, go: ['fxhire', h.id] }); }
    if (h.insExp && (h.status || 'active') === 'active') { const n = daysBetween(t, h.insExp); if (n <= 14) out.push({ lvl: n < 0 ? 'bad' : 'warn', grp: 'Hired trucks', text: `${h.reg} · owner's insurance ${n < 0 ? 'expired' : 'expires in ' + n + ' days'}`, go: ['fxhire', h.id] }); } });
  S.yango.forEach(c => { if (M() && c.status === 'working' && !S.ycash.some(x => x.car === c.id && !x.void && daysBetween(x.date, t) < 3)) out.push({ lvl: 'warn', grp: 'Yango cars', text: `${carReg(c)} · ${c.driver || 'driver'} has not cashed in for 3+ days`, go: ['fxycar', c.id] });
    if (c.licExp && c.driver) { const n = daysBetween(t, c.licExp); if (n <= 30) out.push({ lvl: n < 0 ? 'bad' : 'warn', grp: 'Yango cars', text: `${c.driver} · driving licence ${n < 0 ? 'expired' : 'expires in ' + n + ' days'}`, go: ['fxycar', c.id] }); } });
  return out;
};

/* ======================= actions ======================= */
const _renderF = render;
render = function () { _renderF(); if (A.rview && $('#rvw') && $('#drawer').classList.contains('on')) drawRun(); };
Object.assign(XACT, {
  fxrun: b => { A.yview = null; A.hview = null; viewRun(b.dataset.id); },
  fxrsave: () => saveRun(),
  fxapprove: async b => { const col = b.dataset.k, id = b.dataset.id || (col === 'runs' ? A.rview : A.tview); if (await approve(col, id)) { if (col === 'runs' && A.rview === id) drawRun(); else render(); } },
  fxredit: () => { const r = byId('runs', A.rview); if (r) { A.rview = null; editRun(r); } },
  fxrstat: b => runStatus(b.dataset.k),
  fxrloc: async () => { const r = byId('runs', A.rview), loc = $('#rlocIn')?.value.trim(), note = $('#rlocNote')?.value.trim(); if (!r) return; if (!loc) { toast('Type where the truck is now'); $('#rlocIn')?.focus(); return; } const x = clean(r), n = nowL(); x.loc = loc.slice(0, 120); x.locAt = n; x.hist = [...(x.hist || []), { at: n, loc: x.loc, note: (note || '').slice(0, 200), who: who() }]; if (await put('runs', x)) { toast('Location updated'); drawRun(); } },
  fxrdel: async () => { const r = byId('runs', A.rview); if (r && await confirmBox(`Delete ${r.no} for good? This can’t be undone.`, 'Delete', true)) { await del('runs', r.id); logIt('Deleted route trip', r.no); A.rview = null; closeDrawer(); } },
  fxrfilt: b => { A.runFilt = b.dataset.k; render(); },
  fxcsv: b => fleetCsv(b.dataset.k),
  fxycar: b => { A.rview = null; viewCar(b.dataset.id); },
  fxyedit: () => { const c = byId('yango', A.yview); if (c) editCar(c); },
  fxycsave: () => saveCar(),
  fxycdel: async () => { const c = byId('yango', A.yview); if (!c) return; const n = S.ycash.filter(x => x.car === c.id).length; if (await confirmBox(`Delete ${carReg(c)}${n ? ` and its ${n} cash-in record${n === 1 ? '' : 's'}` : ''} for good? This can’t be undone.`, 'Delete', true)) { for (const x of S.ycash.filter(x => x.car === c.id)) await del('ycash', x.id); await del('yango', c.id); logIt('Deleted Yango car', carReg(c)); A.yview = null; closeDrawer(); } },
  fxyloc: async () => { const c = byId('yango', A.yview), loc = $('#ylocIn')?.value.trim(); if (!c) return; if (!loc) { toast('Type where the car is now'); return; } if (await put('yango', { ...clean(c), loc: loc.slice(0, 120), locAt: nowL() })) { toast('Location updated'); viewCar(c.id); } },
  fxcash: b => { const x = byId('ycash', b.dataset.id); if (x) editCash(x); },
  fxcashsave: () => saveCash(),
  fxcashnew: b => XNEW.ycash(b.dataset.id),
  fxcashdel: async () => { const x = byId('ycash', A.xDraft?.id); if (x && await confirmBox('Delete this cash-in for good?', 'Delete', true)) { await del('ycash', x.id); logIt('Deleted Yango cash-in', money(x.earned)); closeDrawer(); } },
  fxhire: b => { A.rview = null; viewHire(b.dataset.id); },
  fxhedit: () => { const h = byId('hires', A.hview); if (h) editHire(h); },
  fxhsave: () => saveHire(),
  fxhfilt: b => { A.hireFilt = b.dataset.k; render(); },
  fxhpay: () => hirePay(),
  fxhpaydel: async b => { const h = byId('hires', A.hview); if (!h) return; const p = (h.pays || []).find(p => p.id === b.dataset.id); if (!p || !await confirmBox(`Remove the payment of ${money(p.amount, h.currency)} on ${fDate(p.date)}?${p.exp ? ' Its expense in the books is removed too.' : ''}`, 'Remove', true)) return; if (p.exp && byId('expenses', p.exp)) await del('expenses', p.exp); if (await put('hires', { ...clean(h), pays: h.pays.filter(x => x.id !== p.id) })) { logIt('Removed hire payment', h.no); viewHire(h.id); } },
  fxhdel: async () => { const h = byId('hires', A.hview); if (h && await confirmBox(`Delete ${h.no} (${h.reg}) for good? Expenses already in the books stay.`, 'Delete', true)) { await del('hires', h.id); logIt('Deleted hire', h.no); A.hview = null; closeDrawer(); } }
});
document.addEventListener('change', e => {
  const t = e.target;
  if (t.id === 'rDir' && A.rDraft) { const d = ROUTES[A.rDraft.route].dirs.find(x => x[0] === t.value); const fr = $('#rFrom'), to = $('#rTo'); const old = ROUTES[A.rDraft.route].dirs.flatMap(x => [x[2], x[3]]); if (d && fr && (!fr.value || old.includes(fr.value))) fr.value = d[2]; if (d && to && (!to.value || old.includes(to.value))) to.value = d[3]; }
});
document.addEventListener('input', e => { if (e.target.closest('#hf')) hTotal(); });
document.addEventListener('change', e => { if (e.target.closest('#hf')) hTotal(); });
