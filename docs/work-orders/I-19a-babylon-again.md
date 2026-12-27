# I-19a · Seat 11: Babylon again

| | |
|---|---|
| Museum | The Catchline, the museum of Iraq (`amado2k5/iraq-museum`) |
| Needs | I-09 |
| May run beside | every other order of group B; it shares `site/choices.json`, `content/reviews/pages.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 10 to 20 accounts. One tension card. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | yes: two fresh readers for the card, two models when possible |

## Goal

The page at `/seat/babylon-again/` tells of Nebuchadnezzar's city: its walls, its gate, its people from many lands. The card shows for whom the walls were built, from the king's words and from the lists of rations.

## Read

- “A seat”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.0, 2.8, 2.9 and 2.14; `docs/engineering/01-concept.md`, sections 4 and 10.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/babylon-again` of `schema/periods.json`; every record whose seat it is, in the classes `state`, `person`, `event`, `work`, `object`, `group`, `topic`.
- **Sources, in the order in which they are opened.** Books in the harvest, at `$MUSEUM_RAW/books-public-domain/archive-org/<id>/`: R. Koldewey, The excavations at Babylon (1914), `ldpd_10797913_000`; R. Koldewey, Das wieder erstehende Babylon (1913), `wiedererstehende00kold`; C. J. Rich, Memoir on the ruins of Babylon (1818), `memoironruinsba00richgoog`; L. W. King, Chronicles concerning early Babylonian kings, vol. 2 (1907), `chroniclesconcer02king`; L. W. King, A history of Babylon (1915), `historyofbabylon00kinguoft`. Articles: on the dating of the Ishtar Gate, `articles/pmc/PMC10793895/`. Articles of the English Wikipedia, each with its revision: “Neo-Babylonian Empire”, “Nebuchadnezzar II”, “Ishtar Gate”, “Hanging Gardens of Babylon”, “Nabonidus”, “Jehoiachin's Rations Tablets”.
- **Example:** `content/en/period/samarra.md` with its `.cites.json` for the form (it is shorter than this order asks); `content/en/person/`: none in the slice, so the form of an account is that of `content/en/place/samarra.md`.
- **Files that this order writes:** `content/en/period/babylon-again.md` with its `.cites.json`; the accounts, `content/en/<class>/<slug>.md` with their `.cites.json`; `site/choices.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; `ingest/reports/private-lists.json`; `content/tensions/who-built-babylons-walls-for-whom.json`; `cards` of `site/choices.json`; `content/reviews/pages.json`. Nothing under `data/` by hand: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/I-19a-babylon-again` from `main`. List the records of the seat by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The years.** Read the row of the seat in `schema/periods.json`, as I-01 wrote it. If a source of the harvest contradicts a limit, change the row with its source and say so in the pull request.
3. **The text of the seat,** as “A seat”, step 2, says. It must tell, each with a source: Nabopolassar and the end of Assyria; Nebuchadnezzar II as a builder, in the words stamped on his bricks; the Ishtar Gate, and that most of what was dug of it stands in Berlin; the people brought from Judah and other lands, and the tablets that name them; Nabonidus, his mother Adad-guppi, his years at Tayma; Ennigaldi-Nanna and the old things found in her house at Ur; the Hanging Gardens: told by later writers, not found at Babylon; the entry of the Persian army in 539 BC.
4. **Names that must have a page** (the Q numbers and labels were read in the harvest on 26 December 2026). Persons: Nabopolassar Q273514, Nebuchadnezzar II Q12591, Nabonidus Q239414, Adad-guppi Q346539, Ennigaldi-Nanna Q1339859. Events: Battle of Opis Q3434300. Works, states and things: Neo-Babylonian Empire Q624887, Chaldean dynasty Q105081246. Places and monuments belong to I-20 to I-24. A name that has no record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number, for a work, a state or a place; for a person or an event only the number of those that are missing.
5. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
6. **The tension card,** `content/tensions/who-built-babylons-walls-for-whom.json`, in the shape of “The readings of a tension card”. `question`: “Who built Babylon's walls, and for whom?” `readings`, in this order: `Academic consensus`: what the inscriptions and the tablets are and what they can show; `Academic debate`: the king's own inscription, which gives the work to the king and to the god, and beside it what the ration tablets name: who got oil and barley. `agreed`: the walls and the gate were dug between 1899 and 1917, and bricks carry the king's name. `open`: how many workers were free, hired or forced. It stands on the page of the seat: `"period/babylon-again": "who-built-babylons-walls-for-whom"` in `cards`.
7. **Who ruled here.** Build, open `/seat/babylon-again/`, and compare the list of rulers with the sources: the order, the years, nobody twice, nobody missing who has a record. A wrong one is repaired as “A repair of a record” says.
8. Look at the block “At the same time” and at the catchlines: *Next in this series* leads to the next seat, *Next here* to the next dated record of the same city. Write one row in `beside` of `site/choices.json` with its clause. Then the second reader reads, and what is found is repaired.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year comes from the table of the concept.
- The Tower belongs to I-54a; the ziggurat Etemenanki is told as a building with its measured remains.
- The rebuilding of Babylon in the 1980s belongs to the Ba'th years: one dated line, no name of a ruler of that time, the link once I-50a is merged.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the ration tablets can be read only through a scholar whose text is not open: the card says through whom the museum knows them.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 500-800 content/en/period/babylon-again.md` | 500 to 800; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 8/4 content/en/period/babylon-again.md` | 8 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py accounts I-19a`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names I-19a`, after the build | 0 without a page and without a row or a number in `docs/work-orders/QUESTIONS.md` |
| `test -f dist/seat/babylon-again/index.html && echo there` | there |
| `node .engine/bin/museum.ts check second-reader` | passes, and names neither the page nor the card as unread |
| `python3 -I docs/work-orders/proof.py cards who-built-babylons-walls-for-whom` | two readings or more, each with a source; the labels of the frames |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; accounts written; how many names are not in the import. The tablets that the card rests on, with their numbers.
