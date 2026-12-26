import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { DEMO_CATALOG, I18N } from '../src/i18n.js';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');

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

  const spanishLeakPattern = /\b(Qué|Cómo|Código|Todas|Oscuro|Claro|Abrir|Pruébalo|Diseñadas|Construido|Saltar)\b/;
  for (const key of enKeys) {
    const val = getByPath(I18N.en, key);
    assert.equal(typeof val, 'string', `EN key ${key} must be a string`);
    assert.ok(val.trim().length > 0, `EN key ${key} must be non-empty`);
    assert.ok(!spanishLeakPattern.test(val), `EN key ${key} appears to contain Spanish: "${val}"`);
  }
});

test('All 6 demos have catalog entries, translations, and local preview PNGs', () => {
  assert.equal(DEMO_CATALOG.length, 6);
  for (const item of DEMO_CATALOG) {
    assert.ok(I18N.es.demos[item.id], `Missing ES demo copy for ${item.id}`);
    assert.ok(I18N.en.demos[item.id], `Missing EN demo copy for ${item.id}`);
    const imgPath = path.join(ROOT, item.preview);
    assert.ok(fs.existsSync(imgPath), `Missing preview image: ${item.preview}`);
    assert.ok(fs.statSync(imgPath).size > 2000, `Preview image too small: ${item.preview}`);
  }
});

test('HTML has OG/Twitter meta tags, data-i18n coverage, and no fragile CDNs', () => {
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  for (const prop of ['og:title', 'og:description', 'og:image', 'og:url', 'twitter:card', 'twitter:image']) {
    assert.ok(html.includes(prop), `Missing meta tag ${prop}`);
  }
  const ogImg = path.join(ROOT, 'assets/og.png');
  assert.ok(fs.existsSync(ogImg), 'Missing assets/og.png');
  assert.ok(fs.statSync(ogImg).size > 4000, 'assets/og.png too small');

  // Check every data-i18n key exists in both ES and EN
  const matches = [...html.matchAll(/data-i18n="([^"]+)"/g)].map((m) => m[1]);
  assert.ok(matches.length >= 10, 'Expected at least 10 data-i18n bindings');
  for (const key of matches) {
    assert.ok(typeof I18N.es[key] === 'string', `Missing ES key for data-i18n="${key}"`);
    assert.ok(typeof I18N.en[key] === 'string', `Missing EN key for data-i18n="${key}"`);
  }

  // Ensure no CDN script/link tags besides Google Fonts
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

test('CSS includes focus-visible and prefers-reduced-motion accessibility rules', () => {
  const css = fs.readFileSync(path.join(ROOT, 'css/styles.css'), 'utf8');
  assert.ok(css.includes(':focus-visible'), 'CSS must style :focus-visible');
  assert.ok(css.includes('prefers-reduced-motion'), 'CSS must respect prefers-reduced-motion');
});
