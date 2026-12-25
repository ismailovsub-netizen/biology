// accent #ff9cbd
// use bio.js
// use bio2.js
title('Population genetics', 'Solving a Hardy–Weinberg problem');
{ const s = stage(200, { bare: true }), T = ['q²', 'q', 'p', '2pq'], d = s.draw((i, p, o, b) => T.map((t, k) => { const u = Math.max(0, Math.min(1, i.q - k)); return u ? `<g opacity="${u}"><rect x="${14 + k * 124}" y="60" width="96" height="76" rx="16" fill="${b.fill(['#ffb454', '#ffb454', '#79c0ff', '#b9a7ff'][k], 'v')}"/>` + txt(62 + k * 124, 109, t, 32, '#14101f') + (k ? sv.path(`M${-10 + k * 124} 98h18m-8 -7l8 7l-8 7`, '#fff', 3) : '') + '</g>' : ''; }).join(''), { q: 0 }); say('Solving a Hardy-Weinberg problem. | You will learn one method that solves these questions, starting from the recessive phenotype.', d, d.to({ q: 4 }, 3)); }

scene('Start from the recessive phenotype');
{ const s = stage(210), d = s.draw((i, p, o, b) => [['AA', 90], ['Aa', 250], ['aa', 410]].map(([g, x], k) => flower(b, x, 62, 40, k < 2 ? '#c77dff' : '#f3efff') + geno(b, x, 140, g, 15)).join('') + (i.q ? `<rect x="336" y="6" width="148" height="194" rx="16" fill="none" stroke="#5fdc92" stroke-width="3.5" opacity="${i.q}"/>` : ''), { q: 0 });
  say('A phenotype is a feature that you can observe, such as a colour or a disease.', [d, text('**Phenotype**: a feature that you can observe, such as a colour or a disease.')]);
  say('An individual with the dominant phenotype can have two dominant alleles, or only one. | You cannot see the difference.', [s.label(90, 184, 'AA', { c: 'm' }), s.label(250, 184, 'Aa', { c: 'm' }), text('Dominant phenotype: AA **or** Aa.')], null);
  say('An individual with the recessive phenotype always has two recessive alleles. | So only the recessive phenotype gives you a genotype frequency: q squared.', [d.to({ q: 1 }, .6), s.label(410, 184, 'aa', { c: 'h' }), text('Recessive phenotype: always **aa**.')], eq('\\text{recessive phenotype} = q^2', { left: 1 })); }

scene('The method');
say('One: write the proportion with the recessive phenotype. This is q squared.', li('Proportion with the recessive phenotype: this is $q^2$.', 1));
say('Two: take the square root to get q.', li('Square root: $q = \\sqrt{q^2}$', 2));
say('Three: find p. It is one minus q.', li('$p = 1 - q$', 3));
say('Four: calculate what is asked. p squared, two p q, or q squared.', li('Calculate what is asked: $p^2$, $2pq$ or $q^2$.', 4));
say('Five: give the answer in a sentence, as a percentage or a number of people.', li('Answer in a sentence, in % or as a number of people.', 5));
say('Keep three or four figures until the last line.', text('Keep three or four figures until the last line.'));

exam('Based on Bac 2023, section 1, question g', '4&nbsp;% of babies have a recessive blood disease. Calculate the percentage of heterozygotes. (4)', 'Exam question. Four percent of babies have a recessive blood disease. Calculate the percentage of heterozygotes.');
say('One: the affected babies are homozygous recessive. | So q squared is zero point zero four.', li('Affected babies are aa:', 1), eq('q^2 = \\frac{4}{100} = 0.04', { left: 1 }));
say('Two: the square root. | q is zero point two.', li('Square root:', 2), eq('q = \\sqrt{0.04} = 0.2', { left: 1 }));
say('Three: the dominant allele. | p is zero point eight.', li('Dominant allele:', 3), eq('p = 1 - 0.2 = 0.8', { left: 1 }));
say('Four: the heterozygotes. | Two times zero point eight times zero point two is zero point three two.', li('Heterozygotes:', 4), eq('2pq = 2 \\times 0.8 \\times 0.2 = 0.32', { left: 1 }));
say('So thirty-two percent of the population are heterozygous.', text('**32&nbsp;% of the population are heterozygous.**'));

exam('Pre-Bac style', 'A recessive condition affects 1 in 1600 babies. What percentage are carriers? (4)', 'A second question. A recessive condition affects one in sixteen hundred babies. What percentage are carriers?');
say('One: q squared is one divided by sixteen hundred. | That is zero point zero zero zero six two five.', li('Affected babies:', 1), eq('q^2 = \\frac{1}{1600} = 0.000625', { left: 1 }));
say('Two: the square root is zero point zero two five.', [li('Square root:', 2), eq('q = \\sqrt{0.000625} = 0.025', { left: 1 })]);
say('Three: p is zero point nine seven five.', [li('Dominant allele:', 3), eq('p = 1 - 0.025 = 0.975', { left: 1 })]);
say('Four: two p q is zero point zero four eight eight.', [li('Carriers:', 4), eq('2pq = 2 \\times 0.975 \\times 0.025 = 0.0488', { left: 1 })]);
say('So about four point nine percent are carriers.', text('**About 4.9&nbsp;% are carriers.**'));

scene('If you are given the dominant phenotype');
{ const s = stage(180), d = s.draw((i, p, o, b) => Array.from({ length: 20 }, (_, k) => b.ball(35 + (k % 10) * 47.5, 45 + (k / 10 | 0) * 52, 17, k < 15 ? '#a8714d' : '#f3efff')).join(''));
  say('Seventy-five of a hundred mice are brown, the dominant phenotype. Find q.', [d, s.label(180, 152, '75 % brown', { c: 'g' }), s.label(430, 152, '25 % white', { c: 'k' })]);
  say('Do not take the square root of zero point seven five. | It is p squared plus two p q, not one single term.', eq('0.75 = p^2 + 2pq', { left: 1 }), null);
  say('First find the recessive proportion. | One minus zero point seven five is zero point two five.', null, eq('q^2 = 1 - 0.75 = 0.25', { left: 1 }));
  say('Then take the square root. | q is zero point five.', null, eq('q = \\sqrt{0.25} = 0.5', { left: 1 })); }

scene('Common mistake');
say('Do not forget the square root. | Sixteen percent show the recessive phenotype, and the student writes q equals zero point one six.', null, wrong('16\\,\\% \\;\\Rightarrow\\; q = 0.16'));
say('Zero point one six is q squared. | So q is zero point four. With the wrong q, every later line is wrong.', eq('q^2 = 0.16', { left: 1 }), eq('q = \\sqrt{0.16} = 0.4', { left: 1 }));

remember(['Remember. Start from the recessive phenotype: it is q squared.', 'Recessive phenotype $= q^2$'], ['Take the square root for q, then p is one minus q.', '$q = \\sqrt{q^2}$, then $p = 1 - q$'], ['Carriers are two p q. Finish with a sentence.', 'Carriers: $2pq$. Finish with a **sentence**.']);
