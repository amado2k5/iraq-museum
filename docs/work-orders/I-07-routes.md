# I-07 · Roads, rivers and a railway

| | |
|---|---|
| Museum | The Catchline, the museum of Iraq (`amado2k5/iraq-museum`) |
| Needs | I-02; E-12 |
| May run beside | I-03 to I-06; all write `ingest/order.json` (“Files that several orders write”) |
| Model | Sonnet |
| Size | 10 routes by hand. None of the 23 segments of `itiner-e` in the harvest lies in Iraq (counted on 26 December 2026) |
| Second reader | no |

## Goal

A visitor can follow a road stop by stop: the well, the ford, the port. Each stop has a source that names it on this road.

## Read

- The engine's `contracts/routes.md`, sections 6 (a route by hand), 3.4 (stops) and 9 (settings).
- `docs/engineering/03-information-architecture.md`, section 2.14; “Records by hand” of this folder's README.

## Inputs

- Record class: `route`. The slice has no example: see the engine's `fixture/data/route/test-00.jsonl`: `"stops":[{"id":"place/test-town-alpha","s":0},{"t":"Test Milestone","geo":[5,5.2],"s":0},…]`.
- **Files that this order writes:** `ingest/routes.json`; `ingest/selected/routes.json`; two steps in `ingest/order.json`; `ingest/own-manifest.jsonl`; `site/promises.json`; `data/route/` by the import; `site/addresses.lock`.
- Not to be touched: places. A stop without a record stays a named point.

## Steps

1. Write `ingest/routes.json`: `{"v":1,"near_km":2,"gap_km":2,"min_stops":2,"to":{}}`.
2. Write the list `ingest/selected/routes.json` with these ten, complete in `id`, `kind`, `label` and `tie`; `desc` is the third column as a sentence; each has three stops or more, each stop with its source `s`, in the source's order:
   | `id` | `kind` | `label` | What it joins | Where its stops are read first | `tie` |
   |---|---|---|---|---|---|
   | `route/darb-zubayda` | `pilgrim-route` | Darb Zubayda | Kufa to Mecca; the stops on today's land | Q30314152 and the article “Darb Zubaydah”; Ibn Jubayr, `travelsofibnjuba05ibnjuoft` | “The road began at Kufa.” |
   | `route/silk-roads` | `caravan-route` | Silk Roads | the cities of this land that a source names on them | the set `caravanserais-silk-roads` of `zenodo`; the article “Silk Road” | “Caravans between Iran and the Mediterranean passed through this land.” |
   | `route/royal-road` | `road` | The Royal Road | Susa to Sardis; the stops on today's land | Q220796; Herodotus, book V, `herodotus00herouoft` | “Herodotus leads the road over the Zab rivers.” |
   | `route/khurasan-road` | `caravan-route` | The Khurasan Road | Baghdad to Khanaqin and Hulwan | Q21811971; Le Strange 1905, `landsofeasternca00lest` | “The road left Baghdad for the east.” |
   | `route/baghdad-to-mosul-by-the-tigris` | `caravan-route` | Baghdad to Mosul, along the Tigris | Baghdad, Samarra, Tikrit, Mosul | Le Strange 1905, `landsofeasternca00lest` | “The road follows the Tigris north from Baghdad.” |
   | `route/ibn-jubayr-in-iraq-1184` | `pilgrim-route` | Ibn Jubayr in Iraq, 1184 | Kufa, Hilla, Baghdad, Samarra, Tikrit, Mosul | `travelsofibnjuba05ibnjuoft`, by its pages | “He came from Mecca to Kufa and went on to Mosul.” |
   | `route/the-ten-thousand-in-401-bc` | `road` | The Ten Thousand, 401 BC | Cunaxa to the mountains | Xenophon in English, `marchtenthousan00dakygoog` | “They marched up the Tigris after the battle of Cunaxa.” |
   | `route/rich-in-kurdistan-1820` | `road` | Claudius Rich in Kurdistan, 1820 | Baghdad, Kirkuk, Sulaymaniyah, Mosul | Rich 1836, `narrativeofresi01rich` and `narrativeofresi02rich` | “He travelled from Baghdad to Sulaymaniyah and Mosul.” |
   | `route/baghdad-railway` | `railway` | The Baghdad Railway | the stations on today's land | Q639128 and its article | “The line reached Baghdad.” |
   | `route/river-steamers-basra-to-baghdad` | `sea-route` | River steamers, Basra to Baghdad | Basra, Qurna, Amara, Kut, Baghdad | Cuinet, `laturquiedasieg00cuingoog`; Ghanima 1922, `tradeofiraqinanc00ghanrich` | “The steamers ran on the Tigris between Basra and Baghdad.” |

   The two shared subjects have no key `own`: `route/darb-zubayda` has its home here, and the registry names no home for `route/silk-roads`. The page of the Silk Roads is short: name, years, one paragraph on this land.
3. A `tie` is read in the source before it goes in, with its source in `x.s.tie`; if the source says it otherwise, write what the source says. Without `tie`, an area or an edge to a place a road gets no page, and no check says so.
4. A line on the map is drawn only where a source has the line. Else the stops are points. A road whose source gives fewer than three stops waits: name it in the pull request.
5. Add the importer `routes` and the list `routes`, both of the stage `routes`, behind the last step of an earlier stage and before `library`. Import, check, build, `addresses:lock`. `site/promises.json` gets the family `"route": "/route/"`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No name and no distance comes from al-Thurayya: its data give positions only.
- No camp, checkpoint, minefield or battle line of today is a stop.
- The road of the Ten Thousand names peoples as Xenophon names them, and says so.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- two sources give the stops in another order and neither explains it.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py made routes` | 8 to 10 records of the list, each with `tie` |
| `for r in darb-zubayda silk-roads royal-road khurasan-road baghdad-to-mosul-by-the-tigris ibn-jubayr-in-iraq-1184 the-ten-thousand-in-401-bc rich-in-kurdistan-1820 baghdad-railway river-steamers-basra-to-baghdad; do if ! test -f dist/route/$r/index.html; then echo $r; fi; done`, after the build | prints only the roads that wait, each named in the pull request |
| `python3 -I docs/work-orders/proof.py road ingest/selected/routes.json` | each road has three stops or more, each stop its `s`, and the distances show no jump back that the source does not tell |
| `node .engine/tools/deploy/smoke.mjs --files-only`, after the build | every file that `site/promises.json` reads is there |
| `python3 -I docs/work-orders/proof.py shared I-07` | 2 subjects, 0 faults |
| `node .engine/bin/museum.ts private:check --on <today>` | passes; the new mark `ingest/reports/private-lists.json` is committed. Run it before `npm run check`, and again after `main` is merged in |
| `npm run check`, `npm run build`, `npm run check:built` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: a table of the roads: stops, stops with a record, sources; the roads that wait.
