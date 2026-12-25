// accent #ff9cbd
// use bio.js
title('ATP production', 'Comparing the two');
{ const s = stage(230, { bare: true }), a = s.draw((i, p, o, b) => chloroplast(b, 120, 110, .5)), m = s.draw((i, p, o, b) => mitochondrion(b, 350, 110, .5)); say('Comparing chloroplasts and mitochondria. | You will learn what is the same, what is different, and how to write a comparison for full marks.', [a, m]); }

scene('What is the same');
{ const s = stage(390), c = chainMem(s, 'thyl', { y: 100, X: [70, 170, 270], S: 400, names: ['', '', ''] }), d = chainMem(s, 'mito', { y: 295, X: [70, 170, 270], S: 400, names: ['', '', ''] });
  [c, d].forEach(q => { q.H.o = .9; });
  say('Both organelles make ATP by chemiosmosis. | Above is a chloroplast membrane, below a mitochondrial membrane.', [c.base, d.base], [s.label(12, 16, 'chloroplast', { c: 'h', at: 'e', cls: 'sm', gap: 0 }), s.label(12, 374, 'mitochondrion', { c: '#ffb3a6', at: 'e', cls: 'sm', gap: 0 })]);
  say('In both, electrons pass along a transport chain in a membrane.', [c.live, d.live, c.move(4), d.move(4), li('Electrons pass along a transport chain in a **membrane**.')]);
  say('Their energy pumps H plus across the membrane.', [c.H, d.H, c.pump(2.6), d.pump(2.6), li('Their energy pumps **H⁺** across the membrane.')]);
  say('H plus flow back through ATP synthase, which makes ATP.', [c.run(4, 2.6), d.run(4, 2.6), li('H⁺ flow back through **ATP synthase**: ATP.')]);
  say('Both organelles have a double membrane, circular DNA and seventy S ribosomes.', li('Double membrane, circular DNA, 70S ribosomes')); }
scene('What is different');
{ const t = table([['', 'Chloroplast', 'Mitochondrion'], ['Name', 'photo-phosphorylation', 'oxidative phosphorylation'], ['Energy from', 'light', 'glucose'], ['Electrons from', 'water', 'NADH, FADH₂'], ['Final acceptor', 'NADP⁺', 'O₂'], ['O₂ is', 'released', 'used'], ['H⁺ pumped into', 'thylakoid lumen', 'intermembrane space']], { size: 20 });
  say('The names are photophosphorylation in chloroplasts, | and oxidative phosphorylation in mitochondria.', [t.row(0), after(.4, [t.cell(1, 0), t.cell(1, 1)])], t.cell(1, 2));
  say('The energy comes from light in chloroplasts, whereas it comes from glucose in mitochondria.', t.row(2));
  say('The electrons come from water, whereas in mitochondria they come from NADH and FADH two.', t.row(3));
  say('The final acceptor is NADP plus, whereas in mitochondria it is oxygen.', t.row(4));
  say('So chloroplasts release oxygen, and mitochondria use it.', t.row(5));
  say('H plus are pumped into the thylakoid lumen, or into the intermembrane space.', t.row(6)); }

