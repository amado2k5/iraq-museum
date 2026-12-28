// The pages that are no record: the first tablet, the landing pages that the header names, "Where am I?", the
// search, the map, "From one to another", and the address that leads nowhere.
import { config } from '#engine/tools/lib/config.mjs';
import type { Ctx } from '#engine/site/kit/museum.ts';
import { name } from '#engine/site/kit/parts.ts';
import { azView, chapterYears, rowOf } from '#engine/site/kit/views.ts';
import { hasPage } from '#engine/site/lib/floor.ts';
import { h, type Raw } from '#engine/site/lib/html.ts';
import { capital } from '#engine/site/lib/labels.ts';
import type { R, Store } from '#engine/site/lib/store.ts';
import { t } from '#engine/site/lib/strings.ts';
import { AZ, CLASS_INDEX } from './addresses.ts';
import { claim, plural } from './lists.ts';
import { mapped, smallMap } from './map.ts';
import { rows } from './records.ts';
import { seriesCatch, seriesList } from './series.ts';
import { block, type Catch, DESIGN, firstSentence, frame, tablet, KEPT_AT } from './shell.ts';
import { catchTo, cityOf, cityOfSeat, homeCatch, link, ownWritten, pathExamples, isQuiet } from './ways.ts';

const { title: MUSEUM, tagline } = config();

/** The field "Find a city": a form that the script sends to the search page, limited to cities. Its words go into no address. */
const cityField = (id: string): Raw => h`<form class="find find-city" action="/search/" role="search" data-find="place"><label for="${id}">${t('c.find.city')}</label><input id="${id}" type="search" autocomplete="off" spellcheck="false"><button type="submit">${t('c.find')}</button></form>
<p class="under-field"><a href="/index/place/">${t('c.cities.az')}</a></p>`;

/** A page of the museum's own: no record stands behind it. */
type Own = { url: string; family: string; title: string; kind: string; opening: string; body: Raw | ''; catches: Catch[]; note?: string; scripts?: string[]; early?: string[]; where?: (Raw | string)[]; head?: string };
function own(ctx: Ctx, o: Own): void {
  ctx.page(o.url, frame(ctx.store, { url: o.url, title: o.head ?? o.title, desc: o.opening, ...(o.scripts ? { scripts: o.scripts } : {}), ...(o.early ? { early: o.early } : {}) }, tablet({
    top: { kind: [o.kind], title: o.title, opening: o.opening, where: o.where ?? [] },
    body: o.body, catches: o.catches, ...(o.note ? { catchNote: o.note } : {}),
    colophon: { written: ownWritten(), cite: o.url },
  })), { family: o.family });
}

const firstOf = (store: Store, list: readonly R[], clause: string): Catch => {
  const r = list.find((x) => hasPage(store, x) && !isQuiet(x));
  return r ? catchTo(store, 'beside', r, clause) : homeCatch();
};
const seatCities = (store: Store): { seat: R | undefined; city: R | undefined; years: string; label: string }[] =>
  store.chapters.map((c) => ({ seat: store.byId.get(c.id), city: cityOfSeat(store, c), years: chapterYears(c), label: c.label }));
const firstSeatCity = (store: Store): Catch => {
  const city = seatCities(store).map((x) => x.city).find((x): x is R => Boolean(x) && hasPage(store, x!));
  return city ? catchTo(store, 'beside', city, t('c.clause.firstSeatCity')) : homeCatch();
};
/** The cities of one part of the country, the best known first. */
const citiesOf = (store: Store, id: string): R[] => (store.inArea.get(id) ?? []).filter((r) => r.cls === 'place' && hasPage(store, r)).sort((a, b) => (a.imp ?? 3) - (b.imp ?? 3) || (a.sort < b.sort ? -1 : 1));
const areaLink = (store: Store, a: { id: string; label: string }): Raw => { const r = store.byId.get(a.id); return r ? link(store, r, capital(a.label)) : h`${capital(a.label)}`; };

