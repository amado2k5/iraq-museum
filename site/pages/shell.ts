// The tablet: what every page of The Catchline has. The header and the footer of the museum, the top of the tablet
// (kind line, name, name line, years, opening line, "Where am I?"), and its foot (the catchlines and the colophon).
// The words come from site/strings/en.json and from site/design.json; no colour, size or time is typed here.
import { readFileSync } from 'node:fs';
import { join as path } from 'node:path';
import { config, family } from '#engine/tools/lib/config.mjs';
import { ROOT } from '#engine/tools/lib/paths.ts';
import { head, type HeadOpts } from '#engine/site/kit/head.ts';
import { sourceLine } from '#engine/site/kit/parts.ts';
import { repositoryUrl, type SourceRow } from '#engine/site/kit/views.ts';
import { esc, h, raw, type Raw } from '#engine/site/lib/html.ts';
import { dataTermsLine, textLicence } from '#engine/site/lib/licence.ts';
import { date } from '#engine/site/lib/dates.ts';
import { origin } from '#engine/site/lib/meta.ts';
import type { Written } from '#engine/site/lib/prose.ts';
import type { Store } from '#engine/site/lib/store.ts';
import { t } from '#engine/site/lib/strings.ts';

type Design = {
  name: string; header: string[]; moves: [string, string]; field: string;
  words: { kept: string; footer: [string, string, string] };
  themes: Record<'light' | 'dark', { ground: string }>;
};
export const DESIGN = JSON.parse(readFileSync(path(ROOT, 'site', 'design.json'), 'utf8')) as Design;
/** The seven words of the header, in the order of the design, with their addresses. */
export const DOORS = ['/series/', '/place/', '/seat/', '/group/', '/object/', '/script/', '/index/'].map((url, i) => [url, DESIGN.header[i]!] as const);
export const [READ_ON, TURN_OVER] = DESIGN.moves;
/** The eleven pages about the museum, in the order of their series. */
export const ABOUT = ['', 'method', 'sources', 'licences', 'cite', 'accessibility', 'privacy', 'data', 'api', 'volunteer', 'donate'] as const;
export const aboutUrl = (key: string): string => (key ? `/about/${key}/` : '/about/');

type Giving = { email: string; shop: string; costs: string; family_volunteers: string; ways: { name: string; url: string; rhythm?: 'month' | 'both' }[] };
/** The address of the museum for letters, the shop of the family, and the ways to give (site/giving.json). */
export const GIVING = JSON.parse(readFileSync(path(ROOT, 'site', 'giving.json'), 'utf8')) as Giving;
/** The three links that stand below the doors of the header and in the footer of every page. The shop is another site. */
const HAND = [[aboutUrl('volunteer'), 'volunteer'], [GIVING.shop, 'shop'], [aboutUrl('donate'), 'donate']] as const;
/** The emblem of the museum. It is decoration wherever the name of the museum stands beside it, so it has no words of its own. */
export const emblem = (size: number, cls = 'emblem'): Raw => h`<img class="${cls}" src="/emblem.svg" width="${size}" height="${size}" alt="">`;
const outside = (href: string): Raw | '' => (href.startsWith('http') ? raw(' rel="external"') : '');

export const LOOK = {
  firstFonts: ['Libertinus Serif'],
  themeColour: { dark: DESIGN.themes.dark.ground, light: DESIGN.themes.light.ground },
} as const;

/** The caption of the holder (`words.kept` of the design), with the names in the places of its marks. */
export const keptWords = (holder: string, city: string): string =>
  (city ? DESIGN.words.kept : DESIGN.words.kept.replace(/,\s*<city>/, '')).replace('<holder>', holder).replace('<city>', city);

/** The words of the design before the name of the holder: they also name the tie of a thing to its holder. */
export const KEPT_AT = DESIGN.words.kept.split('<')[0]!.trim();

