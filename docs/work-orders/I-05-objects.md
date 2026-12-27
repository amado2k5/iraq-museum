# I-05 · Objects from the open collections

| | |
|---|---|
| Museum | The Catchline, the museum of Iraq (`amado2k5/iraq-museum`) |
| Needs | I-04; E-13 |
| May run beside | I-08; both write `ingest/order.json` (“Files that several orders write”) |
| Model | Sonnet |
| Size | Measured on 26 December 2026: `met` 2,834 records and 2,831 pictures, `penn-museum` 42,242 rows (28,805 pass the five tests of the contract: 21,499 of Nippur, 7,273 of Ur), `smithsonian` 5,563 rows, `berlin-muenzkabinett` 206 coins (23 under the cap), `rijksmuseum` 327, `walters` 274, `cleveland` 227, `princeton` 124, `mia` 59, `wellcome` 24, `nga` 22 rows, `aic` 7 |
| Second reader | yes: 100 objects chosen as every n-th, each against its holder's page; every sentence about where an object came from |

## Goal

The things of this land that stand in open collections have their page, filed under the place that they come from. Each says who keeps the thing and how it left, in the holder's words.

## Read

- The engine's `contracts/objects.md`, whole: sections 4 (where an object comes from), 5 (ids), 8 (what is left out), 11 (settings).
- `docs/engineering/03-information-architecture.md`, sections 2.10 and 2.11; `docs/engineering/05-editorial-frames.md`, the last row of section 2.
- `/Volumes/LaCie/iraq-museum-raw/sources-raw/iraq-open-museums-report.md`.

## Inputs

- The manifest sources of “Size”: `cc0`, but `berlin-muenzkabinett` (`cc-by-sa`, pictures `pdm`), `penn-museum` (`cc-by`) and `princeton` (`pd`).
- Record classes: `object`, `media`, `holder`. Examples: `object/millefiori-glass-tile-fragments` in `data/object/selected-samarra-00.jsonl`; its picture in `data/media/selected-samarra-00.jsonl`.
- **Files that this order writes:** `ingest/objects.json`; one step `objects` in `ingest/order.json`; `ingest/selected/samarra.json`, the story, `site/choices.json` and `site/check-pages.json` for three renamed objects; `schema/former.json`; `docs/work-orders/proof/I-05-reader.md`.
- Not to be touched: the records of I-04.

## Steps

1. Read the state and count the lines by source.
2. Write `ingest/objects.json`: `v` 1; `holders` ["met","cleveland","rijksmuseum","berlin-muenzkabinett","princeton","walters","aic","mia","nga","smithsonian","penn-museum","wellcome"]; `coins_per_mint_and_period` 12; `units` ["nmah","chndm","saam","fsg"]. `penn-museum` is on, as the contract says for this museum; `nmnhanthro` stays off: 3,612 of its 4,123 rows are bones, flakes and soil of Shanidar.
3. `home`: ["iraq","irak","baghdad","bagdad","basra","samarra","nippur","babylon*","nimrud","nineveh","ctesiphon","uruk","girsu","sippar","drehem","assyria*","sumerian"]. `elsewhere`: ["egypt*","iran*","persia*","syria*","turkey","anatolia*","greece","italy","france","germany","england","netherlands","india","china"]. `cultures`: ["sumerian","akkadian","old babylonian","kassite","neo-assyrian","neo-babylonian"]. `not_the_country`: ["babylonian talmud, vilna","mosul, turkey"].
4. **The country itself has a row too:** `{ "word": "iraq", "name": "Iraq", "id": "Q796", "line": "wikidata/entities/part-00000.jsonl.gz" }` (read there on 27 December 2026). Without it a thing of which the holder says only “Iraq” has no edge to a place. The Penn Museum is on, and 1,157 of its rows say “Iraq” alone: with this row they pass step 3 of section 11, so count them in the plan.
   `places`, this row, those of the table, and no others; `name` is the label in the file, `id` its item, read there on 26 December 2026; `line` is `wikidata/entities/part-` and the number of the table and `.jsonl.gz`. A word that has several forms makes one row for each form:
   | `word` | `name` | `id` | file |
   |---|---|---|---|
   | ur | Ur | Q5699 | 00000 |
   | uruk, erech, warka | Uruk | Q168518 | 00000 |
   | nineveh | Nineveh | Q5680 | 00000 |
   | babylon | Babylon | Q5684 | 00000 |
   | kish | Kish | Q132272 | 00000 |
   | assur, ashur | Assur | Q200200 | 00000 |
   | ctesiphon | Ctesiphon | Q192541 | 00000 |
   | larsa | Larsa | Q244746 | 00000 |
   | khorsabad | Dur-Sharrukin | Q253208 | 00000 |
   | kufa | Kufa | Q186234 | 00000 |
   | mosul | Mosul | Q83317 | 00000 |
   | baghdad, bagdad | Baghdad | Q1530 | 00000 |
   | samarra | Samarra | Q170047 | 00000 |
   | nippur | Nippur | Q188395 | 00000 |
   | nimrud | Nimrud | Q237614 | 00000 |
   | basra | Basra | Q48195 | 00000 |
   | lagash | Lagash | Q207330 | 00000 |
   | eshnunna | Eshnunna | Q375685 | 00001 |
   | adab, bismaya | Adab | Q346445 | 00001 |
   | hatra | Hatra | Q466614 | 00001 |
   | shuruppak, fara | Shuruppak | Q392725 | 00001 |
   | isin | Isin | Q501259 | 00001 |
   | girsu, telloh | Girsu | Q853946 | 00002 |
   | sippar | Sippar | Q619707 | 00002 |
   | borsippa | Borsippa | Q625134 | 00002 |
   | umma | Umma | Q740952 | 00002 |
   | nuzi | Nuzi | Q584605 | 00002 |
   | jarmo | Jarmo | Q1000577 | 00002 |
   | khafajah | Khafajah | Q1305112 | 00003 |
   | seleucia | Seleucia | Q1136681 | 00003 |
   | wasit | Wasit | Q1462261 | 00003 |
   | ubaid | Tell al-'Ubaid | Q1317854 | 00003 |
   | dilbat | Dilbat | Q1193666 | 00003 |
   | balawat | Balawat | Q1659846 | 00003 |
   | drehem | Puzrish-Dagan | Q3411130 | 00005 |

   A further word that the plan lists more than five times is added in the same way, with its item.
