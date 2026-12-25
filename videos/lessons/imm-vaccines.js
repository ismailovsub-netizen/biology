// accent #ff9cbd
// use bio.js
// use bio2.js
const syringe = (b, x, y, r, s = 1, c = '#5fdc92') => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 0V-46" stroke="#cfe6ff" stroke-width="3"/><rect x="-14" y="-126" width="28" height="82" rx="5" fill="#cfe6ff" fill-opacity=".25" stroke="#cfe6ff" stroke-width="2.5"/><rect x="-11" y="-100" width="22" height="53" rx="3" fill="${c}" opacity=".85"/><path d="M0 -102V-150M-13 -150H13" stroke="#cfc9e6" stroke-width="6" stroke-linecap="round"/></g>`;
title('Immune system', 'Vaccines and types of immunity');
{ const s = stage(290, { bare: true }), d = s.draw((i, p, o, b) => syringe(b, 215, 165, 50, 1.15) + virus(b, 330, 190, 34, '#8f6bb8', '#ff7f76') + [[430, 80, -120], [440, 215, -60], [300, 262, 20]].map(([x, y, r]) => ig(b, lerp(520, x, i.q), y, { s: .75, r, tip: '#ff7f76', op: i.q })).join(''), { q: 0 }); say('Vaccines and types of immunity. | You will learn what a vaccine does, how an mRNA vaccine works, and the difference between active and passive immunity.', d, d.to({ q: 1 }, 2)); }

scene('What a vaccine does');
{ const g = graph({ x: [-6, 92], y: [-12, 112], h: 290, names: ['', ''] }), pr = t => 17 / (1 + Math.exp(-(t - 11) / 1.3)) * Math.exp(-Math.max(0, t - 12) / 11), se = t => t < 45 ? 0 : 100 / (1 + Math.exp(-(t - 50) / 1)) * Math.exp(-Math.max(0, t - 52) / 60), f = t => pr(t) + se(t);
  say('A vaccine is a preparation that contains an antigen, or the mRNA for one. | It causes a primary response without causing the disease.', text('**Vaccine**: contains an antigen, or the mRNA for one. It causes a primary response **without causing the disease**.'), null);
  say('One: the antigen enters the body. | Two: a primary response follows.', [g.label(91, 6, 'time', { c: 'm', at: 'w', cls: 'sm', gap: 0 }), g.label(1.5, 107, 'antibodies', { c: 'm', at: 'e', cls: 'sm', gap: 0 }), g.seg(0, 40, 0, 4, { arrow: 1, c: 'h' }), g.label(1, 46, 'vaccine', { c: 'h', at: 'ne', cls: 'sm', gap: 0 }), li('The antigen enters the body.', 1)], [g.fn(f, 'f', { a: 0, b: 45, d: 2 }), li('A **primary response** follows.', 2)]);
  say('Three: memory cells form.', li('**Memory cells** form.', 3));
  say('Four: if the real pathogen arrives, | a fast secondary response destroys it before symptoms.', [g.seg(45, 40, 45, 6, { arrow: 1, c: 'x' }), g.label(44, 46, 'pathogen', { c: 'x', at: 'nw', cls: 'sm', gap: 0 })], [g.fn(f, 'f', { a: 45, b: 90, d: 2 }), li('A fast **secondary response** destroys the real pathogen before symptoms.', 4)]); }

scene('Kinds of vaccine');
{ const t = table([['Kind', 'Example'], ['weakened pathogen', 'measles, mumps, rubella'], ['killed pathogen', 'injected polio'], ['part of the pathogen', 'hepatitis B'], ['harmless form of a toxin', 'tetanus'], ['mRNA for an antigen', 'some COVID-19 vaccines']], { board: 1, size: 21 });
  say('There are five kinds. | A weakened pathogen, as for measles.', [t.in, t.row(0)], t.row(1)); say('A killed pathogen, as in the injected polio vaccine.', t.row(2)); say('A part of the pathogen, as for hepatitis B.', t.row(3)); say('A harmless form of a toxin, as for tetanus.', t.row(4)); say('And mRNA for an antigen, as in some COVID vaccines.', t.row(5)); }

