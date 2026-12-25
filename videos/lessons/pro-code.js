// accent #ff9cbd
// use bio.js
title('Protein synthesis', 'The genetic code');
{ const s = stage(250, { bare: true }), m = s.strand(42, 190, 'AUGGCUUUCGAAUAA'.slice(0, 12), { up: true, w: 33, gap: 14 }), c = s.chain(['Met', 'Ala', 'Phe', 'Glu'], { x: 75, y: 85, dx: 113, r: 30 });
  say('The genetic code. | You will learn how a sequence of bases gives a sequence of amino acids, and how to use the codon table.', m, c); }

scene('What a codon is');
{ const M = 'AUGGCUUUCUAA', s = stage(300), m = s.strand(44, 215, M, { up: true, w: 34, gap: 0, x: 63 }), c = s.chain(['Met', 'Ala', 'Phe'], { r: 27, pos: k => [97 + k * 114, 95], n: 0 });
  say('This is a short piece of mRNA.', m);
  say('The ribosome reads the bases in groups of three. | Each group is a codon.', m.to({ gap: 12, x: 45 }, 1), [s.label(250, 262, '4 codons', { c: 'g' }), text('**Codon**: three bases next to each other on mRNA. It codes for one amino acid, or for stop.')]);
  say('Each codon codes for one amino acid.', [c.to({ n: 3 }, 2.2), c]);
  say('Translation begins at the start codon, AUG. It codes for methionine, | written as Met.', [s.hi(m, 0, 3, 'h'), text(`Start: ${nt('AUG')} = Met`)], c.pulse());
  say('It ends at a stop codon: | UAA, UAG or UGA. | A stop codon codes for no amino acid.', [s.hi(m, 9, 12, 'x'), s.label(432, 95, 'none', { c: 'x' })], text(`Stop: ${nt('UAA')} ${nt('UAG')} ${nt('UGA')}`), null); }
scene('The reading frame');
{ const s = stage(330), a = s.strand(62, 110, 'AUGGCUUUCUAA', { up: true, w: 32, gap: 12, x: 53 }), b = s.strand(62, 270, 'AUGGCUUUCUAA', { up: true, w: 32, gap: 0, x: 62 });
  say('The reading frame is the grouping of the bases into threes. | The start codon sets it.', a, [s.hi(a, 0, 3, 'h'), text('**Reading frame**: the grouping of the bases into threes. The start codon sets it.')]);
  say('If reading started one base later, | every group would be different, | and so would every amino acid.', b, [s.hi(b, 1, 4, 'x'), s.label(94, 292, 'UGG = Trp', { c: 'x', at: 'e', cls: 'sm' })], s.label(94, 132, 'AUG = Met', { c: 'h', at: 'e', cls: 'sm' })); }

scene('Why three bases?');
{ const s = stage(330), g = s.draw((i, p, o, b) => { const n = Math.round(i.n), N = 4 ** n, cols = [0, 4, 8, 16][n], w = [0, 64, 44, 28][n]; let q = ''; for (let k = 0; k < N; k++) { const X = 250 + (k % cols - (cols - 1) / 2) * (w + 2), Y = 150 + (Math.floor(k / cols) - (N / cols - 1) / 2) * (w * (n === 3 ? 1.9 : 1) + 6), W = w - 2, H = n === 3 ? 48 : w - 2, z = Math.min(1, Math.max(0, i.k * 2 - k / N)); q += `<g opacity="${z}"><rect x="${X - W / 2}" y="${Y - H / 2}" width="${W}" height="${H}" rx="6" fill="#262040"/>`; for (let j = 0; j < n; j++) { const l = 'UCAG'[Math.floor(k / 4 ** (n - 1 - j)) % 4]; q += b.txt(X + (n === 3 ? 0 : (j - (n - 1) / 2) * 15), Y + (n === 3 ? (j - 1) * 15 : 0), l, NT[l], n === 1 ? 30 : n === 2 ? 20 : 14); } q += '</g>'; } return q; }, { n: 1, k: 1 }), go2 = n => seq(g.to({ k: 0 }, .3), act(.01, () => { g.n = n; }, { box: s }), g.to({ k: 1 }, 1.2)), L = s.label(250, 306, i => ['', '4 codons', '16 codons', '64 codons'][Math.round(g.n)], { c: 'g' });
  say('There are twenty amino acids but only four bases. With one base per codon, | there would be four codons. | That is too few.', [g, L], eq('4^1 = 4', { left: 1 }));
  say('With two bases, four times four gives sixteen. | Still fewer than twenty.', go2(2), step('4^2 = 16'));
  say('With three bases, there are sixty-four codons. | Three is the smallest number that is enough.', go2(3), step('4^3 = 64')); }

scene('Four properties');
{ const s = stage(230), m = s.strand(58, 185, 'CUUCUACUG', { up: true, w: 34, gap: 30, x: 68 }), c = s.chain(['Leu', 'Leu', 'Leu'], { r: 27, pos: k => [102 + k * 132, 80] });
  say('The code has four properties. | First, it is a triplet code: three bases code for one amino acid.', m, li('**Triplet**: 3 bases for 1 amino acid', 1));
  say('Second, it is degenerate: | most amino acids have more than one codon. | These three codons, for example, all code for leucine. Leucine has six codons in total.', null, li('**Degenerate**: most amino acids have more than one codon', 2), c);
  say('Third, it is non-overlapping: each base belongs to one codon only.', li('**Non-overlapping**: each base belongs to one codon', 3));
  say('Fourth, it is universal: almost all organisms use the same code.', li('**Universal**: almost all organisms use the same code', 4)); }

