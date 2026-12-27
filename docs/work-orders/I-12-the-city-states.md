# I-12 · Seat 3: Kish, Ur, Lagash and Umma

| | |
|---|---|
| Museum | The Catchline, the museum of Iraq (`amado2k5/iraq-museum`) |
| Needs | I-09 |
| May run beside | every other order of group B; it shares `site/choices.json`, `content/reviews/pages.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 20 to 40 accounts. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | no |

## Goal

The page at `/seat/the-city-states/` tells of the time when many cities each had a ruler. Its words are taken from the inscriptions of those rulers and from their accounts.

## Read

- “A seat”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.0, 2.8, 2.9 and 2.14; `docs/engineering/01-concept.md`, sections 4 and 10.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/the-city-states` of `schema/periods.json`; every record whose seat it is, in the classes `state`, `person`, `event`, `work`, `object`, `group`, `topic`.
- **Sources, in the order in which they are opened.** Books in the harvest, at `$MUSEUM_RAW/books-public-domain/archive-org/<id>/`: C. J. Gadd, The early dynasties of Sumer and Akkad (1921), `earlydynastiesof00gadduoft`; E. J. Banks, Bismya, or the lost city of Adab (1912), `bismyaorlostcity00bankuoft`; E. Mackay, Report on the excavation of the "A" cemetery at Kish (1925), `reportonexcavati01mack`; E. Mackay, A Sumerian palace and the "A" cemetery at Kish (1929), `sumerianpalaceac12mack`; G. Cros, Nouvelles fouilles de Tello (1910), `nouvellesfouille00crosuoft`; F. Thureau-Dangin, Les inscriptions de Sumer et d'Akkad (1905), `lesinscriptionsd00thuruoft`; F. Thureau-Dangin, Die sumerischen und akkadischen Königsinschriften (1907), `diesumerischenun00thuruoft`; J. P. Peters, Nippur, or Explorations and adventures on the Euphrates, vol. 1 (1897), `nippurorexplorat01pete`; J. P. Peters, Nippur, vol. 2 (1897), `nippurorexplorat02pete`. Articles: the set `sumerian-king-list-prism-3d` of `zenodo`. Articles of the English Wikipedia, each with its revision: “Early Dynastic Period (Mesopotamia)”, “Sumerian King List”, “Lagash”, “Umma”.
- **Example:** `content/en/period/samarra.md` with its `.cites.json` for the form (it is shorter than this order asks); `content/en/person/`: none in the slice, so the form of an account is that of `content/en/place/samarra.md`.
- **Files that this order writes:** `content/en/period/the-city-states.md` with its `.cites.json`; the accounts, `content/en/<class>/<slug>.md` with their `.cites.json`; `site/choices.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; `ingest/reports/private-lists.json`. Nothing under `data/` by hand: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/I-12-the-city-states` from `main`. List the records of the seat by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The years.** Read the row of the seat in `schema/periods.json`, as I-01 wrote it. If a source of the harvest contradicts a limit, change the row with its source and say so in the pull request.
3. **The text of the seat,** as “A seat”, step 2, says. It must tell, each with a source: that no city held the whole land for long; the King List: what it is, when it was written, and that it is no chronicle; the long quarrel of Lagash and Umma over fields and a canal, as the scribes of Lagash tell it; the palace of Kish; the royal tombs at Ur, with those who died there told in one quiet sentence; Bismaya and Nippur, and who dug there; the reforms of Urukagina, as his own texts say; what came next: Akkad.
4. **Names that must have a page** (the Q numbers and labels were read in the harvest on 26 December 2026). Persons: Gilgamesh Q159709, Mesannepada Q845747, Urukagina Q315698, Eannatum Q352544, En-anna-tum I Q887355, Akurgal Q423840. Events: War between Lagash and Umma Q2407681. Works, states and things: Early Dynastic period Q716742, Sumer Q35355, Lagash Q207330, Epic of Gilgamesh Q8272. Places and monuments belong to I-20 to I-24. A name that has no record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number, for a work, a state or a place; for a person or an event only the number of those that are missing.
5. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
6. **Who ruled here.** Build, open `/seat/the-city-states/`, and compare the list of rulers with the sources: the order, the years, nobody twice, nobody missing who has a record. A wrong one is repaired as “A repair of a record” says.
7. Look at the block “At the same time” and at the catchlines: *Next in this series* leads to the next seat, *Next here* to the next dated record of the same city. Write one row in `beside` of `site/choices.json` with its clause. Read the page aloud once against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year comes from the table of the concept.
- Only the scribes of Lagash speak of the quarrel at length: the page says whose voice it is.
- Gilgamesh is told as the hero of poems and as a name of the King List. No sentence says that he lived or did not live.
- The tombs of Ur: things without a picture of remains. The dead themselves are told in I-55.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the King List and an inscription contradict each other on a ruler who has an account.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 500-800 content/en/period/the-city-states.md` | 500 to 800; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 8/4 content/en/period/the-city-states.md` | 8 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py accounts I-12`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names I-12`, after the build | 0 without a page and without a row or a number in `docs/work-orders/QUESTIONS.md` |
| `test -f dist/seat/the-city-states/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; accounts written; how many names are not in the import.
