// accent #ff9cbd
// use bio.js
const line = (s, y, m, o = {}) => { // an mRNA in codons with its amino acids above
  const M = s.strand(39, y, m, { up: true, w: 27, h: 30, gap: 8, ...o }), A = translate(m), n = A.indexOf('stop') < 0 ? A.length : A.indexOf('stop'), C = s.chain(A.slice(0, n), { r: 19, pos: k => [66 + k * 89, y - 72] }); const z = n < A.length ? s.label(66 + n * 89, y - 72, 'stop', { c: 'x' }) : null; return { M, C, A, z, all: [M, C, z] }; };
title('Protein synthesis', 'Mutations');
{ const s = stage(250, { bare: true }), h = s.helix(30, 120, { len: 440, amp: 56, turns: 1.8, bp: 22, ph: 1 });
  say('Mutations. | You will learn the types of mutation, how one changed base can change a protein, and how to explain this for full marks.', h, [h.to({ ga: .47, gb: .56, gc: 'x' }, .6), h.to({ ph: 5 }, 6)]); }

scene('What a mutation is');
{ const s = stage(380), a = s.strand(110, 40, 'ATGCCGTA', { w: 36 }), rows = [['ATGACGTA', 3, 'substitution', 'g'], ['ATGCACGTA', 4, 'insertion', 'h'], ['ATGCGTA', -1, 'deletion', 'x']].map(([q, k, n, c], i) => { const m = s.strand(110, 130 + i * 86, q, { w: 36 }); return [m, k < 0 ? null : after(.5, s.hi(m, k, k + 1, c)), s.label(110 - 24, 130 + i * 86 + 56, n, { c, at: 'e', cls: 'sm', gap: 0 })]; });
  say('A gene mutation is a change in the base sequence of a gene. | It is random.', [a, text('**Gene mutation**: a change in the base sequence of a gene. It is random.')], null);
  say('There are three types. In a substitution, one base is replaced by another.', [rows[0], li('**Substitution**: one base is replaced.')]);
  say('In an insertion, a base is added.', [rows[1], li('**Insertion**: a base is added.')]);
  say('In a deletion, a base is lost.', [rows[2], li('**Deletion**: a base is lost.')]); }

scene('Substitution: three results');
{ const s = stage(425), O = line(s, 122, 'AUGGCCUUAGGCUAA');
  say('A substitution can have three results. | This is the original mRNA, with its amino acids.', null, [O.all, s.label(12, 14, 'original', { at: 'e', c: 'm', cls: 'sm', gap: 0 })]);
  const V2 = (m, k, c, n) => { const L = line(s, 270, m); return { on: [L.all, after(.4, s.hi(L.M, k, k + 1, c)), s.label(12, 160, n, { at: 'e', c, cls: 'sm', gap: 0 })], L }; };
  const a = V2('AUGGCUUUAGGCUAA', 5, 'h', 'silent'), b = V2('AUGGCCUUAGACUAA', 10, 'g', 'missense'), c = V2('AUGGCCUGAGGCUAA', 7, 'x', 'nonsense');
  const ca = [a.L.M, a.L.C, a.L.z, ...s.items.filter(i => i.kind === 'label' && (i.s === 'silent'))], cb = [b.L.M, b.L.C, b.L.z, ...s.items.filter(i => i.s === 'missense')], hide = q => q.map(i => i.to({ o: 0 }, .3));
  say('Silent: | the new codon codes for the same amino acid. The protein does not change.', a.on, li('**Silent**: same amino acid'));
  say('GCC and GCU both code for alanine, because the code is degenerate.', a.L.C.to({ hot: 1, hz: 1 }, .6));
  say('Missense: | the new codon codes for a different amino acid. | Here GGC, glycine, becomes GAC, aspartic acid.', [hide(ca), after(.3, b.on)], li('**Missense**: a different amino acid'), b.L.C.to({ hot: 3, hz: 1 }, .6));
  say('Nonsense: | the new codon is a stop codon, | so the polypeptide is too short.', [hide(cb), after(.3, c.on)], li('**Nonsense**: a stop codon, so the polypeptide is too short'), null); }

