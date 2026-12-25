// accent #ff9cbd
// use bio.js
// use bio2.js
const RS = '#ff7f76', NS = '#5fdc92';
const dish = (s, y = 118) => { const r = rnd(17), P = Array.from({ length: 34 }, (_, k) => { const a = k * 2.4, R = 16.5 * Math.sqrt(k + .5); return [250 + R * Math.cos(a) * 1.75, y + R * Math.sin(a), r() * 180]; }), res = [6, 19, 28], D = P.map((p, k) => Math.min(...res.map(n => Math.hypot((P[n][0] - p[0]) / 1.75, P[n][1] - p[1]))) / 40); return s.draw((i, p, o, b) => `<ellipse cx="250" cy="${y}" rx="205" ry="108" fill="#262040" stroke="#5a5286" stroke-width="3"/>` + (i.ab ? `<ellipse cx="250" cy="${y}" rx="203" ry="106" fill="#79c0ff" opacity="${.22 * i.ab}"/>` : '') + P.map(([x, Y, a], k) => { const R = res.includes(k); const rod2 = (c, z) => `<g transform="translate(${x} ${Y}) rotate(${a}) scale(${z})"><rect x="-15" y="-7" width="30" height="14" rx="7" fill="${b.fill(c, 'v')}"/></g>`; if (R) return rod2(mix(NS, RS, i.mut), 1); let g = i.kill < 1 ? `<g opacity="${1 - i.kill}">${rod2(NS, 1 - .3 * i.kill)}</g>` : ''; const u = Math.max(0, Math.min(1, i.grow * 2.2 - D[k])); return g + (u ? rod2(RS, u) : ''); }).join(''), { mut: 0, ab: 0, kill: 0, grow: 0 }); };
title('Evolution', 'Selection you can observe');
{ const s = stage(240, { bare: true }), d = dish(s); say('Selection you can observe. | You will learn how antibiotic resistance spreads, why the full dose matters, and what happened to moths and finches.', d, [d.to({ mut: 1 }, .6), after(1, d.to({ ab: 1, kill: 1 }, 1.4)), after(2.8, d.to({ grow: 1 }, 2))]); }

scene('Antibiotic resistance');
{ const s = stage(236), d = dish(s, 118);
  say('An antibiotic is a substance that kills bacteria, or stops their growth. | Resistance is the ability of bacteria to survive an antibiotic.', [d, text('**Antibiotic**: a substance that kills bacteria or stops their growth.')], text('**Resistance**: the ability of bacteria to survive an antibiotic.'));
  say('One: a random mutation makes a few bacteria resistant, before the antibiotic is used.', [d.to({ mut: 1 }, .8), li('A random mutation makes a few bacteria resistant, **before** the antibiotic is used.', 1)]);
  say('Two: the antibiotic kills the others. It is the selection pressure.', [d.to({ ab: 1, kill: 1 }, 1.6), li('The antibiotic kills the others. It is the **selection pressure**.', 2)]);
  say('Three: resistant bacteria survive and divide, with less competition.', [d.to({ grow: 1 }, 2.4), li('Resistant bacteria survive and **divide**, with less competition.', 3)]);
  say('Four: they pass on the allele. After some time, most bacteria are resistant.', li('They pass on the allele. After some time **most** bacteria are resistant.', 4)); }
scene('Plasmids');
{ const s = stage(190), cell = (b, x, c) => `<rect x="${x - 85}" y="40" width="170" height="104" rx="50" fill="${b.fill(c, 'v')}" opacity=".55" stroke="${c}" stroke-width="3"/>` + sv.path(`M${x - 50} 92q14 -34 30 -4t30 -4t28 8q-10 26 -34 14t-30 8t-24 -22`, '#fff', 3, 'opacity=".75"'), ring = (x, y, z) => `<circle cx="${x}" cy="${y}" r="${13 * z}" fill="none" stroke="#ff4d4d" stroke-width="${6 * z}"/>`, d = s.draw((i, p, o, b) => cell(b, 120, RS) + cell(b, 380, mix(NS, RS, Math.max(0, i.q * 5 - 4))) + `<rect x="200" y="80" width="100" height="24" rx="10" fill="#8f86b8" opacity="${.7 * Math.min(1, i.q * 5)}"/>` + ring(158, 92, 1) + (i.q ? ring(lerp(158, 340, i.q), 92, 1) : ''), { q: 0 });
  say('A plasmid is a small ring of DNA in bacteria. | Bacteria can pass resistance genes to each other on plasmids.', [d, text('**Plasmid**: a small ring of DNA in bacteria.')], [d.to({ q: 1 }, 2.6), text('Bacteria can pass resistance genes to each other on plasmids.')]); }

