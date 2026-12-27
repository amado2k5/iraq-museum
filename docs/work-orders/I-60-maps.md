# I-60 · The map and the small maps

| | |
|---|---|
| Museum | The Catchline, the museum of Iraq (`amado2k5/iraq-museum`) |
| Needs | I-02; I-51; E-09; E-15 |
| May run beside | every order of group B; it changes no record. It shares `site/pages/landings.ts` and `site/strings/en.json` with I-63 (“Files that several orders write”) |
| Model | Sonnet |
| Size | frame `[38.7, 29, 48.7, 37.5]` of `museum.json`, zooms 4 to 12. On 26 December 2026 the harvest had no extract of OpenStreetMap; 18 shapes of governorates are there |
| Second reader | yes: the land at zooms 6, 9 and 12 in both themes at four places; the page by keyboard alone, with a screen reader, with two fingers on a phone or its simulator, without scripts and without the archives |

## Goal

The page `/map/` shows the land as a clay tablet on which the two rivers carry the eye, with the cities, tells and monuments of the museum as points. It is complete without scripts.

## Read

- The engine's `contracts/maps.md`, whole: section 3.2 has the credits, word for word, 4.1 the colours, 6a the page, the index and the points, 6b the way of the archives; its `docs/work-orders/E-15-the-moving-map.md`.
- `docs/engineering/03-information-architecture.md`, sections 2.6, 2.7 and 2.22; `docs/engineering/04-design-system.md`, section 1; `docs/engineering/05-editorial-frames.md`, the row “Kirkuk and the disputed lands”.
- `/Volumes/country-build/work/design/MAPS-EIGHT.md`, sections 1 to 3; the engine's `docs/runbook.md`: the tile budget.

## Inputs

- The outline and the water that I-02 made: `schema/geo/units-1.json`, `schema/geo/water.json`. OpenStreetMap, the terrain and the land cover: count the harvest first; a layer without a line is asked for, and the map is built without it.
- **The colours:** `site/map-styles.json`. If it is not in the repository, copy `/Volumes/country-build/work/design/map-styles/iraq.json` there letter by letter; it is final and nobody changes a value.
- `docs/work-orders/proof/I-51-places.md`: the places of the note on the disputed territories.
- **Files that this order writes:** `ingest/maps.json`; `derived/tiles/tiles.json` (in git, this exact path); `schema/geo/water.json`, renewed; `site/map-styles.json`; `site/pages/landings.ts` (the template of `/map/`, which calls `mapPart`) and `site/pages/map.ts` (the functions `cut` and `listed`); `site/styles/site.css` (four custom properties); `site/strings/en.json`; `site/check-pages.json`; `site/promises.json`; `docs/work-orders/proof/I-60-looks.md`. The two archives in `/Volumes/country-build/work/maps/iraq/tiles/` are not in git.
- **Still map:** the slice draws the small maps itself (`smallMap`, `areaMap` and `pointMap` in `site/pages/map.ts`), and section 2.22 asks for “the five small maps with their lists”. They are the option `still`, each with its own text for people who do not see it: `build-locator.py` is not run, and no `site/static/map-iraq.svg` is made.

## Steps

1. Branch `wo/I-60-maps` from `main`. Count the harvest for the sources of the map.
2. Finish `ingest/maps.json` as `contracts/maps.md`, section 9, says: `frame`; `zooms` [4, 12]; `detail_tiles` 6000; `osm` the extract; `units` and `pairs` of I-02; `overlays` empty; `no_points` `["kind:cemetery","flag:human-remains"]`, and each kind of `.engine/schema/kinds.json` for a camp, a checkpoint or a base that the records have; `notes`, in this order: “This map draws no border.”, “Some of the places on it lie in the territories that the constitution calls disputed.”, “This map does not show the places of mass graves. It leaves out details that could put a damaged or unguarded site at risk.”
3. **Prove the positions first.** `python3 -I docs/work-orders/proof.py lies I-60` reads these five pairs, one for each part:
   | Part | The pair |
   |---|---|
   | The south and the marshes | Amarah Q366010 north of Basra Q48195 |
   | The middle | Samarra Q170047 north of Baghdad Q1530 |
   | The north and the Jazira | Mosul Q83317 east of Sinjar Q955690 |
   | The mountains | Duhok Q152831 north of Erbil Q132754 |
   | The west and the Euphrates road | Ramadi Q192961 east of Haditha Q944368 |
