# I-02 · Places: the outline and the gazetteer

| | |
|---|---|
| Museum | The Catchline, the museum of Iraq (`amado2k5/iraq-museum`) |
| Needs | I-01; E-01; E-09 |
| May run beside | I-08; both write `ingest/order.json` (“Files that several orders write”) |
| Model | Sonnet |
| Size | Measured on 26 December 2026: 44,490 items in `index/wikidata/compact.jsonl.gz`; 7,950 names in the gazetteer that E-01 joins, 814 of them with a position of their own. `contracts/places.md` expects 1,706 records, within 15% |
| Second reader | no |

## Goal

The museum has the towns, villages, rivers, mountains and ancient sites of Iraq, each with its position, its governorate, its part and its names in its own scripts. A visitor who types the name of a home town finds it.

## Read

- The engine's `contracts/places.md`, whole: rules, settings (section 8), report (section 9).
- The engine's `contracts/maps.md`, sections 2.4 and 9, and `docs/work-orders/E-09-maps.md` for `tools/maps/build-geo.py`.
- `docs/engineering/03-information-architecture.md`, sections 2.5, 2.6, 2.7 and 4; `docs/engineering/01-concept.md`, sections 5 and 6.
- “Read the state first”, “Run an import”, “Nobody can read who was left out” and “The territories that the constitution calls disputed” of this folder's README.
- `/Volumes/LaCie/iraq-museum-raw/sources-raw/decisions.md`: the ground work's decisions.

## Inputs

- Manifest sources: `wikidata` (83 `entities`, 7 `entities-extra`, 2 `labels`), `iraq-admin-divisions` 488 (`cc-by`), `hdx` 39, `pleiades` 4, `al-thurayya` 1, `geoboundaries` 3.
- The outline: `places/admin-divisions/geoBoundaries-IRQ-ADM1-all.zip` (18 governorates, CC0).
- The check lists `index/must-not-miss/places-top-1000.json`, 1,000 rows, and `buildings-and-sites-top-800.json`, 784 rows.
- Record class made: `place`. Example: `place/samarra` in `data/place/selected-samarra-00.jsonl`, with `names` in ar, ckb and ku, `geo`, `rel`, `ext`, `x.unit` and `src`.
- **Files that this order writes:** `ingest/maps.json` (its first form; I-60 finishes it), `schema/geo/units-1.json`, `schema/geo/water.json`, `ingest/places.json`, `schema/wikidata-types.json`, `record` in the units of `schema/admin.json`, `ingest/order.json`, `site/strings/en.json` for the names of three kinds, `docs/work-orders/proof/I-02-places.md`.
- Not to be touched: `ingest/selected/samarra.json`; the ids `place/samarra` and `place/baghdad`, which the importer must join and not make twice.

## Steps

1. Branch `wo/I-02-places` from `main`. Read the state of the harvest.
2. **The outline comes first, because this importer and that of I-03 read it.** Write `ingest/maps.json` with `frame` `[38.7, 29, 48.7, 37.5]`, `units` the zip above, `pairs` one row for each of its 18 shapes (`{ "shape": "<name in the file>", "place": "place/<record>" }`; the records come in this order, so fill them after step 6), and `notes` as I-60 names them. Then `uv run .engine/tools/maps/build-geo.py`. It writes `schema/geo/units-1.json` and `schema/geo/water.json`. The licence of the shapes stands at the head of the file.
3. Write `ingest/places.json`:

   ```json
   {"v":1,"floor":"A","max_records":20000,"expect":{"records":1706,"within":0.15},"nature_wikipedias":5,"pleiades_only":true,"join_km":{"pleiades":25,"thurayya":10,"same_name":3},"units":"iraq-admin-divisions","name_languages":{"en":["Latn"],"ku":["Latn"],"ar":["Arab"],"ckb":["Arab"],"he":["Hebr"],"hbo":["Hebr"],"syc":["Syrc"],"arc":["Syrc","Hebr"],"mid":["Mand"],"akk":["Latn","Xsux"],"sux":["Latn","Xsux"],"pal":["Latn","Phli"]},"hold_types":[],"contested":[],"keep":[],"leave_out":[]}
   ```

   A language that the harvest does not hold gives nothing and stops nothing. `museum.json` must list each; add the missing ones there with their script. Counted in the harvest: labels in ar 28,395, ckb 9,288, he 4,139, ku 3,449, arc 297. Persian (7,031), Turkish (7,620) and Zazaki (499) are not kept: the concept, section 6, does not name them as languages of the names; Turkmen has no code in the harvest.
