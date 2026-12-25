// accent #ff9cbd
// use bio.js
// use bio2.js
const NM = ['lamprey', 'shark', 'frog', 'lizard', 'mouse'], FT = ['jaws', 'four limbs', 'amniotic egg', 'hair'], TX = k => 44 + k * 103, NY = [262, 206, 150, 94], NX = y => 456 - (y - 56) * .905;
const clado = (s, H = 330) => s.draw((i, p, o, b) => { let g = ''; const sw = i.swap; g += sv.path(`M${NX(300)} 300L${TX(4)} 56`, '#cfc9e6', 5); NY.forEach((y, k) => { const u = Math.max(0, Math.min(1, i.q - k)); if (u) g += sv.path(`M${NX(y)} ${y}L${lerp(NX(y), TX(k), u)} ${lerp(y, 56, u)}`, '#cfc9e6', 5); }); if (i.path) { const [a, m, z] = i.sel === 1 ? [TX(2), NY[2], TX(4)] : [TX(1), NY[1], TX(2)]; g += `<g opacity="${i.path}">` + (i.sel === 1 ? sv.path(`M${TX(2)} 56L${NX(NY[2])} ${NY[2]}L${TX(4)} 56`, '#ffb454', 7) : sv.path(`M${TX(1)} 56L${NX(NY[1])} ${NY[1]}L${NX(NY[2])} ${NY[2]}L${TX(2)} 56`, '#79c0ff', 7)) + '</g>'; } if (i.node) g += NY.map(y => `<g opacity="${i.node}">` + b.ball(NX(y), y, 9, '#fff') + '</g>').join(''); if (i.mark) g += [234, 178, 122, 74].map((y, k) => { const u = Math.max(0, Math.min(1, i.mark - k)), x = NX(y); return u ? `<g opacity="${u}">` + sv.path(`M${x - 11} ${y - 9}L${x + 11} ${y + 9}`, '#ff5f6d', 8) + (k < 2 ? `<text x="${x + 18}" y="${y + 20}" font-family="Inter" font-weight="700" font-size="18" fill="#ff8f98">${FT[k]}</text>` : `<text x="496" y="${y + 27}" text-anchor="end" font-family="Inter" font-weight="700" font-size="18" fill="#ff8f98">${FT[k]}</text>`) + '</g>' : ''; }).join(''); if (i.clade) g += `<path d="M${TX(2) - 38} 22H${TX(4) + 38}V74L${NX(NY[2]) + 6} ${NY[2] + 22}H${NX(NY[2]) - 10}Z" fill="#5fdc92" opacity="${.16 * i.clade}" stroke="#5fdc92" stroke-width="3"/>`; return g + NM.map((n, k) => txt(TX(k), 42, n, 20)).join(''); }, { q: 4, mark: 0, node: 0, path: 0, sel: 1, clade: 0, swap: 0 });
const tri = (s) => s.draw((i, p, o, b) => { const c = '#cfc9e6'; return (i.q ? sv.path('M190 72V40H400M190 72V104H400', c, 5, `opacity="${Math.min(1, i.q)}"`) + b.ball(190, 72, 9, '#5fdc92') + txt(425, 48, 'A', 26) + txt(425, 112, 'B', 26) : '') + (i.q > 1 ? `<g opacity="${i.q - 1}">` + sv.path('M190 72H90V170H400M90 121H40', c, 5) + b.ball(90, 121, 9, '#ffb454') + txt(425, 178, 'C', 26) + '</g>' : ''); }, { q: 0 });
title('Evolution', 'Reading family trees');
{ const s = stage(320, { bare: true }), d = clado(s); say('Reading family trees. | You will learn what a cladogram shows, how to find the closest relative, and how to build a tree from data.', [d, d.to({ q: 0 }, .01), after(.1, d.to({ q: 4 }, 3))], d.to({ mark: 4 }, 2.4)); }

scene('What a cladogram is');
{ const s = stage(320), d = clado(s);
  say('A cladogram is a branching diagram that shows how species are related by common ancestors.', [d, text('**Cladogram**: a branching diagram that shows how species are related by common ancestors.')]);
  say('A node is a point where a line divides. It is a common ancestor.', [d.to({ node: 1 }, .8), text('**Node**: a point where a line divides. It is a common ancestor.')]);
  say('Each red mark shows where a new feature appeared. | Jaws. | Four limbs. | An egg with an amnion, a membrane around the embryo. | And hair.', null, d.to({ mark: 1 }, .5), d.to({ mark: 2 }, .5), d.to({ mark: 3 }, .5), d.to({ mark: 4 }, .5));
  say('All species above a mark have this feature. So the shark has jaws, and the lamprey does not.', text('All species above a mark have this feature.')); }