scene('Reading the codon table');
{ const s = stage(436), t = codonTable(s), [a, b, c] = t.find('GCU'), z = t.find('UUC');
  say('The codon table gives the amino acid for each of the sixty-four codons.', t);
  say('Take the codon GCU. | The first base, G, is on the left. | The second base, C, is at the top. | The third base, U, is inside the box. | GCU codes for alanine.', null, a, b, c, text(`${nt('GCU')} = ${aaT('Ala')}`));
  say('Now UUC. | First base U, | second base U, | third base C: | phenylalanine.', null, ...z, text(`${nt('UUC')} = ${aaT('Phe')}`));
  say('Always use the mRNA codon. Never use the DNA triplet or the anticodon.', text('Use the **mRNA codon** only.')); }

scene('Example: translate an mRNA');
{ const s = stage(290), m = s.strand(45, 225, 'AUGGCUUUCUAA', { up: true, w: 34, gap: 12, ends: null }), c = s.chain(['Met', 'Ala', 'Phe'], { r: 28, pos: k => [79 + k * 114, 90], n: 0 }); c.p = 1;
  say('Give the amino acids coded by this mRNA.', m);
  say('Begin at the start codon and split into threes. | AUG is Met. | GCU is Ala. | UUC is Phe.', null, [s.hi(m, 0, 3), c.to({ n: 1 }, .5)], [s.hi(m, 3, 6), c.to({ n: 2 }, .5)], [s.hi(m, 6, 9), c.to({ n: 3 }, .5)]);
  say('UAA is stop. It adds no amino acid.', [s.hi(m, 9, 12, 'x'), text(`${nt('UAA')} is stop: no amino acid`)]);
  say('The answer is Met, Ala, Phe.', answer('\\text{Met – Ala – Phe}')); }

scene('Common mistake');
say('Do not write an amino acid for the stop codon, and do not count it.', wrong('\\text{Met – Ala – Phe – Stop}'));
say('Here is a question on this. | An mRNA has one hundred and twenty bases from the start codon to the stop codon, both included. How many amino acids are in the polypeptide?', null, text('mRNA: **120 bases**, start and stop codon included. How many amino acids?'));
say('Divide by three: forty codons. | The last one is stop, so there are thirty-nine amino acids.', eq('\\frac{120}{3} = 40 \\text{ codons}', { left: 1 }), answer('40 - 1 = 39 \\text{ amino acids}'));

exam('Based on Bac 2026, section 1, question b', 'Measles virus brings its own mRNA into a human cell. Why can the cell make the viral proteins? (1)', 'Exam question. The measles virus brings its own mRNA into a human cell. Why can the cell make the viral proteins?');
{ const s = stage(250), v = s.draw((i, p, o, b) => { let g = ''; for (let k = 0; k < 14; k++) { const a = k / 14 * 2 * Math.PI; g += sv.path(`M${i.x + 40 * Math.cos(a)} ${i.y + 40 * Math.sin(a)}L${i.x + 55 * Math.cos(a)} ${i.y + 55 * Math.sin(a)}`, '#ffb454', 4) + b.ball(i.x + 57 * Math.cos(a), i.y + 57 * Math.sin(a), 5.5, '#ffb454'); } return g + b.ball(i.x, i.y, 42, '#c2543f'); }, { x: 75, y: 110 }), r = s.ribo(330, 190, { w: 20, sites: 0 }), m = s.strand(250, 190, 'AUGCUAGAC', { up: true, w: 20, h: 24, n: 9 }), c = s.chain(['Met', 'Leu', 'Asp'], { x: 300, y: 80, dx: 40, r: 18, n: 0 }); c.p = 1;
  say('The viral mRNA reaches a human ribosome.', [v, s.label(75, 185, 'virus', { c: 'g' }), after(.5, [r, m, s.label(330, 228, 'human ribosome', { c: 'b', cls: 'sm' })]), after(.8, s.flow(140, 130, 225, 175, 14, { c: 'f' }))]);
  say('The code is universal: | each codon has the same meaning for the virus and for the human cell.', [text('The genetic code is **universal**.'), c.to({ n: 3 }, 1.6)], text('Each codon means the same amino acid for the virus and for the human cell.'));
  say('So the human ribosome builds the viral proteins. | To earn the mark, use the word universal and say what it means here.', null, null); }

remember(['Remember. A codon is three mRNA bases. AUG starts, and UAA, UAG and UGA stop.', `Codon: 3 mRNA bases. Start ${nt('AUG')}, stop ${nt('UAA')} ${nt('UAG')} ${nt('UGA')}`], ['The code is triplet, degenerate, non-overlapping and universal.', 'Triplet, degenerate, non-overlapping, universal.'], ['Use the mRNA codon in the table, and leave the stop codon out of the count.', 'Table: **mRNA codon**. Do not count the stop codon.']);
