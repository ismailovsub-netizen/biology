// accent #ff9cbd
// use bio.js
// use bio2.js
const three = (s, y = 12) => s.draw((i, p, o, b) => { const g = { h: i.h, ru: i.ru, w: i.w, f: i.fi }; return limb(b, 'arm', 70, y, 1.02, g) + limb(b, 'bat', 165, y + 14, 1, g) + limb(b, 'whale', 400, y, 1, g); }, { h: 0, ru: 0, w: 0, fi: 0 });
title('Evolution', 'Evidence for evolution');
{ const s = stage(235, { bare: true }), d = three(s); say('Evidence for evolution. | You will learn six kinds of evidence, and the difference between homologous and analogous structures.', d, d.to({ h: 1, ru: 1, w: 1, fi: 1 }, 2)); }

scene('Fossils and anatomy');
{ const s = stage(230), Y = ['#6b5a3e', '#7d6846', '#5d5148', '#4a4453'], T = ['mammals and birds', 'first land animals', 'first fish', 'bacteria only'], d = s.draw((i, p, o, b) => Y.map((c, k) => i.q > k ? `<g opacity="${Math.min(1, i.q - k)}"><path d="M-20 ${8 + (3 - k) * 54}Q120 ${(3 - k) * 54 - 2} 260 ${8 + (3 - k) * 54}T520 ${8 + (3 - k) * 54}V${66 + (3 - k) * 54}H-20Z" fill="${[...Y].reverse()[k]}"/>` + txt(310, 44 + (3 - k) * 54, [...T].reverse()[k], 21) + '</g>' : '').join('') + (i.q >= 4 ? txt(70, 44, 'younger', 19, '#e6dfcf') + txt(70, 206, 'older', 19, '#e6dfcf') : ''), { q: 0 });
  say('Fossils. | Older layers of rock contain simpler forms.', [d, d.to({ q: 4 }, 3)], li('**Fossils**: older layers contain simpler forms.', 1));
  say('Archaeopteryx is a fossil with features of reptiles and of birds.', text('*Archaeopteryx* has features of reptiles and of birds.'.replace(/\*/g, ''))); }
{ const s = stage(275), d = three(s);
  say('Anatomy. | An arm, a bat wing and a whale flipper have the same bones.', [d, s.label(70, 252, 'human arm', { cls: 'sm' }), s.label(245, 252, 'bat wing', { cls: 'sm' }), s.label(420, 252, 'whale flipper', { cls: 'sm' })], li('**Anatomy**: an arm, a wing and a flipper have the same bones.', 2));
  say('The upper arm bone is blue. | The two bones of the forearm are orange. | The wrist bones are green, | and the finger bones are pink.', d.to({ h: 1 }, .6), d.to({ ru: 1 }, .6), d.to({ w: 1 }, .6), d.to({ fi: 1 }, .6)); }
scene('Homologous and analogous');
say('Homologous structures have the same origin in a common ancestor, but they can have different functions. | A human arm and a bat wing are homologous.', text('**Homologous structures**: the same **origin** in a common ancestor, but they can have different functions. Example: human arm and bat wing.'), null);
{ const s = stage(170), d = s.draw((i, p, o, b) => limb(b, 'bat', 40, -4, .95) + `<g transform="translate(375 80) scale(1.7)">` + moth(b, 0, 0, 1, '#ffb454') + '</g>');
  say('Analogous structures have the same function, but a different origin. | A butterfly wing has no bones at all.', [d, text('**Analogous structures**: the same **function** but a different origin. Example: bat or bird wing and butterfly wing.')], null); }

scene('Four more kinds of evidence');
say('Three: DNA and proteins. Fewer differences mean a more recent common ancestor.', li('**DNA and proteins**: fewer differences mean a more recent common ancestor.', 3));
say('Four: the genetic code. It is shared by almost all life.', li('**Genetic code**: shared by almost all life.', 4));
say('Five: geography. Island species resemble those of the nearest mainland.', li('**Geography**: island species resemble those of the nearest mainland.', 5));
say('Six: observation. Antibiotic resistance develops today.', li('**Observation**: antibiotic resistance develops today.', 6));

