// accent #ff9cbd
// use bio.js
title('Protein synthesis', 'DNA, genes and RNA');
{ const s = stage(270, { bare: true }), h = s.helix(30, 135, { len: 440, amp: 62, turns: 1.8, bp: 22, ph: .4 });
  say('DNA, genes and RNA. | You will learn how DNA is built, what a gene is, and how RNA differs from DNA.', h, h.to({ ph: 5 }, 6)); }

scene('Where the DNA is');
{ const s = stage(400), cell = s.draw((i, p, o, b) => b.bilayer(Array.from({ length: 84 }, (_, k) => [250 + 232 * Math.cos(k / 84 * 2 * Math.PI), 200 + 183 * Math.sin(k / 84 * 2 * Math.PI)]), { r: 4.6 }) + b.blob(250, 200, 214, 166, '#33285e', { op: .55, so: 0, k: 0 })), nu = s.draw((i, p, o, b) => b.nucleus(175, 185, 98)), org = s.draw((i, p, o, b) => b.er(275, 120, .82) + b.golgi(365, 235, .8) + b.mito(300, 322, .85, -15) + b.mito(150, 330, .7, 10)), rna = s.draw((i, p, o, b) => sv.path(smooth(Array.from({ length: 11 }, (_, k) => [i.x + k * 7, i.y + 7 * Math.sin(k * 1.3)])), '#ffb454', 5), { x: 150, y: 215 }), rib = s.draw((i, p, o, b) => b.blob(385, 330, 20, 11, '#3f8fae', { k: .03 }) + b.blob(385, 312, 25, 17, '#5a6bd6', { k: .03 })), pr = s.chain(['Met', 'Phe', 'Gln', 'Leu', 'Ser'], { r: 6.5, tag: 0, x: 398, y: 290, dx: 12, wave: 6, n: 5 });
  say('In a eukaryotic cell, | the DNA stays in the nucleus.', [cell, org], [nu, s.label(175, 118, 'nucleus', { c: '#e4dbff' })]);
  say('A gene is copied into RNA. | The RNA leaves the nucleus, | and a ribosome uses it to build a protein.', rna, rna.to({ x: 340, y: 336 }, 1.8), [rib, after(.6, [pr, s.label(430, 268, 'protein', { c: 'f' })])]);
  say('A gene is a length of DNA whose base sequence codes for one polypeptide, or for a functional RNA.', text('**Gene**: a length of DNA whose base sequence codes for one polypeptide, or for a functional RNA.'));
  say('A polypeptide is a chain of amino acids. It folds into a protein.', text('**Polypeptide**: a chain of amino acids. It folds into a protein.')); }

scene('The nucleotide');
{ const s = stage(330), ph = s.draw((i, p, o, b) => b.ball(105, 85, 36, '#ffb454') + b.txt(105, 85, 'P', '#14101f', 28)), su = s.draw((i, p, o, b) => sv.path('M133 107L188 146', '#e9e4ff', 5) + `<path d="M235 105L290 148L270 212H200L180 148Z" fill="${b.fill('#a98bff')}" stroke="#e0d4ff" stroke-width="2.5" stroke-linejoin="round"/>`), ba = s.draw((i, p, o, b) => sv.path('M288 149L345 149', '#e9e4ff', 5) + `<rect x="342" y="112" width="92" height="74" rx="16" fill="${b.fill(NT.A)}"/>` + b.txt(388, 149, i.l, '#14101f', 34), { l: 'A' });
  say('DNA and RNA are chains of nucleotides. Each nucleotide has three parts: | one phosphate, | one sugar, | and one base.', null, [ph, s.label(105, 135, 'phosphate', { c: 'g' })], [su, s.label(235, 230, 'sugar', { c: '#c9b5ff' })], [ba, s.label(388, 200, 'base', { c: 'h' })]);
  say('In the sugar, the carbon atoms are numbered. | The base is on carbon one prime, | the phosphate on carbon five prime, | and the next nucleotide joins at carbon three prime.', null, s.label(272, 150, "1'", { cls: 'sm' }), s.label(170, 118, "5'", { cls: 'sm', c: 'k' }), [s.label(209, 196, "3'", { cls: 'sm' }), s.flow(200, 212, 200, 292, 0, { c: 'f' }), s.label(212, 280, 'next nucleotide', { at: 'e', c: 'f', cls: 'sm' })]);
  say('Only the base differs. | DNA has four bases: A, T, C and G. | Their order is the genetic information.', null, text(`Bases in DNA: ${nt('A T C G')}`), text('The **order of the bases** is the genetic information.')); }

