# Iraq: data, maps, languages, the land and modern Iraq — helper report

Written by the data-and-maps helper of the Iraq ground work, 26 December 2026. It follows the structure of
`/Volumes/LaCie/turkey-museum-raw/sources-raw/turkey-data-maps-report.md`. The working folder is
`/Volumes/LaCie/iraq-museum-raw`. Nothing was committed, pushed or deployed. No OCR was started.

Every harvester ran with its own manifest name (`manifests/harvest_manifest-<name>.jsonl`). The counts below are read
from those manifests. Licence classes come from `scripts/common.py` `license_class()`.

## Totals

| Manifest | Files | Size | Licence classes |
|---|---|---|---|
| `pcl-index` | 5 | 0.2 MB | read-only 5 |
| `files-r3` | 174 | 465.2 MB | us-gov 145, pd 23, read-only 6 |
| `files-r2` | 43 | 265.4 MB | cc0 42, pd 1 |
| `files-r4` | 8 | 93.1 MB | us-gov 7, cc-by 1 |
| `files-r5` | 2 | 58.7 MB | cc-by 2 |
| `files-r6` | 17 | 34.5 MB | official 15, read-only 2 |
| `land-big` | 76 | 3,447.9 MB | unknown 61, cc-by 15 |
| `hdx` | 40 | 44.9 MB | cc-by 36, odbl 4 |
| `frus` | 745 | 12.9 MB | cc0 745 |
| `cldf` | 48 | 13.4 MB | cc-by 39, cc-by-sa 9 |
| `github` | 58 | 15.0 MB | cc-by-sa 58 |
| `mendeley` | 3 | 0.0 MB | cc-by 3 |
| `zenodo` | 60 | 28.4 MB | cc-by 59, cc-by-sa 1 |
| `usgs` | 246 | 748.8 MB | pd 246 |
| `edh` | 10 | 0.0 MB | cc-by-sa 10 |
| `itinere` | 3 | 0.2 MB | cc-by 3 |
| `nasa-images` | 168 | 194.5 MB | us-gov 168 |
| `nasa-captions` | 210 | 1.1 MB | us-gov 210 |
| `esa` | 8 | 67.4 MB | cc-by-sa 8 |
| `icgc` | 8 | 24.1 MB | pdm 8 |
| `articles` | 125 | 171.5 MB | cc-by 125 |
| `dvids` | 70 | 33.1 MB | us-gov 70 |
| **total** | **2127** | **5.72 GB** | |

The file counts include each source's metadata files (`_dataset.json`, `_record.json`, the FRUS tables of contents, the PMC JSON next to each PDF and XML). The gazetteer join output (`index/gazetteer/iraq-coordinates-joined*.jsonl/json`) is derived, not harvested, and is not in a manifest; its Wikidata cache is `wikidata/queries/iraq-gazetteer-join.json`.

`files-r2` holds the 42 FRUS volumes and the geoBoundaries ADM0 file (the fix to the base list). `files-r4` holds 7 GHCN files and the WorldCover tile grid.

`land-big` shows 61 files with the class `unknown`. These are the Copernicus DEM tiles. Their licence is open, but
`license_class()` has no pattern for the Copernicus DEM licence (see "What needs the founder").

## Source by source

### 1. Maps

**Perry-Castañeda Library, University of Texas** (`files-r3`, `maps/pcl/`, 174 maps, 465 MB).
- The list `scripts/countries/iraq-r3-files.json` was built by `scripts/pcl_iraq_list.py` from five PCL index pages. The pages are saved in `maps/pcl/_index-pages/` and recorded as read-only in the manifest `pcl-index`.
- maps.lib.utexas.edu has no robots.txt (404).
- What was taken:
  - The U.S. Army Map Service K501 series (Iraq and Iran, 1:253,440): its index plus the 40 sheets that touch Iraq. Sheets were tested against the geoBoundaries ADM0 outline.
  - All the JOG sheets of Iraq (NIMA).
  - 4 K502 sheets.
  - CIA, NIMA, DMA and AMS country and city maps.
  - British maps whose Crown copyright of 50 years has expired: the Naval Intelligence Division handbook *Iraq and the Persian Gulf* (1944) with its town plans of Baghdad, Mosul, Erbil, Karbala and Babylon, the 1942 India Field Survey Company sheets, and pre-1931 historical maps.
- Licence classes: 145 U.S. government works, 23 public domain (pre-1931 or Crown copyright expired), 6 read-only.
- The read-only maps are kept to read and cite only, because their producers' copyright is unclear: the Iraq Tourism Administration tourist maps of about 1970, the 1961 Baghdad bus map and the 1953 oil-industry map.
- Left out:
  - Soviet General Staff sheets (Basra 1990, Baghdad 1991, Mosul, Kirkuk and Tikrit 1972/2003), because their copyright is unclear.
  - The 1998 Baghdad map by a private author (Kenny Hopper).
  - The RFE/RL map, and every map PCL only links to on news sites.
- **Old Ottoman vilayet maps:** the only ones found open are the pre-1931 historical maps on the PCL "historical" pages (the Shepherd atlas and others covering Ottoman Mesopotamia), all included above. No separate open scans of the Baghdad, Basra or Mosul vilayet maps were found.
- **British India survey maps:** the India Field Survey Company sheets of 1942 (Basra and others) are on PCL and were taken. They are Crown copyright, and 50 years have expired.

