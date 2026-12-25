// accent #ff9cbd
// use bio.js
// use bio2.js
const SHC = ['#ff7f76', '#ffb454', '#5fdc92'];
const rcp = (b, x, y, r, c, rc, as) => as.map(a => { const t = (a - 90) / 57.3; return tcr(b, x + (r - 3) * Math.cos(t), y + (r - 3) * Math.sin(t), a, rc, .8); }).join('') + cellR(b, x, y, r, c, { nr: .58 });
const abs = (b, n, x0, y0, w, h, q) => Array.from({ length: n }, (_, k) => { const u = Math.max(0, Math.min(1, q * 1.5 - k / n * .5)); return u ? ig(b, x0 + (k + .5) / n * w * (.3 + .7 * u), y0 + ((k * .618) % 1) * h * u, { s: .5, r: (k * 57) % 360, tip: '#ff7f76', op: u }) : ''; }).join('');
title('Immune system', 'The humoral response');
{ const s = stage(290, { bare: true }), d = s.draw((i, p, o, b) => cellR(b, 120, 150, 70, CELL.pl, { nr: .42, nx: -.3 }) + abs(b, 14, 200, 40, 250, 210, i.q), { q: 0 }); say('The humoral response. | You will learn how B-cells are selected and activated, and how they produce antibodies.', d, d.to({ q: 1 }, 4)); }

scene('What it is');
say('The humoral response is the part of adaptive immunity that uses antibodies, made from B-cells.', text('**Humoral response**: the part of adaptive immunity that uses **antibodies**, made from B-cells.'));
say('It acts on pathogens outside cells.', text('It acts on pathogens **outside** cells.'));
{ const s = stage(330), row = (y, c, n, t, o = {}) => [s.draw((i, p, q, b) => o.r ? rcp(b, 56, y, 25, c, o.r, [-35, -90, -145]) : cellR(b, 56, y, 27, c, { nr: .45, nx: o.nx })), s.label(100, y - 12, n, { at: 'e', gap: 0 }), s.label(100, y + 14, t, { at: 'e', gap: 0, cls: 'sm', c: 'm' })];
  say('These are the cells. | A helper T-cell activates other immune cells. It releases interleukins, | which are signal proteins between immune cells.', null, row(45, CELL.Th, 'Helper T-cell', 'activates others with interleukins', { r: '#cfe6ff' }), null);
  say('A B-cell is a lymphocyte with one kind of antibody on its surface, as a receptor.', row(125, CELL.B, 'B-cell', 'one kind of antibody as receptor', { r: '#e0d5ff' }));
  say('A plasma cell is formed from an activated B-cell. It secretes large amounts of antibody.', row(205, CELL.pl, 'Plasma cell', 'secretes much antibody', { nx: -.3 }));
  say('A memory B-cell is also formed from an activated B-cell. It stays in the body for years.', row(285, CELL.mem, 'Memory B-cell', 'stays for years', { r: '#c8f5f0' })); }

scene('1. Activation');
{ const s = stage(400), m = phago(s, { cx: 120, cy: 110, R: 72, near: 1, inn: 1, lys: 1, dig: 1 }), T = s.draw((i, p, o, b) => tcr(b, i.x - 40, 110, -90, '#cfe6ff', .95) + cellR(b, i.x, 110, 42, CELL.Th, { nr: .58 }) + (i.on > 0 ? `<circle cx="${i.x}" cy="110" r="52" fill="none" stroke="#fff06a" stroke-width="4" opacity="${i.on}"/>` : ''), { x: 440, on: 0 });
  const B = s.draw((i, p, o, b) => [[85, 1], [250, 0], [415, 2]].map(([x, k]) => { const f = k ? 1 - .75 * i.dim : 1; return `<g opacity="${f}">` + tcr(b, x, 280, 0, SHC[k], .95) + tcr(b, x - 38, 305, -60, SHC[k], .8) + tcr(b, x + 38, 305, 60, SHC[k], .8) + cellR(b, x, 322, 42, CELL.B, { nr: .58 }) + '</g>'; }).join('') + (i.bind > 0 ? ag(b, 250, lerp(180, 257, i.bind), 11, '#ff7f76', 0) : '') + (i.il > 0 && i.il < 1 ? [0, 1, 2, 3, 4].map(k => { const u = Math.max(0, Math.min(1, i.il * 1.6 - k * .13)); return b.ball(lerp(285, 262 + k * 6, u) + 12 * Math.sin(k * 2 + u * 5), lerp(158, 275, u), 6, '#fff06a'); }).join('') : '') + (i.on > 0 ? `<circle cx="250" cy="322" r="53" fill="none" stroke="#fff06a" stroke-width="4" opacity="${i.on}"/>` : ''), { dim: 0, bind: 0, il: 0, on: 0 });
  say('One: a macrophage takes in the pathogen | and presents its antigen on MHC two.', m, [m.to({ pr: 1 }, 1), li('A **macrophage** takes in the pathogen and presents its antigen on MHC II.', 1)]);
  say('Two: a helper T-cell with the complementary receptor binds, | and is activated.', [T, T.to({ x: 262 }, 1.4)], [T.to({ on: 1 }, .6), li('A **helper T-cell** with the complementary receptor binds and is activated.', 2)]);
  say('Three: there are many different B-cells. | Only the B-cell with the complementary antibody binds the antigen. | This is clonal selection.', [B], [B.to({ bind: 1 }, 1.2), after(1, B.to({ dim: 1 }, .6))], li('A **B-cell** with the complementary antibody binds the antigen: **clonal selection**.', 3));
  say('Four: the helper T-cell releases interleukins, | which activate this B-cell.', [B.to({ il: 1 }, 2.2, lin), li('The helper T-cell releases **interleukins**, which activate the B-cell.', 4)], B.to({ on: 1 }, .6)); }

