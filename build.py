#!/usr/bin/env python3
"""Turns content/ and app/ into one offline page in dist/. Run: python3 build.py"""
import glob, hashlib, html, json, os, re, shutil
from figs import F, N3, AA
from draw import BIG
os.chdir(os.path.dirname(os.path.abspath(__file__)))
for p in glob.glob('figures/*.svg'): F[os.path.basename(p)[:-4]] = open(p).read()
F.update(BIG)

# ---- formulas: frac{a}{b}, sqrt{a}, x^2, R_0, "words"
TOK = re.compile(r'\s*("[^"]*"|frac|sqrt|\d{1,3}(?: \d{3})+(?!\d)|\d+(?:\.\d+)?|[A-Za-z]|\S)')
def mathml(s, block=False):
    toks, i = TOK.findall(s), 0
    def group():
        nonlocal i
        assert toks[i] == '{', s
        i += 1; out = row('}'); i += 1
        return f'<mrow>{out}</mrow>'
    def atom():
        nonlocal i
        k = toks[i]
        if k == '{': return group()
        i += 1
        if k == 'frac': return f'<mfrac>{group()}{group()}</mfrac>'
        if k == 'sqrt': return f'<msqrt>{group()}</msqrt>'
        if k[0] == '"': return f'<mtext>{html.escape(k[1:-1])}</mtext>'
        if k[0].isdigit(): return f'<mn>{k.replace(" ", chr(0x202f))}</mn>'
        return f'<mi>{k}</mi>' if k.isalpha() else f'<mo>{html.escape(k)}</mo>'
    def row(end=None):
        nonlocal i
        out = ''
        while i < len(toks) and toks[i] != end:
            a = atom(); sub = sup = None
            while i < len(toks) and toks[i] in '^_':
                op = toks[i]; i += 1
                if op == '^': sup = atom()
                else: sub = atom()
            out += f'<msubsup>{a}{sub}{sup}</msubsup>' if sub and sup else f'<msub>{a}{sub}</msub>' if sub else f'<msup>{a}{sup}</msup>' if sup else a
        return out
    return f'<math{" display=block" if block else ""}>{row()}</math>'

def inline(s):
    out = []
    for k, part in enumerate(re.split(r'\$([^$]+)\$', s)):
        if k % 2: out.append(mathml(part)); continue
        part = re.sub(r'\b([BT])-(?=cells?\b|\s)', '\\1\u2011', html.escape(part, quote=False))   # no line break inside T-cell
        part = re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', part)
        part = re.sub(r'\*(.+?)\*', r'<i>\1</i>', part)
        out.append(re.sub(r'\b([A-Z])_([a-z0-9])\b', r'\1<sub>\2</sub>', part))
    return ''.join(out)

def figure(name, cap): return f'<figure>{F[name]}{f"<figcaption>{cap}</figcaption>" if cap else ""}</figure>'

def body(lines):
    out, mode = [], None
    def to(m):
        nonlocal mode
        if m != mode:
            if mode: out.append({'ul': '</ul>', 'ol': '</ol>', 'table': '</table></div>'}[mode])
            if m: out.append({'ul': '<ul>', 'ol': '<ol>', 'table': '<div class="scroll"><table>'}[m])
        first, mode = m != mode, m
        return first
    for l in lines:
        if l.startswith('• '): to('ul'); out.append(f'<li>{inline(l[2:])}</li>')
        elif re.match(r'\d+\. ', l): n, x = l.split('. ', 1); to('ol'); out.append(f'<li value="{n}">{inline(x)}</li>')
        elif l.startswith('|'):
            tag = 'th' if to('table') else 'td'
            out.append('<tr>' + ''.join(f'<{tag}>{inline(c.strip())}</{tag}>' for c in l.strip().strip('|').split('|')) + '</tr>') if not l.startswith('| |') else \
                out.append('<tr>' + ''.join(f'<{tag}>{inline(c.strip())}</{tag}>' for c in l[1:].split('|')) + '</tr>')
        else:
            to(None)
            if l.startswith('$ '): out.append(f'<div class="formula{" long" if "frac" in l and re.search(chr(34) + "[^" + chr(34) + "]{12,}" + chr(34), l) else ""}">{mathml(l[2:], True)}</div>')
            elif l.startswith('@ '): n, _, c = l[2:].partition(' |'); out.append(figure(n.strip(), inline(c.strip())))
            elif l.startswith('% '): t, d = l[2:].split(': ', 1); d = re.sub(r'^\W*[a-z]', lambda m: m[0].upper(), d); out.append(f'<div class="def"><b>{inline(t)}</b><p>{inline(d)}</p></div>')
            elif l.startswith('Q: '): out.append(f'<div class="task">{inline(l[3:])}</div>')
            elif l.startswith('src: '): out.append(f'<p class="note">Based on {inline(l[5:])}, with new wording and data.</p>')
            elif l.startswith('Answer: '): out.append(f'<p class="ans"><b>Answer</b> {inline(l[8:9].upper() + l[9:])}</p>')
            else: out.append(f'<p>{inline(l)}</p>')
    to(None)
    return ''.join(out)

