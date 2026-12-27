# I-09a · Open sources for the framed pages

| | |
|---|---|
| Museum | The Catchline, the museum of Iraq (`amado2k5/iraq-museum`) |
| Needs | I-01 |
| May run beside | every other order of group A: it reads the harvest and the web, and changes no record. It shares `ingest/own-manifest.jsonl` (“Files that several orders write”) |
| Model | Opus |
| Size | 28 pages with 47 needed accounts that are not in hand, at most 20 minutes a page; then a second study for 22 pages, at most 10 minutes a page; then 69 needed accounts on 32 pages that count as in hand, checked again, at most 10 minutes an account: 24 hours at the most. Counted from the tables of the orders by `proof.py sources` |
| Second reader | yes: a fresh Sonnet opens every fifth row |

## Goal

Every page under a frame gets its accounts from texts that anyone can open. Whoever writes such a page finds a list that says which text speaks for whom, where it stands, and what it says; and what nobody could find is known before the writing begins.

## Read

- “How a website is opened”, “Where an open source is looked for”, “A framed page” (steps 1, 4, 14, 15 and 16), “A text and its citations”, “Papers of the United Nations and UNESCO” and “Work folders” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, sections 1, 2 and 3.
- The table “Each account and its document” in I-30a, I-30b, I-50a, I-50b, I-50c, I-51, I-52, I-53, I-54a, I-54b and I-55. Nothing else of these orders is needed.

## Inputs

- The harvest, by its manifests, and `MUSEUM_OWN_RAW` with `ingest/own-manifest.jsonl` of I-01.
- **The count today:** 41 pages; 13 have every needed account in hand, 9 have one gap, 19 would wait. `python3 -I docs/work-orders/proof.py sources` prints it page by page.
- **Files that this order writes:** `docs/work-orders/accounts-found.md` (new), `docs/work-orders/proof/I-09a-reader.md` (new), files in `MUSEUM_OWN_RAW`, lines in `ingest/own-manifest.jsonl`, rows in `schema/closed-sites.json`, one row in `docs/work-orders/QUESTIONS.md`.
- **Not to be touched:** `data/`, `content/`, `schema/perspectives.json`, the harvest, and the orders themselves. No page is written here.
- **Example of a row of the first table,** for the form; open the text and read it before you write the row yourself:

  ```
  | `The damage` | `Official position of Iraq` | needed | Ministry of Foreign Affairs of Iraq, report on the visit of the minister to ICESCO, Rabat (6 February 2025) | https://mofa.gov.iq/2025/53854/ | no licence printed: read and cited, no copy | the ministry of foreign affairs speaks, on its own site | <the paragraph, then one plain sentence> | <the day on which you opened it> |
  ```

## Steps

1. Branch `wo/I-09a-open-sources` from `main`. Run `python3 -I docs/work-orders/proof.py sources` and keep its last three lines: they are “before”.
2. Write `docs/work-orders/accounts-found.md` with its title, one sentence on what it is, and two tables under the headings `## Found` and `## Searched for and not found`. The heads, letter by letter, because `proof.py` and eleven orders read them:

   ```
   | Page | Label | Needed or wished | Document | Address | Licence | Whose account, and why | What it says on the subject | Day |
   |---|---|---|---|---|---|---|---|---|

   | Page | Label | Needed or wished | Where it was looked for | Day |
   |---|---|---|---|---|
   ```

   - **Page:** the name between backticks, as steps 3 and 4 print it. **Label:** one label between backticks, letter by letter as in the order's table; two labels are two rows.
   - **Document:** author, title, year; for an article also its journal and number; for a text that another prints, both.
   - **Address:** the page that was opened, or `local_path` for a file of the harvest or of `own/`.
   - **Licence:** as the page itself prints it. Without a word on it: “no licence printed: read and cited, no copy”.
   - **Whose account, and why:** for an own account “yes” and the page that proves that author or publisher belongs to the community (“A framed page”, step 15); for a state the office that speaks; for a scholar the place where they teach or published.
   - **What it says on the subject:** the page or paragraph, then one plain sentence in your own words, 40 words at the most. No quotation, and none of the words that section 2 of the frames leaves to those who use them.
   - **Day:** the day on which you opened it, in the form 2026-12-26.
   - No cell holds the sign `|`.
