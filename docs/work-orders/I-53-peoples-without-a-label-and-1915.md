# I-53 · Peoples without a label, and the refugees of 1915

| | |
|---|---|
| Museum | The Catchline, the museum of Iraq (`amado2k5/iraq-museum`) |
| Needs | I-09a; I-30b; I-50c |
| May run beside | every other order of group B but I-30a, I-30b and I-53: these three run one after the other, because all write `ingest/selected/communities.json`; with the others it shares `schema/perspectives.json`, `content/reviews/pages.json`, `ingest/frames.json`, `site/choices.json`, `ingest/order.json`, `ingest/own-manifest.jsonl`, `ingest/reports/private-lists.json` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus; both readers Opus and Sonnet |
| Size | 1 page of kind A, 1 page of kind D, 3 records without a page, and the list. Counted from the harvest: 1 of 4 peoples has an item |
| Second reader | yes, two fresh readers for every page, with the sources open: neither the writer nor the corrector |

## Goal

Armenians, Baha'is, the Dom and the Black Iraqis of Basra stand in the list of peoples with their own names. One page tells of the deportations and killings of 1915 and of the people who came to Iraq from them.

## Read

- “A framed page”, “Papers of the United Nations and UNESCO”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 7 and 9.
- `docs/engineering/03-information-architecture.md`, sections 2.14, 2.17 and 2.26.

## Inputs

- **The frame of this order:**

**The row “Each community of the land”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: D.
   - The agreed core is taken from: each community's own published sources.
   - Perspectives, in this order: The community's own account first; Academic consensus beside it.
   - The museum's own words: the name the community uses for itself.
   - Left to those who use them: names given by others ("devil worshippers", "Sabians" as an insult).

- **Sources, by whose account they carry:** **Armenians in Iraq:** Q4793323 in the harvest, and its article in the English Wikipedia; no own account. **Baha'is, Dom, Black Iraqis:** no item and no text; the articles “Baháʼí Faith in Iraq”, “Dom people” and “Afro-Iraqis”. **1915:** H. H. Austin, The Baqubah refugee camp (1920), `baqubahrefugeecamp` (by a British officer of the camp at Baquba: the source for the camp, no account of a community); the League's papers and US Office of Strategic Services, The transfer of the Assyrians of Iraq (1944), `transferofassyri00unit`; the article “Baqubah refugee camp”. The four accounts of 1915: by the table.
- **Each account and its document:**
   | Page | Label | Needed or wished | Document | What it says on the subject, and where | State on 26 December 2026 |
   |---|---|---|---|---|---|
   | 1915 | `Academic consensus` | needed | David Gaunt, Naures Atto and Soner O. Barthoma, introduction to “Let Them Not Return”, Berghahn, 2017, `https://mail.berghahnbooks.com/downloads/intros/GauntLet_intro.pdf`: one work. **A second study is missing;** wanted: Raymond Kévorkian, “The Armenian Genocide: A Complete History”, 2011. Until then the core names the three scholars and what they find, and the label stays out. `Academic debate` is not used here: it would say that scholars dispute the deed | opened, the whole introduction: the killing of the Assyrian peoples in the First World War, an estimate of 250,000 dead, and how research began late | wanted; no text of it has been read |
   | 1915 | `Official position of Turkey` | needed | none known with a date | opened: the overview on `www.mfa.gov.tr`, “The Events of 1915 and the Turkish-Armenian Controversy over History”, speaks at length and bears no date. A dated statement is looked for | none known |
   | 1915 | `The Armenian community's own account` | needed | Aurora Mardiganian, “Ravished Armenia”, New York, 1918, `https://archive.org/details/ravishedarmenias00mard`: her story as it was written down for her by another hand, and the page says so; wanted beside it: Grigoris Balakian, “Armenian Golgotha”, 1922, in English 2009 | the whole book: from Tchemesh-Gedzak over Malatia to the desert; the city of Malatia on page 132 | found and opened on 26 December 2026, not read whole |
   | 1915 | `The Assyrian, Chaldean and Syriac Christian community's own account` | needed | Joseph Naayem, a Chaldean priest, “Shall This Nation Die?”, New York, 1921, `https://archive.org/details/shallthisnationd00naay` | his prison from page 43; what witnesses told him of Sairt from page 121 and of Diarbekir from page 181 | found and opened on 26 December 2026, not read whole |
   | Armenians in Iraq (kind D) | `The Armenian community's own account` | needed | none known: the page waits | the embassy of Armenia has a page on the community: a state speaks there, not the community | none known |
   | Armenians in Iraq (kind D) | `Academic consensus` | needed | an open study: looked for and not found yet; wanted: S. T. Ohanyan, “The Armenian Community in Iraq in the 20th Century”, Yerevan, 2016 | – | wanted; no text of it has been read |

   “In the harvest” and “found and opened” are in hand: the text was opened and speaks on the subject at the place that is given. A document that is silent, or that nobody could read, is missing, and the fifth column says so. All else is missing too. A page of a file is counted from its first sheet. **A text that covers only a part of the page** carries an account only when the account says that limit in its own words; when the part is small beside the page, it counts as missing. “The whole article” tells which part a writer has to read; nobody has read it to its end yet. **One study:** the label is `Academic debate` until a second one is read (“A framed page”, step 15). “Wanted” names a work that the writer of this order knows by its title and has not opened: ground work checks title, year and number. A needed account for which the search finds no text has the gap sentence. For a wanted document that has not come the gap sentence would be untrue, because the text exists: its label stays out of the frame, the closing part names the work as not read, and it counts as the one gap.

   **The count of today,** by “A framed page”, step 4: **would wait today:** 1915 (without a source: `Academic consensus`, `Official position of Turkey`; accounts with a source: 2); Armenians in Iraq (kind D) (without a source: `The Armenian community's own account`, `Academic consensus`; accounts with a source: 0). This is a warning and no decision: the search of step 2 may fill it. Count again when it is done. An official paper is cited at its address, with its date and the day of reading. Its judging words stand inside its labelled account alone. A sentence that names an organisation of the hard block, or a person against the lists, is neither quoted nor retold.