scene('Sulphur bacteria');
{ const s = stage(330), v = s.draw((i, p, o, b) => `<path d="M0 330L0 292Q90 286 130 250L158 150Q180 138 202 150L232 252Q280 288 500 292V330Z" fill="${b.fill('#5b4640', 'v')}"/>` + [0, 1, 2, 3, 4, 5, 6].map(k => { const u = (i.t + k / 7) % 1; return `<circle cx="${180 + 26 * Math.sin(k * 2 + u * 4) * u}" cy="${146 - 130 * u}" r="${12 + 24 * u}" fill="#8b8496" opacity="${.5 * (1 - u)}"/>`; }).join(''), { t: 0 }), ba = s.draw((i, p, o, b) => [[330, 90, 20], [410, 150, -25], [320, 200, 10], [440, 60, 40]].map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-34" y="-15" width="68" height="30" rx="15" fill="${b.fill('#f4d35e')}" stroke="#fff3b8" stroke-width="2"/></g>`).join(''));
  say('Some bacteria near hot springs in the deep sea make ATP without light and without food.', [v, v.to({ t: 3 }, 12, lin), ba]);
  say('They take electrons from hydrogen sulphide, H two S.', [s.label(180, 232, 'H₂S', { c: 'g' }), li('Electrons come from **hydrogen sulphide**, H₂S.', 1)]);
  say('The electrons pass along a chain in the cell membrane, which pumps H plus out.', li('A chain in the cell membrane pumps H⁺ out.', 2));
  say('H plus flow back through ATP synthase, and ATP is made. | Oxygen is the final electron acceptor.', li('H⁺ flow back through ATP synthase: **ATP**.', 3), li('O₂ is the final electron acceptor.', 4));
  say('With this energy they make organic molecules. This is chemosynthesis.', text('**Chemosynthesis**: making organic molecules with energy from inorganic substances instead of light.')); }
scene('Endosymbiosis');
{ const s = stage(270), c = s.draw((i, p, o, b) => b.blob(290, 135, 170, 112, '#33285e', { op: .85, k: .025 }) + b.nucleus(370, 130, 42)), ba = s.draw((i, p, o, b) => `<g transform="translate(${i.x} ${i.y}) rotate(-12)">${i.m > .02 ? `<ellipse rx="${58}" ry="${34}" fill="none" stroke="#ffb3a6" stroke-width="4" opacity="${i.m}"/>` : ''}<rect x="-44" y="-22" width="88" height="44" rx="22" fill="${b.fill('#d9604e')}" stroke="#ffd0c8" stroke-width="2.5"/><ellipse rx="19" ry="8" fill="none" stroke="#fff" stroke-width="3"/></g>`, { x: 55, y: 215, m: 0 });
  say('Endosymbiosis is the theory that mitochondria and chloroplasts were once free bacteria | that lived inside a larger cell.', [c, ba, text('**Endosymbiosis**: mitochondria and chloroplasts were once free bacteria that lived inside a larger cell.')], ba.to({ x: 225, y: 150, m: 1 }, 2));
  say('The evidence: they have circular DNA, | seventy S ribosomes, | and a double membrane, | and they divide like bacteria.', li('Circular DNA'), li('70S ribosomes'), li('A double membrane'), li('Division like bacteria')); }

scene('Common mistake');
say('Do not mix up NAD and NADP.', wrong('\\text{NADP in respiration}'));
say('P is for photosynthesis: NADP. | Respiration uses NAD and FAD.', text('**P** for **p**hotosynthesis: **NADP**.'), text('Respiration: **NAD** and **FAD**.'));

exam('Based on Bac 2023, section 1, question k', 'Give five similarities or differences between oxidative phosphorylation and photophosphorylation. (5)', 'Exam question. Give five similarities or differences between oxidative phosphorylation and photophosphorylation.');
say('One: both use an electron transport chain to pump H plus. | Two: both use ATP synthase.', li('**Both** use an electron transport chain to pump H⁺.', 1), li('**Both** use ATP synthase.', 2));
say('Three: the energy comes from glucose in mitochondria, whereas it comes from light in chloroplasts.', li('Energy: glucose in mitochondria, **whereas** light in chloroplasts.', 3));
say('Four: the electrons come from NADH and FADH two, whereas in chloroplasts they come from water.', li('Electrons: NADH and FADH₂, **whereas** water in chloroplasts.', 4));
say('Five: oxygen is the final acceptor in mitochondria, whereas NADP plus is in chloroplasts.', li('Final acceptor: O₂ in mitochondria, **whereas** NADP⁺ in chloroplasts.', 5));
exam('Based on Bac 2024, section 1, question b', 'Compare ATP production in sulphur bacteria with that in plant cells. Give three points. (3)', 'Second question. Compare ATP production in sulphur bacteria with that in plant cells. Give three points.');
say('Like plants, they use a transport chain that pumps H plus, and ATP synthase.', li('**Like** plants: a transport chain that pumps H⁺, and ATP synthase.', 1));
say('Unlike plants, their electrons come from hydrogen sulphide and not from water.', li('**Unlike** plants: electrons from H₂S, not from water.', 2));
say('Unlike plants, their final acceptor is oxygen and not NADP plus.', li('**Unlike** plants: the final acceptor is O₂, not NADP⁺.', 3));
exam('Based on Bac 2024, section 1, questions c and d', 'A deep-sea worm has no mouth. Sulphur bacteria live inside it. Explain how both benefit. (3)', 'Third question. A deep-sea worm has no mouth. Sulphur bacteria live inside it. Explain how both benefit.');
say('The worm gives the bacteria a protected place, and brings hydrogen sulphide, oxygen and carbon dioxide in its blood.', li('The worm protects the bacteria and brings **H₂S, O₂ and CO₂** in its blood.', 1));
say('The bacteria use hydrogen sulphide to make ATP, and use this ATP to make organic molecules from carbon dioxide.', li('The bacteria use H₂S to make ATP, and with it **organic molecules** from CO₂.', 2));
say('These molecules feed the worm. No light or plants are needed.', li('These molecules **feed the worm**. No light or plants are needed.', 3));

remember(['Remember. The mechanism is the same: transport chain, H plus gradient, ATP synthase.', 'Same: transport chain, H⁺ gradient, ATP synthase.'], ['The source of energy, the source of electrons and the final acceptor are different.', 'Different: energy source, electron source, final acceptor.'], ['In a comparison, write both sides with whereas.', 'Comparison: both sides, with **whereas**.']);
