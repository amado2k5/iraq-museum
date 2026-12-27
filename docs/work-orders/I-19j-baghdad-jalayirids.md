# I-19j · Seat 20: Baghdad under rulers who sat elsewhere

| | |
|---|---|
| Museum | The Catchline, the museum of Iraq (`amado2k5/iraq-museum`) |
| Needs | I-09 |
| May run beside | every other order of group B; it shares `site/choices.json`, `content/reviews/pages.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 8 to 15 accounts. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | no |

## Goal

The page at `/seat/baghdad-jalayirids/` tells what happened to a capital that was no longer one, and of a family that made it one again for some decades.

## Read

- “A seat”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.0, 2.8, 2.9 and 2.14; `docs/engineering/01-concept.md`, sections 4 and 10.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/baghdad-jalayirids` of `schema/periods.json`; every record whose seat it is, in the classes `state`, `person`, `event`, `work`, `object`, `group`, `topic`.
- **Sources, in the order in which they are opened.** Books in the harvest, at `$MUSEUM_RAW/books-public-domain/archive-org/<id>/`: Ibn al-Tiqtaqa, Al-Fakhri, tr. E. Amar (1910), `alfakhrhistoir00muamuoft`; Hamd Allah Mustawfi, Tarikh-i guzida, ed. E. G. Browne (1910), `tarkhiguzdao00hamd`; Hamd Allah Mustawfi, The geographical part of the Nuzhat al-qulub, tr. G. Le Strange (1919), `TheGeographicalPartOFTheNuzhatAlQulub`; J.-B. Chabot, Histoire de Mar Jabalaha III et du moine Rabban Çauma (1895), `histoiredemarja00chab`; S. Lane-Poole, The Mohammadan dynasties (1894), `mohammadandynast00lane`. Articles of the English Wikipedia, each with its revision: “Ilkhanate”, “Jalayirid Sultanate”, “Qara Qoyunlu”, “Aq Qoyunlu”, “Siege of Baghdad (1401)”, “Fuzuli (poet)”.
- **Example:** `content/en/period/samarra.md` with its `.cites.json` for the form (it is shorter than this order asks); `content/en/person/`: none in the slice, so the form of an account is that of `content/en/place/samarra.md`.
- **Files that this order writes:** `content/en/period/baghdad-jalayirids.md` with its `.cites.json`; the accounts, `content/en/<class>/<slug>.md` with their `.cites.json`; `long` of its own row in `schema/periods.json` and one sentence more in its `src.start.note`, and `data/period/` by `ingest base`; `site/choices.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; `ingest/reports/private-lists.json`. Nothing under `data/` by hand: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/I-19j-baghdad-jalayirids` from `main`. List the records of the seat by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The years.** Read the row of the seat in `schema/periods.json`, as I-01 wrote it. If a source of the harvest contradicts a limit, change the row with its source and say so in the pull request.
3. **The text of the seat,** as “A seat”, step 2, says. It must tell, each with a source: the Ilkhans, and a governor of Baghdad who wrote its history; the schools that went on: the Mustansiriyya; the calligrapher Yaqut and the musician Safi al-Din; the scholars of Hilla; the Jalayirids, their buildings and their painted books; Timur in 1393 and 1401, with who gave the numbers; the Turkmen dynasties; the Safavid entry in 1508 and the poet Fuzuli.
4. **Names that must have a page** (the Q numbers and labels were read in the harvest on 26 December 2026). Persons: Yaqut al-Musta'simi Q2915617, Yahya ibn Mahmud al-Wasiti Q472751, Safi al-Din al-Urmawi Q980179, Ibn al-Tiqtaqa Q1959585, Ibn al-Mutahhar al-Hilli Q290506, Hasan Buzurg Q1194003, Shaykh Uways Jalayir Q1144809, Ahmad Jalayir Q1070476, Fuzuli Q178379. Events: Siege of Baghdad Q110425583, Siege of Baghdad Q110425949, Capture of Baghdad Q12216247, Capture of Baghdad Q5960821. Works, states and things: Jalayirid Sultanate Q866716, Qara Qoyunlu Q324470, Aq Qoyunlu Q555994. Places and monuments belong to I-20 to I-24. A name that has no record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number, for a work, a state or a place; for a person or an event only the number of those that are missing.
5. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
6. **Rule from outside, said once.** `docs/engineering/03-information-architecture.md`, sections 2.8 and 2.9: the first sentence of the seat says it and names the city; there is no fixed line, no block and no key in `site/choices.json`. Write `long` of the seat's own row in `schema/periods.json`: “In this time Baghdad was ruled from Tabriz and Sultaniyya, outside today's Iraq, and for some decades by the Jalayirids from the city itself.” Cities: Tabriz, Sultaniyya. Open the articles “Ilkhanate” and “Jalayirid Sultanate” of the English Wikipedia, read that it says so, and add one sentence to `src.start.note` of the row, with its title and the number of the revision that you read. What stands in that note stays: it is the proof of the year, and the page of the seat prints it. The row gets no new key. The text of the seat cites the same: `{cite:wikipedia-en <title>, revision <number>}`. If it says otherwise, write what it says. The first sentence of the text says the same in its own words. Then `node .engine/bin/museum.ts ingest base`. `/seat/` prints the first sentence by itself.
7. **Who ruled here.** Build, open `/seat/baghdad-jalayirids/`, and compare the list of rulers with the sources: the order, the years, nobody twice, nobody missing who has a record. A wrong one is repaired as “A repair of a record” says.
8. Look at the block “At the same time” and at the catchlines: *Next in this series* leads to the next seat, *Next here* to the next dated record of the same city. Write one row in `beside` of `site/choices.json` with its clause. Read the page aloud once against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year comes from the table of the concept.
- Painted books of this time show the Prophet and others at times: no such picture, whatever its holder shows.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- two sources give a ruler or a year of this seat in ways that cannot both stand, and neither explains the other.

## Done when

| Command | Result |
|---|---|
| `python3 -I -c "import json;print([c['long'].split('. ')[0] for c in json.load(open('schema/periods.json'))['chapters'] if c['id']=='period/baghdad-jalayirids'])"` | the first sentence, with “outside today's Iraq” and the city |
| `python3 -I docs/work-orders/proof.py words 500-800 content/en/period/baghdad-jalayirids.md` | 500 to 800; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 8/4 content/en/period/baghdad-jalayirids.md` | 8 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py accounts I-19j`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names I-19j`, after the build | 0 without a page and without a row or a number in `docs/work-orders/QUESTIONS.md` |
| `test -f dist/seat/baghdad-jalayirids/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; accounts written; how many names are not in the import.
