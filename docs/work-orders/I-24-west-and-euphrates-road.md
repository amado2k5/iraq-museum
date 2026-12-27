# I-24 · The part of the country: The west and the Euphrates road

| | |
|---|---|
| Museum | The Catchline, the museum of Iraq (`amado2k5/iraq-museum`) |
| Needs | I-09 |
| May run beside | every other order of group B; it shares `ingest/places.json`, `schema/record-fixes.json` and `ingest/order.json` with the other parts when it repairs a record, and `site/addresses.lock` with all (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 20 to 35 accounts of places and monuments. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | no |

## Goal

The page at `/area/west-and-euphrates-road/` tells of the road along the Euphrates and the desert beside it: Hit and its bitumen, Anah, Anbar, the wells of the caravans.

## Read

- “A part of the country”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README.
- `docs/engineering/03-information-architecture.md`, sections 1.1, 2.5, 2.6, 2.7 and 4.1.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.
- “The territories that the constitution calls disputed” of this folder's README.

## Inputs

- The record `area/west-and-euphrates-road` of `schema/areas.json`; the places and monuments whose part it is.
- **Measured on 26 December 2026** over `index/wikidata/compact.jsonl.gz` and the check lists: 1,635 items with a position; 48 of the 1,000 best-known places and 12 sites of the check lists.
- **Sources, in the order in which they are opened.** Books in the harvest, at `$MUSEUM_RAW/books-public-domain/archive-org/<id>/`: F. Sarre and E. Herzfeld, Archäologische Reise im Euphrat- und Tigris-Gebiet, vol. 1 (1911), `archaologischere01sarr`; G. Le Strange, The lands of the eastern caliphate (1905), `landsofeasternca00lest`; W. F. Ainsworth, A personal narrative of the Euphrates expedition, vol. 1 (1888), `APersonalNarrativeOfTheEuphratesExpeditionVol1`; J.-B. Tavernier, The six voyages (1678), `sixvoyagesJohnB00Tave`; P. Teixeira, Travels, tr. W. F. Sinclair (1902), `travelsofpedrote09teix`. Articles of the English Wikipedia, each with its revision: “Al Anbar Governorate”, “Hīt”, “Anah”, “Pumbedita”, “Anbar (town)”.
- **Example:** `content/en/place/samarra.md` with its `.cites.json`, `data/place/selected-samarra-00.jsonl`.
- **Files that this order writes:** `content/en/area/west-and-euphrates-road.md` with its `.cites.json`; the accounts, `content/en/place/<slug>.md` and `content/en/monument/<slug>.md` with their `.cites.json`; `site/choices.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; `ingest/reports/private-lists.json`. Nothing under `data/` by hand: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/I-24-west-and-euphrates-road` from `main`. List the records of the part by class, seat and importance.
2. **The text of the part,** as “A part of the country”, step 1, says. It must tell, each with a source: the river, its islands and its water wheels; bitumen from Hit; the academies of Pumbedita and Nehardea; Anbar, the first seat of the Abbasids; the caravans to Syria; the desert, its wells and its herders; the towns of today; what lies under the lakes of the dams.
3. **The languages** that are spoken here, each with the source that says so: Arabic. A number of speakers has its counter and its year, or it is left out.
4. **Towns, rivers and mountains that must have a page** (Q numbers and labels read in the harvest): Ramadi Q192961, Fallujah Q191170, Haditha Q944368, Al-Qa'im Q2353905, Ar Rutba Q1029634, Rawa Q2354244; Lake Habbaniyah Q2539972.
5. **Sites and buildings that must have a page:** Anah Q2627750, Hīt Q2422345, Anbar Q2829204, Haradum Q3127717, Anatha Q112918870, Pumbedita Q2067193, Nehardea Q337751. A name that has no record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number; one row may hold several.
6. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: places and monuments, 120 to 300 words. The account of a city goes seat by seat, so that its block “The seats it lived under” has words behind it.
7. **From here, kept elsewhere.** Build, and open `/place/<slug>/elsewhere/` for the five cities with the most things. Compare ten things with their holders' records: the right city, the holder's own words. A wrong one is repaired in `places` of `ingest/objects.json`.
8. Look at `/area/west-and-euphrates-road/`: the governorates, the seats here with their numbers, the small map. The catchline leads to the first part, the south and the marshes. Read the page aloud once against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No account of a place retells an event under a frame. One dated line, and the link once the framed page is read.
- No position of an unguarded site beyond the one of the record; no sentence says that a site is unguarded, open or rich; the place of a mass grave is not given more closely than its district.
- The five parts are equals: none is a heart, an edge or a “remote” land.
- Fallujah and Ramadi are told as towns with their whole history; the fighting since 2003 in dated lines without a name of a group.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- nothing but the fighting since 2003 is found for a town: ask ground work for its older history before you write.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 500-800 content/en/area/west-and-euphrates-road.md` | 500 to 800; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 8/3 content/en/area/west-and-euphrates-road.md` | 8 citations or more, 3 sources or more |
| `python3 -I docs/work-orders/proof.py accounts I-24`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names I-24`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md` |
| `test -f dist/area/west-and-euphrates-road/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: words and citations of the page; accounts written; records whose part or city was repaired, as a number by importer.
