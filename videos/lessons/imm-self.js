// accent #ff9cbd
// use bio.js
// use bio2.js
const SH = [['#ff7f76', 0], ['#ffb454', 1], ['#5fdc92', 2]];
title('Immune system', 'Antigens and self');
{ const s = stage(300, { bare: true }), d = s.draw((i, p, o, b) => cellR(b, 160, 170, 95, CELL.body, { nr: .38 }) + [-60, -20, 20, 60].map(a => mhc(b, 160 + 92 * Math.sin(a / 57.3), 170 - 89 * Math.cos(a / 57.3), a, { ag: '#e8e2ff' })).join('') + virus(b, i.x, 90, 38), { x: 480 }); say('Antigens and self. | You will learn what an antigen is, and how the immune system distinguishes your own cells from foreign ones.', d, d.to({ x: 370 }, 2)); }

scene('What an antigen is');
{ const s = stage(270), P = s.draw((i, p, o, b) => b.ball(150, 150, 72, '#8f6bb8') + Array.from({ length: 9 }, (_, k) => { const a = -90 + k * 40, r = a / 57.3, [c, j] = SH[k % 3]; return `<g transform="translate(${150 + 84 * Math.cos(r)} ${150 + 84 * Math.sin(r)}) rotate(${a + 90})">${ag(b, 0, 0, 15, c, j)}</g>`; }).join('')), A = s.draw((i, p, o, b) => ig(b, i.x, 125, { r: -76, s: 1.25, tip: '#ffb454' }), { x: 420 });
  say('An antigen is a molecule that causes an immune response. | It is usually a protein or a glycoprotein.', [P, s.label(150, 258, 'pathogen', { cls: 'sm' }), text('**Antigen**: a molecule that causes an immune response, usually a protein or glycoprotein.')], null);
  say('Antigens are on pathogens, toxins, cancer cells, and cells from other people.', text('Found on: pathogens, toxins, cancer cells, cells from other people'));
  say('An epitope is the small part of an antigen | to which a receptor or an antibody binds.', text('**Epitope**: the small part of an antigen to which a receptor or antibody binds.'), [A, A.to({ x: 292 }, 1.4)]);
  say('Self molecules belong to your own body. | Non-self molecules are foreign.', text('**Self**: from your own body. **Non-self**: foreign.'), null); }

scene('MHC I: on all body cells');
{ const s = stage(330), C = s.draw((i, p, o, b) => { let g = b.blob(250, 205, 195, 115, CELL.body, { op: .85, seed: 4, k: .03 }) + b.nucleus(345, 225, 42); if (i.v > 0) g += [[150, 235], [205, 262], [120, 200]].map(([x, y], k) => `<g opacity="${Math.max(0, Math.min(1, i.v * 3 - k))}">` + virus(b, x, y, 14) + '</g>').join('');
    g += [[-70, 0], [0, 1], [70, 2]].map(([X, k]) => { const y = 96 + Math.abs(X) * .1, u = i.q; return mhc(b, 250 + X, y, X * .25, { s: 1.2, ag: null }) + `<g opacity="${i.self}">` + ag(b, 250 + X + 1.2 * 23 * Math.sin(X * .25 / 57.3), y - 27, 10, '#e8e2ff') + '</g>' + (u > 0 ? ag(b, lerp(175 + k * 20, 250 + X + 1.2 * 23 * Math.sin(X * .25 / 57.3), u), lerp(225, y - 27, u), 10, '#ff7f76') : ''); }).join(''); return g; }, { self: 1, v: 0, q: 0 }), T = s.draw((i, p, o, b) => cellR(b, 250, i.y, 40, CELL.Tc, { nr: .55 }) + tcr(b, 250, i.y + 37, 180, '#ffd9e6', .8), { y: -60 });
  say('MHC is a group of genes. | They code for proteins on the cell surface that present pieces of protein to T-cells.', text('**MHC**: a group of genes. They code for surface proteins that present pieces of protein to T-cells.'), C);
  say('MHC one is on all body cells with a nucleus. | It presents pieces of proteins made inside the cell.', text('**MHC I**: on all body cells with a nucleus. Presents pieces of proteins made **inside** the cell.'), null);
  say('In a healthy cell, these are self proteins. | In an infected cell, viral proteins are made too, | so the cell presents viral antigen.', null, C.to({ v: 1 }, 1.4), [C.to({ self: 0 }, .5), C.to({ q: 1 }, 1.8), text('An infected cell presents **viral antigen**.')]); }
