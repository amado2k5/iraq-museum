# I-71 · Ready to open

| | |
|---|---|
| Museum | The Catchline, the museum of Iraq (`amado2k5/iraq-museum`) |
| Needs | I-70 |
| May run beside | nothing |
| Model | Sonnet; the reader Opus |
| Size | 8 journeys, the workflows of the runbook, one list of launch checks |
| Second reader | yes: a fresh reader who has seen nothing of this folder walks the eight journeys of section 2 of `docs/engineering/02-journeys.md` and the one of section 4 |

## Goal

The founder gets one message with everything that is needed to open the museum: what is ready, what to start in which order, with which fields, and what to look at afterwards.

## Read

- The engine's `docs/runbook.md`, from “Before anything” to “Roll back”; `docs/engineering/06-registry.md` of the engine; `docs/engineering/02-journeys.md`, sections 2 and 4.

## Inputs

- `museum.json` with its floors; `docs/work-orders/pictures-to-delete.md`; `docs/work-orders/QUESTIONS.md`; `.github/workflows/`.
- The clean-up script of islam.museum, `scripts/r2-cleanup.mjs` in `amado2k5/islam-museum`: read on GitHub, never edited.
- **Files that this order writes:** `museum.json`; `docs/work-orders/launch.md`; `docs/work-orders/proof/I-71-journeys.md`; `ingest/unit-lines.json` and, by the import, `data/place/`; `ingest/reports/private-lists.json`.

## Steps

1. Branch `wo/I-71-ready-to-open` from `main`.
2. `node .engine/bin/museum.ts unit-lines`: where a governorate has a record of a seat now and its entry still says `{"none":true}`, write the line as I-65 says, run the import and `flags:lock`.
3. `node .engine/bin/museum.ts check:launch --list` once: it writes `derived/coverage.json`.
4. **Raise the floors** of `museum.json` to 80% to 90% of what is there: `min_nodes` (the proposal of I-62, compared with a new `graph:plan`), `min_pages`, `chapter_pages` (by the thinnest seat of `derived/coverage.json`), `chapter_words` 400, `chapter_citations` 6, `stories` 12, `guides` 40, `start_people` 35, `typed_queries` 12. `cornerstone_accounts` 1 and `major_accounts` 0.5 stay. No floor becomes lower than it is.
5. **`max_writes` is a ceiling:** above it a deploy stops. `museum.json` has none today. Set it to the number of files of the build, `find dist -type f -not -path 'dist/_meta/*' | wc -l`, rounded up to the next thousand. Pictures and tiles have their own runs. Compare the sum with “R2 writes are shared” of the runbook.
6. `node .engine/bin/museum.ts check:launch`. Repair each finding, or name the order that owes it and stop:
   | Check | Asks for | Written by |
   |---|---|---|
   | `coverage` | words, citations and pages of each seat; accounts of importance 1 and 2 | I-10 to I-19l, and every order of `docs/work-orders/accounts.md` |
   | `places-complete` | the 19 governorates: page, name in a script of the land, position, a line for each seat | I-02, I-20 to I-24, I-65 |
   | `ready` | series, guides, people, typed queries, `derived/media/packs.json`, nodes, the card of the first page | I-40 to I-40b; I-61; I-06; I-62; I-63 |
   | `second-reader` | both readers' lines of each framed page and card | I-13, I-19a, I-30a, I-30b, I-50a to I-55 |
   | `verified`, `own-voice` | no open note of a writer, no word of judgment | the order of the text |
   | `registry` | the 42 shared subjects | I-04, I-07, I-31 |
   | the lock of the flags; the protected folder | `schema/flags.lock.json`; the entry `iraq` in the clean-up script | I-09; the lead |
7. The fresh reader walks the journeys on the built site, one by one, as the person that each describes: where it was lost, what it did not understand, what it missed. Repair, and let the failed ones be walked again.
8. `gh api repos/amado2k5/islam-museum/contents/scripts/r2-cleanup.mjs -H 'Accept: application/vnd.github.raw' | grep -n iraq`: if the folder is not on the protected list, write the line for the founder; do not edit.
9. Write `docs/work-orders/launch.md`: “To the founder”, at most 300 words; the steps of the runbook in their order; the table of “The fields of each workflow” with every field that is known, and “the founder reads it from the plan-only run” where the runbook asks for one; the pictures to delete; the archives of the map; the estimate of writes; the secrets **by name only**; the open rows of `docs/work-orders/QUESTIONS.md` with what the site does until each is answered. Copy the first part into the pull request. Start nothing.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No workflow, no deploy, no upload and no dry run is started.
- No secret is asked for, read, printed or written down.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- `check:launch` fails for a reason that no order owns;
- a floor that is there today cannot be met: nobody lowers it;
- the sum of all writes does not fit into what is left of the month's free million, less the fifth that the runbook keeps.

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check:launch` | passes |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/I-71-journeys.md 9` | nine journeys: who, the way, where the reader was lost, and last what was repaired; 0 open |
| `grep -c 'the founder reads it from the plan-only run' docs/work-orders/launch.md` | 3 or more |
| `grep max_writes museum.json` | the number of files, rounded up to the next thousand |
| `node .engine/bin/museum.ts private:check --on <today>` | passes; the new mark `ingest/reports/private-lists.json` is committed. Run it before `npm run check`, and again after `main` is merged in |
| `npm run check`, `npm run build`, `npm run check:built`, `npm run check:browser` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: the message for the founder.