scene('How an mRNA vaccine works');
{ const s = stage(340), w = (x, y, n) => smooth(Array.from({ length: n }, (_, k) => [x + k * 8, y + 5 * Math.sin(k * 1.1)])), D = s.draw((i, p, o, b) => { let g = b.blob(265, 195, 215, 130, CELL.body, { op: .75, seed: 4, k: .03 }) + b.nucleus(385, 220, 48); const x = lerp(-30, 105, i.inn), y = lerp(40, 170, i.inn); if (i.cut < 1) g += sv.path(w(x, y, 16), '#ff9cbd', 6, `opacity="${1 - i.cut}"`); else g += ''; if (i.cut > 0) g += [0, 1, 2, 3].map(k => sv.path(w(105 + k * 34, 170 + (k % 2) * 16, 3), '#ff9cbd', 5, `opacity="${.6 * i.cut}"`)).join('');
    if (i.rib > 0) { const X = lerp(130, 210, i.tr); g += `<g opacity="${i.rib * (1 - i.cut)}"><ellipse cx="${X}" cy="162" rx="25" ry="20" fill="${b.fill('#5a6bd6')}"/><ellipse cx="${X}" cy="186" rx="21" ry="10" fill="${b.fill('#3f8fae')}"/></g>`; }
    g += [0, 1, 2].map(k => { const u = Math.max(0, Math.min(1, i.tr * 3 - k)), v = i.pres, tx = 185 + k * 65, ty = 72 + Math.abs(k - 1) * 4; return u ? ag(b, lerp(150 + k * 38, tx, v), lerp(230, ty - 27, v), 11 * u, '#ff7f76') : ''; }).join('') + [0, 1, 2].map(k => mhc(b, 185 + k * 65, 72 + Math.abs(k - 1) * 4, 0, { s: 1.2, ag: null })).join(''); return g; }, { inn: 0, rib: 0, tr: 0, pres: 0, cut: 0 });
  say('One: mRNA for a viral protein enters body cells.', [D, D.to({ inn: 1 }, 2), li('**mRNA** for a viral protein enters body cells.', 1)]);
  say('Two: the ribosomes of the cell translate it into the viral protein. | This is possible because the genetic code is universal.', [D.to({ rib: 1 }, .4), D.to({ tr: 1 }, 3, lin), li("The cell's **ribosomes** translate it into the viral protein. The genetic code is universal.", 2)], null);
  say('Three: the protein is presented as antigen, | and a primary response follows.', [D.to({ pres: 1 }, 1.6), li('The protein is presented as **antigen**. A primary response follows.', 3)], null);
  say('Four: the mRNA is soon broken down. | It does not enter the nucleus, and it does not change the DNA.', [D.to({ cut: 1 }, 1.2), li('The mRNA is soon broken down. It does **not** enter the nucleus and does not change the DNA.', 4)], null); }

scene('Active and passive immunity');
{ const t = table([['', 'Active', 'Passive'], ['Memory cells', 'yes', 'no'], ['Starts', 'after days', 'at once'], ['Lasts', 'years', 'weeks to months'], ['Natural', 'after an infection', 'placenta, breast milk'], ['Artificial', 'vaccination', 'injected antibodies']], { board: 1, size: 20 });
  say('Active immunity: your own body makes the antibodies and memory cells.', text('**Active**: your own body makes the antibodies and memory cells.'));
  say('Passive immunity: you receive antibodies that were made elsewhere. | You get no memory cells.', text('**Passive**: you receive antibodies made elsewhere.'), [t.in, t.row(0), t.row(1)]);
  say('Active immunity starts after days and lasts for years. Passive immunity starts at once, but lasts only weeks to months.', [t.row(2), after(1.5, t.row(3))]);
  say('Natural active immunity follows an infection. Natural passive immunity comes through the placenta or breast milk.', t.row(4));
  say('Vaccination gives artificial active immunity. An injection of antibodies gives artificial passive immunity.', t.row(5)); }

scene('Common mistake');
say('Vaccines do not contain antibodies.', wrong('\\text{Vaccines contain antibodies.}'));
say('They contain antigen, or mRNA for it. | Your plasma cells make the antibodies.', text('Vaccines contain **antigen**, or mRNA for it.'), text('**Your** plasma cells make the antibodies.'));

exam('Pre-Bac style', 'A person is bitten by a dog that may have rabies. They get antibodies and a vaccine. Why both? (3)', 'Exam question. A person is bitten by a dog that may have rabies. They get antibodies and a vaccine. Why both?');
say('One: the antibodies act at once. This is passive immunity.', li('The antibodies act **at once**: passive immunity.', 1));
say('Two: they are broken down within weeks, and leave no memory.', li('They are broken down within weeks and leave **no memory**.', 2));
say('Three: the vaccine needs time, but it gives memory cells and long-term, active immunity.', li('The vaccine needs time, but gives **memory cells** and long-term, active immunity.', 3));
exam('Based on Bac 2026, section 1, question e', 'A vaccinated person meets the virus for the first time. Describe the adaptive response. (4)', 'A second question. A vaccinated person meets the virus for the first time. Describe the adaptive response.');
say('This is a secondary response, because the vaccine already caused the primary one.', text('This is a **secondary** response: the vaccine already caused the primary one.'));
say('One: the viral antigen is recognised by its complementary receptors.', li('The viral antigen is recognised by its **complementary receptors**.', 1));
say('Two: memory B-cells and T-cells, formed after vaccination, are activated.', li('**Memory** B- and T-cells, formed after vaccination, are activated.', 2));
say('Three: they divide quickly. Plasma cells secrete many antibodies, | and cytotoxic T-cells destroy infected cells.', li('They divide quickly. Plasma cells secrete many antibodies, and cytotoxic T-cells destroy infected cells.', 3), null);
say('Four: the virus is removed quickly, usually before symptoms.', li('The virus is removed quickly, usually **before symptoms**.', 4));

remember(['Remember. A vaccine causes a primary response and memory cells, without the disease.', 'Vaccine: primary response and **memory cells**, no disease.'], ['mRNA is translated into the antigen by your own ribosomes.', 'mRNA → your **ribosomes** make the antigen.'], ['Active: your own antibodies and memory. Passive: received antibodies, no memory.', '**Active**: own antibodies, memory. **Passive**: received, no memory.']);
