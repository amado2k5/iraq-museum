# I-09 · Flags, gaps, and the sharing out of the accounts

| | |
|---|---|
| Museum | The Catchline, the museum of Iraq (`amado2k5/iraq-museum`) |
| Needs | I-03; I-04; I-05; I-06; I-07; I-08 |
| May run beside | I-09a, which changes no record; nothing else, because it reads every record |
| Model | Sonnet; the second reader Opus |
| Size | every record of `data/`, counted with `wc -l data/*/*.jsonl`; estimated 45,000 to 60,000, most of them things in lists. The slice has 48 records |
| Second reader | yes: every record that is flagged never shown, human remains, modern dead or contested, and a sample of 200 that were not flagged |

## Goal

Every record carries the flags that protect it, before anybody writes about it. The museum knows what it lacks, and each later order knows exactly which records are its own to tell.

## Read

- The engine's `docs/engineering/03-data-and-ingest.md`, sections 6 and 7; `docs/engineering/08-editorial-method.md`, sections 6, 7 and 11.
- `docs/engineering/05-editorial-frames.md`, sections 2, 3 and 6.
- “The look at a picture”, “How the accounts are shared out” and “Nobody can read who was left out” of this folder's README.

## Inputs

- `data/`, `ingest/reports/`, `schema/flags.lock.json`, the rows `contested`, `schema/living.json`, the check lists of `index/must-not-miss/`.
- **Files that this order writes:** `docs/work-orders/accounts.md`, `docs/work-orders/missing.md`, `docs/work-orders/proof/I-09-reader.md`, `museum.json` (two floors).
- Example of a record that carries a frame: `event/the-finds-of-samarra` in `data/event/selected-samarra-00.jsonl`, with its frame in `schema/perspectives.json`.

## Steps

1. Run the whole import once more with every step, and `node .engine/bin/museum.ts flags:lock`; commit `schema/flags.lock.json`.
2. List every flag with its number, and every flagged record by class, in `$MUSEUM_WORK`. The second reader reads each against its sources.
3. For each row of the frames, section 2, find the records that it covers, and look that each has `contested` or its frame: persons, events, places, monuments, groups. What is missing goes into `contested` of `ingest/places.json` or `ingest/wikidata.json`, or as `"flags":["contested"]` into the list of a record by hand; then the import runs again.
4. Read 200 records that have no flag, chosen as every n-th over all classes, and look for a prophet, a Companion, remains, the modern dead, a tie to a blocked organisation, and a living private person.
5. Every picture that waits gets its look, and the import and the packing run again.
6. `floors.cornerstone_accounts` of `museum.json` becomes 1 and `floors.major_accounts` 0.5: every record of importance 1 and half of those of importance 2 get an account. No builder lowers them.
7. Write `docs/work-orders/accounts.md` as “How the accounts are shared out” says: one row for each record, one order for each row. A record of two seats goes to the seat of its beginning, a record of two parts to the first in the fixed order. A record without a seat and without a part goes to the order that the table of that passage names for its class.
8. Write `docs/work-orders/missing.md`: for each class, how many records have no date, place, picture, licence or second source; for each seat and each part, how many records there are; which **states, places, monuments and works** of the check lists have no record. Of persons and events it gives one number and nothing else. Send it to `ground-work` as one request, without what I-01 has asked for already.
9. Second reader, repair in the settings, import again, check, build.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- A protective flag is never removed by whoever gains from its removal. A second, independent reader decides, with a line in the review file.
- No table, report or question shows who was left out or why.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a record carries a flag that no rule explains;
- a seat or a part has fewer than 20 record pages: name the class that is missing and the source that could fill it. No builder lowers a floor.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/I-09-reader.md 200` | one row for each flagged record and for 200 others, by id; 0 open |
| `python3 -I docs/work-orders/proof.py accounts all` | no record twice, no order that this folder lacks, the number for each order |
| `node .engine/bin/museum.ts ingest --on <today>` a second time, then `git status --short` | no new change |
| `node .engine/bin/museum.ts private:check --on <today>` | passes; the new mark `ingest/reports/private-lists.json` is committed. Run it before `npm run check`, and again after `main` is merged in |
| `npm run check`, `npm run build`, `npm run check:built` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: the table of flags; the table of records by seat and part; the table of accounts by order: it is the size of each order of group B.
