# The Catchline: the design system

26 December 2026. This document fixes how the museum of Iraq looks and moves: colour, type, shape, motion, and
each screen. It follows `01-concept.md` (the idea) and `03-information-architecture.md` (the pages). The numbers
are also in `site/design.json`, which the build and the checks read; where this document and that file differ, the
file is wrong and is corrected. The engine's charter (`docs/engineering/07-eight-designs.md` in `museum-engine`)
says what the eight museums share and what each must own.

A tablet: one surface of one material, ruled by a scribe, closed by a colophon. A page has one blue place, and it is
the way on.

## 1. Colour

- One material in two firings: clay (light theme), baked clay and bitumen (dark theme). The tablet is `ground`;
  the table around it is `ground2`.
- A link is text of the page's own colour with a line under it, 1 px, 3 px below the baseline. A visited link
  takes `ink2`.
- Lapis (`accent`) is used for the catchline at the foot of the page and for nothing else in the page. The focus
  ring is lapis as well: it marks where the keyboard is.

Both themes are complete. The theme follows the visitor's system setting, and a control in the footer changes it; the
choice is kept on the visitor's device and sent nowhere.

| Token | Light | Dark |
|---|---|---|
| `ground` | `#E6D6BA` | `#221A12` |
| `ground2` | `#D9C7A6` | `#29221C` |
| `ink` | `#2A211A` | `#E9DDC8` |
| `ink2` | `#55473A` | `#B9AB92` |
| `rule` | `#7C6B55` | `#85765F` |
| `link` | `#2A211A` | `#E9DDC8` |
| `visited` | `#55473A` | `#B9AB92` |
| `accent` | `#1C3C8C` | `#93B2FF` |
| `onAccent` | `#FFFFFF` | `#1C1713` |
| `focus` | `#1C3C8C` | `#93B2FF` |
| `focus_on_accent` | `#E6D6BA` | `#221A12` |

### 1.1 Contrast

Every colour is measured on the surface it stands on. Text needs 4.5 to 1 and a control or a mark needs 3 to 1
(WCAG 2.2, level AA). The engine's contrast check reads the surfaces from `site/design.json` and fails for a colour
in a style sheet that no surface lists.

| Theme | Surface | Colour | Value | On | Ratio | Needs |
|---|---|---|---|---|---|---|
| light | ground | ink | `#2A211A` | `#E6D6BA` | 11.04 | 4.5 |
| light | ground | ink2 | `#55473A` | `#E6D6BA` | 6.26 | 4.5 |
| light | ground | link | `#2A211A` | `#E6D6BA` | 11.04 | 4.5 |
| light | ground | visited | `#55473A` | `#E6D6BA` | 6.26 | 4.5 |
| light | ground | rule | `#7C6B55` | `#E6D6BA` | 3.59 | 3 |
| light | ground | focus | `#1C3C8C` | `#E6D6BA` | 7.08 | 3 |
| light | ground | accent | `#1C3C8C` | `#E6D6BA` | 7.08 | 3 |
| light | ground2 | ink | `#2A211A` | `#D9C7A6` | 9.52 | 4.5 |
| light | ground2 | ink2 | `#55473A` | `#D9C7A6` | 5.39 | 4.5 |
| light | ground2 | link | `#2A211A` | `#D9C7A6` | 9.52 | 4.5 |
| light | ground2 | visited | `#55473A` | `#D9C7A6` | 5.39 | 4.5 |
| light | ground2 | focus | `#1C3C8C` | `#D9C7A6` | 6.11 | 3 |
| light | accent | onAccent | `#FFFFFF` | `#1C3C8C` | 10.12 | 4.5 |
| light | accent | focus | `#E6D6BA` | `#1C3C8C` | 7.08 | 3 |
| dark | ground | ink | `#E9DDC8` | `#221A12` | 12.77 | 4.5 |
| dark | ground | ink2 | `#B9AB92` | `#221A12` | 7.60 | 4.5 |
| dark | ground | link | `#E9DDC8` | `#221A12` | 12.77 | 4.5 |
| dark | ground | visited | `#B9AB92` | `#221A12` | 7.60 | 4.5 |
| dark | ground | rule | `#85765F` | `#221A12` | 3.88 | 3 |
| dark | ground | focus | `#93B2FF` | `#221A12` | 8.21 | 3 |
| dark | ground | accent | `#93B2FF` | `#221A12` | 8.21 | 3 |
| dark | ground2 | ink | `#E9DDC8` | `#29221C` | 11.67 | 4.5 |
| dark | ground2 | ink2 | `#B9AB92` | `#29221C` | 6.94 | 4.5 |
| dark | ground2 | link | `#E9DDC8` | `#29221C` | 11.67 | 4.5 |
| dark | ground2 | visited | `#B9AB92` | `#29221C` | 6.94 | 4.5 |
| dark | ground2 | focus | `#93B2FF` | `#29221C` | 7.50 | 3 |
| dark | accent | onAccent | `#1C1713` | `#93B2FF` | 8.51 | 4.5 |
| dark | accent | focus | `#221A12` | `#93B2FF` | 8.21 | 3 |

