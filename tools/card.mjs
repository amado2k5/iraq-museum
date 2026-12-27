// Writes the pictures that stand for the museum itself: the icons (site/static/favicon.svg, a copy of the emblem, and
// apple-touch-icon.png), the preview card (share.jpg, 1200 × 630) and the web manifest. The emblem, site/static/emblem.svg,
// is a drawing and no tool writes it (docs/engineering/decisions.md, D12). No colour and no word is typed here: the colours
// are tokens of site/design.json, and the words are the name and the tagline of museum.json.
//
//   node tools/card.mjs
//
// The browser of the engine's Playwright draws the card with the museum's own typeface (site/fonts/src/).
// Run it again when the design, the name or the emblem changes, and commit the files.
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const { chromium } = createRequire(join(ROOT, '.engine', 'x.js'))('playwright');

const design = JSON.parse(readFileSync(join(ROOT, 'site', 'design.json'), 'utf8'));
const museum = JSON.parse(readFileSync(join(ROOT, 'museum.json'), 'utf8'));
const { light, dark } = { light: design.themes.light.tokens, dark: design.themes.dark.tokens };
const FAMILY = design.faces.reading;
const face = (weight) => `@font-face { font-family: "${FAMILY}"; font-weight: ${weight}; src: url(data:font/woff2;base64,${readFileSync(join(ROOT, 'site', 'fonts', 'src', `libertinus-serif-latin-${weight}-normal.woff2`)).toString('base64')}) format("woff2"); }`;
const emblem = readFileSync(join(ROOT, 'site', 'static', 'emblem.svg'), 'utf8');
/** The colour of the tile of the emblem: a phone cuts its own corners, so the icon has the tile up to its edges. */
const tile = /<rect\b[^>]*\bfill=["'](#[0-9a-f]{6})["']/i.exec(emblem)?.[1];
if (!tile) throw new Error('the emblem has no tile: its first <rect> gives the ground of the icon');
const picture = `data:image/svg+xml;base64,${Buffer.from(emblem).toString('base64')}`;
const out = (name, body) => { writeFileSync(join(ROOT, 'site', 'static', name), body); console.log(`site/static/${name}`); };

out('favicon.svg', emblem);

// The card: the tablet on the table of the dark theme, the emblem, the name, the tagline, and the blue block of the catchline.
const card = `<!doctype html><html lang="${museum.lang}"><meta charset="utf-8"><style>
${face(400)}
${face(700)}
* { box-sizing: border-box; }
body { margin: 0; width: 1200px; height: 630px; padding: 28px; background: ${dark.ground2}; color: ${dark.ink}; font-family: "${FAMILY}"; }
.tablet { position: relative; height: 574px; padding: 56px 84px 0; background: ${dark.ground}; border-radius: ${design.radius.panel * 2}px; box-shadow: inset 0 0 0 12px ${dark.ground}, inset 0 0 0 15px ${dark.rule}; }
.name { display: flex; align-items: center; gap: 32px; }
img { width: 132px; height: 132px; }
h1 { margin: 0; font: 700 112px/1.1 "${FAMILY}"; }
p { margin: 32px 0 0; color: ${dark.ink2}; font: 400 40px/54px "${FAMILY}"; }
.catch { position: absolute; left: 84px; right: 84px; bottom: 60px; height: 78px; padding: 0 28px; background: ${dark.accent}; color: ${dark.onAccent}; border-radius: ${design.radius.control * 2}px; font: 700 34px/78px "${FAMILY}"; }
</style><div class="tablet"><div class="name"><img src="${picture}" alt=""><h1>${museum.title}</h1></div><p>${museum.tagline}</p><div class="catch">${design.moves[0]}</div></div></html>`;
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await page.setContent(card);
  const ready = await page.evaluate(async (family) => { await document.fonts.ready; return [400, 700].every((w) => document.fonts.check(`${w} 40px "${family}"`)); }, FAMILY);
  if (!ready) throw new Error('the typeface of the museum did not load into the card');
  out('share.jpg', await page.screenshot({ type: 'jpeg', quality: 88 }));
  await page.setViewportSize({ width: 180, height: 180 });
  await page.setContent(`<!doctype html><style>body { margin: 0; background: ${tile}; } img { display: block; width: 180px; height: 180px; }</style><img src="${picture}" alt="">`);
  out('apple-touch-icon.png', await page.screenshot());
} finally { await browser.close(); }

out('manifest.webmanifest', JSON.stringify({
  name: museum.title, short_name: museum.short_title, description: museum.tagline, lang: museum.lang, start_url: '/', display: 'browser',
  background_color: light.ground2, theme_color: light.ground,
  icons: [{ src: '/favicon.svg', type: 'image/svg+xml', sizes: 'any' }, { src: '/apple-touch-icon.png', type: 'image/png', sizes: '180x180' }],
}, null, 1) + '\n');
