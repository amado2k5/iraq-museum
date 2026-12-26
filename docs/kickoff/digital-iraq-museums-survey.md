# Digital museums, archives and heritage projects of Iraq: a survey for iraq.islam.museum

Checked 26 December 2026. Written for the architect, Claude Fable 5.2. It follows the shape of Turkey's survey (`/Volumes/LaCie/turkey-museum-raw/docs/kickoff/digital-turkey-museums-survey.md`). Scope follows `docs/kickoff/founder-decisions.md`: today's Iraq, every era, every people and faith.

**Method.** For each project I read `robots.txt` first, then the home page and one or more inner pages. I called public APIs where there are any: Europeana, the Iraqi Jewish Archive's Omeka S, eBL's statistics, the iDAI.gazetteer, Wikipedia and the Smithsonian Open Access API. Where a site refused automated reading, I ran web searches instead. Nothing was downloaded beyond single HTML pages, JSON answers and counts. I did not log in, register, fill in a form or pass any bot check. The user agent was `islam.museum research (https://islam.museum)`.

**Status labels:**
- *live*: I read it today.
- *bot-refused*: the site answered 403, or showed a challenge page ("Just a moment", or an AWS WAF `x-amzn-waf-action: challenge`). It is probably up, but the details come from search results until someone checks it in a browser.
- *did not answer*: a refused connection, a timeout, a TLS failure or a server error today.
- *second-hand*: I took the fact from a search result, a press report or another site, not from the source itself.
- *unverified*: a claim I could not confirm.
- *general knowledge*: a fact I did not read today. Check it before citing.

**Quotations** are kept short and limited to licence and copyright notices. Arabic, French and Kurdish notices are quoted in the original with a translation.

**Hard-block screening.** Five of the pages I read name a blocked organisation in their body text: a UN press release, the HMML Iraq page, the Kurdistan Memory Programme home page, the Iraq Heritage charity's news list, and an English Wikipedia article title. Several search-result titles did as well. None of these publishers is by or sympathetic to a blocked organisation. This document names none of them. It links no page whose title or address names one. Where a page's body names one, the note says so, so that harvesters screen what they take from it.

## Key findings

