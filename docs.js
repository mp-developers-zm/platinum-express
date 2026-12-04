/* Platinum Books — premium printable documents + PDF */
'use strict';
const MARK = (id = 'm') => `<svg viewBox="-16 -16 232 262" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs>
<linearGradient id="${id}p" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F4F6F8"/><stop offset=".3" stop-color="#9DA4AC"/><stop offset=".52" stop-color="#E4E7EA"/><stop offset=".76" stop-color="#6E757D"/><stop offset="1" stop-color="#B4BAC1"/></linearGradient>
<linearGradient id="${id}g" x1="0" y1="0" x2=".7" y2="1"><stop offset="0" stop-color="#B8EC8E"/><stop offset=".35" stop-color="#75C045"/><stop offset=".75" stop-color="#4E9A27"/><stop offset="1" stop-color="#2F6E14"/></linearGradient></defs>
<g fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="26">
<path d="M36 166 A92 92 0 0 1 146 19 L66 108 L66 214" stroke="#000" stroke-opacity=".18" transform="translate(0 3)"/>
<path d="M110 226 L110 124 L164 62 A70 70 0 0 1 130 182" stroke="#000" stroke-opacity=".18" transform="translate(0 3)"/>
<path d="M36 166 A92 92 0 0 1 146 19 L66 108 L66 214" stroke="url(#${id}p)"/>
<path d="M110 226 L110 124 L164 62 A70 70 0 0 1 130 182" stroke="url(#${id}g)"/>
<path d="M36 166 A92 92 0 0 1 146 19 L66 108 L66 214" stroke="#fff" stroke-opacity=".45" stroke-width="5" transform="translate(-5 -5)"/>
<path d="M110 226 L110 124 L164 62 A70 70 0 0 1 130 182" stroke="#fff" stroke-opacity=".4" stroke-width="5" transform="translate(-5 -5)"/></g></svg>`;


