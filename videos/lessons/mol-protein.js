// accent #ff9cbd
// use bio.js
// use bio2.js
title('Molecular techniques', 'Protein gels and blots');
{ const s = stage(330, { bare: true }), g = gel(s, [['', [[90, 1, 'g'], [60, .8, 'g'], [30, 1, 'g']]], ['', [[70, 1, 'h']]], ['', [[40, 1, 'h']]]], { names: 0, max: 130, min: 20, bg: '#4a3566' }); say('Protein gels and blots. | You will learn how proteins are separated, how one protein or one RNA is found, and how to analyse the result.', g, g.run(3)); }

const N = 16, fold = k => [118 + 40 * Math.cos(k * 1.9) * (.45 + .55 * ((k * 7) % 5) / 4), 105 + 40 * Math.sin(k * 1.9) * (.45 + .55 * ((k * 3) % 5) / 4)], line = k => [62 + k * 25, 105 + 8 * Math.sin(k * 1.2)];
scene('Separating proteins by size');
{ const s = stage(215), C = s.draw((i, p, o, b) => { const P = Array.from({ length: N }, (_, k) => fold(k).map((v, j) => lerp(v, line(k)[j], i.u))); return sv.path(smooth(P), '#e9e4ff', 5) + P.map(([x, y], k) => b.ball(x, y, 11.5, ['#f2b84b', '#74d9a4', '#79c0ff', '#f2b84b', '#ff8a80'][k % 5]) + (i.sds > 0 ? `<g opacity="${i.sds}">` + sv.path(`M${x} ${y - 13}V${y - 34}`, '#cfc9e6', 3) + b.ball(x, y - 38, 9, '#ff7f76') + b.txt(x, y - 39, '−', '#14101f', 16) + '</g>' : '')).join(''); }, { u: 0, sds: 0 });
  say('Proteins have different charges and shapes. | To separate them by size only, a detergent called SDS is added.', C, text('**SDS**: a detergent that unfolds proteins and gives them a negative charge in proportion to their length.'));
  say('One: SDS unfolds the proteins | and makes them all negative.', C.to({ u: 1 }, 1.6), [C.to({ sds: 1 }, .8), li('SDS unfolds the proteins and makes them all **negative**.', 1)]);
  say('Two: they move to the positive electrode.', li('They move to the **positive** electrode.', 2));
  say('Three: smaller proteins move further. | Size is given in kilodaltons.', li('**Smaller** proteins move further. Unit: kDa (kilodalton).', 3), null); }
scene('A shorter protein');
{ const s = stage(330), g = gel(s, [['ladder', [[100, 1, 'g'], [70, 1, 'g'], [50, 1, 'g'], [30, 1, 'g']]], ['normal', [[70, 1, 'h']]], ['mutant', [[38, 1, 'x']]]], { max: 130, min: 22, bg: '#4a3566' });
  say('This gel compares a normal protein with a mutant protein.', [g, g.run(2.5), after(2, g.sizes([100, 70, 50, 30]))]);
  say('A nonsense mutation creates an early stop codon, | so the protein is shorter. Its band is further from the well.', null, [g.frame(2, 38), text('Nonsense mutation: **shorter** protein, band **further** from the well.')]); }

scene('Separating by charge');
{ const s = stage(320), g = gel(s, [['HbA', [[300, 1, 'f']]], ['HbAS', [[300, .55, 'f'], [500, .55, 'b']]], ['HbS', [[500, 1, 'b']]]], { max: 800, min: 200, h: 260, bg: '#4a3566' });
  say('Without SDS, the charge of the protein is important too.', [g, g.poles(), text('Without SDS, the **charge** matters.')]);
  say('Sickle haemoglobin is less negative than normal haemoglobin, | because the mutation replaces glutamic acid, which is negative, by valine, which has no charge.', g.run(2.5), text('In HbS, glutamic acid (negative) is replaced by valine (no charge).'));
  say('So sickle haemoglobin moves less far to the positive electrode.', [g.frame(2, 500, 'b'), text('HbS is **less negative**, so it moves **less far**.')]);
  say('A carrier has both forms, so there are two bands.', [g.show(1), text('A carrier (HbAS) has both bands.')]); }

scene('Finding one protein: Western blot');
{ const s = stage(270), M = s.draw((i, p, o, b) => `<rect x="40" y="205" width="420" height="22" rx="5" fill="#e8e2d0"/>` + [110, 250, 390].map((x, k) => b.ball(x - 14, 197, 11, k === 1 ? '#5fdc92' : '#8f86b8') + b.ball(x + 8, 195, 12, k === 1 ? '#5fdc92' : '#8f86b8')).join('') + (i.q > 0 ? `<g opacity="${Math.min(1, i.q * 2)}">` + ig(b, lerp(330, 247, i.q), lerp(50, 158, i.q), { r: 180, tip: 'h' }) + b.ball(lerp(330, 247, i.q), lerp(50, 158, i.q) - 46, 13 + 3 * i.li, '#fff06a') + (i.li > 0 ? [0, 1, 2, 3, 4, 5, 6, 7].map(k => { const a = k * .785, X = 247, Y = 112; return sv.path(`M${X + 23 * Math.cos(a)} ${Y + 23 * Math.sin(a)}L${X + 38 * Math.cos(a)} ${Y + 38 * Math.sin(a)}`, '#fff06a', 3.5, `opacity="${i.li}"`); }).join('') : '') + '</g>' : ''), { q: 0, li: 0 });
  say('In a Western blot, the proteins from a gel are moved to a membrane.', [M, s.label(250, 250, 'membrane with proteins', { c: 'm', cls: 'sm' }), text('**Western blot**: proteins are moved from a gel to a membrane. A labelled antibody shows where one specific protein is.')]);
  say('A labelled antibody is added. | It binds to one specific protein only, | and the label shows where this protein is.', null, M.to({ q: 1 }, 1.4), [M.to({ li: 1 }, .6), s.label(300, 100, 'label', { c: 'g', at: 'e', cls: 'sm' })]); }
