/* Platinum Books — company letters on the Platinum Express letterhead (A4, multi-page, PDF) */
'use strict';
if (!COLS.includes('letters')) { COLS.push('letters'); S.letters = []; }
{ const i = NAV.findIndex(n => n && n[0] === 'clients'); NAV.splice(i + 1, 0, ['letters', 'Letters', 'mail']); }
const LT_TOP = 214, LT_BOTTOM = 1000;                  // where letter text may run on each 1123 px page
const LT_TAG = 'HAULAGE · CROSS-BORDER TRANSPORT · FLEET HIRE · LOGISTICS';
const ltNo = date => { const pre = 'LTR-' + (date || today()).slice(0, 4) + '-'; let m = 0; S.letters.forEach(l => { if (l.no && l.no.startsWith(pre)) m = Math.max(m, parseInt(l.no.slice(pre.length)) || 0); }); return pre + String(m + 1).padStart(4, '0'); };
const ltDate = d => { if (!d) return ''; const [y, m, dd] = d.split('-'); return `${+dd} ${['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][+m - 1]} ${y}`; };
function ltStamp(date) {
  const id = 'lts' + Math.random().toString(36).slice(2, 7), ink = '#2F7A12';
  return `<svg class="lt-stamp" viewBox="0 0 220 220" aria-hidden="true"><defs><path id="${id}t" d="M110 110 m-84 0 a84 84 0 1 1 168 0"/><path id="${id}b" d="M26 110 a84 84 0 0 0 168 0"/>
<filter id="${id}f" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="4" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.1 1.5" result="m"/><feComposite in="SourceGraphic" in2="m" operator="in"/></filter></defs>
<g filter="url(#${id}f)"><circle cx="110" cy="110" r="104" fill="none" stroke="${ink}" stroke-width="5"/><circle cx="110" cy="110" r="70" fill="none" stroke="${ink}" stroke-width="2"/>
<text font-family="Urbanist,Inter,sans-serif" font-size="14.5" font-weight="800" letter-spacing="1.4" fill="${ink}"><textPath href="#${id}t" startOffset="50%" text-anchor="middle">PLATINUM EXPRESS LOGISTICS</textPath></text>
<text font-family="Urbanist,Inter,sans-serif" font-size="14" font-weight="800" letter-spacing="3" fill="${ink}"><textPath href="#${id}b" startOffset="50%" text-anchor="middle" dominant-baseline="hanging">LUSAKA · ZAMBIA</textPath></text>
<path d="m22 104 3 7h7l-6 4 2 7-6-4-6 4 2-7-6-4h7zM198 104l3 7h7l-6 4 2 7-6-4-6 4 2-7-6-4h7z" fill="${ink}"/>
<text x="110" y="92" text-anchor="middle" font-family="Urbanist,Inter,sans-serif" font-size="13" font-weight="800" letter-spacing="3" fill="${ink}">LIMITED</text>
<line x1="56" y1="116" x2="164" y2="116" stroke="${ink}" stroke-width="1.6"/><text x="110" y="111" text-anchor="middle" font-family="Urbanist,Inter,sans-serif" font-size="15" font-weight="800" letter-spacing="1" fill="${ink}">${esc(String(date || '').toUpperCase())}</text>
<text x="110" y="134" text-anchor="middle" font-family="Urbanist,Inter,sans-serif" font-size="10" font-weight="800" letter-spacing="3" fill="${ink}">DATE</text></g></svg>`;
}
const LT_ICO = {
  pin: '<path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  id: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 10h6M7 14h10"/>'
};
const ltIco = k => `<svg viewBox="0 0 24 24" fill="none" stroke="#8FD45F" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${LT_ICO[k]}</svg>`;
function ltBlocks(d) {
  const out = [], ref = (d.ref || '').trim() || d.no || '';
  out.push(`<div class="lt-b lt-meta">${ref ? `<div><span>OUR REF</span>${esc(ref)}</div>` : ''}${d.yourRef ? `<div><span>YOUR REF</span>${esc(d.yourRef)}</div>` : ''}<div><span>DATE</span>${esc(ltDate(d.date))}</div></div>`);
  const to = [d.toName, d.toTitle, d.toCompany, ...String(d.toAddress || '').split('\n')].map(x => String(x || '').trim()).filter(Boolean);
  if (to.length) out.push(`<div class="lt-b lt-to">${to.map(esc).join('<br>')}</div>`);
  if ((d.subject || '').trim()) out.push(`<div class="lt-b lt-subj">RE: ${esc(d.subject.trim().toUpperCase())}</div>`);
  if ((d.greeting || '').trim()) out.push(`<div class="lt-b lt-p">${esc(d.greeting)}</div>`);
  String(d.body || '').replace(/\r/g, '').split(/\n\s*\n/).map(p => p.replace(/^\n+|\n+$/g, '')).filter(p => p.trim()).forEach(p => {
    const lines = p.split('\n');
    if (/^##\s*/.test(p) && lines.length === 1) { out.push(`<div class="lt-b lt-h lt-kn">${esc(p.replace(/^##\s*/, ''))}</div>`); return; }
    let html = '', text = [], items = [];
    const ft = () => { if (text.length) { html += `<div class="lt-p">${text.map(esc).join('<br>')}</div>`; text = []; } }, fl = () => { if (items.length) { html += `<ul class="lt-ul">${items.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`; items = []; } };
    lines.forEach(l => { if (/^\s*[-•]\s+/.test(l)) { ft(); items.push(l.replace(/^\s*[-•]\s+/, '')); } else { fl(); text.push(l); } }); ft(); fl();
    out.push(`<div class="lt-b">${html}</div>`);
  });
  if (out.length > 1 && !/lt-meta|lt-to|lt-subj/.test(out[out.length - 1])) out[out.length - 1] = out[out.length - 1].replace('class="lt-b', 'class="lt-b lt-kn');
  out.push(`<div class="lt-b lt-sign"><div class="lt-close">${esc(d.closing || 'Yours faithfully,')}</div><div class="lt-sigrow"><div class="lt-sigline"></div>${d.stampOn !== false ? ltStamp(fDate(d.stampDate || d.date)) : ''}</div>
<div class="lt-name">${esc(d.signName || '')}</div><div class="lt-role">${esc(d.signTitle || '')}</div><div class="lt-role">For and on behalf of ${esc(S.settings.name || 'Platinum Express Logistics Limited')}</div></div>`);
  return out;
}
let ltMeasurer = null;
function ltPaginate(blocks) {
  if (!ltMeasurer) { ltMeasurer = document.createElement('div'); ltMeasurer.className = 'lt-measure'; document.body.appendChild(ltMeasurer); }
  ltMeasurer.innerHTML = blocks.join('');
  const hs = [...ltMeasurer.children].map(el => { const cs = getComputedStyle(el); return el.offsetHeight + parseFloat(cs.marginTop) + parseFloat(cs.marginBottom); });
  ltMeasurer.innerHTML = '';
  const room = LT_BOTTOM - LT_TOP, pages = [[]]; let used = 0;
  blocks.forEach((b, i) => { const need = hs[i] + (/lt-kn/.test(b) && hs[i + 1] ? hs[i + 1] : 0); if (used + need > room && pages[pages.length - 1].length) { pages.push([]); used = 0; } pages[pages.length - 1].push(b); used += hs[i]; });
  return pages;
}
function letterSheet(d) {
  const s = S.settings, pages = ltPaginate(ltBlocks(d)), n = pages.length;
  const head = `<div class="lt-hd"><svg class="lt-band" viewBox="0 0 794 176" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="lthg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a2e33"/><stop offset=".6" stop-color="#16181a"/><stop offset="1" stop-color="#0d0e0f"/></linearGradient><linearGradient id="ltgg" x1="0" x2="1"><stop offset="0" stop-color="#2F6E14"/><stop offset=".55" stop-color="#75C045"/><stop offset="1" stop-color="#C6EFA5"/></linearGradient></defs>
<path d="M0 0h794v150L0 162z" fill="url(#lthg)"/><path d="M0 162 794 150v8L0 172z" fill="url(#ltgg)"/><path d="M520 0h120L560 150H440z" fill="#fff" fill-opacity=".05"/><path d="M600 0h14l-80 150h-14z" fill="#fff" fill-opacity=".12"/></svg>
<div class="lt-brand">${MARK('lt' + Math.random().toString(36).slice(2, 6))}<div><b>Platinum <span>Express</span></b><i>LOGISTICS LIMITED</i><em>Taking you where you want to be</em></div></div>
<div class="lt-co">${s.address ? `<div>${esc(s.address)}${ltIco('pin')}</div>` : ''}${s.postal ? `<div>${esc(s.postal)}${ltIco('pin')}</div>` : ''}${s.phone ? `<div>${esc(s.phone)}${ltIco('phone')}</div>` : ''}${s.email ? `<div>${esc(s.email)}${ltIco('mail')}</div>` : ''}${s.tpin ? `<div>TPIN ${esc(s.tpin)}${ltIco('id')}</div>` : ''}</div></div>`;
  const foot = i => `<div class="lt-ft"><svg viewBox="0 0 794 70" preserveAspectRatio="none" aria-hidden="true"><path d="M0 22 794 8v62H0z" fill="#16181a"/><path d="M0 16 794 2v6L0 22z" fill="#75C045"/></svg><div class="lt-ftx"><span>${LT_TAG}</span><span>${esc(s.web || s.email || '')}${n > 1 ? ` · Page ${i + 1} of ${n}` : ''}</span></div></div>`;
  return `<div class="sheet lt-doc" id="sheet" style="min-height:${n * 1123}px;height:${n * 1123}px">${pages.map((p, i) => `<div class="lt-pg">${head}${tireMark('right:-260px;bottom:40px;width:720px;transform:rotate(-8deg);opacity:.07')}<div class="lt-body">${p.join('')}</div>${foot(i)}</div>`).join('')}${d.void ? '<div class="void-mark">VOID</div>' : ''}</div>`;
}
const _renderDocL = renderDoc;
renderDoc = function (d) { return d.kind === 'letter' ? letterSheet(d) : _renderDocL(d); };
const letterPDF = d => docPDF({ ...d, kind: 'letter', pdfTitle: 'Letter', pdfName: `${(d.no || 'letter').replace(/[^\w-]+/g, '_')}_${String(d.toCompany || d.toName || '').replace(/[^\w]+/g, '_').slice(0, 30)}.pdf` });

XV.letters = () => {
  const q = A.q.toLowerCase(); let L = [...S.letters].filter(l => !q || [l.no, l.toName, l.toCompany, l.subject, l.signName].join(' ').toLowerCase().includes(q)).sort((a, b) => (b.date || '').localeCompare(a.date || '') || (b.no || '').localeCompare(a.no || ''));
  return topbar('Letters', S.canWrite ? `<button class="btn pri" data-a="new" data-k="letter">${ico('plus')}New letter</button>` : '') +
    `<p class="mut" style="margin-top:0">Company letters on the Platinum Express letterhead, with the company stamp, ready to download as PDF.</p>
<div style="display:flex;gap:10px;margin-bottom:14px"><label class="search">${ico('search')}<input class="inp" id="q" placeholder="Search letters" value="${esc(A.q)}" aria-label="Search letters"></label></div>
<div class="card" style="padding:4px">${L.length ? tbl(['Ref', 'Date', 'To', 'Subject', 'Signed by'], L.map(l => `<tr class="row" data-a="ltview" data-id="${esc(l.id)}" tabindex="0"><td><b class="num">${esc(l.ref || l.no)}</b></td><td class="nw">${fDate(l.date)}</td><td>${esc(l.toName || '')}${l.toCompany ? `<div class="small mut">${esc(l.toCompany)}</div>` : ''}</td><td>${esc(l.subject || '')}</td><td>${esc(l.signName || '')}</td></tr>`)) : `<div class="empty"><h3>No letters yet</h3><p>Write a letter and it comes out on the company letterhead, stamped and signed off.</p>${S.canWrite ? `<button class="btn pri" data-a="new" data-k="letter">${ico('plus')}New letter</button>` : ''}</div>`}</div>`;
};
XNEW.letter = () => editLetter({ id: uid(), date: today(), greeting: 'Dear Sir/Madam,', closing: 'Yours faithfully,', signName: S.settings.signName || S.profile?.name || '', signTitle: S.settings.signTitle || '', stampOn: true });
function editLetter(d) {
  if (S.role === 'clerk' && d.no) { toast('Only the admin can change saved letters'); return; }
  A.lDraft = clean(d);
  const f = (lab, name, val, o = {}) => `<label class="f ${o.w || 'w2'}">${lab}${o.area ? `<textarea class="inp" name="${name}" ${o.rows ? `rows="${o.rows}"` : ''} placeholder="${esc(o.ph || '')}" ${o.id ? `id="${o.id}"` : ''}>${esc(val || '')}</textarea>` : o.sel ? `<select class="inp" name="${name}">${opts(o.sel, val)}</select>` : `<input class="inp" name="${name}" type="${o.type || 'text'}" value="${esc(val || '')}" placeholder="${esc(o.ph || '')}" ${o.list ? `list="${o.list}"` : ''}>`}${o.hint ? `<span class="small mut" style="font-weight:500">${o.hint}</span>` : ''}</label>`;
  openDrawer(dh(d.no ? 'Edit ' + esc(d.no) : 'New letter') + `<div class="db lt-split"><div id="lf" class="lt-form">
<h3 class="fh" style="margin-top:0">1 · Who it’s to</h3><div class="fg">${f('Name', 'toName', d.toName, { ph: 'e.g. Mrs Banda, or leave empty', list: 'ltcl' })}${f('Position', 'toTitle', d.toTitle, { ph: 'e.g. Procurement Officer' })}${f('Organisation', 'toCompany', d.toCompany, { list: 'ltcl' })}${f('Address', 'toAddress', d.toAddress, { area: true, rows: 3, ph: 'One line per address line' })}</div>
<h3 class="fh">2 · The letter</h3><div class="fg">${f('Date', 'date', d.date, { type: 'date' })}${f('Our reference', 'ref', d.ref, { ph: 'Leave empty to use ' + (d.no || ltNo(d.date)) })}${f('Your reference', 'yourRef', d.yourRef, { ph: 'optional' })}${f('Subject', 'subject', d.subject, { w: 'wf', ph: 'e.g. Quotation for transport of copper cathodes' })}${f('Greeting', 'greeting', d.greeting, { w: 'wf' })}
${f('Letter text', 'body', d.body, { w: 'wf', area: true, rows: 12, id: 'ltBody', ph: 'Type your letter here.', hint: 'Leave an empty line between paragraphs. Start a line with ## for a heading, or with - for a list.' })}</div>
<div class="chips" style="margin-top:8px"><button class="btn sm" data-a="ltins" data-k="## ">+ Heading</button><button class="btn sm" data-a="ltins" data-k="- ">+ List item</button></div>
<h3 class="fh">3 · Sign-off and stamp</h3><div class="fg">${f('Closing', 'closing', d.closing, { sel: ['Yours faithfully,', 'Yours sincerely,', 'Kind regards,', 'Best regards,'].map(x => [x, x]) })}${f('Signed by', 'signName', d.signName, { list: 'ltst' })}${f('Their title', 'signTitle', d.signTitle, { ph: 'e.g. Director' })}${f('Company stamp', 'stampOn', d.stampOn === false ? 'no' : 'yes', { sel: [['yes', 'Show the stamp'], ['no', 'No stamp']] })}${f('Date on the stamp', 'stampDate', d.stampDate || d.date, { type: 'date' })}</div></div>
<div class="lt-prev"><div class="ed-ph"><span class="pill p-ok">Live preview</span><span class="small mut">This is how it downloads</span></div><div class="preview-wrap" id="ltpw"><div class="preview-scale" id="ltps"></div></div></div></div>
<datalist id="ltcl">${S.clients.map(c => `<option value="${esc(c.name)}">`).join('')}</datalist><datalist id="ltst">${[...new Set([S.settings.signName, ...(S.staff || []).map(p => p.name), S.profile?.name].filter(Boolean))].map(v => `<option value="${esc(v)}">`).join('')}</datalist>
<div class="df"><span class="small mut" id="edMsg" role="alert"></span><span class="sp"></span><button class="btn" data-a="close">Cancel</button><button class="btn pri" data-a="ltsave">Save letter</button></div>`, true);
  $('#drawer').classList.add('xwide'); ltPreview();
}
const ltDraft = () => { const f = form($('#lf')); return { ...A.lDraft, ...f, stampOn: f.stampOn !== 'no', no: A.lDraft.no || ltNo(f.date) }; };
let _ltT; const ltSoon = () => { clearTimeout(_ltT); _ltT = setTimeout(ltPreview, 150); };
function ltPreview() {
  const box = $('#ltps'), w = $('#ltpw'); if (!box || !w || !$('#lf')) return;
  box.innerHTML = letterSheet(ltDraft()); const el = box.firstElementChild; const sc = Math.min(1, (w.clientWidth - 8) / 794);
  box.style.transform = `scale(${sc})`; box.style.transformOrigin = 'top left'; box.style.width = 794 * sc + 'px'; box.style.height = el.offsetHeight * sc + 'px';
}
async function saveLetter() {
  const x = ltDraft(), msg = t => $('#edMsg').textContent = t;
  if (!x.date) return msg('Choose the date.'); if (!x.body.trim()) return msg('Type the letter text.');
  if (!x.toName && !x.toCompany) return msg('Say who the letter is to (a name or an organisation).');
  if (x.body.length > 20000) return msg('That letter is too long for one document.');
  const isNew = !A.lDraft.no; if (!await put('letters', x)) return;
  logIt((isNew ? 'Wrote letter ' : 'Edited letter ') + (x.subject || ''), x.no); toast(x.no + ' saved'); viewLetter(x.id);
}
function viewLetter(id) {
  const d = byId('letters', id); if (!d) return closeDrawer();
  openDrawer(dh(`<span class="num">${esc(d.ref || d.no)}</span> · ${esc(d.subject || 'Letter')}`, `<span class="small mut">To ${esc([d.toName, d.toCompany].filter(Boolean).join(', '))} · ${fDate(d.date)}</span>`) +
    `<div class="df" style="border-top:0;border-bottom:1px solid var(--line);flex-wrap:wrap"><button class="btn pri" data-a="ltpdf" data-id="${esc(d.id)}">${ico('dl')}Download PDF</button>${S.canWrite ? `<button class="btn" data-a="ltcopy" data-id="${esc(d.id)}">${ico('copy')}Use as a new letter</button>` : ''}<span class="sp"></span>${can('edit') ? `<button class="btn ghost" data-a="ltedit" data-id="${esc(d.id)}">${ico('edit')}Edit</button>` : ''}${can('delete') ? `<button class="btn ghost bad" data-a="ltdel" data-id="${esc(d.id)}">${ico('trash')}Delete</button>` : ''}</div>
<div class="db"><div class="preview-wrap" id="ltpw"><div class="preview-scale" id="ltps"></div></div></div>`, true);
  A.lDraft = clean(d); const box = $('#ltps'), w = $('#ltpw'); box.innerHTML = letterSheet(d); const sc = Math.min(1, (w.clientWidth - 8) / 794); box.style.transform = `scale(${sc})`; box.style.transformOrigin = 'top left'; box.style.width = 794 * sc + 'px'; box.style.height = box.firstElementChild.offsetHeight * sc + 'px';
}
Object.assign(XACT, {
  ltview: b => viewLetter(b.dataset.id),
  ltsave: () => saveLetter(),
  ltedit: b => { const d = byId('letters', b.dataset.id); if (d) editLetter(d); },
  ltcopy: b => { const d = byId('letters', b.dataset.id); if (d) editLetter({ ...clean(d), id: uid(), no: '', ref: '', date: today(), stampDate: '', createdAt: '', by: '' }); },
  ltpdf: b => { const d = byId('letters', b.dataset.id); if (d) letterPDF(d); },
  ltdel: async b => { const d = byId('letters', b.dataset.id); if (d && await confirmBox(`Delete letter ${d.no} for good?`, 'Delete', true)) { await del('letters', d.id); logIt('Deleted letter', d.no); closeDrawer(); } },
  ltins: b => { const t = $('#ltBody'); if (!t) return; const p = t.selectionStart, v = t.value, pre = p && v[p - 1] !== '\n' ? '\n\n' : ''; t.value = v.slice(0, p) + pre + b.dataset.k + v.slice(p); t.focus(); t.selectionStart = t.selectionEnd = p + pre.length + b.dataset.k.length; ltSoon(); }
});
document.addEventListener('input', e => { if (e.target.closest('#lf')) ltSoon(); });
document.addEventListener('change', e => { if (e.target.closest('#lf')) ltSoon(); });
addEventListener('resize', () => { if ($('#lf')) ltSoon(); });
