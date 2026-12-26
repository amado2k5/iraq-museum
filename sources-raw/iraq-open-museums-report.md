# Open museum collections and Wikimedia Commons: Iraq harvest report (26 December 2026)

Objects, coins and pictures for iraq.islam.museum, harvested by place from open museum collections, with the method
of the Turkey harvest (`/Volumes/LaCie/turkey-museum-raw/sources-raw/turkey-open-museums-report.md`). Scope: today's
Iraq in every era (founder's decision). Figures are a snapshot taken 26 December 2026, 09:27 UTC. The Met, the
American Numismatic Society and the Gertrude Bell Archive were still running at that time. Wikimedia Commons is
queued behind Turkey's Commons run. See "Running, queued and how to resume".

Nothing was committed, pushed or deployed. Everything is in `/Volumes/LaCie/iraq-museum-raw`.

## How it was done

- **Scripts** (in `scripts/`; each was run with `MUSEUM_RAW=/Volumes/LaCie/iraq-museum-raw` and its own
  `HARVEST_MANIFEST=<name>`; logs are in `logs/<name>.log`):
  - Turkey's scripts, given Iraq settings: `met.py`, `cleveland.py`, `museums.py` (aic, walters, penn),
    `smithsonian.py`, `wellcome.py`, `rijksmuseum.py`, `princeton.py`, `mia.py`, `nga.py`, `ikmk.py`, `ans.py`,
    `commons.py`, `recheck_matches.py`, `check_images.py`.
  - New: `gertrude_bell.py`.
  - Original copies of every script I changed are kept outside the drive, in the session scratchpad.
- **Turkey's and Morocco's behaviour is unchanged.**
  - Every new key in the country test is optional. When a key is absent, Turkey's old default applies.
  - Morocco keeps its own branch (`morocco_terms`), which I did not touch.
  - Check: the old and new `openmuseum.py` were run on 2,000 Turkey Met and Cleveland records, and again on 1,500
    Turkey Met records with the final code. The results were **identical** on every record.
  - The Turkey, Morocco and Egypt folders were only read.
- **Iraq settings, four files in `scripts/countries/`:**
  - `iraq.json`: `museum_filters`, extended with Iraqi, Kufa, Wasit, Najaf, Karbala, Kirkuk, Erbil, Kurdistan,
    Kurdish, Yazidi, Mandaean, Ctesiphon, Seleucia, Kassite, Khorsabad, Lagash, Girsu, Nuzi, Assur, Babylon, Sumer,
    Jalayirid and Chaldean. That gives 48 Met searches, 28 Cleveland searches and 22 Wellcome queries. The existing
    entries were not changed.
  - `iraq-museums.json` (new): per-source settings, namely:
    - the Met's Ancient West Asian department (3) added to the search union;
    - 20 places for the Art Institute;
    - the Smithsonian units;
    - 52 Rijksmuseum words, 23 Mia searches and 30 Princeton searches;
    - the NGA word sieve;
    - the Berlin mints through Nomisma (Babylon, Seleucia on the Tigris);
    - ANS queries, each with a cap;
    - images off where robots.txt names our crawler.
  - `iraq-match.json` (new): **the Iraq test**.
  - `iraq-commons.json` (new): 224 Commons category sets.
- **The Iraq test** (`openmuseum.country_match`). It reads place fields first and keeps a record in one tier:
  - `place`: an Iraqi place in the record's own place fields. This covers country, governorates, cities, about 150
    ancient sites (Ur, Uruk, Nippur, Nimrud, Nineveh, Khorsabad, Assur, Kish, Babylon, Samarra, Ctesiphon, Hatra,
    Balawat...), Assyria, Babylonia, Sumer, Akkad and Chaldea.
    - Short names that are also ordinary words count only when they fill the whole field: Ur, Kish, Umma, Assur,
      Isin, Adab, Tello, Fara, Hit, Ana, Kut, Amara.
    - "Ur" is matched with its capital letter only, so German "Ur-" words do not count.
    - "Mesopotamia", "Tigris" and "Euphrates" count as Iraq unless the record also names another country (Mari in
      Syria, the Tigris in Turkey).
    - Kurdistan, the Jazira, Upper Mesopotamia and the Zagros are regions only. They never outweigh another country.
  - `culture`: Sumerian, Akkadian, Babylonian, Assyrian, Kassite, Neo-Sumerian, Iraqi, Mandaean, Marsh Arab and similar.
    - Abbasid, Parthian, Sasanian, Achaemenid, Seleucid, Buyid, Ilkhanid, Hamdanid, Zangid, Uqaylid, Kurdish,
      Syriac, Aramaic, Hurrian, Ubaid and Halaf count only with an Iraqi place, or with no place at all for Abbasid
      and Ubaid.
    - Made elsewhere, those are withdrawn: an Abbasid bowl from Nishapur, Sasanian seals from Qasr-i Abu Nasr in Iran.
    - The core Mesopotamian cultures made outside Iraq are kept, flagged `made_outside_iraq`. Examples: Old Assyrian
      tablets and seals of the merchant colonies at Kültepe and Acemhöyük, and Assyrian ivories found in Syria. The
      builder decides on those (514 Met records carry the flag).
  - `depicts`: an Iraqi place or ruler in the title ("Six Men in a Round Boat, Baghdad", Ur-Nammu, Nebuchadnezzar,
    Harun al-Rashid).
  - `title-culture`: withdrawn when the culture is a style or a revival. Examples: Cypriot figurines "of an
    'Assyrian' type", the Assyrian Court of the Crystal Palace, Assyrian Revival jewellery.
  - `text`: a description only. This tier is kept for the Rijksmuseum only, as for Morocco and Turkey.
- **False friends removed before matching** (Step 2 of the task):
  - Babylon, New York, and Long Island;
  - the Babylon fortress in Cairo;
  - Babylon as the whore, the fall or the captivity of the Church;
  - the Tower of Babel and the "Rivers of Babylon";
  - Babylon in a US address;
  - Bagdad in the US, and the Thief of Bagdad;
  - Nineveh in US states;
  - Kish Island (Iran), and the person Daniel Kish;
  - 'Iraq-i 'Ajam (Persian Iraq);
  - Irakli and Herakl- names;
  - Seleucia Pieria (Turkey);
  - the Cave of Hira;
  - Sümerbank;
  - Warka in Poland and the Warka beer;
  - the Iraqw people of Tanzania (Smithsonian found 32 of them);
  - "umma" as a word;
  - assurance and isinglass.
  - "Persian" carpets are not Iraqi unless a place says so: an Iranian Kurdish rug is withdrawn.
  - "Ottoman" alone never makes a record Iraqi. Ottoman Iraq comes in through its places (Baghdad, Mosul, Basra
    vilayets).
- **Withdrawals:** every false match has one line in the source's `withdrawn-not-iraq.jsonl` (id, title, reason,
  terms). The reasons are:
  - `no-iraq-tie`;
  - `made-elsewhere: <place>`;
  - `culture-without-iraq-place`;
  - `culture-word-as-style-or-revival: <culture>`;
  - `text-only`.

  Files that a first pass saved and the re-check withdrew are deleted. Each gets a `"withdrawn": true` manifest line
  (`manifests/harvest_manifest-recheck.jsonl`).
