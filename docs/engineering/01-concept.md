# The Catchline: the concept

26 December 2026. This is the first design document of iraq.islam.museum. It fixes the idea, the parts and the rules.
The charter of the eight museums is `docs/engineering/07-eight-designs.md` in `amado2k5/museum-engine`; this museum
must stay apart from the other seven and from Egypt and Morocco as that charter says. The idea grew from "The
Catchline" in `docs/kickoff/`, which the kickoff file recommends; the design here is this museum's own.

## 1. The idea

The scribes of Mesopotamia kept long works on many tablets. So that a reader could find the next tablet, the scribe
wrote its first line at the foot of the one before. That line is the **catchline**. Below it came the colophon: which
tablet of which series this is, who wrote it, and from which original.

**In this museum every page ends with its catchline: the first line of the page that comes next.** A visitor does not
choose from a menu at the end of a page. The visitor reads one more line and is already on the way. Every page also
has a colophon that says where it stands and what it was written from.

Time is not drawn as a line. It is a **list of seats**, as in the Sumerian King List, where rule passes from one city
to the next. The cities are the rooms of the museum.

## 2. Who comes, and what the first minute gives them

| Visitor | First minute |
|---|---|
| Someone looking for their own city, town or village | Types its name. Its page opens with its tells, its old names and the seats it lived under. Its catchline leads to the nearest older place. |
| A child | The first tablet of a series with a picture and four sentences. The catchline is a question that the next tablet answers. |
| A student or a teacher | A seat: which city held rule, who ruled, for how long, what was written then. Paragraphs are numbered, so a line can be cited. |
| A scholar | A text with both faces: the script, and the reading. The colophon names the edition, the holder and the licence. |
| A traveller | A city: what stands, what is under the ground, what is kept in museums elsewhere. |
| A family that left | Their city and their community's own strand, told with its own sources and its label, in its own script. |

## 3. The parts

| Part | Address | What it is |
|---|---|---|
| The first tablet (home) | `/` | A short opening text. Under it, the first line of each series that starts here, and the field "Find a city". |
| A series and its tablets | `/series/<slug>/`, `/series/<slug>/<n>/` | A guided sequence of pages. The stories and exhibits of this museum are series. |
| A city or place | `/place/<slug>/` | A room: its names, its mounds, what was found here, and the seats it lived under, in order. |
| The seats | `/seat/`, `/seat/<slug>/` | The list of where rule sat, and one page for each entry: the city, the years, the rulers, the neighbours. |
| A thing | `/object/<slug>/` | The object, the city it comes from, and where it is kept. |
| A person, a state, a monument, an event, a work, a group | `/<class>/<slug>/` | Record pages, each one shaped as a tablet with a colophon. |
| The peoples | `/group/`, `/group/<slug>/` | The communities and faiths of the land, each with its full strand, and the way to the people of each seat and city. |
| A script | `/script/<slug>/` | One writing system, with texts as text and both faces. |
| Where am I? | on every page, and `/index/` | The index of doors: every series, city and seat that this page belongs to, and its number in each. |

Header words, seven: **Read** (the series), **Cities**, **Seats**, **Peoples**, **Things**, **Writing**, **Where am
I?**, and the search field. The footer is the colophon of the museum: who built it, from what, under which licences.
Three links below the words, "Lend a hand", lead to Volunteer, Shop and Donate (decision D12).

## 4. Time: the seats

These are working entries for the design. The binding list, with years and sources, is set in `schema/periods.json`
by work order; no page states a date from this table.

| Seat | Working span |
|---|---|
| Before any seat: caves, first villages and the first towns | to about 4000 BCE |
| Uruk and the first cities | about 4000 to 2900 BCE |
| Kish, Ur, Lagash and Umma: the city states | about 2900 to 2350 BCE |
| Akkad | about 2334 to 2154 BCE |
| Ur, the Third Dynasty | about 2112 to 2004 BCE |
| Isin and Larsa | about 2000 to 1763 BCE |
| Babylon, the first dynasty | about 1894 to 1595 BCE |
| Dur-Kurigalzu and Babylon under the Kassites | about 1595 to 1155 BCE |
| Assur | from about 2000 BCE; a kingdom from the 1300s BCE |
| Kalhu, Dur-Sharrukin and Nineveh | 878 to 612 BCE |
| Babylon again | 626 to 539 BCE |
| Babylon under the Persian kings | 539 to 331 BCE |
| Seleucia on the Tigris | about 305 to 141 BCE |
| Ctesiphon; beside it Hatra and al-Hira | about 141 BCE to 637 CE |
| Kufa and Basra | from the 630s; Kufa the caliph's seat 656 to 661 |
| Wasit, under the caliphs of Damascus | from about 702 |
| Baghdad | founded 762 |
| Samarra | 836 to 892 |
| Baghdad again | 892 to 1258 |
| Baghdad under rulers who sat elsewhere, and the Jalayirids | 1258 to 1534 |
| Baghdad, Mosul and Basra under the Ottoman sultans | 1534 to 1917 |
| Baghdad: the Mandate, the Kingdom, the Republic; Erbil for the Kurdistan Region | 1917 to today |