const nr = x => x < 1 ? 100 : x < 3 ? 100 - 25 * (x - 1) : x < 5 ? 50 - 25 * (x - 3) : 0, pr = x => x < 1 ? 80 : x < 3 ? 80 - 15 * (x - 1) : x < 9 ? 50 - 50 / 6 * (x - 3) : 0;
const dose = (h = 340) => { const g = graph({ x: [-1.1, 10.7], y: [-13, 115], h, xt: [2, 4, 6, 8, 10], yt: [50, 100], names: ['', ''] }); return { g, base: [g.label(10.5, 16, 'dose (units)', { c: 'm', at: 'w', cls: 'sm', gap: 0 }), g.label(.25, 112, 'growth rate (% of maximum)', { c: 'm', at: 'e', cls: 'sm', gap: 0 })], a: [g.fn(nr, 'h', { a: 0, b: 10 }), g.label(1.8, 90, 'non-resistant', { c: 'h', at: 'e', cls: 'sm' })], b: [g.fn(pr, 'x', { a: 0, b: 10 }), g.label(5, 43, 'partly resistant', { c: 'x', at: 'e', cls: 'sm' })] }; };
scene('Dose and duration');
{ const { g, base, a, b } = dose();
  say('This graph shows the growth rate of bacteria at different doses. The data are simulated.', base);
  say('Non-resistant bacteria stop growing at five units. | Partly resistant bacteria stop growing at nine units.', [...a, g.dot(5, 0, '', { c: 'h' })], [...b, g.dot(9, 0, '', { c: 'x' })]);
  say('If the dose is too low, or the course is too short, partly resistant bacteria stay alive.', text('A dose that is too low, or a course that is too short, leaves **partly** resistant bacteria alive.'));
  say('They multiply, and new mutations can make them fully resistant.', text('They multiply, and new mutations can make them **fully** resistant.')); }

scene('The peppered moth');
{ const s = stage(230), r = rnd(6), P = Array.from({ length: 10 }, (_, k) => [55 + (k % 5) * 98, 62 + (k / 5 | 0) * 106]), L = Array.from({ length: 34 }, () => [r() * 520 - 10, r() * 230, 6 + r() * 14]), d = s.draw((i, p, o, b) => `<rect x="-20" y="0" width="540" height="230" fill="${mix('#b9b3a4', '#2b2730', i.dark)}"/>` + L.map(([x, y, z]) => `<ellipse cx="${x}" cy="${y}" rx="${z}" ry="${z * 1.6}" fill="${mix('#dcd8ca', '#37323e', i.dark)}" opacity=".7"/>`).join('') + P.map(([x, y], k) => moth(b, x, y, 1.05, k < i.n - .01 ? '#625a6e' : '#e6e1d2')).join(''), { dark: 0, n: 1 });
  say('One: before the factories, tree bark was pale. Birds ate more of the dark moths.', [d, li('Tree bark was pale. Birds ate more of the **dark** moths.', 1)]);
  say('Two: soot made the bark dark. | Now birds ate more of the pale moths.', d.to({ dark: 1 }, 1.6), li('Soot made the bark dark. Now birds ate more of the **pale** moths.', 2));
  say('Three: by eighteen ninety-five, about ninety-eight percent of the moths near Manchester were dark.', [d.to({ n: 9.9 }, 2.6), li('By 1895 about **98&nbsp;%** of the moths near Manchester were dark.', 3)]);
  say('Four: when the air became cleaner, pale moths became common again.', [d.to({ dark: 0 }, 1.4), after(1.2, d.to({ n: 1 }, 2)), li('When the air became cleaner, pale moths became common again.', 4)]); }
