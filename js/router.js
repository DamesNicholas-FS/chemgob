/* Progressive router: real .html URLs, History API and normal-navigation fallback. */
(() => {
  const app = window.GOB;
  if (!/^https?:$/.test(location.protocol) || !window.fetch || !window.history.pushState) return;
  let controller, renderedPath = app.pathOf(location.href);
  const cache = new Map(); const maxCache = 8;
  const state = () => ({ gob: true, x: scrollX, y: scrollY });
  history.replaceState(state(), '', location.href);
  history.scrollRestoration = 'manual';
  let scrollFrame = 0;
  addEventListener('scroll', () => {
    if (scrollFrame) return;
    scrollFrame = requestAnimationFrame(() => {
      scrollFrame = 0;
      if (app.pathOf(location.href) === renderedPath) history.replaceState(state(), '', location.href);
    });
  }, { passive: true });
  function scrollToTarget(url, saved) {
    if (saved?.gob) { scrollTo(saved.x || 0, saved.y || 0); return; }
    if (url.hash) {
      let id; try { id = decodeURIComponent(url.hash.slice(1)); } catch { id = url.hash.slice(1); }
      const target = document.getElementById(id);
      if (target) { const parent = target.closest('details'); if (parent) parent.open = true; target.scrollIntoView(); return; }
    }
    scrollTo(0, 0);
  }
  async function navigate(url, { pop = false, saved = null } = {}) {
    controller?.abort(); controller = new AbortController(); const signal = controller.signal;
    const path = app.pathOf(url);
    if (!path) { location.assign(url); return; }
    if (path === renderedPath && pop) { document.querySelector('main#main')?.removeAttribute('aria-busy'); scrollToTarget(url, saved); return; }
    const old = document.querySelector('main#main'); old.setAttribute('aria-busy', 'true');
    try {
      const request = new URL(url); request.hash = '';
      let html = cache.get(request.href);
      if (!html) {
        const response = await fetch(request.href, { signal, credentials: 'same-origin' });
        if (!response.ok || !app.pathOf(response.url)) throw new Error('Page unavailable');
        html = await response.text();
        if (cache.size >= maxCache) cache.delete(cache.keys().next().value);
        cache.set(request.href, html);
      }
      if (signal.aborted) return;
      const doc = new DOMParser().parseFromString(html, 'text/html');
      const main = doc.querySelector('main#main'); if (!main) throw new Error('Missing course content');
      if (!pop) { history.replaceState(state(), '', location.href); history.pushState({gob:true,x:0,y:0}, '', url); }
      // Relative links in imported content resolve against the newly pushed URL.
      const next = document.importNode(main, true); old.replaceWith(next);
      document.title = doc.title; renderedPath = path; app.route.set(app.readPage(next));
      next.focus({ preventScroll: true }); scrollToTarget(url, saved);
    } catch (error) {
      if (!signal.aborted) location.assign(url);
    } finally { if (!signal.aborted) old.removeAttribute('aria-busy'); }
  }
  document.addEventListener('click', event => {
    const a = event.target.closest?.('a[href]');
    if (!a || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || a.hasAttribute('download') || (a.target && a.target !== '_self')) return;
    const url = new URL(a.href); if (!app.pathOf(url)) return;
    if (url.pathname === location.pathname && url.search === location.search) return;
    event.preventDefault(); navigate(url);
  });
  addEventListener('popstate', event => navigate(new URL(location.href), {pop:true,saved:event.state}));
})();
