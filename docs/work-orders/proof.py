#!/usr/bin/env python3
"""The proofs of "Done when" that no command of the engine gives. Standard library only; it reads and changes nothing.

Run it from the root of the museum:  python3 -I docs/work-orders/proof.py <command> …
  words [500-800] <text> …      words of each text, without its head, headings, citations and directives; with limits: which text is outside
  cited [8/4] <text> …          citations, and the number of different sources; with limits: the least of each
  views [core=300-600] [account=100-200] [page=400-700] <text> …
                                words of the agreed core and of each `:: view`. An account outside its length, or a longest above 1.5 times the
                                shortest, prints WARNING and is no fault. One account may be the gap sentence
  framed <order> <n>            the records of docs/work-orders/proof/<order>-pages.txt: text, frame, both readers, page; or a page that waits, with nothing half done
  cards <slug> …                each card: two readings or more, a source for each, the labels in the order of the page
  parts <series> …              tablets of each series (5 to 8), at most 120 words, a citation in each
  road <text or list>           the distance in km between one stop and the next, from the positions of the records
  accounts <order>              the rows of docs/work-orders/accounts.md of that order: no text, outside the form (120 to 300 words, 3 citations,
                                2 sources), or no page in dist/
  accounts all                  the whole table: rows by order, records that stand twice, unknown orders, first ranks without a row
  names <order>                 the Q numbers under "must have a page" in that order. A place, a work, a state or a monument without a page needs a row in
                                QUESTIONS.md; of persons and events only the number is printed, and never which
  shared <order>                the shared subjects of the README that the order makes: record, and the key "own"
  made objects|routes|library|scripts
                                the records of that sort by the importer that made them, and which lack a holder or a tie
  lies <order>                  the pairs "Q… north of Q…" and "Q… east of Q…" of that order, against the records
  table <file> [n]              the rows of the first table of a file; a row whose last cell is empty is open; n is the least number
                                with texts after n: n rows for each text that goes in (a page that waits is not counted)
  waits                         from the tables of the orders: framed pages, needed accounts in hand, pages that would wait today, and for want of what
  sources                       the same pages with the rows of accounts-found.md of I-09a: what is not in hand, the count before and after, a row for each account
  sources fifth                 the rows 1, 6, 11 ... of accounts-found.md, and whether the reader of I-09a has answered each
  base                          the lists of I-01: seats, holders, sources, units, states.json, caution.json, the 16 own files
  contested                     the rows "contested" of ingest/places.json and ingest/wikidata.json against the flags in data/
  pictures                      pictures that wait (waiting.mjs and the Commons queue); a row of QUESTIONS.md excuses one; the rows of ingest/alt.json
  lines                         ingest/unit-lines.json: 19 units by 22 seats, each a line with its source, or "none"
  stories                       docs/work-orders/stories.json: 30 candidates, 12 taken; their stops, seats and parts
A word `@<file>` stands for the lines of that file: record ids, or slugs of series.
It ends with 1 when something is missing.
"""
import collections
import glob
import hashlib
import json
import math
import os
import re
import subprocess
import sys

GAP = 'The museum has found no published text of'
CITE = re.compile(r'\{cite:([^\s}]+)[^}]*\}')


def text(path):
    with open(path, encoding='utf-8') as f:
        raw = f.read()
    return re.sub(r'\A---\n.*?\n---\n', '', raw, flags=re.S)


def words(body):
    body = re.sub(r'(?m)^(::|#).*$', '', CITE.sub('', body))
    return len(re.findall(r"[^\W_]+(?:['’\-][^\W_]+)*", body))


def spread(args):
    """`@file` stands for the lines of that file: record ids (their texts) or slugs of series."""
    out = []
    for a in args:
        if a.startswith('@'):
            with open(a[1:], encoding='utf-8') as f:
                lines = [x.strip() for x in f if x.strip()]
            out += [x if x.endswith('.md') else f'content/en/{x if "/" in x else "story/" + x}.md' for x in lines]
        else:
            out.append(a)
    return out


def limits(args, form):
    """Takes a first word such as 600-900 or 10/4 from the list of files."""
    m = re.fullmatch(form, args[0]) if args else None
    files = args[1:] if m else args
    if not files:
        sys.exit('no text is named')
    return [int(x) for x in m.groups()] if m else None, files


def asked():
    """What stands in QUESTIONS.md: an id or a number there has its question and is no fault."""
    with open('docs/work-orders/QUESTIONS.md', encoding='utf-8') as f:
        return set(re.findall(r'Q\d+|[a-z]+/[a-z0-9-]+', f.read()))


def records():
    out = {}
    for path in sorted(glob.glob('data/*/*.jsonl')):
        if os.path.basename(path).startswith('._'):
            continue
        with open(path, encoding='utf-8') as f:
            for line in f:
                if line.strip():
                    r = json.loads(line)
                    out[r['id']] = r
    return out


