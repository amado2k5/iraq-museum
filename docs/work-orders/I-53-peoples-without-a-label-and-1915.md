# I-53 · Peoples without a label, and the refugees of 1915

| | |
|---|---|
| Museum | The Catchline, the museum of Iraq (`amado2k5/iraq-museum`) |
| Needs | I-30b; I-50c |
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
   | Page | Label | Document | State on 26 December 2026 |
   |---|---|---|---|
   | 1915 | `Academic consensus` | Raymond Kévorkian, “The Armenian Genocide: A Complete History”, 2011; David Gaunt, “Massacres, Resistance, Protectors”, 2006 | wanted; not opened |
   | 1915 | `Official position of Turkey` | Ministry of Foreign Affairs of Turkey, “The Events of 1915 and the Turkish-Armenian Controversy over History: An Overview”, `https://www.mfa.gov.tr/the-events-of-1915-and-the-turkish-armenian-controversy-over-history_-an-overview.en.mfa`; the page bears no date: the day of reading is given | opened by the writer of this order on 26 December 2026 |
   | 1915 | `The Armenian community's own account` | Grigoris Balakian, “Armenian Golgotha”, 1922, in English 2009 | wanted; not opened |
   | 1915 | `The Assyrian, Chaldean and Syriac Christian community's own account` | Joseph Naayem, “Shall This Nation Die?”, New York, 1921 (a Chaldean priest) | wanted; not opened |
   | Armenians in Iraq | `The Armenian community's own account` | none known: the page waits | none known: missing |
   | Armenians in Iraq | `Academic consensus` | none known | none known: missing |

   “Wanted” names a work that the writer of this order knows by its title and has not opened: ground work checks title, year and number. “None known” stands on the page as the gap sentence. For a wanted document that has not come the gap sentence would be untrue, because the text exists: its label stays out of the frame, the closing part names the work as not read, and it counts as the one gap that a page may have.

   **What is missing today:** 1915: 3 of 4 accounts (`Academic consensus`, `The Armenian community's own account`, `The Assyrian, Chaldean and Syriac Christian community's own account`); Armenians in Iraq: 2 of 2 accounts (`The Armenian community's own account`, `Academic consensus`). Count again on the day of the order: a page goes in with one gap at most. A finding (of a court, of the Security Council, of a UN body) is no account and is not counted: “A framed page”, step 4. An official paper that was opened is cited at its address, after `robots.txt`, with its date and the day of reading. Its judging words stand inside its labelled account alone; a sentence of it that names an organisation of the hard block is neither quoted nor retold. No document is known for two accounts or more of: Armenians in Iraq. By “A framed page”, step 4, this page waits until ground work has found one. The other pages wait for nothing but their wanted documents, and never for this one.
- **Example, for the form:** `content/en/event/the-finds-of-samarra.md`, its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/the-finds-of-samarra-abroad.json`, its lines in `content/reviews/pages.json`. Two readers passed it at the third reading.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; `ingest/frames.json`; `ingest/selected/communities.json` and its step; `site/choices.json` (the grey lines); `content/reviews/pages.json`; `schema/sources.json` and `data/source/` for each new source; `ingest/own-manifest.jsonl`; `docs/work-orders/proof/I-53-pages.txt` and `I-53-five.md`; `ingest/reports/private-lists.json`; `site/addresses.lock`.

## Steps

1. Branch `wo/I-53-peoples-without-a-label-and-1915` from `main`. Open every source of “Inputs” and note, for each, whose account it can carry, and the last page that was read.
2. **The records.** Write `docs/work-orders/proof/I-53-pages.txt`, one record id a line, in the order of the table. An id of an item of the harvest is copied from the record that I-04 made (`grep -l '"id":"Q…"' data/*/*.jsonl`), and keeps the flag `contested`; a record that is not there is written by “Records by hand” into `ingest/selected/communities.json`, and its step `{ "name": "communities", "run": "selected", "stage": "library", "list": "communities" }` at the end of `ingest/order.json`. Each record keeps `below-floor` until both readers have said yes to its page. **A page that waits leaves nothing half done:** its frame (the row in `ingest/frames.json` for an imported record, `x.frame` for one by hand, and its row in `frames` of `schema/perspectives.json`), its text and its card are committed together with the readers' lines, or not at all.
3. **Write these pages,** each as “A framed page” says:
   | Record | Kind, `order` | Labels, in this order | Grey line leads to | What binds it to this land |
   |---|---|---|---|---|
   | `event/the-deportations-and-killings-of-1915-and-the-refugees-in-iraq`, “The deportations and killings of 1915, and the refugees in Iraq”, by hand | A, `modern` | `Academic consensus`; `Official position of Turkey`; `The Armenian community's own account`; `The Assyrian, Chaldean and Syriac Christian community's own account` | `place/baqubah` | “The camp of the refugees stood at Baquba.” |
   | Armenians in Iraq Q4793323; else `group/armenians-in-iraq` | D | `The Armenian community's own account`; `Academic consensus` | `place/baghdad` | “Armenians live in Baghdad and Basra.” |

   The last column is a sentence or an edge that a source must say, with that source in `x.s`; if the source says it otherwise, write what the source says. The page of the fourth column is looked up in `data/`: where the import gave the same place or house another id, that id is used.
4. **The list.** Write `docs/work-orders/proof/I-53-peoples.md`: every people or faith that a source of the harvest names as living in this land today and that has no label in section 1 of the frames; the name it uses for itself, the source of that name with its page, and the answer to one question with its proof: has it a published text by its own member or body? A tribe is not a people: the tribes of `out` in `schema/states.json` do not stand here.
5. **The records:** `group/bahais-of-iraq`, `group/dom-of-iraq` and `group/black-iraqis-of-basra` by hand, with `tie`, `below-floor`, and one line on where they live and which language they speak.
6. **The label** `The Armenian community's own account` is new. Add it to `labels` of `schema/perspectives.json` and the word “Armenian” to the line `<Community>'s own account` in section 1 of `docs/engineering/05-editorial-frames.md`, in the same pull request. The same for a people with yes in the list; without a text no label is added. The label comes in with the first page that uses it.
7. **The page on 1915** uses the four labels of the table in this order and the words “the deportations and killings of 1915”. Its core: who was driven out, from where, by dates; the way to this land; the camp at Baquba with the count of its people and who counted; where they went. “Genocide” stands inside the accounts that use it, with who uses it. If two of the accounts are missing, the page waits by “A framed page”, step 4.
8. For every account of a row that has no source of its holder, “A framed page”, step 4, says what the page prints and when the page waits. Ask `ground-work` once for what is missing.
9. Two fresh readers for each page, one after the other, on two models when possible. Repair, read again, write the lines into `content/reviews/pages.json`, take `below-floor` away as “A framed page” says, run the import, build, `addresses:lock`.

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
