// accent #ff9cbd
// use bio.js
// use bio2.js
// the square of the four combinations: sides p and q
const SQ = (s, o = {}) => { const X = o.x ?? 130, Y = o.y ?? 60, W = o.w ?? 260; return s.draw((i, _, __, b) => { const a = W * i.pp, c = W - a, R = (x, y, w, h, C, t, op) => op <= 0 ? '' : `<g opacity="${op}"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${b.fill(C, 'v')}" stroke="#14101f" stroke-width="3"/>` + (w > 36 && h > 26 ? txt(x + w / 2, y + h / 2 + 8, t, 24, '#14101f') : '') + '</g>'; return R(X, Y, a, a, AL.A, 'AA', i.a) + R(X + a, Y, c, a, '#b9a7ff', 'Aa', i.h) + R(X, Y + a, a, c, '#b9a7ff', 'Aa', i.h) + R(X + a, Y + a, c, c, AL.a, 'aa', i.r) + (i.s ? `<g opacity="${i.s}">` + b.ball(X + a / 2, Y - 26, 13, AL.A) + b.ball(X + a + c / 2, Y - 26, 13, AL.a) + b.ball(X - 26, Y + a / 2, 13, AL.A) + b.ball(X - 26, Y + a + c / 2, 13, AL.a) + txt(X + a / 2 + 28, Y - 19, 'p', 21, AL.A) + txt(X + a + c / 2 + 28, Y - 19, 'q', 21, AL.a) + txt(X - 60, Y + a / 2 + 7, 'p', 21, AL.A) + txt(X - 60, Y + a + c / 2 + 7, 'q', 21, AL.a) + '</g>' : ''); }, { pp: o.p ?? .7, a: o.on ?? 0, h: o.on ?? 0, r: o.on ?? 0, s: o.on ?? 0 }); };
title('Population genetics', 'The two equations');
{ const s = stage(300, { bare: true }), d = SQ(s, { on: 1, p: .3, y: 40, w: 245 }); say('The two Hardy-Weinberg equations. | You will learn what p and q are, where the equations come from, and how to calculate every genotype frequency.', d, d.to({ pp: .7 }, 3)); }

scene('p and q');
{ const s = stage(130), d = s.draw((i, p, o, b) => Array.from({ length: 20 }, (_, n) => b.ball(35 + (n % 10) * 47.5, 40 + (n / 10 | 0) * 50, 16, n < 14 ? AL.A : AL.a)).join(''));
  say('A gene has two alleles in a population: capital ~a, which is dominant, and small ~a, which is recessive.', [d, text('Two alleles: **A** (dominant) and **a** (recessive).')]);
  say('p is the frequency of the dominant allele. | q is the frequency of the recessive allele.', text('**p**: the frequency of the **dominant** allele A.'), text('**q**: the frequency of the **recessive** allele a.'));
  say('There are only two alleles, so together they make up all the copies. | p plus q equals one.', null, eq('p + q = 1', { left: 1 }));
  say('Here p is zero point seven, and q is zero point three.', eq('0.7 + 0.3 = 1', { left: 1 })); }

scene('Genotype frequencies');
{ const s = stage(340), d = SQ(s, { y: 62, w: 262, x: 140 });
  say('Each individual gets one allele from each parent. | The top shows the allele from one parent, and the side shows the allele from the other.', d, d.to({ s: 1 }, .6));
  say('With random mating, the probabilities are multiplied. | p times p gives p squared: this is the frequency of the genotype with two dominant alleles.', null, [d.to({ a: 1 }, .7), eq('p^2 \\;\\text{: AA, homozygous dominant}', { left: 1 })]);
  say('q times q gives q squared, the homozygous recessive genotype.', [d.to({ r: 1 }, .7), eq('q^2 \\;\\text{: aa, homozygous recessive}', { left: 1 })]);
  say('There are two ways to be heterozygous: | the dominant allele comes from the mother, or it comes from the father. So the frequency is two p q.', null, [d.to({ h: 1 }, .7), eq('2pq \\;\\text{: Aa, heterozygous}', { left: 1 })]);
  say('Together, these genotypes are the whole population, so the sum is one.', eq('p^2 + 2pq + q^2 = 1', { left: 1 })); }
