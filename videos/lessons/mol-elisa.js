// accent #ff9cbd
// use bio.js
// use bio2.js
const XS = [150, 250, 350], well = (b, c = 0) => (c > 0 ? `<path d="M84 80V285Q84 306 105 306H395Q416 306 416 285V80Z" fill="#ffe84d" opacity="${.6 * c}"/>` : '') + sv.path('M80 40V285Q80 310 105 310H395Q420 310 420 285V40', '#cfe6ff', 5);
// indirect ELISA. a: patient antibodies arrive, w: the unbound one leaves, b2: second antibodies arrive, sub: colour
const indirect = s => s.draw((i, p, o, b) => { let g = well(b, i.sub); XS.forEach(x => { g += ag(b, x - 25, 294, 11, '#ff7f76') + ag(b, x + 25, 294, 11, '#ff7f76'); });
  if (i.a > 0) XS.forEach((x, k) => { g += ig(b, x, lerp(90, 257, i.a), { r: 180 * Math.min(1, i.a * 1.5), tip: '#ff7f76', c: '#a98bff', op: Math.min(1, i.a * 3) }); }); if (i.a > 0) g += ig(b, 300, 120 - 110 * i.w, { r: 40, s: .8, tip: '#5fdc92', c: '#8f86b8', op: Math.min(1, i.a * 3) * (1 - i.w) });
  if (i.b2 > 0) XS.forEach(x => { g += ig(b, x + 23, lerp(40, 194, i.b2), { r: 180, tip: '#a98bff', c: '#79c0ff', enz: '#ffb454', op: Math.min(1, i.b2 * 3) }); }); return g; }, { a: 0, w: 0, b2: 0, sub: 0 });
const sandwich = s => s.draw((i, p, o, b) => { let g = well(b, i.sub); XS.forEach(x => { g += ig(b, x, 270, { tip: '#ff7f76', c: '#a98bff' }); if (i.a > 0) g += [-25, 25].map(u => `<g opacity="${Math.min(1, i.a * 3)}">` + ag(b, x + u, lerp(80, 234, i.a), 11, '#ff7f76') + '</g>').join(''); if (i.b2 > 0) g += ig(b, x, lerp(40, 198, i.b2), { r: 180, tip: '#ff7f76', c: '#79c0ff', enz: '#ffb454', op: Math.min(1, i.b2 * 3) }); }); return g; }, { a: 0, b2: 0, sub: 0 });
title('Molecular techniques', 'ELISA and other antibody tests');
{ const s = stage(330, { bare: true }), d = indirect(s); say('ELISA and other antibody tests. | You will learn how antibodies are used to detect an infection, and how to interpret the results.', d, [d.to({ a: 1, w: 1 }, 1.4), after(1.6, d.to({ b2: 1 }, 1.2)), after(3, d.to({ sub: 1 }, 1))]); }

scene('What an ELISA does');
{ const s = stage(200), A = s.draw((i, p, o, b) => ag(b, 90, 90, 26, '#ff7f76')), B = s.draw((i, p, o, b) => ig(b, 250, 84, { s: 1.5, tip: '#ff7f76' })), E = s.draw((i, p, o, b) => ig(b, 400, 74, { s: 1.4, tip: '#a98bff', c: '#79c0ff', enz: '#ffb454' }));
  say('An ELISA uses antibodies and an enzyme to detect one specific antigen or antibody. | A colour shows a positive result.', text('**ELISA**: uses antibodies and an enzyme to detect one specific antigen or antibody. Colour = positive.'), null);
  say('An antigen is a molecule that an antibody binds to.', [A, s.label(90, 178, 'antigen', { c: 'x', cls: 'sm' }), text('**Antigen**: a molecule that an antibody binds to.')]);
  say('An antibody is a protein that binds to one specific antigen. | An enzyme can be joined to it.', [B, s.label(250, 178, 'antibody', { c: '#c9b5ff', cls: 'sm' }), text('**Antibody**: a protein that binds to one specific antigen.')], [E, s.label(400, 184, 'with an enzyme', { c: 'b', cls: 'sm' })]);
  say('The substrate is a colourless substance. The enzyme changes it into a coloured product.', text('**Substrate**: colourless. The enzyme changes it into a coloured product.')); }

