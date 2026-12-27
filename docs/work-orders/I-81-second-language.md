# I-81 · A second language on ten pages

| | |
|---|---|
| Museum | The Catchline, the museum of Iraq (`amado2k5/iraq-museum`) |
| Needs | I-63; question 1 of the README |
| May run beside | I-72 and I-80 |
| Model | Opus; the reader Opus, and a person who speaks the language if the founder names one |
| Size | 10 pages and the strings of `site/strings/en.json` |
| Second reader | yes: a reader of that language, with the English page beside it |

## Goal

Ten pages can be read in a second language from end to end: words, direction, typeface, numbers and search. The founder sees what the whole would cost before anybody translates more.

## Read

- `docs/engineering/04-design-system.md`, section 2; the engine's `docs/engineering/02-architecture.md`, the part on languages.

## Inputs

- `site/strings/en.json`; ten finished texts: the first tablet; `/place/baghdad/`; `/seat/samarra/`; `/seat/baghdad/`; `/object/met-447647/`; `/person/enheduanna/` or the id that I-04 gave; `/script/cuneiform/`; `/area/south-and-marshes/`; `/map/`; `/about/method/`. No framed page is among the ten.
- **Files that this order writes:** `site/strings/<language>.json`, `content/<language>/`, `museum.json`, `docs/work-orders/proof/I-81-search.md`, `docs/work-orders/proof/I-81-reader.md`.

## Steps

1. Wait for the answer to question 1. Until then this order does not begin.
2. Branch `wo/I-81-second-language` from `main`. Translate the strings. The sentence on armed groups and the note on the disputed territories keep their meaning word by word, with a literal back-translation in the pull request.
3. Translate the ten texts from the English, sentence by sentence, with the same citations. Names come from the records; a name that a record lacks stays in Latin letters.
4. Direction, typeface and line height by the design. The whole layout turns; the catchline stands at the foot on the other side.
5. 20 questions in the language find the ten pages.
6. The reader reads every page beside the English: what is wrong, stiff or missing. Repair, and read again.
7. Look at the ten pages at the six screens of I-70 in both themes. Write what a full translation would take.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No bulk translation. Not one page more than ten.
- A translation does not soften or sharpen a sentence. The words that a frame leaves to others have their counterpart in the new language: list them.
- The page says that it was translated by an AI model, and read by whom.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a word of the museum's own voice has no neutral word in that language;

## Done when

| Command | Result |
|---|---|
| `find dist/<language> -name index.html` piped to `wc -l` | 10 |
| `python3 -I -c "import json;a,b=[json.load(open(f'site/strings/{x}.json')) for x in ('en','<language>')];print(sorted(set(a)-set(b)))"` | `[]` |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/I-81-search.md 20` | 0 open |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/I-81-reader.md 10` | 0 open |
| `node .engine/bin/museum.ts private:check --on <today>` | passes; the new mark `ingest/reports/private-lists.json` is committed. Run it before `npm run check`, and again after `main` is merged in |
| `npm run check`, `npm run build`, `npm run check:built`, `npm run check:browser` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: the estimate for the whole museum.