def page(r):
    cls, slug = r['id'].split('/', 1)
    cls = 'seat' if cls == 'period' else 'series' if cls == 'story' else 'script' if cls == 'topic' and r.get('kind') == 'script' else cls
    return os.path.exists(f'dist/{cls}/{slug}/index.html')


def order_file(order):
    found = glob.glob(f'docs/work-orders/{order}-*.md')
    if len(found) != 1:
        sys.exit(f'no order {order}')
    with open(found[0], encoding='utf-8') as f:
        return f.read()


def rows(path):
    """The rows of the first table of a file, as lists of cells."""
    out = []
    with open(path, encoding='utf-8') as f:
        for line in f:
            if line.startswith('|'):
                out.append([c.strip() for c in line.strip().strip('|').split('|')] if not line.rstrip().endswith('||')
                           else [c.strip() for c in line.strip()[1:-1].split('|')])
            elif out:
                break
    if len(out) < 2:
        sys.exit(f'no table in {path}')
    return out[2:]


def targets(r, *predicates):
    return [e[1] for e in r.get('rel', []) if e[0] in predicates]


def seats():
    with open('schema/periods.json', encoding='utf-8') as f:
        return json.load(f)['chapters']


def seat(r, chapters):
    given = targets(r, 'in_period')
    if given:
        return given[0]
    y = (r.get('start') or r.get('end') or {}).get('y')
    if y is None:
        return None
    here = [c for c in chapters if c['start'] <= y and (c['end'] is None or y < c['end'])]
    return min(here, key=lambda c: (c['end'] or 9999) - c['start'])['id'] if here else None


def part(r, recs, depth=0):
    given = targets(r, 'in_area')
    if given or depth > 3:
        return given[0] if given else None
    for t in targets(r, 'located_in', 'part_of', 'found_at', 'made_in', 'occurred_at', 'buried_in', 'died_in', 'born_in'):
        got = part(recs[t], recs, depth + 1) if t in recs else None
        if got:
            return got
    return None


def km(a, b):
    (p, q), (s, t) = ([math.radians(x) for x in v] for v in (a, b))
    h = math.sin((s - p) / 2) ** 2 + math.cos(p) * math.cos(s) * math.sin((t - q) / 2) ** 2
    return 12742 * math.asin(math.sqrt(h))


def c_words(args):
    least, files = limits(args, r'(\d+)-(\d+)')
    bad = False
    for f in files:
        n = words(text(f))
        wrong = n == 0 or bool(least) and not least[0] <= n <= least[1]
        bad |= wrong
        print(n, f, 'OUTSIDE' if wrong else '', sep='\t')
    return bad


def c_cited(args):
    least, files = limits(args, r'(\d+)/(\d+)')
    least, bad = least or [1, 1], False
    for f in files:
        got = CITE.findall(text(f))
        wrong = len(got) < least[0] or len(set(got)) < least[1]
        bad |= wrong
        print(f'{len(got)} citations', f'{len(set(got))} sources', f, 'TOO FEW' if wrong else '', sep='\t')
    return bad


def c_views(args):
    size, files = {'core': (300, 600), 'account': (100, 200), 'page': None}, []
    for a in args:
        m = re.fullmatch(r'(core|account|page)=(\d+)-(\d+)', a)
        if m:
            size[m[1]] = (int(m[2]), int(m[3]))
        else:
            files.append(a)
    if not files:
        sys.exit('no text is named')
    if size['page'] and not any(a.startswith('core=') for a in args):
        size['core'] = None
    bad = False

    def out(n, kind):
        return '' if not size[kind] or size[kind][0] <= n <= size[kind][1] else ('WARNING: ' if kind == 'account' else '') + f'OUTSIDE {size[kind][0]} to {size[kind][1]}'
    for f in files:
        # A view ends at the next `:: view` or at its `:: end`. What stands before the first view is the core.
        core, views, here = [], [], None
        for line in text(f).split('\n'):
            head = re.match(r':: view (.+)$', line)
            if head:
                here = []
                views.append((head[1].strip(), here))
            elif re.match(r':: end\s*$', line):
                here = None
            elif here is not None:
                here.append(line)
            elif not views:
                core.append(line)
        gaps = 0
        n = words('\n'.join(core))
        say = [(n, 'agreed core', out(n, 'core'))]
        for label, lines in views:
            body = '\n'.join(lines)
            gap = body.strip().startswith(GAP)
            wrong = 'the gap sentence' if gap else ('' if CITE.search(body) else 'NO CITATION') or out(words(body), 'account')
            gaps += gap
            say.append((words(body), label, wrong))
        say.append((gaps, 'gap sentences', 'MORE THAN 1' if gaps > 1 else ''))
        whole = words(text(f))
        say.append((whole, 'the whole page', out(whole, 'page')))
        sizes = [words('\n'.join(x)) for _, x in views if not '\n'.join(x).strip().startswith(GAP)]
        ratio = max(sizes) / max(min(sizes), 1) if sizes else 0
        say.append((f'{ratio:.2f}', 'longest against shortest', 'WARNING: MORE THAN 1.5' if ratio > 1.5 else ''))
        say.append((len(views), 'accounts', 'FEWER THAN 2' if len(views) < 2 else ''))
        print(f)
        for row in say:
            print('', *row, sep='\t')
            bad |= bool(row[2]) and not str(row[2]).startswith(('WARNING', 'the gap'))
    return bad