scene('MHC II: on presenting cells');
{ const s = stage(300), c = phago(s, { near: 1 });
  say('MHC two is only on antigen-presenting cells. | These are macrophages, dendritic cells and B-cells.', [c, text('**Antigen-presenting cell (APC)**: a macrophage, dendritic cell or B-cell that presents antigen on MHC II.')], null);
  say('It presents pieces of what the cell has taken in.', [c.to({ inn: 1 }, 1), after(1, c.to({ lys: 1 }, .7)), after(1.7, c.to({ dig: 1 }, .7)), after(2.4, c.to({ pr: 1 }, .8)), text('**MHC II** presents pieces of what the cell has **taken in**.')]); }

scene('Which cell recognises what?');
{ const t = table([['Cell', 'Recognises'], ['B-cell', 'whole antigen, free or on a pathogen'], ['Helper T-cell', 'antigen on MHC II'], ['Cytotoxic T-cell', 'antigen on MHC I']], { board: 1, size: 22 });
  say('A B-cell recognises whole antigen, free or on a pathogen.', [t.in, t.row(0), t.row(1)]);
  say('A helper T-cell recognises antigen on MHC two.', t.row(2));
  say('A cytotoxic T-cell recognises antigen on MHC one.', t.row(3));
  say('A T-cell receptor must bind to both: the MHC protein and the antigen that it presents.', text('A T-cell receptor binds to **both** the MHC protein and the antigen.')); }

scene('Common mistake');
{ const s = stage(210), d = s.draw((i, p, o, b) => `<path d="M60 60H180V95L150 120L180 145V180H60Z" fill="${b.fill('#a98bff')}" stroke="#d9ccff" stroke-width="2.5"/>` + `<path d="M${i.x} 120L${i.x + 34} 91H${i.x + 130}V149H${i.x + 34}Z" fill="${b.fill('#ff7f76')}" stroke="#ffd0cb" stroke-width="2.5"/>` + b.txt(108, 120, 'receptor') + b.txt(i.x + 80, 120, 'antigen'), { x: 270 });
  say('A receptor and its antigen do not have the same shape.', [d, wrong('\\text{They have the same shape.}')]);
  say('They have complementary shapes: | one fits into the other.', text('They have **complementary** shapes: one fits into the other.'), d.to({ x: 152 }, 1.4)); }

exam('Based on Bac 2024, section 1, question e', 'Explain how the immune system distinguishes self from non-self. (4)', 'Exam question. Explain how the immune system distinguishes self from non-self.');
say('One: the MHC genes code for proteins on the cell surface.', li('The **MHC genes** code for proteins on the cell surface.', 1));
say('Two: MHC one is on all body cells with a nucleus.', li('**MHC I** is on all body cells with a nucleus.', 2));
say('Three: each person has their own MHC proteins, with a specific shape.', li('Each person has their **own** MHC proteins, with a specific shape.', 3));
say('Four: cells with their own MHC and only self antigens are recognised as self. | Foreign MHC or foreign antigens are recognised as non-self.', li('Own MHC with only self antigens: **self**. Foreign MHC or foreign antigens: **non-self**.', 4), null);

exam('Pre-Bac style', 'Why is a transplanted kidney often rejected? (3)', 'A second question. Why is a transplanted kidney often rejected?');
say("One: its cells have MHC proteins that differ from the patient's.", li("Its cells have **MHC proteins** that differ from the patient's.", 1));
say("Two: the patient's T-cells recognise them as non-self.", li("The patient's **T-cells** recognise them as non-self.", 2));
say('Three: cytotoxic T-cells destroy the kidney cells. | Drugs that weaken the immune response reduce this.', li('**Cytotoxic T-cells** destroy the kidney cells. Drugs that weaken the immune response reduce this.', 3), null);

remember(['Remember. An antigen is a molecule that causes an immune response.', '**Antigen**: causes an immune response.'], ['MHC one: all body cells, proteins from inside. MHC two: presenting cells, material that was taken in.', '**MHC I**: all body cells, from inside. **MHC II**: APCs, taken in.'], ['Receptor and antigen have complementary shapes.', 'Receptor and antigen: **complementary** shapes.']);