## 2. Type

| Role | Face | Use |
|---|---|---|
| Reading | Libertinus Serif | All running text, and every name of a person, a place or a thing, wherever it stands |
| Interface | Libertinus Serif | The same face: the museum's own words, labels and figures, one step smaller |
| Arabic script | Scheherazade New; Noto Kufi Arabic | As the table of scripts says |

All faces are under the SIL Open Font License. The measured coverage is in the engine's
`docs/engineering/notes/font-lab.md`. Font files are files of this repository, split by Unicode range and cut to the
characters that the records use. No page fetches a font from another host.

| Step | Size at 19 px base | Use |
|---|---|---|
| -1 | 15 px | notes, captions, the colophon or foot |
| 0 | 19 px | running text |
| 1 | 24 px | lead sentence, headings inside a block |
| 2 | 29.5 px | heading of a block |
| 3 | 37 px | heading of a page on a phone |
| 4 | 46.5 px | heading of a page |
| 5 | 58 px | the name of the museum on the home page |

- Scale 1.25. Line height 1.5 for running text, 1.2 for headings. Measure 62 characters at most.
- Interface text is 16 px at the least. Headings have weight 700; running text 400.
- Sizes are set in `rem`, so a visitor's own text size is kept. Text can be enlarged to 200 % without loss, and the
  page reflows at 320 px width without sideways scrolling.
- Figures in tables and counts have equal width (`font-variant-numeric: tabular-nums`).
- A string in another script is one element with `lang` and `dir`. Inside a line of another direction it is
  isolated (`<bdi>` or `dir` on its own element). Arabic text in parentheses inside a Latin line is wrapped in the
  isolates U+2066 and U+2069 by the engine, so that the parentheses do not turn.
- The first screen preloads two font files at most: the reading face in weight 400 and its italic, each for the
  basic Latin range. Every other range loads when a page uses it, with `font-display: swap` and a fallback of
  matched width so that lines do not jump.

### 2.1 Scripts

| Script or language | Face |
|---|---|
| Cuneiform | Noto Sans Cuneiform |
| Imperial Aramaic | Noto Sans Imperial Aramaic |
| Hatran | Noto Sans Hatran |
| Syriac | Noto Sans Syriac |
| Mandaic | Noto Sans Mandaic |
| Hebrew | Noto Serif Hebrew |
| Middle Persian | Noto Sans Inscriptional Pahlavi |
| Arabic, running text | Scheherazade New |
| Arabic, the name of a seat or a city | Noto Kufi Arabic |
| Kurdish in Arabic letters | Scheherazade New |
| Transliteration of Akkadian and Sumerian | Libertinus Serif: italic for Akkadian, spaced small letters for Sumerian, subscript numbers |

