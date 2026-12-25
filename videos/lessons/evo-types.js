// accent #ff9cbd
// use bio.js
// use bio2.js
const N = (x, m, w) => Math.exp(-((x - m) ** 2) / (2 * w * w)), AFT = { st: x => 1.45 * N(x, 5, .85), di: x => N(x, 6.7, 1.35), du: x => .85 * N(x, 2.6, .85) + .85 * N(x, 7.4, .85) }, BEF = x => N(x, 5, 1.5);
const curve = (s, k, H = 260) => { const X = x => 30 + x * 44, Y = y => H - 40 - y * (H - 75) / 1.5; return s.draw((i, p, o, b) => { const f = x => lerp(BEF(x), AFT[k](x), i.q); let a = '', c = ''; for (let n = 0; n <= 100; n++) { const x = n / 10; a += `${n ? 'L' : 'M'}${X(x)} ${Y(BEF(x))}`; c += `${n ? 'L' : 'M'}${X(x)} ${Y(f(x))}`; } let g = `<path d="${c}L${X(10)} ${Y(0)}L${X(0)} ${Y(0)}Z" fill="#ff9cbd" opacity=".22"/>` + sv.path(a, '#cfc9e6', 3, 'stroke-dasharray="9 8"') + sv.path(c, '#ff9cbd', 5) + sv.path(`M${X(0)} ${Y(0)}H${X(10)}`, '#cfc9e6', 2.5); if (i.w > 0) g += `<g opacity="${i.w}">` + { st: [2, 8], di: [2.4], du: [5] }[k].map(x => sv.path(`M${X(x)} ${Y(k === 'du' ? 1.42 : 1.05)}V${Y(k === 'du' ? 1.1 : .55)}m-10 -13l10 13l10 -13`, '#ff7f76', 5)).join('') + '</g>'; return g; }, { q: 0, w: 0 }); };
title('Evolution', 'Three types of selection');
{ const s = stage(260, { bare: true }), d = curve(s, 'du'); say('Three types of selection. | You will learn to recognise each type from a graph or from data, and why the sickle cell allele stays common in some regions.', d, d.to({ q: 1 }, 2.6)); }

scene('How to read the graphs');
{ const s = stage(260), d = curve(s, 'st');
  say('The graphs show how many individuals have each value of a trait. | The dashed line is the population before selection.', [d, s.label(250, 243, 'value of the trait', { cls: 'sm', c: 'm' }), s.label(8, 16, 'number of individuals', { cls: 'sm', c: 'm', at: 'e', gap: 0 })], [d.to({ q: 1 }, 1.6), text('**Dashed line**: before selection. **Solid line**: after it.')]);
  say('The mean is the average value of the trait.', text('**Mean**: the average value of the trait.'));
  say('The range is the largest value minus the smallest value.', text('**Range**: the largest value minus the smallest value.')); }
scene('Stabilising selection');
{ const s = stage(260), d = curve(s, 'st');
  say('Average individuals survive best. | Both extremes are selected against. The arrows show who survives less.', [d, s.label(250, 243, 'value of the trait', { cls: 'sm', c: 'm' })], [d.to({ w: 1 }, .6), li('**Average** individuals survive best. Both extremes are selected against.')]);
  say('The mean stays the same. The range becomes narrower.', [d.to({ q: 1 }, 2), li('The mean **stays the same**. The range becomes **narrower**.')]);
  say('Human birth weight is an example.', li('Example: human birth weight')); }
scene('Directional selection');
{ const s = stage(260), d = curve(s, 'di');
  say('One extreme survives best. | The mean moves in one direction.', [d, s.label(250, 243, 'value of the trait', { cls: 'sm', c: 'm' }), d.to({ w: 1 }, .6), li('**One** extreme survives best.')], [d.to({ q: 1 }, 2), li('The mean **moves** in one direction.')]);
  say('Antibiotic resistance is an example.', li('Example: antibiotic resistance')); }
scene('Disruptive selection');
{ const s = stage(260), d = curve(s, 'du');
  say('Both extremes survive better than the average. | The graph gets two peaks.', [d, s.label(250, 243, 'value of the trait', { cls: 'sm', c: 'm' }), d.to({ w: 1 }, .6), li('**Both** extremes survive better than the average.')], [d.to({ q: 1 }, 2), li('The graph gets **two peaks**.')]);
  say('One example is finches in a place where only small and large seeds are available.', li('Example: finches where only small and large seeds are available')); }

