// accent #ff9cbd
// use bio.js
title('ATP production', 'Chemiosmosis');
{ const s = stage(340, { bare: true }), c = chainMem(s, 'mito', { y: 180 }); say('Chemiosmosis. | You will learn how a difference in H plus concentration is used to make ATP, and how to write a full-mark description.', c.base, [c.live, c.H, c.pump(2.5), c.move(5), after(1.5, c.run(5, 3))]); }

const M = () => { const s = stage(400), c = chainMem(s, 'mito', { y: 205 }); return { s, c, side: [s.label(12, 18, 'intermembrane space', { at: 'e', c: 'm', cls: 'sm', gap: 0 }), s.label(12, 384, 'matrix', { at: 'e', c: 'm', cls: 'sm', gap: 0 })] }; };
scene('What chemiosmosis is');
{ const { s, c, side } = M(); c.H.q = 1;
  say('Chemiosmosis happens at a membrane that has more H plus on one side than on the other.', [c.base, side, c.H]);
  say('H plus diffuse down their concentration gradient through ATP synthase, and this makes ATP.', [c.live, c.run(5, 3), text('**Chemiosmosis**: H⁺ diffuse down their concentration gradient through ATP synthase, and this makes ATP.')]);
  say('A concentration gradient is a difference in concentration between two places.', text('**Concentration gradient**: a difference in concentration between two places.'));
  say('ATP synthase is an enzyme in the membrane with a channel for H plus.', text('**ATP synthase**: an enzyme in the membrane with a channel for H⁺.')); }

scene('Step by step');
{ const { s, c, side } = M();
  say('This is the inner membrane of a mitochondrion. | Electrons pass along the electron transport chain and release energy.', [c.base, side], [c.live, c.move(4.5, 1.9), li('Electrons pass along the **electron transport chain** and release energy.', 1)]);
  say('This energy pumps H plus across the membrane, by active transport.', [c.H, c.pump(3.4), li('This energy pumps **H⁺** across the membrane by **active transport**.', 2)]);
  say('H plus accumulate on one side, so a gradient forms.', li('H⁺ accumulate on one side: a **gradient** forms.', 3));
  say('The membrane is not permeable to H plus. | They can return only through ATP synthase.', null, [c.syn.pulse(), li('H⁺ can return only through **ATP synthase**.', 4)]);
  say('H plus diffuse through the enzyme and make part of it rotate. | This rotation provides the energy to join ADP and phosphate: ATP is made.', [c.run(6, 4), li('H⁺ diffuse through it and make part of it **rotate**.', 5)], li('ADP + Pᵢ → **ATP** + H₂O', 6)); }

scene('Two organelles');
{ const s = stage(250), a = s.draw((i, p, o, b) => chloroplast(b, 125, 110, .5)), m = s.draw((i, p, o, b) => mitochondrion(b, 375, 110, .5)), t = table([['', 'Chloroplast', 'Mitochondrion'], ['H⁺ pumped into', 'thylakoid lumen', 'intermembrane space'], ['ATP made in', 'stroma', 'matrix']], { board: 1, size: 20 });
  say('The process is the same in chloroplasts and in mitochondria. | The compartments have different names.', [a, s.label(125, 205, 'chloroplast', { c: 'h' }), m, s.label(375, 205, 'mitochondrion', { c: '#ffb3a6' })], [t.in, t.row(0)]);
  say('In the chloroplast, H plus are pumped into the thylakoid lumen. In the mitochondrion, into the intermembrane space.', t.row(1));
  say('ATP is made in the stroma of the chloroplast, and in the matrix of the mitochondrion.', t.row(2)); }
scene('H⁺ and pH');
{ const s = stage(230), sc = s.draw((i, p, o, b) => { let g = ''; for (let k = 0; k <= 10; k++) g += `<rect x="${26 + k * 41}" y="70" width="40" height="44" rx="6" fill="${b.fill(mix(mix('#ff5a4f', '#ffd84f', k / 5), '#4f8bff', (k - 4) / 6), 'v')}"/>` + b.txt(46 + k * 41, 92, k + 2, '#14101f', 19); return g; });
  say('pH shows the concentration of H plus. | More H plus means a lower pH.', [sc, s.label(26, 44, 'more H⁺', { c: 'x', at: 'e', gap: 0 }), s.label(474, 44, 'less H⁺', { c: 'b', at: 'w', gap: 0 }), text('**pH**: shows the concentration of H⁺.')], [eq('\\text{pH} = -\\log\\,[\\text{H}^+]'), text('**More** H⁺ means a **lower** pH.')]);
  say('So the side to which H plus are pumped has the lower pH. | In a chloroplast it is about five in the lumen, | and about eight in the stroma.', null, [s.flow(169, 172, 169, 120, 0, { c: 'g' }), s.label(169, 190, 'lumen: 5', { c: 'g' })], [s.flow(292, 172, 292, 120, 0, { c: 'h' }), s.label(292, 190, 'stroma: 8', { c: 'h' })]); }

