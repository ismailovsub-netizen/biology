// accent #ff9cbd
// use bio.js
const E = Math.exp, sun = i => 25 * (1 - E(-i / 60)) - 7, shade = i => 12 * (1 - E(-i / 40)) - 3, c1 = -60 * Math.log(18 / 25), c2 = -40 * Math.log(9 / 12), f1 = x => 60 * Math.tanh(x / 38), f2 = x => 92 * Math.tanh(x / 58);
title('ATP production', 'Limiting factors');
{ const g = graph({ x: [0, 100], y: [0, 100], h: 260, bare: true, axes: false }); say('Limiting factors. | You will learn what limits the rate of photosynthesis, and how to read light curves.', g.fn(f1, 'f'), g.fn(f2, 'h')); }

scene('What a limiting factor is');
{ const g = graph({ x: [-8, 104], y: [-14, 104], h: 390, names: ['', ''] }), a = g.fn(f1, 'f', { a: 0, b: 100 }), d = g.dot(4, f1, '', { c: 'k' });
  say('This graph shows the rate of photosynthesis against light intensity.', [g.label(100, -9, 'light intensity', { c: 'm', at: 'w', cls: 'sm', gap: 0 }), g.label(2, 100, 'rate of photosynthesis', { c: 'm', at: 'e', cls: 'sm', gap: 0 }), a]);
  say('Here, more light gives a higher rate. | Light is the limiting factor.', [d, d.to({ x: 26 }, 2)], [g.label(30, 30, 'light limits', { c: 'g', at: 'e' })]);
  say('On the level part, the plateau, more light does not raise the rate. | Another factor is limiting.', d.to({ x: 90 }, 2.4), g.label(74, 68, 'another factor limits', { c: 'x', at: 'n', gap: 0 }));
  say('The limiting factor is the factor in shortest supply. It determines the rate.', text('**Limiting factor**: the factor in shortest supply. It determines the rate.'));
  say('If you increase it, the rate rises. If you increase another factor, the rate does not change.', text('Increase it: the rate rises. Increase another factor: no change.')); }
scene('Three factors');
{ const g = graph({ x: [-3, 53], y: [-14, 104], h: 270, names: ['', ''] }), a = g.fn(x => 90 * Math.tanh(x / 20), 'f', { a: 0, b: 52 }), b = g.fn(x => 90 * Math.tanh(x / 20), 'h', { a: 0, b: 52 }), ax = (t, c) => g.label(50, -8, t, { c, at: 'w', cls: 'sm', gap: 0 }), la = ax('light intensity', 'f'), lb = ax('CO₂ concentration', 'h');
  say('Three factors are important. | Light intensity: light is needed to make ATP and NADPH.', g.label(1, 100, 'rate', { c: 'm', at: 'e', cls: 'sm', gap: 0 }), [a, la, li('**Light intensity**: needed to make ATP and NADPH')]);
  say('Carbon dioxide concentration: rubisco uses it. | Air contains only about zero point zero four percent.', [a.off(), la.off(), after(.3, [b, lb]), li('**CO₂ concentration**: used by rubisco. Air has only about 0.04&nbsp;%')], null);
  say('Temperature: enzymes work faster when it is warm, | but they are denatured when it is too hot. Then the rate falls quickly.', [b.off(), lb.off(), g.fn(t => t < 0 ? NaN : 94 * E(-(((t - 30) / (t < 30 ? 17 : 6.5)) ** 2)), 'g', { a: 0, b: 48, d: 3.5 }), ax('temperature', 'g'), g.label(30, 9, 'optimum', { c: 'm', at: 'n', cls: 'sm', gap: 0 }), li('**Temperature**: enzymes work faster when warm, but are denatured when too hot')], g.label(38, 60, 'denatured', { c: 'x', at: 'e' })); }

