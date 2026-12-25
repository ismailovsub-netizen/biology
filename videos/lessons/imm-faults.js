// accent #ff9cbd
// use bio.js
// use bio2.js
const cur = P => x => { let k = 1; while (k < P.length - 1 && x > P[k][0]) k++; const [a, u] = P[k - 1], [b, v] = P[k], q = Math.max(0, Math.min(1, (x - a) / (b - a))); return u + (v - u) * q * q * (3 - 2 * q); }, TH = cur([[0, 100], [1.1, 48], [2.2, 68], [7.5, 24], [10, 6]]), VI = cur([[0, 0], [1.1, 86], [2.4, 16], [6.5, 26], [10, 92]]);
title('Immune system', 'When it goes wrong');
{ const g = graph({ x: [0, 10], y: [0, 104], h: 270, bare: true, axes: false }); say('When it goes wrong. | You will learn about autoimmune diseases, allergy, and how HIV weakens the immune system.', g.fn(TH, 'b', { d: 3 }), g.fn(VI, 'x', { d: 3 })); }

scene('Three kinds of failure');
say('In an autoimmune disease, the immune system destroys the own cells of the body.', text("**Autoimmune disease**: the immune system destroys the body's **own** cells."));
say('An allergy is a strong immune response to a harmless substance, such as pollen.', text('**Allergy**: a strong immune response to a **harmless** substance, such as pollen.'));
say('In immunodeficiency, the immune system is too weak to protect the body. AIDS is an example.', text('**Immunodeficiency**: the immune system is **too weak** to protect the body. Example: AIDS.'));

scene('Autoimmune diseases');
{ const s = stage(260), d = s.draw((i, p, o, b) => [[290, 80], [365, 65], [435, 105], [320, 160], [400, 175], [465, 190]].map(([x, y], k) => { const z = k < 4 ? Math.max(0, Math.min(1, i.q * 2 - 1 - k * .15)) : 0; return `<g opacity="${1 - .75 * z}">` + cellR(b, x, y, 34 - 8 * z, mix('#e0b050', '#6d668a', z), { nr: .42, k: .04 + .12 * z, seed: k + 1 }) + '</g>'; }).join('') + [[290, 80], [320, 160], [365, 65]].map(([x, y], k) => { const u = Math.min(1, i.q * 2), X = lerp(40, x - 62, u), Y = lerp(60 + k * 70, y + (k === 2 ? -8 : 0), u); return tcr(b, X + 22, Y, 90, '#ffd9e6', .7) + cellR(b, X, Y, 25, CELL.Tc, { nr: .55 }); }).join(''), { q: 0 });
  say('In type one diabetes, T-cells destroy the cells of the pancreas that make insulin.', [d, d.to({ q: 1 }, 4), s.label(390, 240, 'insulin-making cells', { c: 'g', cls: 'sm' }), s.label(70, 240, 'T-cells', { c: 'f', cls: 'sm' })]);
  const t = table([['Disease', 'What is destroyed'], ['Type 1 diabetes', 'insulin-making cells of the pancreas'], ['Multiple sclerosis', 'myelin sheath around nerve fibres'], ['Rheumatoid arthritis', 'tissue in the joints']], { board: 1, size: 21 });
  say('Three examples. | Type one diabetes: insulin-making cells.', [t.in, t.row(0)], t.row(1)); say('Multiple sclerosis: the myelin sheath around nerve fibres.', t.row(2)); say('Rheumatoid arthritis: tissue in the joints.', t.row(3)); }

scene('Allergy');
{ const s = stage(300), d = s.draw((i, p, o, b) => { const X = 330, Y = 160, R = 82; let g = cellR(b, X, Y, R, CELL.mast, { nr: .32 }); for (let k = 0; k < 12; k++) { const a = k * 2.4, r = 40 + (k * 13) % 30, u = Math.max(0, Math.min(1, i.hi * 1.5 - k * .04)), x0 = X + r * Math.cos(a), y0 = Y + r * Math.sin(a); g += b.ball(lerp(x0, X + (R + 50 + (k * 29) % 40) * Math.cos(a), u), lerp(y0, Y + (R + 30 + (k * 17) % 30) * Math.sin(a), u), 7, '#ffe14d'); }
    if (i.ig > 0) g += [180, 215, 145, 250].map((a, k) => { const t = a / 57.3, r = lerp(190, R + 24, Math.min(1, i.ig)); return ig(b, X + r * Math.cos(t), Y + r * Math.sin(t), { r: a + 90, s: .68, tip: '#5fdc92', op: i.ig }); }).join(''); if (i.al > 0) g += [180, 215, 145].map((a, k) => { const t = a / 57.3, r = lerp(300, R + 24 + 27, i.al); return ag(b, X + r * Math.cos(t), Y + r * Math.sin(t), 15, '#5fdc92', 0); }).join(''); return g; }, { ig: 0, al: 0, hi: 0 });
  say('An allergen is the harmless antigen that causes the allergy. | One: at the first contact, plasma cells make IgE antibodies against it.', null, [li('First contact: plasma cells make **IgE** antibodies against the harmless antigen (allergen).', 1)]);
  say('Two: the IgE binds to mast cells.', [d, d.to({ ig: 1 }, 1.4), s.label(330, 280, 'mast cell', { cls: 'sm' }), li('The IgE binds to **mast cells**.', 2)]);
  say('Three: at the next contact, the allergen binds to this IgE.', [d.to({ al: 1 }, 1.4), li('Next contact: the **allergen** binds to this IgE.', 3)]);
  say('Four: the mast cells release histamine. | The results are itching, swelling and a running nose.', [d.to({ hi: 1 }, 1.8), li('The mast cells release **histamine**: itching, swelling, a running nose.', 4)], null); }

