# I-19d · Seat 14: Ctesiphon, Hatra and al-Hira

| | |
|---|---|
| Museum | The Catchline, the museum of Iraq (`amado2k5/iraq-museum`) |
| Needs | I-09 |
| May run beside | every other order of group B; it shares `site/choices.json`, `content/reviews/pages.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 25 to 45 accounts. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | no |

## Goal

The page at `/seat/ctesiphon/` tells of nearly eight centuries: Parthian and Sasanian kings on the Tigris, an Arab city in the steppe, Arab kings at al-Hira, and schools of Jews, Christians and followers of Mani.

## Read

- “A seat”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.0, 2.8, 2.9 and 2.14; `docs/engineering/01-concept.md`, sections 4 and 10.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/ctesiphon` of `schema/periods.json`; every record whose seat it is, in the classes `state`, `person`, `event`, `work`, `object`, `group`, `topic`.
- **Sources, in the order in which they are opened.** Books in the harvest, at `$MUSEUM_RAW/books-public-domain/archive-org/<id>/`: G. Rawlinson, The sixth great oriental monarchy: Parthia (1873), `dli.ministry.06363`; A. Christensen, L'empire des Sassanides (1907), `lempiredessassa00chrigoog`; T. Nöldeke, Geschichte der Perser und Araber zur Zeit der Sasaniden, aus der Chronik des Tabari (187, `india.history.resource.87033`; G. Rothstein, Die Dynastie der Lahmiden in al-Hira (1899), `diedynastiederla00rothuoft`; W. Andrae, Hatra, vol. 1 (1908), `bub_gb_ANg4AQAAMAAJ`; Ammianus Marcellinus, The Roman history, tr. C. D. Yonge (1902), `romanhistoryofam00ammiuoft`; J. Labourt, Le christianisme dans l'empire perse sous la dynastie sassanide (1904), `lechristianisme00labogoog`; O. Braun, Das Buch der Synhados (Synodicon orientale) (1900), `DasBuchDerSynhados`; J. A. Montgomery, Aramaic incantation texts from Nippur (1913), `aramaicincantati00montuoft`. Articles: on the Christians of al-Hira, `texts/articles/iraqi-journals/hira-christians.pdf`; Sefaria, the Epistle of Rav Sherira Gaon, `texts/sefaria/`. Articles of the English Wikipedia, each with its revision: “Ctesiphon”, “Hatra”, “Lakhmid kingdom”, “Church of the East”, “Talmudic academies in Babylonia”, “Mani (prophet)”.
- **Example:** `content/en/period/samarra.md` with its `.cites.json` for the form (it is shorter than this order asks); `content/en/person/`: none in the slice, so the form of an account is that of `content/en/place/samarra.md`.
- **Files that this order writes:** `content/en/period/ctesiphon.md` with its `.cites.json`; the accounts, `content/en/<class>/<slug>.md` with their `.cites.json`; `site/choices.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; `ingest/reports/private-lists.json`. Nothing under `data/` by hand: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/I-19d-ctesiphon` from `main`. List the records of the seat by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The years.** Read the row of the seat in `schema/periods.json`, as I-01 wrote it. If a source of the harvest contradicts a limit, change the row with its source and say so in the pull request.
3. **The text of the seat,** as “A seat”, step 2, says. It must tell, each with a source: the Parthian kings, and Rome's armies at the gates; Hatra, its gods and its inscriptions in its own Aramaic; the Sasanian kings, the arch of Ctesiphon; the academies of Sura, Pumbedita and Nehardea, where the Babylonian Talmud grew; the Church of the East and its synods; Mani, born in this land; the Lakhmid kings, the poets at their court and the monasteries of al-Hira; bowls with writing against harm, in several kinds of Aramaic; the army of the Muslims at al-Qadisiyyah and in Ctesiphon.
4. **Names that must have a page** (the Q numbers and labels were read in the harvest on 26 December 2026). Persons: Mithridates I of Parthia Q312442, Surena Q470523, Mani Q203922, Khosrow I Q207381, Khosrow II Q212732, Boran Q271300, Samuel of Nehardea Q723557, Abba Arika Q305760, Rav Ashi Q742620, Aphrahat Q434222, Narsai Q1370608, Abraham the Great of Kashkar Q330893, Al-Mundhir III ibn al-Nu'man Q220605, Al-Nu'man III ibn al-Mundhir Q1283070, Adi ibn Zayd Q12224537. Events: Battle of Ctesiphon Q4870814, Battle of Ctesiphon Q2671354, Battle of Ctesiphon Q767124, Battle of Nineveh Q755966, Battle of Dhu Qar Q2888408, Fall of Hatra Q63433401, Battle of Hira Q2599625, Battle of the Bridge Q2067496, Battle of al-Qadisiyyah Q836844. Works, states and things: Parthian Empire Q1986139, Sasanian Empire Q83891, Lakhmids Q943191, Kingdom of Araba Q6412538, Adiabene Q149747, Aramaic of Hatra Q3832926. Places and monuments belong to I-20 to I-24. A name that has no record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number, for a work, a state or a place; for a person or an event only the number of those that are missing.
5. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
6. **Who ruled here.** Build, open `/seat/ctesiphon/`, and compare the list of rulers with the sources: the order, the years, nobody twice, nobody missing who has a record. A wrong one is repaired as “A repair of a record” says.
7. Look at the block “At the same time” and at the catchlines: *Next in this series* leads to the next seat, *Next here* to the next dated record of the same city. Write one row in `beside` of `site/choices.json` with its clause. Read the page aloud once against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year comes from the table of the concept.
- The conquest is told in the words of the frames, section 2: “the army of the Muslims took”, never “liberated” or “fell to”. Al-Baladhuri and al-Tabari wrote two centuries later: the page says so.
- The damage to Hatra since 2014 belongs to I-52: one dated line and the link once that page is read.
- No Companion is depicted.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a rabbi or a bishop has two sets of dates and neither source explains the other.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 500-800 content/en/period/ctesiphon.md` | 500 to 800; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 8/4 content/en/period/ctesiphon.md` | 8 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py accounts I-19d`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names I-19d`, after the build | 0 without a page and without a row or a number in `docs/work-orders/QUESTIONS.md` |
| `test -f dist/seat/ctesiphon/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; accounts written; how many names are not in the import.
