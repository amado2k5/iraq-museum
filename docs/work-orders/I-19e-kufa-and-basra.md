# I-19e · Seat 15: Kufa and Basra

| | |
|---|---|
| Museum | The Catchline, the museum of Iraq (`amado2k5/iraq-museum`) |
| Needs | I-09 |
| May run beside | every other order of group B; it shares `site/choices.json`, `content/reviews/pages.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 15 to 30 accounts. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | yes: one fresh reader, who looks only whether a sentence takes a side between the schools |

## Goal

The page at `/seat/kufa-and-basra/` tells how two camps became cities, how a caliph ruled from Kufa, and how grammar and law were first taught here. Sunni and Shi'i readers meet the same dated facts.

## Read

- “A seat”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.0, 2.8, 2.9 and 2.14; `docs/engineering/01-concept.md`, sections 4 and 10.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/kufa-and-basra` of `schema/periods.json`; every record whose seat it is, in the classes `state`, `person`, `event`, `work`, `object`, `group`, `topic`.
- **Sources, in the order in which they are opened.** Books in the harvest, at `$MUSEUM_RAW/books-public-domain/archive-org/<id>/`: al-Baladhuri, Futuh al-buldan, tr. P. K. Hitti, vol. 1 (1916), `originsofislamic01albauoft`; al-Baladhuri, Futuh al-buldan, tr. F. C. Murgotten, vol. 2 (1924), `originsofislamic02albauoft`; Ibn Sa'd, Biographien (Tabaqat), vol. 6, ed. Sachau et al. (1905), `biographienmuham06ibnsuoft`; G. Weil, Die grammatischen Schulen von Kufa und Basra (1913), `diegrammatischen00weiluoft`; al-Dinawari, Kitab al-Akhbar al-tiwal, ed. Guirgass (1888), `kitabalakhbaralt00ahmauoft`; al-Mubarrad, al-Kamil, ed. W. Wright, vol. 1 (1874), `kamilofelmubarra01mubauoft`; W. Andrae, Hatra (1908-12), `bub_gb_a9wsAAAAYAAJ`. Articles of the English Wikipedia, each with its revision: “Kufa”, “Basra”, “Rashidun Caliphate”, “Kufic script”.
- **Example:** `content/en/period/samarra.md` with its `.cites.json` for the form (it is shorter than this order asks); `content/en/person/`: none in the slice, so the form of an account is that of `content/en/place/samarra.md`.
- **Files that this order writes:** `content/en/period/kufa-and-basra.md` with its `.cites.json`; the accounts, `content/en/<class>/<slug>.md` with their `.cites.json`; `long` of its own row in `schema/periods.json` and one sentence more in its `src.start.note`, and `data/period/` by `ingest base`; `site/choices.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; `ingest/reports/private-lists.json`. Nothing under `data/` by hand: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/I-19e-kufa-and-basra` from `main`. List the records of the seat by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The years.** Read the row of the seat in `schema/periods.json`, as I-01 wrote it. If a source of the harvest contradicts a limit, change the row with its source and say so in the pull request.
3. **The text of the seat,** as “A seat”, step 2, says. It must tell, each with a source: the founding of both cities, with the sources and their years; the canals, the mosque and the quarters by tribe; the caliph Ali at Kufa from 656 to 661, in dates and places; the battles of the Camel, of Siffin (in today's Syria) and of Nahrawan, in one line each; Karbala in 680: one line, and the link once I-54b is merged; al-Mukhtar; the Zubayrids; Ziyad and the governors; the beginnings of grammar, of the Kufic hand and of the reading of the Qur'an; Hasan al-Basri, Rabia, and the poets.
4. **Names that must have a page** (the Q numbers and labels were read in the harvest on 26 December 2026). Persons: Alī ibn Abī Ṭālib Q39619, Husayn ibn Ali Q112128, Mughira ibn Shu'ba Q1050575, Abu Musa al-Ash'ari Q335170, Ziyad ibn Abihi Q207016, Al-Mukhtar Q141317, Abu al-Aswad al-Du'ali Q337029, Hasan al-Basri Q293500, Ibn Sirin Q2620027, Al-Farazdaq Q591558, Rabia of Basri Q256506, Al-Khalil ibn Ahmad al-Farahidi Q293515, Wasil ibn Ata Q3478100, Abū Ḥanīfa Q190896. Events: Battle of Jalula Q2700721, Battle of the Camel Q1133574, First Fitna Q1417059, Battle of Nahrawan Q2484843, Second Fitna Q3769089. Places and monuments belong to I-20 to I-24. A name that has no record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number, for a work, a state or a place; for a person or an event only the number of those that are missing.
5. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
6. **Rule from outside, said once.** `docs/engineering/03-information-architecture.md`, sections 2.8 and 2.9: the first sentence of the seat says it and names the city; there is no fixed line, no block and no key in `site/choices.json`. Write `long` of the seat's own row in `schema/periods.json`: “In this time two camps of the Muslim armies grew into cities, and the caliphs sat first at Medina, then at Kufa with Ali, then at Damascus; Medina and Damascus lie outside today's Iraq.” Cities: Medina, Damascus. Open the articles “Rashidun Caliphate” and “Umayyad Caliphate” of the English Wikipedia, read that it says so, and add one sentence to `src.start.note` of the row, with its title and the number of the revision that you read. What stands in that note stays: it is the proof of the year, and the page of the seat prints it. The row gets no new key. The text of the seat cites the same: `{cite:wikipedia-en <title>, revision <number>}`. If it says otherwise, write what it says. The first sentence of the text says the same in its own words. Then `node .engine/bin/museum.ts ingest base`. `/seat/` prints the first sentence by itself.
7. **Who ruled here.** Build, open `/seat/kufa-and-basra/`, and compare the list of rulers with the sources: the order, the years, nobody twice, nobody missing who has a record. A wrong one is repaired as “A repair of a record” says.
8. Look at the block “At the same time” and at the catchlines: *Next in this series* leads to the next seat, *Next here* to the next dated record of the same city. Write one row in `beside` of `site/choices.json` with its clause. Then the second reader reads, and what is found is repaired.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year comes from the table of the concept.
- The succession, Karbala, the shrine cities and the schools are under a frame (kind F): this page has dates and links, and no account of them. No word praises or blames a side.
- `person` records of 'Ali, al-Husayn and every Companion have no picture; the honorific comes from the engine and is not typed.
- The Umayyads and their governors are judged by no sentence of the museum: “al-Tabari writes”.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- an early source and a later one of the other school give two versions of a deed: it goes to I-54b, and does not stand here.

## Done when

| Command | Result |
|---|---|
| `python3 -I -c "import json;print([c['long'].split('. ')[0] for c in json.load(open('schema/periods.json'))['chapters'] if c['id']=='period/kufa-and-basra'])"` | the first sentence, with “outside today's Iraq” and the city |
| `python3 -I docs/work-orders/proof.py words 500-800 content/en/period/kufa-and-basra.md` | 500 to 800; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 8/4 content/en/period/kufa-and-basra.md` | 8 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py accounts I-19e`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names I-19e`, after the build | 0 without a page and without a row or a number in `docs/work-orders/QUESTIONS.md` |
| `test -f dist/seat/kufa-and-basra/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; accounts written; how many names are not in the import.
