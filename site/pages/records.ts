// The pages of records: a city or place, a thing, a holder, a source, a part of the country, a seat, the eight
// classes that share one layout, and the page of a framed record, which is quiet for the kinds of frame that the design names.
import { readFileSync } from 'node:fs';
import { join as path } from 'node:path';
import { country } from '#engine/tools/lib/config.mjs';
import { ROOT } from '#engine/tools/lib/paths.ts';
import type { Ctx } from '#engine/site/kit/museum.ts';
import { cites, figure, figureParts, name, thumb } from '#engine/site/kit/parts.ts';
import { tensionView } from '#engine/site/kit/frames.ts';
import { areaView, chapterView, chapterYears, listView, recordView, rowOf, sourceRows, type Group, type RecordView } from '#engine/site/kit/views.ts';
import { date, dayWords } from '#engine/site/lib/dates.ts';
import { hasPage } from '#engine/site/lib/floor.ts';
import { readPageReviews } from '#engine/site/lib/frames.ts';
import { h, raw, type Raw } from '#engine/site/lib/html.ts';
import { capital, kindLabel } from '#engine/site/lib/labels.ts';
import { licenceName } from '#engine/site/lib/licence.ts';
import { Notes, splitFront } from '#engine/site/lib/prose.ts';
import type { R, Store } from '#engine/site/lib/store.ts';
import { t } from '#engine/site/lib/strings.ts';
import { CLASS_INDEX } from './addresses.ts';
import { areaMap, pointMap } from './map.ts';
import { block, firstSentence, frame, KEPT_AT, keptWords, numbered, revisedLines, tablet, TURN_OVER, type Catch, type Colophon } from './shell.ts';
import { cardOfPage, catchesOf, catchTo, cityOf, cityOfSeat, datedAt, greyLineOf, homeCatch, isQuiet, kindLine, link, openingOf, packedCard, textFileOf, whatOf, whereOf, writtenFrom } from './ways.ts';

/** How many records a group shows on its page; the rest stand in a full list. */
const CAP = 12;
const VIEW = { classIndex: CLASS_INDEX, near: { km: 150, most: 6 }, groupCap: CAP } as const;

// ---- Parts --------------------------------------------------------------------------------------------------------

/**
 * A picture with its caption and its credit. The kit decides what is shown, veiled or withheld, and writes the notice and the
 * veil itself. A picture that is shown has its caption and its credit on two lines here.
 */
export function fig(store: Store, mediaId: string, o: { lead?: boolean; of?: R } = {}): Raw | '' {
  const p = figureParts(store, mediaId, o);
  if (!p) return '';
  if (p.state !== 'shown') return figure(store, mediaId, o);
  const lead = o.lead && store.byId.get(mediaId)?.file ? ' m-lead' : '';
  return h`<figure class="m-fig${lead}">${p.image ? h`<a href="${p.full!}">${p.image}</a>` : ''}${p.player ?? ''}<figcaption><p class="m-cap">${p.caption}</p><p>${p.creditLine}</p></figcaption></figure>`;
}

/** The names of today in other scripts, under the name. On a seat or a city the Arabic name stands in the Kufic face. */
export function nameLine(view: { forms: readonly { text: string; lang: string }[] }, kufic = false): Raw | '' {
  if (!view.forms.length) return '';
  return h`${view.forms.map((f, i) => h`${i ? raw(' <span class="sep" aria-hidden="true">·</span> ') : ''}${kufic && f.lang === 'ar' ? h`<span class="kufic">${name(f.text, f.lang)}</span>` : name(f.text, f.lang)}`)}`;
}

/** A text with two faces: the script first, the reading second. Both are in the page; the style sheet shows one. */
export function turnOver(id: string, script: Raw, reading: Raw): Raw {
  return h`<fieldset class="turn"><legend>${TURN_OVER}</legend>
<input type="radio" name="face-${id}" id="face-${id}-s" checked><label for="face-${id}-s">${t('c.turn.script')}</label>
<input type="radio" name="face-${id}" id="face-${id}-r"><label for="face-${id}-r">${t('c.turn.reading')}</label>
<div class="faces"><p class="face face-script">${script}</p><p class="face face-reading">${reading}</p></div></fieldset>`;
}

/** The Arabic name of a city on both faces: the name in its script, and the name in Latin letters as the record gives it. */
function nameFaces(r: R): Raw | '' {
  const ar = r.names?.find((n) => n.lang === 'ar');
  if (!ar) return '';
  return turnOver(r.slug, h`<span class="kufic">${name(ar.t, 'ar')}</span>`, h`${r.label} <span class="meta">${t('c.turn.reading.note', t('rec.lang.ar'))}</span>`);
}