def c_parts(files):
    recs, bad = records(), False
    for f in files:
        body = text(f)
        parts = re.split(r'(?m)^## (.+)$', body)
        n = len(parts) // 2
        bad |= not 5 <= n <= 8
        print(f'{n} tablets', f, '' if 5 <= n <= 8 else 'OUTSIDE 5 to 8', sep='\t')
        for title, tablet in zip(parts[1::2], parts[2::2]):
            ids = [i.strip(' ,') for line in re.findall(r'(?m)^:: (?:place|period|see|picture) (.+)$', tablet) for i in line.split(',')]
            say = ['no record: ' + i for i in ids if i not in recs]
            say += ['MORE THAN 120'] if words(tablet) > 120 else []
            say += [] if CITE.search(tablet) else ['NO CITATION']
            bad |= bool(say)
            print(f'  {words(tablet)}', title, ', '.join(say) or ('' if ':: place' in tablet else 'without a place'), sep='\t')
    return bad


def c_road(files):
    recs, bad = records(), False
    for f in files:
        with open(f, encoding='utf-8') as h:
            raw = h.read()
        if f.endswith('.json'):
            lists = {r['id']: r.get('stops', []) for r in json.loads(raw)['records']}
        else:
            lists = {f: re.findall(r'(?m)^:: place (\S+)', raw)}
        for name, stops in lists.items():
            bare = f.endswith('.json') and any(not isinstance(s, dict) or 's' not in s for s in stops)
            bad |= len(stops) < 3 or bare
            print(name, f'{len(stops)} stops', 'a stop without its source (s)' if bare else '', sep='\t')
            last = None
            for s in stops:
                i = s.get('id') if isinstance(s, dict) else s
                geo = recs.get(i, {}).get('geo') or (s.get('geo') if isinstance(s, dict) else None)
                say = i or s.get('t')
                print(f'  {km(last, geo):.1f} km' if last and geo else '  -', say, '' if geo else '(no position)', sep='\t')
                last = geo or last
    return bad


def c_accounts(args):
    if args == ['all']:
        return all_accounts()
    if not args:
        sys.exit('name an order, or "all"')
    recs, bad, mine = records(), 0, []
    for r in rows('docs/work-orders/accounts.md'):
        if r[-1] == args[0]:
            mine.append(r[0].strip('`'))
    for i in mine:
        f = f'content/en/{i}.md'
        if not os.path.exists(f):
            say = 'no text'
        else:
            body = text(f)
            got = CITE.findall(body)
            say = ', '.join(x for x in (
                f'{words(body)} words' if not 120 <= words(body) <= 300 else '',
                f'{len(got)} citations' if len(got) < 3 else '',
                'one source' if len(set(got)) < 2 else '',
                'no record' if i not in recs else '' if page(recs[i]) else 'no page in dist/') if x)
        if say:
            bad += 1
            print(i, say, sep='\t')
    print(f'{len(mine)} accounts of {args[0]}, {bad} missing or outside the form')
    return bad or not mine


def all_accounts():
    listed = [(r[0].strip('`'), r[-1]) for r in rows('docs/work-orders/accounts.md')]
    orders = {os.path.basename(f).split('-')[1] for f in glob.glob('docs/work-orders/I-*.md')}
    twice = [i for i, n in collections.Counter(i for i, _ in listed).items() if n > 1]
    unknown = [r for r in listed if r[1].removeprefix('I-') not in orders]
    for o, n in sorted(collections.Counter(o for _, o in listed).items()):
        print(n, o, sep='\t')
    ids = {i for i, _ in listed}
    print('without a row, of the first rank:', *sorted(i for i, r in records().items() if r.get('imp') == 1 and i not in ids))
    print(f'{len(listed)} rows; twice: {twice}; unknown order: {unknown}')
    return twice or unknown or not listed


def load(path):
    with open(path, encoding='utf-8') as f:
        return json.load(f)


FOUND, READER = 'docs/work-orders/accounts-found.md', 'docs/work-orders/proof/I-09a-reader.md'
FOUND_HEAD = '| Page | Label | Needed or wished |'
# presidency.gov.krd lets programs in; the other hosts of gov.krd do not
CLOSED = re.compile(r'//(?!presidency\.gov\.krd)(?:[\w-]+\.)*(?:gov\.krd|persee\.fr|hal\.science|jstor\.org|unesco\.org|un\.org|undocs\.org|ncbi\.nlm\.nih\.gov'
                    r'|unpo\.org|usip\.org|agbu\.org|syriacpress\.com|ina\.iq|worktribe\.com|eprints\.lse\.ac\.uk|discovery\.ucl\.ac\.uk|congress\.gov|collections\.vam\.ac\.uk)(?:[/:]|$)')