5. “Assyrian”, “Babylonian” or “Mesopotamian” alone is an age or a people, and no place: the object gets no `found_at`, and its page says “Where it was found is not known.” Hold what the ground work held for its licence words: 4 lines of Princeton, 20 of the Rijksmuseum, 11 of Minneapolis.
6. **One thing, one record.** The importer makes `object/met-447647`, `object/met-447657` and `object/met-447635` of the three objects of the slice, `object/millefiori-glass-tile-fragments`, `object/polychrome-luster-tile-fragment` and `object/shaped-glass-inlay-pieces`. Take the three out of `ingest/selected/samarra.json`; put the new ids into `:: see` of `content/en/story/a-wall-in-pieces.md`, into `site/choices.json` and `site/check-pages.json`. After the import look that `former` of `schema/former.json` leads the three old addresses to their new ids. The import writes these rows by holder and accession number; write by hand only one that is missing. If the pictures get new ids in the first plan, do the same for them.
7. **One step for all holders**, after `wikidata` in `ingest/order.json`: `{"name": "objects", "run": "objects", "stage": "objects"}`. It runs them in the order of `holders`; a step for each holder does not exist. Then follow the eleven steps of the engine's `contracts/objects.md`, section 12.1, in their order: plan, compare with the counts, import, the looks at the pictures, and the import again until it ends with exit 0. If the pinned engine has no section 12.1, its version is too old: stop and ask. The 21,499 rows of Nippur and 7,273 of Ur stand in lists and get no account: `max_records` of the contract holds, and a row without a title is not imported.
8. Read the list “things from graves” and the flags. The finds of the royal tombs at Ur: things without a picture of remains; human remains have no record from a holder's table at all (contract, section 8).
9. Read the ten objects with the longest provenance. The museum repeats the holder's words: “excavated”, “division of finds”, “purchased”, “gift of”, with the day on which they were read. It never calls a thing a gift or a rescue of its own accord. A holder's site is opened as “A holder's site” of the README says.
10. Second reader, repair, then the end of “Run an import”. The pictures wait for I-06.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No picture is copied from the Rijksmuseum, the Smithsonian or the Penn Museum. The British Museum, the Louvre and the Victoria and Albert Museum are links only.
- The American Numismatic Society is withdrawn (1,728 lines) and never imported.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a holder's record calls a thing human remains and shows it;
- a holder states that a thing was asked back or returned: note it for I-55.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py made objects` | records by `prov.by` and by holder, each beside the count of the plan; every one has `held_by` |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/I-05-reader.md 100` | 100 rows, 0 open: object, sentence on its provenance, the holder's words, and last the answer |
| `grep -rl -e millefiori-glass-tile-fragments -e polychrome-luster-tile-fragment -e shaped-glass-inlay-pieces schema content data site ingest/selected` | `schema/former.json` and nothing else |
| `node .engine/bin/museum.ts private:check --on <today>` | passes; the new mark `ingest/reports/private-lists.json` is committed. Run it before `npm run check`, and again after `main` is merged in |
| `npm run check`, `npm run build`, `npm run check:built` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: a table by holder: lines, records, `home`, `both`, `elsewhere`, `neither`, with a place, without a place.
