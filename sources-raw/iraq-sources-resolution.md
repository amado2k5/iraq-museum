# Iraq: resolution of the chatbot web-source catalogue (26 December 2026)

The catalogue `catalogue/web-sources.jsonl` lists 253 sources. ChatGPT found 166 of them and three Gemini runs found 87 (34, 24 and 29). Each row was checked against the source itself: its terms or licence page, its `robots.txt`, and the endpoint. For Zenodo records the check was DataCite, for PLOS DOIs Crossref, and for Internet Archive items the archive.org `/metadata` endpoint. Nothing a chatbot said was taken on trust.

There is one line per row in `iraq-sources-resolution.jsonl`. Each line has the fields `id`, `origin`, `name`, `decision`, `reason`, `licence`, `terms_url` and `catalogue_url`. Where they apply, it also has `manifest`, `local`, `side`, `next_harvest`, `queued`, `founder` and `human_remains`.

## Decisions

| decision | rows |
|---|---|
| harvest (harvested by this helper, or queued in this helper's own job) | 131 |
| covered (another helper's area or manifest) | 44 |
| read-and-cite | 26 |
| link-only (NC or ND licence, privacy, social media, directories) | 20 |
| rejected (bot check, robots.txt, broken host, out of scope, hard block) | 32 |

Of the 131 harvest rows, 33 are queued and not yet saved: the Internet Archive book rows, Battuta included, which cover 77 IA items in the res-books job. The rest are saved, except 3 that failed today and are marked next_harvest: the FCDO treaty, the Cambridge Shanidar PDF and the over-size Hatra record.

- 23 rows carry `next_harvest: true`: open sources that were too big, too slow or broken today.
- 44 rows carry a `side` label, where the source speaks for one party. Examples are US statutes and Senate or House resolutions, UK ministers, British imperial gazetteers, Ottoman tribal classifications, Iraqi government statistics and the Shi'i shrine institutions.
- The hard block removed 1 row. Its Zenodo title names a blocked organisation, so it is counted here and not named. No file any of my jobs saved matched the English and Arabic screen (`scripts/res_screen.py`).

Some full texts are official documents about the Iraq wars and do mention armed groups, as any history of the period does. Examples are the Iraq Inquiry and the 2002 US statute. They were kept because they are not about those groups and not from them.

## Harvested (manifests `res-*`)

| manifest | files | size | what and licence |
|---|---|---|---|
| res-files | 88 | 393 MB | See the list below this table. |
| res-files2 | 2 | 52 MB | vHMML Reading Room and Museum metadata (CC BY 4.0) |
| res-zenodo | 87 | 500 MB | 20 Zenodo records (CC BY 4.0; atmap-tcma CC0; Ashur networks CC BY-SA 3.0) |
| res-syriaca | 735 | 13 MB | Syriaca.org TEI records filtered to Iraq: 236 places, 415 persons, 84 works (CC BY 3.0) |
| res-wikisource | 44 | 5 MB | 9 Wikisource page sets in ar, it, tr, de, fa and en (CC BY-SA 4.0) |
| res-nogp | 104 | 0.2 MB | Iraq's open-data portal: metadata of all 51 datasets (CC BY 4.0) |
| res-git | running | 32 MB so far | OpenArabicPE Lughat al-Arab (PDM and CC BY-SA 4.0), then the authority files, the Syriac Corpus (CC BY 4.0) and the Iraq admin divisions (CC BY 4.0) |

What res-files holds:
- 12 Project Gutenberg books plus PG #11000, all public domain in the USA.
- The Iraq Inquiry in 13 PDFs (OGL v3; the licence is printed in the PDF).
- 7 PLOS ONE articles as PDF and XML, and 15 Iraqi university-journal articles, all CC BY 4.0.
- US govinfo statutes and resolutions, EIA, the NARA Prologue article and the US Army War College Bell monograph. All are public domain; the monograph says so inside the PDF.
- Historic Hansard and an EDM (Open Parliament Licence).
- The 1823 Erzurum treaty (public domain).
- One AWM photograph (public domain).

## Still running or queued: exact resume commands

Run each command from `/Volumes/LaCie/iraq-museum-raw` with `MUSEUM_RAW=/Volumes/LaCie/iraq-museum-raw`. Every job resumes from its manifest.

- **res-git** is running. It copies about 2 files a second onto the drive, and Lughat al-Arab alone has about 9,800 files.
  `HARVEST_MANIFEST=res-git python3 -u scripts/git_snapshot.py iraq-res > logs/res-git.log 2>&1`
- **res-books** is queued with 77 IA items. Its waiter, `scripts/run/res_books_after_iraq_books.py`, waits for the books helper's waiter (pid 74215) and for the main `books.py iraq` run it starts. Only then does it start, so archive.org never gets two Iraq harvests at once.
  `HARVEST_MANIFEST=res-books python3 -u scripts/books.py iraq-res >> logs/res-books.log 2>&1`
- **res-files retries.** These two files failed today and are retried by the same command; everything already saved is skipped:
  - The FCDO treaty PDF, 1925-TS0017 (504 errors).
  - The Cambridge Shanidar bitstream (500 errors).

  `HARVEST_MANIFEST=res-files python3 -u scripts/files.py iraq-res`
- **res-nogp** got metadata only. Every `/resources/<id>/download` answered 500 INTERNAL_ERROR (request id 9ee61ebd275b4a05). Re-run it once the portal works:
  `HARVEST_MANIFEST=res-nogp python3 -u scripts/res_nogp.py`

## Rejected, by reason

- **Bot checks (not bypassed):**
  - The Qatar Digital Library (11 rows).
  - The Library of Congress (9 rows).
  - Gallica.
  - syri.ac, the Drake Law Review and FamilySearch.
  - The QDL Lorimer is held instead as a Zenodo dataset and as the IA volume I scan.
  - The Hansard debates were taken from historic Hansard, which allows crawling.
- **robots.txt:**
  - The Science Museum Group `/api/`.
  - MusicBrainz `/ws`. Its CC0 dumps are next_harvest.
- **Broken hosts today:**
  - The Fitzwilliam data host (TLS certificate mismatch).
  - The Brooklyn open collection (connection refused).
  - COSIT national accounts (404).
- **The helper brief:** the GeoNames dump host.
- **Out of scope:** one commercial directory.
- **Hard block:** 1 row.

## For the founder

1. **Europeana API key.** It has about 14,000 open Iraq records, and the API answers 401 without a key.
2. **Bot-checked hosts.** QDL, LoC, Gallica, HathiTrust (babel) and hansard.parliament.uk refuse scripted requests. They can only be cited by link unless the founder obtains an official route, such as the QDL or LoC bulk services.
3. **vHMML.** Its robots.txt sets `Content-Signal: ai-train=no` and names ClaudeBot, while allowing `/datasets/` to every agent. The metadata is CC BY 4.0 and was saved for building the museum, not for training. Please confirm or tell me to delete `datasets/vhmml/`.
4. **Iraqi Jewish Archive.** It states no rights, and its robots.txt says `ai-train=no` and disallows ClaudeBot. It is recorded as read-and-cite; only NARA's own Prologue article (a US government work) was saved.
5. **CORONA Atlas.** It shows a CC BY-SA 4.0 badge but says "free for non-commercial use". It stays read-and-cite until clarified.
6. **Over-size item.** hatra-unveiled (Zenodo 15383034) is 15.49 GB of orthophotos and DSMs, so nothing was downloaded.
7. **NC licences, link-only.** Brill (Uyun al-anba), UCL Press (Baghdadi Judeo-Arabic), OpenITI (CC BY-NC-SA), Cairo 1932 (CC BY-NC), ETCSL and the CDLI images.
8. **MusicBrainz CC0 dumps.** These are full-database dumps, so they are next_harvest and need a size decision.
9. **NOGP file downloads.** The portal's download endpoint is broken (500). It may be worth a message to the portal team.
10. **al-Khatib, Tarikh Baghdad (Cairo 1931).** It enters the US public domain on 1 January 2027; take it then.

## Trust criteria used (recorded for reuse)

- **Licences.** A journal article's licence is read on the article page itself, not on the journal's footer. For example, Wasit's footer says CC BY-NC-SA, while its articles say CC BY 4.0.
- **Journal hosts.** For the University of Baghdad journals the `www.` host is taken as canonical when the bare host refuses (403); both serve the same OJS site, and the `www.` robots.txt allows crawling.
- **Zenodo.** DataCite is the check for title, creators and licence. When DataCite does not know a DOI, the Zenodo record export decides, and `zenodo.py` refuses anything that is not CC0, CC BY or CC BY-SA.
- **Internet Archive.** A chatbot's identifier is used only if `/metadata` shows the expected edition. Six Gemini identifiers pointed to other works (an Urdu NC translation, an English selection, a 47 GB personal upload, a modern book on Gog and Magog) and were replaced by the real Leiden, Tornberg, Wüstenfeld and BGA scans.
- **Syriaca.** Syriaca was reused from Turkey's read-only snapshot (the commit is in every manifest line) instead of being cloned a second time. A place is kept if its `<geo>` point lies in Iraq's box or it names Iraq. A person or work is kept if it points to such a place.
- **US authors.** An item counts as a US government work only when the PDF or byline shows federal authorship:
  - The NARA article is by NARA preservation staff.
  - The Army War College monograph states 17 U.S.C. 105 inside.
- **Shared code.** In `scripts/common.py`, the image check now also accepts BigTIFF (`II+`, `MM+`). That was needed for the El-Chafi marsh rasters, and it changes nothing for the other countries' existing checks.
