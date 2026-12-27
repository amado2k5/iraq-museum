# I-61 · Search and guides

| | |
|---|---|
| Museum | The Catchline, the museum of Iraq (`amado2k5/iraq-museum`) |
| Needs | I-09; I-31 |
| May run beside | every other order of group B; no other touches `schema/search.json` and `schema/search-guides.json`; it shares `ingest/reports/private-lists.json` |
| Model | Sonnet |
| Size | 40 guides, 12 typed queries, 40 known people, and a list of 200 questions. The slice has 1 guide |
| Second reader | no |

## Goal

Whoever types a name finds it: “Baghdad”, “بغداد”, “بەغدا”, “Nineveh”, “Ninua”, “Aššur”, “Ashur”. A question that the museum cannot answer gets an honest sentence.

## Read

- `docs/engineering/03-information-architecture.md`, sections 2.18 and 2.21: the exact words of each state; `docs/engineering/02-journeys.md`, sections 2.6 and 2.8.

## Inputs

- `schema/search.json`; `schema/search-guides.json`: `guides` `[{"words":[…],"title":"…","to":[ids]}]`, `first` `[{"words":[…],"to":[ids]}]`, `start` `{"people":{"person/…":<year>}}`, `typed` `[["<query>","<address>"]]`.
- The records and names of group A.
- **Example** of a row of the 200: `| بابل | Arabic | a city | place/babylon | place/babylon | came-first |`.
- **Files that this order writes:** the two schema files; `docs/work-orders/search-200.md`; `docs/work-orders/proof/I-61-search.mjs`.

## Steps

1. Branch `wo/I-61-search` from `main`.
2. Write `docs/work-orders/search-200.md`: the words, script and language, the kind, the id that must come first (“none” where the museum has nothing), the id that came first, and last the verdict: `came-first`, `rightly-none`, or the reason of the miss. At least 60 in Arabic, 25 in Sorani, 10 in Syriac letters, 40 with and without the signs š ṣ ṭ ḫ ĝ ₂ ʿ, 25 old spellings (Bagdad, Bassorah, Mossul, Nimroud, Koyunjik, Warka), 20 villages and small towns, 10 that must find nothing.
3. The spellings of section 2.21 go into `schema/search.json`, one fold at a time: run the 200 questions after each, and drop a fold that breaks an answer.
4. Write 40 guides: the words that people type, a plain title, two to four pages. Every seat, every part and every head word has one.
5. `first`: for each name that several records share (Babylon, Ur, Karbala, Assur, Salah al-Din, Hatra), the page that comes first, with the reason in the pull request.
6. `start.people`: 40 known people from at least twelve seats, women among them, none under a frame, none who may be living. `typed`: 12 questions of the list with their addresses.
7. Write `docs/work-orders/proof/I-61-search.mjs`: it asks the names index of `dist/` with `answer` and `lookup` of the engine's `site/scripts/search-keys.js` (pattern: `tools/check/search.ts`) and writes the last two columns. Run it on the built site, repair, run it again.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- A word that a frame leaves to its users leads to the page of the subject, and is never the title or the first line of an answer.
- No guide and no row says that something was left out.
- The list is invented, and says so: no question of a real visitor.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a private person who may be living is found by a name;

## Done when

| Command | Result |
|---|---|
| `node docs/work-orders/proof/I-61-search.mjs`, then `python3 -I docs/work-orders/proof.py table docs/work-orders/search-200.md 200` | 200 rows, 0 open |
| `grep -c -e came-first -e rightly-none docs/work-orders/search-200.md` | 190 or more; the 10 that must find nothing are all right |
| `python3 -I -c "import json;d=json.load(open('schema/search-guides.json'));print(len(d['guides']),len(d['start']['people']),len(d['typed']))"` | 40, 40 and 12, or more |
| `node .engine/bin/museum.ts private:check --on <today>` | passes; the new mark `ingest/reports/private-lists.json` is committed. Run it before `npm run check`, and again after `main` is merged in |
| `npm run check`, `npm run build`, `npm run check:built`, `npm run check:browser` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: the result by script and kind of question.