These faces are chosen from measured coverage of their character maps; joining and shaping are tested in the thin
slice's browser check. That check uses a real name from the records for each script, and the check `fonts` then
holds the face for every built page. A script that Unicode does not hold is shown as a picture of the object, with
its reading as text. Search finds a name with and without its marks; the folds for this museum are in
`schema/search.json`.

### 2.2 Large screens

Running text (step 0) grows with the width of the screen, and every other size grows with it. The numbers are
`type.steps` in `site/design.json`.

| Step | Up to 1599 px | From 1600 px | From 1920 px | From 2560 px | From 3840 px |
|---|---|---|---|---|---|
| -1 | 15 px | 16 px | 17 px | 24 px | 34.5 px |
| 0 | 19 px | 20 px | 21.5 px | 30 px | 43 px |
| 1 | 24 px | 25 px | 27 px | 37.5 px | 54 px |
| 2 | 29.5 px | 31.5 px | 33.5 px | 47 px | 67 px |
| 3 | 37 px | 39 px | 42 px | 58.5 px | 84 px |
| 4 | 46.5 px | 49 px | 52.5 px | 73 px | 105 px |
| 5 | 58 px | 61 px | 65.5 px | 91.5 px | 131 px |
| interface, at the least | 16 px | 17 px | 18 px | 25.5 px | 36 px |

- A projector that shows 1280 × 720 gets the same layout as a laptop, with the body size one step up: 20 px, the
  size from 1600 px. The style sheet knows it by a page area of exactly 1280 by 720 px, so a window of exactly that
  size gets it too.
- The columns are set in `rem` and grow with the text, so a line keeps its number of letters.

## 3. Shape and space

- The tablet has cushion corners of 14 px and a 2 px inner line along its edge. Nothing inside it has a border or
  a corner.
- Entries are divided by ruled lines of 1 px.
- Each paragraph of the main text has a number in the margin. The number is a link to the paragraph.
- The colophon closes every page, set one step smaller, after one ruled line of 2 px.
- The catchline stays in its place when the visitor reads on: the text under it is replaced. Nothing slides.

- Corners: controls 3 px, panels 14 px, figures 2 px.
- Space is counted in steps of 4 px: 4, 8, 12, 16, 24, 32, 48, 64, 96.
- Texture: ruled lines 1 px between entries; a 2 px inner line along the edge of the tablet. Textures are drawn in
  CSS or SVG by the build. No texture is a photograph, and none lies behind text.
- Layout: tablet. Text column 46 rem at most. Margin: paragraph numbers in the margin from 768 px up; above the
  paragraph on phones.

### 3.1 Addresses and words that are this museum's own

- The museum's own structures: `/series/<slug>/`, `/seat/<slug>/`, `/script/<slug>/`.
- A class whose page stands at an own address: `period` at `/seat/<slug>/`; `story` at `/series/<slug>/`; `topic:script` at `/script/<slug>/`. The class address redirects to it (engine decision E16).
- Lists by name stand under `/index/`, and the page that ties two records is `/path/`.
- The header: Read, Cities, Seats, Peoples, Things, Writing, Where am I?. The field in it says "Find a name". The
  move words: Read on, Turn over.
- The caption that says where a thing is kept: "Today at <holder>, <city>". It never has "From here." before it.
- The footer has this museum's own words: "Colophon of the museum", "The code and the records", "Sister museums", and
  "Lend a hand" for Volunteer, Shop, Donate and the address for letters.

### 3.2 The emblem

- Two tablets, one after the other, each with a mark in lapis. The drawing is `site/static/emblem.svg`. It stands on a
  tile of bitumen of its own, so one drawing serves both themes. It is not redrawn, turned, coloured anew or cut.