scene('Insertion and deletion');
{ const s = stage(330), O = line(s, 122, 'AUGGCCUUAGGCAAA'), N = line(s, 285, 'AUGGCCUUUAGGCAA');
  say('Now add one base. | This is the original.', null, O.all);
  say('One U is inserted here. | Every codon after it is read differently.', [N.all, after(.5, s.hi(N.M, 8, 9, 'g'))], s.hi(N.M, 8, 15, 'x'));
  say('This is a frameshift. | One or two bases are added or lost, so the reading frame changes.', text('**Frameshift**: 1 or 2 bases are added or lost, so every later codon is read differently.'), null);
  say('A stop codon often appears early.', null);
  say('If three bases are added or lost, the frame stays the same. About one amino acid is added or lost.', text('3 bases added or lost: the frame **stays the same**.')); }

scene('From base to function');
{ const s = stage(270), pr = s.draw((i, p, o, b) => { const n = lerp(34, 8, i.q), P = [[150, 60], [225, 62 + n * .1], [238, 92], [238 - n, 108], [238 - n, 152], [238, 168], [226, 210], [150, 222], [70, 200], [52, 140], [72, 84]]; return `<path d="${smooth(P, true)}" fill="${b.fill(i.q > .5 ? '#ff7f76' : '#a98bff')}" stroke="#fff" stroke-opacity=".5" stroke-width="2"/>`; }, { q: 0 }), li2 = s.draw((i, p, o, b) => `<path d="${smooth([[i.x, 106], [i.x + 38, 100], [i.x + 80, 112], [i.x + 80, 150], [i.x + 38, 160], [i.x, 154]], true)}" fill="${b.fill('#ffb454')}"/>`, { x: 360 });
  say('How does one base change the function of a protein? | Follow the steps.', [pr, li2, s.label(150, 245, 'protein', { c: '#c9b5ff' }), s.label(400, 185, 'its partner molecule', { c: 'g', cls: 'sm' })], li2.to({ x: 212 }, 1.4));
  say('A base changes in the DNA, | so the mRNA codon changes. | A different amino acid is added. This changes the primary structure.', li('A **base** changes in the DNA.', 1), li('The mRNA **codon** changes.', 2), li('A different **amino acid** is added.', 3));
  say('Its side chain forms different bonds, so the protein folds differently. | The shape of the active site or binding site changes. | The partner no longer fits, so the function changes.', [li2.to({ x: 360 }, 1), pr.to({ q: 1 }, 1.6), li('The protein **folds** differently.', 4)], li('The **shape** of the binding site changes.', 5), [li2.to({ x: 262 }, 1), li('The **function** changes.', 6)]); }

scene('Causes and inheritance');
say('Mutations come from copying errors during DNA replication.', li('Copying errors in DNA replication'));
say('Mutagens raise the rate: | ultraviolet light, X-rays, and chemicals in tobacco smoke.', null, li('**Mutagens** raise the rate: UV light, X-rays, chemicals in tobacco smoke'));
say('A germ-line mutation is in a cell that gives eggs or sperm. It can be inherited.', text('**Germ-line mutation**: in a cell that gives eggs or sperm. It **can be inherited**.'));
say('A somatic mutation is in any other body cell. It is not inherited, but it can cause cancer.', text('**Somatic mutation**: in any other body cell. **Not inherited**, but it can cause cancer.'));