scene('Testing for antibodies');
{ const s = stage(325), d = indirect(s);
  say('This is an indirect ELISA. It tests whether a patient has a specific antibody. | One: the antigen is fixed to the well.', null, [d, li('The **antigen** is fixed to the well.', 1)]);
  say("Two: the patient's serum is added. Serum is the liquid part of blood. | Specific antibodies bind to the antigen.", null, [d.to({ a: 1 }, 1.6), li("The patient's **serum** is added. Specific antibodies bind to the antigen.", 2)]);
  say('Three: wash. Antibodies that have not bound are removed.', [d.to({ w: 1 }, 1), li('**Wash**: unbound antibodies are removed.', 3)]);
  say("Four: a second antibody with an enzyme is added. | It binds to the patient's antibodies.", null, [d.to({ b2: 1 }, 1.5), li("A **second antibody** with an enzyme binds to the patient's antibodies.", 4)]);
  say('Five: wash again.', li('**Wash** again.', 5));
  say('Six: the substrate is added, | and the enzyme makes a coloured product.', null, [d.to({ sub: 1 }, 1.4), li('The **substrate** is added. The enzyme makes a coloured product.', 6)]);
  say('Colour means that the patient has the antibody.', text('Colour: the patient **has the antibody**.')); }
scene('Testing for the antigen');
{ const s = stage(325), d = sandwich(s);
  say('A sandwich ELISA tests for the antigen. | One: an antibody is fixed to the well.', null, [d, li('An **antibody** is fixed to the well.', 1)]);
  say('Two: the sample is added, and the antigen binds. | Three: wash.', [d.to({ a: 1 }, 1.4), li('The sample is added. The **antigen** binds.', 2)], li('**Wash**.', 3));
  say('Four: a second antibody with an enzyme binds to the antigen.', [d.to({ b2: 1 }, 1.4), li('A second antibody with an enzyme binds to the antigen.', 4)]);
  say('Five: wash, then add the substrate. | More colour means more antigen.', li('**Wash**, then add the substrate.', 5), [d.to({ sub: 1 }, 1.2), text('More colour: **more antigen**.')]);
  say('It is used for hormones, for example in pregnancy tests, and for viral proteins.', text('Used for hormones (pregnancy test) and viral proteins.')); }

