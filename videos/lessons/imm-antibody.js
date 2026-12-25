// accent #ff9cbd
// use bio.js
// use bio2.js
title('Immune system', 'Antibodies at work');
{ const s = stage(290, { bare: true }), d = s.draw((i, p, o, b) => virus(b, 250, 145, 50, '#8f6bb8', '#ff7f76') + [0, 1, 2, 3, 4].map(k => { const a = k * 72 - 90, t = a / 57.3, R = lerp(200, 118, i.q); return ig(b, 250 + R * Math.cos(t), 145 + R * Math.sin(t), { r: a - 90, s: .9, tip: '#ff7f76', op: Math.min(1, i.q * 2 + .1) }); }).join(''), { q: 0 }); say('Antibodies at work. | You will learn how an antibody is built, why it is specific, and three effects of antibodies.', d, d.to({ q: 1 }, 2)); }

scene('What an antibody is');
{ const s = stage(350), chain = (d, c, w) => sv.path(d, mix(col(c), '#100d1c', .4), w + 5) + sv.path(d, c, w), A = s.draw((i, p, o, b) => { const v = i.v, H = ['M238 330V175L150 72', 'M262 330V175L350 72'], L = ['M196 172L112 84', 'M304 172L388 84'], VH = ['M194 124L150 72', 'M306 124L350 72'], VL = ['M154 128L112 84', 'M346 128L388 84']; const f = i.c ? 1 : 1; return H.map(d => chain(d, '#a98bff', 17)).join('') + (i.lt > 0 ? `<g opacity="${i.lt}">` + L.map(d => chain(d, '#79c0ff', 17)).join('') + '</g>' : '') + (i.ss > 0 ? `<g opacity="${i.ss}">` + sv.path('M238 205H262M238 225H262M205 165L222 158M295 165L278 158', '#fff06a', 5) + '</g>' : '') + (v > 0 ? `<g opacity="${v}">` + VH.concat(VL).map(d => sv.path(d, '#ffb454', 17)).join('') + '</g>' : '') + (i.a > 0 ? `<g opacity="${i.a}">` + b.ball(124, lerp(10, 62, i.a), 17, '#ff7f76') + b.ball(376, lerp(10, 62, i.a), 17, '#ff7f76') + '</g>' : ''); }, { lt: 0, ss: 0, v: 0, a: 0 });
  say('An antibody is a Y-shaped protein, secreted by plasma cells, that binds to one specific antigen.', [A, text('**Antibody**: a Y-shaped protein, secreted by plasma cells, that binds to one specific antigen.')]);
  say('It has four polypeptide chains: two heavy | and two light, | joined by disulphide bridges.', s.label(285, 290, 'heavy chain', { c: '#c9b5ff', at: 'e', cls: 'sm', gap: 0 }), [A.to({ lt: 1 }, .8), s.label(342, 190, 'light chain', { c: 'b', at: 'e', cls: 'sm', gap: 0 })], [A.to({ ss: 1 }, .6), s.label(225, 225, 'disulphide bridges', { c: '#fff06a', at: 'w', cls: 'sm', gap: 4 }), li('**Four polypeptide chains**: two heavy, two light')]);
  say('The variable regions are at the two tips. | They form two identical binding sites for one antigen.', [A.to({ v: 1 }, .8), s.label(250, 40, 'variable regions', { c: 'g', cls: 'sm' })], [A.to({ a: 1 }, 1), li('**Variable regions**: two identical binding sites for one antigen')]);
  say('The constant region is the same in all antibodies of a class. | Phagocytes bind to it.', li('**Constant region**: the same within a class. Phagocytes bind to it.'), null); }

scene('Effect 1: neutralisation');
{ const s = stage(360), d = s.draw((i, p, o, b) => { let g = `<path d="M-20 292H520V380H-20Z" fill="#4f86a8" opacity=".8"/>` + b.bilayer(Array.from({ length: 42 }, (_, k) => [k * 12.4 - 4, 292]), { r: 5 }); g += [110, 250, 390].map(x => sv.path(`M${x} 280V262M${x - 13} 248Q${x - 13} 262 ${x} 262Q${x + 13} 262 ${x + 13} 248`, '#5fdc92', 6)).join(''); const y = lerp(120, 198, i.go); return g + virus(b, 250, y, 40, '#8f6bb8', '#ff7f76', .31) + (i.q > 0 ? [0, 1, 2, 3, 4, 5].map(k => { const a = k * 60 - 90, t = a / 57.3, R = lerp(190, 82, i.q); return ig(b, 250 + R * Math.cos(t), y + R * Math.sin(t), { r: a - 90, s: .64, tip: '#ff7f76', op: i.q }); }).join('') : ''); }, { q: 0, go: 0 });
  say('A virus must bind to receptors on a body cell before it can enter.', [d, d.to({ go: 1 }, 1.6), s.label(446, 256, 'receptor', { c: 'h', cls: 'sm' })]);
  say('Antibodies cover the virus, or a toxin, | so it cannot bind to body cells. This is neutralisation.', [d.to({ go: 0 }, .8), after(.8, d.to({ q: 1 }, 1.4))], text('**Neutralisation**: antibodies cover a virus or toxin, so it cannot bind to body cells.')); }
