# I-31 · Writing: the scripts and the languages

| | |
|---|---|
| Museum | The Catchline, the museum of Iraq (`amado2k5/iraq-museum`) |
| Needs | I-09 |
| May run beside | every other order of group B; it shares `museum.json`, `ingest/order.json`, `ingest/own-manifest.jsonl`, `ingest/reports/private-lists.json` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus |
| Size | 10 scripts (9 of section 6 of the concept but Kurdish, which is written in Arabic and Latin letters, and two shared subjects) and 13 languages; 8 script pages of 200 to 400 words with one real text, 2 short ones |
| Second reader | yes: one reader who compares every string in a script with its source, letter by letter |

## Goal

A visitor opens a script and reads a real text on both faces: the signs, then the reading and the English. A speaker of Neo-Aramaic, Mandaic or Kurdish finds the page of the language.

## Read

- `docs/engineering/03-information-architecture.md`, sections 2.12, 2.13 and 3.7; `docs/engineering/01-concept.md`, section 6; `docs/engineering/04-design-system.md`, section 2.
- “A text and its citations”, “Records by hand” and “The shared subjects” of this folder's README.

## Inputs

- **Languages in the harvest:** Akkadian Q35518, Sumerian Q36790, Arabic Q13955, Iraqi Arabic Q56232, Kurdish Q36368, Sorani Q36811, Kurmanji Q36163, Assyrian Neo-Aramaic Q29440, Chaldean Neo-Aramaic Q33236, Mandaic Q33500, Neo-Mandaic Q6991742, Shabaki Q3289596, Armenian Q8785. Hebrew, Syriac and Aramaic as languages, and the Hatran script, have no item there.
- **Typefaces, the files that are there** (listed on 26 December 2026 in `$MUSEUM_RAW/scripts-and-languages/fonts/`, each with its `OFL-….txt`): NotoSansCuneiform-Regular.ttf, NotoSansSyriac-wght.ttf, NotoSansMandaic-Regular.ttf, NotoSansImperialAramaic-Regular.ttf, NotoSansHatran-Regular.ttf, NotoSansOldPersian-Regular.ttf, NotoSansInscriptionalParthian-Regular.ttf, NotoSansInscriptionalPahlavi-Regular.ttf, NotoNaskhArabic-wght.ttf. No Hebrew and no Armenian face.
- Record class: `topic`, kinds `script` and `language`. The slice has none: see `fixture/data/topic/test-00.jsonl` of the engine.
- **Files that this order writes:** `ingest/selected/scripts.json` with the step `{ "name": "scripts", "run": "selected", "stage": "im", "list": "scripts" }` behind `shared`; `content/en/topic/<slug>.md` with their `.cites.json`; the faces in `site/fonts/`, `site/styles/faces.css`; `site/promises.json` (one line, the family `"script": "/script/"`); `scripts` of `museum.json`; `docs/work-orders/proof/I-31-strings.md`.

## Steps