def same(label):
    """The two academic labels are one account."""
    return 'Academic' if label.startswith('Academic ') else label


def framed_pages():
    """page -> its order, its accounts, the needed ones, those in hand and those that I-09a checks again, from the tables "Each account and its document"."""
    head, pages = ['Page', 'Label', 'Needed or wished', 'Document', 'What it says on the subject, and where', 'State on 26 December 2026'], {}
    for path in sorted(glob.glob('docs/work-orders/I-*.md')):
        inside, order = False, '-'.join(os.path.basename(path).split('-')[:2])
        with open(path, encoding='utf-8') as f:
            for line in f:
                c = [x.strip() for x in line.strip().strip('|').split(' | ')]
                if c == head:
                    inside = True
                elif not line.strip().startswith('|'):
                    inside = False
                elif inside and len(c) == 6:
                    page = c[0].removesuffix(' (kind D)')
                    p = pages.setdefault(page, {'order': order, 'kind D': page != c[0], 'names': {}, 'need': set(), 'hand': set(), 'opened': set()})
                    for name in re.findall(r'`([^`]+)`', c[1]):
                        p['names'][same(name)] = name
                        if c[2] == 'needed':
                            p['need'].add(same(name))
                        if c[2] != 'a finding' and c[5].startswith(('in the harvest', 'found and opened')):
                            p['hand'].add(same(name))
                        if c[2] == 'needed' and c[5].startswith(('in the harvest', 'found and opened')):
                            p['opened'].add(same(name))
    return pages


def state(p, hand):
    """The needed accounts that are not in hand, and: full, one gap, or waits ("A framed page", step 4)."""
    gaps = sorted(p['need'] - hand)
    own = p['kind D'] and any('own account' in x for x in gaps)
    return gaps, 'waits' if len(gaps) > 1 or len(hand) < 2 or own else 'one gap' if gaps else 'full'


def c_waits(_):
    """Counts from the tables of the orders alone: pages, accounts in hand, pages that would wait."""
    pages, count = framed_pages(), collections.Counter()
    for page, p in pages.items():
        gaps, now = state(p, p['hand'])
        count[now] += 1
        if now != 'full':
            print('WAITS' if now == 'waits' else now, p['order'], page, '; '.join(p['names'][x] for x in gaps) or 'fewer than two accounts', sep='\t')
    hand, needed = sum(len(p['need'] & p['hand']) for p in pages.values()), sum(len(p['need']) for p in pages.values())
    print(f'{len(pages)} pages; {hand} of {needed} needed accounts in hand; {count["waits"]} would wait; {count["one gap"]} have one gap')
    return not pages


def found_tables():
    """The rows of the two tables of accounts-found.md, by their number of columns."""
    out, now = {9: [], 5: []}, None
    if os.path.exists(FOUND):
        with open(FOUND, encoding='utf-8') as f:
            for line in f:
                c = [x.strip() for x in line.strip()[1:-1].split('|')]
                if line.startswith(FOUND_HEAD):
                    now = len(c)
                elif not line.startswith('|'):
                    now = None
                elif now in out and not line.startswith('|---'):
                    out[now].append(c)
    return out[9], out[5]


def c_sources(args):
    found, lost = found_tables()
    bad = []
    if args[:1] == ['fifth']:
        read = {r[0]: r for r in rows(READER)} if os.path.exists(READER) else {}
        for n in range(1, len(found) + 1, 5):
            row, answer = found[n - 1], read.get(str(n))
            print(n, row[0], row[1], row[4] if len(row) > 4 else '', answer[-1] if answer else 'not read', sep='\t')
            if not answer or not answer[-1]:
                bad.append(f'row {n} has no answer of the reader')
        if not found:
            bad.append(f'{FOUND} has no row')
        print(*bad or ['no fault'], sep='\n')
        return bad
    pages = framed_pages()
    extra, missed = collections.defaultdict(set), collections.defaultdict(set)
    for kind, n, table in (('found', 9, found), ('not found', 5, lost)):
        for i, r in enumerate(table, 1):
            page, label = r[0].strip('`'), same(r[1].strip('`')) if len(r) > 1 else ''
            if len(r) != n or not all(r):
                bad.append(f'{kind}, row {i}: {len(r)} cells, or an empty one; {n} are asked')
            elif page not in pages or label not in pages[page]['names']:
                bad.append(f'{kind}, row {i}: no such page or label in the orders')
            elif not re.fullmatch(r'\d{4}-\d\d-\d\d', r[-1]) or r[2] not in ('needed', 'wished'):
                bad.append(f'{kind}, row {i}: the day, or needed or wished')
            elif n == 9 and CLOSED.search(r[4]):
                bad.append(f'{kind}, row {i}: its address is on a closed host')
            else:
                (extra if n == 9 else missed)[page].add(label)
    count, todo, opened = {'before': collections.Counter(), 'after': collections.Counter()}, 0, 0
    for page, p in pages.items():
        gaps, was = state(p, p['hand'])
        # a document that was opened and does not carry its account is taken out again
        left, now = state(p, p['hand'] - (missed[page] - extra[page]) | extra[page])
        count['before'][was] += 1
        count['after'][now] += 1
        todo, opened = todo + len(gaps), opened + len(p['opened'])
        if left or now == 'waits':
            print(p['order'], page, now, ', '.join(p['names'][x] for x in left) or 'only one account in hand', sep='\t')
        bad += [f'{page}: no row for {p["names"][x]}' for x in gaps + sorted(p['opened']) if x not in extra[page] | missed[page]]
        bad += [f'{page}: {p["names"][x]} stands in both tables' for x in sorted(extra[page] & missed[page])]
    if not pages:
        bad.append('no table of an order was found')
    if not os.path.exists(FOUND):
        bad = [f'{FOUND} is not there yet: I-09a writes it']
    print(*bad, sep='\n') if bad else None
    for when, c in count.items():
        print(f'{when}: {len(pages)} pages; {c["full"]} have every needed account in hand; {c["one gap"]} have one gap; {c["waits"]} would wait')
    print(f'{todo} accounts to look for, {opened} in hand to check again; {len(found)} rows found, {len(lost)} not found; {len(bad) or "no"} fault{"" if len(bad) == 1 or not bad else "s"}')
    return bad


