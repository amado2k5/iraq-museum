# I-72 · After the first deploy

| | |
|---|---|
| Museum | The Catchline, the museum of Iraq (`amado2k5/iraq-museum`) |
| Needs | I-71, and the founder's first deploy to production |
| May run beside | I-81 |
| Model | Sonnet |
| Size | one deploy; a second one of at most 50 changed files |
| Second reader | no |

## Goal

The open museum is looked at with the eyes of a visitor, and a small second deploy proves that a change costs few writes.

## Read

- The engine's `docs/runbook.md`: the look after a deploy, “When a run fails” and “R2 writes are shared”.

## Inputs

- The run of the founder's deploy on GitHub, read only; `https://iraq.islam.museum/`; `docs/work-orders/launch.md`.
- **Files that this order writes:** one small, true repair; `docs/work-orders/launch.md`; `docs/work-orders/proof/I-72-looks.md`.

## Steps

1. Read the log of the deploy and the smoke test. Copy the numbers of files and writes into `docs/work-orders/launch.md`.
2. Look at 29 pages, the ones of I-70, and at a name typed in Arabic, a wrong address and the preview card: 32 looks at 390 and at 1440 pixels, one row each.
3. Compare ten pages with the build: the same text and the same stamp.
4. Prepare a small second change that is worth making, for example ten repaired accounts. Write down the predicted number of writes **before** the founder runs it, under “second deploy”.
5. After the founder ran it: compare. A difference of more than 10% gets a cause, or a row in `docs/work-orders/QUESTIONS.md`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The founder starts both deploys. This order starts none.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the smoke test failed: write to the founder with the log's own words and the runbook's step;
- a page shows something that must not be public: tell the founder at once, by the page's address, without repeating what it shows.

## Done when

| Command | Result |
|---|---|
| `gh run view <the run> -R amado2k5/iraq-museum --log` piped to `grep -i smoke` | passed; the lines stand in the pull request |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/I-72-looks.md 64` | 0 open |
| `grep -c 'second deploy' docs/work-orders/launch.md` | 1 or more: predicted writes, real ones, and the difference |
| `node .engine/bin/museum.ts private:check --on <today>` | passes; the new mark `ingest/reports/private-lists.json` is committed. Run it before `npm run check`, and again after `main` is merged in |

## Hand back

“Hand back, in every order” of this folder's README. Also: both numbers of writes.
