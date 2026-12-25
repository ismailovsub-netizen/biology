// accent #ff9cbd
// use bio.js
// use bio2.js
const S10 = [3, 8, 21, 34].map(k => driftSim(10, 40, .5, k)), BIG = driftSim(2000, 40, .5, 5), at = a => x => { const k = Math.max(0, Math.min(39.999, x)), n = Math.floor(k); return lerp(a[n], a[n + 1], k - n); }, CC = ['x', 'g', 'b', 'h'];
title('Population genetics', 'Genetic drift');
{ const g = graph({ x: [0, 40], y: [-.03, 1.05], h: 270, bare: true, axes: false }); say('Genetic drift. | You will learn how chance changes allele frequencies, and what the founder effect and a bottleneck are.', S10.map((a, k) => g.fn(at(a), CC[k], { d: 4 })), null); }

scene('What genetic drift is');
{ const s = stage(250), r = rnd(12), gens = [[1, 1, 1, 1, 0, 0, 0, 0], [1, 1, 1, 1, 1, 0, 0, 0], [1, 1, 1, 1, 1, 1, 0, 0], [1, 1, 1, 1, 1, 1, 1, 1]], par = [[0, 1, 1, 3, 3, 4, 6, 7], [0, 0, 2, 3, 4, 4, 5, 6], [0, 1, 1, 2, 3, 4, 5, 5]], d = s.draw((i, p, o, b) => { let g = '', l = ''; for (let n = 0; n < 4; n++) { const u = Math.max(0, Math.min(1, i.q - n + 1)); if (!u) break; for (let k = 0; k < 8; k++) { const x = 120 + k * 48, y = 35 + n * 60; if (n) { const X = 120 + par[n - 1][k] * 48, Y = y - 60; l += sv.path(`M${X} ${Y + 14}L${lerp(X, x, u)} ${lerp(Y + 14, y - 14, u)}`, '#8f86b8', 2); } g += b.ball(x, y, 14 * u, gens[n][k] ? AL.A : AL.a); } } return l + g; }, { q: 1 });
say('Genetic drift is a random change in allele frequencies from one generation to the next.', [d, text('**Genetic drift**: a **random** change in allele frequencies from one generation to the next.')]);
  say('Which alleles are passed on depends partly on chance. | Each line shows which copy an allele comes from.', [...[1, 2, 3, 4].map((n, k) => after(k ? 1.5 + k * 1.2 : 0, s.label(12, 35 + k * 60, 'gen. ' + n, { at: 'e', cls: 'sm', c: 'm', gap: 0 })))], d.to({ q: 4 }, 4));
  say('By chance, the orange allele is passed on less often each time. After three generations it is lost.', text('By chance the orange allele is passed on less often. Then it is lost.')); }

scene('Population size');
{ const g = graph({ x: [-4.5, 42], y: [-.12, 1.13], h: 400, xt: [10, 20, 30, 40], yt: [.5, 1], names: ['', ''] });
  say('This is a computer simulation without selection. Every population starts at zero point five.', [g.label(1, .06, 'generations', { c: 'm', at: 'e', cls: 'sm', gap: 0 }), g.label(1, 1.1, 'allele frequency', { c: 'm', at: 'e', cls: 'sm', gap: 0 })]);
  say('These four lines are populations of ten animals. | A few chance events change the frequency a lot.', S10.map((a, k) => g.fn(at(a), CC[k], { a: 0, b: 40, d: 4 })), text('**Small** population (10 animals): the frequency changes a lot.'));
  say('The white line is a population of two thousand animals. | Chance has little effect.', g.fn(at(BIG), 'k', { a: 0, b: 40, d: 2.5, w: 5 }), text('**Large** population (2000, white line): chance has little effect.')); }
scene('Lost and fixed alleles');
say('A lost allele has a frequency of zero.', text('**Lost allele**: its frequency has reached 0.'));
say('A fixed allele has a frequency of one. | All other alleles of the gene are lost.', text('**Fixed allele**: its frequency has reached 1. All other alleles of the gene are lost.'), null);
say('An allele can be lost or fixed by drift, whether it is useful or not.', text('Drift can do this whether the allele is useful **or not**.'));

