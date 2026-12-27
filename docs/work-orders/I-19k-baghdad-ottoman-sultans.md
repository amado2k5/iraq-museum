# I-19k · Seat 21: Baghdad, Mosul and Basra under the Ottoman sultans

| | |
|---|---|
| Museum | The Catchline, the museum of Iraq (`amado2k5/iraq-museum`) |
| Needs | I-09 |
| May run beside | every other order of group B; it shares `site/choices.json`, `content/reviews/pages.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 20 to 40 accounts. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | no |

## Goal

The page at `/seat/baghdad-ottoman-sultans/` tells of nearly four centuries: three provinces, the governors, the tribes and the towns, the trade to India, and at the end the First World War.

## Read

- “A seat”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.0, 2.8, 2.9 and 2.14; `docs/engineering/01-concept.md`, sections 4 and 10.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/baghdad-ottoman-sultans` of `schema/periods.json`; every record whose seat it is, in the classes `state`, `person`, `event`, `work`, `object`, `group`, `topic`.
- **Sources, in the order in which they are opened.** Books in the harvest, at `$MUSEUM_RAW/books-public-domain/archive-org/<id>/`: S. H. Longrigg, Four centuries of modern Iraq (1925), `bwb_KV-749-818`; C. Huart, Histoire de Bagdad dans les temps modernes (1901), `histoiredebagdad00huaruoft`; J.-B. Tavernier, The six voyages (1678), `sixvoyagesJohnB00Tave`; P. Teixeira, Travels, tr. W. F. Sinclair (1902), `travelsofpedrote09teix`; C. J. Rich, Narrative of a residence in Koordistan and on the site of ancient Nineveh, vol. 1 (1836), `narrativeofresi01rich`; C. J. Rich, Narrative of a residence in Koordistan, vol. 2 (1836), `narrativeofresi02rich`; V. Cuinet, La Turquie d'Asie, one volume (number not in the catalogue record) (1890), `laturquiedasieg00cuingoog`; O. Reuther, Das Wohnhaus in Bagdad und anderen Städten des Irak (1910), `daswohnhausinbag01reut`; Y. R. Ghanima, The trade of Iraq in ancient and modern times (1922), `tradeofiraqinanc00ghanrich`; Süleyman Nazif, Firak-ı Irak (1918), `firakiiraq0001su`. Articles: the pashalik of Baghdad, `texts/articles/iraqi-journals/pashalik-baghdad.pdf`; the set `mapping-tribes-ottoman-iraq-1910` of `zenodo`. Articles of the English Wikipedia, each with its revision: “Ottoman Iraq”, “Mamluk dynasty (Iraq)”, “Siege of Mosul (1743)”, “Jalili dynasty”, “Mesopotamian campaign”, “Siege of Kut”.
- **Example:** `content/en/period/samarra.md` with its `.cites.json` for the form (it is shorter than this order asks); `content/en/person/`: none in the slice, so the form of an account is that of `content/en/place/samarra.md`.
- **Files that this order writes:** `content/en/period/baghdad-ottoman-sultans.md` with its `.cites.json`; the accounts, `content/en/<class>/<slug>.md` with their `.cites.json`; `long` of its own row in `schema/periods.json` and one sentence more in its `src.start.note`, and `data/period/` by `ingest base`; `site/choices.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; `ingest/reports/private-lists.json`. Nothing under `data/` by hand: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/I-19k-baghdad-ottoman-sultans` from `main`. List the records of the seat by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The years.** Read the row of the seat in `schema/periods.json`, as I-01 wrote it. If a source of the harvest contradicts a limit, change the row with its source and say so in the pull request.
3. **The text of the seat,** as “A seat”, step 2, says. It must tell, each with a source: the wars between sultan and shah over Baghdad; the Mamluk governors; the Jalili family of Mosul and the siege of 1743; the Kurdish principalities; the plague and the flood of 1831; the steamers, the telegraph and the reform of the land law; the Jews, Christians, Mandaeans and Muslims of Baghdad in the counts of the time, with who counted; printing, and the first newspaper; the campaign of 1914 to 1918, the siege of Kut and its prisoners; 1915: one line in the words “the deportations and killings of 1915”, and the link once I-53 is merged.
4. **Names that must have a page** (the Q numbers and labels were read in the harvest on 26 December 2026). Persons: Asenath Barzani Q460640, Khâlid-i Baghdâdî Q4308836, Nalî Q576731, Mahmud al-Alusi Q4115112, Yosef Hayyim Q775996, David Sassoon Q1176501, Hormuzd Rassam Q1285498, Mah Şeref Han Q464670, Riza Talabani Q335411. Events: Capture of Baghdad Q5036982, Capture of Baghdad (1624) Q5036984, Capture of Baghdad (1638) Q5036981, Siege of Baghdad (1733) Q18358461, Siege of Mosul Q22947760, Siege of Basra Q141376638, Siege of Karbala Q136400265, Battle of Basra Q1327145, Fao Landing Q1286106, Battle of Qurna Q1302680, Battle of Shaiba Q4872358, Battle of Ctesiphon Q1582511, Battle of Nasiriyah Q48733633, Battle of Amara Q27628192, Battle of Dujaila Q957155, Siege of Kut Q815166, Second Battle of Kut Q3953971, Battles of Ramadi Q3636594, Action of Khan Baghdadi Q3631508, Battle of Sharqat Q3636617, 1915 uprising in Karbala Q85721312, 1916 uprising in Hilla Q85721393, Siege of Najaf Q85801093. Works, states and things: Mamluk rule in Iraq Q6745731, Bahdinan Q799040, Sheikhan principality Q131919857. Places and monuments belong to I-20 to I-24. A name that has no record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number, for a work, a state or a place; for a person or an event only the number of those that are missing.
5. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
6. **Rule from outside, said once.** `docs/engineering/03-information-architecture.md`, sections 2.8 and 2.9: the first sentence of the seat says it and names the city; there is no fixed line, no block and no key in `site/choices.json`. Write `long` of the seat's own row in `schema/periods.json`: “In this time the sultans sat at Istanbul, outside today's Iraq, and ruled the land through governors in Baghdad, Mosul and Basra.” Cities: Istanbul. Open the article “Ottoman Iraq” of the English Wikipedia, read that it says so, and add one sentence to `src.start.note` of the row, with its title and the number of the revision that you read. What stands in that note stays: it is the proof of the year, and the page of the seat prints it. The row gets no new key. The text of the seat cites the same: `{cite:wikipedia-en <title>, revision <number>}`. If it says otherwise, write what it says. The first sentence of the text says the same in its own words. Then `node .engine/bin/museum.ts ingest base`. `/seat/` prints the first sentence by itself.
7. **Who ruled here.** Build, open `/seat/baghdad-ottoman-sultans/`, and compare the list of rulers with the sources: the order, the years, nobody twice, nobody missing who has a record. A wrong one is repaired as “A repair of a record” says.
8. Look at the block “At the same time” and at the catchlines: *Next in this series* leads to the next seat, *Next here* to the next dated record of the same city. Write one row in `beside` of `site/choices.json` with its clause. Read the page aloud once against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year comes from the table of the concept.
- Travellers and consuls are voices of their time: named, dated, and their judgments on peoples are not repeated.
- The raid on Karbala of 1802 and the siege of 1843 are told in dates and counts; what they are to the Shi'a stands with I-54b.
- The Turkish label of a page under a frame is not used here: this page has no frame.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the count of a community differs by more than a fifth between two counters of one decade: both stand, with who counted.

## Done when

| Command | Result |
|---|---|
| `python3 -I -c "import json;print([c['long'].split('. ')[0] for c in json.load(open('schema/periods.json'))['chapters'] if c['id']=='period/baghdad-ottoman-sultans'])"` | the first sentence, with “outside today's Iraq” and the city |
| `python3 -I docs/work-orders/proof.py words 500-800 content/en/period/baghdad-ottoman-sultans.md` | 500 to 800; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 8/4 content/en/period/baghdad-ottoman-sultans.md` | 8 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py accounts I-19k`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names I-19k`, after the build | 0 without a page and without a row or a number in `docs/work-orders/QUESTIONS.md` |
| `test -f dist/seat/baghdad-ottoman-sultans/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; accounts written; how many names are not in the import.
