# Iraq: books and primary texts, report

Written 26 December 2026 by the books helper of the Iraq ground work (`books`, `aco` and `texts` manifests). Working folder: `/Volumes/LaCie/iraq-museum-raw`. I made no commits, pushes or pull requests and deployed nothing. I started no OCR.

## 1. Internet Archive book list

`scripts/countries/iraq-books.json`: 536 items, chosen by hand. Turkey's format: `[identifier, label, status, lang]`. The reason for each item, its catalogue year and its status are in `sources-raw/iraq-books-curation-notes.md`.

- **How they were chosen.** About 400 advanced-search queries covered:
  - excavators and travellers: Layard, Botta, Loftus, Rassam, Rich, Koldewey, Peters, de Sarzec, Hilprecht and Woolley, plus the Euphrates Expedition and others;
  - cuneiform editions before 1931: King, Rawlinson, the Pennsylvania Babylonian Expedition, Records of the Past, Chiera, Legrain, Contenau;
  - Babylonian and Assyrian history, and the Bible-and-Babel debates;
  - the Church of the East and the Syriac churches;
  - Jewish Babylonia, and Saadia Gaon;
  - Arabic classics: al-Tabari (Leiden, 15 Toronto volumes), Ibn al-Athir (Tornberg), Yaqut (Mu'jam al-buldan and Irshad), al-Mas'udi, al-Baladhuri, the Bibliotheca geographorum arabicorum (8 volumes), Miskawayh's Eclipse of the Abbasid caliphate (8 volumes), Ibn Sa'd and al-Jahiz;
  - Abbasid Baghdad and Ottoman Iraq;
  - British sources: the Mesopotamia campaign (Moberly's official history, 4 volumes), the Kut memoirs, and the mandate administration reports;
  - Gertrude Bell's letters;
  - Kurdish, Yazidi and Mandaean studies (Lidzbarski, Soane, Jaba, Justi);
  - the early monarchy.
- **Verification.** Every identifier was checked on `archive.org/metadata/<id>`:
  - 539 were checked and 3 dropped: 2 lending-only Wellcome volumes and 1 item with no PDF.
  - 0 matched the hard-block pattern.
  - None is over 2 GB. All 536 together come to 20.9 GB of PDFs.
- **Statuses:**

  | Status | Items | What it means |
  |---|---|---|
  | `pd` | 477 | Catalogue date before 1931 |
  | `crown-expired` | 22 | UK Crown publications of 1945 or earlier |
  | `us-gov` | 2 | US federal works |
  | `official-iq` | 1 | Iraqi Law No. 58 of 1927 on the provinces |
  | `read-only` | 34 | Published 1931 or later, a National Archives file, undated, or doubtful (for example Woolley's popular books dated 1929, Drower, Frankfort, Field, Edmonds, Paiforce 1948, both undated Baghdad salnames, the undated Charmoy Chèref-nâmeh) |

- **Languages:**

  | Language | Items |
  |---|---|
  | English | 301 |
  | German | 78 |
  | Arabic | 65 |
  | French | 51 |
  | Akkadian | 23 |
  | Sumerian | 7 |
  | Syriac | 5 |
  | Ottoman | 4 |
  | Latin | 1 |
  | Italian | 1 |

- **Licence keys.** Three keys were added to `scripts/books.py` (added, nothing changed):
  - `crown-expired`: UK Crown copyright runs 50 years from publication (CDPA 1988 s.163). For works of 1945 or earlier it ended before 1996, so the US did not restore it, and they are public domain.
  - `us-gov`: 17 U.S.C. 105.
  - `official-iq`: Iraqi Law No. 3 of 1971, Art. 6(3). See section 6.
- **Left out on purpose:**
  - the Ur Excavations volumes the Internet Archive dates 1927 but which appeared between 1934 and 1976;
  - a "Gilgamesh" dated 1928 that is really a 1989 translation;
  - the CIA reading-room documents;
  - Urdu and Bengali copies, and lending-only items.
- **Gaps:**
  - No public-domain Persian work on Iraq turned up.
  - The Mosul and Basra Ottoman salnames are not on the Internet Archive under those names.
  - Arabic printed books of the monarchy are thin there. The ACO selection covers them.

### Downloads (still running)

- **Turkey first.** Turkey's `books.py turkey` (pid 99464) was still downloading when I finished.
- **The waiter.** `scripts/run/books_after_turkey.sh` (log `logs/books-waiter.log`) waits for pid 99464 to end, then runs:
  - `HARVEST_MANIFEST=books python3 -u scripts/books.py iraq` (log `logs/books.log`);
  - then `python3 -u scripts/index_ia_books.py iraq` (log `logs/index-ia.log`), which writes `index/books.sqlite`.
- **Waiter pid.** 74215, also in `logs/books-waiter.pid`.
- **Another downloader.** Another helper's waiter (`books.py iraq-res`, manifest `res-books`) also starts when pid 99464 ends, so two archive.org downloads will run side by side.
- **Cleanup still needed.** The downloads will create `._*` files under `books-public-domain/archive-org/`. Delete them once the downloads end. I removed 2,301 such files from my finished folders.
- **Resume** (both steps skip what the manifest already has):
  ```
  cd /Volumes/LaCie/iraq-museum-raw && export MUSEUM_RAW=$PWD
  HARVEST_MANIFEST=books nohup python3 -u scripts/books.py iraq > logs/books.log 2>&1 &
  # after it ends:
  nohup python3 -u scripts/index_ia_books.py iraq > logs/index-ia.log 2>&1 &
  ```
- **OCR list.** `sources-raw/iraq-ocr-needed.txt` lists:
  - the 69 Arabic-script Internet Archive items (ar, ota), whose text layer is usually noise: check each `_djvu.txt` after download and drop the clean ones;
  - all 400 ACO volumes.
- **OCR queue.** `scripts/ocr_queue_build.py iraq` already takes the country and builds `ocr/queue2.tsv`. I did not run it or any OCR.

## 2. ACO (Arabic Collections Online)

- **Rules.** `RULES["iraq"]` was added to `scripts/aco.py` with a ranking function, `limit_iraq`. The Morocco and Turkey entries are untouched, and the original file is kept in my scratch folder.
- **Matches.** ACO holds 3,335 matching volumes for Iraq: 3,309 from the MARC repository and 26 from the site search.
- **Ranking.** Each record scored:
  - +4 if it is about Iraq or its peoples;
  - +3 if printed before 1931, or +1 if printed 1931–49;
  - +2 if printed in Iraq;
  - +1 for an Iraqi author;
  - −2 for modern law, oil, economics or the 1980–88 war;
  - −2 for a set of more than 12 volumes.

  Duplicate copies were merged, whole sets were kept together, and the list was cut at 400 volumes.
- **Selection.** `books-public-domain/aco/_selection.jsonl` holds the 400 volumes. Each row has a `why` and a `score`.
  - Reasons: about Iraq 327, printed in Iraq 312, Iraqi author 77, title names Iraq 43, printed in a shrine city 43, peoples of Iraq 23.
  - Decades: the 1920s give 45 volumes, and the 1950s 122.
  - 0 records were dropped by the hard block.
- **Licence.** ACO's own terms, as recorded for Egypt, Morocco and Turkey. The PDFs come from NYU's `mc.dlib.nyu.edu`.
- **Download.** Finished: 400 of 400 volumes, 50.0 GB by the log (47 GB on disk), with no errors. Log `logs/aco.log`, manifest `manifests/harvest_manifest-aco.jsonl`.
- **Re-run, only if needed.** This needs the aco-karms clone, which is in my scratch folder and may vanish on reboot. If it has gone, clone NYULibraries/aco-karms again.
  ```
  cd /Volumes/LaCie/iraq-museum-raw && export MUSEUM_RAW=$PWD
  ACO_KARMS=/private/tmp/claude-501/s/465699114328/scratchpad/aco-karms HARVEST_MANIFEST=aco nohup python3 -u scripts/aco.py iraq > logs/aco.log 2>&1 &
  ```

## 3. Cuneiform and other text corpora

| Corpus | Licence (as checked) | What was saved |
|---|---|---|
| **Oracc** opendata JSON (`scripts/oracc.py`, new) | Each zip's `metadata.json`: "This data is released under the CC0 license" for all 197 | `texts/oracc/` holds 197 zips, 2.9 GB, from 47 project families. They include RINAP, SAAo, RIAo, RIBo, ATAE, Nimrud, HBTIN, CAMS, DCCLT, ePSD2, ETCSRI, BLMS, CCPO, eisl, glass and suhu. Indexes are `_index.json` and `_not-open.json` (empty). Downloads use `curl`, because Oracc's certificate chain is incomplete for Python; TLS is still verified. |
| **CDLI** (`cdli-gh/data`, last updated August 2022) | **Read-only.** There is no licence file. The CDLI terms allow re-use of text data "according to common and fair academic practice", and images are non-commercial. | `texts/cdli/cdli_cat.csv` (155 MB), `cdliatf_unblocked.atf` (87 MB) and `README.md`. The Iraq subset is in `texts/cdli/iraq/`: 225,297 catalogue rows and 63,108 ATF texts from 196 Iraqi proveniences, chosen by a hand-made list of site names (`_proveniences.json`). One provenience, Adabilu (location unknown), slipped in through the name pattern. |
| **eBL** transliterated fragments (Zenodo 10018951, LMU Munich, 2023) | CC BY 4.0 (the dataset); the eBL website's own editions are CC BY-NC-SA | `texts/ebl/fragments.json` (74 MB), `transliterated-fragments.zip` and `README.md` |
| **ETCSL** (Oxford) | CC BY-NC-SA 3.0. Non-commercial, so it was **listed, not downloaded**. | Nothing |
| **Hatran Aramaic, Mandaic** | No open digital edition found | Nothing. The Mandaean books are covered in print by Lidzbarski's editions (Ginza, Johannesbuch, Liturgien) in the Internet Archive list. |
| **Babylonian Talmud and Geonim on Sefaria** (`TITLES["iraq"]` added to `scripts/sefaria.py`) | Only PD, CC0, CC BY and CC BY-SA versions kept. Davidson and other NC versions were skipped. | `texts/sefaria/`, 217 MB: 45 titles (the 37 Bavli tractates, Sherira's Epistle, Teshuvot HaGeonim, Halakhot Gedolot, Sheiltot, Saadia's Emunot ve-Deot and Torah commentaries, Ben Ish Hai), 157 of 340 versions kept |
| **Wikisource** (`scripts/countries/iraq-wikisource.txt`, manifest `texts-wikisource`) | CC BY-SA 4.0 for the transcription; the underlying text is public domain or official | `texts/wikisource/`: 31 pages. They are Iraq's Copyright Law No. 3 of 1971 with the 2004 amendments, CPA Order 83, the Penal Code No. 111 of 1969, al-Rusafi's works (he died in 1945), Ghanima's *Nuzhat al-mushtaq fi tarikh Yahud al-'Iraq* (1924), the 2005 Constitution, "The Commercial Future of Baghdad", and UN Security Council resolutions 660, 661, 662, 665, 678, 687, 688, 986 and 1483. Every page was screened with the hard-block pattern: 0 hits. |

Notes on this table:

- **Missing Wikisource texts.** I found no Wikisource text of the 1925 Organic Law (al-Qanun al-Asasi) or of the Anglo-Iraqi treaties of 1922, 1926 and 1930. Those treaties are in the Internet Archive list as British command papers (1927 treaty) and National Archives files (1926, 1932, read-only). Arabic Wikisource also has scans of the newspaper *al-'Iraq* of 1920 (from the World Digital Library), as index pages without text; they were not fetched.
- **Licence conflict (for the founder or the lead).** `epsd2-literary.zip` says CC0 in its Oracc metadata. Oracc's ePSD2 literary page, however, says the ETCSL-derived data is CC BY-NC-SA 3.0. Treat that one zip as read-only until this is settled.
- **One robots.txt breach.** I sent one request to `zenodo.org/api/records/10018951` to read the record's licence. Zenodo's robots.txt disallows `/api`. The files themselves were fetched from `/records/.../files/`, which robots.txt allows. No further `/api` requests were made.

## 4. Other libraries (read-only search)

- **Output.** `index/other-libraries-iraq-relevant.json` lists 1,102 volumes with 20 or more pages naming an Iraqi place or state. Each entry has the folder, title, library, hits (pages matched) and the volume's page count.

  | Library | Volumes |
  |---|---|
  | Egypt | 952 |
  | Morocco | 101 |
  | Turkey | 49 |

- **Method.** The `index/books.sqlite` files of the three libraries were opened with `?mode=ro`:
  - One FTS5 MATCH on 85 terms: Latin-script and Arabic forms of Baghdad, Mosul, Basra, Kufa, Najaf, Karbala, Samarra, Iraq, Mesopotamia, Babylon, Nineveh, Assyria, Ctesiphon, Kirkuk, Erbil, Tikrit, Wasit, Hilla, Kazimiyya and others. The full list is in the file's `note`.
  - Volume lookups through the `pages_vol` index.
  - No `count(*)` and no writes.
- **What it found.**
  - Egypt's strongest hits are the Baghdad-centred biographical and hadith works (*Siyar a'lam al-nubala'*, Ibn Khaldun's *'Ibar*, al-Tamhid).
  - Morocco's are Ibn Khaldun (Bulaq) and al-Maqqari.
  - Turkey's are the *Recueil des historiens des croisades*, Evliya Çelebi vol. 9 and Michael the Syrian.
- **Retry.** A first attempt joined the FTS results to `pages` and ran for an hour without finishing on the busy drive; I stopped it. The second attempt took about 13 minutes in all.

## 5. Hard block, privacy and images

- The hard-block pattern of `scripts/aco.py` (`BLOCKED_IQ`, including the PKK) was applied to the ACO selection, every Internet Archive pick and the Wikisource pages. In all three, 0 items were dropped.
- The modern items are limited to:
  - mandate-era official reports;
  - UN Security Council resolutions up to 2003;
  - the 2005 Constitution.
- No item's title or text names a blocked group.
- No CIA documents and no social-media material were collected. No images of people are involved.

## 6. Iraqi copyright law, as checked

- **Official texts.** Law No. 3 of 1971 on the Protection of Copyright, Art. 6(3), excludes from protection "collections of official documents, such as texts of laws, regulations, international agreements, judicial judgements and various official documents". A collection that shows original selection or arrangement is still protected.
- **Terms.** Order No. 83 of the Coalition Provisional Authority (2004) amended Art. 20:
  - 50 years after the author's death;
  - 50 years from publication for works owned by legal persons;
  - 50 years from publication for anonymous works.

  Under Art. 49a, the new terms apply only to works still protected in 2004. Before that, the term was 25 years after the author's death, with at least 50 years from publication.
- **Kurdistan Region.** It has its own Law No. 17 of 2012, in force since 2013.
- **Sources:**
  - WIPO Lex (https://www.wipo.int/wipolex/en/legislation/details/10345);
  - Wikimedia Commons, "Copyright rules by territory/Iraq" (read 26 December 2026);
  - the Ministry of Justice text (moj.gov.iq);
  - the Arabic Wikisource text of the law and Order 83, now saved in `texts/wikisource/ar/`.

## 7. Trust criteria I set

- **Crown publications.** A UK Crown publication of 1945 or earlier is public domain in the UK and the US. Crown copyright of 50 years expired before the US restoration date of 1 January 1996. Crown items of 1946 or later stay read-only (Paiforce 1948).
- **Dates.** An Internet Archive item's status follows its catalogue date. Where I knew the catalogue date was wrong, the item was set to read-only or left out. Undated items are read-only, even when I know the edition is old (Charmoy 1868–75, Rawlinson's Five great monarchies, Adler's Benjamin of Tudela): these can be lifted to `pd` once the scan's title page is checked.
- **Oracc.** Each Oracc zip is trusted by the licence in its own `metadata.json`.
- **CDLI.** CDLI is read-only because no open licence is stated.
- **CDLI Iraq subset.** It is defined by a hand-made list of ancient and modern site names in today's Iraq. Sites in Syria, Turkey and Iran (Mari, Ebla, Tell Brak, Emar, Kültepe, Susa) are excluded.

## 8. What needs the founder

- **The epsd2-literary licence conflict** (section 3).
- **Lifting undated items to `pd`:** confirm the dates of the undated items (the salnames, Charmoy's Chèref-nâmeh, Rawlinson, Adler) from their title pages.
- **Republishing ACO:** the ACO terms still bind it, as for the other countries.
- **Nothing over 2 GB** was found or downloaded.