scene('Two strands');
{ const q = 'ATGCGTACC', c = 'TACGCATGG', s = stage(350), top = s.strand(118, 95, q, { ends: ["5'", "3'"], w: 34, c: '#b9a7ff' }), bot = s.strand(118, 238, c, { ends: ["3'", "5'"], up: true, w: 34 }), H = s.draw((i, p, o, b) => [...q].map((x, k) => b.hb(118 + k * 34, 138, 196, x, 0, i.k)).join(''), { k: 1 });
  
  say('A DNA molecule has two strands.', [top, bot]);
  say('The bases of the two strands pair. | A always pairs with T, | and C always pairs with G.', null, [top.to({ hl: [0, 1], ho: 0 }, .01), text(`${nt('A')} pairs with ${nt('T')}: 2 hydrogen bonds`)], text(`${nt('C')} pairs with ${nt('G')}: 3 hydrogen bonds`));
  say('Hydrogen bonds hold each pair together: | two between A and T, three between C and G.', [bot.to({ y: 222 }, .8), H]);
  say('The strands are antiparallel. | One runs from five prime to three prime. | The other runs from three prime to five prime.', null, s.flow(118, 58, 390, 58, 0, { c: 'g' }), s.flow(390, 292, 118, 292, 0, { c: 'g' }));
  say('The five prime end finishes with a phosphate, | and the three prime end with an OH group. | New nucleotides are added only at the three prime end.', text("**5' end**: phosphate"), text("**3' end**: OH group"), text("New nucleotides are added only at the **3' end**.")); }
scene('The double helix');
{ const s = stage(250), h = s.helix(30, 125, { len: 440, amp: 55, turns: 1.9, bp: 24 });
  say('The two strands wind around each other and form a double helix.', [h, after(1, h.to({ ph: 3.5 }, 5))]);
  say('A gene is one part of this molecule. | Its position on the chromosome is called the locus.', [h.to({ ga: .36, gb: .68 }, .8), s.label(255, 218, 'gene', { c: 'g' })], text('**Locus**: the position of a gene on a chromosome.'));
  say('A chromosome is one very long DNA molecule with its proteins.', text('**Chromosome**: one very long DNA molecule with its proteins.'));
  say('Alleles are different versions of the same gene. Their base sequences differ slightly.', text('**Allele**: one version of a gene.'));
  say('The genome is all the DNA of a cell.', text('**Genome**: all the DNA of a cell.')); }

scene('RNA compared with DNA');
{ const s = stage(215), d1 = s.strand(110, 40, 'ATGCGTAC', { w: 36, c: '#b9a7ff' }), d2 = s.strand(110, 116, 'TACGCATG', { w: 36, up: true }), r = s.strand(110, 168, 'AUGCGUAC', { w: 36 });
  const t = table([['', 'DNA', 'RNA'], ['Strands', '2', '1'], ['Sugar', 'deoxyribose', 'ribose'], ['Bases', nt('ATCG'), nt('AUCG')], ['Lifetime', 'permanent', 'short']], { board: 1, size: 22 });
  say('Now compare DNA with RNA.', [[d1, d2, s.label(48, 78, 'DNA', { c: '#b9a7ff' })], [r, s.label(48, 180, 'RNA', { c: 'f' })], [t.in, t.row(0)]]);
  say('DNA has two strands, whereas RNA has one.', t.row(1));
  say('The sugar in DNA is deoxyribose, whereas in RNA it is ribose.', t.row(2));
  say('RNA has uracil, U, where DNA has thymine, T.', t.row(3));
  say('DNA is permanent, whereas an RNA molecule exists for a short time.', t.row(4)); }
scene('Three types of RNA');
{ const s = stage(330), m = s.strand(122, 262, 'AUGCCAGAU', { w: 32, up: true, ends: ["5'", "3'"] }), t = s.trna(250, 224, 'GGU', 'Pro', { s: 1 }), R = s.ribo(250, 262, { sites: 0 });
  say('There are three types of RNA to know. | Messenger RNA contains the copied code and takes it to the ribosome.', [m, li('**mRNA** takes the copied code to the ribosome.')]);
  say('Transfer RNA brings one specific amino acid.', [t, li('**tRNA** brings one specific amino acid.')]);
  say('Ribosomal RNA forms the ribosome, together with proteins. It also catalyses the peptide bonds.', [R, li('**rRNA** forms the ribosome, with proteins.')]); }

