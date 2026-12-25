// accent #ff9cbd
// use bio.js
// use bio2.js
// a tree of infections. g: number of generations shown; gone: these branches are stopped (immune people)
const spread = (s, R, G, H, o = {}) => { const Y = k => 36 + k * (H - 72) / G; return s.draw((i, p, q, b) => { let g = '', pts = ''; for (let k = 0; k <= G; k++) { const u = Math.max(0, Math.min(1, i.g - k + 1)); if (u <= 0) break; const n = R ** k; for (let j = 0; j < n; j++) { const x = 250 + (j - (n - 1) / 2) * 480 / n, x0 = 250 + ((j / R | 0) - (n / R - 1) / 2) * 480 * R / n; if (k) g += `<path d="M${x0} ${Y(k - 1) + 20}L${lerp(x0, x, u)} ${lerp(Y(k - 1) + 20, Y(k) - 28, u)}" stroke="#ff7f76" stroke-width="2.5" opacity=".8"/>`; pts += `<g opacity="${u}">` + person(b, x, Y(k), k === 3 ? .95 : 1.1, mix(WELL, SICK, u)) + '</g>'; } } return g + pts; }, { g: 1 }); };
title('Epidemiology', 'R₀: how fast a disease spreads');
{ const s = stage(320, { bare: true }), d = spread(s, 2, 3, 320); say('R nought: how fast a disease spreads. | You will learn what the reproduction number is, and how to find out whether an outbreak grows.', d, d.to({ g: 4 }, 4)); }

scene('What R₀ means');
{ const s = stage(330), d = spread(s, 2, 3, 330);
  say('Susceptible means: not immune, so able to catch the disease.', text('**Susceptible**: not immune, so able to catch the disease.'));
  say('R nought is the basic reproduction number. | It is the average number of people infected by one infected person, when everyone is susceptible, and there are no control measures.', d, text('**R₀**, the basic reproduction number: the average number of people infected by **one** infected person when **everyone** is susceptible and there are no control measures.'));
  say('In this figure R nought is two: each case infects two others.', d.to({ g: 2 }, 1));
  say('The first generation has two new cases, | the second has four, | and the third has eight.', d.to({ g: 2 }, .1), d.to({ g: 3 }, 1), d.to({ g: 4 }, 1)); }
scene('New cases per generation');
say('After n generations, the number of new cases from one case is R nought to the power n.', eq('\\text{new cases} = R_0^{\\,n}', { left: 1 }));
{ const g = graph({ x: [-.6, 6.6], y: [-6, 70], h: 330, xt: [1, 2, 3, 4, 5, 6], yt: [20, 40, 60], names: ['', ''] });
  say('With an R nought of two, the sixth generation has sixty-four new cases.', [g.bars([0, 1, 2, 3, 4, 5, 6].map(k => [k, 2 ** k, k > 2 ? String(2 ** k) : '']), { c: 'x' }), g.label(6.5, 6, '', {}), g.label(.15, 66, 'new cases, R₀ = 2', { c: 'm', at: 'e', cls: 'sm', gap: 0 }), eq('2^6 = 64', { left: 1 })]); }

scene('What sets R₀');
say('Three things set R nought. | One: the number of contacts per day.', null, li('The number of **contacts** per day', 1));
say('Two: the probability of infection at each contact.', li('The **probability** of infection at each contact', 2));
say('Three: the time for which a person is infectious.', li('The **time** for which a person is infectious', 3));
say('If one of these rises, R nought rises.', text('If one of these rises, R₀ rises.'));

scene('Some diseases');
{ const s = stage(290), D = [['Seasonal flu', 1.3, 1.8], ['Ebola', 1.5, 2.5], ['Polio', 5, 7], ['Measles', 12, 18]], X = v => 130 + v * 19.5, d = D.map(([n, a, e], k) => [s.draw((i, p, o, b) => `<rect x="${X(a)}" y="${40 + k * 54}" width="${Math.max(9, (X(e) - X(a)) * p)}" height="28" rx="8" fill="${b.fill(k === 3 ? '#ff7f76' : '#ffb454', 'v')}"/>`), s.label(118, 54 + k * 54, n, { at: 'w', cls: 'sm', gap: 0 }), s.label(X(e) + (k === 3 ? -122 : 8), 54 + k * 54, `${a} to ${e}`, { at: k === 3 ? 'w' : 'e', cls: 'sm', gap: 4 })]);
  say('Here are some estimated values. | Seasonal flu: one point three to one point eight.', s.draw(() => sv.path(`M${X(0)} 18V262`, 'm', 2)), d[0]);
  say('Ebola: one point five to two point five. | Polio: five to seven.', d[1], d[2]);
  say('Measles: twelve to eighteen. It is one of the most contagious diseases.', d[3]);
  say('Other sources give slightly different values. In an exam, use the values in the question.', text('In an exam, use the values in the question.')); }

