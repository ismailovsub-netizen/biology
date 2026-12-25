// accent #ff9cbd
// use bio.js
// use bio2.js
const G = ['AA', 'Aa', 'AA', 'aa', 'Aa', 'AA', 'Aa', 'AA', 'aa', 'Aa']; // 12 A, 8 a
const pool = (s, y = 45) => s.draw((i, p, o, b) => { let nA = 0, na = 0; return G.map((g, k) => { const x = 58 + (k % 5) * 96, Y = y + (k / 5 | 0) * 74, f = i.q; let t = f < 1 ? `<g opacity="${1 - f}">${geno(b, x, Y, g, 17)}</g>` : ''; if (f > 0) t += [0, 1].map(j => { const A = g[j] === 'A', n = A ? nA++ : 12 + na++, X = 48 + (n % 10) * 45, Z = y + 8 + (n / 10 | 0) * 52; return b.ball(lerp(x + (j ? 15 : -15), X, f), lerp(Y, Z, f), 14 + 2 * f, AL[g[j]]); }).join(''); return t; }).join(''); }, { q: 0 });
title('Population genetics', 'The gene pool');
{ const s = stage(170, { bare: true }), d = pool(s); say('The gene pool. | You will learn how to calculate an allele frequency, and the five conditions for Hardy-Weinberg equilibrium.', d, d.to({ q: 1 }, 3)); }

scene('Alleles in a population');
{ const s = stage(220), d = pool(s, 48);
say('A population is the members of one species that live in the same place at the same time and can breed together.', [d, text('**Population**: members of one species that live in the same place at the same time and can breed together.')]);
  say('Here are ten individuals. | Each one has two alleles of this gene. Blue is capital ~a, and orange is small ~a.', null, [s.label(170, 196, '**A**'.replace(/\*/g, ''), { c: 'b' }), s.label(330, 196, 'a', { c: 'g' })]);
  say('The gene pool is all the alleles of all the individuals in a population.', [d.to({ q: 1 }, 2.2), text('**Gene pool**: all the alleles of all the individuals in a population.')]); }
scene('Allele frequency');
{ const s = stage(130), d = s.draw((i, p, o, b) => Array.from({ length: 20 }, (_, n) => b.ball(35 + (n % 10) * 47.5, 40 + (n / 10 | 0) * 50, 16, n < 12 ? AL.A : AL.a)).join(''));
  say('An allele frequency is the proportion of one allele among all copies of that gene. | It is a number from zero to one.', [d, text('**Allele frequency**: the proportion of one allele among all copies of that gene. It is a number from 0 to 1.')], null);
  say('Divide the copies of the allele by all copies of the gene.', eq('\\text{frequency} = \\frac{\\text{copies of the allele}}{\\text{all copies of the gene}}', { left: 1 }));
  say('Here there are twelve copies of capital ~a among twenty. | The frequency of capital ~a is zero point six.', eq('\\frac{12}{20} = 0.6', { left: 1 }), null); }

scene('Equilibrium');
say('Evolution is a change in the allele frequencies of a population over generations.', text('**Evolution**: a change in the allele frequencies of a population over generations.'));
{ const g = graph({ x: [-1.2, 10.6], y: [-.12, 1.1], h: 270, yt: [.5, 1], names: ['', ''] });
  say('In Hardy-Weinberg equilibrium, the allele frequencies stay constant from generation to generation.', [g.label(10.4, .07, 'generations', { c: 'm', at: 'w', cls: 'sm', gap: 0 }), g.label(.2, 1.06, 'frequency of A', { c: 'm', at: 'e', cls: 'sm', gap: 0 }), g.fn(() => .6, 'h', { a: 0, b: 10, d: 2 }), g.label(5, .7, 'equilibrium', { c: 'h' }), text('**Hardy–Weinberg equilibrium**: a state in which the allele frequencies stay **constant** from generation to generation.')]);
  say('If the frequency changes, the population is evolving.', [g.fn(x => .6 - .4 / (1 + Math.exp(-(x - 5))), 'x', { a: 0, b: 10, d: 2 }), g.label(8.6, .34, 'evolution', { c: 'x' })]); }

