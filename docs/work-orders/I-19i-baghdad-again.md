# I-19i · Seat 19: Baghdad again

| | |
|---|---|
| Museum | The Catchline, the museum of Iraq (`amado2k5/iraq-museum`) |
| Needs | I-09 |
| May run beside | every other order of group B; it shares `site/choices.json`, `content/reviews/pages.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 40 to 70 accounts: the longest list of persons. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | no |

## Goal

The page at `/seat/baghdad-again/` tells of 366 years in which caliphs sat in Baghdad while Buyids and Seljuks often held the power, and of the scholars and artisans who worked there and at Mosul and Erbil.

## Read

- “A seat”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.0, 2.8, 2.9 and 2.14; `docs/engineering/01-concept.md`, sections 4 and 10.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/baghdad-again` of `schema/periods.json`; every record whose seat it is, in the classes `state`, `person`, `event`, `work`, `object`, `group`, `topic`.
- **Sources, in the order in which they are opened.** Books in the harvest, at `$MUSEUM_RAW/books-public-domain/archive-org/<id>/`: G. Le Strange, Baghdad during the Abbasid caliphate (1900), `bub_gb_rdcoAAAAYAAJ`; al-Tanukhi, The table-talk of a Mesopotamian judge, tr. D. S. Margoliouth (1922), `tabletalkofmesop00tanu`; H. F. Amedroz and D. S. Margoliouth (eds.), The eclipse of the Abbasid caliphate, one volume (number, `eclipseofabbasid00ameduoft`; The eclipse of the Abbasid caliphate, one volume (number not in the catalogue record) (1920), `eclipseofabbasid01ameduoft`; Ibn Jubayr, Rihla, ed. W. Wright and M. J. de Goeje (1907), `travelsofibnjuba05ibnjuoft`; L. Massignon, La passion d'al-Hosayn ibn Mansour al-Hallaj, vol. 2 (1922), `lapassiondalhosa02massuoft`; al-Hallaj, Kitab al-Tawasin, ed. L. Massignon (1913), `kitbalawsn00usaiuoft`; al-Hariri of Basra, The assemblies, tr. Chenery and Steingass (1898), `assembliesofalha00hari`; Yaqut, Mu'jam al-buldan (Jacut's geographisches Wörterbuch), ed. F. Wüstenfeld, vol. 1 (1866), `jacutsgeographis0001ferd`; Saadia Gaon, Oeuvres complètes, ed. J. Derenbourg, vol. 1 (1893), `oeuvrescomplte01saaduoft`; Ibn al-Nadim, Kitab al-Fihrist, ed. G. Flügel (1871), `kitabalfihrist00ibna`. Articles: on the hospital and the monuments of Baghdad, `texts/articles/iraqi-journals/baghdad-monument.pdf`. Articles of the English Wikipedia, each with its revision: “Baghdad”, “Buyid dynasty”, “Seljuk Empire”, “Siege of Baghdad”, “Al-Hallaj”, “Mosul”.
- **Example:** `content/en/period/samarra.md` with its `.cites.json` for the form (it is shorter than this order asks); `content/en/person/`: none in the slice, so the form of an account is that of `content/en/place/samarra.md`.
- **Files that this order writes:** `content/en/period/baghdad-again.md` with its `.cites.json`; the accounts, `content/en/<class>/<slug>.md` with their `.cites.json`; `site/choices.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; `ingest/reports/private-lists.json`. Nothing under `data/` by hand: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/I-19i-baghdad-again` from `main`. List the records of the seat by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The years.** Read the row of the seat in `schema/periods.json`, as I-01 wrote it. If a source of the harvest contradicts a limit, change the row with its source and say so in the pull request.
3. **The text of the seat,** as “A seat”, step 2, says. It must tell, each with a source: who held the power: the Buyids from 945, the Seljuks from 1055, and the caliph al-Nasir; the hospitals, the schools, the paper market; al-Tabari, al-Khatib al-Baghdadi and the art of the chain of names; the trial of al-Hallaj, with the voices for and against him; the hand of Ibn Muqla and Ibn al-Bawwab; Saadia Gaon and the heads of the Jewish academies; Christians at the court; the rulers of Mosul and Erbil, al-Jazari's machines, and Ibn al-Athir; the Kurdish and the Arab families who ruled in the north and the middle; the siege of 1258: the numbers of the dead with who gave them, and what is debated about the books.
4. **Names that must have a page** (the Q numbers and labels were read in the harvest on 26 December 2026). Persons: Thābit ibn Qurra Q250568, Muhammad ibn Jarir al-Tabari Q192124, Mansur Al-Hallaj Q172862, Junayd of Baghdad Q735601, Ahmad ibn Fadlan Q200947, Ibn Muqla Q974105, Saadia Gaon Q328748, Al-Mutanabbi Q284542, Farabi Q160460, Ibn al-Nadim Q1384613, Ibn al-Haytham Q11104, Ibn al-Bawwab Q3133618, Al-Mawardi Q335635, Al-Khatib al-Baghdadi Q557961, Nizam al-Mulk Q298427, Abu al-Hariri Q286097, Abdul Qadir Gilani Q307365, Adi ibn Musafir Q982406, al-Jazari Q81627, Ibn al-Athir Q334854, Gökböri Q18639250, Al-Nasir Q284750, Al-Mustansir Q293545, Al-Musta'sim Q293454, Abd al-Latif al-Baghdadi Q307277. Events: Battle of the Marshes Q1788937, Qarmatian invasion of Iraq Q111329728, Siege of Baghdad (1136) Q105275820, Siege of Baghdad (1157) Q7509844, Siege of Baghdad Q369560. Works, states and things: Buyid dynasty Q273874, Uqaylid dynasty Q1760404, Kitab al-Aghani Q2476995, Book of Roads and Kingdoms Q2590941, Encyclopedia of the Brethren of Purity Q5375730. Places and monuments belong to I-20 to I-24. A name that has no record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number, for a work, a state or a place; for a person or an event only the number of those that are missing.
5. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
6. **Who ruled here.** Build, open `/seat/baghdad-again/`, and compare the list of rulers with the sources: the order, the years, nobody twice, nobody missing who has a record. A wrong one is repaired as “A repair of a record” says.
7. Look at the block “At the same time” and at the catchlines: *Next in this series* leads to the next seat, *Next here* to the next dated record of the same city. Write one row in `beside` of `site/choices.json` with its clause. Read the page aloud once against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year comes from the table of the concept.
- The number of the dead of 1258 has always its writer and his year.
- “The river ran black with ink” is a later story: it stands with its writer or not at all.
- Adi ibn Musafir has an account by dates and places; what he is to the Yazidis stands on their page (I-30a).

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a school or a saint of this time is claimed by two traditions in words that cannot both stand: it goes to I-54b.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 500-800 content/en/period/baghdad-again.md` | 500 to 800; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 8/4 content/en/period/baghdad-again.md` | 8 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py accounts I-19i`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names I-19i`, after the build | 0 without a page and without a row or a number in `docs/work-orders/QUESTIONS.md` |
| `test -f dist/seat/baghdad-again/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; accounts written; how many names are not in the import.
