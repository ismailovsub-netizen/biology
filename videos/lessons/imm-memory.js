// accent #ff9cbd
// use bio.js
// use bio2.js
const pr = t => t < 0 ? 0 : 17 / (1 + Math.exp(-(t - 11) / 1.3)) * Math.exp(-Math.max(0, t - 12) / 11), se = t => t < 40 ? 0 : 100 / (1 + Math.exp(-(t - 45) / 1)) * Math.exp(-Math.max(0, t - 47) / 60), ab = t => pr(t) + se(t);
title('Immune system', 'Immune memory');
{ const g = graph({ x: [0, 90], y: [0, 105], h: 280, bare: true, axes: false }); say('Immune memory. | You will learn why a second contact with the same pathogen usually does not make you ill.', g.fn(ab, 'f', { d: 4 })); }

scene('Two responses');
{ const g = graph({ x: [-6, 92], y: [-14, 112], h: 400, xt: [20, 40, 60, 80], names: ['', ''] }), c = g.fn(ab, 'f', { a: 0, b: 40, d: 3 });
  say('This graph shows the amount of one antibody in the blood.', [g.label(91, 6, 'days', { c: 'm', at: 'w', cls: 'sm', gap: 0 }), g.label(1.5, 108, 'antibody concentration', { c: 'm', at: 'e', cls: 'sm', gap: 0 })]);
  say('On day zero, there is a first contact with an antigen. | The primary response starts after about seven to ten days, and its peak is low.', [g.seg(0, 32, 0, 3, { arrow: 1, c: 'k' }), g.label(1, 38, '1st contact', { at: 'ne', cls: 'sm', gap: 0 })], [c, after(1.5, g.label(14, 18, 'primary', { c: 'b', at: 'ne', cls: 'sm' })), text('**Primary response**: the adaptive response to the first contact with an antigen.')]);
  say('On day forty, the same antigen enters again. | The secondary response starts after one to three days. Its peak is ten to one hundred times higher, and it lasts longer.', [g.seg(40, 42, 40, 5, { arrow: 1, c: 'k' }), g.label(39, 50, '2nd contact', { at: 'nw', cls: 'sm', gap: 0 })], [g.fn(ab, 'f', { a: 40, b: 90, d: 3 }), after(1.5, g.label(56, 100, 'secondary', { c: 'h', at: 'ne', cls: 'sm' })), text('**Secondary response**: the response to a later contact with the same antigen.')]);
  say('Memory cells make it faster, larger and longer-lasting.', text('**Memory cells** make it faster, larger and longer-lasting.')); }

scene('Compare');
{ const t = table([['', 'Primary', 'Secondary'], ['Delay', 'about 7 to 10 days', 'about 1 to 3 days'], ['Peak', 'low', '10 to 100 times higher'], ['Lasts', 'short', 'longer'], ['Symptoms', 'often', 'usually none']], { board: 1, size: 21 });
  say('Compare the two. | The delay is shorter,', [t.in, t.row(0)], t.row(1)); say('the peak is higher,', t.row(2)); say('and it lasts longer.', t.row(3)); say('In a secondary response there are usually no symptoms.', t.row(4)); }

scene('Why it is faster');
{ const s = stage(330), pos = Array.from({ length: 24 }, (_, k) => [45 + (k % 8) * 58.5, 50 + (k >> 3) * 62]), HOT = [10], M = [2, 5, 8, 11, 13, 15, 17, 20, 22], D = s.draw((i, p, o, b) => pos.map(([x, y], k) => { const h = k === 10 ? 1 : M.includes(k) ? i.mem : 0; return cellR(b, x, y, 20, mix(mix('#6d668a', ['#8f86b8', '#5a6b8a', '#7a6d5a'][k % 3], .6), h && k !== 10 || (k === 10 && i.mem) ? CELL.mem : CELL.B, h), { nr: .5, seed: k % 5 + 1 }) + (h ? tcr(b, x, y - 17, 0, '#ff7f76', .6 * h) : ''); }).join('') + (i.pl > 0 ? Array.from({ length: 14 }, (_, k) => { const u = Math.max(0, Math.min(1, i.pl * 1.6 - k * .04)); return u ? ig(b, 25 + k * 34.5, 230 + ((k * .618) % 1) * 65, { s: .5 * u, r: (k * 77) % 360, tip: '#ff7f76' }) : ''; }).join('') : ''), { mem: 0, pl: 0 });
  say('Before the first contact, only a few B-cells have the complementary receptor. | They need days to divide.', [D, text('**Before**: only a few B-cells have the complementary receptor. They need days to divide.')], null);
  say('After it, there are many memory cells with that receptor.', [D.to({ mem: 1 }, 1.4), text('**After**: many **memory cells** with that receptor.')]);
  say('So at the second contact: one, the antigen binds to memory B-cells.', li('The antigen binds to **memory B-cells**.', 1));
  say('Two: they divide at once. | Three: many plasma cells form, and secrete a large amount of antibody.', li('They divide at once.', 2), [D.to({ pl: 1 }, 2), li('Many **plasma cells** form and secrete a large amount of antibody.', 3)]);
  say('Four: the pathogen is destroyed before symptoms appear.', li('The pathogen is destroyed **before symptoms** appear.', 4)); }

