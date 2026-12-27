# I-11 · Seat 2: Uruk and the first cities

| | |
|---|---|
| Museum | The Catchline, the museum of Iraq (`amado2k5/iraq-museum`) |
| Needs | I-09 |
| May run beside | every other order of group B; it shares `site/choices.json`, `content/reviews/pages.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 5 to 15 accounts, most of them things. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | no |

## Goal

The page at `/seat/uruk/` tells how a town grew into a city and how people began to write on clay. The first name that a tablet gives has its place here.

## Read

- “A seat”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.0, 2.8, 2.9 and 2.14; `docs/engineering/01-concept.md`, sections 4 and 10.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/uruk` of `schema/periods.json`; every record whose seat it is, in the classes `state`, `person`, `event`, `work`, `object`, `group`, `topic`.
- **Sources, in the order in which they are opened.** Books in the harvest, at `$MUSEUM_RAW/books-public-domain/archive-org/<id>/`: W. K. Loftus, Travels and researches in Chaldaea and Susiana (1857), `travelsresearche00loft`; L. W. King, A history of Sumer and Akkad (1910), `historyofsumerak00kinguoft`. Articles: on the rivers and the coast of Sumer, `articles/pmc/PMC12367111/`. Articles of the English Wikipedia, each with its revision: “Uruk”, “Uruk period”, “Jemdet Nasr period”, “Warka Vase”, “Kushim (Uruk period)”.
- **Example:** `content/en/period/samarra.md` with its `.cites.json` for the form (it is shorter than this order asks); `content/en/person/`: none in the slice, so the form of an account is that of `content/en/place/samarra.md`.
- **Files that this order writes:** `content/en/period/uruk.md` with its `.cites.json`; the accounts, `content/en/<class>/<slug>.md` with their `.cites.json`; `site/choices.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; `ingest/reports/private-lists.json`. Nothing under `data/` by hand: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/I-11-uruk` from `main`. List the records of the seat by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The years.** Read the row of the seat in `schema/periods.json`, as I-01 wrote it. If a source of the harvest contradicts a limit, change the row with its source and say so in the pull request.
3. **The text of the seat,** as “A seat”, step 2, says. It must tell, each with a source: the size of the city and who measured it; the houses of the gods at Eanna; the seals and the first tablets: counts of grain, beer and people; the name Kushim, and that nobody knows whether it was a person or an office; the vase of Warka: what it shows, that it was taken in 2003 and came back, in one line with a source; that the tablets do not say who ruled; what came next: many cities.
4. **Names that must have a page** (the Q numbers and labels were read in the harvest on 26 December 2026). Persons: Kushim Q28220082. Works, states and things: Uruk period Q731494, Jemdet Nasr period Q428101, Warka Vase Q656070. Places and monuments belong to I-20 to I-24. A name that has no record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number, for a work, a state or a place; for a person or an event only the number of those that are missing.
5. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
6. **Who ruled here.** Build, open `/seat/uruk/`, and compare the list of rulers with the sources: the order, the years, nobody twice, nobody missing who has a record. A wrong one is repaired as “A repair of a record” says.
7. Look at the block “At the same time” and at the catchlines: *Next in this series* leads to the next seat, *Next here* to the next dated record of the same city. Write one row in `beside` of `site/choices.json` with its clause. Read the page aloud once against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year comes from the table of the concept.
- The looting of 2003 is told in I-55. Here stands one dated line, and the link once that page is read.
- A number of inhabitants has its counter and its method.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a source says who ruled Uruk in these centuries.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 500-800 content/en/period/uruk.md` | 500 to 800; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 8/4 content/en/period/uruk.md` | 8 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py accounts I-11`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names I-11`, after the build | 0 without a page and without a row or a number in `docs/work-orders/QUESTIONS.md` |
| `test -f dist/seat/uruk/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; accounts written; how many names are not in the import.