// ---- The first tablet ---------------------------------------------------------------------------------------------

function home(ctx: Ctx): void {
  const { store } = ctx;
  const list = seriesList(store).filter((x) => !isQuiet(x.r));
  const body = h`<div class="text"><p>${t('c.home.text')}</p></div>
${cityField('find-city')}`;
  ctx.page('/', frame(store, { url: '/', title: MUSEUM, desc: tagline }, tablet({
    top: { kind: [t('c.kind.home')], title: MUSEUM, opening: t('c.home.opening'), where: [] },
    body, catches: list.map((x) => seriesCatch(x.story, 'first')), catchNote: t('c.home.first'),
    colophon: { written: ownWritten(), cite: '/' },
  })), { family: 'home' });
}

// ---- Cities, Seats, Things, Writing, Peoples ----------------------------------------------------------------------

function cities(ctx: Ctx): void {
  const { store } = ctx;
  const parts = store.areas.map((a) => {
    const list = citiesOf(store, a.id);
    return h`<section class="part"><h3>${areaLink(store, a)}</h3>${list.length ? rows(store, list.slice(0, 6), { lines: true }) : h`<p class="empty">${t('c.cities.part.empty')}</p>`}</section>`;
  });
  const held = seatCities(store);
  const body = h`${cityField('find-city')}
${block('parts', t('c.cities.parts'), h`${parts}`)}
${block('held', t('c.cities.held'), held.length ? h`<ol class="ruled seats">${held.map((x) => h`<li><div class="row"><span class="row-name">${x.city ? link(store, x.city) : x.label}</span> <span class="meta">${x.years}</span>${x.seat ? h` · <span class="row-line">${link(store, x.seat, t('c.cities.seat', x.label))}</span>` : ''}</div></li>`)}</ol>` : '')}
<ul class="doors-list"><li><a href="/index/place/">${t('c.cities.az.all')}</a></li><li><a href="/map/">${t('c.map.title')}</a></li></ul>`;
  own(ctx, { url: '/place/', family: 'cities', title: t('c.cities.title'), kind: t('c.kind.landing'), opening: t('c.cities.opening'), body, catches: [firstSeatCity(store)] });
}

function seats(ctx: Ctx): void {
  const { store } = ctx;
  const all = store.chapters;
  const entry = (c: (typeof all)[number]): Raw => {
    const seat = store.byId.get(c.id);
    const same = all.filter((o) => o !== c && o.start <= (c.end ?? o.start) && (o.end ?? o.start) >= c.start);
    return h`<li><div class="row"><span class="row-name">${seat ? link(store, seat, c.label) : c.label}</span> <span class="meta">${chapterYears(c)}</span>${seat?.desc ? h`<span class="row-line">${firstSentence(seat.desc)}</span>` : ''}${
      same.map((o) => h`<span class="row-line">${t('c.seats.same')} ${o.label}</span>`)}</div></li>`;
  };
  // How the years were set: the sources that the list of seats names.
  const sources = [...new Set(all.flatMap((c) => store.byId.get(c.id)?.src.map((s) => s.id) ?? []))].map((id) => store.byId.get(id)).filter((x): x is R => Boolean(x));
  const body = all.length ? h`<p class="count">${t('c.seats.count')} ${claim('records:period', (store.byClass.get('period') ?? []).length)}</p>
<ol class="ruled seats">${all.map(entry)}</ol>
${block('years', t('c.seats.years'), h`<p>${t('c.seats.years.text')}</p>${rows(store, sources)}`)}` : h`<p class="empty">${t('c.seats.empty')}</p>`;
  const first = all[0] ? store.byId.get(all[0].id) : undefined;
  own(ctx, { url: '/seat/', family: 'seats', title: t('c.seats.title'), kind: t('c.kind.list'), opening: t('c.seats.opening'), body, catches: [first && hasPage(store, first) ? catchTo(store, 'series', first) : homeCatch()] });
}

