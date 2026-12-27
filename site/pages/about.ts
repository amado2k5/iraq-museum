// The eleven pages about the museum. They are a series, "Colophon of the museum": each leads to the next. Their
// texts stand in content/en/pages/; a figure is never typed there: the build reads it and marks it. The text about the
// open API is the engine's: it has no file there, and its headings keep their ids, because the footer leads to #mcp.
import { readFileSync } from 'node:fs';
import { join as path } from 'node:path';
import { family } from '#engine/tools/lib/config.mjs';
import { ROOT } from '#engine/tools/lib/paths.ts';
import { apiPage } from '#engine/site/kit/api-page.ts';
import type { Ctx } from '#engine/site/kit/museum.ts';
import { repositoryUrl } from '#engine/site/kit/views.ts';
import { typefaceCredits } from '#engine/site/lib/assets.ts';
import { esc, h, raw, type Raw } from '#engine/site/lib/html.ts';
import { dataFiles, dataTermsLine, licenceName, textLicence } from '#engine/site/lib/licence.ts';
import { Notes, prose } from '#engine/site/lib/prose.ts';
import type { Store } from '#engine/site/lib/store.ts';
import { t } from '#engine/site/lib/strings.ts';
import { claim } from './lists.ts';
import { rows } from './records.ts';
import { ABOUT, aboutUrl, block, type Catch, DESIGN, firstSentence, GIVING, frame, numbered, tablet } from './shell.ts';
import { ownRevised, ownWritten, WANTED_CITIES } from './ways.ts';

/** The pages that show the emblem large. */
const LARGE: readonly string[] = ['', 'volunteer', 'donate'];
const keyOf = (k: string): string => k || 'who';
const textOf = (k: string): string => readFileSync(path(ROOT, 'content', 'en', 'pages', `${keyOf(k)}.md`), 'utf8');

const outside = (href: string, words: string): string => `<a href="${esc(href)}" rel="external">${esc(words)}</a>`;
/** The host of an address, as a visitor reads it. */
const hostOf = (url: string): string => new URL(url).hostname.replace(/^www\./, '');

/** What the build puts in the place of a name between two pairs of braces. */
function values(store: Store): Record<string, string> {
  const n = (cls: string): number => (store.byClass.get(cls) ?? []).length;
  const records = [...store.byClass].filter(([cls]) => cls !== 'media').reduce((sum, [, list]) => sum + list.length, 0);
  const dataSources = (store.byClass.get('source') ?? []).filter((s) => ['dataset', 'museum-collection'].includes(s.kind)).length;
  return {
    records: claim('records', records).s, places: claim('records:place', n('place')).s, things: claim('records:object', n('object')).s,
    series: claim('stories', n('story')).s, seats: claim('records:period', n('period')).s, 'data-sources': claim('data-sources', dataSources).s,
    'text-licence': esc(textLicence()), 'data-terms': esc(dataTermsLine(store)), repository: `<a href="${esc(repositoryUrl())}" rel="external">${esc(t('c.foot.repository'))}</a>`,
    email: `<a href="mailto:${esc(GIVING.email)}">${esc(GIVING.email)}</a>`, shop: outside(GIVING.shop, hostOf(GIVING.shop)),
    parent: outside(family().parent.url, family().parent.name), costs: outside(GIVING.costs, t('c.about.donate.costs')), 'family-volunteers': outside(GIVING.family_volunteers, t('c.about.volunteer.family')),
  };
}

/** The lines that are still blank, read from the records: the wanted cities without a page, the parts of the country without a place, the things of one holder, the scripts. */
function blanks(store: Store): Raw {
  const row = (key: string, line: Raw | string): Raw => h`<li><div class="row"><span class="row-name">${t(`c.about.volunteer.${key}`)}</span> <span class="row-line">${line}</span></div></li>`;
  const cities = WANTED_CITIES.filter(([slug]) => !store.byId.has(`place/${slug}`)).map(([, name]) => name);
  const places = store.byClass.get('place') ?? [];
  const parts = store.areas.filter((a) => !places.some((r) => r.area === a.id)).map((a) => a.label);
  const things = store.byClass.get('object') ?? [];
  const kept = [...Map.groupBy(things, (r) => r.rel?.find((e) => e[0] === 'held_by')?.[1] ?? '')].filter(([id]) => id).sort((a, b) => b[1].length - a[1].length)[0];
  const holder = kept && store.byId.get(kept[0]);
  const part = (key: string, ...values: Raw[]): Raw => h`${t(`c.about.volunteer.${key}`).split(/\{(\d)\}/).map((x, i) => (i % 2 ? values[Number(x)]! : x))}`;
  return h`<ul class="ruled">${cities.length ? row('cities', t('c.about.volunteer.cities.line', cities.join(', '))) : ''}${parts.length ? row('parts', t('c.about.volunteer.parts.line', parts.join('; '))) : ''}${
    kept && holder ? row('things', part('things.line', claim('records:object', things.length), claim(`records:object:holder:${kept[0].slice(7)}`, kept[1].length), h`${holder.label}`)) : ''}${
    (store.byClass.get('topic') ?? []).some((r) => r.kind === 'script') ? '' : row('writing', t('c.about.volunteer.writing.line'))}</ul>`;
}

