"""Draws the app's diagrams as SVG text, 340 units wide so the words stay readable on a phone."""
import math, random

def t(x, y, s, size=12, a='start', w=400, c='--label'):
    return f'<text x="{x:.1f}" y="{y:.1f}" font-size="{size}" text-anchor="{a}" font-weight="{w}" style="fill:var({c})">{s}</text>'
def ln(x1, y1, x2, y2, c='--label-2', w=1.5, d='', arrow=False):
    head = ''
    if arrow:
        k = math.hypot(x2 - x1, y2 - y1); ux, uy = (x2 - x1) / k, (y2 - y1) / k; bx, by = x2 - 8 * ux, y2 - 8 * uy
        head = f'<path d="M{x2:.1f} {y2:.1f}L{bx - 4.5 * uy:.1f} {by + 4.5 * ux:.1f}L{bx + 4.5 * uy:.1f} {by - 4.5 * ux:.1f}z" fill="var({c})"/>'; x2, y2 = bx, by
    dash = f' stroke-dasharray="{d}"' if d else ''
    return f'<path d="M{x1:.1f} {y1:.1f}L{x2:.1f} {y2:.1f}" stroke="var({c})" stroke-width="{w}" fill="none"{dash}/>{head}'
def box(x, y, w, h, fill='--fill', stroke='none', r=8, sw=2, o=1):
    s = 'none' if stroke == 'none' else f'var({stroke})'
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="var({fill})" stroke="{s}" stroke-width="{sw}" opacity="{o}"/>'
def path(d, c, w=2.5, dash=''):
    return f'<path d="{d}" stroke="var({c})" stroke-width="{w}" fill="none" stroke-linejoin="round" stroke-linecap="round"{f""" stroke-dasharray="{dash}" """ if dash else ""}/>'
def svg(h, body, label): return f'<svg viewBox="0 0 340 {h}" role="img" aria-label="{label}">{body}</svg>'

def chart(label, x, y, xl, yl, series, h=235, extra=None, pre=None, log=False, xt=None, yt=None, fy=str):
    """x, y: (min, max, step). series: (name, colour, dash, points, label position in data units, anchor)."""
    L, R, T, B = 40, 324, 26, h - 40
    X = lambda v: L + (v - x[0]) / (x[1] - x[0]) * (R - L)
    ly = math.log10 if log else (lambda v: v)
    Y = lambda v: B - (ly(v) - ly(y[0])) / (ly(y[1]) - ly(y[0])) * (B - T)
    rng = lambda a: [a[0] + i * a[2] for i in range(round((a[1] - a[0]) / a[2]) + 1)]
    g = ''
    for v in yt or rng(y):
        g += ln(L, Y(v), R, Y(v), '--label-2' if v == 0 or v == y[0] else '--sep', 1) + t(L - 6, Y(v) + 4, fy(round(v, 2)).replace('-', '−'), 12, 'end', c='--label-2')
    for v in xt or rng(x): g += t(X(v), B + 16, str(round(v, 2)), 12, 'middle', c='--label-2')
    g += t(4, 13, yl, 12, w=600) + t(R, h - 5, xl, 12, 'end', 600)
    if pre: g += pre(X, Y)
    for name, c, dash, pts, pos, a in series:
        g += path('M' + 'L'.join(f'{X(p):.1f} {Y(q):.1f}' for p, q in pts), c, 2.5, dash)
        if pos: g += t(X(pos[0]), Y(pos[1]), name, 12.5, a, 700, c)
    return svg(h, g + (extra(X, Y) if extra else ''), label)
dot = lambda x, y, c='--s1', r=4.5: f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r}" fill="var({c})"/>'
span = lambda f, a, b, n=80: [(a + (b - a) * i / n, f(a + (b - a) * i / n)) for i in range(n + 1)]

