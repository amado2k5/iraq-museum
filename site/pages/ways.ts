// Where a page stands and where it leads: the series that name a record, its city and its seat, and the three
// kinds of catchline. The build decides all of it; a page shows the result.
import { readIndex } from '#engine/tools/media/lib/pack-index.ts';
import { existsSync, readFileSync } from 'node:fs';
import { join as path } from 'node:path';
import { config } from '#engine/tools/lib/config.mjs';
import { ROOT } from '#engine/tools/lib/paths.ts';
import { chapterYears, type RecordView } from '#engine/site/kit/views.ts';
import { hasPage } from '#engine/site/lib/floor.ts';
import { frameOf } from '#engine/site/lib/frames.ts';
import { h, type Raw } from '#engine/site/lib/html.ts';
import { dayWords } from '#engine/site/lib/dates.ts';
import { capital, kindLabel } from '#engine/site/lib/labels.ts';
import type { R, Store } from '#engine/site/lib/store.ts';
import type { Written } from '#engine/site/lib/prose.ts';
import type { Story } from '#engine/site/lib/story.ts';
import { t } from '#engine/site/lib/strings.ts';
import { type Catch, firstSentence, revisedLines } from './shell.ts';

/** The choices that a person made by hand: a page set beside another, the grey line of a quiet page, the card of readings of a page. */
type Choices = {
  beside: { from: string; to: string; clause: string }[]; grey: Record<string, string>; cards: Record<string, string>;
  /** Who wrote the museum's own pages (the landing pages, the pages about the museum), and when. */
  own: { by: string; written: string; pages?: Record<string, { by: string; written: string }>; revised?: Record<string, NonNullable<Written['revised']>> };
  /** Cities of this land that the museum should tell and may not have yet: the slug and the name. The page for volunteers names those without a record. */
  wanted: [string, string][];
  /** The examples of the page "From one to another": two records each. */
  paths: [string, string][];
};
const CHOICES = JSON.parse(readFileSync(path(ROOT, 'site', 'choices.json'), 'utf8')) as Choices;
export const greyLineOf = (id: string): string => CHOICES.grey[id] ?? '';
/**
 * The kinds of frame whose pages are quiet (docs/engineering/03-information-architecture.md, section 2.17): painful events, A, and
 * the acts of armed groups, C. A record under a frame of another kind keeps the usual look of the museum around its labelled accounts.
 */
const QUIET_KINDS: ReadonlySet<string> = new Set(['A', 'C']);
export const isQuiet = (r: R): boolean => Boolean(r.x?.frame) && QUIET_KINDS.has(frameOf(r.id)?.kind ?? 'A');
/**
 * The preview card of a record, when the pack index of the museum (derived/media) holds it: a page names no picture
 * that the museum does not publish. Without it the page takes the card of the museum.
 */