4. **Set the folders and the engine first,** in the same shell: the lines of “Work folders” with `<id>` = `i-60`, then `npm run engine`, as those two passages of this folder's README say. Then build, one command at a time, and read each output before the next: `node .engine/tools/maps/inputs.ts --work "$MUSEUM_WORK"`; `uv run .engine/tools/maps/build-geo.py`; `uv run .engine/tools/maps/build-basemap.py --work "$MUSEUM_WORK" --out /Volumes/country-build/work/maps/iraq/tiles`; `node .engine/tools/maps/tile-list.mjs --from /Volumes/country-build/work/maps/iraq/tiles --out derived/tiles/tiles.json`. Compare the tiles, the bytes and the Class A operations of `$MUSEUM_WORK/report.json` with “R2 writes are shared” of the runbook.
5. **The points** (contract, section 6a). The function `cut` in `site/pages/map.ts` gives each place and monument `{ file, group, step, rank }`: `file` `<part>-<group>`, for example `middle-place` and `middle-monument`, because a file holds one group and the kit stops at two; the parts are `south-and-marshes`, `middle`, `north-and-jazira`, `mountains`, `west-and-euphrates-road`. Where a file would pass 100,000 bytes, the key of the governorate follows: `middle-place-baghdad`. `group` is `place` or `monument`; `step` 1 for importance 1, 2 for 2, 3 for the others; `rank` **the higher comes first:** 75 to 99 for a city that was a seat, 50 to 74 for importance 1, 25 to 49 for importance 2, 0 to 24 for the others; inside a band the place with more records about it stands higher. From 75 on the kit draws the larger point, and names are cut from the bottom. The kit writes the index and the files. **A rough, doubtful or snapped position is no point:** the kit leaves it out, no open ring is drawn for it, and the place stands in the lists alone.
6. **The page.** The template of `/map/` calls `mapPart(ctx, { still, lists, groups, cut })`: `still` the five small maps, `lists` “The places as a list” by the five parts, **whole**: every place and monument of the part that has a page, also one with a rough or doubtful position or with none. `mapped()` of the slice leaves these out and stays as it is for the small maps; write a second function beside it in `site/pages/map.ts`, `listed(store, a)`, the same without the two conditions `r.geo` and `doubtful-position`, and call it for `lists`; `groups` `[{"id":"place","label":"Cities and other places"},{"id":"monument","label":"Monuments"}]`. No `address`: the only address of a view is `#<zoom>/<lat>/<lon>`, and no link of the site puts a `?` behind `/map/`. `styles` go into `head()`, `scripts` to the end of the body. The notes and the whole credit line of the layers that were drawn are always in sight.
7. **The words** in `site/strings/en.json`, from section 2.22: `map.count` “<n> places in view”, with the sign for the number that the string of the engine has; `map.none` “The museum has no place in this view. Move the map or make it smaller.”; `map.off` “The map did not load. The list below holds the same places.” The other strings of the map stay as the engine has them. **The look:** `--map-text`, `--map-face`, `--map-size` (12 px or more) and `--map-room` for `.map-part` in `site/styles/site.css`, from the values of `docs/engineering/04-design-system.md`.
8. **`site/check-pages.json`:** the family `map` is there with `/map/`; add to `scripted` the entry with `"fills": "map"` and `"page": "/map/"`, in the form of the engine's `fixture/site/check-pages.json`.
9. No border is drawn, and no line round the disputed territories, ever: decided (E30). Overlays are empty until a line with source and date is there; no overlay is ever cut from a shape of OpenStreetMap. Should an overlay ever be allowed here: `frame` has one exact form, and the tools stop at any other: `05-editorial-frames.md, section 2`, and behind it, when one row is meant, a comma and the first cell of that row, letter for letter.

