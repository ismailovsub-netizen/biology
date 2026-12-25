// accent #ff9cbd
// use bio.js
// carbon chains: n balls in a row
const cc = (b, x, y, n, c = '#ffb454', r = 11) => { let g = sv.path(`M${x - (n - 1) * r} ${y}H${x + (n - 1) * r}`, '#fff', 3); for (let k = 0; k < n; k++) g += b.ball(x + (2 * k - n + 1) * r, y, r - .5, c); return g; };
const wheel = (s, cy = 200) => { const R = 122, P = a => [250 + R * 1.25 * Math.cos(a), cy + R * Math.sin(a)], arc = (a0, a1, c) => s.draw((i, p, o, b) => { const Q = Array.from({ length: 25 }, (_, k) => P(lerp(a0, a0 + (a1 - a0) * p, k / 24))), e = Q[24], f = Q[21]; return sv.path(smooth(Q), i.c, 7) + sv.head(e[0] + (e[0] - f[0]) * .2, e[1] + (e[1] - f[1]) * .2, Math.atan2(e[1] - f[1], e[0] - f[0]), i.c, 20); }, { c }, 1), node = (a, n, k, c, name, at, dx = 0, dy = 0) => { const [x, y] = P(a); return [s.draw((i, p, o, b) => cc(b, x, y, n, c) + (k > 1 ? b.txt(x - n * 11 - 14, y, i.k, '#fff', 19) : ''), { k: '' }), s.label(x + dx, y + dy, name, { c, at, gap: 18 })]; };
  const top = -Math.PI / 2, gp = Math.PI / 6, tp = Math.PI * 5 / 6; return { P, a1: arc(top + .36, gp - .22, '#79c0ff'), a2: arc(gp + .32, tp - .32, '#ffb454'), a3: arc(tp + .22, top + 2 * Math.PI - .36, '#74d9a4'), ru: node(top, 5, 1, '#74d9a4', 'RuBP', 'n'), gp: node(gp, 3, 1, '#79c0ff', 'GP', 's'), tp: node(tp, 3, 1, '#ffb454', 'TP', 's') }; };
title('ATP production', 'The Calvin cycle');
{ const s = stage(370, { bare: true }), w = wheel(s, 190); say('The Calvin cycle. | You will learn how a plant makes sugar from carbon dioxide, and how much ATP and NADPH this uses.', [w.ru, after(.3, w.a1), after(.9, w.gp), after(1.1, w.a2), after(1.8, w.tp), after(2, w.a3)]); }

scene('What the Calvin cycle is');
{ const s = stage(290), c = s.draw((i, p, o, b) => chloroplast(b, 250, 145, 1)), r = s.draw((i, p, o, b) => { const Q = Array.from({ length: 28 }, (_, k) => { const a = i.t + k / 27 * 5.4; return [408 + 34 * Math.cos(a), 180 + 26 * Math.sin(a)]; }), e = Q[27], f = Q[24]; return sv.path(smooth(Q), '#ffb454', 6) + sv.head(e[0], e[1], Math.atan2(e[1] - f[1], e[0] - f[0]), '#ffb454', 17); }, { t: 0 });
  say('The Calvin cycle is a series of reactions that makes sugar from carbon dioxide. | It happens in the stroma of the chloroplast.', [c, text('**Calvin cycle**: reactions that make sugar from CO₂.')], [r, r.to({ t: 9 }, 6, lin), text('Place: the **stroma**')]);
  say('It uses the ATP and NADPH from the light-dependent reaction.', text('It uses the **ATP** and **NADPH** from the light-dependent reaction.')); }
scene('The molecules');
{ const s = stage(310), row = (y, n, c, name, t) => [s.draw((i, p, o, b) => cc(b, 85, y, n, c, 13)), s.label(178, y, name, { c, at: 'e', gap: 0 }), s.label(268, y, t, { at: 'e', gap: 0, cls: 'sm' })];
  say('Four names are important. Each ball is one carbon atom. | Carbon dioxide has one carbon atom.', null, row(35, 1, '#ff7f76', 'CO₂', '1 carbon'));
  say('RuBP has five carbon atoms. It binds carbon dioxide.', row(100, 5, '#74d9a4', 'RuBP', '5 carbons, binds CO₂'));
  say('GP has three carbon atoms.', row(165, 3, '#79c0ff', 'GP', '3 carbons'));
  say('TP, triose phosphate, is a sugar with three carbon atoms.', row(230, 3, '#ffb454', 'TP', '3 carbons, a sugar'));
  say('Rubisco is the enzyme that joins carbon dioxide to RuBP.', text('**Rubisco**: the enzyme that joins CO₂ to RuBP.')); }

