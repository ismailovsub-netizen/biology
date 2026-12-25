// accent #ff9cbd
// use bio.js
// use bio2.js
title('Immune system', 'The first defences');
{ const s = stage(300, { bare: true }), c = phago(s); say('The first defences. | You will learn what innate immunity is, how phagocytes destroy pathogens, and how it differs from adaptive immunity.', c, [c.to({ near: 1 }, 1), after(1, c.to({ arm: 1 }, .8)), after(1.9, [c.to({ inn: 1, arm: 0 }, 1)]), after(3, c.to({ lys: 1 }, .8)), after(3.8, c.to({ dig: 1 }, 1))]); }

scene('Innate immunity');
{ const s = stage(230), A = s.draw((i, p, o, b) => { let g = ''; for (let r = 0; r < 3; r++) for (let k = 0; k < 9; k++) g += `<rect x="${-20 + k * 62 + (r % 2) * 30}" y="${128 + r * 31}" width="58" height="27" rx="9" fill="${b.fill(['#d9a77f', '#e0b08a', '#e8a596'][r], 'v')}"/>`; return g + [[90, 40, 20, 0], [240, 25, -30, 1], [390, 45, 10, 2]].map(([x, y, r, k]) => { const t = (i.t + k * .3) % 1, d = t < .5 ? t * 2 : 2 - t * 2; return bact(b, x + t * 30, y + d * 58, .6, '#8fd16a', r); }).join(''); }, { t: 0 });
  say('A pathogen is an organism or virus that causes disease.', text('**Pathogen**: an organism or virus that causes disease.'));
  say('Innate immunity is the defence that you have from birth. | It reacts in the same way to every pathogen, so it is non-specific.', [A, A.to({ t: 3 }, 9, lin), text('**Innate immunity**: the defence you have from birth. It is **non-specific**: the same reaction to every pathogen.')], null);
  say('Its first part is a set of barriers. | The skin is a thick, dry, slightly acidic layer.', null, li('**Skin**: thick, dry, slightly acidic'));
  say('In the airways, mucus traps microbes, and cilia move the mucus out.', li('**Mucus and cilia** in the airways'));
  say('Stomach acid kills most swallowed microbes.', li('**Stomach acid**'));
  say('Lysozyme, in tears and saliva, is an enzyme that breaks down bacterial cell walls.', li('**Lysozyme**: breaks down bacterial cell walls')); }

scene('Inflammation');
{ const s = stage(330), D = s.draw((i, p, o, b) => { const w = 34 + 26 * i.w, y = 235; let g = `<rect x="-20" y="0" width="540" height="330" fill="#6b3550" opacity="${.3 + .25 * i.w}"/>`; g += `<path d="M-20 60H190L215 110L240 60H520" fill="none" stroke="#e0b08a" stroke-width="16" stroke-linejoin="round"/>` + bact(b, 215, 128 + 10, .45, '#8fd16a', 20) + bact(b, 250, 165, .45, '#8fd16a', -30) + bact(b, 180, 160, .45, '#8fd16a', 60);
    g += `<rect x="-20" y="${y - w}" width="540" height="${2 * w}" fill="#a3303f"/>` + sv.path(`M-20 ${y - w}H520M-20 ${y + w}H520`, '#ff9a94', 6, i.perm > 0 ? `stroke-dasharray="${40 - 8 * i.perm} ${14 * i.perm}"` : ''); for (let k = 0; k < 7; k++) g += b.rbc(((k * 83 + i.t * 260) % 560) - 30, y + (k % 3 - 1) * w * .5, 14, 0);
    if (i.hist > 0) for (let k = 0; k < 12; k++) g += b.ball(80 + (k * 71) % 60 + i.hist * ((k * 37) % 100 - 30), 150 + (k * 29) % 40 + i.hist * 18, 4.5, '#ffe14d', `opacity="${i.hist}"`); g += cellR(b, 75, 140, 27, CELL.mast, { nr: .4 });
    for (let k = 0; k < 3; k++) { const u = Math.max(0, Math.min(1, i.ph * 1.6 - k * .3)); g += cellR(b, lerp(330 + k * 62, 200 + k * 46, u), lerp(y, 150 + (k % 2) * 26, u), 21, CELL.mac, { nu: 3 }); } return g; }, { w: 0, perm: 0, hist: 0, ph: 0, t: 0 });
  say('Inflammation is the reaction of a tissue when pathogens have entered.', [D, D.to({ t: 1 }, 5, lin), s.label(75, 188, 'mast cell', { cls: 'sm' }), s.label(430, 312, 'blood vessel', { cls: 'sm' })]);
  say('One: damaged cells and mast cells release histamine.', [D.to({ hist: 1 }, 1.6), li('Damaged cells and mast cells release **histamine**.', 1)]);
  say('Two: the blood vessels widen. | More blood arrives, so the tissue is red and warm.', [D.to({ w: 1 }, 1.6), D.to({ t: 3 }, 5, lin), li('Blood vessels **widen**: red and warm.', 2)], null);
  say('Three: the capillaries become more permeable. | Fluid leaves the blood, so the tissue swells.', [D.to({ perm: 1 }, 1), li('Capillaries become more **permeable**: fluid leaves, swelling.', 3)], null);
  say('Four: phagocytes leave the blood and go to the pathogens.', [D.to({ ph: 1 }, 3), li('**Phagocytes** leave the blood and go to the pathogens.', 4)]);
  say('A phagocyte is a white blood cell that takes in and digests pathogens. | Examples are macrophages and neutrophils.', text('**Phagocyte**: a white blood cell that takes in and digests pathogens. Examples: macrophages, neutrophils.'), null); }

