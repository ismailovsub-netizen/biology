// accent #ff9cbd
// use bio.js
title('ATP production', 'ATP, the energy currency');
{ const s = stage(200, { bare: true }), a = s.draw((i, p, o, b) => b.atp(265, 100, 3, 1.55));
  say('ATP, the energy currency. | You will learn what ATP is, how it releases energy, and why cells use it.', a, a.pulse()); }

scene('What ATP is');
{ const s = stage(230), a = s.draw((i, p, o, b) => b.atp(245, 100, 3, 1.5));
  say('ATP is a small molecule that transfers energy to the processes in a cell. | Its full name is adenosine triphosphate.', [a, text('**ATP** (adenosine triphosphate): a small molecule that transfers energy to the processes in a cell.')], null);
  say('It is a nucleotide. | Adenosine is the base adenine with the sugar ribose. | Three phosphate groups are attached to it.', text('It is a nucleotide with **three phosphate groups**.'), s.label(98, 158, 'adenine + ribose', { c: 'b', cls: 'sm' }), s.label(318, 158, '3 phosphate groups', { c: 'g', cls: 'sm' }));
  say('The Bac calls ATP the energy currency of cells. | This means that almost every process in a cell gets its energy from ATP.', null, text('**Energy currency**: almost every process in a cell gets its energy from ATP.')); }

scene('Hydrolysis of ATP');
{ const s = stage(290), m = s.draw((i, p, o, b) => b.atp(215, 120, 3, 1.35, i.sep), { sep: 0 }), w = pill(s, 400, 40, 'H₂O', 'b', { z: 20 }), L = s.label(130, 190, i => m.sep > 5 ? 'ADP' : 'ATP', { c: 'b', cls: 'big' });
  say('Hydrolysis is a reaction in which water splits a molecule.', [m, L, w]);
  say('In ATP, water splits off the last phosphate. | The products are ADP, adenosine diphosphate, and a phosphate, written P i.', [w.to({ x: 318, y: 82 }, 1), after(.9, [w.to({ o: 0 }, .3), m.to({ sep: 85 }, 1.2)])], [after(.4, s.label(405, 190, 'Pᵢ', { c: 'g', cls: 'big' })), eq('\\text{ATP} + \\text{H}_2\\text{O} \\to \\text{ADP} + \\text{P}_i', { left: 1 })]);
  say('This releases energy: about thirty point five kilojoules per mole.', [s.label(250, 255, 'energy released: 30.5 kJ/mol', { c: 'h' })]);
  say('The enzyme is ATP hydrolase.', text('Enzyme: **ATP hydrolase**')); }
scene('Making ATP again');
{ const s = stage(330), c = s.draw((i, p, o, b) => { const A = (a0, a1, c) => { const P = Array.from({ length: 25 }, (_, k) => { const a = lerp(a0, a0 + (a1 - a0) * p, k / 24); return [250 + 150 * Math.cos(a), 165 + 92 * Math.sin(a)]; }), e = P[24], f = P[22]; return sv.path(smooth(P), c, 5) + sv.head(e[0], e[1], Math.atan2(e[1] - f[1], e[0] - f[0]), c, 18); }; return A(-Math.PI + .38, -.42, 'g') + A(.38, Math.PI - .42, 'h'); }, {}, 1.4), t = s.draw((i, p, o, b) => b.pill(92, 165, 'ADP + Pᵢ', 'b', 22) + b.pill(415, 165, 'ATP', 'h', 26));
  say('ATP is formed again from ADP and phosphate.', [t, c]);
  say('Adding a phosphate group is called phosphorylation. | It needs energy, for example from respiration.', [s.label(250, 50, 'phosphorylation: needs energy', { c: 'g', cls: 'sm' }), text('**Phosphorylation**: adding a phosphate group. It needs energy. Enzyme: **ATP synthase**.')], null);
  say('The enzyme that does this is ATP synthase.', null);
  say('Hydrolysis goes in the other direction and releases energy.', [s.label(250, 282, 'hydrolysis: releases energy', { c: 'h', cls: 'sm' }), eq('\\text{ATP} + \\text{H}_2\\text{O} \\rightleftharpoons \\text{ADP} + \\text{P}_i')]); }

