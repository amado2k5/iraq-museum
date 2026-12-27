# I-04 · States, rulers, persons, events and works

| | |
|---|---|
| Museum | The Catchline, the museum of Iraq (`amado2k5/iraq-museum`) |
| Needs | I-03; E-03 |
| May run beside | I-08; both write `ingest/order.json` (“Files that several orders write”) |
| Model | Sonnet |
| Size | Measured on 27 December 2026 in `index/must-not-miss/`: 96 states and dynasties, 1,802 ruler rows, 1,480 persons, 624 events, 84 works, 784 buildings and sites. `contracts/wikidata.md` expects for Iraq 12,054 records: 8,441 persons, 1,132 events, 793 groups, 608 topics, 594 monuments, 215 works, 131 states, 103 objects, 37 holders |
| Second reader | yes: the whole join report, the dropped names, and a sample of 200 persons against their items |

## Goal

The museum knows who ruled from each seat, who lived here, what happened and what was written, with dates and relations. A visitor can walk from a king to a city, a father, a battle or a building.

## Read

- The engine's `contracts/wikidata.md`, whole; `docs/engineering/03-data-and-ingest.md`, sections 6a and 7; `tools/ingest/lib/states.ts` and `tools/ingest/lib/leftout.ts`.
- `docs/engineering/05-editorial-frames.md`, sections 2 and 3.
- “Run an import”, “Records by hand”, “The shared subjects” and “Nobody can read who was left out” of this folder's README.

## Inputs

- Manifest source `wikidata`: 83 files `entities`, 7 `entities-extra`, 2 `labels` (all `cc0`); the compact file of 44,490 items and the check lists in `index/must-not-miss/`. A ruler row with `linked_by` was found only in the words of a page: it is a lead, checked against a source before a page calls the person a ruler (queens are often wives, some “rulers” were governors); a key `region:<id>` stands for a name that a state shares with a region.
- Schema files to write: `schema/states.json`, `schema/rulers.json`, `schema/values.json`, `schema/names-guard.json`, `schema/own-voice.json`, `schema/living.json` (its `born_from` 1916 stays), `schema/first-rank.json`, `schema/picture-links.json`.
- Record classes made: `state`, `person`, `event`, `work`, `group`, `topic`, `monument`, `holder`. Examples in `data/person/selected-samarra-00.jsonl`, `data/state/selected-samarra-00.jsonl`, `data/monument/selected-samarra-00.jsonl`, `data/event/selected-samarra-00.jsonl`. The slice has no `group`, `work` or `topic`: see the engine's `docs/engineering/02-architecture.md`, section 5, and `fixture/data/group/test-00.jsonl`, `fixture/data/work/test-00.jsonl`, `fixture/data/topic/test-00.jsonl`.
- **Other files that this order writes:** `ingest/selected/shared.json`, `ingest/wikidata.json`, two steps of `ingest/order.json`, `site/promises.json`, `docs/work-orders/proof/I-04-must-not-miss.md`, `docs/work-orders/proof/I-04-reader.md`.
- Not to be touched: a record with `own: "im"`; the seven types of `schema/wikidata-types.json` that I-02 wrote.

## Steps

