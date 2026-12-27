# The work orders of The Catchline, the museum of Iraq

This folder holds 63 work orders that turn the thin slice into the whole museum: 10 for its foundation (A), 48 for its content and its features (B)
and 5 for the opening and after it (C). Whoever takes an order needs that order, this file, and the documents that the order names, and nothing else.

The rules of `docs/work-orders/README.md` of the engine apply to every order. `docs/engineering/05-editorial-frames.md` stands above every order:
its words are used to the letter. An order that begins writes its line in `STATE.md`; a question goes into `QUESTIONS.md`.

## All orders, in the order of work

“Needs” names orders of this folder (I), orders of the engine (E) and answers. The full wording stands in the head of each order.

### Foundation (A)

| ID | Title | Needs | May run beside | Model | Second reader | Size |
|---|---|---|---|---|---|---|
| I-01 | [The base lists](I-01-base-lists.md) | the thin slice (merged as pull request 8) | nothing: every other order of this folder waits for it | Sonnet | yes | 22 seats, 5 parts, 19 governorates, 16 holders, 49 sources; 16 files of the slice (counted with … |
| I-02 | [Places: the outline and the gazetteer](I-02-places.md) | I-01; E-01; E-09 | I-08; both write `ingest/order.json` (“Files that several orders … | Sonnet | no | Measured on 26 December 2026: 44,490 items in `index/wikidata/compact.jsonl.gz`; 7,950 names in … |
| I-03 | [islam.museum's records of this land](I-03-islam-museum-records.md) | I-02 (it writes the outline that this step reads); E-02 | I-08; both write `ingest/order.json` (“Files that several orders … | Haiku | no | Measured for `contracts/im.md` at the commit below: 2,976 records with drafts, 1,169 of them … |
| I-04 | [States, rulers, persons, events and works](I-04-states-rulers-persons.md) | I-03; E-03 | I-08; both write `ingest/order.json` (“Files that several orders … | Sonnet | yes | Measured on 27 December 2026 in `index/must-not-miss/`: 96 states and dynasties, 1,480 persons … |
| I-05 | [Objects from the open collections](I-05-objects.md) | I-04; E-13 | I-08; both write `ingest/order.json` (“Files that several orders … | Sonnet | yes | Measured on 26 December 2026: `met` 2,834 records and 2,831 pictures, `penn-museum` 42,242 rows … |
| I-06 | [Pictures](I-06-pictures.md) | I-05; E-14 | I-07 and I-08; all three write `ingest/order.json` (“Files that … | Sonnet for the import; Opus for every look | yes | Measured on 26 December 2026: `met` 2,831 pictures, `berlin-muenzkabinett` 412 … |
| I-07 | [Roads, rivers and a railway](I-07-routes.md) | I-02; E-12 | I-03 to I-06; all write `ingest/order.json` (“Files that several … | Sonnet | no | 10 routes by hand. None of the 23 segments of `itiner-e` in the harvest lies in Iraq (counted … |
| I-08 | [The library: books, articles, inscriptions](I-08-library.md) | I-01; E-10; E-11 | I-02 to I-07; all write `ingest/order.json` (“Files that several … | Sonnet | no | Measured on 26 December 2026: `archive-org` 536 items; `aco` 400 volumes (308 printed in 1931 … |
| I-09 | [Flags, gaps, and the sharing out of the accounts](I-09-flags-and-gaps.md) | I-03; I-04; I-05; I-06; I-07; I-08 | I-09a, which changes no record; nothing else, because it reads every … | Sonnet; the second reader Opus | yes | every record of `data/`, counted with `wc -l data/*/*.jsonl`; estimated 45,000 to 60,000, most … |
| I-09a | [Open sources for the framed pages](I-09a-open-sources-for-the-framed-pages.md) | I-01 | every other order of group A: it reads the harvest and the web, and … | Opus | yes | 28 pages with 47 needed accounts that are not in hand, at most 20 minutes a page; then a second … |

### Content and features (B)

| ID | Title | Needs | May run beside | Model | Second reader | Size |
|---|---|---|---|---|---|---|
| I-10 | [Seat 1: Before any seat](I-10-before-any-seat.md) | I-09 | every other order of group B; it shares `site/choices.json` … | Opus | no | estimated: 10 to 20 accounts. The exact number of accounts is the row count of this order in … |
| I-11 | [Seat 2: Uruk and the first cities](I-11-uruk.md) | I-09 | every other order of group B; it shares `site/choices.json` … | Opus | no | estimated: 5 to 15 accounts, most of them things. The exact number of accounts is the row count … |
| I-12 | [Seat 3: Kish, Ur, Lagash and Umma](I-12-the-city-states.md) | I-09 | every other order of group B; it shares `site/choices.json` … | Opus | no | estimated: 20 to 40 accounts. The exact number of accounts is the row count of this order in … |
| I-13 | [Seat 4: Akkad](I-13-akkad.md) | I-09 | every other order of group B; it shares `site/choices.json` … | Opus | yes | estimated: 8 to 20 accounts. One tension card. The exact number of accounts is the row count of … |
| I-14 | [Seat 5: Ur, the Third Dynasty](I-14-ur.md) | I-09 | every other order of group B; it shares `site/choices.json` … | Opus | no | estimated: 10 to 20 accounts. The harvest holds many thousand tablets of these years as lists. … |
| I-15 | [Seat 6: Isin and Larsa](I-15-isin-and-larsa.md) | I-09 | every other order of group B; it shares `site/choices.json` … | Opus | no | estimated: 3 to 10 accounts. The exact number of accounts is the row count of this order in … |
| I-16 | [Seat 7: Babylon, the first dynasty](I-16-babylon.md) | I-09 | every other order of group B; it shares `site/choices.json` … | Opus | no | estimated: 8 to 20 accounts. The exact number of accounts is the row count of this order in … |
| I-17 | [Seat 8: Dur-Kurigalzu and Babylon under the Kassites](I-17-dur-kurigalzu.md) | I-09 | every other order of group B; it shares `site/choices.json` … | Opus | no | estimated: 3 to 10 accounts. The exact number of accounts is the row count of this order in … |
| I-18 | [Seat 9: Assur](I-18-assur.md) | I-09 | every other order of group B; it shares `site/choices.json` … | Opus | no | estimated: 10 to 25 accounts. The exact number of accounts is the row count of this order in … |
| I-19 | [Seat 10: Kalhu, Dur-Sharrukin and Nineveh](I-19-kalhu-dur-sharrukin-and-nineveh.md) | I-09 | every other order of group B; it shares `site/choices.json` … | Opus | no | estimated: 25 to 45 accounts. The exact number of accounts is the row count of this order in … |
| I-19a | [Seat 11: Babylon again](I-19a-babylon-again.md) | I-09 | every other order of group B; it shares `site/choices.json` … | Opus | yes | estimated: 10 to 20 accounts. One tension card. The exact number of accounts is the row count … |
| I-19b | [Seat 12: Babylon under the Persian kings](I-19b-babylon-persian-kings.md) | I-09 | every other order of group B; it shares `site/choices.json` … | Opus | no | estimated: 4 to 10 accounts. The exact number of accounts is the row count of this order in … |
| I-19c | [Seat 13: Seleucia on the Tigris](I-19c-seleucia.md) | I-09 | every other order of group B; it shares `site/choices.json` … | Opus | no | estimated: 5 to 12 accounts. The exact number of accounts is the row count of this order in … |
| I-19d | [Seat 14: Ctesiphon, Hatra and al-Hira](I-19d-ctesiphon.md) | I-09 | every other order of group B; it shares `site/choices.json` … | Opus | no | estimated: 25 to 45 accounts. The exact number of accounts is the row count of this order in … |
| I-19e | [Seat 15: Kufa and Basra](I-19e-kufa-and-basra.md) | I-09 | every other order of group B; it shares `site/choices.json` … | Opus | yes | estimated: 15 to 30 accounts. The exact number of accounts is the row count of this order in … |
| I-19f | [Seat 16: Wasit](I-19f-wasit.md) | I-09 | every other order of group B; it shares `site/choices.json` … | Opus | no | estimated: 4 to 10 accounts. The exact number of accounts is the row count of this order in … |
| I-19g | [Seat 17: Baghdad](I-19g-baghdad.md) | I-09 | every other order of group B; it shares `site/choices.json` … | Opus | no | estimated: 25 to 50 accounts. The exact number of accounts is the row count of this order in … |
| I-19h | [Seat 18: Samarra](I-19h-samarra.md) | I-09 | every other order of group B; it shares `site/choices.json` … | Opus | no | estimated: 10 to 20 accounts. The slice wrote the text (four paragraphs), the framed page and … |
| I-19i | [Seat 19: Baghdad again](I-19i-baghdad-again.md) | I-09 | every other order of group B; it shares `site/choices.json` … | Opus | no | estimated: 40 to 70 accounts: the longest list of persons. The exact number of accounts is the … |
| I-19j | [Seat 20: Baghdad under rulers who sat elsewhere](I-19j-baghdad-jalayirids.md) | I-09 | every other order of group B; it shares `site/choices.json` … | Opus | no | estimated: 8 to 15 accounts. The exact number of accounts is the row count of this order in … |
| I-19k | [Seat 21: Baghdad, Mosul and Basra under the Ottoman sultans](I-19k-baghdad-ottoman-sultans.md) | I-09 | every other order of group B; it shares `site/choices.json` … | Opus | no | estimated: 20 to 40 accounts. The exact number of accounts is the row count of this order in … |
| I-19l | [Seat 22: Baghdad since 1917; Erbil for the Kurdistan Region](I-19l-baghdad-mandate-kingdom-republic.md) | I-09; I-50a; I-50b; I-50c; I-51; I-52 | every other order of group B; it shares `site/choices.json` … | Opus | yes | estimated: 20 to 40 accounts, none of them of a subject under a frame. The exact number of … |
| I-20 | [The part of the country: The south and the marshes](I-20-south-and-marshes.md) | I-09 | every other order of group B; it shares `ingest/places.json` … | Opus | no | estimated: 50 to 70 accounts of places and monuments. The exact number of accounts is the row … |
| I-21 | [The part of the country: The middle](I-21-middle.md) | I-09 | every other order of group B; it shares `ingest/places.json` … | Opus | no | estimated: 100 to 140 accounts of places and monuments: two builders may share it by … |
| I-22 | [The part of the country: The north and the Jazira](I-22-north-and-jazira.md) | I-09 | every other order of group B; it shares `ingest/places.json` … | Opus | no | estimated: 70 to 100 accounts of places and monuments. The exact number of accounts is the row … |
| I-23 | [The part of the country: The mountains](I-23-mountains.md) | I-09 | every other order of group B; it shares `ingest/places.json` … | Opus | no | estimated: 90 to 120 accounts of places and monuments. The exact number of accounts is the row … |
| I-24 | [The part of the country: The west and the Euphrates road](I-24-west-and-euphrates-road.md) | I-09 | every other order of group B; it shares `ingest/places.json` … | Opus | no | estimated: 20 to 35 accounts of places and monuments. The exact number of accounts is the row … |
| I-30a | [Communities with a text of their own in the harvest](I-30a-communities-with-a-text-of-their-own.md) | I-09; I-09a | every other order of group B but I-30a, I-30b and I-53: these three … | Opus; both readers Opus and Sonnet | yes | 6 pages; each page 400 to 700 words, each account 100 to 200 words as an aim. Counted from … |
| I-30b | [Communities whose own text is still sought](I-30b-communities-whose-text-is-sought.md) | I-09; I-09a; I-30a | every other order of group B but I-30a, I-30b and I-53: these three … | Opus; both readers Opus and Sonnet | yes | 6 pages; each page 400 to 700 words, each account 100 to 200 words as an aim. Counted from … |
| I-31 | [Writing: the scripts and the languages](I-31-scripts-and-languages.md) | I-09 | every other order of group B; it shares `museum.json` … | Opus | yes | 10 scripts (9 of section 6 of the concept but Kurdish, which is written in Arabic and Latin … |
| I-40 | [Series: the first one, and the choice of the next twelve](I-40-stories.md) | I-09 | every other order of group B; it shares `site/addresses.lock` and … | Opus | no | 1 series and a list of 30 candidates; 12 are chosen |
| I-40a | [Series 1 to 6](I-40a-stories-1-to-6.md) | I-40 | every other order of group B; it shares `ingest/own-manifest.jsonl` … | Opus | no | 6 series of five to eight tablets, each tablet at most 120 words |
| I-40b | [Series 7 to 12](I-40b-stories-7-to-12.md) | I-40 | every other order of group B; it shares `ingest/own-manifest.jsonl` … | Opus | no | 6 series of five to eight tablets, each tablet at most 120 words |
| I-50a | [The Ba'th years, Halabja and the Anfal](I-50a-the-bath-years-halabja-anfal.md) | I-09; I-09a | every other order of group B; it shares `schema/perspectives.json` … | Opus; both readers Opus and Sonnet | yes | 3 pages; the core of each 300 to 600 words, each account 100 to 200 words as an aim. Counted … |
| I-50b | [The war with Iran; Kuwait, the sanctions, March 1991 and the marshes](I-50b-iran-kuwait-1991-the-marshes.md) | I-09; I-09a | every other order of group B; it shares `schema/perspectives.json` … | Opus; both readers Opus and Sonnet | yes | 5 pages; the core of each 300 to 600 words, each account 100 to 200 words as an aim. Counted … |
| I-50c | [1933, 1941, and 1950 to 1951](I-50c-1933-1941-1950-to-1951.md) | I-09; I-09a | every other order of group B; it shares `schema/perspectives.json` … | Opus; both readers Opus and Sonnet | yes | 3 pages; the core of each 300 to 600 words, each account 100 to 200 words as an aim. Counted … |
| I-51 | [Kirkuk and the disputed territories](I-51-kirkuk-and-the-disputed-territories.md) | I-09; I-09a | every other order of group B; it shares `schema/perspectives.json` … | Opus; both readers Opus and Sonnet | yes | 1 page; the core of each 300 to 600 words, each account 100 to 200 words as an aim. Counted … |
| I-52 | [2003 and after; 2014 to 2017](I-52-2003-and-after.md) | I-09; I-09a; I-30a | every other order of group B; it shares `schema/perspectives.json` … | Opus; both readers Opus and Sonnet | yes | 4 pages and 2 cards; the core of each 300 to 600 words, each account 100 to 200 words as an … |
| I-53 | [Peoples without a label, and the refugees of 1915](I-53-peoples-without-a-label-and-1915.md) | I-09a; I-30b; I-50c | every other order of group B but I-30a, I-30b and I-53: these three … | Opus; both readers Opus and Sonnet | yes | 1 page of kind A, 1 page of kind D, 3 records without a page, and the list. Counted from the … |
| I-54a | [The Flood, the Garden, Abraham at Ur, the Tower](I-54a-flood-garden-abraham-tower.md) | I-09; I-09a; I-14 | every other order of group B; it shares `schema/perspectives.json` … | Opus; both readers Opus and Sonnet | yes | 4 pages and 1 card; the core of each 300 to 600 words, each account 100 to 200 words as an aim. … |
| I-54b | [The succession, Karbala, the shrine cities, the schools of Kufa and Basra](I-54b-succession-karbala-shrine-cities-schools.md) | I-09; I-09a | every other order of group B; it shares `schema/perspectives.json` … | Opus; both readers Opus and Sonnet | yes | 4 pages and 1 card; the core of each 300 to 600 words, each account 100 to 200 words as an aim. … |
| I-55 | [What was dug, divided, looted and returned](I-55-dug-divided-looted-returned.md) | I-05; I-09; I-09a | every other order of group B; it shares `schema/perspectives.json` … | Opus; both readers Opus and Sonnet | yes | 3 pages; the core of each 300 to 600 words, each account 100 to 200 words as an aim. Counted … |
| I-60 | [The map and the small maps](I-60-maps.md) | I-02; I-51; E-09; E-15 | every order of group B; it changes no record. It shares … | Sonnet | yes | frame `[38.7, 29, 48.7, 37.5]` of `museum.json`, zooms 4 to 12. On 26 December 2026 the harvest … |
| I-61 | [Search and guides](I-61-search.md) | I-09; I-31 | every other order of group B; no other touches `schema/search.json` … | Sonnet | no | 40 guides, 12 typed queries, 40 known people, and a list of 200 questions. The slice has 1 guide |
| I-62 | [The connections](I-62-graph.md) | I-09 | every other order of group B; it shares `site/choices.json` and … | Haiku | no | the number of records after I-09; 85% of the limits is 144,500 nodes and 289,000 relations |
| I-63 | [The first tablet and the pages behind the header words](I-63-landing-pages-and-home.md) | all of group B but I-30a, I-40, I-40a, I-40b, I-50a, I-50b, I-50c, I-51, I-52, I-53, I-54a, I-54b, I-55, I-60, I-61, I-62, I-63, I-64, I-65 | I-53 to I-55, I-60, I-61, I-62; it shares `site/choices.json` … | Opus for the words; Sonnet for the templates | no; a fresh reader comes in I-71 | the ten landing pages of sections 2.1, 2.2, 2.5, 2.8, 2.10, 2.12, 2.18, 2.19, 2.22 and 2.26 of … |
| I-64 | [The colophon of the museum: eight pages](I-64-pages-about-the-museum.md) | I-06; I-08; I-09; I-60 | every other order of group B; no other writes `content/en/pages/`; it … | Opus; the reader Opus | yes | 8 texts in `content/en/pages/`, counted with `ls content/en/pages` |
| I-65 | [The lines of the governorates](I-65-the-lines-of-the-governorates.md) | I-09; I-51 | every other order of group B; no other of this group writes … | Opus; the reader Sonnet | yes | 19 governorates by 22 seats: 418 entries, counted from `units` of `schema/admin.json` and … |

### Opening and after (C)

| ID | Title | Needs | May run beside | Model | Second reader | Size |
|---|---|---|---|---|---|---|
| I-70 | [Every screen and every reader](I-70-every-screen-and-every-reader.md) | all of group B | nothing: it reads and repairs the whole site | Sonnet; Opus for what a screen reader hears | no | six screens by two themes by 29 pages: 348 looks, and the whole site by `check:browser` |
| I-71 | [Ready to open](I-71-ready-to-open.md) | I-70 | nothing | Sonnet; the reader Opus | yes | 8 journeys, the workflows of the runbook, one list of launch checks |
| I-72 | [After the first deploy](I-72-after-the-first-deploy.md) | I-71, and the founder's first deploy to production | I-81 | Sonnet | no | one deploy; a second one of at most 50 changed files |
| I-80 | [The import when the harvest is final](I-80-final-import.md) | I-09; I-65 | I-70 to I-72 wait for it when it starts first; else nothing | Sonnet; Opus for the looks and the reader | yes | the difference between the count of that day and those in the pull requests of I-02 to I-08. On … |
| I-81 | [A second language on ten pages](I-81-second-language.md) | I-63; question 1 of the README | I-72 and I-80 | Opus; the reader Opus, and a person who speaks the language if the founder names one | yes | 10 pages and the strings of `site/strings/en.json` |

## What can run at the same time

- **First I-01, alone.** Then **I-02**; beside it **I-08**. **I-07** follows I-02 and may run beside I-03 to I-06.
- **I-03, I-04, I-05 and I-06 run one after the other,** because each reads the records of the one before. They and I-02, I-07 and I-08 all write `ingest/order.json`, `ingest/stamps.json` and
  `ingest/state.json`: whoever merges second runs the import again on the new `main`.
- **I-09a needs only I-01** and runs beside all the others of group A: it looks for open texts and changes no record. Every order of a framed page waits for it.
- **I-09 stands alone,** but for I-09a. Nobody writes an account before it is merged.
- **After I-09 the orders of seats, parts, scripts, series and frames may run beside each other.** Each writes only its own texts; “Files that several orders write” names what they share.
- **I-30a, I-30b and I-53 run one after the other:** all three write `ingest/selected/communities.json`.
- **Good first orders of group B:** I-19h (the slice is its base), I-21 (the most records), I-30a (its first page is the example of kind D), I-54a (every page has its accounts), I-51 (its words stand on every map).
- **After others:** I-19l after I-50a, I-50b, I-50c, I-51 and I-52; I-52 after I-30a; I-54a after I-14; I-60 after I-51; I-61 after I-31; I-64 after I-60; I-63 after the seats and the parts;
  I-65 as late as it can, because every record that comes after it can turn a “none” into a line.
- **I-70, I-71 and I-72 stand at the end, one after the other.** I-80 runs when the harvest is FINAL and I-65 is merged, but not while I-70 or I-71 is open.
- **The machine is shared:** one full build or one import at a time on it. Writing and reading can go on beside.

## Open for the founder

Two questions; they go to the founder once for all museums. The decisions of 26 December 2026 are not asked again. Three of them that these orders lean on: no map draws a border, and none ever draws a line round “the territories that the constitution calls disputed” (E30): the note stands alone; of the 35 pictures of DVIDS, the picture service of the United States armed forces, none is shown (“no war imagery as decoration”). Until an answer is there, the stricter reading holds.

| No. | Question | Answers to choose from | Waits | Until the answer |
|---|---|---|---|---|
| 1 | Which language comes first after English? The concept names none. | (a) Arabic: our advice, because most visitors from the country read it. (b) Sorani Kurdish. (c) None before the museum has been open for some months. | I-81 | English alone; every name in its own scripts. |
| 2 | May somebody write to institutions, communities and persons: for a key of Europeana; to Penn Museum, UNESCO, the American Numismatic Society and vHMML for terms; to the keepers of the Iraqi Jewish Archive; to a council or a society of the Turkmen, Shabak, Kaka'i, Fayli Kurds, Marsh Arabs and Sunni Arabs for their own published words? Any contact is the founder's. | (a) The founder writes to those that they choose. (b) Nobody writes; only what is public is read. | nothing; a page without its own account waits | Links only. Nobody writes to anybody. |

## Passages that several orders share

An order points to a passage by its heading. The passage then belongs to the order, word for word.

### How a website is opened

The founder decided on 27 December 2026 that every website is opened in Chrome on their Mac, single pages and large collections alike.

- **In Chrome, with the browser tools.** No API of a website, no `curl`, no `wget`, no script that asks a website for pages, and no header of our own: Chrome sends its own.
- **`https://<host>/robots.txt` first,** in Chrome too, and written down with its day. **It no longer closes a site to a visit in Chrome:** the founder decided on 27 December 2026, in this project's own chat, that sites whose `robots.txt` turns AI readers or programs away may be visited in Chrome on their Mac, and files downloaded from them, under their authority. It still binds every script and program, without exception. Where an order says that a host is "closed to us" because of its `robots.txt` or names `schema/closed-sites.json`, this line goes before it. Go gently there: one page at a time, only the pages that a named account needs, never a whole collection.
- **No login, no paywall, no bot check, no CAPTCHA.** Where one appears, or the site refuses the page (403), the page is closed to us, and no other way in is tried: write it down and go on. The licence of a file still decides whether it is published or only cited.
- **An AI is never denied.** If a site or a person asks whether an AI is at work, the answer is yes.
- **Tabs of your own,** closed when you are done. One session at a time works in the browser: ask for it by the mailbox. Never sign out, never change an account.
- **A download goes through Chrome too,** books included: the founder agreed to it on 27 December 2026. Only a work that is free to download and that its licence or its age lets us keep; no pirate copy; nothing that the manifests, the catalogue or the queues of the ground work already hold. The file goes from the download folder to `MUSEUM_OWN_RAW`, with its line in the manifest.
- **A scan without a text layer is read with Apple Vision** on the Mac, with `country-museums/tools/ocr_book.py`, one book at a time. The ground work reads its books on the same Mac: ask it by the mailbox before you start.
- **A large collection is the ground work's.** Its own downloads go on by script (the founder, 27 December 2026: "Keep downloads running"). Ask it by the mailbox for what is missing, write the request into `QUESTIONS.md`, and go on with what the harvest already holds.

This passage stands above every other line of these orders that speaks of opening a page.

### The engine

```sh
npm run engine
```

It fetches the version that `museum.json` names. Then the commands of `package.json` and `node .engine/bin/museum.ts <command>` run. **If it stops, stop and tell.** The pin
(`engine.ref`, `engine.sha`) is moved by the lead for all museums together: no order changes it.

### Work folders

Every command that imports, and every command that names one of these folders, needs these lines first, in the same shell. `<id>` is the order's id in small letters, for example `i-02`.

```sh
export MUSEUM_WORK=/Volumes/country-build/work/<id>/iraq
export MUSEUM_RAW=/Volumes/LaCie/iraq-museum-raw
export MUSEUM_OWN_RAW=/Volumes/country-build/work/iraq/own
export MUSEUM_PRIVATE=/Volumes/LaCie/country-museums/private
export PLAYWRIGHT_SKIP_BROWSER_GC=1
mkdir -p "$MUSEUM_WORK"
```

- `MUSEUM_RAW` is read only. Nothing is ever written, moved or deleted there; a SQLite file is opened with `?mode=ro`. The drive is slow and shared: narrow reads, with `timeout 60`.
- `MUSEUM_OWN_RAW` holds the files that `ingest/own-manifest.jsonl` names; I-01 checks them.
- `MUSEUM_PRIVATE` is read by the engine's tools alone. Never open, print or copy a file of it.

### Count the harvest

The later line of a path wins. The command prints number, source, kind and licence class, and then the sum.

```sh
timeout 60 python3 -I -c '
import json,glob,os,collections,sys
last={}
for f in sorted(glob.glob(sys.argv[1]+"/manifests/harvest_manifest*.jsonl")):
    if os.path.basename(f).startswith("._"): continue
    for l in open(f,encoding="utf-8"):
        if l.strip():
            d=json.loads(l); last[d.get("local_path")]=d
c=collections.Counter((d.get("source"),d.get("kind"),d.get("license_class")) for d in last.values())
for k,n in sorted(c.items(),key=lambda x:str(x[0])): print(n,*k,sep="\t")
print(len(last),"paths")' /Volumes/LaCie/iraq-museum-raw
```

Counted on 26 December 2026, while the harvest was growing: **29,232 paths.** It is a snapshot: count again. The largest and the most used sources:

| `source` | Paths | What |
|---|---|---|
| `openarabicpe` | 10,710 | 10,710 `dataset-file`, `cc-by-sa` |
| `met` | 5,665 | 2,834 `metadata`, `cc0`; 2,831 `image`, `cc0` |
| `archive-org` | 2,196 | 1,044 `pdf`, `pd`; 499 `metadata`, `pd`; 497 `ocr-text`, `pd`; 61 `pdf`, `read-only`; 52 `ocr-text`, `read-only` … |
| `ans` | 1,728 | 1,728 `metadata`, `withdrawn` |
| `aco` | 1,200 | 400 `metadata`, `pd`; 400 `marcxml`, `pd`; 400 `book-pdf`, `pd` |
| `berlin-muenzkabinett` | 824 | 412 `metadata`, `cc-by-sa`; 412 `image`, `pdm` |
| `frus` | 787 | 744 `toc`, `cc0`; 42 `file`, `cc0`; 1 `metadata`, `cc0` |
| `syriaca` | 735 | 735 `dataset-file`, `cc-by` |
| `syriac-corpus` | 633 | 633 `dataset-file`, `cc-by` |
| `iraq-admin-divisions` | 488 | 488 `dataset-file`, `cc-by` |
| `cleveland` | 449 | 227 `metadata`, `cc0`; 222 `image`, `cc0` |
| `gertrude-bell` | 446 | 223 `metadata`, `cc-by-sa`; 223 `image`, `cc-by-sa` |
| `nasa` | 378 | 210 `caption`, `us-gov`; 112 `image-metadata`, `us-gov`; 56 `image`, `us-gov` |
| `rijksmuseum` | 327 | 327 `metadata`, `cc0` |
| `walters` | 276 | 274 `metadata`, `cc0`; 2 `dump`, `cc0` |
| `usgs` | 246 | 130 `product:shakemap`, `pd`; 30 `product:ground-failure`, `pd`; 29 `product:dyfi`, `pd`; 23 `product:losspager`, `pd`; 17 `product:finite-fault`, `pd` … |
| `princeton` | 244 | 120 `metadata`, `pd`; 120 `image`, `pd`; 4 `metadata`, `unknown` |
| `sefaria` | 202 | 49 `text`, `pd`; 47 `text`, `cc-by-sa`; 45 `text`, `cc0`; 45 `metadata`, `cc0`; 16 `text`, `cc-by` |
| `oracc` | 198 | 196 `dataset-zip`, `cc0`; 1 `metadata`, `cc0`; 1 `dataset-zip`, `read-only` |
| `pcl-maps` | 174 | 145 `file`, `us-gov`; 23 `file`, `pd`; 6 `file`, `read-only` |
| `zenodo` | 154 | 118 `dataset-file`, `cc-by`; 31 `metadata`, `cc-by`; 2 `metadata`, `cc-by-sa`; 1 `metadata`, `cc0`; 1 `dataset-file`, `cc0` … |
| `pmc` | 125 | 42 `article-xml`, `cc-by`; 42 `article-json`, `cc-by`; 41 `article-pdf`, `cc-by` |
| `wikisource` | 106 | 53 `wikitext`, `cc-by-sa`; 53 `html`, `cc-by-sa` |
| `nogp` | 104 | 104 `metadata`, `cc-by` |
| `wikidata` | 92 | 83 `entities`, `cc0`; 7 `entities-extra`, `cc0`; 2 `labels`, `cc0` |
| `copernicus-dem` | 81 | 81 `elevation`, `copernicus` |

79 sources in all; the command prints the others.

A class `withdrawn` or `read-only` is never copied: such a file is read and cited, or left alone, as the order says.

### Read the state first

```sh
grep -n -i iraq /Volumes/LaCie/country-museums/HARVEST-STATUS.md
```

On 26 December 2026 the row said **GROWING**. Then an order of group A runs with the sources that have lines, lists the others under “Not here yet” in the pull request, and sends the request to `ground-work`.
When the row says **FINAL** or **HANDED OVER** the same order holds, and I-80 runs all of group A once more. Write the state, the day and the count of paths at the head of the pull request.

### A book of the harvest

536 works of archive.org and of the Munich library stand under `$MUSEUM_RAW/books-public-domain/archive-org/<id>/`; I-08 makes their records. The text is `<id>_djvu.txt`, the scan `<id>.pdf`.

1. Search the text first, for example `timeout 60 grep -n -i "samarra" "$MUSEUM_RAW/books-public-domain/archive-org/<id>/<id>_djvu.txt"`. The text comes from a machine: **a name, a year or a number is read on the scan** before it is cited.
2. Cite the **printed** page, not the number of the picture. Of an Arabic book cite volume and page; its year of printing decides: a book of 1931 or later is read and cited only, with at most 40 words quoted.
3. A builder fetches no book and reads no scan by machine, but for what an order names; “How a website is opened” says how. A book that is missing is asked of `ground-work`. **No order waits for one book alone:** the sentence that only that book carries is left out, and the pull request names it.
4. A colonial author gives facts, measures and dates. His or her judgments of peoples are not repeated.

### What the orders need and the harvest lacks

This list goes to `ground-work` with the pull request of this folder. An order asks only for what is not on it.

| What | Exactly | Orders |
|---|---|---|
| Images and maps | Commons: 224 planned sets; the extract of OpenStreetMap; terrain and land cover for the whole frame; maps of the Ottoman provinces of Baghdad, Mosul and Basra | I-06, I-60, I-19k |
| Wikidata | items or labels for the Shabak, Yarsanism and the Kaka'i, the Fayli Kurds, the Marsh Arabs; Aramaic, Hebrew, the Syriac and the Hatran script; the Kassite dynasty Q16630263, the Ilkhanate, the Great Seljuks, Ebla, Mari, Palmyra, Ugarit, Urartu Q185068, Yamhad Q617218; the rows of states without a label | I-04, I-30b, I-31 |
| Official papers of Iraq | **needed for pages that would wait:** dated official texts on the sanctions of 1990 to 2003; on August 1990 and Kuwait; on what was dug and taken before 1939; on the looting of April 2003; on the human remains from Ur. (The texts of 2002, 2022 and 2024 that were opened are silent on these.) Needed for a page with one gap: “Correspondence relating to Assyrian Settlement”, Baghdad 1933; the report of the committee on the events of June 1941; an official text on March 2003. Besides: the letter of 6 April 1991, S/22456; the laws 1 of 1950 and 5 of 1951 in the Arabic of the official journal (no. 2938 of 10 March 1951 for the second); the antiquities laws of 1924 and 1936 (No. 59); the interim constitution of 1964 | I-50b, I-50c, I-52, I-55 |
| Other laws | the Ottoman antiquities laws of 1869, 1874, 1884 and 1906 | I-55 |
| Courts | the judgments of the Iraqi High Tribunal: Dujail (5 November 2006), the Anfal (24 June 2007), Halabja (17 January 2010) | I-50a |
| Official papers of other states | one dated paper each of Iran (S/20020, or a text of its ministry) and of Kuwait (S/21423, or a statement of its ministry or cabinet) on a host that lets it be read. On 26 December 2026 the missions of Iran answered with a loop, `mofa.gov.kw` with a barrier, `kuna.net.kw` with a title alone | I-50b |
| Own accounts of communities | **needed for pages that would wait:** Armenians in Iraq on themselves; on Mosul, 2014 to 2017: Assyrian, Chaldean and Syriac Christians, Shabak, Turkmen, Sunni Arabs, Shi'i Arabs; on themselves: Sunni Arabs, Turkmen, Shabak, Kaka'i, Fayli Kurds, Marsh Arabs, Shi'i Arabs; Jews of Iraq on 1950 and 1951. On Mosul also Yazidis. Needed for a page with one gap: Kurds on March 1991; Marsh Arabs on the draining; Fayli Kurds on 1971 and 1980; a Shi'i text on the schools of Kufa and Basra. Better than what was found: Hardi 2011; Talabany 2001; Rejwan 1985; Balakian 1922 | I-30b, I-50a to I-54b |
| Studies | open ones first (articles, theses, open books). **Needed for pages that would wait:** a study of Mosul, 2014 to 2017, and its peoples; of the Armenians in Iraq (Ohanyan 2016 is known by title); of the Christians, of the Shi'i Arabs and of the Marsh Arabs; of the departure of 1950 to 1951; of the damage at Mosul, Nimrud, Hatra and Nineveh; of the digs at Nineveh, Babylon or Ur and the division of their finds; a second study on 1915. **A second study** for each page whose academic account rests on one: I-09a lists them. Needed for a page with one gap: Hylén 2025 (open) or Madelung on Husayn. For I-30b a study each of Sunni Arabs, Turkmen, Shabak, Kaka'i, Fayli Kurds. Books in copyright, beside what was found: Shiblak 1986; Tripp 2007; Anderson and Stansfield 2009; George 2003 and 2005/2006; Speiser 1959; Nakash 1994; Hiltermann 2007; Razoux 2015; Freedman and Karsh 1993; Khoury 2013; Husry 1974; Bashkin 2012; Gat 1997; Dodge 2012; the counts of the dead after 2003 (Iraq Body Count; Burnham 2006; the Family Health Survey 2008); Kévorkian 2011; Bernhardsson 2005; Gibson 2008; Bogdanos 2005; Baadsgaard and others 2011; Madelung 1997 | I-30b, I-50a to I-55 |
| Found on 26 December 2026, to be kept | the documents marked “found and opened” in the tables “Each account and its document” of I-30b and I-50a to I-55: a copy with its hash of each whose licence allows one, else address and day | I-30b, I-50a to I-55 |
| Faith and tradition | Genesis (Jewish Publication Society, 1917); “The Book of the Cave of Treasures” (Budge, 1927); the Acts of the Apostles in an open translation; al-Mufid, al-Kulayni and al-Ya'qubi; Saggs 1960 | I-54a, I-54b |
| Books and archives | a text layer for `columbia_aco000355`, `princeton_aco002174` and `travelsofibnjuba05ibnjuoft`, and a better one for the English of `bookofgovernors02thomuoft`; the Arabic of al-Anbari, Kitab al-Insaf; the salnames of Mosul and Basra, and dates for those of Baghdad; a free work in Persian; the Shanidar volume of Cambridge and the treaty 1925-TS0017, whose files failed; inscriptions of the Islamic centuries; an index of the pages of the Internet Archive | I-08, I-10, I-19e to I-19k |
| Data | looting and survey data on sites, for reading alone; open data on roads and routes | I-07, I-55 |
| Typefaces | a free face for Hebrew, for Armenian and for Book Pahlavi | I-31 |

**For the founder, not for ground work:** a key of Europeana; the licence of the CORONA Atlas; the scans of Hatra (15 GB, Zenodo 15383034); the downloads of NOGP, which need a person. The history of Baghdad by al-Khatib (Cairo 1931) becomes free in the United States on 1 January 2027.

### Papers of the United Nations and UNESCO

`un.org`, `documents.un.org`, `undocs.org` and `whc.unesco.org` are closed to us. The founder saves papers by hand from a list that the ground work keeps. **No order waits for such a paper.** Each page tells what it can
without it, and its closing part names the paper that the museum has not read. A finding may stand on a page through another open source that prints it; the page then names both.

The papers that the orders ask for. The numbers were written down from the literature and **not checked against the papers**: ground work checks number, date and title.

| Paper | Order |
|---|---|
| Report of the mission on chemical weapons, S/19823 (1988); resolutions 612 and 620 (1988) | I-50a |
| Resolutions 479 (1980), 514 (1982) and 598 (1987); the letter of Iran, S/20020 (1988); the report on who began the war, S/23273 (1991) | I-50b |
| The letters of Kuwait of 2 August 1990, S/21423, and of Iraq of 6 April 1991, S/22456; the reports of the Special Rapporteur on Iraq, 1992 to 2003; the survey of the marshes, UNEP/DEWA/TR.01-3 (2001) | I-50b |
| Report of the UN mission on the disputed internal boundaries, April 2009 | I-51 |
| Resolutions 1441 (2002), 1500, 1511 (2003) and 1546 (2004); the letters of the United States and the United Kingdom of 20 March 2003 | I-52 |
| Resolution 2379 (2017); the reports of the investigative team, S/2021/419 among them; A/HRC/32/CRP.2 (2016) | I-52 |
| UNESCO: decisions and reports on Hatra, Nimrud, Nineveh, Samarra and the old city of Mosul | I-52, I-55 |

Resolutions 660, 661, 687, 688, 986 and 1483 are in the harvest, in `texts/wikisource/en/`.

### The shared subjects

`registry/subjects.json` of the engine lists the records that `check:launch` asks of this museum. Each stands here once, with the one order that makes it. A record whose home is another museum has the key `own`. **No order makes a record of the same subject under another id.**


| `id` | `label` | Home | `own` | Made by | Item in the harvest |
|---|---|---|---|---|---|
| `event/campaign-of-alexander-the-great` | Campaign of Alexander the Great | none in the registry | no key | I-04 | – |
| `person/alexander-the-great` | Alexander the Great | none in the registry | no key | I-04 | Q8409 |
| `route/darb-zubayda` | Darb Zubayda | iraq | no key | I-07 | Q30314152 |
| `route/silk-roads` | Silk Roads | none in the registry | no key | I-07 | – |
| `state/abbasid-caliphate` | Abbasid Caliphate | iraq | no key | I-04 | Q12536 |
| `state/achaemenid-empire` | Achaemenid Empire | none in the registry | no key | I-04 | Q389688 |
| `state/akkad` | Akkad | iraq | no key | I-04 | Q4461035 |
| `state/assyria` | Assyria | iraq | no key | I-04 | Q41137 |
| `state/ayyubids` | Ayyubids | egypt | `"own":"egypt"` | I-04 | Q180114 |
| `state/babylon` | Babylon | iraq | no key | I-04 | Q47690 |
| `state/british-mandate-for-iraq` | British Mandate for Iraq | iraq | no key | I-04 | Q146720 |
| `state/ebla` | Ebla | syria | `"own":"syria"` | I-04 | – |
| `state/great-seljuks` | Great Seljuks | none in the registry | no key | I-04 | Q3708255 |
| `state/hamdanids` | Hamdanids | syria | `"own":"syria"` | I-04 | Q837187 |
| `state/ilkhanate` | Ilkhanate | none in the registry | no key | I-04 | – |
| `state/jalayirids` | Jalayirids | none in the registry | no key | I-04 | Q866716 |
| `state/kingdom-of-iraq` | Kingdom of Iraq | iraq | no key | I-04 | Q149805 |
| `state/lakhmids` | Lakhmids | iraq | no key | I-04 | Q943191 |
| `state/mari` | Mari | syria | `"own":"syria"` | I-04 | – |
| `state/mitanni` | Mitanni | syria | `"own":"syria"` | I-04 | Q178665 |
| `state/ottoman-empire` | Ottoman Empire | turkey | `"own":"turkey"` | I-04 | Q12560 |
| `state/palmyra` | Palmyra | syria | `"own":"syria"` | I-04 | – |
| `state/parthian-empire` | Parthian Empire | iraq | no key | I-04 | Q1986139 |
| `state/rashidun-caliphate` | Rashidun Caliphate | im | `"own":"im"` | I-04 | Q12490507 |
| `state/roman-empire` | Roman Empire | none in the registry | no key | I-04 | Q2277 |
| `state/safavids` | Safavids | none in the registry | no key | I-04 | Q161205 |
| `state/sasanian-empire` | Sasanian Empire | iraq | no key | I-04 | Q83891 |
| `state/seleucid-empire` | Seleucid Empire | turkey | `"own":"turkey"` | I-04 | Q93180 |
| `state/sumer` | Sumer | iraq | no key | I-04 | Q35355 |
| `state/timurids` | Timurids | none in the registry | no key | I-04 | Q20737645 |
| `state/ugarit` | Ugarit | syria | `"own":"syria"` | I-04 | – |
| `state/umayyad-caliphate` | Umayyad Caliphate | syria | `"own":"syria"` | I-04 | Q8575586 |
| `state/ur` | Ur | iraq | no key | I-04 | Q723587 |
| `state/urartu` | Urartu | turkey | `"own":"turkey"` | I-04 | – |
| `state/yamhad` | Yamhad | syria | `"own":"syria"` | I-04 | – |
| `state/zengids` | Zengids | syria | `"own":"syria"` | I-04 | Q189545 |
| `topic/arabic-script` | Arabic script and its hands | im | `"own":"im"` | I-31 | – |
| `topic/aramaic-alphabet` | Aramaic alphabet | syria | `"own":"syria"` | I-31 | – |
| `topic/cuneiform` | Cuneiform | iraq | no key | I-31 | Q401 |
| `topic/phoenician-alphabet` | Phoenician alphabet | syria | `"own":"syria"` | I-31 | – |
| `topic/syriac` | Syriac | turkey | `"own":"turkey"` | I-31 | – |
| `topic/ugaritic-alphabet` | Ugaritic alphabet | syria | `"own":"syria"` | I-31 | – |

### Nobody can read who was left out

**Nobody can read from this repository who was left out.** No table, question, report, proof, commit message or pull request names a person without a record beside a reason, a number or a label, and none describes such a person.
Persons and events without a record are one count, without a reason. `proof.py names` prints that count; the row in `QUESTIONS.md` reads `I-16 | 2 persons or events have no page`, and nothing more. States, places, monuments and works may be named with what is missing.
The engine leaves out whom it must; nobody repairs that by hand.

**The private lists grow.** An order, a proof or a pull request lists no items of attacks, of armed groups or of their members, by number or by name. It says that the import brings the class, and the engine leaves out what it must.

### Settled names that hold a refused word

The engine refuses 16 words in the museum's own voice (`schema/own-voice.json` of the engine), also in the label of a record: “liberation”, “occupation”, “conquest”, “revolution”, “invasion”, “uprising” and others. On 26 December 2026, 158 labels of this harvest held one.

- **An official name** of a state, a party, an army, a treaty, a holiday, a decoration, a square or an institution that holds such a word goes into the museum's own `schema/own-voice.json`: `{"names":[{"name":"Liberation Square","why":"the official name of the square in Baghdad"}]}`, letter for letter, with whose name it is. I-04 writes the file with the first names; a later order adds a row, sorted by name.
- **The label of an event** that merely needs the word gets plain words in `labels` of `schema/record-fixes.json`: who did what, where, when. “Officers overthrow the monarchy, 14 July 1958.”
- **A name that one side gives to an event** is no settled name. It stands inside that side's labelled account.
- A word is not repeated in `left_to_others` of a frame when a settled name on the page holds it.
- The title of an article, a book or a resolution in a citation is its author's word, and stays.

### Ask the ground work

One message for one order, with everything that it lacks, by the script of the mailbox:

```sh
python3 /Volumes/LaCie/country-museums/messages/mail.py send eight-countries ground-work "Iraq, <id>: <what>" < request.md
```

The message names the exact file, set or item, why the museum needs it, and the order that waits. Nobody waits for the answer: finish the order without the material, or take the next one. Never start, stop or edit a job of the ground work.

### Run an import

1. `node .engine/bin/museum.ts private:check --on <today>`. If a list is missing, stop: an import without the lists does not run.
2. Write the settings file of the order, and add its step to `ingest/order.json` at the place that the order names. The stages stand in this order: base, places, im, wikidata, objects, media, routes, library. An id that an importer makes is read in the first plan and never guessed.
3. `node .engine/bin/museum.ts ingest --plan --blocked-report "$MUSEUM_WORK/blocked.json"`. Compare the plan with the numbers of the order. A plan writes no record.
4. The same command without `--plan`, with `--on <today, as 2027-01-05>`.
5. Read every new file in `ingest/reports/`. No report in the repository holds a caught name; `blocked.json` stays in the work folder and is never copied, quoted or committed.
6. Run the same import again. It must change no file (`git status --short` prints the same list).
7. Two readers look at new flags. Then `node .engine/bin/museum.ts flags:lock`, and commit `schema/flags.lock.json`.
8. `private:check --on <today>` once more, then `npm run check`; commit `ingest/reports/private-lists.json`. The report gives **one number** for all private lists together, and never an id or a name.
9. A row of `schema/former.json` is written **after** the import, because the import writes the class of its own rows.

### A repair of a record

A record under `data/` is never changed by hand. A wrong part, seat, name or date is repaired where its importer reads it:

| The record comes from | The row stands in |
|---|---|
| `ingest/places` | `keep`, `leave_out` or `contested` of `ingest/places.json` |
| `ingest/wikidata` | `keep`, `leave_out` or `contested` of `ingest/wikidata.json` |
| an importer of objects | `places`, `home` or `elsewhere` of `ingest/objects.json` |
| a list by hand (`ingest/selected-…`) | that list in `ingest/selected/` |
| any of them, for one label, name, date or relation that a book or a page proves | `schema/record-fixes.json`, with its evidence (the keys stand in the engine's `tools/ingest/lib/fixes.ts`) |

`prov.by` of the record names its importer. Then run the import as “Run an import” says, and commit the settings and the changed records together: these are the only lines of `data/` that an order of group B changes.
More than ten repairs of one kind are one fault of a setting: write it as one row for `museum` into `docs/work-orders/QUESTIONS.md` instead. The flag `contested` is never taken away, neither here nor in `schema/flags.lock.json`.

### Files that several orders write

The engine's README has a part with this name; it binds. In this museum these files are shared:

| File | Orders | Rule |
|---|---|---|
| `ingest/order.json`, `schema/flags.lock.json` | I-02 to I-09, I-30a to I-31, I-50a to I-55, I-80, and an order that repairs a record | the later one merges `main`, keeps every step, and runs the import and `flags:lock` again |
| `ingest/reports/private-lists.json` | every order that changes `data/`, `content/`, `schema/`, `ingest/` or `site/` | never merged by hand: merge `main`, then `private:check --on <today>` again |
| `schema/sources.json`, `data/source/`, `ingest/stamps.json`, `ingest/state.json` | I-01, I-08, and every order that cites a new source | add complete rows to the first; after `main` is merged in, `node .engine/bin/museum.ts ingest base` runs again and settles the others |
| `docs/work-orders/accounts-found.md`, `schema/closed-sites.json` | I-09a | the framed orders read the first and add nothing to it: what they find stands in their own hand-back |
| `ingest/own-manifest.jsonl` | I-01, I-09a, and every order that opens a page outside the harvest | add your lines at the end, one for each file; change no other line |
| `ingest/frames.json` | I-30a, I-30b, I-50a to I-55 | add rows, sorted by id; a waiting page has none |
| `schema/own-voice.json` | I-04, then any order that needs a settled name | add rows, sorted by name; merged row by row |
| `schema/record-fixes.json` | I-04, I-20 to I-24, and an order that repairs a record | add rows, change no other row |
| `ingest/places.json`, `ingest/wikidata.json` | I-02, I-04, I-09, then any repair | add rows, change no other row |
| `ingest/maps.json` | I-02, I-60 | each its own keys |
| `schema/former.json` | I-01, I-05, I-80 | add rows after the import; no row is ever taken out |
| `ingest/selected/communities.json`, `data/group/` | I-30a, I-30b, I-53 | one after the other, in this order |
| `schema/first-rank.json`, `schema/picture-links.json` | I-01, I-04, I-06 | one after the other |
| `schema/perspectives.json`, `content/reviews/pages.json` | I-13, I-19a, I-30a, I-30b, I-50a to I-55 | add rows, change no other row |
| `site/choices.json` | the seats, the parts, the frames, I-62, I-63 | add rows; I-63 comes last |
| `site/pages/landings.ts` | I-60 (the template of `/map/`), I-63 (`home()` and the other landing pages) | each its own functions; the later one merges `main` and builds again |
| `schema/periods.json`, `data/period/` | I-01, and the orders of seats | each order its own row; then `node .engine/bin/museum.ts ingest base` |
| `site/check-pages.json` | the first order that makes a page of a new family (I-07, I-31, I-60, I-62), I-70 | add rows |
| `site/promises.json` | I-04, I-07, I-31, I-60, and any order that adds or takes away a page family or a file that a page reads | the one line that the order names; then `node .engine/tools/deploy/smoke.mjs --files-only` after a build |
| `museum.json` | I-04, I-09, I-31 | each its own keys; the pin belongs to the lead |
| `site/strings/en.json` | I-01, I-02, I-31, I-60, I-63, I-70 | add lines |
| `site/addresses.lock` | every order that makes a page | never merged by hand: merge `main`, build, `addresses:lock` |
| `docs/work-orders/STATE.md`, `docs/work-orders/QUESTIONS.md` | every order | its own line or row |

### The proofs that no command gives

`docs/work-orders/proof.py` stands beside this file, and `waiting.mjs`, which lists the pictures that wait for a look. Both read and change nothing. `proof.py` ends with 1 when something is missing or outside its limits. Run them from the root of the museum:

```sh
python3 -I docs/work-orders/proof.py            # prints the list of its commands
python3 -I docs/work-orders/proof.py words 120-300 content/en/place/samarra.md
node docs/work-orders/waiting.mjs met            # the pictures of one source
```

- **Every length in these orders is counted by `proof.py words`:** without the head, the headings, the lines that begin with `::`, and the citations. `wc -w` counts all of these and is not used.
- **A source** in `proof.py cited` is one record of `data/source/`: ten articles of one encyclopedia are one source.
- **A page that waits is passed over,** when its id with its class (`event/…`) has a row in `QUESTIONS.md`; without the row the command fails.
- **A table that “Done when” names** stands in `docs/work-orders/proof/`, in the file that the row names. Its last column holds the answer, and an empty last cell is an open row. “5 rows for each page” counts the pages that go in.
  Such a table names records by id. It holds no number of a private list and no name that the check `safety` catches.

### The look at a picture

- One rule decides for each picture: the engine's `tools/safety/pictures/rule.ts`. It passes a picture, refuses it or lets it wait.
- A picture that waits is not shown. It gets a look by a reader **who did not import it**, and by two readers where the rule asks for two.
- The look is written into `content/reviews/media.json`: the picture's id, `reader`, `date`, the answer (one of the rule's closed list), `saw` (the hash of the file that was looked at), and in at least 30 letters and five words what the picture shows; then `second`.
- After the looks: import again, `node .engine/tools/media/derive.ts`, `node .engine/tools/media/pack.ts`, `flags:lock`. The packs are uploaded by the founder.
- Refused in this museum, always: a figure of a prophet or a Companion in the art of any tradition; a photograph of the dead, the wounded or the detained; a mass grave; a destroyed site, a museum after a theft or a burnt library as decoration; weapons and parades as decoration;
  a photograph of human remains; the pictures of DVIDS (decided); a picture that shows how an unguarded site is reached.

### Records by hand

A record that no importer makes is written into a list `ingest/selected/<list>.json` and made by the step `{ "name": "<list>", "run": "selected", "stage": "<stage>", "list": "<list>" }`. The shape is in the engine's
`contracts/selected.md`; the slice's own list is `ingest/selected/samarra.json`. **It is complete:** `id`, `kind`, `label`, `desc`, `tie` with its source in `x.s.tie`, `start` and `end` where the order gives years, `rel`, `src`; a source also `lic`, `publisher`, `url`.
Every row of `src` names a manifest line or a place in a source that the museum has.

A person, an object, a monument, an event, a work, a group, a topic or a route that has no tie, no seat, no part and no edge to a place gets no page, whatever text is written for it, and no check says so (the engine's `site/lib/floor.ts`).
So every order looks that `dist/<class>/<slug>/index.html` is there. No identifier is typed from memory: it is read from the file that stands beside it. A hand record whose Wikidata number the museum already has is not written: the edges lead to the record that is there.

### A text and its citations

- A text stands in `content/en/<class>/<slug>.md` with the head `by`, `written` and, after a correction, `revised`. Pattern: `content/en/place/samarra.md` and `content/en/monument/great-mosque-of-samarra.md`.
- Every statement has `{cite:<source> <place>}`: a printed page, an item number, or an article with its revision. `uv run python .engine/tools/cite/verify.py <the text>` writes `<slug>.cites.json` beside it. A sentence without a source is not written.
- **Which source comes first:** a study with an open licence that was read; then a book of the harvest, by its printed page; then the holder's record; then Wikidata; then Wikipedia, at its `/wiki/` address with the revision that was read. Two of them where a date or a number differs, each named.
- A day or a year that a statement of Wikidata gives without a reference is no fact for a text.
- **A page outside the harvest** is opened as “How a website is opened” says. What a host closes to us is cited by link only, and no statement is taken from it: `gov.krd` and `collections.vam.ac.uk` did so on 26 December 2026. A page that may be kept gets its line in `ingest/own-manifest.jsonl` and its file in `MUSEUM_OWN_RAW`; of all others the address, the day and the place are noted.
- The museum's own voice uses none of the words of the engine's `docs/engineering/08-editorial-method.md`, section 5, and no adjective of feeling. Short sentences. A child of ten can follow the first paragraph. No text of a seat begins “The era”.
- Dates: BCE and CE; from 622 CE the engine sets the Hijri year. No year is taken from the working table of the concept.
- No quotation over 25 words from a work that is not free; of an official text at most 40. No page is translated by machine and printed as a quotation.

### Where an open source is looked for

I-09a goes this way for every framed page, and each framed order after it for what is still missing. The places, in this order:

1. The harvest and `own/`: `grep -il <word> "$MUSEUM_RAW"/manifests/*.jsonl`, `ls "$MUSEUM_OWN_RAW"`.
2. **Open studies:** DOAJ, OAPEN, DOAB, OpenEdition (`journals.openedition.org`, `books.openedition.org`), the repositories and theses of universities, the Iraqi Academic Scientific Journals, DergiPark, and the open issues of a journal. Search the subject in English, Arabic, Kurdish, Turkish and French.
3. The community's own associations, churches, mosques, foundations, archives and newspapers, in its own language too.
4. Ministries, the state's news agency, the official journals and the debates of parliaments.
5. Wikisource and the Internet Archive, for texts out of copyright alone.

The rules, for each of them:

- **“How a website is opened” holds for every step here.** A host that refuses us is a link, and nothing is taken from it.
- No form, no mirror of a book in copyright.
- **What was found on 26 December 2026,** before that passage was written. These let us in: `mofa.gov.iq`, `presidency.gov.krd`, `merip.org`, `sistani.org`, `shafaq.com`, `dergipark.org.tr`, `etheses.whiterose.ac.uk`, `dspace.library.uu.nl`, `studenttheses.uu.nl`, `journals.plos.org`, `www.mdpi.com`, `archive.org`.
  These keep ClaudeBot out by name, or every program: `gov.krd`, Persée, HAL, JSTOR, `pmc.ncbi.nlm.nih.gov` (look for its articles in the harvest, `articles/pmc/`, and on `europepmc.org`), the repositories of SOAS, Durham, LSE and UCL, `unpo.org`, `usip.org`, `agbu.org`, `syriacpress.com`, `ina.iq`. These gave no page that day, and no refusal was read: `library.oapen.org`, De Gruyter, Brill, `iranicaonline.org`,
  `al-islam.org`, `iis.ac.uk`, `loc.gov`, `aina.org`, `dangoor.com`: Chrome may open them, after their `robots.txt`. Read each `robots.txt` again: it can change.
- **A page that is read is saved** to `MUSEUM_OWN_RAW`, with its line in `ingest/own-manifest.jsonl`, only when it is out of copyright or its licence is CC0, CC BY or CC BY-SA. Everything else, NC and ND among it, is read and cited: the address, the day and the place in the text are noted, and no copy is kept.
- A summary by a search engine or by another program is no reading. Whoever writes a row has opened the text and stands at the place.
- A source whose title or address the check `safety` stops is not cited, and it is not written down anywhere.

### A new source

`source/wikipedia-en` is one row for all articles: the title and the revision stand in the citation. I-01 makes it. Whoever cites something else adds a row to `schema/sources.json`, with an id made from publisher and short title, complete: `id`, `kind`, `label`, `desc`, `lic`, `publisher`, `url`, `facts`, `terms`.
The licence is the true one of that source, and the words in `terms` read as the class in `lic`; the check `schema` compares them. Then `node .engine/bin/museum.ts ingest base` makes the record that `cite/verify.py` reads, and `private:check --on <today>` renews the mark. After `main` is merged in, `ingest base` runs again.

### A holder's site

Each holder of a thing is quoted in its own words with the day on which they were read, from its page, opened as “How a website is opened” says, or from its files in the harvest. A holder whose site keeps us out, as `collections.vam.ac.uk` does, is a link and no source; what the slice already cites of it stays.
A credit line is given as the holder prints it, and the museum adds no word on what it means.

### How the accounts are shared out

`docs/work-orders/accounts.md` is made by I-09. It has one row for each record of importance 1 and for the half of the records of importance 2 with the most language editions of Wikipedia (`floors.cornerstone_accounts` 1 and `floors.major_accounts` 0.5 of `museum.json`), with the one order that writes its account:

| Record | Order |
|---|---|
| a subject of `docs/engineering/05-editorial-frames.md`, section 2 | the frame's order, I-50a to I-55 |
| `group` of a people, a community or a faith | I-30a, I-30b; I-53 for a people that these do not name |
| `topic` of the kinds script and language; a work or a topic without a seat | I-31 |
| `area`, `place`, `monument` | the order of its part, I-20 to I-24 |
| `route` | the order of the part of its first stop |
| `holder`; an object without a seat | I-55 |
| `person`, `state`, `event`, `work`, `object`, `group` and `topic` with a seat | the order of that seat, I-10 to I-19l |
| `person`, `state`, `event` and `group` without a seat | the order of its part; without both, I-19l |
| `source`; a record with `own` | no account here |

A record of two seats goes to the seat of its beginning, a record of two parts to the first in the fixed order. The table has seven columns, and nothing else in its last one:

| Record | Label | Class | Seat | Part | Importance | Order |
|---|---|---|---|---|---|---|
| `place/samarra` | Samarra | place | 18 | The middle | 1 | I-21 |

An **account** is a text of 120 to 300 words with at least three citations from at least two sources. `proof.py accounts <order>` holds each to this, and to its page in `dist/`.

### A seat

Every order I-10 to I-19l makes these, for one seat. The page is `/seat/<slug>/` (`docs/engineering/03-information-architecture.md`, section 2.9). Pattern: `content/en/period/samarra.md`.

1. **The years.** The row of the seat in `schema/periods.json`, as I-01 wrote it. A limit that a source contradicts is changed with its source.
2. **The text of the seat,** 500 to 800 words, at least 8 citations from at least 4 sources. In this order: what changed when the seat began; who ruled, from where, and how far; how people lived and worked; what was made and what remains; what is not known; what came next. It names at least one place in each part of the country that has records of the seat, in the fixed order of the parts, and says which parts have none yet.
3. **The names** that the order lists each have a page, or are counted as “Nobody can read who was left out” says. Nobody adds one from memory.
4. **The accounts** of this order in `docs/work-orders/accounts.md`, all of them.
5. **The choices** in `site/choices.json`: the row in `beside`. Rule that sat outside today's Iraq is said in the first sentence of the seat, once, and nowhere by a fixed line.
6. A seat is a city from which the land was ruled. No seat is a “golden age”, a “decline” or a “fall”; no people is the author of a seat.

### A part of the country

Every order I-20 to I-24 makes these, for one part. The page is `/area/<slug>/` (`docs/engineering/03-information-architecture.md`, section 2.7).

1. **The text of the part,** 500 to 800 words, at least 8 citations from at least 3 sources: its rivers, hills and climate; its cities, old and new; its languages and peoples, from A to Z; its seats in order; its crafts and its work today.
2. **The names:** each town, river, mountain, site and building of the order has a page or a row in `QUESTIONS.md`.
3. **The accounts** of this order, all of them. The account of a city goes seat by seat.
4. **The records:** a wrong part or city is repaired as “A repair of a record” says. A place says its own part by a row in `rels` of `schema/record-fixes.json` with `alone` true and the words of its source; a district by its Q number in `units` of `schema/areas.json`. The nearest unit wins.

### A framed page

The orders I-30a, I-30b and I-50a to I-55 make these pages (`docs/engineering/03-information-architecture.md`, section 2.17). The finished pattern is `content/en/event/the-finds-of-samarra.md`, its frame in `schema/perspectives.json`, its card
`content/tensions/the-finds-of-samarra-abroad.json` and its two lines in `content/reviews/pages.json`.

1. **The record and the frame** as the table of the order gives them. A record by hand writes `x.frame` itself; a record of an importer gets it from `ingest/frames.json`, `{ "<id>": "<frame>" }`, at the next import. The entry in `frames` of `schema/perspectives.json` has `frame`, `kind`, `order` (for the kinds A and E alone), `labels`, `left_to_others`, `way_out`. `labels` holds only what the page has, in the order of the row, because the check asks for each. Until the page goes in, the record has the flag `below-floor`: no page, no link. The flag `contested` stays for good.
2. **The agreed core:** dated facts and counted figures, each figure with who counted it and when, and the range where counts differ. Findings of a court or of a body of the United Nations are attributed to it. Its last paragraph says how the subject is remembered.
3. **The accounts,** each under `:: view <label>`, 100 to 200 words each, after the sentence “The order of these accounts is fixed and says nothing about their weight.” That the longest is at most one and a half times the shortest is an aim: an account whose sources say no more may be shorter, also under 100 words, and the page then says so. `proof.py views` warns and does not fail. Each account has its own citation, from the document that the table of the order names.
4. **When an account has no source.** The table “Each account and its document” of the order says for each label whether it is needed or wished.
   - **Needed are three:** the academic view (consensus or debate); the official position of the state whose act or claim the page tells; the own account of each people that the page names as a victim. A finding of a court, a commission or a body of the United Nations is needed when it is the only source of the core. On the pages of traditions: the academic view, and the traditions whose text the core tells. Every other label of the row is **wished**. A people that the text comes to name as a victim makes its account needed: count again.
   - **First the search.** Before a word is written, each needed account without a source is looked for as “Where an open source is looked for” says, first in the two tables of `docs/work-orders/accounts-found.md` of I-09a, then in the places that the order names; the hand-back says where, on which day, and what was found. Only after that does a page wait. The count of an order, “the count of today”, is a warning and no decision. On the evening of 26 December 2026 `python3 -I docs/work-orders/proof.py waits` counted: **41 framed pages; 19 would wait** (I-30a: Assyrian, Chaldean and Syriac Christians, Shi'i Arabs; I-30b: Sunni Arabs, Turkmen, Shabak, Kaka'i, Fayli Kurds, Marsh Arabs; I-50b: Kuwait, The sanctions; I-50c: 1950 to 1951; I-52: Mosul, The damage; I-53: 1915, Armenians in Iraq; I-54b: The shrine cities; I-55: Dug and taken, 2003, The dead of Ur); 9 go in with one gap (I-50a: 1968 to 2003; I-50b: The war with Iran, March 1991, The marshes; I-50c: 1933, 1941; I-52: March 2003; I-54b: Karbala, The schools); 13 have every needed account in hand. An account is in hand only when its text can be opened today, was opened, and **speaks on the subject of the page**: the fifth column of the table says what it says and where. A text that covers only a part of the page is in hand only when the account says that limit in its own words. A document that is silent on the subject, or too narrow for it, a scan that nobody could read, “wanted” and “asked” all count as missing. An official position never comes from a silent text. `proof.py sources` counts the same with the rows of I-09a, before and after.
   - **An academic account never rests on a book in copyright alone.** The first document is one that anyone can open; the books after “also, when it can be read” come beside it. A scan of a book in copyright on a third host is not used.
   - **One needed account without a source** may be said openly. It stands under its label with one sentence that begins exactly **“The museum has found no published text of”**, for example: “The museum has found no published text of the Government of Iraq on this subject; it looked in <where>, on <day>.” Both readers answer `gap-stated`.
   - **Two needed accounts without a source: the page waits.** So does a page of a community itself (kind D) without its own account, and any page with fewer than two accounts that have a source. The record of a waiting page keeps `below-floor` and `contested`. No row in `frames`, no text, no `x.frame`, no `x.tensions`, no row in `ingest/frames.json` and no card are committed. One row in `QUESTIONS.md` names the record with its class, the document that is wanted, and where it was looked for. The other pages of the order go in without it.
   - **A wished account without a source** is no gap and never makes a page wait. Its label is not in the frame of this page, and the closing part, after `:: end`, says in one sentence whose account the museum has not read.
   - **A finding** whose paper could not be read is no gap of this sort: its label stays out of `labels`, and the closing part names the paper. If it is the only source of the core, the page waits.
   - **A needed document that is known and has not been read** is the one gap too, but without that sentence, which would be untrue: the label stays out of `labels`, and the closing part names the work.
   - An account is never filled from another's words. A page with fewer than two accounts that speak is not published.
   - **An official position** is one dated paper that speaks for that state, opened and read: a statement of its ministry or its head, a law, a speech before its parliament. The report of a newspaper is none.
5. **The words that people use:** each word that the row leaves to others, with who uses it and a source.
6. **A source is read to its outcome.** A judgment is cited with its appeal, a claim with its answer, a count with its correction. The writer notes the last page that was read.
7. “The museum has read”, never “the page has read”. What is said in the present tense is true on the day of writing, or has its day.
8. **The closing part,** after `:: end`: what the museum has not read, by its title; what nobody knows.
9. **The way out:** one line to a calmer page, the one that the order names.
10. **Two fresh readers** with no part in the text, of two models when possible. The writer signs `Claude Opus 5.6`; the readers `Claude Opus 5.6, reader A` and `Claude Sonnet 5.6, reader B`. Each reads what `node .engine/tools/check/second-reader.ts <id>` prints, opens its sources, and answers the five questions of the engine's `docs/engineering/08-editorial-method.md`, section 9. When both give the same answers, the line goes into `content/reviews/pages.json`. A change of one word makes the line stale: read again.
11. **The build makes the page only when the line stands** and holds for the present words. Then `below-floor` goes: a record by hand loses the flag in its list, an imported one by the import. Then `npm run build`, `addresses:lock`.
12. A page of the kinds A, B or C is quiet: no colour, no movement, no picture as decoration.
13. **The five tests.** The first framed pages of four museums were stopped at their first reading, each time by one of these. The reader answers all five for each page, one row each in `docs/work-orders/proof/<id>-five.md`; each order gives an example of its own.
    - **Test 1:** a scholar is told to the end of the argument, the main reason first and then the others, never only the part that suits the page.
    - **Test 2:** a law, a treaty or a date is tied to the event only by a source that ties them.
    - **Test 3:** every holder and every party that the cited sources name stands on the page or in its list of gaps.
    - **Test 4:** a card, and a sentence, gives the weight that its source gives. Two names against two is a claim about weight.
    - **Test 5:** a scholar or a speaker who is known only through another text is given as such.
14. **From the readers of the pages on the finds of Samarra,** for every page on a dig, a removal, a theft or a return: the law and the permit of the time; who decided the division, who called the meeting, and under what rule of the country; each holder's own words with the day they were read; what came back; human remains in one quiet sentence and no picture; an Iraqi voice of the time, or the gap; a title that takes no side; a statement about another dig says so. The words of a law are attributed to the text that prints them. The ground on which a holder keeps a thing stands on the card too.
15. **Whose account it is.** A community's own account is a text whose author or publisher belongs to it, named and dated in the first sentence; also when a scholar prints it, with that scholar named. An officer, an official, a missionary or a traveller is never its voice. What a historian reports of a chronicle stands under the academic label. One historian is no consensus: with one, the label is `Academic debate`, or the sentence names the historian in the core. The account then begins by saying that the museum has read one study, and whose; it never says or lets a reader think that a deed is in doubt which the core tells as found. The closing part names the second study that is missing. When a second scholar, who does not lean on the first, says the same, the label becomes `Academic consensus`, on the page and in its cards; `proof.py` counts both labels as one account. The person who gave an order, the deed itself, and those who survived are named when a source names them and the lists allow it.
16. **1915.** With one study alone the academic label stays out and the core names its authors: `Academic debate` is not used on this page. The labels are `Academic consensus`, `Official position of Turkey`, `The Armenian community's own account`, and the Syriac or Assyrian account where it is told. The museum's own words are “the deportations and killings of 1915”.

### The readings of a tension card

A card is `content/tensions/<slug>.json`. `agreed` and `open` are plain texts; each reading has `label`, `says` and `sources`. The finished one, whole (`the-finds-of-samarra-abroad`):

```json
{
 "by": "Claude Opus 5.6",
 "written": "2026-12-27",
 "question": "On what ground are finds of Samarra kept outside Iraq?",
 "agreed": "A German expedition dug at Samarra from 1911 to 1913. The text of the Ottoman law of 1906 says that finds belong to the state (Article XVI); Mutasem al-Khazraji wrote in 2022 that Ottoman law shared them with the diggers. In 1913, 34 boxes with originals and casts went to Germany. In 1921, when Iraq was under a British mandate, the finds that had stayed were shipped to London, and a commission there divided them into sets for museums. A small part returned to Iraq in 1936. The Berlin museum stated in 2013 that the law gave half of the finds to each side; in 2024 its website said that the law did not permit export, and quoted Ernst Herzfeld on a later authorisation. The Victoria and Albert Museum gives the credit line “Given by H.M. Government”, and the Metropolitan Museum of Art “Rogers Fund, 1923”.",
 "open": "The museum has found no statement by Iraq on the finds of Samarra abroad, and no Iraqi voice of the time on where they went. It has not read the papers of the commission in London, nor the British Museum's own pages. It does not know which finds returned in 1936, or on what terms.",
 "readings": [
  {
   "label": "Academic debate",
   "says": "Vincent Engelhardt and Jakob Wigand report that Claus-Peter Haase, then director of the Berlin museum, explained its finds in 2009 by an official division. They themselves wrote in 2026 that a legal division has no support, and that the export broke Ottoman law. They call the finds shipped to London spoils of war, as does Mutasem al-Khazraji of the University of Samarra.",
   "sources": [
    "source/engelhardt-wigand-2026",
    "source/al-khazraji-2022"
   ]
  },
  {
   "label": "Official position of Iraq",
   "says": "The constitution of 2005 calls antiquities national treasures. The law of 2002 makes excavated antiquities state property, and provides for the recovery of stolen ones from abroad. These texts do not name the finds of Samarra.",
   "sources": [
    "source/constitution-of-iraq-2005",
    "source/iraq-antiquities-law-2002"
   ]
  }
 ]
}
```

The readings stand **in the order of the accounts on the framed page of the same subject**, each under a label of the closed list. The page shows the card by a row in `cards` of `site/choices.json`; a record by hand has it in `x.tensions` too. A card needs a source that shows the disagreement. The checks that read a card are `frames` and `second-reader`.
What section 5 of the frames calls “Holder's statement”, “each count” or “the chronicles” is no label: it stands in `agreed`, attributed and dated. A count stands under the label of who counted.

### The territories that the constitution calls disputed

Article 140 of the constitution of 2005 speaks of “Kirkuk and other disputed territories”. The museum's own words are “the territories that the constitution calls disputed”, and no other. A record in Kirkuk keeps its governorate as the administration of the country has it. The page of a place that a source names among these lands carries the note once I-51 has written its list; no page says to whom the land belongs, which people is its oldest, or which name is the right one.

### Stop and ask, in every order

Stop the order, write one row into `docs/work-orders/QUESTIONS.md`, and take the next order that does not depend on it, when:

- a subject of the frames fits no kind of `docs/engineering/05-editorial-frames.md`, or a page needs a label that section 1 lacks and the order does not give;
- a class of record, a kind or a predicate is needed that the schema does not have;
- a check fails and seems wrong: write the file, the line and the check's own words, and for the check `safety` the number of the entry, never the name;
- the licence of a source is unclear: “CC BY-IGO” without a version, “public domain” without a reason, or an uploader's mark on a book that is not old;
- a floor of `museum.json` cannot be met with what the harvest holds. No builder lowers a floor.

A finding about the engine or another museum goes into the pull request and into `docs/work-orders/QUESTIONS.md`. Nobody opens an issue in another repository.

### The proof of a content order

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts private:check --on <today>` | “0 Wikidata numbers of this museum stand in a private list”; `ingest/reports/private-lists.json` is committed. Run it again after `main` is merged in |
| `npm run check` | passes |
| `npm run build`, then `npm run check:built` | both pass |
| `npm run check:browser` | passes |
| `node .engine/bin/museum.ts check:launch --list` | names no page, card or account of this order, but for a page that waits |
| `node .engine/bin/museum.ts check safety` | no hit |
| `uv run python .engine/tools/cite/verify.py --check` | exit code 0 |

### Hand back, in every order

The pull request in `amado2k5/iraq-museum` from the branch `wo/<id>-<short-name>`: the state of the harvest and the day; the numbers of “Done when”, each copied from a command; what the second reader found and what was repaired; what is “Not in the import”, by the rule of “Nobody can read who was left out”; the pages that wait; the request that was sent to `ground-work`.
In the same pull request, the order's line in `docs/work-orders/STATE.md`. No order deploys, uploads or merges.
