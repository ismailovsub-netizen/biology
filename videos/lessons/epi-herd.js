// accent #ff9cbd
// use bio.js
// use bio2.js
// people in a 9 x 5 grid. step q spreads the infection from the first case to every neighbour who is not immune
const herd = (s, imm, seed, o = {}) => { const C = 9, R = 5, r = rng(seed), I = Array.from({ length: C * R }, () => r()).map((v, k) => [v, k]).sort((a, b) => a[0] - b[0]).slice(0, Math.round(imm * C * R)).map(v => v[1]), st = 2 * C, im = new Set(I); im.delete(st); const D = Array(C * R).fill(99); D[st] = 0; const Q = [st]; while (Q.length) { const k = Q.shift(), x = k % C, y = k / C | 0; for (const [u, v] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + u, Y = y + v, n = Y * C + X; if (X < 0 || Y < 0 || X >= C || Y >= R || im.has(n) || D[n] < 99) continue; D[n] = D[k] + 1; Q.push(n); } }
  const it = s.draw((i, p, q, b) => D.map((d, k) => person(b, 38 + (k % C) * 53, 40 + (k / C | 0) * 57, 1.12, im.has(k) ? IMM : mix(WELL, SICK, Math.max(0, Math.min(1, i.q - d + 1))))).join(''), { q: 0 }); it.sick = D.filter(d => d < 99).length; it.safe = D.filter((d, k) => d === 99 && !im.has(k)).length; return it; };
title('Epidemiology', 'Herd immunity');
{ const s = stage(300, { bare: true }), d = herd(s, .62, 11); say('Herd immunity. | You will learn how immune people protect others, and how to calculate the threshold and the vaccine coverage.', d, d.to({ q: 9 }, 5, lin)); }

scene('What herd immunity is');
{ const s = stage(300), a = herd(s, .09, 4), b = herd(s, .62, 11); b.o = 0; b.p = 1;
  say('Here, almost nobody is immune. | One case on the left infects its neighbours, and the disease reaches nearly everyone.', a, a.to({ q: 13 }, 6, lin));
  say('Now many people are immune. They are green. | The infected person rarely meets a susceptible one, so the disease stops spreading.', [a.off(), b.to({ o: 1 }, .8)], [b.to({ q: 9 }, 4, lin)]);
  say('This is herd immunity. | People who are not immune are protected too.', text('**Herd immunity**: so many people are immune that an infected person rarely meets a susceptible one. The disease stops spreading, so people who are **not** immune are protected too.'), null);
  say('It protects newborn babies and people with a weak immune system, who cannot all be vaccinated.', text('It protects newborn babies and people with a weak immune system.')); }

scene('The threshold');
say('The herd immunity threshold, HIT, is the percentage of the population that must be immune, so that R e falls to one.', text('**Herd immunity threshold (HIT)**: the percentage that must be immune so that R<sub>e</sub> falls to 1.'));
say('This is the formula. | One minus one over R nought, times one hundred percent.', null, eq('\\text{HIT} = \\left(1 - \\frac{1}{R_0}\\right) \\times 100\\,\\%', { left: 1 }));
say('It comes from three steps. | One: at the threshold, R nought times s equals one.', null, [li('At the threshold:', 1), eq('R_0 \\times s = 1', { left: 1 })]);
say('Two: so the susceptible fraction is one over R nought.', [li('So the susceptible fraction is:', 2), eq('s = \\frac{1}{R_0}', { left: 1 })]);
say('Three: the rest must be immune. That is one minus one over R nought.', [li('The rest must be immune:', 3), eq('1 - \\frac{1}{R_0}', { left: 1 })]);

scene('The graph');
{ const g = graph({ x: [-1.6, 20.5], y: [-12, 112], h: 390, xt: [5, 10, 15, 20], yt: [25, 50, 75, 100], names: ['', ''] }), f = r => 100 * (1 - 1 / r);
  say('This graph shows the threshold against R nought.', [g.label(20.3, 7, '$R_0$', { c: 'm', at: 'w', gap: 0 }), g.label(.4, 109, 'threshold (%)', { c: 'm', at: 'e', cls: 'sm', gap: 0 }), g.fn(f, 'f', { a: 1, b: 20, d: 3 }), g.seg(0, 100, 20, 100, { dash: 1, c: 'm' })]);
  say('For seasonal flu, with an R nought of one point five, it is only about thirty-three percent.', g.dot(1.5, f(1.5), 'flu: 33&nbsp;%', { c: 'h', at: 'e' }));
  say('For measles, with an R nought of fifteen, it is about ninety-three percent.', g.dot(15, f(15), 'measles: 93&nbsp;%', { c: 'x', at: 's' }));
  say('The threshold rises steeply at first and then more slowly. | It never reaches one hundred percent.', text('It rises steeply at first, then more slowly. It never reaches 100&nbsp;%.'), null); }