scene('2. Clonal expansion');
{ const s = stage(420), xs = n => Array.from({ length: n }, (_, k) => 250 + (k - (n - 1) / 2) * 440 / n), D = s.draw((i, p, o, b) => { let g = ''; const lv = [[1, 40, 27], [2, 115, 25], [4, 190, 23], [8, 275, 21]]; lv.forEach(([n, y, r], j) => { const u = Math.max(0, Math.min(1, i.g - j + 1)); if (!u) return; xs(n).forEach((x, k) => { const px = j ? xs(n / 2)[k >> 1] : x, X = lerp(px, x, u), Y = lerp(j ? lv[j - 1][1] : y, y, u), dif = j === 3 ? i.dif : 0, mem = k > 5; if (j) g += `<path d="M${px} ${lv[j - 1][1] + r}L${X} ${Y - r}" stroke="#8f86b8" stroke-width="2.5" opacity="${u}"/>`; g += cellR(b, X, Y, r, dif ? mix(CELL.B, mem ? CELL.mem : CELL.pl, dif) : CELL.B, { nr: .5 }); }); }); return g + (i.ab > 0 ? abs(b, 14, 20, 350, 330, 50, i.ab) : ''); }, { g: 1, dif: 0, ab: 0 });
  say('Five: the selected B-cell divides many times by mitosis. | This is clonal expansion. All these cells are genetically identical: a clone.', [D, D.to({ g: 4 }, 4), li('The B-cell divides many times by **mitosis**: **clonal expansion**.', 5)], text('**Clone**: genetically identical cells from one cell.'));
  say('Six: most of the new cells become plasma cells, | which secrete antibodies.', [D.to({ dif: 1 }, 1), s.label(170, 322, 'plasma cells', { c: 'h', cls: 'sm' }), li('Most become **plasma cells**, which secrete antibodies.', 6)], D.to({ ab: 1 }, 2.5));
  say('Seven: some become memory B-cells.', [s.label(415, 322, 'memory', { c: CELL.mem, cls: 'sm' }), li('Some become **memory B-cells**.', 7)]); }

scene('Where lymphocytes mature');
say('All lymphocytes are formed in bone marrow.', text('All lymphocytes are formed in **bone marrow**.'));
say('B-cells mature there. | T-cells mature in the thymus.', li('**B-cells** mature in the bone marrow.'), li('**T-cells** mature in the **thymus**.'));
say('Cells that would bind to self antigens are normally removed during maturation.', text('Cells that would bind to **self** antigens are normally removed.'));

scene('Common mistake');
say('B-cells do not secrete the antibodies.', wrong('\\text{B-cells secrete antibodies.}'));
say('Plasma cells secrete them. | Memory cells do not. They first divide and form new plasma cells.', text('**Plasma cells** secrete antibodies.'), text('Memory cells do not. They first form new plasma cells.'));

exam('Based on Bac 2025, section 1, question a', 'Give an overview of the humoral response to a bacterial infection. (6)', 'Exam question. Give an overview of the humoral response to a bacterial infection. Six marks: write six linked steps.');
say('One: macrophages take in the bacteria and present their antigens. They are now antigen-presenting cells.', li('Macrophages take in the bacteria and **present** their antigens (APCs).', 1));
say('Two: they activate helper T-cells with the complementary receptor.', li('They activate **helper T-cells** with the complementary receptor.', 2));
say('Three: the helper T-cells release interleukins, which stimulate the specific B-cells.', li('Helper T-cells release **interleukins**, which stimulate the specific B-cells.', 3));
say('Four: the B-cells divide and become plasma cells, which secrete specific antibodies.', li('The B-cells divide and become **plasma cells**, which secrete antibodies.', 4));
say('Five: the antibodies bind to the bacteria, so phagocytes destroy them more easily.', li('The antibodies bind to the bacteria, so **phagocytes** destroy them more easily.', 5));
say('Six: some B-cells become memory cells, which give a faster response next time.', li('Some B-cells become **memory cells**: a faster response next time.', 6));

exam('Based on Bac 2026, section 1, question f', 'Explain how antigen-presenting cells link the innate and the adaptive response. (4)', 'A second question. Explain how antigen-presenting cells link the innate and the adaptive response.');
say('One: a macrophage takes in and digests the pathogen. This is innate.', li('A macrophage takes in and digests the pathogen: **innate**.', 1));
say('Two: it presents antigen on MHC two.', li('It presents antigen on **MHC II**.', 2));
say('Three: a helper T-cell with the complementary receptor binds and is activated. | This starts the adaptive response.', li('A helper T-cell with the complementary receptor is activated: this starts the **adaptive** response.', 3), null);
say('Four: the helper T-cell activates B-cells and cytotoxic T-cells.', li('It activates **B-cells** and **cytotoxic T-cells**.', 4));

remember(['Remember the chain: macrophage, helper T-cell, B-cell, plasma cells, antibodies.', 'Macrophage → helper T-cell → B-cell → **plasma cells** → antibodies'], ['Clonal selection: only the B-cell with the complementary receptor is activated.', '**Clonal selection**: only the complementary B-cell is activated.'], ['Clonal expansion: this cell divides many times by mitosis.', '**Clonal expansion**: it divides many times by mitosis.']);
