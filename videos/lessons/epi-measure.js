// accent #ff9cbd
// use bio.js
// use bio2.js
title('Epidemiology', 'Counting disease');
{ const s = stage(280, { bare: true }), r = rng(5), T = Array.from({ length: 40 }, () => r()), c = crowd(s, 40, 8, k => [WELL, T[k] < .12 ? SICK : WELL, T[k] < .3 ? SICK : WELL], { x: 35, y: 35, dy: 54, s: 1.05 }); say('Counting disease. | You will learn how the amount of disease in a population is measured, and how to calculate and compare rates.', c, c.to({ q: 2 }, 4)); }

scene('What epidemiology is');
say('Epidemiology is the study of how often a disease occurs in a population, who gets it, and why.', text('**Epidemiology**: the study of how often a disease occurs in a population, who gets it and why.'));
say('Its results are used to control the disease.', text('Its results are used to **control** the disease.'));

scene('Incidence and prevalence');
{ const s = stage(370), X = m => 92 + m * 32, B = [[0, -1, 2.4], [2, 1.2, 4.6], [4, 5.4, 13], [7, 8, 9.8], [8, -1, 13]], nw = [2, 4, 7], d = s.draw((i, p, o, b) => { let g = ''; for (let k = 0; k < 10; k++) { const y = 34 + k * 30; g += person(b, 38, y - 1, .72, i.end && [4, 8].includes(k) ? SICK : WELL) + `<path d="M${X(0)} ${y}H${X(12)}" stroke="#39325a" stroke-width="2"/>`; } g += B.map(([k, a, e]) => { const y = 34 + k * 30, x1 = X(Math.max(0, a)), x2 = X(Math.min(12, Math.min(e, i.t))); if (x2 <= x1) return ''; const N = nw.includes(k) && i.n > 0; return `<rect x="${x1}" y="${y - 9}" width="${x2 - x1}" height="18" rx="6" fill="${b.fill(mix('#ff7f76', N ? '#ffb454' : i.n > 0 ? '#6d668a' : '#ff7f76', i.n), 'v')}"/>`; }).join(''); g += `<path d="M${X(0)} 12V328M${X(12)} 12V328" stroke="#cfc9e6" stroke-width="2"/>`; if (i.end) g += `<rect x="${X(12) - 12}" y="8" width="24" height="324" rx="8" fill="none" stroke="#ffffff" stroke-width="3" opacity="${i.end}"/>`; return g; }, { t: 0, n: 0, end: 0 });
  say('These are ten people during one year. | Each bar shows how long one person is ill.', [d, s.label(X(0), 350, 'January', { cls: 'sm', c: 'm' }), s.label(X(12) - 14, 350, 'December', { cls: 'sm', c: 'm' })], d.to({ t: 12 }, 3.5, lin));
  say('Incidence is the number of new cases in a population during a period.', text('**Incidence**: the number of **new** cases in a population during a period.'));
  say('Here, three people became ill during the year. | The other two were already ill before it. So there are three new cases.', d.to({ n: 1 }, 1), text('3 new cases'));
  say('Prevalence is the proportion of the population that has the disease at one time.', text('**Prevalence**: the proportion of the population that **has** the disease at one time.'));
  say('At the end of the year, two of the ten people are ill. | The prevalence is twenty percent.', [d.to({ n: 0 }, .4), d.to({ end: 1 }, .8)], text('2 of 10 are ill at the end of the year: 20&nbsp;%')); }

scene('The formulas');
say('Incidence is the number of new cases, divided by the people at risk, times one hundred thousand.', eq('\\text{incidence} = \\frac{\\text{new cases}}{\\text{people at risk}} \\times 100\\,000', { left: 1 }));
say('This gives a rate per one hundred thousand people. | With a rate you can compare populations of different size.', text('A rate per 100&nbsp;000 people lets you compare populations of different size.'), null);
say('Prevalence is the number of existing cases, divided by the population, times one hundred percent.', eq('\\text{prevalence} = \\frac{\\text{existing cases}}{\\text{population}} \\times 100\\,\\%', { left: 1 }));

