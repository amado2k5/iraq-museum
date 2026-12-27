// "From one to another": asks the connections service of the museum how two records are tied, and writes each step
// in words. The two names are looked up in the names index of the build. Three answers are possible, and each has
// its words on the page: a way, no way, and a service that is away.
import { answer } from './search-keys.js';

const root = document.documentElement;
const form = document.querySelector('form[data-way]');
const [from, to] = form.querySelectorAll('input');
const box = document.getElementById('way');
const S = JSON.parse(box.dataset.strings);
let names;
let turn = 0;

const fill = (words, ...values) => words.replace(/\{(\d)\}/g, (_, i) => String(values[Number(i)]));
function make(tag, attrs, ...inside) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs ?? {})) if (v) node.setAttribute(k, v);
  node.append(...inside);
  return node;
}
const file = (url) => fetch(url).then((r) => (r.ok ? r.json() : null), () => null);
/** The id of a record from the address of its page: the museum's own word for a class stands for the class. */
const classes = Object.fromEntries(Object.entries(S.own).map(([cls, word]) => [word, cls]));
const idOf = (url) => { const [, word, slug] = /^\/([a-z-]+)\/([^/]+)\/$/.exec(url) ?? []; return word ? `${classes[word] ?? word}/${slug}` : ''; };
const urlOf = (id) => { const [cls, slug] = id.split('/'); return `/${S.own[cls] ?? cls}/${slug}/`; };
const idShaped = (text) => /^[a-z]+\/[a-z0-9-]+$/.test(text);
/** The words of an id, where no file gives the name of its record. */
const wordsOf = (id) => id.slice(id.indexOf('/') + 1).replaceAll('-', ' ');

/** The name of a record, from the names index of the build. */
async function nameOf(id) {
  names ??= await file('/search/index.json');
  const found = names ? await answer(wordsOf(id), names, file, null).catch(() => undefined) : undefined;
  return found?.hits.find((x) => idOf(x.url ?? '') === id)?.label ?? wordsOf(id);
}

/** The record that a visitor means: an id as it is, else the first record of that name. */
async function recordOf(text) {
  const words = text.trim();
  if (idShaped(words)) return words;
  names ??= await file('/search/index.json');
  if (!names) throw new Error('away');
  const found = await answer(words, names, file, null);
  return idOf(found.hits[0]?.url ?? '');
}

function say(words) { box.replaceChildren(make('p', null, words)); }
function show(body) {
  const way = body.paths?.[0];
  if (!body.found || !way) { say(S.none); return true; }
  const name = (node) => (node.label ?? wordsOf(node.id));
  const steps = way.steps.map((s, i) => {
    const a = way.nodes.find((n) => n.id === s.a) ?? way.nodes[i];
    const b = way.nodes.find((n) => n.id === s.b) ?? way.nodes[i + 1];
    return make('li', null, make('a', { href: urlOf(a.id) }, name(a)), `: ${S.out[s.predicate] ?? s.predicate} `, make('a', { href: urlOf(b.id) }, name(b)), '.');
  });
  box.replaceChildren(make('p', null, fill(steps.length === 1 ? S.one : S.answer, name(body.from ?? way.nodes[0]), name(body.to ?? way.nodes.at(-1)), steps.length)), make('ol', { class: 'steps' }, ...steps));
  return false;
}

async function ask(a, b) {
  const mine = ++turn;
  root.removeAttribute('data-answered');
  root.setAttribute('data-asked', '');
  let empty = true;
  try {
    const [one, two] = [await recordOf(a), await recordOf(b)];
    if (!one || !two) say(S.unknown);
    else if (one === two) say(S.same);
    else {
      const res = await fetch(`/api/graph/path?${new URLSearchParams({ from: one, to: two })}`);
      if (mine !== turn) return;
      if (res.status === 404) say(S.none);
      else if (!res.ok) say(S.away);
      else empty = show(await res.json());
    }
  } catch { say(S.away); }
  if (mine !== turn) return;
  root.toggleAttribute('data-empty', empty);
  root.setAttribute('data-answered', '');
}

/** What a field asks: the id behind a name that `write` put there, as long as nobody changed it, else its words. */
const meant = (input) => (input.dataset.name === input.value ? input.dataset.id : input.value);
form.hidden = false;
form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (from.value.trim() && to.value.trim()) ask(meant(from), meant(to));
});
/** Writes what the address asks into a field: an id as the name of its record, other words as they are. */
async function write(input, text, mine) {
  if (!idShaped(text)) { input.value = text; return; }
  const name = await nameOf(text);
  if (mine !== turn) return;
  Object.assign(input.dataset, { name, id: text });
  input.value = name;
}
function fromAddress() {
  const params = new URLSearchParams(location.hash.replace(/^#/, ''));
  const [a, b] = [params.get('from'), params.get('to')];
  if (!a || !b) return;
  ask(a, b);
  write(from, a, turn);
  write(to, b, turn);
}
// The examples of the page: a button asks the service for the same way and writes it into the address.
for (const b of document.querySelectorAll('button[data-ask]')) {
  b.hidden = false;
  b.addEventListener('click', () => { location.hash = `from=${b.dataset.from}&to=${b.dataset.to}`; root.scrollIntoView({ block: 'nearest' }); });
}
addEventListener('hashchange', fromAddress);
fromAddress();