type RowsOpts = { thumbs?: boolean; from?: string; extra?: (r: R) => Raw | string | '' ; lines?: boolean };
/** A ruled list of records: the name as a link, the name in another script, the kind, the years, and what tells it apart. */
export function rows(store: Store, list: readonly R[], o: RowsOpts = {}): Raw | '' {
  if (!list.length) return '';
  return h`<ul class="ruled${o.thumbs ? ' with-thumbs' : ''}">${list.map((r) => {
    const row = rowOf(store, r, o.from ? { from: o.from } : {});
    const meta = [row.kind ? capital(row.kind) : '', row.when, row.where, row.doubt].filter(Boolean).join(' · ');
    const extra = o.extra?.(r) ?? '';
    return h`<li>${o.thumbs && !isQuiet(r) ? thumb(store, r) : ''}<div class="row"><span class="row-name">${link(store, r)}</span>${row.names.slice(0, 2).map((n) => h` ${name(n.text, n.lang)}`)}${
      meta ? h` · <span class="meta">${meta}</span>` : ''}${o.lines && row.desc ? h`<span class="row-line"> · ${row.desc}</span>` : ''}${extra ? h`<span class="row-line">${extra}</span>` : ''}</div></li>`;
  })}</ul>`;
}

/** The account of a record with a number at each paragraph; the line on who wrote it moves to the colophon. */
function accountOf(view: RecordView): Raw | '' {
  if (!view.account) return '';
  return raw(numbered(view.account.s.replace(/<p class="m-written">[\s\S]*?<\/p>/, '')).html);
}

/** "In short": the dates and the facts of a record. */
function inShort(view: RecordView, skip: readonly string[] = []): Raw | '' {
  const lines: Raw[] = [];
  for (const d of view.dates) lines.push(h`<div><dt>${d.label}</dt><dd>${d.text}${d.calendar ? ` (${d.calendar})` : ''}${d.hijri ? h` <span class="meta">${t('rec.hijri', d.hijri)}</span>` : ''}${d.remark ? h` <span class="meta">${d.remark}</span>` : ''}${cites(d.note)}</dd></div>`);
  for (const f of view.facts) {
    if (skip.includes(f.key)) continue;
    lines.push(h`<div><dt>${capital(f.label)}</dt><dd>${f.parts.map((p, i) => h`${i ? ', ' : ''}${p.href ? h`<a href="${p.href}"${p.external ? raw(' rel="external"') : ''}>${p.text}</a>` : p.text.includes("(") && /\p{Script=Arabic}/u.test(p.text) ? name(p.text) : p.text}${cites(p.note)}`)}</dd></div>`);
  }
  return lines.length ? h`<dl class="facts">${lines}</dl>` : '';
}

/** "Its names": every form, its language, who used it, its source. */
function itsNames(view: RecordView): Raw | '' {
  if (!view.names.length) return '';
  return h`<ul class="ruled names">${view.names.map((n) => h`<li><div class="row"><span class="row-name">${name(n.text, n.lang)}</span>${n.latin ? h` ${name(n.latin, n.latinLang)}` : ''} <span class="meta">${[n.langName, n.typeName, n.by ? `${t('rec.names.by')}: ${n.by}` : ''].filter(Boolean).join(' · ')}</span>${cites(n.note)}</div></li>`)}</ul>`;
}

/** The groups of connections of a record, twelve in each, then the way to the full list. */
function groupsOf(ctx: Ctx, view: RecordView, o: { skip?: ReadonlySet<string>; plain?: boolean } = {}): Raw | '' {
  const { store } = ctx;
  const out: Raw[] = [];
  for (const g of view.groups) {
    const shown = g.shown.filter((r) => !o.skip?.has(r.id));
    if (!shown.length) continue;
    if (g.rest > 0) fullList(ctx, view, g);
    out.push(h`<h3>${g.key === 'o-held_by' ? KEPT_AT : capital(g.title)}</h3>${rows(store, shown, { from: view.r.id, thumbs: !o.plain && shown.some((r) => r.cls === 'object') })}${g.rest > 0 ? h`<p class="all"><a href="${g.url}">${t('c.all', g.list.length)}</a></p>` : ''}`);
  }
  return out.length ? h`${out}` : '';
}

/** A full list: every record of a group that is too long for its page. */
function fullList(ctx: Ctx, view: RecordView, g: Group): void {
  const { store } = ctx;
  const title = `${view.title}: ${capital(g.title)}`;
  for (const page of listView(store, { base: g.url, items: g.list, from: view.r.id })) {
    ctx.page(page.url, frame(store, { url: page.url, title: page.n > 1 ? t('c.list.pageTitle', title, page.n) : title, desc: t('c.full.opening', view.title) }, tablet({
      top: { kind: [t('c.kind.fullList'), link(store, view.r)], title, opening: t('c.full.opening', view.title) },
      body: h`${rows(store, page.rows.map((x) => x.r), { from: view.r.id })}${pager(page)}`,
      catches: [catchTo(store, 'beside', view.r, t('c.clause.belongs'))],
    })), { family: 'full-list' });
  }
}