3. **Search, page by page,** in the order of this table, for the accounts of its third column. The 19 pages that would wait come first. A clock stands beside you: 20 minutes a page, and then the next one, also when nothing was found. The way and its rules are “Where an open source is looked for” of the README; the last column says where to look besides.
   | Page | Order | Needed, and not in hand | Look also at |
   |---|---|---|---|
   | `Assyrian, Chaldean and Syriac Christians` | I-30a | `Academic consensus` | open journals of Syriac studies, such as Hugoye; theses on the churches of Mosul and the plain of Nineveh |
   | `Shi'i Arabs` | I-30a | `The Shi'i Arab community's own account`, `Academic consensus` | the two scans of `aco`, `columbia_aco000355` and `princeton_aco002174`, read with Apple Vision as “How a website is opened” says: this is the first thing to do. For scholars, open journals and theses on Najaf, its schools and its people |
   | `Sunni Arabs` | I-30b | `The Sunni Arab community's own account`, `Academic consensus` | the journals of the universities of Mosul, Tikrit and Anbar; the Sunni endowment office; memoirs and town histories by people of the community that are open |
   | `Turkmen` | I-30b | `The Turkmen community's own account`, `Academic consensus` | the Kirkuk Foundation and its journal Kardaşlık, in Turkish; the authors of the statement that I-51 cites, on the community and not on Kirkuk alone; theses in Turkish on the Turkmen of Iraq |
   | `Shabak` | I-30b | `The Shabak community's own account`, `Academic consensus` | the foundation Masarat; the journals of the University of Mosul; theses on the villages of the plain of Nineveh, in Arabic and English |
   | `Kaka'i` | I-30b | `The Kaka'i community's own account`, `Academic consensus` | the societies for Kaka'i and Yarsan culture; the statement made at Kirkuk in September 2025 that Shafaq News reported, in its own words; theses on Yarsan or Ahl-i Haqq that treat Iraq |
   | `Fayli Kurds` | I-30b | `The Fayli Kurdish community's own account`, `Academic consensus` | Shafaq News and its foundation; the societies of Fayli Kurds at Baghdad, in Sweden and in Britain; theses on the deportations of 1980 |
   | `Marsh Arabs` | I-30b | `The Marsh Arab community's own account`, `Academic consensus` | theses with interviews in which people of Chibayish, al-Hammar or al-Hawizeh speak in their own words; an open study of how people live in the marshes, not of the water alone |
   | `Kuwait` | I-50b | `Official position of Iraq`, `Official position of Kuwait` | a dated statement of the ministry or the cabinet of Kuwait; the Center for Research and Studies on Kuwait |
   | `The sanctions` | I-50b | `Official position of Iraq` | speeches of ministers of Iraq before the General Assembly that a host of Iraq prints; the ministries of health and of trade; a dated text of today on the end of the measures, on `mofa.gov.iq` |
   | `1950 to 1951` | I-50c | `Academic consensus`, `The Jewish community's own account` | open articles and theses on the law of 1950, the property and the departure; memoirs and spoken memories of Jews of Baghdad and Basra about these two years; when they are heard, the recordings `baghdadi-judeo-arabic-audio` |
   | `Mosul` | I-52 | `Academic consensus`, `The Yazidi community's own account`, `The Assyrian, Chaldean and Syriac Christian community's own account`, `The Shabak community's own account`, `The Turkmen community's own account`, `The Sunni Arab community's own account`, `The Shi'i Arab community's own account` | for scholars, open journals and theses on the city and the plain of Nineveh from 2014 to 2017. For the five peoples, each by itself: their churches and church newspapers, the societies of the Shabak, the Turkmen press of Tal Afar, memoirs and diaries by people of Mosul, the offices at Najaf |
   | `The damage` | I-52 | `Academic consensus` | open surveys from pictures taken from the air, of Mosul, Nimrud, Hatra and Nineveh, in journals of archaeology and heritage; two of them |
   | `1915` | I-53 | `Academic consensus`, `Official position of Turkey` | open works by scholars other than Gaunt, Atto and Barthoma on 1915; for Turkey, a dated statement or speech of its head of state or its ministry on `mfa.gov.tr`, or a debate of its parliament. A page without a date does not count |
   | `Armenians in Iraq` | I-53 | `The Armenian community's own account`, `Academic consensus` | the diocese at Baghdad; `azad-hye.com`; Armenian newspapers and school histories; for scholars, open journals of Armenian studies and theses on Baghdad, Basra and Zakho |
   | `The shrine cities` | I-54b | `As Sunni tradition tells it`, `As Shi'i tradition tells it` | the scan of Ibn Jubayr, `travelsofibnjuba05ibnjuoft`, at Kufa and its neighbourhood, and the two scans of `aco`, read with Apple Vision; Ibn Battuta on Najaf in an edition out of copyright (the volume of the harvest is the second and does not have it) |
   | `Dug and taken` | I-55 | `Academic debate`, `Official position of Iraq` | a dated text of the State Board of Antiquities, the ministry of culture or that of foreign affairs which names finds that were taken before 1939, or asks for them. For scholars, open articles and theses on the digs at Nineveh, Nimrud, Babylon or Ur and how their finds were divided: Samarra alone is too narrow |
   | `2003` | I-55 | `Official position of Iraq` | a dated text of an office of Iraq that names the looting of April 2003: `mofa.gov.iq`, the ministry of culture, the State Board of Antiquities |
   | `The dead of Ur` | I-55 | `Official position of Iraq` | a dated text of an office of Iraq on the human remains from Ur abroad |
   | `1968 to 2003` | I-50a | `The Fayli Kurdish community's own account` | Fayli Kurds on 1971 and 1980, in their own words: Shafaq News and its foundation; the societies at Baghdad, in Sweden and in Britain; memoirs |
   | `The war with Iran` | I-50b | `Official position of Iran` | a dated text of the ministry of foreign affairs of Iran, or a booklet of the 1980s that it printed, in the Internet Archive when it is out of copyright |
   | `March 1991` | I-50b | `The Kurdish community's own account` | people of Sulaymaniyah, Erbil, Duhok and Kirkuk who tell of March and April 1991: Middle East Report, the newspapers Rudaw and Kurdistan 24, the Kurdish Institute of Paris |
   | `The marshes` | I-50b | `The Marsh Arab community's own account` | the same as for the page `Marsh Arabs`, on the draining: words of people of the marshes that a scholar prints word for word |
   | `1933` | I-50c | `Official position of Iraq` | the correspondence that the Government of Iraq printed at Baghdad in 1933, in the Internet Archive and in libraries that show it openly; its statement before the League, in the open papers of the League |
   | `1941` | I-50c | `Official position of Iraq` | the report of the committee of inquiry of 8 July 1941, as a scholar with an open text prints it word for word; the official journal of 1941 |
   | `March 2003` | I-52 | `Official position of Iraq` | a dated text of a ministry of Iraq that speaks of March 2003, also of a later year: the page then says from which year it is |
   | `Karbala` | I-54b | `Academic consensus` | open journals and theses on the early Shi'a and on the accounts of 680; the open edition of Hylén 2025 on another host than De Gruyter |
   | `The schools` | I-54b | `As Shi'i tradition tells it` | the words of Shi'i scholars on Kufa and Basra, in the Arabic Wikisource and on the sites of the offices at Najaf; an encyclopedia by Shi'i editors, such as WikiShia, when it names its authors or its books |

   The places of each community and state, as the framed orders name them:
   - **The academic view:** the open theses of Leeds and Sheffield (`etheses.whiterose.ac.uk`), Utrecht, Emory and McGill; `core.ac.uk`; OAPEN; the Iraqi Academic Scientific Journals; the open articles of Cambridge and PLOS, and the site `europepmc.org`; Middle East Report;
   - **Shi'i Arabs:** the offices of the religious authorities at Najaf (`sistani.org`); the Al-Khoei Foundation; the publishing houses of the shrines of Karbala and Najaf; theses with interviews, such as Taha 2018;
   - **Sunni Arabs:** the Sunni endowment office; the journals of the universities of Mosul, Tikrit and Anbar; newspapers of Mosul; memoirs by people of Mosul, Ramadi, Tikrit and Hawija;
   - **Turkmen:** the Kirkuk Foundation at Istanbul and its journal Kardaşlık; the Turkmen press of Kirkuk and Tal Afar; Shafaq News;
   - **Shabak:** the foundation Masarat at Baghdad, which prints books by members of small communities; the journals of the University of Mosul; theses of Mosul and Duhok;
   - **Kaka'i:** the societies for Kaka'i and Yarsan culture at Halabja, Erbil and in Europe; the foundation Masarat; the statements that Shafaq News prints;
   - **Fayli Kurds:** Shafaq News and its foundation, which come from this community; societies of Fayli Kurds at Baghdad, in Sweden and in Britain; memoirs of the deportations of 1980;
   - **Marsh Arabs:** the Center for Marshlands Studies at Basra; the universities of Basra and Dhi Qar; Nature Iraq; theses with interviews at Chibayish;
   - **Iran:** the ministry of foreign affairs and the sites of its missions (on 26 December 2026 they answered with a loop: try once more, never by another road); its booklets of the 1980s in the Internet Archive;
   - **Iraq:** the ministries of foreign affairs (`mofa.gov.iq`, with the sites of its missions), of culture and of justice; the official journal al-Waqa'i' al-'Iraqiyya; the sites of the council of ministers and of parliament; the State Board of Antiquities (`sbah.gov.iq`); for older papers the Internet Archive and the scans of the Kurdish Institute of Paris;
   - **Kuwait:** `mofa.gov.kw`, official statements (behind a barrier on 26 December 2026); the agency `kuna.net.kw` (it gave a title and no text); the Center for Research and Studies on Kuwait;
   - **Kurds:** the library of the Kurdish Institute of Paris (`bnk.institutkurde.org`); the monument and the societies of survivors at Halabja; the archive Zheen at Sulaymaniyah; the newspapers Rudaw and Kurdistan 24; Middle East Report;
   - **Jews of Iraq:** the Babylonian Jewry Heritage Center at Or Yehuda; The Scribe, the journal of the Exilarch's Foundation in London (`dangoor.com` did not answer); Sephardi Voices; the Iraqi Jewish Archive of the National Archives of the United States;
   - **Yazidis:** the centre of Lalish at Duhok; Yazda; the Free Yezidi Foundation; Nadia's Initiative;
   - **Assyrian, Chaldean and Syriac Christians:** the Chaldean Patriarchate, the Assyrian Church of the East and the Syriac Orthodox Church; Ishtar TV (`ishtartv.com`); the Assyrian Policy Institute; `chaldeannews.com`; the books of Beth Mardutho in the Internet Archive; `aina.org`, which did not answer;
   - **Turkey:** `mfa.gov.tr`;
   - **Armenians:** the Armenian diocese at Baghdad; `azad-hye.com`, which has articles on the churches of Baghdad, Basra and the north; the Armenian Genocide Museum-Institute at Yerevan; Houshamadyan. `agbu.org` bars ClaudeBot by name: link only.

   These are places that the writer of this order knows or was told of by a search, no list of texts: one that is closed or not there is written down as such.
   **Begin with the leads:** `/Volumes/country-build/work/design/leads/iraq-chatgpt.md`. ChatGPT and Gemini named them on 27 December 2026; nobody has opened them. A lead is no source: titles, authors and addresses can be wrong, and a row marked `closed` is a link at most. Each one passes the same test as every other text.

