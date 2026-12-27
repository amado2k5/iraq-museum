// The search, on two pages: "Find a name" and the field of "Where am I?". It looks a name up in the small files that
// the build wrote, and then the words in the texts. Three answers are possible, and each has its words on the page:
// results, nothing found, and files that did not come.
import { answer, askedIn, idKeys, idUrl, scopeOf, scriptOf, searchAddress, statusOf, within } from './search-keys.js';
import { passageUrl, snippet, textLookup } from './search-text.js';

const root = document.documentElement;
const here = document.querySelector('form[data-search]');
const form = here ?? document.querySelector('form[data-find-here]');
const field = form.querySelector('input');
const list = document.querySelector('.results[data-fills]');
const line = document.querySelector('.status[data-fills]');
const S = JSON.parse(list.dataset.strings);
const cache = new Map();
let scope = here ? scopeOf(askedIn(location.hash)) : '';
let turn = 0;
let names;
let texts;

const fill = (words, ...values) => words.replace(/\{(\d)\}/g, (_, i) => String(values[Number(i)]));
function make(tag, attrs, ...inside) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs ?? {})) if (v) node.setAttribute(k, v);
  node.append(...inside);
  return node;
}
const file = (url) => {
  if (!cache.has(url)) cache.set(url, fetch(url).then((r) => (r.ok ? r.json() : null), () => null));
  return cache.get(url);
};

async function lookUp(q) {
  names ??= await file('/search/index.json');
  if (!names) { cache.clear(); return { q, hits: [], loose: [], failed: true }; }
  const found = await answer(q, names, file, await file('/search/guides.json'));
  const numbered = [];
  for (const key of idKeys(q)) for (const [url, label, hint] of (await file(idUrl(key)))?.[key] ?? []) numbered.push({ url, label, name: label, hint });
  const seen = new Set(numbered.map((x) => x.url));
  return within({ q, ...found, ...(numbered.length ? { short: false } : {}), hits: [...numbered, ...found.hits.filter((x) => !seen.has(x.url))], loose: found.loose ?? [] }, scope);
}
async function lookInTexts(q) {
  texts ??= await file('/search/text/index.json');
  if (!texts?.n) return [];
  const got = await textLookup(q, texts, file);
  const out = [];
  for (const n of got.hits.slice(0, 6)) {
    const passage = (await file(passageUrl(n, texts.per)))?.p[n % texts.per];
    if (passage) out.push({ passage, terms: got.terms });
  }
  return out;
}

function entry(hit) {
  const row = make('div', { class: 'row' }, make('span', { class: 'row-name' }, make('a', { href: hit.url }, hit.label)));
  if (hit.name !== hit.label && !hit.label.startsWith(hit.name)) { const { lang, dir } = scriptOf(hit.name); row.append(' ', make(dir ? 'bdi' : 'span', { lang, dir }, hit.name)); }
  if (hit.hint) row.append(' ', make('span', { class: 'meta' }, hit.hint));
  return make('li', null, row);
}
const ruled = (hits) => make('ul', { class: 'ruled' }, ...hits.slice(0, 50).map(entry));

function show(found, inTexts) {
  const q = found.q.trim();
  list.replaceChildren();
  const said = q ? statusOf({ ...found, texts: inTexts && { hits: inTexts }, done: inTexts !== null }, S, scope) : '';
  if (line.textContent !== said) line.textContent = said;
  if (!q) return;
  if (found.failed) { list.append(make('p', null, list.dataset.away ?? S.failed)); return; }
  if (found.short) { list.append(make('p', null, S.short)); return; }
  if (found.guide) list.append(make('h2', null, found.guide[0]), make('ul', { class: 'ruled' }, ...found.guide[1].map(([url, label]) => make('li', null, make('div', { class: 'row' }, make('a', { href: url }, label))))));
  if (found.hits.length) {
    list.append(make('h2', null, fill(found.hits.length === 1 ? S.one : S.many, found.hits.length, found.as ?? q)));
    if (found.as) list.append(make('p', null, found.unit ? fill(S.inUnit, q, found.as, found.unit) : fill(S.untitled, q, found.as)));
    if (scope) list.append(make('p', null, S.scope, ' ', make('a', { href: searchAddress(q) }, fill(S.scopeAll, q))));
    list.append(ruled(found.hits));
    if (found.more) list.append(make('p', null, S.moreLetters));
  }
  if (found.loose.length) list.append(make('h2', null, found.hits.length ? S.similar : fill(S.similarOnly, q)), make('p', null, S.similarHelp), ruled(found.loose));
  if (inTexts?.length) {
    list.append(make('h2', null, S.texts), make('p', null, S.textsHelp), make('ul', { class: 'ruled' }, ...inTexts.map(({ passage: [url, title, kind, heading, text], terms }) =>
      make('li', null, make('div', { class: 'row' }, make('span', { class: 'row-name' }, make('a', { href: url }, heading ? `${title}: ${heading}` : title)), ' ', make('span', { class: 'meta' }, kind),
        make('span', { class: 'row-line' }, ...snippet(text, terms).map(([piece, hit]) => (hit ? make('mark', null, piece) : piece))))))));
  }
  if (inTexts !== null && !found.hits.length && !found.loose.length && !inTexts.length && !found.guide) {
    list.append(make('h2', null, fill(scope ? S.scopeNone : S.none, q)), make('p', null, S.noneHelp));
    if (scope) list.append(make('p', null, make('a', { href: searchAddress(q) }, fill(S.scopeAll, q))));
  }
}

async function ask(q) {
  const mine = ++turn;
  root.removeAttribute('data-answered');
  if (q.trim()) root.setAttribute('data-asked', ''); else root.removeAttribute('data-asked');
  const found = q.trim() ? await lookUp(q) : { q, hits: [], loose: [] };
  // An answer to an older question is dropped.
  if (mine !== turn) return;
  show(found, null);
  const inTexts = q.trim() && !scope && !found.short && !found.failed ? await lookInTexts(q).catch(() => []) : [];
  if (mine !== turn) return;
  show(found, inTexts);
  root.toggleAttribute('data-empty', !found.hits.length && !found.loose.length && !inTexts.length);
  root.setAttribute('data-answered', '');
}

let wait;
field.addEventListener('input', () => { clearTimeout(wait); wait = setTimeout(() => ask(field.value), 200); });
form.addEventListener('submit', (event) => {
  event.preventDefault();
  clearTimeout(wait);
  // On the search page the address can be kept and sent on: the words stand behind the "#".
  if (here && field.value.trim()) history.replaceState(null, '', searchAddress(field.value, scope));
  ask(field.value);
});
function fromAddress() {
  const params = askedIn(location.hash);
  const q = params.get('q');
  // Another "#" leads to a place on the page.
  if (q === null) return;
  if (here) scope = scopeOf(params);
  clearTimeout(wait);
  field.value = q;
  ask(q);
}
addEventListener('hashchange', fromAddress);
fromAddress();
