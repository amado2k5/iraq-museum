# The founder's decisions for iraq.islam.museum

Asked in one question card on 26 December 2026, when the founder said "start the ground work for iraq" after the
Turkey ground work was ready for Fable. These bind the architect (Claude Fable 5.2) unless the founder changes them.

| # | Question | Decision |
|---:|---|---|
| 1 | Place and time | **Today's Iraq, every era**: from the Neolithic of the Zagros, Sumer, Akkad, Babylon and Assyria, through the Persians, Hatra and the Lakhmids, the Abbasids, the Mongols, the Ottomans and Safavids, the Mandate, the monarchy and the republic, to today. Every governorate, city and village. Neighbouring lands appear only where the story passes through them; turkey.islam.museum and (later) syria.islam.museum tell their own countries. |
| 2 | Contested history (the Ba'th years, Halabja and the Anfal, the wars since 1980, 2003 and after, 2014–2017) | **Labelled perspectives**: Sunni, Shi'i, Kurdish, Christian, Yazidi and academic views, each labelled and cited, no verdict in the museum's voice. For 2014–2017 the hard block of islam.museum holds: the group is never named; the Yazidi genocide and the damage to Mosul, Nimrud, Hatra and Nineveh are told from UN and academic sources as the acts of "an armed group". |
| 3 | Language of the first version | **English only**, as for Egypt, Morocco and Turkey; more languages later. Arabic, Kurdish, Syriac, Turkmen and other sources are still gathered and cited. An exception to the seven-language rule of islam.museum's AGENTS.md, to be recorded in the repository when the build starts. |
| 4 | Graph database and repository | **A new AuraDB Free account** under iraq@islam.museum, isolated from the other museums', which the founder signs up for before the build (founder, 26 December 2026: set up the accounts and secrets before Fable runs). **A public repository** `amado2k5/iraq-museum`, created on 26 December 2026. |
| 5 | Recording | **No recording**, as for Morocco and Turkey. |

## Carried over from Morocco and Turkey (same answers unless the founder says otherwise)

- The Iraq banner goes right after Turkey's banner on islam.museum, and iraq.islam.museum is created the same way as
  the others, through the deploy workflow on GitHub.
- A separate R2 folder `iraq/` in the same buckets (`islam-museum-search`, `islam-museum-uat`).
- The founder starts every deploy; no agent deploys.
- No PDF, book, scan or other original file goes into the repository; originals stay on the LaCie.

## Still open (26 December 2026)

1. **The AuraDB Free instance** for iraq@islam.museum (name it `iraq-islam-museum`), created by the founder.
2. **The nine secrets of `amado2k5/iraq-museum`**, set by the founder from the terminal as for Morocco:
   `CLOUDFLARE_ACCOUNT_ID`, `CLOUDFLARE_API_TOKEN`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `IRAQ_INDEXNOW_KEY`,
   `NEO4J_URI`, `NEO4J_USERNAME`, `NEO4J_PASSWORD`, `NEO4J_DATABASE`.
3. **Iraqi laws issued after 2004.** Law No. 3 of 1971 (article 6) leaves official texts outside protection; CPA Order
   83 of 2004 reworded the article. The ground work classes official texts `official` with that caveat. The founder
   may confirm that laws after 2004 may be reused too; until then the builder decides, records why, and keeps it
   reversible.
4. **OpenStreetMap points (ODbL).** 1,488 of the 2,687 joined village points come from OpenStreetMap, whose ODbL asks
   for share-alike. Publish the place layer under ODbL with credit, or use only the 1,199 OCHA points. The builder
   decides if the founder does not.
5. **Optional accounts** (only if the founder wants them): Hugging Face (two datasets), EAMENA and CAMEL (heritage
   site databases). Nothing was fetched from behind a login.
6. **UNESCO.** Its terms forbid bulk download of the World Heritage files: the files are listed, not downloaded. A
   request to UNESCO is the founder's choice.
7. **Europeana API key** (optional): about 14,000 openly licensed Iraq records sit behind Europeana's API, which
   refuses requests without a free key. If the founder makes one, it goes in as a secret the builder names.
8. **Partnerships and contacts** (all the founder's): the survey lists ten candidates, and Iraq's open-data portal
   returns error 500 on every download (worth telling its team).
9. **Museum images behind robots or terms** (optional requests): the Rijksmuseum, the ANS, the British Museum and the
   Louvre name ClaudeBot in their `robots.txt`; the Smithsonian's image host disallows all agents; Penn, Minneapolis,
   the Art Institute and the Walters do not serve images to scripts; Harvard and Brooklyn need API keys; the Library
   of Congress and Yale LUX sit behind bot checks. Their records are kept where open, and their images are cited by
   link unless the founder asks a museum for permission.
