# I-50b · The war with Iran; Kuwait, the sanctions, March 1991 and the marshes

| | |
|---|---|
| Museum | The Catchline, the museum of Iraq (`amado2k5/iraq-museum`) |
| Needs | I-09 |
| May run beside | every other order of group B; it shares `schema/perspectives.json`, `content/reviews/pages.json`, `ingest/frames.json`, `site/choices.json`, `ingest/order.json`, `ingest/own-manifest.jsonl`, `ingest/reports/private-lists.json` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus; both readers Opus and Sonnet |
| Size | 5 pages; the core of each 300 to 600 words, each account 100 to 200 words as an aim. Counted from sections 2, 5 and 7 of the frames |
| Second reader | yes, two fresh readers for every page, with the sources open: neither the writer nor the corrector |

## Goal

Five pages tell of two wars, of the sanctions, of March 1991 and of the draining of the marshes, from the papers of the time and with the words of every side under its own label.

## Read

- “A framed page”, “Papers of the United Nations and UNESCO”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 7 and 9.
- `docs/engineering/03-information-architecture.md`, sections 2.14, 2.17 and 2.26.

## Inputs

- **The frames of this order:**

1. **The row “The war with Iran, 1980 to 1988”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: A.
   - The agreed core is taken from: UN resolutions and reports; counts with who counted.
   - Perspectives, in this order: Findings of the Security Council; Academic consensus; Official positions of Iran and Iraq.
   - The museum's own words: "the war between Iraq and Iran"; "Iran's forces", "Iraq's forces".
   - Left to those who use them: each side's name for the war; "aggressor"; "martyr".
2. **The row “Kuwait, 1990 and 1991; the sanctions; the fighting in the south and the north in March 1991; the marshes”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: A.
   - The agreed core is taken from: UN resolutions; UN agency reports; counts with who counted.
   - Perspectives, in this order: Findings of UN bodies; Academic consensus; Official positions of Iraq and Kuwait; Shi'i, Kurdish and Marsh Arab accounts.
   - The museum's own words: sent its army into Kuwait, was driven out, bombed, drained.
   - Left to those who use them: "liberation"; "mother of battles"; "uprising" and "riot" as judgments.

