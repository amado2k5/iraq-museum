# I-80 · The import when the harvest is final

| | |
|---|---|
| Museum | The Catchline, the museum of Iraq (`amado2k5/iraq-museum`) |
| Needs | I-09; I-65 |
| May run beside | I-70 to I-72 wait for it when it starts first; else nothing |
| Model | Sonnet; Opus for the looks and the reader |
| Size | the difference between the count of that day and those in the pull requests of I-02 to I-08. On 27 December 2026 at 00:55 UTC the state was GROWING, with 29,232 paths. It starts when `HARVEST-STATUS.md` gives Iraq as FINAL |
| Second reader | yes: the report of removed records, and every new picture that waits or lost a flag |

## Goal

The museum holds what the ground work has gathered in the end, and nothing that a source has withdrawn.

## Read

- “Read the state first”, “Run an import”, “The look at a picture” and “Nobody can read who was left out” of this folder's README.
- The orders I-02 to I-09: this order runs them again and changes none of their rules.

## Inputs

- `/Volumes/LaCie/country-museums/HARVEST-STATUS.md`; every manifest; `ingest/ledger/`; the settings files of I-02 to I-08.
- **Sources that had no line on 26 December 2026:** Wikimedia Commons (224 sets queued), OpenStreetMap, Europeana, and what the README's list for ground work names.
- **Files that this order writes:** `ingest/`, `data/`, `schema/flags.lock.json`, `schema/former.json`, `ingest/unit-lines.json`, `docs/work-orders/accounts.md`, `missing.md` and `pictures-to-delete.md` beside it, `docs/work-orders/proof/I-80-reader.md`.

## Steps

1. Branch `wo/I-80-final-import` from `main`. `node .engine/bin/museum.ts private:check --on <today>`. An import without the lists stops.
2. Count the harvest, and put the table beside that of this folder's README: new sources, new paths, withdrawn paths.
3. For each source that is new, look into the order that names it (I-05 holders, I-06 sets, I-08 books, I-60 the map) and switch it on in its settings file as that order says. A source without a row gets it by “A new source” of the README.
4. Plan the whole import. Read the list of records that would be removed. A record with an account, a stop of a series or a frame is not removed in silence: find why its source went, then repair, or take the text out with it.
5. Import. Looks as in I-06, flags and gaps as in I-09, `flags:lock`. Renew the three lists.
6. The accounts that are new in `docs/work-orders/accounts.md`: up to 30 are written here; more get follow-up orders by the session that leads this folder.
7. The pages that wait, and those that say “The museum has found no published text of …”: look whether the source is there now. If it is, the page's order is opened again, with two fresh readers.
8. `node .engine/bin/museum.ts unit-lines`: write the new lines as I-65 says, take out those whose last record went, then `unit-lines --fill`.
9. Second reader, checks, build, `addresses:lock`. An address that was public and is gone gets its row in `schema/former.json`: `node .engine/tools/ingest/former.ts` writes those whose heir it finds.
10. If every order of group B is merged, run `node .engine/bin/museum.ts check:launch`. Else run it with `--list`, copy its points into the pull request, and show that none comes from this import.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The report gives one number for all private lists.
- A picture that must go is named for the founder by file, and deleted by the founder.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- more than 2% of the records would be removed;
- a withdrawn source is the only one under a framed page.

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts ingest --on <today>` a second time, then `git status --short` | no new change |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/I-80-reader.md` | one row for each removed record that had a page and each new picture that waited; 0 open |
| `python3 -I docs/work-orders/proof.py base`, `pictures`, `accounts all`, `contested` and `lines` | 0 faults each |
| `node .engine/bin/museum.ts private:check --on <today>` | passes; the new mark `ingest/reports/private-lists.json` is committed. Run it before `npm run check`, and again after `main` is merged in |
| `npm run check`, `npm run build`, `npm run check:built` | all pass |
| `node .engine/bin/museum.ts check:launch`, or `check:launch --list` as step 10 says | passes, or the list stands in the pull request |

## Hand back

“Hand back, in every order” of this folder's README. Also: the two tables of counts; records added, changed and removed by class.