4. **Then the second study.** On these pages the academic account rests on one study, and its label is `Academic debate`: `Yazidis` (I-30a); `Mandaeans` (I-30a); `Kurds` (I-30a); `Halabja` (I-50a); `The Anfal` (I-50a); `1968 to 2003` (I-50a); `The war with Iran` (I-50b); `Kuwait` (I-50b); `The sanctions` (I-50b); `The marshes` (I-50b); `1933` (I-50c); `1941` (I-50c); `March 2003` (I-52); `The Yazidis` (I-52); `The Flood` (I-54a); `The Garden` (I-54a); `Abraham and Ur` (I-54a); `The Tower` (I-54a); `The succession` (I-54b); `The shrine cities` (I-54b); `The schools` (I-54b); `2003` (I-55). Look for a second scholar who does not lean on the first, 10 minutes a page. Found: a row in the first table under `Academic debate`, with the words “second study” in the cell on whose account it is; the order of the page then decides on `Academic consensus`. Not found: nothing is written, because the account itself is there.
5. **Then every account that counts as in hand, once more.** The writer of the orders opened these documents on 26 December 2026, and the fifth column of the order's table says what each says and where. A first count had taken silent ones for sources, so nothing is taken on trust. For each label of this table open the documents, in the harvest and on the web alike, stand at the place, compare it with the fifth column, and write its row. You need not read the whole work: **whoever writes the page reads the cited part to its end.** A document that does not carry its account is no source: search for another, 10 minutes, and when none is found the account gets its row in the second table and counts as missing.
   | Page | Order | Needed, and in hand by the table |
   |---|---|---|
   | `Yazidis` | I-30a | `The Yazidi community's own account`, `Academic debate` |
   | `Mandaeans` | I-30a | `The Mandaean community's own account`, `Academic debate` |
   | `Assyrian, Chaldean and Syriac Christians` | I-30a | `The Assyrian, Chaldean and Syriac Christian community's own account` |
   | `Jews of Iraq` | I-30a | `The Jewish community's own account`, `Academic consensus` |
   | `Kurds` | I-30a | `The Kurdish community's own account`, `Academic debate` |
   | `Halabja` | I-50a | `Academic debate`, `Official position of Iraq`, `The Kurdish community's own account` |
   | `The Anfal` | I-50a | `Academic debate`, `Official position of Iraq`, `The Kurdish community's own account` |
   | `1968 to 2003` | I-50a | `Academic debate`, `Official position of Iraq`, `The Shi'i Arab community's own account`, `The Kurdish community's own account` |
   | `The war with Iran` | I-50b | `Academic debate`, `Official position of Iraq` |
   | `Kuwait` | I-50b | `Academic debate` |
   | `The sanctions` | I-50b | `Academic debate` |
   | `March 1991` | I-50b | `Academic consensus`, `Official position of Iraq`, `The Shi'i Arab community's own account` |
   | `The marshes` | I-50b | `Academic debate`, `Official position of Iraq` |
   | `1933` | I-50c | `Academic debate`, `The Assyrian, Chaldean and Syriac Christian community's own account` |
   | `1941` | I-50c | `Academic debate`, `The Jewish community's own account` |
   | `1950 to 1951` | I-50c | `Official position of Iraq` |
   | `Kirkuk` | I-51 | `Academic debate`, `Official position of Iraq`, `Official position of the Kurdistan Region`, `The Kurdish community's own account`, `The Turkmen community's own account` |
   | `March 2003` | I-52 | `Academic debate`, `Official position of the United Kingdom`, `Official position of the United States` |
   | `Mosul` | I-52 | `Official position of Iraq` |
   | `The Yazidis` | I-52 | `Academic debate`, `The Yazidi community's own account` |
   | `The damage` | I-52 | `Official position of Iraq` |
   | `1915` | I-53 | `The Armenian community's own account`, `The Assyrian, Chaldean and Syriac Christian community's own account` |
   | `The Flood` | I-54a | `Academic debate`, `As Jewish tradition tells it`, `As Sunni tradition tells it` |
   | `The Garden` | I-54a | `Academic debate`, `As Jewish tradition tells it`, `As Sunni tradition tells it` |
   | `Abraham and Ur` | I-54a | `Academic debate`, `As Jewish tradition tells it`, `As Sunni tradition tells it` |
   | `The Tower` | I-54a | `Academic debate`, `As Jewish tradition tells it`, `As Sunni tradition tells it` |
   | `The succession` | I-54b | `As Sunni tradition tells it`, `Academic debate`, `As Shi'i tradition tells it` |
   | `Karbala` | I-54b | `As Sunni tradition tells it`, `As Shi'i tradition tells it` |
   | `The shrine cities` | I-54b | `Academic debate` |
   | `The schools` | I-54b | `As Sunni tradition tells it`, `Academic debate` |
   | `2003` | I-55 | `Academic debate` |
   | `The dead of Ur` | I-55 | `Academic debate` |