scene('Darwin’s finches');
{ const s = stage(230), H = (b, x, y, c, w, l) => `<circle cx="${x}" cy="${y}" r="27" fill="${b.fill(c)}"/><path d="M${x + 20} ${y - w}L${x + 25 + l} ${y + 3}L${x + 20} ${y + w}Z" fill="#ffb454" stroke="#14101f" stroke-width="1"/><circle cx="${x + 9}" cy="${y - 7}" r="4.5" fill="#14101f"/>`, V = [[92, 20, 22, '#c98a5a'], [242, 12, 22, '#8fb07a'], [392, 8, 42, '#b9a7ff']], d = s.draw((i, p, o, b) => (i.q < 1 ? '' : '') + V.map(([x, w, l, c]) => i.q ? `<g opacity="${i.q}">` + sv.path(`M242 70L${x + 4} ${128}`, '#8f86b8', 3) + H(b, x, 158, c, w, l) + '</g>' : '').join('') + H(b, 242, 38, '#a08c78', 13, 24), { q: 0 });
  say('One finch species reached the Galapagos islands.', [d, li('One finch species reached the Galápagos islands.', 1)]);
  say('Each island had different food, so different beaks were selected.', [d.to({ q: 1 }, 1.4), s.label(100, 210, 'large seeds', { cls: 'sm' }), s.label(250, 210, 'small seeds', { cls: 'sm' }), s.label(410, 210, 'insects', { cls: 'sm' }), li('Each island had different food: different beaks were selected.', 2)]);
  say('Over time, many species formed from one. | This is called adaptive radiation: many species with different adaptations develop from one ancestor.', li('Many species formed from one.', 3), text('**Adaptive radiation**: many species with different adaptations develop from one ancestor.')); }

scene('Common mistake');
say('Do not write that the bacteria became immune.', wrong('\\text{The bacteria became immune.}'));
say('Bacteria become resistant. Immunity belongs to organisms with an immune system.', text('Bacteria become **resistant**. Immunity belongs to organisms with an immune system.'));
say('And the antibiotic does not cause the mutation.', text('The antibiotic does **not cause** the mutation.'));

exam('Based on Bac 2025, section 1, question f', 'A farm uses the same antibiotic for years and it stops working. Explain the role of the antibiotic. (4)', 'Exam question. A farm uses the same antibiotic for years, and it stops working. Explain the role of the antibiotic.');
say('One: some bacteria already had a resistance allele, from a random mutation.', li('Some bacteria **already** had a resistance allele from a random mutation.', 1));
say('Two: the antibiotic was a selection pressure. It killed the non-resistant bacteria.', li('The antibiotic was a **selection pressure**: it killed the non-resistant bacteria.', 2));
say('Three: the resistant bacteria survived, divided, and passed on the allele.', li('The resistant bacteria survived, divided and passed on the allele.', 3));
say('Four: the frequency of the allele rose, until most bacteria were resistant.', li('The **frequency** of the allele rose until most bacteria were resistant.', 4));

scene('Exam question: the graph');
{ const { g, base, a, b } = dose(290);
  say('This is based on Bac twenty twenty-five, section one, questions g and h. Describe the dose graph, and explain why the full dose must be taken.', [...base, ...a, ...b, text('Based on Bac 2025, section 1, questions g and h')]);
  say('Without antibiotic, non-resistant bacteria grow faster: one hundred against eighty percent.', [g.dot(0, 100, '', { c: 'h' }), g.dot(0, 80, '', { c: 'x' }), li('Dose 0: non-resistant bacteria grow faster (100 against 80&nbsp;%).', 1)]);
  say('Both rates fall as the dose rises. The non-resistant line falls faster, and the lines cross at three units.', [g.dot(3, 50, '', { c: 'k' }), li('Both rates fall. The lines cross at **3 units**.', 2)]);
  say('Growth stops at five units for non-resistant bacteria, and at nine units for partly resistant bacteria.', [g.dot(5, 0, '', { c: 'h' }), g.dot(9, 0, '', { c: 'x' }), li('Growth stops at 5 units and at 9 units.', 3)]);
  say('Now explain. Between three and nine units, partly resistant bacteria grow faster than the others, so a low dose selects them.', li('Between 3 and 9 units partly resistant bacteria grow faster: a low dose **selects** them.', 4));
  say('At more than nine units neither type grows, so no resistant bacteria are left to multiply.', li('Above 9 units neither type grows: no resistant bacteria are left to multiply.', 5)); }

remember(['Remember. The mutation comes first. The antibiotic only selects.', 'The mutation comes first. The antibiotic only **selects**.'], ['Take the full dose, so that partly resistant bacteria die too.', 'Full dose: partly resistant bacteria die too.'], ['Bacteria are resistant, not immune.', 'Bacteria are **resistant**, not immune.']);
