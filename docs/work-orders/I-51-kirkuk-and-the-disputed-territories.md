# I-51 · Kirkuk and the disputed territories

| | |
|---|---|
| Museum | The Catchline, the museum of Iraq (`amado2k5/iraq-museum`) |
| Needs | I-09 |
| May run beside | every other order of group B; it shares `schema/perspectives.json`, `content/reviews/pages.json`, `ingest/frames.json`, `site/choices.json`, `ingest/order.json`, `ingest/own-manifest.jsonl`, `ingest/reports/private-lists.json` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus; both readers Opus and Sonnet |
| Size | 1 page; the core of each 300 to 600 words, each account 100 to 200 words as an aim. Counted from sections 2, 5 and 7 of the frames |
| Second reader | yes, two fresh readers for every page, with the sources open: neither the writer nor the corrector |

## Goal

One page tells what the constitution says of these lands, what the counts of people say and who counted, and what each side holds. The museum draws no line and gives no answer.

## Read

- “A framed page”, “Papers of the United Nations and UNESCO”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 7 and 9.
- `docs/engineering/03-information-architecture.md`, sections 2.14, 2.17 and 2.26.

## Inputs

- **The frame of this order:**

**The row “Kirkuk and the disputed lands”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: B.
   - The agreed core is taken from: The constitution of 2005; census records; UN reports.
   - Perspectives, in this order: Finding of the UN mission; Academic debate; Official positions of Iraq and of the Kurdistan Region; Kurdish, Turkmen, Arab and Christian accounts.
   - The museum's own words: "the territories that the constitution calls disputed".
   - Left to those who use them: each side's name for the land.

- **Sources, by whose account they carry:** **Constitution:** the constitution of 2005, articles 140 and 143, `texts/wikisource/en/Constitution_of_Iraq/` and `modern/law/constitutions/` (read and cited); the transitional law of 2004, article 58. **Counts:** the reports to the League of Nations, Report on the administration of Iraq for 1928 (1929), `report-admin-iraq-1928`; the census of 1957 only through a source that prints it, given as such. The papers of the United Nations are closed to our programs: “Papers of the United Nations and UNESCO” of the README. Wanted from ground work, by number: the reports of the UN Assistance Mission for Iraq on the disputed internal boundaries of April 2009, and the resolutions that renewed its mandate. **The other accounts:** by the table.
- **Each account and its document:**
   | Page | Label | Document | State on 26 December 2026 |
   |---|---|---|---|
   | Kirkuk | `Finding of the UN Assistance Mission for Iraq` | none known: its reports of April 2009 on the disputed internal boundaries are, as far as the museum knows, not published: the closing part says so | none known: missing; until it is read, the label stays out of the frame and the closing part names it |
   | Kirkuk | `Academic debate` | Liam Anderson and Gareth Stansfield, “Crisis in Kirkuk”, University of Pennsylvania Press, 2009 | wanted; not opened |
   | Kirkuk | `Official position of Iraq` | Constitution of Iraq, 2005, article 140 (`texts/wikisource/en/Constitution_of_Iraq/`) | in the harvest |
   | Kirkuk | `Official position of the Kurdistan Region` | the President of the Kurdistan Region to the press, 10 September 2021, on article 140, `https://presidency.gov.krd/en/president-nechirvan-barzani-our-message-to-iraq-is-peace-and-brotherhood`; beside it the page “Article-140” of the presidency, which bears no date | opened by the writer of this order on 26 December 2026 |
   | Kirkuk | `The Kurdish community's own account` | Nouri Talabany, “Arabization of the Kirkuk Region”, 2001 | wanted; not opened |
   | Kirkuk | `The Turkmen community's own account` | none known: the gap sentence | none known: missing |
   | Kirkuk | `The Sunni Arab community's own account` | none known: the gap sentence | none known: missing |
   | Kirkuk | `The Assyrian, Chaldean and Syriac Christian community's own account` | none known: the gap sentence | none known: missing |

   “Wanted” names a work that the writer of this order knows by its title and has not opened: ground work checks title, year and number. “None known” stands on the page as the gap sentence. For a wanted document that has not come the gap sentence would be untrue, because the text exists: its label stays out of the frame, the closing part names the work as not read, and it counts as the one gap that a page may have.

   **What is missing today:** Kirkuk: 5 of 7 accounts (`Academic debate`, `The Kurdish community's own account`, `The Turkmen community's own account`, `The Sunni Arab community's own account`, `The Assyrian, Chaldean and Syriac Christian community's own account`). Count again on the day of the order: a page goes in with one gap at most. A finding (of a court, of the Security Council, of a UN body) is no account and is not counted: “A framed page”, step 4. An official paper that was opened is cited at its address, after `robots.txt`, with its date and the day of reading. Its judging words stand inside its labelled account alone; a sentence of it that names an organisation of the hard block is neither quoted nor retold. No document is known for two accounts or more of: Kirkuk. By “A framed page”, step 4, this page waits until ground work has found one.
