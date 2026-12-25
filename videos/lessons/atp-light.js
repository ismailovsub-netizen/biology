// accent #ff9cbd
// use bio.js
title('ATP production', 'The light-dependent reaction');
{ const s = stage(330, { bare: true }), c = chainMem(s, 'thyl', { y: 175 }); say('The light-dependent reaction. | You will learn how light energy is used to make ATP and NADPH, and where the oxygen comes from.', c.base, [c.live, c.H, c.pump(3), c.move(5), after(1.5, c.run(4.5, 2.6))]); }

scene('Where it happens');
{ const s = stage(280), c = s.draw((i, p, o, b) => chloroplast(b, 250, 140, 1));
  say('The light-dependent reaction happens in the chloroplast.', c);
  say('The flat sacs are thylakoids. Their membrane contains the pigments. | A stack of thylakoids is a granum.', [s.label(190, 52, 'thylakoids', { c: '#c9ff9e', cls: 'sm' }), text('**Thylakoid**: a flat sac. Its membrane contains the pigments.')], text('**Granum**: a stack of thylakoids.'));
  say('The space inside a thylakoid is the lumen. | The fluid around the thylakoids is the stroma.', text('**Lumen**: the space inside a thylakoid.'), [s.label(400, 192, 'stroma', { c: 'k', cls: 'sm' }), text('**Stroma**: the fluid around the thylakoids.')]);
  say('A photosystem is a complex of pigments and proteins in the thylakoid membrane. It absorbs light.', text('**Photosystem**: a complex of pigments and proteins in the membrane that absorbs light.')); }

const part = (o = {}) => { const s = stage(400), c = chainMem(s, 'thyl', { y: 195 }); return { s, c, side: [s.label(12, 18, 'stroma', { at: 'e', c: 'm', cls: 'sm', gap: 0 }), s.label(12, 384, 'lumen', { at: 'e', c: 'm', cls: 'sm', gap: 0 })], light: x => s.draw((i, p, q, b) => [0, 1].map(k => sv.arrow(x - 62 + k * 20, 60, lerp(x - 62 + k * 20, x - 22 + k * 20, p), lerp(60, 146, p), '#ffe36a', 5)).join(''), {}, .8) }; };
scene('Water and light');
{ const { s, c, side, light } = part(), w = s.draw((i, p, q, b) => b.pill(66, 288, i.split < .5 ? '2 H₂O' : 'O₂', i.split < .5 ? 'b' : '#ffffff', 19) + (i.split < .5 ? '' : [0, 1, 2, 3].map(k => b.ball(66 + (k - 1.5) * 30, lerp(288, 338, (i.split - .5) * 2), 12, '#ff7f76') + b.txt(66 + (k - 1.5) * 30, lerp(288, 338, (i.split - .5) * 2), 'H⁺', '#14101f', 12)).join('')), { split: 0 });
  say('This is the thylakoid membrane. | Above it is the stroma, below it the lumen.', c.base, side);
  say('Light gives energy to electrons in photosystem two. | These electrons leave the chlorophyll.', [light(66), li('Light gives energy to electrons in **photosystem II**. They leave the chlorophyll.', 1)], [c.live, c.el.to({ t: .22 }, 1.2)]);
  say('The lost electrons must be replaced. | Water is split. This is photolysis.', null, [w, after(.7, w.to({ split: 1 }, 1.2)), li('**Photolysis**: water is split. Its electrons replace the lost ones, and O₂ is released.', 2)]);
  say('The electrons from water go to photosystem two, | and oxygen is released.', null, null);
  say('The equation is: two water molecules give four H plus, four electrons and one oxygen molecule.', eq('2\\,\\text{H}_2\\text{O} \\to 4\\,\\text{H}^+ + 4\\,e^- + \\text{O}_2', { left: 1 })); }
scene('The electron transport chain');
{ const { s, c, side, light } = part(), n = pill(s, 262, 34, 'NADP⁺', 'g');
  say('The electrons pass along the electron transport chain and release energy.', [c.base.map(a => a), side, c.live, c.el.to({ t: .62 }, 3.4, lin), li('The electrons pass along the **electron transport chain** and release energy.', 3)]);
  say('This energy pumps H plus from the stroma into the lumen.', [c.H, c.pump(3.4), li('This energy pumps **H⁺** from the stroma into the lumen.', 4)]);
  say('In photosystem one, light gives energy to the electrons again.', [light(278), li('Light gives energy to the electrons again in **photosystem I**.', 5)]);
  say('The electrons are taken up by NADP plus, | which becomes NADPH in the stroma.', [n, c.el.to({ t: 1.9 }, 3, lin)], [act(.1, () => { n.t = 'NADPH'; n.c = 'h'; }, { box: s }), li('The electrons reduce **NADP⁺ to NADPH** in the stroma.', 6)]);
  say('Now there is much more H plus in the lumen than in the stroma. | H plus flow back through ATP synthase, which makes ATP. | This is photophosphorylation.', null, [c.run(4.5, 3), li('H⁺ flow back through **ATP synthase**, which makes ATP: **photophosphorylation**.', 7)], null); }

