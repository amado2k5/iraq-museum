# I-63 · The first tablet and the pages behind the header words

| | |
|---|---|
| Museum | The Catchline, the museum of Iraq (`amado2k5/iraq-museum`) |
| Needs | I-10; I-11; I-12; I-13; I-14; I-15; I-16; I-17; I-18; I-19; I-19a; I-19b; I-19c; I-19d; I-19e; I-19f; I-19g; I-19h; I-19i; I-19j; I-19k; I-19l; I-20; I-21; I-22; I-23; I-24; I-30b; I-31 |
| May run beside | I-53 to I-55, I-61, I-62; it shares `site/choices.json` and `ingest/reports/private-lists.json` with them (“Files that several orders write”) |
| Model | Opus for the words; Sonnet for the templates |
| Size | the ten landing pages of sections 2.1, 2.2, 2.5, 2.8, 2.10, 2.12, 2.18, 2.19, 2.22 and 2.26 of the information architecture |
| Second reader | no; a fresh reader comes in I-71 |

## Goal

The first tablet and each page behind a header word show the real museum: true numbers, 22 seats, five parts as equals, and a way on from everywhere.

## Read

- `docs/engineering/03-information-architecture.md`, sections 1 to 2.10, 2.12, 2.18, 2.19, 2.22, 2.26 and 3 to 6; `docs/engineering/04-design-system.md`, sections 1 to 5; `docs/engineering/02-journeys.md`, section 1.

## Inputs

- The slice's `site/pages/landings.ts`, `lists.ts`, `series.ts`, `shell.ts` and `ways.ts`; `site/strings/en.json`; `site/choices.json` with `outside` and `beside`.
- **Example:** `npm run build`, then `dist/index.html`, `dist/seat/index.html`, `dist/place/index.html`.
- Not to be touched: a text of another order. A fault in one goes to its order as a line in the pull request.
- **Files that this order writes:** the templates and strings named here; `site/choices.json`; `docs/work-orders/proof/I-63-blocks.md`.

## Steps

1. Branch `wo/I-63-landing-pages-and-home` from `main`.
2. The first tablet, section 2.1: the opening text, 80 to 140 words, written anew from the texts of the seats and parts, with its citations; the first lines of the series; the field “Find a city”.
3. **“Rule sat outside today's Iraq, at <city>.”** The templates of the slice print this sentence of sections 2.8 and 2.9 nowhere. Print it from the rows `outside` of `site/choices.json`, on `/seat/` and on the page of the seat, with the source of the row.
4. Read, Cities, Seats, Peoples, Things, Writing and Where am I?, each with its blocks in the order of its section. Each number is counted from the data and has its `data-claim`. On `/group/` a community whose page waits has its name without a link and “Its page is not written yet.”
5. A series on a painful subject stands last under “Pages about painful history”; there is none in this folder, so the heading is absent.
6. Walk from every header word to a record and back, by the catchlines alone, without the browser's Back key. No catchline leads to a quiet page, and no grey line to another quiet page.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No number is typed. No “largest”, “oldest” or “first” without a source.
- The page has one blue place.
- The picture of a landing page passed its look, and shows no person and no subject of a frame.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a landing page has a block that no record can fill, and its section does not say what then stands there;

## Done when

| Command | Result |
|---|---|
| `npm run check:built` | passes; every `data-claim` equals its count |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/I-63-blocks.md 10` | one row for each landing page: address, the blocks of its section, the blocks of the built page, and last “the same” or what is left out by which rule; 0 open |
| `grep -o 'href="/seat/[a-z-]*/"' dist/seat/index.html` piped to `sort -u` and `wc -l` | 22 |
| `grep -o "Rule sat outside today" dist/seat/index.html` piped to `wc -l` | 7: the rows of `outside` |
| `node .engine/bin/museum.ts private:check --on <today>` | passes; the new mark `ingest/reports/private-lists.json` is committed. Run it before `npm run check`, and again after `main` is merged in |
| `npm run check`, `npm run build`, `npm run check:built`, `npm run check:browser` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: pictures of the first tablet at 390 and 1440 pixels in both themes.