4. Write the museum's rows of `schema/wikidata-types.json`, in the shape of the engine's file: `["Q841753","governorate of Iraq","place","governorate"]` (20 items), `["Q4117798","district of Iraq","place","district"]` (194), `["Q12249052","subdistrict of Iraq","place","subdistrict"]` (478). The three kinds come with E-01.
5. Add the step `{ "name": "places", "run": "places", "stage": "places" }` to `ingest/order.json`, after `base` and before `samarra`. Plan, read the plan, then import.
6. **The land of a place** is the chain of P131 up to the nearest unit whose `item` stands in `schema/admin.json` or whose Q number stands in `units` of `schema/areas.json`. One place says its own land by a row in `rels` of `schema/record-fixes.json` with `alone` true and the words of its source. For 297 of 425 measured places it leads to one; for three it leads to two. Where it leads to none, the place has no part, stands in the report, and gets a row in `keep` or in `schema/record-fixes.json` only with a source. The position is never used instead. Kuwait Governorate Q6448838 is no unit of Iraq: put it into `leave_out` with that reason.
7. Write `"record":"place/<id>"` into each of the 19 rows of `units` in `schema/admin.json` when the records exist, each id copied from the first plan and never guessed; the importer then puts `x.unit` on them, and `check:launch` and I-65 read it. The kind of the row and of the record must be the same, and two rows never name one record. Import again.
8. **No name joins two places.** “Salah al-Din” is a governorate and also a subdistrict; “Al-Hillah” and “Hillah” are one. A join needs a number, or the name with the position and the unit. The village Q132799333 is labelled “Talabani Gawra”.
9. Check the first 100 rows of `places-top-1000.json` by hand, one row each in `docs/work-orders/proof/I-02-places.md`: Q number, part, position, name in Arabic and in Kurdish, and last the record or the reason. Of the 1,000, 95 have another class or no type: the report names them; put each into `keep` with its reason, or leave it out with its reason. Repair by a row, never in `data/`.
10. The slugs once: a governorate that has the name of its city ends in `-governorate`; the city has the plain slug (`place/basra`, `place/basra-governorate`). Two villages of one name follow section 4 of the information architecture.
11. Run the import a second time, then the checks, the build and `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No name is written from memory, in any script. The files `hotosm-…` of `hdx` are not used for names.
- A single position may be taken from the list of OCHA as a fact, one by one (34 places have no other); no table of it is copied, because its licence has no version.
- The place of a mass grave is no record. A site that stands unguarded gets no point finer than its district when its source says so.
- A place in the territories that the constitution calls disputed has the names that its people use, side by side. No sentence says to whom it belongs.
- Tell Leilan Q588192, Tell Bi'a Q657272 and the other sites of today's Syria on the check lists belong to the museum of Syria: `leave_out`.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the plan is more than 15% away from 1,706;
- a place has two governorates by two sources and both state a unit.

## Done when

| Command | Result |
|---|---|
| `python3 -I -c "import json;print(len(json.load(open('schema/geo/units-1.json'))['features']))"` | 18 (or the key that the file of E-09 uses for its shapes) |
| `grep -c '"record"' schema/admin.json` | 19 |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/I-02-places.md 100` | 100 rows or more, 0 open |
| `cat data/place/*.jsonl` piped to `grep -vc '"in_area"'`, and to `wc -l` | each place of the first count is listed in `ingest/reports/places.md` with its reason |
| `node .engine/bin/museum.ts ingest --on <today>` a second time, then `git status --short` | no new change |
| `node .engine/bin/museum.ts private:check --on <today>` | passes; the new mark `ingest/reports/private-lists.json` is committed. Run it before `npm run check`, and again after `main` is merged in |
| `npm run check`, `npm run build`, `npm run check:built` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: records by kind and by part; how many places have a name in ar, ckb, ku, he, arc and syc; the places without a part.
