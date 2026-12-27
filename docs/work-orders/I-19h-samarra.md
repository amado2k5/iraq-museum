# I-19h · Seat 18: Samarra

| | |
|---|---|
| Museum | The Catchline, the museum of Iraq (`amado2k5/iraq-museum`) |
| Needs | I-09 |
| May run beside | every other order of group B; it shares `site/choices.json`, `content/reviews/pages.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 10 to 20 accounts. The slice wrote the text (four paragraphs), the framed page and its card. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | no |

## Goal

The page at `/seat/samarra/`, which the first slice began, gets its full length, and the people, books and events of these 56 years have their accounts.

## Read

- “A seat”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.0, 2.8, 2.9 and 2.14; `docs/engineering/01-concept.md`, sections 4 and 10.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/samarra` of `schema/periods.json`; every record whose seat it is, in the classes `state`, `person`, `event`, `work`, `object`, `group`, `topic`.
- **Sources, in the order in which they are opened.** Books in the harvest, at `$MUSEUM_RAW/books-public-domain/archive-org/<id>/`: al-Tabari, Tarikh al-rusul wa-al-muluk (Annales), ed. M. J. de Goeje et al., Leiden 1879-1901, Toron, `tarkhalrusulwaal11abaruoft`; al-Tabari, Tarikh al-rusul wa-al-muluk (Annales), ed. M. J. de Goeje et al., Leiden 1879-1901, Toron, `tarkhalrusulwaal12abaruoft`; F. Sarre and E. Herzfeld, Archäologische Reise im Euphrat- und Tigris-Gebiet, vol. 1 (1911), `archaologischere01sarr`; F. Sarre and E. Herzfeld, Archäologische Reise im Euphrat- und Tigris-Gebiet, vol. 2 (1911), `archaologischere02sarr`; al-Mas'udi, Les prairies d'or, vol. 3 (1864), `lesprairiesdor03masuuoft`; Ibn Khallikan, Biographical dictionary, tr. de Slane, vol. 1 (1843), `india.history.resource.41158`. Articles: on the glass of Samarra, `articles/pmc/PMC6104971/`. Articles of the English Wikipedia, each with its revision: “Samarra”, “Anarchy at Samarra”, “Zanj Rebellion”, “Al-Askari Shrine”.
- `content/en/period/samarra.md`, `content/en/place/samarra.md`, `content/en/story/a-wall-in-pieces.md` and `content/en/event/the-finds-of-samarra.md` of the slice.
- **Example:** `content/en/period/samarra.md` with its `.cites.json` for the form (it is shorter than this order asks); `content/en/person/`: none in the slice, so the form of an account is that of `content/en/place/samarra.md`.
- **Files that this order writes:** `content/en/period/samarra.md` with its `.cites.json`; the accounts, `content/en/<class>/<slug>.md` with their `.cites.json`; `site/choices.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; `ingest/reports/private-lists.json`. Nothing under `data/` by hand: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/I-19h-samarra` from `main`. List the records of the seat by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The years.** Read the row of the seat in `schema/periods.json`, as I-01 wrote it. If a source of the harvest contradicts a limit, change the row with its source and say so in the pull request.
3. **The text of the seat,** as “A seat”, step 2, says. It must tell, each with a source: what the slice tells: the founding, the mosque, the glass, the return; the plan of a city of about fifty kilometres along the river, measured from the air; the guard of Turkish soldiers, and the four caliphs of the nine years after 861; al-Jahiz, al-Kindi and Hunayn ibn Ishaq, who worked in these years; the imams Ali al-Hadi and Hasan al-Askari, who lived and were buried here, in dates; the revolt in the marshes that began in 869, told with the people who worked the salt land; what came next: Baghdad again.
4. **Names that must have a page** (the Q numbers and labels were read in the harvest on 26 December 2026). Persons: Al-Jahiz Q293497, Al-Kindi Q179759, Hunayn ibn Ishaq Q503130, Ali al-Hadi Q315377, Hasan al-Askari Q315920. Events: Zanj Rebellion Q759988. Places and monuments belong to I-20 to I-24. A name that has no record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number, for a work, a state or a place; for a person or an event only the number of those that are missing.
5. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
6. **Who ruled here.** Build, open `/seat/samarra/`, and compare the list of rulers with the sources: the order, the years, nobody twice, nobody missing who has a record. A wrong one is repaired as “A repair of a record” says.
7. Look at the block “At the same time” and at the catchlines: *Next in this series* leads to the next seat, *Next here* to the next dated record of the same city. Write one row in `beside` of `site/choices.json` with its clause. Read the page aloud once against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year comes from the table of the concept.
- The four paragraphs of the slice stand; you add, and change a sentence only when a source contradicts it.
- The finds abroad have their framed page: a link, and nothing told twice.
- The attacks of 2006 and 2007 on the shrine belong to I-52: one dated line without a name, and the link once that page is read.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a source gives the people of the Zanj Rebellion one origin alone.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 500-800 content/en/period/samarra.md` | 500 to 800; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 8/4 content/en/period/samarra.md` | 8 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py accounts I-19h`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names I-19h`, after the build | 0 without a page and without a row or a number in `docs/work-orders/QUESTIONS.md` |
| `test -f dist/seat/samarra/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; accounts written; how many names are not in the import.