1. `node .engine/bin/museum.ts private:check --on <today>`.
2. **The shared subjects first.** Write `ingest/selected/shared.json`, in the shape of “Records by hand”, with these 23 records, letter by letter, and its step `{ "name": "shared", "run": "selected", "stage": "im", "list": "shared" }` behind `im` in `ingest/order.json`: so the step `wikidata` joins them and makes none again. If I-03 brought `state/rashidun-caliphate`, leave that row out. What stands behind the arrow is no part of the row: it is the article of the English Wikipedia in which the `tie` is read first.

   ```
   {"id":"event/campaign-of-alexander-the-great","kind":"expedition","label":"Campaign of Alexander the Great","desc":"The march of Alexander of Macedon against the Persian king, from 334 to 323 BCE.","tie":"The army of Alexander won the battle of Gaugamela in the north of this land in 331 BCE.","imp":3}   ← Battle of Gaugamela
   {"id":"person/alexander-the-great","kind":"person","label":"Alexander the Great","desc":"The king of Macedon who ended the rule of the Persian kings; he lived from 356 to 323 BCE.","tie":"He died at Babylon in 323 BCE.","imp":3,"ext":{"wikidata":{"id":"Q8409","line":"<path>"}}}   ← Alexander the Great
   {"id":"state/achaemenid-empire","kind":"empire","label":"Achaemenid Empire","desc":"The empire of the Persian kings from Cyrus to Darius III.","tie":"Babylon belonged to the Persian kings from 539 BCE.","imp":3,"ext":{"wikidata":{"id":"Q389688","line":"<path>"}}}   ← Neo-Babylonian Empire
   {"id":"state/ayyubids","kind":"sultanate","label":"Ayyubids","desc":"The house of Saladin, whose members ruled in Egypt, Syria and beyond.","tie":"Saladin was born at Tikrit on the Tigris.","imp":3,"own":"egypt","ext":{"wikidata":{"id":"Q180114","line":"<path>"}}}   ← Saladin
   {"id":"state/ebla","kind":"city-state","label":"Ebla","desc":"A city of the third and second millennium BCE, at Tell Mardikh in Syria.","tie":"Tablets of Ebla name the city of Kish.","imp":3,"own":"syria"}   ← Ebla
   {"id":"state/great-seljuks","kind":"sultanate","label":"Great Seljuks","desc":"The Turkish sultans who ruled Iran, Iraq and lands beside them from the eleventh century.","tie":"The Seljuk ruler Tughril came to Baghdad in 1055.","imp":3,"ext":{"wikidata":{"id":"Q3708255","line":"<path>"}}}   ← Tughril I
   {"id":"state/hamdanids","kind":"dynasty","label":"Hamdanids","desc":"An Arab family that ruled at Mosul and at Aleppo in the tenth century.","tie":"The Hamdanids ruled at Mosul.","imp":3,"own":"syria","ext":{"wikidata":{"id":"Q837187","line":"<path>"}}}   ← Hamdanid dynasty
   {"id":"state/ilkhanate","kind":"empire","label":"Ilkhanate","desc":"The state of the Mongol ruler Hulagu and his heirs in Iran and Iraq.","tie":"The army of Hulagu took Baghdad in February 1258.","imp":3}   ← Siege of Baghdad
   {"id":"state/jalayirids","kind":"sultanate","label":"Jalayirids","desc":"The rulers of Baghdad and Tabriz after the Ilkhans.","tie":"The Jalayirids ruled from Baghdad.","imp":3,"ext":{"wikidata":{"id":"Q866716","line":"<path>"}}}   ← Jalayirid Sultanate
   {"id":"state/mari","kind":"kingdom","label":"Mari","desc":"A kingdom on the middle Euphrates in the third and second millennium BCE.","tie":"Hammurabi of Babylon took Mari.","imp":3,"own":"syria"}   ← Mari, Syria
   {"id":"state/mitanni","kind":"kingdom","label":"Mitanni","desc":"A kingdom of the second millennium BCE in the north of Syria and Mesopotamia.","tie":"Assur was for a time under the kings of Mitanni.","imp":3,"own":"syria","ext":{"wikidata":{"id":"Q178665","line":"<path>"}}}   ← Mitanni
   {"id":"state/ottoman-empire","kind":"empire","label":"Ottoman Empire","desc":"The empire of the house of Osman, which ruled from Istanbul after 1453.","tie":"Ottoman governors sat at Baghdad, Mosul and Basra until the First World War.","imp":3,"own":"turkey","ext":{"wikidata":{"id":"Q12560","line":"<path>"}}}   ← Ottoman Iraq
   {"id":"state/palmyra","kind":"kingdom","label":"Palmyra","desc":"The city of Palmyra in the Syrian desert and its short-lived kingdom of the third century.","tie":"Merchants of Palmyra traded with the cities of the lower Tigris.","imp":3,"own":"syria"}   ← Palmyra
   {"id":"state/rashidun-caliphate","kind":"caliphate","label":"Rashidun Caliphate","desc":"The rule of the first four caliphs after the Prophet Muhammad, from 632 to 661.","tie":"The caliph Ali ruled from Kufa.","imp":3,"own":"im","ext":{"wikidata":{"id":"Q12490507","line":"<path>"}}}   ← Kufa
   {"id":"state/roman-empire","kind":"empire","label":"Roman Empire","desc":"The empire that was ruled from Rome.","tie":"Roman armies besieged Hatra and took Ctesiphon.","imp":3,"ext":{"wikidata":{"id":"Q2277","line":"<path>"}}}   ← Hatra
   {"id":"state/safavids","kind":"empire","label":"Safavids","desc":"The shahs of the Safavid house, who ruled Iran from 1501.","tie":"The Safavids held Baghdad from 1508 to 1534.","imp":3,"ext":{"wikidata":{"id":"Q161205","line":"<path>"}}}   ← Baghdad
   {"id":"state/seleucid-empire","kind":"empire","label":"Seleucid Empire","desc":"The kingdom of Seleucus, a general of Alexander, and of his heirs.","tie":"Seleucus I founded Seleucia on the Tigris.","imp":3,"own":"turkey","ext":{"wikidata":{"id":"Q93180","line":"<path>"}}}   ← Seleucia
   {"id":"state/timurids","kind":"empire","label":"Timurids","desc":"The house of Timur, who ruled from Samarkand.","tie":"Timur took Baghdad in 1401.","imp":3,"ext":{"wikidata":{"id":"Q20737645","line":"<path>"}}}   ← Siege of Baghdad (1401)
   {"id":"state/ugarit","kind":"kingdom","label":"Ugarit","desc":"A kingdom on the coast of Syria in the second millennium BCE.","tie":"Scribes at Ugarit wrote in Akkadian, the language of Babylonia and Assyria.","imp":3,"own":"syria"}   ← Ugarit
   {"id":"state/umayyad-caliphate","kind":"caliphate","label":"Umayyad Caliphate","desc":"The caliphs of the house of Umayya, who ruled from Damascus from 661 to 750.","tie":"Umayyad governors ruled this land from Kufa, Basra and Wasit.","imp":3,"own":"syria","ext":{"wikidata":{"id":"Q8575586","line":"<path>"}}}   ← Wasit
   {"id":"state/urartu","kind":"kingdom","label":"Urartu","desc":"A kingdom around Lake Van in the first millennium BCE.","tie":"Kings of Assyria made war on Urartu.","imp":3,"own":"turkey"}   ← Urartu
   {"id":"state/yamhad","kind":"kingdom","label":"Yamhad","desc":"A kingdom with its seat at Aleppo in the early second millennium BCE.","tie":"Kings of Yamhad were allies of Hammurabi of Babylon.","imp":3,"own":"syria"}   ← Yamhad
   {"id":"state/zengids","kind":"dynasty","label":"Zengids","desc":"A family of rulers at Mosul and Aleppo in the twelfth and thirteenth centuries.","tie":"The Zengids ruled at Mosul.","imp":3,"own":"syria","ext":{"wikidata":{"id":"Q189545","line":"<path>"}}}   ← Zengid dynasty
   ```

   You add to each: `names` in Arabic, `start` and `end` where a source gives them, `src` with the article and its revision, and the marks `s`. `<path>` is the file of the item: `zgrep -l '"title": "Q12560"' "$MUSEUM_RAW"/wikidata/entities*/*.gz` (with the space after the colon). A row without `ext` has no item in the harvest: no number is typed for it. If the source says a tie otherwise, write what the source says.
