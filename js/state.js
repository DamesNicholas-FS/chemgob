/* Small vanilla reactive primitives, not a React runtime. */
(() => {
  const root = new URL('../', document.currentScript.src);
  const pages = new Set(["description.html", "exams.html", "glossary.html", "index.html", "lessons/lesson-01-01.html", "lessons/lesson-01-02.html", "lessons/lesson-01-03.html", "lessons/lesson-01.html", "lessons/lesson-02-01.html", "lessons/lesson-02-02.html", "lessons/lesson-02-03.html", "lessons/lesson-02.html", "lessons/lesson-03-01.html", "lessons/lesson-03-02.html", "lessons/lesson-03-03.html", "lessons/lesson-03.html", "lessons/lesson-04-01.html", "lessons/lesson-04-02.html", "lessons/lesson-04-03.html", "lessons/lesson-04.html", "lessons/lesson-05-01.html", "lessons/lesson-05-02.html", "lessons/lesson-05-03.html", "lessons/lesson-05.html", "lessons/lesson-06-01.html", "lessons/lesson-06-02.html", "lessons/lesson-06-03.html", "lessons/lesson-06.html", "lessons/lesson-07-01.html", "lessons/lesson-07-02.html", "lessons/lesson-07-03.html", "lessons/lesson-07.html", "lessons/lesson-08-01.html", "lessons/lesson-08-02.html", "lessons/lesson-08-03.html", "lessons/lesson-08.html", "lessons/lesson-09-01.html", "lessons/lesson-09-02.html", "lessons/lesson-09-03.html", "lessons/lesson-09.html", "lessons/lesson-10-01.html", "lessons/lesson-10-02.html", "lessons/lesson-10-03.html", "lessons/lesson-10.html", "lessons/lesson-11-01.html", "lessons/lesson-11-02.html", "lessons/lesson-11-03.html", "lessons/lesson-11.html", "lessons/lesson-12-01.html", "lessons/lesson-12-02.html", "lessons/lesson-12-03.html", "lessons/lesson-12.html", "lessons/lesson-13-01.html", "lessons/lesson-13-02.html", "lessons/lesson-13-03.html", "lessons/lesson-13.html", "lessons/lesson-14-01.html", "lessons/lesson-14-02.html", "lessons/lesson-14-03.html", "lessons/lesson-14.html", "lessons/lesson-15-01.html", "lessons/lesson-15-02.html", "lessons/lesson-15-03.html", "lessons/lesson-15.html", "lessons/lesson-16-01.html", "lessons/lesson-16-02.html", "lessons/lesson-16-03.html", "lessons/lesson-16.html", "outline.html", "practice.html", "resources.html", "schedule.html"]);
  function pathOf(value) {
    const url = new URL(value, location.href);
    if (url.protocol !== root.protocol || url.host !== root.host || !url.pathname.startsWith(root.pathname)) return null;
    const path = url.pathname.slice(root.pathname.length) || 'index.html';
    return pages.has(path) ? path : null;
  }
  function createStore(initial) {
    let value = initial; const subscribers = new Set();
    return {
      get: () => value,
      set(next) { const updated = typeof next === 'function' ? next(value) : next; if (Object.is(value, updated)) return; value = updated; for (const fn of [...subscribers]) fn(value); },
      subscribe(fn) { subscribers.add(fn); return () => subscribers.delete(fn); }
    };
  }
  function readPage(main = document.querySelector('main')) {
    return { path: pathOf(location.href), books: (main?.dataset.books || 'general organic biology').split(' ').filter(Boolean) };
  }
  const route = createStore(readPage());
  class CourseElement extends HTMLElement {
    connectedCallback() { this.cleanups = []; }
    disconnectedCallback() { for (const fn of this.cleanups || []) fn(); this.cleanups = []; }
    // Similar to an effect with cleanup: subscribe while the component is mounted.
    watch(store, effect) { this.cleanups.push(store.subscribe(effect)); }
    render(html) {
      const template = document.createElement('template'); template.innerHTML = html;
      // All shared-component relative URLs resolve from the course directory, even in /lessons/.
      template.content.querySelectorAll('a[href]').forEach(a => {
        const href = a.getAttribute('href'); if (!href.startsWith('#')) a.href = new URL(href, root).href;
      });
      this.replaceChildren(template.content);
    }
  }
  window.GOB = { root, pages, pathOf, createStore, readPage, route, CourseElement };
})();
