// Opens the built app on a phone-sized screen, walks every screen, and checks it works with the network off.
// Run: python3 build.py && node tools/test.js [folder for screenshots]
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path'), assert = require('assert');
const DIST = path.join(__dirname, '../dist'), shots = process.argv[2];
const TYPE = { html: 'text/html', js: 'text/javascript', png: 'image/png', webmanifest: 'application/manifest+json' };
const srv = http.createServer((q, r) => { const f = q.url.replace(/^\/biology\//, '').split('?')[0] || 'index.html'; try { const b = fs.readFileSync(path.join(DIST, f)); r.writeHead(200, { 'content-type': TYPE[f.split('.').pop()] }); r.end(b); } catch { r.writeHead(404); r.end(); } });
(async () => {
  await new Promise(r => srv.listen(0, r)); const URL = `http://localhost:${srv.address().port}/biology/`;
  const br = await chromium.launch(), errors = [];
  const make = async (w, scheme) => { const c = await br.newContext({ viewport: { width: w, height: 780 }, colorScheme: scheme, hasTouch: true, isMobile: true }); const p = await c.newPage(); p.on('pageerror', e => errors.push(e.message)); p.on('console', m => m.type() === 'error' && errors.push(m.text())); await p.goto(URL); return [c, p]; };
  const go = async (p, h) => { await p.evaluate(h => { location.hash = h; }, h); await p.waitForTimeout(15); };
  const D = await (async () => { const [c, p] = await make(360, 'light'); const d = await p.evaluate(() => D); await c.close(); return d; })();
  const bad = [];
  const check = async (p, where) => bad.push(...(await p.evaluate(() => { const out = [];
    if (document.documentElement.scrollWidth > innerWidth) out.push('page scrolls sideways');
    for (const e of document.querySelectorAll('.formula,.res .m,.scroll')) if (e.offsetParent && e.scrollWidth > e.clientWidth + 1) out.push(e.className + ' too wide: ' + e.textContent.slice(0, 50));
    for (const e of document.querySelectorAll('button,.btn,.list a,summary,#tabs a')) { const r = e.getBoundingClientRect(); if (e.offsetParent && r.height && r.height < 44) out.push('small target: ' + e.textContent.slice(0, 30) + r.height); }
    return out; })).map(x => where + ': ' + x));

  // 1. every screen, light and dark, at 360
  const screens = async scheme => { const [c, p] = await make(360, scheme);
    for (const h of ['learn', ...D.units.map(u => 'unit-' + u.id), 'videos', 'practise', 'exam', 'words', 'mistakes', 'essay', 'mockessay', ...D.mock.map(m => 'mock-' + m.id), 'lookup']) { await go(p, h);
      if (h.startsWith('mock-')) for (let i; (i = p.locator('.pt .btn:visible').first(), await i.count());) await i.click();
      await p.evaluate(() => document.querySelectorAll('details').forEach(d => { d.open = true; })); await check(p, h); if (shots) await p.screenshot({ path: `${shots}/${scheme}-${h}.png`, fullPage: true }); }
    await c.close(); };
  const pages = async units => { const [c, p] = await make(360, 'light'); for (const l of units.flatMap(u => u.les)) for (let i = 0; i < l.pages.length; i++) {
      await p.evaluate(([id, i]) => { S.at[id] = i; location.hash = ''; }, [l.id, i]); await p.waitForTimeout(5); await go(p, 'lesson-' + l.id); await check(p, `${l.id} page ${i + 1}`); }
    await c.close(); };
  const walks = Promise.all([screens('light'), screens('dark'), pages(D.units.slice(0, 3)), pages(D.units.slice(3))]);

  // 2. all lessons end to end: miss the first question of each once, everything else right
  const [ctx, p] = await make(390, 'light');
  const answer = async (q, right) => {
    if (q.o) { const k = q.o.findIndex(o => !!o[2] === right); await p.click(`.opt[data-k="${k}"]`); }
    else if (q.s) { if (!right) await p.click('.opt[data-k="1"]'); for (let k = 0; k < q.s.length; k++) await p.click(`.opt[data-k="${k}"]`); }
    else { await p.fill('.num input', right ? String(q.n).replace('.', ',') : '7777'); await p.click('.num .btn'); }
    const t = await p.textContent('.why'); assert(t.startsWith(right ? 'Correct' : 'Not quite'), q.id + ' ' + t); };
  for (const l of D.units.flatMap(u => u.les)) { await go(p, 'lesson-' + l.id);
    if (l === D.units[0].les[0]) { await p.click('#go'); await p.click('#go'); const t = await p.textContent('.page h3'); await p.reload(); assert.equal(await p.textContent('.page h3'), t, 'lesson must resume'); await p.click('#go'); for (let i = 3; i < l.pages.length; i++) await p.click('#go'); }
    else for (let i = 0; i < l.pages.length; i++) await p.click('#go');
    for (const [i, q] of l.qs.entries()) { await answer(q, i > 0); await p.click('#go'); }
    assert.match(await p.textContent('.page .note'), /One more try/); await answer(l.qs[0], true); await p.click('#go');
    assert.match(await p.textContent('.page'), new RegExp(`Lesson done.*${l.qs.length - 1} of ${l.qs.length}`)); }
  const st = await p.evaluate(() => ({ les: Object.keys(S.les).length, miss: Object.values(S.miss).map(m => Math.round((m.due - new Date().setHours(0, 0, 0, 0)) / 864e5)) }));
  assert.equal(st.les, 48); assert.equal(st.miss.length, 48); assert(st.miss.every(d => d === 1), 'a miss is due tomorrow');

  // 3. practise: the gaps, and a miss coming back in the session
  const gaps = await p.evaluate(() => { const c = CARDS[0], out = []; let now = Date.now(); for (let i = 0; i < 5; i++) { grade(c, 3, now); const s = S.cards[c.id]; const d = new Date(now); d.setHours(0, 0, 0, 0); out.push(Math.round((s.due - d) / 864e5)); now = s.due + 36e5; } delete S.cards[c.id]; save(); return out; });
  assert.deepEqual(gaps, [3, 7, 14, 30, 30]);
  await go(p, 'study'); const front = await p.textContent('.front'); await p.click('.foot .btn'); await p.click('.b1');
  let back = 0; for (let i = 0; i < 3; i++) { await p.click('.foot .btn'); await p.click('.b3'); if (await p.textContent('.front') === front) back = i + 1; } assert(back, 'a missed card returns in the session');
  await go(p, 'study-missed'); await p.waitForSelector('.ask');

  // 4. exam: opening and ticking marks, kept after a reload
  await go(p, 'mock-s1'); const pt = p.locator('.pt').first(); for (let i = 0; i < 7; i++) await pt.locator('.btn').click(); for (const c of await pt.locator('input').all()) await c.check();
  assert.match(await pt.locator('.score').textContent(), /6 of 6/); await p.reload(); assert.match(await pt.locator('.score').textContent(), /6 of 6/);
  await go(p, 'exam'); assert.match(await p.textContent('main'), /Total so far: 6 \/ 100/);

  // 5. look up, and the two tools
  await go(p, 'lookup'); await p.fill('#find', 'epitope'); assert(await p.locator('.res li:visible').count() > 0); await p.fill('#find', 'zzzz'); assert(await p.isVisible('#none'));
  const tools = await p.evaluate(() => [decode('TAC CGG AAT CCG ATT', false), decode('ATGGCCTTAGGCTAA', true), hw('aa', '1 in 2500'), hw('dom', '75 %'), hw('q', '1,5'), aa('AUG'), aa('GAG'), aa('GUG')]);
  assert.equal(tools[0].p, 'Met – Ala – Leu – Gly – Stop'); assert.equal(tools[1].p, tools[0].p); assert(Math.abs(tools[2].q - .02) < 1e-9 && Math.abs(tools[2].Aa - .0392) < 1e-9); assert(Math.abs(tools[3].q - .5) < 1e-9); assert.equal(tools[4], null); assert.deepEqual(tools.slice(5), ['Met', 'Glu', 'Val']);

  // 6. network off: reload, and the progress is still there
  await go(p, 'learn'); await p.evaluate(() => navigator.serviceWorker.ready); await p.waitForTimeout(300); await p.reload(); await walks; srv.closeAllConnections(); srv.close(); await ctx.setOffline(true);
  await p.reload(); assert.match(await p.textContent('main'), /All 48 lessons done/); await p.goto(URL + 'index.html#lookup'); assert.equal(await p.textContent('h1'), 'Look up');
  const caches_ = await p.evaluate(async () => { const k = await caches.keys(); return [k, (await (await caches.open(k[0])).keys()).length]; }); assert.equal(caches_[0].length, 1);
  const seen = errors.length, vid = D.units.flatMap(u => u.les).find(l => l.v); await go(p, 'lesson-' + vid.id); await p.click('#watch'); await p.waitForSelector('.page [data-ov=retry]'); assert.match(await p.textContent('.page [role=status]'), /no internet/); // a video that can't load says so
  await go(p, 'videos'); assert.match(await p.textContent('[data-offline]'), /Download all videos/); assert.equal(await p.locator('.list a').count(), D.units.flatMap(u => u.les).filter(l => l.v).length); await p.click('.list a'); await p.waitForSelector('.page [data-ov=retry]'); assert.match(await p.textContent('.page [role=status]'), /no internet/); errors.length = seen;
  await br.close();
  console.log([...new Set(bad)].join('\n')); console.log('script errors:', errors); console.log('cache', JSON.stringify(caches_)); assert(!errors.length && !bad.length); console.log('all checks passed');
})().catch(e => { console.error(e); process.exit(1); });