scene('Clade and outgroup');
{ const s = stage(320), d = clado(s);
  say('A clade is an ancestor and all its descendants. | The frog, the lizard and the mouse are a clade.', [d, text('**Clade**: an ancestor and **all** its descendants.')], d.to({ clade: 1 }, .8));
  say('An outgroup is a more distant species, used for comparison. Here it is the lamprey.', [text('**Outgroup**: a more distant species, used for comparison. Here it is the lamprey.')]); }

scene('Who is more closely related?');
{ const s = stage(320), d = clado(s);
  say('Is the frog more closely related to the mouse, or to the shark?', [d, d.to({ node: 1 }, .4)]);
  say('One: find the two species at the tips.', li('Find the two species at the tips.', 1));
  say('Two: follow both lines back to the node where they meet. | This is the node of the frog and the mouse.', li('Follow both lines back to the node where they meet.', 2), d.to({ path: 1, sel: 1 }, .8));
  say('And this is the node of the frog and the shark. | It is older.', [d.to({ path: 0 }, .3), after(.4, d.to({ sel: 2 }, .01)), after(.5, d.to({ path: 1 }, .8))], null);
  say('Three: the more recent the node, the closer the relationship. | So the frog is more closely related to the mouse.', li('The more **recent** the node, the closer the relationship.', 3), text('The frog is closer to the **mouse**.')); }

scene('Common mistake');
say('Do not compare the tips. The frog is next to the shark, but that shows nothing.', wrong('\\text{side by side = close relatives}'));
say('The branches at a node can be exchanged without changing the tree.', text('The branches at a node can be exchanged without changing the tree.'));
say('Only the nodes count.', text('**Only the nodes count.**'));

scene('How to build a tree');
say('One: count the differences in DNA or protein between each pair of species.', li('Count the differences in DNA or protein between each pair.', 1));
say('Two: join the pair with the fewest differences first.', li('Join the pair with the **fewest** differences first.', 2));
say('Three: join the next species further back.', li('Join the next species further back.', 3));
say('If several trees are possible, the one with the fewest changes is preferred.', text('If several trees are possible, the one with the **fewest changes** is preferred.'));

scene('Three domains');
{ const s = stage(230), d = s.draw((i, p, o, b) => sv.path('M250 205V165L90 60M250 165L330 110L250 60M330 110L410 60', '#cfc9e6', 6) + b.ball(250, 165, 9, '#fff') + b.ball(330, 110, 9, '#fff'));
  say('Comparison of ribosomal RNA showed three large groups: Bacteria, Archaea and Eukarya.', [d, s.label(88, 40, 'Bacteria', { c: 'b' }), s.label(245, 40, 'Archaea', { c: 'g' }), s.label(412, 40, 'Eukarya', { c: 'h' }), text('Ribosomal RNA showed three domains: **Bacteria, Archaea, Eukarya**.')]);
  say('Archaea look similar to bacteria, but some of their genes are more similar to those of eukaryotes.', text('Archaea look similar to bacteria, but some of their genes are more similar to those of eukaryotes.')); }

exam('Pre-Bac style', 'Differences in a protein: A–B 3, A–C 10, B–C 11. Build the tree. (2)', 'Exam question. These are the differences in a protein. ~a and B: three. ~a and C: ten. B and C: eleven. Build the tree.');
{ const s = stage(215), d = tri(s);
  say('One: ~a and B have the fewest differences, three. So they share the most recent node.', [d, d.to({ q: 1 }, .8), li('A and B have the fewest differences (3): they share the most **recent** node.', 1)]);
  say('Two: C has ten and eleven differences, so it joins at an older node.', [d.to({ q: 2 }, .8), li('C has 10 and 11 differences: it joins at an **older** node.', 2)]); }

remember(['Remember. A node is a common ancestor. A clade is an ancestor and all its descendants.', '**Node**: common ancestor. **Clade**: ancestor and all descendants.'], ['The more recent the common node, the closer the relationship.', 'More **recent** node: closer relationship.'], ['To build a tree, join the pair with the fewest differences first.', 'Join the pair with the **fewest** differences first.']);