scene('Phagocytosis');
{ const s = stage(300), c = phago(s);
  say('Phagocytosis has four steps. | One: receptors on the phagocyte bind to foreign molecules on the pathogen.', c, [c.to({ near: 1 }, 1.6), li('Receptors bind to foreign molecules on the pathogen.', 1)]);
  say('Two: the cell membrane folds around the pathogen, | and encloses it in a vacuole, the phagosome.', [c.to({ arm: 1 }, 1.4), li('The membrane encloses it in a **vacuole** (phagosome).', 2)], c.to({ inn: 1, arm: 0 }, 1.6));
  say('Three: lysosomes fuse with the vacuole. | Their enzymes digest the pathogen.', [c.to({ lys: 1 }, 1.4), li('**Lysosomes** fuse with it. Their enzymes digest the pathogen.', 3)], c.to({ dig: 1 }, 1.4));
  say('Four: some phagocytes present pieces of antigen on their surface.', [c.to({ pr: 1 }, 1.2), li('Some present pieces of **antigen** on their surface.', 4)]); }

scene('Innate and adaptive');
{ const t = table([['', 'Innate', 'Adaptive'], ['Specific?', 'no', 'yes, one antigen'], ['Speed', 'minutes to hours', 'days, the first time'], ['Memory', 'no', 'yes, memory cells'], ['Cells', 'phagocytes', 'B-cells, T-cells']], { board: 1, size: 21 });
  say('Adaptive immunity is the defence by B-cells and T-cells. | It is directed at one antigen, and it leaves memory.', text('**Adaptive immunity**: the defence by B-cells and T-cells. It is directed at one antigen and leaves memory.'), null);
  say('Innate immunity is not specific. Adaptive immunity is specific for one antigen.', [t.in, t.row(0), t.row(1)]);
  say('Innate immunity acts within minutes to hours. Adaptive immunity needs days, the first time.', t.row(2));
  say('Only adaptive immunity leaves memory cells.', t.row(3));
  say('The cells are phagocytes on one side, and B-cells and T-cells on the other.', t.row(4)); }

scene('Common mistake');
say('Lysosome and lysozyme are two different words.', wrong('\\text{lysosome} = \\text{lysozyme}'));
say('A lysosome is an organelle that contains digestive enzymes.', text('**Lysosome**: an organelle with digestive enzymes.'));
say('Lysozyme is one enzyme. It breaks down bacterial walls.', text('**Lysozyme**: one enzyme that breaks down bacterial walls.'));

exam('Based on Bac 2023, section 2, question a', 'Describe and explain three differences between innate and adaptive immunity. (7)', 'Exam question. Describe and explain three differences between innate and adaptive immunity.');
say('Give both sides each time, in one sentence with whereas.', text('Give **both sides** each time.'));
say('One: innate immunity is non-specific, whereas adaptive immunity acts on one specific antigen.', li('Innate is non-specific, **whereas** adaptive acts on one specific antigen.', 1));
say('Two: innate immunity acts within hours, whereas adaptive immunity needs days the first time, | because the few specific B-cells and T-cells must first divide.', li('Innate acts within hours, **whereas** adaptive needs days, because the few specific cells must first divide.', 2), null);
say('Three: innate immunity has no memory, whereas adaptive immunity leaves memory cells, | so the second response is faster.', li('Innate has no memory, **whereas** adaptive leaves memory cells, so the second response is faster.', 3), null);

exam('Based on Bac 2024, section 1, question e', 'Explain how phagocytes give an immediate, non-specific response. (4)', 'A second question. Explain how phagocytes give an immediate, non-specific response.');
say('One: phagocytes such as macrophages and neutrophils are already present.', li('Phagocytes (macrophages, neutrophils) are **already present**.', 1));
say('Two: they recognise a pathogen with receptor proteins on their surface.', li('They recognise a pathogen with **receptor proteins**.', 2));
say('Three: they enclose it in a vacuole. This is phagocytosis.', li('They enclose it in a vacuole: **phagocytosis**.', 3));
say('Four: enzymes from lysosomes destroy it.', li('Enzymes from **lysosomes** destroy it.', 4));

remember(['Remember. Innate immunity is fast and non-specific, and has no memory.', 'Innate: fast, **non-specific**, no memory.'], ['Adaptive immunity is slower at first, specific, and leaves memory cells.', 'Adaptive: slower at first, **specific**, memory.'], ['Phagocytosis: bind, enclose, digest, present antigen.', 'Phagocytosis: **bind, enclose, digest, present**.']);
