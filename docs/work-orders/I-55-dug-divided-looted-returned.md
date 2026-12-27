# I-55 · What was dug, divided, looted and returned

| | |
|---|---|
| Museum | The Catchline, the museum of Iraq (`amado2k5/iraq-museum`) |
| Needs | I-05; I-09 |
| May run beside | every other order of group B; it shares `schema/perspectives.json`, `content/reviews/pages.json`, `ingest/frames.json`, `site/choices.json`, `ingest/order.json`, `ingest/own-manifest.jsonl`, `ingest/reports/private-lists.json` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus; both readers Opus and Sonnet |
| Size | 3 pages; the core of each 300 to 600 words, each account 100 to 200 words as an aim. Counted from sections 2, 5 and 7 of the frames |
| Second reader | yes, two fresh readers for every page, with the sources open: neither the writer nor the corrector |

## Goal

A visitor can follow the finds of this land from the ground to the place where they are kept: under which law and by whose decision, what was stolen in 2003, and what has come back.

## Read

- “A framed page”, “Papers of the United Nations and UNESCO”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 7 and 9.
- `docs/engineering/03-information-architecture.md`, sections 2.14, 2.17 and 2.26.

## Inputs

- **The frame of this order:**

**The row “What was dug and taken, 1840s to 1930s; the looting of 2003; human remains from the royal tombs”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: G.
   - The agreed core is taken from: each holder's own statement; the antiquities laws of the time; UNESCO and police records of returns.
   - Perspectives, in this order: Holder's statement, in the agreed core; Academic consensus or debate; Official position of Iraq.
   - The museum's own words: excavated, divided under the law of <year>, exported, looted, returned.
   - Left to those who use them: "gift"; "rescued"; "saved".

- **Sources, by whose account they carry:** **The laws:** the Ottoman laws on antiquities of 1869, 1874, 1884 and 1906, and the law of Iraq of 1924 and that of 1936: their texts are asked for; what the reports of the years say of them: Report on Iraq administration, April 1923-December 1924, `iraq-administration-1923-1924`; Report on Iraq administration, 1925, `iraq-administration-1925`; Report on Iraq administration, 1926, `iraq-administration-1926`; Report on the administration of Iraq for 1930 (1931), `report-admin-iraq-1930`; Report on the administration of Iraq for 1931 (1932), `report-admin-iraq-1931`. **The diggers:** A. H. Layard, Discoveries in the ruins of Nineveh and Babylon (1853), `discoveriesinrui00laya`; P. E. Botta, Letters on the discoveries at Nineveh (1850), `mbottasletterso00bottgoog`; H. Rassam, Asshur and the land of Nimrod (1897), `asshurlandofnimr00rass`; E. A. W. Budge, By Nile and Tigris, vol. 1 (1920), `byniletigrisnarr01budguoft`; J. P. Peters, Nippur, or Explorations and adventures on the Euphrates, vol. 1 (1897), `nippurorexplorat01pete`; R. Koldewey, Das wieder erstehende Babylon (1913), `wiedererstehende00kold`. **The holders:** the records of I-05 with their provenance; the pages of the holders by “A holder's site” of the README, each with the day on which it was read. **Royal tombs:** C. L. Woolley, The excavations at Ur and the Hebrew records (1929), `excavationsaturh0000wool`; read and cite only; the Penn Museum. **2003 and the returns:** resolution 1483 (`texts/wikisource/en/United_Nations_Security_Council_Resolution_<number>/`, an open source that prints the words of the paper: the page names both), paragraph 7; `modern/us-gov/govinfo/`, screened; UNESCO and police records: asked for. **An Iraqi voice of the time:** the reports of the Directorate of Antiquities and the press, `texts/articles/iraqi-journals/revolt-press.pdf` to begin with; if none is found, the page says so. **The pattern,** already read twice: `content/en/event/the-finds-of-samarra.md`.
- **Each account and its document:**
   | Page | Label | Document | State on 26 December 2026 |
   |---|---|---|---|
   | Dug and taken | `Academic debate` | Magnus Bernhardsson, “Reclaiming a Plundered Past”, University of Texas Press, 2005; and a work that holds another view | wanted; not opened |
   | Dug and taken | `Official position of Iraq` | Antiquities Law No. 59 of 1936; the law of 2002 and the constitution of 2005, which the slice cites as `source/iraq-antiquities-law-2002` and `source/constitution-of-iraq-2005` | in the harvest |
   | 2003 | `Academic consensus` | McGuire Gibson, in “Catastrophe! The Looting and Destruction of Iraq's Past”, Oriental Institute, Chicago, 2008; Matthew Bogdanos, “The Casualties of War”, American Journal of Archaeology 109, 2005 | wanted; not opened |
   | 2003 | `Official position of Iraq` | the law of 2002, as above, on what was stolen | in the harvest |
   | The dead of Ur | `Academic debate` | Aubrey Baadsgaard and others, “Human sacrifice and intentional corpse preservation in the Royal Cemetery of Ur”, Antiquity 85, 2011; Woolley, read and cited | wanted; not opened |
   | The dead of Ur | `Official position of Iraq` | none known: the gap sentence | none known: missing |

   “Wanted” names a work that the writer of this order knows by its title and has not opened: ground work checks title, year and number. “None known” stands on the page as the gap sentence. For a wanted document that has not come the gap sentence would be untrue, because the text exists: its label stays out of the frame, the closing part names the work as not read, and it counts as the one gap that a page may have.

   **What is missing today:** Dug and taken: 1 of 2 accounts (`Academic debate`); 2003: 1 of 2 accounts (`Academic consensus`); The dead of Ur: 2 of 2 accounts (`Academic debate`, `Official position of Iraq`). Count again on the day of the order: a page goes in with one gap at most. A finding (of a court, of the Security Council, of a UN body) is no account and is not counted: “A framed page”, step 4.
