// accent #ff9cbd
// use bio.js
const MM = 'AUGUUUCAAGAUUAA';
title('Protein synthesis', 'Translation');
{ const s = stage(340, { bare: true }), r = ribosome(s, 'AUGUUUCAA', 270); r.R.big = 1; r.R.bigy = 0;
  say('Translation. | You will learn how a ribosome uses mRNA to build a polypeptide, stage by stage.', [r.small, r.mrna, after(.4, r.met)], r.next()); }

scene('What translation is');
{ const s = stage(350), r = ribosome(s, 'AUGUUUCAA', 262); r.R.big = 1; r.R.bigy = 0;
  say('Translation is making a polypeptide from the codons of an mRNA.', [r.small, r.mrna, text('**Translation**: making a polypeptide from the codons of an mRNA.')]);
  say('It happens on a ribosome in the cytoplasm. | The ribosome has a small subunit, | and a large subunit.', text('Place: a **ribosome** in the cytoplasm'), s.label(250, 334, 'small subunit', { c: '#8fd3ea', cls: 'sm' }), s.label(428, 42, 'large subunit', { c: '#a9b4ff', cls: 'sm' }));
  say('It has three sites. | New amino acids enter at the A site. | The growing chain is held at the P site. | Empty tRNAs leave from the E site.', null, text('**A site**: a new amino acid enters'), text('**P site**: holds the growing chain'), text('**E site**: the empty tRNA leaves')); }

scene('The tRNA');
{ const s = stage(340), t = s.trna(170, 275, 'GUU', 'Gln', { s: 1.35, w: 32 }), m = s.strand(127, 322, 'CAA', { up: true, w: 43, h: 34 });
  say('Each tRNA carries one amino acid at one end. | At the other end it has an anticodon.', [t, s.label(205, 86, 'amino acid', { at: 'e', c: 'g' })], s.label(238, 250, 'anticodon', { at: 'e', c: 'h' }));
  say('The anticodon is three bases, complementary to one codon.', [m, s.label(226, 305, 'codon on the mRNA', { at: 'e', c: 'f' }), text('**Anticodon**: three bases on a tRNA, complementary to one codon.')]);
  say('The codon here is CAA, | so the anticodon is GUU, | and this tRNA carries glutamine, Gln. Each tRNA carries only the amino acid of its codon.', null, text(`Codon ${nt('CAA')}, anticodon ${nt('GUU')}, amino acid ${aaT('Gln')}`), null); }

scene('1. Initiation');
{ const s = stage(400), r = ribosome(s, MM);
  say('Stage one: initiation. | The small subunit binds the mRNA and finds the start codon, AUG.', null, [r.mrna, r.small, li('The **small subunit** binds the mRNA and finds **AUG**.', 1), after(.8, s.hi(r.M, 0, 3, 'h'))]);
  say('The tRNA with the anticodon UAC binds to it. | It carries methionine, Met.', [s.hi(r.M, 0, 0), r.met, li('The tRNA with anticodon UAC brings **Met**.', 2)], r.C.pulse());
  say('Then the large subunit joins. The ribosome is complete.', [r.large, li('The **large subunit** joins.', 3)]); }
scene('2. Elongation');
{ const s = stage(400), r = ribosome(s, MM); [r.R, r.M, r.t[0]].forEach(i => { i.p = 1; }); Object.assign(r.R, { big: 1, bigy: 0 }); Object.assign(r.t[0], { x: 250, y: 277, o: 1, has: 0 }); r.C.o = 1; s.redraw();
  say('Stage two: elongation. | A tRNA with the matching anticodon enters the A site.', null, [r.bring(), li('A tRNA with the matching anticodon enters the **A site**.', 1)]);
  say('A peptide bond forms between its amino acid and the chain.', [after(.4, r.bond()), li('A **peptide bond** forms.', 2)]);
  say('The ribosome moves along the mRNA by one codon, from five prime to three prime. | The empty tRNA leaves.', [r.move(), li("The ribosome moves **one codon**, 5'&nbsp;to&nbsp;3'.", 3)], li('The empty tRNA leaves.', 4));
  say('This repeats for every codon. | The next tRNA enters, | the bond forms, | and the ribosome moves.', null, r.bring(), r.bond(), r.move());
  say('And once more. | The chain becomes one amino acid longer at each step.', r.next(), null);
  say('A peptide bond is the covalent bond between two amino acids. It forms by condensation, which releases water.', text('**Peptide bond**: covalent bond between two amino acids. It forms by condensation, which releases water.')); }
scene('3. Termination');
{ const s = stage(400), r = ribosome(s, MM); [r.R, r.M, r.t[3]].forEach(i => { i.p = 1; }); r.bring(); r.bring(); r.bring(); Object.assign(r.R, { big: 1, bigy: 0 }); r.M.x = 218 - 288; Object.assign(r.t[3], { x: 250, y: 277, o: 1, has: 0 }); Object.assign(r.C, { o: 1, n: 4 }); s.redraw(); const f = s.pol(560, 120, { rx: 36, ry: 74, c: '#ff7f76', op: .85, seed: 5, label: '', o: 1 });
  say('Stage three: termination. | The ribosome reaches a stop codon. | No tRNA matches it.', null, [s.hi(r.M, 12, 15, 'x'), li('A **stop codon** is reached. No tRNA matches it.', 1)], null);
  say('A protein called a release factor binds in the A site.', [f, f.to({ x: 346, y: 208 }, 1.2), li('A **release factor** binds.', 2)]);
  say('The polypeptide is released, | and the two subunits separate.', [r.release(), li('The polypeptide is **released**.', 3)], [r.apart, f.to({ o: 0 }, .8)]); }

