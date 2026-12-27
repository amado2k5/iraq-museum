# I-23 · The part of the country: The mountains

| | |
|---|---|
| Museum | The Catchline, the museum of Iraq (`amado2k5/iraq-museum`) |
| Needs | I-09 |
| May run beside | every other order of group B; it shares `ingest/places.json`, `schema/record-fixes.json` and `ingest/order.json` with the other parts when it repairs a record, and `site/addresses.lock` with all (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 90 to 120 accounts of places and monuments. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | no |

## Goal

The page at `/area/mountains/` tells of the ranges of the north-east: Shanidar and Jarmo, the citadel of Erbil, the towns of the emirates, and Kirkuk at their foot.

## Read

- “A part of the country”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README.
- `docs/engineering/03-information-architecture.md`, sections 1.1, 2.5, 2.6, 2.7 and 4.1.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.
- “The territories that the constitution calls disputed” of this folder's README.

## Inputs

- The record `area/mountains` of `schema/areas.json`; the places and monuments whose part it is.
- **Measured on 26 December 2026** over `index/wikidata/compact.jsonl.gz` and the check lists: 3,643 items with a position; 327 of the 1,000 best-known places and 61 sites of the check lists.
- **Sources, in the order in which they are opened.** Books in the harvest, at `$MUSEUM_RAW/books-public-domain/archive-org/<id>/`: C. J. Rich, Narrative of a residence in Koordistan and on the site of ancient Nineveh, vol. 1 (1836), `narrativeofresi01rich`; C. J. Rich, Narrative of a residence in Koordistan, vol. 2 (1836), `narrativeofresi02rich`; W. R. Hay, Two years in Kurdistan (1921), `twoyearsinkurdis00hayw`; E. B. Soane, To Mesopotamia and Kurdistan in disguise (1912), `tomesopotamiakur00soanuoft`; G. Le Strange, The lands of the eastern caliphate (1905), `landsofeasternca00lest`. Articles: on Bestansur, `articles/pmc/PMC10087735/`; on Shanidar, `articles/pmc/PMC13672083/`; on the Zagros before the first villages, `texts/articles/plos/journal.pone.0239564.pdf`; the set `mosul-dukan-darbandikhan-reservoirs` of `zenodo`. Articles of the English Wikipedia, each with its revision: “Erbil Citadel”, “Sulaymaniyah”, “Zagros Mountains”, “Lalish”, “Kirkuk”.
- **Example:** `content/en/place/samarra.md` with its `.cites.json`, `data/place/selected-samarra-00.jsonl`.
- **Files that this order writes:** `content/en/area/mountains.md` with its `.cites.json`; the accounts, `content/en/place/<slug>.md` and `content/en/monument/<slug>.md` with their `.cites.json`; `site/choices.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; `ingest/reports/private-lists.json`. Nothing under `data/` by hand: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/I-23-mountains` from `main`. List the records of the part by class, seat and importance.
2. **The text of the part,** as “A part of the country”, step 1, says. It must tell, each with a source: the ranges, the two Zabs, the passes; the oldest traces of people; Erbil, one of the longest-lived towns; the emirates of Baban, Soran and Bahdinan; the villages, their crafts and their felt; the monasteries and the temple at Lalish; the dams and the lakes; the Kurdistan Region in the constitution.
3. **The languages** that are spoken here, each with the source that says so: Sorani and Kurmanji Kurdish, Turkmen, Neo-Aramaic and Arabic. A number of speakers has its counter and its year, or it is left out.
4. **Towns, rivers and mountains that must have a page** (Q numbers and labels read in the harvest): Erbil Q132754, Sulaymaniyah Q191204, Duhok Q152831, Kirkuk Q173310, Halabja Q605544, Zakho Q167800, Amedi Q460736, Rawanduz Q579438, Akre Q421302, Koy Sanjaq Q1778824, Ranya Q1656131, Khanaqin Q1004283, Tuz Khormato Q1023334; Little Zab Q954645, Cheekha Dar Q1068860, Hawraman Q1585478, Darbandikhan Dam Q2261799.
5. **Sites and buildings that must have a page:** Shanidar Cave Q909799, Jarmo Q1000577, Barda Balka Q4860065, Zawi Chemi Q167727, Hazar Merd Cave Q5687554, Karim Shahir Q11735703, Bestansur Q56235267, Delal Bridge Q2571655, Qalatga Darband Q41314028, Tell Shemshara Q2273816, Mudhafaria Minaret Q6931750, Sulaymaniyah Museum Q19414891, Erbil Civilization Museum Q28716288, Kurdish Textile and Cultural Museum Q2302612, Qizkapan Q3412496, Mardaman Q11935295, Kemune Q65007941, Qasr Shemamok Q25404315, Rabana-Merquly Q113159165, Lalish Q1017666, Syriac Heritage Museum Q106638932, Nuzi Q584605, Arrapha Q672905. A name that has no record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number; one row may hold several.
6. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: places and monuments, 120 to 300 words. The account of a city goes seat by seat, so that its block “The seats it lived under” has words behind it.
7. **From here, kept elsewhere.** Build, and open `/place/<slug>/elsewhere/` for the five cities with the most things. Compare ten things with their holders' records: the right city, the holder's own words. A wrong one is repaired in `places` of `ingest/objects.json`.
8. Look at `/area/mountains/`: the governorates, the seats here with their numbers, the small map. The catchline leads to the west and the Euphrates road. Read the page aloud once against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No account of a place retells an event under a frame. One dated line, and the link once the framed page is read.
- No position of an unguarded site beyond the one of the record; no sentence says that a site is unguarded, open or rich; the place of a mass grave is not given more closely than its district.
- The five parts are equals: none is a heart, an edge or a “remote” land.
- Kirkuk, Khanaqin, Tuz Khormato and other towns lie in the lands of I-51: the note “the territories that the constitution calls disputed” stands on each such page, and no name of a side for the land.
- Halabja: the town and its history; the attack of 16 March 1988 in one dated line, and the link once I-50a is merged.
- Travellers and officers of 1820 to 1920 are voices of their time; their judgments on Kurds are not repeated.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a source gives a town to a state or a region as a settled matter that the constitution leaves open.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 500-800 content/en/area/mountains.md` | 500 to 800; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 8/3 content/en/area/mountains.md` | 8 citations or more, 3 sources or more |
| `python3 -I docs/work-orders/proof.py accounts I-23`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names I-23`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md` |
| `test -f dist/area/mountains/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: words and citations of the page; accounts written; records whose part or city was repaired, as a number by importer.