F = {}
G = lambda w, m, s: math.exp(-(w - m) ** 2 / (2 * s * s))
act = lambda w: 0.3 * (1 if w < 680 else G(w, 680, 15)) + 0.7 * G(w, 440, 30) + 0.25 * G(w, 480, 15) + 0.62 * G(w, 670, 20)
mx = max(q for _, q in span(act, 400, 720, 160))
F['leafspec'] = chart('Absorption of chlorophyll a, chlorophyll b and carotenoids, and the action spectrum, against wavelength', (400, 700, 50), (0, 100, 25), 'wavelength (nm)', '% of maximum', [
    ('Chl a', '--s1', '', span(lambda w: 98 * (G(w, 430, 14) + .78 * G(w, 662, 11)), 400, 700), (640, 88), 'end'),
    ('Chl b', '--s2', '', span(lambda w: 98 * (G(w, 453, 13) + .6 * G(w, 642, 11)), 400, 700), (620, 55), 'end'),
    ('Carotenoids', '--s3', '', span(lambda w: 100 * (.5 * G(w, 425, 13) + .8 * G(w, 450, 13) + .8 * G(w, 480, 13)), 400, 700), (505, 78), 'start'),
    ('Action spectrum', '--label', '6 5', span(lambda w: 100 * act(w) / mx, 400, 700), (528, 35), 'start')])
sun = lambda i: 25 * (1 - math.exp(-i / 60)) - 7
shade = lambda i: 12 * (1 - math.exp(-i / 40)) - 3
F['sunshade'] = chart('Net carbon dioxide uptake against light intensity for a sun and a shade plant', (0, 300, 50), (-10, 20, 5), 'light intensity (arbitrary units)', 'net CO₂ uptake (arbitrary units)', [
    ('Sun plant', '--s1', '', span(sun, 0, 300), (290, 18.3), 'end'), ('Shade plant', '--s2', '7 5', span(shade, 0, 300), (290, 5.5), 'end')],
    extra=lambda X, Y: dot(X(-60 * math.log(18 / 25)), Y(0)) + dot(X(-40 * math.log(9 / 12)), Y(0), '--s2') + t(X(35), Y(-4.2), 'dots: compensation points', c='--label-2'))
ts = [0, 5, 10, 20, 40, 60, 90]
F['pulse'] = chart('Labelled protein in the RER, Golgi and vesicles over 90 minutes', (0, 90, 15), (0, 100, 25), 'time (min)', '% of labelled protein', [
    ('RER', '--s1', '', list(zip(ts, [85, 60, 35, 15, 8, 5, 4])), (4, 78), 'start'), ('Golgi', '--s2', '7 5', list(zip(ts, [10, 30, 45, 45, 25, 12, 8])), (15, 49), 'middle'),
    ('Vesicles', '--s3', '2 5', list(zip(ts, [5, 10, 20, 40, 67, 83, 88])), (88, 92), 'end')])
prof = []
for i in range(3): prof += [(i * 3, 95), (i * 3 + 1, 95), (i * 3 + 1, 55), (i * 3 + 2, 55), (i * 3 + 2, 72), (i * 3 + 3, 72)]
F['pcrtemp'] = chart('Temperature during three PCR cycles: 95, 55 and 72 degrees', (0, 9, 3), (40, 100, 20), 'time', 'temperature (°C)', [('', '--s2', '', prof, None, '')], h=205, xt=[-99],
    extra=lambda X, Y: ''.join(t(X(i * 3 + 1.5), 200 - 24, f'cycle {i + 1}', 12, 'middle', c='--label-2') + (ln(X(i * 3 + 3), 26, X(i * 3 + 3), 165, '--sep', 1, '3 3') if i < 2 else '') for i in range(3))
    + t(X(.5), Y(95) - 6, '95', 12, 'middle', 700) + t(X(1.5), Y(55) + 15, '55', 12, 'middle', 700) + t(X(2.5), Y(72) - 6, '72', 12, 'middle', 700)).replace('<text x="-9620.0"', '<text x="-999"')