scene('Reduction and oxidation');
say('Reduction is gaining electrons. | Oxidation is losing electrons.', text('**Reduction**: gaining electrons.'), text('**Oxidation**: losing electrons.'));
say('NADP plus gains two electrons and one H plus, so it is reduced to NADPH.', eq('\\text{NADP}^+ + 2\\,e^- + \\text{H}^+ \\to \\text{NADPH}', { left: 1 }));
say('NADPH carries these electrons to the Calvin cycle.', text('NADPH carries the electrons to the **Calvin cycle**.'));
scene('Cyclic flow');
{ const s = stage(270), c = chainMem(s, 'thyl', { y: 165, names: ['', 'chain', 'PS I'] }); c.C[0].o = 0; const lo = s.draw((i, p, q, b) => sv.path('M278 118C262 52 190 52 174 112', '#fff06a', 4, 'stroke-dasharray="8 7"') + [0, 1, 2].map(k => { const u = (i.t + k / 3) % 1, a = 2 * Math.PI * u; return b.ball(226 + 54 * Math.cos(a), 150 + (Math.sin(a) < 0 ? 72 : 12) * Math.sin(a), 11, '#fff06a') + b.txt(226 + 54 * Math.cos(a), 150 + (Math.sin(a) < 0 ? 72 : 12) * Math.sin(a), 'e⁻', '#14101f', 12); }).join(''), { t: 0 }), t = table([['', 'Non-cyclic', 'Cyclic'], ['Photosystems', 'II and I', 'I only'], ['Photolysis, O₂', 'yes', 'no'], ['Makes', 'ATP, NADPH', 'ATP only']], { board: 1, size: 21 });
  say('Electrons from photosystem one can also return to the chain, instead of going to NADP plus. | This is cyclic flow.', [c.base, lo, lo.to({ t: -3 }, 7, lin)], null);
  say('It uses only photosystem one.', [t.in, t.row(0), after(.3, t.row(1))]);
  say('There is no photolysis, so no oxygen is released.', t.row(2));
  say('It makes ATP, but no NADPH.', t.row(3));
  say('This gives extra ATP. | The Calvin cycle needs three ATP for every two NADPH.', null, text('The Calvin cycle needs **3 ATP for every 2 NADPH**.')); }

scene('Common mistake');
say('The oxygen does not come from carbon dioxide.', wrong('\\text{O}_2 \\text{ comes from } \\text{CO}_2'));
say('It comes from water, at photosystem two.', text('O₂ comes from **water**, at photosystem II.'));
say('And photolysis does not supply the energy. Light does. | Photolysis replaces the lost electrons.', text('**Light** supplies the energy. Photolysis **replaces the electrons**.'), null);

exam('Pre-Bac style', 'Algae get water that contains heavy oxygen, ¹⁸O. Where is the ¹⁸O found later? Explain. (2)', 'Exam question. Algae get water that contains heavy oxygen, oxygen eighteen. Where is it found later? Explain.');
say('One: photolysis splits water, and the oxygen atoms of the water form O two.', [li('Photolysis splits **water**, and its oxygen atoms form O₂.', 1), eq('2\\,\\text{H}_2\\g{\\text{O}} \\to 4\\,\\text{H}^+ + 4\\,e^- + \\g{\\text{O}_2}', { left: 1 })]);
say('Two: so the heavy oxygen is in the O two that is released. | It is not in the glucose, because the oxygen in glucose comes from carbon dioxide.', li('So the ¹⁸O is in the **released O₂**, not in the glucose: the oxygen in glucose comes from CO₂.', 2), null);

remember(['Remember. Light and water go in. ATP, NADPH and oxygen come out.', 'In: light, water. Out: **ATP, NADPH, O₂**.'], ['Photolysis splits water, replaces the electrons and releases oxygen.', '**Photolysis**: replaces electrons, releases O₂.'], ['Electron transport pumps H plus into the lumen. H plus flow back through ATP synthase.', 'H⁺ pumped into the **lumen**, back through **ATP synthase**.']);
