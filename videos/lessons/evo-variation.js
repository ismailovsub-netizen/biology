// accent #ff9cbd
// use bio.js
// use bio2.js
const B1 = '#79c0ff', O1 = '#ffb454', cross = s => s.draw((i, p, o, b) => { const c = i.x, y = 24, h = 170, H = [1, 0], lo = 60 * c; const dx = i.apart * 70; return [[-48, B1, B1], [-20, B1, O1], [20, O1, B1], [48, O1, O1]].map(([x, u, v], k) => { const X = 250 + x + (k < 2 ? -dx : dx) + (k === 0 ? -dx * .6 : k === 3 ? dx * .6 : 0), sw = k === 1 ? 40 * Math.sin(Math.min(1, c) * Math.PI) : k === 2 ? -40 * Math.sin(Math.min(1, c) * Math.PI) : 0; if (k === 0 || k === 3 || c === 0) return rod(b, X, y, [[1, u]], 22, h); if (c >= 1) return rod(b, X, y, [[.62, u], [.38, v]], 22, h); const t = k === 1 ? 40 * c : -40 * c; return rod(b, X, y, [[1, u]], 22, h * .62) + `<rect x="${X - 11 + t}" y="${y + h * .62}" width="22" height="${h * .38}" rx="8" fill="${b.fill(u, 'v')}"/>`; }).join(''); }, { x: 0, apart: 0 });
title('Evolution', 'Where variation comes from');
{ const s = stage(220, { bare: true }), d = cross(s); say('Where variation comes from. | You will learn what makes new alleles, what makes new combinations, and which variation matters for evolution.', d, [d.to({ x: 1 }, 1.6), after(1.8, d.to({ apart: 1 }, 1.5))]); }

scene('Genetic variation');
{ const s = stage(150), T = 'ATGCCGTAGA', d = s.draw((i, p, o, b) => [...T].map((c, k) => b.tile(45 + k * 45.5, 62, k === 5 && i.q > .5 ? 'A' : c, false, 38)).join('') + (i.q ? `<rect x="${45 + 5 * 45.5 - 24}" y="54" width="48" height="50" rx="10" fill="none" stroke="#fff" stroke-width="3" opacity="${i.q}"/>` : ''), { q: 0 });
say('Genetic variation is the differences between the alleles of individuals in a population.', [d, text('**Genetic variation**: differences between the alleles of individuals in a population.')]);
  say('A mutation is a random change in the base sequence of DNA. | It is the only source of new alleles.', [text('**Mutation**: a random change in the base sequence of DNA.')], [d.to({ q: 1 }, 1), text('It is the only source of **new alleles**.')]);
  say('A mutation matters for evolution only if it is in a cell that forms gametes, eggs or sperm. | Only then can it be inherited.', text('It matters for evolution only in a cell that forms **gametes** (eggs or sperm): only then can it be inherited.'), null); }

scene('Crossing over');
{ const s = stage(220), d = cross(s);
say('Three processes make new combinations of alleles that already exist.', [d, text('Three processes make new **combinations** of alleles that already exist.')]);
  say('Crossing over. In meiosis, | the two chromosomes of a pair exchange segments.', null, [d.to({ x: 1 }, 2), li('**Crossing over**: in meiosis the two chromosomes of a pair exchange segments.', 1)]);
  say('The two chromatids in the middle now have a new combination of alleles.', d.to({ apart: 1 }, 1.4)); }
