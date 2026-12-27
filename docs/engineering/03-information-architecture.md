# The Catchline: page types, addresses and navigation

26 December 2026. This document names every page type, every address and every part of the navigation of
iraq.islam.museum. It follows from `01-concept.md`, which is the law, and from `05-editorial-frames.md`. It goes
with `02-journeys.md`, which shows how visitors use these pages. A builder can write the templates from it. The
look (faces, sizes, colours) is in `04-design-system.md`.

## 1. The tree of addresses

**One page for one thing.** Some classes of records are shown through a structure of the museum's own. A record
of such a class has one page, at the museum's own address. Its class address answers with a permanent redirect
to that page, so links from sister museums and from the registry still work.

| Class | Own structure | The one page | The class address |
|---|---|---|---|
| `period` | The seats | `/seat/<slug>/` | `/period/<slug>/` redirects |
| `story` | The series | `/series/<slug>/` | `/story/<slug>/` redirects |
| `topic`, kind `script` only | The scripts | `/script/<slug>/` | `/topic/<slug>/` redirects |

The slug is the same at both addresses. All other classes, and every `topic` of another kind, keep their page at
`/<class>/<slug>/`. The concept's own structure for cities uses the class word, so `/place/<slug>/` is both.

```
/                                   the first tablet (home)
/series/                            Read: every series
/series/<slug>/                     the front of a series        (class story)
/series/<slug>/<n>/                 one tablet of the series
/seat/                              Seats: the list
/seat/<slug>/                       one seat                     (class period)
/seat/<slug>/<class>/               all records of one class from this seat
/script/                            Writing
/script/<slug>/                     one writing system           (class topic, kind script)
/index/                             Where am I?: every door of the museum
/index/<class>/                     a class from A to Z
/index/<class>/<letter>/            one letter (page 2 and on: /<letter>/<n>/)
/index/<class>/kind/<kind>/         one kind of a class (page 2 and on: /<kind>/<n>/)
/index/named/<name>/                objects that share one name

/place/                             Cities: the landing page
/place/<slug>/                      a city or place
/place/<slug>/elsewhere/            "From here, kept elsewhere", in full
/area/<slug>/                       one part of the country
/area/<slug>/<class>/               all records of one class from this part
/object/                            Things: the landing page
/object/<slug>/                     a thing
/group/                             Peoples: the landing page
/person/<slug>/                     a person
/state/<slug>/                      a state or dynasty
/event/<slug>/                      an event
/route/<slug>/                      a road or crossing
/monument/<slug>/                   a monument or site
/group/<slug>/                      a people, community or institution
/work/<slug>/                       a work
/topic/<slug>/                      a subject
/holder/<slug>/                     a museum or library
/source/<slug>/                     a source
/<class>/<slug>/<group>/            the full list of a group of connections

/period/<slug>/                     permanent redirect to /seat/<slug>/
/story/<slug>/                      permanent redirect to /series/<slug>/
/topic/<slug of a script>/          permanent redirect to /script/<slug>/

/search/                            Find a name
/map/                               the map
/path/                              From one to another (the graph)

/about/                             Who built it
/about/method/                      How it is written
/about/sources/                     Written from
/about/licences/                    Under which licences
/about/cite/                        Cite a line
/about/accessibility/               Reading for everyone
/about/privacy/                     What is stored
/about/data/                        Take the records
/about/api/                         Open API, and MCP for AI
/about/volunteer/                   Volunteer
/about/donate/                      Donate

/404.html                           an address that leads to no page
/sitemap.xml  /robots.txt  /llms.txt    written by the engine
/emblem.svg  /favicon.svg  /apple-touch-icon.png    the emblem of the museum
```

- Class `media` has no page. A picture stands on the pages of the records that it belongs to.
- The part `<group>` is written by `connections` in the kit, for example `i-found-at-object`. No template types
  it.
- An address never changes. A record that leaves gives its address to another record as a redirect.

## 2. The page types

| No. | Page type | Address | Family |
|---|---|---|---|
| 1 | The first tablet | `/` | `home` |
| 2 | Read | `/series/` | `series-list` |
| 3 | The front of a series | `/series/<slug>/` | `series` |
| 4 | A tablet | `/series/<slug>/<n>/` | `tablet` |
| 5 | Cities | `/place/` | `cities` |
| 6 | A city or place | `/place/<slug>/` | `place` |
| 7 | A part of the country | `/area/<slug>/` | `area` |
| 8 | Seats | `/seat/` | `seats` |
| 9 | A seat | `/seat/<slug>/` | `seat` |
| 10 | Things | `/object/` | `things` |
| 11 | A thing | `/object/<slug>/` | `object` |
| 12 | Writing | `/script/` | `scripts` |
| 13 | A script | `/script/<slug>/` | `script` |
| 14 | A record | `/<class>/<slug>/`, eight classes | `record` |
| 15 | A holder | `/holder/<slug>/` | `holder` |
| 16 | A source | `/source/<slug>/` | `source` |
| 17 | A quiet page | the address of its record | `quiet` |
| 18 | Where am I? | `/index/` | `index` |
| 19 | A list from A to Z | `/index/<class>/` and below | `az`, `letter`, `kind`, `named` |
| 20 | A full list | below a record, a seat or a part | `full-list` |
| 21 | Find a name | `/search/` | `search` |
| 22 | The map | `/map/` | `map` |
| 23 | From one to another | `/path/` | `path` |
| 24 | A page about the museum | `/about/` and below | `about` |
| 25 | A wrong address | `/404.html` | none: the smoke test reads it |
| 26 | Peoples | `/group/` | `peoples` |

The 15 classes that have pages, and where each one is:

| Class | Page type | Class address |
|---|---|---|
| `period` | 9, a seat | redirects to `/seat/<slug>/` |
| `story` | 3 and 4, a series | redirects to `/series/<slug>/` |
| `topic`, kind `script` | 13, a script | redirects to `/script/<slug>/` |
| `topic`, other kinds | 14 | is the page |
| `state`, `event`, `route`, `monument` | 14 | is the page |
| `person`, `group`, `work` | 14 | is the page |
| `place` | 6 | is the page |
| `area` | 7 | is the page |
| `object` | 11 | is the page |
| `holder` | 15 | is the page |
| `source` | 16 | is the page |

### 2.0 What every page has

Every page is one tablet. These parts are the same on every type. The subsections below name them and do not
describe them again.

**The top of the tablet**, in this order:

1. The kind line: the kind of page in words, then the city, then the seat, each as a link where it exists.
2. The name, as the one `<h1>`.
3. The name line: the names in other scripts (section 4).
4. The years, where there are any.
5. The **opening line**. It is the first sentence of the page. A template takes the first of these that exists:
   `desc` of `recordView`; the first sentence of `account`; `description`. On a page that is no record it is the
   first sentence of its own text.
6. The block **Where am I?**, a closed `<details>`. Open, it lists: each series that names this page, with its
   number in the series; the city; the seat; the part of the country, the governorate and the district; the link
   "Every door of the museum" to `/index/`. A line without an answer is left out.

**The foot of the tablet**, in this order:

