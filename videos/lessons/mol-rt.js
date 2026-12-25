// accent #ff9cbd
// use bio.js
// use bio2.js
const R = 'AUGCCGUAACGU', D = 'TACGGCATTGCA', sig = c => x => 92 / (1 + Math.exp(-(x - c - 2.4) * .8)), TH = 92 / (1 + Math.exp(2.4 * .8));
title('Molecular techniques', 'RT-PCR and viral load');
{ const s = stage(230, { bare: true }), v = s.draw((i, p, o, b) => virus(b, 110, 115, 52, '#ff7f76', '#ffb454', .2)), g = s.draw((i, p, o, b) => sv.path('M230 185H470M230 185V30', 'm', 2.5) + sv.path(smooth(Array.from({ length: Math.max(2, Math.round(34 * i.k)) }, (_, k) => [232 + k * 7, 180 - 1.4 * sig(18)(k * 1.2)])), 'f', 5), { k: 0 });
  say('RT-PCR and viral load. | You will learn how RNA is detected with PCR, and how to compare two samples.', v, [g, g.to({ k: 1 }, 3)]); }

scene('Why RNA needs an extra step');
{ const s = stage(330), r = s.strand(74, 250, R, { up: true, ends: ["5'", "3'"] }), d = s.strand(74, 172, D, { from: 9, c: '#b9a7ff' }), E = s.pol(360, 205, { rx: 60, ry: 62, op: .4, c: '#5fdc92' });
  say('Taq polymerase copies DNA, not RNA. | So to detect an RNA virus, or an mRNA, the RNA is first copied into DNA.', [r, s.label(250, 300, 'RNA', { c: 'f' })], text('Taq polymerase copies DNA, not RNA. So the RNA is first copied into DNA.'));
  say('The enzyme reverse transcriptase does this. | It starts at a primer | and builds a complementary DNA strand.', [E, s.label(250, 40, 'reverse transcriptase', { c: 'h', cls: 'sm' }), text('**Reverse transcriptase**: builds DNA from an RNA template.')], d, [d.to({ from: 0 }, 3.2, lin), E.to({ x: 50 }, 3.2, lin)]);
  say('This DNA is called cDNA, complementary DNA.', [E.off(), s.label(250, 122, 'cDNA', { c: '#b9a7ff' }), text('**cDNA** (complementary DNA): the DNA that reverse transcriptase makes.')]);
  say('Then PCR copies the cDNA. | Reverse transcription followed by PCR is called RT-PCR.', null, text('**RT-PCR** = reverse transcription, then PCR')); }

scene('The order, and the uses');
{ const s = stage(170); const B = (x, t, c, w) => s.box(x, 40, w, 60, { c, solid: 1, label: t, lc: '#14101f', cls: 'sm' });
  say('The order of RT-PCR is always the same: | RNA, then cDNA, then many copies of DNA.', null, [B(12, 'RNA', 'f', 90), after(.7, [s.flow(108, 70, 196, 70), s.label(152, 125, 'reverse<br>transcriptase', { c: 'h', cls: 'sm' }), B(202, 'cDNA', '#b9a7ff', 90)]), after(1.6, [s.flow(298, 70, 378, 70), s.label(338, 125, 'Taq<br>polymerase', { c: 'g', cls: 'sm' }), B(384, 'copies', 'h', 104)])]); }
say('RT-PCR has two main uses.', li('It detects **RNA viruses**, such as SARS-CoV-2.'));
say('It detects RNA viruses, and it measures how much mRNA a gene makes.', li('It measures how much **mRNA** a gene makes.'));

