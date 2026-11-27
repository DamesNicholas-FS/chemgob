/* Printable static study sheets. Native print is also available without JS. */
document.querySelectorAll('[data-print-notes]').forEach(button => { button.hidden = false; button.addEventListener('click', () => window.print()); });