scene('From DNA to amino acid');
{ const t = table([['Transcribed DNA', nt('TAC'), nt('AAA'), nt('GTT')], ['mRNA codon', nt('AUG'), nt('UUU'), nt('CAA')], ['tRNA anticodon', nt('UAC'), nt('AAA'), nt('GUU')], ['Amino acid', aaT('Met'), aaT('Phe'), aaT('Gln')]], { size: 20 }); t.el.classList.add('sm');
  say('Follow three triplets from DNA to amino acid. | This is the transcribed strand.', null, t.row(0));
  say('The mRNA codons are complementary to it.', t.row(1));
  say('The anticodons are complementary to the codons.', t.row(2));
  say('The codons, not the anticodons, give the amino acids in the table.', t.row(3));
  say('The anticodon has the same letters as the transcribed DNA, with U in place of T.', [[0, 2].map(i => [1, 2, 3].map(j => t.hot(i, j))), text('Anticodon = transcribed DNA, with **U** in place of T.')]);
  say('Often several ribosomes translate one mRNA at the same time. This is called a polysome. | It makes many copies of the protein quickly.', text('**Polysome**: several ribosomes translate one mRNA at the same time.'), null); }

scene('Common mistake');
say('Do not write that tRNA makes amino acids.', wrong('\\text{tRNA makes amino acids.}'));
say('tRNA carries amino acids. | The peptide bonds form in the ribosome.', text('tRNA **carries** amino acids. The ribosome joins them.'), null);
say('And look up the codon in the table, never the anticodon.', text('Look up the **codon**, never the anticodon.'));

const Q = `The transcribed strand is ${nt('CAC TTG GAA TGA')}, from 3' to 5'. In a mutant, the third triplet is ${nt('GCA')}. Give both amino acid sequences. (3)`, QS = 'Based on Bac 2023, section 1, question c, and Bac 2024, section 2, question a';
exam(QS, Q, "Exam question. The transcribed strand is given, from three prime to five prime. In a mutant, the third triplet is GCA. Give both amino acid sequences.");
{ const t = table([["DNA 3'", ...'CAC TTG GAA TGA'.split(' ').map(nt)], ["mRNA 5'", ...'GUG AAC CUU ACU'.split(' ').map(nt)], ['Normal', ...'Val Asn Leu Thr'.split(' ').map(aaT)]], { size: 19, board: 1 }); t.el.classList.add('sm');
  say('First write the DNA in triplets. | Then write the complementary mRNA. This line earns a mark, so show it.', [t.in, t.row(0)], t.row(1));
  say('Use the codon table. | GUG is Val, | AAC is Asn, | CUU is Leu, | ACU is Thr.', t.cell(2, 0), t.cell(2, 1), t.cell(2, 2), t.cell(2, 3), t.cell(2, 4)); }
{ const t = table([['Mutant DNA', ...'CAC TTG GCA TGA'.split(' ').map(nt)], ['mRNA', ...'GUG AAC CGU ACU'.split(' ').map(nt)], ['Mutant', ...'Val Asn Arg Thr'.split(' ').map(aaT)]], { size: 19, board: 1 }); t.el.classList.add('sm');
  say('In the mutant, the third triplet, GCA, | gives the codon CGU, | which is Arg. | The other three amino acids stay the same.', [t.in, t.row(0), after(.5, t.hot(0, 3))], [t.row(1), after(.5, t.hot(1, 3))], [t.cell(2, 0), t.cell(2, 3), t.hot(2, 3)], [t.cell(2, 1), t.cell(2, 2), t.cell(2, 4)]); }
say('So leucine is replaced by arginine.', text(`Normal: ${aaT('Val Asn Leu Thr')}`), );
say('Write both sequences as your answer.', text(`Mutant: ${aaT('Val Asn Arg Thr')}`));

scene('A second exam question');
{ question('Based on Bac 2025, section 1, question b', 'An antibiotic covers the A site of the bacterial ribosome. Explain how it stops translation. (2)').el.style.opacity = 1; const s = stage(260), r = ribosome(s, 'AUGUUUCAA', 214); s.el.style.zoom = 1; Object.assign(r.R, { p: 1, big: 1, bigy: 0 }); r.M.p = 1; Object.assign(r.t[0], { x: 250, y: 179, o: 1, has: 0 }); r.C.o = 1; r.C.yy = 40; s.redraw(); const ab = s.box(303, 60, 86, 112, { c: 'x', solid: 1, r: 18, label: 'antibiotic', lc: '#14101f', cls: 'sm' });
  say('An antibiotic covers the A site of the bacterial ribosome. Explain how it stops translation.', ab);
  say('A tRNA with its amino acid cannot enter the A site and pair with the codon.', [r.t[1].to({ o: 1, x: 456, y: 180 }, 1), li('A tRNA cannot enter the **A site** and pair with the codon.', 1)]);
  say('So no amino acid is added to the chain. Elongation stops, and the protein is not made.', li('No amino acid is added. **Elongation stops** and the protein is not made.', 2)); }

remember(['Remember the three stages. Initiation: the ribosome assembles at AUG with Met.', '**Initiation**: the ribosome assembles at AUG with Met.'], ['Elongation: a tRNA enters, a peptide bond forms, and the ribosome moves one codon.', '**Elongation**: tRNA enters, peptide bond forms, ribosome moves one codon.'], ['Termination: at a stop codon, a release factor binds and the polypeptide is released.', '**Termination**: stop codon, release factor, polypeptide released.']);