function tireMark(style) { return `<img class="tire" src="tire-mark.png?v=1" alt="" aria-hidden="true" style="position:absolute;pointer-events:none;${style}">`; }
const DOC_CSS = `
.sheet{width:794px;min-height:1123px;position:relative;background:#fff;color:#16181a;font:12.5px/1.5 Inter,system-ui,sans-serif;overflow:hidden;box-shadow:0 30px 70px -30px rgba(0,0,0,.55)}
.sheet *{box-sizing:border-box}
.sheet .hd{font-family:Urbanist,Inter,sans-serif;letter-spacing:-.02em}
.sh-top{position:relative;height:214px;background:linear-gradient(135deg,#25292d 0%,#141618 60%,#0d0e0f 100%);color:#fff;padding:38px 48px 0}
.sh-top .shard{position:absolute;right:0;top:0;width:330px;height:214px}
.sh-top .orb{position:absolute;right:-150px;top:-190px;width:300px;height:300px;border-radius:50%;background:radial-gradient(circle at 32% 70%,rgba(225,252,200,.55),rgba(117,192,69,.38) 30%,rgba(47,110,20,.18) 62%,rgba(47,110,20,0) 71%);box-shadow:inset 0 -8px 30px rgba(255,255,255,.18)}
.sh-brand{display:flex;align-items:center;gap:14px;position:relative}
.sh-brand svg{width:54px;height:60px}
.sh-brand b{display:block;font:800 25px/1 Urbanist,sans-serif;letter-spacing:-.03em}
.sh-brand b span{color:#8FD45F}
.sh-brand i{display:block;font:700 8.5px/1 Urbanist,sans-serif;letter-spacing:.42em;color:#B4BAC1;margin-top:7px;font-style:normal}
.sh-title{position:absolute;left:48px;bottom:26px;right:48px;display:flex;align-items:flex-end;justify-content:space-between}
.sh-title h1{margin:0;font:300 46px/1 Urbanist,sans-serif;letter-spacing:-.03em;color:#fff}
.sh-title h1 b{font-weight:800}
.sh-no{text-align:right}
.sh-no .k{font:700 9.5px Urbanist,sans-serif;letter-spacing:.22em;color:#A9E07F}
.sh-no .v{font:800 22px/1.1 Urbanist,sans-serif;color:#fff;letter-spacing:-.01em;margin-top:3px}
.sh-co{position:absolute;right:48px;top:38px;text-align:right;font-size:10.5px;line-height:1.55;color:rgba(255,255,255,.78)}
.sh-co b{color:#fff;font-weight:600}
.sh-band{height:6px;background:linear-gradient(90deg,#2F6E14,#75C045 40%,#C9CED4 75%,#8D949C)}
.sh-body{padding:30px 48px 0}
.k{font:700 9.5px Urbanist,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:#6B727A}
.sh-meta{display:grid;grid-template-columns:1.25fr 1fr;gap:18px}
.glass{border-radius:18px;background:linear-gradient(150deg,#F7F8F9,#EDF0F2);border:1px solid #E1E5E8;box-shadow:inset 0 1px 0 #fff;padding:16px 18px}
.sh-to .n{font:800 18px/1.2 Urbanist,sans-serif;margin-top:6px}
.sh-to .a{color:#4A5057;margin-top:4px;font-size:11.5px}
.sh-det{display:grid;grid-template-columns:1fr 1fr;gap:10px 14px}
.sh-det .v{font:700 13px Urbanist,sans-serif;margin-top:2px;color:#16181a}
.it{width:100%;border-collapse:collapse;margin-top:24px}
.it th{font:700 9.5px Urbanist,sans-serif;letter-spacing:.18em;text-transform:uppercase;color:#6B727A;text-align:left;padding:0 10px 10px;border-bottom:2px solid #16181a}
.it td{padding:12px 10px;border-bottom:1px solid #E6E9EC;vertical-align:top}
.it tr:nth-child(even) td{background:#FAFBFB}
.it .r{text-align:right;white-space:nowrap}
.it .d b{display:block;font-weight:600;color:#16181a}
.it .d span{display:block;color:#6B727A;font-size:11px;margin-top:2px}
.it .ix{font:700 11px Urbanist,sans-serif;color:#9AA1A9;width:28px}
.sum{display:flex;justify-content:space-between;gap:24px;margin-top:22px;align-items:flex-start}
.sum .notes{flex:1;font-size:11px;color:#4A5057}
.tot{width:300px;flex:none}
.tot .l{display:flex;justify-content:space-between;padding:6px 4px;color:#4A5057}
.tot .l b{color:#16181a;font-weight:600}
.grand{margin-top:8px;border-radius:16px;padding:14px 18px;color:#fff;background:linear-gradient(150deg,#8FD45F 0%,#5FAE33 45%,#3B7F1B 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,.55),0 14px 26px -14px rgba(47,110,20,.8);display:flex;justify-content:space-between;align-items:center}
.grand .k{color:rgba(255,255,255,.85)}
.grand .v{font:800 24px/1 Urbanist,sans-serif;letter-spacing:-.02em}
.due-box{margin-top:8px;display:flex;justify-content:space-between;padding:8px 4px;font-weight:700}
.bank{margin-top:22px;display:grid;grid-template-columns:repeat(4,1fr);gap:10px 16px}
.bank .v{font:700 12px Urbanist,sans-serif;margin-top:2px}
.sign{display:flex;gap:28px;margin-top:26px}
.sign div{flex:1;border-top:1px solid #9AA1A9;padding-top:6px;font-size:10.5px;color:#6B727A}
.sh-foot{position:absolute;left:0;right:0;bottom:0;padding:14px 48px 18px;display:flex;justify-content:space-between;align-items:center;font-size:9.5px;color:#6B727A;border-top:1px solid #E6E9EC;background:#fff}
.sh-foot b{color:#16181a}
.sh-foot .tag{font:italic 600 11px Urbanist,sans-serif;color:#4E9A27}
.sheet .pad-b{height:84px}
.stamp{position:absolute;inset:0;width:150px;height:150px}
.qr{width:96px;height:96px;border-radius:12px;background:#fff;padding:6px;border:1px solid #E1E5E8}
.qr svg{width:100%;height:100%;display:block}
.qr-wrap{display:flex;gap:12px;align-items:center}
.qr-wrap .t{font-size:10px;color:#6B727A;line-height:1.45}
.rc-amt{margin-top:22px;border-radius:22px;padding:24px 28px;color:#fff;position:relative;overflow:hidden;background:linear-gradient(140deg,#2a2e32,#141618 60%,#0b0c0d);box-shadow:inset 0 1px 0 rgba(255,255,255,.25),0 22px 40px -22px rgba(0,0,0,.7)}
.rc-amt .orb{position:absolute;right:-50px;bottom:-120px;width:300px;height:300px;border-radius:50%;background:radial-gradient(circle at 34% 28%,rgba(240,255,228,.95) 0,rgba(167,226,124,.85) 9%,rgba(117,192,69,.62) 30%,rgba(47,110,20,.4) 60%,rgba(47,110,20,0) 71%);box-shadow:inset 0 2px 0 rgba(255,255,255,.4)}
.rc-amt .orb2{position:absolute;right:150px;top:-40px;width:110px;height:110px;border-radius:50%;background:radial-gradient(circle at 35% 30%,rgba(255,255,255,.5),rgba(200,206,212,.22) 40%,rgba(200,206,212,0) 70%)}
.rc-amt>*:not(.tire){position:relative}
.rc-amt .k{color:#A9E07F}
.rc-amt .big{font:800 50px/1.05 Urbanist,sans-serif;letter-spacing:-.035em;margin-top:6px;position:relative}
.rc-amt .wd{margin-top:8px;font-size:12.5px;color:rgba(255,255,255,.82);max-width:470px;position:relative;font-style:italic}
.chips{display:flex;gap:10px;margin-top:16px;position:relative;flex-wrap:wrap}
.chip{border-radius:12px;padding:8px 12px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2);box-shadow:inset 0 1px 0 rgba(255,255,255,.2)}
.chip .k{color:rgba(255,255,255,.65);font-size:8.5px}
.chip .v{font:700 13px Urbanist,sans-serif;color:#fff}
.trip{display:grid;grid-template-columns:1fr 40px 1fr;align-items:center;gap:8px;margin-top:20px}
.trip .glass .v{font:800 17px Urbanist,sans-serif;margin-top:3px}
.trip svg{width:40px;height:20px}
.void-mark{position:absolute;left:50%;top:46%;transform:translate(-50%,-50%) rotate(-24deg);font:900 130px Urbanist,sans-serif;color:rgba(180,35,60,.12);letter-spacing:.05em;pointer-events:none}
`;