3. **`schema/states.json`: every state, dynasty and era of the harvest stands in one of five lists.** Rows of `line`, `dynasties` and `eras` are `[record id, Q number, label]`; `others` has a fourth cell, the tie; `out` is `[Q number, label, reason]`. The label is the English label of the item, letter by letter, or the run stops; an item without one has `""`. The page of a shared subject shows the label of the registry: a row in `labels` of `schema/record-fixes.json`. There are no years in the file.
   - `line`: `["state/sumer", "Q35355", "Sumer"]`; `["state/akkad", "Q4461035", "Akkadian Empire"]`; `["state/ur", "Q723587", "Third Dynasty of Ur"]`; `["state/old-babylonian-empire", "Q733897", "Old Babylonian Empire"]`; `["state/assyria", "Q41137", "Assyrian Empire"]`; `["state/babylon", "Q47690", "Babylonia"]`; `["state/neo-babylonian-empire", "Q624887", "Neo-Babylonian Empire"]`; `["state/parthian-empire", "Q1986139", "Parthian Empire"]`; `["state/sasanian-empire", "Q83891", "Sasanian Empire"]`; `["state/abbasid-caliphate", "Q12536", "Abbasid Caliphate"]`; `["state/buyid-dynasty", "Q273874", "Buyid dynasty"]`; `["state/qara-qoyunlu", "Q324470", "Qara Qoyunlu"]`; `["state/aq-qoyunlu", "Q555994", "Aq Qoyunlu"]`; `["state/mamluk-rule-in-iraq", "Q6745731", "Mamluk rule in Iraq"]`; `["state/british-mandate-for-iraq", "Q146720", "Mandatory Iraq"]`; `["state/kingdom-of-iraq", "Q149805", "Kingdom of Iraq"]`; `["state/first-republic-of-iraq", "Q3041595", "First Republic of Iraq"]`; `["state/second-iraqi-republic", "Q132690253", "Second Iraqi Republic"]`; `["state/coalition-provisional-authority", "Q965174", "Coalition Provisional Authority"]`; `["state/iraq", "Q796", "Iraq"]`.
   - `dynasties`: `["state/uqaylid-dynasty", "Q1760404", "Uqaylid dynasty"]`; `["state/early-kassite-rulers", "Q5326679", "Early Kassite rulers"]`; `["state/sargonid-dynasty", "Q2224891", "Sargonid dynasty"]`; `["state/chaldean-dynasty", "Q105081246", "Chaldean dynasty"]`; `["state/hashemites", "Q1774915", "Hashemites"]`.
   - `eras`: `["state/ubaid-period", "Q245156", "Ubaid period"]`; `["state/uruk-period", "Q731494", "Uruk period"]`; `["state/jemdet-nasr-period", "Q428101", "Jemdet Nasr period"]`; `["state/early-dynastic-period", "Q716742", "Early Dynastic period"]`; `["state/isin-larsa-period", "Q13577667", "Isin-Larsa period"]`.
   - `others`, each with the tie, which is read in its article: `["state/lagash", "Q207330", "Lagash", "a city state of the south; its city is also `place/lagash`"]`; `["state/sealand", "Q1977088", "Sealand", "a kingdom of the marshes"]`; `["state/characene", "Q1062946", "Characene", "its city Charax lay on the lower Tigris"]`; `["state/kingdom-of-araba", "Q6412538", "Kingdom of Araba", "its kings sat at Hatra"]`; `["state/lakhmids", "Q943191", "Lakhmids", "their seat was al-Hira"]`; `["state/adiabene", "Q149747", "Adiabene", "its city was Erbil"]`; `["state/subartu", "Q2096441", "Subartu", "a land north of Babylonia in the tablets"]`; `["state/bahdinan", "Q799040", "Bahdinan", "its seat was Amedi"]`; `["state/arab-federation", "Q146713", "Arab Federation", "the union of Iraq and Jordan in 1958"]`; `["state/sheikhan-principality", "Q131919857", "Sheikhan principality", "a principality in the north"]`; `["state/middle-assyrian-empire", "Q12642600", "Middle Assyrian Empire", "ruled from Assur"]`; `["state/neo-assyrian-empire", "Q10914393", "Neo-Assyrian Empire", "ruled from Kalhu, Dur-Sharrukin and Nineveh"]`; the 14 states of step 2 that have an item, each with its `tie` and the label of the harvest: `["state/achaemenid-empire", "Q389688", "Achaemenid Empire"]`; `["state/ayyubids", "Q180114", "Ayyubid dynasty"]`; `["state/great-seljuks", "Q3708255", "Seljuk dynasty"]`; `["state/hamdanids", "Q837187", "Hamdanid dynasty"]`; `["state/jalayirids", "Q866716", "Jalayirid Sultanate"]`; `["state/mitanni", "Q178665", "Mitanni"]`; `["state/ottoman-empire", "Q12560", "Ottoman Empire"]`; `["state/rashidun-caliphate", "Q12490507", "Rashidun Caliphate"]`; `["state/roman-empire", "Q2277", "Roman Empire"]`; `["state/safavids", "Q161205", "Safavid dynasty"]`; `["state/seleucid-empire", "Q93180", "Seleucid Empire"]`; `["state/timurids", "Q20737645", "Timurid dynasty"]`; `["state/umayyad-caliphate", "Q8575586", "Umayyad Caliphate"]`; `["state/zengids", "Q189545", "Zengid dynasty"]`; and, with the flag of step 5, `["state/kurdish-state-1918-1919", "Q106391158", "Kurdish state (1918–1919)"]`; `["state/kingdom-of-kurdistan", "Q149832", "Kingdom of Kurdistan"]`.
   - `out`, 48 rows: `["Q705904", "Seleucid dynasty", "the family; the state is `state/seleucid-empire`"]`; `["Q4437641", "Abbasids", "the family; the state is `state/abbasid-caliphate`"]`; `["Q12229205", "Uyunid Emirate", "eastern Arabia: another land"]`; `["Q5740166", "Abbasid Caliphate of Cairo", "the caliphs of Cairo: another land"]`; `["Q4116181", "Jabrids", "eastern Arabia: another land"]`; `["Q56376885", "Bani Khalid Emirate", "eastern Arabia: another land"]`; `["Q111822288", "Second Bani Khalid Emirate", "eastern Arabia: another land"]`; `["Q11767", "Mesopotamia", "a region: it is a place"]`; `["Q444641", "Dulaim", "a tribe, no state"]`; `["Q2704114", "Mutayr", "a tribe, no state"]`; `["Q3827613", "Harb (tribe)", "a tribe, no state"]`; `["Q4702306", "Al-Bu Nasir", "a tribe, no state"]`; `["Q5686295", "Malekshahi Kurdish tribe", "a tribe, no state"]`; `["Q6441874", "Şêxbizin (tribe)", "a tribe, no state"]`; `["Q6917604", "Becwanî", "a tribe, no state"]`; `["Q6926109", "Brûkan", "a tribe, no state"]`; `["Q6928134", "Bîdrî", "a tribe, no state"]`; `["Q6928797", "Bûgon", "a tribe, no state"]`; `["Q6935061", "Delo", "a tribe, no state"]`; `["Q6938727", "Dizeyî", "a tribe, no state"]`; `["Q6952060", "Gergerî", "a tribe, no state"]`; `["Q6952551", "Gewdan", "a tribe, no state"]`; `["Q6998330", "Mîran", "a tribe, no state"]`; `["Q7022851", "Qasimlû", "a tribe, no state"]`; `["Q7028067", "Qerçor", "a tribe, no state"]`; `["Q7029664", "Qiliçan", "a tribe, no state"]`; `["Q7045746", "Sarlî", "a tribe, no state"]`; `["Q7058821", "Surchi", "a tribe, no state"]`; `["Q7065648", "Tirkan", "a tribe, no state"]`; `["Q8071867", "Zikirti", "an ancient people of Iran, no state"]`; `["Q11908102", "Shayban", "a tribe, no state"]`; `["Q11926991", "", "a tribe, no state"]`; `["Q11946366", "", "no label in any language: nobody can say what it is"]`; `["Q11946377", "", "a tribe, no state"]`; `["Q12193211", "", "a tribe, no state"]`; `["Q13176471", "Zêbarî", "a tribe, no state"]`; `["Q16160998", "Al-Ubaid", "a tribe, no state"]`; `["Q21076435", "", "a tribe, no state"]`; `["Q104900495", "Al Janabiyoon", "a tribe, no state"]`; `["Q109998980", "Hababa", "a tribe, no state"]`; `["Q139549019", "", "a tribe, no state"]`; `["Q142109712", "", "a tribe, no state"]`; `["Q142395750", "Al-Juhaish", "a tribe, no state"]`; `["Q7066974", "Torinî", "a family, no state"]`; `["Q12194605", "Hashemite dynasty of Iraq", "a list article"]`; `["Q17145636", "Hakim family", "a family, no state"]`; `["Q104782566", "Al-Shahristani family", "a family, no state"]`; `["Q136512359", "Al-Muhammad (Al-Jarba)", "a family, no state"]`.

   A tribe with an article of its own may be a `group`; it is no state. After the plan the importer names every state that stands in no list: put each into one.