function things(ctx: Ctx): void {
  const { store } = ctx;
  const all = (store.byClass.get('object') ?? []).filter((r) => hasPage(store, r));
  const by = <K,>(key: (r: R) => K | undefined): Map<K, R[]> => { const m = new Map<K, R[]>(); for (const r of all) { const k = key(r); if (k !== undefined) m.set(k, [...(m.get(k) ?? []), r]); } return m; };
  const byCity = [...by((r) => cityOf(store, r))].sort((a, b) => b[1].length - a[1].length || (a[0].sort < b[0].sort ? -1 : 1));
  const byKind = [...by((r) => r.kind)].sort((a, b) => (a[0] < b[0] ? -1 : 1));
  const country = config().country.name;
  const fact = (r: R, k: string): string => { const v = r.facts?.find((f) => f.k === k)?.v; return typeof v === 'string' ? v : ''; };
  const byHolder = [...by((r) => { const id = r.rel?.find((e) => e[0] === 'held_by')?.[1]; return id ? store.byId.get(id) : undefined; })]
    .sort((a, b) => Number(fact(a[0], 'country') !== country) - Number(fact(b[0], 'country') !== country) || (fact(a[0], 'country') < fact(b[0], 'country') ? -1 : fact(a[0], 'country') > fact(b[0], 'country') ? 1 : 0) || (a[0].sort < b[0].sort ? -1 : 1));
  const view = azView(store, { base: CLASS_INDEX.object!, items: store.byClass.get('object') ?? [] });
  const known = view.featured.map((x) => x.r).filter((r) => hasPage(store, r));
  const counted = (n: number): Raw => h`<span class="meta">${t('c.things.n', n)}</span>`;
  const body = all.length ? h`${block('city', t('c.things.byCity'), byCity.length ? h`<ul class="ruled">${byCity.map(([c, list]) => h`<li><div class="row"><span class="row-name">${link(store, c)}</span> ${counted(list.length)}</div></li>`)}</ul>` : '')}
${block('kind', t('c.things.byKind'), h`<ul class="ruled">${byKind.map(([k, list]) => h`<li><div class="row"><span class="row-name"><a href="${CLASS_INDEX.object}kind/${k}/">${capital(store.schema.kinds.object?.[k]?.[1] ?? k)}</a></span> ${counted(list.length)}</div></li>`)}</ul>`)}
${block('holder', t('c.things.byHolder'), byHolder.length ? h`<ul class="ruled">${byHolder.map(([hd, list]) => h`<li><div class="row"><span class="row-name">${link(store, hd)}</span> <span class="meta">${[fact(hd, 'city'), fact(hd, 'country')].filter(Boolean).join(', ')}</span> ${counted(list.length)}</div></li>`)}</ul>` : '')}
${block('known', t('c.things.known'), rows(store, known, { thumbs: true, lines: true }))}
<ul class="doors-list"><li><a href="${CLASS_INDEX.object}">${t('c.things.az')}</a></li></ul>` : h`<p class="empty">${t('c.things.empty')}</p>`;
  own(ctx, { url: '/object/', family: 'things', title: t('c.things.title'), kind: t('c.kind.landing'), opening: t('c.things.opening'), body, catches: [firstOf(store, known.length ? known : all, t('c.clause.first'))] });
}

function writing(ctx: Ctx): void {
  const { store } = ctx;
  const list = (store.byClass.get('topic') ?? []).filter((r) => r.kind === 'script' && hasPage(store, r));
  const body = list.length ? h`<ul class="ruled">${list.map((r) => { const row = rowOf(store, r); return h`<li><div class="row"><span class="row-name">${link(store, r)}</span>${row.names.slice(0, 1).map((n) => h` ${name(n.text, n.lang)}`)} <span class="meta">${row.when}</span>${row.desc ? h`<span class="row-line">${row.desc}</span>` : ''}</div></li>`; })}</ul>` : h`<p class="empty">${t('c.writing.empty')}</p>`;
  own(ctx, { url: '/script/', family: 'scripts', title: t('c.writing.title'), kind: t('c.kind.landing'), opening: t('c.writing.opening'), body, catches: [firstOf(store, list, t('c.clause.first'))] });
}