/** The numbered pages of a list. */
export function pager(page: { numbers: ({ n: number; url: string } | null)[]; n: number }): Raw | '' {
  if (!page.numbers.length) return '';
  return h`<nav class="pager" aria-label="${t('list.pages')}"><ul>${page.numbers.map((x) => (x ? h`<li><a href="${x.url}"${x.n === page.n ? raw(' aria-current="page"') : ''}>${x.n}</a></li>` : h`<li aria-hidden="true">…</li>`))}</ul></nav>`;
}

/** "Where it is": the small map, the position and any doubt about it, and what lies near. */
function whereItIs(store: Store, view: RecordView): Raw | '' {
  if (!view.position) return '';
  const p = view.position;
  return h`${pointMap(store, view.r)}<p>${p.text}${cites(p.note)}${p.doubt ? h` <span class="meta">${p.doubt}</span>` : ''}</p>${
    view.near.length ? h`<h3>${t('rec.near')}</h3><ul class="ruled">${view.near.map((x) => h`<li><div class="row"><span class="row-name">${link(store, x.rec)}</span> <span class="meta">${t('rec.near.km', Math.round(x.km))}</span></div></li>`)}</ul>` : ''}`;
}

const moreFigures = (store: Store, view: RecordView): Raw | '' => (view.pictures.more.length ? h`${view.pictures.more.map((id) => fig(store, id, { of: view.r }))}` : '');
const identifiers = (view: RecordView): Raw | '' => (view.ids.length ? h`<ul class="ruled">${view.ids.map((x) => h`<li><div class="row">${x.label}: <a href="${x.href}" rel="external"${x.lang ? h` lang="${x.lang}"` : ''}>${x.text}</a></div></li>`)}</ul>` : '');
const leadFigure = (store: Store, view: RecordView): Raw | '' => (view.pictures.lead ? fig(store, view.pictures.lead, { lead: true, of: view.r }) : '');

/** The colophon of the page of a record. */
function colophonOf(store: Store, view: RecordView, nextHere?: string): Colophon {
  const r = view.r;
  const text = textFileOf(r.id);
  const front = text ? splitFront(text, `content/en/${r.id}.md`).front : undefined;
  const read = r.src.map((s) => s.at).filter((d): d is string => Boolean(d)).sort().at(-1);
  const model = typeof r.prov?.model === 'string' ? r.prov.model : undefined;
  const written = front ? { by: front.by, on: date(front.written) } : model && read ? { by: model, on: dayWords(read) } : undefined;
  return {
    ...(nextHere ? { nextHere } : {}), sources: view.sources, ...(written ? { written } : {}), ...(read ? { checked: dayWords(read) } : {}),
    cite: r.url, credits: [...revisedLines(front), ...view.credits.map((c) => c.text), ...view.remarks],
  };
}

/** The opening line of a record page, and its description for the head. */
const openingLine = (view: RecordView): string => (view.desc ? firstSentence(view.desc) : '');

/** Whether the page may have the preview card of its picture: the picture is published, and no caution flag forbids it. */
const usualCard = (view: RecordView): boolean => Boolean(packedCard(view.card)) && !view.r.flags?.some((f) => ['human-remains', 'prophet-depiction', 'no-depiction', 'image-withheld', 'contested'].includes(f));

type PageParts = { top?: Partial<Parameters<typeof tablet>[0]['top']>; body: Raw; catches?: { list: Catch[]; nextHere?: string }; family: string };

/** Writes the page of a record around its blocks. */
function write(ctx: Ctx, view: RecordView, p: PageParts): void {
  const { store } = ctx;
  const r = view.r;
  const catches = p.catches ?? catchesOf(store, r, view);
  const { image: _image, ...plainLd } = view.jsonLd as { image?: unknown };
  const withCard = usualCard(view);
  ctx.page(r.url, frame(store, { url: r.url, title: view.fullTitle, desc: view.description, ...(withCard ? { card: view.card!, jsonLd: view.jsonLd } : { jsonLd: plainLd }) }, tablet({
    top: { kind: kindLine(store, r, view), title: view.title, names: nameLine(view), years: view.when, opening: openingLine(view), where: whereOf(store, r, view), ...p.top },
    body: p.body, catches: catches.list, colophon: colophonOf(store, view, catches.nextHere),
  })), { family: p.family });
}

const tieLine = (view: RecordView): Raw | '' => (view.tie ? h`<p class="tie">${view.tie}</p>` : '');
const homeLine = (view: RecordView): Raw | '' => (view.home?.url ? h`<p class="home-line">${view.home.parent ? t('c.home.parent') : t('c.home.sister', view.home.name)} <a href="${view.home.url}" rel="external">${view.home.name}</a></p>` : '');

// ---- A city or place ---------------------------------------------------------------------------------------------

/** The records with a page that point to a record by one of some edges. */
const pointing = (store: Store, r: R, preds: readonly string[], cls?: string): R[] =>
  [...new Set(r.inb.filter((e) => preds.includes(e[0])).map((e) => store.byId.get(e[1])).filter((x): x is R => Boolean(x) && (!cls || x!.cls === cls)))].sort((a, b) => (a.ty ?? 99999) - (b.ty ?? 99999) || (a.sort < b.sort ? -1 : 1));

