// accent #ff9cbd
// use bio.js
// use bio2.js
const PINK = ['#ff5f6d', '#ffa3bd', '#f3efff'], RE = [50, 20, 30], EX = [36, 48, 16];
const field = s => s.draw((i, p, o, b) => Array.from({ length: 50 }, (_, k) => { const f = i.q, c = (A, n) => n < A[0] ? 0 : n < A[0] + A[1] ? 1 : 2, a = c(RE, k * 2), e = c(EX, k * 2); return flower(b, 27 + (k % 10) * 49.5, 28 + (k / 10 | 0) * 42, 15, mix(PINK[a], PINK[e], f)); }).join(''), { q: 0 });
const bars = (s, y0) => s.draw((i, p, o, b) => RE.map((v, k) => { const x = 45 + k * 155, h = 3; return `<rect x="${x}" y="${y0 - v * h * i.r}" width="50" height="${v * h * i.r}" rx="6" fill="${b.fill(PINK[k], 'v')}"/>` + (i.r > .9 ? txt(x + 25, y0 - v * h - 9, v, 21) : '') + `<rect x="${x + 58}" y="${y0 - EX[k] * h * i.x}" width="50" height="${EX[k] * h * i.x}" rx="6" fill="${PINK[k]}" fill-opacity=".22" stroke="${PINK[k]}" stroke-width="2.5" stroke-dasharray="6 5"/>` + (i.x > .9 ? txt(x + 83, y0 - EX[k] * h - 9, EX[k], 21, '#cfc9e6') : ''); }).join('') + sv.path(`M20 ${y0}H480`, '#cfc9e6', 2), { r: 1, x: 0 });
title('Population genetics', 'Is the population evolving?');
{ const s = stage(230, { bare: true }), d = field(s); say('Is the population evolving? | You will learn how to count alleles, calculate the expected numbers, and compare them with the real numbers.', d); }

scene('The idea');
say('If a population is in equilibrium, the genotype frequencies are p squared, two p q and q squared.', text('In equilibrium the genotype frequencies are $p^2$, $2pq$ and $q^2$.'));
say('If the real numbers are very different, at least one condition is not met.', text('If the real numbers are **very different**, at least one condition is not met.'));

scene('Step 1: count the alleles');
{ const s = stage(200), d = s.draw((i, p, o, b) => ['AA', 'Aa', 'aa'].map((g, k) => geno(b, 90 + k * 160, 70, g, 24)).join(''));
  say('When all three genotypes can be told apart, count the alleles directly.', [d, s.label(90, 135, 'AA'), s.label(250, 135, 'Aa'), s.label(410, 135, 'aa')]);
  say('The homozygous dominant genotype has two copies of capital ~a. | The heterozygous genotype has one. | The homozygous recessive genotype has none.', s.label(90, 168, '2 copies of A', { c: 'b', cls: 'sm' }), s.label(250, 168, '1 copy', { c: 'b', cls: 'sm' }), s.label(410, 168, '0 copies', { c: 'b', cls: 'sm' }));
  say('Each individual has two alleles. So with N individuals there are two N alleles in total.', text('N individuals have **2N** alleles in total.'));
  say('This gives the formula for p. | Two times the number of homozygous dominant, plus the number of heterozygous, divided by two N.', null, eq('p = \\frac{2 \\times \\text{AA} + \\text{Aa}}{2 \\times N}', { left: 1 }));
  say('In this formula, the genotypes stand for numbers of individuals.', text('AA and Aa are the **numbers** of individuals.')); }

scene('Step 2: compare');
say('One: calculate p and q from the count.', li('Calculate p and q from the count.', 1));
say('Two: calculate the expected numbers. | p squared times N, two p q times N, and q squared times N.', li('Calculate the expected numbers:', 2), eq('p^2 N \\qquad 2pq\\,N \\qquad q^2 N', { left: 1 }));
say('Three: compare them with the real numbers.', li('Compare them with the real numbers.', 3));
say('Almost equal: there is no sign of evolution for this gene. | Very different: the population is not in equilibrium.', text('**Almost equal**: no sign of evolution for this gene.'), text('**Very different**: not in equilibrium.'));

