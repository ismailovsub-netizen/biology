// accent #ff9cbd
// use bio.js
const route = (s) => { // nucleus, rough ER, Golgi and cell membrane, with one protein that can move
  const mem = s.draw((i, p, o, b) => { const P = []; for (let y = -6; y < 440; y += 12) { const d = Math.abs(y - 215); P.push([444 + (i.open > 0 && d < 34 ? 0 : 0), y, d]); } return b.bilayer(P.filter(q => !(i.open > 0 && q[2] < 30 * i.open)), { r: 5.5 }); }, { open: 0 });
  const nu = s.draw((i, p, o, b) => b.nucleus(62, 330, 92)), er = s.draw((i, p, o, b) => b.er(118, 222, 1.12)), go = s.draw((i, p, o, b) => b.golgi(265, 105, 1.15));
  const v = (x, y, c) => s.draw((i, p, o, b) => b.vesicle(i.x, i.y, i.r, 5, c), { x, y, r: 17 }), v1 = v(205, 215, '#8a78e8'), v2 = v(335, 135, '#ffb870'); return { mem, nu, er, go, v1, v2 }; };
title('Protein synthesis', 'The route out of the cell');
{ const s = stage(430, { bare: true }), c = route(s); s.el.style.height = '400px';
  say('The route out of the cell. | You will learn how a cell makes proteins for export, and how scientists found the route.', [c.mem, c.nu, c.er, c.go], [c.v1, c.v1.to({ x: 240, y: 145 }, 1.6), after(1.8, [c.v1.to({ o: 0 }, .3), c.v2, c.v2.to({ x: 420, y: 215 }, 1.8)])]); }

scene('Proteins for export');
{ const s = stage(300), free = s.draw((i, p, o, b) => b.blob(125, 155, 34, 17, '#3f8fae', { k: .03 }) + b.blob(125, 124, 42, 28, '#5a6bd6', { k: .03 })), bound = s.draw((i, p, o, b) => b.er(300, 130, 1.4));
  say('Some proteins work outside the cell: | insulin, antibodies and digestive enzymes, for example. They all leave by the same route.', [bound, s.label(378, 240, 'rough ER', { c: '#b9a7ff' })], text('Exported: insulin, antibodies, digestive enzymes'));
  say('Exported proteins are made on ribosomes attached to the rough endoplasmic reticulum, or rough ER.', [li('Proteins for **export**: ribosomes on the **rough ER**')]);
  say('Proteins used inside the cell are made on free ribosomes in the cytoplasm.', [free, s.label(125, 205, 'free ribosome', { c: 'b' }), li('Proteins used **inside** the cell: **free** ribosomes')]); }

scene('The route, step by step');
{ const s = stage(430), c = route(s);
  say('Follow one protein.', [c.mem, c.nu, c.er, c.go]);
  say('The ribosome puts the new polypeptide into the rough ER. | There it folds.', [s.label(238, 312, 'rough ER', { c: '#b9a7ff' }), li('**Rough ER**: the polypeptide enters and folds.', 1)], null);
  say('A small vesicle carries it to the Golgi apparatus. | A vesicle is a small sac with a membrane.', [c.v1, after(.3, c.v1.to({ x: 240, y: 142 }, 2)), li('**Vesicle**: a small sac with a membrane carries it.', 2)], after(.4, c.v1.to({ o: 0 }, .4)));
  say('The Golgi modifies the protein, for example by adding sugars. | It also sorts proteins and packs them.', [s.label(265, 66, 'Golgi', { c: '#ffb870' }), li('**Golgi apparatus**: modifies, sorts and packs proteins.', 3)], null);
  say('A secretory vesicle leaves the Golgi and moves to the cell membrane.', [c.v2, after(.3, c.v2.to({ x: 412, y: 215 }, 2.4)), li('**Secretory vesicle**: moves to the cell membrane.', 4)]);
  say('It fuses with the membrane and releases the protein outside. | This is exocytosis.', [li('**Exocytosis**: the vesicle fuses with the membrane and releases the protein.', 5), c.v2.to({ x: 446, r: 19 }, .7), after(.7, [c.mem.to({ open: 1 }, .5), c.v2.to({ o: 0 }, .4), s.draw((i, p, o, b) => Array.from({ length: 7 }, (_, k) => b.ball(446 + i.q * (18 + (k * 13) % 26), 215 + (k - 3) * (4 + 6 * i.q), 5, '#ff9cbd')).join(''), { q: 0 }, .2)])], s.items.at(-1).to({ q: 1 }, 1.4)); }