const DOC_CSS_SCOPED = DOC_CSS.split('}').map(r => { const i = r.indexOf('{'); if (i < 0) return r; const sel = r.slice(0, i).trim(); if (!sel) return r; return sel.split(',').map(x => x.trim().startsWith('.sheet') ? x.trim() : '.sheet ' + x.trim()).join(',') + r.slice(i); }).join('}');
function seal(text, sub, color = '#3F8A1D') {
  const sid = 's' + Math.random().toString(36).slice(2, 7);
  return `<svg class="stamp" viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
<defs><path id="${sid}c" d="M80 80 m-60 0 a60 60 0 1 1 120 0 a60 60 0 1 1 -120 0"/><linearGradient id="${sid}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#B8EC8E"/><stop offset=".5" stop-color="${color}"/><stop offset="1" stop-color="#2F6E14"/></linearGradient>
<radialGradient id="${sid}r" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#D6F8BA"/><stop offset=".45" stop-color="#6DB83D"/><stop offset="1" stop-color="#2F6E14"/></radialGradient></defs>
<circle cx="80" cy="80" r="76" fill="#fff" fill-opacity=".6" stroke="url(#${sid}g)" stroke-width="3"/><circle cx="80" cy="80" r="47" fill="none" stroke="url(#${sid}g)" stroke-width="1.2" stroke-dasharray="2 3"/>
<text font-family="Urbanist,sans-serif" font-size="11" font-weight="800" fill="${color}"><textPath href="#${sid}c" textLength="372" lengthAdjust="spacing">${esc(text)} •</textPath></text>
<circle cx="80" cy="80" r="40" fill="url(#${sid}r)"/><ellipse cx="72" cy="62" rx="22" ry="10" fill="#fff" fill-opacity=".28"/>
<path d="M65 75 l10 10 l21 -22" fill="none" stroke="#fff" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
<text x="80" y="104" text-anchor="middle" font-family="Urbanist,sans-serif" font-size="8.5" font-weight="800" letter-spacing="1.2" fill="#fff">${esc(sub)}</text></svg>`;
}