{ const h = 'In 100 flowers 50 are red (RR), 20 pink (Rr) and 30 white (rr). Is the population in equilibrium? (5)'; exam('Pre-Bac style', h, 'Exam question. In one hundred flowers, fifty are red, twenty are pink, and thirty are white. Is the population in equilibrium?'); }
say('One: count the alleles. | Two times fifty, plus twenty, divided by two hundred. p is zero point six.', li('Count the alleles:', 1), eq('p = \\frac{2 \\times 50 + 20}{2 \\times 100} = 0.6', { left: 1 }));
say('q is one minus p: zero point four.', eq('q = 1 - 0.6 = 0.4', { left: 1 }));
say('Two: the expected red flowers. | p squared times one hundred is thirty-six.', li('Expected RR:', 2), eq('0.6^2 \\times 100 = 36', { left: 1 }));
say('Three: the expected pink flowers. | Two times zero point six times zero point four, times one hundred, is forty-eight.', li('Expected Rr:', 3), eq('2 \\times 0.6 \\times 0.4 \\times 100 = 48', { left: 1 }));
say('Four: the expected white flowers. | q squared times one hundred is sixteen.', li('Expected rr:', 4), eq('0.4^2 \\times 100 = 16', { left: 1 }));
scene('Step 5: compare');
{ const s = stage(240), d = bars(s, 190);
  say('Five: compare. The filled bars are the real numbers: | fifty, twenty and thirty.', [d, s.label(98, 215, 'RR'), s.label(253, 215, 'Rr'), s.label(408, 215, 'rr')], null);
  say('The dashed bars are the expected numbers: | thirty-six, forty-eight and sixteen.', d.to({ x: 1 }, 1.2), null);
  say('So the population is not in equilibrium. | There are far fewer heterozygotes than expected: twenty instead of forty-eight.', text('**No, it is not in equilibrium.**'), text('There are far fewer heterozygotes than expected: 20 instead of 48.'));
  say('Mating may not be random, | or heterozygotes may survive less well.', li('Mating may not be random.'), li('Heterozygotes may survive less well.')); }

scene('Common mistake');
say('Do not find q from a square root here.', wrong('q = \\sqrt{0.30}'));
say('The square root method assumes equilibrium, and equilibrium is what you want to test.', text('The square root method **assumes** equilibrium. That is what you want to test.'));
say('Count the alleles.', text('**Count the alleles.**'));

exam('Pre-Bac style', 'Of 50 animals 20 are AA, 20 are Aa and 10 are aa. Find p and the expected number of heterozygotes. (3)', 'A second question. Of fifty animals, twenty are homozygous dominant, twenty are heterozygous, and ten are homozygous recessive. Find p, and the expected number of heterozygotes.');
say('Count the alleles. | Two times twenty, plus twenty, divided by one hundred, is zero point six.', null, eq('p = \\frac{2 \\times 20 + 20}{2 \\times 50} = 0.6', { left: 1 }));
say('q is zero point four.', eq('q = 1 - 0.6 = 0.4', { left: 1 }));
say('Two p q times N: | zero point four eight times fifty is twenty-four.', eq('2pq = 2 \\times 0.6 \\times 0.4 = 0.48', { left: 1 }), eq('0.48 \\times 50 = 24', { left: 1 }));
say('Twenty-four heterozygotes are expected. The real number is twenty.', text('**24 heterozygotes are expected.** The real number is 20.'));

remember(['Remember. Count the alleles to find p. Do not use a square root.', 'Find p by **counting**: $p = \\frac{2\\text{AA} + \\text{Aa}}{2N}$'], ['Expected numbers are p squared, two p q and q squared, each times N.', 'Expected: $p^2N$, $2pqN$, $q^2N$'], ['A large difference means that at least one condition is not met.', 'Large difference: **not in equilibrium**.']);