1. **The catchlines**: one to three, each with its kind in words and the opening line of the page it leads to.
2. **The colophon**: "Tablet `<n>` of `<n>` in `<series>`" where that is true; "Next here follows the dates in
   `<sources>`" where that catchline stands; "Written from", the numbered list of sources (`sourceRows`,
   `sourceLine`); "Written by an AI model (`<model>`) on `<date>`"; "Checked on `<date>`"; "Cite this tablet",
   with the address; the credits that a source asks for.

**How the three catchlines are chosen.** The build decides, and the page shows the result.

| Kind | It leads to | Shown when |
|---|---|---|
| *Next in this series* | the next tablet, by the series' own order | the page belongs to a series |
| *Next here* | the next dated record at the same city | the city and both dates come from sources |
| *The museum sets beside it* | a page that the museum chose, with one clause | a choice or a rule below gives one |

- If the page is in several series, the catchline follows the first of them in the order of `/series/`. The
  others stand in "Where am I?".
- "At the same city" means tied by `located_in`, `found_at`, `occurred_at` or `made_in` to one place. The order
  is `ty` of the record. A record without a date gets no *Next here*.
- A choice by hand comes first for the third kind. It is one line of data: from, to, the clause. If there is
  none, the first rule that gives a page is used: the nearest older place ("the nearest older place"); the city
  of the record ("the city it belongs to"); the next record of its list, `way` of `recordView` ("next in the
  list of `<kind>`"); the first tablet ("the first tablet of the museum"). So every page has at least one
  catchline.
- A catchline to a quiet page has the words "A page about painful history" between its kind and its line.
- A page that ends a series says "This is the last tablet of the series." and shows one of the other two kinds.
- A catchline never leads to a record without a page.

**Numbered paragraphs.** The main text has a number at each paragraph, from 1. The number is a link to `#p<n>`
with the name "Paragraph `<n>`". The template adds the numbers to the finished HTML of `account` or of the
tablet.

**Turn over.** Where a page holds a text in another script, the text is a group named "Turn over" with two form
controls: "The script" and "The reading". The first face is the script. The second is the reading in Latin
letters and the English. The two faces are in the page. CSS shows one of them. In print, and where the CSS is
not applied, both stand one under the other.

**The card "One question, several readings".** Where a fact is read in two ways, the card stands after the main
text: the question, what is agreed, what is open, then each reading with its label and sources. The data is
`content/tensions/<slug>.json`. No reading is marked as right.

**Pictures.** Every picture comes from `figure`, with its caption, credit and licence. `figure` never shows a
prophet, a Companion, or a person flagged `no-depiction`; 'Ali, al-Husayn and Zaynab carry that flag here. The
notice then stands in its place: "The museum does not show pictures of prophets or of the Companions. The object
is described here, and its holder shows it." Human remains are told in words. A picture of them stands only
after a review, behind the notice of `figure`. No page shows a photograph of the dead, the wounded or the
detained. Small pictures in lists come from `thumb`, which gives none for a hidden or veiled picture.

**The preview card.** A record may have a card with its lead picture (`card` of `recordView`). A quiet page, and
a record with any caution flag (`human-remains`, `prophet-depiction`, `no-depiction`, `image-withheld`,
`contested`), never has one. The template then passes no `card` to `head` and takes `image` out of `jsonLd`. The
museum's own card stands instead.

**Without scripts.** A page is complete without scripts unless its subsection says otherwise. Only two things
are absent everywhere: the theme switch and the cross-fade of "Read on".

**Parts that a script fills.** They are on four types: 18, 21, 22 and 23. Each has three states with fixed
words. The place for the answer is kept free, so that nothing moves when it comes.

### 2.1 The first tablet (home)

- **Address:** `/`. **For:** to say what the museum is and to start a visitor in one step.
- **Blocks:** (1) the name The Catchline and a short opening text; (2) the field "Find a city" with the button
  "Find", and under it the link "Cities from A to Z" to `/index/place/`; (3) "The first lines": the opening line
  of each series that starts here, in the order of `/series/`; (4) the colophon.
- **The first lines are the catchlines of this page.** They stand in one blue block, so the rule of one blue
  place holds. They are more than three, because the concept puts every opening series here.
- **Data:** `store.stories` for the series; `figure` is not used. **Fields:** `title`, the opening line and
  `parts` of each story.
- **Without scripts:** the field is a form that opens `/search/` and sends no word, and the link to the list stands
  under it.
- **States:** none on this page. The answers stand at `/search/`.
- **Title:** The Catchline. **Description:** the tagline of `museum.json`. **Card:** the museum's own.

### 2.2 Read

- **Address:** `/series/`. **For:** to choose a series.
- **Blocks:** (1) the name "Read" and one opening line; (2) the series, one entry each: its title, its line,
  "`<n>` tablets"; (3) the foot of the tablet. A series on a painful subject stands last, under the heading
  "Pages about painful history".
- **Data:** `store.byClass.get('story')` and `store.stories`. **Fields:** `title`, `line`, `parts`.
- **Catchline:** *The museum sets beside it*: the first series, "the first in the list".
- **Empty:** "The museum has no series yet." **Title:** Read · The Catchline. **Description:** its opening line.
  **Card:** the museum's own.

### 2.3 The front of a series

- **Address:** `/series/<slug>/`. `/story/<slug>/` redirects here. **For:** to say what the series is about and
  to show all its first lines.
- **Blocks:** (1) the top, with "Series of `<n>` tablets" in the kind line; (2) the opening text of the story;
  (3) "The tablets": a numbered list, each entry the title of the tablet and its first line; (4) "Places and
  things in this series"; (5) the foot. The catchline is *Next in this series*, to tablet 1.
- **Data:** the `Story` (`title`, `line`, `intro`, `parts`, `front`), `rowOf` for the records it names,
  `sourceRows`. The list of tablets is in the text colour. Only the catchline is blue.
- **Title:** `<title of the series>` · The Catchline. **Description:** `line`. **Card:** the first picture of
  the series, under the rules of 2.0.

### 2.4 A tablet

- **Address:** `/series/<slug>/<n>/`. Tablet `<n>` is part `<n>` of the story file. **For:** to tell one step of
  the series.
- **Blocks:** (1) the kind line: the series as a link, then "Tablet `<n>` of `<n>`"; (2) the name of the part; (3) one
  picture, where the part has one; (4) the text, at most 120 words, with numbered paragraphs; (5) a text with Turn
  over, where there is one; (6) the labelled accounts, where the part has them, one below the other at every width, in
  equal width and equal type, each with its label, and the line "The museum shows each of these accounts with its own
  sources. It gives no verdict."; (7) "In this tablet": its city, its seat and the records to open; (8) the block
  "Where am I?"; (9) the foot.
- **Its opening line** is the first sentence of its text. So "Where am I?" stands after the text here: a tablet
  is read at once.
- **Data:** a `Part` (`title`, `text`, `after`, `picture`, `place`, `period`, `see`, `views`), `figure`,
  `rowOf`, `sourceRows`, `honorific`.
- **Catchlines:** *Next in this series* always, except on the last tablet. Up to two others.
- **Title:** `<title of the part>`, `<title of the series>` · The Catchline. **Description:** the first
  sentence. **Card:** its picture, under the rules of 2.0.

### 2.5 Cities

- **Address:** `/place/`. **For:** to choose a city by the part of the country, by name, or on the map.
- **Blocks:** (1) the name "Cities" and one opening line; (2) the field "Find a city", as on the first tablet;
  (3) five groups under their names: the south and the marshes, the middle, the north and the Jazira, the
  mountains, the west and the Euphrates road. Each group shows its best-known cities and the link to its page;
  (4) "Cities that held rule", in the order of the seats; (5) links "Cities and places from A to Z" and "The
  map"; (6) the foot.
- **Data:** `areaView` for each group (`groups` of class `place`), `rowOf`, `store.chapters`. **Fields:**
  `area`, `imp`, `names`.
- **Catchline:** *The museum sets beside it*: the city of the first seat, "the first city in the list of seats".
- **Title:** Cities · The Catchline. **Description:** its opening line. **Card:** the museum's own.

### 2.6 A city or place

This is the main page of the museum's own structure. A tell, a town, a village, a district and a governorate all
use it.

- **Address:** `/place/<slug>/`. **For:** to tell one place through all its seats.
- **Blocks:**
  1. The top, with "Where am I?".
  2. The lead picture, where there is one.
  3. The text, with numbered paragraphs.
  4. "Its names": every form, its language, who used it, its source (`names`).
  5. "The seats it lived under": the seats in order, each with its years and what the museum holds here from it.
     A seat without a record here is named, with the words "The museum holds nothing here from this seat."
  6. "What stands and what is under the ground": its tells, monuments and sites.
  7. "Found here": things found here, with their holder.
  8. "**From here, kept elsewhere**": things from here whose holder is outside Iraq, with the holder, its city
     and the provenance that the holder states. More than twelve lead to `/place/<slug>/elsewhere/`.
  9. "People and communities here", then "What happened here".
  10. For a unit of government: its units and places, each kind under its own name.
  11. "Where it is": the small map, the position, any doubt about it, and "Near here" with distances.
  12. More pictures, "In the library", other identifiers.
  13. The foot. The third catchline is the nearest older place, by the rule of 2.0.
- **Data:** `recordView` with `near`; its `groups` from `connections`; `within`; `nearOf`; `figure`; `name`.
  Block 5 is worked out in the museum's `derive(store)`: the seats of the records tied to this place, and its
  own. The `through` list of `recordView` counts for the whole part of the country, so it is not used here.
  Block 8 takes the group of `found_at` edges and keeps the things whose `held_by` holder lies outside Iraq.
- **Fields:** `names`, `geo`, `geop`, `within`, `area`, `start`, `rel` and the edges that point to it.
- **What is not shown:** the place of a mass grave more closely than its district; a detail that helps a looter.
  The import leaves such a point out of the record, so no page, map or data file has it.
- **Empty blocks** are left out, except in block 5. **Title:** `fullTitle` · The Catchline. **Description:**
  `description`. **Card:** its picture, under the rules of 2.0.

### 2.7 A part of the country

- **Address:** `/area/<slug>/`. The museum's word for `area` is "part of the country". **For:** to show one of
  the five parts in full.
- **Blocks:** (1) the top; (2) the text; (3) "Governorates and districts in this part"; (4) "The seats here":
  each seat, its years, the number of records; (5) what the museum holds here, by class, twelve of each, then
  "All `<n>`" to `/area/<slug>/<class>/`; (6) the small map; (7) the foot.
- **Data:** `areaView` (`record`, `units`, `chapters`, `groups`, `total`). The kit's crossing of a part and a
  seat has no page here; its number stands in block 4, from `crossingView`.
- **Catchline:** *The museum sets beside it*: the next part in the order of 2.5, "the next part of the country";
  the last leads to the first.
- **Empty:** "The museum has no record of this part yet." **Title:** `<part>` · The Catchline. **Description:**
  `description` of its record. **Card:** as 2.0.

### 2.8 Seats

- **Address:** `/seat/`. **For:** to show time as a list of the cities where rule sat.
- **Blocks:** (1) the name "Seats" and one opening line; (2) the list, in order, ruled between entries. Each entry has
  the city, the years, one line on why it is on the list, which is the first sentence of its record, and where true
  "At the same time: `<seat>`". Where rule sat outside today's Iraq, that first sentence says so and names the city;
  (3) "How the years were set", with the sources; (4) the foot.
- **Data:** `store.chapters`, `chapterYears`, and the record of each seat. `timelineView` is not used: this page
  lists seats, not events. **Fields:** `label`, `start`, `end`, `src` of `schema/periods.json`, the reason.
- **Two seats at one time** are two entries. They are never drawn as one line.
- **Catchline:** *Next in this series*: the first seat. The seats are a series, and their order is the list's
  own.
- **Title:** Seats · The Catchline. **Description:** its opening line. **Card:** the museum's own.

### 2.9 A seat

- **Address:** `/seat/<slug>/`. `/period/<slug>/` redirects here. **For:** which city held rule, who ruled, for
  how long, who else held rule, and what was written then.
- **Blocks:** (1) the top. The kind line says "Seat `<n>` of `<n>`" and names the city as a link; the name of the city
  stands in the Arabic Kufic face too; (2) "Why it is on the list", with the source of its years; (3) the text; (4)
  "Who ruled here": the rulers in order, with their years; (5) "At the same time": the seats whose years overlap; (6)
  no block of its own for rule that sat outside today's Iraq: the opening sentence and the text say it, and the page
  of the state lists its capitals with their years; (7) "What was written then": works and texts; (8) what the museum
  holds from this seat by class, twelve of each, then "All `<n>`" to `/seat/<slug>/<class>/`; (9) "The parts of the
  country then", with a number for each; (10) the foot.
- **Data:** `chapterView` (`record`, `years`, `groups`, `areas`, `earlier`, `later`). The rulers come from the
  edges `ruler_of` and `held_office` and from `schema/rulers.json`.
- **Catchlines:** *Next in this series*: the next seat. *Next here*: the next seat at the same city, or the next
  dated record there.
- **Empty:** "The museum has no record from this seat yet." **Title:** `<seat>` · The Catchline.
  **Description:** `description` of its record. **Card:** as 2.0.
- **A seat with painful years:** the seat page is not a quiet page as a whole. It names the painful subjects in
  words and links to their quiet pages. It shows no picture from those years. For the last seat the block "Who
  ruled here" uses only the frames' words.

### 2.10 Things

- **Address:** `/object/`. **For:** to choose a thing by its city, its kind or its holder.
- **Blocks:** (1) the name "Things" and one opening line; (2) "By city": cities with the number of things found
  there; (3) "By kind"; (4) "By holder": the museums and libraries, Iraq first, then the others by country, each
  with its number; (5) the best-known things, with small pictures; (6) the link "Things from A to Z"; (7) the
  foot.
- **Data:** `azView` (`featured`, `total`), `rowOf`, `thumb`. **Fields:** `found_at`, `held_by`, `kind`, `imp`.
- **Catchline:** *The museum sets beside it*: the first of the best-known things, "the first in this list".
  **Empty:** "The museum has no thing yet."
- **Title:** Things · The Catchline. **Description:** its opening line. **Card:** the museum's own.

### 2.11 A thing

- **Address:** `/object/<slug>/`. **For:** the thing, the city it comes from, and where it is kept.
- **Blocks:** (1) the top, with one line after the opening line: "From `<city>`. Today at `<holder>`, `<city>`."
  A missing half is said: "Where it was found is not known."; (2) the lead picture, or the notice in its place;
  (3) the text on it, with Turn over; (4) the main text; (5) "How it left": the provenance as the holder states
  it, labelled "As the holder states it"; (6) what it is made of, its size, its dates, its number (`dates`,
  `facts`); (7) more pictures; (8) its connections; (9) the foot.
- **Data:** `recordView` (`kept`, `pictures`, `facts`, `dates`, `groups`), `figure`, `credit`, `cites`, `hijri`.
- **Words of block 5:** excavated, divided under the law of `<year>`, exported, looted, returned. The words
  "gift", "rescued" and "saved" stand only in the holder's statement.
- **Human remains:** an object that is the remains of a person is told in words, with no small picture and no
  card.
- **Title:** `fullTitle` · The Catchline. **Description:** `description`, which names the findspot and the
  holder. **Card:** as 2.0.

### 2.12 Writing

- **Address:** `/script/`. **For:** to choose a writing system.
- **Blocks:** (1) the name "Writing" and one opening line; (2) one entry for each script: its name, one word
  written in it as text, its years, the languages it wrote; (3) the foot.
- **Data:** the `topic` records of kind `script`, `rowOf`, `name`. The word comes from a text that the museum
  holds.
- **Catchline:** *The museum sets beside it*: the first script in the list, "the first in this list". **Empty:**
  "The museum has no script yet."
- **Title:** Writing · The Catchline. **Description:** its opening line. **Card:** the museum's own.

### 2.13 A script

- **Address:** `/script/<slug>/`. `/topic/<slug>/` redirects here. **For:** one writing system, with texts to
  read on both faces.
- **Blocks:** (1) the top; (2) one text with Turn over; (3) the main text; (4) "Texts in this script": works and
  things, each with its city and years; (5) "Where it was written": cities; (6) for a script whose home is
  another museum, the block of section 3.7; (7) the foot.
- **Data:** `recordView`, `connections`, `name`, `cites`. **Fields:** `names`, `start`, `end`, `area`, and the
  edges from its texts.
- **Every sign is text.** No picture stands for a sign.
- **Title:** `<script>` · The Catchline. **Description:** `description`. **Card:** as 2.0.

### 2.14 A record

Eight classes share this layout: `state`, `event`, `route`, `monument`, `person`, `group`, `work`, and `topic`
of every kind but `script`.

- **Address:** `/<class>/<slug>/`. **For:** to say what the record is, from which sources, and what it is tied
  to.
- **Blocks:** (1) the top; (2) the lead picture or its notice; (3) the block that differs by class, from the
  table; (4) the text; (5) the card of readings, where there is one; (6) "In short": dates and facts; (7) "Its
  names"; (8) its connections, twelve in each group, then "All `<n>`"; (9) "Where it is" for a record with a
  position; (10) more pictures, "In the library", identifiers; (11) the foot.

| Class | Word on the page | What differs in block 3 |
|---|---|---|
| `state` | State or dynasty | its capital and its seats, its rulers in order |
| `event` | Event | the day, the city, who took part |
| `route` | Road | the stops in order (`stops`) |
| `monument` | Monument or site | what stands, what is lost, who built it |
| `person` | Person | born, died, offices with years |
| `group` | People or community | the community's own account first |
| `work` | Work | author, script, a text with Turn over |
| `topic` | Subject | nothing |

- **Data:** `recordView` with all its fields; `connections`; `nearOf` for `monument`; `figure`, `name`, `cites`,
  `credit`, `sourceLine`, `hijri`, `honorific`.
- **A person** flagged `no-depiction` has no picture and no notice of one: `figure` gives nothing.
- **A community:** the account under `<Community>'s own account` comes first. The academic account stands beside
  it on a wide screen and after it on a phone. The name is the one the community uses for itself.
- **Scripture and tradition:** each account stands under its label, "As `<tradition>` tells it". None corrects
  another.
- **The succession, Karbala, the shrine cities, the schools:** Sunni sources first, then academic consensus or debate,
  then the Shi'i account, then each other view.
- **A record of islam.museum or of a sister:** see section 3.7.
- **Title:** `fullTitle` · The Catchline. **Description:** `description`. **Card:** as 2.0.

### 2.15 A holder

- **Address:** `/holder/<slug>/`. The word on the page is "Museum or library". **For:** who keeps things from
  this land, and what.
- **Blocks:** (1) the top, with its city and country; (2) the text; (3) "**What it holds from this land**": the
  number, then the things by the city they came from, each with a small picture; the full list is the page of the
  group; (4) "How these things came here": what the holder states, attributed and dated, in the agreed core; then the
  academic view, "Official position of Iraq" and the accounts of communities, where a source gives them; (5) its site
  and its terms for pictures; (6) the foot.
- **Data:** `recordView`; the `held_by` group of `connections`; `rowOf`, `thumb`, `credit`. **Fields:** the
  edges `held_by`, and `found_at` of each thing.
- **Catchline:** *The museum sets beside it*: the best-known thing it holds from here, "kept in this museum".
- **A holder in Iraq** has the same page. **Empty:** "The museum has no thing of this holder yet."
- **Title:** `<holder>` · The Catchline. **Description:** `description`. **Card:** as 2.0.

### 2.16 A source

- **Address:** `/source/<slug>/`. **For:** what a source is, how it may be used, and what was written from it.
- **Blocks:** (1) the top; (2) author, year, edition, holder, licence (`facts`); (3) the way to the scan or the
  entry; (4) "Written from this source": the pages that cite it, by class, twelve of each; (5) the foot.
- **Data:** `recordView` for the source. Block 4 needs the list of pages that cite each source, which the museum
  works out in `derive(store)` from the `src` of every record; `listView` cuts it into pages.
- **No address or title of a listed organisation** can stand here: such a source is not in the museum.
- **Catchline:** *The museum sets beside it*: the best-known page written from it, "written from this source".
- **Title:** `<source>` · The Catchline. **Description:** `description`. **Card:** the museum's own.

### 2.17 A quiet page

A quiet page is a record, or a tablet of a series, on a painful subject. It keeps its address and takes this
layout instead of its own. The page carries `data-tone="quiet"`.

- **Which pages:** those on the Ba'th years, Halabja and the Anfal, the wars since 1980, the years since 2003, the
  years 2014 to 2017, the genocide of the Yazidis, and the damage to Mosul, Nimrud, Hatra and Nineveh. Pages under the
  frame of 1933, 1941 and 1950 to 1951 are quiet too. The template reads the kind of the frame in
  `schema/perspectives.json`: the kinds A and C are quiet. It does not guess.
- **A page under a frame of another kind** (B, D, E, F or G) is not quiet. It has blocks 1 to 8 below in the usual
  look of a record (type 14), and it ends with its catchlines and not with the grey line.
- **Blocks:**
  1. The kind line, the name, the years, and the opening line in the frame's own words.
  2. "Where am I?".
  3. "What is agreed": dated facts and counts, each count with who counted it and its range.
  4. "The order of these accounts is fixed and says nothing about their weight."
  5. The labelled accounts, one below the other in equal width and equal type, in the order that the frame states.
     Each has its label as its heading and its own sources.
  6. The card of readings, where the frames name one.
  7. "How it is remembered", for a painful event.
  8. The colophon, with the sources, the writer, the second reader and the date of the check. Its line "A second
     reader read this page" says that this reader is an AI model.
  9. **The grey line**, the last line of the page: "From here to `<page>`: `<what is there>`."
- **What is absent:** the blue catchline, all three kinds; movement; ornament; a picture as decoration; small
  pictures of related records; a preview card with a picture.
- **What may stand:** a map, a document, a memorial, a building, a published list of names, each through
  `figure`. Maps of the disputed lands carry the note "the territories that the constitution calls disputed".
- **Data:** `recordView`; the accounts from the text file of the record; the labels from
  `schema/perspectives.json`; `cites`, `sourceLine`. `connections` are shown as plain lists of names under "Tied
  to this page", after block 7.
- **The hard block:** the page says "an armed group", "armed groups" or "militias", as the frame of its years
  says. It gives no name, symbol, quotation or link.
- **Where the grey line leads** is written by hand, one for each quiet page. It never leads to another quiet
  page.
- **Without scripts:** the page is the same. **Title:** `<name>` · The Catchline, with no label of tone.
  **Description:** the opening line. **Card:** the museum's own, always.

### 2.18 Where am I? (the index of doors)

- **Address:** `/index/`. **For:** to show every door of the museum on one page. The block "Where am I?" on each
  page answers for that page. This page answers for the whole museum.
- **Blocks:** (1) the name "Where am I?" and one opening line; (2) the field "Find a name" and the place for its
  answer; (3) "Series"; (4) "Cities", by the five parts; (5) "Seats", in order; (6) "Communities": the link to
  `/group/` and the kinds of `group`; (7) "Every list from A to Z": one link for each class; (8) "Other doors": the
  map, From one to another; (9) the foot.
- **Data:** `store.stories`, `store.areas`, `store.chapters`, `store.schema.classes`; the field reads the names
  index with the engine's `search-keys.js`.
- **States of the field:**

| State | The visitor reads |
|---|---|
| An answer | "`<n>` results for “`<words>`”", then the results |
| An empty answer | "Nothing found for “`<words>`”. Try another spelling or fewer letters." |
| The service away | "The search did not load. Here are the cities from A to Z." |

- In the last two states the link "Cities from A to Z" to `/index/place/` stands under the words.
- **Without scripts:** the field is a form that opens `/search/`. All doors are plain links.
- **Catchline:** *The museum sets beside it*: the first tablet, "where every series starts".
- **Title:** Where am I? · The Catchline. **Description:** its opening line. **Card:** the museum's own.

### 2.19 A list from A to Z

- **Address:** `/index/<class>/`, then a letter, a kind or a shared name below it. Classes with a list: `place`,
  `object`, `person`, `state`, `event`, `route`, `monument`, `group`, `holder`, `work`, `source`, `topic`. The
  lists of `period`, `story` and `area` are `/seat/`, `/series/` and `/place/`.
- **For:** to find a record by name without a script.
- **Blocks:** (1) the name "`<Class>` from A to Z", the number of records, one opening line; (2) the letters;
  (3) on the first page, the best-known records and the kinds; on a letter or a kind, the rows; (4) the numbered
  pages; (5) the foot. Each row has the name, the name in another script, the kind, the years, and what tells it
  apart.
- **Data:** `azView`, `listView`, `rowOf`, `thumb`. A record below the floor has a row and no link.
- **A row for a quiet page** has the words "A page about painful history" and no small picture.
- **Catchline:** *The museum sets beside it*: the first record of the list that has a page, "the first in this
  list".
- **Empty:** "The museum has no record of this kind yet."
- **Title:** `<Class>` from A to Z · The Catchline; `<Class>`: `<letter>`, page `<n>` · The Catchline.
  **Description:** the opening line. **Card:** the museum's own.

### 2.20 A full list

- **Address:** `/<class>/<slug>/<group>/`, `/place/<slug>/elsewhere/`, `/seat/<slug>/<class>/`,
  `/area/<slug>/<class>/`; page 2 and on add `/<n>/`. **For:** every record of a group that is too long for its
  page.
- **Blocks:** (1) the kind line with the page it belongs to, as a link; (2) the name, "`<page>`: `<group>`", the
  number, one opening line; (3) the rows; (4) the numbered pages; (5) the foot.
- **Data:** `listView` over `list` of a `Group` or a `ClassGroup`. It exists only when the group is longer than
  its page shows.
- **Catchline:** *The museum sets beside it*: the page it belongs to, "the page this list belongs to".
- **Title:** `<page>`: `<group>` · The Catchline. **Description:** its opening line. **Card:** the museum's own.

### 2.21 Find a name

- **Address:** `/search/`, with `#q=<words>` and, for cities only, `&in=place`. **For:** to find a record by its name,
  or a text by its words.
- **Blocks:** (1) the name "Find a name" and one opening line; (2) the field; (3) the line that announces the
  state; (4) the place for the answers; (5) "Find by name, from A to Z": all lists; (6) the foot.
- **Data:** the names index and the text index of the engine, `search-keys.js` and `search-text.js`. Each
  tablet, record and account gives its text to the index through `ctx.page`.
- **States:**

| State | The visitor reads |
|---|---|
| An answer | "`<n>` results for “`<words>`”"; then "Similar spellings"; then "In the texts of the museum" |
| Only cities asked | the same line, then "Only cities and places are shown." |
| Only cities asked, and an empty answer | "No city or place found for “`<words>`”", then the help of the next row |
| An empty answer | "Nothing found for “`<words>`”. Try another spelling or fewer letters." |
| The service away | "The search did not load. The lists from A to Z below hold every record." |
| Too short | "Type two letters or more." |

- **Spellings that are one.** `schema/search.json` holds them for the names of this museum:
  - Arabic: with and without vowel marks; the forms of alif and hamza; ta marbuta and ha; alif maqsura and ya. Sorani
    Kurdish letters and the Arabic letters that stand for them in older spelling, such as the forms of kaf and ya.
  - Syriac and Hebrew with and without vowel signs, and the final forms of Hebrew letters. Mandaic as the records
    write it.
  - Akkadian and Sumerian in Latin letters: š and s or sh, ṣ and s, ṭ and t, ḫ and h, ĝ and g; long vowels with and
    without their sign; ₂ and 2, ₃ and 3.
  - Arabic names in Latin letters with and without dots, macrons and the signs for hamza and ʿayn, and with and
    without "al-".

  The list grows from the names in the data. The thin slice proves it with a list of questions, each a spelling and
  the record it must find.
- **Without scripts:** "The search needs a script, and the script is off in this browser, so the word you typed
  was not looked up. The lists from A to Z below hold every record."
- **Privacy:** the words stay in the browser. **Catchline:** *The museum sets beside it*: `/index/`, "every door
  on one page".
- **Title:** Find a name · The Catchline. **Description:** its opening line. **Card:** the museum's own.

### 2.22 The map

- **Address:** `/map/`. **For:** to see where the cities, tells and monuments lie.
- **Blocks:** (1) the name "The map" and one opening line; (2) the map; (3) the place for the answer: the names of
  what is in view; (4) "The places as a list", by the five parts, each with its small map; (5) what the map does not
  show, and why; (6) the foot.
- **Data:** the engine's map tools and tiles; points of `place` and `monument` with a sure position;
  `store.areas` for the list.
- **The moving map** is the engine's part of order E-15: `site/kit/atlas.ts` prints its element, and
  `site/scripts/atlas.js` fills it, with the colours of `site/map-styles.json` (`04-design-system.md`, section 12).
  The still map and the lists stand first, and the page is complete with them. The script lays the moving map over the
  still one only when the tiles, the index and the points are there. Nothing is asked of another host.
- **Its files.** The index is `/map/index.json`: `{ "frame", "tiles": { "light", "dark" }, "first", "files": [{
  "file", "box", "group" }], "groups", "notes", "credits" }`. A point is `[lat, lon, id, name, group, step 1 to 3,
  rank 0 to 99, name in its own script or null, its language or null]`. The order of the map says how the points are
  cut into files. No file is above 100 KB. The files hold only records with a sure position, and none that `no_points`
  of `ingest/maps.json` names.
- **Its address** is `#<zoom>/<lat>/<lon>`.
- **Lines and credit.** The picture of the land holds no border. Overlays are off at first, each with its source and
  date. The museum's sentence on borders and the full credit stand under the map and are always visible.
- **States:**

| State | The visitor reads |
|---|---|
| An answer | "`<n>` places in view", then their names as links |
| An empty answer | "The museum has no place in this view. Move the map or make it smaller." |
| The service away | "The map did not load. The list below holds the same places." |

- **Without scripts:** the five small maps with their lists. The large map is absent and no empty frame stands
  in its place.
- **Borders** are off at first. Each has its source and date. The map carries the note "the territories that the
  constitution calls disputed" for those lands.
- **Block 5 reads:** "This map does not show the places of mass graves. It leaves out details that could put a
  damaged or unguarded site at risk."
- **Catchline:** *The museum sets beside it*: the first city in the list of seats, "the first city in the list
  of seats".
- **Title:** The map · The Catchline. **Description:** its opening line. **Card:** the museum's own.

### 2.23 From one to another

- **Address:** `/path/`. **For:** to see how two records are tied, step by step. This is the museum's page on
  the graph.
- **Blocks:** (1) the name "From one to another" and one opening line; (2) two fields, "From" and "To", and the
  button "Find the way"; (3) the place for the answer; (4) "Examples", baked at build time as plain lists of
  links; (5) how many records the graph covers; (6) the foot.
- **Data:** the graph Worker's fixed question on the shortest paths, at most six steps. The numbers come from
  `derived/graph-plan.json`.
- **States:**

| State | The visitor reads |
|---|---|
| An answer | "`<A>` and `<B>` are `<n>` steps apart.", then each step in words |
| An empty answer | "These two are not tied in this museum's records." |
| The service away | "The connections service is resting. Everything on this page is complete without it." |

- **Without scripts:** the fields are absent. The page says "This page needs a script to ask a new question. The
  examples below need none." and shows the examples.
- A step through a painful page is shown in words and marked "A page about painful history".
- **Catchline:** *The museum sets beside it*: `/index/`, "every door on one page".
- **Title:** From one to another · The Catchline. **Description:** its opening line. **Card:** the museum's own.

### 2.24 A page about the museum

These eleven pages are a series, "Colophon of the museum". Its order is the order below, and *Next in this series*
leads through it. The last one says "This is the last tablet of the series."

| Page | Address | What it says |
|---|---|---|
| Who built it | `/about/` | who, for whom, what the museum is and is not; the address iraq@islam.museum; the emblem; what the museum holds |
| How it is written | `/about/method/` | how this museum was made: AI agents built it under the direction of the founder of islam.museum; AI writers; second readers, which are AI models; frames, labels, the seats |
| Written from | `/about/sources/` | the collections of data and the books |
| Under which licences | `/about/licences/` | texts, data, pictures |
| Cite a line | `/about/cite/` | how to cite a page, a paragraph, a state of the data |
| Reading for everyone | `/about/accessibility/` | what works, what does not yet, how to report it |
| What is stored | `/about/privacy/` | no cookies; the theme on the device; the host's script; a letter; the shop and the services for gifts |
| Take the records | `/about/data/` | the files, their form, their licence |
| Open API | `/about/api/` | the records as JSON, the MCP server for AI, the questions to the graph, the terms. The engine writes the words (`site/kit/api-page.ts`); each heading keeps the id of the engine, because the footer leads to `#mcp` |
| Volunteer | `/about/volunteer/` | the work that a visitor can choose; how to begin; "The lines that are still blank", read from the records: cities, parts of the country, things of one holder, writing |
| Donate | `/about/donate/` | where the gift goes; who handles the payment; the seven ways to give of islam.museum |

- **Blocks:** (1) the name and one opening line; (2) the text, with numbered paragraphs; (3) a list, where the
  page has one; (4) the foot.
- **Data:** `store.byClass.get('source')`, `licenceName`, `textLicence`, `dataTermsLine`; every number in an
  element with `data-claim`.
- `/about/privacy/` names `/.webmcp/bridge.js`, the script that the host adds to each page. The address keeps
  the word `privacy`, because a check looks for it. `/about/method/` keeps its address, because the engine links
  to it from every account.
- The large emblem stands at the right of the name on `/about/`, `/about/volunteer/` and `/about/donate/`.
- The address for letters, the shop and the ways to give stand in `site/giving.json`. The cities that the page for
  volunteers may name stand in `site/choices.json` (`wanted`); one that has a record is left out by the build.
- `/about/` also says: "This museum gives no travel advice."
- **Title:** `<page>` · The Catchline. **Description:** its opening line. **Card:** the museum's own.

### 2.25 A wrong address

- **Address:** `/404.html`, for every address that leads nowhere. **For:** to bring the visitor back in.
- **Blocks:** (1) the name "This tablet is not here"; (2) "The address leads to no page of the museum. Perhaps a
  letter is missing."; (3) the field "Find a name", as a plain form to `/search/`; (4) links to the cities from
  A to Z and to "Where am I?"; (5) one catchline, *The museum sets beside it*: the first tablet, "the first
  tablet of the museum".
- **Data:** none. **Without scripts:** the same. It has no colophon, because it was written from nothing.
- **Title:** This tablet is not here · The Catchline. It is not listed by search engines. **Card:** the museum's
  own.

### 2.26 Peoples

- **Address:** `/group/`. **For:** to choose a community or a faith of the land, or the people of a seat or a city.
- **Blocks:** (1) the name "Peoples" and one opening line; (2) "Communities and faiths of the land": one entry for
  each, under the name it uses for itself, with one line and the link to its full strand, `/group/<slug>/`. The
  order is alphabetical, and the page says so; (3) "The people of each seat": the seats in order, each with the
  number of its people and a link to `/seat/<slug>/person/`; (4) "The people of each city": the cities by the five
  parts, each with a link to the block "People and communities here" of its page; (5) links "Persons from A to Z"
  and "Peoples and institutions from A to Z"; (6) the foot.
- **A full strand** is the page of type 14 for a `group`: the community's own account first, academic consensus
  beside it, then its places, its people, its things and the texts in its own script. It has the full look of the
  museum. It is not a quiet page. The painful events are pages of their own that it links to.
- **Data:** `store.byClass.get('group')`, the kinds of peoples, communities and faiths; `chapterView` for the
  people of a seat; `areaView` for the cities; `rowOf`. **Fields:** `label`, `names`, `kind`, `desc`.
- **A seat with few people** has no full list. Its link then leads to the seat's own page.
- **Pictures:** none stands beside a community.
- **Without scripts:** complete.
- **Catchline:** *The museum sets beside it*: the first community in the list, "the first in this list".
- **Empty:** "The museum has no record of a community yet."
- **Title:** Peoples · The Catchline. **Description:** its opening line. **Card:** the museum's own.

## 3. Navigation

### 3.1 The header

| Order | Word | Address |
|---|---|---|
| 1 | The Catchline | `/` |
| 2 | Read | `/series/` |
| 3 | Cities | `/place/` |
| 4 | Seats | `/seat/` |
| 5 | Peoples | `/group/` |
| 6 | Things | `/object/` |
| 7 | Writing | `/script/` |
| 8 | Where am I? | `/index/` |
| 9 | Volunteer | `/about/volunteer/` |
| 10 | Shop | `https://shop.islam.museum/` |
| 11 | Donate | `/about/donate/` |
| 12 | the field "Find a name", button "Find" | a form to `/search/` |

- The emblem stands before the name, inside the same link. It is decoration there: the name is the words of the link.
- Volunteer, Shop and Donate are a list of links of their own, "Lend a hand", so that nobody takes them for doors to the
  collection. From 640 px up they stand at the right of the seven words, in the same ruled row. On an upright phone they
  have a ruled row below the words.

- The header is the same on every page. The word of the current page has `aria-current="page"`, and a heavier
  line under it.
- **On an upright phone** there is no menu button. The first row holds the name and the link "Find" to
  `/search/`. The second part holds the seven words, which wrap on ruled lines. The field itself is not
  in the header there.
- **On a phone on its side** the name and "Find" are the first row, and the words with the three links are the second.
- The header scrolls away with the page. It is not fixed.
- No word, line or control of the header is blue. The emblem keeps its own colours.

### 3.2 The footer

The footer is the colophon of the museum. It is the same on every page and stands below the page's own colophon.

- One line: "This museum was built by AI models. Every fact names its source." Then the licence of the texts and
  of the data.
- The emblem and the name of the museum stand above that line.
- "Colophon of the museum": the pages of 2.24 in their order, without the last two. The engine puts in "Open API" and "MCP for AI" after "Take the records".
- "Lend a hand": Volunteer, Shop, Donate, and the address iraq@islam.museum.
- "The code and the records": the open repository, an outside link (`repositoryUrl`).
- "Sister museums": islam.museum, then each live sister. A museum that is not live is not named. The list comes
  from `family()`.
- The theme switch is the last thing in the footer (section 3.5).
- The footer shows no number, version or date.

### 3.3 The move words

| Words | Where | What they do |
|---|---|---|
| *Next in this series* | the foot of the tablet | opens the next page of the series |
| *Next here* | the foot of the tablet | opens what came next at this city |
| *The museum sets beside it* | the foot of the tablet | opens a page that the museum compares |
| *Read on* | on every catchline, after its line | follows it: the next page opens |
| *Turn over* | beside a text | shows its other face |

*Read on* has one of the museum's two movements; *Turn over* has the other, a cross-fade of 140 ms. The catchline
stays where it is and becomes the opening line of the next page. The text under it is replaced in a cross-fade of 320
ms. Nothing slides. With reduced motion, and without scripts, the next page opens at once.

The whole catchline is one link: its kind, its line and the words "Read on". The clause of the third kind stands
after it as plain text. On the next page the focus is at the top.

### 3.4 Where the visitor is

The block "Where am I?" is the trail. It does not copy the tree of addresses. It says in which lists this page
stands, and at which number in each: "In the series A wall in pieces: tablet `<n>` of `<n>`. In the city:
Samarra. In the seats: Samarra, seat `<n>` of `<n>`." Each name is a link. The kind line at the top gives the
city and the seat without opening the block.

### 3.5 The skip link and the theme switch

- The first thing that Tab reaches is "Skip to the tablet". It leads to `#main`.
- The theme switch is a button in the footer of every page. Its words are "Baked clay" when the light theme is on,
  and "Clay" when the dark one is on. Its accessible name is "Change to the dark theme" or "Change to the light
  theme". It is hidden until its script runs. Without scripts the page follows the device.

### 3.6 The language switch

The museum is in English only now. A language switch will stand later in the header, after the field. Nothing marks
the place until then.

### 3.7 Links to sister museums

They stand in two places: the footer, and the page of a shared subject.

- **A subject whose home is a live sister:** after the opening line stands "The whole account is kept by
  `<museum>`. This page says what it did in Iraq." and a link to the home (`home` of `recordView`).
- **A home that is not live:** the block is absent. `recordView` gives `home` without an address then, and the
  template shows nothing.
- **A record of islam.museum:** the words are "Kept by islam.museum. This page shows a copy." and a link.
- **A people in several lands:** "The same people in our sister museums", with the live ones only.

## 4. Names and titles

**The name line.** The `<h1>` is the English name (`label`). Under it stand the names of today in other scripts,
one for each language that a source gives (`forms`), in this order:

1. for a community or its people and places, the community's own language;
2. Arabic;
3. Kurdish;
4. Syriac, Mandaic, Turkmen, Hebrew and others, in the order of the record.

Older names (cuneiform, Aramaic, Hatran, Middle Persian and others) stand in "Its names", with who used them. A
thing or a text of an old script shows that script on the name line.

- `name()` sets each form, with its language and direction, isolated from the words around it. A name in another
  script is set once in the main text, on first mention.
- **The reading face sets every name**, also in the header, in lists and in catchlines. It holds š, ṣ, ṭ, ḫ, ĝ
  and the small numbers ₂ and ₃. An Arabic name has the Arabic face. On a seat or a city it stands in the Kufic
  face.
- The honorific after the Prophet's name and after a Companion's comes from `honorific()`, once on a page.
- A place in the disputed lands has the name that its people use, with the other names beside it on first
  mention.

**Dates.**

- `date()` and `span()` write them: "836 to 892" in a sentence, "about `<year>` BCE" where the source is not
  exact. Years before the Common Era have "BCE". Years before 1000 have "CE" where the engine writes it.
- From 622 CE on the Hijri year stands beside the date, as "AH `<year>` (computed)", from `hijri()`. The Common
  Era year is first.
- A regnal year, a year named after an official, or a Seleucid year stands as the source gives it (`remark`),
  beside the computed year.
- Two chronologies for one early date are not mixed. The page names the one that its source uses.

**Titles.** `head` writes "`<name>` · The Catchline". The home page is "The Catchline". Two records of one name
are told apart by `fullTitle`: the district for a place, the holder and number for a thing.

**Slugs.**

- `slugify` makes a slug from the English label: small letters a to z, numbers and hyphens. š gives s, ḫ gives
  h, ʿ gives nothing.
- A name that is taken gets a number. A slug never changes.
- **A seat** has the slug of its city: `/seat/samarra/`. The first entry, "Before any seat", has no city, and its slug
  is set by hand. A city that is on the list more than once has its plain name at its first entry. A later entry adds
  the word of its label that tells it apart, for example `<city>-<rule>`. The slugs are set by hand in
  `schema/periods.json`.
- **A series** has the slug of its title: `a-wall-in-pieces`.

## 5. Each screen

| Screen | First tablet | Record page | City page |
|---|---|---|---|
| Phone upright, 360 to 430 | one column, full field | numbers above paragraphs | names stacked, full map |
| Phone on its side* | field and first line in view | name and opening line in view | picture fits the height |
| Tablet | one column with margins | numbers in the left margin | seats list with years at the right |
| Laptop | one column, reading width | small facts beside the text | names and map beside the text |
| Large TV, 1920 × 1080 | larger text, same column | larger text; thick focus ring | lists stay one column |
| Projector, 1280 × 720 | as laptop, light theme advised | facts under the text | as record page |

\* 740 × 360 and 844 × 390.

The rules behind the table:

- The order in the page is the same on every screen. A block that stands beside the text comes after it in the
  page.
- No part is hidden on a small screen, except the field in the header, which becomes the link "Find".
- On an upright phone a paragraph's number stands above its paragraph, at the left. From tablet width it stands
  in the margin.
- The labelled accounts of every page stand one below the other at every width, in equal width and equal type. The
  reading order never changes.
- On a low screen (under 480 high) the `<h1>` begins in the upper half.
- On a TV everything works with arrow keys and one button.
- On a weak projector, ruled lines and the grey line keep the contrast of text.

## 6. Figures that the museum states about itself

No number is typed. A number is read at build time.

| Figure | Where | Read from | `data-claim` |
|---|---|---|---|
| `<n>` records | `/about/` | all classes but `media` | `records` |
| `<n>` places | `/about/`, `/index/place/` | class `place` | `records:place` |
| `<n>` things | `/about/`, `/index/object/` | class `object` | `records:object` |
| `<n>` series | `/about/` | the story files | `stories` |
| `<n>` seats | `/about/`, `/seat/` | class `period` | `records:period` |
| `<n>` data collections | `/about/sources/` | sources of two kinds | `data-sources` |
| `<n>` tablets | `/series/` and a series | `parts` of the story | none |
| `<n>` things kept elsewhere | a city, `/object/` | `found_at` and `held_by` | needs a new claim |
| `<n>` things of a holder | `/holder/<slug>/` | the `held_by` group | none |
| `<n>` from a seat or part | seat and area pages | `chapterView`, `areaView` | none |
| `<n>` rows of a list | every list | `total` of `listView` | none |
| `<n>` of `<n>` in the graph | `/path/`, `/about/method/` | `derived/graph-plan.json` | needs a new claim |

- A figure with "none" is the length of a list on that page or one link away. It stands in a `count` element.
- "Needs a new claim" means that the check `claims` cannot count it yet. Until the engine adds the claim, the
  pages about the museum do not state the figure.
- "Kept elsewhere" counts only things whose findspot and holder are both known. The page says so.

## 7. What waits for the material

From section 11 of the concept:

| Open choice | It changes |
|---|---|
| Which series the museum opens with, beyond the slice | 1 (the first lines), 2, 3 and 4 |
| Whether a small city that held rule briefly gets a seat | 8 and 9; block 5 of type 6; the seat slugs |
| The rows that name or are led by a listed group | 14 and 17, all lists, the search, the map |

- Until the first choice is made, the first tablet shows the one series of the slice, "A wall in pieces".
- A small city without a seat of its own stands in words in the entry of its neighbour, and links to its city
  page.
- The rows of the third choice are dropped or rewritten before any import. No template handles them.

**What this document needs from the engine, and the clone read for it does not have:**

- The seat of a record where two seats overlap. `chapterForYear` gives a dated record to the shortest seat,
  whatever its city. The import must name the seat (`in_period`) for such records.
- A field for a text with its script, its reading and its English, which Turn over shows.
- Two claims of section 6.

## 8. Choices made in this document

**Addresses**

- A `topic` of kind `script` is the record behind a page `/script/<slug>/`. The concept names no class for
  scripts.
- The landing pages of Cities, Peoples and Things are `/place/`, `/group/` and `/object/`: the class word without a
  slug. Peoples is number 26 in the table of page types, so that the numbers of the others stay.
- The lists A to Z stand below `/index/`, so that no letter can be taken for the slug of a record.
- The map is `/map/`, and the graph is `/path/`, named "From one to another". The concept names both parts and
  no address.
- The pages about the museum stand at `/about/`, because the engine links to `/about/method/`.
- A part of the country in one seat has no page of its own. Its number stands on both pages.

**Words**

- The field in the header is "Find a name" and not "Search", because the two older sisters use that word there.
- The class `area` is called "part of the country".
- The footer words and the names of the eleven pages about the museum. The concept gives only their subject.
- The theme switch says "Clay" and "Baked clay", after the two firings of the concept.
- "A page about painful history" stands before every link that leads to a quiet page.
- The headings of the blocks in section 2, where the concept gives none.

**Catchlines**

- They stand above the colophon. On a quiet page the grey line stands below it, as the last line of the page.
- The seats are a series, and so are the pages about the museum.
- The rules for *The museum sets beside it* when nobody has chosen a page by hand.
- The first tablet shows more than three catchlines, because the concept puts every opening series there.

**Pages**

- The search field with three states stands on the page `/index/`. The block "Where am I?" on other pages has no
  field.
- The front of a series lists all its first lines.
- Turn over works without scripts, as section 8 of the concept says. Section 6 says that both faces stand
  without scripts. Here both stand only in print or where the CSS is not applied.
- Pages on 1933, 1941 and 1950 to 1951 are quiet pages. The concept does not list them, but their frame is of
  the painful kind.
- The seat that holds the painful years is not quiet as a whole.
- On a quiet page the accounts stand in the order of the frame, as the method document says.
- A record with the flag `contested` gets no preview card with a picture. The engine would still give one.
- The line "Written by an AI model" moves from the end of the account to the colophon.
- A record older than Uruk belongs to the first entry of the list, "Before any seat" (decision D9).
- On an upright phone the header has no menu button. The words wrap.