9a. **The notes on printed maps,** `schema/map-notes.json` (contract, section 7b). A scan of a printed map that shows land with a disputed border, or whose date is doubtful, waits in the import until this file has a note for it. The note then stands before the credit of the map on every page. An engine without `schema/disputed-borders.json` does not know the file: stop and tell. The file is `{ "notes": [ … ] }`, and its rows are:

   - **a disputed land,** `{ "land": "<id>", "note": "…" }`: one or two sentences in the words of its row in section 2 of `docs/engineering/05-editorial-frames.md`, without a verdict and without a word that the row does not carry:

     | `land` | The row of the frames | Scans that show it |
     |---|---|---|
     | `kurdish-lands` | “Kirkuk and the disputed lands” | 5 |
     | `shatt-al-arab` | “The war with Iran, 1980 to 1988” | 2 |

   - **a doubtful date,** `{ "map": "<local_path of its line>", "note": "…" }`, for each such map that a page or a list of the museum uses: the date that is printed on the map itself, or the one in the record of its holder, and the note says which of the two. Open the map or the record; nobody guesses a year. When both are silent, the note says that. A row for a map takes the place of the notes on lands: when the map also shows a land of the table, the note says both.

   Counted on 27 December 2026: 145 scans pass the rule of the maker; 7 of them wait for a land and 29 for their date (`iraq-jog-250k` 27, `country` 1, `city` 1). A map without its note stays out, and the hand-back says how many. The import reads the file by itself.

10. **`site/promises.json`:** `"atlas": false` becomes `"atlas": { "page": "/map/", "index": "/map/index.json" }`, and in `about` the sentence “The museum has no large map with tiles …, so it has no atlas.” becomes “The page of the map has a large map with tiles; without scripts it shows the small maps that the build draws.” `search` stays: it names no `/search/map.json`. The check `map` fails when only one of `derived/tiles/tiles.json` and `atlas` is there.
11. **The archives.** Run `node .engine/tools/maps/release-tiles.mjs --from /Volumes/country-build/work/maps/iraq/tiles`. It compares the files with the list and prints the commands for the founder; it uploads nothing, and neither do you. Its output goes into the hand-back.
12. **The second reader looks** at zooms 6, 9 and 12 in both themes at the Shatt al-Arab, the mountains at Rawanduz, Baghdad, and Kirkuk: no line of a border, no name in the picture, no seam. Then `/map/` at 390, 768 and 1440 pixels in both themes, with and without scripts. Then six ways through the page: by keyboard alone; with a screen reader; with two fingers; without scripts; with `/tiles/` away (the still map stays, “The map did not load. …”); and in a view without a place. One row for each look (24, 12 and 6) in `docs/work-orders/proof/I-60-looks.md`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No map is drawn by hand, from memory or from an image. No layer without a licence that the engine opens.
- No camp, checkpoint, base or grave has a point. Points that were left out are counted by reason, as numbers, never listed.
- The blue of the rivers belongs to the land; the one blue place of the page stays the catchline.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the tiles are above the budget: lower `detail_tiles` to 4000; if that does not suffice, ask;
- `site/map-styles.json` differs from the file of the design folder.

## Done when

| Command | Result |
|---|---|
| `cmp site/map-styles.json /Volumes/country-build/work/design/map-styles/iraq.json` | prints nothing |
| `python3 -I docs/work-orders/proof.py lies I-60` | five pairs, all right |
| `node -e 'import("./.engine/tools/ingest/lib/map-notes.ts").then((m) => console.log(m.mapRules().notes.length))'` | 2 or more: the notes on printed maps are read, and no row has a fault |
| `python3 -I -c "import json;d=json.load(open('derived/tiles/tiles.json'));print(bool(d))"` | True |
| `npm run check:built` | passes; its check `map` reads the whole credit line and the points in the page |
| `node .engine/bin/museum.ts check map-styles` | passes |
| `grep -rlE 'href="/map/\?' dist` | prints nothing: no address of the map has a `?` |
| `find dist/map -name "*.json" -size +100000c` | prints nothing |
| `grep -c "This map does not show the places of mass graves" dist/map/index.html` | 1 or more |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/I-60-looks.md 42` | 0 open |
| `node .engine/tools/deploy/smoke.mjs --files-only`, after the build | every file that `site/promises.json` reads is there |
| `node .engine/bin/museum.ts private:check --on <today>` | passes; the new mark `ingest/reports/private-lists.json` is committed. Run it before `npm run check`, and again after `main` is merged in |
| `npm run check`, `npm run build`, `npm run check:built`, `npm run check:browser` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: tiles and bytes by zoom; the layers that are drawn and those that wait; for the founder, by section 6b of the contract: the two archives with name, size and hash, the output of `release-tiles.mjs`, and the three steps that are the founder's: attach the files to the release `media-packs`, start Media, start the deploy. A file on a public release is public at once, so no builder uploads.