- **Screens** (`openmuseum.screen`, `openmuseum.blocked`, `openmuseum.withhold_extra`, and `commons.iraq_screen`):
  - **Hard block.** Anything whose title, description, tags or categories name a blocked organisation is dropped
    before anything is saved, and only counts are recorded.
    - The block list was extended with the AGENTS.md "must not miss" names and the groups that matter for Iraq.
    - For conservative screening it also lists two militias and a Ba'athist armed group active in Iraq after 2003.
    - The PKK is screened as for Turkey.
    - The non-matches are kept, as the rule requires: Marj Dabiq, Ibn Hamas, Tafsir al-Manar, "Islamic State of
      Afghanistan", the generic "Islamic state", and Hitti's *Origins of the Islamic State*.
    - **Dropped so far: 7 records (Smithsonian Libraries catalogue records). Every other source: 0.** The Met's
      final count is in its last log line. No titles are written anywhere.
  - **Prophets and Companions** (Egypt D72/D74/D142):
    - A record whose title depicts a prophet or a Companion keeps its record and text, but no image is downloaded.
      The record is marked `image_withheld: "depicts-prophet-or-companion"`. That covers, for example, Jonah at
      Nineveh, Daniel, Noah's ark, Moses, Christ, the Mi'raj and Buraq, and 'Ali, Hasan and Husayn in Shi'i
      devotional art.
    - A description counts only with an explicit phrase ("the prophet Jonah"), only for a figurative object, and
      never for a Qur'an page or calligraphy.
    - A photograph of a shrine, tomb, mosque or street named after a prophet or imam is not a depiction. Examples:
      the shrine of Imam Husayn at Karbala, Kadhimiya, Nebi Yunus at Nineveh, the tomb of Ezekiel at al-Kifl.
    - Abu'l-Fadl al-'Abbas and Zaynab are withheld too in devotional art. This is a conservative choice; they are
      not Companions in the strict sense.
    - Withheld so far: Rijksmuseum 20 (mostly Jonah, Moses and Daniel prints and damask napkins; metadata only
      anyway), Cleveland 2 (a Jonah drawing and an icon panel of Christ). No Met, Princeton, Mia, Wellcome, NGA or
      Bell record has been withheld.
    - The first pass also withheld five Cleveland Qur'an folios because their descriptions mention the Prophet. The
      rule was narrowed, and the queued follow-up pass re-records them and fetches their images.
  - **Human remains** (`human_remains: true`; the record is kept):
    - Cleveland: the first pass flagged 7 records. Six of them (five Nimrud ivory plaques and a Mosul ewer) were
      flagged only because "executed in the Phoenician style" matched "executed". That was fixed, and the queued
      follow-up re-records them unflagged.
    - The seventh, a tomb cover, stays flagged because its text says it covered a body. This is over-flagging, not
      under-flagging.
    - Penn: 37 rows in the CSV's `human_remains` column, re-made by the queued pass.
    - Smithsonian: flags in each record's `_match`, re-made by the queued pass.
  - **Modern photographs of the dead** are not downloaded at all. A Commons file is skipped entirely when it names
    corpses, killings, massacres, executions, gas victims, Halabja or Anfal victims, torture or prisoner abuse.
    Photographs of identifiable detainees are skipped for privacy. AI-generated images are skipped by category.
