# The Catchline: decisions

The decisions of the museum of Iraq, each with what was decided, why, and how to reverse it. The shared engine's
decisions (E1 and following) are in `docs/decisions.md` of `amado2k5/museum-engine`. Phase B adds its own decisions
below these, with the next number.

All decisions below are of 26 December 2026.

## D1 · The idea: The Catchline

**Decided.** A tablet: one surface of one material, ruled by a scribe, closed by a colophon. A page has one blue
place, and it is the way on. The header says Read, Cities, Seats, Peoples, Things, Writing, Where am I?. The move
words are Read on, Turn over.

**Why.** Writing on clay began in this land, and a tablet ends with a catchline: the first line of the tablet that
follows. The museum is read on in the same way. Egypt's museum is entered through a timeline and a room, and
Morocco's through its own; a third museum of the same build would be one site in another colour.

**To reverse.** The idea cannot be changed without a new concept, journeys and architecture. Change `01-concept.md`
first.

## D2 · One page for each thing

**Decided.** The classes that stand at this museum's own addresses: `period` at `/seat/<slug>/`; `story` at
`/series/<slug>/`; `topic:script` at `/script/<slug>/`. The class address answers with a permanent redirect. Every
other class keeps `/<class>/<slug>/`.

**Why.** Engine decision E16. Two pages for one age or one land would drift apart, and links from sister museums use
the class address.

**To reverse.** Remove the class from `standsFor` in `site/museum.ts` and from `site/design.json`; the engine then
writes the redirects the other way.

## D3 · Words and addresses that are this museum's own

**Decided.** Lists by name stand under `/index/`, the page that ties two records is `/path/`, and the field in the
header says "Find a name". The caption that says where a thing is kept: "Today at <holder>, <city>". After the
comparison the header word "Scripts" became "Writing", because Turkey has "Scripts". The field says "Find a name".

**Why.** The eight museums were compared pair by pair (`09-eight-designs-compared.md` in the engine). A word that
two museums share makes them one site.

**To reverse.** Change the word in `03-information-architecture.md` and in `site/design.json`, and add a row to the
redirect table for an address that was published.

## D4 · Typefaces

**Decided.** Reading: Libertinus Serif. Interface: Libertinus Serif. Arabic script: Scheherazade New, Noto Kufi
Arabic. The reading face sets every name.

**Why.** One material, one face. Libertinus Serif has the italic and the small letters that the transliteration of
Akkadian and Sumerian needs. Hebrew is set in Noto Serif Hebrew. Scheherazade New holds Arabic and Sorani Kurdish; a
Kufic face sets the name of a seat or a city. The choice rests on measured coverage
(`docs/engineering/notes/font-lab.md` in the engine), and no sister uses these faces in these roles.

**To reverse.** Change the face in `site/design.json`, run the lab's script for it, and let `check fonts` read the
built pages.

## D5 · Colour

**Decided.** Light ground `#E6D6BA`, dark ground `#221A12`; links `#2A211A` and `#E9DDC8`. After the comparison the
dark ground became a browner bitumen (`#221A12`), away from Yemen and Pakistan. Lapis stays the colour of the
catchline and of nothing else.

**Why.** Each colour is measured on the surface it stands on and meets WCAG 2.2 AA; the table is in
`04-design-system.md`. The colours are those of materials of this land, named in the concept.

**To reverse.** Change the value in `site/design.json`; the contrast check and the comparison with the sisters must
pass again.

## D6 · Motion

**Decided.** The museum has 2 movements: the catchline stays where it is, and the text under it is replaced by the
next tablet, as a cross-fade (320 ms); a plain change of face, as a cross-fade (140 ms). Nothing else moves, and
with reduced motion nothing moves.

**Why.** A movement here says how the museum is travelled. More movement would be decoration, and would cost
visitors on slow devices.

**To reverse.** Remove the movement from `site/design.json`; every page already works without it.

## D7 · The quiet page

**Decided.** No lapis: in place of the blue catchline, one grey line (`ink2`) leads to a calmer page and says where
it leads. No picture as decoration. The accounts stand as ruled entries of equal type. What the sources agree on
comes first, then the accounts in the order of the frames.

**Why.** Painful history is not a place for the museum's ornament. The order with the agreed facts first is the
editorial method's (section 4).

**To reverse.** Not to be reversed without the founder.

## D8 · Names of armed parties

**Decided.** For the years 2014 to 2017 the page says "an armed group" and never a name. No armed group or militia
of the years since 2003 is named, on any side. Thirteen harvested rows that would name one are left out; the list is
in the report to the founder and not in this repository.

**Why.** islam.museum's hard block, and the naming test of the editorial method (section 6). The founder decided the
open names on 26 December 2026; `05-editorial-frames.md` records each one.

**To reverse.** A decision of the founder; then one line in `05-editorial-frames.md`.

## D9 · Plain words in titles

**Decided.** The list of seats now begins with "Before any seat: caves, first villages and the first towns", so that
the oldest records have a place. The frames say "forces of a coalition led by the United States entered Iraq in
March 2003 and overthrew the government", and "sent its army into Kuwait".

**Why.** The editorial method (section 5) leaves words that carry a judgment to those who use them, also in the
title of an age or of a page.

**To reverse.** Not to be reversed; a title may change to another plain wording.

## D10 · Pictures of human remains

**Decided.** A picture of human remains stands behind a notice with a blurred preview, as the engine provides, and
is never a preview card.

**Why.** The founder's rule for all museums.

**To reverse.** Not to be reversed without the founder.

## D11 · What the review of 26 December 2026 changed

**Decided.** The header has a seventh door, "Peoples", to the communities and faiths of the land. "Read on" no
longer brings a tablet up from below: the catchline stays and the text under it is replaced, because the slide is
Indonesia's. The colophon stands after one ruled line, because the double line is Pakistan's.

**Why.** Two readers with no stake read the eight designs, and the lead ruled on each finding. The changes that
touch what two museums shared are in `09-eight-designs-compared.md` in the engine.

**To reverse.** Each point is reversed like the decision it belongs to. A change that parted two museums needs the
comparison to pass again.
