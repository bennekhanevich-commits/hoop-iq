/* Builds the game from src/ (no dependencies):
     index.html    the website, photos loaded from photos/
     Hoop-IQ.html  one single file with everything inside, for downloading and for the claude.ai page
   Run: node build.mjs          (add --check to only verify that the built files are up to date) */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const read = f => fs.readFileSync(path.join(root, f), 'utf8').replace(/\r\n/g, '\n');
const MIME = { '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp' };

export function build() {
  const scripts = fs.readdirSync(path.join(root, 'src/js')).filter(f => f.endsWith('.js')).sort().map(f => read('src/js/' + f)).join('');
  const page = read('src/index.html').replace('/*{{styles}}*/\n', () => read('src/styles.css')).replace('/*{{scripts}}*/\n', () => scripts);
  /* parts between "web only" marks (install as an app, offline support) are left out of the single file */
  const web = page.replace(/<!--\/?web-only-->\n?/g, '');
  const single = page.replace(/<!--web-only-->[\s\S]*?<!--\/web-only-->\n?/g, '')
    .replace(/"(photos\/[a-z0-9-]+(\.\w+))"/g, (_, f, ext) => `"data:${MIME[ext]};base64,${fs.readFileSync(path.join(root, f)).toString('base64')}"`);
  return { 'index.html': web, 'Hoop-IQ.html': single };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const out = build(), check = process.argv.includes('--check');
  let stale = 0;
  for (const [f, text] of Object.entries(out)) {
    if (check) { if (read(f) !== text) { stale++; console.error(f + ' is out of date. Run: node build.mjs'); } }
    else { fs.writeFileSync(path.join(root, f), text); console.log(`${f}  ${(text.length / 1048576).toFixed(2)} MB`); }
  }
  process.exit(stale ? 1 : 0);
}
