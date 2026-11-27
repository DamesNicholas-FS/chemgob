# General, Organic & Biological Chemistry

Traditional university-style self-study course. 16 chapters, 48 lessons, 72 static HTML pages.

## Open locally
Double-click `index.html`. All course pages, styles, and shared Web Components work without an internet connection in browsers that permit local scripts. The router deliberately uses normal links for `file://` URLs. External textbook links require internet access.

## Publish to GitHub Pages
Copy the **contents** of this folder (including `.nojekyll`) to the repository root. In Settings → Pages, select Deploy from a branch, then your branch and `/ (root)`. No package manager, bundler, server or build step required for publishing. All 72 paths correspond to real HTML files, so direct links and reloads work on project subpaths.

## Architecture
- `components/header.js`, `navigation.js`, `footer.js`: shared native custom elements using light DOM to keep the approved styling. Edit the shared templates here. Static fallback header/footer and full chapter navigation remain in each page for browsers with JavaScript disabled.
- `js/state.js`: `createStore`, subscription/unsubscription and custom-element mount/unmount lifecycle (small equivalents to state and effects, not React hooks). Contains the route allowlist.
- `js/router.js`: optional History API navigation enhancement over real links; fetches static HTML and replaces only main content, preserving the sidebar. Uses an eight-page in-memory cache. Full navigation fallback on fetch failure; ordinary navigation when using `file://`.
- `css/styles.css`: original course appearance. `css/tailwind.css`: generated Tailwind layout utilities only (no reset/preflight).
- `lessons/`: standalone static HTML instructional material and references; no client-side rendering needed to read it.

When adding a page, add its relative path to the route allowlist in `js/state.js` and to navigation as appropriate; ordinary links still work if a page is not registered. Keep the no-JavaScript fallback links and citations in the static pages current when editing shared components.

## Licensing and attribution
Course educational adaptations remain CC BY-NC-SA 4.0 as noted on the pages. Refer to `resources.html` for textbook attribution and AI-use policy. The course is independent of Stanford and OpenStax. Tailwind CSS is MIT licensed (see `css/TAILWIND-LICENSE`). Do not treat an openly published educational course as permission for unrestricted commercial reuse.

## Maintenance
Compiled CSS is included. To regenerate the small Tailwind utility file when adding utility classes, see `tools/compile-tailwind.cjs`; only this optional developer workflow needs Node and Tailwind CSS 4.1.10 installed.

### Sequential reading and formula styling
Chapter overviews prioritize their first teaching lesson, with a separate optional chapter-skip link. The final lesson in a chapter leads to the next overview. Inline mathematical expressions use `.formula-inline`; existing display equations use `.equation`. No extra script or dependency is required.

### Formula styling and accessibility
Formula surfaces follow a minimal documentation-style design without font overrides or a smaller text size. Their default text/background contrast exceeds WCAG 2.2 AA minimum. Colors are ordinary CSS custom properties, with no forced light color scheme, no dark theme, and a forced-colors adaptation for operating-system high-contrast mode. Third-party browser extensions control their own color transformations and cannot be guaranteed by this site. The chapters tree is nested under Course materials in both shared and static fallback navigation.

### Print-first assignments and exams
Select a chapter, midterm or cumulative final, then click **Generate questions & print**. The component creates an original randomized set in memory and immediately calls the native browser print dialog. No questions are displayed in normal screen media. The print stylesheet isolates the paper worksheet from the rest of the website; use Print or Save as PDF. The latest set can be reprinted and its matching worked answer key printed separately, using the same set ID. A page reload clears the current set; print/save both before refreshing or generating another set. The exam includes 25 midterm or 49 final questions; chapter assignments have three or four questions. Original fixed practice questions are retained in inert HTML templates, not visible in the course interface. Lesson self-checks remain instructional material. No document library, external service, or backend needed. This is not a secure exam platform: a user with developer tools can inspect the client-side question bank and answers. Actual print settings (paper size, headers and footers, printer selection) are controlled by the browser. Browser extensions and all printers cannot be guaranteed.

## Scientific typesetting and expanded print sets
- Native HTML MathML provides math glyphs, exponents, chemical subscripts and stacked fractions in supported browsers; no CDN, TeX runtime or additional library is needed. The site retains its existing documentation-style inline formula surface.
- Each chapter assignment has 15 questions, midterms 40 and cumulative finals 64. Questions mix parameterized numeric problems, multiple choice and sampled written-response items from the existing course bank. Exact prompt duplicates are rejected within a chapter set.
- Questions are hidden until native print preview; matching answer keys and reprints use the same generated set. Some concept questions recur across sets.

## Study notes
All 48 teaching lessons and 16 chapter overviews include a native study-notes accordion immediately after the summary. Open the linked standalone `notes/` page in a new tab to print or save as PDF. Notes preserve the original mathematical markup, examples, sources and review answers; the teaching lesson notes also contain topic-specific study prompts. The sheets work without JS using the browser print command.
