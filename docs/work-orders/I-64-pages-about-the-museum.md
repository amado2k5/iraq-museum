# I-64 · The colophon of the museum: eight pages

| | |
|---|---|
| Museum | The Catchline, the museum of Iraq (`amado2k5/iraq-museum`) |
| Needs | I-06; I-08; I-09; I-60 |
| May run beside | every other order of group B; no other writes `content/en/pages/`; it shares `ingest/reports/private-lists.json` |
| Model | Opus; the reader Opus |
| Size | 8 texts in `content/en/pages/`, counted with `ls content/en/pages` |
| Second reader | yes: every claim against a count or a file, every credit against its licence |

## Goal

A visitor can see who made this museum, from what, under which licences, what it does not have, and how to report a fault. Every sentence is true on the day it is read.

## Read

- `docs/engineering/03-information-architecture.md`, sections 2.24 and 6; `docs/engineering/05-editorial-frames.md`, section 4, sentence 5.
- The engine's `contracts/library.md`, `contracts/maps.md` section 3.2 and `contracts/commons.md`: the credits.

## Inputs

- `content/en/pages/`: `who.md`, `method.md`, `sources.md`, `licences.md`, `cite.md`, `accessibility.md`, `privacy.md`, `data.md`; `docs/work-orders/missing.md`; `data/source/`, `data/media/`, `schema/sources.json`, `site/fonts/`.
- **Files that this order writes:** the eight texts; `docs/work-orders/proof/I-64-reader.md`.

## Steps

1. Branch `wo/I-64-pages-about-the-museum` from `main`.
2. `method.md`: AI agents built this museum under the direction of the founder of islam.museum; how a text is written; who reads it a second time (an AI model with no part in the writing); what a quiet page is; what the labels mean and that their order is fixed.
3. **The sentence on armed groups** is sentence 5 of section 4 of the frames, to the letter, in `method.md`. No other wording of it stands anywhere on the site.
4. `sources.md` and `licences.md`: one line for each source with its terms; the credits of pictures, maps, faces and data sets, word for word; what is read and cited only, and why; what is a link only.
5. What is missing, in `data.md`: from `docs/work-orders/missing.md` and the frames: the communities whose own text is sought, the papers that could not be opened, the thin seats. Plain sentences, counted.
6. `privacy.md` from the built files and the headers, not from a wish. `who.md` keeps “This museum gives no travel advice.”
7. Every number has a `data-claim`. The second reader checks each sentence, one row each in `docs/work-orders/proof/I-64-reader.md`: page, sentence, the file, count or page, and last the answer. Repair and build.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No praise of the museum. No claim that a check does not hold.
- The page says that lists of what the museum leaves out exist and are private. It gives no number by list and no name.
- How to report a fault: the address of islam.museum's own page for it; no address of a private person.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a licence asks for a credit that the page's form cannot carry;

## Done when

| Command | Result |
|---|---|
| `for p in about about/method about/sources about/licences about/cite about/accessibility about/privacy about/data; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/I-64-reader.md 1` | every sentence that claims something, 0 open |
| `tr -s ' \n' '  ' < content/en/pages/method.md` piped to `grep -c 'This museum names an armed group of the modern period only if it became a government, an army or a legal party, or signed a published agreement with a state, and no official list of terrorist organisations holds it.'` | 1 |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the claims that were wrong and what they say now.