scene('Carriers');
say('A carrier is a person with one recessive disease allele, who does not have the disease.', text('**Carrier**: a person with one recessive disease allele (Aa) who does **not** have the disease.'));
say('The frequency of carriers is two p q.', eq('\\text{carriers} = 2pq', { left: 1 }));

scene('The graph');
{ const g = graph({ x: [-.09, 1.06], y: [-.1, 1.1], h: 400, xt: [.25, .5, .75, 1], yt: [.5, 1], names: ['', ''] });
  say('This graph shows the genotype frequencies for each value of p.', [g.label(1.04, .06, 'p', { c: 'm', at: 'w', gap: 0 }), g.label(.03, 1.07, 'genotype frequency', { c: 'm', at: 'e', cls: 'sm', gap: 0 })]);
  say('When p is small, most individuals are homozygous recessive. | When p is large, most are homozygous dominant.', [g.fn(x => (1 - x) ** 2, 'g', { a: 0, b: 1 }), g.label(.13, .87, '$q^2$ (aa)', { c: 'g', at: 'e' })], [g.fn(x => x * x, 'b', { a: 0, b: 1 }), g.label(.87, .87, '$p^2$ (AA)', { c: 'b', at: 'w' })]);
  say('Heterozygotes are most frequent when p is zero point five. | Then two p q is zero point five.', g.fn(x => 2 * x * (1 - x), 'x', { a: 0, b: 1 }), [g.dot(.5, .5, '$2pq$ (Aa)', { c: 'x', at: 'n' }), g.seg(.5, 0, .5, .5, { dash: 1, c: 'm' })]);
  say('If a recessive allele is rare, most copies of it are in carriers, not in affected people.', text('If a recessive allele is rare, most copies of it are in **carriers**, not in affected people.')); }

scene('Common mistake');
say('Do not mix alleles and people.', wrong('\\text{9 % are affected, so } q = 0.09'.replace('%', '\\%')));
say('q is a frequency of alleles. | q squared is the frequency of people with the recessive genotype.', text('**q**: a frequency of alleles.'), text('**q²**: the frequency of people with aa.'));
say('Nine percent are affected means that q squared is zero point zero nine. So q is zero point three.', eq('q^2 = 0.09 \\quad\\Rightarrow\\quad q = 0.3', { left: 1 }));

exam('Pre-Bac style', 'In a population p = 0.7. Find all genotype frequencies. (4)', 'Exam question. In a population, p equals zero point seven. Find all genotype frequencies.');
say('One: find q. | One minus zero point seven is zero point three.', li('Find q:', 1), eq('q = 1 - 0.7 = 0.3', { left: 1 }));
say('Two: homozygous dominant. | p squared is zero point four nine.', li('Homozygous dominant:', 2), eq('p^2 = 0.7^2 = 0.49', { left: 1 }));
say('Three: heterozygous. | Two times zero point seven times zero point three is zero point four two.', li('Heterozygous:', 3), eq('2pq = 2 \\times 0.7 \\times 0.3 = 0.42', { left: 1 }));
say('Four: homozygous recessive. | q squared is zero point zero nine.', li('Homozygous recessive:', 4), eq('q^2 = 0.3^2 = 0.09', { left: 1 }));
say('Five: check the sum. | It is one, so the values fit together.', li('Check the sum:', 5), eq('0.49 + 0.42 + 0.09 = 1', { left: 1 }));

remember(['Remember. For alleles: p plus q equals one.', 'Alleles: $p + q = 1$'], ['For genotypes: p squared, plus two p q, plus q squared, equals one.', 'Genotypes: $p^2 + 2pq + q^2 = 1$'], ['Two p q is the frequency of heterozygotes, also called carriers.', '$2pq$: heterozygotes (**carriers**)']);