- **Example, for the form:** `content/en/event/the-finds-of-samarra.md`, its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/the-finds-of-samarra-abroad.json`, its lines in `content/reviews/pages.json`. Two readers passed it at the third reading.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; `ingest/frames.json`; `ingest/selected/communities.json` and its step; `site/choices.json` (the grey lines); `content/reviews/pages.json`; `schema/sources.json` and `data/source/` for each new source; `ingest/own-manifest.jsonl`; `docs/work-orders/proof/I-53-pages.txt` and `I-53-five.md`; `ingest/reports/private-lists.json`; `site/addresses.lock`.

## Steps

1. Branch `wo/I-53-peoples-without-a-label-and-1915` from `main`. Open every source of “Inputs” and note, for each, whose account it can carry, and the last page that was read.
2. **First the search, before a word is written.** Look for each needed account that the table “Each account and its document” still marks “wanted” or “none known”. **`docs/work-orders/accounts-found.md` of I-09a comes first:** it has looked once, in two tables. The documents of a page come from this order's own table, then from that one; when both have one for the same account, the open one that speaks most directly on the subject comes first, and both may be cited. Then look where I-09a did not. Look here, as “How a website is opened” of the README says, and then wherever these lead:
   - **The academic view:** the open theses of Leeds and Sheffield (`etheses.whiterose.ac.uk`), Utrecht, Emory and McGill; `core.ac.uk`; OAPEN; the Iraqi Academic Scientific Journals; the open articles of Cambridge and PLOS, and the site `europepmc.org`; Middle East Report;
   - **Turkey:** `mfa.gov.tr`;
   - **Armenians:** the Armenian diocese at Baghdad; `azad-hye.com`, which has articles on the churches of Baghdad, Basra and the north; the Armenian Genocide Museum-Institute at Yerevan; Houshamadyan. `agbu.org` bars ClaudeBot by name: link only.

   These are places that the writer of this order knows or was told of by a search, no list of texts: one that is closed or not there is written down as such. A host that refuses us is not entered by another road. Nobody writes to anybody. Every title is screened against the check `safety` before it is noted. The hand-back says for each needed account where it was looked for, on which day, and what was found. **Only after that does a page wait.** Then open the documents marked “found and opened”: the writer of this order looked into them and did not read them whole, and I-09a noted the place that speaks. **Whoever writes the page reads the cited part to its end.** A document that does not carry its account is no source: count again.
3. **The records.** Write `docs/work-orders/proof/I-53-pages.txt`, one record id a line, in the order of the table. An id of an item of the harvest is copied from the record that I-04 made (`grep -l '"id":"Q…"' data/*/*.jsonl`), and keeps the flag `contested`; a record that is not there is written by “Records by hand” into `ingest/selected/communities.json`, and its step `{ "name": "communities", "run": "selected", "stage": "library", "list": "communities" }` at the end of `ingest/order.json`. Each record keeps `below-floor` until both readers have said yes to its page. **A page that waits leaves nothing half done:** its frame (the row in `ingest/frames.json` for an imported record, `x.frame` for one by hand, and its row in `frames` of `schema/perspectives.json`), its text and its card are committed together with the readers' lines, or not at all.
4. **Write these pages,** each as “A framed page” says:
   | Record | Kind, `order` | Labels, in this order | Grey line leads to | What binds it to this land |
   |---|---|---|---|---|
   | `event/the-deportations-and-killings-of-1915-and-the-refugees-in-iraq`, “The deportations and killings of 1915, and the refugees in Iraq”, by hand | A, `modern` | `Academic consensus`; `Official position of Turkey`; `The Armenian community's own account`; `The Assyrian, Chaldean and Syriac Christian community's own account` | `place/baqubah` | “The camp of the refugees stood at Baquba.” |
   | Armenians in Iraq Q4793323; else `group/armenians-in-iraq` | D | `The Armenian community's own account`; `Academic consensus` | `place/baghdad` | “Armenians live in Baghdad and Basra.” |

   The last column is a sentence or an edge that a source must say, with that source in `x.s`; if the source says it otherwise, write what the source says. The page of the fourth column is looked up in `data/`: where the import gave the same place or house another id, that id is used.
5. **The list.** Write `docs/work-orders/proof/I-53-peoples.md`: every people or faith that a source of the harvest names as living in this land today and that has no label in section 1 of the frames; the name it uses for itself, the source of that name with its page, and the answer to one question with its proof: has it a published text by its own member or body? A tribe is not a people: the tribes of `out` in `schema/states.json` do not stand here.
6. **The records:** `group/bahais-of-iraq`, `group/dom-of-iraq` and `group/black-iraqis-of-basra` by hand, with `tie`, `below-floor`, and one line on where they live and which language they speak.
7. **The label** `The Armenian community's own account` is new. Add it to `labels` of `schema/perspectives.json` and the word “Armenian” to the line `<Community>'s own account` in section 1 of `docs/engineering/05-editorial-frames.md`, in the same pull request. The same for a people with yes in the list; without a text no label is added. The label comes in with the first page that uses it.
8. **The page on 1915** uses the four labels of the table in this order and the words “the deportations and killings of 1915”. Its core: who was driven out, from where, by dates; the way to this land; the camp at Baquba with the count of its people and who counted; where they went. “Genocide” stands inside the accounts that use it, with who uses it. All four accounts are needed: the academic view; Turkey's position, because the page tells what it disputes, and the two peoples, because the page names both as victims.
9. **Needed and wished,** by “A framed page”, step 4. A needed account for which the search found no text: its label with the one gap sentence. Two needed accounts without a source, or fewer than two accounts that speak: the page waits, with its row in `QUESTIONS.md`. A wished account without a source: no label in the frame, and one sentence in the closing part says whose account the museum has not read. Ask `ground-work` once for what is missing.
10. Two fresh readers for each page, one after the other, on two models when possible. Repair, read again, write the lines into `content/reviews/pages.json`, take `below-floor` away as “A framed page” says, run the import, build, `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The words of the row are the museum's words. No synonym is chosen for them.
- No organisation that the hard block covers is named, quoted or pointed to, not in a note, a citation, a file name, a branch or a commit message. A source whose title or address names one is not cited.
- The row “Each community of the land” binds the page on the Armenians. The page on 1915 has no row of its own: rule “1915” of “A framed page” of the README binds it.
- One line of a record says where people live and which language they speak. No origin, no rank, no word of a census writer.
- “Gypsy” and “Kawliya” stand only as names given by others; “slaves” is never the name of a people of today.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a people says of itself that it is a branch of another: write both statements and ask;
- the two readers give different answers to one of the five questions, twice in a row.

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page of this order as unread |
| `node .engine/bin/museum.ts check frames`, `check own-voice` and `check safety` | all pass |
| `python3 -I docs/work-orders/proof.py framed I-53 2`, after the build | 2 records, each with its frame, both readers' line and its page, or a row in `docs/work-orders/QUESTIONS.md` for a page that waits |
| `python3 -I docs/work-orders/proof.py views core=300-600 account=100-200 @docs/work-orders/proof/I-53-pages.txt` | core 300 to 600 words; two accounts or more, each with a citation. An account outside 100 to 200 words, or a longest above 1.5 times the shortest, prints a WARNING: an aim, not a fault |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/I-53-five.md` | 0 open, 5 rows for each page that goes in: one row for each page and each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 5: a refugee who is known only through an officer of the camp is given as “told to” the officer, with the page. |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/I-53-peoples.md 4` | 0 open: each people has its answer with the page that proves it |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: for each page: its accounts, each with its source; the accounts that are missing; the answers of both readers; the last page read of each source that ends in a judgment or a count.