- **Example, for the form:** `content/en/event/the-finds-of-samarra.md`, its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/the-finds-of-samarra-abroad.json`, its lines in `content/reviews/pages.json`. Two readers passed it at the third reading.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; `ingest/frames.json`; `ingest/selected/kirkuk-and-the-disputed-territories.json` and its step; `site/choices.json` (the grey lines); `content/reviews/pages.json`; `schema/sources.json` and `data/source/` for each new source; `ingest/own-manifest.jsonl`; `docs/work-orders/proof/I-51-pages.txt` and `I-51-five.md`; `ingest/reports/private-lists.json`; `site/addresses.lock`.

## Steps

1. Branch `wo/I-51-kirkuk-and-the-disputed-territories` from `main`. Open every source of “Inputs” and note, for each, whose account it can carry, and the last page that was read.
2. **The records.** Write `docs/work-orders/proof/I-51-pages.txt`, one record id a line, in the order of the table. An id of an item of the harvest is copied from the record that I-04 made (`grep -l '"id":"Q…"' data/*/*.jsonl`), and keeps the flag `contested`; a record that is not there is written by “Records by hand” into `ingest/selected/kirkuk-and-the-disputed-territories.json`, and its step `{ "name": "kirkuk-and-the-disputed-territories", "run": "selected", "stage": "library", "list": "kirkuk-and-the-disputed-territories" }` at the end of `ingest/order.json`. Each record keeps `below-floor` until both readers have said yes to its page. **A page that waits leaves nothing half done:** its frame (the row in `ingest/frames.json` for an imported record, `x.frame` for one by hand, and its row in `frames` of `schema/perspectives.json`), its text and its card are committed together with the readers' lines, or not at all.
3. **Write these pages,** each as “A framed page” says:
   | Record | Kind, `order` | Labels, in this order | Grey line leads to | What binds it to this land |
   |---|---|---|---|---|
   | `topic/kirkuk-and-the-disputed-territories`, “Kirkuk and the disputed territories”, by hand | B, `modern` | `Finding of the UN Assistance Mission for Iraq`; `Academic debate`; `Official position of Iraq`; `Official position of the Kurdistan Region`; `The Kurdish community's own account`; `The Turkmen community's own account`; `The Sunni Arab community's own account`; `The Assyrian, Chaldean and Syriac Christian community's own account` | `place/kirkuk` | “Article 140 of the constitution speaks of Kirkuk and other disputed territories.” |

   The last column is a sentence or an edge that a source must say, with that source in `x.s`; if the source says it otherwise, write what the source says. The page of the fourth column is looked up in `data/`: where the import gave the same place or house another id, that id is used.
4. The core: the text of article 140 in the constitution's own words, at most 40 of them; the governorates and districts that a source names; the count of 1957 with what it asked and who printed it; the changes of the years after, by dates and laws; the referendum of September 2017 and October 2017 in dates.
5. **The note** “the territories that the constitution calls disputed” is put on the pages of the places that the source names: write their record ids into `docs/work-orders/proof/I-51-places.md`, each with the page of the source, and give the list to I-60. **No line is drawn round these lands:** question 2 of the README asks the founder for a source of such a line; until the answer the map has the note alone.
6. The records Kurdish state (1918–1919) Q106391158 and Kingdom of Kurdistan Q149832 keep their flag; this page tells them in one dated line each.
7. For every account of a row that has no source of its holder, “A framed page”, step 4, says what the page prints and when the page waits. Ask `ground-work` once for what is missing.
8. Two fresh readers for each page, one after the other, on two models when possible. Repair, read again, write the lines into `content/reviews/pages.json`, take `below-floor` away as “A framed page” says, run the import, build, `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The words of the row are the museum's words. No synonym is chosen for them.
- No organisation that the hard block covers is named, quoted or pointed to, not in a note, a citation, a file name, a branch or a commit message. A source whose title or address names one is not cited.
- Each side's name for the land stands under its label. The label of the Arab account is that of the list: “The Sunni Arab community's own account”, and only for a text that says it speaks for Arabs of Kirkuk.
- A number of people always has its year, its counter and its question.
- No town is called Kurdish, Turkmen or Arab.
- This is example page B of section 7 of the frames.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- two sources give different lists of the disputed districts: both stand;
- the two readers give different answers to one of the five questions, twice in a row.

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page of this order as unread |
| `node .engine/bin/museum.ts check frames`, `check own-voice` and `check safety` | all pass |
| `python3 -I docs/work-orders/proof.py framed I-51 1`, after the build | 1 record, each with its frame, both readers' line and its page, or a row in `docs/work-orders/QUESTIONS.md` for a page that waits |
| `python3 -I docs/work-orders/proof.py views core=300-600 account=100-200 @docs/work-orders/proof/I-51-pages.txt` | core 300 to 600 words; two accounts or more, each with a citation. An account outside 100 to 200 words, or a longest above 1.5 times the shortest, prints a WARNING: an aim, not a fault |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/I-51-five.md 5 @docs/work-orders/proof/I-51-pages.txt` | 0 open, 5 rows for each page that goes in: one row for each page and each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 3: Iraq, the Kurdistan Region and all communities of the row stand on the page or in its list of gaps. |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/I-51-places.md 5` | each place has its source with a page; 0 open |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: for each page: its accounts, each with its source; the accounts that are missing; the answers of both readers; the last page read of each source that ends in a judgment or a count.