const holderOf = (store: Store, r: R): R | undefined => { const id = r.rel?.find((e) => e[0] === 'held_by')?.[1]; return id ? store.byId.get(id) : undefined; };
const factOf = (r: R | undefined, key: string): string => { const v = r?.facts?.find((f) => f.k === key)?.v; return typeof v === 'string' ? v : ''; };
/** A holder outside the country: its record names another country. */
const abroad = (_ctx: Ctx, holder: R | undefined): boolean => Boolean(holder) && factOf(holder, 'country') !== '' && factOf(holder, 'country') !== country().name;
/** Where a thing is kept today, in the words of the design. */
const keptLine = (store: Store, r: R): string => { const hd = holderOf(store, r); return hd ? `${keptWords(hd.label, factOf(hd, 'city'))}.` : t('c.thing.kept.unknown'); };

function placePage(ctx: Ctx, r: R): void {
  const { store } = ctx;
  const view = recordView(store, r, VIEW);
  const shown = new Set<string>();
  const take = (list: R[]): R[] => { for (const x of list) shown.add(x.id); return list; };
  const sites = take(pointing(store, r, ['located_in'], 'monument'));
  const found = pointing(store, r, ['found_at'], 'object');
  const elsewhere = take(found.filter((o) => abroad(ctx, holderOf(store, o))));
  const here = take(found.filter((o) => !elsewhere.includes(o)));
  const people = take(pointing(store, r, ['born_in', 'died_in', 'lived_in', 'worked_in', 'buried_in']).filter((x) => x.cls === 'person' || x.cls === 'group'));
  const events = take(pointing(store, r, ['occurred_at'], 'event'));
  // The seats it lived under: every seat of the list, with what the museum holds here from it.
  const tied = [...new Set(r.inb.map((e) => store.byId.get(e[1])).filter((x): x is R => Boolean(x) && hasPage(store, x!)))];
  const seats = h`<ol class="ruled seats">${store.chapters.map((c) => {
    const seat = store.byId.get(c.id);
    const from = tied.filter((x) => x.chapter === c.id).sort((a, b) => (a.ty ?? 99999) - (b.ty ?? 99999));
    return h`<li><div class="row"><span class="row-name">${seat ? link(store, seat, c.label) : c.label}</span> <span class="meta">${chapterYears(c)}</span>${
      from.length ? h`<span class="row-line">${from.map((x, i) => h`${i ? ', ' : ''}${link(store, x)}`)}</span>` : h`<span class="row-line">${t('c.place.seat.none')}</span>`}</div></li>`;
  })}</ol>`;
  const stated = (o: R): string => { const says = [factOf(o, 'findspot, as the holder states it'), factOf(o, 'credit line')].filter(Boolean); return `${keptLine(store, o)}${says.length ? ` ${t('c.thing.left.label')}: ${says.join('. ')}.` : ''}`; };
  const body = h`${nameFaces(r)}${leadFigure(store, view)}${accountOf(view)}
${block('names', t('c.block.names'), itsNames(view))}
${block('seats', t('c.block.seats'), store.chapters.length ? seats : '')}
${block('sites', t('c.block.sites'), rows(store, sites, { from: r.id, lines: true }))}
${block('found', t('c.block.found'), rows(store, here, { from: r.id, thumbs: true }))}
${block('elsewhere', t('c.block.elsewhere'), elsewhere.length ? h`<p class="note">${t('c.block.elsewhere.note')}</p>${rows(store, elsewhere.slice(0, CAP), { from: r.id, thumbs: true, extra: stated })}` : '')}
${block('people', t('c.block.people'), rows(store, people, { from: r.id }))}
${block('events', t('c.block.events'), rows(store, events, { from: r.id }))}
${block('tied', t('c.block.tied'), groupsOf(ctx, view, { skip: shown }))}
${block('position', t('c.block.position'), whereItIs(store, view))}
${block('pictures', t('c.block.pictures'), moreFigures(store, view))}
${block('ids', t('rec.ids'), identifiers(view))}`;
  write(ctx, view, { family: 'place', body, top: { names: nameLine(view, true), after: h`${tieLine(view)}${homeLine(view)}` } });
}

// ---- A thing -----------------------------------------------------------------------------------------------------