function paidStamp(date, color = '#2F7A12') {
  const id = 'ps' + Math.random().toString(36).slice(2, 7);
  return `<svg class="paid-stamp" viewBox="0 0 260 130" width="230" height="115" aria-hidden="true" style="display:block;transform:rotate(-11deg)"><defs>
<filter id="${id}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.2 1.55" result="m"/><feComposite in="SourceGraphic" in2="m" operator="in"/></filter></defs>
<g filter="url(#${id})" fill="none" stroke="${color}"><rect x="6" y="6" width="248" height="118" rx="14" stroke-width="7"/><rect x="17" y="17" width="226" height="96" rx="8" stroke-width="2.5"/>
<text x="130" y="80" text-anchor="middle" font-family="Urbanist,Inter,sans-serif" font-size="62" font-weight="900" letter-spacing="10" fill="${color}" stroke="none">PAID</text>
<text x="130" y="104" text-anchor="middle" font-family="Urbanist,Inter,sans-serif" font-size="12.5" font-weight="800" letter-spacing="2.5" fill="${color}" stroke="none">${esc(String(date || '').toUpperCase())}</text>
<text x="130" y="35" text-anchor="middle" font-family="Urbanist,Inter,sans-serif" font-size="10" font-weight="800" letter-spacing="3" fill="${color}" stroke="none">PLATINUM EXPRESS</text></g></svg>`;
}
const STAMP_OPTS = [['auto', 'Automatic'], ['paid', 'Show PAID stamp'], ['none', 'No stamp']];
function qrSvg(text) {
  try { if (!window.qrcode) return ''; const q = qrcode(0, 'M'); q.addData(text); q.make(); return q.createSvgTag({ cellSize: 3, margin: 0, scalable: true }); } catch { return ''; }
}
function head(d, title) {
  const s = S.settings;
  const [a, b] = title.split(' ').length > 1 ? [title.split(' ').slice(0, -1).join(' '), title.split(' ').slice(-1)[0]] : ['', title];
  return `<div class="sh-top">
<svg class="shard" viewBox="0 0 330 214" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="shg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".16"/><stop offset="1" stop-color="#ffffff" stop-opacity=".02"/></linearGradient></defs><polygon points="150,0 330,0 330,214 60,214" fill="url(#shg)"/><polygon points="150,0 156,0 66,214 60,214" fill="#ffffff" fill-opacity=".22"/></svg>
<div class="sh-brand">${MARK('d' + (d.id || 'x'))}<div><b>Platinum <span>Express</span></b><i>LOGISTICS LIMITED</i></div></div>
<div class="sh-co"><b>${esc(s.name)}</b><br>${esc(s.address)}<br>${esc(s.postal)}<br>${esc(s.phone)} · ${esc(s.email)}<br>TPIN ${esc(s.tpin)}${s.vatNo ? ' · VAT ' + esc(s.vatNo) : ''}</div>
<div class="sh-title"><h1>${a ? esc(a) + ' ' : ''}<b>${esc(b)}</b></h1><div class="sh-no"><div class="k">No.</div><div class="v">${esc(d.no || 'DRAFT')}</div></div></div></div><div class="sh-band"></div>`;
}
function foot() { const s = S.settings; return `<div class="sh-foot"><span><b>${esc(s.short)}</b> · ${esc(s.phone)} · ${esc(s.email)}</span><span class="tag">Taking you where you want to be</span></div>`; }
function bankBlock() {
  const s = S.settings;
  return `<div class="glass bank"><div><div class="k">Bank</div><div class="v">${esc(s.bank)}</div></div><div><div class="k">Account name</div><div class="v">${esc(s.acctName)}</div></div><div><div class="k">Account no.</div><div class="v">${esc(s.acctNo)}</div></div><div><div class="k">Branch</div><div class="v">${esc(s.bankBranch)} · ${esc(s.branchCode)}</div></div><div><div class="k">Sort code</div><div class="v">${esc(s.sortCode)}</div></div><div><div class="k">SWIFT</div><div class="v">${esc(s.swift)}</div></div>${s.momo ? `<div><div class="k">Mobile money</div><div class="v">${esc(s.momo)}</div></div>` : ''}<div><div class="k">Reference</div><div class="v">Your invoice no.</div></div></div>`;
}
function partyBlock(d, label) {
  const c = d.cs || byId('clients', d.client) || {};
  return `<div class="glass sh-to"><div class="k">${label}</div><div class="n">${esc(c.name || '—')}</div><div class="a">${[c.contact, c.address, c.phone, c.email].filter(Boolean).map(esc).join('<br>')}${c.tpin ? '<br>TPIN ' + esc(c.tpin) : ''}</div></div>`;
}
function itemsTable(d) {
  const cur = d.currency || 'ZMW';
  return `<table class="it"><thead><tr><th>#</th><th>Description</th><th class="r">Qty</th><th class="r">Rate</th><th class="r">Amount</th></tr></thead><tbody>${(d.items || []).map((it, i) => {
    const v = byId('vehicles', it.veh);
    return `<tr><td class="ix">${String(i + 1).padStart(2, '0')}</td><td class="d"><b>${esc(it.desc)}</b>${it.note || v ? `<span>${[it.note, v ? 'Vehicle ' + v.reg : ''].filter(Boolean).map(esc).join(' · ')}</span>` : ''}</td><td class="r">${esc(+it.qty)} ${esc(it.unit || '')}</td><td class="r">${money(it.rate, cur)}</td><td class="r"><b>${money((+it.qty || 0) * (+it.rate || 0), cur)}</b></td></tr>`;
  }).join('')}</tbody></table>`;
}
function totalsBlock(d, label = 'Total') {
  const t = totals(d), cur = d.currency || 'ZMW';
  return `<div class="tot"><div class="l"><span>Subtotal</span><b>${money(t.sub, cur)}</b></div>${t.disc ? `<div class="l"><span>Discount</span><b>− ${money(t.disc, cur)}</b></div>` : ''}${t.vr ? `<div class="l"><span>VAT ${t.vr}%</span><b>${money(t.vat, cur)}</b></div>` : ''}<div class="grand"><span class="k">${label}</span><span class="v">${money(t.total, cur)}</span></div>${d.currency && d.currency !== 'ZMW' ? `<div class="l"><span>ZMW equivalent @ ${esc(fx(d))}</span><b>${money(t.total * fx(d))}</b></div>` : ''}</div>`;
}

