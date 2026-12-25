// accent #ff9cbd
// use bio.js
// use bio2.js
const LAD = [[1000, 1], [700, .7], [500, 1], [300, .8], [200, .8], [100, .8]].map(([a, b]) => [a, b, 'g']);
title('Molecular techniques', 'Gel electrophoresis');
{ const s = stage(330, { bare: true }), g = gel(s, [['', LAD], ['', [[800, 1], [350, .7]]], ['', [[500, .9]]], ['', [[800, .6], [150, 1]]]], { names: 0 }); say('Gel electrophoresis. | You will learn how DNA fragments are separated by size, and how to read and analyse a gel.', g, g.run(3.5)); }

scene('What it does');
{ const s = stage(330), g = gel(s, [['L', LAD], ['1', [[800, 1], [350, .7]]], ['2', [[500, .9]]], ['3', [[800, .6], [150, 1]]]]);
  say('Gel electrophoresis separates DNA fragments by size, with an electric field in a gel.', [g, text('**Gel electrophoresis**: separates DNA fragments by size, with an electric field in a gel.')]);
  say('A well is a small hole in the gel, where a sample is loaded.', text('**Well**: a small hole where a sample is loaded.'));
  say('The current is switched on, and the fragments move away from the wells.', [g.poles(), g.run(3)]);
  say('Lane L is the ladder: a mixture of fragments of known size. | It is used for comparison. The unit is bp, base pairs.', [g.show(0), text('**Ladder**: fragments of known size, for comparison.')], g.sizes([1000, 500, 300, 100], 'e')); }

scene('Why DNA moves and separates');
{ const s = stage(330), mesh = s.draw((i, p, o, b) => { let g = `<rect x="70" y="16" width="360" height="298" rx="10" fill="${b.fill('#25406f', 'v')}"/>`; for (let k = 0; k < 9; k++) g += `<path d="${smooth(Array.from({ length: 7 }, (_, j) => [74 + j * 59, 62 + k * 28 + 11 * Math.sin(k * 2.1 + j * 1.7)]))}" stroke="#7f9fd6" stroke-width="3" fill="none" opacity=".55"/>`; for (let k = 0; k < 9; k++) g += `<path d="${smooth(Array.from({ length: 6 }, (_, j) => [92 + k * 40 + 10 * Math.sin(k * 1.3 + j * 2.2), 52 + j * 50]))}" stroke="#7f9fd6" stroke-width="3" fill="none" opacity=".55"/>`; return g; });
  const frag = (x, len, c) => s.draw((i, p, o, b) => { const n = Math.round(len / 7), P = Array.from({ length: n }, (_, k) => { const a = k * .55 + i.y / 24; return [i.x + len * .24 * Math.cos(k * 6.28 / n * 1.6) + 7 * Math.sin(a), i.y + len * .17 * Math.sin(k * 6.28 / n * 1.6) + 5 * Math.cos(a)]; }); return sv.path(smooth(P), mix(col(c), '#100d1c', .4), 12) + sv.path(smooth(P), c, 7) + [0, .5, .95].map(t => { const q = P[Math.floor(t * (n - 1))]; return b.ball(q[0], q[1], 9, '#ff7f76') + b.txt(q[0], q[1] - 1, '−', '#14101f', 17); }).join(''); }, { x, y: 38 });
  const big = frag(170, 170, '#c9b5ff'), small = frag(330, 60, '#5fdc92');
  say('DNA is negatively charged, because of its phosphate groups.', [mesh, big, small, li('DNA is **negatively charged**, because of its phosphate groups.', 1)]);
  say('In an electric field it moves to the positive electrode.', [s.label(40, 30, '−', { c: 'x', cls: 'big' }), s.label(40, 300, '+', { c: 'b', cls: 'big' }), big.to({ y: 70 }, 2.5, lin), small.to({ y: 110 }, 2.5, lin), li('It moves to the **positive** electrode.', 2)]);
  say('The gel is a network with very small pores. | Small fragments pass through the pores more easily, so they move further in the same time.', li('The gel is a network with very small pores.', 3), [big.to({ y: 135 }, 4, lin), small.to({ y: 280 }, 4, lin), li('**Small** fragments pass through more easily, so they move **further** in the same time.', 4)]); }

scene('The method');
const tk = stage(235), tank = tk.draw((i, p, o, b) => { let g = `<rect x="40" y="70" width="420" height="140" rx="12" fill="#79c0ff" fill-opacity="${.22 * i.buf}" stroke="#cfe6ff" stroke-width="3"/>` + (i.buf > 0 ? sv.path('M42 84H458', '#79c0ff', 3, `opacity="${i.buf}"`) : '') + `<path d="M100 192V128H132V152H156V128H400V192Z" fill="${b.fill('#3a64ad', 'v')}" stroke="#a9c6ff" stroke-width="2"/>`;
  g += `<rect x="133" y="${152 - 20 * i.load}" width="22" height="${20 * i.load}" fill="#ffb454"/>`; if (i.pip > 0) g += `<g opacity="${i.pip}" transform="translate(144 ${146 - 26 * (1 - i.pip)})"><path d="M-4 -30L-1.5 0H1.5L4 -30V-70H-4Z" fill="#ffe1a3"/><rect x="-11" y="-130" width="22" height="62" rx="5" fill="#cfc9e6"/></g>`;
  g += [[62, '#ff7f76', '−'], [438, '#79c0ff', '+']].map(([x, c, t]) => sv.path(`M${x} 30V190`, c, 5) + b.ball(x, 28, 17, c) + b.txt(x, 27, t, '#14101f', 25)).join(''); for (let k = 0; k < 3; k++) { const X = 145 + i.run * [70, 140, 215][k]; if (i.run > 0) g += `<rect x="${X - 5}" y="134" width="10" height="52" rx="3" fill="#c9f7ff" opacity="${.25 + .75 * i.st}"/>`; } return g; }, { buf: 0, load: 0, pip: 0, run: 0, st: 0 });