KIND = {'>': 'pic', '=': 'real', '*': 'work', '!': 'slip'}
def course():
    units = []
    for p in sorted(glob.glob('content/*.txt')):
        for l in open(p).read().split('\n'):
            l = l.rstrip()
            if not l: continue
            if l.startswith('## '):
                i, name = l[3:].split(' | '); les = {'id': i, 'name': name, 'pages': [], 'qs': []}; units[-1]['les'].append(les); cur = None
            elif l.startswith('# ') and l.count(' | ') == 3: i, n, short, sub = l[2:].split(' | '); units.append({'id': i, 'name': n, 'short': short, 'sub': sub, 'les': []})
            elif l[0] in KIND and l[1:2] == ' ': cur = [KIND[l[0]], inline(l[2:]), []]; les['pages'].append(cur)
            elif l.startswith('? '): cur = None; q = {'id': f'{les["id"]}-q{len(les["qs"]) + 1}', 't': units[-1]['id'], 'q': inline(l[2:])}; les['qs'].append(q)
            elif cur: cur[2].append(l)
            elif l[0] in '+-' and ' :: ' in l: a, w = l[2:].split(' :: '); q.setdefault('o', []).append([inline(a), inline(w), int(l[0] == '+')])
            elif l.startswith('# '): a, w = l[2:].split(' :: '); m = re.fullmatch(r'([\d.]+) ±([\d.]+) ?(.*)', a.strip()); q.update(n=float(m[1]), tol=float(m[2]), unit=m[3], w=inline(w))
            elif l.startswith('~ '): q.setdefault('s', []).append(inline(l[2:]))
            elif l.startswith(':: '): q['w'] = inline(l[3:])
            else: raise SystemExit(f'{p}: cannot read line: {l}')
    for u in units:
        for le in u['les']:
            le['pages'] = [[k, t, body(b)] for k, t, b in le['pages']]
            assert len(le['qs']) >= 3 and le['pages'], le['id']
            for q in le['qs']:
                assert ('o' in q and sum(o[2] for o in q['o']) == 1) or 'n' in q or ('s' in q and 'w' in q), q
            words = sum(len(re.sub('<svg.*?</svg>|<[^>]+>', ' ', b, flags=re.S).split()) for _, _, b in le['pages'])
            le['min'] = max(2, round(words / 110 + len(le['qs']) * .5))
    return units

J = lambda n: json.load(open(f'content/{n}.json'))
units, cards, mock, essay = course(), J('cards'), J('mock'), J('essay')
ids = [c['id'] for c in cards] + [q['id'] for u in units for l in u['les'] for q in l['qs']] + [l['id'] for u in units for l in u['les']]
assert len(ids) == len(set(ids)), 'two items share an id'
assert {c['t'] for c in cards} <= {u['id'] for u in units}
for m in mock:
    for i in m['items']:
        if 'cap' in i: i['h'] = f'<figure>{F[i["fig"]] if i.get("fig") else ""}{i["h"]}<figcaption>{i.pop("cap")}</figcaption></figure>'; i.pop('fig', None)
        if 'q' in i: assert len(i['marks']) >= i['max'], i['q']
    m['max'] = sum(i.get('max', 0) for i in m['items'])
essay['model'] = essay['model'].replace('<div data-fig="memory"></div>', figure('memory', 'Antibody level after vaccination and after a later infection.'))
films = {i: r for i, *r in (l.split() for l in open('videos/list.txt') if l.strip())}; videos = {i: r[0] for i, r in films.items()}   # lesson id, length, bytes, version. The files are in v/ on gh-pages
assert set(videos) <= {l['id'] for u in units for l in u['les']}
for u in units:
    for l in u['les']:
        if l['id'] in videos: l['v'] = videos[l['id']]
data = {'units': units, 'cards': cards, 'mock': mock, 'essay': essay, 'look': J('lookup'), 'codons': F['codons'], 'aa': AA, 'n3': N3}
page = open('app/index.html').read()
for tag, text in {'/*CSS*/': open('app/style.css').read(), '/*DATA*/': json.dumps(data, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/'), '/*JS*/': f"const FILMS = {json.dumps({i: [int(r[1]), r[2]] for i, r in films.items()})};\n" + open('app/offline-videos.js').read() + open('app/app.js').read()}.items():
    assert page.count(tag) == 1; page = page.replace(tag, text)
for bad in [r'booklet', r'textbook', r'claude\.ai', r'@gmail', r'https?://(?!www\.w3\.org)']:
    assert not (m := re.search(bad, page, re.I)), f'must not be public: {m[0]}'

shutil.rmtree('dist', ignore_errors=True); os.mkdir('dist')
files = {'index.html': page.encode()}
for f in sorted(glob.glob('icons/*.png')) + ['app/manifest.webmanifest']: files[os.path.basename(f)] = open(f, 'rb').read()
version = hashlib.sha256(b''.join(files[k] for k in sorted(files))).hexdigest()[:10]
files['sw.js'] = open('app/sw.js').read().replace('VERSION', version).replace('FILES_HERE', json.dumps(['./', *files])).encode()
files['offline-videos-sw.js'] = open('app/offline-videos-sw.js', 'rb').read()
files['.nojekyll'] = b''
for n, b in files.items(): open('dist/' + n, 'wb').write(b)
print(f'{len(units)} topics, {sum(len(u["les"]) for u in units)} lessons, {sum(len(l["qs"]) for u in units for l in u["les"])} questions, {len(cards)} cards, {len(page.encode()) // 1024} KB, version {version}')