scene('Once some people are immune');
{ const s = stage(250), A = s.draw((i, p, o, b) => [0, 1, 2, 3, 4].map(k => { const a = (k - 2) * 98, im = k < 3, u = im && i.im > 0 ? 1 - i.im : 1; return sv.path(`M${250 + a * .12} 70L${250 + a} 160`, im && i.im > .5 ? '#5fdc92' : '#ff7f76', 3, im && i.im > .5 ? 'stroke-dasharray="6 7" opacity=".6"' : '') + person(b, 250 + a, 192, 1.25, im ? mix(SICK, IMM, i.im) : SICK); }).join('') + person(b, 250, 44, 1.35, SICK), { im: 0 });
  say('Here R nought is five: one case infects five people, if nobody is immune.', [A]);
  say('Now three of the five are immune. | This case infects only two people.', [A.to({ im: 1 }, 1), s.label(250, 238, 'green: immune', { c: 'h', cls: 'sm' })], null);
  say('The effective reproduction number, R e, is the average number of people infected by one case now, when part of the population is immune.', text('**R<sub>e</sub>**, the effective reproduction number: the average number infected by one case **now**, when part of the population is immune.'));
  say('R e equals R nought times s. | Here, s is the fraction of people who are susceptible: one minus the immune fraction.', eq('R_e = R_0 \\times s', { left: 1 }), eq('s = 1 - \\text{immune fraction}', { left: 1 })); }
scene('What R e tells you'.replace(' e ', '<sub>e</sub> '));
{ const g = graph({ x: [-.7, 10.6], y: [-12, 112], h: 330, names: ['', ''] });
  say('If R e is greater than one, the number of cases grows.', [g.label(10.4, 7, 'time', { c: 'm', at: 'w', cls: 'sm', gap: 0 }), g.label(.2, 108, 'number of cases', { c: 'm', at: 'e', cls: 'sm', gap: 0 }), g.fn(x => 30 * Math.exp(.16 * x), 'x', { a: 0, b: 7.8 }), g.label(5.4, 90, 'R<sub>e</sub> > 1', { c: 'x' })]);
  say('If it equals one, the number stays the same.', [g.fn(x => 30, 'g', { a: 0, b: 10 }), g.label(8.6, 38, 'R<sub>e</sub> = 1', { c: 'g' })]);
  say('If it is less than one, the number falls.', [g.fn(x => 30 * Math.exp(-.22 * x), 'h', { a: 0, b: 10 }), g.label(4.6, 21, 'R<sub>e</sub> < 1', { c: 'h' })]); }

scene('Common mistake');
say('A high R nought does not mean that a disease is deadly.', wrong('\\text{High } R_0 \\text{ means deadly.}'));
say('R nought shows how easily a disease spreads, not how severe it is.', text('R₀ shows how **easily** a disease spreads, not how severe it is.'));
say('Measles has a much higher R nought than Ebola, but a much lower case fatality rate.', text('Measles: higher R₀ than Ebola, but a much lower case fatality rate.'));

exam('Pre-Bac style', 'A disease has R₀ = 5. In a town 70&nbsp;% of the people are immune. Will an outbreak grow? (3)', 'Exam question. A disease has an R nought of five. In a town, seventy percent of the people are immune. Will an outbreak grow?');
say('One: find the susceptible fraction. | One minus zero point seven is zero point three.', li('Find the susceptible fraction:', 1), eq('s = 1 - 0.70 = 0.30', { left: 1 }));
say('Two: multiply by R nought. | Five times zero point three is one point five.', li('Multiply by R₀:', 2), eq('R_e = 5 \\times 0.30 = 1.5', { left: 1 }));
say('Three: compare with one. One point five is greater than one, | so yes, the number of cases grows.', li('1.5 is greater than 1.', 3), text('**Yes, the number of cases grows.**'));

remember(['Remember. R nought: people infected by one case when everyone is susceptible.', '**R₀**: people infected by one case when everyone is susceptible.'], ['R e equals R nought times the susceptible fraction.', '$R_e = R_0 \\times s$'], ['Above one the outbreak grows. Below one it ends.', '$R_e > 1$: grows. $R_e < 1$: falls.']);