scene('Real-time PCR');
{ const g = graph({ x: [-3, 41], y: [-14, 104], h: 380, xt: [10, 20, 30, 40], names: ['', ''] }), a = g.fn(sig(19), 'f', { a: 0, b: 40, d: 4 }), th = g.hl(TH, '', { a: 0 });
  say('In real-time PCR, a dye gives light when DNA forms. This light is called fluorescence. | A machine measures it after every cycle.', [g.label(.6, 101, 'fluorescence', { c: 'm', at: 'e', cls: 'sm', gap: 0 }), g.label(41, 6, 'cycle number', { c: 'm', at: 'w', cls: 'sm', gap: 0 })], [a, text('**Real-time PCR**: a dye gives light when DNA forms. The light is measured after every cycle.')]);
  say('At first there is too little DNA to see. Then the light increases quickly. At the end it levels off, because the reagents run out.');
  say('The threshold is a fixed level of light. | The Ct value is the cycle number at which the curve crosses the threshold.', [g.seg(0, TH, 40, TH, { dash: 1, c: 'g' }), g.label(1, TH, 'threshold', { c: 'g', at: 'ne', cls: 'sm' })], [g.dot(19, TH, '', { c: 'k' }), g.seg(19, TH, 19, 0, { dash: 1, c: 'k' }), text('**Ct value**: the cycle number at which the light crosses the threshold.')]);
  say('Here the Ct value is nineteen.', g.label(19, 0, 'Ct = 19', { c: 'k', at: 'ne', cls: 'sm', gap: 8 })); }

scene('Comparing two samples');
{ const g = graph({ x: [-3, 41], y: [-14, 104], h: 330, xt: [10, 20, 30, 40], names: ['', ''] }), a = g.fn(sig(19), 'f', { a: 0, b: 40, d: 2.5 }), b = g.fn(sig(25), 'b', { a: 0, b: 40, d: 2.5 });
  say('Compare two samples. | Sample ~a crosses the threshold first.', [g.seg(0, TH, 40, TH, { dash: 1, c: 'g' }), a, g.label(18.5, 60, 'A', { c: 'f', at: 'w' }), after(.7, [b, g.label(30.5, 60, 'B', { c: 'b', at: 'e' })])], [g.dot(19, TH, '19', { c: 'f', at: 'nw' }), g.dot(25, TH, '25', { c: 'b', at: 'se' })]);
  say('More RNA at the start means that fewer cycles are needed: a lower Ct.', text('More RNA at the start: fewer cycles, **lower Ct**.'));
  say('The DNA doubles in each cycle. So every cycle of difference is a factor of two.', eq('\\text{ratio} = 2^{\\,\\text{difference in Ct}}', { left: 1, note: 'the DNA doubles in each cycle' })); }

scene('Common mistake');
say('A high Ct value does not mean a lot of virus.', wrong('\\text{High Ct: high viral load.}'));
say('A high Ct means little template, because many cycles were needed.', text('**High Ct**: little RNA at the start, many cycles needed.'));
say('A low Ct means a high viral load.', text('**Low Ct**: high viral load.'));

exam('Pre-Bac style', 'Sample A has Ct 19 and sample B has Ct 25. Which has the higher viral load, and by how many times? (3)', 'Exam question. Sample ~a has a Ct of nineteen, and sample ~b has a Ct of twenty-five. Which has the higher viral load, and by how many times?');
say('One: the lower Ct had more RNA at the start. That is sample ~a.', li('The lower Ct had more RNA at the start: **sample A**.', 1));
say('Two: find the difference in Ct. | Twenty-five minus nineteen is six.', li('Difference in Ct:', 2), eq('25 - 19 = 6', { left: 1 }));
say('Three: use one factor of two for each cycle. | Two to the power six is sixty-four.', li('One factor of 2 for each cycle:', 3), eq('2^6 = 64', { left: 1 }));
say('Sample ~a has about sixty-four times more viral RNA than sample ~b.', text('**A has about 64 times more viral RNA than B.**'));

exam('Pre-Bac style', 'Explain why a test for an RNA virus needs reverse transcriptase. (2)', 'A second question. Explain why a test for an RNA virus needs reverse transcriptase.');
say('One: the genetic material of the virus is RNA, but Taq polymerase only copies DNA.', li('The virus contains RNA, but Taq polymerase only copies DNA.', 1));
say('Two: reverse transcriptase makes cDNA from the RNA, and PCR can copy this cDNA.', li('Reverse transcriptase makes **cDNA** from the RNA. PCR copies the cDNA.', 2));

remember(['Remember. RT-PCR is RNA to cDNA with reverse transcriptase, and then PCR.', 'RNA → **cDNA** → PCR'], ['A lower Ct value means more template at the start.', '**Lower Ct** = more template'], ['The ratio is two to the power of the difference in Ct.', 'ratio $= 2^{\\text{difference in Ct}}$']);