lg = lambda m: lambda c: 100 / (1 + math.exp(-(c - m) / 1.5))
F['ct'] = chart('Real-time PCR curves of samples A and B crossing a threshold at cycles 19 and 25', (0, 40, 5), (0, 100, 25), 'PCR cycle', 'fluorescence (% of maximum)', [('A', '--s1', '', span(lg(22), 0, 40), (19.5, 65), 'end'), ('B', '--s2', '7 5', span(lg(28), 0, 40), (30.5, 60), 'start')],
    extra=lambda X, Y: ln(X(0), Y(10), X(40), Y(10), '--label', 1.2, '3 4') + t(X(1), Y(13), 'threshold', c='--label') + dot(X(18.7), Y(10)) + dot(X(24.7), Y(10), '--s2') + t(X(17.8), Y(24), 'Ct 19', 12.5, 'end', 700, '--s1') + t(X(27), Y(15), 'Ct 25', 12.5, 'start', 700, '--s2'))
F['stdcurve'] = chart('Fragment size on a log scale against distance moved: 35 millimetres gives about 320 base pairs', (15, 55, 5), (100, 1000, 1), 'distance from the well (mm)', 'size (bp, log scale)', [('', '--s1', '', [(20, 1000), (50, 100)], None, '')], log=True, yt=[100, 200, 300, 500, 1000],
    extra=lambda X, Y: ''.join(dot(X(a), Y(b)) for a, b in [(20, 1000), (23.7, 750), (29, 500), (38.1, 250), (50, 100)]) + path(f'M{X(35):.1f} {Y(100):.1f}V{Y(316):.1f}H{X(15):.1f}', '--s2', 2, '5 4') + t(X(36), Y(350), '≈ 320 bp', 13, w=700, c='--s2'))
F['hit'] = chart('Herd immunity threshold against basic reproduction number', (0, 20, 4), (0, 100, 25), 'R₀', 'herd immunity threshold (%)', [('', '--s1', '', span(lambda r: 100 - 100 / r, 1, 20), None, '')],
    extra=lambda X, Y: ''.join(dot(X(r), Y(100 - 100 / r)) + t(X(r) + dx, Y(100 - 100 / r) + 18, n, 12.5) for r, n, dx in [(1.5, 'Seasonal flu', 8), (2.5, 'Early COVID-19', 8), (8, 'Omicron', -10), (15, 'Measles', -20)]))
F['hw'] = chart('Genotype frequencies against the frequency of allele A', (0, 1, .2), (0, 1, .25), 'frequency p of allele A', 'genotype frequency', [
    ('aa: q²', '--s2', '', span(lambda p: (1 - p) ** 2, 0, 1), (.1, .9), 'start'), ('Aa: 2pq', '--s1', '', span(lambda p: 2 * p * (1 - p), 0, 1), (.5, .54), 'middle'), ('AA: p²', '--s3', '', span(lambda p: p * p, 0, 1), (.9, .9), 'end')])
pr = lambda d: 0 if d < 7 else 9 * math.exp(-((d - 16) / 5) ** 2)
F['memory'] = chart('Antibody level after a first and a second contact with the same antigen', (0, 80, 10), (0, 100, 25), 'days', 'antibodies (% of the highest value)', [
    ('First', '--s1', '', span(pr, 0, 40), (16, 14), 'middle'), ('Second', '--s2', '', span(lambda d: pr(d) if d < 41 else 100 * (1 - math.exp(-((d - 41) / 5) ** 2)) * math.exp(-max(0, d - 52) / 90), 40, 80), (66, 96), 'middle')],
    extra=lambda X, Y: ''.join(ln(X(d), Y(0) - 50, X(d), Y(0) - 4, '--label', 2, arrow=True) for d in (0.6, 40)) + t(X(2.5), Y(0) - 42, 'antigen', 12) + t(X(38.5), Y(0) - 42, 'same antigen', 12, 'end'))
random.seed(4)
def drift(n):
    p, out = .5, [(0, .5)]
    for g in range(1, 41):
        p = sum(random.random() < p for _ in range(2 * n)) / (2 * n); out.append((g, p))
    return out
F['drift'] = chart('Allele frequency over 40 generations in small and large simulated populations', (0, 40, 10), (0, 1, .25), 'generations', 'frequency of one allele', [('', '--s2', '', drift(10), None, '') for _ in range(4)] + [('', '--s1', '', drift(2000), None, '')],
    extra=lambda X, Y: ln(150, 9, 168, 9, '--s2', 3) + t(172, 13, '10 animals', 12) + ln(244, 9, 262, 9, '--s1', 3) + t(266, 13, '2000', 12))