def c_base(_):
    bad, chapters = [], seats()
    if [c['n'] for c in chapters] != list(range(1, 23)):
        bad.append('the seats are not 1 to 22')
    if any(a['start'] > b['start'] for a, b in zip(chapters, chapters[1:]) if b['id'] != 'period/assur'):
        bad.append('a seat begins before the one in front of it (Assur alone may)')
    bad += [f'seat {c["n"]}: the end is not after the start' for c in chapters if c.get('end') is not None and c['end'] <= c['start']]
    bad += [f'seat {c["n"]} has no line' for c in chapters if not c.get('long')]
    bad += [f'seat {c["n"]} has no end' for c in chapters[:-1] if c.get('end') is None]
    if 'end' not in chapters[-1] or chapters[-1]['end'] is not None:
        bad.append('the last seat needs "end": null')
    known = {s['id'] for s in load('schema/sources.json')['sources']}
    holders = load('schema/holders.json')['holders']
    if len(holders) < 16 or len(known) < 49:
        bad.append(f'{len(holders)} holders and {len(known)} sources; at least 16 and 49 are asked')
    bad += [f'{h["id"]}: no source {h["source"]}' for h in holders if h['source'] not in known]
    units = load('schema/admin.json')['units']
    held = [u for a in load('schema/areas.json')['areas'] for u in a['units']]
    if len(units) != 19:
        bad.append(f'{len(units)} units, and 19 are asked')
    bad += [f'unit {u["unit"]} stands in {held.count(u["unit"])} parts' for u in units if held.count(u['unit']) != 1]
    bad += [f'unit {u["unit"]} has no item' for u in units if not re.fullmatch(r'Q\d+', u.get('item', ''))]
    states, caution = load('schema/states.json'), load('schema/caution.json')
    bad += [f'states.json lacks {k}' for k in ('line', 'dynasties', 'eras', 'others', 'out') if not isinstance(states.get(k), list)]
    bad += [f'caution.json: {k}' for k in ('person_desc', 'person_occupation', 'event_desc') if caution.get(k) != '(?!)']
    own = os.environ.get('MUSEUM_OWN_RAW', '/Volumes/country-build/work/iraq/own')
    good = total = 0
    with open('ingest/own-manifest.jsonl', encoding='utf-8') as f:
        for line in f:
            if line.strip():
                r, total = json.loads(line), total + 1
                path = os.path.join(own, r['local_path'])
                if os.path.exists(path):
                    with open(path, 'rb') as g:
                        good += hashlib.sha256(g.read()).hexdigest() == r['sha256']
    if good != total or total < 16:
        bad.append('own files are missing or differ, or the manifest names fewer than 16')
    print(*bad, sep='\n') if bad else None
    print(f'{len(chapters)} seats, {len(holders)} holders, {len(known)} sources, {len(units)} units, {good} of {total} own files, {len(bad)} faults')
    return bad


def c_shared(args):
    """The shared subjects that an order makes, against the records and their key `own`."""
    with open('docs/work-orders/README.md', encoding='utf-8') as f:
        found = re.findall(r'(?m)^\| `([a-z]+/[a-z0-9-]+)` \| [^|]+ \| [^|]+ \| (no key|`"own":"([a-z]+)"`) \| ([^|]+) \| [^|]+ \|$', f.read())
    mine = [(i, own or None) for i, _, own, by in found if by.strip() == args[0]]
    if not mine:
        sys.exit(f'no row of the table names {args[0]}')
    recs, bad = records(), []
    for i, own in mine:
        if i not in recs:
            bad.append(f'{i}: no record')
        elif recs[i].get('own') != own:
            bad.append(f'{i}: own is {recs[i].get("own")}, and the table says {own or "no key"}')
    print(*bad, sep='\n') if bad else None
    print(f'{len(mine)} shared subjects of {args[0]}, {len(bad)} faults')
    return bad


