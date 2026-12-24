/* Progressive theme enhancement; no changes to the original router or film. */
(() => {
  const root = document.documentElement;
  const key = 'atn-theme-v12';
  let theme = 'light';
  try { const saved = localStorage.getItem(key); if (saved === 'dark' || saved === 'light') theme = saved; } catch {}
  root.dataset.theme = theme;
  const meta = document.querySelector('meta[name="theme-color"]');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const apply = value => {
    theme = value;
    root.dataset.theme = value;
    if (meta) meta.content = value === 'light' ? '#edf1f3' : '#0a0d10';
    try { localStorage.setItem(key, value); } catch {}
    sync();
  };
  function sync() {
    const btn = document.querySelector('.theme-switch');
    if (!btn) return;
    const ar = root.lang === 'ar';
    const label = theme === 'light' ? (ar ? 'التبديل إلى الوضع الليلي' : 'Switch to dark mode') : (ar ? 'التبديل إلى الوضع النهاري' : 'Switch to light mode');
    btn.setAttribute('aria-label',label); btn.title = label;
    btn.setAttribute('aria-pressed',String(theme === 'dark'));
  }
  document.addEventListener('DOMContentLoaded', () => {
    apply(theme);
    const btn = document.querySelector('.theme-switch');
    btn?.addEventListener('click', () => {
      const next = theme === 'light' ? 'dark' : 'light';
      // Crossfade the actual page while preserving its scroll and interactive state.
      if (!reduced.matches && document.startViewTransition) {
        document.startViewTransition(() => apply(next));
      } else apply(next);
    });
    new MutationObserver(sync).observe(root, {attributes:true,attributeFilter:['lang','dir']});
    if (matchMedia('(hover:hover) and (pointer:fine)').matches && !reduced.matches) {
      const hero = document.querySelector('.opening');
      let queued = false, x = 50, y = 50;
      hero?.addEventListener('pointermove', e => {
        const r = hero.getBoundingClientRect(); x = (e.clientX-r.left)/r.width*100; y = (e.clientY-r.top)/r.height*100;
        if (!queued) { queued = true; requestAnimationFrame(() => { hero.style.setProperty('--light-x',x+'%'); hero.style.setProperty('--light-y',y+'%'); queued = false; }); }
      }, {passive:true});
      hero?.addEventListener('pointerleave', () => { hero.style.setProperty('--light-x','67%'); hero.style.setProperty('--light-y','35%'); });
    }
  });
})();