scene('Illness and death');
say('Morbidity is how much illness a disease causes in a population.', text('**Morbidity**: how much illness a disease causes in a population.'));
say('The mortality rate is the number of deaths from the disease in the whole population, in a period.', text('**Mortality rate**: deaths from the disease in the **whole population** in a period.'));
say('The case fatality rate is the percentage of diagnosed people who die of the disease. | Divide the deaths by the diagnosed cases.', text('**Case fatality rate (CFR)**: the percentage of **diagnosed people** who die of it.'), eq('\\text{CFR} = \\frac{\\text{deaths}}{\\text{diagnosed cases}} \\times 100\\,\\%', { left: 1 })) ;

scene('Words for spread');
{ const s = stage(230), W = [['endemic', 6, '#79c0ff'], ['outbreak', 14, '#ffb454'], ['epidemic', 40, '#ff9f6b'], ['pandemic', 90, '#ff7f76']], r = rng(9), P = Array.from({ length: 90 }, () => [r(), r()]), d = W.map(([n, k, c], j) => [s.draw((i, p, o, b) => `<rect x="${6 + j * 124}" y="24" width="116" height="150" rx="14" fill="#262040"/>` + P.slice(0, k).map(([u, v]) => j === 1 ? b.ball(35 + j * 124 + u * 34, 62 + v * 34, 5, c) : j === 2 ? b.ball(20 + j * 124 + u * 66, 40 + v * 100, 5, c) : b.ball(16 + j * 124 + u * 96, 36 + v * 126, 5, c)).join('')), s.label(64 + j * 124, 200, n, { c, cls: 'sm' })]);
  say('Endemic: always present in a region, at a steady level.', [d[0], li('**Endemic**: always present, steady level')]);
  say('Outbreak: more cases than expected in a small area.', [d[1], li('**Outbreak**: more cases than expected, small area')]);
  say('Epidemic: many more cases than expected in a larger region.', [d[2], li('**Epidemic**: many more cases, larger region')]);
  say('Pandemic: an epidemic on several continents.', [d[3], li('**Pandemic**: several continents')]); }

scene('Common mistake');
say('Do not compare only the numbers of cases.', wrong('\\text{500 cases: more common than 50.}'));
say('A large region can have more cases but a lower rate. | Always compare rates, such as cases per one hundred thousand people.', null, text('Always compare **rates**, such as cases per 100&nbsp;000 people.'));

exam('Pre-Bac style', 'A city of 400&nbsp;000 people has 60 new cases of a disease in one year. Find the incidence per 100&nbsp;000. (2)', 'Exam question. A city of four hundred thousand people has sixty new cases of a disease in one year. Find the incidence per one hundred thousand.');
say('Divide the new cases by the population, and multiply by one hundred thousand.', eq('\\frac{60}{400\\,000} \\times 100\\,000', { left: 1 }));
say('The incidence is fifteen. | That means fifteen new cases per one hundred thousand people per year.', answer('= 15'), text('**15 new cases per 100&nbsp;000 people per year**'));
exam('Pre-Bac style', 'Region A has 500 cases in 10 million people. Region B has 50 cases in 200&nbsp;000. Where is the disease more common? (3)', 'A second question. Region ~a has five hundred cases in ten million people. Region B has fifty cases in two hundred thousand. Where is the disease more common?');
say('Region ~a: five hundred divided by ten million, times one hundred thousand, is five.', eq('\\text{A: } \\frac{500}{10\\,000\\,000} \\times 100\\,000 = 5', { left: 1 }));
say('Region B: fifty divided by two hundred thousand, times one hundred thousand, is twenty-five.', eq('\\text{B: } \\frac{50}{200\\,000} \\times 100\\,000 = 25', { left: 1 }));
say('So the disease is more common in region B: twenty-five against five cases per one hundred thousand. That is five times more.', text('More common in **region B**: 25 against 5 cases per 100&nbsp;000, 5 times more.'));

remember(['Remember. Incidence counts new cases in a period. Prevalence counts existing cases at one time.', '**Incidence**: new cases. **Prevalence**: existing cases.'], ['The mortality rate uses the whole population. The case fatality rate uses the diagnosed people.', 'Mortality: whole population. **CFR**: diagnosed people.'], ['Compare rates, not raw numbers.', 'Compare **rates** per 100&nbsp;000.']);
