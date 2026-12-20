// Static checks for nowlin.org pages. Run: node tests/check.mjs
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const pages = [
  'index.html', 'calc/index.html', 'chess/index.html', 'sabacc/index.html',
  'prices/index.html', 'contact/index.html', 'goodnews/index.html',
];
let failures = 0;
const fail = (page, msg) => { console.error(`FAIL ${page}: ${msg}`); failures++; };

for (const page of pages) {
  const html = readFileSync(new URL(`../${page}`, import.meta.url), 'utf8');
  if (!html.includes('Content-Security-Policy')) fail(page, 'missing CSP meta');
  if (!html.includes('name="referrer"')) fail(page, 'missing referrer meta');
  if (/fonts\.(googleapis|gstatic)\.com/.test(html)) fail(page, 'loads Google Fonts');
  if ((page.startsWith('chess/') || page.startsWith('sabacc/')) && html.includes('innerHTML')) {
    fail(page, 'uses innerHTML');
  }
  for (const match of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) {
    try { new vm.Script(match[1]); }
    catch (err) { fail(page, `inline script syntax: ${err.message}`); }
  }
}
if (failures) { console.error(`${failures} check(s) failed`); process.exit(1); }
console.log(`All checks passed for ${pages.length} pages.`);