1. Branch `wo/I-31-scripts-and-languages` from `main`. Look in `data/topic/` for each script and language. The six shared topics keep the ids of the README's table; the two with the home `im` or `iraq` may be there already: one subject, one record.
2. **The scripts,** complete in `id`, `kind`, `label` and `own`; `desc` and `tie` are written from the source of the last column, for example `"tie":"Scribes at Uruk wrote on clay."`:
   | `id` | `label` | `kind` | `own` | Face | The real text |
   |---|---|---|---|---|---|
   | `topic/cuneiform` | Cuneiform Q401 | script | `iraq`: no key `own` | NotoSansCuneiform-Regular.ttf | a line of the laws of Hammurabi, R. F. Harper, The Code of Hammurabi, king of Babylon (1904), `codeofhammurabik00harpuoft` |
   | `topic/aramaic-alphabet` | Aramaic alphabet | script | `"own":"syria"` | NotoSansImperialAramaic-Regular.ttf | a line of J. A. Montgomery, Aramaic incantation texts from Nippur (1913), `aramaicincantati00montuoft` |
   | `topic/hatran-script` | Hatran script | script | none | NotoSansHatran-Regular.ttf | an inscription of Hatra from the article “Hatran Aramaic” and the work it cites |
   | `topic/syriac` | Syriac | script | `"own":"turkey"` | NotoSansSyriac-wght.ttf | a line of `syriac-corpus` (`texts/syriac-corpus/`) |
   | `topic/mandaic-script` | Mandaic script | script | none | NotoSansMandaic-Regular.ttf | a line of M. Lidzbarski, Das Johannesbuch der Mandäer, vol. 1 (1905), `dasjohannesbuchd01lidzuoft` |
   | `topic/hebrew-script` | Hebrew script | script | none | no file in the harvest: the signs in words and in Latin letters until ground work has a face | a line of the Epistle of Rav Sherira Gaon, `texts/sefaria/`, in Latin letters |
   | `topic/middle-persian-script` | Middle Persian script | script | none | NotoSansInscriptionalPahlavi-Regular.ttf | a legend of a coin or a line of an inscription from the article “Inscriptional Pahlavi” |
   | `topic/arabic-script` | Arabic script and its hands | script | `"own":"im"` | `site/fonts/scheherazade-new/`, `site/fonts/noto-kufi-arabic/` (there) | a line of al-Tabari, al-Tabari, Tarikh al-rusul wa-al-muluk (Annales), ed. M. J. de Goeje et al., Leiden 1879-1901, Toron, `tarkhalrusulwaal01abaruoft` |
   | `topic/phoenician-alphabet` | Phoenician alphabet | script | `"own":"syria"` | none needed: a short page in words | – |
   | `topic/ugaritic-alphabet` | Ugaritic alphabet | script | `"own":"syria"` | none needed: a short page in words | – |

   Without `tie` or an edge to a place a topic gets no page, and no check says so.
3. **The text of a script,** 200 to 400 words, five citations: when and where it is attested in this land; its direction; five signs with their sound; one real text of one to three lines with **Turn over**: the signs, then the reading in Latin letters and the English, each from the source with its page. The two short pages: name, years, one paragraph on this land, and the link to the sister museum by the engine's form of a home.
4. **The text of a language,** 150 to 350 words, four citations: where it is or was spoken, with a number only when it has its counter and its year; how it is written; its first known texts; five to ten words with the page of the dictionary: Hassan bar Bahlul, Lexicon syriacum, vol. 1 (1901), `lexiconsyriacum01hassuoft`; A. J. Maclean, A dictionary of the dialects of vernacular Syriac (1901), `adictionarydial00maclgoog`; E. B. Soane, Notes on Kurdish dialects (1912), `notesonkurdishdi0000soan`; F. H. Weissbach, Beiträge zur Kunde des Irak-Arabischen (1908), `beitrgezurkunde00weisgoog`. No rank, no “dialect” as a judgment.
5. **The faces.** Copy each uncut file that a page needs with its licence file into `site/fonts/src/`, name its package and version in the `README.md` there, add it to `site/fonts/sources.json` as the slice's faces stand there, add its script to `scripts` of `museum.json`, then `node .engine/bin/museum.ts fonts:subset`.
6. Compare every string in a script with its source, letter by letter, in a second run on another day or by another agent. One row each in `docs/work-orders/proof/I-31-strings.md`: page, string, reading, source with page, first comparison, second comparison.
7. Build; look at `/script/` and each page at 390 and 1440 pixels, both faces: no letter cut, no box in place of a letter.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No sign, word, letter or translation comes from memory. A word without a page is left out.
- “Dead language” is not written: “is no longer spoken” with a source.
- A Mandaean or Yazidi text that the community does not show to others is not used as a specimen.
- The Qur'an is not a specimen of a script.
- Assyrian and Chaldean Neo-Aramaic: who calls them one language and who two is attributed.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a face lacks a sign that a source prints: name the sign by its number;

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py made scripts` | 10 records of kind `script`, each with `tie` |
| `for s in cuneiform aramaic-alphabet hatran-script syriac mandaic-script hebrew-script middle-persian-script arabic-script phoenician-alphabet ugaritic-alphabet; do if ! test -f dist/script/$s/index.html; then echo $s; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py shared I-31` | 6 subjects, 0 faults |
| `python3 -I docs/work-orders/proof.py words 200-400` with the eight texts of the scripts | each 200 to 400 |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/I-31-strings.md 30` | 0 open: each string has its source with a page and both comparisons |
| `node .engine/bin/museum.ts check:built fonts` | passes |
| `node .engine/tools/deploy/smoke.mjs --files-only`, after the build | every file that `site/promises.json` reads is there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the table of scripts and languages with words, source and face; what waits for a face.
