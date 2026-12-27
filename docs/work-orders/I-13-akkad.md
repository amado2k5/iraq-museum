# I-13 · Seat 4: Akkad

| | |
|---|---|
| Museum | The Catchline, the museum of Iraq (`amado2k5/iraq-museum`) |
| Needs | I-09 |
| May run beside | every other order of group B; it shares `site/choices.json`, `content/reviews/pages.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 8 to 20 accounts. One tension card. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | yes: one fresh reader for the card, with its sources open; a second, on another model when possible, reads it again |

## Goal

The page at `/seat/akkad/` tells of the kings of Akkad and of a city that nobody has found. The card “Where was Akkad” shows each proposed site with its evidence.

## Read

- “A seat”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.0, 2.8, 2.9 and 2.14; `docs/engineering/01-concept.md`, sections 4 and 10.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/akkad` of `schema/periods.json`; every record whose seat it is, in the classes `state`, `person`, `event`, `work`, `object`, `group`, `topic`.
- **Sources, in the order in which they are opened.** Books in the harvest, at `$MUSEUM_RAW/books-public-domain/archive-org/<id>/`: L. W. King, A history of Sumer and Akkad (1910), `historyofsumerak00kinguoft`; L. W. King, Chronicles concerning early Babylonian kings, vol. 1 (1907), `chroniclesconcer01king`; L. W. King, Chronicles concerning early Babylonian kings, vol. 2 (1907), `chroniclesconcer02king`; I. M. Price, The great cylinder inscriptions A and B of Gudea, part 1 (1899), `greatcylinderins01pricuoft`; I. M. Price, The great cylinder inscriptions A and B of Gudea, part 2 (1899), `greatcylinderins02pricuoft`; L. Legrain, Royal inscriptions and fragments from Nippur and Babylon (1926), `royalinscription00legr`. Articles of the English Wikipedia, each with its revision: “Akkad (city)”, “Akkadian Empire”, “Sargon of Akkad”, “Enheduanna”, “Naram-Sin of Akkad”, “Gudea”.
- **Example:** `content/en/period/samarra.md` with its `.cites.json` for the form (it is shorter than this order asks); `content/en/person/`: none in the slice, so the form of an account is that of `content/en/place/samarra.md`.
- **Files that this order writes:** `content/en/period/akkad.md` with its `.cites.json`; the accounts, `content/en/<class>/<slug>.md` with their `.cites.json`; `site/choices.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; `ingest/reports/private-lists.json`; `content/tensions/where-was-akkad.json`; `cards` of `site/choices.json`; `content/reviews/pages.json`. Nothing under `data/` by hand: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/I-13-akkad` from `main`. List the records of the seat by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The years.** Read the row of the seat in `schema/periods.json`, as I-01 wrote it. If a source of the harvest contradicts a limit, change the row with its source and say so in the pull request.
3. **The text of the seat,** as “A seat”, step 2, says. It must tell, each with a source: Sargon, with the later legends told as later; Enheduanna, his daughter, at Ur, and what is debated about the poems under her name; Naram-Sin, whose name stands beside the sign for a god; the Akkadian language on tablets; that the city is known from texts alone; the end of the dynasty and the Gutians, as later texts judge them; Gudea of Lagash, who built after them.
4. **Names that must have a page** (the Q numbers and labels were read in the harvest on 26 December 2026). Persons: Sargon of Akkad Q199461, Enheduanna Q232505, Naram-Sin of Akkad Q297506, Gudea Q310336. Works, states and things: Akkadian Empire Q4461035, Akkadian Q35518, Head of an Akkadian Ruler (Sargon, King of Akkad) Q6035565, Gutian dynasty of Sumer Q1064034. Places and monuments belong to I-20 to I-24. A name that has no record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number, for a work, a state or a place; for a person or an event only the number of those that are missing.
5. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
6. **The tension card,** `content/tensions/where-was-akkad.json`, in the shape of “The readings of a tension card”. `question`: “Where was the city of Akkad?” `agreed`: tablets of many centuries name the city; no dig has found it; Akkad (city) Q150996 has no sure position. `readings`: one for each site that a source proposes, `label` `Academic debate`, `says` the evidence in one or two sentences, `sources` its own. `open`: what would settle it, for example a text found in place. It stands on the page of the seat through `cards` of `site/choices.json`: `"period/akkad": "where-was-akkad"`. The sources are the article “Akkad (city)” and the studies it cites that can be opened; a study known through the article alone is given so.
7. **Who ruled here.** Build, open `/seat/akkad/`, and compare the list of rulers with the sources: the order, the years, nobody twice, nobody missing who has a record. A wrong one is repaired as “A repair of a record” says.
8. Look at the block “At the same time” and at the catchlines: *Next in this series* leads to the next seat, *Next here* to the next dated record of the same city. Write one row in `beside` of `site/choices.json` with its clause. Then the second reader reads, and what is found is repaired.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year comes from the table of the concept.
- No drought and no single cause is given for the end of Akkad without the study that says it and those who doubt it.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a source of the last ten years says that the city has been found.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 500-800 content/en/period/akkad.md` | 500 to 800; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 8/4 content/en/period/akkad.md` | 8 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py accounts I-13`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names I-13`, after the build | 0 without a page and without a row or a number in `docs/work-orders/QUESTIONS.md` |
| `test -f dist/seat/akkad/index.html && echo there` | there |
| `node .engine/bin/museum.ts check second-reader` | passes, and names neither the page nor the card as unread |
| `python3 -I docs/work-orders/proof.py cards where-was-akkad` | two readings or more, each with a source; the labels of the frames |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; accounts written; how many names are not in the import. The sites on the card, each with its source.
