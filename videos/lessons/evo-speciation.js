// accent #ff9cbd
// use bio.js
// use bio2.js
const allo = s => { const r = rnd(15), P = Array.from({ length: 24 }, (_, k) => [38 + (k % 4) * 46 + (r() - .5) * 14 + (k / 12 | 0) * 254, 42 + ((k / 4 | 0) % 3) * 62 + (r() - .5) * 16]); return s.draw((i, p, o, b) => { const g0 = '#33543f'; return `<rect x="-20" y="0" width="540" height="230" fill="${g0}"/>` + (i.sea ? `<path d="M${250 - 42 * i.sea} 0Q${250 - 24 * i.sea} 60 ${250 - 44 * i.sea} 115T${250 - 36 * i.sea} 230H${250 + 40 * i.sea}Q${250 + 22 * i.sea} 170 ${250 + 42 * i.sea} 115T${250 + 38 * i.sea} 0Z" fill="${b.fill('#3f7fc4', 'v')}"/>` : '') + P.map(([x, y], k) => { const L = k < 12; const X = i.mixx && (k === 5 || k === 14) ? lerp(x, L ? 222 : 282, i.mixx) : x; return snail(b, X, i.mixx && (k === 5 || k === 14) ? lerp(y, 118, i.mixx) : y, .62, mix('#d9b38c', L ? '#ff9f6b' : '#b98cff', i.div * (.7 + .3 * ((k * 7) % 5) / 4))); }).join(''); }, { sea: 0, div: 0, mixx: 0 }); };
title('Evolution', 'How new species form');
{ const s = stage(230, { bare: true }), d = allo(s); say('How new species form. | You will learn the steps of speciation with and without a barrier, and what keeps species apart.', d, [d.to({ sea: 1 }, 1.4), after(1.6, d.to({ div: 1 }, 2.4))]); }

scene('What speciation is');
say('Speciation is the formation of a new species.', text('**Speciation**: the formation of a new species.'));
say('It happens when two groups can no longer have fertile offspring together.', text('It happens when two groups can no longer have fertile offspring together.'));
say('Gene flow is the exchange of alleles between populations by breeding.', text('**Gene flow**: the exchange of alleles between populations by breeding.'));

scene('Allopatric speciation');
{ const s = stage(230), d = allo(s);
  say('Allopatric means in different places, separated by a barrier.', [d, text('**Allopatric**: in different places, separated by a barrier.')]);
  say('One: a barrier divides a population. It can be sea, a mountain, or a river.', [d.to({ sea: 1 }, 1.8), li('A **barrier** divides a population: sea, mountain or river.', 1)]);
  say('Two: there is no gene flow between the two groups.', li('There is **no gene flow** between the two groups.', 2));
  say('Three: each group has its own mutations, selection pressures and genetic drift.', li('Each group has its own mutations, selection pressures and genetic drift.', 3));
  say('Four: the allele frequencies become more and more different.', [d.to({ div: 1 }, 2.8), li('The allele frequencies become more and more **different**.', 4)]);
  say('Five: the groups can no longer have fertile offspring together, even if the barrier disappears. | They are two species.', [d.to({ sea: 0 }, 1.4), after(1.4, d.to({ mixx: 1 }, 1.4)), li('No fertile offspring together: **two species**.', 5)], null); }

scene('Sympatric speciation');
{ const s = stage(250), R = (b, x, y, n, c) => Array.from({ length: n }, (_, k) => rod(b, x + k * 17, y, [[1, [c, '#ffb454', '#79c0ff'][k % 3]]], 12, 46)).join(''), d = s.draw((i, p, o, b) => flower(b, 85, 62, 36, '#ff7fd1') + R(b, 40, 118, 6, '#ff7fd1') + (i.q ? `<g opacity="${i.q}">` + sv.path('M172 85h70m-11 -8l11 8l-11 8', '#fff', 3.5) + flower(b, 365, 62, 44, '#c77dff') + R(b, 275, 118, 12, '#ff7fd1') + '</g>' : ''), { q: 0 });
say('Sympatric means in the same place, without a barrier.', [d, text('**Sympatric**: in the same place, without a barrier.')]);
  say('Polyploidy in plants is one way. | An error in meiosis doubles the number of chromosomes.', [s.label(85, 190, 'parent plant', { cls: 'sm' })], [d.to({ q: 1 }, 1.2), s.label(368, 190, 'twice the chromosomes', { cls: 'sm' }), li('**Polyploidy** in plants: an error in meiosis doubles the number of chromosomes.')]);
  say('The new plant cannot have fertile offspring with its parent species.', text('The new plant cannot have fertile offspring with its parent species.')); }