- ChatGPT drew it. There were two rounds for the family, and the drawing of the first round was kept for this museum.
- It stands in the header before the name, in the footer above the groups, large on About, Volunteer and Donate, in the
  browser tab, on the start screen of a phone, and on the preview card.
- `favicon.svg`, `apple-touch-icon.png` and the emblem on `share.jpg` are made from it: `node tools/card.mjs`.
- Sizes: 32 px in the header (24 px on a phone on its side), 48 px in the footer, 128 px at the right of the name of About,
  Volunteer and Donate (88 px on a phone, 64 px where it is narrower than 384 px). It adds no height to a page. All sizes are set in `rem` and grow with the text. The browser tab shows it at 16 px.
- It is decoration beside the name and has an empty text alternative. Its lapis marks no link: the catchline is still
  the one blue place that leads on.

## 4. Motion

| Move | Time | Curve | What moves |
|---|---|---|---|
| readOn | 320 ms | `cubic-bezier(.3,0,.1,1)` | the catchline stays where it is, and the text under it is replaced by the next tablet, as a cross-fade |
| turnOver | 140 ms | `linear` | a plain change of face, as a cross-fade |

- These are the only movements of the museum. Nothing moves by itself: no carousel, no parallax, no film that starts
  alone.
- With `prefers-reduced-motion: reduce`, every movement is replaced by an immediate change.
- A movement never carries meaning alone: the page that it leads to has its own address and its own heading.

## 5. Each screen

| Screen | What changes |
|---|---|
| Phone, upright (320 to 430 wide) | The tablet fills the width, with a 12 px margin of `ground2`. Paragraph numbers stand above the paragraph, not in the margin. The seven header words wrap on two lines of 44 px at 320 px width; there is no menu button. "Lend a hand" has a ruled row below them. |
| Phone, on its side (740 × 360, 844 × 390) | The name and "Find" stand on the first line, the seven header words and "Lend a hand" on the second. The catchlines stand side by side. |
| Tablet (768 to 1024) | Paragraph numbers move to the margin. Text column 46 rem at most. |
| Laptop (1280 to 1440) | The tablet is centred, 52 rem wide. The two faces of a text may stand side by side when "Turn over" is not used. |
| Projector (1280 × 720) | The same layout as the laptop, with the body size one step up: 20 px. |
| Wide screen (1600) | As the laptop, base size 20 px. |
| Large screen (1920) | As the laptop, base size 21.5 px. |
| TV and projector (2560, 3840) | Base size 30 px and 43 px. The catchlines are the first stop of the remote after the heading. |

- This design is drawn for these sizes, and the thin slice tests it at them: 320 × 568, 360 × 740, 390 × 844,
  430 × 932, 740 × 360, 844 × 390, 768 × 1024, 1024 × 768, 1280 × 720, 1366 × 768, 1440 × 900, 1600 × 900,
  1920 × 1080, 2560 × 1440, 3840 × 2160.
- From 1600 px up the base size grows by the steps of section 2.2, because a large screen is read from further away.
- Nothing depends on a pointer: every control can be reached and used with the keys of a keyboard or a remote,
  in the order of the page.
- A phone on its side has little height. No bar stays fixed that takes more than 48 px of it.

## 6. Controls and states

- The focus ring is 3 px in the `focus` colour, 2 px away from the control, on every control and link. It is never
  removed. On a block of the `accent` colour it takes `focus_on_accent`. It has 3 to 1 on every ground (section 1.1).
- A control is at least 44 by 44 px. A link in running text is exempt, as WCAG allows.
- A part that a script fills has three designed states: an answer, an empty answer, and the service away. The words
  of each are in `03-information-architecture.md`. In the third state the page gives a plain link that does the
  same work without the service.
- Every page is complete without scripts. A script may add a movement or a filter; it never adds content.
- No state is shown by colour alone: the current place has words ("you are here") or `aria-current`, and a mark.

## 7. A slow connection

