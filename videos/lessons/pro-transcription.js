// accent #ff9cbd
// use bio.js
const NON = 'ATGCTTAACGGA', TR = 'TACGAATTGCCT', MR = 'AUGCUUAACGGA', X0 = 74;
const dna = (s, y = 70, o = {}) => [s.strand(X0, y, NON, { w: 32, c: '#b9a7ff', bx: 90, bw: 0, ends: ["5'", "3'"], ...o }), s.strand(X0, y + 78, TR, { w: 32, up: true, bx: 90, bw: 0, ends: ["3'", "5'"], ...o })];
const bubble = (D, q, d, e) => D.map((i, k) => i.to({ ...q, bo: (q.bo ?? 1) * (k ? 62 : 26) }, d, e));
title('Protein synthesis', 'Transcription and splicing');
{ const s = stage(290, { bare: true }), D = dna(s, 90), P = s.pol(215, 130, { rx: 105, ry: 95, op: .35 }); D.forEach((i, k) => Object.assign(i, { bx: 190, bw: 110, bo: k ? 62 : 26 })); const r = s.strand(138, 131, 'GCUU', { w: 32, rna: true });
  say('Transcription and splicing. | You will learn how a cell copies a gene into mRNA, and how that mRNA is prepared before it leaves the nucleus.', [P, D], after(.4, r)); }

scene('What transcription is');
{ const s = stage(330), D = dna(s, 105);
  say('Transcription is making an RNA copy of a gene.', [D, text('**Transcription**: making an RNA copy of a gene.')]);
  say('In eukaryotes it happens in the nucleus. | The enzyme is RNA polymerase.', text('Place: the **nucleus**'), text('Enzyme: **RNA polymerase**'));
  say('The two DNA strands have different names. | The lower one here is the transcribed strand. RNA polymerase reads it. | The upper one is the non-transcribed strand. Its other name is the coding strand.', null, s.label(250, 218, 'transcribed strand (template)', { c: 'g' }), s.label(250, 66, 'non-transcribed strand (coding)', { c: '#b9a7ff' })); }

scene('Where it begins and ends');
{ const s = stage(290), y = 150, bar = s.draw((i, p, o, b) => `<rect x="14" y="${y - 13}" width="472" height="26" rx="13" fill="${b.fill('#5b4fa8', 'v')}"/>`), pr = s.box(50, y - 20, 92, 40, { c: 'h', solid: 1, r: 9 }), ge = s.box(142, y - 20, 246, 40, { c: '#b9a7ff', solid: 1, r: 9 }), te = s.box(388, y - 20, 72, 40, { c: 'x', solid: 1, r: 9 }), P = s.pol(-90, 140, { rx: 66, ry: 52, op: .62 });
  say('A gene has a promoter at the start | and a terminator at the end.', [bar, ge, s.label(265, y, 'gene', { c: '#14101f', cls: 'dk' }), pr, s.label(96, y + 40, 'promoter', { c: 'h' })], [te, s.label(424, y + 40, 'terminator', { c: 'x' })]);
  say('The promoter is the DNA sequence just before the gene. | RNA polymerase binds there.', text('**Promoter**: the DNA sequence just before a gene, where RNA polymerase binds.'), [P, P.to({ x: 96 }, 1.4), after(1.2, s.label(250, 68, 'RNA polymerase', { c: 'g' }))]);
  say('It moves along the gene | and stops at the terminator.', P.to({ x: 424, t: 5 }, 3.4), null); }

