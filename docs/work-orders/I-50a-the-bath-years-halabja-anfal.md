# I-50a · The Ba'th years, Halabja and the Anfal

| | |
|---|---|
| Museum | The Catchline, the museum of Iraq (`amado2k5/iraq-museum`) |
| Needs | I-09; I-09a |
| May run beside | every other order of group B; it shares `schema/perspectives.json`, `content/reviews/pages.json`, `ingest/frames.json`, `site/choices.json`, `ingest/order.json`, `ingest/own-manifest.jsonl`, `ingest/reports/private-lists.json` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus; both readers Opus and Sonnet |
| Size | 3 pages; the core of each 300 to 600 words, each account 100 to 200 words as an aim. Counted from sections 2, 5 and 7 of the frames |
| Second reader | yes, two fresh readers for every page, with the sources open: neither the writer nor the corrector |

## Goal

A visitor from Halabja, Najaf or Baghdad finds what happened between 1968 and 2003 told in dates and counts, each count with who counted it, and then what courts, scholars, states and communities say, each under its own label.

## Read

- “A framed page”, “Papers of the United Nations and UNESCO”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 7 and 9.
- `docs/engineering/03-information-architecture.md`, sections 2.14, 2.17 and 2.26.

## Inputs

- **The frames of this order:**

1. **The row “The Ba'th years, 1968 to 2003”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: A.
   - The agreed core is taken from: Laws and decrees; the judgments of the Iraqi High Tribunal; UN reports; counts with who counted.
   - Perspectives, in this order: Findings of the tribunal and of UN bodies; Academic consensus; Official position of Iraq today; Shi'i, Kurdish, Sunni and other accounts.
   - The museum's own words: "the government of the Ba'th party"; arrested, executed, deported, drained.
   - Left to those who use them: "regime"; "tyrant"; "martyr"; "traitor".
2. **The row “Halabja and the Anfal, 1987 to 1988”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: A.
   - The agreed core is taken from: The tribunal's judgment; UN and medical reports; counts of the dead and of villages destroyed, with who counted.
   - Perspectives, in this order: Finding of the Iraqi High Tribunal; Academic consensus; Official positions of Iraq and of the Kurdistan Region; Kurdish account.
   - The museum's own words: "the attack on Halabja with chemical weapons on 16 March 1988"; "the Anfal campaign".
   - Left to those who use them: "genocide" stands as the tribunal's finding, with the judgment named.

