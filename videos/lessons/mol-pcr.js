// accent #ff9cbd
// use bio.js
// use bio2.js
const Q = 'ATGCCGTAACGT', K = 'TACGGCATTGCA';
const copies = (s, y = 36, gap = 84, G = 3) => s.draw((i, p, o, b) => { let g = ''; for (let k = 0; k <= G; k++) { const u = Math.max(0, Math.min(1, i.g - k + 1)); if (u <= 0) break; const n = 2 ** k, w = Math.min(104, 440 / n - 12); for (let j = 0; j < n; j++) { const x = 250 + (j - (n - 1) / 2) * 470 / n, Y = y + k * gap, x0 = 250 + (Math.floor(j / 2) - (n / 2 - 1) / 2) * 940 / n; if (k) g += `<path d="M${x0} ${Y - gap + 24}L${x} ${Y - 14}" stroke="#8f86b8" stroke-width="2" opacity="${u * .7}"/>`; g += `<g opacity="${u}">` + sv.path(`M${x - w / 2} ${Y - 6}H${x + w / 2}`, j === 0 ? '#b9a7ff' : '#5fdc92', 8) + sv.path(`M${x - w / 2} ${Y + 6}H${x + w / 2}`, j === n - 1 ? '#b9a7ff' : '#5fdc92', 8) + '</g>'; } } return g; }, { g: 1 });
title('Molecular techniques', 'PCR: copying DNA');
{ const s = stage(330, { bare: true }), c = copies(s, 40, 80); say('PCR. | You will learn how one DNA sequence is copied millions of times, and how to calculate the number of copies.', c, c.to({ g: 4 }, 4)); }

scene('What PCR does');
{ const s = stage(318), c = copies(s, 30, 78);
  say('PCR is short for polymerase chain reaction. | It makes millions of copies of one chosen DNA sequence, from a very small sample.', c, text('**PCR** (polymerase chain reaction): makes millions of copies of one chosen DNA sequence from a very small sample.'));
  say('It works in cycles. | In every cycle, each molecule is copied once, so the number of molecules doubles.', null, [c.to({ g: 4 }, 3.4), text('Each cycle: the number of molecules **doubles**.')]);
  say('Every new molecule has one old strand and one new strand.', s.label(250, 301, 'purple: first strands, green: new strands', { c: 'm', cls: 'sm' })); }

scene('What goes in');
{ const s = stage(190), D = s.draw((i, p, o, b) => [...'ATGCC'].map((c, k) => b.tile(34 + k * 23, 48, c, false, 21, 26) + b.tile(34 + k * 23, 104, RNA(c).replace(/U/g, 'T'), true, 21, 26)).join('') + sv.path('M20 45H140', '#b9a7ff', 7) + sv.path('M20 107H140', '#8f86b8', 7)), P = s.draw((i, p, o, b) => [0, 1].map(j => [...['ATG', 'ACG'][j]].map((c, k) => b.tile(190 + k * 23, 45 + j * 62, c, false, 21, 26)).join('') + sv.path(`M178 ${42 + j * 62}H248`, 'g', 7)).join('')), N = s.draw((i, p, o, b) => [...'ATGC'].map((c, k) => b.tile(292 + (k % 2) * 40, 40 + (k >> 1) * 56, c, false, 26, 30)).join('')), T = s.pol(430, 76, { rx: 50, ry: 42, op: .95, label: 'Taq', lc: '#14101f' });
  say('Five things go into the tube. | One: the template DNA, which contains the target sequence.', null, [D, s.label(80, 160, 'template', { c: '#b9a7ff', cls: 'sm' }), li('**Template DNA** with the target sequence', 1)]);
  say('Two: two primers. A primer is a short single DNA strand. | Each primer pairs with one end of the target.', [P, s.label(213, 160, 'primers', { c: 'g', cls: 'sm' })], li('**Two primers**: short single DNA strands. Each pairs with one end of the target.', 2));
  say('Three: free nucleotides, the building units of the new strands.', [N, s.label(312, 160, 'nucleotides', { cls: 'sm' }), li('**Free nucleotides**: building units', 3)]);
  say('Four: Taq polymerase, the enzyme that builds the DNA. | It comes from a bacterium of hot springs, and it is not denatured at ninety-five degrees.', [T, s.label(430, 160, 'enzyme', { c: 'g', cls: 'sm' })], li('**Taq polymerase**: builds DNA, not denatured at 95&nbsp;°C', 4));
  say('Five: a buffer with magnesium ions. It keeps the pH right and lets the enzyme work.', li('**Buffer** with Mg²⁺', 5)); }