scene('When memory does not protect');
{ const s = stage(230), d = s.draw((i, p, o, b) => virus(b, 110, 115, 48, '#8f6bb8', '#ff7f76', .31, 0) + (i.k > 0 ? `<g opacity="${i.k}">` + virus(b, 390, 115, 48, '#8f6bb8', '#5fdc92', .31, 2) + '</g>' : '') + ig(b, 204, 115, { r: -90, s: .9, tip: '#ff7f76' }) + (i.k > 0 ? `<g opacity="${i.k}">` + ig(b, lerp(270, 285, i.b), 115, { r: 90, s: .9, tip: '#ff7f76' }) + b.txt(300, 40, '✕', '#ff7f76', 38) + '</g>' : ''), { k: 0, b: 0 });
  say('Influenza can make you ill again and again. | One: the virus mutates, so its surface antigens change shape. This is antigenic drift.', d, [d.to({ k: 1 }, 1.4), s.label(110, 210, 'last year', { cls: 'sm' }), s.label(390, 210, 'this year', { cls: 'sm' }), li('The virus mutates: its surface antigens change shape. This is **antigenic drift**.', 1)]);
  say('Two: the receptors of the memory cells are no longer complementary.', li('The receptors of the memory cells are no longer **complementary**.', 2));
  say('Three: a new primary response is needed, so you can fall ill again.', li('A new **primary** response is needed, so you can fall ill again.', 3)); }

scene('Common mistake');
say('Do not write only that the second response is faster.', wrong('\\text{It is faster.}'));
say('Write all three: faster, larger and longer-lasting. | Then give the reason: memory cells. | Use numbers when there is a graph.', text('Write all three: **faster, larger, longer-lasting**.'), text('Reason: **memory cells**.'), text('Quote numbers from the graph.'));

exam('Pre-Bac style', 'Antibodies peak at 12 units after a first infection and at 480 after a second. Compare and explain. (3)', 'Exam question. Antibodies peak at twelve units after a first infection, and at four hundred eighty units after a second. Compare and explain.');
say('One: divide the two peaks. | Four hundred eighty divided by twelve is forty.', li('Divide the two peaks:', 1), eq('\\frac{480}{12} = 40', { left: 1 }));
say('Two: describe. The second peak is forty times higher.', li('**Describe**: the second peak is 40 times higher (480 against 12 units).', 2));
say('Three: explain. Memory cells from the first infection divide quickly into many plasma cells.', li('**Explain**: memory cells from the first infection divide quickly into many plasma cells.', 3));
exam('Based on Bac 2024, section 1, question e', 'How does the immune system respond when it meets the same pathogen again? (2)', 'A second question. How does the immune system respond when it meets the same pathogen again?');
say('One: memory B-cells and T-cells from the first contact recognise the antigen.', li('**Memory** B- and T-cells from the first contact recognise the antigen.', 1));
say('Two: they divide rapidly, and plasma cells quickly make many antibodies, usually before symptoms.', li('They divide rapidly. Plasma cells quickly make many antibodies, usually before symptoms.', 2));

remember(['Remember. The secondary response is faster, larger and longer-lasting.', 'Secondary: **faster, larger, longer-lasting**.'], ['The reason is memory cells.', 'Reason: **memory cells**.'], ['Memory is specific for one antigen.', 'Memory is **specific** for one antigen.']);
