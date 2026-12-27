#!/usr/bin/env node
// Writes site/styles/tokens.css from site/design.json, so that no colour, size, radius or time of the design is typed
// a second time. Run it after every change of the design file; tests/design.test.mjs fails when the two differ.
//
//   node tools/design.mjs            writes the file
//   node tools/design.mjs --print    prints it and writes nothing
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
export const TOKENS_FILE = 'site/styles/tokens.css';

/** "focus_on_accent" and "onAccent" as names of custom properties. */
const cssName = (key) => key.replace(/_/g, '-').replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
const percent = (px) => `${Number(((px / 16) * 100).toFixed(4))}%`;

/** The text of the token sheet for a design. */
export function tokensCss(design) {
  const set = (theme) => Object.entries(design.themes[theme].tokens).map(([k, v]) => `  --${cssName(k)}: ${v};`).join('\n');
  const { type, radius, layout, motion } = design;
  const steps = Object.entries(type.steps).map(([from, px]) => `@media (min-width: ${from}px) { html { font-size: ${percent(px)}; } }`);
  const first = Object.values(type.steps)[0];
  return `/* Written by tools/design.mjs from site/design.json. Change that file and run the tool; do not change this one. */
:root {
${set('light')}
}
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
${set('dark').replace(/^/gm, '  ')}
  }
}
:root[data-theme="dark"] {
${set('dark')}
}
html {
  --scale: ${type.scale};
  --leading: ${type.leading};
  --measure: ${type.measure}ch;
  --interface: ${type.interfaceSize / type.base}rem;
  --heading-weight: ${type.headingWeight};
  --radius-control: ${radius.control / type.base}rem;
  --radius-panel: ${radius.panel / type.base}rem;
  --radius-figure: ${radius.figure / type.base}rem;
  --column: ${layout.column}rem;
  --read-on-ms: ${motion.readOn.ms}ms;
  --read-on-ease: ${motion.readOn.easing};
  --turn-over-ms: ${motion.turnOver.ms}ms;
  --turn-over-ease: ${motion.turnOver.easing};
  font-size: ${percent(type.base)};
}
${steps.join('\n')}
/* A projector that shows 1280 by 720 gets the size of the first step. */
@media (width: 1280px) and (height: 720px) { html { font-size: ${percent(first)}; } }
`;
}

const isMain = process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1];
if (isMain) {
  const css = tokensCss(JSON.parse(readFileSync(join(ROOT, 'site', 'design.json'), 'utf8')));
  if (process.argv.includes('--print')) process.stdout.write(css);
  else { writeFileSync(join(ROOT, TOKENS_FILE), css); console.log(`wrote ${TOKENS_FILE}`); }
}
