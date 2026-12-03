#!/usr/bin/env node
// Builds the project site (GitHub Pages) into _site/: the landing page from site/,
// plus demo.html, the real Wrapped player with its built-in sample data.
//
//   node scripts/build-site.mjs [--out _site]
//
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const i = process.argv.indexOf('--out');
const OUT = path.resolve(ROOT, i > -1 ? process.argv[i + 1] : '_site');
const A = f => path.join(ROOT, 'assets', f);
const b64 = f => fs.readFileSync(A(f)).toString('base64');

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(path.join(OUT, 'fonts'), { recursive: true });
for (const f of fs.readdirSync(path.join(ROOT, 'site'))) fs.copyFileSync(path.join(ROOT, 'site', f), path.join(OUT, f));
for (const f of ['archivo-latin.woff2', 'archivo-latin-ext.woff2', 'OFL.txt']) fs.copyFileSync(A('fonts/' + f), path.join(OUT, 'fonts', f));
fs.copyFileSync(A('ais-logo-on-dark.png'), path.join(OUT, 'ais.png'));

// No data is inlined, so the player falls back to its sample data (?demo=1 forces it too).
const demo = fs.readFileSync(A('template.html'), 'utf8')
  .replaceAll('__AIS_LOGO_DARK__', 'data:image/png;base64,' + b64('ais-logo-on-dark.png'))
  .replaceAll('__AIS_LOGO_LIGHT__', 'data:image/png;base64,' + b64('ais-logo-on-light.png'))
  .replace('__ARCHIVO_LATIN__', () => 'fonts/archivo-latin.woff2')
  .replace('__ARCHIVO_LATIN_EXT__', () => 'fonts/archivo-latin-ext.woff2')
  .replace('<title>', '<meta name="robots" content="noindex"><title>');
fs.writeFileSync(path.join(OUT, 'demo.html'), demo);
fs.writeFileSync(path.join(OUT, '.nojekyll'), '');
console.log(OUT);