scene('Dates');
{ const s = stage(420), X = 70, E = [[4600, '4.6 billion', 'Earth forms'], [3650, '3.5 to 3.8 billion', 'first bacteria'], [2000, 'about 2 billion', 'first cells with a nucleus'], [540, '540 million', 'most animal groups appear']], Y = v => 30 + (4600 - v) / 4600 * 360, d = s.draw((i, p, o, b) => `<rect x="${X - 6}" y="30" width="12" height="${360 * i.q}" rx="6" fill="${b.fill('#ff9cbd', 'v')}"/>`, { q: 0 }), pt = (v, a, t, c = '#fff', dy = 0) => [s.draw((i, p, o, b) => b.ball(X, Y(v), 9, c)), s.label(100, Y(v) + dy, `**${a}**: ${t}`.replace(/\*\*(.+?)\*\*/, '$1'), { at: 'e', cls: 'sm', gap: 0 })];
  say('Four point six billion years ago, the Earth forms.', [d, d.to({ q: 1 }, 2.5), ...pt(...E[0])]);
  say('About three point five to three point eight billion years ago: the first bacteria.', pt(...E[1]));
  say('About two billion years ago: the first cells with a nucleus.', pt(...E[2]));
  say('Five hundred and forty million years ago, most animal groups appear.', pt(...E[3]));
  say('Sixty-six million years ago, the dinosaurs die out, except birds. | Homo sapiens has existed for about zero point three million years.', text('**66 million**: dinosaurs die out, except birds. **0.3 million**: Homo sapiens.'), null); }

scene('Common mistake');
say('Humans did not evolve from chimpanzees.', wrong('\\text{Humans come from chimpanzees.}'));
{ const s = stage(190), d = s.draw((i, p, o, b) => sv.path('M250 170V128M250 128L120 48M250 128L380 48', '#ff9cbd', 6) + b.ball(250, 128, 11, '#fff'));
  say('Humans and chimpanzees have a common ancestor that lived about six to seven million years ago. | Neither is the ancestor of the other.', [d, s.label(120, 28, 'human'), s.label(380, 28, 'chimpanzee'), s.label(264, 146, 'common ancestor', { at: 'e', cls: 'sm', c: 'm' }), text('They have a **common ancestor** that lived about 6 to 7 million years ago.')], null); }

exam('Pre-Bac style', 'A protein differs by 1 amino acid between species A and B, and by 12 between A and C. What does this show? (2)', 'Exam question. A protein differs by one amino acid between species ~a and B, and by twelve between ~a and C. What does this show?');
say('One: ~a and B have fewer differences, so they have a more recent common ancestor.', li('A and B have fewer differences: a more **recent** common ancestor.', 1));
say('Two: C separated earlier, so more mutations have accumulated.', li('C separated earlier, so more mutations have **accumulated**.', 2));
const heat = (x, t, w, m) => x > m ? 0 : 100 * Math.exp(-((x - t) ** 2) / (2 * w * w)) * (x > t ? Math.sqrt(Math.max(0, 1 - ((x - t) / (m - t)) ** 2)) : 1);
exam('Based on Bac 2026, section 2, question d', 'An alga grows best at 18&nbsp;°C and stops at 27&nbsp;°C. A cyanobacterium grows best at 29&nbsp;°C. Predict what happens as a lake warms from 18 to 26&nbsp;°C. (4)', 'A second question. An alga grows best at eighteen degrees, and stops at twenty-seven degrees. A cyanobacterium grows best at twenty-nine degrees. Predict what happens as a lake warms from eighteen to twenty-six degrees.');
{ const g = graph({ x: [8, 37], y: [-24, 118], ax: 10, h: 240, xt: [18, 26, 29], names: ['', ''] });
  say('One: both live in the lake, and compete for light and nutrients.', [g.fn(x => heat(x, 18, 6, 27), 'h', { a: 10, b: 27 }), g.fn(x => heat(x, 29, 5.5, 36), 'b', { a: 10, b: 36 }), g.label(12.4, 92, 'alga', { c: 'h', cls: 'sm' }), g.label(29, 45, 'cyano­bacterium', { c: 'b', cls: 'sm' }), li('Both live in the lake and **compete** for light and nutrients.', 1)]);
  say('Two: at twenty-six degrees the alga hardly grows, while the cyanobacterium is close to its optimum.', [g.seg(26, 0, 26, 105, { dash: 1, c: 'k' }), li('At 26&nbsp;°C the alga hardly grows, while the cyanobacterium is close to its optimum.', 2)]);
  say('Three: the cyanobacterium has a selective advantage, and becomes more common.', li('The cyanobacterium has a **selective advantage** and becomes more common.', 3));
  say('Four: the alga becomes rarer or disappears, unless some individuals have alleles for heat tolerance and are selected. Diversity falls.', li('The alga becomes rarer or disappears, unless some have alleles for heat tolerance. **Diversity falls.**', 4)); }

remember(['Remember. Homologous: same origin. Analogous: same function.', '**Homologous**: same origin. **Analogous**: same function.'], ['Fewer differences in DNA mean a more recent common ancestor.', 'Fewer DNA differences: more **recent** common ancestor.'], ['Humans and chimpanzees share a common ancestor.', 'Humans and chimpanzees **share** a common ancestor.']);
