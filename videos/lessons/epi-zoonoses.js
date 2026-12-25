// accent #ff9cbd
// use bio.js
// use bio2.js
title('Epidemiology', 'Where new diseases come from');
{ const s = stage(240, { bare: true }), d = s.draw((i, p, o, b) => bird(b, 90, 120, 1.05) + pig(b, 250, 125, .95) + person(b, 430, 125, 2.8, mix(WELL, SICK, i.q > .85 ? (i.q - .85) / .15 : 0)) + virus(b, lerp(120, 410, i.q), 60 + 25 * Math.sin(i.q * 6), 15), { q: 0 }); say('Where new diseases come from. | You will learn how pathogens pass from animals to humans, and why new strains of influenza appear.', d, d.to({ q: 1 }, 4)); }

scene('Diseases from animals');
{ const s = stage(230), d = s.draw((i, p, o, b) => [[70, 90], [130, 150], [60, 175]].map(([x, y], k) => bird(b, x, y, .62, '#79c0ff')).join('') + person(b, 410, 130, 2.6, mix(WELL, SICK, i.q)) + virus(b, lerp(130, 400, i.q), 90, 14), { q: 0 });
  say('A zoonosis is a disease that passes from animals to humans. | Examples are rabies, Ebola and bird flu.', [d, text('**Zoonosis**: a disease that passes from animals to humans. Examples: rabies, Ebola, bird flu.')], null);
  say('The reservoir is the animals in which the pathogen normally lives.', [s.label(100, 212, 'reservoir', { c: 'b', cls: 'sm' }), text('**Reservoir**: the animals in which the pathogen normally lives.')]);
  say('Spillover is the passing of a pathogen from an animal to a human.', [d.to({ q: 1 }, 2), s.label(265, 60, 'spillover', { c: 'x', cls: 'sm' }), text('**Spillover**: the passing of a pathogen from an animal to a human.')]);
  say('About sixty percent of human infectious diseases come from animals.', text('About **60&nbsp;%** of human infectious diseases come from animals.')); }

scene('Routes of transmission');
{ const s = stage(190), d = s.draw((i, p, o, b) => mosquito(b, lerp(80, 250, i.q), lerp(70, 95, Math.sin(i.q * 3.14)), 1.35) + person(b, 420, 110, 2.4, mix(WELL, SICK, Math.max(0, i.q * 4 - 3))) + (i.q > .75 ? sv.path('M310 128L390 128', '#ff7f76', 3, 'stroke-dasharray="5 6"') : ''), { q: 0 });
  say('Direct contact: a bite, a scratch, or body fluids.', [d, li('**Direct contact**: a bite, a scratch, body fluids')]);
  say('Indirect contact: contaminated soil, water or surfaces.', li('**Indirect contact**: soil, water, surfaces'));
  say('Food: undercooked meat, or raw milk.', li('**Food**: undercooked meat, raw milk'));
  say('Vectors: mosquitoes, ticks and fleas. | A vector is an animal that carries a pathogen from one host to another.', li('**Vectors**: mosquitoes, ticks, fleas'), [d.to({ q: 1 }, 3), text('**Vector**: an animal that carries a pathogen from one host to another.')]);
  say('For example, the Anopheles mosquito carries malaria.', text('Example: the *Anopheles* mosquito carries malaria.'.replace(/\*/g, ''))); }

scene('Why the risk increases');
{ const t = table([['Change', 'Effect'], ['Forests are cut down', 'people meet wild animals more often'], ['Many farm animals live close together', 'viruses spread and mix'], ['Large cities and air travel', 'a new disease spreads quickly'], ['Warmer climate', 'mosquitoes and ticks live in more regions']], { board: 1, size: 21 });
  say('Four changes increase the risk. | Forests are cut down, so people meet wild animals more often.', [t.in, t.row(0)], t.row(1));
  say('Many farm animals live close together, so viruses spread and mix.', t.row(2));
  say('In large cities, and with air travel, a new disease spreads quickly.', t.row(3));
  say('In a warmer climate, mosquitoes and ticks live in more regions.', t.row(4)); }

scene('Influenza: antigenic drift');
{ const s = stage(210), d = s.draw((i, p, o, b) => [0, 1, 2].map(k => `<g opacity="${Math.max(0, Math.min(1, i.k - k + 1))}">` + virus(b, 85 + k * 165, 95, 44, '#8f6bb8', ['#ff7f76', '#ff9a5e', '#ffb454'][k], .31) + (k ? sv.path(`M${85 + k * 165 - 100} 95h28m-9 -7l10 7l-10 7`, '#cfc9e6', 3) : '') + '</g>').join(''), { k: 1 });
  say('Antigenic drift: small mutations change the surface antigens a little every year.', [d, s.label(85, 188, 'year 1', { cls: 'sm' }), d.to({ k: 3 }, 3), after(1, s.label(250, 188, 'year 2', { cls: 'sm' })), after(2, s.label(415, 188, 'year 3', { cls: 'sm' })), text('**Antigenic drift**: small mutations change the surface antigens a little every year.')]);
  say('The vaccine must therefore be updated.', text('The vaccine must therefore be **updated**.')); }