MADE = {
    'objects': (lambda r: r['id'].startswith('object/'), 'held_by'),
    'routes': (lambda r: r['id'].startswith('route/'), 'tie'),
    'library': (lambda r: r['id'].split('/')[0] in ('source', 'work', 'object'), None),
    'scripts': (lambda r: r['id'].startswith('topic/') and r.get('kind') == 'script', 'tie'),
}


def c_made(args):
    if not args or args[0] not in MADE:
        sys.exit('name one of: ' + ', '.join(MADE))
    test, need = MADE[args[0]]
    mine, bad = [r for r in records().values() if test(r)], []
    count = collections.Counter((str((r.get('prov') or {}).get('by')), (targets(r, 'held_by') or ['-'])[0] if args[0] == 'objects' else r.get('kind', '-')) for r in mine)
    for k, n in sorted(count.items()):
        print(n, *k, sep='\t')
    if need:
        bad = [r['id'] for r in mine if not (r.get('tie') if need == 'tie' else targets(r, 'held_by'))]
        print(*(f'{i}: no {need}' for i in bad[:20]), sep='\n') if bad else None
    print(f'{len(mine)} records, {len(bad)} without {need or "nothing"}')
    return bad or not mine


def c_contested(_):
    want = {}
    for f in ('ingest/places.json', 'ingest/wikidata.json'):
        want.update({r[0]: r[1] for r in load(f)['contested']})
    by = {str(r['ext']['wikidata']): r for r in records().values() if r.get('ext', {}).get('wikidata')}
    bare = [by[q]['id'] for q in want if q in by and 'contested' not in by[q].get('flags', [])]
    print(f'{len(want)} rows, {sum(q not in by for q in want)} without a record, {len(bare)} records without the flag', *bare)
    return bare


def c_pictures(_):
    got = subprocess.run(['node', 'docs/work-orders/waiting.mjs'], capture_output=True, text=True)
    if got.returncode:
        sys.exit('docs/work-orders/waiting.mjs did not run: ' + next((x for x in got.stderr.splitlines() if 'Error' in x), 'no message'))
    waiting = [line.split('\t')[0] for line in got.stdout.splitlines() if line]
    queue = 'ingest/reports/commons-queue.jsonl'
    if os.path.exists(queue):
        seen = {r['id'] for r in load('content/reviews/media.json')['reviewed']}
        with open(queue, encoding='utf-8') as f:
            waiting += [i for i in (json.loads(line)['id'] for line in f if line.strip()) if i not in seen]
    waiting = list(dict.fromkeys(waiting))
    excused = asked()
    left = [i for i in waiting if i not in excused]
    alt = load('ingest/alt.json')
    alt = alt if isinstance(alt, list) else next(v for v in alt.values() if isinstance(v, list))
    broken = [r for r in alt if len(r) != 3 or not all(str(x).strip() for x in r)]
    first = {r['img'][0] for r in records().values() if r.get('img') and r.get('imp') in (1, 2)}
    none = sorted(first - {r[0] for r in alt})
    print(*('waits: ' + i for i in left), *('no words: ' + i for i in none), sep='\n')
    print(f'{len(waiting)} waiting, {len(left)} of them without a row in QUESTIONS.md; {len(alt)} rows of words, {len(broken)} broken; {len(none)} first pictures without words')
    return left or broken or none


def c_names(args):
    steps = order_file(args[0]).split('\n## Steps')[1].split('\n## Rules')[0]
    want = []
    for line in steps.splitlines():
        if 'must have a page' in line:
            want += re.findall(r'\bQ\d+\b', line.split('must have a page', 1)[1])
    want = list(dict.fromkeys(want))
    recs, excused = records(), asked()
    by = {str(r['ext']['wikidata']): r for r in recs.values() if r.get('ext', {}).get('wikidata')}
    quiet = set()
    for line in steps.splitlines():
        for m in re.finditer(r'(?:Persons|Events): (.*?)\.(?= [A-Z*]|$)', line):
            quiet |= set(re.findall(r'\bQ\d+\b', m[1]))
    lost = told = hidden = 0
    for q in want:
        r = by.get(q)
        if r and page(r):
            continue
        if q in quiet:
            hidden += 1
        elif q in excused:
            told += 1
            print(q, 'a row in QUESTIONS.md', sep='\t')
        else:
            lost += 1
            print(q, 'no page in dist/' if r else 'no record', sep='\t')
    with open('docs/work-orders/QUESTIONS.md', encoding='utf-8') as f:
        said = re.search(rf'(?m)^\|[^|]*\| {re.escape(args[0])} \|[^|]*?\b{hidden} persons or events\b', f.read())
    if hidden and not said:
        print(f'{hidden} persons or events have no page. Write one row: "{args[0]} | {hidden} persons or events have no page", without a name, a number or a reason')
    print(f'{len(want)} names, {lost} without a page and without a row, {told} with a row, {hidden} persons or events without a page' + (' (told)' if said else ''))
    return lost or not want or hidden and not said