scene('One cycle');
{ const s = stage(392), a = s.strand(74, 150, Q, { c: '#b9a7ff', ends: ["5'", "3'"] }), b1 = s.strand(74, 228, K, { up: true, c: '#b9a7ff', ends: ["3'", "5'"] }), H = s.draw((i, p, o, b) => [...Q].map((c, k) => b.hb(74 + k * 32, 189, 190, c, 0, i.k)).join(''), { k: 1 }), T = s.label(250, 24, '', {}), deg = (t, c) => s.label(250, 24, t, { c, cls: 'big' });
  const n1 = s.strand(74, 248, Q, { n: 4, c: '#ffb454' }), n2 = s.strand(74, 158, K, { up: true, from: 8, c: '#ffb454' }), t1 = s.pol(200, 282, { rx: 46, ry: 44, op: .45 }), t2 = s.pol(330, 124, { rx: 46, ry: 44, op: .45, seed: 5 }), d95 = deg('95&nbsp;°C', 'x'), d55 = deg('55&nbsp;°C', 'b'), d72 = deg('72&nbsp;°C', 'g');
  say('One cycle has three steps. | Step one: denaturation, at ninety-five degrees.', [a, b1, H], [d95, li('**Denaturation**, 95&nbsp;°C: the hydrogen bonds between the bases break. The strands separate.', 1)]);
  say('The hydrogen bonds between the bases break, | and the two strands separate.', H.to({ k: 0 }, .8), [a.to({ y: 80 }, 1.2), b1.to({ y: 326 }, 1.2)]);
  say('Step two: annealing, at fifty to sixty-five degrees. | A primer pairs with the 3 prime end of the target, on each strand.', [d95.off(), after(.3, d55)], [n1, n2, li("**Annealing**, 50 to 65&nbsp;°C: a primer pairs with the 3'&nbsp;end of the target on each strand.", 2)]);
  say('Step three: extension, at seventy-two degrees. | Taq polymerase adds nucleotides to the 3 prime end of each primer.', [d55.off(), after(.3, d72), t1, t2], [n1.to({ n: 12 }, 3.4, lin), t1.to({ x: 440 }, 3.4, lin), n2.to({ from: 0 }, 3.4, lin), t2.to({ x: 60 }, 3.4, lin), li("**Extension**, 72&nbsp;°C: Taq polymerase adds nucleotides to each primer, 5'&nbsp;to&nbsp;3'.", 3)]);
  say('One molecule has become two. | Then the next cycle starts.', [t1.off(), t2.off()], null); }

scene('The temperature');
{ const T = [[0, 25], [.5, 95], [1.5, 95], [1.9, 55], [2.9, 55], [3.2, 72], [4.6, 72], [5, 95], [6, 95], [6.4, 55], [7.4, 55], [7.7, 72], [9.1, 72], [9.5, 95], [10.5, 95], [10.9, 55], [11.9, 55], [12.2, 72], [14, 72]], f = x => { for (let k = 1; k < T.length; k++) if (x <= T[k][0]) { const [a, u] = T[k - 1], [b, v] = T[k]; return u + (v - u) * (x - a) / (b - a); } return 72; };
  const g = graph({ x: [-1.6, 14.6], y: [8, 112], h: 330, yt: [55, 72, 95], names: ['', ''] }), c = g.fn(f, 'g', { a: 0, b: 14, d: 5 });
  say('A machine changes the temperature. This graph shows three cycles.', [c, g.label(14.4, 14, 'time', { c: 'm', at: 'w', cls: 'sm', gap: 0 }), g.label(.2, 109, 'temperature (°C)', { c: 'm', at: 'e', cls: 'sm', gap: 0 }), ...[[2.7, 1], [7.3, 2], [11.8, 3]].map(([x, k]) => g.label(x, 34, 'cycle ' + k, { c: 'b', cls: 'sm' }))]);
  say('At ninety-five degrees the strands separate, at about fifty-five the primers bind, | and at seventy-two degrees Taq polymerase works fastest.', text('95&nbsp;°C: strands separate. About 55&nbsp;°C: primers bind.'), text('72&nbsp;°C: Taq polymerase works fastest.'));
  say('Usually there are twenty-five to thirty-five cycles. One cycle takes only a few minutes.', text('Usually **25 to 35 cycles**')); }