4. **`schema/rulers.json`.** These offices make a ruler; each was found in the harvest with the number of its statements:
   | `wikidata` | Label in the harvest | `of` | Statements |
   |---|---|---|---|
   | Q28124026 | King of Assyria | `state/assyria` | 116 |
   | Q28541943 | Abbasid caliph | `state/abbasid-caliphate` | 60 |
   | Q28089939 | Seleucid ruler | `state/seleucid-empire` | 56 |
   | Q28132899 | King of Babylon | `state/babylon` | 38 |
   | Q28108903 | emperor of the Sasanian Empire | `state/sasanian-empire` | 30 |
   | Q28107706 | King of Characene | `state/characene` | 20 |
   | Q3254084 | King of Iraq | `state/kingdom-of-iraq` | 3 |

   `generic_offices`, which count only with a statement that names the state (P1001): King of Kings Q938153 (19), king Q12097 (22), Amir Q166382 (57), Lugal Q854642. Governors and viziers become `held_office` and never a rule: vizier Q85813391 (56) and Q175240 (51), Governor of Kufa Q99482844, Governor of Basra Q20390992, Wali of Baghdad Q70495680 (2), Wali of Mosul Q127874347 (1), Seleucid Satrap Q19289629 (9). `id` is `office/` and the label in small letters with hyphens. Offices of the present (Prime Minister of Iraq Q1476165, President of Iraq Q889817) are not in the list: only the test of the living brings such a person in, and a page under a frame alone tells of a rule since 1968. `about_dates`: `qualifier` P1480, and in `values` the items that the run names, after you read each label. `ruler_of`, `words` and `houses`: the slice's rows, and the seven states of the table.