function objectPage(ctx: Ctx, r: R): void {
  const { store } = ctx;
  const view = recordView(store, r, VIEW);
  const city = cityOf(store, r);
  const holder = holderOf(store, r);
  const from = city ? h`${t('c.thing.from')} ${link(store, city)}.` : t('c.thing.from.unknown');
  const kept = holder ? h`${keptWords('\u0000', factOf(holder, 'city')).split('\u0000').map((part, i) => h`${i ? link(store, holder) : ''}${part}`)}.` : t('c.thing.kept.unknown');
  // "How it left": what the holder states, under its label. The museum adds no word of its own.
  const stated = view.facts.filter((f) => ['findspot, as the holder states it', 'credit line'].includes(f.key));
  const left = stated.length && holder ? h`<p class="label">${t('c.thing.left.label')}: ${link(store, holder)}</p><dl class="facts">${stated.map((f) => h`<div><dt>${capital(f.label)}</dt><dd>${f.parts.map((p) => h`${p.text}${cites(p.note)}`)}</dd></div>`)}</dl>` : '';
  const body = h`${leadFigure(store, view)}${accountOf(view)}
${block('left', t('c.block.left'), left)}
${block('short', t('c.block.short'), inShort(view, stated.map((f) => f.key)))}
${block('names', t('c.block.names'), itsNames(view))}
${block('pictures', t('c.block.pictures'), moreFigures(store, view))}
${block('tied', t('c.block.tied'), groupsOf(ctx, view))}
${block('ids', t('rec.ids'), identifiers(view))}`;
  write(ctx, view, { family: 'object', body, top: { after: h`<p class="kept">${from} ${kept}</p>${tieLine(view)}${homeLine(view)}` } });
}

// ---- A holder ----------------------------------------------------------------------------------------------------

function holderPage(ctx: Ctx, r: R): void {
  const { store } = ctx;
  const view = recordView(store, r, VIEW);
  const held = pointing(store, r, ['held_by'], 'object');
  const byCity = new Map<string, R[]>();
  for (const o of held) { const c = cityOf(store, o); const k = c?.id ?? ''; byCity.set(k, [...(byCity.get(k) ?? []), o]); }
  const holds = held.length ? h`${[...byCity].map(([id, list]) => { const c = store.byId.get(id); return h`<h3>${c ? h`${t('c.thing.from')} ${link(store, c)}` : t('c.thing.from.unknown')}</h3>${rows(store, list.slice(0, CAP), { from: r.id, thumbs: true })}`; })}` : h`<p>${t('c.holder.empty')}</p>`;
  const says = [...new Set(held.flatMap((o) => [factOf(o, 'findspot, as the holder states it'), factOf(o, 'credit line')]).filter(Boolean))];
  const came = says.length ? h`<p class="label">${t('c.thing.left.label')}</p><ul class="ruled">${says.map((s) => h`<li><div class="row">${s}</div></li>`)}</ul>` : '';
  const site = r.page ? h`<p><a href="${r.page}" rel="external">${t('rec.website')}</a></p>${licenceName(store, r) ? h`<p>${t('c.holder.terms', licenceName(store, r))}</p>` : ''}` : '';
  const body = h`${accountOf(view)}
${block('holds', t('c.block.holds'), holds)}
${block('came', t('c.block.came'), came)}
${block('site', t('c.block.site'), site)}`;
  const best = held.filter((o) => hasPage(store, o)).sort((a, b) => (a.imp ?? 3) - (b.imp ?? 3) || (a.sort < b.sort ? -1 : 1))[0];
  write(ctx, view, {
    family: 'holder', body, top: { kind: [t('c.kind.holder'), factOf(r, 'city'), factOf(r, 'country')], opening: view.account ? '' : openingOf(store, r) },
    catches: { list: [best ? catchTo(store, 'beside', best, t('c.clause.kept')) : homeCatch()] },
  });
}

// ---- A source ----------------------------------------------------------------------------------------------------

function sourcePage(ctx: Ctx, r: R): void {
  const { store } = ctx;
  const view = recordView(store, r, VIEW);
  const from = writtenFrom(r.id);
  const byClass = new Map<string, R[]>();
  for (const x of from) byClass.set(x.cls, [...(byClass.get(x.cls) ?? []), x]);
  const written = from.length ? h`${[...byClass].map(([cls, list]) => h`<h3>${capital(store.schema.classes[cls]?.plural ?? cls)}</h3>${rows(store, list.slice(0, CAP))}`)}` : '';
  const way = r.page ? h`<p><a href="${r.page}" rel="external">${t('c.source.way')}</a></p>` : '';
  const licence = licenceName(store, r);
  const body = h`${block('short', t('c.block.source'), h`${inShort(view)}${licence ? h`<p>${t('c.source.licence', licence)}</p>` : ''}`)}
${block('way', t('c.block.way'), way)}
${block('written', t('c.block.written'), written)}`;
  write(ctx, view, { family: 'source', body, top: { kind: [t('c.kind.source'), view.kind] }, catches: { list: [from[0] ? catchTo(store, 'beside', from[0], t('c.clause.written')) : homeCatch()] } });
}

// ---- A part of the country ----------------------------------------------------------------------------------------