scene('Common mistake');
say('ATP synthase does not pump H plus.', wrong('\\text{ATP synthase pumps H}^+'));
say('The electron transport chain pumps them, by active transport. | In ATP synthase they flow back, by diffusion.', text('**Transport chain**: pumps H⁺, active transport.'), text('**ATP synthase**: H⁺ flow back, diffusion.'));

exam('Based on Bac 2024, section 1, question a', 'Describe how a mitochondrion makes ATP by chemiosmosis. Include the origin of the energy. (8)', 'Exam question. Describe how a mitochondrion makes ATP by chemiosmosis. Include the origin of the energy. Eight marks, so write eight points.');
say('One: electrons are released from NADH and FADH two. | Two: these were formed when glucose was broken down in respiration. This is the origin of the energy.', li('Electrons are released from **NADH and FADH₂**…', 1), li('…formed when **glucose** was broken down in respiration. This is the origin of the energy.', 2));
say('Three: the electrons pass along the electron transport chain in the inner membrane. | Four: their energy pumps H plus from the matrix into the intermembrane space.', li('Electrons pass along the **transport chain** in the inner membrane.', 3), li('Their energy pumps H⁺ from the **matrix** into the **intermembrane space**.', 4));
say('Five: this makes an H plus concentration gradient. | Six: H plus diffuse back through ATP synthase. | Seven: their flow makes the enzyme rotate. | Eight: the enzyme joins ADP and phosphate to form ATP.', li('This makes an H⁺ concentration **gradient**.', 5), li('H⁺ diffuse back through **ATP synthase**.', 6), li('Their flow makes the enzyme **rotate**.', 7), li('It joins ADP and Pᵢ to form **ATP**.', 8));
exam('Based on Bac 2023, section 1, question j', 'The matrix has pH 7.8. Is the pH of the intermembrane space higher, equal or lower while ATP is made? Justify. (4)', 'Second question. The matrix has pH seven point eight. Is the pH of the intermembrane space higher, equal or lower while ATP is made? Justify.');
say('It is lower than seven point eight.', li('It is **lower** than 7.8.', 1));
say('H plus must diffuse through ATP synthase, so there must be a concentration gradient.', li('H⁺ must **diffuse** through ATP synthase, so there must be a gradient.', 2));
say('They move into the matrix, so their concentration is higher in the intermembrane space.', li('They move into the matrix, so [H⁺] is **higher in the intermembrane space**.', 3));
say('A higher concentration of H plus means a lower pH.', li('Higher [H⁺] means a lower pH.', 4));
exam('Based on Bac 2025, section 1, question d', 'A drug makes the inner mitochondrial membrane permeable to H⁺. Explain the effect on ATP and on the cell. (3)', 'Third question. A drug makes the inner mitochondrial membrane permeable to H plus. Explain the effect on ATP and on the cell.');
say('One: H plus cross the membrane without passing through ATP synthase, so the gradient is lost.', li('H⁺ cross without passing through ATP synthase: the **gradient is lost**.', 1));
say('Two: ATP synthase makes much less ATP. The energy is released as heat.', li('**Much less ATP** is made. The energy is released as heat.', 2));
say('Three: there is too little ATP for active transport and protein synthesis, so the cell may die.', li('Too little ATP for active transport and protein synthesis: the cell may die.', 3));

remember(['Remember. The electron transport chain pumps H plus and builds a gradient.', 'Transport chain pumps H⁺: **gradient**.'], ['H plus diffuse back through ATP synthase, which rotates and makes ATP.', 'H⁺ diffuse back through **ATP synthase**: ATP.'], ['The side with more H plus has the lower pH.', 'More H⁺ = **lower pH**.']);
