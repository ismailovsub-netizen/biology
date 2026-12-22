// Draws the icons: a small gel. Run: node tools/icons.js (needs Playwright)
const { chromium } = require('playwright');
const art = pad => { const s = 100 + 2 * pad, b = [[18, 20], [18, 44], [18, 72], [42, 30], [42, 56], [66, 20], [66, 48], [66, 64]];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-pad} ${-pad} ${s} ${s}" style="display:block;width:100vw;height:100vh"><rect x="${-pad}" y="${-pad}" width="${s}" height="${s}" fill="#3a1024"/>${b.map(([x, y], i) => `<rect x="${x - 2}" y="${y + 2}" width="20" height="9" rx="3" fill="${i === 4 ? '#fff' : '#ff8fb5'}"/>`).join('')}</svg>`; };
(async () => { const br = await chromium.launch();
  for (const [n, px, pad] of [['icon-180', 180, 0], ['icon-192', 192, 0], ['icon-512', 512, 0], ['icon-maskable', 512, 14]]) {
    const p = await br.newPage({ viewport: { width: px, height: px } }); await p.setContent(`<body style="margin:0">${art(pad)}`); await p.screenshot({ path: `${__dirname}/../icons/${n}.png` }); }
  await br.close(); })();