scene('HIV and AIDS');
{ const g = graph({ x: [-.6, 10.9], y: [-14, 112], h: 380, xt: [[2.2, '12 weeks'], [6.2, '5 years'], [9.7, '10 years']], names: ['', ''] });
  say('HIV is a virus that infects and destroys helper T-cells.', text('HIV infects and destroys **helper T-cells**.'));
  say('In the first weeks, the virus multiplies fast. | The number of helper T-cells falls, then partly recovers.', [g.fn(VI, 'x', { a: 0, b: 2.4, d: 2 }), after(1, g.label(1.3, 90, 'virus', { c: 'x', at: 'ne', cls: 'sm' }))], [g.fn(TH, 'b', { a: 0, b: 2.4, d: 2 }), after(1, g.label(3.2, 70, 'helper T-cells', { c: 'b', at: 'ne', cls: 'sm' })), li('**First weeks**: the virus multiplies fast. Helper T-cells fall, then partly recover.', 1)]);
  say('For years, the number of helper T-cells falls slowly. | There are few symptoms.', [g.fn(VI, 'x', { a: 2.4, b: 7.5, d: 2.5, }), g.fn(TH, 'b', { a: 2.4, b: 7.5, d: 2.5 }), li('**Years**: helper T-cells fall slowly. Few symptoms.', 2)], null);
  say('Below about two hundred helper T-cells per cubic millimetre, the stage is called AIDS. | Infections and cancers develop that a healthy immune system would stop.', [g.fn(VI, 'x', { a: 7.5, b: 10, d: 2 }), g.fn(TH, 'b', { a: 7.5, b: 10, d: 2 }), g.seg(0, 22, 10.4, 22, { dash: 1, c: 'g' }), g.label(4.6, 22, '200 per mm³', { c: 'g', at: 'n', cls: 'sm' }), li('**AIDS**: below about 200 helper T-cells per mm³. Infections and cancers develop.', 3)], null); }

scene('Common mistake');
say('People usually do not die of HIV itself.', wrong('\\text{People die of HIV itself.}'));
say('They usually die of opportunistic infections or cancers. | These develop because the immune system is too weak.', text('They usually die of **opportunistic infections** or cancers.'), text('These develop because the immune system is too weak.'));

exam('Pre-Bac style', 'HIV does not infect B-cells directly, but patients make fewer new antibodies. Explain. (3)', 'Exam question. HIV does not infect B-cells directly, but patients make fewer new antibodies. Explain.');
say('One: HIV destroys helper T-cells.', li('HIV destroys **helper T-cells**.', 1));
say('Two: so fewer interleukins are released.', li('So fewer **interleukins** are released.', 2));
say('Three: B-cells are not fully activated, so few become plasma cells.', li('B-cells are not fully activated, so few become **plasma cells**.', 3));
exam('Based on Bac 2023, section 2, question c', 'A drug halves the number of T-cells. Suggest its effect on a viral infection. (3)', 'A second question. A drug halves the number of T-cells. Suggest its effect on a viral infection.');
say('One: there are fewer helper T-cells, so B-cells are activated less, and fewer antibodies are made.', li('Fewer **helper T-cells**: B-cells are activated less, so fewer antibodies are made.', 1));
say('Two: there are fewer cytotoxic T-cells, so fewer infected cells are destroyed.', li('Fewer **cytotoxic T-cells**: fewer infected cells are destroyed.', 2));
say('Three: the infection lasts longer and is more serious.', li('The infection lasts **longer** and is more serious.', 3));

remember(['Remember. Autoimmune disease: own cells are attacked. Allergy: a harmless substance.', '**Autoimmune**: own cells. **Allergy**: harmless substance.'], ['Mast cells with IgE release histamine.', 'Mast cells with **IgE** release histamine.'], ['HIV destroys helper T-cells, so both adaptive responses become weaker.', 'HIV destroys **helper T-cells**: both responses become weaker.']);