scene('RNA gel');
{ const s = stage(290), g = gel(s, [['tissue 1', [[400, .2, 'f']]], ['tissue 2', [[400, 1, 'f']]]], { max: 1000, min: 120, h: 230 });
  say('An RNA gel shows how much mRNA of a gene there is.', [g, g.run(2.2), text('**RNA gel**: shows how much mRNA of a gene there is.')]);
  say('A stronger band means more transcription. | Here the gene is transcribed more in tissue two.', text('Stronger band = more **transcription**.'), g.frame(1, 400)); }
scene('Gel shift');
{ const s = stage(300), P = s.pol(0, 0, { o: 0 }), g = gel(s, [['DNA', [[200, 1, 'b']]], ['DNA + protein', [[620, 1, 'g']]]], { max: 1000, min: 120, h: 240 });
  say('A gel shift tests whether a protein binds to DNA.', [g, g.run(2.6), text('**Gel shift**: tests whether a protein binds to DNA.')]);
  say('DNA with a protein bound to it is larger, | so it moves less far than DNA alone.', null, [g.frame(1, 620), text('DNA with a bound protein moves **less far** than DNA alone.')]); }

scene('Common mistake');
say('No band does not mean that the gene is missing.', wrong('\\text{The gene is missing in skin.}'));
say('No band means that no protein was detected. | The gene is still there, but it is not expressed.', text('No band: no **protein** was detected.'), text('The gene is still there. It is **not expressed**.'));

scene('Exam question');
{ question('Based on the syllabus specimen paper, section 2, question b', 'A Western blot for a heat-producing protein, in three tissues. Fat is the warmest. What does this show? (3)').el.style.opacity = 1; const s = stage(205), g = gel(s, [['fat', [[300, 1, 'h']]], ['muscle', [[300, .22, 'h']]], ['skin', []]], { x: 90, w: 320, h: 150, y: 40, max: 600, min: 150, bg: '#4a3566' }); g.q = 1;
  say('Exam question. This is a Western blot for a heat-producing protein, in three tissues. Fat is the warmest tissue. What does this show?', g);
  say('Describe. The band is strong in fat, weak in muscle, and absent in skin.', li('**Describe**: strong in fat, weak in muscle, absent in skin.', 1));
  say('Interpret. Fat contains the most of this protein. In skin, none is detected.', li('**Interpret**: fat contains the most protein. In skin none is detected.', 2));
  say('Conclude. The tissue with the most protein is the warmest. | This supports the idea that the protein produces heat.', li('**Conclude**: the tissue with the most protein is the warmest. This supports that it produces heat.', 3), null); }
scene('Exam question');
{ question('Based on Bac 2025, section 2, question b', 'A transcription factor is mixed with promoter DNA, from cells without and with stress. Explain the result. (3)').el.style.opacity = 1; const s = stage(215), g = gel(s, [['no stress', [[620, 1, 'g'], [200, .3, 'b']]], ['stress', [[200, 1, 'b']]]], { x: 110, w: 280, h: 160, y: 40, max: 1000, min: 120 }); g.q = 1;
  say('A second question. A transcription factor is mixed with promoter DNA. | The first lane is from cells without stress, the second from stressed cells. Explain the result.', [g, s.label(400, g.pos(620), 'DNA + TF', { c: 'g', at: 'e', cls: 'sm', gap: 2 }), s.label(400, g.pos(200), 'DNA', { c: 'b', at: 'e', cls: 'sm', gap: 2 })], null);
  say('Describe. The band of DNA with protein is present without stress, and absent with stress.', li('**Describe**: the band of DNA with protein is present without stress, absent with stress.', 1));
  say('Interpret. Under stress, the transcription factor does not bind to the promoter.', li('**Interpret**: under stress the transcription factor does not bind to the promoter.', 2));
  say('Conclude. RNA polymerase is not helped to bind, | so the gene is transcribed less.', li('**Conclude**: RNA polymerase is not helped to bind, so the gene is transcribed **less**.', 3), null); }

remember(['Remember. SDS makes proteins separate by size only.', '**SDS**: proteins separate by **size** only.'], ['A Western blot finds one protein with a labelled antibody.', '**Western blot**: one protein, found with a labelled **antibody**.'], ['Analyse in three steps: describe, interpret, conclude.', '**Describe, interpret, conclude**.']);