- **Sources, by whose account they carry:** **Security Council:** resolutions 660, 661, 662, 665, 678, 687, 688, 986 (`texts/wikisource/en/United_Nations_Security_Council_Resolution_<number>/`, an open source that prints the words of the paper: the page names both). The papers of the United Nations are closed to our programs: “Papers of the United Nations and UNESCO” of the README. Wanted from ground work, by number: resolutions 479 (1980), 598 (1987), 612 and 620 (1988); S/23273 (1991); the reports of the UN agencies on the sanctions; the report of UNEP of 2001 on the marshes. **Iraq, Iran, Kuwait:** the treaty of 1937, in `modern/law/treaties/`; the letters of the table. **United Kingdom:** the written answers of 19 March 1991, `modern/uk-parliament/`. **United States:** `modern/us-gov/govinfo/`, each paper screened before it is opened further. **Marshes:** `articles/pmc/PMC5328742/` and `PMC12252324/`; the set `el-chafi-marsh` of `zenodo`. **Shi'i, Kurdish and Marsh Arab accounts:** by the table.
- **Each account and its document:**
   | Page | Label | Document | State on 26 December 2026 |
   |---|---|---|---|
   | The war with Iran | `Finding of the United Nations Security Council` | resolution 598 of 20 July 1987 | wanted; not opened; until it is read, the label stays out of the frame and the closing part names it |
   | The war with Iran | `Academic consensus` | Pierre Razoux, “The Iran-Iraq War”, Harvard University Press, 2015; and a second work that agrees with it | wanted; not opened |
   | The war with Iran | `Official position of Iran` | letter of the Permanent Representative of Iran of 17 July 1988, S/20020 | wanted; not opened; an official position that nobody has opened counts as missing |
   | The war with Iran | `Official position of Iraq` | none known: the gap sentence | none known: missing |
   | Kuwait | `Finding of the United Nations Security Council` | resolutions 660 of 2 August 1990 and 687 of 3 April 1991 (`texts/wikisource/en/`) | in the harvest |
   | Kuwait | `Academic consensus` | Lawrence Freedman and Efraim Karsh, “The Gulf Conflict 1990–1991”, Princeton University Press, 1993; and a second work | wanted; not opened |
   | Kuwait | `Official position of Iraq` | letter of 6 April 1991 by which Iraq accepted resolution 687, S/22456 | wanted; not opened; an official position that nobody has opened counts as missing |
   | Kuwait | `Official position of Kuwait` | letter of the Permanent Representative of Kuwait of 2 August 1990, S/21423 | wanted; not opened; an official position that nobody has opened counts as missing |
   | The sanctions | `Finding of the United Nations Security Council` | resolutions 661 of 6 August 1990 and 986 of 14 April 1995 (`texts/wikisource/en/`) | in the harvest |
   | The sanctions | `Academic debate` | Tim Dyson and Valeria Cetorelli, “Changing views on child mortality and economic sanctions in Iraq”, BMJ Global Health 2, 2017, e000311 | wanted; not opened |
   | The sanctions | `Official position of Iraq` | none known: the gap sentence | none known: missing |
   | March 1991 | `Finding of the United Nations Security Council` | resolution 688 of 5 April 1991 (`texts/wikisource/en/`) | in the harvest |
   | March 1991 | `Academic consensus` | Dina Rizk Khoury, “Iraq in Wartime”, Cambridge University Press, 2013; and a second work | wanted; not opened |
   | March 1991 | `Official position of Iraq` | Constitution of Iraq, 2005, the preamble, which names the “Sha'abaniyya” | in the harvest |
   | March 1991 | `The Shi'i Arab community's own account` | none known: the gap sentence | none known: missing |
   | March 1991 | `The Kurdish community's own account` | none known: the gap sentence | none known: missing |
   | The marshes | `Academic consensus` | `articles/pmc/PMC5328742/` and `articles/pmc/PMC12252324/` | in the harvest |
   | The marshes | `Official position of Iraq` | Constitution of Iraq, 2005, the preamble, which names the marshes | in the harvest |
   | The marshes | `The Marsh Arab community's own account` | none known: the gap sentence | none known: missing |

   “Wanted” names a work that the writer of this order knows by its title and has not opened: ground work checks title, year and number. “None known” stands on the page as the gap sentence. For a wanted document that has not come the gap sentence would be untrue, because the text exists: its label stays out of the frame, the closing part names the work as not read, and it counts as the one gap that a page may have.

   **What is missing today:** The war with Iran: 3 of 3 accounts (`Academic consensus`, `Official position of Iran`, `Official position of Iraq`); Kuwait: 3 of 3 accounts (`Academic consensus`, `Official position of Iraq`, `Official position of Kuwait`); The sanctions: 2 of 2 accounts (`Academic debate`, `Official position of Iraq`); March 1991: 3 of 4 accounts (`Academic consensus`, `The Shi'i Arab community's own account`, `The Kurdish community's own account`); The marshes: 1 of 3 accounts (`The Marsh Arab community's own account`). Count again on the day of the order: a page goes in with one gap at most. A finding (of a court, of the Security Council, of a UN body) is no account and is not counted: “A framed page”, step 4. No document is known for two accounts or more of: March 1991. By “A framed page”, step 4, this page waits until ground work has found one. The other pages wait for nothing but their wanted documents, and never for this one.
