# I-03 · islam.museum's records of this land

| | |
|---|---|
| Museum | The Catchline, the museum of Iraq (`amado2k5/iraq-museum`) |
| Needs | I-02 (it writes the outline that this step reads); E-02 |
| May run beside | I-08; both write `ingest/order.json` (“Files that several orders write”) |
| Model | Haiku |
| Size | Measured for `contracts/im.md` at the commit below: 2,976 records with drafts, 1,169 of them published, 1,085 after its step 3; 573 persons come in because they lived here |
| Second reader | no |

## Goal

The records of islam.museum that belong to this land stand in this museum too, unchanged, with their flags and a link home. The two museums never contradict each other on a person, a mosque or a battle.

## Read

- The engine's `contracts/im.md`, whole: it decides which records are copied, and how.
- “Run an import” and “The shared subjects” of this folder's README; the engine's `docs/engineering/03-data-and-ingest.md`, section 6a.

## Inputs

- islam.museum at the commit `dd36d8908e15967c3c6641aad2968990a322bd81`, from a clone of your own: `git clone https://github.com/amado2k5/islam-museum.git /Volumes/country-build/work/i-03/islam-museum`, `git -C` there `checkout` the commit, and `export IM_REPO` to it.
- `schema/geo/units-1.json`, which I-02 wrote. Without it only 667 of the 1,169 are found, and the step stops.
- Record classes: `person`, `place`, `monument`, `event`, `state`, `work`, `topic`, `source`, all with `own: "im"`. The slice has no example of a copied record: see `contracts/im.md`, section 7.
- **Files that this order writes:** `ingest/im.json`, one step of `ingest/order.json`, `docs/work-orders/proof/I-03-ten.md`, the records.
- Not to be touched: `/Users/ahmedabdelaal/islam-museum`; the repository `amado2k5/islam-museum`.

## Steps

1. Branch `wo/I-03-islam-museum-records` from `main`. Run `node .engine/bin/museum.ts private:check --on <today>`. An import without the lists stops, and that is right.
2. Write `ingest/im.json`: `{"v":1,"commit":"dd36d8908e15967c3c6641aad2968990a322bd81","review":["published"],"lived_in":true,"expect":{"records":1085,"within":0.15},"max_records":5000,"keep":[],"leave_out":[]}`.
3. Add the step `im` after `places` in `ingest/order.json`. Plan. Read the counts by class and by the relation that brought each record in. Then import.
4. Read the list of flags in `ingest/reports/im.md`. A prophet, a Companion or a member of the Prophet's household keeps `no-depiction`: 'Ali Q39619, al-Hasan and al-Husayn Q112128 above all, who lie in or belong to cities of this land.
5. **Samarra.** `place/samarra` is a draft at islam.museum, so it is not copied; the slice's record stays this museum's own.
6. Look that `state/rashidun-caliphate` and `topic/arabic-script` came with `own: "im"`. The registry asks for both ids here. The one that did not come is made by hand in I-04 (the state) or I-31 (the script), with `own: "im"`.
7. About 64 of the persons may be living by their years: the engine's rule for the living decides, and the report counts them.
8. Compare ten copied records, every hundredth of the report, with their page on islam.museum: label, years, relations, flags; one row each in `docs/work-orders/proof/I-03-ten.md`, last “the same” or the difference.
9. What looks wrong in a copied record goes into `ingest/reports/im-suggestions.md`, by its id. A copied record is never corrected here. Finish “Run an import” from step 5 on.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- Nothing of `content/` and no picture is copied from islam.museum.
- The report gives one number for the private lists, never an id or a name.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a copied record stands under a frame of this museum: write its id and the frame, and leave the record as it is;
- a report of this step would have to name a removed biography.

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts private:check --on <today>` | 0 numbers of a private list stand in the repository |
| `grep -c dd36d8908e15967c3c6641aad2968990a322bd81 ingest/reports/im.md` | 1 or more; the number of records beside it is within 15% of 1,085, else the import stops by itself |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/I-03-ten.md 10` | 10 rows, 0 open |
| `git -C "$IM_REPO" status --short` | empty |
| `npm run check`, `npm run build`, `npm run check:built` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: records by class; flags by kind; which of the two shared subjects came.
