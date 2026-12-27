# I-40b · Series 7 to 12

| | |
|---|---|
| Museum | The Catchline, the museum of Iraq (`amado2k5/iraq-museum`) |
| Needs | I-40 |
| May run beside | every other order of group B; it shares `ingest/own-manifest.jsonl`, `ingest/reports/private-lists.json` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus |
| Size | 6 series of five to eight tablets, each tablet at most 120 words |
| Second reader | no |

## Goal

Six more series lead a visitor from tablet to tablet, each tablet a real thing or place with its source, and each foot shows the first line of the next.

## Read

- `docs/engineering/03-information-architecture.md`, sections 2.0, 2.3 and 2.4; `docs/engineering/01-concept.md`, section 8.
- “A text and its citations” and “The proof of a content order” of this folder's README.

## Inputs

- `docs/work-orders/stories-for-the-founder.md`, the numbers 7 to 12: title, line, kind, stops by record id, sources.
- **Example:** `content/en/story/a-wall-in-pieces.md` with its `.cites.json`.
- **Files that this order writes:** `content/en/story/<slug>.md` for each with its `.cites.json`; `ingest/own-manifest.jsonl`; `docs/work-orders/proof/I-40b-slugs.txt`. No record is changed.

## Steps

1. Branch `wo/I-40b-stories-7-to-12` from `main`. Look that each stop still has its record and no frame. A stop that has gone is replaced by the next full record of the same part and seat, by the alphabet; with fewer than five, stop that series and write a question. Write the six slugs into `docs/work-orders/proof/I-40b-slugs.txt`.
2. Write each series: an opening of 40 to 80 words; five to eight tablets, each at most 120 words, at its place, with the records it names in `:: see` and a citation; at least three sources in the whole. The first sentence of a tablet is its catchline: it must make sense alone, and it does not tease.
3. A road or a river gives the distance between its stops, as `proof.py road` prints it (a straight line: “about”). A life goes by dates. A thing shows the material, the hand and the tool, each from a source.
4. A picture for a tablet only when it passed its look. A text in a script has its Turn over.
5. Read each series aloud against its sources: a sentence that no source carries goes out. Build, look at `/series/`, each front and each tablet; the last one says “This is the last tablet of the series.”; `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The title and the stops are those of the list. Nobody swaps one series for another.
- No sentence on a subject of the frames beyond one dated line. No “imagine”, no invented speech, no feeling put into a person of the past.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the material shows that a series touches a subject of the frames after all: it goes out of the list, and the question names it;

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py parts @docs/work-orders/proof/I-40b-slugs.txt` | six series, each five to eight tablets of at most 120 words, each tablet with a citation; or fewer with a row in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py cited 5/3 @docs/work-orders/proof/I-40b-slugs.txt` | 5 citations and 3 sources or more in each |
| `for s in $(cat docs/work-orders/proof/I-40b-slugs.txt); do if ! test -f dist/series/$s/index.html; then echo $s; fi; done`, after the build | prints nothing |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: tablets, words and sources of each series.
