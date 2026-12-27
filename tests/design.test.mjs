// The values of the design stand in one place, site/design.json. These tests hold the files that are written from it
// to it: the token sheet, and the words and times that a template or a script would otherwise type.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { TOKENS_FILE, tokensCss } from '../tools/design.mjs';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const read = (file) => readFileSync(join(ROOT, file), 'utf8');
const design = JSON.parse(read('site/design.json'));

test('the token sheet is the one that tools/design.mjs writes from site/design.json', () => {
  assert.equal(read(TOKENS_FILE), tokensCss(design), 'run: node tools/design.mjs');
});

test('no style sheet types a colour: every colour is a token', () => {
  for (const file of ['site/styles/site.css', 'site/styles/fonts.css']) {
    assert.deepEqual(read(file).match(/#[0-9a-f]{3,8}\b|\brgba?\(|\bhsla?\(|\boklch\(/gi) ?? [], [], file);
  }
});

test('no template and no script types the words or the times of the design', () => {
  const kept = design.words.kept.split('<')[0].trim();
  for (const file of ['site/pages/shell.ts', 'site/pages/records.ts', 'site/pages/ways.ts', 'site/pages/series.ts', 'site/pages/landings.ts', 'site/pages/lists.ts', 'site/pages/about.ts', 'site/scripts/site.js', 'site/styles/site.css', 'site/strings/en.json']) {
    const text = read(file);
    assert.ok(!text.includes(kept), `${file} types "${kept}": read it from site/design.json`);
    for (const move of Object.values(design.motion)) assert.ok(!new RegExp(`\\b${move.ms} ?ms\\b`).test(text), `${file} types ${move.ms} ms: use the token`);
  }
});

test('the address, the shop and the ways to give are those of the family, and every page links to them', () => {
  const giving = JSON.parse(read('site/giving.json'));
  assert.equal(giving.email, 'iraq@islam.museum');
  assert.equal(giving.shop, 'https://shop.islam.museum/');
  assert.deepEqual(giving.ways.map((w) => new URL(w.url).hostname), ['www.paypal.com', 'www.gofundme.com', 'www.launchgood.com', 'buymeacoffee.com', 'www.patreon.com', 'github.com', 'build-islam-museum.raiselysite.com']);
  const shell = read('site/pages/shell.ts');
  for (const part of ['header', 'footer']) assert.match(shell.slice(shell.indexOf(`<${part} class="site-`), shell.indexOf(`</${part}>`)), /HAND\.map/, `the ${part} has no links to Volunteer, Shop and Donate`);
});

test('the browser tab shows the emblem', () => {
  assert.equal(read('site/static/favicon.svg'), read('site/static/emblem.svg'), 'run: node tools/card.mjs');
});

test('the museum has a neutral word for each kind of event that judges', () => {
  const strings = JSON.parse(read('site/strings/en.json'));
  for (const kind of ['conquest', 'massacre', 'occupation', 'revolution']) {
    for (const key of [`kind.event.${kind}`, `kind.event.${kind}.plural`]) {
      assert.ok(strings[key], `${key} is missing`);
      assert.ok(!strings[key].toLowerCase().includes(kind), `${key} repeats the word`);
    }
  }
});