- **Example, for the form:** `content/en/event/the-finds-of-samarra.md`, its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/the-finds-of-samarra-abroad.json`, its lines in `content/reviews/pages.json`. Two readers passed it at the third reading.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; `ingest/frames.json`; `ingest/selected/iran-kuwait-1991-the-marshes.json` and its step; `site/choices.json` (the grey lines); `content/reviews/pages.json`; `schema/sources.json` and `data/source/` for each new source; `ingest/own-manifest.jsonl`; `docs/work-orders/proof/I-50b-pages.txt` and `I-50b-five.md`; `ingest/reports/private-lists.json`; `site/addresses.lock`.

## Steps

1. Branch `wo/I-50b-iran-kuwait-1991-the-marshes` from `main`. Open every source of “Inputs” and note, for each, whose account it can carry, and the last page that was read.
2. **The records.** Write `docs/work-orders/proof/I-50b-pages.txt`, one record id a line, in the order of the table. An id of an item of the harvest is copied from the record that I-04 made (`grep -l '"id":"Q…"' data/*/*.jsonl`), and keeps the flag `contested`; a record that is not there is written by “Records by hand” into `ingest/selected/iran-kuwait-1991-the-marshes.json`, and its step `{ "name": "iran-kuwait-1991-the-marshes", "run": "selected", "stage": "library", "list": "iran-kuwait-1991-the-marshes" }` at the end of `ingest/order.json`. Each record keeps `below-floor` until both readers have said yes to its page. **A page that waits leaves nothing half done:** its frame (the row in `ingest/frames.json` for an imported record, `x.frame` for one by hand, and its row in `frames` of `schema/perspectives.json`), its text and its card are committed together with the readers' lines, or not at all.
3. **Write these pages,** each as “A framed page” says:
   | Record | Kind, `order` | Labels, in this order | Grey line leads to | What binds it to this land |
   |---|---|---|---|---|
   | the record of the Iran–Iraq War Q82664, with the label “The war between Iraq and Iran, 1980 to 1988” | A, `modern` | `Finding of the United Nations Security Council`; `Academic consensus`; `Official position of Iran`; `Official position of Iraq` | `place/shatt-al-arab` | `start` 1980, `end` 1988 |
   | the record of the Iraqi invasion of Kuwait Q856650, with the label “Kuwait, August 1990 to February 1991”; the Gulf War Q37643 is told on it and keeps its flag | A, `modern` | `Finding of the United Nations Security Council`; `Academic consensus`; `Official position of Iraq`; `Official position of Kuwait` | `place/umm-qasr` | `start` 1990, `end` 1991 |
   | `topic/the-sanctions-on-iraq-1990-to-2003`, “The sanctions, 1990 to 2003”, by hand | A, `modern` | `Finding of the United Nations Security Council`; `Academic debate`; `Official position of Iraq` | `place/basra` | `start` 1990, `end` 2003 |
   | the record of the 1991 Iraqi uprisings Q760002, with the label “March 1991 in the south and the north” | A, `modern` | `Finding of the United Nations Security Council`; `Academic consensus`; `Official position of Iraq`; `The Shi'i Arab community's own account`; `The Kurdish community's own account` | `place/karbala` | `start` 1991 |
   | the record of the Draining of the Mesopotamian Marshes Q5305560, with the label “The draining of the marshes” | A, `modern` | `Academic consensus`; `Official position of Iraq`; `The Marsh Arab community's own account` | `place/mesopotamian-marshes` | an edge `located_in` to the marshes |

   The last column is a sentence or an edge that a source must say, with that source in `x.s`; if the source says it otherwise, write what the source says. The page of the fourth column is looked up in `data/`: where the import gave the same place or house another id, that id is used.
4. Each page begins with what both sides' papers agree on: days, places, the text of a resolution. The dead are counted for each side, with who counted.
5. The sanctions: the numbers on the death of children have a history of their own. The page gives each survey with its year, its authors and what was later found about it.
6. The marshes: the survey of the UN Environment Programme, “The Mesopotamian Marshlands: Demise of an Ecosystem”, UNEP/DEWA/TR.01-3, 2001, stands in the core under its name, because the closed list of labels has no finding of that body. How large they were, by which survey, in which year; the canals that were dug, who ordered them as a source says; what came back after 2003, with its year.
7. For every account of a row that has no source of its holder, “A framed page”, step 4, says what the page prints and when the page waits. Ask `ground-work` once for what is missing.
8. Two fresh readers for each page, one after the other, on two models when possible. Repair, read again, write the lines into `content/reviews/pages.json`, take `below-floor` away as “A framed page” says, run the import, build, `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The words of the row are the museum's words. No synonym is chosen for them.
- No organisation that the hard block covers is named, quoted or pointed to, not in a note, a citation, a file name, a branch or a commit message. A source whose title or address names one is not cited.
- No corps, party or movement is named on any side: “Iran's forces”, “Iraq's forces”, “the government of the Ba'th party”.
- The names of each side for a war stand under that side's label, with the day of the text.
- “Uprising” and “riot” are words of sides: “the fighting in the south and the north in March 1991”.
- An account of a community is written only from a text by its own member or body.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- an official position is found only in a speech that names a blocked organisation;
- the two readers give different answers to one of the five questions, twice in a row.

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page of this order as unread |
| `node .engine/bin/museum.ts check frames`, `check own-voice` and `check safety` | all pass |
| `python3 -I docs/work-orders/proof.py framed I-50b 5`, after the build | 5 records, each with its frame, both readers' line and its page, or a row in `docs/work-orders/QUESTIONS.md` for a page that waits |
| `python3 -I docs/work-orders/proof.py views core=300-600 account=100-200 @docs/work-orders/proof/I-50b-pages.txt` | core 300 to 600 words; two accounts or more, each with a citation. An account outside 100 to 200 words, or a longest above 1.5 times the shortest, prints a WARNING: an aim, not a fault |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/I-50b-five.md 5 @docs/work-orders/proof/I-50b-pages.txt` | 0 open, 5 rows for each page that goes in: one row for each page and each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 3: Iran, Iraq and Kuwait stand on the page or in its list of gaps. |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: for each page: its accounts, each with its source; the accounts that are missing; the answers of both readers; the last page read of each source that ends in a judgment or a count.
