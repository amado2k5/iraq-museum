# I-06 · Pictures

| | |
|---|---|
| Museum | The Catchline, the museum of Iraq (`amado2k5/iraq-museum`) |
| Needs | I-05; E-14 |
| May run beside | I-07 and I-08; all three write `ingest/order.json` (“Files that several orders write”) |
| Model | Sonnet for the import; Opus for every look |
| Size | Measured on 26 December 2026: `met` 2,831 pictures, `berlin-muenzkabinett` 412, `gertrude-bell-archive` 223, `cleveland` 222, `princeton` 120, `wellcome` 24, `nga` 11, `nasa` 378 paths. `wikimedia-commons`: no line yet; 224 sets are queued |
| Second reader | yes: an independent reader for every protective flag that a run sets or loses, and for 300 pictures that passed; two readers where the rule asks for two |

## Goal

Pages have pictures with their maker, licence and a description for people who cannot see them. Before anything is uploaded, every picture that could show a prophet, a Companion, the dead or a living private person has been looked at.

## Read

- The engine's `contracts/commons.md`, whole; `contracts/objects.md`, section 7; `docs/runbook.md`, step 3; `tools/safety/pictures/rule.ts`.
- `docs/engineering/03-information-architecture.md`, sections 2.0 and 2.11; `docs/engineering/04-design-system.md`, sections 8 and 9.
- “The look at a picture” and “Run an import” of this folder's README.

## Inputs

- The manifest sources of “Size”.
- Record class: `media`. Example: `media/met-447647` in `data/media/selected-samarra-00.jsonl`; its look in `content/reviews/media.json`.
- **Files that this order writes:** `ingest/commons.json`, `ingest/alt.json`, the steps `media` of `ingest/order.json`, `content/reviews/media.json`, `schema/picture-links.json`, `derived/media/packs.json`, `docs/work-orders/pictures-to-delete.md`, `docs/work-orders/proof/I-06-reader.md`.
- Work folder: `$MUSEUM_WORK/media`. No picture goes into git.

## Steps

1. Read the state. If Commons has no line yet, do the pictures of the holders and of the Bell archive; the sets come with I-80.
2. Write `ingest/commons.json`: `{"v":1,"sources":["wikimedia-commons","nasa"],"leave_out_sets":[],"group_a_sets":[],"not_the_country":["babylon, new york","cairo, illinois"],"depicts":[],"labels":[]}`. `dvids` (35 lines, pictures of armed forces) stays off: it is decided that none is shown (“no war imagery as decoration”).
3. Add the steps `media` after the objects, plan, import.
4. Look at every picture that waits, as “The look at a picture” says. `node docs/work-orders/waiting.mjs met` prints those of one holder with the reason; `node .engine/tools/media/derive.ts --all met` makes the copies to look at. For Commons `ingest/reports/commons-queue.jsonl` lists them, and `node .engine/tools/media/look.ts` makes the copies. The photographs of Gertrude Bell (223) are from 1909 to 1925: each with people in it gets its look.
5. Whatever the rule lets pass, a reader also looks at every manuscript page with figures, every picture of a shrine with people, and every picture of human remains. A figure of a prophet, of 'Ali, al-Hasan, al-Husayn or another Companion is refused in the art of any tradition.
6. The alt text of each picture that is the first of a record of importance 1 or 2 goes into `ingest/alt.json`: rows `["media/<id>","<title of the file>","<20 to 160 signs>"]`, for example `["media/met-447647","<the label of that media record>","Broken pieces of glass tile with rings of colour, laid side by side on a plain ground."]`. It says what is seen, without a judgment. An old map gets a row in `labels` of `ingest/commons.json` with the year, the maker, and “Its borders are those of its maker and its year.”
7. Import again. `node .engine/tools/media/derive.ts`, `node .engine/tools/media/pack.ts`, `node .engine/tools/media/share.ts`, `node .engine/tools/media/pack.ts --family cards`. Then `node .engine/bin/museum.ts flags:lock`; commit `schema/flags.lock.json`.
8. In `schema/picture-links.json` take away each entry of the list `none` whose record has a picture now.
9. Write `docs/work-orders/pictures-to-delete.md`: the files that must not be in the bucket, by file name, for the founder. If there is none, the file says so with the day. It names no person and no reason that points to one.
10. Second reader, repair, and step 7 again.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- A picture that waits is not shown. Nobody shortens the wait by changing the words of a record.
- No upload. The founder starts the media workflow.
- No picture of Halabja, of 2003 to 2011, of 2014 to 2017 or of a grave is shown, whatever its licence.
- No picture shows a damaged site in a way that tells where something lies open.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the rule and your eyes disagree: write the picture's id and what is seen;
- a licence template that no list of the engine knows.

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check depiction` and `check licences` | both pass |
| `python3 -I docs/work-orders/proof.py pictures` | 0 waiting pictures without a row in `docs/work-orders/QUESTIONS.md`; 0 rows of `ingest/alt.json` without three parts; 0 first pictures of importance 1 and 2 without a row |
| `grep -c '20[0-9][0-9]-[01][0-9]-[0-3][0-9]' docs/work-orders/pictures-to-delete.md` | 1 or more: the day |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/I-06-reader.md 300` | 300 rows or more, 0 open |
| `node .engine/bin/museum.ts private:check --on <today>` | passes; the new mark `ingest/reports/private-lists.json` is committed. Run it before `npm run check`, and again after `main` is merged in |
| `npm run check`, `npm run build`, `npm run check:built` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: pictures by source: lines, passed, refused, waiting, as numbers; the size of the packs.
