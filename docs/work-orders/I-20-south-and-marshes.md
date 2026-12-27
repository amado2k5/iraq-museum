# I-20 · The part of the country: The south and the marshes

| | |
|---|---|
| Museum | The Catchline, the museum of Iraq (`amado2k5/iraq-museum`) |
| Needs | I-09 |
| May run beside | every other order of group B; it shares `ingest/places.json`, `schema/record-fixes.json` and `ingest/order.json` with the other parts when it repairs a record, and `site/addresses.lock` with all (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 50 to 70 accounts of places and monuments. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | no |

## Goal

The page at `/area/south-and-marshes/` tells of the land where the rivers meet the sea: the oldest cities, the marshes and their people, Basra and its palms.

## Read

- “A part of the country”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README.
- `docs/engineering/03-information-architecture.md`, sections 1.1, 2.5, 2.6, 2.7 and 4.1.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.
- “The territories that the constitution calls disputed” of this folder's README.

## Inputs

- The record `area/south-and-marshes` of `schema/areas.json`; the places and monuments whose part it is.
- **Measured on 26 December 2026** over `index/wikidata/compact.jsonl.gz` and the check lists: 2,201 items with a position; 65 of the 1,000 best-known places and 51 sites of the check lists.
- **Sources, in the order in which they are opened.** Books in the harvest, at `$MUSEUM_RAW/books-public-domain/archive-org/<id>/`: W. K. Loftus, Travels and researches in Chaldaea and Susiana (1857), `travelsresearche00loft`; G. Le Strange, The lands of the eastern caliphate (1905), `landsofeasternca00lest`; V. Cuinet, La Turquie d'Asie, one volume (number not in the catalogue record) (1890), `laturquiedasieg00cuingoog`; G. L. Bell, Review of the civil administration of Mesopotamia (1920), `reviewofciviladm00iraqrich`. Articles: on the coast and the rivers of Sumer, `articles/pmc/PMC12367111/`; on Tell Zurghul, `articles/pmc/PMC12928471/`; on the Hammar marsh, `articles/pmc/PMC5328742/`; on the water plants of the south, `articles/pmc/PMC12252324/`. Articles of the English Wikipedia, each with its revision: “Mesopotamian Marshes”, “Basra”, “Ur”, “Uruk”, “Eridu”.
- **Example:** `content/en/place/samarra.md` with its `.cites.json`, `data/place/selected-samarra-00.jsonl`.
- **Files that this order writes:** `content/en/area/south-and-marshes.md` with its `.cites.json`; the accounts, `content/en/place/<slug>.md` and `content/en/monument/<slug>.md` with their `.cites.json`; `site/choices.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; `ingest/reports/private-lists.json`. Nothing under `data/` by hand: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/I-20-south-and-marshes` from `main`. List the records of the part by class, seat and importance.
2. **The text of the part,** as “A part of the country”, step 1, says. It must tell, each with a source: the rivers, and how their beds moved; the cities of Sumer, one after another; the marshes: the reeds, the buffaloes, the houses; Basra as a harbour; the date palm; the oil and the towns of today; the draining of the marshes in one dated line.
3. **The languages** that are spoken here, each with the source that says so: Arabic, and Mandaic among the Mandaeans. A number of speakers has its counter and its year, or it is left out.
4. **Towns, rivers and mountains that must have a page** (Q numbers and labels read in the harvest): Basra Q48195, Nasiriyah Q38811, Amarah Q366010, Samawah Q750679, Umm Qasr Q842407, Az Zubayr Q227509, Al-Faw Q1164081, Al-Qurnah Q2574863; Euphrates Q34589, Tigris Q35591, Shatt al-Arab Q166966, Lake Hammar Q2668029, Mesopotamian Marshes Q3290315, Hawizeh Marshes Q3892852, Central Marshes Q5061406, Hammar Marshes Q5645561.
5. **Sites and buildings that must have a page:** Ur Q5699, Uruk Q168518, Eridu Q210065, Larsa Q244746, Umma Q740952, Girsu Q853946, Lagash Q207330, Bad-tibira Q1372270, Zabala Q1074177, Kuara Q911895, Eanna Q706970, Ziggurat of Ur Q202927, Royal Cemetery at Ur Q1796355, Tell al-'Ubaid Q1317854, Ennigaldi-Nanna's museum Q3014063, Hajji Muhammad Q3782401, Tell Zurghul Q110853381, Pashime Q96398487, Basrah Museum Q28114309, Imam Ali Mosque Q12242708. A name that has no record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number; one row may hold several.
6. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: places and monuments, 120 to 300 words. The account of a city goes seat by seat, so that its block “The seats it lived under” has words behind it.
7. **From here, kept elsewhere.** Build, and open `/place/<slug>/elsewhere/` for the five cities with the most things. Compare ten things with their holders' records: the right city, the holder's own words. A wrong one is repaired in `places` of `ingest/objects.json`.
8. Look at `/area/south-and-marshes/`: the governorates, the seats here with their numbers, the small map. The catchline leads to the middle. Read the page aloud once against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No account of a place retells an event under a frame. One dated line, and the link once the framed page is read.
- No position of an unguarded site beyond the one of the record; no sentence says that a site is unguarded, open or rich; the place of a mass grave is not given more closely than its district.
- The five parts are equals: none is a heart, an edge or a “remote” land.
- The Marsh Arabs speak for themselves on their page (I-30b). Here stand the facts of water, reeds and work, and no travel writer's picture of them.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a source gives the size of the marshes without its year.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 500-800 content/en/area/south-and-marshes.md` | 500 to 800; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 8/3 content/en/area/south-and-marshes.md` | 8 citations or more, 3 sources or more |
| `python3 -I docs/work-orders/proof.py accounts I-20`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names I-20`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md` |
| `test -f dist/area/south-and-marshes/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: words and citations of the page; accounts written; records whose part or city was repaired, as a number by importer.