def c_cards(args):
    order_of, bad = {}, False
    for i, f in load('schema/perspectives.json')['frames'].items():
        order_of[i] = f['labels']
    recs = records()
    for slug in args:
        path = f'content/tensions/{slug}.json'
        if not os.path.exists(path):
            waits = f'tension/{slug}' in asked()
            bad |= not waits
            print(slug, 'waits, with a row in QUESTIONS.md' if waits else 'NO CARD', sep='\t')
            continue
        card = load(path)
        say = [k + ' is empty' for k in ('by', 'written', 'question', 'agreed', 'open') if not str(card.get(k, '')).strip()]
        got = [x['label'] for x in card['readings']]
        say += ['fewer than 2 readings'] if len(got) < 2 else []
        say += [f'{x["label"]}: no source' for x in card['readings'] if not x.get('sources')]
        say += [f'no record {i}' for x in card['readings'] for i in x.get('sources', []) if i not in recs]
        for i, r in recs.items():
            if slug in (r.get('x') or {}).get('tensions', []) and i in order_of:
                both = [x for x in order_of[i] if x in got]
                say += [f'the readings do not stand in the order of {i}'] if [x for x in got if x in both] != both else []
        bad |= bool(say)
        print(slug, f'{len(got)} readings', ', '.join(say), sep='\t')
    return bad or not args


def c_framed(args):
    order, n = args[0], int(args[1])
    with open(f'docs/work-orders/proof/{order}-pages.txt', encoding='utf-8') as f:
        ids = [x.strip() for x in f if x.strip()]
    recs, waits, bad, live = records(), asked(), len(ids) != n, 0
    frames = load('schema/perspectives.json')['frames']
    read = {r['id']: r for r in load('content/reviews/pages.json')['reviewed']}
    for i in ids:
        r, line = recs.get(i), read.get(i)
        here = {'text': os.path.exists(f'content/en/{i}.md'), 'frame': i in frames, 'x.frame': bool(r and (r.get('x') or {}).get('frame')),
                'both readers': bool(line and line.get('second')), 'page': bool(r and page(r))}
        if i in waits and not here['page']:
            half = [k for k, v in here.items() if v]
            half += [] if not r or 'below-floor' in r.get('flags', []) else ['no flag below-floor']
            say = 'waits, with a row in QUESTIONS.md' + (': HALF DONE: ' + ', '.join(half) if half else '')
            bad |= bool(half)
        else:
            lacks = ([] if r else ['record']) + [k for k, v in here.items() if not v]
            say = 'LACKS: ' + ', '.join(lacks) if lacks else 'complete'
            bad, live = bad or bool(lacks), live + (not lacks)
        print(i, say, sep='\t')
    print(f'{len(ids)} records of {n}, {live} complete')
    return bad


def c_lies(args):
    by = {str(r['ext']['wikidata']): r for r in records().values() if r.get('ext', {}).get('wikidata')}
    pairs = re.findall(r'(Q\d+)\W+(north|east) of\W[^|\n]*?(Q\d+)', order_file(args[0]))
    bad = not pairs
    for a, way, b in pairs:
        axis = 0 if way == 'north' else 1
        ra, rb = by.get(a), by.get(b)
        if not (ra and rb and ra.get('geo') and rb.get('geo')):
            say = 'no record or no position'
        else:
            say = 'right' if ra['geo'][axis] > rb['geo'][axis] else 'WRONG'
        bad |= say != 'right'
        print(ra['id'] if ra else a, f'{way} of', rb['id'] if rb else b, say, sep='\t')
    return bad


def c_table(args):
    got = rows(args[0])
    openrows = [r for r in got if not r[-1]]
    for r in openrows:
        print('open:', *r[:3], sep='\t')
    print(f'{len(got)} rows, {len(openrows)} open')
    return bool(openrows) or len(got) < int(args[1] if len(args) > 1 else 0) * max(1, len(args[2:]))


def c_lines(_):
    units = [u['unit'] for u in load('schema/admin.json')['units']]
    chapters = [c['id'] for c in seats()]
    known = {r for r in records() if r.startswith('source/')}
    got = load('ingest/unit-lines.json')['lines']
    bad, told, none = [f'unknown governorate {u}' for u in got if u not in units], 0, 0
    for u in units:
        bad += [f'{u}: unknown seat {c}' for c in got.get(u, {}) if c not in chapters]
        for c in chapters:
            x = got.get(u, {}).get(c)
            if x == {'none': True}:
                none += 1
            elif not x or not str(x.get('line', '')).strip():
                bad.append(f'{u} {c}: nothing')
            else:
                told += 1
                bad += [f'{u} {c}: {len(x["line"])} signs'] if len(x['line']) > 200 else []
                bad += [f'{u} {c}: no source {x.get("src")}'] if x.get('src') not in known else []
                bad += [f'{u} {c}: no place in the source ("at")'] if not str(x.get('at', '')).strip() else []
    print(*bad, sep='\n') if bad else None
    print(f'{len(units)} units by {len(chapters)} seats: {told} lines, {none} "none", {len(bad)} faults')
    return bad


