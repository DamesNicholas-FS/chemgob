// Optional maintenance only: npm install --no-save tailwindcss@4.1.10
const fs = require('node:fs');
const path = require('node:path');
const { compile } = require('tailwindcss');
(async () => {
  const compiler = await compile('@theme { --spacing: 0.25rem; } @tailwind utilities;');
  const utilities = ['mx-auto','gap-6','items-start','flex','flex-wrap','justify-between','gap-3'];
  fs.writeFileSync(path.join(__dirname,'../css/tailwind.css'), compiler.build(utilities));
})().catch(error => { console.error(error); process.exitCode = 1; });