- **Licences:** only open media were saved (CC0, PD and the Public Domain Mark, CC BY, CC BY-SA). Everything else is
  metadata only, and every manifest line carries its licence.
- **Politeness:**
  - robots.txt was read before the first request to every host, and its paths and crawl delays were obeyed. Hosts
    get one request per second, or their Crawl-delay: Wellcome images 30 s, the NGA API 10 s, CONTENTdm 1 s, ANS 1 s.
  - The user agent is "islam.museum research (https://islam.museum)". Wikimedia gets the agent the founder approved
    for Wikimedia only.
  - No bot check, CAPTCHA, login or key wall was bypassed: Library of Congress and Yale LUX are listed, not harvested.
  - At most three of my own Python jobs ran at once.

## Totals (snapshot 26 Dec 2026, 09:27 UTC)

| Source | Query | Records kept | Images saved (licence) | Withdrawn as not Iraq | Status |
|---|---|---|---|---|---|
| The Met | 48 searches + Ancient West Asian dept (7,597 ids) | 2,550 | 2,549 (CC0, 2.66 GB) | 4,097 | running, 6,740 of 7,597 ids done |
| Cleveland Museum of Art | 28 searches, CC0 (362 records) | 227 | 217 (CC0, web size) | 135 | done; follow-up pass queued |
| Art Institute of Chicago | place_of_origin in 20 Iraqi places | 7 | 0 (IIIF refuses scripts) | 0 | done, metadata only |
| The Walters | culture words over the CC0 CSV (22,193 → 308) | 274 | 0 (images refused) | 34 | done, metadata only |
| Penn Museum | Iraq rows of the CC BY 4.0 CSV | 42,242 rows | 0 (images not open) | 586 | done, metadata only |
| Smithsonian Open Access | 11 units, word sieve then the test | 5,563 | 0 (robots: ids.si.edu disallows all) | 861 (32 on re-check) | done, metadata only |
| Wellcome Collection | 22 queries, open licences (79 open images) | 24 | 24 (PDM 22, CC BY 2) | 55 | done |
| Rijksmuseum | 52 words (502 candidates) | 327 | 0 (robots names ClaudeBot) | 175 | done, metadata only |
| Princeton University Art Museum | 30 searches (787 candidates) | 124 | 120 (public domain) | 663 | done |
| Minneapolis Institute of Art | 23 searches (107 candidates) | 59 | 0 (image hosts unreachable) | 48 | done, metadata only |
| National Gallery of Art | word sieve over the open data (145 → 22) | 22 objects | 11 (CC0) | 123 | done |
| Berlin Münzkabinett (ikmk) | coins of Iraqi mints through Nomisma | 206 coins | 412 (PDM; texts CC BY-SA) | – | done |
| American Numismatic Society | 10 capped queries (2,134 candidates) | 730 so far | 0 (robots names ClaudeBot) | – | running, metadata only |
| Gertrude Bell Archive (Newcastle) | 33 Iraq words over CONTENTdm (364 pages) | 69 so far | 68 (CC BY-SA 4.0) | 0 so far | running |
| Wikimedia Commons | 224 category sets, caps summing to 26,115 | – | – | – | queued behind Turkey's Commons run |

