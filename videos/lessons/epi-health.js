// accent #ff9cbd
// use bio.js
// use bio2.js
const SIR = (() => { let S = .998, I = .002, R = 0, o = []; for (let t = 0; t <= 1200; t++) { if (t % 10 === 0) o.push([S, I, R]); const n = .03 * S * I, m = .01 * I; S -= n; I += n - m; R += m; } return o; })(), sir = j => x => { const k = Math.max(0, Math.min(119, x)), a = Math.floor(k); return 100 * lerp(SIR[a][j], SIR[Math.min(120, a + 1)][j], k - a); }, PK = SIR.reduce((m, v, k) => v[1] > SIR[m][1] ? k : m, 0);
title('Epidemiology', 'Controlling an outbreak');
{ const g = graph({ x: [0, 118], y: [0, 104], h: 270, bare: true, axes: false }); say('Controlling an outbreak. | You will learn how an outbreak is investigated, which measures work, and how to read the SIR model.', g.fn(sir(1), 'x', { d: 3 }), [g.fn(sir(0), 'b', { d: 3 }), g.fn(sir(2), 'h', { d: 3 })]); }

scene('The steps of an investigation');
{ const s = stage(230), r = rng(23), P = Array.from({ length: 26 }, (_, k) => k < 18 ? [315 + (r() - .5) * 150, 110 + (r() - .5) * 130] : [30 + r() * 440, 20 + r() * 190]), d = s.draw((i, p, o, b) => `<rect x="-20" y="0" width="540" height="230" fill="#1f1a36"/>` + sv.path('M-10 60H510M-10 170H510M110 -5V240M240 -5V240M390 -5V240', '#3a335c', 12) + P.map(([x, y], k) => { const u = Math.max(0, Math.min(1, i.n - k)); return u ? b.ball(x, y, 6.5 * u, '#ff7f76') : ''; }).join('') + (i.src > 0 ? `<circle cx="315" cy="112" r="${40 + 48 * i.src}" fill="none" stroke="#ffb454" stroke-width="3.5" stroke-dasharray="9 8" opacity="${i.src}"/>` + `<path d="M315 88q-15 21 -15 31a15 15 0 0 0 30 0q0 -10 -15 -31z" fill="#79c0ff" stroke="#fff" stroke-width="2" opacity="${i.src}"/>` : '') + (i.act > 0 ? `<g opacity="${i.act}">` + sv.path('M296 92L334 136M334 92L296 136', '#ff4d4d', 7) + '</g>' : ''), { n: 0, src: 0, act: 0 });
  say('One: define a case. Which symptoms, where, and when?', [d, li('**Define a case**: which symptoms, where, when?', 1)]);
  say('Two: collect data, from case reports, interviews, laboratory tests and contacts.', [d.to({ n: 26 }, 4, lin), li('**Collect data**: reports, interviews, laboratory tests, contacts.', 2)]);
  say('Three: describe the cases by time, place and person. | A map shows where the cases are.', li('**Describe** the cases by time, place and person.', 3), null);
  say('Four: suggest a source and test the idea, for example by comparing ill and healthy people.', [d.to({ src: 1 }, 1.2), li('**Suggest a source** and test it: compare ill and healthy people.', 4)]);
  say('Five: act. Isolate, treat, vaccinate, or remove the source.', [d.to({ act: 1 }, .8), li('**Act**: isolate, treat, vaccinate, remove the source.', 5)]);
  say('Six: inform health authorities and the public, and keep monitoring.', li('**Inform** the public, and keep monitoring.', 6)); }

scene('Measures and their effect');
{ const t = table([['Measure', 'Effect on R'], ['Isolation, lockdown', 'fewer contacts'], ['Masks, hand washing, safe water', 'lower probability per contact'], ['Early tests and treatment', 'shorter infectious time'], ['Vaccination', 'fewer susceptible people']], { board: 1, size: 21 });
  say('Each measure lowers the reproduction number in one way. | Isolation and lockdown: fewer contacts.', [t.in, t.row(0)], t.row(1));
  say('Masks, hand washing and safe water: a lower probability of infection per contact.', t.row(2));
  say('Early tests and treatment: a shorter infectious time.', t.row(3));
  say('Vaccination: fewer susceptible people.', t.row(4)); }

