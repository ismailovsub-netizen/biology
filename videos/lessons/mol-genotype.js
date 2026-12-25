// accent #ff9cbd
// use bio.js
// use bio2.js
const HA = "Hᴬ", HS = "Hˢ";
title('Molecular techniques', 'Genotypes and DNA profiles');
{ const s = stage(330, { bare: true }), g = gel(s, [['', [[500, 1, 'b']]], ['', [[500, .6, 'b'], [300, .6, 'f'], [200, .6, 'f']]], ['', [[300, 1, 'f'], [200, 1, 'f']]]], { names: 0, max: 700, min: 140 }); say('Genotypes and DNA profiles. | You will learn how to find the alleles of a person from the bands on a gel, and how DNA profiles identify people.', g, g.run(3)); }

scene('Cutting DNA at one site');
{ const s = stage(330), bar = (y, x, w, c) => `<rect x="${x}" y="${y - 13}" width="${w}" height="26" rx="6" fill="${c}"/>`;
  const A = s.draw((i, p, o, b) => bar(90, 60 - 12 * i.cut, 228, b.fill('#ff9cbd', 'v')) + bar(90, 288 + 12 * i.cut, 152, b.fill('#ff9cbd', 'v')) + `<rect x="${274}" y="72" width="28" height="36" rx="5" fill="#ffb454" opacity="${1 - i.cut}"/>`, { cut: 0 }), B = s.draw((i, p, o, b) => bar(235, 60, 380, b.fill('#79c0ff', 'v')) + `<rect x="274" y="217" width="28" height="36" rx="5" fill="#8f86b8"/>`), E = s.pol(288, 36, { rx: 34, ry: 26, c: '#5fdc92', op: .95, label: 'enzyme', lc: '#14101f', ly: 0 });
  say('A genotype is the two alleles that a person has for a gene.', text('**Genotype**: the two alleles that a person has for a gene.'));
  say('A restriction enzyme cuts DNA at one specific short sequence. | This sequence is its recognition site.', [A, s.label(52, 90, HA, { c: 'f', at: 'w', gap: 2 }), text('**Restriction enzyme**: cuts DNA at one specific short sequence, its **recognition site**.')], [s.label(288, 130, 'recognition site', { c: 'g', cls: 'sm' })]);
  say('This is the sickle cell test. The normal allele has the site, | so the enzyme cuts it into two fragments: three hundred and two hundred base pairs.', E, [E.to({ y: 66 }, .6), after(.6, A.to({ cut: 1 }, .7)), after(1.2, [E.off(), s.label(162, 60, '300 bp', { c: 'f', cls: 'sm' }), s.label(376, 60, '200 bp', { c: 'f', cls: 'sm' })])]);
  say('The sickle allele has a mutation in this site. | The enzyme does not recognise it and does not cut. The fragment stays whole: five hundred base pairs.', [B, s.label(52, 235, HS, { c: 'b', at: 'w', gap: 2 }), s.label(288, 275, 'changed site', { c: 'm', cls: 'sm' })], [s.label(150, 205, '500 bp', { c: 'b', cls: 'sm' }), text('So the two alleles give **fragments of different sizes**.')]); }

scene('Sickle cell on a gel');
{ const s = stage(330), a = [300, 1, 'f'], b = [200, 1, 'f'], g = gel(s, [['HᴬHᴬ', [a, b]], ['HᴬHˢ', [[500, .55, 'b'], [300, .55, 'f'], [200, .55, 'f']]], ['HˢHˢ', [[500, 1, 'b']]]], { max: 700, min: 140 });
  say('Now separate the fragments on a gel.', [g, g.run(2.5), after(2, g.sizes([500, 300, 200]))]);
  say('Bands of one allele only: the person is homozygous. | Two normal alleles give three hundred and two hundred.', li('Bands of **one** allele only: **homozygous**'), g.show(0));
  say('Two sickle alleles give only five hundred.', g.show(2));
  say('Bands of both alleles: the person is heterozygous, a carrier.', [g.show(1), li('Bands of **both** alleles: **heterozygous** (carrier)')]); }