/** One way on at the foot of a tablet. */
export type Catch = {
  /** `series`: next in this series; `here`: next here; `beside`: the museum sets beside it; `first`: a first line on the first tablet, which has no kind. */
  kind: 'series' | 'here' | 'beside' | 'first';
  href: string;
  /** The kind of the page it leads to, in words. */
  what: string;
  /** The name of that page. */
  name: string;
  /** The opening line of that page. */
  line: string;
  /** For the third kind: why the museum sets it beside this page. */
  clause?: string;
  /** The page it leads to is about painful history. */
  quiet?: boolean;
};

export type Colophon = {
  /** "Tablet 2 of 5 in A wall in pieces". */
  place?: string;
  /** The sources of the two dates that "Next here" follows. */
  nextHere?: string;
  sources?: SourceRow[];
  written?: { by: string; on: string };
  checked?: string;
  /** A second reader read this page: its name and the day. */
  second?: { by: string; on: string };
  credits?: (Raw | string)[];
  /** The address to cite; without it the tablet has no line "Cite this tablet". */
  cite?: string;
};

export type Top = {
  /** The emblem stands large above the name. */
  emblem?: true;
  /** The parts of the kind line: the kind of page in words, the city, the seat. */
  kind: (Raw | string | undefined | '')[];
  title: Raw | string;
  /** The names in other scripts. */
  names?: Raw | '';
  years?: string;
  opening?: Raw | string;
  /** What stands between the opening line and "Where am I?". */
  after?: Raw | '';
  /** The lines of the block "Where am I?"; without them the block is left out. */
  where?: (Raw | string)[];
};

const whereBlock = (lines: readonly (Raw | string)[]): Raw => h`<details class="where"><summary>${t('c.where')}</summary><ul>${lines.map((l) => h`<li>${l}</li>`)}<li><a href="/index/">${t('c.where.doors')}</a></li></ul></details>`;

/** The block "Where am I?" alone, for a tablet of a series, where it stands after the text. */
export const where = (lines: readonly (Raw | string)[] | undefined): Raw | '' => (lines ? whereBlock(lines) : '');

/** The top of a tablet. */
export function top(o: Top, whereHere = true): Raw {
  const kind = o.kind.filter((k) => k !== undefined && k !== '');
  return h`<div class="top">${o.emblem ? emblem(128, 'emblem-large') : ''}<p class="kindline">${kind.map((k, i) => h`${i ? raw(' <span class="sep" aria-hidden="true">·</span> ') : ''}${k}`)}</p>
<h1>${o.title}</h1>${o.names ? h`<p class="nameline">${o.names}</p>` : ''}${o.years ? h`<p class="years">${o.years}</p>` : ''}${o.opening ? h`<p class="opening">${o.opening}</p>` : ''}${o.after ?? ''}${whereHere && o.where ? whereBlock(o.where) : ''}</div>`;
}

const KIND_WORDS = { series: 'c.catch.series', here: 'c.catch.here', beside: 'c.catch.beside', first: 'c.catch.beside' } as const;

/** The catchlines: the one blue place of a page. Each is one link: its kind, the line of the page it leads to and "Read on". */
export function catchlines(list: readonly Catch[], note?: string): Raw | '' {
  if (!list.length && !note) return '';
  // Each part of a catchline is an element of its own inside the one link, so that no part runs into the next when the page is read as words.
  return h`<nav class="catch" aria-label="${t('c.catch.label')}">${note ? h`<p class="catch-note">${note}</p>` : ''}${list.length ? h`<ul>${list.map((c) => h`<li><a class="catchline" href="${c.href}" data-read-on>${
    c.kind === 'first' ? '' : h`<div class="c-kind">${t(KIND_WORDS[c.kind])}</div>`}<div class="c-what">${c.what}${c.quiet ? h`. ${t('c.quiet.mark')}` : ''}</div><div class="c-line"><span class="c-name${/[.?!…]$/.test(String(c.name)) ? ' c-ended' : ''}">${c.name}</span>${c.line && c.line !== c.name ? h` ${c.line}` : ''}</div><div class="c-go">${READ_ON}</div></a>${c.clause ? h`<p class="c-clause">${c.clause}</p>` : ''}</li>`)}</ul>` : ''}</nav>`;
}