# the Calvin cycle as three boxes
def cal():
    g = box(105, 8, 130, 44, '--cell', '--s1') + t(170, 27, '6 RuBP', 14, 'middle', 700) + t(170, 44, '5 carbons', 12, 'middle', c='--label-2')
    g += box(212, 148, 118, 44, '--cell', '--s1') + t(271, 167, '12 GP', 14, 'middle', 700) + t(271, 184, '3 carbons', 12, 'middle', c='--label-2')
    g += box(10, 148, 118, 44, '--cell', '--s1') + t(69, 167, '12 TP', 14, 'middle', 700) + t(69, 184, '3 carbons', 12, 'middle', c='--label-2')
    g += ln(222, 56, 268, 142, arrow=True) + ln(206, 170, 135, 170, arrow=True) + ln(70, 142, 118, 58, arrow=True)
    g += t(256, 78, '+ 6 CO₂', 13, w=700, c='--s3') + t(262, 95, 'rubisco', 12)
    g += t(170, 128, '12 ATP', 13, 'middle', 700, '--s2') + t(170, 145, '12 NADPH', 13, 'middle', 700, '--s2')
    g += t(74, 84, '6 ATP', 13, 'end', 700, '--s2') + t(78, 101, '10 TP rebuild', 12, 'end') + t(68, 117, 'RuBP', 12, 'end')
    return svg(250, g + ln(69, 196, 69, 218, '--s3', 2, arrow=True) + t(10, 238, '2 TP leave → 1 glucose', 13, w=700, c='--s3'), 'Calvin cycle for one glucose')
F['calvin'] = cal()

# one machine, two organelles
def chemi():
    def half(y0, name, top, bot, high_top, src, end):
        hi, lo = ('--fill-hi', '--fill')
        g = t(4, y0 + 14, name, 14, w=700)
        g += box(0, y0 + 22, 340, 66, hi if high_top else lo, r=10) + box(0, y0 + 110, 340, 66, lo if high_top else hi, r=10)
        g += box(0, y0 + 84, 340, 30, '--sep', r=0) + t(8, y0 + 39, top, 12, w=600) + t(8, y0 + 168, bot, 12, w=600)
        g += box(66, y0 + 78, 92, 42, '--cell', '--s2', 12) + t(112, y0 + 96, 'electron', 12, 'middle', 600) + t(112, y0 + 111, 'transport', 12, 'middle', 600)
        g += box(218, y0 + 78, 84, 42, '--cell', '--s1', 12) + t(260, y0 + 96, 'ATP', 12, 'middle', 600) + t(260, y0 + 111, 'synthase', 12, 'middle', 600)
        ups = [(112, high_top, '--s2'), (232 if high_top else 232, not high_top, '--s1')]
        for x, up, c in ups:
            g += (ln(x, y0 + 76, x, y0 + 54, c, 3, arrow=True) if up else ln(x, y0 + 122, x, y0 + 144, c, 3, arrow=True))
        yh = y0 + 60 if high_top else y0 + 142
        g += ''.join(t(x, yh, 'H⁺', 13, 'middle', 700, '--s2') for x in (146, 174, 202)) + t(188, yh - 15 if high_top else yh + 16, 'many H⁺', 12, 'middle', c='--label-2')
        g += t(334, y0 + 136 if high_top else y0 + 68, 'ADP + Pᵢ → ATP', 12, 'end', 600, '--s1')
        return g + t(4, y0 + 192, f'Electrons from {src}, end on {end}', 12, c='--label-2')
    return svg(408, half(0, 'Chloroplast', 'Stroma, pH 8', 'Lumen, pH 5', False, 'water', 'NADP⁺') + half(208, 'Mitochondrion', 'Intermembrane space', 'Matrix, pH 8', True, 'NADH and FADH₂', 'O₂'), 'Chemiosmosis in a chloroplast and in a mitochondrion')
F['chemi'] = chemi()

def seq(x, y, s, step=17, size=14):
    return ''.join(f'<text x="{x + i * step}" y="{y}" font-size="{size}" text-anchor="middle" font-weight="700" style="fill:var(--t{c})">{c}</text>' for i, c in enumerate(s) if c != ' ')
