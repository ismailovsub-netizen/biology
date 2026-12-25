// accent #ff9cbd
// use bio.js
const cc = (b, x, y, n, c = '#ffb454', r = 11) => { let g = sv.path(`M${x - (n - 1) * r} ${y}H${x + (n - 1) * r}`, '#fff', 3); for (let k = 0; k < n; k++) g += b.ball(x + (2 * k - n + 1) * r, y, r - .5, c); return g; };
title('ATP production', 'Aerobic respiration');
{ const s = stage(290, { bare: true }), m = s.draw((i, p, o, b) => mitochondrion(b, 230, 145, .98)); say('Aerobic respiration. | You will learn the four stages, what each one makes, and how to count the ATP from one glucose.', m); }

scene('What respiration is');
{ const s = stage(250), m = s.draw((i, p, o, b) => mitochondrion(b, 250, 125, .62));
  say('In aerobic respiration, glucose is broken down with oxygen in many small steps. | Part of the energy is used to make ATP.', [m, s.flow(20, 95, 102, 105, 0, { c: 'g' }), s.label(48, 72, 'glucose', { c: 'g', cls: 'sm' }), s.flow(20, 165, 102, 150, 0, { c: 'b' }), s.label(48, 180, 'O₂', { c: 'b', cls: 'sm' }), after(1.4, [s.flow(398, 100, 476, 82, 0, { c: 'm' }), s.label(440, 66, 'CO₂', { c: 'm', cls: 'sm' }), s.flow(398, 150, 476, 168, 0, { c: 'b' }), s.label(446, 186, 'H₂O', { c: 'b', cls: 'sm' })])], [pill(s, 250, 220, 'ATP', 'h', { z: 22 }), text('**Aerobic respiration**: glucose is broken down with oxygen in many small steps. Part of the energy is used to make ATP.')]);
  say('The equation is: one glucose plus six oxygen gives six carbon dioxide plus six water.', eq('\\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\,\\text{O}_2 \\to 6\\,\\text{CO}_2 + 6\\,\\text{H}_2\\text{O}')); }

scene('1. Glycolysis');
{ const s = stage(250), g = s.draw((i, p, o, b) => i.q < .02 ? cc(b, 250, 70, 6, '#ffb454', 15) : cc(b, 250 - 45 - 60 * i.q, 70 + 50 * i.q, 3, '#ffb454', 15) + cc(b, 250 + 45 + 60 * i.q, 70 + 50 * i.q, 3, '#ffb454', 15), { q: 0 });
  say('Stage one is glycolysis. It happens in the cytoplasm and needs no oxygen.', [g, s.label(250, 30, 'glucose: 6 carbons', { c: 'g', cls: 'sm' }), text('Place: **cytoplasm**. No O₂ needed.')]);
  say('Glucose, with six carbon atoms, is split into two pyruvate, with three carbon atoms each.', [g.to({ q: 1 }, 1.4), after(1, s.label(250, 165, '2 pyruvate: 3 carbons each', { c: 'g', cls: 'sm' })), text('Glucose (6 C) → **2 pyruvate** (3 C)')]);
  say('The net gain is two ATP and two NADH.', [pill(s, 180, 215, '2 ATP', 'h', { z: 20 }), pill(s, 310, 215, '2 NADH', 'b', { z: 20 }), text('Net gain: **2 ATP, 2 NADH**')]); }
scene('2. Link reaction, 3. Krebs cycle');
{ const s = stage(340), a = s.draw((i, p, o, b) => cc(b, 70, 60, 3, '#ffb454', 13)), b1 = s.draw((i, p, o, b) => cc(b, 262, 60, 2, '#ffb454', 13)), cyc = s.draw((i, p, o, b) => { const Q = Array.from({ length: 30 }, (_, k) => { const a = -Math.PI / 2 + .25 + i.t + k / 29 * 5.7 * p; return [262 + 74 * Math.cos(a), 208 + 66 * Math.sin(a)]; }), e = Q[29], f = Q[26]; return p < .1 ? '' : sv.path(smooth(Q), '#a98bff', 8) + sv.head(e[0] + (e[0] - f[0]) * .2, e[1] + (e[1] - f[1]) * .2, Math.atan2(e[1] - f[1], e[0] - f[0]), '#a98bff', 21); }, { t: 0 }, 1.4);
  say('Stage two is the link reaction, in the matrix of the mitochondrion. | Each pyruvate loses one carbon dioxide and becomes acetyl coenzyme ~a, with two carbon atoms.', [a, s.label(70, 92, 'pyruvate', { c: 'g', cls: 'sm' })], [s.flow(118, 60, 224, 60, 0, { c: 'k' }), s.label(170, 24, 'CO₂', { c: 'x' }), after(.6, [b1, s.label(284, 92, 'acetyl coenzyme A', { c: 'g', cls: 'sm', at: 'e', gap: -40 })]), li('**Link reaction** (matrix): each pyruvate loses a CO₂ → acetyl coenzyme A (2 C).', 2)]);
  say('The gain is two NADH.', pill(s, 170, 98, '2 NADH', 'b'));
  say('Stage three is the Krebs cycle, also in the matrix. | The acetyl groups are broken down to carbon dioxide.', [cyc, after(1.4, cyc.to({ t: 6 }, 5, lin)), s.label(262, 208, 'Krebs cycle', { c: '#c9b5ff', cls: 'sm' })], [s.flow(342, 180, 440, 140, 0, { c: 'x' }), s.label(462, 128, 'CO₂', { c: 'x' }), li('**Krebs cycle** (matrix): acetyl groups are broken down to CO₂.', 3)]);
  say('The gain is six NADH, two FADH two and two ATP.', [pill(s, 105, 180, '6 NADH', 'b'), pill(s, 105, 222, '2 FADH₂', '#a98bff'), pill(s, 105, 264, '2 ATP', 'h'), text('Gain (2 + 3): **8 NADH, 2 FADH₂, 2 ATP**')]);
  say('NAD and FAD are molecules that accept electrons and hydrogen. As NADH and FADH two they carry the electrons to the inner membrane.', text('**NADH and FADH₂** carry electrons to the inner membrane.')); }