- The text of a page is in its HTML. Style sheets, fonts and pictures come after it and never hold it back.
- Every picture has its width and height in the HTML, loads lazily below the first screen, and has a text
  alternative. A page is useful before any picture has arrived.
- The budgets for style sheets and scripts are in `museum.json`, and the built check holds them.
- The browser check loads pages over a slow connection (150 ms for each request, pictures half a second late) and
  fails when the page jumps while it arrives.

## 8. The quiet page

A page about painful history carries `data-tone="quiet"`. On it:

- No lapis: in place of the blue catchline, one grey line (`ink2`) leads to a calmer page and says where it leads.
- No picture as decoration.
- The accounts stand one below the other at every width, as ruled entries of equal width and equal type.

- It never has a preview card with a picture. It uses the museum's text card.

## 9. The preview card

`/share.jpg`, a JPEG of 1200 by 630 px: the tablet of the dark theme, the emblem beside the name in Libertinus Serif, the
tagline, and under them one block in lapis. A record with a picture that may be shown uses that picture, cut by the engine. A record under a
frame, or with a caution flag, uses `/share.jpg`.

## 10. What this design does not use

- Nothing that Egypt's or Morocco's museum uses as its voice: their faces, their grounds, their header words, their
  motion.
- No ruin at sunset, no war picture as decoration, no pattern taken from a people as wallpaper.
- No picture of a prophet or a Companion, in any tradition's art. Human remains stand behind a notice with a blurred
  preview.

## 11. What the thin slice proves

- Each face of section 2 with real names, in both themes, at 320 px and at 3840 px.
- Each movement of section 4, with and without reduced motion.
- The contrast table against the rendered page, not only against the tokens.

## 12. The land map

A clay tablet: there is almost no relief, and the two rivers and their water, in lapis, carry the map.

The file `site/map-styles.json` holds these colours for both themes. The engine draws the land with them
(order E-09, `tools/maps/build-basemap.py`), and the moving map takes the colour of its places from it
(`03-information-architecture.md`, section 2.22). The file is final, by decision E30 of the engine; no order changes it.

| What it is | Name in the file | Light | Dark |
|---|---|---|---|
| The ground of the page | `background` | `#E6D6BA` | `#221A12` |
| Bare land, in shadow | `land.shadow` | `#D3C09C` | `#1A130D` |
| Bare land, flat | `land.flat` | `#E2D1B2` | `#2A2118` |
| Bare land, in the light | `land.light` | `#EFE2C9` | `#3C3023` |
| Farmland, in shadow | `cultivated.shadow` | `#CDB88F` | `#31271A` |
| Farmland, flat | `cultivated.flat` | `#D3BF97` | `#392E1F` |
| Farmland, in the light | `cultivated.light` | `#DCCAA6` | `#443726` |
| Scrub | `scrub` | `#DBC9A4` | `#30271B` |
| Built land | `built` | `#C2A987` | `#4A3C2B` |
| Wetland | `wetland` | `#B4BDC0` | `#2B3546` |
| Shallow water | `water_shallow` | `#7F92C4` | `#38508F` |
| Deep water | `water_deep` | `#A6B1CE` | `#25345C` |
| Rivers | `river_line` | `#5F78B8` | `#4A66B0` |
| Canals | `canal_line` | `#7F92C4` | `#38508F` |
| The coast | `coast_line` | `#7C6B55` | `#85765F` |
| A place on the map | `point` | `#2A211A` | `#E9DDC8` |
| Strength of scrub, a share of 1 | `scrub_strength` | 0.3 | 0.3 |
| Strength of built land, a share of 1 | `built_strength` | 0.8 | 0.8 |
| Strength of the coast, a share of 1 | `coast_strength` | 0.5 | 0.5 |
| Strength of the relief on farmland, a share of 1 | `relief_on_cultivated` | 0.2 | 0.2 |

- A place has at least 3 to 1 against every layer of the land, the shadows included.
- The picture of the land holds no border and no name.
