# I-22 · The part of the country: The north and the Jazira

| | |
|---|---|
| Museum | The Catchline, the museum of Iraq (`amado2k5/iraq-museum`) |
| Needs | I-09 |
| May run beside | every other order of group B; it shares `ingest/places.json`, `schema/record-fixes.json` and `ingest/order.json` with the other parts when it repairs a record, and `site/addresses.lock` with all (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 70 to 100 accounts of places and monuments. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | no |

## Goal

The page at `/area/north-and-jazira/` tells of the upper Tigris: Nineveh and Nimrud, Hatra, Mosul with its many faiths, the plain and Mount Sinjar.

## Read

- “A part of the country”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README.
- `docs/engineering/03-information-architecture.md`, sections 1.1, 2.5, 2.6, 2.7 and 4.1.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.
- “The territories that the constitution calls disputed” of this folder's README.

## Inputs

- The record `area/north-and-jazira` of `schema/areas.json`; the places and monuments whose part it is.
- **Measured on 26 December 2026** over `index/wikidata/compact.jsonl.gz` and the check lists: 1,449 items with a position; 142 of the 1,000 best-known places and 72 sites of the check lists.
- **Sources, in the order in which they are opened.** Books in the harvest, at `$MUSEUM_RAW/books-public-domain/archive-org/<id>/`: A. H. Layard, Discoveries in the ruins of Nineveh and Babylon (1853), `discoveriesinrui00laya`; F. Sarre and E. Herzfeld, Archäologische Reise im Euphrat- und Tigris-Gebiet, vol. 2 (1911), `archaologischere02sarr`; H. Rassam, Asshur and the land of Nimrod (1897), `asshurlandofnimr00rass`; Ibn Jubayr, Rihla, ed. W. Wright and M. J. de Goeje (1907), `travelsofibnjuba05ibnjuoft`; C. J. Rich, Narrative of a residence in Koordistan, vol. 2 (1836), `narrativeofresi02rich`; V. Cuinet, La Turquie d'Asie, one volume (number not in the catalogue record) (1890), `laturquiedasieg00cuingoog`. Articles: on what satellites show of damage to sites, `articles/pmc/PMC9200297/`; the set `mosul-urban-expansion` of `zenodo`. Articles of the English Wikipedia, each with its revision: “Mosul”, “Nineveh”, “Hatra”, “Nimrud”, “Mount Sinjar”.
- **Example:** `content/en/place/samarra.md` with its `.cites.json`, `data/place/selected-samarra-00.jsonl`.
- **Files that this order writes:** `content/en/area/north-and-jazira.md` with its `.cites.json`; the accounts, `content/en/place/<slug>.md` and `content/en/monument/<slug>.md` with their `.cites.json`; `site/choices.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; `ingest/reports/private-lists.json`. Nothing under `data/` by hand: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/I-22-north-and-jazira` from `main`. List the records of the part by class, seat and importance.
2. **The text of the part,** as “A part of the country”, step 1, says. It must tell, each with a source: the fields that rain waters, and the steppe; the first villages: Hassuna, Arpachiyah, Yarim Tepe; the Assyrian cities and their canals; Hatra; Mosul: mosques, churches, houses, cloth; the monasteries; the towns of the plain and their languages; Sinjar; the damage of 2014 to 2017 in one dated line with “an armed group”, and what is being rebuilt, by whom.
3. **The languages** that are spoken here, each with the source that says so: Arabic, Kurdish, Neo-Aramaic, Shabaki and Turkmen. A number of speakers has its counter and its year, or it is left out.
4. **Towns, rivers and mountains that must have a page** (Q numbers and labels read in the harvest): Mosul Q83317, Tal Afar Q990427, Sinjar Q955690, Alqosh Q1150394, Bakhdida Q2995584, Tel Keppe Q2418956; Great Zab Q756018, Khabur Q607977, Sinjar Mountains Q1261898, Mosul Dam Q606561.
5. **Sites and buildings that must have a page:** Nineveh Q5680, Library of Ashurbanipal Q856544, Hatra Q466614, Nimrud Q237614, Dur-Sharrukin Q253208, Tell al-Rimah Q195286, Tepe Gawra Q607583, Tell Arpachiyah Q1744863, Hassuna Q2733421, Yarim Tepe Q25490472, Tarbisu Q3818869, Balawat Q1659846, Tell Taya Q7697518, Tell Maghzaliyah Q17119019, Qermez Dere Q15841331, Great Mosque of al-Nuri Q5599605, Mosque of the Prophet Yunus Q12204304, Mosul Museum Q387292, Dair Mar Elia Q4120608, Mar Mattai monastery Q2062054, Mar Behnam Monastery Q934579, Bash Tapia Castle Q19968534, Our Lady of the Hour Church Q24247948, Al-Tahera Syriac Catholic church in Mosul Q98608783, Tal Afar Citadel Q20031993, Jerwan Q17064815, Khinnis Reliefs Q104874183. A name that has no record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number; one row may hold several.
6. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: places and monuments, 120 to 300 words. The account of a city goes seat by seat, so that its block “The seats it lived under” has words behind it.
7. **From here, kept elsewhere.** Build, and open `/place/<slug>/elsewhere/` for the five cities with the most things. Compare ten things with their holders' records: the right city, the holder's own words. A wrong one is repaired in `places` of `ingest/objects.json`.
8. Look at `/area/north-and-jazira/`: the governorates, the seats here with their numbers, the small map. The catchline leads to the mountains. Read the page aloud once against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No account of a place retells an event under a frame. One dated line, and the link once the framed page is read.
- No position of an unguarded site beyond the one of the record; no sentence says that a site is unguarded, open or rich; the place of a mass grave is not given more closely than its district.
- The five parts are equals: none is a heart, an edge or a “remote” land.
- A monument that was destroyed is told first as it stood, then with the date, “an armed group destroyed it”, and the state of the rebuilding with the day of its source.
- The Yazidis, the Shabak, the Christians and the Turkmen of the plain speak on their own pages. Here stands who lives where, by a source.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the state of a monument today has no source younger than 2018: say of which year the statement is.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 500-800 content/en/area/north-and-jazira.md` | 500 to 800; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 8/3 content/en/area/north-and-jazira.md` | 8 citations or more, 3 sources or more |
| `python3 -I docs/work-orders/proof.py accounts I-22`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names I-22`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md` |
| `test -f dist/area/north-and-jazira/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: words and citations of the page; accounts written; records whose part or city was repaired, as a number by importer.