say('One: put the gel in buffer. The buffer conducts the current.', [tank, tank.to({ buf: 1 }, 1.4), li('Put the gel in buffer.', 1)]);
say('Two: mix the DNA with a dense, coloured loading dye, and load the wells. | The dye makes the sample stay in the well.', li('Mix the DNA with a dense, coloured **loading dye** and load the wells.', 2), tank.to({ pip: 1 }, .6));
say('Three: load the ladder in another well.', [tank.to({ load: 1 }, .8), li('Load the **ladder** in another well.', 3)]);
say('Four: switch on the current, with the wells at the negative end.', [tank.to({ pip: 0 }, .4), tank.to({ run: 1, load: 0 }, 3, lin), li('Switch on the current, with the wells at the **negative** end.', 4)]);
say('Five: stain the DNA. Then the bands are visible.', [tank.to({ st: 1 }, 1), li('**Stain** the DNA to make the bands visible.', 5)]);

scene('Reading bands');
{ const s = stage(330), g = gel(s, [['L', LAD], ['1', [[700, 1], [250, .9]]], ['2', [[700, .25]]], ['3', [[700, 1]]]]); g.q = 1; const f = g.frame(1, 250), f2 = g.frame(2, 700), f3 = g.frame(3, 700);
  say('The position of a band shows its size. | Further from the well means smaller.', g, [f, li('**Position** = size. Further from the well means smaller.')]);
  say('The thickness of a band shows the amount. | A stronger band means more DNA.', [f.off(), f2, f3], li('**Thickness** = amount. A stronger band means more DNA.'));
  say('Two bands at the same position have the same length. | They do not always have the same sequence.', li('**Same position** = same length, not always the same sequence.'), null); }

scene('Finding a size');
{ const g = graph({ x: [12, 56], y: [1.86, 3.12], h: 380, xt: [20, 30, 40, 50], yt: [[2, '100'], [2.301, '200'], [2.477, '300'], [2.699, '500'], [3, '1000']], names: ['', ''] }), f = x => 3 - (x - 20) / 30;
  say('A band lies thirty-five millimetres from the well. How long is this fragment?', [g.label(14, 2.08, 'distance (mm)', { c: 'm', at: 'e', cls: 'sm', gap: 0 }), g.label(17, 3.1, 'size (bp)', { c: 'm', at: 'e', cls: 'sm', gap: 0 })]);
  say('Plot the ladder: the size against the distance. The size axis is a log scale. | Then the points lie on a straight line.', g.pts([1000, 500, 300, 200, 100].map(v => [20 + 30 * (3 - Math.log10(v)), Math.log10(v)]), 'g'), [g.fn(f, 'g', { a: 18, b: 52 }), li('Plot the ladder on a log scale and draw the straight line.', 1)]);
  say('Go up from thirty-five to the line, | then across to the size axis.', g.seg(35, 1.87, 35, f(35), { c: 'k', arrow: 1 }), [g.seg(35, f(35), 16, f(35), { c: 'k', arrow: 1 }), li('Go up from 35&nbsp;mm to the line, then across.', 2)]);
  say('Read the size: about three hundred twenty base pairs.', li('Read the size: **about 320 bp**.', 3)); }

scene('Common mistake');
say('Heavy fragments do not sink in the gel.', wrong('\\text{Heavy pieces sink.}'));
say('Write: smaller fragments move further, because they pass through the pores of the gel more easily.', text('Write: “smaller fragments move **further** because they pass through the **pores** of the gel more easily.”'));

scene('Exam question');
{ question('Based on Bac 2025, section 2, question b', 'Cells are grown with 0, 30 and 50 units of a chemical. The gel shows the mRNA of gene X. Analyse. (3)').el.style.opacity = 1; const s = stage(215), g = gel(s, [['0', [[400, 1, 'f']]], ['30', [[400, .22, 'f']]], ['50', [[400, 0]]]], { x: 90, w: 320, h: 160, y: 40, max: 700, min: 200 });
  say('Exam question. Cells are grown with zero, thirty and fifty units of a chemical. The gel shows the mRNA of gene X. Analyse.', [g, g.run(2)]);
  say('Describe. The band gets weaker as the dose rises, | and at fifty units there is no band.', li('**Describe**: the band gets weaker as the dose rises. No band at 50.', 1), null);
  say('Interpret. A weaker band means less mRNA of gene X.', li('**Interpret**: a weaker band means less mRNA of gene X.', 2));
  say('Conclude. The chemical reduces the transcription of gene X, | so less of its protein is made.', li('**Conclude**: the chemical reduces the **transcription** of gene X, so less protein is made.', 3), null); }

remember(['Remember. DNA is negative, so it moves to the positive electrode.', 'DNA is **negative**: it moves to the **positive** electrode.'], ['Smaller fragments move further.', '**Smaller** fragments move **further**.'], ['Position shows size, and thickness shows amount.', 'Position = **size**. Thickness = **amount**.']);