function peoples(ctx: Ctx): void {
  const { store } = ctx;
  const groups = (store.byClass.get('group') ?? []).filter((r) => hasPage(store, r)).sort((a, b) => (a.sort < b.sort ? -1 : 1));
  const persons = (store.byClass.get('person') ?? []).filter((r) => hasPage(store, r));
  const ofSeat = store.chapters.map((c) => ({ c, seat: store.byId.get(c.id), list: persons.filter((p) => p.chapter === c.id) }));
  const ofCity = store.areas.map((a) => ({ a, list: citiesOf(store, a.id).filter((p) => p.inb.some((e) => ['born_in', 'died_in', 'lived_in', 'worked_in', 'buried_in'].includes(e[0]))) })).filter((x) => x.list.length);
  const body = h`${block('communities', t('c.peoples.communities'), groups.length ? h`<p class="note">${t('c.peoples.order')}</p>${rows(store, groups, { lines: true })}` : h`<p class="empty">${t('c.peoples.empty')}</p>`)}
${block('seats', t('c.peoples.seats'), ofSeat.length ? h`<ol class="ruled seats">${ofSeat.map((x) => h`<li><div class="row"><span class="row-name">${x.seat ? link(store, x.seat, x.c.label) : x.c.label}</span> <span class="meta">${chapterYears(x.c)}</span> · <span class="meta">${t('c.peoples.n', x.list.length)}</span>${
    x.list.length ? h`<span class="row-line">${x.list.slice(0, 12).map((p, i) => h`${i ? ', ' : ''}${link(store, p)}`)}</span>` : ''}</div></li>`)}</ol>` : '')}
${block('cities', t('c.peoples.cities'), ofCity.length ? h`${ofCity.map((x) => h`<h3>${capital(x.a.label)}</h3><ul class="ruled">${x.list.map((p) => h`<li><div class="row"><span class="row-name"><a href="${p.url}#h-people">${p.label}</a></span></div></li>`)}</ul>`)}` : '')}
<ul class="doors-list"><li><a href="${CLASS_INDEX.person}">${t('c.peoples.az.person')}</a></li><li><a href="${CLASS_INDEX.group}">${t('c.peoples.az.group')}</a></li></ul>`;
  own(ctx, { url: '/group/', family: 'peoples', title: t('c.peoples.title'), kind: t('c.kind.landing'), opening: t('c.peoples.opening'), body, catches: [firstOf(store, groups.length ? groups : persons, t('c.clause.first'))] });
}

// ---- Where am I? and the search -------------------------------------------------------------------------------------

/** The sentences of the search, for the script: the page holds them, so that the script holds no word. */
const searchStrings = (): string => JSON.stringify(Object.fromEntries(['title', 'one', 'many', 'none', 'noneHelp', 'inUnit', 'untitled', 'short', 'failed', 'more', 'moreLetters', 'similar', 'similarOnly', 'similarHelp', 'texts', 'textsHelp', 'textsSome', 'textsOnly', 'scope', 'scopeAll', 'scopeNone'].map((k) => [k, t(`c.search.${k}`)])));
const azLinks = (store: Store): Raw => h`<ul class="doors-list">${AZ.map((cls) => h`<li><a href="${CLASS_INDEX[cls]}">${t('list.az', plural(store, cls))}</a></li>`)}</ul>`;