scene('The five conditions');
{ const s = stage(230), r = rnd(3), P = Array.from({ length: 70 }, () => [150 + r() * 230, 30 + r() * 165, r() < .6]), d = s.draw((i, p, o, b) => { const t = i.t; let g = `<rect x="135" y="14" width="262" height="200" rx="20" fill="#262040" stroke="${i.k === 4 ? '#ffb454' : '#5a5286'}" stroke-width="2.5"/>`; g += P.map(([x, y, A], k) => { if (i.k === 1 && k >= lerp(70, 8, t)) return ''; if (i.k === 5 && !A && (k % 4)) return `<g opacity="${1 - t}">` + b.ball(x, y, 8, AL.a) + '</g>'; const c = i.k === 3 && k === 30 ? mix(col(AL.A), '#ff7fd1', t) : A ? AL.A : AL.a; return b.ball(x, y, i.k === 3 && k === 30 ? 8 + 7 * t : 8, c); }).join(''); if (i.k === 4) g += [0, 1, 2, 3, 4].map(k => b.ball(lerp(30 + (k % 2) * 34, 170 + k * 22, t), lerp(60 + k * 26, 70 + k * 22, t), 8, AL.a)).join(''); if (i.k === 2) g += sv.path('M200 70L330 70M200 110L330 110M200 150L330 150', '#fff', 2.5, `stroke-dasharray="6 6" opacity="${t}"`) + [70, 110, 150].map(y => b.ball(200, y, 13, AL.A) + b.ball(330, y, 13, AL.A)).join(''); return g; }, { k: 0, t: 0 }), go = k => [d.to({ k }, .05), after(.1, d.to({ t: 0 }, .05)), after(.3, d.to({ t: 1 }, 1.6))];
  say('It exists only if five conditions are met.', d);
  say('One: the population is large. | If it is small, chance changes the frequencies. This is genetic drift.', li('**Large population**. If not: genetic drift.', 1), go(1));
  say('Two: mating is random. | If individuals choose partners by phenotype, the genotype frequencies change.', li('**Random mating**. If not: choice of partner.', 2), go(2));
  say('Three: there is no mutation. | A mutation makes a new allele.', li('**No mutation**. If not: new alleles.', 3), go(3));
  say('Four: there is no migration. | Migration brings alleles in or out. This is gene flow.', li('**No migration**. If not: gene flow.', 4), go(4));
  say('Five: there is no natural selection. | With selection, some genotypes survive better.', li('**No natural selection**. If not: some genotypes survive better.', 5), go(5)); }
scene('What it tells you');
say('Real populations rarely meet all five conditions.', text('Real populations rarely meet all five conditions.'));
say('If the frequencies change, at least one condition is not met.', text('If the frequencies change, **at least one condition is not met**.'));

scene('Common mistake');
say('Do not write that individuals evolve.', wrong('\\text{Individuals evolve.}'));
say('The alleles of an individual do not change to fit the environment. | Populations evolve.', null, text('The alleles of an individual do not change to fit the environment. **Populations** evolve.'));

exam('Based on Bac 2023, section 1, question f', 'Name four conditions for Hardy–Weinberg equilibrium. (4)', 'Exam question. Name four conditions for Hardy-Weinberg equilibrium.');
say('Any four of the five, one mark each. Large population. | Random mating. | No mutation. | No migration. | No natural selection.', li('Large population'), li('Random mating'), li('No mutation'), li('No migration'), li('No natural selection'));
exam('Pre-Bac style', 'Over 50 years an allele falls from 0.30 to 0.12 in a large, isolated population. What can you conclude? (2)', 'A second question. Over fifty years, an allele falls from zero point three to zero point one two, in a large, isolated population. What can you conclude?');
say('One: the frequency changed, so the population is not in equilibrium. It is evolving.', li('The frequency changed: the population is **not in equilibrium**. It is evolving.', 1));
say('Two: the population is large, so there is little drift. It is isolated, so there is no migration. | Selection against the allele is likely.', li('Large: little drift. Isolated: no migration.', 2), text('So **selection against the allele** is likely.'));

remember(['Remember. Frequency equals copies of the allele divided by all copies of the gene.', 'frequency $= \\frac{\\text{copies of the allele}}{\\text{all copies}}$'], ['Evolution is a change in allele frequencies.', '**Evolution**: a change in allele frequencies.'], ['Equilibrium needs a large population, random mating, no mutation, no migration and no selection.', 'Large, random mating, **no** mutation, **no** migration, **no** selection.']);
