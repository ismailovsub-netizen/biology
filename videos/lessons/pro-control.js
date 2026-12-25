// accent #ff9cbd
// use bio.js
const gene = (s, y, o = {}) => { const b = s.draw((i, p, q, b) => `<rect x="-20" y="${y - 12}" width="540" height="24" fill="${b.fill('#5b4fa8', 'v')}"/>`), pr = s.box(o.px ?? 120, y - 19, o.pw ?? 110, 38, { c: 'h', solid: 1, r: 8, label: 'promoter', lc: '#14101f', cls: 'sm' }), g = s.box(o.gx ?? 230, y - 19, o.gw ?? 240, 38, { c: '#b9a7ff', solid: 1, r: 8, label: o.name ?? 'gene', lc: '#14101f', cls: 'sm' }); return { all: [b, pr, g], pr, g }; };
const mrna = (s, x, y, w = 200) => s.draw((i, p, o, b) => p < .02 ? '' : sv.path(smooth(Array.from({ length: 26 }, (_, k) => [x + k * w / 25 * i.k, y + 7 * Math.sin(k * .95)])), '#ff9cbd', 6), { k: 0 }, .1);
const pol = (s, x, y) => s.pol(x, y, { rx: 58, ry: 40, op: .75, seed: 4, label: 'RNA pol.', lc: 'k', ly: 0 });
title('Protein synthesis', 'Switching genes on and off');
{ const s = stage(260, { bare: true }), g = gene(s, 170), P = pol(s, 175, 118), m = mrna(s, 250, 225);
  say('Switching genes on and off. | You will learn how a cell controls which proteins it makes.', [g.all, P], [P.to({ x: 420 }, 3), m, m.to({ k: 1 }, 3)]); }

scene('What gene expression is');
{ const s = stage(250), cells = s.draw((i, p, o, b) => b.blob(120, 105, 72, 60, '#3f8fae', { op: .75 }) + b.nucleus(120, 105, 28) + [0, 1, 2, 3, 4, 5].map(k => { const a = k * 1.05 + .3; return sv.path(`M${380 + 34 * Math.cos(a)} ${100 + 34 * Math.sin(a)}Q${380 + 66 * Math.cos(a + .3)} ${100 + 62 * Math.sin(a + .3)} ${380 + 92 * Math.cos(a)} ${100 + 84 * Math.sin(a)}`, '#f2b84b', 7); }).join('') + b.blob(380, 100, 42, 38, '#f2b84b', { op: .9 }) + b.nucleus(380, 100, 22));
  say('Gene expression is using a gene to make its product: | the gene is transcribed and the mRNA is translated.', [cells, s.label(120, 200, 'liver cell', { c: 'b' }), s.label(380, 215, 'nerve cell', { c: 'g' })], text('**Gene expression**: using a gene to make its product.'));
  say('All body cells contain the same genes. | They differ because they express different genes.', text('Body cells contain the **same genes**, but **express** different ones.'), null);
  say('Most control is at transcription. | The question is always: can RNA polymerase bind to the promoter?', text('The key question: **can RNA polymerase bind to the promoter?**'), null); }

scene('Transcription factors');
{ const s = stage(330), g = gene(s, 190, { px: 170, pw: 100, gx: 270, gw: 210 }), T1 = s.pol(130, 60, { rx: 40, ry: 32, c: '#74d9a4', op: .95, seed: 3, label: 'TF', lc: '#14101f' }), P = pol(s, 400, 60), m = mrna(s, 280, 262, 190);
  say('A transcription factor is a protein that binds DNA near a gene.', [g.all, T1, T1.to({ y: 148, x: 128 }, 1.4), text('**Transcription factor (TF)**: a protein that binds DNA near a gene and helps RNA polymerase to bind, or prevents it.')]);
  say('Many help RNA polymerase to bind to the promoter, | so the gene is transcribed.', [P, P.to({ x: 220, y: 145 }, 1.2)], [P.to({ x: 420 }, 2.2), m, m.to({ k: 1 }, 2.2), s.label(375, 300, 'mRNA', { c: 'f' })]);
  say('Others prevent it from binding. | One example that helps: PDX-1 switches on the insulin gene.', null, text('Example: PDX-1 switches on the insulin gene.')); }