scene('Exocytosis');
{ const s = stage(330), mem = s.draw((i, p, o, b) => { // the vesicle membrane becomes part of the cell membrane
    const P = [], g = i.q; for (let x = -4; x <= 504; x += 13) { const d = x - 250, w = 74; if (Math.abs(d) > w * g || g <= 0) P.push([x, 215]); } let v = ''; const N = 30; if (g < 1) { const V = [], cy = lerp(108, 141, Math.min(1, i.z)), open = g * 1.25; for (let k = 0; k < N; k++) { const a = Math.PI / 2 + open + (2 * Math.PI - 2 * open) * (k + .5) / N; V.push([250 + 66 * Math.cos(a) * (1 + .12 * g), cy + 66 * Math.sin(a) * (1 - .25 * g) + 20 * g]); } if (g > 0) { v = V.map(q => q); } else v = V; v = v.map((q, k) => { const c = 250, y = cy + 20 * g, L = Math.hypot(q[0] - c, q[1] - y), a = [(q[0] - c) / L, (q[1] - y) / L]; return `<path d="M${q[0] - a[0] * 12} ${q[1] - a[1] * 12}L${q[0] + a[0] * 12} ${q[1] + a[1] * 12}" stroke="#e8c98f" stroke-width="4.5" opacity=".6"/><circle cx="${q[0] - a[0] * 12}" cy="${q[1] - a[1] * 12}" r="5.5" fill="#ffb870"/><circle cx="${q[0] + a[0] * 12}" cy="${q[1] + a[1] * 12}" r="5.5" fill="#ffb870"/>`; }).join(''); }
    let pr = ''; for (let k = 0; k < 9; k++) { const x0 = 250 + 34 * Math.cos(k * 2.4) * Math.sqrt(k / 9), y0 = lerp(108, 141, i.z) + 34 * Math.sin(k * 2.4) * Math.sqrt(k / 9); pr += b.ball(lerp(x0, 250 + (k - 4) * 34, i.r), lerp(y0, 268 + (k * 17) % 36, i.r), 8, '#ff9cbd'); } return b.bilayer(P, { r: 5.5 }) + v + pr; }, { q: 0, z: 0, r: 0 });
  say('Here is exocytosis in detail. | The vesicle touches the cell membrane.', [mem, s.label(12, 22, 'inside the cell', { at: 'e', c: 'm', cls: 'sm', gap: 0 }), s.label(12, 306, 'outside', { at: 'e', c: 'm', cls: 'sm', gap: 0 })], mem.to({ z: 1 }, 1.2));
  say('The two membranes fuse, | and the proteins are released outside.', mem.to({ q: .55 }, 1.4), mem.to({ r: 1 }, 1.8));
  say('Both are phospholipid bilayers, so they can join into one membrane.', text('Vesicle membrane and cell membrane **fuse**. The contents are released outside.')); }

const tt = [0, 5, 10, 20, 40, 60, 90], ip = ys => x => { let k = 0; while (k < 5 && x > tt[k + 1]) k++; return lerp(ys[k], ys[k + 1], Math.min(1, (x - tt[k]) / (tt[k + 1] - tt[k]))); }, RER = ip([85, 60, 35, 15, 8, 5, 4]), GOL = ip([10, 30, 45, 45, 25, 12, 8]), VES = ip([5, 10, 20, 40, 67, 83, 88]);
const pulse = h => { const g = graph({ x: [-14, 98], y: [-21, 108], h, xt: [20, 40, 60, 80], yt: [25, 50, 75, 100], names: ['', ''] }); return g; };
scene('How we know: pulse-chase');
{ const s = stage(230), cell = s.draw((i, p, o, b) => b.blob(250, 115, 180, 98, '#33285e', { op: .8, k: .015 }) + b.er(140, 85, .95) + b.golgi(320, 85, .95)), D = s.draw((i, p, o, b) => Array.from({ length: 16 }, (_, k) => b.ball(lerp(20 + (k * 53) % 460, 150 + (k * 29) % 90, i.q), lerp(k % 2 ? 14 : 216, 85 + (k * 17) % 55, i.q), 5.5, '#f4ff5e')).join(''), { q: 0 }), N = s.draw((i, p, o, b) => Array.from({ length: 16 }, (_, k) => b.ball(20 + (k * 61 + 18) % 460, k % 2 ? 14 : 216, 5, '#a19cba')).join(''));
  say('An experiment called pulse-chase shows the route.', [cell]);
  say('In the pulse, cells get radioactive amino acids for a few minutes. | Proteins made now are radioactive.', [D, li('**Pulse**: radioactive amino acids for a few minutes.', 1)], D.to({ q: 1 }, 1.6));
  say('In the chase, they get normal amino acids. New proteins are no longer radioactive.', [N, li('**Chase**: normal amino acids.', 2)]);
  say('Then the radioactivity in each organelle is measured over time.', li('Measure the radioactivity in each organelle over time.', 3)); }
