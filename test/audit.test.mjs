import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DEMO_CATALOG, REPO_CATALOG, I18N } from '../src/i18n.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function collectKeys(obj, prefix = '') {
  const keys = [];
  for (const [k, v] of Object.entries(obj)) {
    const full = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      keys.push(...collectKeys(v, full));
    } else {
      keys.push(full);
    }
  }
  return keys.sort();
}

function getByPath(obj, dotPath) {
  return dotPath.split('.').reduce((acc, part) => acc?.[part], obj);
}

test('ES/EN translation parity and no untranslated Spanish in EN', () => {
  const esKeys = collectKeys(I18N.es);
  const enKeys = collectKeys(I18N.en);
  assert.deepEqual(esKeys, enKeys, 'ES and EN must have identical key sets');

  const spanishLeakPattern = /\b(Qué|Cómo|Código|Todos|Todas|Oscuro|Claro|Abrir|Pruébalo|Diseñadas|Construido|Saltar|Buscar|Ningún|Archivo|Selección)\b/;
  for (const key of enKeys) {
    const val = getByPath(I18N.en, key);
    assert.equal(typeof val, 'string', `EN key ${key} must be a string`);
    assert.ok(val.trim().length > 0, `EN key ${key} must be non-empty`);
    assert.ok(!spanishLeakPattern.test(val), `EN key ${key} appears to contain Spanish: "${val}"`);
  }
});

test('All 6 flagship demos and 16 additional repos (22 total) have translations and valid URLs', () => {
  assert.equal(DEMO_CATALOG.length, 6);
  assert.equal(REPO_CATALOG.length, 16);
  const seen = new Set();

  for (const item of DEMO_CATALOG) {
    assert.ok(!seen.has(item.id), `Duplicate id ${item.id}`);
    seen.add(item.id);
    assert.ok(I18N.es.demos[item.id], `Missing ES demo copy for ${item.id}`);
    assert.ok(I18N.en.demos[item.id], `Missing EN demo copy for ${item.id}`);
    const imgPath = path.join(ROOT, item.preview);
    assert.ok(fs.existsSync(imgPath), `Missing preview image: ${item.preview}`);
    assert.ok(fs.statSync(imgPath).size > 2000, `Preview image too small: ${item.preview}`);
  }

  for (const item of REPO_CATALOG) {
    assert.ok(!seen.has(item.id), `Duplicate id ${item.id}`);
    seen.add(item.id);
    assert.ok(I18N.es.repos[item.id], `Missing ES repo copy for ${item.id}`);
    assert.ok(I18N.en.repos[item.id], `Missing EN repo copy for ${item.id}`);
    assert.match(item.url, /^https:\/\//);
    if (item.id === 'hafek') {
      assert.equal(item.privateSource, true);
      assert.equal(item.repoUrl, undefined);
      continue;
    }
    assert.match(item.repoUrl, /^https:\/\/github\.com\/Andres-DLT\//);
  }
  assert.equal(seen.size, 22);
});

test('HTML has OG/Twitter meta tags, data-i18n coverage, search, and no fragile CDNs', () => {
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  for (const prop of ['og:title', 'og:description', 'og:image', 'og:url', 'twitter:card', 'twitter:image']) {
    assert.ok(html.includes(prop), `Missing meta tag ${prop}`);
  }
  assert.ok(html.includes('id="repo-search"'), 'Missing live search input');
  assert.ok(html.includes('id="repo-grid"'), 'Missing archive repo grid');
  const ogImg = path.join(ROOT, 'assets/og.png');
  assert.ok(fs.existsSync(ogImg), 'Missing assets/og.png');
  assert.ok(fs.statSync(ogImg).size > 4000, 'assets/og.png too small');

  const matches = [...html.matchAll(/data-i18n="([^"]+)"/g)].map((m) => m[1]);
  assert.ok(matches.length >= 16, 'Expected at least 16 data-i18n bindings');
  for (const key of matches) {
    assert.ok(typeof I18N.es[key] === 'string', `Missing ES key for data-i18n="${key}"`);
    assert.ok(typeof I18N.en[key] === 'string', `Missing EN key for data-i18n="${key}"`);
  }

  const externalUrls = [...html.matchAll(/(?:src|href)="(https?:\/\/[^"]+)"/g)].map((m) => m[1]);
  for (const url of externalUrls) {
    const allowed =
      url.startsWith('https://fonts.googleapis.com') ||
      url.startsWith('https://fonts.gstatic.com') ||
      url.startsWith('https://andres-dlt.github.io') ||
      url.startsWith('https://github.com/Andres-DLT');
    assert.ok(allowed, `Disallowed external URL in index.html: ${url}`);
  }
});

test('CSS includes focus-visible, prefers-reduced-motion, and responsive repo grid', () => {
  const css = fs.readFileSync(path.join(ROOT, 'css/styles.css'), 'utf8');
  assert.ok(css.includes(':focus-visible'), 'CSS must style :focus-visible');
  assert.ok(css.includes('prefers-reduced-motion'), 'CSS must respect prefers-reduced-motion');
  assert.ok(css.includes('.repo-grid'), 'CSS must style .repo-grid');
});

import { matchesSearch } from '../src/app.js';

test('Bilingual search covers names, technologies, accents and combined queries', () => {
  const all = [...DEMO_CATALOG, ...REPO_CATALOG];
  const ids = query => all.filter(x => matchesSearch(x, query)).map(x => x.id);
  for (const x of all) assert.ok(ids(x.id).includes(x.id));
  assert.equal(ids('  ').length, 22);
  assert.deepEqual(ids('hnsw'), ['vector-atlas-3d']);
  assert.ok(ids('PostgreSQL').includes('taskflow'));
  assert.ok(ids('POSTGRESQL yjs').includes('tinta'));
  assert.ok(ids('paraiso').includes('ave-del-paraiso-sobel'));
  assert.deepEqual(ids('xyzunmatched'), []);
  assert.equal(all.find(x => x.id === 'tinta').url, 'https://tinta-docs.vercel.app/demo');
});