scene('The SIR model');
{ const g = graph({ x: [-9, 122], y: [-12, 112], h: 380, xt: [30, 60, 90, 120], yt: [50, 100], names: ['', ''] });
  say('The SIR model is a calculation of an epidemic. | It divides the population into susceptible, infected and recovered people.', text('**SIR model**: a calculation of an epidemic. It divides the population into **S**usceptible, **I**nfected and **R**ecovered (immune).'), null);
  say('This one is calculated for an R nought of three.', [g.label(121, 7, 'days', { c: 'm', at: 'w', cls: 'sm', gap: 0 }), g.label(3, 109, '% of the population', { c: 'm', at: 'e', cls: 'sm', gap: 0 })]);
  say('S falls, because susceptible people are infected.', [g.fn(sir(0), 'b', { a: 0, b: 120, d: 2.5 }), g.label(27, 72, 'S', { c: 'b', at: 'e', gap: 4 }), li('**S** falls: susceptible people are infected.')]);
  say('I rises while R e is greater than one. | It peaks when R e equals one, and then it falls.', [g.fn(sir(1), 'x', { a: 0, b: 120, d: 2.5 }), g.label(47, 27, 'I', { c: 'x', at: 'e', gap: 4 })], [g.dot(PK, sir(1), '', { c: 'k' }), li('**I** rises while R<sub>e</sub> > 1, peaks at R<sub>e</sub> = 1, then falls.')]);
  say('R rises as people recover.', [g.fn(sir(2), 'h', { a: 0, b: 120, d: 2.5 }), g.label(86, 82, 'R', { c: 'h', at: 'e' }), li('**R** rises as people recover.')]);
  say('The model has limits. It assumes that people mix at random, and behave in the same way all the time.', text('**Limits**: people mix at random and always behave in the same way.')); }

scene('Correlation and cause');
{ const s = stage(230), B = (x, y, t, c, w) => s.box(x, y, w, 50, { c, solid: 1, label: t, lc: '#14101f', cls: 'sm' });
  say('A correlation means that two quantities change together. | This alone does not prove that one causes the other.', [B(20, 155, 'ice cream sales', 'g', 180), B(300, 155, 'stomach infections', 'x', 185), after(.6, [s.flow(206, 180, 294, 180, 0, { c: 'm' }), s.label(250, 154, '?', { c: 'm' })]), text('**Correlation**: two quantities change together. This alone does not prove a cause.')], null);
  say('A third factor can change both. | Here it could be warm weather.', null, [B(170, 20, 'warm weather', 'b', 160), after(.4, [s.flow(200, 74, 115, 150), s.flow(300, 74, 390, 150)]), text('A **third factor** can change both.')]);
  say('Proof of a cause needs a mechanism and a controlled comparison.', text('Proof needs a **mechanism** and a **controlled comparison**.')); }

scene('Common mistake');
say('Do not write causes when you only have a graph.', wrong('\\text{The graph shows that A causes B.}'));
say('Write: A is linked to B.', text('Write: “A is **linked** to B.”'));
say('Write causes only when there is a mechanism and a controlled comparison.', text('Write “**causes**” only with a mechanism and a controlled comparison.'));

exam('Based on Bac 2026, section 1, question j', 'Many people in one town have diarrhoea. Describe the investigation and how its results help public health. (6)', 'Exam question. Many people in one town have diarrhoea. Describe the investigation, and how its results help public health.');
say('One: define a case. Diarrhoea in this town since a given date.', li('**Define a case**: diarrhoea in this town since a given date.', 1));
say('Two: collect data. Interviews about food and water, and laboratory tests of samples.', li('**Collect data**: interviews about food and water, laboratory tests.', 2));
say('Three: look for a pattern in time, place and person, for example with a map.', li('Look for a **pattern** in time, place and person, for example a map.', 3));
say('Four: suggest a source, such as one water supply. | Compare people who used it with people who did not.', li('**Suggest a source**, such as a water supply. Compare people who used it with people who did not.', 4), null);
say('Five: act. Close the supply and treat the patients.', li('**Act**: close the supply and treat the patients.', 5));
say('Six: inform the public, and check the water regularly to prevent another outbreak.', li('**Inform** the public and check the water regularly.', 6));

exam('Based on Bac 2025, section 1, question i', 'Describe three concrete actions against antibiotic resistance in a region. (3)', 'A second question. Describe three concrete actions against antibiotic resistance in a region.');
say('One: monitor. Test samples from patients, and map the resistant strains.', li('**Monitor**: test samples from patients and map the resistant strains.', 1));
say('Two: reduce use. Prescribe antibiotics only after a test shows bacteria, and with the full dose.', li('**Reduce use**: prescribe only after a test shows bacteria, with the full dose.', 2));
say('Three: prevent spread. Isolate patients with resistant bacteria, and improve hand hygiene in hospitals.', li('**Prevent spread**: isolate patients and improve hand hygiene in hospitals.', 3));

remember(['Remember the order: define, collect, describe, suggest a source, act, inform.', '**Define, collect, describe, source, act, inform**'], ['Every measure lowers contacts, probability, infectious time, or the number of susceptible people.', 'Measures lower **contacts, probability, time** or **susceptible people**.'], ['A correlation does not prove a cause.', 'A **correlation** does not prove a cause.']);
