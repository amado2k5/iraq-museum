// The eight pages about the museum. They are a series, "Colophon of the museum": each leads to the next. Their
// texts stand in content/en/pages/; a figure is never typed there: the build reads it and marks it.
import { readFileSync } from 'node:fs';
import { join as path } from 'node:path';
import { ROOT } from '#engine/tools/lib/paths.ts';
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
import { ABOUT, aboutUrl, block, type Catch, DESIGN, firstSentence, frame, numbered, tablet } from './shell.ts';
import { ownWritten } from './ways.ts';

const keyOf = (k: string): string => k || 'who';
const textOf = (k: string): string => readFileSync(path(ROOT, 'content', 'en', 'pages', `${keyOf(k)}.md`), 'utf8');

/** What the build puts in the place of a name between two pairs of braces. */
function values(store: Store): Record<string, string> {
  const n = (cls: string): number => (store.byClass.get(cls) ?? []).length;
  const records = [...store.byClass].filter(([cls]) => cls !== 'media').reduce((sum, [, list]) => sum + list.length, 0);
  const dataSources = (store.byClass.get('source') ?? []).filter((s) => ['dataset', 'museum-collection'].includes(s.kind)).length;
  return {
    records: claim('records', records).s, places: claim('records:place', n('place')).s, things: claim('records:object', n('object')).s,
    series: claim('stories', n('story')).s, seats: claim('records:period', n('period')).s, 'data-sources': claim('data-sources', dataSources).s,
    'text-licence': esc(textLicence()), 'data-terms': esc(dataTermsLine(store)), repository: `<a href="${esc(repositoryUrl())}" rel="external">${esc(t('c.foot.repository'))}</a>`,
  };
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
    const faces = typefaceCredits().map((c) => h`<li><div>${c.family === c.cutFrom ? c.family : t('c.about.licences.faceAs', c.cutFrom, c.family)}. <span class="meta">${c.copyright}</span>${c.licence ? h` <a href="${repositoryUrl()}/blob/main/site/fonts/text/${c.licence.split('/').at(-1)!}" rel="external">${t('c.about.licences.faceLicence', c.cutFrom)}</a>` : ''}</div></li>`);
    return block('faces', t('c.about.licences.faces'), h`<p>${t('c.about.licences.facesText')}</p><ul class="ruled">${faces}</ul>`);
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
  ABOUT.forEach((k, i) => {
    const url = aboutUrl(k);
    const title = t(`c.about.${keyOf(k)}.title`);
    const text = textOf(k);
    const opening = firstSentence(text.split('\n\n')[0]!);
    const html = prose(text, new Notes()).s.replace(/\{\{([a-z-]+)\}\}/g, (all: string, name: string) => put[name] ?? all);
    if (/\{\{/.test(html)) throw new Error(`content/en/pages/${keyOf(k)}.md asks for a value that the build does not have: ${/\{\{[^}]*\}\}/.exec(html)![0]}`);
    const next = ABOUT[i + 1];
    const catches: Catch[] = next !== undefined
      ? [{ kind: 'series', href: aboutUrl(next), what: t('c.tablet.n', i + 2, ABOUT.length), name: t(`c.about.${keyOf(next)}.title`), line: firstSentence(textOf(next).split('\n\n')[0]!) }]
      : [{ kind: 'beside', href: '/', what: t('c.kind.home'), name: DESIGN.name, line: t('c.home.opening'), clause: t('c.clause.home') }];
    ctx.page(url, frame(store, { url, title, desc: opening }, tablet({
      top: { kind: [DESIGN.words.footer[0], t('c.tablet.n', i + 1, ABOUT.length)], title, where: [h`${t('c.where.series')} ${DESIGN.words.footer[0]}: ${t('c.where.tablet', i + 1, ABOUT.length)}`] },
      body: h`<div class="text">${raw(numbered(html).html)}</div>${listOf(store, k)}`,
      catches, ...(next === undefined ? { catchNote: t('c.catch.last') } : {}),
      colophon: { place: t('c.colophon.place', i + 1, ABOUT.length, DESIGN.words.footer[0]), written: ownWritten(), cite: url },
    })), { family: k === 'method' ? 'method' : 'about' });
  });
}
