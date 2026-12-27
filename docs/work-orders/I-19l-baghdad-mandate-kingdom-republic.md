# I-19l · Seat 22: Baghdad since 1917; Erbil for the Kurdistan Region

| | |
|---|---|
| Museum | The Catchline, the museum of Iraq (`amado2k5/iraq-museum`) |
| Needs | I-09; I-50a; I-50b; I-50c; I-51; I-52 |
| May run beside | every other order of group B; it shares `site/choices.json`, `content/reviews/pages.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 20 to 40 accounts, none of them of a subject under a frame. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | yes: two fresh readers for the whole page, because it touches six frames |

## Goal

The page at `/seat/baghdad-mandate-kingdom-republic/` tells how the state of Iraq came to be, what was built, written and sung in it, and which subjects have pages of their own, read by two readers.

## Read

- “A seat”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.0, 2.8, 2.9 and 2.14; `docs/engineering/01-concept.md`, sections 4 and 10.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.
- `docs/engineering/05-editorial-frames.md`, whole.

## Inputs

- The record `period/baghdad-mandate-kingdom-republic` of `schema/periods.json`; every record whose seat it is, in the classes `state`, `person`, `event`, `work`, `object`, `group`, `topic`.
- **Sources, in the order in which they are opened.** Books in the harvest, at `$MUSEUM_RAW/books-public-domain/archive-org/<id>/`: G. L. Bell, Review of the civil administration of Mesopotamia (1920), `reviewofciviladm00iraqrich`; Report on Iraq administration, October 1920-March 1922, `iraq-administration-1920-1922`; Report on the administration of Iraq, 1920-1927 (1928), `report-admin-iraq-1920-27`; A. Haldane, The insurrection in Mesopotamia, 1920 (1922), `insurrection-mesopotamia`; Treaty between the United Kingdom and Iraq (1927), `treaty-united-kingdom-and-iraq`; Rafa'il Butti, al-Adab al-'asri fi al-'Iraq al-'Arabi, vol. 1 (Cairo 1923), `in.ernet.dli.2015.361370`; Iraq, Law no. 58 of 1927 on the administration of the provinces (liwa's), `iraq-1927-law-58-idara-aliwat`; read and cite only; US Department of State, Iraq social matters: Assyrians, Kurds, Zionism (1943), `iraq-social-matters`. Articles: the press of the revolt of 1920, `texts/articles/iraqi-journals/revolt-press.pdf`; Iraqi maqam, `texts/articles/iraqi-journals/iraqi-maqam.pdf`; the oud, `texts/articles/iraqi-journals/iraqi-oud.pdf`; the poet al-Sayyab, `texts/articles/iraqi-journals/sayyab-rain.pdf`; the constitutions, `modern/law/constitutions/`, and the treaties, `modern/law/treaties/`. Articles of the English Wikipedia, each with its revision: “Mandatory Iraq”, “Kingdom of Iraq”, “Iraqi revolt of 1920”, “14 July Revolution”, “Kurdistan Region”, “Nazik al-Malaika”.
- **Example:** `content/en/period/samarra.md` with its `.cites.json` for the form (it is shorter than this order asks); `content/en/person/`: none in the slice, so the form of an account is that of `content/en/place/samarra.md`.
- **Files that this order writes:** `content/en/period/baghdad-mandate-kingdom-republic.md` with its `.cites.json`; the accounts, `content/en/<class>/<slug>.md` with their `.cites.json`; `long` of its own row in `schema/periods.json` and one sentence more in its `src.start.note`, and `data/period/` by `ingest base`; `site/choices.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; `ingest/reports/private-lists.json`. Nothing under `data/` by hand: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/I-19l-baghdad-mandate-kingdom-republic` from `main`. List the records of the seat by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The years.** Read the row of the seat in `schema/periods.json`, as I-01 wrote it. If a source of the harvest contradicts a limit, change the row with its source and say so in the pull request.
3. **The text of the seat,** as “A seat”, step 2, says. It must tell, each with a source: the British army in Baghdad in 1917, the revolt of 1920, the Mandate; the kings from 1921 to 1958, and the treaty of 1930; oil at Kirkuk in 1927; the law on antiquities and the Iraq Museum; poets, painters, singers, the first woman lawyers and doctors; 14 July 1958 in dates and in the neutral words of the frames; the republics, in the words “the government of …” and by dates; Erbil: the Kurdistan Region in the constitution of 2005; the painful subjects, one line each, with a link once their pages are read.
4. **Names that must have a page** (the Q numbers and labels were read in the harvest on 26 December 2026). Persons: Gertrude Bell Q231360, Faisal I of Iraq Q212486, Ghazi of Iraq Q314784, Abd Al-Rahman Al-Gillani Q2464750, Jamil Sidqi al-Zahawi Q4115227, Maarouf Al Rasafi Q4164543, Jafar al-Askari Q2529157, Dildar Q983114, Lady Adela Q6469909. Works, states and things: Mandatory Iraq Q146720, Kingdom of Iraq Q149805, Arab Federation Q146713, First Republic of Iraq Q3041595, Second Iraqi Republic Q132690253, Coalition Provisional Authority Q965174, Iraq Q796, Kurdistan Region of Iraq Q205047. Places and monuments belong to I-20 to I-24. A name that has no record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number, for a work, a state or a place; for a person or an event only the number of those that are missing.
5. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
6. **Rule from outside, said once.** `docs/engineering/03-information-architecture.md`, sections 2.8 and 2.9: the first sentence of the seat says it and names the city; there is no fixed line, no block and no key in `site/choices.json`. Write `long` of the seat's own row in `schema/periods.json`: “In this time Baghdad became the capital of the state of Iraq, which was under a British mandate, answerable to London, outside today's Iraq, until 1932; and Erbil became the seat of the Kurdistan Region.” Cities: London, for the years of the mandate alone, with both years from the source. Open the article “Mandatory Iraq” of the English Wikipedia, read that it says so, and add one sentence to `src.start.note` of the row, with its title and the number of the revision that you read. What stands in that note stays: it is the proof of the year, and the page of the seat prints it. The row gets no new key. The text of the seat cites the same: `{cite:wikipedia-en <title>, revision <number>}`. If it says otherwise, write what it says. The first sentence of the text says the same in its own words. Then `node .engine/bin/museum.ts ingest base`. `/seat/` prints the first sentence by itself.
7. **Who ruled here.** Build, open `/seat/baghdad-mandate-kingdom-republic/`, and compare the list of rulers with the sources: the order, the years, nobody twice, nobody missing who has a record. A wrong one is repaired as “A repair of a record” says.
8. Look at the block “At the same time” and at the catchlines: *Next in this series* leads to the next seat, *Next here* to the next dated record of the same city. Write one row in `beside` of `site/choices.json` with its clause. Then the second reader reads, and what is found is repaired.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year comes from the table of the concept.
- Everything since 1968 is told in one dated line for each subject, in the museum's own words of the frames. No head of state and no party of these years is named here beyond “the government of the Ba'th party”; the block “Who ruled here” shows only what the import holds, and nothing is added by hand.
- “Revolution” and “coup” for 14 July 1958 are words of sides: “on 14 July 1958 officers of the army overthrew the monarchy”.
- No armed group is named, on any side. What the engine leaves out has no line, no gap and no remark.
- No photograph from 1968 or later.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a living person would stand in the text: only by the public office, and only when a source needs the name.

## Done when

| Command | Result |
|---|---|
| `python3 -I -c "import json;print([c['long'].split('. ')[0] for c in json.load(open('schema/periods.json'))['chapters'] if c['id']=='period/baghdad-mandate-kingdom-republic'])"` | the first sentence, with “outside today's Iraq” and the city |
| `python3 -I docs/work-orders/proof.py words 500-800 content/en/period/baghdad-mandate-kingdom-republic.md` | 500 to 800; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 8/4 content/en/period/baghdad-mandate-kingdom-republic.md` | 8 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py accounts I-19l`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names I-19l`, after the build | 0 without a page and without a row or a number in `docs/work-orders/QUESTIONS.md` |
| `test -f dist/seat/baghdad-mandate-kingdom-republic/index.html && echo there` | there |
| `node .engine/bin/museum.ts check safety` | passes |
| `node .engine/bin/museum.ts check second-reader` | passes, and names neither the page nor the card as unread |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; accounts written; how many names are not in the import.
