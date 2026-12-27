# I-21 · The part of the country: The middle

| | |
|---|---|
| Museum | The Catchline, the museum of Iraq (`amado2k5/iraq-museum`) |
| Needs | I-09 |
| May run beside | every other order of group B; it shares `ingest/places.json`, `schema/record-fixes.json` and `ingest/order.json` with the other parts when it repairs a record, and `site/addresses.lock` with all (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 100 to 140 accounts of places and monuments: two builders may share it by governorate, one after the other. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | no |

## Goal

The page at `/area/middle/` tells of the land between Samarra and Najaf, where Babylon, Ctesiphon and Baghdad stood within sight of each other's river.

## Read

- “A part of the country”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README.
- `docs/engineering/03-information-architecture.md`, sections 1.1, 2.5, 2.6, 2.7 and 4.1.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.
- “The territories that the constitution calls disputed” of this folder's README.

## Inputs

- The record `area/middle` of `schema/areas.json`; the places and monuments whose part it is.
- **Measured on 26 December 2026** over `index/wikidata/compact.jsonl.gz` and the check lists: 4,418 items with a position; 186 of the 1,000 best-known places and 165 sites of the check lists.
- **Sources, in the order in which they are opened.** Books in the harvest, at `$MUSEUM_RAW/books-public-domain/archive-org/<id>/`: G. Le Strange, The lands of the eastern caliphate (1905), `landsofeasternca00lest`; F. Sarre and E. Herzfeld, Archäologische Reise im Euphrat- und Tigris-Gebiet, vol. 1 (1911), `archaologischere01sarr`; F. Sarre and E. Herzfeld, Archäologische Reise im Euphrat- und Tigris-Gebiet, vol. 2 (1911), `archaologischere02sarr`; G. L. Bell, Palace and mosque at Ukhaidir (1914), `palacemosqueatuk00belluoft`; R. Koldewey, Das wieder erstehende Babylon (1913), `wiedererstehende00kold`; Ibn Jubayr, Rihla, ed. W. Wright and M. J. de Goeje (1907), `travelsofibnjuba05ibnjuoft`; O. Reuther, Das Wohnhaus in Bagdad und anderen Städten des Irak (1910), `daswohnhausinbag01reut`; C. J. Rich, Narrative of a residence in Koordistan and on the site of ancient Nineveh, vol. 1 (1836), `narrativeofresi01rich`. Articles: on Baghdad's monuments, `texts/articles/iraqi-journals/baghdad-monument.pdf`; on the shrine at Samarra, `texts/articles/iraqi-journals/askari-shrine.pdf`. Articles of the English Wikipedia, each with its revision: “Babylon”, “Baghdad”, “Karbala”, “Najaf”, “Ctesiphon”.
- **Example:** `content/en/place/samarra.md` with its `.cites.json`, `data/place/selected-samarra-00.jsonl`.
- **Files that this order writes:** `content/en/area/middle.md` with its `.cites.json`; the accounts, `content/en/place/<slug>.md` and `content/en/monument/<slug>.md` with their `.cites.json`; `site/choices.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; `ingest/reports/private-lists.json`. Nothing under `data/` by hand: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/I-21-middle` from `main`. List the records of the part by class, seat and importance.
2. **The text of the part,** as “A part of the country”, step 1, says. It must tell, each with a source: the two rivers close together, and the canals between them; Babylon, Kish, Nippur, Sippar and Borsippa; Assur on its rock above the Tigris; Seleucia and Ctesiphon face to face; Kufa, Najaf and Karbala: buildings and dates; Baghdad through its seats; Samarra; museums and schools of today.
3. **The languages** that are spoken here, each with the source that says so: Arabic, Kurdish and Turkmen in the east. A number of speakers has its counter and its year, or it is left out.
4. **Towns, rivers and mountains that must have a page** (Q numbers and labels read in the harvest): Baghdad Q1530, Samarra Q170047, Karbala Q199909, Najaf Q168193, Tikrit Q165444, Kufa Q186234, Hillah Q243846, Baqubah Q270821, Kut Q328030, Al Diwaniyah Q694939, Mandali Q1382440, Al Kifl Q4531376, Al-Rusafa Q2271341, Karkh Q3777050, Kadhimiya Q311315, Adhamiyah Q3348058; Diyala River Q304413, Lake Tharthar Q1640519, Nahrawan Canal Q1963721.
5. **Sites and buildings that must have a page:** Babylon Q5684, Ishtar Gate Q26082, Hanging Gardens of Babylon Q41931, Lion of Babylon Q16120770, Ctesiphon Q192541, Seleucia Q1136681, Nippur Q188395, Isin Q501259, Sippar Q619707, Eshnunna Q375685, Shuruppak Q392725, Borsippa Q625134, Ziggurat of Borsippa Q17266630, Kish Q132272, Kutha Q1096108, Adab Q346445, Dilbat Q1193666, Jemdet Nasr Q342799, Opis Q1287526, Marad Q1183843, Der Q262432, Dur-Kurigalzu Q622719, Wasit Q1462261, Al-Hirah Q310799, Khafajah Q1305112, Abu Salabikh Q195128, Puzrish-Dagan Q3411130, Shaduppum Q3481186, Tell es-Sawwan Q7697547, Choga Mami Q3820171, Assur Q200200, Kar-Tukulti-Ninurta Q165841, Taq-i Kisra Q1486703, Etemenanki Q285788, Tell Asmar Hoard Q15144945, Tell ‘Uqayr Q1716909, Al-Aqiser Q4405697, Al-Ukhaidir Fortress Q771059, House of Wisdom Q33018, National Museum of Iraq Q521251, National Museum of Modern Art Q28717588, Imam Ali Mosque Q838359, Imam Husayn Mausoleum Q773704, Al Abbas Mosque Q3250647, Great Mosque of Kufa Q3906396, Al-Askari Shrine Q309484, Al-Kadhimiya Mosque Q154116, Abu Hanifa Mosque Q334716, Sheikh Abdul Qader al-Jilani Mosque Q12186500, AlKhulafa Mosque Q12204233, Baghdadi Museum Q10424690, Zumurrud Khatun Mosque Q22689849, Abu Delf Mosque Q22686625, Salman Al-Farsi Mosque Q40376648, Mausoleum of Umar Suhrawardi Q28716432, Mosque of Morgan Q12204368, Haydar-Khana Mosque Q12204223, Qushla Q30687866. A name that has no record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number; one row may hold several.
6. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: places and monuments, 120 to 300 words. The account of a city goes seat by seat, so that its block “The seats it lived under” has words behind it.
7. **From here, kept elsewhere.** Build, and open `/place/<slug>/elsewhere/` for the five cities with the most things. Compare ten things with their holders' records: the right city, the holder's own words. A wrong one is repaired in `places` of `ingest/objects.json`.
8. Look at `/area/middle/`: the governorates, the seats here with their numbers, the small map. The catchline leads to the north and the Jazira. Read the page aloud once against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No account of a place retells an event under a frame. One dated line, and the link once the framed page is read.
- No position of an unguarded site beyond the one of the record; no sentence says that a site is unguarded, open or rich; the place of a mass grave is not given more closely than its district.
- The five parts are equals: none is a heart, an edge or a “remote” land.
- The shrines of Najaf, Karbala, Kadhimiya and Samarra are under a frame of kind F (I-54b): here stand the building, its dates and its city, with no account of what it is to whom. Until that page is read they carry `contested` and are named in words, without a link.
- The mosque of Abu Hanifa and that of Abdul Qadir Gilani get the same care as the shrines.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the owner of a shrine is disputed in a source.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 500-800 content/en/area/middle.md` | 500 to 800; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 8/3 content/en/area/middle.md` | 8 citations or more, 3 sources or more |
| `python3 -I docs/work-orders/proof.py accounts I-21`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names I-21`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md` |
| `test -f dist/area/middle/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: words and citations of the page; accounts written; records whose part or city was repaired, as a number by importer.