F['transcription'] = svg(226, box(96, 34, 150, 130, '--accent-fill', r=60) + t(171, 26, 'RNA polymerase, moves →', 12, 'middle', 600)
    + path('M22 66H78C96 66 96 52 114 52H228C246 52 246 66 264 66H320', '--s3', 3) + path('M22 90H78C96 90 96 116 114 116H228C246 116 246 90 264 90H320', '--s1', 3)
    + path('M22 196C70 196 96 150 122 146H222', '--s2', 3)
    + seq(124, 69, 'ATGGCC', 19) + seq(124, 111, 'TACCGG', 19) + seq(124, 138, 'AUGGCC', 19)
    + t(4, 64, "5'") + t(324, 64, "3'") + t(4, 96, "3'") + t(324, 96, "5'") + t(4, 200, "5'") + t(226, 150, "3'")
    + t(336, 48, 'coding strand', 12.5, 'end', 700, '--s3') + t(336, 114, 'transcribed', 12.5, 'end', 700, '--s1') + t(336, 129, 'strand', 12.5, 'end', 700, '--s1') + t(76, 204, 'pre-mRNA', 12.5, w=700, c='--s2') + t(76, 220, "grows 5' to 3'", 12), 'Transcription: RNA polymerase builds mRNA on the transcribed strand')
def rib():
    g = box(70, 40, 196, 118, '--accent-fill', r=46) + box(56, 176, 224, 30, '--accent-fill', r=15)
    g += t(4, 24, 'growing', 12) + t(4, 38, 'polypeptide', 12)
    for i, (x, y, n) in enumerate([(86, 20, 'Met'), (118, 42, 'Ala'), (142, 72, 'Leu'), (202, 72, 'Gly')]):
        g += f'<circle cx="{x}" cy="{y}" r="16" fill="var(--cell)" stroke="var(--s3)" stroke-width="2.5"/>' + t(x, y + 4, n, 12, 'middle', 700)
    g += ln(159, 72, 185, 72, '--s3', 2, '3 3') + t(172, 62, 'bond', 12, 'middle')
    for x, a in [(142, 'AAU'), (202, 'CCG')]: g += box(x - 25, 92, 50, 62, '--cell', '--s1') + t(x, 116, 'tRNA', 12, 'middle', c='--label-2') + seq(x - 14, 146, a, 14)
    g += path('M16 171H324', '--s2', 3) + t(4, 190, "5'") + t(326, 190, "3'")
    for i, c in enumerate(['AUG', 'GCC', 'UUA', 'GGC', 'UAA']): g += seq(8 + i * 60, 166, c, 14) if i in (0, 4) else ''
    g += seq(128, 167, 'UUA', 14, 13) + seq(188, 167, 'GGC', 14, 13) + seq(74, 167, 'GCC', 14, 13)
    return svg(250, g + t(318, 190, 'mRNA', 12, 'end') + t(4, 226, 'small subunit below, large above', 12, c='--label-2') + t(4, 243, 'the ribosome moves one codon to the right →', 12, c='--label-2') + t(300, 150, 'stop', 12, 'middle', 700), 'Translation: tRNAs bring amino acids to the ribosome')
F['ribosome'] = rib()

