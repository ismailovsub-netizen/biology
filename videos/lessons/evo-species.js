// accent #ff9cbd
// use bio.js
// use bio2.js
const chroms = (b, x, y, n, c, cols = 8, z = 1) => Array.from({ length: n }, (_, k) => `<rect x="${x + (k % cols) * 13 * z}" y="${y + (k / cols | 0) * 25 * z}" width="${8 * z}" height="${19 * z}" rx="${4 * z}" fill="${typeof c === 'function' ? c(k) : c}"/>`).join('');
const H1 = '#ffb454', D1 = '#79c0ff';
title('Evolution', 'What is a species?');
{ const s = stage(170, { bare: true }), d = s.draw((i, p, o, b) => ['#5fdc92', '#ffb454', '#79c0ff', '#ff7fd1'].map((c, k) => k < 2 ? beetle(b, 70 + k * 120, 88, 1.7, c) : moth(b, 70 + k * 120, 88, 1.35, c)).join('')); say('What is a species? | You will learn the usual definition, four ways to define a species, and how to write a scientific name.', d, null); }

scene('The usual definition');
{ const s = stage(190), d = s.draw((i, p, o, b) => s_box(b, 90, 50, 'horse', H1) + s_box(b, 410, 50, 'donkey', D1) + (i.q ? `<g opacity="${i.q}">` + sv.path('M150 62L212 122M350 62L288 122', '#cfc9e6', 3) + s_box(b, 250, 145, 'mule: sterile', '#b9a7ff', 170) + '</g>' : ''), { q: 0 });
say('A species is a group of similar organisms that can breed together and have fertile offspring.', [d, text('**Species**: a group of similar organisms that can breed together and have **fertile** offspring.')]);
say('Fertile means able to have offspring. | Sterile means not able to have offspring.', text('**Fertile**: able to have offspring.'), text('**Sterile**: not able to have offspring.'));
  function s_box(b, x, y, t, c, w = 120) { return `<rect x="${x - w / 2}" y="${y - 25}" width="${w}" height="50" rx="14" fill="${b.fill(c, 'v')}"/>` + txt(x, y + 8, t, 22, '#14101f'); }
  say('A horse and a donkey can have a mule, | but the mule is sterile.', null, d.to({ q: 1 }, .9));
  say('So horses and donkeys are two species.', text('So horses and donkeys are **two species**.')); }

scene('Four ways to define a species');
{ const t = table([['Based on', 'Advantage', 'Limit'], ['Breeding', 'shows gene flow', 'not for bacteria or fossils'], ['Appear­ance', 'quick, works for fossils', 'unrelated species can look alike'], ['DNA', 'works for all living things', 'no agreed limit value'], ['Niche', 'includes the environ­ment', 'niches can overlap']], { board: 1, size: 20 });
  say('Breeding shows gene flow. | But it cannot be used for bacteria, which divide without mating, or for fossils.', [t.in, t.row(0), t.row(1)], null);
  say('Appearance is quick, and works for fossils. But unrelated species can look alike.', t.row(2));
  say('DNA works for all living things. But there is no agreed limit value.', t.row(3));
  say('The niche includes the environment. But niches can overlap.', t.row(4));
  say('A niche is the way in which a species lives, for example its food, its place, and its time of activity.', text('**Niche**: the way in which a species lives, for example its food, place and time of activity.')); }

scene('Scientific names');
{ const s = stage(170), d = s.draw((i, p, o, b) => `<text x="250" y="84" text-anchor="middle" font-family="Inter" font-size="50" font-weight="600" font-style="italic"><tspan fill="#ffb454">Homo</tspan><tspan fill="#79c0ff" dx="14">sapiens</tspan></text>`);
  say('A scientific name has two words. | Homo is the genus, with a capital letter.', d, [s.label(135, 122, 'genus', { c: 'g' }), li('**Genus**: capital letter')]);
  say('Sapiens is the species, with a small letter.', [s.label(330, 122, 'species', { c: 'b' }), li('**Species**: small letter')]);
  say('Both words are in italics, or underlined when you write by hand.', li('Both in **italics**, or underlined by hand')); }

scene('Common mistake');
say('Do not write that horses and donkeys cannot breed.', wrong('\\text{They cannot breed.}'));
say('They can. The important word is fertile. | Write: they cannot have fertile offspring.', null, text('The important word is **fertile**: “They cannot have **fertile** offspring.”'));

exam('Pre-Bac style', 'A horse has 64 chromosomes and a donkey 62. Why is the mule sterile? (3)', 'Exam question. A horse has sixty-four chromosomes, and a donkey sixty-two. Why is the mule sterile?');
{ const s = stage(170), d = s.draw((i, p, o, b) => chroms(b, 20, 20, 32, H1, 8) + chroms(b, 376, 20, 31, D1, 8) + (i.q ? `<g opacity="${i.q}">` + sv.path('M134 68h22m-8 -7l8 7l-8 7M364 68h-22m8 -7l-8 7l8 7', '#fff', 3) + chroms(b, 170, 8, 63, k => k < 32 ? H1 : D1, 12) + '</g>' : ''), { q: 0 });
  say('One: the mule gets half of the chromosomes of each parent. | Thirty-two plus thirty-one is sixty-three.', [d, s.label(68, 140, '32', { c: 'g' }), s.label(425, 140, '31', { c: 'b' }), li('The mule gets half of each parent’s chromosomes:', 1)], [d.to({ q: 1 }, 1), eq('\\frac{64}{2} + \\frac{62}{2} = 63', { left: 1 })]);
  say('Two: with sixty-three chromosomes from two species, they cannot all form pairs in meiosis.', li('With 63 chromosomes from two species, they cannot all form **pairs** in meiosis.', 2));
  say('Three: so no working gametes are formed.', li('So **no working gametes** are formed.', 3)); }
exam('Pre-Bac style', 'Two kinds of bird mate in a zoo and have healthy but sterile chicks. Are they one species? Explain. (2)', 'A second question. Two kinds of bird mate in a zoo, and have healthy but sterile chicks. Are they one species?');
say('No. The offspring are not fertile. | So gene flow between the two groups stops there.', li('No: the offspring are **not fertile**.', 1), li('Gene flow between the two groups stops there.', 2));

remember(['Remember. Members of one species can have fertile offspring together.', 'One species: **fertile offspring** together.'], ['For bacteria and fossils, use DNA or appearance instead.', 'Bacteria, fossils: use **DNA** or **appearance**.'], ['Genus with a capital letter, species with a small letter, both in italics.', 'Genus: capital. Species: small. Both in italics.']);
