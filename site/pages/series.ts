// The series: the list "Read", the front of a series with all its first lines, and its tablets, one page each.
import { existsSync, readFileSync } from 'node:fs';
import { join as path } from 'node:path';
import { ROOT } from '#engine/tools/lib/paths.ts';
import type { Ctx } from '#engine/site/kit/museum.ts';
import { sourceRows } from '#engine/site/kit/views.ts';
import { cardOf } from '#engine/site/lib/cards.ts';
import { date } from '#engine/site/lib/dates.ts';
import { hasPage } from '#engine/site/lib/floor.ts';
import { h, raw, type Raw } from '#engine/site/lib/html.ts';
import { leavesOf, Notes, prose } from '#engine/site/lib/prose.ts';
import type { R, Store } from '#engine/site/lib/store.ts';
import type { Story } from '#engine/site/lib/story.ts';
import { t } from '#engine/site/lib/strings.ts';
import { fig, rows } from './records.ts';
import { block, type Catch, firstSentence, frame, numbered, revisedLines, tablet } from './shell.ts';
import { beside, catchTo, homeCatch, link, nextHere, packedCard, seriesUrl, tabletUrl, whatOf } from './ways.ts';

/** The stories that the build shows, in the order of the page "Read": by title; a series on a painful subject stands last. */
export function seriesList(store: Store): { r: R; story: Story }[] {
  return (store.byClass.get('story') ?? []).filter((r) => hasPage(store, r) && store.stories.has(r.slug)).map((r) => ({ r, story: store.stories.get(r.slug)! }))
    .sort((a, b) => Number(Boolean(a.r.x?.frame)) - Number(Boolean(b.r.x?.frame)) || (a.r.sort < b.r.sort ? -1 : 1));
}

const leavesFor = (story: Story) => { const file = path(ROOT, story.file.replace(/\.md$/, '.cites.json')); return leavesOf(existsSync(file) ? readFileSync(file, 'utf8') : null); };

/** The catchline that leads to a tablet: its first line. */
export const tabletCatch = (story: Story, n: number, kind: Catch['kind'] = 'series', clause?: string): Catch => {
  const p = story.parts[n - 1]!;
  return { kind, href: tabletUrl(story.slug, n), what: t('c.tablet.n', n, story.parts.length), name: p.title, line: firstSentence(p.text), ...(clause ? { clause } : {}) };
};
/** The catchline that leads to the front of a series. */
export const seriesCatch = (story: Story, kind: Catch['kind'], clause?: string): Catch =>
  ({ kind, href: seriesUrl(story.slug), what: t('c.kind.series'), name: story.title, line: story.line, ...(clause ? { clause } : {}) });

function tabletPage(ctx: Ctx, story: Story, r: R, n: number): void {
  const { store } = ctx;
  const p = story.parts[n - 1]!;
  const total = story.parts.length;
  const url = tabletUrl(story.slug, n);
  const notes = new Notes();
  const leaves = leavesFor(story);
  const text = numbered(prose(p.text, notes, 0, leaves).s);
  const after = p.after ? numbered(prose(p.after, notes, 0, leaves).s, text.next) : undefined;
  const views = p.views.length ? h`<div class="accounts">${p.views.map((v) => h`<section class="account"><h2>${v.label}</h2>${prose(v.text, notes, 1, leaves)}</section>`)}</div><p class="verdict">${t('story.views.note')}</p>` : '';
  const place = p.place ? store.byId.get(p.place) : undefined;
  const seat = p.period ? store.byId.get(p.period) : undefined;
  const see = p.see.map((id) => store.byId.get(id)).filter((x): x is R => Boolean(x));
  const inThis = h`${place || seat ? h`<ul class="ruled">${place ? h`<li><div class="row">${t('c.tablet.place')} <span class="row-name">${link(store, place)}</span></div></li>` : ''}${seat ? h`<li><div class="row">${t('c.tablet.seat')} <span class="row-name">${link(store, seat)}</span></div></li>` : ''}</ul>` : ''}${
    see.length ? h`<h3>${t('c.tablet.see')}</h3>${rows(store, see, { thumbs: see.some((x) => x.cls === 'object') })}` : ''}`;
  const body = h`${p.picture ? fig(store, p.picture, { lead: true }) : ''}
<div class="text">${raw(text.html)}</div>${views}${after ? h`<div class="text">${raw(after.html)}</div>` : ''}
${block('in', t('c.block.inTablet'), inThis)}`;
  const catches: Catch[] = [];
  if (n < total) catches.push(tabletCatch(story, n + 1));
  // Up to two others: what came next at the city of this tablet, and what the museum sets beside it.
  const main = see.find((x) => hasPage(store, x) && !x.x?.frame);
  const here = main ? nextHere(store, main) : undefined;
  if (here && !see.includes(here.to)) catches.push(catchTo(store, 'here', here.to));
  if (n === total) catches.push(main ? catchTo(store, 'beside', main, t('c.clause.told')) : place ? beside(store, place) : homeCatch());
  const card = n === 1 ? packedCard(cardOf(store, r)) : undefined;
  const opening = firstSentence(p.text);
  ctx.page(url, frame(store, { url, title: `${p.title}, ${story.title}`, desc: opening, ...(card ? { card } : {}) }, tablet({
    top: {
      kind: [h`<a href="${seriesUrl(story.slug)}">${story.title}</a>`, t('c.tablet.n', n, total)], title: p.title,
      where: [h`${t('c.where.series')} <a href="${seriesUrl(story.slug)}">${story.title}</a>: ${t('c.where.tablet', n, total)}`, ...(place ? [h`${t('c.where.city')} ${link(store, place)}.`] : []), ...(seat ? [h`${t('c.where.seats')} ${link(store, seat)}.`] : [])],
    },
    body, whereAfter: true, catches, ...(n === total ? { catchNote: t('c.catch.last') } : {}),
    colophon: {
      place: t('c.colophon.place', n, total, story.title), ...(here && catches.some((c) => c.kind === 'here') ? { nextHere: here.sources } : {}),
      sources: sourceRows(store, notes), written: { by: story.front.by, on: date(story.front.written) }, credits: revisedLines(story.front), cite: url,
    },
  })), { family: 'tablet', text: { title: `${story.title}: ${p.title}`, kind: whatOf(store, r), parts: [{ id: '', heading: '', html: `${text.html}${after?.html ?? ''}` }] } });
}

