# I-30b · Communities whose own text is still sought

| | |
|---|---|
| Museum | The Catchline, the museum of Iraq (`amado2k5/iraq-museum`) |
| Needs | I-09; I-30a |
| May run beside | every other order of group B but I-30a, I-30b and I-53: these three run one after the other, because all write `ingest/selected/communities.json`; with the others it shares `schema/perspectives.json`, `content/reviews/pages.json`, `ingest/frames.json`, `site/choices.json`, `ingest/order.json`, `ingest/own-manifest.jsonl`, `ingest/reports/private-lists.json` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus; both readers Opus and Sonnet |
| Size | 6 pages; each page 400 to 700 words, each account 100 to 200 words as an aim. Counted from sections 2, 5 and 7 of the frames |
| Second reader | yes, two fresh readers for every page, with the sources open: neither the writer nor the corrector |

## Goal

Sunni Arabs, Turkmen, Shabak, Kaka'i, Fayli Kurds and Marsh Arabs have their record and their name in the list of peoples. Each gets its page on the day that a text of its own has been found and read.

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

- **Sources, by whose account they carry:** No text by a member of these six stood in the harvest on 26 December 2026. Academic and for the agreed facts: `texts/articles/iraqi-journals/iraqi-families.pdf`; the set `el-chafi-marsh` of `zenodo`; Tables and family trees of the Arab tribes of the Baghdad wilayat (1918), `arab-tribes-of-the-baghdad-wilayat`; the articles “Iraqi Turkmen”, “Shabaks”, “Yarsanism”, “Feyli Kurds”, “Marsh Arabs” and “Sunni Islam in Iraq” of the English Wikipedia. Not an own account: reports of officers, and the travel books on the marshes.
- **Example, for the form:** `content/en/event/the-finds-of-samarra.md`, its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/the-finds-of-samarra-abroad.json`, its lines in `content/reviews/pages.json`. Two readers passed it at the third reading.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; `ingest/frames.json`; `ingest/selected/communities.json` and its step; `site/choices.json` (the grey lines); `content/reviews/pages.json`; `schema/sources.json` and `data/source/` for each new source; `ingest/own-manifest.jsonl`; `docs/work-orders/proof/I-30b-pages.txt` and `I-30b-five.md`; `ingest/reports/private-lists.json`; `site/addresses.lock`.

## Steps

1. Branch `wo/I-30b-communities-whose-text-is-sought` from `main`. Open every source of “Inputs” and note, for each, whose account it can carry, and the last page that was read.
2. **The records.** Write `docs/work-orders/proof/I-30b-pages.txt`, one record id a line, in the order of the table. An id of an item of the harvest is copied from the record that I-04 made (`grep -l '"id":"Q…"' data/*/*.jsonl`), and keeps the flag `contested`; a record that is not there is written by “Records by hand” into `ingest/selected/communities.json`, and its step `{ "name": "communities", "run": "selected", "stage": "library", "list": "communities" }` at the end of `ingest/order.json`. Each record keeps `below-floor` until both readers have said yes to its page. **A page that waits leaves nothing half done:** its frame (the row in `ingest/frames.json` for an imported record, `x.frame` for one by hand, and its row in `frames` of `schema/perspectives.json`), its text and its card are committed together with the readers' lines, or not at all.
3. **Write these pages,** each as “A framed page” says:
   | Record | Kind, `order` | Labels, in this order | Way out | What binds it to this land |
   |---|---|---|---|---|
   | `group/sunni-arabs`, by hand | D | `The Sunni Arab community's own account`; `Academic consensus` | `place/baghdad` | “Sunni Arabs live in Baghdad and in the west.” |
   | Iraqi Turkmen Q1165171; else `group/turkmen` | D | `The Turkmen community's own account`; `Academic consensus` | `place/kirkuk` | “Turkmen live at Kirkuk and Tal Afar.” |
   | `group/shabak`, by hand | D | `The Shabak community's own account`; `Academic consensus` | `place/mosul` | “The Shabak live in villages east of Mosul.” |
   | `group/kakai`, by hand | D | `The Kaka'i community's own account`; `Academic consensus` | `place/kirkuk` | “Kaka'i live south of Kirkuk.” |
   | `group/fayli-kurds`, by hand | D | `The Fayli Kurdish community's own account`; `Academic consensus` | `place/khanaqin` | “Fayli Kurds live in Baghdad and along the border.” |
   | `group/marsh-arabs`, by hand | D | `The Marsh Arab community's own account`; `Academic consensus` | `place/amarah` | “Marsh Arabs live in the marshes of the south.” |

   The last column is a sentence or an edge that a source must say, with that source in `x.s`; if the source says it otherwise, write what the source says. The page of the fourth column is looked up in `data/`: where the import gave the same place or house another id, that id is used.
4. **The records first.** All six are written with `label`, `names`, `desc`, `tie` and their sources, and with `below-floor`: so the name stands in the list at `/group/`, without a link, with “Its page is not written yet.”
5. **Then look for a text of each community's own,** in this order: the harvest as it stands today; a council, a society or a foundation of the community with a public page whose `robots.txt` lets it be read; a book by a member with a free text. Write each find and each search into `docs/work-orders/proof/I-30b-sources.md`: community, what was found, who wrote it and what ties the writer to the community, licence, last page read, yes or no.
6. **A page is written only for a community with yes.** Its text is as I-30a, step 5, says. For the others nothing is committed but the record: one row for each in `docs/work-orders/QUESTIONS.md` names the wanted source, and the row goes to `ground-work`.
7. For every account of a row that has no source of its holder, “A framed page”, step 4, says what the page prints and when the page waits. Ask `ground-work` once for what is missing.
8. Two fresh readers for each page, one after the other, on two models when possible. Repair, read again, write the lines into `content/reviews/pages.json`, take `below-floor` away as “A framed page” says, run the import, build, `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The words of the row are the museum's words. No synonym is chosen for them.
- No organisation that the hard block covers is named, quoted or pointed to, not in a note, a citation, a file name, a branch or a commit message. A source whose title or address names one is not cited.
- No page is filled with what others say of a community. A page that waits is no fault.
- Nobody is put into a community by a name or a place of birth.
- The deportations of Fayli Kurds and the draining of the marshes belong to I-50a and I-50b: one dated line and the link.
- No letter to a community, a council or a person goes out: contacts are the founder's (question 3 of the README).

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a community says of itself that it is a part of another: write both statements and ask;
- the two readers give different answers to one of the five questions, twice in a row.

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page of this order as unread |
| `node .engine/bin/museum.ts check frames`, `check own-voice` and `check safety` | all pass |
| `python3 -I docs/work-orders/proof.py framed I-30b 6`, after the build | 6 records, each with its frame, both readers' line and its page, or a row in `docs/work-orders/QUESTIONS.md` for a page that waits |
| `python3 -I docs/work-orders/proof.py views page=400-700 account=100-200 @docs/work-orders/proof/I-30b-pages.txt` | 400 to 700 words on the whole page; two accounts or more, each with a citation. An account outside 100 to 200 words, or a longest above 1.5 times the shortest, prints a WARNING: an aim, not a fault |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/I-30b-five.md` | 0 open, 5 rows for each page that goes in: one row for each page and each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Only pages that were written have rows; with none the file says so with the day. |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/I-30b-sources.md 6` | one row or more for each of the six, 0 open |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: for each page: its accounts, each with its source; the accounts that are missing; the answers of both readers; the last page read of each source that ends in a judgment or a count. The six, each with yes or no.