scene('Influenza: antigenic shift');
{ const s = stage(330), seg = (b, x, y, C, z = 1) => C.map((c, k) => `<rect x="${x - 15 * z + (k % 4) * 8 * z}" y="${y - 12 * z + (k >> 2) * 13 * z}" width="${5 * z}" height="${11 * z}" rx="2" fill="${col(c)}"/>`).join(''), A = '#79c0ff', B = '#ffb454', V = (b, x, y, c, sp, k, C) => virus(b, x, y, 32, '#4a3f7a', sp, .31, k).replace(/<path d="M[^"]*q[^>]*>/, '') + seg(b, x, y, C, 1.1);
  const d = s.draw((i, p, o, b) => { let g = b.blob(250, 165, 128, 112, '#e59aa9', { op: .5, seed: 4, k: .03 }); const u = i.inn; if (u < 1) g += `<g opacity="${1 - u}">` + V(b, lerp(50, 150, u), 90, A, A, 0, Array(8).fill(A)) + V(b, lerp(50, 150, u), 240, B, B, 2, Array(8).fill(B)) + '</g>'; if (u > 0) g += `<g opacity="${u * (1 - i.outt)}">` + Array.from({ length: 16 }, (_, k) => { const c = k < 8 ? A : B, x0 = 180 + (k % 4) * 16, y0 = k < 8 ? 105 + (k % 8 >> 2) * 24 : 200 + (k % 8 >> 2) * 24, x1 = 195 + ((k * 7) % 8) * 16, y1 = 120 + ((k * 5) % 4) * 28; return `<rect x="${lerp(x0, x1, i.mixx) - 4}" y="${lerp(y0, y1, i.mixx) - 9}" width="8" height="18" rx="3" fill="${c}"/>`; }).join('') + '</g>'; if (i.outt > 0) g += `<g opacity="${i.outt}">` + V(b, lerp(260, 430, i.outt), 165, A, A, 2, [A, B, B, A, B, A, B, B]) + '</g>'; return g; }, { inn: 0, mixx: 0, outt: 0 });
  say('Antigenic shift: two different strains infect one cell, | for example in a pig that has a bird flu and a human flu at the same time.', [d, s.label(50, 150, 'strain 1', { c: 'b', cls: 'sm' }), s.label(50, 300, 'strain 2', { c: 'g', cls: 'sm' })], d.to({ inn: 1 }, 2));
  say('They exchange RNA segments. | A new strain leaves the cell, with very different antigens.', d.to({ mixx: 1 }, 1.6), [d.to({ outt: 1 }, 1.8), s.label(430, 228, 'new strain', { cls: 'sm' }), text('**Antigenic shift**: two strains infect one cell and exchange RNA segments. The new strain has very different antigens.')]);
  say('Almost nobody is immune to it, | so a pandemic is possible.', text('Almost nobody is immune: a **pandemic** is possible.'), null); }

scene('Common mistake');
say('A vector is not a reservoir.', wrong('\\text{vector} = \\text{reservoir}'));
say('The reservoir is where the pathogen normally lives.', text('**Reservoir**: where the pathogen normally lives.'));
say('A vector carries it from one host to another, like a mosquito with malaria.', text('**Vector**: carries it from one host to another.'));

exam('Pre-Bac style', 'Suggest why a city market that sells live wild animals raises the risk of a new disease. (3)', 'Exam question. Suggest why a city market that sells live wild animals raises the risk of a new disease.');
say('One: many species are kept close together, | so viruses pass between them and can exchange genes.', li('Many species are kept **close together**, so viruses pass between them and can exchange genes.', 1), null);
say('Two: people touch the animals and their fluids, so spillover is more likely.', li('People touch the animals and their fluids, so **spillover** is more likely.', 2));
say('Three: many people live and travel there, so an infection spreads quickly.', li('Many people live and travel there, so an infection **spreads quickly**.', 3));
exam('Pre-Bac style', 'Explain why antigenic shift is more dangerous than antigenic drift. (3)', 'A second question. Explain why antigenic shift is more dangerous than antigenic drift.');
say('One: drift changes the antigens only a little, so some memory cells still recognise the virus.', li('Drift changes the antigens only a little: some memory cells still recognise the virus.', 1));
say('Two: shift gives very different antigens, so no memory cells are complementary to them.', li('Shift gives very different antigens: no memory cells are **complementary**.', 2));
say('Three: almost everyone is susceptible, so the virus can cause a pandemic.', li('Almost everyone is susceptible, so a **pandemic** is possible.', 3));

remember(['Remember. A zoonosis passes from animals to humans. This step is called spillover.', '**Zoonosis**: from animals to humans, by **spillover**.'], ['The reservoir is where the pathogen lives. The vector carries it.', '**Reservoir**: lives there. **Vector**: carries it.'], ['Drift: small mutations. Shift: exchange of RNA segments.', '**Drift**: small mutations. **Shift**: exchange of RNA segments.']);