function frontPage(ctx: Ctx, story: Story, r: R): void {
  const { store } = ctx;
  const notes = new Notes();
  const intro = numbered(prose(story.intro, notes, 0, leavesFor(story)).s);
  const named = [...new Set(story.parts.flatMap((p) => [p.place, ...p.see]).filter((x): x is string => Boolean(x)))].map((id) => store.byId.get(id)).filter((x): x is R => Boolean(x));
  const card = packedCard(cardOf(store, r));
  const body = h`<div class="text">${raw(intro.html)}</div>
${block('tablets', t('c.block.tablets'), h`<ol class="ruled tablets">${story.parts.map((p, i) => h`<li><div class="row"><span class="row-name"><a href="${tabletUrl(story.slug, i + 1)}">${p.title}</a></span><span class="row-line">${firstSentence(p.text)}</span></div></li>`)}</ol>`)}
${block('named', t('c.block.named'), rows(store, named, { thumbs: named.some((x) => x.cls === 'object') }))}`;
  ctx.page(r.url, frame(store, { url: r.url, title: story.title, desc: story.line, ...(card ? { card } : {}) }, tablet({
    top: { kind: [t('c.series.n', story.parts.length)], title: story.title, opening: story.line, where: [h`${t('c.where.list')} <a href="/series/">${t('c.read.title')}</a>.`] },
    body, catches: [tabletCatch(story, 1)],
    colophon: { sources: sourceRows(store, notes), written: { by: story.front.by, on: date(story.front.written) }, credits: revisedLines(story.front), cite: r.url },
  })), { family: 'series', text: { title: story.title, kind: whatOf(store, r), parts: [{ id: '', heading: '', html: intro.html }] } });
}

export function seriesPages(ctx: Ctx): void {
  const { store } = ctx;
  const list = seriesList(store);
  const entry = ({ r, story }: { r: R; story: Story }): Raw => h`<li><div class="row"><span class="row-name"><a href="${r.url}">${story.title}</a></span> <span class="meta">${t('c.series.tablets', story.parts.length)}</span><span class="row-line">${story.line}</span></div></li>`;
  const calm = list.filter((x) => !x.r.x?.frame);
  const painful = list.filter((x) => x.r.x?.frame);
  const body = list.length ? h`${calm.length ? h`<ul class="ruled">${calm.map(entry)}</ul>` : ''}${painful.length ? block('painful', t('c.quiet.heading'), h`<ul class="ruled">${painful.map(entry)}</ul>`) : ''}` : h`<p class="empty">${t('c.read.empty')}</p>`;
  ctx.page('/series/', frame(store, { url: '/series/', title: t('c.read.title'), desc: t('c.read.opening') }, tablet({
    top: { kind: [t('c.kind.list')], title: t('c.read.title'), opening: t('c.read.opening'), where: [] },
    body, catches: [calm[0] ? seriesCatch(calm[0].story, 'beside', t('c.clause.firstList')) : homeCatch()],
  })), { family: 'series-list' });
  for (const { r, story } of list) {
    frontPage(ctx, story, r);
    story.parts.forEach((_p, i) => tabletPage(ctx, story, r, i + 1));
  }
}
