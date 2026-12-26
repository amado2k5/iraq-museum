# Rules for every helper of the Iraq ground work (26 December 2026)

The founder of islam.museum is having the ground work gathered for **iraq.islam.museum**, a free, open, all-digital
museum of today's Iraq in every era (founder, 26 December 2026): the Neolithic of the Zagros, Sumer, Akkad, Ur III,
Babylon, Assyria, the Achaemenids, Seleucids, Parthians and Sasanians, Hatra and the Lakhmids, the Islamic conquest,
Kufa, Basra and Wasit, the Abbasids and Baghdad, Samarra, the Buyids and Seljuks, the Mongol sack of 1258, the
Jalayirids and Turkmen dynasties, the Ottomans and Safavids, the Mamluks of Baghdad, the three vilayets, the British
Mandate, the monarchy, the republic, the Ba'th, the wars since 1980, and today. Every people and faith of the land is
a full strand: Arabs (Sunni and Shi'i), Kurds, Turkmen, Assyrians and Chaldeans, Armenians, Yazidis, Mandaeans,
Shabak, Kaka'i, Jews, Marsh Arabs. Claude Fable 5.2 will build the museum from this material. The material must be
broad, cited, and reusable.

## Where you work

- Working folder: `/Volumes/LaCie/iraq-museum-raw` (an exFAT drive; macOS writes `._*` files: delete the ones in your
  own output folders when you finish, never anywhere else). Always `export MUSEUM_RAW=/Volumes/LaCie/iraq-museum-raw`
  and give every harvester its own manifest: `HARVEST_MANIFEST=<your-name>` (writes
  `manifests/harvest_manifest-<your-name>.jsonl`).
- The scripts in `scripts/` were copied from Turkey's ground work and take the country as an argument; country
  settings live in `scripts/countries/iraq*.json` (`iraq.json` holds the Wikidata ids, the box
  `[38.7, 29.0, 48.7, 37.4]`, and the museum search words). Many scripts hold a per-country dict (`"turkey": ...`):
  add an `"iraq"` entry, never change the Turkey or Morocco entries. Read a script before you run it.
- Turkey's folder `/Volumes/LaCie/turkey-museum-raw`, Morocco's `/Volumes/LaCie/morocco-museum-raw` and Egypt's
  `/Volumes/LaCie/egypt-museum-raw` are read-only for you: read their reports, lists and indexes (open SQLite with
  `?mode=ro`), never write to them. Turkey's reports in its `sources-raw/` are your best template.
- Do not commit, push or open pull requests: the lead session does that. Do not deploy anything.
- Stop only processes you started. Do not start OCR: two Apple Vision workers at most run on this Mac, and they are
  queued already. Memory is tight (swap nearly full): run at most three of your own Python jobs at once.
- Long downloads: start them with `nohup ... > logs/<name>.log 2>&1 &`, check that they work, and do not wait hours for
  them. Report their state and the exact resume command. Every script is resumable through its manifest.
- To wait for another process, wait on its pid (`while kill -0 <pid>; do sleep 60; done`), never with
  `pgrep -f <name>` in a command whose own text contains `<name>` (it matches itself and never ends).

## Etiquette and licences

- Read `robots.txt` before the first request to any host and obey it (paths and crawl delays). Never bypass a bot
  check, CAPTCHA, login or paywall. User agent: `islam.museum research (https://islam.museum)`, and nothing personal.
  GeoNames' dump host and Geofabrik's extracts are disallowed: skip them.
- Download for reuse only openly licensed material: public domain (US: published before 1931; elsewhere the author
  died more than 70 years ago), CC0, PDM, CC BY, CC BY-SA, US government works, official texts where the law leaves
  them unprotected (check Iraq's Copyright Law No. 3 of 1971 and record what it says, with its source). Copyrighted or
  unclear books may be kept only to read and cite (`read-only` licence in the manifest). Non-commercial or
  no-derivatives media are listed, not downloaded. Record the licence of every file.
- Nothing over 2 GB per item without the founder: list it in your report.

## Content rules (islam.museum, binding)

- **The hard block.** islam.museum's `AGENTS.md`
  (`/Users/ahmedabdelaal/islam-museum/.claude/worktrees/theory-islam-research-547472/AGENTS.md`, the paragraph
  "HARD BLOCK: no content about, from or sympathetic to terrorist organisations") lists the blocked organisations and
  their media. It covers harvesting: collect nothing by, from, about or sympathetic to them, and drop any item whose
  title, description or tags name one (copy the word-bounded pattern `BLOCKED` in `scripts/must_not_miss.py` or
  `scripts/openmuseum.py`, and keep "Marj Dabiq", "Ibn Hamas", "Tafsir al-Manar", "al-Shabab" meaning youth, the
  Qur'anic "hizb Allah" and the generic "Islamic state" as non-matches). Record only counts of what was dropped,
  never the names, in reports. Several blocked organisations were active in Iraq after 2003: for the modern period
  take only UN, academic, official and heritage sources, framed on the victims and the heritage (the Yazidi genocide,
  the damage to Mosul, Nimrud, Hatra and Nineveh, the reconstruction of Mosul), and only items whose titles do not
  name a blocked group. The blocked list includes several armed groups that were active in Iraq; screen
  for every name on it, in English and in Arabic. Turkey's harvesters also screened out one armed group listed by
  Turkey as a conservative screen, and so do these.
- **No pictures of prophets or Companions.** Egypt's rule (its decisions D72/D74/D142): an object that depicts a
  prophet (Muhammad, and also Abraham, Noah, Jonah, Daniel, Ezekiel, Jesus, Moses...) or a Companion (including 'Ali,
  Hasan and Husayn in Shi'i devotional art, posters and miniatures) keeps its record and text, with no image
  downloaded. Mark such records `image_withheld: "depicts-prophet-or-companion"`. Do not download AI-generated images.
- **Human remains** (the royal tombs of Ur, mass graves): keep the record, set `human_remains: true` where the record
  says so, and do not download photographs of the dead from the modern period at all.
- **Privacy:** no social-media datasets, no photographs of identifiable detainees or victims.
- Never type or correct Qur'an text; no honorifics typed in anything you write.

## What to hand back

A report at `sources-raw/iraq-<your-topic>-report.md` (what you gathered, with counts and licences; what you refused and
why; what needs the founder; jobs still running with their logs and resume commands; any trust criteria you invented),
and a short summary as your final message. Write in plain English; use they/them for people whose pronouns you do not
know.
