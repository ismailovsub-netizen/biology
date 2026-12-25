// accent #ff9cbd
// use bio.js
// use bio2.js
// beetles on brown ground. t 0: before, 1: many green ones eaten, 2: next generation
const GR = '#5fdc92', BR = '#b07a4a', bugs = (s, o = {}) => { const r = rnd(8), P = Array.from({ length: 21 }, (_, k) => [45 + (k % 7) * 68 + (r() - .5) * 14, 48 + (k / 7 | 0) * 68 + (r() - .5) * 12]), br = [3, 8, 12, 17], eat = [0, 1, 4, 6, 7, 9, 10, 13, 14, 15, 18, 20]; return s.draw((i, p, q, b) => `<rect x="-20" y="0" width="540" height="${o.h || 240}" fill="#5b4330"/>` + P.map(([x, y], k) => { const B = br.includes(k), e = eat.includes(k), u = e ? Math.max(0, 1 - i.eat) : 1, n = e ? i.next : 0, c = e ? (eat.indexOf(k) % 6 === 5 ? GR : BR) : B ? BR : GR; return (u ? `<g opacity="${u}">${beetle(b, x, y, 1, c === GR || e ? (B ? BR : GR) : c)}</g>` : '') + (n ? `<g opacity="${n}">${beetle(b, x, y, .4 + .6 * n, c)}</g>` : ''); }).join('') + (i.bird > 0 && i.bird < 1 ? bird(b, lerp(-70, 570, i.bird), 70 + 70 * Math.sin(i.bird * 9), 1.25, '#cfc9e6') : ''), { eat: 0, next: 0, bird: 0 }); };
title('Evolution', 'Natural selection');
{ const s = stage(240, { bare: true }), d = bugs(s); say('Natural selection. | You will learn the five steps that explain every example, and how to write them for full marks.', d, [d.to({ bird: 1 }, 3.4), after(.8, d.to({ eat: 1 }, 1.6)), after(3, d.to({ next: 1 }, 1.4))]); }

scene('What natural selection is');
say('Individuals with alleles that suit the environment survive and reproduce more, | so these alleles become more frequent.', text('**Natural selection**: individuals with alleles that suit the environment survive and reproduce more, so these alleles become more frequent.'), null);

scene('The five steps');
{ const s = stage(230), d = bugs(s, { h: 230 });
  say('One: variation. | Random mutations have produced different alleles. Here some beetles are green and some are brown.', d, li('**Variation**: random mutations have produced different alleles.', 1));
  say('Two: a selection pressure. This is a factor in the environment that affects survival, such as a predator, a disease or lack of food. | Here birds see green beetles more easily on brown ground.', li('**Selection pressure**: a factor in the environment affects survival, such as a predator.', 2), d.to({ bird: 1 }, 4));
  say('Three: survival. | Individuals with a helpful allele are more likely to survive.', d.to({ eat: 1 }, 1.4), li('**Survival**: individuals with a helpful allele are more likely to survive.', 3));
  say('Four: reproduction. | They have more offspring, and pass on the allele.', d.to({ next: 1 }, 1.4), li('**Reproduction**: they have more offspring and pass on the allele.', 4));
  say('Five: frequency. | Over many generations, the allele becomes more frequent in the population.', null, li('**Frequency**: over many generations the allele becomes more frequent.', 5)); }
say('Write all five steps for any example in an exam.', text('Write **all five steps** in an exam.'));

scene('The frequency of the allele');
{ const g = graph({ x: [-4, 52], y: [-.12, 1.13], h: 340, xt: [10, 20, 30, 40, 50], yt: [.5, 1], names: ['', ''] }), run = [.05]; for (let k = 0; k < 50; k++) { const p = run[k], q = 1 - p, w = 1 - .2 * q * q - .1 * 2 * p * q; run.push((p * p + p * q * .9) / w); } const f = x => { const k = Math.min(49, Math.floor(x)); return lerp(run[k], run[k + 1], x - k); };
  say('This is a calculated example. The helpful allele starts at a frequency of five percent.', [g.label(51.5, .06, 'generations', { c: 'm', at: 'w', cls: 'sm', gap: 0 }), g.label(1, 1.1, 'frequency of the helpful allele', { c: 'm', at: 'e', cls: 'sm', gap: 0 }), g.dot(0, .05, '', { c: 'h' })]);
  say('In each generation, individuals with this allele have a few percent more surviving offspring. | So the allele becomes common.', g.fn(f, 'h', { a: 0, b: 50, d: 4 }), text('In each generation the owners of the allele have more surviving offspring, so its frequency rises.')); }

scene('Fitness and adaptation');
say('Fitness is success in producing fertile offspring, compared with other individuals.', text('**Fitness**: success in producing **fertile offspring**, compared with other individuals.'));
say('A strong animal without offspring has a fitness of zero.', text('A strong animal without offspring has a fitness of **zero**.'));
say('An adaptation is an inherited feature that increases survival or reproduction in a particular environment.', text('**Adaptation**: an inherited feature that increases survival or reproduction in a particular environment.'));
{ const t = table([['Kind', 'Example'], ['Anatomical (structure)', 'thick fat layer of whales'], ['Physiological (function)', 'very concentrated urine of desert rats'], ['Behavioural', 'migration of birds']], { board: 1, size: 21 });
  say('Anatomical adaptations are structures, such as the thick fat layer of whales. | Physiological adaptations are functions, such as the very concentrated urine of desert rats. | Behavioural adaptations are actions, such as the migration of birds.', [t.in, t.row(0), t.row(1)], t.row(2), t.row(3)); }

scene('Common mistake');
say('Do not write that they changed because they needed to.', wrong('\\text{They changed to survive.}'));
say('Mutation is random, and it comes first. | The environment does not cause the helpful allele.', text('Mutation is **random** and comes **first**.'), text('The environment does not cause the helpful allele.'));
say('Never write “in order to survive”, or “adapted itself”.', text('Never write “in order to survive” or “adapted itself”.'));

exam('Pre-Bac style', 'Lizards on a cold mountain are darker than those in the valley. Explain. (4)', 'Exam question. Lizards on a cold mountain are darker than those in the valley. Explain.');
say('One: random mutations gave variation in skin colour.', li('Random mutations gave **variation** in skin colour.', 1));
say('Two: dark skin absorbs more heat. Dark lizards were active for longer, and more likely to survive the cold.', li('Dark skin absorbs more heat. Dark lizards were active for longer and more likely to **survive** the cold.', 2));
say('Three: they reproduced more, and passed on the allele.', li('They **reproduced** more and passed on the allele.', 3));
say('Four: over many generations, the frequency of the allele increased.', li('Over many generations the **frequency** of the allele increased.', 4));

remember(['Remember the order: variation, selection pressure, survival, reproduction, frequency.', '**Variation, selection pressure, survival, reproduction, frequency**'], ['The mutation is random and comes before the selection.', 'The mutation is **random** and comes **first**.'], ['Fitness means fertile offspring, not strength.', '**Fitness**: fertile offspring, not strength.']);