scene('The three stages');
{ const s = stage(400), w = wheel(s, 195), co = s.draw((i, p, o, b) => cc(b, i.x, i.y, 1, '#ff7f76', 14), { x: 440, y: 60 }), out2 = s.draw((i, p, o, b) => cc(b, i.x, i.y, 3, '#ffb454'), { x: 118, y: 256 });
  say('Stage one: fixation. | Rubisco joins one carbon dioxide to RuBP. | The product splits into two molecules of GP.', null, [w.ru, co, s.label(462, 60, 'CO₂', { c: 'x', at: 'e', gap: 4 }), after(.6, co.to({ x: 352, y: 108 }, 1)), li('**Fixation**: rubisco joins CO₂ (1 C) to RuBP (5 C). The product splits into 2 GP (3 C each).', 1)], [w.a1, co.to({ o: 0 }, .5), after(.7, [w.gp, s.label(398, 256, '2 ×', { cls: 'sm', c: 'b', at: 'e', gap: 34 })])]);
  say('Stage two: reduction. | GP is reduced to TP. | This uses ATP for energy, | and NADPH for hydrogen.', null, [w.a2, after(.8, w.tp), li('**Reduction**: GP is reduced to TP. This uses **ATP** and **NADPH**.', 2)], [s.draw((i, p, o, b) => b.pill(205, 362, 'ATP', 'h', 18))], [s.draw((i, p, o, b) => b.pill(300, 362, 'NADPH', 'g', 18))]);
  say('Stage three: regeneration. | Five of every six TP are used to make RuBP again. This uses more ATP. | The sixth TP leaves the cycle.', null, [w.a3, li('**Regeneration**: 5 of every 6 TP make RuBP again. This uses more ATP. The sixth TP leaves.', 3), s.draw((i, p, o, b) => b.pill(62, 120, 'ATP', 'h', 18))], [out2, out2.to({ x: 60, y: 350 }, 1.4), after(1, s.label(60, 372, 'leaves', { c: 'g', cls: 'sm' }))]); }

scene('Numbers');
{ const t = table([['', 'One turn', 'One glucose'], ['CO₂', '1', '6'], ['ATP', '3', '18'], ['NADPH', '2', '12']]);
  say('Each turn fixes one carbon dioxide. | Glucose has six carbon atoms, so it needs six turns.', [t.row(0), after(.4, t.row(1))], text('Glucose has 6 carbon atoms: **6 turns**.'));
  say('One turn uses three ATP, so one glucose needs eighteen.', t.row(2));
  say('One turn uses two NADPH, so one glucose needs twelve.', t.row(3));
  say('The plant uses TP to make glucose, and from it sucrose, starch and cellulose. | It also makes fats, | and amino acids, with nitrogen from nitrate.', li('TP → glucose → sucrose, starch, cellulose'), li('TP → fats'), li('TP → amino acids (with nitrogen from nitrate)')); }

scene('If something is missing');
{ const L = x => x < 4 ? 50 : 50 + 32 * (1 - Math.exp(-(x - 4) * 1.1)), Dn = x => x < 4 ? 40 : 40 - 28 * (1 - Math.exp(-(x - 4) * 1.1)), g = graph({ x: [-.6, 10.5], y: [-8, 100], h: 290, names: ['', ''] }), a = g.fn(L, '#79c0ff', { a: 0, b: 10 }), b = g.fn(Dn, '#74d9a4', { a: 0, b: 10 }), v = g.vl(4, 'light off', { c: 'm' }), la = g.label(7.4, 90, 'GP', { c: '#79c0ff' }), lb = g.label(7.4, 25, 'RuBP', { c: '#74d9a4' });
  say('What happens when the light goes off? | There is no more ATP and NADPH.', [g.label(10.3, -4, 'time', { c: 'm', at: 'w', cls: 'sm', gap: 0 }), g.label(.2, 95, 'amount', { c: 'm', at: 'e', cls: 'sm', gap: 0 }), v], text('**Light off**: no ATP and NADPH.'));
  say('GP is not reduced, so it rises. | RuBP is not made again, so it falls.', [a, la, li('GP is not reduced: **GP rises**')], [b, lb, li('RuBP is not made again: **RuBP falls**')]);
  say('With little carbon dioxide, the opposite happens.', [v.to({ label: 'little CO₂' }, .1), a.morph(x => x < 4 ? 50 : 50 - 34 * (1 - Math.exp(-(x - 4) * 1.1)), 1.2), b.morph(x => x < 4 ? 40 : 40 + 42 * (1 - Math.exp(-(x - 4) * 1.1)), 1.2), la.to({ y: 27 }, 1.2), lb.to({ y: 92 }, 1.2), text('**Little CO₂**')]);
  say('RuBP is not used, so it rises. | Less GP is formed, so GP falls.', li('RuBP is not used: **RuBP rises**'), li('Less GP forms: **GP falls**')); }

scene('Common mistake');
say('Do not write that the dark reaction happens at night.', wrong('\\text{happens at night}'));
say('The Calvin cycle does not need light directly. | But it stops soon after dark, because ATP and NADPH run out.', text('It does not need light **directly**.'), text('It stops soon after dark: ATP and NADPH run out.'));
say('Use the name light-independent reaction, or Calvin cycle.', text('Name: **light-independent reaction** or Calvin cycle.'));

exam('Pre-Bac style', 'How many ATP and NADPH are needed to make 2 glucose? (3)', 'Exam question. How many ATP and NADPH are needed to make two molecules of glucose? Three marks.');
say('One glucose needs six turns, so two glucose need twelve turns.', eq('2 \\times 6 = 12 \\text{ turns}', { left: 1 }));
say('Each turn uses three ATP: | twelve times three is thirty-six.', null, eq('12 \\times 3 = 36 \\text{ ATP}', { left: 1 }));
say('Each turn uses two NADPH: | twelve times two is twenty-four.', null, eq('12 \\times 2 = 24 \\text{ NADPH}', { left: 1 }));
say('The answer: thirty-six ATP and twenty-four NADPH.', answer('36 \\text{ ATP and } 24 \\text{ NADPH}'));

remember(['Remember three stages: fixation, reduction, regeneration.', '**Fixation, reduction, regeneration.**'], ['One turn: one carbon dioxide, three ATP and two NADPH. One glucose needs six turns.', 'One turn: 1 CO₂, 3 ATP, 2 NADPH. Glucose: **6 turns**.'], ['Light off: GP rises and RuBP falls.', 'Light off: **GP rises, RuBP falls**.']);
