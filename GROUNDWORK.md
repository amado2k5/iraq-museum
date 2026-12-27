# iraq.islam.museum: the ground work, folder by folder

Gathered on 26 December 2026 by Claude Code (Opus 5.5) and its helpers, for the builder of iraq.islam.museum. This
file says what each folder holds, which script made it, its licence and how to use it. The live counts are in
`groundwork-summary.json` (run `MUSEUM_RAW=$PWD python3 scripts/groundwork_summary.py` again for fresh numbers).
Every downloaded file has one line in a manifest under `manifests/` (`harvest_manifest-<harvester>.jsonl`) with its
source, URL, licence, sha256, size and time; `manifests/harvest_manifest.classified.jsonl` is all of them together,
each line with a licence class.

Several downloads were still running or queued when this was written: their logs are in `logs/`, and `START-HERE.md`
lists them. Every script is resumable: it skips what its manifest already records, so you can run it again at any time.
The figures below are those of the freeze; the folders may hold more by the time you read this.

## The scope (founder, 26 December 2026)

Today's Iraq in every era, the Kurdistan Region included, and every governorate, district, sub-district, city, town,
village and marsh settlement. The full list of periods, peoples and subjects is in section 2 of
`docs/kickoff/fable-kickoff-prompt.md`. In short: Shanidar and the Neolithic of the Zagros; Hassuna, Samarra, Halaf and
Ubaid; Uruk, writing and Sumer; Akkad, Ur III, Babylon and the Kassites; Assyria and Neo-Babylonian Babylon; the
Persians, Alexander, the Seleucids, the Parthians, Hatra, the Sasanians and al-Hira; the Church of the East, the
Mandaeans and Jewish Babylonia; the Islamic conquest, Kufa, Basra and Karbala; the Abbasids, Baghdad and Samarra; the
Buyids, the Seljuks, the Mongols and the Turkmen dynasties; the Ottomans and Safavids, the Mamluk pashas and the Kurdish
emirates; the Mandate, the monarchy, the republics and Iraq today. Every people and faith of the land is a full strand.
Contested chapters are told with labelled perspectives; 2014–2017 is told under the hard block, the group never named
(founder's decisions 2 and 3).

## Folders

| Folder | What it holds | Made by | Licence | How to use it |
|---|---|---|---|---|
| `existing-museum/iraq-records.jsonl` | 15,732 records of islam.museum (`origin/main` c497f919d7e) that touch Iraq, 9,159 of them about Iraq in their label or summary | a one-off read of islam.museum's git objects, 26 Dec 2026 | the museum's own | Link to islam.museum, don't duplicate it. Islamic-era records stay owned by islam.museum |
| `wikidata/entities/`, `wikidata/entities-extra/` | Full Wikidata JSON for Iraq and its historical states (41,442 items), then a wider pass of about 3,000 more (office holders, items tied to every historical state, one hop out from rulers and top people) | `scripts/wikidata.py iraq`, `scripts/wikidata_extra.py iraq` | CC0 | Don't read these raw: use the compact file |
| `index/wikidata/compact.jsonl.gz` | 44,490 items, one line each: labels in 30 languages (English 30,032, Arabic 28,395, Central Kurdish 9,288 and others: `compact-summary.json`), statements with start and end qualifiers, dates with precision and calendar, coordinates, external ids, sitelinks | `scripts/wikidata_compact.py` | CC0 | The entity backbone. Wikidata is a source for facts (dates, places, ids), never for prose |
| `index/must-not-miss/` | Check lists filtered to the land (the `land` block of `scripts/countries/iraq.json`): 96 states and dynasties, rulers for 56 of them (1,802 rows; rows with `linked_by` are leads), the top 1,480 people, 1,000 places, 784 buildings and sites, 624 events, 84 works; 41 rows left out by the hard block | `scripts/must_not_miss.py iraq` | CC0 | Coverage tests: every item gets a record or a written reason why not. Ranked by sitelinks, which favour the modern and the famous: weigh the periods yourself. Some noise remains (Arabian emirates, foreign wars Iraq fought in, early battles in Arabia) |
| `index/gazetteer/` | 7,950 places of Iraq from Wikidata (814 with coordinates, 2,325 with an Arabic name: `iraq-summary.json`), and `iraq-coordinates-joined.jsonl` with 2,687 more points joined from OCHA and HOT OpenStreetMap lists inside their unit (3,501 with a point in all) | `scripts/gazetteer.py iraq`, `scripts/gazetteer_join.py` | CC0; joined points CC BY-IGO (OCHA, 1,199) or ODbL (OSM, 1,488) | Every governorate, district and village. Each joined point carries its source, unit level (sub-district, district, governorate) and match type (normalised name, or a weaker consonant skeleton). GeoNames and Geofabrik were not fetched (robots) |
| `places/admin-divisions/` | geoBoundaries ADM0, ADM1 (18 governorates) and ADM2 (101 districts) | `scripts/files.py iraq` | PD / CC0 / CC BY 3.0 IGO | Governorates and districts. Halabja is not a separate unit there |
| `places/hdx/` | OCHA administrative boundaries with P-codes, OCHA populated places 2021 and settlements 2014, HOT OSM populated places, Who's On First | `scripts/hdx.py iraq` | CC BY-IGO; ODbL (OSM) | Sub-districts, P-codes, and the village points of the join |
| `places/pleiades`, `awmc`, `al-thurayya`, `natural-earth` | The ancient and early-Islamic place layers | `scripts/files.py iraq` | CC BY / ODbL / CC BY / PD | Ancient and medieval places; al-Thurayya's routes of the Islamic world |
| `datasets/syriaca-iraq/` | Syriaca.org records about Iraq: 236 places, 415 persons, 84 works | copied from Turkey's snapshot (`res-syriaca`) | CC BY 3.0 | Syriac Christian history; a good model for place pages |
| `periods/periodo/` | The PeriodO dataset | `scripts/files.py` | CC0 | Period definitions with their sources |
| `books-public-domain/aco/` | NYU's Arabic Collections Online: 400 volumes ranked out of 3,335 matches, each with its MARC record; `_selection.jsonl` gives the reason and score (Iraqi history, Baghdad, Mosul, Najaf and its poets, the Abbasids, treaties, irrigation, education; most printed in Baghdad, Najaf and Mosul); `_aco-karms-clone/` is ACO's metadata repository, needed to re-run the selection | `scripts/aco.py iraq` (`ACO_KARMS=` the clone) | PD (ACO's statement) | Arabic primary and secondary sources. All on the OCR list |
| `books-public-domain/archive-org/` | Internet Archive items of `scripts/countries/iraq-books.json` (536, chosen by hand: excavators and travellers, cuneiform editions before 1931, Babylon and Assyria, the Church of the East, Jewish Babylonia, the Arabic classics in Leiden and Cairo editions, the Mesopotamia campaign, Gertrude Bell, Kurdish, Yazidi and Mandaean studies) and `iraq-res-books.json` (77 from the source resolution) | `scripts/books.py iraq`, `books.py iraq-res` | 477 PD by date, 22 Crown copyright expired, 2 US government, 1 Iraqi official, 34 read-only | Queued behind Turkey's download at the freeze (`START-HERE.md`). Curation notes: `sources-raw/iraq-books-curation-notes.md` |
| `index/books.sqlite` | Full-text search, page by page, of the books with a usable text layer and of the Apple Vision OCR volumes as they land | `scripts/index_ia_books.py iraq`, `scripts/index_ocr.py iraq` | built here | The page is the scan leaf counted from 1. Rerun both scripts as downloads and OCR land |
| `index/other-libraries-iraq-relevant.json` | 1,102 volumes of the Egypt (952), Morocco (101) and Turkey (49) library indexes with 20 or more pages naming an Iraqi place or state | the books helper, read-only | — | Read them in place, in those indexes, never write to them |
| `sources-raw/iraq-ocr-needed.txt` | The 69 Arabic-script Internet Archive items and all 400 ACO volumes | the books helper | — | The OCR queue reads it |
| `ocr/` | Apple Vision output per volume (`pages.json`, `book.txt`), empty at the freeze | `scripts/ocr_queue2.sh` | — | Starts by itself after Turkey's OCR (`logs/run-ocr-after-turkey.sh`) |
| `texts/oracc/` | 197 Oracc project zips (2.9 GB, 47 project families: royal inscriptions, the State Archives of Assyria, Babylonian and Sumerian corpora) | `scripts/oracc.py` | CC0 by their metadata; `epsd2-literary.zip` read-only (ETCSL-derived) | Transliterations, translations, glossaries and catalogues of cuneiform texts |
| `texts/cdli/` | The CDLI catalogue and ATF transliterations; `iraq/` holds 225,297 catalogue rows and 63,108 texts from 196 Iraqi sites | `scripts/files.py iraq-texts` | read-only (no open licence) | Find and cite tablets by CDLI number; never republish |
| `texts/ebl/` | The electronic Babylonian Library dataset | `scripts/files.py iraq-texts` | CC BY 4.0 | Babylonian literature and fragments |
| `texts/sefaria/` | 45 titles: the Babylonian Talmud, the Geonim, Saadia Gaon, Ben Ish Hai (157 open-licensed versions) | `scripts/sefaria.py iraq` | each version's own (CC0, CC BY, PD) | Jewish Babylonia |
| `texts/wikisource/` | 31 pages (copyright law, penal code, the 2005 constitution, al-Rusafi, UN resolutions 660–1483) plus 9 page sets from the source resolution | `scripts/wikisource.py iraq` | CC BY-SA 4.0 or PD | Primary texts |
| `texts/gutenberg/`, `texts/articles/`, `texts/treaties/`, `texts/openarabicpe/` | 13 Project Gutenberg books; 42 open-access PMC articles and 22 PLOS and Iraqi journal articles; a treaty file; OpenArabicPE's Lughat al-Arab journal and authority files | `scripts/files.py`, `articles.py`, `git_snapshot.py iraq-res` | PD; CC BY 4.0; see its manifest line; PDM and CC BY-SA 4.0 | Read and cite; some articles are off topic. The League of Nations and UN treaty volumes are in `modern/law/` |
| `datasets/` | Zenodo (Ur III texts, Old Babylonian signs, figurines, MAPA gazetteer, the Gelawêj Kurdish corpus, the Tigris–Euphrates water record, reservoirs, marsh rasters, Ashur networks), Mendeley, figshare (the Erbil Plain), CLDF (45 languages), 11 UD treebanks (`github/`), EDH, Itiner-e, the National Gallery of Art's open data (`nga/`, CSV) | `scripts/zenodo.py`, `cldf.py`, `github_files.py`, `edh.py`, `itinere.py` | CC BY 4.0 mostly; CC0; CC BY-SA (UD) | Research data |
| `land/` | Copernicus DEM GLO-30 (61 tiles), ESA WorldCover 2021 (15 tiles), NOAA GHCN | `scripts/big_files.py iraq-r4-big`, `files.py iraq-r4` | `copernicus` (credit DLR and Airbus); CC BY 4.0; US government | Relief, land cover, rivers and marshes, climate |
| `maps/pcl/`, `maps/icgc/` | 174 Perry-Castañeda maps (AMS K501 sheets, JOG sheets, CIA and DMA maps, the 1944 Naval Intelligence town plans, the 1942 India Field Survey sheets, pre-1931 historical maps) and 4 old ICGC maps | `scripts/files.py iraq-r3`, `icgc.py iraq` | 145 US government, 23 PD, 6 read-only; PD | Historical maps and town plans |
| `modern/` | 42 FRUS volumes (1919–1980), constitutions and laws (`law/`), the Iraq Inquiry (UK, OGL v3), Hansard (Open Parliament Licence), US statutes and EIA (`us-gov/`), population (UNHCR, IDMC, OCHA, Kontur), the USGS records of the 2017 Halabja earthquake, the World Bank, sport, the open-data portal's metadata (`nogp/`) | `scripts/frus.py`, `files.py`, `hdx.py`, `usgs.py`, `res_nogp.py` | CC0; `official`; OGL; OPL; US government; CC BY | Modern Iraq. FRUS documents must be screened one by one when mined |
| `met-open-access/`, `cleveland-open-access/`, `museums/`, `images/` | The Met (2,550 objects, 2,549 CC0 images, running at the freeze), Penn (42,242 rows, no images), the Smithsonian (5,563 records, no images), the Rijksmuseum (327), the Walters (274), Cleveland (227, 217 images), Princeton (124, 120 images), Minneapolis (59), Wellcome (24 images), NGA (22, 11 images), AIC (7), Berlin coins (206 coins, 412 images), the ANS (1,728 coin records withdrawn: its robots.txt disallows ClaudeBot site-wide, decision 22), Gertrude Bell (CC BY-SA 4.0, running), Wikimedia Commons (224 sets, queued); false matches in each `withdrawn-not-iraq.jsonl` | `scripts/met.py`, `cleveland.py`, the museum harvesters, `commons.py` | CC0 mostly; each line has its own | Objects, coins and pictures. Check each image against the depiction rule before use |
| `images/dvids/`, `nasa/`, `esa/`, `awm/`, `gertrude-bell/` | 35 DVIDS photographs (Ur and Babylon only), 56 NASA images, 4 ESA images, an Australian War Memorial photograph, Gertrude Bell's Iraq photographs | `scripts/dvids.py`, `nasa.py`, `esa.py`, `files.py` | PD; US government; CC BY-SA IGO; PD; CC BY-SA 4.0 | Ignore the NASA records about Baghdad Sulcus on Enceladus |
| `scripts-and-languages/` | Noto fonts (Arabic, Syriac, Hebrew, Mandaic, Imperial Aramaic, Cuneiform and others) with their OFL texts; Unicode charts and the UCD | `scripts/files.py iraq` | OFL; Unicode Terms | Type and script support |
| `catalogue/web-sources.jsonl` | 253 sources found by ChatGPT (166) and Gemini (87) | `scripts/catalogue_build.py` | — | Each resolved in `sources-raw/iraq-sources-resolution.jsonl` |
| `sources-raw/` | The chatbots' raw answers, the helpers' reports, the resolution, the decisions record, the OCR list | the ground work | — | Read `decisions.md` first |
| `docs/` | The kickoff prompt and the founder's decisions, the surveys, the concepts, the lessons of Egypt, Morocco and Turkey, the groundwork log, the helper brief | the ground work | CC BY-SA 4.0 | Read in the order of `START-HERE.md` |

## What was not taken, and why

The decisions record (`sources-raw/decisions.md`) and the resolution (`sources-raw/iraq-sources-resolution.md`) give the
full list. In short: anything naming a blocked organisation (counted, never named); non-commercial and no-derivatives
licences (ETCSL, CDLI images, IOM DTM, Brill, UCL Press, OpenITI), which are linked only; sites behind bot checks (the
Qatar Digital Library, the Library of Congress, Gallica, HathiTrust's reader); sites that shut out ClaudeBot by name
(vHMML, the Iraqi Jewish Archive), which are cited by link only; UNESCO's World Heritage files (its terms forbid bulk
download); datasets behind accounts (Hugging Face, EAMENA, CAMEL); items over 2 GB (Hatra Unveiled, 15.5 GB); Soviet
and private maps of unclear copyright; DVIDS pictures of detainees, casualties and combat.
