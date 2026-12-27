# I-08 · The library: books, articles, inscriptions

| | |
|---|---|
| Museum | The Catchline, the museum of Iraq (`amado2k5/iraq-museum`) |
| Needs | I-01; E-10; E-11 |
| May run beside | I-02 to I-07; all write `ingest/order.json` (“Files that several orders write”) |
| Model | Sonnet |
| Size | Measured on 26 December 2026: `archive-org` 536 items; `aco` 400 volumes (308 printed in 1931 or later); `pmc` 125 paths of 42 articles, `plos` 14, `iraqi-journals` 15, `zenodo` 154 paths; `gutenberg` 26 lines of 13 books; `wikisource` 106; `syriac-corpus` 632 works; `ebl` 7,262 works; `oracc` 196 projects; `sefaria` 202 files; `openarabicpe` 10,710 lines; `frus` 42 volumes |
| Second reader | no |

## Goal

Every book, article, document and inscription that a page cites has its own page: title, author, year, licence, and what rests on it. A visitor can go to the printed page.

## Read

- The engine's `contracts/library.md` (settings in section 8, official texts in section 3.9) and `contracts/inscriptions.md` (section 8).
- `docs/engineering/03-information-architecture.md`, section 2.16.
- `/Volumes/LaCie/iraq-museum-raw/sources-raw/iraq-books-curation-notes.md` and `iraq-books-report.md` beside it: what each book gives, and its licence as it was read.
- “A book of the harvest” and “Papers of the United Nations” of this folder's README.

## Inputs

- The manifest sources of “Size”; also `constitutionnet` 8, `un-treaties` 5, `govuk` 16, `uk-parliament` 3, `govinfo` 9.
- Record classes: `source`, `work`, `object` (inscriptions). Example of a source: `source/herzfeld-1930` in `data/source/schema-00.jsonl`. The slice has no `work`: see `fixture/data/work/test-00.jsonl` of the engine.
- **Files that this order writes:** `ingest/library.json`, `ingest/article-titles.jsonl`, `ingest/inscriptions.json`, two steps of `ingest/order.json`, `docs/work-orders/books-by-order.md`.
- Not to be touched: the rows of `schema/sources.json`.

## Steps

1. Read the state. Count the lines of `archive-org`.
2. Write `ingest/library.json`: `{"v":1,"off":[],"datasets":[],"works":{}}`; into `datasets` go the `source_id` prefixes of the items of `zenodo` that are articles. The two Gutenberg books 41213 and 45229 are read and cited only.
3. Write `ingest/article-titles.jsonl` with one row for each of the 15 files of `iraqi-journals` and each article of `plos` (7): title, authors, journal, year, address, licence, each read on the first page of the file itself. The titles are in Arabic and in English there: both stand.
4. **The official texts of Iraq stay held.** The law of the author, No. 3 of 1971, is on Wikisource in the harvest (`texts/wikisource/ar/قانون_حق_المؤلف_لسنة_1971_العراق_مع_تعديلات_سلطة_الائتلاف_المؤقتة/`). Its article 6, number 3, protects collections of official documents for their order and choice; read on 26 December 2026, no article of it says that the text of a law is free. So `schema/official-law.json` is not written, the class `official` stays held, and the constitutions of 1925 to 2004 and the law on antiquities are cited with at most 40 words each. Read article 6 once and write its sentence in the pull request. Whoever finds an article that frees them writes a row in `docs/work-orders/QUESTIONS.md`.
5. Write `ingest/inscriptions.json`: `{"v":1,"off":[],"sites":{},"holders":{},"keep":[]}`. `edh` gives at most 4 inscriptions for this land. `oracc` gives editions; 9 of its projects have no `catalogue.json` and are counted. No source of inscriptions of the Islamic centuries is in the harvest.
6. Add the steps `library` and `inscriptions` after the routes. Plan, import.
7. Write `docs/work-orders/books-by-order.md`: a part `## I-…` for each order from I-10 to I-55, I-10 first, with the sources of the harvest that serve it, by `source/…` id: first those that the order names, then what the curation notes give for its subject. The content orders read this list first.
8. Import again, check, build, `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- A source whose title or address the hard block catches has no record and is not cited.
- An Arabic, Persian, Kurdish or Turkish book printed in 1931 or later is a citation only, with at most 40 words. `openarabicpe` gives a record and a citation.
- A transcription by a third party (CDLI, ETCSL, vHMML) is a citation by link only. “CC BY-IGO” without a version is a link only.
- The text of the Qur'an is never typed.
- Read and cite only, no plate and no page copied: every item with the class `read-only`.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a book has no title page in the harvest and another edition would fit;
- two editions of one text give different words for a passage that a page wants.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py made library` | the numbers by `prov.by`, each the same as the plan of the run |
| `grep -c '^## I-' docs/work-orders/books-by-order.md` | 46: one part for each order from I-10 to I-55; a part without a source names what is missing |
| `python3 -I -c "import json;[json.loads(l) for l in open('ingest/article-titles.jsonl')];print('read')"` | read |
| `node .engine/bin/museum.ts private:check --on <today>` | passes; the new mark `ingest/reports/private-lists.json` is committed. Run it before `npm run check`, and again after `main` is merged in |
| `npm run check`, `npm run build`, `npm run check:built` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: sources by licence class; the sentence of article 6.