/** One line for each model that changed a text after it was written. */
export const revisedLines = (front?: Pick<Written, 'revised'>): string[] => (front?.revised ?? []).map((x) => t('rec.revised', x.by, date(x.on)));

/** The colophon of a tablet: where it stands, what it was written from, who wrote it and when, and how to cite it. */
export function colophon(c: Colophon): Raw {
  const lines: Raw[] = [];
  if (c.place) lines.push(h`<p>${c.place}</p>`);
  if (c.nextHere) lines.push(h`<p>${t('c.colophon.nextHere', c.nextHere)}</p>`);
  if (c.sources?.length) lines.push(h`<h3 id="h-sources">${t('c.colophon.from')}</h3><ol class="sources">${c.sources.map(sourceLine)}</ol>`);
  if (c.written) lines.push(h`<p>${t('c.colophon.written', c.written.by, c.written.on)} <a href="/about/method/">${t('c.colophon.how')}</a></p>`);
  if (c.second) lines.push(h`<p>${t('c.colophon.second', c.second.by, c.second.on)}</p>`);
  if (c.checked) lines.push(h`<p>${t('c.colophon.checked', c.checked)}</p>`);
  if (c.cite) lines.push(h`<p>${t('c.colophon.cite')} <span class="cite-as">${origin()}${c.cite}</span></p>`);
  for (const credit of c.credits ?? []) lines.push(h`<p>${credit}</p>`);
  return h`<section class="colophon" aria-labelledby="h-colophon"><h2 id="h-colophon">${t('c.colophon')}</h2>${lines}</section>`;
}

export type TabletOpts = {
  top: Top;
  body?: Raw | '';
  catches?: readonly Catch[];
  /** A line above the catchlines: "This is the last tablet of the series." */
  catchNote?: string;
  colophon?: Colophon;
  /** A quiet page: no catchline; the grey line is the last line: "From here to <page>: <what is there>." */
  quiet?: { href: string; label: string; after: string };
  /** The block "Where am I?" stands after the text (a tablet of a series). */
  whereAfter?: boolean;
};

/** One tablet: the content of `<main>`. */
export function tablet(o: TabletOpts): Raw {
  return h`<article class="tablet"${o.quiet ? raw(' data-tone="quiet"') : ''}>
${top(o.top, !o.whereAfter)}
${o.body ?? ''}${o.whereAfter ? where(o.top.where) : ''}
<div class="foot">${o.quiet ? '' : catchlines(o.catches ?? [], o.catchNote)}${o.colophon ? colophon(o.colophon) : ''}${
  o.quiet ? h`<p class="greyline">${t('c.grey')} <a href="${o.quiet.href}">${o.quiet.label}</a>${o.quiet.after ? `: ${o.quiet.after}` : '.'}</p>` : ''}</div>
</article>`;
}

export type FrameOpts = HeadOpts & { scripts?: readonly string[] };