In all, so far: about 52,400 records and 3,401 images (about 3.0 GB), all openly licensed. About 6,800 false matches
were withdrawn, with a reason each (Met 4,097, Smithsonian 861, Princeton 663, Penn 586, Rijksmuseum 175, Cleveland
135, NGA 123, Wellcome 55, Mia 48, Walters 34).

## Per source

1. **The Met** (collectionapi.metmuseum.org, CC0).
   - The 48 searches plus the Ancient West Asian department (6,332 objects) give 7,597 ids
     (`met-open-access/search-objectIDs.json`). Public-domain objects only.
   - Tiers so far: place 1,740, culture 211, depicts 3. Kept records are mostly Ancient West Asian art (Nimrud
     ivories and reliefs, Ur, Nippur, Uruk and Tell Asmar finds), Islamic art from Iraq (Samarra lustre, Abbasid and
     Mosul metalwork), arms and armour, and photographs.
   - Withdrawn: 4,097 so far.
     - no-iraq-tie 2,875: the search hits for "Babylon", "Assur" and "Kish" that are American or European works.
     - made-elsewhere 1,207: mostly Sasanian seals from Qasr-i Abu Nasr in Iran, 464 of them.
     - culture-without-iraq-place 9, culture-word-as-style-or-revival 5, text-only 1.
   - Running. A follow-up re-check of the saved Met records is queued.
2. **Cleveland** (CC0).
   - 362 CC0 records, of which 227 were kept and 217 web images saved.
   - Withdrawn 135: culture-without-iraq-place 70 (Sasanian and Parthian pieces with no place), no-iraq-tie 46,
     text-only 18, style 1.
   - The summary counter `egypt_culture` is a leftover of the Egypt script and means nothing here.
3. **Art Institute of Chicago.** 7 public-domain records. Only 9 AIC records name an Iraqi place at all. No images:
   the IIIF server answers scripts with HTTP 403, as it did for Morocco and Turkey.
4. **The Walters** (CC0 CSV).
   - 274 records kept. Withdrawn 34, mostly Sasanian or Parthian pieces without a place.
   - No images: the image host answers HTTP 403.