1. **No one tells Iraq's whole story online, and the official sites are thin.**
   - The State Board of Antiquities and Heritage (SBAH) has a small bilingual site: museums, structure, publications, one web project. It has no object catalogue, no site register and no copyright notice ([sbah.gov.iq](https://sbah.gov.iq/)).
   - SBAH says the Iraq Museum holds "over 2,000,000 artifacts" in 28 galleries, and that "around 15,000 items are still missing" since April 2003 ([museums page](https://sbah.gov.iq/museums/)). None of them can be searched online.
   - The best-known "Iraq Museum" site, theiraqmuseum.com, does not name its operator, and its privacy policy speaks of advertising affiliates. Do not treat it as official.
   - The Italian CNR's Virtual Museum of Iraq is built in Flash, which modern browsers no longer run.
   - English Wikipedia has no "Timeline of Iraqi history" at all (API, today).
2. **The Iraqi Jewish Archive is the one large, searchable, Iraq-made collection with an open API.**
   - It holds 3,846 catalogue entries, among them more than 2,700 books and "tens of thousands" of documents, rescued from a flooded Baghdad basement in 2003.
   - Its Omeka S API answered today with 3,604 public items, each with PDFs.
   - The old address ija.archives.gov now redirects to [ijarchive.org](https://ijarchive.org/s/iraqi-jewish-archive/page/home).
   - No rights statement appears on the pages I read. Its `robots.txt` signals `ai-train=no, use=reference` and blocks ClaudeBot.
3. **The cuneiform record is the most open and the largest:**
   - **eBL** (LMU Munich): 330,565 fragments, 40,351 of them transliterated, 661,795 lines (API, today).
   - **CDLI**: text reusable "according to common and fair academic practice".
   - **Oracc**: CC BY-SA 3.0 documentation and JSON open data, per project.
   - **ETCSL**: the XML is reported as CC BY-NC-SA 3.0 (second-hand).

   These are the strongest open sources for Sumer, Babylon and Assyria. They say almost nothing about Iraq after the 7th century.
4. **Islamic Iraq is the least served online.**
   - **Samarra:** Herzfeld's Samarra excavations of 1911–1913 are in Washington (the Ernst Herzfeld Papers, FSA.A.06) and Berlin, with no Iraqi portal.
   - **Manuscripts:** the great manuscript libraries are in Arabic and mostly offline. That covers the Iraqi National Library and Archives (four OPAC search forms), the shrine libraries and the endowment libraries. One exception, reported second-hand, is the al-Abbas shrine's manuscript centre, which reports about a million page images and 106,879 titles uploaded from 198 libraries.
   - **Christian manuscripts:** HMML's Iraqi holdings are almost all Christian.
   - **No museum:** no digital museum tells Abbasid Baghdad, Kufa, Basra, Wasit, Samarra, Najaf, Karbala or Ottoman Baghdad as a connected story with objects, places and people.
5. **Heritage work since 2015 is large but scattered among foreign partners:**
   - UNESCO's Revive the Spirit of Mosul (2018–2025);
   - ALIPH (reported nearly 50 Iraqi projects and $33 million, second-hand);
   - the British Museum's Iraq Scheme (Girsu/Tello, Darband-i Rania);
   - Penn's Iraq Heritage Stabilization Program ("more than ten projects" since 2018);
   - the Mosul Cultural Museum consortium (SBAH, the Louvre, WMF, ALIPH, the Smithsonian);
   - the Nahrein Network (30 projects, closed August 2025).

   Each publishes on its own site. None joins its sites, objects and people into one record.
6. **Communities keep their own memory:**
   - **Christians and Yazidis:** Mesopotamia Heritage (Lyon) maps 106 Christian, Yazidi, Mandaean, Jewish and ancient sites.
   - **Jewish heritage:** Diarna maps Jewish sites, and the Iraqi Jewish Archive holds the community's papers.
   - **Kurdish history:** the Kurdistan Memory Programme holds more than 1,000 testimonies on the Anfal and Halabja. The Zheen Archive Center and the Kurdish Heritage Institute (Sulaymaniyah) keep Kurdish manuscripts, press, photographs and music. The Chaldean Cultural Center in Michigan is adding a gallery on genocide.
   - **Licences:** almost all of them say all rights reserved.
7. **Kurdistan's public bodies are barely online.**
   - The Slemani Museum has a real bilingual site (English and Sorani).
   - I found no website of the KRG's General Directorate of Antiquities.
   - The Erbil Civilization Museum has no site I could find. erbilcitadel.org does not name its operator. The Kurdish Textile Museum's site failed TLS today.
   - The Kurdish Heritage Institute's site says "Our website is coming soon".
8. **Link rot and hijacked domains are a live danger:**
   - **Basra:** SBAH links to the Basra Museum at friendsofbasrahmuseum.org.uk, whose home page now carries gambling advertising above the charity's old text.
   - **ISAC:** the "Lost Treasures from Iraq" database URL returned 404 after ISAC's site rebuild.
   - **Iraq Memory Foundation:** its own site returns "Application Error".
   - **Other hosts that did not answer today:** Ur Online (ur-online.org), the Arab Image Foundation and TAARII.
9. **The best record models are good, but closed or narrow:**
   - **IJA:** books in Hebrew and Arabic with LoC transliteration, Hebrew and secular dates, material types, "fully imaged" flag.
   - **EAMENA:** a site record without public coordinates.
   - **Mesopotamia Heritage:** sites filtered by region, community and church.
   - **Gertrude Bell Archive:** letters, diaries and photographs on a curated map, UNESCO Memory of the World since 2017.
   - **Oracc Nimrud:** the "lives of objects" essays.
10. **Contested history is told in separate places, by each side.** Each institution tells its own part:
    - the Ba'th state's own records sit in a reading room at Stanford (Hoover) behind a user agreement;
    - the Anfal is told by a Kurdish memory programme;
    - the 2003 looting is counted differently by every source;
    - the Jewish archive's return to Iraq has been argued over since 2014;
    - 2014–2017 is told by UN and heritage bodies in terms that name the group.

    No digital museum sets these accounts side by side, labelled and cited. That is the gap the founder's labelled-perspectives decision fills.

## 1. The projects at a glance

| # | Project | URL | Owner | Periods | Languages | Licence | Status |
|---|---|---|---|---|---|---|---|
| 1 | SBAH (State Board of Antiquities and Heritage) | sbah.gov.iq | Ministry of Culture, Tourism and Antiquities | All | EN/AR | No notice found | live |
| 2 | The Iraq Museum (Baghdad) | via sbah.gov.iq/museums; theiraqmuseum.com (operator not named) | SBAH | Prehistory to Islamic | EN/AR | none / "©2020" | SBAH page live; .com live, unofficial |
| 3 | Virtual Museum of Iraq | virtualmuseumiraq.cnr.it | CNR (Italy) | Prehistory to Islamic | EN/IT/AR | Not seen | live but Flash-only |
| 4 | Mosul Cultural Museum | wmf.org; louvre.fr; archeologie.culture.gouv.fr | SBAH with Louvre, WMF, ALIPH, Smithsonian | Assyrian, Hatrene, Islamic | EN/FR/AR | per partner | reopening targeted 2026 (second-hand) |
| 5 | Basrah Museum | friendsofbasrahmuseum.org.uk | SBAH; UK charity FOBM | Sumer to Islamic | EN | "© 2019" | **domain now carries gambling spam** |
| 6 | Slemani (Sulaymaniyah) Museum | slemanimuseum.org | Trustees of the Slemani Museum (KRG) | Prehistory to modern | EN/CKB | "© 2026 Trustees of the Slemani Museum" | live |
| 7 | Erbil: Civilization Museum, Citadel, Kurdish Textile Museum | erbilcitadel.org; kurdishtextilemuseum.com | KRG; HCECR; private | All | EN | not stated | citadel site live (operator not named); textile museum TLS error |
| 8 | Iraqi National Library and Archives | iraqnla.gov.iq | Ministry of Culture | Ottoman to today | AR | Not seen | live (Arabic only; 4 OPACs) |
| 9 | Iraqi Jewish Archive | ijarchive.org (was ija.archives.gov) | Preserved by US National Archives; Iraqi property | 16th–20th c. | EN, with HE/AR titles | No statement; robots `ai-train=no` | live; Omeka S API |
| 10 | Iraq Memory Foundation / Ba'th Party records | iraqmemory.org; hoover.org | IMF; Hoover Institution | 1968–2010 | AR/EN | Reading room, user agreement | IMF site error; Hoover live |
| 11 | KRG antiquities directorates | — | KRG Ministry of Municipalities and Tourism | All | KU/AR | — | no website found |
| 12 | Zheen Archive Center | zheen.org | Independent (Sulaymaniyah) | 19th–20th c. | CKB/EN | Not seen | live |
| 13 | Kurdish Heritage Institute | khi.krd | NGO (2003) | Music, oral heritage | CKB/EN | — | "coming soon" |
| 14 | Kurdistan Memory Programme | kurdistanmemoryprogramme.com | KMP (Gwynne Roberts) | 20th c., Anfal, Halabja | EN | "© … All rights reserved" | live |
| 15 | Exeter DAME Kurdish Digital Archive | dame.exeter.ac.uk | University of Exeter | Modern | EN/KU | open-access aim (terms not read) | live |
| 16 | Nahrein Network | ucl.ac.uk/nahrein; blogs.ucl.ac.uk/nahrein | UCL (closed Aug 2025) | All | EN/AR | Not read | blog live; UCL pages 403 |
| 17 | Iraq Heritage Stabilization Program | web.sas.upenn.edu/ihsp-program | Penn NELC | Assyrian; Ottoman Mosul | EN/AR | Not read | live |
| 18 | ISAC (Chicago): Diyala, Nippur, IDB, Lost Treasures | isac.uchicago.edu; isac-idb.uchicago.edu | University of Chicago | Prehistory to Islamic | EN | per item | live; Lost Treasures URL 404 |
| 19 | British Museum: Iraq Scheme; Nimrud | britishmuseum.org | BM | Sumer, Assyria, Parthian | EN | CC BY-NC-SA (second-hand) | bot-refused |
| 20 | Oracc (incl. Nimrud, SAAo, RINAP, ATAE) | oracc.museum.upenn.edu | Penn and partners | 3rd–1st mill. BCE | EN | CC BY-SA 3.0 (docs; per project) | live |
| 21 | CDLI | cdli.earth | UCLA / MPIWG and partners | 3500 BCE to 1st c. CE | EN | text reuse by "fair academic practice"; images © | live (crawl-delay 60) |
| 22 | ETCSL | etcsl.orinst.ox.ac.uk | Oxford | Sumerian literature | EN | "© … The ETCSL project"; XML CC BY-NC-SA 3.0 (second-hand) | live, frozen since 2006 |
| 23 | eBL (electronic Babylonian Library) | ebl.lmu.de | LMU Munich | 1st mill. BCE | EN | Not seen | live; API |
| 24 | Ur Online | ur-online.org | BM and Penn Museum | Ur, 1922–34 digs | EN | Penn images non-commercial | did not answer |
| 25 | Herzfeld Samarra archive | asia-archive.si.edu; sova.si.edu (FSA.A.06) | Smithsonian NMAA; Berlin MIK; the Met | Abbasid Samarra | EN/DE | Permission to publish | live; si.edu object pages 403 |
| 26 | Gertrude Bell Archive | gertrudebell.ncl.ac.uk | Newcastle University | 1900–1926 | EN | credit line; high-res on request with fees | live |
| 27 | Arab Image Foundation | arabimagefoundation.org | AIF (Beirut) | Photography 19th–20th c. | AR/EN/FR | Unverified | did not answer |
| 28 | Endangered Archives Programme (EAP1502, EAP1654) | eap.bl.uk | British Library / Arcadia | Manuscripts; KRG records | EN | Unverified | bot-refused (WAF) |
| 29 | HMML / vHMML: Iraqi manuscripts with CNMO | hmml.org; vhmml.org | Saint John's University; CNMO | Syriac, Arabic, Garshuni | EN | No redistribution without HMML | live; robots blocks ClaudeBot |
| 30 | Mesopotamia Heritage | mesopotamiaheritage.org | Association Mesopotamia (Lyon) | Christian, Yazidi, Mandaean, ancient | FR/AR/EN/SY | "propriété exclusive" | live |
| 31 | CyArk: Digital Nineveh Archives | cyark.org | CyArk | Assyrian | EN | "© 2026 CyArk & Partners. All Rights Reserved" | live |
| 32 | Mandaean: Drower Collection | Bodleian; Gallica | Oxford; BnF | Mandaic manuscripts | EN/FR | per library | second-hand |
| 33 | Yazidi archives (HÁWAR.help, Penn Museum photographs) | hawar.help; penn.museum | NGOs; Penn | 1930s to today | EN/KU | non-commercial (second-hand) | second-hand |
| 34 | Diarna | diarna.org | Digital Heritage Mapping | Jewish sites | EN | "© 2020 … All Rights Reserved" | live |
| 35 | UNESCO Revive the Spirit of Mosul | unesco.org; iraq.un.org | UNESCO, UAE, EU | Islamic and Christian Mosul | EN/AR/FR | per item | unesco.org reset; UN Iraq live |
| 36 | ALIPH Iraq | aliph-foundation.org | ALIPH (Geneva) | All | EN/FR/AR | Not read | live |
| 37 | EAMENA | eamena.org; database.eamena.org | Oxford, Leicester, Durham | All | EN/AR | CC BY 4.0 (second-hand) | live; public mode hides coordinates |
| 38 | Modern Art Iraq Archive (MAIA) | artiraq.org/maia | UNT, Alexandria Archive Institute, Berkeley | 20th-c. art | EN/AR | non-commercial; copyright page error | live, 848 items |
| 39 | Europeana | api.europeana.eu | Europeana Foundation | All | many | metadata CC0; items per rights | API live |
| 40 | Qatar Digital Library | qdl.qa | QNL, British Library | 1750s–1951 | EN/AR | per item, often OGL | bot-refused |
| 41 | Google Arts & Culture | artsandculture.google.com | Google | Mixed | many | platform terms | live |
| 42 | Iraq Heritage (UK charity) | iraqheritage.org | Charity | All | EN | Not seen | live, stale |
| 43 | BISI (British Institute for the Study of Iraq) | bisi.ac.uk | UK academy-sponsored institute | All | EN | free PDFs per item | robots read only |
| 44 | Iraqi shrine and endowment manuscript libraries | (al-Abbas shrine centre; others) | Shrines; Sunni and Shi'i endowments | Islamic | AR | Unverified | second-hand |
| 45 | Wikipedia (EN/AR/CKB) | wikipedia.org | Wikimedia | All | many | CC BY-SA 4.0 | API live |
| 46 | iDAI.gazetteer, Pleiades, Syriaca | gazetteer.dainst.org; pleiades.stoa.org; syriaca.org | DAI; ISAW; Vanderbilt | Ancient and late antique | EN | CC BY (Pleiades, Syriaca); iDAI unverified | live |

## 2. Project notes

Each note gives: what it is and how big; what it does well; its weaknesses; its licence and `robots.txt`; an API or bulk route if there is one; and what to borrow or reuse.

### Iraqi state bodies and museums

**1. SBAH, the State Board of Antiquities and Heritage: [sbah.gov.iq](https://sbah.gov.iq/).** SBAH "manages the National Heritage Sites and National Museums of Iraq", under the Ministry of Culture, Tourism and Antiquities. The site is WordPress, in English and Arabic, with six sections.
- **Structure** ([page](https://sbah.gov.iq/sbah-structure/)): the chairman (Dr. Laith Majeed Hussein, today), with directorates for Investigations and Excavations, Heritage, Museums, Manuscripts, Researches and Studies, and Conservation and Preservation. There are provincial inspectorates from Anbar (Ramadi) to Najaf, among them Halabja.
- **Law:** the home page traces Iraq's antiquities law. The first Law of Antiquities came in 1924, Law No. 59 in 1936 (amended in 1974 and 1975), and the current Law No. 55 in 2002. The 2002 law is a PDF hosted on the Iraq Heritage charity's site (no. 42).
- **Publications** ([page](https://sbah.gov.iq/publications/)): two peer-reviewed journals in Arabic and English. *Sumer*, on Mesopotamian archaeology, runs 1 (1945) to 66 (2020). *Al-Maskukat*, on numismatics, runs 1 (1969) to 26 (2019). "A project for making 'Sumer' freely readable on the web is nearly completed." The [Sumer archive page](https://sbah.gov.iq/sumer-journal-archive/) lists one article today, a 2024 report on rescue excavations at Tell Abu al-Sakhr in 2014, with a PDF.
- **Web projects** ([page](https://sbah.gov.iq/web-projects/)): one, *Heartland of Cities*, on eastern Qadisiyah from Nippur to Fara, made by LMU Munich in the KALAM project (EN/AR).
- **Licence:** no copyright notice in the pages read. `robots.txt` is the WordPress default (only `/wp-admin/` disallowed) and gives a sitemap.
- **Weaknesses:** no site register, no object catalogue, no list of the museums beyond three links.
- **Borrow:**
  - the inspectorate list as the administrative frame for heritage by governorate;
  - *Sumer* and *Al-Maskukat* as source families, cited article by article, once the archive is online;
  - the law sequence (1924, 1936, 2002) as dated events in a "who owns the past" room.

**2. The Iraq Museum, Baghdad, and its online presence.**
- **Official text:** SBAH's museums page is the only official text I found.
  - **Holdings:** "over 2,000,000 artifacts" in 28 galleries.
  - **History:** the museum was founded with Gertrude Bell's help in 1926. Its first Iraqi director, in 1933, was Sati al-Husri. The German-built buildings opened in 1966 and the Italian-built New Museum Building in 1982. It closed in 1991 and reopened in 2000. It was "sacked in April 2003", and "around 15,000 items are still missing".
  - **Recent work:** new Assyrian and Sumerian galleries were arranged with the Italian Ministry of Foreign Affairs. The University of Bologna's EDUU project built a children's "Didactic Room". The first floor was closed for renovation.
- **theiraqmuseum.com** ([about](https://www.theiraqmuseum.com/pages/about-the-museum.html)) is listed as the museum's website in English Wikipedia's infobox (second-hand), but it does not say who runs it.
  - **Why not official:** its "terms" page is a generic privacy policy about advertising affiliates and registered users. The only notice is "©2020".
  - **Contents:** an Antiquities and Artifacts section, a floor plan, a Google Street View tour, and a looting account. That account says staff think "about 15,000 items including 5,000 valuable cylinder seals were stolen", and that over 3,000 excavation pieces were recovered.
  - **Use:** treat it as a third-party site. Do not cite it as the museum.
- **The Google Street View tour** of the museum dates from 2011 ([Google Maps blog](https://maps.googleblog.com/2011/08/journey-to-bring-iraqs-national-museum.html), second-hand).
- **A 3D virtual museum** with Japanese equipment was reported as under way in 2017 ([Al-Monitor](https://www.al-monitor.com/originals/2017/07/iraq-accelerates-work-on-virtual-museum.html), second-hand). I found no public launch.
- **Borrow:** the museum's own story is the spine of the modern rooms:
  - 1926 and Bell;
  - al-Husri and Iraqi direction;
  - the 1966 and 1982 buildings;
  - 1991, 2003, and the return of objects since.

**3. Virtual Museum of Iraq: [virtualmuseumiraq.cnr.it](https://virtualmuseumiraq.cnr.it/).** Made by Italy's National Research Council (CNR) with the Iraqi authorities (launched around 2009, second-hand). It has English, Italian and Arabic home pages and rooms from prehistory to the Islamic era (second-hand). Its pages embed `.swf` Flash files, so **it no longer works in any current browser.**
- **Licence:** no notice seen.
- **Lesson:** a heritage site built on a proprietary player dies with the player. Static HTML in git does not.

**4. Mosul Cultural Museum.**
- **History:** the second museum of Iraq. It was closed since 2003, and its Assyrian and Hatrene sculpture was destroyed in 2015 by an armed group (general knowledge; describe it so, never name the group).
- **The consortium:** the rehabilitation is led by SBAH with the Louvre (conservation of the damaged pieces), the World Monuments Fund (design), ALIPH (main funder, reported at over $16 million) and the Smithsonian (building stabilisation and training) ([WMF](https://www.wmf.org/project/mosul-cultural-museum), [Louvre](https://musee.louvre.fr/en/explore/life-at-the-museum/bringing-mosul-museum-back-to-life), second-hand).
- **Reopening:** targeted for 2026, autumn according to one 2025 report. Restored objects were shown on International Museum Day 2026 (second-hand). **Whether it has opened is unverified.**
- **French ministry site:** the French Ministry of Culture hosts a digital exhibition about the project under archeologie.culture.gouv.fr. That site answered with a JavaScript and cookie redirect, so I did not read it.
- **Borrow:** the museum as an object of history: built, looted, smashed, rebuilt, every step dated and sourced, told through the objects and the people who saved them.

**5. Basrah Museum.**
- **History:** opened in 2016 (the Basrah Gallery). The Assyrian, Babylon and Sumer galleries followed in March 2019, according to the Friends of Basrah Museum (FOBM), a UK charity founded in 2010. It is housed in a former palace (general knowledge).
- **The domain is spammed:** SBAH's museums page links to friendsofbasrahmuseum.org.uk. That domain's home page now carries a block of gambling advertising ("Non Gamstop Casinos…") above the charity's text, "© 2019". **Do not link it.** Cite SBAH's page and the Wikipedia articles instead: "Basrah Museum", 9,628 bytes; Arabic "متحف البصرة الحضاري", 11,255 bytes.
- **Borrow:** a link check that looks for content drift as well as dead links. A page that suddenly sells something has been hijacked.

**6. Slemani (Sulaymaniyah) Museum: [slemanimuseum.org](https://slemanimuseum.org/).**
- **The site:** in English and Sorani Kurdish, under "© 2026 Trustees of the Slemani Museum". It has sections on the museum's history, an archaeological map, staff and director (Hashim Hama Abdullah), donations, events, education, collections and a review. It notes a Slemani Museum Kids space and a series on "Rock Reliefs in Iraqi Kurdistan".
- **Robots:** `robots.txt` allows everything.
- **Weaknesses:** news-led, with no searchable catalogue.
- **Borrow:**
  - **Rock reliefs:** Darband-i Gawr, Darband-i Belula and the Sasanian Paikuli inscription (general knowledge) belong on place records with the museum as venue.
  - **The second-largest collection in Iraq:** the museum is so described on English Wikipedia (13,570 bytes, second-hand). It deserves its own venue record.

**7. Erbil.**
- **Erbil Civilization Museum:** run by the Erbil antiquities directorate. I found no site; the directorate publishes on Facebook (second-hand).
- **erbilcitadel.org:** has history, demography and urban-context essays and a page on the High Commission for Erbil Citadel Revitalization (HCECR). It does not name its operator, and has only a privacy policy. The citadel has been a UNESCO World Heritage Site since 2014 (general knowledge).
- **The Kurdish Textile Museum:** in a restored citadel mansion since 2004 (second-hand). Its site failed TLS today.
- **A planned Kurdistan Museum** near the citadel, designed by Daniel Libeskind, is reported under construction (second-hand). The Kurdistan Memory Programme's archive was built for it (no. 14).
- **Borrow:** the citadel's continuous occupation is a place timeline from the Assyrian Arbela to today. Use the essays as leads, not sources, until their author is known.

### Libraries and archives

**8. Iraqi National Library and Archives (دار الكتب والوثائق الوطنية): [iraqnla.gov.iq](https://www.iraqnla.gov.iq/).**
- **The site:** Arabic only, with "About us", the library and the press, e-publications, a tour, services, catalogues and departments. It links to a Facebook page and a YouTube channel.
- **The catalogues** ([page](https://www.iraqnla.gov.iq/faharis%20aldaar.html)) are four web OPACs (`/opac/`, `/opac2/`, `/opacd/`, `/opac4/`), each a search form. There are also PDF catalogues of Hebrew books held by the library: the "first group of Hebrew books".
- **E-publications:** a journal and the *Rawafid* series as page-flip books.
- **Licence and robots:** no copyright notice seen. `robots.txt` says `Allow: /`.
- **Context:** the English Wikipedia article ("Iraq National Library and Archive", 16,636 bytes) covers the burning and looting of 2003 and the rebuilding under Saad Eskander (general knowledge; Eskander later co-directed the Nahrein Network, no. 16).
- **Borrow:** the archive's own ordeal is an event. Its Hebrew-book catalogues join the Iraqi Jewish Archive (no. 9) to Baghdad. Never scrape the OPACs: cite records one by one if needed.

**9. Iraqi Jewish Archive: [ijarchive.org](https://ijarchive.org/s/iraqi-jewish-archive/page/home).**
- **Origin:** the materials were found in 2003 in a flooded basement in Baghdad. The Coalition Provisional Authority called on the US National Archives (NARA) to preserve, catalogue and digitise them, and to build an exhibit, "with the agreement of Iraqi officials". The plan ended in "return of the materials to Iraq" ([preservation page](https://ijarchive.org/s/iraqi-jewish-archive/page/preservation-project)).
- **The catalogue** ([about](https://ijarchive.org/s/iraqi-jewish-archive/page/about)):
  - **Size:** 3,846 entries, more than 2,700 published books and tens of thousands of unpublished documents. Among them are school records (the Frank Iny and Shamash schools, 1950s–1970s), community laws, correspondence, burial-society lists and marriage registers.
  - **Fields:** books carry the title in the original language and in Library of Congress transliteration, the author, Hebrew and secular dates, place and publisher.
  - **Filters:** the language filter offers Arabic, English, French, Hebrew, Spanish and multiple.
  - **Withheld material:** documents not related to the Jewish community "are withheld because they may violate the privacy of an individual".
- **API:** Omeka S. `GET /api/items` answered today with `omeka-s-total-results: 3604`. Its fields include `ija:ija_number`, `ija:date_of_publication`, `dcterms:language` and `ija:record_type`, with media links and PDFs. No rights field.
- **Licence:** I found no rights statement on the pages read, and no operator is named on the home page. The old ija.archives.gov address redirects here. Its exhibits are on `exhibit.ijarchive.org` and `clirdlf.github.io`. The Council on Library and Information Resources may be involved; that is unverified.
- **Robots:** Cloudflare's managed file, with `Content-Signal: search=yes,ai-train=no,use=reference`. It disallows ClaudeBot, GPTBot, CCBot and other AI crawlers.
- **The return dispute** (second-hand, JTA and others): the 2003 agreement set the return for June 2014. Iraq extended the stay in 2014, and again to 2018. In 2018 the United States said it would delay the return. Current status unverified.
- **Use:** the objects are Iraqi property, the descriptions are a US government work (likely public domain, unverified for this host), and the site asks AI systems to use it for reference only. **Read and cite record by record. Do not bulk-harvest.** Never harvest school rosters, certificates or other personal records of living people or their parents.
- **Borrow:** the book record shape (original-script title + transliteration + both calendars + place + "fully imaged" flag) for our book records.

**10. Iraq Memory Foundation and the Ba'th Party records.**
- **The foundation's own site:** iraqmemory.org redirects to iraqmemory.com, which answered "Application Error" (503) today.
- **The records at Hoover** ([page](https://www.hoover.org/library-archives/collections/hizb-al-bath-al-arabi-al-ishtiraki-records-bath-party-records)): "More than ten million digitized page images and fifteen hundred video files" collected by the Iraq Memory Foundation, in two collections:
  - the Ba'th Arab Socialist Party Regional Command records, 1968–2003;
  - the Iraq Memory Foundation records, 2003–2010.
- **Access:** "Researchers must sign a user agreement before being granted access … because this collection contains personally identifiable information". Records are viewed only on reading-room workstations.
- **Repatriation:** the original documents were returned to Iraq in 2020 (second-hand, Hoover news). The finding aids are on the Online Archive of California ([Ba'th records](https://oac.cdlib.org/findaid/ark:/13030/c84j0cg3), [IMF records](https://oac.cdlib.org/findaid/ark:/13030/kt5m3nf2b3/)).
- **Use:** cite the finding aids and published scholarship based on the records. Never the records themselves: they contain informants', victims' and detainees' names.

### The Kurdistan Region

**11. The KRG antiquities bodies.** The General Directorate of Antiquities and Heritage sits under the KRG Ministry of Municipalities and Tourism (second-hand, Rudaw). Its head was quoted on the registration of about 2,000 archaeological sites around Erbil. The Erbil, Sulaymaniyah, Duhok, Garmiyan and Soran directorates publish mainly on Facebook (second-hand). **I found no website and no public site register.** SBAH's structure page lists a Halabja inspectorate, so the federal and regional frames overlap.
- **Borrow:** give each Kurdistan site both chains of authority, federal governorate and KRG directorate, as data, without a verdict on jurisdiction.

**12. Zheen Archive Center, Sulaymaniyah: [zheen.org](https://zheen.org/).**
- **The site:** in Sorani and English, with units for the library, manuscripts, documents, press, photographs and sound, publishing, electronic scanning and microfilm, and conservation. It publishes the journal *Zheen*.
- **Holdings** (second-hand): 1,300 original manuscripts and over 700,000 photographs, with rare Kurdish newspapers and magazines.
- **Nahrein support:** the Nahrein Network funded a project "documenting and analysing local archives" with Zheen.
- **Licence and robots:** not seen. `robots.txt` disallows only `/wp-admin/`.
- **Borrow:** the Kurdish press of the 20th century as a dated source layer for Sulaymaniyah and the Kurdish movements.

**13. Kurdish Heritage Institute: [khi.krd](https://khi.krd/).**
- **The site:** founded in 2003 by the artist Mazhar Khaleghi, with centres in Sulaymaniyah and Duhok, "dedicated to preserving the culture, oral heritage, and national identity of all the communities of Kurdistan". The site says "Our website is coming soon".
- **Holdings** (second-hand): 15,000 books, 9,000+ photographs and 23,000 audio and video files.
- **Digitisation:** a 2019 US Embassy grant of $149,880 funded digitisation (second-hand). A 2021 memorandum with the University of Exeter aims at an open-access archive (no. 15).
- **Borrow:** music and oral heritage as practice records (maqam, lawk, hayran, the dengbêj tradition), each tied to places and performers.

**14. Kurdistan Memory Programme: [kurdistanmemoryprogramme.com](https://kurdistanmemoryprogramme.com/).**
- **The programme:** "The world's foremost resource on the Kurdish story". Its international director is Gwynne Roberts. It holds more than 1,000 videos and testimonies, more than 500 edited films and a film archive of over 50 years of Kurdish footage, gathered from 2008 to 2019, and built for the Kurdistan Museum.
- **Sections:** the History of the Kurds, "Seeds of Genocide", the Story of Anfal, Oral Testimonies, a Film Library, Education.
- **Featured stories:** Halabja's survivors, the Barzani men taken in 1983 ("between 5,000 and 8,000"), and the 1987 chemical attack on the Balisan valley.
- **Licence:** "Copyright © Kurdistan Memory Programme, 2008 – 2026. All rights reserved." and "Copyrighted image – no reproduction without permissions."
- **Robots:** `robots.txt` disallows only WordPress paths.
- **Hard block:** the home page's text names a blocked organisation in one featured story about Sinjar.
- **Use:** link only. **Borrow:** testimony as a record type: speaker, place, date, language, event. Store metadata only, with the person's consent stated by the source.

**15. Exeter's Digital Archive of the Middle East (DAME): Kurdish Digital Archive: [dame.exeter.ac.uk](https://dame.exeter.ac.uk/en/kurdish-digital-archive/).** Hosted by the University of Exeter. It digitises Kurdish materials from Exeter's collections and collaborates with Kurdish archives, the Kurdish Heritage Institute among them. Its Omeka-style item sets exist; I did not count them.
- **Licence:** terms not read; open access is the stated aim (second-hand).
- **Borrow:** the strongest candidate for openly licensed Kurdish primary sources. Check its item licences before any harvest.

### Universities and international heritage programmes

**16. The Nahrein Network: [blogs.ucl.ac.uk/nahrein](https://blogs.ucl.ac.uk/nahrein/2025/08/27/the-future-of-the-nahrein-network/).** Led from UCL by Eleanor Robson.
- **Funding:** the AHRC's GCRF Network Plus grant AH/R005370/1 (2017–21), then a philanthropic gift.
- **What it did:** wound down by August 2025. In eight years it supported "30 locally-led research projects on the sustainable development of cultural heritage in Iraq and its neighbours", hosted 34 visiting scholarships with BISI, and funded three studentships.
- **People:** co-directors included Saad Eskander, Jaafar Jotheri and Rozhen Mohammed-Amin.
- **What remains:** an archival website will host its documents.
- **Access today:** UCL's main pages answered 403. The blog answered, with `Crawl-delay: 30`.
- **Borrow:** its project list is a map of who in Iraq works on what, by university and governorate: Bab Baghdad, a cultural-heritage network for Kurdistan, local archives. Cite the projects' outputs; any contact is a founder decision.

**17. Iraq Heritage Stabilization Program (IHSP), University of Pennsylvania: [web.sas.upenn.edu/ihsp-program](https://web.sas.upenn.edu/ihsp-program/).**
- **The programme:** established in 2018 in Penn's Department of Near Eastern Languages and Civilizations. It has "implemented more than ten projects to assess, stabilize, and restore heritage in northern and central Iraq".
- **Its three kinds of project:** condition assessment, emergency response and restoration (the Mashki Gate at Nineveh, the Nimrud temple shrines). It also runs a Mosul Vernacular Architecture Survey.
- **Languages:** English and Arabic.
- **Funders:** the US State Department and ALIPH (second-hand). A Penn Museum exhibition, *Preserving Assyria*, opened on 8 February 2025 (second-hand).
- **Licence:** not read.
- **Borrow:** the condition-assessment record (date, assessor, state, threat) as a dated event on a place.

**18. ISAC (the Institute for the Study of Ancient Cultures, formerly the Oriental Institute), University of Chicago: [isac.uchicago.edu](https://isac.uchicago.edu/research/projects/mesopotamia-iraq-syria).**
- **Iraq-tagged projects on the rebuilt site:** the Chicago Assyrian Dictionary (1921–present) and the Diyala Project (1992–2022, the records and photographs of the 1930s excavations at Tell Asmar, Khafajah and Ishchali). Fieldwork at Nippur resumed in 2019 after almost three decades (second-hand). The Integrated Database lives at [isac-idb.uchicago.edu](https://isac-idb.uchicago.edu/), whose fourth phase focused on archives of threatened sites in Iraq and Syria (second-hand). The centres are CAMEL (landscapes and maps) and C3HP (heritage preservation).
- **"Lost Treasures from Iraq":** the Iraq Museum database built after the 2003 looting no longer answers. Its legacy URL (`/OI/IRAQ/dbfiles/Iraqdatabasehome.htm`) returned 404 today, and it is not listed among the Iraq projects (second-hand mentions only).
- **Publications:** ISAC describes "a growing commitment to open access" and lists PDFs.
- **Robots:** `robots.txt` disallows only Drupal core paths.
- **Borrow:** the Diyala archive as a model of an excavation published as data. Find out where Lost Treasures went (Wayback or ISAC), because it is the main object-level record of the 2003 losses.

**19. The British Museum: the Iraq Emergency Heritage Management Training Scheme and the Nimrud project.**
- **Access:** britishmuseum.org was bot-refused today (Cloudflare challenge). Its `robots.txt` signals `ai-train=no, use=reference` and blocks ClaudeBot.
- **The Iraq Scheme** (second-hand): UK-government funded from 2015 (reported £2.9–3.2 million over five years). Its aim was to train about 50 SBAH staff, in cohorts of six to eight. Each cohort spent two to three months in London, then fieldwork at Tello (ancient Girsu) and at Darband-i Rania in Sulaymaniyah province (Qalatga Darband). Its sixth cohort began in April 2019.
- **Nimrud:**
  - **Oracc Nimrud** ([oracc.museum.upenn.edu/nimrud](https://oracc.museum.upenn.edu/nimrud/)): the AHRC-funded "Nimrud: Materialities of Assyrian Knowledge Production" (Cambridge, 2013–15). It has "lives of objects" essays and a catalogue of online resources, under CC BY-SA 3.0.
  - **The Nimrud Inscribed Objects Database:** made by Christopher Walker and volunteers at the BM (second-hand).
  - **BISI** is cataloguing the 1949–1963 Nimrud excavation archive kept at the BM (second-hand).
- **Licence:** BM collection images are reported as CC BY-NC-SA 4.0 (second-hand). The non-commercial clause conflicts with our licences, so link only.
- **Borrow:** "where every Nimrud object is now", across Baghdad, Mosul, London, New York and elsewhere, as an acquisition line on each object.

### Cuneiform corpora

**20. Oracc, the Open Richly Annotated Cuneiform Corpus: [oracc.museum.upenn.edu](https://oracc.museum.upenn.edu/projectlist.html).**
- **Size:** the project list runs to well over a hundred entries. For Iraq they include:
  - the Neo-Assyrian corpora: SAAo, RINAP, ATAE (with Assur, Kalhu and Nineveh sub-projects) and NinMed;
  - the Babylonian corpora: BabCity, BALT, BTMAo, BTTo and Borsippa;
  - the Astronomical Diaries (ADsD), the Middle Babylonian archival texts (atmbp) and the Ashurbanipal Library Project.
- **Licence:** the licensing page says Oracc's documentation is under "a Creative Commons Attribution Share-Alike license" ([page](https://oracc.museum.upenn.edu/doc/about/licensing/index.html)). The open-data area says it is "Released under a Creative Commons Attribution Share-Alike license 3.0, 2014", and offers project JSON (`/json/`).
- **Access:** WebFetch failed on an incomplete certificate chain. curl read it.
- **Licence fit:** CC BY-SA fits our prose licence with attribution, but not CC0 data. Restate facts and cite; carry Oracc text ids.
- **Borrow:** the best route to Assyrian and Babylonian kings, cities, temples and gods as cited facts, and ready-made essays on Nimrud.

**21. CDLI, the Cuneiform Digital Library Initiative: [cdli.earth](https://cdli.earth/terms-of-use).**
- **Licence:** "Text in the pages of CDLI may be freely copied, aggregated and re-used according to common and fair academic practice". Photographs are copyrighted by the holding institutions, and "Commercial use or publication of these images is prohibited without prior written permission".
- **Size:** one search for "Iraq" today gave "10000+ results". Its collection facet listed 22,698 records held by the "National Museum of Iraq, Baghdad".
- **Robots:** `robots.txt` sets `Crawl-delay: 60` for every agent, and disallows the data formats (json, csv, atf, rdf) for some named bots.
- **Bulk:** the GitHub dump ([cdli-gh/data](https://github.com/cdli-gh/data)) says "Last update was August 2022", and carries no licence file.
- **Borrow:** CDLI P-numbers as identifiers on every tablet, and the provenience facet to hang tablets on sites. Do not take images.

**22. ETCSL, the Electronic Text Corpus of Sumerian Literature: [etcsl.orinst.ox.ac.uk](https://etcsl.orinst.ox.ac.uk/).**
- **Contents:** nearly 400 compositions with English prose translations.
- **Status:** funding ended in 2006, and "no work is currently being done". The notice reads "© Copyright 2003, 2004, 2005, 2006 The ETCSL project".
- **Bulk:** the TEI XML (394 compositions) is at the Oxford Text Archive under CC BY-NC-SA 3.0 (second-hand).
- **Licence fit:** NC, so link and cite; do not copy translations.
- **Borrow:** composition numbers (for example `c.1.8.1.5`) as identifiers for Sumerian literary works on place and person records (Ur, Nippur, Gilgamesh).

**23. eBL, the electronic Babylonian Library: [ebl.lmu.de](https://www.ebl.lmu.de/).**
- **Size:** LMU Munich's Fragmentarium and corpus. Its public `/api/statistics` answered today: **330,565 fragments, 40,351 transliterated, 661,795 lines**.
- **Data:** a Zenodo dataset of transliterated fragments was published in 2023 (v2); its licence is unverified. Its cooperation with the Iraq Museum (the Sippar library tablets) is general knowledge, unverified today.
- **Robots:** `Crawl-delay: 10`.
- **Borrow:** Babylonian literature (Gilgamesh, the Epic of Creation) as works with manuscripts from named Iraqi sites.

**24. Ur Online (the Ur Digitization Project): [ur-online.org](https://www.ur-online.org/).** The British Museum and the Penn Museum digitise the finds and field records of Woolley's excavations at Ur (1922–1934), which were divided between Baghdad, London and Philadelphia. It is backed by $1.28 million from the Leon Levy Foundation (second-hand).
- **Status:** **did not answer today** (timeout from two networks).
- **Licence:** Penn Museum images may be shared for non-commercial and educational use with a credit line, "Object [number]. Courtesy of the Penn Museum" ([rights](https://www.penn.museum/about-collections/rights-and-permissions), second-hand). Penn's collection *data* is CC BY 4.0, per Turkey's open-museums report. A Penn harvest already exists at `/Volumes/LaCie/iraq-museum-raw/museums/penn/`.
- **Human remains:** the royal tombs are graves. Mark `human_remains: true` and show no photographs of the dead.

### Archives of explorers and excavators

**25. The Herzfeld Samarra archive.**
- **The papers:** the Ernst Herzfeld Papers (FSA.A.06) at the National Museum of Asian Art Archives, Smithsonian ([gateway](https://asia-archive.si.edu/research/archives/herzfeld/)). They document his excavations at Samarra (1911–1913) and elsewhere, in correspondence, field notebooks, drawings, sketchbooks, object inventories, photographs and squeezes of inscriptions. The digital resource was funded by the Leon Levy Foundation.
- **Elsewhere:** the Met holds another part of his papers. Finds and archive material are in Berlin's Museum für Islamische Kunst (second-hand).
- **Permissions:** permission is needed to publish (second-hand). The si.edu object pages answered 403 to WebFetch.
- **Open books:** the Smithsonian Open Access API returns 61 records for "Samarra". Among them are Herzfeld's *Erster vorläufiger Bericht über die Ausgrabungen von Samarra* (1912) and *Die Malereien von Samarra* (1927), from Smithsonian Libraries. Both are public domain by date in the US; check each item's usage field.
- **Borrow:** Samarra (UNESCO World Heritage, 2007, general knowledge) as the flagship Abbasid room: the palaces, the Great Mosque and its spiral minaret, the painted walls. It is built from public-domain excavation reports and CC0 museum objects.

**26. The Gertrude Bell Archive, Newcastle University: [gertrudebell.ncl.ac.uk](https://gertrudebell.ncl.ac.uk/about).**
- **Size:** the home page says "over 12,000 unique records" and the about page "over 10,000 items": letters, diaries, photographs (albums, negatives, prints), notebooks and memoranda.
- **Presentation:** a "brand new, interactive map featuring curated stories and historic overlays". Inscribed on UNESCO Memory of the World in 2017.
- **Licence:** high-resolution images are "available on request" for a fee. Credit follows the form "[item reference], Bell (Gertrude) Archive, Newcastle University Library". "Where copyright restrictions do still apply, as indicated against an item, please get in touch."
- **Robots:** `robots.txt` disallows only Drupal core paths.
- **What we may use:** Bell died in 1926, so her own words and photographs are out of copyright by age. The archive's scans and transcriptions are its own service. **Cite and link per item; ask before any bulk use (founder).**
- **Borrow:** the map of letters and photographs by place, for the 1900–1926 layer: the Mandate, the 1921 monarchy, the founding of the Iraq Museum.

### Manuscripts and photographs

**27. Arab Image Foundation: arabimagefoundation.org.**
- **Status:** **did not answer today** (connection refused, two tools).
- **Size** (second-hand): more than 500,000–600,000 photographic objects from the region, Iraq among them. Among them are Latif al-Ani's Baghdad of 1960, and an online platform opened in 2019 with some 20,000–25,000 images. UCLA's MEAP digitised AIF negatives (Calisphere).
- **Licence:** unverified.
- **Borrow:** Iraqi studio and press photography (Baghdad, Basra, Mosul, 1920s–1970s) as a dated layer, linked, not copied, until terms are read.

**28. The Endangered Archives Programme (British Library), Iraq projects.**
- **Status:** eap.bl.uk answered with an AWS WAF challenge (`202`, `x-amzn-waf-action: challenge`); not bypassed.
- **Projects found** by search:
  - **EAP1502:** surveying the conservation needs of the manuscripts of the Sayyid Bahr al-Ulum Library in Najaf, with the LSE. A catalogue and needs assessment, not full digitisation ([project](https://eap.bl.uk/project/EAP1502)).
  - **EAP1654:** "Archives of Kurdistan", recovering about 100 boxes and sacks of endangered public records in Sulaymaniyah ([node](https://eap.bl.uk/node/4911)).
- I found no EAP project for Karbala or Mosul. EAP's licence for Iraq material is unverified.
- **Borrow:** EAP project numbers as source identifiers. The Najaf library as a place record with its founder family.

**29. HMML and vHMML: the Iraqi manuscripts digitised with CNMO.**
- **Partnership:** since 2009 HMML has worked with the Centre Numérique des Manuscrits Orientaux (CNMO) and its founder, Fr. (now Archbishop) Najeeb Michaeel OP. Together they digitised "thousands of manuscripts in dozens of collections throughout Iraq" ([HMML Iraq](https://hmml.org/about/global-operations/iraq/)).
- **Places and collections:** Alqosh, Baghdad, Erbil, Kirkuk, Mosul, Qaraqosh and others. They include the Chaldean archdioceses of Erbil and Kirkuk, the Chaldean Patriarchate, Mar Behnam monastery (2011–12), the Syriac Catholic library of Qaraqosh and the Assyrian Church of the East. The Dominican Friars of Mosul collection has 959 manuscripts online (2023 news, second-hand). Some originals were destroyed after 2014 and survive only as images.
- **Hard block:** the HMML page names a blocked organisation in its body text.
- **Terms:** vHMML's Reading Room needs sign-in for some images. Its terms say users "will not copy or redistribute images of manuscripts" without HMML's authorisation. Its data portal exports JSON and CSV (metadata licence unverified).
- **Robots:** both `robots.txt` files signal `ai-train=no` and disallow ClaudeBot. **No crawling by an AI agent; link and cite only.**
- **Borrow:** manuscript records with HMML project numbers (for example `DFM 00001`, `ASOM 00339`) and the fate of the original as a field.

### Community heritage: Assyrians and Chaldeans, Yazidis, Mandaeans, Jews

**30. Mesopotamia Heritage: [mesopotamiaheritage.org](https://www.mesopotamiaheritage.org/).** Published by the Association Mesopotamia (Lyon). In French, Arabic, English and Syriac.
- **Scope:** "Patrimoine chrétien assyro-chaldéo-syriaque, yézidi, mandéen et antique en Irak" (Assyro-Chaldean-Syriac Christian, Yazidi, Mandaean and ancient heritage in Iraq).
- **The map:** shows **106 sites**, filterable by region (Baghdad, Basra, Kirkuk, Iraqi Kurdistan, Mosul, the Nineveh Plain), by community (the Jewish, Mandaean and Yazidi communities, the Armenian, Chaldean, Assyrian Church of the East, Greek Orthodox, Latin, Syriac Catholic and Syriac Orthodox churches, and ancient heritage), and by type (convent, church, spiritual centre…).
- **Licence** ([mentions légales](https://www.mesopotamiaheritage.org/mentions-leagales/)): "Ce site est la propriété exclusive de l'association MESOPOTAMIA … Toute représentation totale ou partielle … est soumise à l'autorisation préalable" (the site is the association's exclusive property; any reproduction needs prior written permission).
- **Robots:** `robots.txt` allows all.
- **Borrow:** the **community × region × type** filter. Link only. Its precise site pins are exactly what we should not copy for vulnerable village churches and shrines (§9).

**31. CyArk: the Digital Nineveh Archives: [cyark.org](https://www.cyark.org/projects/nineveh-region/overview).** CyArk's "first … project to feature original excavation records, recently digitized"; unlike its other projects, it used no laser or photogrammetry capture.
- **Licence:** "All Content © 2026 CyArk & Partners. All Rights Reserved", though CyArk has an "Open Access" programme (terms per dataset unverified).
- **Robots:** `robots.txt` allows all.
- **Borrow:** excavation records of Nineveh (the gates, Kuyunjik, Nebi Yunus) as sources for Nineveh's place timeline.

**Also for Christian heritage:**
- **Syriaca.org** (CC BY 4.0; Turkey survey no. 43) has cited, multilingual place records for Iraqi Syriac towns.
- **The French Ministry of Culture** hosts "Christian buildings on the Nineveh Plains" under archeologie.culture.gouv.fr (JavaScript-gated; not read).
- **The Chaldean Cultural Center, Michigan** ([chaldeanculturalcenter.org](https://www.chaldeanculturalcenter.org/)) has exhibits on Ancient Mesopotamia, Faith and Church, and the Village, plus a virtual discussion archive. Its museum is closed while it moves, and will add "a 6th Gallery on Genocide".

**32. Mandaean heritage.**
- **The Drower Collection** at the Bodleian is the largest institutional collection of Mandaic manuscripts (55, MSS Drower 1–53 given in 1958). It is partly digitised; other Mandaic manuscripts are on Gallica (all second-hand, Wikipedia and Bodleian pages).
- **No museum:** I found no Iraqi or community-run digital museum of Mandaean life.
- **Borrow:** the Mandaeans of Baghdad, Amarah and Nasiriyah, their crafts (silversmithing) and the river rites, as a strand built from scholarship. Manuscripts are records; images only where the library's licence allows.

**33. Yazidi heritage** (all second-hand):
- **The Yazidi Community Archive** of HÁWAR.help (German NGO, with elbarlament, supported by the German Foreign Office), with family photographs, music and documentation of Lalish.
- **The Penn Museum's nearly 300 photographs** of Yazidi life from the 1930s, digitised and returned to the community, "freely available for non-commercial use" (exhibition October 2025).
- **A Google Arts & Culture archive** made with Yazidi women survivors.
- **Use:** these involve living survivors and families: **link only, metadata only, no faces of the living**.
- **Borrow:** Lalish, the shrines of Sinjar and Bashiqa-Bahzani, the calendar of feasts, as place and practice records, in the community's own terms, labelled.

**34. Diarna: [diarna.org](https://diarna.org/).** "The Geo-Museum of North African and Middle Eastern Jewish Life", with exhibits, a site map and interviews ("Ruth Pearl … Recalls Jewish Baghdad").
- **Licence:** "Copyright © 2020 Digital Heritage Mapping All Rights Reserved".
- **Robots:** `robots.txt` sets `Crawl-delay: 10`.
- **The JCHI report:** a 2019–20 Jewish Cultural Heritage Initiative report (ASOR) counted 297 Jewish heritage sites in Iraq, "only 30" of them confirmed to still exist (second-hand). It used Diarna only sparingly because of location errors.
- **Borrow:** Ezekiel's shrine at al-Kifl (now within a mosque complex), Ezra's tomb at al-Uzayr, Nahum's tomb at Alqosh and the Meir Taweig synagogue as places with shared Jewish and Muslim histories, told with labelled perspectives.

### International heritage bodies and platforms

**35. UNESCO, Revive the Spirit of Mosul.**
- **Access:** unesco.org reset the connection today. The [UN Iraq press release of 20 July 2023](https://iraq.un.org/en/240074-unesco-celebrates-liberation-mosul-handing-over-100th-rehabilitated-historic-house) answered. Its body text names the group: screen it and do not quote it.
- **What it says:** UNESCO launched the rehabilitation of **124 historic houses** in Mosul's Old City in 2020 with EU funds. The 100th house was handed over that day. The work employed **4,710 workers and craftsmen**, and "over 650 residents" returned to their homes.
- **Second-hand totals:** the programme ran from 2018 to 2025 and rebuilt the al-Nouri mosque and al-Hadba minaret, al-Tahera church and the Our Lady of the Hour (al-Saa'a) convent. These were funded largely by the UAE, with a reported $115 million in all. They were inaugurated on 1 September 2025. Press reports give 124 or 143 houses; UNESCO's own figure is 124.
- **Borrow:** the reconstruction as dated events on each monument: built, damaged, rebuilt, reopened. Tell it through the craftsmen, the returned families and the found fragments.

**36. ALIPH, the International Alliance for the Protection of Heritage in Conflict Areas: [aliph-foundation.org](https://www.aliph-foundation.org/en/actions-country/IQ).**
- **Size:** its Iraq page lists projects since 2018. Reports give 27, "more than 40", and in 2025–26 "nearly fifty" projects and $33 million, more than $25 million of it for Mosul (all second-hand). The projects include the Mosul Museum, the Old City's monuments, Hatra and Nineveh.
- **Robots:** `robots.txt` sets `Crawl-delay: 10`.
- **Borrow:** a register of who restored what, when, with whose money, as `story_roles` of institutions on place records.

**37. EAMENA, Endangered Archaeology in the Middle East and North Africa: [database.eamena.org](https://database.eamena.org/).**
- **Who and how big:** Oxford with Leicester and Durham. Over 338,000 site records region-wide (second-hand).
- **Access:** its policy is "as open as possible, as closed as necessary". Public access omits coordinates and condition data, because precise locations "may facilitate looting". Images and datasets are under **CC BY 4.0**, hosted on Zenodo and GitHub (second-hand; the policy page moved to eamena.site.ox.ac.uk).
- **Borrow:** **its coordinate policy, as our rule** (§9). Its Zenodo datasets are a possible CC BY source for site types and threats, without exact points.

**38. Modern Art Iraq Archive (MAIA): [artiraq.org/maia](https://artiraq.org/maia/about).**
- **What it is:** directed by Nada Shabout (University of North Texas) with the Alexandria Archive Institute and UC Berkeley. It holds images of works, "many of them now lost", from the Iraqi Museum of Modern Art in Baghdad, as well as catalogues and documents.
- **Size:** launched in February 2011 with over 700 items; **848 items** today.
- **Licence:** "a non-commercial, non-profit effort". Its "Copyright and Licensing" page returned a server error (500) today. `robots.txt` is absent (404).
- **Borrow:** the 2003 loss of modern art (Jewad Selim, Faiq Hassan, Shakir Hassan Al Said) is as much a part of the looting story as the antiquities. Link per item.

**39. Europeana: API ([search.json](https://api.europeana.eu/record/v2/search.json), demo key, today).**

| Query | All results | Openly reusable |
|---|---:|---:|
| Iraq OR Irak OR العراق | 22,295 | 14,060 |
| Baghdad OR Bagdad | 3,674 | 913 |
| Mesopotamia OR Mesopotamien OR Mésopotamie | 6,952 | 1,681 |
| Babylon OR Babylone | 6,037 | 1,446 |
| Mosul OR Mossoul OR Mossul | 1,501 | 1,261 |
| Kurdistan | 1,822 | 1,115 |
| Samarra | 1,038 | 80 |
| Basra OR Bassora | 486 | 243 |

- **What these counts are:** keyword hits, not all about Iraq. Many open "Iraq" items are 2003–2010 press photographs.
- **Screening:** the hard-block title screen and the "no photographs of identifiable detainees or victims" rule apply to every item.
- **Licence:** metadata CC0; each item has its own `edm:rights`.
- **Borrow:** filter `reusability=open`, then keep only objects and places, not news.

**40. Qatar Digital Library: [qdl.qa](https://www.qdl.qa/en/british-residency-baghdad).**
- **Access:** bot-refused today (403 "Just a moment").
- **Holdings** (second-hand): over 475,000 pages of India Office Records from the mid-18th century to 1951, with Arabic manuscripts and maps. Among them are the Baghdad Residency papers (from Harford Jones in the late 1790s), Lorimer's *Gazetteer of the Persian Gulf* and Mesopotamian files.
- **Licence:** per item. India Office pages are typically marked Open Government Licence. The copyright page says materials are owned, public domain or under Creative Commons, with commercial use needing consent (second-hand).
- **Borrow:** the British Residency and the Basra–Baghdad river trade as 18th–20th-century sources. Check each page's licence line before reuse.

**41. Google Arts & Culture: [search "Iraq"](https://artsandculture.google.com/search?q=Iraq).** It shows **6,347 items and 207 stories**, among them a British Museum story on the Iraq Scheme and a Yazidi archive (second-hand). Platform terms; link only.

**42. Iraq Heritage (UK charity): [iraqheritage.org](https://iraqheritage.org/).** A charity site with heritage listings (World Heritage, sites, holy sites), protection pages and a timeline. It hosts SBAH's copy of the Antiquities Law PDF.
- **Status:** its news is from about 2014–15, and its page shows a PHP deprecation warning. Its news list names a blocked organisation in one headline.
- **Use:** link only for the law PDF; cite SBAH as publisher.

**43. BISI, the British Institute for the Study of Iraq (Gertrude Bell Memorial): [bisi.ac.uk](https://www.bisi.ac.uk/).** Publishes the journal *Iraq* (Cambridge) and free PDFs. Among them is Oates and Oates, *Nimrud: An Assyrian Imperial City Revealed* (2001), and *New Light on Nimrud* (2008). It co-ran the Nahrein visiting scholarships and is cataloguing the Nimrud archive (second-hand).
- **Robots:** `robots.txt` allows almost all.
- **Borrow:** BISI's free monographs as citable sources. Each PDF's licence is its own.

**44. Iraqi shrine and endowment manuscript libraries (Arabic).**
- **The al-Abbas shrine centre:** its Manuscript Photography and Cataloguing Centre in Karbala reports about **a million page images** (some 6,000 manuscripts of its own library) and **106,879 titles** uploaded from more than 198 libraries, through a "digital reference of manuscript heritage" (second-hand, from an Arabic report on almerja.com).
- **Others not found online today:** the libraries of the Imam Ali shrine (Najaf) and the Husayni shrine (Karbala). From the Sunni side, the Central Endowments Library in Baghdad and the Qadiriyya library at the shrine of ʿAbd al-Qadir al-Jilani.
- **Use:** these are the richest Arabic manuscript holdings for Islamic Iraq. They are run by Shi'i shrine institutions and by the Sunni and Shi'i endowment offices; label each by its institution. The Sunni ones belong first under the museum's Sunni-default rule.
- **Also:** Iraqi university journals on IASJ (iasj.rdd.edu.iq; open PDFs, licences per journal, unverified) are the largest body of current Arabic scholarship on Iraqi history and archaeology.

**45. Wikipedia: coverage and gaps (API, today).**
- **English:**
  - no "Timeline of Iraqi history";
  - "History of Iraq" 111,169 bytes;
  - "Iraq Museum" 52,867;
  - no article on the looting of the Iraq Museum;
  - "Mosul Museum" 11,263, "Basrah Museum" 9,628, "Sulaymaniyah Museum" 13,570, "Erbil Civilization Museum" 9,157;
  - "List of museums in Iraq" 2,905 bytes; the category "Museums in Iraq" has 13 members;
  - the Kaka'i have no article of their own (only "Yarsanism", 33,139 bytes);
  - "Baghdad Eyalet" 8,441, "Basra Eyalet" 5,429, "Mosul vilayet" 7,681.
  - The English article on heritage destroyed in 2014–2017 (63,263 bytes) has a title naming the group. **Do not cite or link it**; use UNESCO, ASOR CHI and academic sources instead.
- **Arabic:**
  - "المتحف العراقي" is **300,021 bytes**, nearly six times the English;
  - "تاريخ العراق" 189,690 bytes;
  - "دار الكتب والوثائق الوطنية" 13,296;
  - "متحف الموصل" 14,351.
- **Sorani Kurdish:** "مێژووی عێراق" 44,093 bytes; "شاڵاوی ئەنفال" (the Anfal campaign) 33,666.
- **Kurmanji:** "Iraq" is 9,100 bytes and has no history article.
- **Borrow:** Arabic Wikipedia is the richest free narrative on Iraq's museums. It is a source for entity facts only (dates, names, places, recorded revision), never for prose.

**46. Gazetteers.** The iDAI.gazetteer's API lists only **79 places** under "Irak" (gazId 2283156): 31 populated places, 24 archaeological sites and 10 buildings. For comparison, Türkiye has 46,904 populated places. Pleiades (CC BY) covers ancient Mesopotamia well, and Syriaca (CC BY 4.0) the Syriac towns (general knowledge; Turkey survey).
- **Gap:** no open gazetteer joins Iraq's Ottoman *sanjaks* and *kazas*, its Mandate *liwas* and today's governorates and districts with their Arabic, Kurdish, Syriac and Turkmen names.

## 3. Patterns that work

- **A book record in two scripts and two calendars** (IJA: original-script title, LoC transliteration, Hebrew and secular dates, place, publisher, "fully imaged").
- **A site register that hides exact points** (EAMENA's public mode).
- **Community × region × type** browsing (Mesopotamia Heritage).
- **An excavation published as data** (ISAC's Diyala archive; CyArk's Nineveh records; Ur Online).
- **The life of an object** (Oracc Nimrud essays; "where it is now").
- **A curated map of letters and photographs** (Gertrude Bell Archive).
- **Testimony as a record type** (Kurdistan Memory Programme), with consent stated.
- **A building's own timeline** (Mosul's al-Nouri, al-Hadba, al-Tahera and al-Saa'a: built, damaged, rebuilt, reopened, with dates).
- **Open APIs:** Europeana, the IJA's Omeka S, eBL statistics, Oracc JSON, the Smithsonian Open Access API, the iDAI.gazetteer and the Wikipedia API.
- **Manuscripts whose originals are lost** recorded with the fate of the original (HMML/CNMO).

## 4. Contested history: how institutions present it today

The founder's decision is **labelled perspectives**: Sunni, Shi'i, Kurdish, Christian, Yazidi and academic views, each labelled and cited, with no verdict in the museum's voice. What follows is only how institutions present each topic online, from what I read. It is a starting map of whose voices exist, not museum text.

**The Ba'th state (1968–2003).**
- **The state's own record** is the Ba'th Regional Command archive. It is held as images at Hoover behind a user agreement, and the originals were returned to Iraq in 2020 (second-hand).
- **The victims' accounts** are told by the Iraq Memory Foundation (site down today) and, for Kurds, by the Kurdistan Memory Programme.
- **Perspectives:** the Ba'th party's own statements (from published documents), the Kurdish and Shi'i victims' accounts, and the academic histories that used the archive.

**Halabja and the Anfal (1986–1989).**
- **Who tells it:** the Kurdistan Memory Programme ("Story of Anfal", "Seeds of Genocide") and Sorani Wikipedia (33,666 bytes). There are memorials at Halabja and in Sulaymaniyah's former security headquarters (Amna Suraka, second-hand).
- **What it needs:** Iraqi court judgments (the Iraqi High Tribunal's Anfal case) and parliamentary or international recognitions, cited as dated events with their own labels (general knowledge; sources to gather).

**2003: the looting of the Iraq Museum and the libraries.**
- **The counts differ:**
  - SBAH: "around 15,000 items are still missing";
  - theiraqmuseum.com: "about 15,000 items including 5,000 valuable cylinder seals", "over 3,000" excavation pieces recovered;
  - press reports in 2026: "about 15,000 pieces have remained missing" (second-hand);
  - the National Library and Archives' fires (general knowledge).
- **The object record is broken:** Chicago's "Lost Treasures" database no longer answers.
- **The perspectives:** the Iraqi heritage staff's account, the US military and government accounts (for example the Bogdanos investigation; general knowledge), and the academic critiques. Each is labelled. The looting of modern art (MAIA) belongs here too.

**The Iraqi Jewish Archive's return.** The archive's own site tells it as "rescued and preserved". The US–Iraq agreement says the materials go back to Iraq. Iraqi Jewish diaspora groups argue they should not go back, and Iraqi officials argue they are national property (all second-hand). A clean case for three labelled views, dated 2003, 2014 and 2018.

**2014–2017.**
- **Who tells it:** UNESCO, the UN in Iraq, ALIPH, HMML, Penn's IHSP and the Kurdistan Memory Programme. Nearly all name the group in their text.
- **How we tell it:** under the hard block and the founder's decision, the museum tells it **only as the acts of "an armed group"**:
  - the Yazidi genocide;
  - the destruction at Mosul (the museum, the al-Nouri mosque, the libraries, the shrines);
  - the destruction at Nimrud, Hatra and Nineveh (the gates, the walls);
  - the burning of the Mosul manuscripts that CNMO had photographed;
  - and the rebuilding.
- **Sources:** UN, UNESCO, academic and heritage sources, framed on the victims and the heritage, taking only items whose titles do not name the group. Everything is rewritten in our words. Nothing is quoted from such a page where the quote would carry the name.

**Pattern across all five:** each institution presents one perspective, on its own site, in its own language. The museum's contribution is to put them **side by side**, labelled, cited and dated, in a `perspectives` block on the event record.

## 5. The gap no digital museum fills today

**No one tells Islamic Iraq, with every people of the land in the main story, as one cited museum.** Specifically:

1. **One story from the Zagros Neolithic to today.** It would run from Shanidar and Jarmo, through Sumer, Akkad, Ur III, Babylon and Assyria, the Achaemenids, Seleucids, Parthians and Sasanians, Hatra and the Lakhmids of al-Hira. Then the conquest, Kufa, Basra and Wasit, and the Abbasids, Baghdad and Samarra. Then the Buyids and Seljuks, 1258, the Jalayirids and the Turkmen dynasties, the Ottomans and Safavids, and the Mamluks of Baghdad. Then the three vilayets, the Mandate, the monarchy, the republic, the Ba'th, the wars and today.
   - **Who has what today:** the cuneiform projects stop in the 1st century, the Islamic material is scattered offline, and the modern story is split by community.
2. **The Islamic centuries as the heart, not an epilogue.** The Abbasid capital, the schools of law and theology of Baghdad and Kufa, the Nizamiyya and Mustansiriyya, the shrines of Najaf, Karbala, Kazimayn and Samarra, the tomb of ʿAbd al-Qadir al-Jilani, and the waqf libraries. Sunni sources come first, Shi'i sources labelled. Today they live in Arabic encyclopedias and shrine catalogues, not in a museum.
3. **Every community as a full strand:** Arabs (Sunni and Shi'i), Kurds, Turkmen, Assyrians and Chaldeans, Armenians, Yazidis, Mandaeans, Shabak, Kaka'i, Jews and Marsh Arabs. Each now has, at best, its own site, mostly all rights reserved. The Shabak, Kaka'i and Turkmen have almost nothing online that I found.
4. **Open licences.** Nothing Iraqi I read is openly licensed. Our CC0 data and CC BY-SA prose would be a first.
5. **Objects joined to their places.** Iraqi objects in Baghdad, Mosul, Basra, Sulaymaniyah, London, Philadelphia, Chicago, Berlin, Paris and New York, joined to their site, their excavator and their journey (excavation share, purchase, looting, return).
6. **A place layer for Iraq.** No open gazetteer joins ancient, Ottoman, Mandate and modern names and units. iDAI has 79 places for Iraq.
7. **Durability:** a Flash museum, a spammed museum domain, a dead looting database, an archive site down and a WAF-walled programme. A static museum in git outlives them.
8. **Labelled perspectives on the hard questions** (§4), which no Iraqi or foreign site offers side by side.

## 6. The strongest open sources to harvest

In order of value, each with its condition:

1. **Oracc JSON** (CC BY-SA 3.0): Assyrian and Babylonian kings, places, texts. Cite and restate; not into CC0 data.
2. **eBL and CDLI catalogue facts:**
   - CDLI's text is reusable under "fair academic practice" and eBL's licence is unverified, so they are not formal open licences.
   - Take identifiers and facts (P-numbers, proveniences, periods), never images.
   - Obey CDLI's 60-second crawl delay; prefer its GitHub dump (2022).
3. **Smithsonian Open Access (CC0) and public-domain books:**
   - Herzfeld's Samarra reports (1912, 1927) and the early excavation reports (Layard, Rassam, Koldewey, Andrae, Woolley) as published before 1931.
   - HathiTrust and the Internet Archive for the same.
   - Check each item's usage field.
4. **CC0 museum harvests:** the Met, Cleveland, the Art Institute of Chicago and others, filtered to Iraq. Also the existing Penn data at `museums/penn/` (data CC BY 4.0, images not open).
5. **Europeana** filtered to `reusability=open`: 14,060 hits for "Iraq OR Irak OR العراق". Screen titles; drop news photographs of people.
6. **EAMENA Zenodo datasets** (CC BY 4.0): site types, periods, threats. Coarse locations only.
7. **Pleiades (CC BY)** and **Syriaca (CC BY 4.0)** for ancient and Syriac places; Wikidata (CC0) for the modern frame.
8. **QDL pages marked Open Government Licence**, item by item, for the Residency and the Ottoman Gulf.
9. **US government works:** FRUS (a manifest already exists), the IJA's NARA-written descriptions (cite, do not bulk-copy; see no. 9), and US Geological Survey or Army Map Service maps.
10. **Iraqi official texts** where the law leaves them unprotected: SBAH's antiquities laws, and laws in the *Iraqi Gazette*. The 1971 Copyright Law No. 3 was amended by CPA Order 83 of 2004 to life plus 50 years ([WIPO Lex](https://www.wipo.int/wipolex/en/legislation/details/6170), second-hand via Wikimedia Commons). Its Article 6 lists unprotected works; read it before relying on it.

## 7. Sources to cite by link only

| Source | Why link only |
|---|---|
| SBAH, *Sumer*, *Al-Maskukat* | No licence stated; journal articles under authors' copyright |
| theiraqmuseum.com | Operator not named; not official |
| Virtual Museum of Iraq (CNR) | Flash; no licence |
| Mosul Museum partners (WMF, Louvre, Smithsonian, French ministry) | Per-partner terms |
| Slemani Museum | "© 2026 Trustees of the Slemani Museum" |
| Iraqi National Library and Archives | No licence; OPACs not to be scraped |
| Iraqi Jewish Archive | No rights statement; `ai-train=no, use=reference`; personal data |
| Hoover Ba'th records, Iraq Memory Foundation | User agreement; personal data |
| Kurdistan Memory Programme | All rights reserved; testimonies of the living |
| Zheen, Kurdish Heritage Institute, Exeter DAME | Terms unread; check per item |
| British Museum, Ur Online, Penn images | NC (BM); non-commercial (Penn); bot-refused or down |
| ETCSL | NC (OTA XML) |
| Gertrude Bell Archive scans | Fees and credit; ask before bulk |
| HMML / vHMML | No redistribution; `ai-train=no`; ClaudeBot disallowed |
| Mesopotamia Heritage, Diarna, CyArk | All rights reserved; precise coordinates |
| MAIA | Non-commercial; licence page down |
| Arab Image Foundation, EAP | Unreachable or WAF; terms unverified |
| Google Arts & Culture, ALIPH, UNESCO pages | Platform or per-item terms |
| al-Abbas shrine centre and other shrine and endowment libraries | Terms unverified; label each institution |

## 8. Partnerships the founder might consider

Contact is outward-facing and the founder's decision; none has been made. The candidates, from the strongest case:

1. **SBAH**, for open web publication of *Sumer* and *Al-Maskukat* with a clear licence, and a site list at governorate precision.
2. **The Slemani Museum and the KRG antiquities directorates**, for venue and collection records in English and Kurdish.
3. **Exeter's DAME with Zheen and the Kurdish Heritage Institute**, for openly licensed Kurdish primary sources.
4. **Oracc and eBL**, for open-data alignment: identifiers, and a CC0 facts layer if they agree.
5. **EAMENA**, to align site ids and our coarse-coordinate rule with theirs.
6. **The Iraqi Jewish Archive**, to clarify its rights statement and who runs the new site.
7. **HMML and CNMO**, for metadata of Iraqi manuscripts whose originals are lost.
8. **Newcastle's Gertrude Bell Archive**, for permission to reuse Bell's out-of-copyright photographs at good resolution.
9. **MAIA**, for the lost modern art of 2003.
10. **The al-Abbas shrine manuscript centre and the Sunni Endowment libraries**, for catalogue metadata of Islamic manuscripts. Each would be labelled by its institution.

## 9. Sensitive areas

- **Looting and trafficked antiquities.** Site looting since 1991, and above all after 2003, has fed a market abroad. Record returns (repatriations from the United States and elsewhere; general knowledge, to be sourced) as dated events, with the receiving and sending institutions named.
  - Use ICOM's Red List for Iraq and the INTERPOL database as references (general knowledge; not read today).
  - **Never** publish findspots, depths or coordinates of unexcavated tells. Never publish dealer or collector leads that could make the museum a shopping list.
- **The 2003 museum looting.** Give the numbers with their sources (SBAH "around 15,000 … still missing"; others differ) in a `perspectives` block, not one number in the museum's voice. Recover the "Lost Treasures" object list from its archive before relying on it.
- **The destruction of 2014–2017, without naming the group.**
  - Write "an armed group", "militants", "the occupation of Mosul (2014–2017)".
  - Build from UN, UNESCO, ALIPH, ASOR CHI and academic sources.
  - Screen every title with the `BLOCKED` pattern of `scripts/must_not_miss.py`; record only counts of what was dropped.
  - Do not use the English Wikipedia article whose title names the group. Do not quote any page whose quoted words name it.
  - Do not reproduce propaganda images of the destruction, or describe them shot by shot. Show the place before and after, from heritage photography.
- **Mass graves.**
  - **Which:** the Anfal, the 1991 uprisings, the camps of the Ba'th years, Sinjar and Speicher (general knowledge).
  - **How to record them:** events with the cited counts of the identifying bodies. The UN team that investigated 2014–2017 crimes is general knowledge; its status today is unverified.
  - **No photographs** of the dead or of exhumations. Coordinates at district level at most. `human_remains: true` where the record says so.
- **Minorities at risk.** Yazidis, Christians (Chaldean, Assyrian, Syriac, Armenian), Mandaeans, Shabak, Kaka'i, Turkmen and the last Jews.
  - **No living people:** no personal records of living people or their parents (the IJA's school rosters, the Ba'th files, testimony databases), and no faces of the living.
  - **Community terms:** each community's religion is described in its own terms, labelled.
  - **Disputed territories:** the land between Baghdad and Erbil has ownership and jurisdiction claims that are recorded as perspectives, never settled.
- **Where to give only coarse coordinates:**
  - unexcavated and looted tells;
  - village churches, monasteries and shrines in the Nineveh Plains and Sinjar;
  - Yazidi, Mandaean, Kaka'i and Shabak holy places outside towns;
  - Jewish sites and cemeteries;
  - mass graves;
  - and any site that EAMENA or SBAH does not publish.

  Give the district or village, not the point, following EAMENA's model. Mesopotamia Heritage's precise pins show what not to copy.
- **Pictures of prophets and Companions.** Shi'i devotional posters and shrine art in Najaf, Karbala and Kazimayn often depict ʿAli, Hasan and Husayn. Keep such records, mark them `image_withheld: "depicts-prophet-or-companion"`, and download no image. Some Jewish and Christian shrine art depicts prophets (Ezekiel, Jonah, Daniel); treat it the same.

## 10. Things to avoid

- **Branding:** never use SBAH's, the Ministry's, the KRG's, a museum's or a shrine's name, logo or colours, and never look like an official Iraqi site.
- **Images:** none from Iraqi state or museum sites, the BM (NC), Penn (non-commercial), HMML, KMP, Mesopotamia Heritage, Diarna, CyArk, MAIA, the AIF or GA&C. Only CC0, public domain or whitelisted images, credited.
- **Licence mixing:** CC BY-SA (Oracc), CC BY (EAMENA, Pleiades, Syriaca, Penn data) and OGL (QDL) material cannot be poured into CC0 `data/`. Cite, restate facts, keep ids.
- **AI-reservation signals:** the IJA, HMML, vHMML and the BM signal `ai-train=no` and disallow ClaudeBot. Fable's build must not crawl them; read individual pages for citation only.
- **Dead and hijacked links:** friendsofbasrahmuseum.org.uk, the old ISAC Lost Treasures URL, iraqmemory.org and the CNR Flash museum. The build's link check should flag content drift, not only 404s.
- **Unverified figures:** check these before publication:
  - the Iraq Museum's "over 2,000,000";
  - the 15,000 missing;
  - Zheen's 700,000 photographs;
  - KHI's holdings;
  - the al-Abbas centre's million images;
  - ALIPH's project counts;
  - the JCHI's 297 and 30;
  - UNESCO's 124 or 143 houses;
  - the BM Scheme's figures;
  - the AIF's counts;
  - the Mosul Museum's opening date.
- **Designated organisations:** the hard block applies in full. Nothing in this survey names or links one. None of the projects surveyed is by or sympathetic to one. Pages whose body names one are flagged above for screening.

## 11. Open checks for a browser session

- **The Mosul Cultural Museum:** has it reopened in 2026, and when?
- **The Iraq Museum:** is there an official site or virtual tour (SBAH Arabic pages, Facebook)? Is the 2017 3D project public?
- **ISAC's Lost Treasures from Iraq:** its new address or archived copy, and its record count.
- **The Iraqi Jewish Archive:** who runs ijarchive.org, its rights statement, and the current custody status.
- **Bot-refused or unreachable sites:**
  - the British Museum (Iraq Scheme and collection licence);
  - the Qatar Digital Library (Iraq holdings count);
  - EAP (all Iraq projects and their licences);
  - UNESCO (Revive the Spirit of Mosul page, and Iraq's World Heritage list, six properties by general knowledge: Hatra, Ashur, Samarra, Erbil Citadel, the Ahwar, Babylon);
  - Ur Online;
  - the Arab Image Foundation;
  - TAARII;
  - the Kurdish Textile Museum;
  - the French ministry's Mosul and Nineveh Plains exhibitions.
- **Licences:**
  - Exeter DAME item terms;
  - eBL's Zenodo dataset;
  - vHMML's data-portal metadata;
  - CyArk Open Access for the Nineveh records;
  - MAIA's copyright page;
  - IASJ journals.
- **Islamic manuscripts:** online catalogues of the Imam Ali and Husayni shrine libraries, the Central Endowments Library and the Qadiriyya library.
- **The KRG:** does the General Directorate of Antiquities have a site register?
- **Iraqi copyright:** Article 6 of Law No. 3 of 1971 (unprotected works), from WIPO Lex.