/** A whole page around a tablet. The header and the footer are the same on every page. */
export function frame(store: Store, o: FrameOpts, body: Raw): string {
  const { title, lang, themes } = config();
  const { parent, sisters } = family();
  const { scripts = [], early = [], ...headOpts } = o;
  const current = (href: string): Raw | '' => (o.url === href ? raw(' aria-current="page"') : '');
  return h`<!doctype html>
<html lang="${lang}" dir="ltr">
<head>
${head(LOOK, { early: ['/assets/theme.js', ...early], ...headOpts })}
</head>
<body>
<a class="skip" href="#main">${t('c.skip')}</a>
<header class="site-head"><a class="home" href="/"${current('/')}>${emblem(32)}${title}</a>
<a class="find-link" href="/search/"${current('/search/')}>${t('c.find')}</a>
<nav class="doors" aria-label="${t('c.doors.label')}"><ul>${DOORS.map(([href, word]) => h`<li><a href="${href}"${current(href)}>${word}</a></li>`)}</ul></nav>
<nav class="hand" aria-label="${t('c.hand')}"><ul>${HAND.map(([href, key]) => h`<li><a href="${href}"${current(href)}${outside(href)}>${t(`c.hand.${key}`)}</a></li>`)}</ul></nav>
<form class="find" action="/search/" role="search" data-find=""><label for="find-name">${DESIGN.field}</label><input id="find-name" type="search" autocomplete="off" spellcheck="false"><button type="submit">${t('c.find')}</button></form></header>
<main id="main" tabindex="-1">
${body}
</main>
<footer class="site-foot"><p class="foot-name">${emblem(48)}${title}</p><p class="foot-line">${t('c.foot.line')} ${t('c.foot.licences', textLicence(), dataTermsLine(store))}</p>
<nav aria-label="${DESIGN.words.footer[0]}"><h2>${DESIGN.words.footer[0]}</h2><ul>${ABOUT.filter((k) => k !== 'volunteer' && k !== 'donate' && k !== 'api').map((k) => h`<li><a href="${aboutUrl(k)}">${t(`c.about.${k || 'who'}.title`)}</a></li>`)}</ul></nav>
<nav aria-label="${t('c.hand')}"><h2>${t('c.hand')}</h2><ul>${HAND.map(([href, key]) => h`<li><a href="${href}"${outside(href)}>${t(`c.hand.${key}`)}</a></li>`)}<li><a href="mailto:${GIVING.email}">${GIVING.email}</a></li></ul></nav>
<nav aria-label="${DESIGN.words.footer[1]}"><h2>${DESIGN.words.footer[1]}</h2><ul><li><a href="${repositoryUrl()}" rel="external">${t('c.foot.repository')}</a></li></ul></nav>
<nav aria-label="${DESIGN.words.footer[2]}"><h2>${DESIGN.words.footer[2]}</h2><ul><li><a href="${parent.url}" rel="external">${parent.name}</a></li>${sisters.map((s) => h`<li><a href="${s.url}" rel="external">${s.name}</a></li>`)}</ul></nav>
<p class="foot-switch"><button type="button" class="switch" data-switch="theme" data-dark="${themes.light}" data-light="${themes.dark}" data-name-dark="${t('c.theme.toLight')}" data-name-light="${t('c.theme.toDark')}" hidden>${themes.dark}</button></p></footer>
${['/assets/site.js', ...scripts].map((s) => h`<script type="module" src="${s}"></script>`)}
</body>
</html>
`.s;
}

/**
 * A number with the paragraph that it counts: the number is a link to the paragraph. The number stands in an element of
 * its own before the paragraph, so that it is no part of the sentence. Returns the next number.
 */
export function numbered(html: string, from = 1): { html: string; next: number } {
  let n = from - 1;
  const out = html.replace(/<p>([\s\S]*?)<\/p>/g, (_all, text: string) => { n++; return `<div id="p${n}" class="para"><a class="pn" href="#p${n}" aria-label="${esc(t('c.paragraph', n))}">${n}</a><p>${text}</p></div>`; });
  return { html: out, next: n + 1 };
}

/** The first sentence of a text, without marks. */
export function firstSentence(text: string): string {
  const plain = text.replace(/\s*\{cite:[^}]*\}/g, '').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/\s+/g, ' ').trim();
  const m = /^(.*?[.!?])(?:\s|$)/.exec(plain);
  return m ? m[1]! : plain;
}

/** A heading of a block with its content; nothing when the block is empty. */
export const block = (id: string, title: string, body: Raw | '' | undefined, cls = ''): Raw | '' =>
  (body && body.s !== '' ? h`<section class="block${cls ? ` ${cls}` : ''}" aria-labelledby="h-${id}"><h2 id="h-${id}">${title}</h2>${body}</section>` : '');