def c_stories(_):
    with open('docs/work-orders/stories.json', encoding='utf-8') as f:
        listed = json.load(f)['stories']
    recs, chapters, bad = records(), seats(), False
    counts = {k: (collections.Counter(), collections.Counter(), collections.Counter()) for k in (False, True)}

    def add(chosen, here, stops):
        mine = [x for x in (part(r, recs) for r in here) if x]
        most = collections.Counter(mine).most_common(1)
        home = most[0][0] if most and most[0][1] * 2 > stops else None
        a, l, h = counts[chosen]
        a.update({x for x in (seat(r, chapters) for r in here) if x})
        l.update(set(mine))
        h.update([home] if home else [])
        return home
    for s in listed:
        lost = [i for i in s['stops'] if i not in recs]
        here = [recs[i] for i in s['stops'] if i in recs]
        full = sum(len(r.get('src', [])) > 1 for r in here)
        home = add(False, here, len(s['stops']))
        if s.get('taken') is not None:
            add(True, here, len(s['stops']))
        if lost or not 5 <= len(s['stops']) <= 8:
            bad = True
            print(s['title'], f'{len(s["stops"])} stops', 'no record: ' + ', '.join(lost) if lost else '', sep='\t')
        else:
            print(s.get('taken', '-'), s['title'], home or 'no one part', f'{full} of {len(here)} full', sep='\t')
    first = [recs[i] for i in re.findall(r'(?m)^:: place (\S+)', text('content/en/story/a-wall-in-pieces.md')) if i in recs]
    add(True, first, len(first))
    taken = sorted(s['taken'] for s in listed if s.get('taken') is not None)
    faults = [] if len(listed) == 30 else [f'{len(listed)} candidates, and 30 are asked']
    if taken != list(range(1, 13)):
        faults.append(f'{len(taken)} are taken, and the numbers 1 to 12 are asked')
    every = [x['id'] for x in load('schema/areas.json')['areas']]
    a, l, _ = counts[False]
    faults += [f'the candidates: no stop in the seat {c["n"]}' for c in chapters if not a[c['id']]]
    faults += [f'the candidates: {k} is touched {l[k]} times, and 2 are asked' for k in every if l[k] < 2]
    for chosen, name, most in ((False, 'the 30 candidates', 10), (True, 'the 12 and the first series', 4)):
        a, l, h = counts[chosen]
        faults += [f'{name}: {h["area/middle"]} lie in the middle, and {most} is the most'] if h['area/middle'] > most else []
        print(f'{name}: seats', *(f'{c["n"]}:{a[c["id"]]}' for c in chapters))
        print(f'{name}: parts touched', *(f'{k.split("/")[1]}:{n}' for k, n in sorted(l.items())))
        print(f'{name}: in the middle', h['area/middle'])
    print(*faults, sep='\n') if faults else None
    return bad or faults


def goes_in(args):
    """The arguments without the texts of pages that wait: a text that is not there, and whose id has a row in QUESTIONS.md."""
    left = []
    for a in args:
        m = re.fullmatch(r'content/[a-z]{2}/([a-z-]+/[^/]+)\.md', a)
        if m and not os.path.exists(a):
            with open('docs/work-orders/QUESTIONS.md', encoding='utf-8') as f:
                waits = re.search(r'(?<![\w/-])' + re.escape(m[1]) + r'(?![\w-])', f.read())
            if waits:
                print(f'waits, with a row in QUESTIONS.md: {m[1]}')
                continue
        left.append(a)
    if any(a.endswith('.md') and a.startswith('content/') for a in args) and not any(a.startswith('content/') for a in left):
        print('every page of this order waits')
        sys.exit(0)
    return left


COMMANDS = {k[2:]: v for k, v in globals().items() if k.startswith('c_')}
if __name__ == '__main__':
    if len(sys.argv) < 2 or sys.argv[1] not in COMMANDS:
        sys.exit(__doc__)
    try:
        sys.argv[2:] = spread(sys.argv[2:])
        failed = COMMANDS[sys.argv[1]](goes_in(sys.argv[2:]))
    except FileNotFoundError as e:
        sys.exit(f'the file {e.filename} is not there')
    except json.JSONDecodeError as e:
        sys.exit(f'a file is no JSON: {e}')
    except KeyError as e:
        sys.exit(f'a list lacks the key {e}: see its shape in the order that writes it')
    except IndexError:
        sys.exit(f'the command "{sys.argv[1]}" needs one more word: run proof.py without words to see its form')
    sys.exit(1 if failed else 0)