function areaPage(ctx: Ctx, r: R): void {
  const { store } = ctx;
  const a = store.areas.find((x) => x.id === r.id)!;
  const v = areaView(store, a, VIEW);
  const view = v.record!;
  const named = (store.admin as { units?: { unit: string; name?: string }[] }).units ?? [];
  const units = a.units.map((u) => named.find((x) => x.unit === u)?.name ?? u);
  const seats = v.chapters.filter((c) => c.count > 0);
  const next = store.areas[(store.areas.indexOf(a) + 1) % store.areas.length]!;
  const nextRec = store.byId.get(next.id);
  const body = h`${accountOf(view)}
${block('units', t('c.block.units'), units.length ? h`<ul class="ruled">${units.map((u) => h`<li><div class="row">${u}</div></li>`)}</ul>` : '')}
${block('seats', t('c.block.seats.here'), seats.length ? h`<ol class="ruled seats">${seats.map((c) => { const seat = store.byId.get(c.chapter.id); return h`<li><div class="row"><span class="row-name">${seat ? link(store, seat, c.chapter.label) : c.chapter.label}</span> <span class="meta">${c.years}</span> <span class="meta">${t('c.area.from', c.count)}</span></div></li>`; })}</ol>` : '')}
${v.total ? h`${v.groups.map((g) => block(`g-${g.cls}`, g.label, rows(store, g.list.slice(0, CAP), { thumbs: g.cls === 'object', lines: g.cls === 'place' })))}` : h`<p>${t('c.area.empty')}</p>`}
${block('map', t('c.block.map'), areaMap(store, a))}`;
  write(ctx, view, {
    family: 'area', body, top: { kind: [t('c.kind.area')], where: [] },
    catches: { list: [nextRec && hasPage(store, nextRec) && nextRec.id !== r.id ? catchTo(store, 'beside', nextRec, t('c.clause.area')) : homeCatch()] },
  });
}

// ---- A seat ------------------------------------------------------------------------------------------------------

const OWN_SOURCE = `source/${country().slug}-museum`;
type SeatFile = { chapters: { id: string; src?: { start?: { note?: string }; end?: { note?: string } } }[] };
const SEATS = JSON.parse(readFileSync(path(ROOT, 'schema', 'periods.json'), 'utf8')) as SeatFile;
/** What the list of seats says of the source of the years of a seat. */
const seatNote = (id: string): string => { const c = SEATS.chapters.find((x) => x.id === id); return [...new Set([c?.src?.start?.note, c?.src?.end?.note].filter(Boolean))].join(' '); };

function seatPage(ctx: Ctx, r: R): void {
  const { store } = ctx;
  const c = store.chapters.find((x) => x.id === r.id)!;
  const v = chapterView(store, c, VIEW);
  const view = v.record!;
  const i = store.chapters.indexOf(c);
  const city = cityOfSeat(store, c);
  // The years of the seat, with the note that schema/periods.json gives for them. The import writes its own notes with the word "chapter"; the page says "seat".
  const src = r.src.find((s) => s.id !== OWN_SOURCE);
  const from = src ? store.byId.get(src.id) : undefined;
  const why = h`${src ? h`<p class="meta">${t('c.seat.years.from')} ${from ? link(store, from) : src.id}${src.loc ? `, ${src.loc}` : ''}. ${seatNote(r.id)}</p>` : ''}`;
  const sources = view.sources.map((s) => (s.id === OWN_SOURCE ? { ...s, note: t('c.seat.cut') } : s.id === src?.id && s.note ? { ...s, note: seatNote(r.id) || s.note } : s));
  // Who ruled here: the people whose rule of a state falls in the years of the seat.
  const rulers = (store.byClass.get('person') ?? []).flatMap((p) => (p.rel ?? []).filter((e) => e[0] === 'ruler_of').map((e) => ({ p, from: Number((e[2] as { from?: number } | undefined)?.from), to: Number((e[2] as { to?: number } | undefined)?.to), of: store.byId.get(e[1]) })))
    .filter((x) => Number.isFinite(x.from) && x.from <= (c.end ?? x.from) && (Number.isFinite(x.to) ? x.to : x.from) >= c.start).sort((a, b) => a.from - b.from);
  const ruled = rulers.length ? h`<ol class="ruled">${rulers.map((x) => h`<li><div class="row"><span class="row-name">${link(store, x.p)}</span> <span class="meta">${Number.isFinite(x.to) ? t('c.years', x.from, x.to) : x.from}</span>${x.of ? h` <span class="meta">${link(store, x.of)}</span>` : ''}</div></li>`)}</ol>` : '';
  const same = store.chapters.filter((o) => o !== c && o.start <= (c.end ?? o.start) && (o.end ?? o.start) >= c.start);
  const body = h`${city ? nameFaces(city) : ''}
${block('why', t('c.block.why'), why)}
${accountOf(view)}
${block('rulers', t('c.block.rulers'), ruled)}
${block('same', t('c.block.same'), same.length ? h`<ul class="ruled">${same.map((o) => { const s = store.byId.get(o.id); return h`<li><div class="row"><span class="row-name">${s ? link(store, s, o.label) : o.label}</span> <span class="meta">${chapterYears(o)}</span></div></li>`; })}</ul>` : '')}
${v.total ? h`${v.groups.map((g) => block(`g-${g.cls}`, g.label, rows(store, g.list.slice(0, CAP), { thumbs: g.cls === 'object', lines: g.cls === 'place' })))}` : h`<p>${t('c.seat.empty')}</p>`}
${block('parts', t('c.block.parts'), v.areas.some((x) => x.count) ? h`<ul class="ruled">${v.areas.filter((x) => x.count).map((x) => { const a = store.byId.get(x.area.id); return h`<li><div class="row"><span class="row-name">${a ? link(store, a, x.area.label) : x.area.label}</span> <span class="meta">${t('c.area.from', x.count)}</span></div></li>`; })}</ul>` : '')}`;
  const list: Catch[] = [];
  const next = v.later ? store.byId.get(v.later.id) : undefined;
  if (next) list.push(catchTo(store, 'series', next));
  const at = city ? datedAt(city.id).find((x) => x.ty! >= c.start && !isQuiet(x)) : undefined;
  if (at) list.push(catchTo(store, 'here', at));
  if (!list.length) list.push(city && hasPage(store, city) ? catchTo(store, 'beside', city, t('c.clause.seatCity')) : homeCatch());
  const { image: _image, ...plainLd } = view.jsonLd as { image?: unknown };
  ctx.page(r.url, frame(store, { url: r.url, title: view.title, desc: view.description, ...(packedCard(view.card) ? { card: view.card!, jsonLd: view.jsonLd } : { jsonLd: plainLd }) }, tablet({
    top: {
      kind: [t('c.seat.n', i + 1, store.chapters.length), ...(city ? [link(store, city)] : [])], title: view.title,
      names: city ? nameLine({ forms: rowOf(store, city).names }, true) : '', years: v.years, opening: firstSentence(view.desc || view.description),
      where: [h`${t('c.where.list')} <a href="/seat/">${t('c.seats.title')}</a>, ${t('c.where.seat', i + 1, store.chapters.length)}`, ...(city ? [h`${t('c.where.city')} ${link(store, city)}.`] : [])],
    },
    body, catches: list, ...(next ? {} : { catchNote: t('c.seat.last') }),
    colophon: { ...colophonOf(store, view), sources, place: t('c.seat.place', i + 1, store.chapters.length) },
  })), { family: 'seat' });
}

