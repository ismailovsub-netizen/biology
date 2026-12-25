// accent #ff9cbd
// use bio.js
// use bio2.js
title('Population genetics', 'Small populations and conservation');
const VX = ['small population', 'inbreeding and drift', 'lower diversity', 'fewer surviving offspring'];
const vortex = (s, cy, R = 100) => s.draw((i, p, o, b) => VX.map((t, k) => { const u = Math.max(0, Math.min(1, i.q - k)), a = -Math.PI / 2 + k * Math.PI / 2, x = 250 + R * 1.42 * Math.cos(a), y = cy + R * Math.sin(a), w = t.split(' '), m = Math.ceil(w.length / 2); if (!u) return ''; const a1 = a + .52 + (k % 2 ? .1 : 0), a2 = a + Math.PI / 2 - .5, P = v => [250 + R * 1.42 * Math.cos(v), cy + R * Math.sin(v)], [x1, y1] = P(a1), [x2, y2] = P(a2), v = Math.max(0, Math.min(1, i.q - k - .5)) * 2; return `<g opacity="${u}"><rect x="${x - 74}" y="${y - 30}" width="148" height="60" rx="14" fill="${b.fill(['#ff7f76', '#ffb454', '#b9a7ff', '#ff9f6b'][k], 'v')}"/>` + txt(x, y - 3, w.slice(0, m).join(' '), 18, '#14101f') + txt(x, y + 18, w.slice(m).join(' '), 18, '#14101f') + '</g>'; }).join('') + [[338, -1, 1, -1], [338, 1, 1, 1], [162, 1, -1, 1], [162, -1, -1, -1]].map((_, k) => { const u = Math.max(0, Math.min(1, i.q - k - .6)) * 2.5; if (u <= 0) return ''; const pts = [`M330 ${cy - R + 4}Q392 ${cy - R + 8} 392 ${cy - 36}m-7 -10l7 10l7 -10`, `M392 ${cy + 36}Q392 ${cy + R - 8} 330 ${cy + R - 4}m11 -7l-11 7l11 6`, `M170 ${cy + R - 4}Q108 ${cy + R - 8} 108 ${cy + 36}m-7 10l7 -10l7 10`, `M108 ${cy - 36}Q108 ${cy - R + 8} 170 ${cy - R + 4}m-11 -6l11 6l-11 7`][k]; return sv.path(pts, '#fff', 3.5, `opacity="${Math.min(1, u)}"`); }).join(''), { q: 0 });
{ const s = stage(300, { bare: true }), d = vortex(s, 150); say('Small populations and conservation. | You will learn why small populations are at risk, what helps them, and how selection sets the sex ratio.', d, d.to({ q: 5 }, 4)); }

scene('Why small populations are at risk');
{ const s = stage(170), d = s.draw((i, p, o, b) => geno(b, 100, 85, 'Aa', 22) + geno(b, 235, 85, 'Aa', 22) + txt(167, 93, '×', 28) + (i.q ? `<g opacity="${i.q}">` + sv.path('M288 85H338m-10 -8l10 8l-10 8', '#fff', 3) + geno(b, 410, 30, 'AA', 12) + geno(b, 410, 66, 'Aa', 12) + geno(b, 410, 102, 'Aa', 12) + geno(b, 410, 138, 'aa', 12) + `<rect x="372" y="117" width="76" height="42" rx="20" fill="none" stroke="#ff7f76" stroke-width="3"/>` + '</g>' : ''), { q: 0 });
say('Genetic diversity is the number of different alleles in a population.', [d, text('**Genetic diversity**: the number of different alleles in a population.')]);
say('With high diversity, it is more likely that some individuals survive a change, such as a new disease.', text('With high diversity it is more likely that some individuals survive a change, such as a new disease.'));
say('Inbreeding is mating between relatives.', text('**Inbreeding**: mating between relatives.'));
say('Relatives are more likely to carry the same harmful recessive allele, | so their offspring are more often homozygous for it.', null, text('Their offspring are more often **homozygous** for harmful recessive alleles.'));
  say('Two carriers: one quarter of their offspring are homozygous recessive on average.', [d.to({ q: 1 }, 1.2)]); }

scene('The extinction vortex');
{ const s = stage(300), d = vortex(s, 150);
  say('The extinction vortex is a cycle. One: the population is small.', [d, d.to({ q: 1.5 }, .8)]);
  say('Two: there is more inbreeding and more drift.', d.to({ q: 2.5 }, 1));
  say('Three: genetic diversity falls.', d.to({ q: 3.5 }, 1));
  say('Four: fewer offspring survive, | so the population becomes even smaller, and the cycle repeats.', d.to({ q: 4 }, .6), d.to({ q: 5 }, 1));
  say('This cycle can end in extinction.', text('**Extinction vortex**: a cycle in which a small population loses diversity, has fewer surviving offspring and becomes even smaller.')); }

