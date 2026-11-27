/* Shared course footer. The static fallback remains available without JS. */
(() => {
  const app = window.GOB;
  const template = "<footer><p data-book-list=\"\">Academic references: OpenStax, Rice University. Access for free: <a href=\"https://openstax.org/books/chemistry-2e/pages/1-introduction\">Chemistry 2e</a>; <a href=\"https://openstax.org/books/organic-chemistry/pages/1-why-this-chapter\">Organic Chemistry</a>; <a href=\"https://openstax.org/books/biology-2e/pages/1-introduction\">Biology 2e</a>.</p><p>Original AI-assisted noncommercial educational materials. Adaptations offered under <a href=\"https://creativecommons.org/licenses/by-nc-sa/4.0/\">CC BY-NC-SA 4.0</a>. <a href=\"https://help.openstax.org/s/article/Using-OpenStax-Content-with-AI-Tools\">OpenStax AI-use policy</a>. <a href=\"resources.html\">References and licensing</a>. Independent course; not affiliated with Stanford or OpenStax.</p><p class=\"ai-disclosure\"><svg aria-hidden=\"true\" fill=\"none\" viewBox=\"0 0 28 28\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M12 1.8c.9 6.1 3.1 8.4 9.2 9.2-6.1.9-8.3 3.1-9.2 9.2-.9-6.1-3.1-8.3-9.2-9.2 6.1-.8 8.3-3.1 9.2-9.2Z\" fill=\"#626262\"></path><path d=\"M23 13.5c.5 3.4 1.8 4.7 5 5.2-3.2.5-4.5 1.8-5 5.2-.5-3.4-1.8-4.7-5-5.2 3.2-.5 4.5-1.8 5-5.2ZM5.5 19c.4 2.2 1.3 3.1 3.5 3.5-2.2.4-3.1 1.3-3.5 3.5-.4-2.2-1.3-3.1-3.5-3.5 2.2-.4 3.1-1.3 3.5-3.5Z\" fill=\"#888\"></path></svg><span><strong>Made with AI</strong><br/>Based on reputable, openly licensed academic sources.</span></p></footer>";
  class Component extends app.CourseElement {
    connectedCallback() {
      super.connectedCallback();
      if (!this.rendered) { this.render(template); this.rendered = true; }
      this.watch(app.route, () => this.update());
      this.update();
    }
    update() {
      const books = app.route.get().books;
      const line = this.querySelector('[data-book-list]');
      line.replaceChildren(document.createTextNode('Academic references: OpenStax, Rice University. Access for free: '));
      const refs = {"general": "https://openstax.org/books/chemistry-2e/pages/1-introduction", "organic": "https://openstax.org/books/organic-chemistry/pages/1-why-this-chapter", "biology": "https://openstax.org/books/biology-2e/pages/1-introduction"};
      const labels = {"general": "Chemistry 2e", "organic": "Organic Chemistry", "biology": "Biology 2e"};
      books.forEach((key, i) => {
        if (i) line.append('; ');
        const a = document.createElement('a'); a.href = refs[key]; a.textContent = labels[key]; line.append(a);
      });
      line.append('.');
    }
  }
  customElements.define('course-footer', Component);
})();