const PACKED = new Set(readIndex().lines.map((l: { k: string }) => l.k));
export const packedCard = (card: string | undefined): string | undefined => (card && PACKED.has(card.replace(/^\/media\//, '')) ? card : undefined);

export const cardOfPage = (id: string): string | undefined => CHOICES.cards[id];

/** The edges that tie a record to its city. */
const AT = ['located_in', 'found_at', 'occurred_at', 'made_in'];

/** What the build works out once, in `derive`. */
type Ways = {
  /** For each record, the tablets that name it: the story and the number of the tablet. */
  named: Map<string, { story: Story; n: number }[]>;
  /** For each source, the records with a page that were written from it. */
  written: Map<string, R[]>;
  /** For each place, the records tied to it, in the order of time; a record without a date is not in it. */
  dated: Map<string, R[]>;
};
let ways: Ways = { named: new Map(), written: new Map(), dated: new Map() };

const push = <K, V>(m: Map<K, V[]>, k: K, v: V): void => { const l = m.get(k); if (l) l.push(v); else m.set(k, [v]); };

export const seriesUrl = (slug: string): string => `/series/${slug}/`;
export const tabletUrl = (slug: string, n: number): string => `/series/${slug}/${n}/`;

/** The place that a record is tied to as its city. */
export function cityOf(store: Store, r: R): R | undefined {
  if (r.cls === 'place') return undefined;
  for (const p of AT) {
    const to = r.rel?.find((e) => e[0] === p)?.[1];
    const rec = to ? store.byId.get(to) : undefined;
    if (rec?.cls === 'place') return rec;
    // A thing found at a monument belongs to the city of the monument.
    if (rec && rec.cls !== 'place') { const up = cityOf(store, rec); if (up) return up; }
  }
  return undefined;
}

/** The city of a seat: the place whose slug begins the slug of the seat ("samarra", "baghdad-second"). */
export function cityOfSeat(store: Store, seat: { id: string }): R | undefined {
  const slug = seat.id.slice(seat.id.indexOf('/') + 1);
  return (store.byClass.get('place') ?? []).filter((p) => slug === p.slug || slug.startsWith(`${p.slug}-`)).sort((a, b) => b.slug.length - a.slug.length)[0];
}

export function deriveWays(store: Store): void {
  ways = { named: new Map(), written: new Map(), dated: new Map() };
  for (const story of store.stories.values()) {
    if (!store.byId.has(`story/${story.slug}`)) continue;
    story.parts.forEach((p, i) => {
      for (const id of new Set([p.place, p.period, ...p.see].filter((x): x is string => Boolean(x)))) push(ways.named, id, { story, n: i + 1 });
    });
  }
  for (const [cls, list] of store.byClass) {
    if (cls === 'media' || cls === 'source') continue;
    for (const r of list) {
      if (!hasPage(store, r)) continue;
      for (const id of new Set(r.src.map((s) => s.id))) push(ways.written, id, r);
      const city = cityOf(store, r);
      if (city && r.ty !== undefined) push(ways.dated, city.id, r);
    }
  }
  for (const list of ways.dated.values()) list.sort((a, b) => a.ty! - b.ty! || (a.sort < b.sort ? -1 : 1));
  for (const list of ways.written.values()) list.sort((a, b) => (a.imp ?? 3) - (b.imp ?? 3) || (a.sort < b.sort ? -1 : 1));
}

export const namedIn = (id: string): { story: Story; n: number }[] => ways.named.get(id) ?? [];
export const writtenFrom = (id: string): R[] => ways.written.get(id) ?? [];
export const datedAt = (id: string): R[] => ways.dated.get(id) ?? [];

/** The kind of a page in words, for a kind line and for a catchline. */
export function whatOf(store: Store, r: R): string {
  if (r.cls === 'period') return t('c.kind.seat');
  if (r.cls === 'story') return t('c.kind.series');
  if (r.cls === 'area') return t('c.kind.area');
  return capital(kindLabel(store, r));
}

/** The opening line of the page of a record: the first sentence that a visitor reads there. */
export function openingOf(store: Store, r: R): string {
  if (r.cls === 'story') return store.stories.get(r.slug)?.line ?? '';
  // The import gives a holder its city and country as its description: that is no sentence.
  if (r.cls === 'holder') { const city = r.facts?.find((f) => f.k === 'city')?.v; return typeof city === 'string' && city ? t('c.holder.opening', r.label, city) : ''; }
  return r.desc ? firstSentence(r.desc) : '';
}

/** A catchline that leads to the page of a record. */
export function catchTo(store: Store, kind: Catch['kind'], r: R, clause?: string): Catch {
  return { kind, href: r.url, what: whatOf(store, r), name: r.label, line: openingOf(store, r), ...(clause ? { clause } : {}), ...(isQuiet(r) ? { quiet: true } : {}) };
}

/** The first tablet of the museum, as the way on that every page has at the least. */
export const homeCatch = (clause: string = t('c.clause.home')): Catch => ({ kind: 'beside', href: '/', what: t('c.kind.home'), name: config().title, line: t('c.home.opening'), clause });

/** The source of a date of a record, by its name. */
const dateSource = (store: Store, r: R): string => {
  const s = r.src[r.start?.s ?? 0] ?? r.src[0];
  return (s ? store.byId.get(s.id)?.label : undefined) ?? '';
};

/** "Next here": the next dated record at the same city, and the sources of the two dates. */
export function nextHere(store: Store, r: R): { to: R; sources: string } | undefined {
  const city = cityOf(store, r);
  if (!city || r.ty === undefined) return undefined;
  const list = datedAt(city.id);
  // What came next: a record of a later date. Two records of one date have no order in time.
  const to = list.find((x) => x.ty! > r.ty! && !isQuiet(x));
  if (!to) return undefined;
  return { to, sources: [...new Set([dateSource(store, r), dateSource(store, to)].filter(Boolean))].join('; ') };
}

/** "The museum sets beside it": the choice made by hand, or the first rule that gives a page. */
export function beside(store: Store, r: R, view?: Pick<RecordView, 'way'>): Catch {
  const chosen = CHOICES.beside.find((c) => c.from === r.id);
  const to = chosen ? store.byId.get(chosen.to) : undefined;
  if (chosen && to && hasPage(store, to)) return catchTo(store, 'beside', to, chosen.clause);
  const city = cityOf(store, r);
  if (city && hasPage(store, city)) return catchTo(store, 'beside', city, t('c.clause.city'));
  const next = view?.way?.next;
  if (next && hasPage(store, next) && !isQuiet(next)) return catchTo(store, 'beside', next, t('c.clause.list', store.schema.classes[r.cls]?.plural ?? r.cls));
  return homeCatch();
}

/** The catchlines of the page of a record, and what its colophon says of them. */
export function catchesOf(store: Store, r: R, view?: Pick<RecordView, 'way'>): { list: Catch[]; nextHere?: string } {
  const here = nextHere(store, r);
  const list: Catch[] = [];
  if (here) list.push(catchTo(store, 'here', here.to));
  const third = beside(store, r, view);
  if (!list.some((c) => c.href === third.href)) list.push(third);
  return { list, ...(here ? { nextHere: here.sources } : {}) };
}

/** A link to the page of a record, or its name alone when it has no page. A page about painful history says so before its name. */
export function link(store: Store, r: R, words: Raw | string = r.label): Raw {
  if (!hasPage(store, r)) return h`${words}`;
  return isQuiet(r) ? h`<span class="quiet-mark">${t('c.quiet.mark')}:</span> <a href="${r.url}">${words}</a>` : h`<a href="${r.url}">${words}</a>`;
}

/** The lines of the block "Where am I?" for the page of a record. */
export function whereOf(store: Store, r: R, view?: Pick<RecordView, 'chapter' | 'area' | 'within'>): Raw[] {
  const lines: Raw[] = [];
  // A series that names the page on several tablets stands once, at the first of them.
  const once = new Set<string>();
  for (const { story, n } of namedIn(r.id).filter((x) => !once.has(x.story.slug) && once.add(x.story.slug))) lines.push(h`${t('c.where.series')} <a href="${tabletUrl(story.slug, n)}">${story.title}</a>: ${t('c.where.tablet', n, story.parts.length)}`);
  const city = cityOf(store, r);
  if (city) lines.push(h`${t('c.where.city')} ${link(store, city)}.`);
  const chapter = view?.chapter;
  if (chapter) {
    const seat = store.byId.get(chapter.id);
    const i = store.chapters.findIndex((c) => c.id === chapter.id);
    lines.push(h`${t('c.where.seats')} ${seat ? link(store, seat, chapter.label) : chapter.label}, ${t('c.where.seat', i + 1, store.chapters.length)}`);
  }
  if (view?.area) {
    const a = store.byId.get(view.area.id);
    lines.push(h`${t('c.where.area')} ${a ? link(store, a, view.area.label) : view.area.label}.`);
  }
  for (const u of view?.within ?? []) lines.push(h`${capital(kindLabel(store, u))}: ${link(store, u)}.`);
  return lines;
}

/** The parts of a kind line for a record: its kind, its city, its seat. */
export function kindLine(store: Store, r: R, view: Pick<RecordView, 'kind' | 'chapter'>): (Raw | string)[] {
  const city = cityOf(store, r);
  const seat = view.chapter ? store.byId.get(view.chapter.id) : undefined;
  return [view.kind, ...(city ? [link(store, city)] : []), ...(seat && view.chapter ? [link(store, seat, t('c.kindline.seat', view.chapter.label))] : [])];
}

/** The years of a seat as the list of seats shows them. */
export const seatYears = (c: Parameters<typeof chapterYears>[0]): string => chapterYears(c);

/** The text file of a record, when it has one. */
export function textFileOf(id: string): string | undefined {
  const file = path(ROOT, 'content', 'en', `${id}.md`);
  return existsSync(file) ? readFileSync(file, 'utf8') : undefined;
}

/** The writer and the day of the museum's own pages, for their colophon. */
export const ownWritten = (page = ''): { by: string; on: string } => { const own = CHOICES.own.pages?.[page] ?? CHOICES.own; return { by: own.by, on: dayWords(own.written) }; };
/** One line for each model that changed one of these pages later. */
export const ownRevised = (page: string): string[] => revisedLines({ revised: CHOICES.own.revised?.[page] ?? [] });
export const WANTED_CITIES = CHOICES.wanted;

export type Step = { a: R; b: R; pred: string };
/** The shortest way between two records along the edges of the museum, for the examples of "From one to another". The edge to a holder and to a story is not walked. */
function wayBetween(store: Store, from: R, to: R): Step[] | undefined {
  const SKIP = new Set(['held_by', 'features', 'in_area', 'in_period']);
  const came = new Map<string, { prev: string; step: Step } | null>([[from.id, null]]);
  let edge = [from];
  for (let depth = 0; depth < 6 && edge.length && !came.has(to.id); depth++) {
    const next: R[] = [];
    for (const r of edge) {
      const steps: [R | undefined, Step | undefined][] = [
        ...(r.rel ?? []).filter((e) => !SKIP.has(e[0])).map((e): [R | undefined, Step | undefined] => { const b = store.byId.get(e[1]); return [b, b ? { a: r, b, pred: e[0] } : undefined]; }),
        ...r.inb.filter((e) => !SKIP.has(e[0])).map((e): [R | undefined, Step | undefined] => { const a = store.byId.get(e[1]); return [a, a ? { a, b: r, pred: e[0] } : undefined]; }),
      ];
      for (const [other, step] of steps) {
        if (!other || !step || came.has(other.id) || other.cls === 'media' || other.cls === 'source' || isQuiet(other) || !hasPage(store, other)) continue;
        came.set(other.id, { prev: r.id, step });
        next.push(other);
      }
    }
    edge = next;
  }
  if (!came.has(to.id)) return undefined;
  const out: Step[] = [];
  for (let at = to.id; came.get(at); at = came.get(at)!.prev) out.unshift(came.get(at)!.step);
  return out;
}
export function pathExamples(store: Store): { from: R; to: R; steps: Step[] }[] {
  return CHOICES.paths.flatMap(([a, b]) => {
    const from = store.byId.get(a);
    const to = store.byId.get(b);
    const steps = from && to ? wayBetween(store, from, to) : undefined;
    return from && to && steps?.length ? [{ from, to, steps }] : [];
  });
}