scene('Reading the results');
{ const g = pulse(400);
  say('The x-axis is the time after the pulse, in minutes. The y-axis is the percentage of the radioactivity. | These are simulated data.', [g.label(44, -15, 'time after the pulse (min)', { c: 'm', cls: 'sm' }), g.label(4, 103, '% of radioactivity', { c: 'm', at: 'e', cls: 'sm', gap: 4 })], null);
  say('At zero minutes, most of it is in the rough ER, | then the amount there falls.', null, [g.fn(RER, '#b9a7ff', { a: 0, b: 90 }), g.label(3.5, 82, 'rough ER', { c: '#b9a7ff', at: 'e' })]);
  say('In the Golgi it rises first, and falls later.', [g.fn(GOL, 'g', { a: 0, b: 90 }), g.label(27, 47, 'Golgi', { c: 'g', at: 'e' })]);
  say('In the secretory vesicles it rises last.', [g.fn(VES, 'h', { a: 0, b: 90 }), g.label(76, 96, 'secretory vesicles', { c: 'h', at: 'w' })]);
  say('The order of the maxima gives the order of the route: | rough ER, then Golgi, then secretory vesicles.', null, text('Order of the maxima: **rough ER, Golgi, secretory vesicles**.')); }

scene('Common mistake');
say('Do not skip a stop on the route, especially the Golgi.', wrong('\\text{RER → cell membrane}'));
say('Name every stop: | rough ER, | vesicle, | Golgi, | vesicle, | cell membrane.', null, li('Rough ER', 1), li('Vesicle', 2), li('Golgi apparatus', 3), li('Vesicle', 4), li('Cell membrane (exocytosis)', 5));

scene('Exam question');
{ question('Pre-Bac style, simulated data', 'Describe and explain the Golgi curve. (3)').el.style.opacity = 1; const g = pulse(300), a = g.fn(RER, '#b9a7ff', { a: 0, b: 90, dash: 1 }), b = g.fn(GOL, 'g', { a: 0, b: 90 }), d = g.dot(0, GOL, (x, y) => `${Math.round(y)} %`, { c: 'g', at: 'n' });
  say('Exam question. Describe and explain the Golgi curve. Three marks.', [b, g.label(50, 33, 'Golgi', { c: 'g', at: 'e' })]);
  say('First describe, with numbers. | It rises from ten percent to forty-five percent at ten to twenty minutes, | then falls to eight percent at ninety minutes.', d, [d.to({ x: 10 }, 2), li('**Describe**: rises from 10&nbsp;% to 45&nbsp;% at 10 to 20 min, then falls to 8&nbsp;% at 90 min.', 1)], d.to({ x: 90 }, 2.6));
  say('Then explain the rise. | Protein moves from the rough ER to the Golgi. The rough ER curve falls at the same time.', null, [a, g.label(5, 84, 'rough ER', { c: '#b9a7ff', at: 'e' }), li('**Rise**: protein moves from the rough ER to the Golgi.', 2)]);
  say('Last, explain the fall. | Protein leaves the Golgi in secretory vesicles.', null, li('**Fall**: protein leaves the Golgi in secretory vesicles.', 3)); }

remember(['Remember the route: rough ER, vesicle, Golgi, vesicle, cell membrane.', 'Rough ER, vesicle, Golgi, vesicle, cell membrane.'], ['The rough ER folds the protein. The Golgi modifies, sorts and packs it. Exocytosis releases it.', 'Rough ER folds. Golgi modifies, sorts, packs. **Exocytosis** releases.'], ['For a graph, describe with numbers first, then explain each change.', 'Graph: **describe** with numbers, then **explain** each change.']);