5. **Penn Museum** (CC BY 4.0 CSV, metadata only).
   - `museums/penn/penn-museum-iraq.csv`: 42,242 rows. This is the largest Iraq set: the Ur and Nippur expeditions,
     the Babylonian Section's tablets, Tell Billa, Tepe Gawra, Nuzi and Khafajah.
   - Withdrawn 586: made-elsewhere 521 (Iran: Rayy, Hasanlu), culture-without-iraq-place 57, no-iraq-tie 8.
   - Old Assyrian tablets from Kültepe are kept, flagged made outside Iraq (124 rows).
   - Images: not open (see Turkey's report); the founder could ask the museum.
6. **Smithsonian Open Access** (CC0, metadata only).
   - Kept: nmnhanthro 4,123 (cylinder seals and casts, cuneiform cones, Rowanduz zoology), sil 1,147 (library
     catalogue records), nmah 274 (coins and stamps), chndm 12, fsg 4, saam 3.
   - Units with no records: naa 0, sia 0 (5,480 unreadable lines), eepa 0, fsa 0. The Freer|Sackler Archives,
     including the Herzfeld papers, have no CC0 metadata: their rights say "permission required", so cite only.
   - nmaa has no index (HTTP 404).
   - **No images:** robots.txt for `ids.si.edu`, the Smithsonian image server, says `Disallow: /` for every agent.
     Turkey's 350 Smithsonian images came from that host (see "Needs the founder").
7. **Wellcome Collection.** 79 open images were found; 24 were kept (PDM 22, CC BY 2) and 55 withdrawn. Mostly
   engravings and photographs of Baghdad, Basra and the Mesopotamian campaign. Crawl-delay 30 s on the image host.
8. **Rijksmuseum** (metadata only).
   - 502 candidates, of which 327 were kept and 175 withdrawn. Kept records include prints of Baghdad, Nineveh and
     Babylon, Jonah prints (image withheld anyway), and coins.
   - No images: `iiif.micr.io`'s robots.txt names ClaudeBot and anthropic-ai and sets `ai-train=no`.
   - The re-check first withdrew two Jonah prints. That was a bug: it ran the screen without the Iraq setting. It was
     fixed and the two records restored.
9. **Princeton.** 787 candidates, of which 124 were kept, with 120 public-domain images. Withdrawn 663. The summary
   key `no-morocco-tie` is a leftover label: read it as no-iraq-tie.
10. **Minneapolis (Mia).** 107 candidates, of which 59 were kept and 48 withdrawn. No images: `iiif.dx.artsmia.org`
    and `api.artsmia.org` were unreachable, as for Turkey.
11. **National Gallery of Art.** 145 objects passed the word sieve and 22 passed the test. Of 23 images listed, 11
    open-access images were saved (CC0); the other 12 are not open access. Crawl-delay 10 s.
12. **Berlin Münzkabinett.**
    - Title searches through Nomisma found 0 Iraqi mints, so the coins were taken by mint instead: Babylon 195 and
      Seleucia on the Tigris 11. That gives 206 coins and 412 images (obverse and reverse, Public Domain Mark;
      catalogue texts CC BY-SA 4.0).
    - Ecbatana, Susa and Carrhae are not Iraq and were left out.
    - Islamic mints (Madinat al-Salam, Wasit, Basra, Mosul) are not in Nomisma. ikmk's own search is a lead for a
      later pass.
13. **American Numismatic Society** (metadata only).
    - The queries, each with a cap: region Iraq 1,200 (3,863 available, 536 photographed), Mesopotamia 300,
      Babylonia 300, al-Mawsil 200, Sinjar 60, Irbil 60, Characene 10, Hatra 10, Samarra 5, al-Hilla 5. That gives
      2,134 candidates. Madinat al-Salam (1,590) is a lead for later.
    - `numismatics.org`'s robots.txt names ClaudeBot, so no images.
    - Running.
14. **Gertrude Bell Archive** (Newcastle University Library, CONTENTdm collection `p21051coll46`; new script
    `gertrude_bell.py`).
    - The archive's search pages are disallowed, but its web services and IIIF are allowed, with Crawl-delay 1. The
      script searches 33 Iraq words and finds 364 pages in 33 albums and letter sets.
    - Each page is tested with the Iraq test on its own place, title and description. A page of an album whose title
      names Iraq only ("Album of photographs taken by Gertrude Bell while travelling in Iraq", 1916–1917) is kept in
      the tier `album`.
    - Pages of albums that also name other countries, with no Iraqi place of their own, are marked `mixed-album`.
    - A page is saved only if its "License for reuse" is open. So far every page is CC BY-SA 4.0, rights holder
      Newcastle University. Images are 1,600 px wide.
    - Files: `images/gertrude-bell/<album>/<page>.jpg` and `.json`.
    - Running.
15. **Wikimedia Commons** (`scripts/countries/iraq-commons.json`, 224 sets, caps summing to 26,115; all categories
    checked through the API on 26 December).
    - History by decade from the 1880s to the 2000s; the Mesopotamian campaign; the Siege of Kut; the Mandate and the
      Kingdom; Faisal I, Ghazi and Faisal II.
    - Collections and archives: Gertrude Bell's photographs, the Matson Collection's "Photographs of Iraq", Ernst
      Herzfeld, the Iraq Petroleum Company.
    - The Anfal campaign and Halabja, as heritage and history, with the modern-dead screen.
    - All 19 governorates and about 45 cities; monuments and shrines; the National Museum of Iraq and the
      Sulaymaniyah Museum.
    - Ancient sites and art: Assur, the Royal Cemetery at Ur, Assyrian reliefs, Sumerian art, the shedu.
    - Abbasid art, the Maqamat, coins, stamps, banknotes and maps.
    - Peoples: Mandaeans, Marsh Arabs, Assyrians, Turkmen, Baghdadi Jews, Yazidis, Shabak.
    - Screens in `commons.py`:
      - the hard block (counts only);
      - AI-generated images;
      - modern photographs of the dead or of violence, which are skipped;
      - detainee privacy;
      - human remains, which are flagged;
      - Shi'i devotional art and holy names in art categories, which are metadata only.
    - Queued (below).

## Sources checked and not harvested (a decision for each)

| Source | Decision | Why |
|---|---|---|
| Yale LUX / Yale Babylonian Collection | refused, listed | LUX answers with an AWS WAF challenge (HTTP 202, `x-amzn-waf-action: challenge`). Not bypassed. |
| Getty (SPARQL) | probed, not harvested; small lead | Name searches gave only noise (Cypriot "Assyrian style", biblical Babylon); a production-place query gave 0. |
| LACMA | list only | No open API found; robots allows the collections site. |
| Harvard Art Museums | needs the founder | The API needs a key, and `api.harvardartmuseums.org` robots.txt disallows all. |
| Brooklyn Museum | needs the founder | The API needs a key; robots.txt answered 429. |
| British Museum | cite only | robots.txt names ClaudeBot, Crawl-delay 20, `ai-train=no`. |
| Louvre | cite only | robots.txt names ClaudeBot and anthropic-ai. |
| ISAC (Chicago) | lead, not harvested | robots allows `isac.uchicago.edu`, but its database pages carry a CC BY-NC-ND notice: metadata could be cited; images are not open. |
| Freer\|Sackler Herzfeld archive (Samarra) | cite only, plus Commons | The FSA records are not CC0 ("permission required"). The open Herzfeld images come through the Commons set "Ernst Herzfeld". |
| Library of Congress, Matson Collection | refused, listed | `www.loc.gov` JSON answered with a Cloudflare challenge (403, `cf-mitigated: challenge`). Not bypassed. The open copies come through the Commons set "Photographs of Iraq in the Matson Collection" (cap 300). |
| CDLI (cuneiform catalogue) | lead | Its catalogue dump on GitHub (`cdli-gh/data`) declares no licence. Ask before use. |
| Gertrude Bell Archive | **harvested** (above) | CC BY-SA 4.0 per page, IIIF allowed. |

## Running, queued and how to resume

All commands are run from `/Volumes/LaCie/iraq-museum-raw` with `export MUSEUM_RAW=/Volumes/LaCie/iraq-museum-raw`.
Every script resumes and skips what its manifest already has.

| Job | PID | Log | Resume command |
|---|---|---|---|
| The Met (chain A, `logs/run-open-museums-A.sh`) | 66322 (chain 66315) | `logs/met.log` | `HARVEST_MANIFEST=met nohup python3 -u scripts/met.py --country iraq --threads 4 >> logs/met.log 2>&1 &` |
| ANS (end of chain C, `logs/run-open-museums-C.sh`) | 85705 (chain 66316) | `logs/ans.log` | `HARVEST_MANIFEST=ans OPEN_MAX_IMAGES=0 nohup python3 -u scripts/ans.py iraq >> logs/ans.log 2>&1 &` |
| Gertrude Bell (chain E, `logs/run-open-museums-E.sh`) | 85144 (chain 84982) | `logs/gertrude-bell.log` | `HARVEST_MANIFEST=gertrude-bell nohup python3 -u scripts/gertrude_bell.py iraq >> logs/gertrude-bell.log 2>&1 &` |
| **Queued:** follow-up passes, `scripts/run/iraq-open-museums-after-met.sh` | 88868 | `logs/open-museums-after-met.log`, `logs/cleveland-2.log`, `logs/penn-3.log`, `logs/check-images.log` | `nohup scripts/run/iraq-open-museums-after-met.sh > /dev/null 2>&1 &` |
| **Queued:** Wikimedia Commons, `scripts/run/iraq-open-museums-commons.sh` | 88869 | `logs/commons.log` | `HARVEST_MANIFEST=commons nohup python3 -u scripts/commons.py iraq >> logs/commons.log 2>&1 &` |

- The follow-up script waits for the Met chain (pid 66315) to end. It then runs, one at a time:
  1. `recheck_matches.py iraq met`;
  2. Cleveland again, to re-record the sharpened flags and fetch the five Qur'an folio images;
  3. Penn again;
  4. the Smithsonian flag re-check;
  5. `check_images.py met cleveland wellcome nga princeton ikmk`.
- The Commons waiter waits for Turkey's Commons run (pid 94338, not mine: it only waits on it) and then for the
  follow-up script (pid 88868), so no more than three of my Python jobs run at once.
- Image check so far: Cleveland 217 of 217 and Wellcome 24 of 24 are real images. The other sources are in the
  queued pass.
- Still to do after the jobs end:
  - `check_images.py gertrude-bell commons`;
  - deleting the `._*` files in my own output folders only: `met-open-access`, `cleveland-open-access`,
    `museums/{aic,walters,penn,smithsonian,wellcome,rijksmuseum,princeton,mia,nga,ans}`, `images/nga`,
    `images/berlin-muenzkabinett`, `images/gertrude-bell`, `images/commons`, `datasets/nga`.
- `recheck_matches.py` must not run on a source while that source's harvester is running.

## Needs the founder

1. **Smithsonian images.**
   - `ids.si.edu`'s robots.txt says `User-agent: * Disallow: /`, so Iraq took no Smithsonian images.
   - **Turkey's 350 Smithsonian images came from that host.** Decide whether to keep them, or ask the Smithsonian
     (its Open Access API, with a key, is the intended route).
2. **Robots that name our crawler:**
   - The Rijksmuseum image server (`iiif.micr.io`, `ai-train=no`) and the American Numismatic Society name ClaudeBot.
   - `collections.si.edu`, the British Museum and the Louvre do too.
   - All are metadata only or cite only. Images would need the museums' permission.
3. **Wikimedia Commons robots.txt** disallows `/w/` for every agent. The Commons runs (Morocco's, Turkey's and this
   one) use the Action API (`/w/api.php`) with the Wikimedia agent the founder approved on 23 December. Please
   confirm that this approval covers the API path.
4. **Keys:** Harvard Art Museums (its API host's robots.txt also disallows all) and Brooklyn Museum.
5. **Terms to ask about:**
   - Penn Museum images (the CSV covers data only);
   - Mia's image hosts (unreachable);
   - AIC and Walters image hosts (HTTP 403 to scripts);
   - ISAC (CC BY-NC-ND notice);
   - CDLI (no licence on its dump).
6. **Bot checks not bypassed:** Library of Congress (Cloudflare) and Yale LUX (AWS WAF). The founder or a person
   could ask for bulk access.

## Trust criteria invented here (for audit)

- The tiers and the needs-place list above. Mesopotamia, Tigris and Euphrates count as soft places, and Kurdistan and
  the Jazira as regions only.
- Core Mesopotamian cultures made abroad are kept and flagged, not withdrawn: the Old Assyrian colonies are part of
  Assur's history.
- On depictions, over-withholding is the safe side. There are exceptions for places, buildings and streets, and a
  description counts only for a figurative object, never a Qur'an page. Al-'Abbas and Zaynab are withheld
  conservatively.
- Post-2003 militias and a Ba'athist armed group are screened conservatively alongside the designated organisations.
- Commons files about modern death, violence or detainees are skipped entirely, not just withheld.
- A Bell album page with no place of its own is kept only when the album title names Iraq alone. Pages of
  multi-country albums are marked `mixed-album`.
