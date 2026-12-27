// Writes the pictures that stand for the museum itself, from site/design.json: the icon (site/static/favicon.svg,
// apple-touch-icon.png), the preview card (share.jpg, 1200 × 630) and the web manifest. No colour and no word is
// typed here: the colours are tokens of the design, and the words are the name and the tagline of museum.json.
// The letters are drawn as outlines of the museum's own typeface (site/fonts/src/), so the card needs no installed face.
//
//   node tools/card.mjs --fontkit <folder with node_modules/fontkit>
//
// `sharp` is the engine's (.engine/node_modules). `fontkit` is not a package of the engine: name a folder that has it.
// Run it again when the design or the name changes, and commit the four files.
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const at = process.argv.indexOf('--fontkit');
if (at < 0 || !process.argv[at + 1]) { console.error('Name the folder that holds fontkit: node tools/card.mjs --fontkit <folder>'); process.exit(2); }
const fontkit = createRequire(join(process.argv[at + 1], 'x.js'))('fontkit');
const sharp = createRequire(join(ROOT, '.engine', 'x.js'))('sharp');

const design = JSON.parse(readFileSync(join(ROOT, 'site', 'design.json'), 'utf8'));
const museum = JSON.parse(readFileSync(join(ROOT, 'museum.json'), 'utf8'));
const { light, dark } = { light: design.themes.light.tokens, dark: design.themes.dark.tokens };
const face = (weight) => fontkit.openSync(join(ROOT, 'site', 'fonts', 'src', `libertinus-serif-latin-${weight}-normal.woff2`));
const FACES = { 400: face(400), 700: face(700) };

/** One line of words as an outline: the path, and its width. */
function line(text, weight, size) {
  const font = FACES[weight];
  const k = size / font.unitsPerEm;
  let x = 0;
  let d = '';
  for (const g of font.layout(text).glyphs) {
    d += g.path.scale(k, -k).translate(x, 0).toSVG();
    x += g.advanceWidth * k;
  }
  return { d, width: x };
}
/** Words cut into lines that fit a width. */
function lines(text, weight, size, max) {
  const out = [];
  let now = '';
  for (const word of text.split(' ')) {
    const next = now ? `${now} ${word}` : word;
    if (now && line(next, weight, size).width > max) { out.push(now); now = word; } else now = next;
  }
  return [...out, now];
}

/** The tablet as a small sign: its ruled lines, and the one blue line at its foot. */
const sign = (t, size, table) => {
  const r = Math.round(size * design.radius.panel / 64);
  const pad = Math.round(size * 0.14);
  const ruled = [0.34, 0.46, 0.58].map((y) => `<rect x="${pad * 2}" y="${Math.round(size * y)}" width="${size - pad * 4}" height="${Math.max(1, Math.round(size / 32))}" fill="${t.ink}"/>`).join('');
  return `${table ? `<rect width="${size}" height="${size}" fill="${t.ground2}"/>` : ''}<rect x="${pad}" y="${pad}" width="${size - pad * 2}" height="${size - pad * 2}" rx="${r}" fill="${t.ground}" stroke="${t.rule}" stroke-width="${Math.max(1, Math.round(size / 48))}"/>${ruled}<rect x="${pad * 2}" y="${Math.round(size * 0.7)}" width="${size - pad * 4}" height="${Math.round(size * 0.09)}" fill="${t.accent}"/>`;
};

const out = (name, body) => { writeFileSync(join(ROOT, 'site', 'static', name), body); console.log(`site/static/${name}`); };

out('favicon.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g>${sign(light, 64, false)}</g></svg>\n`);
out('apple-touch-icon.png', await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 180 180">${sign(light, 180, true)}</svg>`)).png({ compressionLevel: 9 }).toBuffer());

// The card: the tablet on the table of the dark theme, the name, the tagline, and the blue block of the catchline.
const W = 1200;
const H = 630;
const M = 56;
const name = line(museum.title, 700, 112);
const tag = lines(museum.tagline, 400, 40, W - M * 4);
const move = line(design.moves[0], 700, 34);
const tagAt = 330;
const card = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<rect width="${W}" height="${H}" fill="${dark.ground2}"/>
<rect x="${M / 2}" y="${M / 2}" width="${W - M}" height="${H - M}" rx="${design.radius.panel * 2}" fill="${dark.ground}"/>
<rect x="${M / 2 + 12}" y="${M / 2 + 12}" width="${W - M - 24}" height="${H - M - 24}" rx="${design.radius.panel * 2 - 8}" fill="none" stroke="${dark.rule}" stroke-width="3"/>
<path transform="translate(${M * 2} 230)" d="${name.d}" fill="${dark.ink}"/>
${tag.map((words, i) => `<path transform="translate(${M * 2} ${tagAt + i * 54})" d="${line(words, 400, 40).d}" fill="${dark.ink2}"/>`).join('\n')}
<rect x="${M * 2}" y="${H - M - 110}" width="${W - M * 4}" height="78" rx="${design.radius.control * 2}" fill="${dark.accent}"/>
<path transform="translate(${M * 2 + 28} ${H - M - 110 + 51})" d="${move.d}" fill="${dark.onAccent}"/>
</svg>`;
out('share.jpg', await sharp(Buffer.from(card)).jpeg({ quality: 86, mozjpeg: true }).toBuffer());

out('manifest.webmanifest', JSON.stringify({
  name: museum.title, short_name: museum.short_title, description: museum.tagline, lang: museum.lang, start_url: '/', display: 'browser',
  background_color: light.ground2, theme_color: light.ground,
  icons: [{ src: '/favicon.svg', type: 'image/svg+xml', sizes: 'any' }, { src: '/apple-touch-icon.png', type: 'image/png', sizes: '180x180' }],
}, null, 1) + '\n');