scene('Independent assortment');
{ const s = stage(270), L = [[B1, '#ff7fd1'], [B1, '#5fdc92'], [O1, '#ff7fd1'], [O1, '#5fdc92']], d = s.draw((i, p, o, b) => rod(b, 190, 14, [[1, B1]], 18, 90) + rod(b, 216, 14, [[1, O1]], 18, 90) + rod(b, 284, 30, [[1, '#ff7fd1']], 18, 58) + rod(b, 310, 30, [[1, '#5fdc92']], 18, 58) + L.map(([u, v], k) => { const q = Math.max(0, Math.min(1, i.q - k)); return q ? `<g opacity="${q}"><circle cx="${68 + k * 121}" cy="190" r="50" fill="#262040" stroke="#5a5286" stroke-width="2"/>` + rod(b, 55 + k * 121, 152, [[1, u]], 16, 76) + rod(b, 82 + k * 121, 166, [[1, v]], 16, 48) + '</g>' : ''; }).join(''), { q: 0 });
  say('Independent assortment. In meiosis, each chromosome pair is separated at random, independently of the other pairs.', [d, li('**Independent assortment**: in meiosis each chromosome pair is separated at random, independently of the other pairs.', 2)]);
  say('With two pairs, | there are four possible gametes.', null, [d.to({ q: 4 }, 2.4), s.label(250, 256, '4 possible gametes', { cls: 'sm' })]);
  say('Random fertilisation. Any sperm can fertilise any egg.', li('**Random fertilisation**: any sperm can fertilise any egg.', 3)); }
scene('Number of combinations');
say('The number of combinations is two to the power n. | n is the number of chromosome pairs.', eq('\\text{combinations} = 2^n', { left: 1 }), text('*n* is the number of chromosome **pairs**.'.replace(/\*n\*/, 'n')));
say('Humans have twenty-three pairs. | So one person can make about eight point four million different gametes, without counting crossing over.', text('Humans have 23 pairs:'), eq('2^{23} \\approx 8.4 \\times 10^6 \\text{ gametes}', { left: 1 }));

scene('Two kinds of traits');
{ const g = graph({ x: [-.4, 10.4], y: [-.09, 1.08], h: 220, names: ['', ''] });
  say('Continuous variation: a trait with any value in a range, such as height. | It depends on many genes, and on the environment.', [g.fn(x => Math.exp(-((x - 5) ** 2) / 5), 'b', { a: 0, b: 10, fill: 1 }), g.label(5, .12, 'height', { c: 'k', cls: 'sm' }), text('**Continuous variation**: any value in a range, such as height. Many genes and the environment.')], null);
  const h = graph({ x: [-.6, 4.6], y: [-7, 52], h: 220, names: ['', ''] });
  say('Discontinuous variation: a trait with separate groups, such as blood group. | It depends on one or a few genes.', [h.bars([[.5, 45, 'O'], [1.5, 40, 'A'], [2.5, 11, 'B'], [3.5, 4, 'AB']], { c: 'g' }), text('**Discontinuous variation**: separate groups, such as blood group. One or a few genes.')], null); }

scene('Common mistake');
say('Differences caused only by the environment are not inherited.', wrong('\\text{A suntan is inherited.}'));
say('A suntan and trained muscles are examples. | Natural selection has no lasting effect on them.', text('Differences caused only by the **environment**, such as a suntan or trained muscles, are not inherited.'), text('Natural selection has no lasting effect on them.'));

exam('Pre-Bac style', 'Compare sexual and asexual reproduction when a new disease appears. (3)', 'Exam question. Compare sexual and asexual reproduction when a new disease appears.');
say('One: asexual offspring are genetically identical, whereas sexual offspring vary.', li('Asexual offspring are genetically identical, **whereas** sexual offspring vary.', 1));
say('Two: if the disease can kill one identical individual, it can kill them all.', li('If the disease can kill one identical individual, it can kill them **all**.', 2));
say('Three: in a varied population, some may have an allele for resistance. They survive and reproduce.', li('In a varied population some may have an allele for **resistance**. They survive and reproduce.', 3));

remember(['Remember. Mutation is the only source of new alleles.', '**Mutation**: the only source of new alleles.'], ['Crossing over, independent assortment and random fertilisation make new combinations.', '**Crossing over, independent assortment, random fertilisation**: new combinations.'], ['Only inherited variation matters for evolution.', 'Only **inherited** variation matters for evolution.']);