scene('Number of copies');
say('The number of copies is N equals N zero, times two to the power n.', eq('N = N_0 \\times 2^n', { big: 1 }));
say('N zero is the number of molecules at the start, | n is the number of cycles, | and N is the number at the end.', li('$N_0$: molecules at the start'), li('$n$: number of cycles'), li('$N$: molecules at the end'));
say('After thirty cycles, one molecule gives about one billion copies.', eq('1 \\times 2^{30} \\approx 10^9', { left: 1 }));
say('In practice there are fewer, because the primers and nucleotides run out.', text('In practice: fewer, because primers and nucleotides run out.'));

scene('Common mistake');
say('Do not write that Taq polymerase likes heat.', wrong('\\text{Taq likes heat.}'));
say('Write: Taq polymerase is not denatured at ninety-five degrees, so it works in every cycle.', text('**Taq polymerase is not denatured at 95&nbsp;°C**, so it works in every cycle.'));
say('And write that hydrogen bonds between the bases break. | The covalent bonds in each strand do not break.', text('**Hydrogen bonds** between the bases break.'), text('The covalent bonds in each strand do not.'));

exam('Pre-Bac style', 'A sample holds 5 target molecules. How many are there after 20 cycles? (2)', 'Exam question. A sample holds five target molecules. How many are there after twenty cycles?');
say('Write the formula and substitute. | N zero is five, and n is twenty.', eq('N = N_0 \\times 2^n', { left: 1 }), eq('N = 5 \\times 2^{20}', { left: 1 }));
say('Two to the power twenty is one million forty-eight thousand five hundred seventy-six.', eq('N = 5 \\times 1\\,048\\,576', { left: 1 }));
say('So there are about five point two million molecules.', answer('N \\approx 5.2 \\times 10^6'));

exam('Pre-Bac style', 'Explain why (a) human DNA polymerase cannot be used in PCR and (b) two different primers are needed. (4)', 'A second question. Explain why human DNA polymerase cannot be used in PCR, | and why two different primers are needed.');
say('Part a. Each cycle heats the mixture to ninety-five degrees.', li('**(a)** Each cycle heats the mixture to 95&nbsp;°C.', 1));
say('A human enzyme works at about thirty-seven degrees. At ninety-five it is denatured: its active site changes shape.', li('A human enzyme is **denatured** at 95&nbsp;°C: its active site changes shape.', 2));
say('Part b. DNA polymerase can only add nucleotides to an existing 3 prime end, so every new strand needs a primer.', li("**(b)** DNA polymerase can only add nucleotides to an existing 3'&nbsp;end.", 3));
say('The two strands have different sequences at their 3 prime ends, so each strand needs its own primer.', li("The two strands have different 3'&nbsp;ends, so each needs its own primer.", 4));

remember(['Remember. Ninety-five degrees: the strands separate. Fifty to sixty-five: the primers bind. Seventy-two: Taq polymerase builds.', '95&nbsp;°C **separate**, 50 to 65&nbsp;°C **primers bind**, 72&nbsp;°C **build**.'], ['The number of molecules doubles in each cycle.', '$N = N_0 \\times 2^n$'], ['Taq polymerase is not denatured at ninety-five degrees.', '**Taq polymerase** is not denatured at 95&nbsp;°C.']);
