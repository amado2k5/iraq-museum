# I-17 · Seat 8: Dur-Kurigalzu and Babylon under the Kassites

| | |
|---|---|
| Museum | The Catchline, the museum of Iraq (`amado2k5/iraq-museum`) |
| Needs | I-09 |
| May run beside | every other order of group B; it shares `site/choices.json`, `content/reviews/pages.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 3 to 10 accounts. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | no |

## Goal

The page at `/seat/dur-kurigalzu/` tells of about four centuries under Kassite kings, whose own language is known from a few hundred words.

## Read

- “A seat”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.0, 2.8, 2.9 and 2.14; `docs/engineering/01-concept.md`, sections 4 and 10.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/dur-kurigalzu` of `schema/periods.json`; every record whose seat it is, in the classes `state`, `person`, `event`, `work`, `object`, `group`, `topic`.
- **Sources, in the order in which they are opened.** Books in the harvest, at `$MUSEUM_RAW/books-public-domain/archive-org/<id>/`: H. Radau, Letters to Cassite kings from the temple archives of Nippur (1908), `letterstocassit00radagoog`; L. W. King, Babylonian boundary-stones and memorial tablets in the British Museum (1912), `babylonianbounda00brituoft`; A. T. Clay, Personal names from cuneiform inscriptions of the Cassite period (1912), `personalnamesfro01clayuoft`; E. Chiera, Joint expedition with the Iraq Museum at Nuzi, vol. 1: Inheritance texts (1927), `gtu_32400004063263`; L. W. King, Chronicles concerning early Babylonian kings, vol. 2 (1907), `chroniclesconcer02king`. Articles of the English Wikipedia, each with its revision: “Kassites”, “Dur-Kurigalzu”, “Kassite dynasty”, “Kudurru”, “Amarna letters”.
- **Example:** `content/en/period/samarra.md` with its `.cites.json` for the form (it is shorter than this order asks); `content/en/person/`: none in the slice, so the form of an account is that of `content/en/place/samarra.md`.
- **Files that this order writes:** `content/en/period/dur-kurigalzu.md` with its `.cites.json`; the accounts, `content/en/<class>/<slug>.md` with their `.cites.json`; `site/choices.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; `ingest/reports/private-lists.json`. Nothing under `data/` by hand: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/I-17-dur-kurigalzu` from `main`. List the records of the seat by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The years.** Read the row of the seat in `schema/periods.json`, as I-01 wrote it. If a source of the harvest contradicts a limit, change the row with its source and say so in the pull request.
3. **The text of the seat,** as “A seat”, step 2, says. It must tell, each with a source: where the Kassites are first named, and that their origin is not known; the royal city at Aqar Quf and its tower; the boundary stones with their gifts of land; the letters between Babylon and Egypt; the archives of Nippur; the end through Elam; the kings after them, down to Nebuchadnezzar I.
4. **Names that must have a page** (the Q numbers and labels were read in the harvest on 26 December 2026). Persons: Nebuchadnezzar I Q12610. Works, states and things: Early Kassite rulers Q5326679. Places and monuments belong to I-20 to I-24. A name that has no record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number, for a work, a state or a place; for a person or an event only the number of those that are missing.
5. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
6. **Who ruled here.** Build, open `/seat/dur-kurigalzu/`, and compare the list of rulers with the sources: the order, the years, nobody twice, nobody missing who has a record. A wrong one is repaired as “A repair of a record” says.
7. Look at the block “At the same time” and at the catchlines: *Next in this series* leads to the next seat, *Next here* to the next dated record of the same city. Write one row in `beside` of `site/choices.json` with its clause. Read the page aloud once against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year comes from the table of the concept.
- The dynasty itself has no item in the harvest (Q16630263): the page tells it, and the state of the harvest is `state/early-kassite-rulers`, joined to `period/dur-kurigalzu` where its years allow.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- two sources give a ruler or a year of this seat in ways that cannot both stand, and neither explains the other.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 500-800 content/en/period/dur-kurigalzu.md` | 500 to 800; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 8/4 content/en/period/dur-kurigalzu.md` | 8 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py accounts I-17`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names I-17`, after the build | 0 without a page and without a row or a number in `docs/work-orders/QUESTIONS.md` |
| `test -f dist/seat/dur-kurigalzu/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; accounts written; how many names are not in the import.