say('Different behaviour is another way. | Some insects start to feed and mate on another kind of plant.', null, li('**Different behaviour**: some insects start to feed and mate on another kind of plant.'));

scene('What keeps species apart');
{ const t = table([['Before fertilisation', 'After fertilisation'], ['different place', 'the embryo dies'], ['different breeding season', 'the offspring die young'], ['different song or behaviour', 'the offspring are sterile'], ['sperm and egg do not match', '']], { board: 1, size: 21 });
  say('Some barriers act before fertilisation: | a different place, a different breeding season, a different song or behaviour, or sperm and egg that do not match.', [t.in, t.row(0)], [t.row(1), after(1, t.row(2)), after(2.6, t.row(3)), after(4.4, t.row(4))]);
  say('Others act after fertilisation: the embryo dies, the offspring die young, or the offspring are sterile.'); }

scene('Two patterns');
say('Divergent evolution: one ancestor gives several different forms, like the finches.', text('**Divergent evolution**: one ancestor gives several different forms, like the finches.'));
{ const s = stage(190), fish = (b, x, y, c, dol) => `<g transform="translate(${x} ${y})"><path d="M-78 4Q-30 -40 40 -22Q72 -12 84 2Q66 20 30 24Q-30 30 -78 4Z" fill="${b.fill(c)}"/><path d="M-8 -30L8 -62L24 -27Z" fill="${mix(col(c), '#100d1c', .25)}"/>` + (dol ? `<path d="M-74 4L-104 -8Q-94 4 -104 18Z" fill="${mix(col(c), '#100d1c', .25)}"/><path d="M78 -4Q98 2 80 10Z" fill="${mix(col(c), '#ffffff', .1)}"/>` : `<path d="M-74 4L-100 -34L-90 4L-98 26Z" fill="${mix(col(c), '#100d1c', .25)}"/><path d="M42 -8V10M35 -7V11M28 -6V12" stroke="#14101f" stroke-width="2"/>`) + `<path d="M8 20L-6 46L28 22Z" fill="${mix(col(c), '#100d1c', .25)}"/><circle cx="60" cy="-6" r="3.5" fill="#14101f"/></g>`, d = s.draw((i, p, o, b) => fish(b, 128, 85, '#9fb0c4', 0) + fish(b, 372, 85, '#6fa8dc', 1));
  say('Convergent evolution: unrelated species develop similar features in similar environments. | Sharks are fish and dolphins are mammals, but both have a similar body shape and fins.', [d, s.label(125, 160, 'shark (fish)', { cls: 'sm' }), s.label(372, 160, 'dolphin (mammal)', { cls: 'sm' }), text('**Convergent evolution**: unrelated species develop similar features in similar environments, like sharks and dolphins.')], null); }

scene('Common mistake');
say('Do not mix two kinds of isolation.', wrong('\\text{A river = reproductive isolation}'));
say('Geographical isolation is a physical barrier.', text('**Geographical isolation**: a physical barrier.'));
say('Reproductive isolation means no fertile offspring. | The first can lead to the second, but it is not the same.', text('**Reproductive isolation**: no fertile offspring.'), text('The first can lead to the second, but it is not the same.'));

exam('Pre-Bac style', 'A new lake divides a snail population. After 100&nbsp;000 years the lake dries up. The snails meet but do not produce fertile offspring. Name and explain the process. (4)', 'Exam question. A new lake divides a snail population. After one hundred thousand years, the lake dries up. The snails meet, but do not produce fertile offspring. Name and explain the process.');
say('One: it is allopatric speciation, by geographical isolation.', li('It is **allopatric** speciation, by geographical isolation.', 1));
say('Two: the lake stopped gene flow.', li('The lake stopped **gene flow**.', 2));
say('Three: different mutations, selection and drift changed the two gene pools.', li('Different mutations, selection and drift changed the two **gene pools**.', 3));
say('Four: the groups are now reproductively isolated. They are two species.', li('The groups are now **reproductively isolated**: two species.', 4));

remember(['Remember. Barrier, no gene flow, different changes, no fertile offspring.', '**Barrier, no gene flow, different changes, no fertile offspring**'], ['Allopatric: with a barrier. Sympatric: in the same place.', '**Allopatric**: barrier. **Sympatric**: same place.'], ['End your answer with the words reproductively isolated.', 'End with “**reproductively isolated**”.']);