The list says plainly when rule sat outside today's Iraq, and when two seats stood at one time: Assur beside Babylon,
Hatra beside Ctesiphon. Each entry gives the reason it is on the list and the source of its years.

## 5. The land: cities are rooms

- A visitor moves from city to city. Cities are grouped, in words only, as the south and the marshes, the middle, the
  north and the Jazira, the mountains, and the west and the Euphrates road. Then come the governorates and districts
  of today, read from the data.
- Neighbouring lands appear where a seat's rule reached them. They are named and linked, and a subject whose home is
  a sister museum gets the link there.
- **Things kept elsewhere come home to their city.** Each city page has a list, "From here, kept elsewhere", with the
  holder and the provenance the holder states. An object page says both in one line: "From Samarra. Today at <holder>,
  <city>."
- The places of mass graves, and details that could put a damaged or unguarded site at risk, are not shown.

## 6. Many scripts on one page: turn over

A tablet has two faces. A text in this museum has two as well. One face shows the script as text: cuneiform, Aramaic,
Hatran, Syriac, Mandaic, Hebrew, Middle Persian, Arabic, Kurdish. The other face shows the reading in Latin letters
and the English. A visitor **turns over**. In print, and where the CSS is not applied, both faces stand one under the
other. A name in another script is set once, on first mention, marked with its language and direction, and isolated.

## 7. Shape, colour, type and motion

- **Shape.** The page is a tablet: one surface with cushion corners. Entries are divided by ruled lines, as a scribe
  ruled the clay. Paragraphs of the main text carry a number in the margin, and each number is a link that can be
  cited. The colophon closes every page: series and tablet number, the sources, "written by an AI model" and the date
  it was checked. There are no cards inside the tablet.
- **Colour.** One material in two firings: clay for the light theme, baked clay and bitumen for the dark theme. A link
  is text of the page's own colour with a line under it. **Lapis blue is used for one thing: the catchline.** A page
  therefore has exactly one blue place, and it is the way on.
- **Type.** One sturdy reading face with low contrast, which holds the Assyriologists' letters and subscript numbers
  (š, ṣ, ṭ, ḫ, ĝ, ₂, ₃). One plain face for the interface. Arabic in a Kufic face for names on a seat or a city, since
  Kufa gave that hand its name, and a text face for running Arabic. The measured choice is in `04-design-system.md`.
- **Motion.** Two movements. "Read on": the catchline stays where it is, and the text under it is replaced by the next
  tablet in a cross-fade of 320 ms. Nothing slides. Turning over is a cross-fade of 140 ms. Both stop for a visitor
  who asks for reduced motion.

## 8. The signature interactions, exactly

1. **The catchline.** At the foot of every page, up to three, each with its kind in words:
   - *Next in this series*: the order is the series' own.
   - *Next here*: what came next at this city. The order comes from the sources, and the colophon names them.
   - *The museum sets beside it*: a comparison that this museum makes. One clause says why.
   Each catchline shows the true first line of the page it leads to, read from that page at build time. A page that
   ends a series says so: "This is the last tablet of the series." To follow a catchline is to **read on**.
2. **Turn over.** Two faces of a text, built with form controls and CSS, so it works without scripts.
3. **Where am I?** A `<details>` block on every page with the page's number in each series, its city and its seat.
   The full index is a page of its own. Three states are designed for the search field in it, and the thin slice
   tests them: results, no result, and search not loaded (a link to the list of cities A to Z).

## 9. The quiet page

Pages on the Ba'th years, Halabja and the Anfal, the wars since 1980, the years since 2003, the years 2014 to 2017, the
genocide of the Yazidis, and the damage to Mosul, Nimrud, Hatra and Nineveh are quiet pages. They carry no picture as
decoration and no blue catchline. In its place one grey line leads to a calmer page, and says where it leads. The
labelled perspectives (Sunni, Shi'i, Kurdish, Christian, Yazidi, academic, and UN or official sources) stand in equal
blocks in the order the frame states. Where a listed organisation took part, the page says "an armed group" and
never gives a name, a symbol, a quotation or a link. The frames are in `05-editorial-frames.md`.

## 10. What this museum never does

No "cradle of civilisation" as a headline. No Thousand and One Nights fantasy: no flying carpets, lamps or harems. No
winged bull or ziggurat as a logo. No photograph of war, ruin or looting as decoration, and no photograph of the dead,
the wounded or the detained. No picture of a prophet, a Companion, or of 'Ali, al-Husayn or Zaynab: the object keeps
its record and its text, and the picture is never shown.

## 11. Choices that wait for the material

- Which series the museum opens with, beyond the slice: decided from what the first import holds.
- Whether small cities that held rule for a short time get a seat of their own or stand under a neighbour: decided
  entry by entry, from the sources.
- The reading of the rows that the ground work's screen let through although they name or are led by a listed group:
  they are dropped or rewritten before any import (engine work order on the hard block).

## 12. The thin slice

Samarra under the Abbasid caliphs: the city, the seat "Samarra, 836 to 892", a caliph, wall fragments with open
pictures kept abroad, two early photographs of the site, and one series, "A wall in pieces", with its catchlines. Also
search, the map, the graph, the publisher in plan-only mode and the Worker in the local runtime.
