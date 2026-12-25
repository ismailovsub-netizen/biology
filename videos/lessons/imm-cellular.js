// accent #ff9cbd
// use bio.js
// use bio2.js
// an infected cell and a cytotoxic T-cell. near: T-cell arrives, on: activated, pf: perforin, die: the cell dies
const kill = (s, o = {}) => s.draw((i, p, q, b) => { const L = 1 - .28 * i.die, X = 330, Y = 185, R = 100 * L; let g = `<g opacity="${1 - .35 * i.die}">` + cellR(b, X, Y, R, mix(CELL.body, '#6d668a', i.die), { nx: .3, ny: .25, nr: .36 * L, k: .04 + .1 * i.die, seed: 4 }) + (i.v > 0 ? [[-40, -45], [10, -60], [-48, 38], [-5, 62], [52, -42]].map(([x, y]) => `<g opacity="${i.v * (1 - .7 * i.die)}">` + virus(b, X + x * L, Y + y * L, 12) + '</g>').join('') : '') + '</g>';
  g += mhc(b, X - R + 3, Y, -90, { s: 1.1, ag: i.v > 0 ? '#ff7f76' : '#e8e2ff', op: 1 - i.die }) + mhc(b, X - R * .6, Y - R * .78, -38, { s: 1.1, ag: i.v > 0 ? '#ff7f76' : '#e8e2ff', op: 1 - i.die });
  const x = lerp(-150, 116, i.near) - 45 * i.away; g += tcr(b, x + 55, Y, 90, '#ffd9e6', 1.05) + cellR(b, x, Y, 58, CELL.Tc, { nr: .55 }) + (i.on > 0 ? `<circle cx="${x}" cy="${Y}" r="68" fill="none" stroke="#fff06a" stroke-width="4" opacity="${i.on}"/>` : '');
  if (i.pf > 0) g += [0, 1, 2, 3, 4, 5].map(k => { const u = Math.max(0, Math.min(1, i.pf * 1.7 - k * .14)), a = (150 + k * 12) / 57.3; return `<rect x="${lerp(x + 45, X + R * Math.cos(a), u) - 8}" y="${lerp(Y, Y + R * Math.sin(a), u) - 5}" width="16" height="10" rx="3" fill="#fff06a" stroke="#14101f" opacity="${u > 0 ? 1 : 0}"/>`; }).join(''); return g; }, { v: 0, near: 0, on: 0, pf: 0, die: 0, away: 0, ...o });
title('Immune system', 'The cellular response');
{ const s = stage(330, { bare: true }), d = kill(s, { v: 1 }); say('The cellular response. | You will learn how cytotoxic T-cells destroy infected cells, and how to analyse data about it.', d, [d.to({ near: 1 }, 1.4), after(1.6, d.to({ pf: 1 }, 1.4)), after(3.2, d.to({ die: 1, away: 1 }, 1.4))]); }

scene('What it is');
{ const s = stage(330), d = kill(s, { v: 1 });
  say('The cellular response is the part of adaptive immunity in which cytotoxic T-cells destroy abnormal body cells.', text('**Cellular response**: the part of adaptive immunity in which **cytotoxic T-cells** destroy abnormal body cells.'));
  say('It is needed because viruses multiply inside cells. | Antibodies cannot reach them there.', d, text('Needed because viruses multiply **inside** cells, where antibodies cannot reach them.'));
  say('Perforin is a protein that makes holes in the membrane of the target cell.', text('**Perforin**: makes holes in the membrane of the target cell.'));
  say('Apoptosis is the programmed death of a cell.', text('**Apoptosis**: programmed death of a cell.')); }

scene('The steps');
{ const s = stage(330), d = kill(s, { v: 1 });
  say('One: an infected cell presents viral antigen on MHC one.', [d, li('An infected cell presents viral antigen on **MHC I**.', 1)]);
  say('Two: a cytotoxic T-cell with the complementary receptor binds.', [d.to({ near: 1 }, 1.6), li('A **cytotoxic T-cell** with the complementary receptor binds.', 2)]);
  say('Three: interleukins from helper T-cells complete its activation.', [d.to({ on: 1 }, .8), li('**Interleukins** from helper T-cells complete its activation.', 3)]);
  say('Four: it divides by mitosis | into many cytotoxic T-cells and some memory T-cells.', li('It divides by **mitosis** into many cytotoxic T-cells and some memory T-cells.', 4), null);
  say('Five: they release perforin and enzymes. | The infected cell dies, so the virus cannot multiply in it.', [d.to({ pf: 1 }, 1.8), li('They release **perforin** and enzymes. The infected cell dies, so the virus cannot multiply in it.', 5)], [d.to({ die: 1, away: 1, on: 0 }, 1.8)]); }