scene('Vaccine coverage');
say('Coverage is the percentage of people who are vaccinated.', text('**Coverage**: the percentage of people who are vaccinated.'));
say('Vaccine efficacy is the fraction of vaccinated people who become immune.', text('**Vaccine efficacy**: the fraction of vaccinated people who become immune.'));
say('Some vaccinated people do not become immune, | so the coverage must be higher than the threshold: divide by the efficacy.', null, eq('\\text{coverage} = \\frac{\\text{HIT}}{\\text{efficacy}}', { left: 1 }));

scene('Common mistake');
say('Do not forget the fraction in the formula.', wrong('\\text{HIT} = 1 - R_0'));
say('It is one minus one over R nought. | Write the formula, then the line with numbers, then the answer with the percent sign.', eq('\\text{HIT} = 1 - \\frac{1}{R_0}', { left: 1 }), text('Write the formula, the line with numbers, and the answer with **%**.'));

exam('Based on Bac 2026, section 1, questions g and h', 'Variant A has R₀ = 4 and variant B has R₀ = 10. Calculate both thresholds and explain the difference. (5)', 'Exam question. Variant ~a has an R nought of four, and variant B has an R nought of ten. Calculate both thresholds and explain the difference.');
say('Variant ~a: one minus one quarter is seventy-five percent.', eq('\\text{A: } \\left(1 - \\frac{1}{4}\\right) \\times 100 = 75\\,\\%', { left: 1 }));
say('Variant B: one minus one tenth is ninety percent.', eq('\\text{B: } \\left(1 - \\frac{1}{10}\\right) \\times 100 = 90\\,\\%', { left: 1 }));
say('Explain. A person with B infects more people, so B spreads more easily.', li('A person with B infects **more people**, so B spreads more easily.', 3));
say('So more people must be immune to bring R e to one.', li('So **more people** must be immune to bring R<sub>e</sub> to 1.', 4));

exam('Pre-Bac style', 'R₀ = 6 and the vaccine makes 90&nbsp;% of people immune. What coverage is needed? (3)', 'A second question. R nought is six, and the vaccine makes ninety percent of people immune. What coverage is needed?');
say('One: find the threshold. | It is zero point eight three three.', li('Find the threshold:', 1), eq('\\text{HIT} = 1 - \\frac{1}{6} = 0.833', { left: 1 }));
say('Two: divide by the efficacy. | The coverage is zero point nine two six.', li('Divide by the efficacy:', 2), eq('\\frac{0.833}{0.90} = 0.926', { left: 1 }));
say('About ninety-three percent must be vaccinated.', text('**About 93&nbsp;% must be vaccinated.**'));

exam('Based on Bac 2026, section 1, question i', 'Give two reasons why a population can lose herd immunity. (2)', 'A third question. Give two reasons why a population can lose herd immunity.');
say('A new variant can have a higher R nought, so the threshold rises.', li('A new variant has a **higher R₀**: the threshold rises.'));
say('Fewer people are vaccinated.', li('**Fewer people** are vaccinated.'));
say('Immunity decreases with time. | Or the antigens of the pathogen change, so memory cells no longer recognise them.', li('Immunity **decreases** with time.'), li('The **antigens change**: memory cells no longer recognise them.'));
say('Any two of these give full marks.');

remember(['Remember. With enough immune people, the disease stops spreading, and others are protected too.', 'Enough immune people: the disease stops, **others are protected**.'], ['The threshold is one minus one over R nought.', '$\\text{HIT} = 1 - \\frac{1}{R_0}$'], ['Coverage is the threshold divided by the efficacy.', 'coverage $= \\frac{\\text{HIT}}{\\text{efficacy}}$']);
