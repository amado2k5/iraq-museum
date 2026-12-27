# I-40 · Series: the first one, and the choice of the next twelve

| | |
|---|---|
| Museum | The Catchline, the museum of Iraq (`amado2k5/iraq-museum`) |
| Needs | I-09 |
| May run beside | every other order of group B; it shares `site/addresses.lock` and `ingest/reports/private-lists.json` (“Files that several orders write”) |
| Model | Opus |
| Size | 1 series and a list of 30 candidates; 12 are chosen |
| Second reader | no: no series touches a subject of the frames |

## Goal

The first series, “A wall in pieces”, gets its full length. The next twelve are chosen by count from what the museum really holds, so that every seat and every part of the country has its series.

## Read

- `docs/engineering/03-information-architecture.md`, sections 2.2 to 2.4; `docs/engineering/01-concept.md`, sections 8 and 11.
- `docs/engineering/05-editorial-frames.md`, section 2: the subjects that are never in the list.
- “A text and its citations” of this folder's README.

## Inputs

- The slice's series: `content/en/story/a-wall-in-pieces.md`, five tablets, with `:: place`, `:: picture` and `:: see`.
- `docs/work-orders/accounts.md`, and the table of records by seat and part of I-09; `data/route/` of I-07.
- **The decision of 26 December 2026:** the 30 candidates are found by step 3 and the 12 chosen by step 5, not by hand.
- **Files that this order writes:** the series with its `.cites.json`; `docs/work-orders/stories.json`, the 30 candidates: `{"stories":[{"title","line","kind","stops":[record ids],"sources":[source ids],"taken":1 to 12 or left out}]}`; `docs/work-orders/stories-for-the-founder.md`; `docs/work-orders/proof/I-40-choose.py`.

## Steps

1. Branch `wo/I-40-stories` from `main`.
2. Widen “A wall in pieces” to seven or eight tablets, each at most 120 words with a citation: the clay and the sand of the river; the workshop, by the study of 2018; the wall of the palace; the city of 56 years; the dig of 1911 to 1913 in one tablet that links to the framed page; the pieces in the case today; what a visitor sees at Samarra now, as far as a source says. It is a series, and its last tablet says so.
3. **Find 30 candidates by count,** five of each kind. For each kind list the heads, the highest count first; of two with the same count the first by the alphabet. Leave out every head and every stop that has the flag `contested`, a frame, or a subject of section 2 of the frames. A head needs five stops with a record; of one with more than eight take the eight with the most sources in `src`.
   | Kind | Head | Its stops | The count that ranks it | Title |
   |---|---|---|---|---|
   | a city | a `place` | the records with `located_in` or `found_at` to it | those records | <Place>, seat by seat |
   | a road | a `route` | its `stops` that have an `id` | those stops | Along <the road> |
   | a thing | a kind of `object` | the places of its `found_at` and `made_in` | the objects of that kind | <The kind, plural>, from city to city |
   | a life | a `person` of importance 1 or 2 who died before 1932 | the places, events, objects and works that the record is tied to | those records | <Person>: a life in places |
   | a river | a `place` of the kind `river` | the towns and sites that its article in the English Wikipedia names as lying on it, from source to mouth | those records | Down the <river> |
   | a book | a `source` of the kind `book` | the places, objects and persons whose `src` or account names it | those records | What <author> saw, or: What <book> tells |

   If a kind has fewer than five heads, the next heads of the other kinds fill its places in turn. Then look at the whole: each of the 22 seats is touched once or more, each of the five parts twice or more, and at most 10 candidates lie in the middle. While a seat or a part is short, take the next head down the lists that touches it, in place of the lowest candidate whose loss makes nothing short. A candidate **lies in** the part that holds more than half of its stops, and **touches** every seat and part that a stop has.
4. A stop counts as **full** when its record exists and has two sources or more. `proof.py stories` prints for each candidate its part and its full stops, and for all together the seats and parts.
5. **Choose twelve by this rule,** with `docs/work-orders/proof/I-40-choose.py`, which reads `stories.json` and writes `taken`. (a) Missing: each seat that no chosen series touches counts 1; each part counts 2, less the chosen series that touch it. “A wall in pieces” counts as chosen. (b) Take the candidate that fills the most. (c) Then the one with more full stops. (d) Then the first by the alphabet. (e) Skip a candidate that would make more than four of the thirteen lie in the middle. (f) When nothing is missing, go on with (c) to (e).
6. Write `docs/work-orders/stories-for-the-founder.md`: the twelve, numbered, each with its row, its stops and its sources; then the eighteen that were not taken. It is for the founder's information; nobody waits for an answer. I-40a and I-40b write them.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No series on a subject of the frames, and no stop is a page under a frame.
- A tablet has at most 120 words, a series five to eight tablets.
- No Thousand and One Nights, no “cradle”.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- fewer than 30 candidates can be found, or a seat or a part is still missing at the end: hand over what there is;

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py parts content/en/story/a-wall-in-pieces.md` | 7 or 8 tablets, each at most 120 words with a citation |
| `python3 -I docs/work-orders/proof.py stories` | no fault: 30 candidates, 12 of them numbered, no stop without a record; the candidates touch each of the 22 seats and each part twice; at most 10 of the 30 and 4 of the thirteen lie in the middle |
| `python3 -I docs/work-orders/proof/I-40-choose.py`, run twice, then `git diff --stat docs/work-orders/stories.json` | empty: the same twelve in the same order |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the twelve by title and line, for the founder's information; the seats that the twelve do not touch.
