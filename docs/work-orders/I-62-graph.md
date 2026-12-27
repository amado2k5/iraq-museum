# I-62 · The connections

| | |
|---|---|
| Museum | The Catchline, the museum of Iraq (`amado2k5/iraq-museum`) |
| Needs | I-09 |
| May run beside | every other order of group B; it shares `site/choices.json` and `ingest/reports/private-lists.json` (“Files that several orders write”) |
| Model | Haiku |
| Size | the number of records after I-09; 85% of the limits is 144,500 nodes and 289,000 relations |
| Second reader | no |

## Goal

The connections of the museum fit into the graph database with room to spare, and “From one to another” finds a way between the things that a visitor picks.

## Read

- The engine's `docs/engineering/05-graph.md`; `docs/engineering/03-information-architecture.md`, section 2.23.
- `schema/graph.json`, `floors` of `museum.json`.

## Inputs

- `data/`; `node .engine/bin/museum.ts graph:plan`; `paths` of `site/choices.json`, two pairs today.
- **Files that this order writes:** `schema/graph.json`; `paths` of `site/choices.json`; its row in `docs/work-orders/STATE.md`; `docs/work-orders/proof/I-62-pairs.md`. No node is written to the database.

## Steps

1. Branch `wo/I-62-graph` from `main`. `node .engine/bin/museum.ts graph:plan --summary "$MUSEUM_WORK/graph.md"`: nodes, relations, the largest classes.
2. If a number is above 85%, leave out of the projection, through `schema/graph.json`, first the things without a page, then the villages without a relation beyond `in_area`, then the works without a page. Plan again.
3. Write the planned numbers and 80% of the nodes, rounded down to a thousand, into `docs/work-orders/STATE.md` as the proposal for `floors.min_nodes`. I-71 sets the floors.
4. Choose twelve pairs for `paths`: records that a visitor would think far apart, of different seats and parts, with three to six steps; no page under a frame at an end or on the way. Read each path aloud: every step is a true sentence with a source. One row each in `docs/work-orders/proof/I-62-pairs.md`: the two ids, the path as `/path/` prints it, and last “true, each step has a source”.
5. Check, build, look at `/path/` with and without scripts.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The projection leaves records out of the graph, never out of the museum.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the plan is above the limit after the three cuts;

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts graph:plan` | at most 144,500 nodes and 289,000 relations |
| `grep I-62 docs/work-orders/STATE.md` | the planned nodes and relations, and the proposal |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/I-62-pairs.md 12` | 12 rows, 0 open |
| `node .engine/bin/museum.ts private:check --on <today>` | passes; the new mark `ingest/reports/private-lists.json` is committed. Run it before `npm run check`, and again after `main` is merged in |
| `npm run check`, `npm run build`, `npm run check:built` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: the numbers of the plan before and after; the classes that were cut.
