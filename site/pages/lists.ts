// The lists from A to Z, under /index/: one for each class that has no list of its own. A visitor without a script
// finds every record by its name here.
import type { Ctx } from '#engine/site/kit/museum.ts';
import { azView, listView, type ListPage } from '#engine/site/kit/views.ts';
import { hasPage } from '#engine/site/lib/floor.ts';
import { h, num, type Raw } from '#engine/site/lib/html.ts';
import { capital } from '#engine/site/lib/labels.ts';
import type { R, Store } from '#engine/site/lib/store.ts';
import { t } from '#engine/site/lib/strings.ts';
import { AZ, CLASS_INDEX } from './addresses.ts';
import { pager, rows } from './records.ts';
import { type Catch, frame, tablet } from './shell.ts';
import { catchTo, homeCatch, isQuiet } from './ways.ts';

export const plural = (store: Store, cls: string): string => capital(store.schema.classes[cls]?.plural ?? cls);
/** A figure of the museum about itself, marked so that the check can count it again. */
export const claim = (name: string, n: number): Raw => h`<span data-claim="${name}">${num(n)}</span>`;

const firstOf = (store: Store, list: readonly R[]): Catch => {
  const r = list.find((x) => hasPage(store, x) && !isQuiet(x));
  return r ? catchTo(store, 'beside', r, t('c.clause.first')) : homeCatch();
};

function listPage(ctx: Ctx, o: { family: string; page: ListPage; title: string; kind: (Raw | string)[]; count: Raw; all: readonly R[]; thumbs: boolean }): void {
  const { store } = ctx;
  const title = o.page.n > 1 ? t('c.list.pageTitle', o.title, o.page.n) : o.title;
  const opening = t('c.list.opening');
  ctx.page(o.page.url, frame(store, { url: o.page.url, title, desc: opening }, tablet({
    top: { kind: o.kind, title, years: '', opening: h`${o.count} ${opening}` },
    body: h`${rows(store, o.page.rows.map((x) => x.r), { thumbs: o.thumbs, lines: true })}${pager(o.page)}`,
    catches: [firstOf(store, o.all)],
  })), { family: o.family });
}

export function azPages(ctx: Ctx): void {
  const { store } = ctx;
  for (const cls of AZ) {
    const base = CLASS_INDEX[cls]!;
    const items = (store.byClass.get(cls) ?? []).slice();
    const name = plural(store, cls);
    const title = t('list.az', name);
    const view = azView(store, { base, items });
    const kinds = new Map<string, R[]>();
    for (const r of items) kinds.set(r.kind, [...(kinds.get(r.kind) ?? []), r]);
    const kindList = [...kinds].filter(([k]) => k !== cls).sort((a, b) => (a[0] < b[0] ? -1 : 1));
    const up: Raw = h`<a href="${base}">${title}</a>`;
    const body = items.length ? h`<nav class="letters" aria-label="${t('list.letters')}"><ul>${view.letters.map((l) => h`<li><a href="${l.url}">${l.letter.toUpperCase()}</a></li>`)}</ul></nav>
${view.featured.length ? h`<section class="block" aria-labelledby="h-known"><h2 id="h-known">${t('c.list.known')}</h2>${rows(store, view.featured.map((x) => x.r), { thumbs: cls === 'object', lines: true })}</section>` : ''}
${kindList.length ? h`<section class="block" aria-labelledby="h-kinds"><h2 id="h-kinds">${t('c.list.kinds')}</h2><ul class="ruled">${kindList.map(([k, list]) => h`<li><div class="row"><span class="row-name"><a href="${base}kind/${k}/">${capital(store.schema.kinds[cls]?.[k]?.[1] ?? k)}</a></span> <span class="meta">${claim(`records:${cls}:kind:${k}`, list.length)}</span></div></li>`)}</ul></section>` : ''}` : h`<p class="empty">${t('list.empty')}</p>`;
    ctx.page(base, frame(store, { url: base, title, desc: t('c.az.opening', name.toLowerCase()) }, tablet({
      top: { kind: [t('c.kind.az')], title, opening: h`${t('c.az.count')} ${claim(`records:${cls}`, items.length)}. ${t('c.az.opening', name.toLowerCase())}`, where: [] },
      body, catches: [firstOf(store, view.featured.length ? view.featured.map((x) => x.r) : items.slice().sort((a, b) => (a.sort < b.sort ? -1 : 1)))],
    })), { family: 'az' });
    for (const l of view.letters) {
      for (const page of l.pages) listPage(ctx, { family: 'letter', page, title: t('c.list.letter', name, l.letter.toUpperCase()), kind: [t('c.kind.az'), up], count: h`${t('c.az.count')} ${claim(`records:${cls}:letter:${l.letter}`, l.count)}.`, all: page.rows.map((x) => x.r), thumbs: cls === 'object' });
    }
    for (const [k, list] of kindList) {
      const sorted = list.slice().sort((a, b) => (a.sort < b.sort ? -1 : 1));
      const kindName = capital(store.schema.kinds[cls]?.[k]?.[1] ?? k);
      for (const page of listView(store, { base: `${base}kind/${k}/`, items: sorted })) listPage(ctx, { family: 'kind', page, title: t('c.list.kind', name, kindName), kind: [t('c.kind.az'), up], count: h`${t('c.az.count')} ${claim(`records:${cls}:kind:${k}`, list.length)}.`, all: sorted, thumbs: cls === 'object' });
    }
  }
}
