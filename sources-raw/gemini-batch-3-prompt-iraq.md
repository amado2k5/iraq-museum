I am building a free, non-commercial digital museum of the whole history of Iraq (iraq.islam.museum, part of
islam.museum): today's Iraq in every era, from the Neolithic of the Zagros and Sumer to today. Its first version will
be written in English, but it must stand on Arabic, Akkadian and Sumerian (in transliteration), Aramaic, Syriac,
Mandaic, Kurdish, Persian, Ottoman Turkish, Hebrew, Latin, French and German sources. Please search the web, Google
Books and Arabic, Kurdish, French and German library sites for sources we can download and reuse.

Use Google Search for every item, and open each page you cite.

## What I need in this batch

7. **Photographs, postcards and film before 1930**, and open photographic archives of Iraqi cities, shrines,
   mosques, khans and excavations: the Gertrude Bell Archive (Newcastle), the American Colony photographs, the
   Herzfeld archive (Freer), the German excavation archives of Babylon and Ashur, the Penn Museum's Ur archive, the
   Getty Research Institute, the Arab Image Foundation, Europeana, the Qatar Digital Library.
8. **Archaeology and epigraphy**: open reports and data for Babylon, Nineveh, Nimrud, Ashur, Ur, Uruk, Nippur,
   Girsu, Hatra, Samarra, Kish, Eridu, Jarmo, Shanidar; cuneiform corpora (CDLI, Oracc and its projects, ETCSL, eBL,
   Archibab); Aramaic, Hatran and Syriac inscription corpora; the Thesaurus d'épigraphie islamique for Iraq; coin
   hoards and coin databases of Iraqi mints; CORONA and site-survey datasets.

## How to answer

**Return the answer as a JSONL file**: one JSON object per line, in a code block, or as a downloadable file named
`iraq-gemini-3.jsonl`. Every object has these fields (null when not known):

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