5. **The flag `contested`** comes from `contested` of `ingest/wikidata.json` (persons, events, states, groups) and of `ingest/places.json` (places): rows `["Q…","label as it stands in the data","reason"]`. A wrong label stops the run. A flagged record has no page of its own until its frame is written and read, and **no later order takes the flag away**. The reason is the first words of the row of the frames.
   - Ba'th years: 1979–1980 Shia uprising in Iraq Q90723868; 1999 Shia uprising in Iraq Q12195207; Iraqi–Kurdish conflict Q6068230. Halabja and the Anfal: Halabja massacre Q579179; Anfal campaign Q529723. The war with Iran: Iran–Iraq War Q82664.
   - Kuwait, 1991, the marshes: Iraqi invasion of Kuwait Q856650; Gulf War Q37643; 1991 Iraqi uprisings Q760002; 1991 uprising in Sulaymaniyah Q4587297; Draining of the Mesopotamian Marshes Q5305560.
   - 2003 and after: Iraq War Q545449; 2003 invasion of Iraq Q107802.
   - 1933, 1941, 1950 to 1951: Simele massacre Q1481878; Farhud Q2352263; 1941 Iraqi coup d'état Q641205; and Battle of Dayrabun Q119348563, 1935 Yazidi revolt Q4563672, Anglo-Iraqi War Q696848, 1959 Mosul Uprising Q12203911.
   - Kirkuk and the disputed lands: Kurdish state (1918–1919) Q106391158, Kingdom of Kurdistan Q149832, the governorate of Kirkuk Q193268 (in `ingest/places.json`).
   - **And by rule:** every other event of the harvest from 1968 or later of the kinds war, battle, siege, bombardment, massacre, raid, revolt, protest, military-operation, occupation and expulsion that the plan shows as a record: its Q number and its label as the plan prints it. The import brings the class, and the engine leaves out what it must: nobody lists what has no record, in no file and no message. Run `node .engine/bin/museum.ts check safety` after the rows are written.