scene('DNA profiles');
{ const s = stage(230), rep = (y, n, c) => s.draw((i, p, o, b) => `<rect x="20" y="${y - 5}" width="460" height="10" rx="5" fill="#5b4fa8"/>` + Array.from({ length: n }, (_, k) => `<rect x="${110 + k * 34}" y="${y - 16}" width="31" height="32" rx="5" fill="${b.fill(c, 'v')}"/>` + b.txt(125.5 + k * 34, y, 'GATA', '#14101f', 11.5)).join(''));
  say('Short tandem repeats are short sequences that are repeated many times, one after another, in non-coding DNA.', [rep(60, 4, '#ff9cbd'), text('**Short tandem repeats**: a short sequence repeated many times, in non-coding DNA.')]);
  say('The number of repeats at each place differs between people. | Here one allele has four repeats, and the other has eight.', li('The **number of repeats** differs between people.', 1), [rep(155, 8, '#79c0ff'), s.label(178, 98, '4 repeats: shorter', { c: 'f', cls: 'sm' }), s.label(246, 193, '8 repeats: longer', { c: 'b', cls: 'sm' })]);
  say('PCR copies several of these places.', li('PCR copies several of these places.', 2));
  say('The products have different lengths, so they separate on a gel.', li('The products have different **lengths**: they separate on a gel.', 3));
  say('The pattern of bands is the DNA profile. | Only identical twins have the same one.', li('The pattern of bands is the **DNA profile**. Only identical twins share it.', 4), null); }

scene('Common mistake');
say('A match does not prove that a person is the father, or was at a crime scene.', wrong('\\text{A match proves it.}'));
say('A band that does not fit can exclude a person. | A match makes it very likely, but never certain.', text('A missing band can **exclude** a person.'), text('A match makes it **very likely**, never certain.'));

scene('Exam question');
question('Pre-Bac style', 'Hᴬ gives bands at 300 and 200 bp, and Hˢ one at 500 bp. Both parents show 500, 300 and 200 bp. Find their genotype and the probability that a child has HˢHˢ. (4)').el.style.opacity = 1;
{ const t = table([['', HA, HS], [HA, 'HᴬHᴬ', 'HᴬHˢ'], [HS, 'HᴬHˢ', 'HˢHˢ']], { board: 1 });
  say('Exam question. The normal allele gives bands at three hundred and two hundred, and the sickle allele gives one at five hundred. | Both parents show all three bands. | Find their genotype, and the probability that a child has two sickle alleles.', null, null, null);
  say('One: the parents have the bands of both alleles, so both are heterozygous.', li('Both parents have the bands of both alleles: both are **heterozygous**, HᴬHˢ.', 1));
  say('Two: cross them. | Each parent gives one of the two alleles, with equal probability.', li('Cross them.', 2), [t.in, t.row(0), after(.6, t.row(1)), after(1.2, t.row(2))]);
  say('Three: one of the four boxes has two sickle alleles.', t.hot(2, 2));
  say('So the probability is one quarter, or twenty-five percent, for each child.', answer('P = \\frac{1}{4} = 25\\,\\%')); }

scene('Exam question');
{ question('Pre-Bac style', 'Use the DNA profiles to decide which man can be the father. (3)').el.style.opacity = 1; const s = stage(320), M = [820, 410, 150], F = [640, 330, 120], c = (l, k) => l.map(v => [v, 1, k]), g = gel(s, [['mother', c(M, 'f')], ['child', [...c(M, 'f'), ...c(F, 'g')]], ['man 1', [[640, 1, 'g'], [480, 1], [230, 1], [120, 1, 'g']]], ['man 2', [[720, 1], [640, 1, 'g'], [330, 1, 'g'], [190, 1], [120, 1, 'g']]]], { h: 262, max: 1000, min: 105 });
  say('A second question. Use the DNA profiles to decide which man can be the father.', [g, g.run(2.5)]);
  say('One: find the bands of the child that match the mother. | Eight hundred twenty, four hundred ten and one hundred fifty.', null, [M.map(v => g.frame(1, v, 'f')), li('Bands from the mother: 820, 410, 150 bp', 1)]);
  say('Two: the other bands must come from the father. | Six hundred forty, three hundred thirty and one hundred twenty.', null, [F.map(v => g.frame(1, v, 'g')), li('Bands from the father: 640, 330, 120 bp', 2)]);
  say('Three: man one has no band at three hundred thirty, so he is excluded.', [g.frame(2, 330, 'x'), li('Man 1 has no band at 330 bp: **excluded**.', 3)]);
  say('Man two has all three bands. He is very probably the father.', [F.map(v => g.frame(3, v, 'h')), text('Man 2 has all three: **very probably the father**.')]); }

remember(['Remember. A mutation can remove a cutting site, so the two alleles give fragments of different sizes.', 'A mutation can remove a **cutting site**: the alleles give different sizes.'], ['Bands of one allele: homozygous. Bands of both alleles: heterozygous.', 'One allele: **homozygous**. Both: **heterozygous**.'], ['In a DNA profile, every band of a child comes from the mother or the father.', 'Each band of a child comes from the **mother or the father**.']);
