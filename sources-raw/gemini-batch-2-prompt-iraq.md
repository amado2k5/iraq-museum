I am building a free, non-commercial digital museum of the whole history of Iraq (iraq.islam.museum, part of
islam.museum): today's Iraq in every era, from the Neolithic of the Zagros and Sumer to today. Its first version will
be written in English, but it must stand on Arabic, Akkadian and Sumerian (in transliteration), Aramaic, Syriac,
Mandaic, Kurdish, Persian, Ottoman Turkish, Hebrew, Latin, French and German sources. Please search the web, Google
Books and Arabic, Kurdish, French and German library sites for sources we can download and reuse.

Use Google Search for every item, and open each page you cite.

## What I need in this batch

4. **Iraqi official sources.** Find what Iraq's Copyright Law No. 3 of 1971 (and its 2004 amendment) says about laws
   and official texts, and where these can be downloaded, with their terms: the official gazette al-Waqa'i
   al-Iraqiyya, the constitutions (1925 Organic Law, 1958, 1964, 1968, 1970, 2005), the laws database of Iraq's
   legislature or courts, census results (1947, 1957, 1965, 1977, 1987, 1997), the Kurdistan Region's official texts,
   and any Iraqi open-data portal.
5. **Iraqi libraries and archives online**: the Iraqi National Library and Archives, the Iraq Museum, the Iraqi
   Jewish Archive (US National Archives), the Iraq Memory Foundation, the manuscript libraries of Najaf and Karbala
   (the al-'Ataba digital libraries), the Dominican manuscripts of Mosul (vHMML), the Kurdistan Region's libraries,
   Iraqi university repositories and the Iraqi Academic Scientific Journals portal (IASJ). What can be downloaded, and
   on what terms?
6. **Communities of Iraq**: open collections on Assyrian, Chaldean and Syriac Christians, Mandaeans, Yazidis, Jews of
   Iraq, Kurds, Turkmen, Shabak and Marsh Arabs. Mark which side each source comes from where history is contested.
   For 2014–2017, give only UN, academic, official and heritage sources framed on the victims and the heritage.

## How to answer

**Return the answer as a JSONL file**: one JSON object per line, in a code block, or as a downloadable file named
`iraq-gemini-2.jsonl`. Every object has these fields (null when not known):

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
