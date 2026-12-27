# iraq.islam.museum: start here

**Purpose (founder, 26 December 2026).** Everything in this folder is ground work for Claude Fable 5.2, which designs,
builds and prepares the deploy of iraq.islam.museum from it. The kickoff prompt is
`docs/kickoff/fable-kickoff-prompt.md`.

**Where things live.** This folder (`/Volumes/LaCie/iraq-museum-raw`) is the working ground and the working tree of the
public repository `amado2k5/iraq-museum`. Git holds the scripts, source lists, decision records, the catalogue, the
summaries and these notes. The downloaded books, images, data and indexes stay out of git (`.gitignore` admits only
listed paths). The Morocco and Turkey folders, `/Volumes/LaCie/morocco-museum-raw` and
`/Volumes/LaCie/turkey-museum-raw`, are on the same drive: read them, never write to them, and always set
`MUSEUM_RAW=/Volumes/LaCie/iraq-museum-raw` when you run a script here.

## Read in this order

1. `docs/kickoff/founder-decisions.md`: what the founder has decided (scope, contested history and 2014–2017,
   language, graph database, no recording, the door on islam.museum, the subdomain, the R2 folder) and what is still
   open.
2. `GROUNDWORK.md`: the scope, and every folder with its source, script, licence and use.
3. `groundwork-summary.json`: the counts measured on the disk and in the manifests (run
   `MUSEUM_RAW=$PWD python3 scripts/groundwork_summary.py` again for fresh numbers).
4. `sources-raw/decisions.md`: the judgements made while gathering: which sources to trust, licences, refusals, the
   hard block.
5. The helpers' reports: `sources-raw/iraq-books-report.md`, `iraq-open-museums-report.md`,
   `iraq-data-maps-report.md` and `iraq-sources-resolution.md`.
6. `docs/kickoff/egypt-lessons/`, `docs/kickoff/morocco-lessons/` and `docs/kickoff/turkey-lessons/`: two audits of
   egypt.islam.museum, its engineering lessons and hosting document, and the Morocco and Turkey groundwork.
7. `docs/kickoff/digital-iraq-museums-survey.md`, `docs/kickoff/concepts-chatgpt/concepts.md`,
   `docs/kickoff/islam-museum-survey.md`.
8. `docs/groundwork-log.md`: how this ground work was done, step by step, with what went wrong (also the playbook for
   the next country, Syria).

## State at the freeze, 26 December 2026, about 09:40 UTC

- Manifests: 17,390 lines in `manifests/harvest_manifest-*.jsonl`; the classified copy
  `manifests/harvest_manifest.classified.jsonl` gives every line a licence class (cc0 7,812; pdm 4,067; pd 1,900;
  cc-by 1,265; odbl 862; cc-by-sa 720; us-gov 610; copernicus 61; read-only 22; ogl 19; ofl 18; official 15; unicode
  15; withdrawn 4). Counts of files and gigabytes per folder are in `groundwork-summary.json`.
- Books: about 50 GB. All 400 ACO volumes. The 536 Internet Archive items and the 77 of the source resolution were
  queued behind Turkey's book download, so none had arrived. `index/books.sqlite` is built when they land. OCR had
  not started (it waits behind Morocco's and Turkey's).
- Ancient texts: Oracc (197 zips), the CDLI catalogue and texts (read only), eBL, Sefaria, Wikisource.
- Objects and images: the Met (2,550 objects with CC0 images, still running), Penn (42,242 rows), the Smithsonian
  (5,563 records), Cleveland, Princeton, the Rijksmuseum, the Walters, Minneapolis, Wellcome, NGA, AIC, Berlin's
  coins (206) and the Gertrude Bell Archive (still running); the ANS records were withdrawn (decision 22); Wikimedia Commons queued.
- Wikidata: 44,507 items in `index/wikidata/compact.jsonl.gz`; must-not-miss lists in `index/must-not-miss/` (96
  states and dynasties, 1,802 ruler rows, and the top people, places, sites, events and works of the land).