6. `schema/first-rank.json`: `person`, `event` and `monument` get the slug of every one that stands under “Names that must have a page” in I-10 to I-19l and I-20 to I-24 and whose item has 25 sitelinks or more in the compact file. The engine gives importance 1 to these alone. For each write an entry under `none` of `schema/picture-links.json`, which is a list: `{"id":"person/…","why":"No picture has passed its look yet."}`, until I-06 has its picture.
7. Write `ingest/wikidata.json`: `{"v":1,"max_records":80000,"aliases":{"en":8,"other":4},"imp":[40,10],"person_needs":["enwiki","arwiki","office"],"living_needs":["must-not-miss","imp-1","imp-2"],"patterns":true,"keep":[],"leave_out":[],"contested":[…]}`. The 16 elections among the events are not imported: the kind `election` goes into the skipped types as `contracts/wikidata.md` says. Add the step `wikidata` behind `shared`. Plan, compare with 12,054, import. 316 records concern copied records of islam.museum: they are joined, never made twice.
8. **The seat of a king of Assyria.** A bare year goes to the shortest seat that holds it, so a king of Assur of 1300 BC would stand under Dur-Kurigalzu. For every person, event, monument and work of Assyria before 878 BC write the edge `["in_period","period/assur"]` through `rels` of `schema/record-fixes.json`, and for those from 878 to 612 BC `period/kalhu-dur-sharrukin-and-nineveh`. The same for Shamshi-Adad I Q254523, Tukulti-Ninurta I Q299013 and the other kings of the office Q28124026.
9. **Settled names and plain words.** The check `own-voice` refuses 16 words in the museum's own voice, also in a label. Write `schema/own-voice.json` of the museum:

   ```json
   {"names":[
     {"name":"Liberation Square","why":"the official name of the square in Baghdad"},
     {"name":"Medal of Revolution of 14 July 1958","why":"the official name of the medal of the Republic of Iraq"},
     {"name":"genocide of the Yazidis","why":"the words of the museum's frames, section 2: as UN bodies found it"}
   ]}
   ```

   An event has no settled name of this sort. Its label gets plain words by a row in `labels` of `schema/record-fixes.json`: who did what, where, when, the years read in the item. The first ones: Abbasid Revolution Q5933860 becomes “The Abbasids overthrow the Umayyads”; Zanj Rebellion Q759988 “The revolt in the salt marshes, 869 to 883”; Iraqi 14 July revolution Q2988530 “Officers overthrow the monarchy, 14 July 1958”; Ramadan Revolution Q2578241 “The government is overthrown, 8 February 1963”; 17 July Revolution Q4120226 “The Ba'th party takes power, 17 July 1968”; Qarmatian invasion Q111329728 “The Qarmatians enter Iraq”; 1941 Iraqi coup d'état Q641205 “Officers take the government, April 1941”; neolithic revolution Q180548 “The first farming”. Then `node .engine/tools/check/own-voice.ts` writes the list of the labels that still wait: work through it in the same way.
