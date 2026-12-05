"use strict";
// Task list (todo dock) helper: publishes progress ratios as CSS variables for
// the segmented bar and keeps the in-progress step scrolled into view. Only
// presentation attributes are written; the list itself stays owned by React.
function install() {
  let q = 0;
  const lastActive = new WeakMap();
  const sync = () => {
    q = 0;
    for (const panel of document.querySelectorAll('section[data-testid="todo-panel"]')) {
      const list = panel.querySelector('ul');
      const items = list ? [...list.children] : [];
      const title = panel.querySelector('[class$="_title"]');
      let n = items.length, done = 0, active = 0, current = null;
      if (n) {
        for (const li of items) {
          const st = li.getAttribute('data-status');
          if (st === 'completed') done++;
          else if (st === 'in_progress') { active++; if (!current) current = li; }
        }
      } else {
        const text = (panel.querySelector('[class$="_progress"]') || {}).textContent || '';
        const nums = (text.match(/\d+/g) || []).map(Number);
        n = nums.reduce((a, b) => a + b, 0);
        const m = (re) => { const r = text.match(re); return r ? Number(r[1]) : 0; };
        done = m(/(\d+)\s*已完成/); active = m(/(\d+)\s*进行中/);
        if (!/已完成|进行中|待处理/.test(text)) { done = 0; active = 0; }
      }
      if (!n) continue;
      const pct = (v) => (Math.round((v / n) * 1000) / 10) + '%';
      panel.style.setProperty('--ae-tn', String(n));
      panel.style.setProperty('--ae-td', pct(done));
      panel.style.setProperty('--ae-ta', pct(done + active));
      panel.toggleAttribute('data-ae-todo-many', n > 24);
      panel.toggleAttribute('data-ae-todo-done', done === n);
      if (title && title.getAttribute('data-ae-frac') !== done + '/' + n) title.setAttribute('data-ae-frac', done + '/' + n);
      if (list && current) {
        const key = current.textContent;
        if (lastActive.get(list) !== key) {
          lastActive.set(list, key);
          const top = current.offsetTop - list.offsetTop;
          if (top < list.scrollTop || top + current.offsetHeight > list.scrollTop + list.clientHeight) {
            list.scrollTop = Math.max(0, top - Math.round(list.clientHeight / 3));
          }
        }
      }
    }
  };
  const schedule = () => { if (!q) q = requestAnimationFrame(sync); };
  const mo = new MutationObserver(schedule);
  mo.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['data-status', 'aria-expanded'] });
  schedule();
  return () => { mo.disconnect(); if (q) cancelAnimationFrame(q); };
}

module.exports = { install };