function index(ctx: Ctx): void {
  const { store } = ctx;
  const series = seriesList(store);
  const kinds = [...new Set((store.byClass.get('group') ?? []).map((r) => r.kind))].sort();
  const body = h`<form class="find find-here" action="/search/" role="search" data-find-here=""><label for="find-door">${DESIGN.field}</label><input id="find-door" type="search" autocomplete="off" spellcheck="false"><button type="submit">${t('c.find')}</button></form>
<p id="door-status" class="status" role="status" data-fills="doors"></p>
<div id="door-results" class="results" data-fills="doors" data-strings="${searchStrings()}" data-away="${t('c.index.away')}"></div>
<p class="under-field"><a href="/index/place/">${t('c.cities.az')}</a></p>
${block('series', t('c.index.series'), series.length ? h`<ul class="ruled">${series.map((x) => h`<li><div class="row"><span class="row-name">${link(store, x.r)}</span><span class="row-line">${x.story.line}</span></div></li>`)}</ul>` : h`<p class="empty">${t('c.read.empty')}</p>`)}
${block('cities', t('c.index.cities'), h`${store.areas.map((a) => { const list = citiesOf(store, a.id); return h`<h3>${areaLink(store, a)}</h3>${list.length ? h`<p>${list.map((p, i) => h`${i ? ', ' : ''}${link(store, p)}`)}</p>` : h`<p class="empty">${t('c.cities.part.empty')}</p>`}`; })}`)}
${block('seats', t('c.index.seats'), store.chapters.length ? h`<ol class="ruled seats">${store.chapters.map((c) => { const s = store.byId.get(c.id); return h`<li><div class="row"><span class="row-name">${s ? link(store, s, c.label) : c.label}</span> <span class="meta">${chapterYears(c)}</span></div></li>`; })}</ol>` : '')}
${block('communities', t('c.index.communities'), h`<ul class="doors-list"><li><a href="/group/">${t('c.peoples.title')}</a></li>${kinds.map((k) => h`<li><a href="${CLASS_INDEX.group}kind/${k}/">${capital(store.schema.kinds.group?.[k]?.[1] ?? k)}</a></li>`)}</ul>`)}
${block('az', t('c.index.az'), azLinks(store))}
${block('other', t('c.index.other'), h`<ul class="doors-list"><li><a href="/map/">${t('c.map.title')}</a></li><li><a href="/path/">${t('c.path.title')}</a></li><li><a href="/search/">${DESIGN.field}</a></li></ul>`)}`;
  own(ctx, { url: '/index/', family: 'index', title: t('c.index.title'), kind: t('c.kind.doors'), opening: t('c.index.opening'), body, catches: [homeCatch(t('c.clause.everySeries'))], scripts: ['/assets/find.js'] });
}

function search(ctx: Ctx): void {
  const { store } = ctx;
  const body = h`<form class="find find-here" action="/search/" role="search" data-search=""><label for="q">${DESIGN.field}</label><input id="q" type="search" autocomplete="off" spellcheck="false"><button type="submit">${t('c.find')}</button></form>
<p id="find-status" class="status" role="status" data-fills="search"></p>
<div id="results" class="results" data-fills="search" data-strings="${searchStrings()}"></div>
<p class="no-script">${t('c.search.noscript')}</p>
${block('az', t('c.search.az'), azLinks(store))}`;
  own(ctx, {
    url: '/search/', family: 'search', title: DESIGN.field, kind: t('c.kind.search'), opening: t('c.search.opening'), body,
    catches: [{ kind: 'beside', href: '/index/', what: t('c.kind.doors'), name: t('c.index.title'), line: t('c.index.opening'), clause: t('c.clause.everyDoor') }], scripts: ['/assets/find.js'],
  });
}

// ---- The map and "From one to another" -------------------------------------------------------------------------------

function map(ctx: Ctx): void {
  const { store } = ctx;
  const parts = store.areas.map((a) => {
    const list = mapped(store, a);
    return h`<section class="part"><h3>${areaLink(store, a)}</h3>${list.length ? h`${smallMap(list.filter((r) => r.cls === 'place' && (r.imp === 1 || r.kind === 'governorate')).map((r) => ({ r })), t('c.map.area.label', a.label))}${rows(store, list)}` : h`<p class="empty">${t('c.cities.part.empty')}</p>`}</section>`;
  });
  const body = h`${block('list', t('c.map.list'), h`${parts}`)}
${block('not', t('c.map.not'), h`<p>${t('c.map.not.text')}</p><p>${t('c.map.plain')}</p>`)}`;
  own(ctx, { url: '/map/', family: 'map', title: t('c.map.title'), kind: t('c.kind.map'), opening: t('c.map.opening'), body, catches: [firstSeatCity(store)] });
}

