/* Shared course header. The static fallback remains available without JS. */
(() => {
  const app = window.GOB;
  const template = "<header><a class=\"brand\" href=\"index.html\">General, Organic &amp; Biological Chemistry</a><p>Introductory college chemistry   /   Independent self-study</p></header>";
  class Component extends app.CourseElement {
    connectedCallback() {
      super.connectedCallback();
      if (!this.rendered) { this.render(template); this.rendered = true; }
      this.watch(app.route, () => this.update());
      this.update();
    }
    update() {
      // No page-specific state.
    }
  }
  customElements.define('course-header', Component);
})();
