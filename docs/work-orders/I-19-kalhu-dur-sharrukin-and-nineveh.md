# I-19 · Seat 10: Kalhu, Dur-Sharrukin and Nineveh

| | |
|---|---|
| Museum | The Catchline, the museum of Iraq (`amado2k5/iraq-museum`) |
| Needs | I-09 |
| May run beside | every other order of group B; it shares `site/choices.json`, `content/reviews/pages.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 25 to 45 accounts. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | no |

## Goal

The page at `/seat/kalhu-dur-sharrukin-and-nineveh/` tells of three royal cities, the empire that was ruled from them, and the library at Nineveh.

## Read

- “A seat”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.0, 2.8, 2.9 and 2.14; `docs/engineering/01-concept.md`, sections 4 and 10.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/kalhu-dur-sharrukin-and-nineveh` of `schema/periods.json`; every record whose seat it is, in the classes `state`, `person`, `event`, `work`, `object`, `group`, `topic`.
- **Sources, in the order in which they are opened.** Books in the harvest, at `$MUSEUM_RAW/books-public-domain/archive-org/<id>/`: A. H. Layard, Discoveries in the ruins of Nineveh and Babylon (1853), `discoveriesinrui00laya`; A. H. Layard, Nineveh and its remains, vol. 1 (1854 ed.), `b24873548_0001`; A. H. Layard, Nineveh and its remains, vol. 2 (1854 ed.), `b24873548_0002`; H. Rassam, Asshur and the land of Nimrod (1897), `asshurlandofnimr00rass`; P. E. Botta, Letters on the discoveries at Nineveh (1850), `mbottasletterso00bottgoog`; A. T. Olmstead, History of Assyria (1923), `historyofassyria00olms`; E. Unger, Zum Bronzetor von Balawat (1913), `zumbronzetorvonb00unge`; C. Bezold, Catalogue of the cuneiform tablets in the Kouyunjik collection of the British Museum (188, `cu31924026972400`. Articles: on Assyrian fine pottery, `articles/pmc/PMC11706392/`; the set `nimrud-relief-3d` of `zenodo`. Articles of the English Wikipedia, each with its revision: “Neo-Assyrian Empire”, “Nimrud”, “Dur-Sharrukin”, “Nineveh”, “Library of Ashurbanipal”.
- **Example:** `content/en/period/samarra.md` with its `.cites.json` for the form (it is shorter than this order asks); `content/en/person/`: none in the slice, so the form of an account is that of `content/en/place/samarra.md`.
- **Files that this order writes:** `content/en/period/kalhu-dur-sharrukin-and-nineveh.md` with its `.cites.json`; the accounts, `content/en/<class>/<slug>.md` with their `.cites.json`; `site/choices.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; `ingest/reports/private-lists.json`. Nothing under `data/` by hand: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/I-19-kalhu-dur-sharrukin-and-nineveh` from `main`. List the records of the seat by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The years.** Read the row of the seat in `schema/periods.json`, as I-01 wrote it. If a source of the harvest contradicts a limit, change the row with its source and say so in the pull request.
3. **The text of the seat,** as “A seat”, step 2, says. It must tell, each with a source: the three cities in their order, and who built each; what the kings say of their wars, as their own words; the people who were moved from their homes, with the numbers as the inscriptions give them; the canals, Jerwan and the aqueduct; Naqi'a, a queen whose letters are kept; the library of Ashurbanipal; the reliefs, who dug them and where they are, with the link to I-55; the fall in 612 BC.
4. **Names that must have a page** (the Q numbers and labels were read in the harvest on 26 December 2026). Persons: Ashurnasirpal II Q193290, Shalmaneser III Q211928, Shamshi-Adad V Q315465, Tiglath-Pileser III Q210074, Sargon II Q208336, Sennacherib Q207140,  Q193912, Naqi'a Q2174785, Ashurbanipal Q171191. Works, states and things: Neo-Assyrian Empire Q10914393, Sargonid dynasty Q2224891, Ashurbanipal Hunting Lions (Lion Hunt Frieze) Q97376080. Places and monuments belong to I-20 to I-24. A name that has no record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number, for a work, a state or a place; for a person or an event only the number of those that are missing.
5. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
6. **Who ruled here.** Build, open `/seat/kalhu-dur-sharrukin-and-nineveh/`, and compare the list of rulers with the sources: the order, the years, nobody twice, nobody missing who has a record. A wrong one is repaired as “A repair of a record” says.
7. Look at the block “At the same time” and at the catchlines: *Next in this series* leads to the next seat, *Next here* to the next dated record of the same city. Write one row in `beside` of `site/choices.json` with its clause. Read the page aloud once against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year comes from the table of the concept.
- A king's inscription is a king's voice: “the king writes that he …”. Cruelty is told as he told it, once, without a picture.
- The damage of 2014 to 2017 to Nimrud and Nineveh belongs to I-52: one dated line with “an armed group”, and the link once that page is read.
- “Lost tribes” and “cruel empire” are not the museum's words.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a source gives a number of people moved without its text.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 500-800 content/en/period/kalhu-dur-sharrukin-and-nineveh.md` | 500 to 800; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 8/4 content/en/period/kalhu-dur-sharrukin-and-nineveh.md` | 8 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py accounts I-19`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names I-19`, after the build | 0 without a page and without a row or a number in `docs/work-orders/QUESTIONS.md` |
| `test -f dist/seat/kalhu-dur-sharrukin-and-nineveh/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; accounts written; how many names are not in the import.