scene('DNA methylation');
{ const s = stage(330), g = gene(s, 200, { px: 130, pw: 120, gx: 250, gw: 230 }), P = pol(s, 190, 60), M = s.draw((i, p, o, b) => [0, 1, 2, 3].map(k => sv.path(`M${147 + k * 29} ${180}V${164}`, '#fff', 3) + b.ball(147 + k * 29, lerp(110, 153, i.q), 13, '#ff7f76') + b.txt(147 + k * 29, lerp(110, 153, i.q), 'M', '#14101f', 14)).join(''), { q: 0 }), X = s.label(320, 88, '✕', { c: 'x', cls: 'big' });
  say('Methyl groups, CH3, can be added to cytosines in the promoter.', [g.all, M, M.to({ q: 1 }, 1.2), text('**DNA methylation**: methyl groups (CH₃) are added to cytosines.')]);
  say('RNA polymerase cannot bind to a methylated promoter. | The gene is not transcribed. It is silenced.', [P, P.to({ y: 98 }, .8), after(.9, [P.to({ x: 265, y: 58 }, .8), X])], text('A methylated promoter is not transcribed: the gene is **silenced**.'));
  say('This is an epigenetic change: | a change in gene expression without a change in the base sequence. | It can be reversed, and part of it can be passed on.', null, text('**Epigenetic change**: gene expression changes, the base sequence does **not**.'), null); }

const operon = (s, name) => { const y = 215, bar = s.draw((i, p, o, b) => `<rect x="-20" y="${y - 12}" width="540" height="24" fill="${b.fill('#5b4fa8', 'v')}"/>`), pr = s.box(20, y - 19, 104, 38, { c: 'h', solid: 1, r: 8, label: 'promoter', lc: '#14101f', cls: 'sm' }), op = s.box(124, y - 19, 96, 38, { c: 'g', solid: 1, r: 8, label: 'operator', lc: '#14101f', cls: 'sm' }), gs = [0, 1, 2].map(k => s.box(222 + k * 88, y - 19, 86, 38, { c: '#b9a7ff', solid: 1, r: 8, label: 'gene ' + (k + 1), lc: '#14101f', cls: 'sm' })); return { y, all: [bar, pr, op, gs], pr, op, gs }; };
const rep = (s, x, y, fit) => s.draw((i, p, o, b) => { const f = i.fit; return `<path d="${smooth([[i.x - 44, i.y - 26], [i.x, i.y - 36], [i.x + 44, i.y - 26], [i.x + 46, i.y + 18], [i.x + 24, i.y + 22 - 14 * (1 - f)], [i.x, i.y + 24 - 34 * (1 - f)], [i.x - 24, i.y + 22 - 14 * (1 - f)], [i.x - 46, i.y + 18]], true)}" fill="${b.fill('#ff7f76')}" stroke="#ffd0cb" stroke-width="2"/>` + b.txt(i.x, i.y - 12, 'repressor', '#14101f', 16) + (i.l > 0 ? `<g opacity="${i.l}"><path d="M${i.x + 40} ${i.y - 22}l13 -8l13 8v15l-13 8l-13 -8Z" fill="${b.fill(i.lc)}" stroke="#fff" stroke-width="1.5"/></g>` : ''); }, { x, y, fit, l: 0, lc: '#ffffff' });
const sugar = (s, c, n = 5) => s.draw((i, p, o, b) => Array.from({ length: n }, (_, k) => `<path d="M${330 + (k * 47) % 150} ${34 + (k * 31) % 70}l13 -8l13 8v15l-13 8l-13 -8Z" fill="${b.fill(c)}" stroke="#fff" stroke-width="1.5"/>`).join(''));
scene('The lac operon');
{ const s = stage(340), O = operon(s), R = rep(s, 172, 172, 1), P = pol(s, 60, 90), L = sugar(s, '#79c0ff'), m = mrna(s, 226, 285, 250);
  say('Bacteria control several genes together. | An operon is a group of genes with one shared promoter.', O.all, text('**Operon**: a group of genes with one shared promoter.'));
  say('Between the promoter and the genes is the operator. | A repressor protein can bind there.', O.op.pulse(), [R, text('**Operator**: DNA where a **repressor** protein can bind.')]);
  say('Without lactose, the repressor is on the operator, | so RNA polymerase cannot transcribe the genes. They are off.', null, [P, P.to({ y: 160, x: 66 }, 1), li('No lactose: the repressor binds. Genes **off**.')]);
  say('When there is lactose, | it binds to the repressor and changes its shape. | The repressor leaves the operator.', [L, s.label(405, 16, 'lactose', { c: 'b' })], [R.to({ l: 1, fit: 0, lc: '#79c0ff' }, 1)], R.to({ x: 215, y: 62 }, 1.2));
  say('RNA polymerase transcribes the genes. | The cell makes the enzymes that digest lactose.', [P.to({ x: 440 }, 2.6, lin), m, m.to({ k: 1 }, 2.6, lin), li('Lactose: the repressor leaves. Genes **on**.')], null);
  say('Lactose switches the genes on, so this is an inducible operon.', text('The substance switches the genes on: **inducible**.')); }