function renderDoc(d) {
  const k = KINDS[d.kind] || { t: 'Statement' }; const s = S.settings; const cur = d.currency || 'ZMW';
  let body = '';
  if (d.kind === 'receipt') {
    const meth = (PAY[d.method] || PAY.bank)[1];
    const allocs = (d.alloc || []).filter(a => +a.amt).map(a => { const inv = byId('docs', a.inv); return { inv, amt: +a.amt }; });
    const qr = qrSvg(`${s.short} receipt ${d.no} | ${money(d.amount, cur)} | ${d.date} | ${clientName(d.client)}`);
    body = `<div class="sh-body"><div class="sh-meta">${partyBlock(d, 'Received with thanks from')}<div class="glass sh-det"><div><div class="k">Date</div><div class="v">${fDate(d.date)}</div></div><div><div class="k">Method</div><div class="v">${esc(meth)}</div></div><div><div class="k">Reference</div><div class="v">${esc(d.ref || '—')}</div></div><div><div class="k">Currency</div><div class="v">${esc(cur)}</div></div></div></div>
<div class="rc-amt">${tireMark("right:-170px;top:-35px;width:780px;transform:rotate(-8deg);opacity:1")}<div class="k">Amount received</div><div class="big">${money(d.amount, cur)}</div><div class="wd">${esc(amountWords(+d.amount, cur))}</div>
<div class="chips"><div class="chip"><div class="k">Paid by</div><div class="v">${esc(meth)}</div></div>${d.ref ? `<div class="chip"><div class="k">Transaction ref</div><div class="v">${esc(d.ref)}</div></div>` : ''}<div class="chip"><div class="k">Receipt date</div><div class="v">${fDate(d.date)}</div></div>${d.deposit ? `<div class="chip"><div class="k">Type</div><div class="v">Advance deposit</div></div>` : ''}</div></div>
${allocs.length ? `<table class="it"><thead><tr><th>#</th><th>Applied to invoice</th><th class="r">Invoice total</th><th class="r">This payment</th><th class="r">Balance after</th></tr></thead><tbody>${allocs.map((a, i) => { const st = a.inv ? invState(a.inv) : null; if (st && d._preview) { const own = (byId('docs', d.id)?.alloc || []).find(x => x.inv === a.inv.id)?.amt || 0; st.bal = r2(Math.max(0, st.bal + own - a.amt)); } return `<tr><td class="ix">${String(i + 1).padStart(2, '0')}</td><td class="d"><b>${esc(a.inv?.no || 'Invoice')}</b><span>${a.inv ? 'Dated ' + fDate(a.inv.date) : ''}</span></td><td class="r">${a.inv ? money(totals(a.inv).total, a.inv.currency) : '—'}</td><td class="r"><b>${money(a.amt, cur)}</b></td><td class="r">${st ? (st.bal ? money(st.bal, a.inv.currency) : '<b style="color:#3F8A1D">Settled</b>') : '—'}</td></tr>`; }).join('')}</tbody></table>` : `<div class="glass" style="margin-top:20px"><div class="k">For</div><div style="margin-top:4px;font-weight:600">${esc(d.memo || 'Payment on account')}</div></div>`}
<div class="sum" style="margin-top:26px"><div class="qr-wrap">${qr ? `<div class="qr">${qr}</div>` : ''}<div class="t"><b style="color:#16181a">Verify this receipt</b><br>Scan to read the receipt number,<br>amount, date and payer.${d.memo && allocs.length ? '<br><br><b style="color:#16181a">Note:</b> ' + esc(d.memo) : ''}</div></div>
${d.stamp === 'none' ? '' : d.stamp === 'paid' ? `<div style="margin-right:20px">${paidStamp(fDate(d.date))}</div>` : `<div style="position:relative;width:160px;height:160px;transform:rotate(-8deg);margin-right:24px">${seal('PLATINUM EXPRESS · PAYMENT RECEIVED · THANK YOU', fDate(d.date).toUpperCase())}</div>`}</div>
<div class="sign"><div>Received by${s.signName ? ' · ' + esc(s.signName) : ''}</div><div>${esc(s.signTitle || 'Accounts')} signature &amp; stamp</div></div>
<p style="margin-top:22px;font:italic 600 13px Urbanist,sans-serif;color:#4E9A27">${esc(s.receiptNote)}</p><div class="pad-b"></div></div>`;
  } else if (d.kind === 'waybill') {
    const v = byId('vehicles', d.veh), dr = byId('drivers', d.drv);
    body = `<div class="sh-body"><div class="sh-meta">${partyBlock(d, 'Consignee / client')}<div class="glass sh-det"><div><div class="k">Dispatch date</div><div class="v">${fDate(d.date)}</div></div><div><div class="k">Order / PO</div><div class="v">${esc(d.po || '—')}</div></div><div><div class="k">Vehicle</div><div class="v">${esc(v ? v.reg + (v.make ? ' · ' + v.make : '') : d.vehText || '—')}</div></div><div><div class="k">Driver</div><div class="v">${esc(dr ? dr.name : d.drvText || '—')}</div></div></div></div>
<div class="trip"><div class="glass"><div class="k">Loading point</div><div class="v hd">${esc(d.from || '—')}</div></div><svg viewBox="0 0 40 20"><path d="M2 10h32m-7-6 7 6-7 6" fill="none" stroke="#4E9A27" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg><div class="glass"><div class="k">Delivery point</div><div class="v hd">${esc(d.to || '—')}</div></div></div>
<table class="it"><thead><tr><th>#</th><th>Cargo description</th><th class="r">Qty</th><th class="r">Weight</th><th class="r">Seal / ref</th></tr></thead><tbody>${(d.cargo || []).map((c, i) => `<tr><td class="ix">${String(i + 1).padStart(2, '0')}</td><td class="d"><b>${esc(c.desc)}</b></td><td class="r">${esc(c.qty)} ${esc(c.unit || '')}</td><td class="r">${esc(c.weight || '—')}</td><td class="r">${esc(c.seal || '—')}</td></tr>`).join('')}</tbody></table>
${d.notes ? `<div class="glass" style="margin-top:18px"><div class="k">Instructions</div><div style="margin-top:4px">${esc(d.notes)}</div></div>` : ''}
<div class="sign" style="margin-top:46px"><div>Dispatched by (name, signature, date)</div><div>Driver (signature)</div><div>Received in good order by (name, signature, stamp, date &amp; time)</div></div>
<div class="glass" style="margin-top:26px;font-size:10.5px;color:#4A5057">Goods are carried subject to ${esc(s.short)}'s conditions of carriage. Shortages or damage must be noted on this delivery note at the time of delivery.</div><div class="pad-b"></div></div>`;
  } else if (d.kind === 'statement') {
    const st = d.st; const c = byId('clients', d.client) || {};
    body = `<div class="sh-body"><div class="sh-meta">${partyBlock(d, 'Statement for')}<div class="glass sh-det"><div><div class="k">Period</div><div class="v">${fDate(d.from)} – ${fDate(d.to)}</div></div><div><div class="k">Date</div><div class="v">${fDate(today())}</div></div><div><div class="k">Opening balance</div><div class="v">${money(st.open)}</div></div><div><div class="k">Amount due</div><div class="v" style="color:#3F8A1D">${money(st.close)}</div></div></div></div>
<table class="it"><thead><tr><th>Date</th><th>Document</th><th class="r">Charges</th><th class="r">Payments / credits</th><th class="r">Balance</th></tr></thead><tbody><tr><td>${fDate(d.from)}</td><td class="d"><b>Opening balance</b></td><td></td><td></td><td class="r">${money(st.open)}</td></tr>${st.rows.map(x => `<tr><td class="nw">${fDate(x.date)}</td><td class="d"><b>${esc(x.no)}</b><span>${esc(KINDS[x.kind].t)}</span></td><td class="r">${x.dr ? money(x.dr) : ''}</td><td class="r">${x.cr ? money(x.cr) : ''}</td><td class="r"><b>${money(x.bal)}</b></td></tr>`).join('')}</tbody></table>
<div class="sum"><div class="notes">Please settle outstanding invoices to the account below, quoting the invoice numbers.</div><div class="tot"><div class="grand"><span class="k">Balance due</span><span class="v">${money(st.close)}</span></div></div></div>${bankBlock()}<div class="pad-b"></div></div>`;
  } else {
    const isQ = d.kind === 'quote', isC = d.kind === 'credit';
    const st = d.kind === 'invoice' ? invState(d) : null;
    const refInv = isC ? byId('docs', d.inv) : null;
    body = `<div class="sh-body"><div class="sh-meta">${partyBlock(d, isQ ? 'Prepared for' : isC ? 'Credited to' : 'Bill to')}<div class="glass sh-det"><div><div class="k">${isQ ? 'Quote date' : 'Invoice date'}</div><div class="v">${fDate(d.date)}</div></div><div><div class="k">${isQ ? 'Valid until' : isC ? 'Against invoice' : 'Due date'}</div><div class="v">${isC ? esc(refInv?.no || '—') : fDate(d.due)}</div></div><div><div class="k">Order / PO</div><div class="v">${esc(d.po || '—')}</div></div><div><div class="k">Currency</div><div class="v">${esc(cur)}</div></div></div></div>
${itemsTable(d)}
<div class="sum"><div class="notes">${d.stamp === 'paid' || (d.stamp !== 'none' && st && st.k === 'paid') ? `<div style="margin:6px 0 34px 6px">${paidStamp(st && st.k === 'paid' ? 'Paid in full' : fDate(d.paidOn || d.date))}</div>` : ''}${d.notes ? `<div class="k">Notes</div><div style="margin:4px 0 12px">${esc(d.notes)}</div>` : ''}<div class="k">Terms</div><div style="margin-top:4px">${esc(d.terms || (isQ ? s.quoteTerms : s.terms))}</div></div>${totalsBlock(d, isQ ? 'Quoted total' : isC ? 'Credit total' : 'Total due')}</div>
${st && st.paid ? `<div style="display:flex;justify-content:flex-end"><div class="tot"><div class="l"><span>Paid to date</span><b>− ${money(st.paid, cur)}</b></div><div class="due-box"><span>Balance outstanding</span><span>${money(st.bal, cur)}</span></div></div></div>` : ''}
${isC ? '' : bankBlock()}
${isQ ? `<div class="sign"><div>Accepted for the client (name &amp; signature)</div><div>Date</div><div>For ${esc(s.short)}</div></div>` : `<div class="sign"><div>Prepared by${s.signName ? ' · ' + esc(s.signName) : ''}</div><div>Authorised signature &amp; stamp</div></div>`}
<div class="pad-b"></div></div>`;
  }
  const title = d.kind === 'statement' ? 'Statement of Account' : d.kind === 'proforma' ? 'Pro-forma Invoice' : d.kind === 'receipt' ? 'Official Receipt' : k.t;
  return `<div class="sheet" id="sheet">${head(d, title)}${body}${d.void ? '<div class="void-mark">VOID</div>' : ''}${foot()}</div>`;
}