function path(ctx: Ctx): void {
  const { store } = ctx;
  /** The words of a tie inside a sentence. The tie of a thing to its holder has the words of the design. */
  const tieWords = (pred: string, words: string): string => (pred === 'held_by' ? KEPT_AT : words).toLowerCase();
  const words = JSON.stringify({
    answer: t('c.path.answer'), one: t('c.path.answer.one'), none: t('c.path.none'), away: t('c.path.away'), same: t('c.path.same'), unknown: t('c.path.unknown'), quiet: t('c.quiet.mark'),
    out: Object.fromEntries(Object.entries(store.schema.predicates).map(([k, p]) => [k, tieWords(k, p.out)])),
    own: { period: 'seat', story: 'series' },
  });
  const examples = pathExamples(store);
  const step = (s: { a: R; b: R; pred: string }): Raw => h`<li>${link(store, s.a)}: ${tieWords(s.pred, store.schema.predicates[s.pred]?.out ?? s.pred)} ${link(store, s.b)}.</li>`;
  const body = h`<form class="way" data-way="" hidden><div class="way-field"><label for="way-from">${t('c.path.from')}</label><input id="way-from" type="search" autocomplete="off" spellcheck="false"></div>
<div class="way-field"><label for="way-to">${t('c.path.to')}</label><input id="way-to" type="search" autocomplete="off" spellcheck="false"></div><button type="submit">${t('c.path.find')}</button></form>
<p class="no-script">${t('c.path.noscript')}</p>
<div id="way" class="results" role="status" data-fills="way" data-strings="${words}"></div>
${block('examples', t('c.path.examples'), examples.length ? h`${examples.map((e) => h`<h3>${t('c.path.example', e.from.label, e.to.label)}</h3><p>${t(e.steps.length === 1 ? 'c.path.answer.one' : 'c.path.answer', e.from.label, e.to.label, e.steps.length)}</p><ol class="steps">${e.steps.map(step)}</ol><p class="ask"><button type="button" data-ask="" data-from="${e.from.id}" data-to="${e.to.id}" hidden>${t('c.path.ask')}</button></p>`)}` : '')}`;
  own(ctx, {
    url: '/path/', family: 'path', title: t('c.path.title'), kind: t('c.kind.path'), opening: t('c.path.opening'), body,
    catches: [{ kind: 'beside', href: '/index/', what: t('c.kind.doors'), name: t('c.index.title'), line: t('c.index.opening'), clause: t('c.clause.everyDoor') }], scripts: ['/assets/way.js'], early: ['/assets/way-early.js'],
  });
}

// ---- A wrong address ------------------------------------------------------------------------------------------------

function wrong(ctx: Ctx): void {
  const { store } = ctx;
  const body = h`<form class="find find-here" action="/search/" role="search" data-find=""><label for="find-lost">${DESIGN.field}</label><input id="find-lost" type="search" autocomplete="off" spellcheck="false"><button type="submit">${t('c.find')}</button></form>
<ul class="doors-list"><li><a href="/index/place/">${t('c.cities.az')}</a></li><li><a href="/index/">${t('c.index.title')}</a></li></ul>`;
  ctx.notFound(frame(store, { url: '/404.html', title: t('c.wrong.title'), desc: t('c.wrong.text'), index: false }, tablet({
    top: { kind: [t('c.kind.wrong')], title: t('c.wrong.title'), opening: t('c.wrong.text') }, body, catches: [homeCatch()],
  })));
}

export function landingPages(ctx: Ctx): void {
  home(ctx); cities(ctx); seats(ctx); things(ctx); writing(ctx); peoples(ctx); index(ctx); search(ctx); map(ctx); path(ctx); wrong(ctx);
}