def elisa():
    g = ''
    for i, (a, b) in enumerate([('1  Antigen fixed', 'to the well'), ('2  Patient serum', 'antibodies bind, wash'), ('3  Enzyme-linked', '2nd antibody, wash'), ('4  Substrate', 'colour: positive')]):
        x, y = (i % 2) * 174, (i // 2) * 176
        if i == 3: g += f'<path d="M{x + 14} {y + 34}V{y + 100}Q{x + 14} {y + 118} {x + 32} {y + 118}H{x + 134}Q{x + 152} {y + 118} {x + 152} {y + 100}V{y + 34}z" fill="#f2c230" opacity=".55"/>'
        g += path(f'M{x + 14} {y + 10}V{y + 100}Q{x + 14} {y + 118} {x + 32} {y + 118}H{x + 134}Q{x + 152} {y + 118} {x + 152} {y + 100}V{y + 10}', '--label-2', 2.5)
        for k in range(3):
            cx = x + 46 + k * 37
            g += f'<path d="M{cx - 8} {y + 117}l8 -13 8 13z" fill="var(--s3)"/>'
            if i > 0 and k != 1: g += path(f'M{cx - 7} {y + 100}L{cx} {y + 88}L{cx + 7} {y + 100}M{cx} {y + 88}V{y + 74}', '--s1', 3)
            if i > 1 and k != 1: g += path(f'M{cx - 7} {y + 70}L{cx} {y + 60}L{cx + 7} {y + 70}M{cx} {y + 60}V{y + 46}', '--s2', 3) + dot(cx, y + 41, '--s2', 6)
        g += t(x + 14, y + 138, a, 12.5, w=700) + t(x + 14, y + 154, b, 12, c='--label-2')
    return svg(350, g + '', 'Four steps of an indirect ELISA: antigen, patient antibody, enzyme-linked antibody, substrate')
F['elisa'] = elisa()

# the genetic code
B3, AA = 'UCAG', 'FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG'
N3 = dict(zip('FLSY*CWPHQRIMTNKVADEG', 'Phe Leu Ser Tyr Stop Cys Trp Pro His Gln Arg Ile Met Thr Asn Lys Val Ala Asp Glu Gly'.split()))
def codons():
    g = ''.join(t(20 + 80 * j + 40, 14, b, 14, 'middle', 700, '--t' + b) for j, b in enumerate(B3))
    for i, a in enumerate(B3):
        g += t(2, 60 + i * 76, a, 14, w=700, c='--t' + a)
        for j, b in enumerate(B3):
            x, y = 20 + j * 80, 20 + i * 76
            g += box(x + 1, y + 1, 78, 74, '--fill', r=6)
            for k, c in enumerate(B3):
                n = N3[AA[i * 16 + j * 4 + k]]; hot = n in ('Stop', 'Met')
                g += t(x + 7, y + 18 + k * 17, a + b + c, 12.5, w=600, c='--label-2') + t(x + 73, y + 18 + k * 17, n, 12.5, 'end', 700, '--bad' if n == 'Stop' else '--ok' if hot else '--label')
    return svg(326, g, 'Table of the genetic code: mRNA codons and their amino acids')
F['codons'] = codons()

# practice paper
F['m-ab'] = chart('Antibody level after a first exposure (A) and a second exposure (B)', (0, 40, 10), (0, 160, 40), 'days after exposure', 'antibody (arbitrary units)', [
    ('A: first (vaccine)', '--s1', '7 5', [(0, 0), (5, .3), (10, 1.5), (14, 5), (21, 11), (28, 15), (35, 13.5), (40, 12)], (40, 20), 'end'),
    ('B: second (virus)', '--s2', '', [(0, 2), (2, 5), (4, 32), (6, 92), (8, 136), (10, 150), (14, 146), (21, 132), (28, 121), (35, 113), (40, 106)], (39, 140), 'end')])
xs = [0, 2.5, 5, 7.5, 10, 12.5, 15, 17.5, 20]
F['m-dcpip'] = chart('Absorbance of DCPIP over 20 minutes in light', (0, 20, 5), (0, 1, .25), 'time in light (min)', 'absorbance of DCPIP', [
    ('S + atrazine', '--s2', '', list(zip(xs, [1, .99, .99, .98, .98, .97, .97, .97, .96])), (20, .88), 'end'),
    ('', '--s1', '7 5', list(zip(xs, [1, .81, .66, .54, .45, .38, .33, .29, .27])), None, ''),
    ('R, with (dashed) or without', '--s1', '', list(zip(xs, [1, .80, .64, .52, .43, .36, .31, .27, .25])), (20, .57), 'end'),
    ('S, no atrazine', '--s3', '', list(zip(xs, [1, .74, .55, .41, .31, .24, .19, .16, .14])), (8, .12), 'end')], h=250)
F['m-resist'] = chart('Percentage of resistant plants over 16 years', (0, 16, 2), (0, 100, 25), 'years since atrazine was first used', 'resistant plants (%)', [('', '--s2', '', [(0, .01), (2, .05), (4, .6), (6, 7), (8, 42), (10, 90), (12, 74), (14, 52), (16, 35)], None, '')],
    pre=lambda X, Y: box(X(0), 26, round(X(10) - X(0), 1), 169, '--fill', r=0, o=.6) + t(X(5), 42, 'sprayed every year', 12, 'middle', 600))
def mgel():
    y = lambda bp: 300 - 105 * math.log(bp / 100) / math.log(2) * .92
    g = box(56, 26, 280, 296, '--fill', r=8)
    for i, (n, bands) in enumerate([('Ladder', [100, 200, 300, 400, 500, 600]), ('1', [500]), ('2', [320, 180]), ('3', [500]), ('4', [320, 180])]):
        x = 64 + i * 54
        g += t(x + 21, 18, n, 12.5, 'middle', 700) + box(x, 32, 42, 6, '--cell', '--label-2', 1, 1) + ''.join(box(x, round(y(b), 1), 42, 6, '--label-2' if not i else '--accent', r=2) for b in bands)
    return svg(330, g + ''.join(t(50, y(b) + 7, b, 12, 'end') for b in (100, 200, 300, 400, 500, 600)) + t(4, 40, '− bp', 12) + t(4, 320, '+', 14), 'Gel: ladder and plants 1 to 4. Plants 1 and 3 have one band at 500 bp, plants 2 and 4 have bands at 320 and 180 bp')
F['m-gel'] = mgel()
def thyl():
    g = t(4, 16, 'STROMA'.capitalize(), 13, w=700) + t(4, 238, 'Thylakoid lumen', 13, w=700) + box(0, 106, 340, 42, '--sep', r=0)
    g += box(8, 88, 66, 76, '--cell', '--s3', 12) + t(41, 122, 'PSII', 13, 'middle', 700) + t(41, 138, '(D1)', 12, 'middle')
    g += box(134, 88, 58, 76, '--cell', '--s3', 12) + t(163, 122, 'Cyt', 12.5, 'middle', 700) + t(163, 138, 'b₆f', 12.5, 'middle', 700)
    g += box(214, 88, 48, 76, '--cell', '--s3', 12) + t(238, 131, 'PSI', 13, 'middle', 700)
    g += box(284, 88, 54, 76, '--cell', '--s1', 12) + t(311, 122, 'ATP', 12, 'middle', 700) + t(311, 138, 'synth.', 12, 'middle', 700)
    g += f'<circle cx="104" cy="127" r="14" fill="var(--cell)" stroke="var(--label-2)" stroke-width="2"/>' + t(104, 131, 'PQ', 12, 'middle', 700)
    g += ln(74, 127, 88, 127, '--s2', 3, arrow=True) + ln(118, 127, 132, 127, '--s2', 3, arrow=True) + ln(192, 127, 212, 127, '--s2', 3, arrow=True)
    g += f'<circle cx="80" cy="100" r="9" fill="var(--bad)"/>' + ln(80, 90, 92, 46, '--bad', 1.5) + t(60, 40, 'atrazine blocks here', 12.5, w=700, c='--bad')
    g += t(41, 66, 'light ↓', 12, 'middle') + t(205, 80, 'light ↓', 12, 'middle')
    g += t(158, 80, 'H⁺ ↓', 12.5, 'middle', 700, '--s1') + t(163, 182, '↓ many H⁺', 12.5, 'middle', 700, '--s1') + t(311, 182, 'H⁺ ↑', 12.5, 'middle', 700, '--s1')
    g += t(4, 186, 'H₂O → O₂ + H⁺', 12) + t(336, 60, 'ADP + Pᵢ → ATP', 12, 'end') + ln(240, 86, 240, 32, '--s2', 2, arrow=True) + t(336, 24, 'NADP⁺ → NADPH', 12, 'end')
    return svg(246, g + t(336, 214, 'orange arrows: path of the electrons', 12, 'end', c='--label-2'), 'Thylakoid membrane: atrazine blocks electron flow from photosystem II to plastoquinone')
F['m-thylakoid'] = thyl()