let _libs, _fontCSS;
function loadLibs() {
  if (_libs) return _libs;
  const add = (src, sri) => new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.integrity = sri; s.crossOrigin = 'anonymous'; s.onload = res; s.onerror = rej; document.head.appendChild(s); });
  _libs = Promise.all([add('https://cdn.jsdelivr.net/npm/html-to-image@1.11.13/dist/html-to-image.js', 'sha384-Tha/42qsYmpYmQ07pX+nJzkKumO0BzKJxK/uzVc7xyBQxVCUgQBhQIG8L7vXK+9C'), add('https://cdn.jsdelivr.net/npm/jspdf@4.2.1/dist/jspdf.umd.min.js', 'sha384-qovJwSBbRDPP5cEjCp8S0UP66wrvnjaa60XMOGzTNanrThcrGfXfnZkvgY8N1KT3')]).catch(e => { _libs = null; throw e; });
  return _libs;
}
async function fontCSS() {
  if (_fontCSS) return _fontCSS;
  const b64 = async u => { const buf = await (await fetch(u)).arrayBuffer(); let s = ''; const a = new Uint8Array(buf); for (let i = 0; i < a.length; i += 0x8000) s += String.fromCharCode.apply(null, a.subarray(i, i + 0x8000)); return btoa(s); };
  try {
    const [u, ui, i] = await Promise.all(['urbanist-normal.woff2', 'urbanist-italic.woff2', 'inter-normal.woff2'].map(b64));
    _fontCSS = `@font-face{font-family:Urbanist;src:url(data:font/woff2;base64,${u}) format("woff2");font-weight:300 900;font-style:normal}@font-face{font-family:Urbanist;src:url(data:font/woff2;base64,${ui}) format("woff2");font-weight:300 900;font-style:italic}@font-face{font-family:Inter;src:url(data:font/woff2;base64,${i}) format("woff2");font-weight:400 700;font-style:normal}`;
  } catch { _fontCSS = ''; }
  return _fontCSS;
}
async function docPDF(d) {
  toast('Preparing PDF…');
  try { await loadLibs(); } catch { toast('PDF tools could not load — check your connection'); return; }
  const host = document.createElement('div'); host.style.cssText = 'position:fixed;left:0;top:0;z-index:-1;opacity:0;pointer-events:none';
  host.innerHTML = renderDoc(d); document.body.appendChild(host);
  const el = host.firstElementChild; el.style.boxShadow = 'none';
  try {
    await document.fonts.ready;
    const H = el.scrollHeight; const pages = Math.max(1, Math.ceil((H - 40) / 1123)); el.style.height = pages * 1123 + 'px';
    const cv = await htmlToImage.toCanvas(el, { pixelRatio: 2.2, backgroundColor: '#ffffff', fontEmbedCSS: await fontCSS(), style: { opacity: '1' } });
    const { jsPDF } = window.jspdf; const pdf = new jsPDF({ unit: 'mm', format: 'a4', compress: true });
    const pageH = Math.round(cv.width * 297 / 210);
    for (let i = 0; i < pages; i++) {
      const c2 = document.createElement('canvas'); c2.width = cv.width; c2.height = pageH; const x = c2.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c2.width, c2.height);
      x.drawImage(cv, 0, i * pageH, cv.width, Math.min(pageH, cv.height - i * pageH), 0, 0, cv.width, Math.min(pageH, cv.height - i * pageH));
      if (i) pdf.addPage(); pdf.addImage(c2.toDataURL('image/jpeg', .94), 'JPEG', 0, 0, 210, 297);
    }
    pdf.setProperties({ title: (KINDS[d.kind]?.t || d.pdfTitle || 'Statement') + ' ' + (d.no || ''), author: S.settings.name });
    const name = d.pdfName || `${(d.no || 'document').replace(/[^\w-]+/g, '_')}_${(clientName(d.client) || '').replace(/[^\w]+/g, '_').slice(0, 30)}.pdf`;
    await saveFile(name, pdf.output('blob'));
  } catch (e) { console.error(e); toast('Could not make the PDF'); }
  finally { host.remove(); }
}
async function saveFile(name, data) {
  let dl = null; try { dl = await claude.use('downloads'); } catch { }
  if (dl) { try { await dl.save({ filename: name, data }); toast('Saved ' + name); } catch (e) { if (e.code !== 'declined') toast('Download unavailable here (' + e.code + ')'); } return; }
  try { const a = document.createElement('a'); a.href = URL.createObjectURL(data instanceof Blob ? data : new Blob([data])); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); } catch { toast('Downloads are not available here'); }
}

{ const s = document.createElement('style'); s.textContent = DOC_CSS_SCOPED; document.head.appendChild(s); }