6. **A text counts as found** when all four are true. Otherwise go on searching, and name it in the second table with what it lacks, unless the last of the four stops it: then nothing is written down.
   - You opened it and stand at the place that speaks on the subject of the page. A text that says one sentence on it is too little: an account has 100 words or more. The one exception is a state's own dated paper that names the deed: its account is short, and the page says so.
   - Its holder is the holder of the label: a scholar for the academic account; the state itself or its own news agency, with a day, for an official position, and in a text that names the subject: a silent text is no position; a member or a body of the community for an own account. A text of theirs that a scholar prints word for word counts, and the row names both; what a historian or a newspaper reports of them does not.
   - Anyone can open it, without a login and without paying.
   - Its title and its address pass the check `safety`, and its author did not speak for an armed group.

   Two texts for one account are two rows; more than three are not written down. For the academic account look for three scholars, because with one the label is `Academic debate`. A wished account gets a row when you meet its text on the way; nobody searches for one.
7. **When the 20 minutes are over and an account is not found,** write its row into the second table: the places by name, in the order in which you went, the words that you searched for and in which languages, and what came nearest. From this row a page later tells its visitors where the museum looked. An account that was found has no row there.
8. **Keep what may be kept,** as “Where an open source is looked for” says: a file in `MUSEUM_OWN_RAW` and its line in the manifest, in the shape of the lines of I-01. A scan without a text layer is read with Apple Vision, one book at a time, after asking `ground-work`. A host whose `robots.txt` refuses us gets a row in `schema/closed-sites.json`: `["<host>", "<why>", "<day>"]`. The row holds for every host under that name, so `gov.krd` is not written alone: `presidency.gov.krd` lets us in. A host that `schema/sources.json` names is not written there; name it in the hand-back. The name of the file is the page in small letters with hyphens, and a short word for the text.
9. **The second reader,** a fresh Sonnet that has not seen the search, gets `accounts-found.md` alone and opens the rows 1, 6, 11 and so on of the first table: `python3 -I docs/work-orders/proof.py sources fifth` prints them. For each it writes one row into `docs/work-orders/proof/I-09a-reader.md`: number, page, label, address, what the text says at that place in the reader's own words, and last “right” or what is wrong. It asks four things: does the address open; are author, title, year and licence as printed there; is the text the voice of its holder; does it say what the row says. **One wrong row:** repair it, and the reader opens the four rows after it too. **Three wrong rows or more:** the writer goes through the whole table again, and another fresh reader reads every fifth row, from row 2 on.
10. Run `python3 -I docs/work-orders/proof.py sources` again: its last three lines are now “after”. Write both, before and after, under the title of `accounts-found.md`. Ask `ground-work` once for what is missing (“Ask the ground work”): one row in `docs/work-orders/QUESTIONS.md` that points to the second table and names no record id, because `proof.py` takes a record that is named there as a page that waits, and only the order of the page may say that.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- Nobody writes a sentence of a page here, and nobody decides that a page waits: the order of the page does, after its own look.
- What the check `safety` stops, by its author, title or address, is not written down in any form: no row, no note, no count and no reason.
- Where the frames give an office without a name, the row writes the office and the date. A living private person who is no author and no speaker of a body is not named.
- No book is asked for or bought, nobody writes to an author, and no account is made at any site.
- The same text may serve several pages: each page has its own row, with the place that speaks on its own subject.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a text seems right and you cannot tell whether its author spoke for an armed group;
- two bodies of one community each say that they alone speak for it: write both rows, and ask;
- a state's statement stands only on a host that is closed to us: write the link into the second table, and ask `ground-work` for a print.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py sources` | “no fault”: every needed account that is not in hand by the tables of the orders (47 on 28 pages today), and every one that counts as in hand (69 today), has a row in one of the two tables; every row has all its cells, a known page, a label of its order, and a day; no address of the first table is on a closed host. It prints pages, in hand and waiting, before and after |
| `python3 -I docs/work-orders/proof.py sources fifth` | “no fault”: the reader's table has a row for each fifth row, and each ends with its answer |
| `node .engine/bin/museum.ts private:check --on <today>` | passes; the new mark `ingest/reports/private-lists.json` is committed. Run it before `npm run check`, and again after `main` is merged in |
| `npm run check` | passes |

## Hand back

“Hand back, in every order” of this folder's README. Also: the three lines before and after; the accounts found and not found, by label; the accounts of the fifth column that proved wrong; the second studies; the hosts that refused us, and those of them that a source already names.