// ---- The eight classes of one layout -------------------------------------------------------------------------------

/** The block that differs by class: the rulers of a state in order, the rule of a person. */
function ownBlock(store: Store, r: R): Raw | '' {
  const years = (q: Record<string, unknown> | undefined): string => (typeof q?.from === 'number' ? (typeof q.to === 'number' ? t('c.years', q.from, q.to) : String(q.from)) : '');
  if (r.cls === 'state') {
    const capitals = r.inb.filter((e) => e[0] === 'capital_of').map((e) => ({ p: store.byId.get(e[1]), q: e[2] })).filter((x) => x.p).sort((a, b) => Number(a.q?.from ?? 0) - Number(b.q?.from ?? 0));
    const rulers = r.inb.filter((e) => e[0] === 'ruler_of').map((e) => ({ p: store.byId.get(e[1]), q: e[2] })).filter((x) => x.p).sort((a, b) => Number(a.q?.from ?? 0) - Number(b.q?.from ?? 0));
    return h`${capitals.length ? h`<h3>${t('c.state.capitals')}</h3><ol class="ruled">${capitals.map((x) => h`<li><div class="row"><span class="row-name">${link(store, x.p!)}</span> <span class="meta">${years(x.q)}</span></div></li>`)}</ol>` : ''}${
      rulers.length ? h`<h3>${t('c.state.rulers')}</h3><ol class="ruled">${rulers.map((x) => h`<li><div class="row"><span class="row-name">${link(store, x.p!)}</span> <span class="meta">${years(x.q)}</span></div></li>`)}</ol>` : ''}`;
  }
  if (r.cls === 'person') {
    const rule = (r.rel ?? []).filter((e) => e[0] === 'ruler_of').map((e) => ({ s: store.byId.get(e[1]), q: e[2] })).filter((x) => x.s);
    return rule.length ? h`<ul class="ruled">${rule.map((x) => h`<li><div class="row">${t('c.person.ruled')} <span class="row-name">${link(store, x.s!)}</span> <span class="meta">${years(x.q)}</span></div></li>`)}</ul>` : '';
  }
  return '';
}