scene('Founder effect');
{ const s = stage(270), r = rnd(4), P = Array.from({ length: 44 }, (_, k) => [30 + (k % 6) * 30 + (r() - .5) * 12, 34 + (k / 6 | 0) * 27 + (r() - .5) * 10, r() < .3]), F = [3, 10, 17, 22].map((k, j) => (P[k][2] = j < 3, k)), d = s.draw((i, p, o, b) => `<path d="M-20 -10H205Q235 60 210 130T220 290H-20Z" fill="#2f4a3a"/>` + `<ellipse cx="395" cy="135" rx="88" ry="92" fill="#2f4a3a"/>` + P.map(([x, y, a], k) => { const j = F.indexOf(k); return b.ball(j < 0 ? x : lerp(x, 350 + (j % 2) * 40, i.q), j < 0 ? y : lerp(y, 105 + (j >> 1) * 40, i.q), 9, a ? AL.a : AL.A); }).join('') + (i.n > 0 ? Array.from({ length: 24 }, (_, k) => { const a = k * 2.4, R = 14 * Math.sqrt(k + .5); return b.ball(395 + R * Math.cos(a), 135 + R * Math.sin(a), 9 * i.n, (k * 3) % 4 < 3 ? AL.a : AL.A); }).join('') : ''), { q: 0, n: 0 });
  say('The founder effect: a few individuals start a new population.', [d, s.label(105, 256, 'mainland', { cls: 'sm' }), s.label(395, 256, 'island', { cls: 'sm' }), d.to({ q: 1 }, 2.4), text('**Founder effect**: a **few** individuals start a new population.')]);
  say('By chance, their allele frequencies differ from those of the original population. | Here orange is rare on the mainland but common on the island.', [text('By chance their allele frequencies differ from the original population.')], d.to({ n: 1 }, 1.5));
  say('One example: a rare form of dwarfism is common among the Amish of Pennsylvania. About two hundred people started that community.', text('Example: a rare form of dwarfism among the Amish of Pennsylvania, a community started by about 200 people.')); }

scene('Bottleneck');
{ const s = stage(270), r = rnd(41), K = ['#79c0ff', '#ffb454', '#5fdc92', '#ff7fd1', '#b9a7ff'], P = Array.from({ length: 40 }, () => [20 + r() * 115, 25 + r() * 190, K[Math.floor(r() * 5)]]), keep = [2, 11, 23, 30].map((k, j) => (P[k][2] = K[j === 2 ? 1 : 0], k)), d = s.draw((i, p, o, b) => sv.path('M8 8H150Q205 12 215 95H285Q295 12 350 8H492', '#cfc9e6', 3) + sv.path('M8 235H150Q205 230 215 148H285Q295 230 350 235H492', '#cfc9e6', 3) + P.map(([x, y, c], k) => { const j = keep.indexOf(k), t = i.q; if (j < 0) return t < 1 ? `<g opacity="${1 - t}">` + b.ball(x, y, 9, c) + '</g>' : ''; return b.ball(lerp(x, 226 + j * 16, t), lerp(y, 121, t), 9, c); }).join('') + (i.n > 0 ? Array.from({ length: 34 }, (_, k) => { const [x, y] = P[k]; return b.ball(lerp(290, 352 + x - 5, i.n), lerp(121, y, i.n), 9 * i.n, K[k % 4 === 2 ? 1 : 0]); }).join('') : ''), { q: 0, n: 0 });
  say('A bottleneck: an event kills most of a population at random.', [d, s.label(75, 256, 'before', { cls: 'sm' }), d.to({ q: 1 }, 2.2), after(1, s.label(250, 256, 'survivors', { cls: 'sm' })), text('**Bottleneck**: an event kills most of a population **at random**.')]);
  say('The survivors have only some of the alleles. | Genetic diversity stays low for a long time, even when the number of individuals recovers.', text('The survivors have only **some** of the alleles.'), [d.to({ n: 1 }, 1.8), s.label(425, 256, 'later', { cls: 'sm' }), text('Genetic diversity stays low, even when the number recovers.')]);
  say('Northern elephant seals are an example. They were hunted to about twenty to thirty animals.', text('Example: northern elephant seals, hunted to about 20 to 30 animals.')); }

scene('Common mistake');
say('Do not write that the fittest survived the bottleneck.', wrong('\\text{The fittest survived.}'));
say('In a bottleneck, survival is random. | If an allele helps its owner to survive, it is selection, not drift.', text('In a bottleneck survival is **random**.'), text('If an allele helps its owner to survive, it is **selection**, not drift.'));

exam('Pre-Bac style', 'On a small island an allele with no effect on survival disappears in 40 years. On the mainland its frequency stays the same. Explain. (3)', 'Exam question. On a small island, an allele with no effect on survival disappears in forty years. On the mainland, its frequency stays the same. Explain.');
say('One: the allele does not affect survival, so selection is unlikely.', li('The allele does not affect survival: selection is unlikely.', 1));
say('Two: the island population is small, so chance has a strong effect. This is genetic drift.', li('The island population is small, so chance has a strong effect: **genetic drift**.', 2));
say('Three: the mainland population is large, so drift is weak.', li('The mainland population is large, so drift is weak.', 3));

remember(['Remember. Drift is a random change in allele frequencies, and it is strongest in small populations.', '**Drift**: random, strongest in **small** populations.'], ['Founder effect: a few individuals start a new population.', '**Founder effect**: a few start a new population.'], ['Bottleneck: most of a population dies at random, and diversity stays low.', '**Bottleneck**: most die at random, diversity stays low.']);