**ICGC, Institut Cartogràfic i Geològic de Catalunya** (`icgc.py iraq`, `maps/icgc/`).
- An Iraq entry was added: the collections `monregions` and `europa`, with Catalan-language area and title patterns (Iraq, Irak, Mesopotàmia, Babilònia, Assíria, Caldea, Golf Pèrsic, Pròxim Orient, Imperi Otomà, Pèrsia).
- The collections `asia`, `asi`, `orient` and `mon` answer 404.
- Result: 4 maps kept, all public domain (PDM, ICGC): *De l'Asie: Empire des Perses et des Parthes*, *Mapa del teatro de la guerra de Oriente*, *Partie orientale de la carte des anciennes monarchies* (Le Tellier) and *Imperii Romani pars Austro Orientalis* (8 files, 24 MB). 61 items were read in the two collections.

**geoBoundaries** (lead's list `iraq-files.json`, fixed). See "Fixes to the base list".

**Library of Congress** (not used): loc.gov robots.txt disallows `/search` and asks for a 5-second crawl delay. Its JSON
map search did not answer from here, so no LoC maps were taken. The PCL set covers the same ground.

### 2. The land

**Copernicus DEM GLO-30 and ESA WorldCover 2021** (`land-big`, `land/`, 76 tiles, 3.45 GB).
- The list is `scripts/countries/iraq-r4-big.json`, fetched by `big_files.py` (curl, resumable).
- 61 Copernicus DEM GLO-30 one-degree tiles cover Iraq's box `[38.7, 29.0, 48.7, 37.4]`; ocean and missing tiles were left out. They come from the AWS Open Data bucket `copernicus-dem-30m`.
- DEM licence: free of charge, worldwide, any use including commercial use and derivatives. The required credit is "© DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved".
- 15 ESA WorldCover 2021 v200 three-degree tiles (10 m land cover, CC BY 4.0), from `esa-worldcover.s3.eu-central-1.amazonaws.com`. The WorldCover tile-grid GeoJSON is in `files-r4`.
- Each item is far under 2 GB; the largest tile is about 100 MB.

**NOAA GHCN** (`files-r4`, 7 files, U.S. government works; the eighth file in `files-r4` is the WorldCover grid).
- www.ncei.noaa.gov robots.txt disallows `/data*`, so only `/pub/` paths were used.
- GHCN-Daily: the station list, inventory and readme, and the one Iraqi GHCN-Daily station file `IZ000040665.dly` (Kut al-Hai).
- GHCN-Monthly v4: the global `ghcnm.tavg.latest.qcf.tar.gz` (Iraqi stations have the prefix `IZ`), its readme and its country file.
- Iraq's other stations exist only in the global monthly file. There is no other open daily series.

**The Mesopotamian Marshes, the Tigris and Euphrates, and the dams.**
- NASA and ESA imagery: see section 4.
- Research data (Zenodo, section 3):
  - The Tigris–Euphrates GRACE groundwater dataset.
  - The Mosul, Dukan and Darbandikhan reservoir dataset for 2000–2025.
  - The Shatt al-Arab estuary hydrochemistry set (Mendeley), which has no files published yet.
- Europe PMC open-access articles: marshes, rivers and dams, dust storms (section 3).

### 3. Research data

**Zenodo** (`zenodo.py iraq`, `scripts/countries/iraq-zenodo.txt`, `datasets/zenodo/`).
- Records were found through the DataCite API (prefix 10.5281 and all prefixes).
- zenodo.org robots.txt disallows `/api` and `/search` but allows `/api/records/*/files`. The script reads `/records/<id>/export/json` at one request per 10 s.
- 13 records were listed:
  - The MAPA Mesopotamian place-names gazetteer (CC BY 3.0).
  - Erbil Plain land use and heritage landscape (CC BY 4.0).
  - Third-millennium Mesopotamian clay figurines.
  - Old Babylonian cuneiform signs.
  - BALT (Babylonian administrative and legal texts).
  - Enheduanna transliterations (CC BY-SA).
  - Four Ur III Umma datasets.
  - The Gelawêj Kurdish journal corpus (Baghdad, 1939–49).
  - Tigris–Euphrates GRACE groundwater.
  - Mosul, Dukan and Darbandikhan reservoirs.
- Result: 11 of the 13 records gave files: 60 files with their metadata, 28 MB, CC BY 4.0 and CC BY 3.0. Two records publish no files, so only their metadata was kept: the Erbil Plain record (22087639) and the latest Enheduanna version (25069446, CC BY-SA). The Old Babylonian signs record kept only `sign_map.csv` and its metadata: the 1.49 GB `sign_crops.zip` failed (see below). A second run (`logs/zenodo-2.log`) confirmed that every other file was already held.

**Mendeley Data** (`mendeley.py iraq`, `iraq-mendeley.txt`, `datasets/mendeley/`). It uses `/public-api/`, because robots.txt disallows `/api/`.
- Saved: the loess dataset on dust and hydroclimate in the Mesopotamian lowlands since the Late Glacial (CC BY 4.0, one xlsx). Its section, Senijeh, lies just across the border in Khuzestan, Iran.
- The Shatt al-Arab estuary hydrochemistry dataset (CC BY 4.0, University of Basrah, October 2026) has **no files published yet**: only its metadata was saved.
- Two Sorani speech and news corpora (CC BY) were seen but not listed, as off topic for now.

**figshare** (`files-r5`, `datasets/figshare/erbil-plain-geomorphology/`, 2 files, 59 MB, CC BY 4.0): Forti et al. 2022,
*Geomorphology of the Central Kurdistan Region of Iraq: landscapes of the Erbil Plain between the Great Zab and Little
Zab Rivers* (Journal of Maps). It holds the vector map PDF and its design note, from the figshare API.

**Hugging Face** (`huggingface.py iraq`, `iraq-huggingface.txt`). The two datasets listed are gated: they need an account. They were skipped, not bypassed:
- `NuBerea/noldeke-syriac-grammar` (CC BY 4.0).
- `Tarik4/Kurdish_Sorani_Corpus` (CC BY 4.0).

**Harvard Dataverse** (not fetched). On 26 December 2026 every request, robots.txt included, was redirected to a support status page (`support.dataverse.harvard.edu/status`), so the service was not available. DataCite found two CC0 Dataverse sets worth taking by hand:
- `doi:10.7910/DVN/YMDCFE`, a digital surface model of Qasr Shemamok, Kurdistan Region.
- `doi:10.7910/DVN/1WDMR9`, Shahrizor replication data.

**Archaeology Data Service** (listed only): "Neo-Assyrian Palace Ware" (`10.5284/1018292`) and a Tell Brak use-of-space
study (`10.5284/1000206`). These are under the ADS Terms and Conditions, so they can be read and cited, not reused.

**Land of Nineveh, Eastern Habur, CORONA and looting.** No open dataset was found on Zenodo, figshare, Mendeley, Dataverse or Hugging Face:
- The Land of Nineveh Archaeological Project and Eastern Habur survey data were not found in any of them.
- CORONA-derived site gazetteers for Iraq are published inside articles or behind project portals: CAMEL (Chicago) and EAMENA (Oxford), which need an account.
- One looting and damage set was found and refused, as below.

**Languages: CLDF** (`cldf.py iraq`, `datasets/cldf/`, 48 files, 13 MB, CC BY and CC BY-SA).
- 45 languages and 352 languoids with their dialects. Glottolog names were added for Elamite, Old Persian, Hurrian, Ottoman Turkish, Pahlavi, Parthian, Classical Syriac, Hatran, Domari, Gorani, Laki and Classical Mandaic.
- Rows per dataset: Glottolog 352 languoids, WALS 18 languages, Grambank 14, ASJP 69, PHOIBLE 10.
- The names Glottolog did not match are listed in `logs/cldf.log`; most are covered by their parent languoid:
  - Armenian, Hulaula, Imperial Aramaic, Iraqi Turkmen, Jewish Babylonian Aramaic, Mandaic, Mesopotamian Arabic, Middle Persian, Official Aramaic, Shabak, Syriac.

**Languages: Universal Dependencies treebanks** (`github_files.py iraq`, `datasets/github/`, 58 files, 15 MB, all CC BY-SA). The licence of each was checked in its README or LICENSE:

| Treebank | Licence |
|---|---|
| Akkadian-PISANDUB | CC BY-SA 4.0 |
| Akkadian-RIAO | CC BY-SA 3.0 |
| Akkadian-MCONG | CC BY-SA 4.0 |
| Assyrian-AS | CC BY-SA 4.0 |
| Northern Kurdish-Kurmanji | CC BY-SA 4.0 |
| Northern Kurdish-Bezeyni | CC BY-SA 4.0 |
| Central Kurdish-Mukri | CC BY-SA 4.0 (the README says CC BY 4.0; LICENSE.txt is followed) |
| Southern Kurdish-Garrusi | CC BY-SA 4.0 |
| Turkmen-TUD | CC BY-SA 4.0 |
| Middle Persian-MPCD | CC BY-SA 4.0 |
| Arabic-PUD | CC BY-SA 3.0 |

Left out:
- Arabic-PADT and Classical Armenian-CAVaL, because they are non-commercial.
- Arabic-NYUAD, because its text needs an LDC licence.

**Population and displacement** (`hdx.py iraq`, `modern/population/`, open UN and official data only, nothing from social media):
- UNHCR population data for Iraq: 10 CSVs on refugees, asylum and solutions (CC BY-IGO).
- IDMC internal displacement figures (CC BY-IGO). The IDMC event file is empty on HDX.
- OCHA People in Need 2020: IDPs, refugees and returnees (CC BY-IGO).
- US Census Bureau subnational tables and geodatabase, 2019 (CC BY on HDX).
- Kontur population grids for 2022, 2023 and 2026 (CC BY).
- Listed only:
  - IOM DTM: its HDX licence text forbids commercial use, redistribution and derivatives.
  - WorldPop: its HDX licence is "other"; check it before use.

**Heritage damage and reconstruction:**
- Erbil Plain land use and heritage impacts (Zenodo).
- The Europe PMC articles on heritage sites and reconstruction (below).
- DVIDS heritage and reconstruction photographs (section 4).
- The UN document question in section 4.

**Open-access articles** (`articles.py iraq`, `articles/pmc/`).
- A new `QUERIES["iraq"]` entry (cap 4 per query, CC BY only) covers:
  - Mesopotamian archaeology and ancient DNA.
  - Shanidar, Jarmo, Zawi Chemi, Shimshara and Bestansur.
  - The Assyrian capitals.
  - Sumerian cities and Babylon.
  - The marshes.
  - The Tigris–Euphrates.
  - Dust storms.
  - Abbasid, Ottoman and medieval Iraq.
  - Heritage and reconstruction.
  - The 2017 earthquake.
  - The genetics, history and languages of Yazidi, Mandaean, Assyrian, Turkmen and Shabak communities.
- A title screen was added to the script: any article whose title names a blocked organisation is dropped, and only the count is printed.
- Result: 42 articles saved (125 files: JSON, PDF and XML; 171.5 MB; all CC BY, from the PMC Open Access dataset); 0 link-only. The title screen dropped none. Some matches are off topic and can be ignored when mining (for example early Islamic glass in Zanzibar, an Old Kingdom Egyptian genome, the Antikythera mechanism, a lead-cluster correction); two are health studies of displaced Yazidi communities, peer-reviewed and framed on the people affected.

**Gazetteer coordinates** (the coordinator's added task): see the section "Gazetteer: open coordinates" below.

### 4. Modern Iraq

**FRUS** (`frus.py iraq` for the TOCs, `files-r2` for the volumes, `modern/frus/`, CC0 and U.S. public domain).
- An Iraq pattern was added: Iraq, Mesopotamia, Baghdad, Basra, Mosul, Kirkuk, Erbil, Kurd, Shatt al-Arab, Tigris, Euphrates, Faisal, Hashemite, Nuri al-Said, Qasim, Ba'th, Saddam, Iraq Petroleum, Turkish Petroleum Company, Kuwait, the Gulf War, Assyrian.
- The block screen was extended to Iraq's armed groups and the Abu Nidal Organization; the last is a conservative screen, not on the AGENTS list.
- All 744 tables of contents were read (745 manifest lines, with `_selection.json`).
- **42 volumes were selected (265 MB) and all 42 downloaded.** None was dropped by the block screen on chapter titles:
  - 1919–1932: one volume a year (`v02`, or `v03` for 1920 and 1930).
  - 1934–1946: 1934v02, 1936v03, 1937v02, 1938v02, 1939v04, 1940v03, 1941v03, 1942v04, 1943v04, 1944v05, 1945v08, 1946v07.
  - 1948–1957: 1948v05p1, 1949v06, 1950v05, 1951v05, 1952-54v09p1, 1952-54v09p2, 1955-57v12, v13 and v16.
  - 1958–1980: 1958-60v11, 1958-60v12, 1964-68v21, 1969-76v27, 1969-76ve04, 1969-76ve09p2, 1977-80v18.
- Note for the miner:
  - The screen reads chapter and compilation titles, not the text of each document. Documents in the later volumes must be screened again one by one when they are mined.
  - The 1961–63 Near East volumes (XVII, XVIII) hold many Iraq documents, but their chapter titles name date ranges, not countries, so the pattern did not select them. They can be added by hand.

**State Department visits data.** The lead's list holds the Office of the Historian visits data (the same as Turkey),
so nothing was added.

**Constitutions and founding treaties** (`files-r6`, `modern/law/`, 17 files, 34.5 MB).
- ConstitutionNet (International IDEA) Arabic texts. robots.txt disallows only `/core/`, `/profiles/` and README files. Every PDF opens, but the Arabic text layer is unusable: the fonts have no Unicode map, so the extracted text is control characters. These PDFs will need OCR at the mining stage (not started here).
  - The 1925 Organic (Basic) Law and its first and second amendments.
  - The interim constitutions of 1958, 1968 and 1970.
  - The 2004 Transitional Administrative Law.
  - The 1990 draft constitution, which never entered into force.
- **1964:** the interim constitution of 1964 is not on ConstitutionNet, and no open copy was found. It is still missing.
- **2005:** the lead already holds it (Constitute Project).
- **English 1958:** a CIA FOIA reading-room copy was seen but not verified. It was not taken.
- WIPO Lex: Iraq's Copyright Law No. 3 of 1971 (IQ003) and CPA Order No. 83 of 2004 (IQ008), Arabic and English.
  - The Arabic texts are classed as official texts.
  - WIPO's English translations are read-only.
- Founding treaties, from treaties.un.org (robots crawl delay 2 s, kept in `files.py`). Each volume was checked to name Iraq: between 53 and 574 times per volume.
  - League of Nations Treaty Series vol. 35: the Anglo-Iraqi Treaty of Alliance, 1922.
  - Vol. 64: the frontier treaty between Britain, Iraq and Turkey on Mosul, 1926.
  - Vol. 132: the Anglo-Iraqi Treaty of 1930.
  - Vol. 190: the Saadabad Pact, 1937.
  - United Nations Treaty Series vol. 233: the Baghdad Pact, 1955.
- **Official gazette (al-Waqa'i al-Iraqiyya).** The Ministry of Justice site (moj.gov.iq), which hosts the gazette PDFs, could not be reached from here: robots.txt and the pages timed out. Nothing was taken. Issue 4012 of 28 December 2005 holds the constitution.

**Iraq's copyright law and official texts** (the finding the brief asked for).
- **Law No. 3 of 1971 on Copyright** (in force 21 January 1971; WIPO Lex IQ003), Article 6: protection does not cover "collections of official documents such as texts of laws, regulations, international agreements, judicial rulings and other official documents". Sources: WIPO Lex and Wikimedia Commons, *Copyright rules by territory/Iraq*.
- **CPA Order No. 83 (2004)** (effective 1 May 2004; WIPO Lex IQ008) rewrites Article 6:
  - Collections of official documents are protected where the selection or arrangement is original.
  - It no longer states the exclusion of the texts themselves in so many words.
  - The usual reading, Commons' among others, is that the texts of laws stay unprotected and only an original compilation is protected. The order does not say so expressly.
- **Terms:** the author's life plus 50 years; works of legal entities, 50 years from publication (30 under the 1971 text).
- **Kurdistan Region:** it has its own Law No. 17 of 2012.
- **United States:** Iraq has no copyright relations with the U.S. (U.S. Copyright Office Circular 38a), and there is no URAA restoration for Iraqi works.
- **How the texts are classed here:** all constitutions, laws and treaties are classed as official texts under Article 6 of 1971, with the caveat about the 2004 wording written into each licence line.

**UNESCO World Heritage files** (not downloaded).
- whc.unesco.org robots.txt allows the site paths for `*`. It carries `Content-Signal: ... ai-train=no, use=reference` and blocks named AI crawlers, including ClaudeBot.
- UNESCO's terms of use (unesco.org/en/terms-use) say:
  - Content is © UNESCO unless an item is marked with an open (IGO Creative Commons) licence.
  - Without one, occasional non-commercial reproduction is allowed with attribution.
  - Automated scraping, crawling and bulk downloading are prohibited.
  - Extracting a substantial part of a database needs written authorisation.
- So the six files (Babylon 1487, Hatra 277, Ashur 1130, Samarra 1276, Erbil Citadel 1437, the Ahwar 1481) are **listed only, to read and cite** from their pages. The founder can write to UNESCO, as below.

**UN documents on the Yazidi genocide and heritage reconstruction** (not fetched).
- Almost every key UN title on the genocide (the UNITAD reports, the Human Rights Council report "They came to destroy", and Security Council resolution 2379) names the blocked group in its title or subject line.
- Under the hard block they are refused. The count, not the titles, is in "Hard block".
- A systematic search of the UN Digital Library for heritage-reconstruction documents was not run. UNESCO's "Revive the Spirit of Mosul" pages fall under UNESCO's terms (above). This is still open for the lead.

**USGS: the Halabja–Sarpol-e Zahab earthquake of 12 November 2017** (`usgs.py iraq`, `modern/usgs/halabja-sarpol-e-zahab-2017-11-12/`, 246 files, 749 MB, U.S. public domain).
- The event (us2000bmcg) and its products: ShakeMap, PAGER, finite fault, DYFI, moment tensors.
- Three product files failed: two PAGER log files after six tries, and one ShakeMap link with a malformed address on the USGS side. These are minor.

**NASA images** (`nasa.py iraq images`, `images/nasa/`, U.S. government works).
- Searches covered: Iraq, Baghdad, Mesopotamia, the Tigris and Euphrates, the marshes, Basra, Mosul and the Mosul Dam, Haditha Dam, Lake Tharthar, the Shatt al-Arab, Erbil, Kurdistan, Babylon, Lake Razzaza, Hammar Marsh, the Gulf and dust storms.
- Only items whose text names an Iraqi place were kept.
- Result: 56 images (168 files with their metadata, 195 MB) and 210 caption pages (Earth Observatory and similar, 1.1 MB), all U.S. government works. **Off topic:** the place pattern "Baghdad" also matched Baghdad Sulcus on Saturn's moon Enceladus: 6 image records and 17 caption records are about Enceladus and should be ignored (their names contain `enceladus` or `sulcus`).

**ESA images** (`esa.py iraq`, `images/esa/`): 4 images saved (8 files, 67 MB, CC BY-SA 3.0 IGO): an Iraq flood, an Iraq dust storm, gas flares imaged by Sentinel-2A, and one off-topic match (a Sahara dust storm over the Canary Islands, to ignore). 10 more were skipped because their licence or credit is not open.

**DVIDS** (`dvids.py iraq`, `images/dvids/`, U.S. public domain where marked so).
- Only heritage sites, landscapes and reconstruction.
- 16 seed pages were found by web search, because DVIDS robots.txt disallows `/search/`: the Ziggurat of Ur (2009–2011), Babylon and its Ishtar Gate replica (2008–2009), and an Iraq heritage-preservation story.
- An Iraq-only topic filter was added, and a refusal list: detainee, prisoner, casualty, wounded, killed, IED, explosion, patrol, raid, combat, insurgent, convoy, guard, weapon, cache, strike, checkpoint, cordon.
- The block screen was extended. Pictures of soldiers merely posing at a site are kept only if nothing in their text trips the refusal list.
- Result: 35 photographs saved (70 files with their metadata, 33 MB, all marked public domain on DVIDS): the Ziggurat of Ur (tours of 2009, 2010 and 2011, 31 images) and Babylon (2009, 4 images). 49 pages were read; 14 were skipped by the topic or refusal filters (no detainees, casualties or combat). The 2025 Babylon pages and the heritage-preservation story were among those skipped.

**World Bank indicators and openfootball** are in the lead's base list (`files.py iraq`) and were not touched.

**Epigraphy and Roman roads.**
- EDH (`edh.py iraq`, 10 files, CC BY-SA): only 4 Latin inscriptions are recorded for Iraq; the Roman provinces of Mesopotamia and Assyria were short-lived.
- Itiner-e (`itinere.py iraq`, CC BY): 23 of 17,211 Roman road segments fall in Iraq's box.

## Gazetteer: open coordinates

The coordinator's added task: `scripts/gazetteer.py iraq` had built 7,950 Wikidata places, and only 814 had coordinates.
- Output: `index/gazetteer/iraq-coordinates-joined.jsonl`, with its summary in `iraq-coordinates-joined-summary.json`.
- Script: `scripts/gazetteer_join.py`, which is new. `gazetteer.py` and its outputs were not changed.
- GeoNames and Geofabrik were not used: their robots.txt disallows us.

**Open point sources** (`hdx.py iraq`, `places/hdx/`, data.humdata.org; robots.txt answers 202 with an empty body):

| Source | Licence | Points |
|---|---|---|
| OCHA COD-AB Iraq 2026, admin boundaries ADM0–3 | CC BY-IGO | polygons |
| OCHA Iraq populated places 2021, P-coded | CC BY-IGO | points |
| OCHA settlements, villages, towns and cities 2014 (IOM placename database) | CC BY-IGO | points |
| HOT OpenStreetMap populated places for Iraq | **ODbL 1.0, share-alike**: any database made from it must stay ODbL and credit "© OpenStreetMap contributors" | points and polygons |
| Who's On First admin for Iraq | CC BY | admin places |

Overture Maps was not used: its places theme is a large GeoParquet set on S3 and adds little over the OSM points.

**The join rule.** Places are never matched by name alone across the country.
1. Each place's Wikidata P131 chain is resolved top-down to OCHA's P-coded units:
   - Governorates by name.
   - Districts by name inside their governorate.
   - Subdistricts by name inside their district.
   - 256 Wikidata admin items were resolved.
2. The place's Arabic, English and Kurdish labels and aliases are normalised. They are matched against one source's settlement names inside the deepest resolved unit only. A subdistrict without a match is retried in its own district, never wider.
3. A match counts only if it is unique in the unit, or if all its hits lie within 2 km of each other. The point must fall inside the unit's COD-AB polygon (3 km tolerance).
4. Sources are tried in this order: OCHA 2021, OCHA 2014, HOT OSM.
5. Each line records:
   - the source and the source's own id;
   - the name the source gives;
   - the licence;
   - the admin unit (P-code, level, English and Arabic name);
   - the match type and the number of candidates;
   - a polygon check.

**Result: 2,687 places gained a coordinate**, so 3,501 of 7,950 now have one (814 from Wikidata, 2,687 joined).

| Measure | Count |
|---|---|
| By source: HOT OSM | 1,488 (ODbL) |
| By source: OCHA 2021 | 1,085 |
| By source: OCHA 2014 | 114 |
| Matched within a subdistrict | 883 |
| Matched within a district | 1,200 |
| Matched within a governorate | 604 (weaker: unique in a whole governorate) |
| Match on the normalised name | 2,186 |
| Match on the English consonant skeleton (medium confidence) | 501 |
| Joined points inside their unit's polygon | all 2,687 |

Not joined:
- 3,220 places had no match in their unit.
- 1,213 places had no admin unit resolved; 1,163 of these have no P131 at all.
- 207 places were ambiguous in their unit.
- 18 OCHA 2014 points were rejected because they fell outside the polygon.
- 16 places had no usable name.

Most places still without a coordinate carry only Kurdish labels (ckb 3,748, ku 1,458) and no Arabic or English name to match.

**One false positive of the block screen.**
- Kurdish village `wd:Q132799333`, تاڵەبانی گەورە ("Great Talabani", in Taq Taq subdistrict), joined from OSM.
- OSM's English spelling of it happens to match a blocked name. It is a place name from the Talabani family.
- If its English label is ever written, it should be "Talabani Gawra", so that it does not trip `check-extremism.ts`.

## Fixes to the base list (`scripts/countries/iraq-files.json`)

- **geoBoundaries IRQ ADM3** returned 404 because gbOpen has no ADM3 for Iraq, only ADM0–ADM2. The geoBoundaries API `/api/current/gbOpen/IRQ/ALL/` confirms this.
  - The row was replaced by ADM0. It was saved under the manifest `files-r2`, at 91,514 bytes.
  - OCHA's COD-AB on HDX supplies the ADM3 subdistricts instead.
- **Licences corrected from the API's `boundaryLicense`:** ADM0 public domain, ADM1 CC0 1.0, ADM2 CC BY 3.0 IGO.
- The earlier manifest lines for ADM1 and ADM2 in `manifests/harvest_manifest-files.jsonl` still say "CC BY 4.0 / ODbL". That is the lead's manifest, and it was not rewritten. **The lead should correct those two lines.**

## robots.txt by host

| Host | Rules for `*` | Use |
|---|---|---|
| maps.lib.utexas.edu | none (404) | PCL index pages and maps |
| data.humdata.org | 202, empty | CKAN API and resources |
| copernicus-dem-30m.s3.amazonaws.com, esa-worldcover.s3.eu-central-1.amazonaws.com | open data buckets | tiles |
| www.ncei.noaa.gov | Disallow `/data*`, `/orders*` | `/pub/` only |
| zenodo.org | Disallow `/api`, `/search`; Allow `/api/records/*/files`; Crawl-delay 10 | within those rules |
| api.datacite.org | none | discovery |
| data.mendeley.com | Disallow `/api/` | `/public-api/` |
| api.figshare.com, ndownloader.figshare.com | none (404) | 2 files |
| huggingface.co | none for `*` | gated sets skipped |
| api.github.com, raw.githubusercontent.com | as for Turkey | UD treebanks, FRUS |
| constitutionnet.org | Disallow `/core/`, `/profiles/`, READMEs | PDFs under `/sites/default/files/` |
| www.wipo.int, wipolex-res.wipo.int | Disallow `/o/`, `/c/`, `/do/`; the res host answers 403 to robots.txt | 4 PDFs |
| treaties.un.org | Crawl-delay 2 | 5 volumes, kept at 2 s |
| whc.unesco.org | site allowed; ai-train=no; ClaudeBot blocked; terms forbid bulk download | nothing fetched |
| www.cia.gov | Disallow `/js/`, `/preview/`, `*.json` | nothing fetched |
| www.loc.gov | Disallow `/search`; Crawl-delay 5 | no answer, nothing fetched |
| moj.gov.iq | timed out | nothing fetched |
| dataverse.harvard.edu | redirected to a status page (unavailable) | nothing fetched |
| www.dvidshub.net | Disallow `/search/`, `/download/`, `/tags/`, `/ajax/` | seed pages only |
| images-api.nasa.gov | none (404) | NASA images |
| www.esa.int | empty Disallow | ESA images |
| earthquake.usgs.gov | none (404) | USGS products |
| www.ebi.ac.uk (Europe PMC) | Crawl-delay 10 | article search |
| www.geoboundaries.org | none | API metadata |
| query.wikidata.org | as for Turkey | gazetteer join labels |

## Refused or skipped, and why

- **Hard block (titles):** see the next section.
- **Zenodo:**
  - A 41,000-record Nineveh heritage-damage set built from scraped news text. It would need passage-by-passage screening for blocked groups, and may include social-media text.
  - The CDLI image-dating set: the rights in the images are unclear.
  - Single-image uploads, self-published speculative records, and NC records.
- **Hugging Face:**
  - Two gated datasets that need an account (never bypassed).
  - NC sets (ArSyra Iraqi, the factlogic Iraqi Arabic corpora, TurkmenSpeech).
  - A Syriac manuscript-photo set whose card licence does not match the holding library's rights.
  - A Turkmen "martyrs" list, refused for privacy.
- **UD:** Arabic-PADT and Classical Armenian-CAVaL are NC; Arabic-NYUAD needs an LDC licence.
- **IOM DTM:** non-commercial, no redistribution or derivatives. Listed only.
- **UNESCO WHC files:** the terms forbid bulk download. Listed only.
- **ADS datasets:** ADS terms. Listed only.
- **Maps:** Soviet General Staff sheets and private or news-site maps on PCL.
- **Old Babylonian signs (Zenodo 18335468) `sign_crops.zip`, 1.49 GB:** Zenodo cut the transfer after about 4.7 MB on every try, and the script gave up after its retries. The small `sign_map.csv` and the record metadata were kept. It can be fetched later with a resumable client.
- **The 1964 interim constitution:** no open copy found.
- **Gazette and moj.gov.iq:** unreachable.

## Hard block

Screened with the `BLOCKED` pattern of `scripts/must_not_miss.py`, plus the PKK as a conservative screen. Only counts are given here:
- Zenodo: **1** record dropped because its title names a blocked organisation, and 1 more skipped (the news-text damage set above).
- UN documents: none was downloaded. No systematic title search of the UN Digital Library was run. The key genocide reports checked by hand all name a blocked organisation in their titles, so they were refused. The number is small (single figures) and was not counted exactly.
- FRUS: **0** volumes dropped on chapter titles. Documents are to be screened one by one at mining.
- Articles: 0 dropped by the new title screen.
- DVIDS: 0 dropped by the block screen; 14 pages skipped by the topic and refusal filters.
- All my text outputs were re-screened afterwards: the population CSVs, HDX metadata, datasets, the gazetteer join, the lists in `scripts/countries/`, the law texts' metadata and the article metadata. The only hit was the village false positive described above.

## What is still running and how to resume

**Nothing of mine is still running.** Every job finished by 08:35 UTC on 26 December 2026; the three queue runners (`logs/run-iraq-data-queue-{a,b,c}.sh`) have ended. The other Python jobs seen on the machine (for example `zenodo.py iraq-res`, `files.py iraq-res`, the museum harvesters and the Turkey and Morocco jobs) belong to other helpers and were left alone.

One file can be fetched later: Zenodo record 18335468 `sign_crops.zip` (1.49 GB, CC BY 4.0). Its line is commented out in `scripts/countries/iraq-zenodo.txt`; uncomment it and re-run `zenodo.py iraq`, or fetch `https://zenodo.org/api/records/18335468/files/sign_crops.zip/content` with a resumable client, one request at a time.

Every script is resumable through its manifest. Run any one again with its own manifest name:

```
cd /Volumes/LaCie/iraq-museum-raw && export MUSEUM_RAW=$PWD
HARVEST_MANIFEST=zenodo      nohup python3 -u scripts/zenodo.py iraq            > logs/zenodo-3.log 2>&1 &
HARVEST_MANIFEST=nasa-images nohup python3 -u scripts/nasa.py iraq images       > logs/nasa-images-2.log 2>&1 &
HARVEST_MANIFEST=nasa-captions nohup python3 -u scripts/nasa.py iraq captions   > logs/nasa-captions-2.log 2>&1 &
HARVEST_MANIFEST=esa         nohup python3 -u scripts/esa.py iraq               > logs/esa-2.log 2>&1 &
HARVEST_MANIFEST=icgc        nohup python3 -u scripts/icgc.py iraq              > logs/icgc-2.log 2>&1 &
HARVEST_MANIFEST=articles    nohup python3 -u scripts/articles.py iraq          > logs/articles-2.log 2>&1 &
HARVEST_MANIFEST=dvids       nohup python3 -u scripts/dvids.py iraq             > logs/dvids-2.log 2>&1 &
HARVEST_MANIFEST=land-big    nohup python3 -u scripts/big_files.py iraq-r4-big  > logs/land-big-2.log 2>&1 &
# the gazetteer join (reads the Wikidata cache; about a minute):
uv run --quiet --with openpyxl --with pyshp --with shapely python scripts/gazetteer_join.py iraq
```

## What needs the founder

1. **Official texts after 2004.** CPA Order 83 reworded Article 6 of Iraq's copyright law. Should Iraqi laws and constitutions be reused as official texts (as classed here), or kept read-only until the point is checked?
2. **Copernicus DEM licence class.** The 61 DEM tiles carry the Copernicus DEM licence: open, commercial use and derivatives allowed, with a fixed credit line. `license_class()` puts them in `unknown`. A `copernicus` pattern could be added to `scripts/common.py`, but that is a shared script, so it was not changed here.
3. **UNESCO.** UNESCO's terms forbid bulk download of the World Heritage files. A request to digital.com@unesco.org would be needed to take them, or the museum can cite them page by page.
4. **Accounts the helpers may not use:** Hugging Face (two gated CC BY sets), EAMENA and CAMEL (Iraq site gazetteers from CORONA imagery). Each needs an account the founder would have to create.
5. **ODbL share-alike.** 1,488 of the joined coordinates come from OpenStreetMap. If the museum publishes a database of those coordinates, that part must stay under ODbL with credit to OpenStreetMap contributors, while the museum's data is CC0. The other option is to publish only the OCHA-sourced ones (1,199, CC BY-IGO).
6. **The lead's manifest** `harvest_manifest-files.jsonl` still gives the wrong licence for geoBoundaries ADM1 and ADM2.
7. **The coordinator's open items** (from `docs/kickoff/founder-decisions.md`): the AuraDB instance for Iraq and the nine repository secrets are still to be set up before Fable runs. This is the founder's reminder, not something a helper can do.

No single item over 2 GB was fetched. The largest single file is the 1.49 GB Zenodo zip, which failed.

## Trust criteria invented here

- **Gazetteer matching:** the admin-unit-scoped rule above. A match must be unique, or within 2 km, inside the deepest resolved unit, and must fall inside the polygon. It is never a country-wide name match. Skeleton matches are recorded as medium confidence.
- **PCL licence classes:**
  - U.S. government producers (AMS, DMA, NIMA, CIA): U.S. government work.
  - British maps (War Office, Survey of India, India Field Survey Company, NID) published before 1976: Crown copyright of 50 years expired.
  - Maps published before 1931: public domain.
  - Iraqi, Soviet, private or unknown producers: read-only or left out.
- **Zenodo quality screen:** a dataset or research record with authors, a related publication or an institution is kept. Single images, self-published essays, AI-looking text and records with junk titles are skipped.
- **DVIDS for Iraq:** heritage, landscape and reconstruction only. Any word of detention, casualties or combat in the title, caption or tags refuses the item, even at a heritage site.

## Scripts changed or added

- **Changed:**
  - `scripts/frus.py`: Iraq pattern, block screen extended.
  - `scripts/github_files.py`: Iraq UD treebanks.
  - `scripts/cldf.py`: Iraq language names.
  - `scripts/nasa.py` and `scripts/esa.py`: Iraq queries and place pattern.
  - `scripts/usgs.py`: the 2017 earthquake.
  - `scripts/itinere.py`: Iraq box and outline.
  - `scripts/edh.py`: Iraq provinces.
  - `scripts/icgc.py`: Iraq collections and patterns.
  - `scripts/articles.py`: Iraq queries and a title block screen.
  - `scripts/dvids.py`: Iraq seeds, per-country topic and refusal lists, block screen extended.
  - `scripts/files.py`: treaties.un.org crawl delay of 2 s.
  - Every Turkey and Morocco entry was left as it was.
- **Added:**
  - `scripts/hdx.py`
  - `scripts/gazetteer_join.py`
  - `scripts/pcl_iraq_list.py`
- **Lists added:**
  - `scripts/countries/iraq-hdx.txt`
  - `iraq-zenodo.txt`
  - `iraq-mendeley.txt`
  - `iraq-huggingface.txt`
  - `iraq-r2-files.json` (FRUS, written by frus.py)
  - `iraq-r3-files.json` (PCL)
  - `iraq-r4-files.json` (GHCN, WorldCover grid)
  - `iraq-r4-big.json` (DEM, WorldCover)
  - `iraq-r5-files.json` (figshare)
  - `iraq-r6-files.json` (constitutions, copyright law, treaties)
- **Changed:** `scripts/countries/iraq-files.json` (geoBoundaries).
- **Queue runners:** `logs/run-iraq-data-queue-{a,b,c}.sh`.

## `._` cleanup

On 26 December 2026, 2,482 `._` AppleDouble files were deleted in three groups:
- the files beside every file in my manifests;
- the files beside my scripts, lists, logs, the gazetteer join output, its Wikidata cache and this report, and beside three shared scripts I edited last (`articles.py`, `dvids.py`, `files.py`);
- everything in the folders I believed were mine alone: `maps/pcl`, `maps/icgc`, `places/hdx`, `land/copernicus-dem-glo30`, `land/esa-worldcover-2021`, `modern/frus`, `modern/population`, `modern/usgs`, `datasets/{zenodo,mendeley,figshare,github,cldf}`, `images/{nasa,esa,dvids}` and `articles/pmc`.

The failed partial download `datasets/zenodo/old-babylonian-cuneiform-signs/sign_crops.zip.part` (my own) was also removed.

**One slip to report.** `datasets/zenodo/` is shared: another helper's manifest `res-zenodo` has 87 files there, which I only found afterwards. The walk of that folder will also have removed the `._` files beside some of that helper's files. Only macOS metadata junk was removed, no data. Their newer `._` files (for example `.__record.json` in the folders they added since) were left alone. The `res-zenodo` helper may want to know.