scene('Why cells use ATP');
{ const s = stage(230), bar = (x, h, c, l) => [s.draw((i, p, o, b) => `<rect x="${x - 50}" y="${190 - h * p}" width="100" height="${h * p}" rx="8" fill="${b.fill(c, 'v')}"/>`, {}, 1), s.label(x, 204, l, { c, cls: 'sm', at: 's', gap: 0 })];
  say('ATP suits this job for four reasons. | First, it releases a small amount of energy, so little is lost as heat.', null, [bar(150, 160, 'x', 'glucose'), s.label(150, 24, '2870 kJ/mol', { c: 'x', at: 'n', cls: 'sm', gap: 0 }), bar(350, 1.7, 'h', 'ATP'), s.label(350, 180, '30.5 kJ/mol', { c: 'h', at: 'n', cls: 'sm', gap: 0 }), li('It releases a **small amount** of energy: little is lost as heat.', 1)]);
  say('Second, it is hydrolysed in one step, so the energy is available at once.', li('It is hydrolysed in **one step**: energy at once.', 2));
  say('Third, it can give its phosphate to another molecule and make that molecule more reactive.', li('Its phosphate makes another molecule **more reactive**.', 3));
  say('Fourth, it is quickly formed again from ADP and phosphate.', li('It is quickly **formed again**.', 4)); }
scene('What ATP is used for');
{ const s = stage(330), Y = 165, m = s.draw((i, p, o, b) => b.bilayer(Array.from({ length: 42 }, (_, k) => [k * 12.4 - 4, Y]).filter(q => Math.abs(q[0] - 250) > 46), { r: 5.2 })), c = s.draw((i, p, o, b) => { const w = 34, g = i.g; return [-1, 1].map(z => `<path d="${smooth([[250 + z * 12, Y - 42], [250 + z * 46, Y - 40], [250 + z * 46, Y + 40], [250 + z * 12, Y + 42]].map(([x, y]) => [x + z * (y < Y ? g : 1 - g) * 14 - z * 4, y]), true)}" fill="${b.fill('#a98bff')}"/>`).join(''); }, { g: 0 }), I = s.draw((i, p, o, b) => [[-1.5, 0], [0, 1], [1.4, 2]].map(([dx, k]) => b.ball(250 + dx * i.s, lerp(Y + 100, Y - 100, i.q) + k * i.s * .25, 12, '#ffb454')).join(''), { q: 0, s: 22 }), A = pill(s, 380, 268, 'ATP', 'h', { z: 20 });
  say('One use is active transport: moving ions through a membrane, from a low to a high concentration.', [m, c, I, s.label(12, 306, 'low concentration', { at: 'e', c: 'm', cls: 'sm', gap: 0 }), s.label(12, 22, 'high concentration', { at: 'e', c: 'm', cls: 'sm', gap: 0 })]);
  say('The phosphate from ATP binds to the carrier protein | and changes its shape. This moves the ion.', [A, A.to({ x: 318, y: 208 }, 1), I.to({ q: .48, s: 5 }, 1.2)], [c.to({ g: 1 }, .8), act(.1, () => { A.t = 'ADP'; A.c = 'b'; }, { box: s }), after(.4, [I.to({ q: 1, s: 22 }, 1.3), A.to({ x: 420, y: 262 }, 1)])]);
  say('Other uses are building large molecules such as proteins, | contraction of muscles, | and cell division.', li('Active transport'), li('Building large molecules, such as proteins'), [li('Contraction of muscles'), after(.9, li('Cell division'))]); }

scene('Common mistake');
say('Never write that energy is produced. | Energy cannot be made. It is released or transferred.', wrong('\\text{ATP produces energy.}'), text('Energy is **released** or **transferred**.'));
say('Write this: | energy is released when ATP is hydrolysed to ADP and phosphate.', null, text('“Energy is released when ATP is hydrolysed to ADP and Pᵢ.”'));

exam('Pre-Bac style', 'A muscle cell uses ATP to move ions across a membrane. Explain why ATP is suitable. (3)', 'Exam question. A muscle cell uses ATP to move ions across a membrane. Explain why ATP is suitable. Three marks.');
say('One: ATP is hydrolysed in a single step, | so energy is released immediately.', li('ATP is hydrolysed in a **single step**, so energy is released immediately.', 1), null);
say('Two: the amount of energy is small, close to what one transport step needs. | So little is lost as heat.', li('The amount is **small**, close to what one transport step needs, so little is lost as heat.', 2), null);
say('Three: the phosphate can bind to the carrier protein and change its shape, | and this moves the ion.', li('The phosphate can bind to the **carrier protein** and change its shape, which moves the ion.', 3), null);
say('Each point links a property of ATP to this process. A list of properties alone does not explain.', text('Link each **property** of ATP to the **process** in the question.'));

remember(['Remember. ATP is hydrolysed to ADP and phosphate, and this releases energy.', 'ATP + H₂O → ADP + Pᵢ releases energy.'], ['ATP synthase makes ATP again. This is phosphorylation, and it needs energy.', '**ATP synthase**: ADP + Pᵢ → ATP. Needs energy.'], ['ATP suits cells: a small amount of energy, in one step, and quickly formed again.', 'Small amount, one step, quickly formed again.']);