scene('Bacteria are different');
{ const s = stage(260), e = s.draw((i, p, o, b) => b.blob(125, 130, 100, 98, '#33285e', { op: .8, k: .02 }) + b.nucleus(125, 125, 55)), b1 = s.draw((i, p, o, b) => sv.path('M448 130C466 116 474 146 490 130', '#74d9a4', 4) + `<rect x="272" y="82" width="176" height="96" rx="48" fill="${b.fill('#2f7d5b')}" stroke="#8ff0c0" stroke-width="3.5"/>` + sv.path(smooth(Array.from({ length: 20 }, (_, k) => { const a = k / 20 * 2 * Math.PI, r = 1 + .16 * Math.sin(5 * a); return [355 + 50 * r * Math.cos(a), 130 + 24 * r * Math.sin(a)]; }), true), '#ffd9e6', 3.5)), t = table([['', 'Eukaryote', 'Bacterium'], ['DNA', 'linear', 'circular'], ['Histones', 'yes', 'no'], ['Introns', 'yes', 'usually none'], ['Nucleus', 'yes', 'no']], { board: 1, size: 22 });
  say('Bacteria organise their DNA in another way.', [e, s.label(125, 243, 'eukaryote', { c: '#c9b5ff' }), after(.4, [b1, s.label(360, 205, 'bacterium', { c: 'h' })])]);
  say('The DNA of eukaryotes is linear. In bacteria it is circular.', [t.in, t.row(0), after(.3, t.row(1))]);
  say('Eukaryotic DNA is wound around histone proteins. Bacteria have no histones.', t.row(2));
  say('Eukaryotic genes contain introns, parts that do not code. Bacteria usually have none.', t.row(3));
  say('And bacteria have no nucleus.', t.row(4)); }

scene('Common mistake');
say('When you compare, never describe only one side. | DNA has thymine earns nothing alone.', null, wrong('\\text{DNA has thymine.}'));
say('Write both sides in one sentence: | DNA has thymine, whereas RNA has uracil.', null, text('“DNA has thymine, **whereas** RNA has uracil.”'));

exam('Pre-Bac style, base percentages', 'A piece of double-stranded DNA contains 18&nbsp;% adenine. Find the percentage of each other base. (3)', 'Exam question. A piece of double-stranded DNA contains eighteen percent adenine. Find the percentage of each other base.');
say('A pairs with T, | so the amount of T equals the amount of A: eighteen percent.', null, eq('\\text{T} = \\text{A} = 18\\,\\%', { left: 1 }));
say('C and G together make up the rest. | One hundred minus eighteen minus eighteen is sixty-four.', null, eq('\\text{C} + \\text{G} = 100 - 18 - 18 = 64\\,\\%', { left: 1 }));
say('C pairs with G, so they are equal. | Each one is half of sixty-four: thirty-two percent.', null, eq('\\text{C} = \\text{G} = \\frac{64}{2} = 32\\,\\%', { left: 1 }));
  say('The answer: T eighteen, C thirty-two and G thirty-two percent. | Check that the four add up to one hundred.', answer('\\text{T } 18\\,\\%, \\;\\text{C } 32\\,\\%, \\;\\text{G } 32\\,\\%'), eq('18 + 18 + 32 + 32 = 100', { left: 1, note: 'Check' }));
say('This only works for double-stranded DNA. | If A does not equal T, or A does not equal U in RNA, the molecule is single-stranded.', text('If A ≠ T (or A ≠ U), the molecule is **single-stranded**.'));

remember(['Remember. A pairs with T, and C pairs with G. The strands are antiparallel.', "A–T and C–G. One strand runs 5' to 3', the other 3' to 5'."], ['A gene is a length of DNA that codes for one polypeptide or a functional RNA.', '**Gene**: codes for one polypeptide or a functional RNA.'], ['RNA is single-stranded, contains ribose, and has U in place of T.', 'RNA: one strand, ribose, **U** in place of T.']);