- **Sources, by whose account they carry:** **Tribunal:** no judgment of the Iraqi High Tribunal is in the harvest; wanted: the judgment on the Anfal of 24 June 2007 and the one on Halabja of 17 January 2010. Until it comes, the finding stands only through a source that prints or reports it, and the page says so. **Security Council:** resolution 688 (`texts/wikisource/en/United_Nations_Security_Council_Resolution_<number>/`, an open source that prints the words of the paper: the page names both). The papers of the United Nations are closed to our programs: “Papers of the United Nations and UNESCO” of the README. Wanted from ground work, by number: S/19823 (April 1988, the report on chemical weapons), the reports of the special rapporteur on Iraq to the Commission on Human Rights, 1992 to 2003. **State:** the interim constitutions of 1968 and 1970, `modern/law/constitutions/`; the penal code 111 of 1969, `texts/wikisource/ar/قانون_العقوبات_العراقي_رقم_111_لسنة_1969/` (dates and articles, not over 40 words). **United Kingdom:** the statement of 14 April 2023 in `modern/uk-gov/govuk/anfal-anniversary.json` is no party's account here and is not used: it judges, and it names a head of state. **Articles of the English Wikipedia,** as a way to the sources: “Halabja massacre”, “Anfal campaign”, “Iraqi High Tribunal”.
- **Each account and its document:**
   | Page | Label | Needed or wished | Document | State on 26 December 2026 |
   |---|---|---|---|---|
   | Halabja | `Finding of the Iraqi High Tribunal` | a finding | Iraqi High Tribunal, the Halabja case, judgment of 17 January 2010 | wanted; nobody has its text; until it is read, the label stays out of the frame and the closing part names it |
   | Halabja | `Academic consensus` | needed | Karin Mlodoch, “The Limits of Trauma Discourse: Women Anfal Survivors in Kurdistan-Iraq”, ZMO Studien 34, Berlin, 2014, `https://archiv.zmo.de/publikationen/Studien_online/zmo_studien34_trauma-discourse_anfal_mlodoch_2014.pdf`, which has a passage on Halabja; wanted beside it: Joost Hiltermann, “A Poisonous Affair”, Cambridge University Press, 2007 | found and opened on 26 December 2026, not read whole |
   | Halabja | `Official position of Iraq` | needed | Constitution of Iraq, 2005, the preamble, which names Halabja (`texts/wikisource/en/Constitution_of_Iraq/`); and the address of the foreign minister at Erbil, 3 August 2026, `https://mofa.gov.iq/2026/63428/` | found and opened on 26 December 2026, not read whole |
   | Halabja | `Official position of the Kurdistan Region` | wished | message of the President of the Kurdistan Region on the 34th anniversary, Erbil, 16 March 2022, `https://presidency.gov.krd/en/statement-by-president-nechirvan-barzani-on-the-anniversary-of-the-chemical-bombing-of-the-martyr-halabja/` | found and opened on 26 December 2026, not read whole |
   | Halabja | `The Kurdish community's own account` | needed | the words of Urfiya Hama Ahmad, a Kurdish villager, as told to Joost Hiltermann, “The Displacement of Urfiya Hama Ahmad”, Middle East Report, 1993, `https://www.merip.org/1993/03/the-displacement-of-urfiya-hama-ahmad/`: she was in Halabja on 16 March 1988; wanted beside it: Choman Hardi, “Gendered Experiences of Genocide”, Ashgate, 2011 | found and opened on 26 December 2026, not read whole |
   | The Anfal | `Finding of the Iraqi High Tribunal` | a finding | Iraqi High Tribunal, the Anfal case, judgment of 24 June 2007 | wanted; nobody has its text; until it is read, the label stays out of the frame and the closing part names it |
   | The Anfal | `Academic consensus` | needed | Karin Mlodoch, “The Limits of Trauma Discourse: Women Anfal Survivors in Kurdistan-Iraq”, ZMO Studien 34, Berlin, 2014, `https://archiv.zmo.de/publikationen/Studien_online/zmo_studien34_trauma-discourse_anfal_mlodoch_2014.pdf`; wanted beside it: Hiltermann 2007 | found and opened on 26 December 2026, not read whole |
   | The Anfal | `Official position of Iraq` | needed | Constitution of Iraq, 2005, the preamble, which names the Anfal; and the address of the foreign minister, 3 August 2026, as above | found and opened on 26 December 2026, not read whole |
   | The Anfal | `Official position of the Kurdistan Region` | wished | message of the President of the Kurdistan Region, 14 April 2025, `https://presidency.gov.krd/en/president-nechirvan-barzanis-message-on-the-commemoration-of-the-anfal-1` | found and opened on 26 December 2026, not read whole |
   | The Anfal | `The Kurdish community's own account` | needed | Urfiya Hama Ahmad, as above: she tells of the prison of Nuqra Salman in August 1988; the women whom Mlodoch quotes, given as “told to” her; wanted beside them: Hardi 2011 | found and opened on 26 December 2026, not read whole |
   | 1968 to 2003 | `Finding of the Iraqi High Tribunal` | a finding | Iraqi High Tribunal, the Dujail case, judgment of 5 November 2006 | wanted; nobody has its text; until it is read, the label stays out of the frame and the closing part names it |
   | 1968 to 2003 | `Finding of the United Nations Security Council` | a finding | resolution 688 of 5 April 1991 (`texts/wikisource/en/`) | in the harvest or in the slice |
   | 1968 to 2003 | `Academic consensus` | needed | Michael K. Degerald, “The Legibility of Power and Culture in Baʿthist Iraq from 1968–1991”, dissertation, University of Washington, 2018, `https://digital.lib.washington.edu/server/api/core/bitstreams/c8e0174a-81c9-4070-b474-f51d1dcc3ae1/content`: it ends in 1991, and the page says so; for the years after, Jabar and Taha as on the page of March 1991; also, when it can be read: Charles Tripp, “A History of Iraq”, 2007 | found and opened on 26 December 2026, not read whole |
   | 1968 to 2003 | `Official position of Iraq` | needed | Constitution of Iraq, 2005, the preamble | in the harvest or in the slice |
   | 1968 to 2003 | `The Shi'i Arab community's own account` | needed | the life of Ali al-Sistani on the site of his office, `https://www.sistani.org/english/book/48/8244/`, which tells of these years at Najaf | found and opened on 26 December 2026, not read whole |
   | 1968 to 2003 | `The Kurdish community's own account` | needed | Urfiya Hama Ahmad, as above: her village was emptied in August 1978 | found and opened on 26 December 2026, not read whole |
   | 1968 to 2003 | `The Sunni Arab community's own account` | wished | none known. It becomes a needed account when the core names Sunni Arabs as victims | none known; no label, one sentence in the closing part |

   “In the harvest” and “found and opened” are in hand: the text can be opened today. All else is missing. “Wanted” names a work that the writer of this order knows by its title and has not opened: ground work checks title, year and number. A needed account for which the search finds no text has the gap sentence. For a wanted document that has not come the gap sentence would be untrue, because the text exists: its label stays out of the frame, the closing part names the work as not read, and it counts as the one gap.

   **The count of today,** by “A framed page”, step 4: every needed account has a source: Halabja, The Anfal, 1968 to 2003; no page would wait today. This is a warning and no decision: the search of step 2 may fill it. Count again when it is done. An official paper is cited at its address, with its date and the day of reading. Its judging words stand inside its labelled account alone. A sentence that names an organisation of the hard block, or a person against the lists, is neither quoted nor retold.