scene('What helps');
{ const t = table([['Measure', 'Effect'], ['Corridors between habitats', 'gene flow between populations'], ['Animals from another population', 'new alleles'], ['Breeding plans', 'unrelated animals are paired'], ['Seed and sperm banks', 'alleles are stored']], { board: 1, size: 21 });
  say('Corridors between habitats allow gene flow between populations.', [t.in, t.row(0), t.row(1)]);
  say('Animals from another population bring new alleles.', t.row(2));
  say('Breeding plans pair unrelated animals.', t.row(3));
  say('Seed and sperm banks store alleles.', t.row(4));
  say('In nineteen ninety-five, eight pumas from Texas were brought to Florida. | Diversity rose, and the population became healthier and larger.', null, text('Florida, 1995: eight pumas from Texas were added. Diversity rose, and the population became healthier and larger.')); }

scene('Sex ratio');
{ const s = stage(150), d = s.draw((i, p, o, b) => Array.from({ length: 10 }, (_, k) => person(b, 32 + k * 48.5, 62, 1.35, k < lerp(2, 5, i.q) - .01 ? AL.A : AL.a)).join(''), { q: 0 });
  say('Suppose that males become rare. Here they are blue.', [d, s.label(250, 126, 'blue: males, orange: females', { cls: 'sm', c: 'm' }), li('One sex becomes rare, for example males.', 1)]);
  say('Then each male has more offspring on average than each female.', li('Each male then has more offspring on average than each female.', 2));
  say('Parents with alleles for more sons have more grandchildren.', li('Parents with alleles for more sons have more grandchildren.', 3));
  say('These alleles spread, until the ratio is about one to one.', [d.to({ q: 1 }, 2), li('These alleles spread until the ratio is about 1&nbsp;:&nbsp;1.', 4)]); }

scene('Why worker bees raise sisters');
{ const s = stage(290), d = s.draw((i, p, o, b) => bee(b, 110, 58, 1) + bee(b, 380, 60, 1.2) + [[95, '#79c0ff']].map(([x, c]) => `<rect x="${x + 7}" y="90" width="16" height="66" rx="8" fill="${b.fill(c, 'v')}"/>`).join('') + `<rect x="358" y="90" width="16" height="66" rx="8" fill="${b.fill('#ffb454', 'v')}"/><rect x="384" y="90" width="16" height="66" rx="8" fill="${b.fill('#ff7f76', 'v')}"/>` + (i.q ? `<g opacity="${i.q}">` + [[150, '#ffb454'], [330, '#ff7f76']].map(([x, c]) => bee(b, x, 200, .75) + `<rect x="${x + 48}" y="178" width="14" height="52" rx="7" fill="${b.fill('#79c0ff', 'v')}"/><rect x="${x + 68}" y="178" width="14" height="52" rx="7" fill="${b.fill(c, 'v')}"/>`).join('') + '</g>' : ''), { q: 0 });
  say('A male bee has one set of chromosomes, so all his sperm are identical. | The queen has two sets.', [d, s.label(52, 122, 'male', { cls: 'sm', at: 'w', gap: -26 }), li('A male bee has **one** set of chromosomes: all his sperm are identical.', 1)], s.label(410, 122, 'queen', { cls: 'sm', at: 'e' }));
  say('So sisters share all the alleles from the father, and on average half of those from the mother.', [d.to({ q: 1 }, 1), s.label(250, 262, 'two sisters', { cls: 'sm' }), li('Sisters share all the father’s alleles and half of the mother’s.', 2)]);
  say('One half times one, plus one half times one half, is three quarters.', eq('\\frac{1}{2} \\times 1 + \\frac{1}{2} \\times \\frac{1}{2} = \\frac{3}{4}', { left: 1 }));
  say('A worker shares only one half of her alleles with a daughter. | So she passes on more of her alleles by raising sisters.', li('A worker shares only $\\frac{1}{2}$ with a daughter.', 3), li('So she passes on more of her alleles by raising **sisters**.', 4)); }

scene('Common mistake');
say('Do not count animals only.', wrong('\\text{More animals = safe population}'));
say('A population can grow in number and still have low diversity.', text('A population can grow in number and still have **low diversity**.'));
say('New alleles come only from mutation, which is slow, or from migration.', text('New alleles come only from **mutation**, which is slow, or from **migration**.'));

exam('Pre-Bac style', 'Cheetahs have very low genetic diversity. Why does this make a new disease more dangerous for them? (3)', 'Exam question. Cheetahs have very low genetic diversity. Why does this make a new disease more dangerous for them?');
say('One: most cheetahs have the same alleles, including those of immune genes.', li('Most cheetahs have the **same alleles**, including those of immune genes.', 1));
say('Two: so it is unlikely that some have an allele for resistance.', li('So it is unlikely that some have an allele for **resistance**.', 2));
say('Three: one disease could kill a large part of the population.', li('One disease could kill a **large part** of the population.', 3));

remember(['Remember. Small populations lose diversity by drift and inbreeding.', 'Small populations lose diversity by **drift** and **inbreeding**.'], ['Inbreeding makes harmful recessive alleles more often homozygous.', '**Inbreeding**: harmful recessive alleles more often homozygous.'], ['Gene flow brings alleles back, for example with corridors or new animals.', '**Gene flow** brings alleles back: corridors, new animals.']);