scene('Heterozygote advantage');
say('Heterozygote advantage means that heterozygotes survive better than both homozygotes.', text('**Heterozygote advantage**: heterozygotes survive better than both homozygotes.'));
{ const s = stage(230), sick = (b, x, y) => `<path d="M${x - 26} ${y + 14}Q${x} ${y - 30} ${x + 28} ${y + 10}Q${x} ${y - 4} ${x - 26} ${y + 14}Z" fill="${b.fill('#ff7f76')}"/>`, d = s.draw((i, p, o, b) => b.rbc(85, 60, 30) + b.rbc(250, 60, 30) + sick(b, 415, 60));
  say('The sickle cell allele is an example, in regions with malaria.', [d]);
  say('People with two normal alleles have no protection from severe malaria.', [s.label(85, 118, 'Hbᴬ Hbᴬ'), s.label(85, 150, 'not protected', { c: 'x', cls: 'sm' }), s.label(85, 174, 'from malaria', { c: 'x', cls: 'sm' })]);
  say('People with two sickle cell alleles have sickle cell anaemia.', [s.label(415, 118, 'Hbˢ Hbˢ'), s.label(415, 150, 'sickle cell', { c: 'x', cls: 'sm' }), s.label(415, 174, 'anaemia', { c: 'x', cls: 'sm' })]);
  say('Heterozygotes are protected from malaria, and are usually not ill.', [s.label(250, 118, 'Hbᴬ Hbˢ'), s.label(250, 150, 'protected,', { c: 'h', cls: 'sm' }), s.label(250, 174, 'usually not ill', { c: 'h', cls: 'sm' })]);
  say('They survive best and pass on both alleles, so both alleles stay in the population.', text('They pass on both alleles, so **both** alleles stay in the population.')); }

scene('Common mistake');
say('Do not name the type without evidence.', wrong('\\text{It is directional.}'));
say('Quote the mean and the range before and after, with units. Then name the type.', text('Quote the **mean and range** before and after, with units. Then name the type.'));

exam('Pre-Bac style', 'Wing length of a bird. Generation 1: mean 82 mm, range 70 to 94 mm. Generation 20: mean 82 mm, range 76 to 88 mm. Which type of selection is this? (3)', 'Exam question. The wing length of a bird. In generation one, the mean is eighty-two millimetres and the range is seventy to ninety-four. In generation twenty, the mean is eighty-two and the range is seventy-six to eighty-eight. Which type of selection is this?');
say('One: compare the means. Eighty-two and eighty-two millimetres: no change.', li('Compare the means: 82 mm and 82 mm, no change.', 1));
say('Two: compare the ranges. | The first is twenty-four millimetres. | The second is twelve.', li('Compare the ranges:', 2), eq('94 - 70 = 24 \\text{ mm}', { left: 1 }), eq('88 - 76 = 12 \\text{ mm}', { left: 1 }));
say('Three: the mean is the same, and the range is half as wide. | This is stabilising selection.', li('The mean is the same and the range is half as wide.', 3), text('**Stabilising selection**'));
exam('Based on Bac 2023, section 1 (extension of question g)', 'Where malaria is common, 16&nbsp;% of babies have sickle cell anaemia. The allele frequency is 0.4. Why is it not removed? (4)', 'A second question. Where malaria is common, sixteen percent of babies have sickle cell anaemia. The allele has a frequency of zero point four. Why is it not removed?');
say('One: malaria is a strong selection pressure in this region.', li('Malaria is a strong **selection pressure**.', 1));
say('Two: people with two normal alleles die more often of malaria. People with two sickle cell alleles die more often of sickle cell anaemia.', li('Hbᴬ Hbᴬ die more often of malaria, Hbˢ Hbˢ of sickle cell anaemia.', 2));
say('Three: heterozygotes are protected from malaria and usually have no symptoms, so they survive and reproduce best.', li('**Heterozygotes** are protected and usually have no symptoms: they survive and reproduce best.', 3));
say('Four: half of their gametes have the sickle cell allele, so the allele stays frequent.', li('Half of their gametes have Hbˢ, so the allele stays frequent.', 4));

remember(['Remember. Stabilising: same mean, narrower range.', '**Stabilising**: same mean, narrower range.'], ['Directional: the mean moves. Disruptive: two peaks.', '**Directional**: the mean moves. **Disruptive**: two peaks.'], ['Heterozygote advantage keeps both alleles in the population.', '**Heterozygote advantage** keeps both alleles.']);
