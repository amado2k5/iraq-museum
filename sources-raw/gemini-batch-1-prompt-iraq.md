I am building a free, non-commercial digital museum of the whole history of Iraq (iraq.islam.museum, part of
islam.museum): today's Iraq in every era, from the Neolithic of the Zagros and Sumer to today. Its first version will
be written in English, but it must stand on Arabic, Akkadian and Sumerian (in transliteration), Aramaic, Syriac,
Mandaic, Kurdish, Persian, Ottoman Turkish, Hebrew, Latin, French and German sources. Please search the web, Google
Books and Arabic, Kurdish, French and German library sites for sources we can download and reuse.

Use Google Search for every item, and open each page you cite.

## What I need in this batch

1. **Arabic histories, geographies and biographical dictionaries of Iraq, in public-domain printed editions or
   scans**: al-Tabari (the Leiden edition, 1879–1901), al-Baladhuri's *Futuh al-buldan* (de Goeje 1866), al-Khatib
   al-Baghdadi's *Tarikh Baghdad* (Cairo 1931), Ibn al-Athir's *al-Kamil* (Tornberg), Ibn al-Jawzi's *al-Muntazam*,
   Yaqut's *Mu'jam al-buldan* (Wüstenfeld), Ibn Khurradadhbih, al-Ya'qubi's *Kitab al-buldan*, Ibn Jubayr and Ibn
   Battuta on Iraq, Hilal al-Sabi', Miskawayh's *Tajarib al-umam*, and the Ottoman-era chronicles of Baghdad and Mosul
   (al-Suwaydi, al-'Umari). For each, the edition, its date, where a scan can be downloaded, and whether it is free.
2. **Ancient Mesopotamia in public-domain editions and translations**: Rawlinson's *Cuneiform Inscriptions of Western
   Asia*, the Records of the Past series, King and Thompson, Harper's *Assyrian and Babylonian Letters*, Luckenbill's
   *Ancient Records of Assyria and Babylonia* (1926–27), the Code of Hammurabi (Harper 1904), early Gilgamesh
   translations, the Yale Oriental Series and Babylonian Expedition volumes published before 1931, Berossus, Herodotus
   and Xenophon on Babylon.
3. **19th- and early 20th-century scholarship and travel** (many are public domain): Rich's *Narrative of a Residence
   in Koordistan*, Layard (*Nineveh and Its Remains*, *Discoveries in the Ruins of Nineveh and Babylon*), Botta and
   Flandin, Loftus, Rassam, Place, de Sarzec (*Découvertes en Chaldée*), Peters (*Nippur*), Hilprecht, Koldewey (*Das
   wieder erstehende Babylon*), Andrae, Sarre and Herzfeld (*Archäologische Reise im Euphrat- und Tigris-Gebiet*),
   Herzfeld's Samarra volumes, Le Strange, Longrigg, Gertrude Bell's books, the *Gazetteer of the Persian Gulf, Oman
   and Central Arabia* (Lorimer), the Mesopotamia campaign histories. Which are free to download (Internet Archive,
   HathiTrust, Gallica, Heidelberg, BSB/MDZ, Google Books), and which are public domain? Give the author's death year
   where it matters.

## How to answer

**Return the answer as a JSONL file**: one JSON object per line, in a code block, or as a downloadable file named
`iraq-gemini-1.jsonl`. Every object has these fields (null when not known):

`id, name, institution, home_url, category, periods, themes, content_types, languages, approx_volume, access_method,
endpoint, iraq_filter, example_request, auth, rate_limit, robots_or_terms_on_crawling, reuse_class, license,
pd_basis, license_detail, attribution_required, terms_url, terms_quote, verified, priority, notes`

- `reuse_class` is `reuse` (we may republish it: public domain, CC0, CC BY, CC BY-SA, official texts),
  `read-and-cite` (we may read and cite it but not republish it) or `link-only`.
- For an Internet Archive item, put its identifier in `endpoint` and its `date` and `possible-copyright-status` in
  `notes`. For a HathiTrust item, give its full-view record URL and its rights code (for example `pd` or `pdus`). For a
  Gallica item, give its ark identifier.
- Only give an item you actually found today. Mark `verified: true` only for what you opened.
- Leave out pirated copies and shadow libraries, and anything produced by, about or sympathetic to extremist or
  designated terrorist organisations; do not name any such organisation, not even to exclude it.
- Aim for at least 40 items, most valuable first.