function plainPage(ctx: Ctx, r: R): void {
  const { store } = ctx;
  const view = recordView(store, r, VIEW);
  const own = ownBlock(store, r);
  const body = h`${leadFigure(store, view)}
${block('own', t(`c.block.own.${r.cls === 'state' || r.cls === 'person' ? r.cls : 'other'}`), own)}
${accountOf(view)}
${block('short', t('c.block.short'), inShort(view))}
${block('names', t('c.block.names'), itsNames(view))}
${block('tied', t('c.block.tied'), groupsOf(ctx, view))}
${block('position', t('c.block.position'), whereItIs(store, view))}
${block('pictures', t('c.block.pictures'), moreFigures(store, view))}
${block('ids', t('rec.ids'), identifiers(view))}`;
  write(ctx, view, { family: 'record', body, top: { after: h`${tieLine(view)}${homeLine(view)}` } });
}

// ---- A framed page ------------------------------------------------------------------------------------------------

/** The page of a framed record: the agreed core, then the labelled accounts. A painful one is quiet; another keeps its catchlines. */
function framedPage(ctx: Ctx, r: R): void {
  const { store } = ctx;
  const view = recordView(store, r, VIEW);
  const f = view.frame!;
  const notice = view.quiet!;
  const quiet = isQuiet(r);
  const core = numbered(f.core.text.s);
  const text = textFileOf(r.id)!;
  const front = splitFront(text, `content/en/${r.id}.md`).front;
  // The card of readings takes its numbers after those of the page, in a list of its own.
  const slug = cardOfPage(r.id);
  const notes = new Notes();
  const card = slug ? tensionView(slug, notes) : undefined;
  const cardSources = card ? sourceRows(store, notes) : [];
  const cardBlock = card ? h`<p class="card-q">${card.question}</p><dl class="facts"><div><dt>${card.agreed.title}</dt><dd>${card.agreed.text}</dd></div><div><dt>${card.open.title}</dt><dd>${card.open.text}</dd></div></dl>
<h3>${card.readings.title}</h3><div class="accounts">${card.readings.list.map((x) => h`<section class="account"><h4>${x.label}</h4><p>${x.says} <span class="meta">${x.notes.map((n) => cardSources[n - 1]?.label ?? '').filter(Boolean).join('; ')}</span></p></section>`)}</div><p class="verdict">${card.verdict}</p>` : '';
  const review = readPageReviews().entries.find((e) => e.id === r.id);
  const to = [...store.byId.values()].find((x) => x.url === notice.wayOut.href);
  const catches = quiet ? undefined : catchesOf(store, r, view);
  const withCard = !quiet && usualCard(view);
  const body = h`${block('agreed', t('c.quiet.agreed'), raw(core.html))}
<p class="order">${notice.order}</p>
<section class="block" aria-labelledby="h-accounts"><h2 id="h-accounts">${f.accounts.title}</h2><div class="accounts">${f.accounts.list.map((a) => h`<section class="account"><h3>${a.label}</h3>${a.text}</section>`)}</div><p class="verdict">${notice.verdict}</p></section>
${block('card', t('c.block.card'), cardBlock)}
${block('remembered', t('c.quiet.remembered'), f.after ?? '')}
${block('tied', t('c.quiet.tied'), groupsOf(ctx, view, { plain: quiet }))}`;
  const { image: _image, ...plainLd } = view.jsonLd as { image?: unknown };
  const read = r.src.map((s) => s.at).filter((d): d is string => Boolean(d)).sort().at(-1);
  ctx.page(r.url, frame(store, { url: r.url, title: view.fullTitle, desc: openingLine(view) || view.description, ...(withCard ? { card: view.card!, jsonLd: view.jsonLd } : { jsonLd: plainLd }) }, tablet({
    top: { kind: kindLine(store, r, view), title: view.title, names: nameLine(view), years: view.when, opening: openingLine(view), where: whereOf(store, r, view) },
    body, ...(catches ? { catches: catches.list } : {}),
    colophon: {
      ...(catches?.nextHere ? { nextHere: catches.nextHere } : {}), sources: view.sources, written: { by: front.by, on: date(front.written) }, ...(review ? { second: { by: review.second.reader, on: dayWords(review.second.date) }, checked: dayWords(review.date) } : read ? { checked: dayWords(read) } : {}),
      cite: r.url, credits: [...revisedLines(front), ...view.credits.map((c) => c.text)],
    },
    ...(quiet ? { quiet: { href: notice.wayOut.href, label: to ? t('c.grey.to', whatOf(store, to).toLowerCase(), notice.wayOut.label) : notice.wayOut.label, after: greyLineOf(r.id) } } : {}),
  })), { family: quiet ? 'quiet' : 'record' });
}

// ---- Every record ------------------------------------------------------------------------------------------------

/** Writes the page of one record, by its class. A framed record has a layout of its own. */
export function recordPage(ctx: Ctx, r: R): void {
  if (r.x?.frame && r.cls !== 'story') return framedPage(ctx, r);
  switch (r.cls) {
    case 'place': return placePage(ctx, r);
    case 'object': return objectPage(ctx, r);
    case 'holder': return holderPage(ctx, r);
    case 'source': return sourcePage(ctx, r);
    case 'area': return areaPage(ctx, r);
    case 'period': return seatPage(ctx, r);
    default: return plainPage(ctx, r);
  }
}