scene('The trp operon');
{ const s = stage(340), O = operon(s), R = rep(s, 172, 60, 0), P = pol(s, 66, 160), L = sugar(s, '#74d9a4'), m = mrna(s, 226, 285, 250);
  say('The trp genes make the amino acid tryptophan. They are normally on. | The repressor alone cannot bind to the operator.', [O.all, P, P.to({ x: 440 }, 2.6), after(.4, [m, m.to({ k: 1 }, 2.4)])], R);
  say('When the cell has a lot of tryptophan, | tryptophan binds to the repressor.', [P.to({ o: 0 }, .4), m.to({ o: 0 }, .5), L, s.label(405, 16, 'tryptophan', { c: 'h' }), li('A lot of tryptophan: it binds to the repressor.', 1)], R.to({ l: 1, lc: '#74d9a4', fit: 1 }, 1));
  say('Now the repressor can bind to the operator, | and transcription stops.', [R.to({ y: 172 }, 1.2), li('The repressor binds to the operator.', 2)], li('Transcription stops. Genes **off**.', 3));
  say('The product switches the genes off, so this is a repressible operon.', text('The product switches the genes off: **repressible**.')); }

scene('Common mistake');
say('Methylation is not a mutation.', wrong('\\text{Methylation is a mutation.}'));
say('A mutation changes the base sequence. | Methylation changes only whether the gene is transcribed.', text('**Mutation**: the base sequence changes.'), text('**Methylation**: only transcription changes.'));

scene('Exam question');
{ question('Based on Bac 2024, section 2, question b', 'Promoter methylation and mRNA level in healthy people and in patients. Analyse the data. (4)').el.style.opacity = 1; const s = stage(250), bars = (x, v, max, c, l, u) => s.draw((i, p, o, b) => { const h = 150 * v / max * p; b.lab(i, 0, x, 200 - 150 * v / max, u, 'n', c, p * o, 5); return `<rect x="${x - 34}" y="${200 - h}" width="68" height="${h}" rx="7" fill="${b.fill(c, 'v')}"/>`; }, {}, 1);
  const base = s.draw(() => sv.path('M14 200H238M262 200H486', 'm', 2.5));
  say('Exam question. The graph shows promoter methylation and the mRNA level, in healthy people and in patients. Analyse the data.', [base, s.label(126, 14, 'methylation (%)', { cls: 'sm', gap: 0 }), s.label(374, 14, 'mRNA (units)', { cls: 'sm', gap: 0 }), bars(75, 20, 70, 'h', '', '20&nbsp;%'), bars(177, 60, 70, 'x', '', '60&nbsp;%'), bars(323, 8, 9.3, 'h', '', '8.0'), bars(425, 3, 9.3, 'x', '', '3.0'), ...[[75, 'healthy', 'h'], [177, 'patients', 'x'], [323, 'healthy', 'h'], [425, 'patients', 'x']].map(([x, t, c]) => s.label(x, 222, t, { c, cls: 'sm' }))]);
  say('Describe, with numbers. | Methylation is three times higher in patients: sixty percent against twenty percent.', null, li('**Describe**: methylation is 3 times higher in patients (60&nbsp;% against 20&nbsp;%).', 1));
  say('Calculate the fall in mRNA. | Eight minus three, divided by eight, times one hundred: | sixty-two point five percent.', li('**Calculate** the fall in mRNA:', 2), eq('\\frac{8.0 - 3.0}{8.0} \\times 100 = 62.5\\,\\%', { left: 1 }), null);
  say('Explain. | Methyl groups prevent RNA polymerase from binding, so there is less transcription and less mRNA.', null, li('**Explain**: methyl groups prevent RNA polymerase from binding, so there is less transcription.', 3));
  say('Conclude. | Less protein is made. The base sequence has not changed, so the change is epigenetic.', null, li('**Conclude**: less protein is made. The change is epigenetic.', 4)); }
exam('Based on Bac 2025, section 2, question a', 'A transcription factor must bind to the promoter of a hormone gene. Suggest two ways to stop the hormone being made. (6)', 'A second question. A transcription factor must bind to the promoter of a hormone gene. Suggest two ways to stop the hormone being made. Six marks: three for each way.');
say('Way one: methylation. | Methyl groups are added to the promoter. | RNA polymerase and the transcription factor cannot bind. | No mRNA is made, so there is no hormone.', text('**Way 1: methylation**'), li('Methyl groups are added to the promoter.', 1), li('RNA polymerase and the TF cannot bind.', 2), li('No mRNA, so no hormone.', 3));
say('Way two: the transcription factor. | An inhibitor or a mutation changes its shape. | It cannot bind to the promoter, so RNA polymerase does not bind. | Again no mRNA, so no hormone.', text('**Way 2: the transcription factor**'), li('An inhibitor or a mutation changes the TF.', 1), li('It cannot bind to the promoter, so RNA polymerase does not bind.', 2), li('No mRNA, so no hormone.', 3));

remember(['Remember. All body cells have the same genes, but they express different ones.', 'Same genes, different **expression**.'], ['Transcription factors and methylation control whether RNA polymerase binds to the promoter.', 'TFs and methylation control whether **RNA polymerase binds** to the promoter.'], ['Lactose switches the lac genes on. Tryptophan switches the trp genes off.', 'Lactose switches lac **on**. Tryptophan switches trp **off**.']);
