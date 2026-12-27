# I-70 · Every screen and every reader

| | |
|---|---|
| Museum | The Catchline, the museum of Iraq (`amado2k5/iraq-museum`) |
| Needs | I-10; I-11; I-12; I-13; I-14; I-15; I-16; I-17; I-18; I-19; I-19a; I-19b; I-19c; I-19d; I-19e; I-19f; I-19g; I-19h; I-19i; I-19j; I-19k; I-19l; I-20; I-21; I-22; I-23; I-24; I-30a; I-30b; I-31; I-40; I-40a; I-40b; I-50a; I-50b; I-50c; I-51; I-52; I-53; I-54a; I-54b; I-55; I-60; I-61; I-62; I-63; I-64; I-65 |
| May run beside | nothing: it reads and repairs the whole site |
| Model | Sonnet; Opus for what a screen reader hears |
| Size | six screens by two themes by 29 pages: 348 looks, and the whole site by `check:browser` |
| Second reader | no |

## Goal

The museum can be read on a small phone in the sun, on a school computer, on a TV, with a keyboard, by a screen reader, on a slow line, and without scripts, in every script that it shows.

## Read

- `docs/engineering/03-information-architecture.md`, sections 4 and 5; `docs/engineering/04-design-system.md`; `docs/engineering/02-journeys.md`, section 3.
- The engine's `docs/engineering/01-pitfalls.md`.

## Inputs

- The built site: `npm run build`, then `node .engine/bin/museum.ts serve`; `site/check-pages.json`, 26 families today.
- Screens: 390×844, 844×390, 740×360, 768×1024, 1280×720, 1920×1080; themes “Clay” and “Baked clay”.
- **Files that this order writes:** `site/styles/`, `site/pages/`, `site/strings/en.json`, `site/check-pages.json`; `docs/work-orders/proof/I-70-looks.md`, `docs/work-orders/proof/I-70-conditions.md`. No record is changed.

## Steps

1. Branch `wo/I-70-every-screen-and-every-reader` from `main`. Choose for each of the 26 page types one real page, and three more: the longest text, the page with the most scripts, the page with the longest word. Add them to `site/check-pages.json`.
2. Look at each at the six screens in both themes, one row for each look: nothing cut, nothing on something else, no line beside the screen; cuneiform and Syriac whole; a name from right to left does not turn its neighbour; one blue place on a page, none on a quiet one.
3. With the keyboard alone: skip link, header, field, “Where am I?”, Turn over, the map's list, the theme switch. The focus is always seen.
4. What a screen reader gets: one first heading, headings in order, each foreign string with its language, each picture with its text, the numbers of the paragraphs not read into the sentence.
5. The eight conditions of section 3 of the journeys, one row each: without scripts; slow line; low wide phone; projector; TV; screen reader; keyboard; reduced motion. Then printed, and with text at 200%.
6. Repair in the museum's theme. A fault of the engine goes into the pull request and into `docs/work-orders/QUESTIONS.md`, with the page, the screen and what is seen.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- A page that waits for the founder does not hold this order: list it.
- No page is taken out of `site/check-pages.json`, and no text is shortened to fit.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a repair would change a decision of `docs/engineering/04-design-system.md`;

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/I-70-looks.md 348` | 348 rows: page, screen, theme, what is seen, and last “right” or its repair; 0 open |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/I-70-conditions.md 8` | eight conditions, 0 open |
| `node .engine/bin/museum.ts private:check --on <today>` | passes; the new mark `ingest/reports/private-lists.json` is committed. Run it before `npm run check`, and again after `main` is merged in |
| `npm run check`, `npm run build`, `npm run check:built`, `npm run check:browser` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: the faults by kind; what the engine owes.