/** The list that a page has after its text. */
function listOf(store: Store, k: string): Raw | '' {
  if (k === 'sources') {
    const all = (store.byClass.get('source') ?? []).slice().sort((a, b) => (a.sort < b.sort ? -1 : 1));
    return block('all', t('c.about.sources.list'), rows(store, all, { extra: (s) => licenceName(store, s) }));
  }
  // Each typeface with its copyright lines and its licence; one whose name is reserved is served under a name of the museum's own.
  // The build does not copy the texts of the licences, so the links lead to the repository.
  if (k === 'licences') {
    const faces = typefaceCredits().map((c) => h`<li><div>${c.family === c.cutFrom ? c.family : t('c.about.licences.faceAs', c.cutFrom, c.family)}. <span class="meta">${c.copyright}</span>${c.licence ? h` <a href="${c.licence}">${t('c.about.licences.faceLicence', c.cutFrom)}</a>` : ''}</div></li>`);
    return block('faces', t('c.about.licences.faces'), h`<p>${t('c.about.licences.facesText')}</p><ul class="ruled">${faces}</ul>`);
  }
  if (k === 'volunteer') return block('blanks', t('c.about.volunteer.blanks'), blanks(store));
  if (k === 'donate') {
    return block('give', t('c.about.donate.ways'), h`<ul class="ruled give">${GIVING.ways.map((w) => h`<li><div class="row"><span class="row-name"><a href="${w.url}" rel="external">${w.name}</a></span> <span class="meta">${hostOf(w.url)}${w.rhythm ? `. ${t(`c.about.donate.${w.rhythm}`)}` : ''}</span></div></li>`)}</ul>`);
  }
  if (k === 'data') {
    const files = dataFiles(store);
    return block('files', t('c.about.data.list'), files.length ? h`<ul class="ruled">${files.map((f) => h`<li><div class="row"><span class="row-name"><a href="/data/${f.name}">${f.name}</a></span> <span class="meta">${f.licence}</span></div></li>`)}</ul>` : '');
  }
  return '';
}

export function aboutPages(ctx: Ctx): void {
  const { store } = ctx;
  const put = values(store);
  const api = apiPage(store);
  const openingOf = (k: string): string => (k === 'api' ? api.line : firstSentence(textOf(k).split('\n\n')[0]!));
  ABOUT.forEach((k, i) => {
    const url = aboutUrl(k);
    const title = t(`c.about.${keyOf(k)}.title`);
    const opening = openingOf(k);
    const html = (k === 'api' ? h`<p>${api.line}</p>${api.body}` : prose(textOf(k), new Notes())).s.replace(/\{\{([a-z-]+)\}\}/g, (all: string, name: string) => put[name] ?? all);
    if (/\{\{/.test(html)) throw new Error(`content/en/pages/${keyOf(k)}.md asks for a value that the build does not have: ${/\{\{[^}]*\}\}/.exec(html)![0]}`);
    const next = ABOUT[i + 1];
    const catches: Catch[] = next !== undefined
      ? [{ kind: 'series', href: aboutUrl(next), what: t('c.tablet.n', i + 2, ABOUT.length), name: t(`c.about.${keyOf(next)}.title`), line: openingOf(next) }]
      : [{ kind: 'beside', href: '/', what: t('c.kind.home'), name: DESIGN.name, line: t('c.home.opening'), clause: t('c.clause.home') }];
    ctx.page(url, frame(store, { url, title, desc: opening }, tablet({
      top: { ...(LARGE.includes(k) ? { emblem: true as const } : {}), kind: [DESIGN.words.footer[0], t('c.tablet.n', i + 1, ABOUT.length)], title, where: [h`${t('c.where.series')} ${DESIGN.words.footer[0]}: ${t('c.where.tablet', i + 1, ABOUT.length)}`] },
      body: h`<div class="text">${raw(numbered(html).html)}</div>${listOf(store, k)}`,
      catches, ...(next === undefined ? { catchNote: t('c.catch.last') } : {}),
      colophon: { place: t('c.colophon.place', i + 1, ABOUT.length, DESIGN.words.footer[0]), ...(k === 'api' ? {} : { written: ownWritten(keyOf(k)) }), credits: ownRevised(keyOf(k)), cite: url },
    })), { family: k === 'method' ? 'method' : 'about' });
  });
}