scene('4. Oxidative phosphorylation');
{ const s = stage(390), c = chainMem(s, 'mito', { y: 195 }), n = pill(s, 62, 320, 'NADH', 'b'), w = s.draw((i, p, o, b) => b.pill(215, i.y, i.t, 'b', 19), { y: 330, t: 'O₂ + 4 H⁺' });
  say('Stage four happens at the inner membrane. | NADH and FADH two give their electrons to the transport chain.', [c.base, s.label(12, 18, 'intermembrane space', { at: 'e', c: 'm', cls: 'sm', gap: 0 }), s.label(12, 374, 'matrix', { at: 'e', c: 'm', cls: 'sm', gap: 0 })], [n, n.to({ y: 262 }, .8), after(.9, [c.live, act(.1, () => { n.t = 'NAD⁺'; }, { box: s }), c.el.to({ t: .75 }, 3, lin)]), li('NADH and FADH₂ give **electrons** to the transport chain.', 4)]);
  say('The chain pumps H plus, and chemiosmosis makes about twenty-eight ATP.', [c.H, c.pump(2.4), after(1.6, c.run(4, 3)), text('Chemiosmosis makes about **28 ATP**.')]);
  say('At the end of the chain, oxygen takes the electrons. It is the final electron acceptor. | Together with H plus it forms water.', [w, c.el.to({ t: 1.9 }, 2.6, lin)], [act(.1, () => { w.t = '2 H₂O'; }, { box: s }), w.pulse(), eq('\\text{O}_2 + 4\\,\\text{H}^+ + 4\\,e^- \\to 2\\,\\text{H}_2\\text{O}', { left: 1, note: 'O₂ is the final electron acceptor' })]); }

scene('Without oxygen');
say('Without oxygen, the electron transport chain stops.', li('The electron transport chain stops.', 1));
say('NADH cannot give its electrons away, so NAD is not formed again.', li('NADH keeps its electrons: no NAD is formed again.', 2));
say('The link reaction and the Krebs cycle need NAD, so they stop too.', li('The link reaction and the Krebs cycle stop.', 3));
say('Only glycolysis continues. It gives two ATP per glucose. | Pyruvate is changed so that NAD forms again: | into lactate in animals, | and into ethanol and carbon dioxide in yeast and plants.', text('Only glycolysis continues: **2 ATP** per glucose.'), null, li('Animals: **lactate**'), li('Yeast, plants: **ethanol and CO₂**'));

scene('Common mistake');
say('Plants do not photosynthesise instead of respiring.', wrong('\\text{Plants do not respire.}'));
say('Plants respire all the time, day and night, in every living cell. | Photosynthesis happens only in cells with chloroplasts, and only in light.', text('**Respiration**: always, in every living cell.'), text('**Photosynthesis**: only with chloroplasts, only in light.'));

exam('Pre-Bac style', 'Each NADH gives about 2.5 ATP and each FADH₂ about 1.5. Calculate the ATP per glucose. (3)', 'Exam question. Each NADH gives about two point five ATP, and each FADH two about one point five. Calculate the ATP per glucose.');
say('Add the carriers. | Two NADH from glycolysis, two from the link reaction and six from the Krebs cycle: ten NADH, and two FADH two.', null, eq('2 + 2 + 6 = 10 \\text{ NADH}, \\quad 2 \\text{ FADH}_2', { left: 1 }));
say('Ten times two point five, plus two times one point five, is twenty-eight ATP.', eq('10 \\times 2.5 + 2 \\times 1.5 = 28', { left: 1 }));
say('Add the two ATP from glycolysis and the two from the Krebs cycle. | The total is about thirty-two ATP.', eq('28 + 2 + 2 = 32', { left: 1 }), answer('\\text{about } 32 \\text{ ATP}'));
say('Older books give thirty-six to thirty-eight, because they use three and two ATP per carrier.', text('Older books: 36 to 38 (they use 3 and 2).'));

remember(['Remember four stages: glycolysis, link reaction, Krebs cycle, oxidative phosphorylation.', 'Glycolysis, link reaction, Krebs cycle, oxidative phosphorylation.'], ['The first three make NADH and FADH two. The last one makes most of the ATP.', 'First three: **NADH, FADH₂**. Last: most of the ATP.'], ['Oxygen is the final electron acceptor and forms water.', 'O₂ = **final electron acceptor**, forms water.']);