const lc = h => graph({ x: [-22, 312], y: [-9.5, 21], h, xt: [100, 200, 300], yt: [-5, 5, 10, 15], names: ['', ''] });
scene('Reading a light curve');
{ const g = lc(400), a = g.fn(sun, 'f', { a: 0, b: 300 }), d = g.dot(0, sun, '', { c: 'k' });
  say('Now the y-axis shows the net uptake of carbon dioxide.', [g.label(306, -2.6, 'light intensity', { c: 'm', at: 'w', cls: 'sm', gap: 0 }), g.label(8, 20, 'net CO₂ uptake', { c: 'm', at: 'e', cls: 'sm', gap: 0 }), a]);
  say('Net uptake is the carbon dioxide used in photosynthesis minus the carbon dioxide released in respiration.', text('**Net CO₂ uptake** = CO₂ used in photosynthesis − CO₂ released in respiration'));
  say('In the dark, there is only respiration. The value is below zero.', [d, d.pulse(), g.label(14, -7, 'only respiration', { c: 'x', at: 'e', cls: 'sm' })]);
  say('Here the curve crosses zero. | Photosynthesis and respiration are equally fast. This is the compensation point.', [d.to({ x: c1 }, 1.4), g.label(30, -1.8, 'compensation point', { c: 'g', at: 'se', cls: 'sm', gap: 14 })], text('**Compensation point**: the light intensity at which photosynthesis and respiration are equally fast. Net uptake is 0.'));
  say('On the rising part, light is limiting. | On the plateau, another factor is limiting.', d.to({ x: 90 }, 1.6), d.to({ x: 285 }, 1.6)); }
scene('Sun and shade plants');
{ const g = lc(330), a = g.fn(sun, 'g', { a: 0, b: 300 }), b = g.fn(shade, '#79c0ff', { a: 0, b: 300 }), t = table([['', 'Sun plant', 'Shade plant'], ['Respiration', 'faster', 'slower'], ['Compensation point', 'higher', 'lower'], ['Maximum rate', 'higher', 'lower']], { board: 1, size: 20 });
  say('A sun plant and a shade plant have different curves.', [a, g.label(230, 14.6, 'sun plant', { c: 'g', cls: 'sm' }), after(.5, [b, g.label(230, 6.4, 'shade plant', { c: '#79c0ff', cls: 'sm' })]), t.in, t.row(0)]);
  say('The shade plant has slower respiration, so its curve starts closer to zero.', [t.row(1), g.dot(0, -7, '', { c: 'g' }), g.dot(0, -3, '', { c: '#79c0ff' })]);
  say('Its compensation point is lower.', [t.row(2), g.dot(c1, 0, '', { c: 'g' }), g.dot(c2, 0, '', { c: '#79c0ff' })]);
  say('Its maximum rate is lower too.', t.row(3));
  say('So in dim light the shade plant has the higher net uptake, | and in bright light the sun plant has the higher one.', [g.area(shade, sun, 0, 42, { c: '#79c0ff' })], g.area(sun, shade, 42, 300, { c: 'g', op: .22 })); }

scene('Common mistake');
say('Photosynthesis does not stop at the plateau.', wrong('\\text{Photosynthesis stops.}'));
say('The rate no longer rises. | Photosynthesis continues at the maximum rate for these conditions.', text('The **rate** no longer rises. Photosynthesis continues at its maximum for these conditions.'), null);
say('Always name the new limiting factor and say how you know.', text('Name the **new limiting factor** and say how you know.'));

scene('Exam question');
{ question('Pre-Bac style', 'Two light curves at 25&nbsp;°C: one with 0.04&nbsp;% CO₂, one with 0.4&nbsp;%. What limits the first on its plateau? Explain. (3)').el.style.opacity = 1; const g = graph({ x: [-6, 104], y: [-10, 104], h: 270, names: ['', ''] });
  say('Exam question. Two light curves are measured at twenty-five degrees. One has zero point zero four percent carbon dioxide, | the other zero point four percent. | What limits the first curve on its plateau? Explain.', [g.fn(f1, 'f', { a: 0, b: 100 }), g.label(99, 46, '0.04&nbsp;% CO₂', { c: 'f', at: 'w', cls: 'sm' })], [g.fn(f2, 'h', { a: 0, b: 100 }), g.label(99, 96, '0.4&nbsp;% CO₂', { c: 'h', at: 'w', cls: 'sm' })], g.dot(80, f1, '', { c: 'k' }));
  say('One: more light does not raise the rate there, so light is not limiting.', li('More light does not raise the rate: **light** is not limiting.', 1));
  say('Two: the temperature is the same for both, so it does not explain the difference.', li('The **temperature** is the same for both.', 2));
  say('Three: more carbon dioxide raises the plateau, so carbon dioxide was the limiting factor.', li('More CO₂ raises the plateau: **CO₂** was the limiting factor.', 3)); }

remember(['Remember. The limiting factor is in shortest supply and determines the rate.', '**Limiting factor**: in shortest supply, determines the rate.'], ['Rising part: light limits. Plateau: another factor limits.', 'Rising part: light. Plateau: **another factor**.'], ['At the compensation point, net uptake is zero.', '**Compensation point**: net CO₂ uptake = 0.']);