- **Example, for the form:** `content/en/event/the-finds-of-samarra.md`, its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/the-finds-of-samarra-abroad.json`, its lines in `content/reviews/pages.json`. Two readers passed it at the third reading.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; `ingest/frames.json`; `ingest/selected/the-bath-years-halabja-anfal.json` and its step; `site/choices.json` (the grey lines); `content/reviews/pages.json`; `schema/sources.json` and `data/source/` for each new source; `ingest/own-manifest.jsonl`; `docs/work-orders/proof/I-50a-pages.txt` and `I-50a-five.md`; `ingest/reports/private-lists.json`; `site/addresses.lock`.

## Steps

1. Branch `wo/I-50a-the-bath-years-halabja-anfal` from `main`. Open every source of “Inputs” and note, for each, whose account it can carry, and the last page that was read.
2. **First the search, before a word is written.** Look for each needed account that the table “Each account and its document” still marks “wanted” or “none known”. **`docs/work-orders/accounts-found.md` of I-09a comes first:** it has looked once, in two tables. The documents of a page come from this order's own table, then from that one; when both have one for the same account, the open one that speaks most directly on the subject comes first, and both may be cited. Then look where I-09a did not. None was marked so when this order was written: go through the documents first, and search only for an account whose document fails. For the wished accounts the same, once and shortly:
   - **Sunni Arabs:** the Sunni endowment office; the journals of the universities of Mosul, Tikrit and Anbar; newspapers of Mosul; memoirs by people of Mosul, Ramadi, Tikrit and Hawija.

   These are places that the writer of this order knows or was told of by a search, no list of texts: one that is closed or not there is written down as such. A host that bars our program is not entered by another road. Nobody writes to anybody. Every title is screened against the check `safety` before it is noted. The hand-back says for each needed account where it was looked for, on which day, and what was found. **Only after that does a page wait.** Then open the documents marked “found and opened”: the writer of this order looked into them and did not read them whole, and I-09a noted the place that speaks. **Whoever writes the page reads the cited part to its end.** A document that does not carry its account is no source: count again.
3. **The records.** Write `docs/work-orders/proof/I-50a-pages.txt`, one record id a line, in the order of the table. An id of an item of the harvest is copied from the record that I-04 made (`grep -l '"id":"Q…"' data/*/*.jsonl`), and keeps the flag `contested`; a record that is not there is written by “Records by hand” into `ingest/selected/the-bath-years-halabja-anfal.json`, and its step `{ "name": "the-bath-years-halabja-anfal", "run": "selected", "stage": "library", "list": "the-bath-years-halabja-anfal" }` at the end of `ingest/order.json`. Each record keeps `below-floor` until both readers have said yes to its page. **A page that waits leaves nothing half done:** its frame (the row in `ingest/frames.json` for an imported record, `x.frame` for one by hand, and its row in `frames` of `schema/perspectives.json`), its text and its card are committed together with the readers' lines, or not at all.
4. **Write these pages,** each as “A framed page” says:
   | Record | Kind, `order` | Labels, in this order | Grey line leads to | What binds it to this land |
   |---|---|---|---|---|
   | the record of the Halabja massacre Q579179, with the label “The attack on Halabja, 16 March 1988” | A, `modern` | `Finding of the Iraqi High Tribunal`; `Academic consensus`; `Official position of Iraq`; `Official position of the Kurdistan Region`; `The Kurdish community's own account` | `place/halabja` | an edge `located_in` to `place/halabja` |
   | the record of the Anfal campaign Q529723, with the label “The Anfal campaign, 1988” | A, `modern` | `Finding of the Iraqi High Tribunal`; `Academic consensus`; `Official position of Iraq`; `Official position of the Kurdistan Region`; `The Kurdish community's own account` | `place/erbil` | “The campaign was in the north of Iraq.” |
   | `topic/the-government-of-the-bath-party-1968-to-2003`, “The government of the Ba'th party, 1968 to 2003”, by hand | A, `modern` | `Finding of the Iraqi High Tribunal`; `Finding of the United Nations Security Council`; `Academic consensus`; `Official position of Iraq`; `The Shi'i Arab community's own account`; `The Kurdish community's own account`; `The Sunni Arab community's own account` | `holder/national-museum-of-iraq` | `start` 1968, `end` 2003 |

   The last column is a sentence or an edge that a source must say, with that source in `x.s`; if the source says it otherwise, write what the source says. The page of the fourth column is looked up in `data/`: where the import gave the same place or house another id, that id is used.
5. Write the page on Halabja first: it is example page A of section 7 of the frames. Both readers finish it before the next page begins. It names the town, the day, what fell, what the doctors saw, the counts with who counted, who gave the order **as a court or a paper says it**, those who lived, and how it is remembered.
6. The page on the years 1968 to 2003 tells in dates: the laws, the arrests and executions with who counted, the expulsion of Fayli Kurds and of others, the uprisings that are flagged in the import (they keep their flag, and this page tells them in its core), the end in 2003. The rulers are “the government of the Ba'th party”. A person is named only where a judgment names that person, and only in that sentence.
7. **Needed and wished,** by “A framed page”, step 4. A needed account for which the search found no text: its label with the one gap sentence. Two needed accounts without a source, or fewer than two accounts that speak: the page waits, with its row in `QUESTIONS.md`. A wished account without a source: no label in the frame, and one sentence in the closing part says whose account the museum has not read. Ask `ground-work` once for what is missing.
8. Two fresh readers for each page, one after the other, on two models when possible. Repair, read again, write the lines into `content/reviews/pages.json`, take `below-floor` away as “A framed page” says, run the import, build, `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The words of the row are the museum's words. No synonym is chosen for them.
- No organisation that the hard block covers is named, quoted or pointed to, not in a note, a citation, a file name, a branch or a commit message. A source whose title or address names one is not cited.
- “Genocide” stands as the tribunal's finding, with the judgment named. Until a source for the judgment is open, the sentence says through whom the museum knows it.
- The Anfal and Halabja are two pages, and neither is told as a part of the war alone.
- No photograph, not even of a memorial with pictures of the dead. The grey line leads to the town as it is.
- The place of a grave is not given more closely than its district.
- No count without its counter, and no single number where counts differ.
- An account of a community is written only from a text by its own member or body.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the only source for the finding of the tribunal is a page that names a blocked organisation;
- the two readers give different answers to one of the five questions, twice in a row.

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page of this order as unread |
| `node .engine/bin/museum.ts check frames`, `check own-voice` and `check safety` | all pass |
| `python3 -I docs/work-orders/proof.py framed I-50a 3`, after the build | 3 records, each with its frame, both readers' line and its page, or a row in `docs/work-orders/QUESTIONS.md` for a page that waits |
| `python3 -I docs/work-orders/proof.py views core=300-600 account=100-200 @docs/work-orders/proof/I-50a-pages.txt` | core 300 to 600 words; two accounts or more, each with a citation. An account outside 100 to 200 words, or a longest above 1.5 times the shortest, prints a WARNING: an aim, not a fault |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/I-50a-five.md 5 @docs/work-orders/proof/I-50a-pages.txt` | 0 open, 5 rows for each page that goes in: one row for each page and each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 2: a law or a decree is tied to a deed only by a source that ties them. Test 5: a judgment known through a report is given as such. |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: for each page: its accounts, each with its source; the accounts that are missing; the answers of both readers; the last page read of each source that ends in a judgment or a count.
