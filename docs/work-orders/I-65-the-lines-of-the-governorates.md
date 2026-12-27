# I-65 · The lines of the governorates

| | |
|---|---|
| Museum | The Catchline, the museum of Iraq (`amado2k5/iraq-museum`) |
| Needs | I-09; I-51 |
| May run beside | every other order of group B; no other of this group writes `ingest/unit-lines.json`; it shares `data/` with repairs (“Files that several orders write”) |
| Model | Opus; the reader Sonnet |
| Size | 19 governorates by 22 seats: 418 entries, counted from `units` of `schema/admin.json` and `chapters` of `schema/periods.json` |
| Second reader | yes: every line against its source, and every line of Kirkuk, Nineveh, Diyala and Salah al-Din against the row “Kirkuk and the disputed lands” |

## Goal

A visitor who opens the page of a governorate sees at each of the 22 seats one sentence on what this museum holds there, with its source, or the plain sentence that it holds nothing yet.

## Read

- The engine's contract of `ingest/unit-lines.json`, and the check `places-complete` in `tools/check/launch.ts`: without these lines `check:launch` never passes.
- `docs/engineering/05-editorial-frames.md`, section 2; “The territories that the constitution calls disputed”, “A text and its citations” and “Run an import” of this folder's README.

## Inputs

- The records of `data/` after I-09; `schema/admin.json` (19 keys, each with its `record`); `schema/periods.json`.
- **The file that this order writes,** `ingest/unit-lines.json`, and `docs/work-orders/proof/I-65-reader.md`; the import changes `data/place/`. A finished line, from the slice:

   ```json
   {"v":1,"lines":{"salah-al-din":{"period/samarra":{"line":"In 836 the caliph al-Mu'tasim founded Samarra on the eastern bank of the Tigris.","src":"source/glass-walls-of-samarra-2018","at":"Introduction"}}}}
   ```


## Steps

1. Branch `wo/I-65-the-lines-of-the-governorates` from `main`. Look that each of the 19 records has `x.unit` with its key.
2. `node .engine/bin/museum.ts unit-lines` prints for each governorate and seat the records that the museum holds. Keep the list in `$MUSEUM_WORK/unit-lines.txt`.
3. **One line for each governorate and seat that has a record:** one sentence of at most 200 signs that says what stood, happened, was made or was found there then. Take the record with the lowest number of importance; of two, the one with more sources; then the first by the alphabet. `src` is the id of the source, `at` the item, the page or the article with its revision.
4. A record under a frame gives no line while another is there. If it is the only one, the line is a dated sentence of the agreed core of its page, once both readers have passed it; until then the entry is missing, and the pull request names it.
5. `node .engine/bin/museum.ts unit-lines --fill` writes `{"none":true}` where the museum holds no record. Nobody writes that entry by hand.
6. The second reader opens the source of every line: governorate, seat, line, source with its place, and last the answer. Repair.
7. Run the import, `flags:lock`, check, build. Open five governorates, one of each part: 22 seats, each with its line or the sentence “The museum holds nothing here from this seat.”

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No “best known”, no “important”, no “only”. The 19 are equals.
- The line does not say that the land was empty where the museum holds nothing.
- Halabja is a governorate of its own; its line for the last seat follows step 4.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the only record of a governorate and a seat is contested and has no frame;
- the command counts a record to a governorate that its own source does not name: that is a repair of the record.

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts unit-lines` | names no governorate and seat that has a record and no line, or only those whose single record waits for its readers, each in the pull request |
| `python3 -I docs/work-orders/proof.py lines` | “19 units by 22 seats”; 0 faults, or as many as the row above names; lines and “none” are 418 together with them |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/I-65-reader.md 1` | one row for each line, 0 open |
| `node .engine/bin/museum.ts private:check --on <today>` | passes; the new mark `ingest/reports/private-lists.json` is committed. Run it before `npm run check`, and again after `main` is merged in |
| `npm run check`, `npm run build`, `npm run check:built` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: a table of the 19 governorates by the 22 seats, with “line” or “none” in each field.