10. **Values and names.** `occupation.known` of `schema/values.json` gets every value that the run prints as new and that is a plain word for a trade or an office; a word that judges is left out. `names-guard.json`: `insults` and `slurs` get the names given by others that `docs/engineering/05-editorial-frames.md` lists in the row “Each community of the land”; the run prints the names it caught, and the second reader looks at each. Two readers look at every `no-depiction` mark that the run sets by a word alone, before the flags are locked.
11. Read `ingest/reports/joins.md` whole. Write `docs/work-orders/proof/I-04-must-not-miss.md`: each state and each work of the lists with its record or the reason; each person and event **that has a record**; and one number for the persons and events that have none, without a reason. The sample of the second reader goes into `docs/work-orders/proof/I-04-reader.md`.
12. **`site/promises.json`:** the families `event`, `work`, `group` and `topic` come in, each as `"event": "/event/"`, when the build makes pages of them.
13. Second reader, repair in the settings, then the end of “Run an import”.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- A member or a leader known only as such of an organisation that the hard block covers has no record. The report says one number for all that is left out.
- An event of the kinds `massacre`, `expulsion`, `persecution` or `famine` has a record and no text until its frame's order writes it. Its label uses the museum's words, by a row in `labels` of `schema/record-fixes.json`: “The attack on Halabja, 16 March 1988”; “The Anfal campaign, 1988”; “Simele, August 1933”; “The Farhud, 1 and 2 June 1941”; “The genocide of the Yazidis, from August 2014”.
- `state/ur` rests on the Third Dynasty of Ur Q723587. The registry gives Q5699 beside this id, which is the city; the city is `place/ur`.
- Relations of kin of persons who may be living are dropped.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- two rulers hold one office in the same years and both statements have a source;
- an item is a party or a movement that a court or a list has banned: write its number, not its name.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py shared I-04` | 34 subjects, 0 faults: each has its record, with the right `own` |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/I-04-must-not-miss.md 180` | a row for each of the 96 states and 84 works, and for each person and event that has a record; 0 open |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/I-04-reader.md 200` | 200 rows, 0 open; every fault is repaired in the settings |
| `python3 -I docs/work-orders/proof.py contested` | 0 records of the two lists without the flag |
| `node .engine/tools/check/own-voice.ts` | no label waits |
| `node .engine/tools/deploy/smoke.mjs --files-only`, after the build | every file that `site/promises.json` reads is there |
| `node .engine/bin/museum.ts graph:plan` | at most 144,500 nodes and 289,000 relations (85% of the limits) |
| `node .engine/bin/museum.ts private:check --on <today>` | passes; the new mark `ingest/reports/private-lists.json` is committed. Run it before `npm run check`, and again after `main` is merged in |
| `npm run check`, `npm run build`, `npm run check:built` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: records by class; what the name guard dropped, as a number; the one number of everything that was left out.