- **Example, for the form:** `content/en/event/the-finds-of-samarra.md`, its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/the-finds-of-samarra-abroad.json`, its lines in `content/reviews/pages.json`. Two readers passed it at the third reading.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; `ingest/frames.json`; `ingest/selected/dug-divided-looted-returned.json` and its step; `site/choices.json` (the grey lines); `content/reviews/pages.json`; `schema/sources.json` and `data/source/` for each new source; `ingest/own-manifest.jsonl`; `docs/work-orders/proof/I-55-pages.txt` and `I-55-five.md`; `ingest/reports/private-lists.json`; `site/addresses.lock`.

## Steps

1. Branch `wo/I-55-dug-divided-looted-returned` from `main`. Open every source of “Inputs” and note, for each, whose account it can carry, and the last page that was read.
2. **The records.** Write `docs/work-orders/proof/I-55-pages.txt`, one record id a line, in the order of the table. An id of an item of the harvest is copied from the record that I-04 made (`grep -l '"id":"Q…"' data/*/*.jsonl`), and keeps the flag `contested`; a record that is not there is written by “Records by hand” into `ingest/selected/dug-divided-looted-returned.json`, and its step `{ "name": "dug-divided-looted-returned", "run": "selected", "stage": "library", "list": "dug-divided-looted-returned" }` at the end of `ingest/order.json`. Each record keeps `below-floor` until both readers have said yes to its page. **A page that waits leaves nothing half done:** its frame (the row in `ingest/frames.json` for an imported record, `x.frame` for one by hand, and its row in `frames` of `schema/perspectives.json`), its text and its card are committed together with the readers' lines, or not at all.
3. **Write these pages,** each as “A framed page” says:
   | Record | Kind, `order` | Labels, in this order | Grey line leads to | What binds it to this land |
   |---|---|---|---|---|
   | `topic/what-was-dug-and-taken-1840s-to-1930s`, “What was dug and taken, 1840s to 1930s”, by hand | G, `modern` | `Academic debate`; `Official position of Iraq` | `holder/national-museum-of-iraq` | `start` 1842, `end` 1939, each year with its source |
   | `event/the-looting-of-2003`, “The looting of 2003”, by hand | G, `modern` | `Academic consensus`; `Official position of Iraq` | `holder/national-museum-of-iraq` | `start` 2003; an edge `located_in` to `place/baghdad` |
   | `topic/human-remains-from-the-royal-tombs-of-ur`, “The dead of the royal tombs of Ur”, by hand | G, `modern` | `Academic debate`; `Official position of Iraq` | `place/ur` | an edge `located_in` to `place/ur` |

   The last column is a sentence or an edge that a source must say, with that source in `x.s`; if the source says it otherwise, write what the source says. The page of the fourth column is looked up in `data/`: where the import gave the same place or house another id, that id is used.
4. **“Holder's statement”** is the first perspective of the row and no label: it stands in the core, attributed and dated: “The museum in <city> states: …”. Each holder that has 20 things or more in the import is named, in the order of the number.
5. **What two readers asked for on the page of Samarra is done here from the start.** For each dig that the first page names: the law and the permit of the time; who decided the division, and under which rule of the country; the holder's own words, with the day on which they were read; what came back; an Iraqi voice of the time, or the sentence “The museum looked for an Iraqi voice of these years and has not found one.”; a scholar known only through another text given as such; a statement about another dig marked as about that dig; a title that takes no side. Write one row for each dig into `docs/work-orders/proof/I-55-digs.md`: dig, years, law, permit, who decided, holders, source with page.
6. The digs: Khorsabad and Nineveh (Botta), Nimrud and Nineveh (Layard, Rassam), Girsu, Nippur, Babylon and Assur (the German Oriental Society), Ur, Kish. The first law of Iraq is of 1924: which finds were divided under it, and what the law of 1936 changed, as sources say.
7. The looting: the days of April 2003, what was taken, the count with who counted and how it changed, the sites in the south in words that help nobody to find one, what came back and from which states, what is still missing.
8. The dead of Ur: one quiet sentence for each fact: how many, who dug them, what is debated about how they died, where they are kept today and who says so. No picture and no link to one. If a holder has said what it will do with human remains, its words and their day.
9. The holders of the harvest get their text at `/holder/<slug>/`: 60 to 150 words, what they hold from this land by their own numbers, and how it came there in their own words. These are accounts of this order in `docs/work-orders/accounts.md`.
10. For every account of a row that has no source of its holder, “A framed page”, step 4, says what the page prints and when the page waits. Ask `ground-work` once for what is missing.
11. Two fresh readers for each page, one after the other, on two models when possible. Repair, read again, write the lines into `content/reviews/pages.json`, take `below-floor` away as “A framed page” says, run the import, build, `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The words of the row are the museum's words. No synonym is chosen for them.
- No organisation that the hard block covers is named, quoted or pointed to, not in a note, a citation, a file name, a branch or a commit message. A source whose title or address names one is not cited.
- Excavated, divided under the law of <year>, exported, looted, returned: each only when a document says it.
- “Gift”, “rescued” and “saved” belong to the holder.
- A dealer or a collector who may be living is not named, unless a judgment names them.
- A present tense is written only of what was true on the day of the source, and the day stands beside it.
- Iraq's demand for a thing is its official position only from a text of Iraq's own office.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a holder's record says that a thing left Iraq after 1990: name the gap in the holder's words, and ask before you call it anything;
- the two readers give different answers to one of the five questions, twice in a row.

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page of this order as unread |
| `node .engine/bin/museum.ts check frames`, `check own-voice` and `check safety` | all pass |
| `python3 -I docs/work-orders/proof.py framed I-55 3`, after the build | 3 records, each with its frame, both readers' line and its page, or a row in `docs/work-orders/QUESTIONS.md` for a page that waits |
| `python3 -I docs/work-orders/proof.py views core=300-600 account=100-200 @docs/work-orders/proof/I-55-pages.txt` | core 300 to 600 words; two accounts or more, each with a citation. An account outside 100 to 200 words, or a longest above 1.5 times the shortest, prints a WARNING: an aim, not a fault |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/I-55-five.md 5 @docs/work-orders/proof/I-55-pages.txt` | 0 open, 5 rows for each page that goes in: one row for each page and each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 3: every holder that a source names stands on the page or in its list of gaps, Istanbul and Baghdad too. |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/I-55-digs.md 9` | 0 open: each dig with law, permit, who decided, holders and source |
| `python3 -I docs/work-orders/proof.py accounts I-55`, after the build | 0 missing or without a page |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: for each page: its accounts, each with its source; the accounts that are missing; the answers of both readers; the last page read of each source that ends in a judgment or a count. The table of the digs.
