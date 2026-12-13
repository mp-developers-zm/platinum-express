/* Craft layer (v18): feedback details that need a little script.
   - Invalid fields shake and get a red edge until fixed.
   Self-contained: it only listens and adds classes, so it can't break app logic. */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const shake = el => {
    if (!el || reduce.matches) return;
    el.classList.remove('cr-shake'); void el.offsetWidth; el.classList.add('cr-shake');
    el.addEventListener('animationend', () => el.classList.remove('cr-shake'), { once: true });
  };

  // Browser validation fails (required, pattern, min/max): mark and shake the field
  document.addEventListener('invalid', e => {
    const f = e.target; if (!(f instanceof HTMLElement)) return;
    f.setAttribute('aria-invalid', 'true'); f.classList.add('cr-bad'); shake(f);
  }, true);
  // Clear the mark as soon as the person edits the field
  document.addEventListener('input', e => {
    const f = e.target;
    if (f && f.classList && f.classList.contains('cr-bad') && f.checkValidity && f.checkValidity()) {
      f.classList.remove('cr-bad'); f.removeAttribute('aria-invalid');
    }
  }, true);

  // Phone tables: each cell shows its column name (the CSS reads data-l), so copy it from the table heading
  const label = root => root.querySelectorAll('table.stack').forEach(t => {
    const heads = [...t.querySelectorAll('thead th')].map(th => th.textContent.trim());
    if (!heads.length) return;
    t.querySelectorAll('tbody tr').forEach(tr => {
      let i = 0;
      [...tr.children].forEach(td => {
        const span = +td.getAttribute('colspan') || 1;
        if (!td.hasAttribute('data-l') && span === 1 && heads[i]) td.setAttribute('data-l', heads[i]);
        i += span;
      });
    });
  });
  const watch = id => { const el = document.getElementById(id); if (!el) return; label(el); new MutationObserver(() => label(el)).observe(el, { childList: true, subtree: true }); };
  ['main', 'drawer', 'modal'].forEach(watch);
})();