scene('Two simple tests');
{ const s = stage(290), O = s.draw((i, p, o, b) => { const W = [[125, 65, 'A'], [55, 185, 'B'], [195, 185, 'C']]; let g = `<circle cx="125" cy="145" r="118" fill="#2a3560" stroke="#7f9fd6" stroke-width="2"/>` + (i.sp > 0 ? W.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${22 + 26 * i.sp}" fill="#79c0ff" opacity="${.22 * i.sp}"/>`).join('') + `<circle cx="125" cy="145" r="${22 + 28 * i.sp}" fill="#ffb454" opacity="${.22 * i.sp}"/>` : ''); if (i.li > 0) g += sv.path('M98 104Q125 112 152 104', '#fff', 6, `opacity="${i.li}"`) + sv.path('M173 142Q155 158 156 184', '#fff', 6, `opacity="${i.li}"`); return g + W.map(([x, y, t]) => b.ball(x, y, 20, '#79c0ff') + b.txt(x, y, t)).join('') + b.ball(125, 145, 20, '#ffb454') + b.txt(125, 145, 'S'); }, { sp: 0, li: 0 });
  const R = s.draw((i, p, o, b) => { const P = [[320, 70], [395, 55], [462, 90], [330, 150], [405, 140], [455, 180], [350, 225], [425, 245]], Q = [[352, 110], [395, 95], [438, 112], [346, 155], [392, 143], [436, 160], [370, 195], [416, 200]]; let g = ''; const at = k => [0, 1].map(j => lerp(P[k][j], Q[k][j], i.q)); if (i.q > .5) [[0, 1], [1, 2], [3, 4], [4, 5], [6, 7], [0, 3], [2, 5], [4, 7]].forEach(([u, v]) => { const a = at(u), c = at(v), r = Math.atan2(c[1] - a[1], c[0] - a[0]) * 57.3; g += ig(b, (a[0] + c[0]) / 2, (a[1] + c[1]) / 2 + 2, { s: .5, r, op: (i.q - .5) * 2 }); }); P.forEach((_, k) => { const [x, y] = at(k); g = b.rbc(x, y, 21) + g; }); return g; }, { q: 0 });
  say('In double diffusion, antigen and antibody spread through a gel. | Where they match, a white line forms.', [O, O.to({ sp: 1 }, 2), text('**Double diffusion**: antigen and antibody spread through a gel. Where they match, a white line forms.')], O.to({ li: 1 }, 1));
  say('Here the serum S has antibodies against ~a and C, but not against ~b.', s.label(125, 280, 'S: serum', { c: 'g', cls: 'sm' }));
  say('In agglutination, antibodies join cells into groups. | This is possible because one antibody has two binding sites. | It is used to test blood groups.', [R, text('**Agglutination**: antibodies join cells into groups, because each has two binding sites. Used for blood groups.')], R.to({ q: 1 }, 1.8), null); }

scene('Which test when?');
{ const t = table([['Test', 'Detects', 'Positive means'], ['PCR', 'DNA or RNA of the pathogen', 'infected now'], ['Antigen test', 'protein of the pathogen', 'infected now'], ['Antibody ELISA', 'antibodies of the patient', 'infected now or before, or vaccinated']], { board: 1, size: 20 });
  say('PCR detects DNA or RNA of the pathogen. Positive means infected now.', [t.in, t.row(0), t.row(1)]);
  say('An antigen test detects a protein of the pathogen. Again: infected now.', t.row(2));
  say('An antibody ELISA detects antibodies of the patient. | Positive means infected now or before, or vaccinated.', t.row(3), null);
  say('Every ELISA needs controls. | A negative control has no target and must stay colourless. | A positive control has the target and must turn coloured.', null, text('**Negative control**: no target, must stay colourless.'), text('**Positive control**: has the target, must turn coloured.')); }

scene('Common mistake');
say('Do not forget the washing steps.', wrong('\\text{no washing}'));
say('Washing removes antibodies with an enzyme that have not bound. | Without it every well turns coloured: a false positive.', text('Washing removes enzyme-linked antibodies that have not bound.'), text('Without it, every well turns coloured: a **false positive**.'));

scene('Exam question');
{ question('Pre-Bac style', 'Standards of 0, 20 and 40 ng/mL give absorbances 0.05, 0.45 and 0.85. A sample gives 0.65. Find its concentration. (3)').el.style.opacity = 1; const g = graph({ x: [-6, 46], y: [-.13, 1.02], h: 270, xt: [20, 40], yt: [.45, .85], names: ['', ''] });
  say('Exam question. Three standards of known concentration give these absorbances. A sample gives zero point six five. Find its concentration.', [g.pts([[0, .05], [20, .45], [40, .85]], 'g'), after(.8, g.fn(x => .05 + .02 * x, 'g', { a: 0, b: 44 })), g.label(45, .06, 'ng/mL', { c: 'm', at: 'w', cls: 'sm', gap: 0 }), g.label(1, .99, 'absorbance', { c: 'm', at: 'e', cls: 'sm', gap: 0 })]);
  say('One: find the gradient of the line. | It is zero point zero two.', li('Gradient of the line:', 1), eq('\\frac{0.85 - 0.05}{40} = 0.02', { left: 1 }));
  say('Two: subtract the background, zero point zero five, | then divide by the gradient.', li('Subtract the background, then divide by the gradient:', 2), eq('c = \\frac{0.65 - 0.05}{0.02}', { left: 1 }));
  say('The concentration is thirty nanograms per millilitre.', [answer('c = 30 \\text{ ng/mL}'), after(.5, [g.seg(0, .65, 30, .65, { c: 'h', dash: 1 }), g.seg(30, .65, 30, 0, { c: 'h', dash: 1, arrow: 1 })])]); }

exam('Pre-Bac style', 'Patient X (day 3 of an infection) is RT-PCR positive and IgG ELISA negative. Patient Y (day 50) is RT-PCR negative and IgG ELISA positive. Interpret. (3)', 'A second question. Patient X, on day three, is RT-PCR positive and negative in the ELISA for antibodies. | Patient Y, on day fifty, has the opposite results. Interpret.');
say('One: in X, viral RNA is present, so X is infected now.', li('**X**: viral RNA is present, so X is infected **now**.', 1));
say('Two: X has no antibodies yet. | Plasma cells need one to several weeks to make enough of them.', li('X has no antibodies yet. Plasma cells need one to several weeks to make enough IgG.', 2), null);
say('Three: in Y, no RNA is left, but the antibodies remain, so Y was infected before.', li('**Y**: no RNA is left, but IgG remains, so Y was infected **before**.', 3));

remember(['Remember. An indirect ELISA detects antibodies. A sandwich ELISA detects the antigen.', 'Indirect: **antibody**. Sandwich: **antigen**.'], ['The enzyme changes a colourless substrate into a coloured product.', 'The **enzyme** makes the colour from the substrate.'], ['Wash after each binding step, to prevent a false positive.', '**Wash**, to prevent a false positive.']);