scene('Example: sickle cell anaemia');
{ const s = stage(330), a = s.strand(60, 88, 'GAG', { up: true, w: 34, rna: true }), b = s.strand(330, 88, 'GUG', { up: true, w: 34 }), ca = s.chain(['Glu'], { x: 94, y: 128, r: 22 }), cb = s.chain(['Val'], { x: 364, y: 128, r: 22 }), n = s.draw((i, p, o, b) => [[70, 215], [130, 240], [80, 280], [165, 195]].map(([x, y], k) => b.rbc(x, y, 28, 0, k * 20)).join('')), k = s.draw((i, p, o, b) => [[320, 215], [400, 235], [335, 275], [440, 190]].map(([x, y], j) => b.rbc(x, y, 26, i.q, -30 + j * 35)).join(''), { q: 0 });
  say('Sickle cell anaemia is one example. | In the beta-globin gene, one codon changes from GAG to GUG in the mRNA.', null, [a, after(.4, s.flow(190, 75, 290, 75, 0, { c: 'g' })), after(.7, [b, after(.6, s.hi(b, 1, 2, 'x'))])]);
  say('Glutamic acid is replaced by valine: a missense substitution.', [ca, cb, li('GAG becomes GUG: Glu is replaced by **Val**.', 1)]);
  say('Valine is hydrophobic. When there is little oxygen, the haemoglobin molecules stick together in fibres.', [n, k, li('Val is hydrophobic. At low O₂, haemoglobin forms fibres.', 2)]);
  say('The red blood cells become sickle-shaped. | They block capillaries and are destroyed early.', [k.to({ q: 1 }, .8), li('The red cells become sickle-shaped and block capillaries.', 3)], null); }

scene('Common mistake');
say('Do not jump to the end. | The mutation changes the protein, so it does not work. This skips the steps that earn marks.', null, text('<span class="bad">“The mutation changes the protein, so it does not work.”</span>'));
say('Write each step: | codon, | amino acid, | folding, | shape, | function.', null, li('codon', 1), li('amino acid', 2), li('folding', 3), li('shape', 4), li('function', 5));

scene('Exam question');
{ question('Based on Bac 2026, section 1, question c', 'Normal and mutant mRNA are shown. Give both amino acid sequences and name the mutation. (3)').el.style.opacity = 1; const s = stage(330), a = line(s, 122, 'AUGCCAGAUUUG', { }), b = line(s, 285, 'AUGCCAGUUUUG'); [a, b].forEach(l => l.C.o = 0); a.C.p = b.C.p = 1; s.redraw();
  say('Exam question. Normal and mutant mRNA are shown. Give both amino acid sequences and name the mutation.', [a.M, b.M, s.label(12, 14, 'normal', { at: 'e', c: 'h', cls: 'sm', gap: 0 }), s.label(12, 178, 'mutant', { at: 'e', c: 'x', cls: 'sm', gap: 0 })]);
  say('These are mRNA codons, so read them directly in the table. | Normal: Met, Pro, Asp, Leu.', null, [a.C.to({ o: 1 }, .5), li(`Normal: ${aaT('Met Pro Asp Leu')}`, 1)]);
  say('Mutant: Met, Pro, Val, Leu.', [b.C.to({ o: 1 }, .5), li(`Mutant: ${aaT('Met Pro Val Leu')}`, 2)]);
  say('One base changed, A to U: a substitution. | One amino acid changed, Asp to Val: it is missense.', [s.hi(a.M, 7, 8), s.hi(b.M, 7, 8, 'x')], li('**Missense substitution** (A to U, Asp to Val)', 3)); }
exam('Based on Bac 2026, section 1, question d', 'This change is in the part of a viral protein that binds to human cells. Discuss the possible effects. (4)', 'The next question. This change is in the part of a viral protein that binds to human cells. Discuss the possible effects. Four marks.');
say('One: Asp is replaced by Val.', li('Asp is replaced by Val.', 1));
say('Two: Asp is negatively charged and Val is not. | So different bonds form, and the folding can change.', li('Asp is negatively charged and Val is not. Different bonds form, so the **folding** can change.', 2), null);
say('Three: the shape of the binding site can change.', li('The **shape** of the binding site can change.', 3));
say('Four: the virus could bind better and infect more easily, or bind less well. | The word discuss means that you give both possibilities.', li('The virus could bind **better** and infect more easily, or bind **less well**.', 4), text('**Discuss**: give both possibilities.'));

remember(['Remember. Silent means the same amino acid, missense a different one, and nonsense a stop codon.', '**Silent**: same. **Missense**: different. **Nonsense**: stop.'], ['Adding or losing one or two bases causes a frameshift.', '1 or 2 bases added or lost: **frameshift**.'], ['Explain every step: codon, amino acid, folding, shape, function.', 'Codon, amino acid, folding, shape, function.']);