- Gazetteer: 7,950 places in `index/gazetteer/`, 3,501 with a point after the OCHA and OpenStreetMap join.
- Catalogue: 253 web sources in `catalogue/web-sources.jsonl`, each resolved in
  `sources-raw/iraq-sources-resolution.jsonl`.
- Graph database: not created yet (founder's list, item 1). Secrets of `amado2k5/iraq-museum`: none set yet (item 2).

## Jobs still running or queued at the freeze

Every one is resumable: run the same command again and it skips what its manifest records. Run each from this folder
with `export MUSEUM_RAW=$PWD` and the `HARVEST_MANIFEST` named. Check whether each is still alive (`ps -p <pid>`) before
you start it again.

| Job | Pid at the freeze | Log | Resume |
|---|---|---|---|
| The Met, by place | 66322 | `logs/met.log` | the command in `sources-raw/iraq-open-museums-report.md` |
| After the Met: re-check of matches, Cleveland and Penn again, the Smithsonian flag re-check, the image check | waiter 88868 | `logs/open-museums-after-met.log` | `scripts/run/iraq-open-museums-after-met.sh` |
| Wikimedia Commons, 224 sets | waiter 88869 (waits for Turkey's Commons run, pid 94338, then 88868) | `logs/commons.log` | `scripts/run/iraq-open-museums-commons.sh` |
| American Numismatic Society coins | ended, withdrawn | `logs/ans.log` | Do not rerun: numismatics.org disallows ClaudeBot for the whole site (decision 22); the 1,728 records sit in `_withdrawn/`, out of use |
| Gertrude Bell Archive | 85144 | `logs/gertrude-bell.log` | `HARVEST_MANIFEST=gertrude-bell python3 -u scripts/gertrude_bell.py iraq` |
| Internet Archive books (536), then the book index | waiter 74215 (waits for Turkey's book download, pid 99464) | `logs/books-waiter.log`, `logs/books.log`, `logs/index-ia.log` | `HARVEST_MANIFEST=books python3 -u scripts/books.py iraq`, then `python3 -u scripts/index_ia_books.py iraq` |
| Internet Archive books of the source resolution (77) | waiter 85274 (waits for the main book download) | `logs/res-books.log` | `HARVEST_MANIFEST=res-books python3 -u scripts/books.py iraq-res` |
| Git snapshots (OpenArabicPE, the Syriac Corpus, admin divisions) | 84996 | `logs/res-git.log` | `HARVEST_MANIFEST=res-git python3 -u scripts/git_snapshot.py iraq-res` |
| Syriaca.org records about Iraq (second pass) | 75770 | `logs/res-syriaca.log` | `HARVEST_MANIFEST=res-syriaca python3 -u scripts/res_syriaca.py` |
| Apple Vision OCR | waiter 70872 (starts two workers when Turkey's have ended; Turkey's start when Morocco's end) | `logs/ocr-after-turkey.log`, then `logs/ocr-worker-1.log`, `-2.log` | `for i in 1 2; do COUNTRY=iraq nohup scripts/ocr_queue2.sh $i >/dev/null 2>&1 & done`, only while no other OCR worker runs on the Mac |

Two retries the helpers left: the FCDO 1925 treaty PDF and the Cambridge Shanidar PDF (`HARVEST_MANIFEST=res-files
python3 -u scripts/files.py iraq-res`), and Zenodo's 1.49 GB `sign_crops.zip` (uncomment its line in
`scripts/countries/iraq-zenodo.txt`, then `HARVEST_MANIFEST=zenodo python3 -u scripts/zenodo.py iraq`).

After the harvests stop: run `scripts/classify_manifest.py` and `scripts/groundwork_summary.py` again, run
`scripts/check_images.py gertrude-bell commons`, and delete the `._*` files that macOS wrote in this folder's harvest
folders (never inside another museum's folder).
