/* Automatic checks. Run: node --test tests/ */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from '../build.mjs';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = n => fs.readFileSync(path.join(root, 'src/js', n + '.js'), 'utf8').replace(/\r\n/g, '\n');
const between = (s, a, b) => { const i = s.indexOf(a), j = b ? s.indexOf(b, i) : s.length; assert.ok(i >= 0 && j > i, 'marker: ' + a); return s.slice(i, j); };
const page = build()['index.html'];

const helpers = `const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};`;
const data = src('02-data'), jerseys = between(src('04-jerseys'), 'const JG=[', '/* skin tones');
const game = new Function(helpers + data + jerseys + between(src('13-connections'), 'const CATS=', 'const GCOL') +
  between(src('09-guess-number'), 'const PHOTO=', 'const credit=') + between(src('04-jerseys'), 'const EXACT=', 'function jerseyQ') +
  'return{BANK,JG,JQ,EXACT,JX,CATS,PHOTO,makePuzzle}')();
const physics = new Function(between(src('17-court3d'), 'const HOOP=', 'let COURT=null;') + 'return{planShot,ballStep}')();

test('the built files match the source code', () => {
  for (const [f, text] of Object.entries(build())) assert.ok(fs.readFileSync(path.join(root, f), 'utf8').replace(/\r\n/g, '\n') === text, f + ' is out of date, run node build.mjs');
});

test('the page has valid JavaScript and no duplicate ids', () => {
  for (const m of page.matchAll(/<script>([\s\S]*?)<\/script>/g)) new Function(m[1]);
  const ids = [...page.slice(0, page.indexOf('<script>\n{')).matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
  assert.equal(new Set(ids).size, ids.length);
});

test('no secrets or personal details in the code', () => {
  const files = ['src/index.html', 'src/styles.css', 'README.md', 'build.mjs', ...fs.readdirSync(path.join(root, 'src/js')).map(f => 'src/js/' + f)];
  for (const f of files) assert.doesNotMatch(fs.readFileSync(path.join(root, f), 'utf8'), /HOOP-[A-Z0-9]{8}|sk_(live|test)_|gh[pousr]_\w{20}|github_pat_|[\w.]+@(gmail|outlook|hotmail)\./i, f);
});

test('every question has one right answer and at least 3 different wrong ones', () => {
  assert.ok(game.BANK.length > 400);
  for (const b of game.BANK) {
    const wrong = new Set((b.w || b.pool).filter(x => x !== b.a));
    assert.ok(b.q && b.a && wrong.size >= 3, b.q);
    if (b.w) assert.ok(!b.w.includes(b.a), b.q);
  }
});

test('every Guess the Number player has a credited photo that exists', () => {
  assert.ok(game.JQ.length >= 75);
  for (const [, name, number] of game.JQ) {
    const p = game.PHOTO[name];
    assert.ok(p && fs.existsSync(path.join(root, p[0])), name);
    assert.ok(p[1] && /^(CC|Public domain)/.test(p[2]) && p[3].startsWith('https://commons.wikimedia.org/'), 'credit: ' + name);
    assert.match(number, /^\d{1,2}$/);
  }
});

test('Hoop Connections always makes a fair puzzle', () => {
  for (let d = 0; d < 4; d++) for (let i = 0; i < 250; i++) {
    const g = game.makePuzzle(d);
    assert.ok(g, 'no puzzle at level ' + d);
    assert.equal(new Set(g.flatMap(x => x.ns)).size, 16);
    for (const a of g) for (const n of a.ns) assert.equal(g.filter(x => game.CATS.c[x.k].has(n)).length, 1, n + ' fits two groups');
  }
});

test('3D shots always end the way the timing says', () => {
  for (const [kind, side] of [[0, 1], [1, 1], [1, -1], [2, 1], [2, -1]]) for (let i = 0; i < 40; i++) {
    const b = physics.planShot(kind, side);
    while (b.t < 2.49) physics.ballStep(b);
    assert.equal(!!b.made, kind < 2);
    if (kind === 0) assert.ok(!b.rim && !b.glass, 'a swish touches nothing');
  }
});
