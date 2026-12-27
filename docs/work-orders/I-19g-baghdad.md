# I-19g · Seat 17: Baghdad

| | |
|---|---|
| Museum | The Catchline, the museum of Iraq (`amado2k5/iraq-museum`) |
| Needs | I-09 |
| May run beside | every other order of group B; it shares `site/choices.json`, `content/reviews/pages.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 25 to 50 accounts. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | no |

## Goal

The page at `/seat/baghdad/` tells of the round city that al-Mansur founded, of the people who came there and of the books they translated.

## Read

- “A seat”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.0, 2.8, 2.9 and 2.14; `docs/engineering/01-concept.md`, sections 4 and 10.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/baghdad` of `schema/periods.json`; every record whose seat it is, in the classes `state`, `person`, `event`, `work`, `object`, `group`, `topic`.
- **Sources, in the order in which they are opened.** Books in the harvest, at `$MUSEUM_RAW/books-public-domain/archive-org/<id>/`: G. Le Strange, Baghdad during the Abbasid caliphate (1900), `bub_gb_rdcoAAAAYAAJ`; G. Le Strange, The lands of the eastern caliphate (1905), `landsofeasternca00lest`; Ibn Abi Tahir Tayfur, Kitab Baghdad, ed. and tr. H. Keller (1908), `ibn-abi-tahir-Tayfur-tarikh-baghdad-german`; al-Ya'qubi, Kitab al-Buldan, ed. Juynboll (1861), `kitabalbuldan00yaquuoft`; Ibn al-Nadim, Kitab al-Fihrist, ed. G. Flügel (1871), `kitabalfihrist00ibna`; al-Mas'udi, Les prairies d'or, ed. and tr. Barbier de Meynard, vol. 1 (1861), `lesprairiesdor01masduoft`; J. Labourt, De Timotheo I, Nestorianorum patriarcha (1904), `detimotheoinesto00labo`. Articles: on Baghdad, `texts/articles/iraqi-journals/baghdad-women.pdf`. Articles of the English Wikipedia, each with its revision: “Round city of Baghdad”, “House of Wisdom”, “Abbasid Caliphate”, “Fourth Fitna”, “Mihna”.
- **Example:** `content/en/period/samarra.md` with its `.cites.json` for the form (it is shorter than this order asks); `content/en/person/`: none in the slice, so the form of an account is that of `content/en/place/samarra.md`.
- **Files that this order writes:** `content/en/period/baghdad.md` with its `.cites.json`; the accounts, `content/en/<class>/<slug>.md` with their `.cites.json`; `site/choices.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; `ingest/reports/private-lists.json`. Nothing under `data/` by hand: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/I-19g-baghdad` from `main`. List the records of the seat by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The years.** Read the row of the seat in `schema/periods.json`, as I-01 wrote it. If a source of the harvest contradicts a limit, change the row with its source and say so in the pull request.
3. **The text of the seat,** as “A seat”, step 2, says. It must tell, each with a source: the place, the plan and the workers of the round city, which lies under today's city and has never been dug; the markets of Karkh; the house of learning: what the sources call it and what is debated about it; translators from Greek, Syriac, Persian and Sanskrit, many of them Christians; al-Khwarizmi; Zubaydah and the pilgrim road; the singers and poets of the court; the war between two brothers and the siege of 812; the trial about the Qur'an, in dates and sources; why the court moved to Samarra.
4. **Names that must have a page** (the Q numbers and labels were read in the harvest on 26 December 2026). Persons: As-Saffah Q252087, Al-Mansur Q31066, Al-Khayzuran Q642283, Zubaidah bint Ja`far Q2388506, Harun al-Rashid Q131002, Al-Amin Q293495, al-Maʾmun Q61056, Abu Nuwas Q5670, Jabir ibn Hayyan Q167852, Musa al-Kazim Q315031, Muḥammad ibn Musa al-Khwarizmi Q9038, Ibrahim al-Mawsili Q2481426, Timothy I Q2709237, Anan ben David Q2296753, Al-Shafi'i Q294281. Events: Siege of Baghdad (812-813) Q7509846. Works, states and things: Abbasid Caliphate Q12536, Abbasids Q4437641. Places and monuments belong to I-20 to I-24. A name that has no record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number, for a work, a state or a place; for a person or an event only the number of those that are missing.
5. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
6. **Who ruled here.** Build, open `/seat/baghdad/`, and compare the list of rulers with the sources: the order, the years, nobody twice, nobody missing who has a record. A wrong one is repaired as “A repair of a record” says.
7. Look at the block “At the same time” and at the catchlines: *Next in this series* leads to the next seat, *Next here* to the next dated record of the same city. Write one row in `beside` of `site/choices.json` with its clause. Read the page aloud once against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year comes from the table of the concept.
- No Thousand and One Nights: no lamps, no harem as a fantasy, no “golden age” as a judgment.
- The seventh and the later imams are told in dates and places; what they are to the Shi'a stands on the page of I-54b.
- Capital from: Wikidata has 763, the concept 762. The page gives the year of the source it cites and says what began in it.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a famous sentence on the House of Wisdom has no source older than the nineteenth century: leave it out and say so.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 500-800 content/en/period/baghdad.md` | 500 to 800; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 8/4 content/en/period/baghdad.md` | 8 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py accounts I-19g`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names I-19g`, after the build | 0 without a page and without a row or a number in `docs/work-orders/QUESTIONS.md` |
| `test -f dist/seat/baghdad/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; accounts written; how many names are not in the import.