scene('The steps');
{ const s = stage(330), D = dna(s, 80), P = s.pol(96, 125, { rx: 78, ry: 92, op: .32 }), r = s.strand(X0, 121 + 0, MR, { w: 32, n: 0, rna: true, ends: ["5'", "3'"] });
  s.items.splice(s.items.indexOf(P), 1); s.items.unshift(P); r.p = 1; r.o = 0;
  say('RNA polymerase binds the promoter.', [D, P, li('RNA polymerase binds the **promoter**.', 1)]);
  say('It breaks the hydrogen bonds between the bases, so the two strands separate.', [bubble(D, { bx: 122, bw: 130 }, 1.6), P.to({ x: 122, rx: 105 }, 1.6), li('It breaks the **hydrogen bonds**. The strands separate.', 2)]);
  say('It reads the transcribed strand from three prime to five prime.', [s.flow(80, 300, 300, 300, 0, { c: 'g' }), s.label(190, 292, 'reads this way', { at: 'n', c: 'g', cls: 'sm', gap: 0 }), li("It reads the transcribed strand **3'&nbsp;to&nbsp;5'**.", 3)]);
  say('Free RNA nucleotides pair with the bases of this strand: | U with A, A with T, G with C, and C with G.', [li('RNA nucleotides pair: <span class="nb">A–U,</span> <span class="nb">T–A,</span> <span class="nb">G–C,</span> <span class="nb">C–G</span>.', 4), r.to({ o: 1 }, .2), r.to({ n: 4 }, 3, lin), bubble(D, { bx: 122, bw: 130 }, 3)], null);
  say('The enzyme joins them with phosphodiester bonds. | The RNA grows from five prime to three prime.', [li("It joins them with **phosphodiester bonds**. The RNA grows **5'&nbsp;to&nbsp;3'**.", 5), r.to({ n: 12 }, 7, lin), P.to({ x: 370, t: 8 }, 7, lin), bubble(D, { bx: 266, bw: 420 }, 7, lin)], null);
  say('At the terminator, the RNA is released, | and the DNA closes again. | This first copy is called pre-mRNA.', [li('At the **terminator** the pre-mRNA is released.', 6), P.to({ o: 0 }, .8), r.to({ y: 262 }, 1.4), s.items.filter(i => i.kind === 'flow' || i.cls === 'sm').map(i => i.off(.2))], bubble(D, { bo: 0 }, 1.4), s.label(250, 310, 'pre-mRNA', { c: 'f', gap: 0 })); }

scene('Compare the three sequences');
{ const s = stage(330), D = dna(s, 60), r = s.strand(X0, 235, MR, { w: 32, ends: ["5'", "3'"] }), m = [1, 4, 5];
  say('Here are the three sequences again.', [D, r, s.label(250, 292, 'mRNA', { c: 'f' })]);
  say('The mRNA is complementary to the transcribed strand.', [s.hi(D[1], 0, 3), s.hi(r, 0, 3), text(`Complementary: ${nt('TAC')} gives ${nt('AUG')}`)]);
  say('The mRNA is the same as the non-transcribed strand, | with U in place of T.', [s.hi(D[1], 0, 0), s.hi(D[0], 0, 3), text(`Same as the non-transcribed strand: ${nt('ATG')} and ${nt('AUG')}`)], text(`RNA has ${nt('U')} in place of ${nt('T')}.`)); }

const parts = (s, y, list) => { // coloured blocks of a pre-mRNA: [width, colour, label]
  let x = 40; return list.map(([w, c, l]) => { const b = s.box(x, y, w, 40, { c, solid: 1, r: 7, label: l, lc: '#14101f', cls: 'sm' }); x += w; return b; }); };
scene('Splicing');
{ const s = stage(310), B = parts(s, 90, [[95, 'f', 'exon 1'], [80, '#6d668a', 'intron'], [85, 'f', 'exon 2'], [80, '#6d668a', 'intron'], [80, 'f', 'exon 3']]), cap = s.draw((i, p, o, b) => b.ball(i.x, i.y, 17, '#5fdc92'), { x: 82, y: 200 }), tail = s.strand(388, 190, 'AAAAA', { w: 21, h: 24, rna: true });
  say('The pre-mRNA contains exons and introns.', stag(.12, B));
  say('Exons are the parts that stay in the mature mRNA. | Introns are the parts that are removed. They do not code for amino acids.', [li('**Exon**: a part that is kept'), [0, 2, 4].map(k => B[k].pulse())], [li('**Intron**: a part that is removed'), [1, 3].map(k => B[k].to({ y: 60 }, .6))]);
  say('In splicing, the introns are cut out | and the exons are joined. This happens in the nucleus.', [[1, 3].map(k => B[k].to({ y: 14, o: 0 }, 1)), li('**Splicing**: introns are cut out and exons are joined.')], [B[0].to({ x: 100, y: 180 }, 1.2), B[2].to({ x: 195, y: 180 }, 1.2), B[4].to({ x: 280, y: 180 }, 1.2)]);
  say('A cap is added at the five prime end, | and a poly-A tail at the three prime end.', [cap, s.label(82, 250, 'cap', { c: 'h' })], [tail, s.label(425, 250, 'poly-A tail', { c: 'h' })]);
  say('This is mature mRNA. It leaves the nucleus through a nuclear pore.', [s.label(235, 285, 'mature mRNA', { c: 'f' }), text('The **mature mRNA** leaves through a nuclear pore.')]); }