scene('The targets');
{ const s = stage(200), d = s.draw((i, p, o, b) => cellR(b, 85, 100, 52, CELL.body, { nr: .4 }) + virus(b, 60, 78, 10) + virus(b, 112, 124, 10) + mhc(b, 85, 48, 0, { s: .9 }) + (i.k > 1 ? cellR(b, 250, 100, 54, '#b56a9a', { nr: .55, k: .13, seed: 6 }) + mhc(b, 250, 48, 0, { s: .9, ag: '#ffb454', k: 1 }) : '') + (i.k > 2 ? cellR(b, 415, 100, 52, '#8a9a4f', { nr: .4, seed: 5 }) + mhc(b, 415, 48, 0, { s: .9, ag: '#e8e2ff', c: '#5fdc92' }) : ''), { k: 1 });
  const show = k => act(.05, () => { d.k = k; }, { box: s });
  say('Cytotoxic T-cells have three kinds of targets. | Virus-infected cells: they present viral antigen.', null, [d, s.label(85, 180, 'infected', { cls: 'sm' }), li('**Virus-infected cells**: they present viral antigen.')]);
  say('Cancer cells: they present abnormal antigens.', [show(2), s.label(250, 180, 'cancer', { cls: 'sm' }), li('**Cancer cells**: they present abnormal antigens.')]);
  say('And transplanted cells: they have foreign MHC.', [show(3), s.label(415, 180, 'transplant', { cls: 'sm' }), li('**Transplanted cells**: they have foreign MHC.')]); }

scene('Humoral or cellular?');
{ const t = table([['', 'Humoral', 'Cellular'], ['Acts with', 'antibodies', 'cytotoxic T-cells'], ['Acts on', 'pathogens outside cells', 'infected or abnormal cells'], ['Needs helper T-cells', 'yes', 'yes']], { board: 1, size: 21 });
  say('The humoral response acts with antibodies, the cellular response with cytotoxic T-cells.', [t.in, t.row(0), t.row(1)]);
  say('The humoral response acts on pathogens outside cells, the cellular response on infected or abnormal cells.', t.row(2));
  say('Both need helper T-cells.', t.row(3)); }

scene('Common mistake');
say('Do not mix the two answers.', text('If the question says **humoral**, write about B-cells, plasma cells and antibodies.'));
say('Perforin and cytotoxic T-cells earn no marks in a question about the humoral response.', text('Perforin and cytotoxic T-cells earn **no marks** there.'));

exam('Based on Bac 2024, section 1, question e', 'Explain how B-cells and cytotoxic T-cells are activated in an infection. (4)', 'Exam question. Explain how B-cells and cytotoxic T-cells are activated in an infection.');
say('First the B-cells. | One: the B-cell receptor binds the complementary antigen.', text('**B-cells**'), li('The B-cell receptor binds the **complementary antigen**.', 1));
say('Two: interleukins from an activated helper T-cell complete the activation.', li('**Interleukins** from an activated helper T-cell complete the activation.', 2));
say('Then the cytotoxic T-cells. | Three: the T-cell receptor binds antigen that a cell presents on MHC one.', text('**Cytotoxic T-cells**'), li('The T-cell receptor binds antigen presented on **MHC I**.', 3));
say('Four: again, interleukins from an activated helper T-cell complete the activation.', li('**Interleukins** from an activated helper T-cell complete the activation.', 4));

scene('Exam question');
{ question('Based on Bac 2023, section 2, question b', 'Mice get a drug or salt water. The graphs show the tumour after 30 days and the division of T-cells. Analyse. (5)').el.style.opacity = 1; const s = stage(235), bar = (x, h, c, l) => s.draw((i, p, o, b) => { b.lab(i, 0, x, 180 - h, l, 'n', c, p * o, 5); return `<rect x="${x - 34}" y="${180 - h * p}" width="68" height="${h * p}" rx="7" fill="${b.fill(c, 'v')}"/>`; }, {}, 1);
  say('Exam question. Mice get a drug, or salt water. The graphs show the volume of the tumour after thirty days, and the division of T-cells. Analyse.', [s.draw(() => sv.path('M14 180H238M262 180H486', 'm', 2.5)), s.label(126, 14, 'tumour (mm³)', { cls: 'sm', gap: 0 }), s.label(374, 14, 'T-cell division (units)', { cls: 'sm', gap: 0 }), bar(75, 62, 'h', '4500'), bar(177, 124, 'x', '9000'), bar(323, 124, 'h', '20&nbsp;000'), bar(425, 49.6, 'x', '8000'), ...[[75, 'salt water', 'h'], [177, 'drug', 'x'], [323, 'salt water', 'h'], [425, 'drug', 'x']].map(([x, t, c]) => s.label(x, 203, t, { c, cls: 'sm' }))]);
  say('Describe the tumour. | With the drug it is twice as large.', li('**Describe the tumour**: it is larger with the drug.', 1), eq('\\frac{9000}{4500} = 2', { left: 1 }));
  say('Describe the T-cells. | Their division is sixty percent lower with the drug.', li('**Describe the T-cells**: division is lower with the drug.', 2), eq('\\frac{20\\,000 - 8000}{20\\,000} \\times 100 = 60\\,\\%', { left: 1 }));
  say('Explain. Fewer T-cells means fewer cytotoxic T-cells to destroy cancer cells.', li('**Explain**: fewer T-cells means fewer cytotoxic T-cells to destroy cancer cells.', 3));
  say('Conclude. The drug weakens the adaptive response, so the tumour grows to twice the volume.', li('**Conclude**: the drug weakens the adaptive response, so the tumour grows to twice the volume.', 4));
  say('Use numbers in each comparison. Then write one conclusion that links the results.'); }

remember(['Remember. Infected cells present viral antigen on MHC one.', 'Infected cells present antigen on **MHC I**.'], ['Cytotoxic T-cells destroy them with perforin and enzymes.', '**Cytotoxic T-cells** kill them with perforin and enzymes.'], ['Both responses need interleukins from helper T-cells.', 'Both responses need **interleukins** from helper T-cells.']);