scene('Effect 2: agglutination');
{ const s = stage(290), P = [[70, 60], [205, 40], [345, 70], [450, 50], [110, 180], [240, 160], [380, 190], [300, 260]], Q = [[150, 90], [250, 80], [350, 95], [410, 150], [130, 160], [235, 155], [330, 170], [245, 230]], E = [[0, 1], [1, 2], [4, 5], [5, 6], [5, 7], [2, 3], [1, 5]], d = s.draw((i, p, o, b) => { const at = k => [0, 1].map(j => lerp(P[k][j], Q[k][j], i.q)); let g = P.map((_, k) => { const [x, y] = at(k); return bact(b, x, y, .62, '#8fd16a', (k * 47) % 50 - 25); }).join(''); if (i.q > .4) g += E.map(([u, v]) => { const a = at(u), c = at(v); return ig(b, (a[0] + c[0]) / 2, (a[1] + c[1]) / 2, { s: .68, r: Math.atan2(c[1] - a[1], c[0] - a[0]) * 57.3, tip: '#ff7f76', op: Math.min(1, (i.q - .4) * 2) }); }).join(''); return g; }, { q: 0 });
  say('Each antibody has two binding sites, | so antibodies join pathogens into groups. This is agglutination.', d, [d.to({ q: 1 }, 2.4), text('**Agglutination**: each antibody has two binding sites, so antibodies join pathogens into groups.')]);
  say('A phagocyte can take in a whole group at once.', text('A phagocyte can take in a whole group.')); }
scene('Effect 3: opsonisation');
{ const s = stage(290), d = s.draw((i, p, o, b) => { const x = lerp(110, 180, i.q); let g = cellR(b, 390, 145, 105, CELL.mac, { nr: .32, nx: .3, k: .07, seed: 5 }); g += [-35, 0, 35].map(a => { const t = (180 + a) / 57.3; return sv.path(`M${390 + 100 * Math.cos(t)} ${145 + 97 * Math.sin(t)}l${-20 * Math.cos(a / 57.3)} ${-20 * Math.sin(a / 57.3)}`, '#fff', 8); }).join(''); return g + bact(b, x, 145, 1, '#8fd16a', 90) + [[-52, 1], [0, 1], [52, 1]].map(([Y]) => ig(b, x + 60, 145 + Y, { r: -90 + 180, s: .72, tip: '#ff7f76' })).join('') + [[-30], [30]].map(([Y]) => ig(b, x - 60, 145 + Y, { r: 270, s: .72, tip: '#ff7f76' })).join(''); }, { q: 0 });
  say('Antibodies on a pathogen are recognised by phagocytes, | which then take it in more easily. This is opsonisation.', [d, d.to({ q: 1 }, 2.2)], text('**Opsonisation**: phagocytes recognise antibodies on a pathogen and take it in more easily.'));
  say('The phagocyte binds to the constant region of the antibodies.', text('The phagocyte binds to the **constant region**.')); }

scene('Why it is specific');
say('Why does an antibody bind to one antigen only? | One: the variable region has a specific amino acid sequence.', null, li('The variable region has a specific **amino acid sequence**.', 1));
say('Two: so it folds into a specific shape.', li('So it folds into a specific **shape**.', 2));
say('Three: this shape is complementary to one antigen only.', li('This shape is **complementary** to one antigen only.', 3));
{ const s = stage(170), d = s.draw((i, p, o, b) => [[90, 0], [250, 1], [410, 2]].map(([x, k]) => { const c = ['#ff7f76', '#ffb454', '#5fdc92'][k]; return ig(b, x, 95, { s: 1.35, tip: c, c: ['#a98bff', '#8f9bff', '#c08bff'][k] }) + ag(b, x - 36, 46, 14, c, k) + ag(b, x + 36, 46, 14, c, k); }).join(''));
  say('Different B-cell clones have different variable regions.', [d, text('Different B-cell clones have different variable regions.')]); }

scene('Common mistake');
say('Antibodies do not kill bacteria.', wrong('\\text{Antibodies kill bacteria.}'));
say('Antibodies bind. They block pathogens, join them together, or make them easier to recognise. | Phagocytes then destroy the pathogens.', text('Antibodies **bind**: they block, join, or mark pathogens.'), text('**Phagocytes** then destroy the pathogens.'));

exam('Pre-Bac style', 'Explain why an antibody against measles does not act on influenza. (3)', 'Exam question. Explain why an antibody against measles does not act on influenza.');
say('One: its variable region has a specific amino acid sequence.', li('Its variable region has a specific **amino acid sequence**.', 1));
say('Two: so its binding site has a specific shape, complementary to a measles antigen.', li('So its binding site has a specific shape, **complementary** to a measles antigen.', 2));
say('Three: influenza antigens have other shapes, so the antibody cannot bind.', li('Influenza antigens have **other shapes**, so the antibody cannot bind.', 3));
exam('Pre-Bac style', 'Describe how antibodies help to remove bacteria from the blood. (4)', 'A second question. Describe how antibodies help to remove bacteria from the blood.');
say('One: the antibodies bind to antigens on the bacteria, because the shapes are complementary.', li('Antibodies bind to **complementary** antigens on the bacteria.', 1));
say('Two: each antibody can bind to two bacteria, so groups form. This is agglutination.', li('Each has two binding sites, so groups form: **agglutination**.', 2));
say('Three: phagocytes bind to the constant region of the antibodies. This is opsonisation.', li('Phagocytes bind to the constant region: **opsonisation**.', 3));
say('Four: the phagocytes take in the bacteria and digest them.', li('The phagocytes take in and **digest** the bacteria.', 4));

remember(['Remember. An antibody has two identical binding sites, in its variable regions.', '**Variable regions**: two identical binding sites.'], ['Sequence decides shape, and shape decides which antigen fits.', 'Sequence → shape → **one antigen**'], ['Three effects: neutralisation, agglutination and opsonisation.', '**Neutralisation, agglutination, opsonisation**']);