scene('Alternative splicing');
{ const s = stage(330), E = ['#ff9cbd', '#79c0ff', '#74d9a4', '#f4d35e'], row = (y, ks) => ks.map((k, j) => s.box(150 + j * 74, y, 72, 38, { c: E[k], solid: 1, r: 7, label: String(k + 1), lc: '#14101f' })), A = E.map((c, k) => s.box(150 + k * 74, 40, 72, 38, { c, solid: 1, r: 7, label: String(k + 1), lc: '#14101f' }));
  say('Different sets of exons can be kept. This is alternative splicing.', [A, s.label(140, 59, 'exons', { at: 'w', c: 'm' })]);
  say('From one gene, the cell can make one protein with exons one, two and three, | one with exons one, three and four, | and one with all four.', [stag(.1, row(120, [0, 1, 2])), s.label(140, 139, 'protein A', { at: 'w' })], [stag(.1, row(190, [0, 2, 3])), s.label(140, 209, 'protein B', { at: 'w' })], [stag(.1, row(260, [0, 1, 2, 3])), s.label(140, 279, 'protein C', { at: 'w' })]);
  say('This is why about twenty thousand human genes give about ninety thousand proteins.', text('About 20 000 human genes give about 90 000 proteins.')); }

scene('Counting amino acids');
{ const s = stage(150), B = [[108, 'f', 'exon 72'], [204, '#6d668a', 'intron 200'], [136, 'f', 'exon 90']].reduce((r, [w, c, l]) => [...r, s.box(r.length ? r[r.length - 1].x + r[r.length - 1].w : 26, 55, w, 44, { c, solid: 1, r: 7, label: l, lc: '#14101f', cls: 'sm' })], []);
  say('A gene has an exon of seventy-two base pairs, | an intron of two hundred, | and an exon of ninety. The last codon is a stop codon. How many amino acids does it code for?', B[0], B[1], B[2]);
  say('Add the exons only. Never count introns. | Seventy-two plus ninety is one hundred and sixty-two bases.', B[1].to({ o: .3 }, .5), eq('72 + 90 = 162 \\text{ bases}', { left: 1 }));
  say('Divide by three: | fifty-four codons.', null, eq('\\frac{162}{3} = 54 \\text{ codons}', { left: 1 }));
  say('Subtract the stop codon: | fifty-three amino acids.', null, answer('54 - 1 = 53 \\text{ amino acids}')); }

scene('Common mistake');
{ const s = stage(200), a = s.strand(110, 40, 'ATGCUUAAC', { w: 34, rna: true }), b = s.strand(110, 130, 'AUGCUUAAC', { w: 34, ends: ["5'", "3'"] });
  say('Two mistakes cost marks. | The first is T in an RNA sequence. RNA has U.', null, [a, s.hi(a, 1, 2, 'x'), s.label(60, 60, '✕', { c: 'x', cls: 'big' })]);
  say('The second is a strand without its ends. | Write five prime and three prime on every strand.', null, [b, text("Label **5'** and **3'** on every strand. Never write **T** in RNA.")]); }

exam('Based on Bac 2023, section 1, question a', 'Describe how a eukaryotic cell makes mature mRNA from a gene. (7)', 'Exam question. Describe how a eukaryotic cell makes mature mRNA from a gene. Seven marks, so write seven points.');
say('One: RNA polymerase breaks the hydrogen bonds between the bases, so the strands separate.', li('RNA polymerase breaks the **hydrogen bonds**, so the DNA strands separate.', 1));
say('Two: it reads the transcribed strand three prime to five prime and adds complementary RNA nucleotides.', li("It reads the transcribed strand **3'&nbsp;to&nbsp;5'** and adds **complementary** RNA nucleotides.", 2));
say('Three: it joins them into pre-mRNA, which grows five prime to three prime.', li("It joins them into **pre-mRNA**, which grows **5'&nbsp;to&nbsp;3'**.", 3));
say('Four: the pre-mRNA is spliced. | Five: the introns are removed. | Six: the exons are joined. | Seven: a cap and a poly-A tail are added.', li('The pre-mRNA is **spliced**.', 4), li('The **introns** are removed.', 5), li('The **exons** are joined.', 6), li('A **cap** and a **poly-A tail** are added.', 7));
say('Points four to seven are worth four of the seven marks. So never stop your answer at the pre-mRNA.', text('Points 4 to 7 are worth **4 of the 7 marks**.'));

remember(["Remember. RNA polymerase reads the transcribed strand three prime to five prime, and the RNA grows five prime to three prime.", "Template read **3'&nbsp;to&nbsp;5'**, RNA grows **5'&nbsp;to&nbsp;3'**."], ['The mRNA is the same as the non-transcribed strand, with U in place of T.', 'mRNA = non-transcribed strand with **U** for T.'], ['Splicing removes introns and joins exons. Then a cap and a poly-A tail are added.', 'Introns out, exons joined, cap and poly-A tail added.']);
