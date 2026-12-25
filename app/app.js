const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const app = $('#app'), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const sw = (() => { try { return location.protocol === 'file:' ? null : navigator.serviceWorker; } catch { return null; } })();   // some embedded views forbid it
const D = JSON.parse($('#data').textContent), UNITS = D.units, CARDS = D.cards;

// ---- saved progress (this phone only). Never rename the key or an id: that would lose it.
const KEY = 'bio-app-v1';
let S = { les: {}, at: {}, cards: {}, miss: {}, ticks: {}, rub: {}, vid: {} }, canSave = true;
try { S = { ...S, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { canSave = false; }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { canSave = false; } };
navigator.storage?.persist?.();

const LES = UNITS.flatMap(u => u.les.map(l => Object.assign(l, { u })));
const QS = Object.fromEntries(LES.flatMap(l => l.qs.map(q => [q.id, q])));     // so a missed question can come back in Practise
const doneIn = u => u.les.filter(l => S.les[l.id]).length, topic = t => UNITS.find(u => u.id === t).name;

// ---- the picture: a gel with one lane per topic and one band per lesson. A band lights up when its lesson is done.
function gel(next, only) {
  return `<svg viewBox="0 0 360 178" aria-hidden="true">${UNITS.map((u, i) => { const x = 27 + i * 45;
    return `<g opacity="${only && only !== u ? .3 : 1}"><rect x="${x}" y="16" width="36" height="7" rx="2" fill="#00000059"/>${u.les.map((l, k) => {
      const y = 36 + (i * 7) % 13 + k * 15 + (k * k * (i + 2)) % 6;
      return `<rect class="band${S.les[l.id] ? '' : l === next ? ' next' : ' off'}" x="${x}" y="${y}" width="36" height="7" rx="2"/>`; }).join('')}</g>`; }).join('')}</svg>`;
}

// ---- practice: flashcards and missed lesson questions, spaced out in days
const GAP = [0, 3, 7, 14, 30, 30];              // days until the next look after 1, 2, 3, 4 right days in a row
const inDays = (now, n) => { const d = new Date(now); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + n); return +d; };
const open = t => UNITS.some(u => u.id === t && doneIn(u));
const isQ = c => !('a' in c), book = c => isQ(c) ? S.miss : S.cards, seen = c => book(c)[c.id], due = c => seen(c) && seen(c).due <= Date.now();
const missed = () => Object.keys(S.miss).map(id => QS[id]).filter(Boolean), toFix = () => missed().filter(z => !seen(z).box);
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function session(t) {                           // t: one topic, 'missed', or nothing for the daily mix
  if (t === 'missed') return shuffle(toFix().length ? toFix() : missed());
  const pool = CARDS.filter(c => t ? c.t === t : open(c.t));
  const q = [...[...pool, ...missed().filter(z => !t || z.t === t)].filter(due).sort((a, b) => seen(a).box - seen(b).box), ...shuffle(pool.filter(c => !seen(c))).slice(0, 10)];
  return q.length || !t ? q : shuffle([...pool]);
}
function grade(c, r, now = Date.now()) {        // r: 1 missed, 2 shaky, 3 right
  const s = book(c)[c.id] ||= { box: 0, due: 0 }, today = new Date(now).toDateString();
  if (r < 3) { if (r === 1) s.box = 0; s.due = inDays(now, 1); }
  else if (s.last !== today) { s.box = Math.min(5, s.box + 1); s.due = inDays(now, GAP[s.box]); }   // right after a miss today: still back tomorrow
  s.last = today; save();
}

// ---- screens
const row = (href, dot, name, sub, end = '') => `<li><a href="${href}">${dot}<span>${name}${sub ? `<small>${sub}</small>` : ''}</span><em>${end}</em></a></li>`;
const X = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>', BACK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';

function learn() {
  const next = LES.find(l => !S.les[l.id]), u = next?.u;
  const app1 = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  app.innerHTML = `<h1>Biology from zero</h1>
  <a class="hero" href="${next ? '#lesson-' + next.id : '#exam'}">${gel(next)}<div><small>${next ? `${u.name}, lesson ${u.les.indexOf(next) + 1} of ${u.les.length}, about ${next.min} min` : `All ${LES.length} lessons done`}</small><b>${next ? next.name : 'Now sit the mock paper'}</b><span class="btn">${!next ? 'Open exam practice' : S.at[next.id] ? 'Continue lesson' : 'Start lesson'}</span></div></a>
  <p class="note">Each band on the gel is a lesson. It lights up when you finish it.</p>
  <h2>Your course</h2><ul class="list">${UNITS.map(u => { const d = doneIn(u); return row('#unit-' + u.id, `<i class="dot ring" data-n="${d}" style="--p:${d / u.les.length * 100}%"></i>`, u.name, u.sub, `${d} of ${u.les.length}`); }).join('')}</ul>
  <p class="note" id="status"></p>${app1 || self !== top ? '' : `<details open><summary>Put this app on your Home Screen</summary><div class="sol"><p><b>iPhone:</b> open this page in Chrome or Safari, tap Share, then Add to Home Screen. Leave “Open as Web App” on if you see it.</p><p><b>Android:</b> open this page in Chrome, tap the ⋮ menu, then Add to Home screen or Install app.</p><p>Add it before you start: the Home Screen app can keep its own progress, separate from the browser’s.</p></div></details>`}`;
  const st = $('#status');
  st.textContent = canSave ? 'Your progress is saved on this phone.' : 'This browser is blocking storage, so your progress will be lost when you close the app.';
  sw?.ready.then(() => { if (canSave) st.textContent = 'Ready to use offline. Your progress is saved on this phone.'; });
}

function unit(u) {
  app.innerHTML = `<a class="back" href="#learn">Learn</a><div class="hero">${gel(u.les.find(l => !S.les[l.id]), u)}</div><h1>${u.name}</h1><p class="note">${u.sub}</p>
  <ul class="list">${u.les.map((l, i) => { const r = S.les[l.id]; return row('#lesson-' + l.id, `<i class="dot ${r ? 'done' : 'todo'}">${r ? '✓' : i + 1}</i>`, l.name, (r ? `${r.ok} of ${r.n} right first time` : `About ${l.min} min${S.at[l.id] ? ', started' : ''}`) + (l.v ? ', ▶ video' : '')); }).join('')}</ul>`;
}

const parse = s => { s = s.replace(/[%\s]/g, '').replace(',', '.').replace('−', '-'); return /^-?(\d+\.?\d*|\.\d+)$/.test(s) ? +s : NaN; };
function ask(page, z, head, done) {             // three kinds: pick one, type a number, tap in order
  const kind = z.o ? '' : z.s ? 'Tap the steps in the right order.' : `Type a number${z.unit ? ' in ' + z.unit : ''}. A comma or a point both work.`;
  const mix = z.o ? shuffle(z.o.map((_, k) => k)) : z.s && shuffle(z.s.map((_, k) => k));
  if (z.s && mix.every((k, i) => k === i)) mix.reverse();
  page.innerHTML = `<p class="note">${head}</p><p class="ask">${z.q}</p>${kind ? `<p class="note">${kind}</p>` : ''}<div class="${z.s ? 'steps' : ''}">${mix ? mix.map(k => `<button class="opt" data-k="${k}">${z.s ? '<em></em>' : ''}<span>${z.o ? z.o[k][0] : z.s[k]}</span></button>`).join('')
    : `<form class="num"><input type="text" inputmode="decimal" autocomplete="off" aria-label="Your answer">${z.unit ? `<b>${z.unit}</b>` : ''}<button class="btn">Check</button></form>`}</div><div class="why" aria-live="polite"></div>`;
  const why = $('.why', page);
  const end = (good, text) => { why.innerHTML = `<b>${good ? 'Correct' : 'Not quite. You will see this one again.'}</b>${text}`; done(good); why.scrollIntoView({ block: 'center', behavior: still ? 'auto' : 'smooth' }); };
  if (z.o) return $$('.opt', page).forEach(b => b.onclick = () => {
    const right = z.o.find(o => o[2]), mine = z.o[b.dataset.k];
    $$('.opt', page).forEach(o => { o.disabled = true; if (z.o[o.dataset.k][2]) o.classList.add('y'); });
    if (!mine[2]) b.classList.add('n');
    end(!!mine[2], mine[2] ? mine[1] : `<p>${mine[1]}</p><p><b>${right[0]}</b>${right[1]}</p>`);
  });
  if (z.s) { let at = 0, good = true;
    return $$('.opt', page).forEach(b => b.onclick = () => {
      $$('.n', page).forEach(o => o.classList.remove('n'));
      if (+b.dataset.k !== at) { good = false; b.classList.add('n'); return; }
      b.classList.add('y'); b.disabled = true; $('em', b).textContent = ++at;
      if (at === z.s.length) end(good, z.w);
    }); }
  $('form', page).onsubmit = e => { e.preventDefault();
    const box = $('input', page), v = parse(box.value);
    if (isNaN(v)) { why.textContent = 'Type a number, for example 0.25.'; return; }
    const good = Math.abs(v - z.n) <= z.tol + 1e-9;
    $('.num', page).classList.add(good ? 'y' : 'n'); box.disabled = true; $('form button', page).remove(); box.blur();
    end(good, good ? z.w : `<p>The answer is <b style="display:inline">${z.n}${z.unit ? ' ' + z.unit : ''}</b>.</p><p>${z.w}</p>`);
  };
}

const LVL = { pic: 'The idea', real: '', work: '', slip: 'Common mistake' };
const draw = ([k, t, b]) => `${k === 'slip' ? '<div class="slip">' : ''}${LVL[k] ? `<span class="lvl">${LVL[k]}</span>` : ''}<h3>${t}</h3><div${k === 'pic' ? ' class="pic"' : ''}>${b}</div>${k === 'slip' ? '</div>' : ''}`;
// the video needs internet; it isn't kept on the phone
function watch(l, box) {                        // box: the element that the video replaces
  box.outerHTML = `<video controls autoplay playsinline src="v/${l.id}.mp4" aria-label="Video: ${l.name}"><track kind="captions" srclang="en" label="English" src="v/${l.id}.vtt"></video>`;
  const v = $('main video');
  v.onerror = () => { v.outerHTML = '<p class="note" role="alert">The video needs internet. Connect and open it again.</p>'; };
  v.ontimeupdate = () => { if (!S.vid[l.id] && v.currentTime > v.duration * .9) { S.vid[l.id] = 1; save(); } };
}
const withVid = u => u.les.filter(l => l.v);
function videos() {
  const all = UNITS.flatMap(withVid);
  app.innerHTML = `<h1>Video lessons</h1><p class="note">${all.filter(l => S.vid[l.id]).length} of ${all.length} watched. The videos need internet.</p>${UNITS.filter(u => withVid(u).length).map(u => `<h2>${u.name}</h2>
  <ul class="list">${withVid(u).map(l => row('#video-' + l.id, `<i class="dot ${S.vid[l.id] ? 'done' : 'todo'}">${S.vid[l.id] ? '✓' : '▶'}</i>`, l.name, S.vid[l.id] ? 'Watched' : '', l.v)).join('')}</ul>`).join('')}`;
}
function video(l) {
  const all = UNITS.flatMap(withVid), nx = all[all.indexOf(l) + 1];
  app.innerHTML = `<a class="back" href="#videos">Videos</a><div class="page"><i></i></div><h2>${l.name}</h2><a class="btn soft" href="#lesson-${l.id}">Open the lesson</a>${nx ? `<a class="btn soft" href="#video-${nx.id}">Next video: ${nx.name}</a>` : ''}`;
  watch(l, $('.page i'));
}
function lesson(l) {
  const n = l.pages.length, steps = [...l.pages.map(p => ({ p })), ...l.qs.map(z => ({ z }))], total = steps.length;
  let i = Math.min(S.at[l.id] || 0, n), ok = 0, right = 0;    // reopening resumes at the page, or at the first question
  app.innerHTML = `<div class="top"><a href="#unit-${l.u.id}" aria-label="Close lesson">${X}</a><div class="meter"><i></i></div><button id="prev" aria-label="Previous page">${BACK}</button></div><div class="page"></div><div class="foot"><button class="btn" id="go">Continue</button></div>`;
  const page = $('.page'), go = $('#go'), prev = $('#prev'), bar = v => { $('.meter i').style.width = Math.min(100, v / total * 100) + '%'; };
  const show = () => {
    scrollTo(0, 0); bar(Math.min(i, n) + right);
    prev.style.visibility = i > 0 && i < n ? '' : 'hidden';
    if (i >= steps.length) return finish();
    S.at[l.id] = Math.min(i, n); save();
    const s = steps[i];
    go.hidden = !!s.z; go.textContent = i === n - 1 ? 'Quick questions' : 'Continue'; go.onclick = () => { i++; show(); };
    if (s.p) { page.innerHTML = (i ? '' : `<p class="note">${l.name}</p>${l.v ? `<button class="btn soft" id="watch">▶ Watch the video (${l.v})</button>` : ''}`) + draw(s.p); if (!i && l.v) $('#watch').onclick = e => watch(l, e.currentTarget); return; }
    ask(page, s.z, s.again ? 'One more try' : `Question ${i - n + 1} of ${l.qs.length}`, good => {
      if (good) { right++; if (!s.again) ok++; } else { grade(s.z, 1); steps.push({ z: s.z, again: true }); }
      bar(n + right); go.hidden = false; go.textContent = 'Continue'; go.focus({ preventScroll: true });
    });
  };
  function finish() {
    const fresh = !doneIn(l.u);
    S.les[l.id] = { ok, n: l.qs.length }; delete S.at[l.id]; save();
    const nx = LES[LES.indexOf(l) + 1];
    page.innerHTML = `<div class="hero">${gel(null, l.u)}<div><small>${l.name}</small><b>Lesson done</b></div></div><p><b>${ok} of ${l.qs.length}</b> right first time.${ok < l.qs.length ? ' The ones you missed come back in Practise tomorrow.' : ''}</p>${fresh ? `<p>The flashcards for ${l.u.name} are now in your daily practice.</p>` : ''}${nx ? `<a class="btn soft" href="#unit-${l.u.id}">Back to ${l.u.name}</a>` : ''}`;
    go.hidden = false; go.textContent = nx ? 'Next: ' + nx.name : 'Go to exam practice';
    go.onclick = () => { location.hash = nx ? 'lesson-' + nx.id : 'exam'; };
  }
  prev.onclick = () => { i--; show(); };
  show();
}

function practise() {
  const q = session(), d = q.filter(seen).length, fix = toFix().length;
  const pct = cs => Math.round(cs.filter(c => seen(c)?.box >= 4).length / cs.length * 100);
  app.innerHTML = `<h1>Practise</h1><div class="due">${q.length ? `<div class="big">${q.length}</div><p>${d} to review and ${q.length - d} new. Say or write each answer before you look.</p><a class="btn" href="#study">Study now</a>`
    : Object.keys(S.les).length ? '<h2 style="margin-top:0">Nothing due today</h2><p>Come back tomorrow, or choose something below to practise anyway.</p>'
    : '<h2 style="margin-top:0">Practice arrives as you learn</h2><p>Finish a lesson in a topic and its flashcards arrive here. Lesson questions you miss come here too.</p><a class="btn" href="#learn">Go to lessons</a>'}</div>
  ${missed().length ? `<h2>Missed</h2><ul class="list">${row('#study-missed', '<i class="dot todo">✗</i>', 'Missed questions', fix ? 'From your lessons' : 'All fixed, practise them again', fix ? fix + ' to fix' : '')}</ul>` : ''}
  <h2>By topic</h2><ul class="list">${UNITS.map(u => { const cs = CARDS.filter(c => c.t === u.id), p = pct(cs), w = [...cs, ...missed().filter(z => z.t === u.id)].filter(due).length; return row('#study-' + u.id, `<i class="dot ring" data-n="${p}" style="--p:${p}%"></i>`, u.name, `${cs.length} cards, ${p}% mastered`, w ? w + ' due' : ''); }).join('')}</ul>
  <p class="note">What you get right comes back after 3, 7, 14 and 30 days. A miss comes back in the same session and again tomorrow. Mastered means right four times in a row, on separate days.</p>`;
}

function study(t) {
  const q = session(t), size = q.length; let n = 0;
  if (!size) return location.replace('#practise');
  app.innerHTML = `<div class="top"><a href="#practise" aria-label="Close practice">${X}</a><div class="meter"><i></i></div><em></em></div><div class="page" aria-live="polite"></div><div class="foot"></div>`;
  const page = $('.page'), foot = $('.foot');
  const show = () => {
    scrollTo(0, 0);
    $('.meter i').style.width = n / (n + q.length || 1) * 100 + '%'; $('.top em').textContent = q.length ? q.length + ' left' : '';
    const c = q.shift(), next = again => { if (again) q.splice(Math.min(3, q.length), 0, c); else n++; show(); };
    if (!c) { page.innerHTML = `<h1>Session done</h1><p>You worked through ${size} ${size > 1 ? 'items' : 'item'}. Anything you missed or found shaky comes back tomorrow.</p>`; foot.innerHTML = '<a class="btn" href="#practise">Back to Practise</a>'; return; }
    foot.innerHTML = '';
    if (isQ(c)) return ask(page, c, `${topic(c.t)}, missed question`, good => {
      grade(c, good ? 3 : 1); foot.innerHTML = '<button class="btn">Continue</button>'; $('button', foot).onclick = () => next(!good); $('button', foot).focus({ preventScroll: true }); });
    page.innerHTML = `<p class="note">${topic(c.t)}</p><div class="flash"><div class="front">${c.q}</div></div>`;
    foot.innerHTML = '<button class="btn">Show answer</button>';
    $('button', foot).onclick = () => {
      $('.flash').insertAdjacentHTML('beforeend', `<div class="rear">${c.a}</div>`);
      foot.innerHTML = '<div class="three"><button class="btn b1">Missed<small>now and tomorrow</small></button><button class="btn b2">Shaky<small>tomorrow</small></button><button class="btn b3">Got it<small>later</small></button></div>';
      $$('button', foot).forEach((b, k) => b.onclick = () => { grade(c, k + 1); next(!k); });
    };
  };
  show();
}

// ---- exam
const parts = m => m.items.filter(i => i.q), T = (m, i) => S.ticks[`${m.id}-${i.q}`] || [];      // one 0 or 1 per opened mark
const got = (m, i) => Math.min(i.max, T(m, i).reduce((a, x) => a + x, 0)), marked = m => parts(m).filter(i => T(m, i).length === i.marks.length);
const points = m => marked(m).reduce((s, i) => s + got(m, i), 0);
const RUB = [['thesis', 'Thesis', 5, 'A clear answer to the statement, with a reason, in the introduction and again in the conclusion'], ['order', 'Organisation', 5, 'Introduction, linked sections, conclusion'], ['facts', 'Facts', 15, 'Precise facts from at least three topics, with a labelled diagram, graph or table'], ['write', 'Written communication', 5, 'Clear sentences, correct terms and units, in the whole paper']];
const TITLE = '“A change in a single DNA base can decide the fate of a whole population.”';
function exam() {
  const sum = D.mock.reduce((s, m) => s + points(m), 0) + RUB.reduce((s, r) => s + (S.rub[r[0]] || 0), 0), any = Object.keys(S.ticks).length + Object.keys(S.rub).length, e = RUB.reduce((s, r) => s + (S.rub[r[0]] || 0), 0);
  app.innerHTML = `<h1>Exam</h1><h2>Get every mark</h2><ul class="list">${row('#words', '<i class="dot todo">✓</i>', 'Command words', 'What each word in a question asks for')}${row('#mistakes', '<i class="dot todo">!</i>', 'Mistakes that cost marks', 'By topic')}${row('#essay', '<i class="dot todo">✎</i>', 'Essay method', 'Planning, links between topics, a model essay')}</ul>
  <h2>Mock paper 1</h2><p class="note">100 marks, 3 hours. Work on paper first. Then open the marks one at a time and tick each one that is in your written answer.</p>
  <ul class="list">${D.mock.map((m, k) => row('#mock-' + m.id, `<i class="dot todo">${k + 1}</i>`, m.name, marked(m).length ? `${marked(m).length} of ${parts(m).length} parts marked` : `${parts(m).length} parts, ${m.max} marks`, marked(m).length ? `${points(m)} / ${m.max}` : '')).join('')}${row('#mockessay', '<i class="dot todo">3</i>', 'Essay', '25 marks, and 5 for written communication', e ? e + ' / 30' : '')}</ul>
  ${any ? `<p><b>Total so far: ${sum} / 100</b></p><button class="btn soft" id="wipe">Clear my marks</button>` : ''}`;
  const w = $('#wipe');
  if (w) w.onclick = () => { if (w.dataset.sure) { S.ticks = {}; S.rub = {}; save(); exam(); } else { w.dataset.sure = 1; w.textContent = 'Tap again to clear all marks'; } };
}
const reader = (title, body, back = ['#exam', 'Exam']) => { app.innerHTML = `<a class="back" href="${back[0]}">${back[1]}</a><h1>${title}</h1><div class="doc">${body}</div>`; };
function mock(m) {
  reader(m.name, '<p class="note">The graphs and tables use simplified data made for practice.</p>' + m.items.map(i => i.q ? `<div class="pt" data-q="${i.q}"><div class="qtext"><div><b>${i.q[0]})</b> ${i.text}</div><b class="m">${i.max}</b></div><ul class="ms"></ul><p class="score"></p><button class="btn soft"></button></div>` : i.h).join('')
    + (m === D.mock[0] ? `<a class="btn" href="#mock-${D.mock[1].id}">Next section</a>` : '<a class="btn" href="#mockessay">Next: the essay</a>'));
  parts(m).forEach(i => {
    const pt = $(`[data-q="${i.q}"]`), b = $('.btn', pt), k = `${m.id}-${i.q}`, all = i.marks.length;
    const paint = () => { const t = T(m, i), full = t.length === all;
      $('.ms', pt).innerHTML = t.map((x, j) => `<li><label><span>${i.marks[j]}</span><input type="checkbox" ${x ? 'checked' : ''}></label></li>`).join('');
      $$('input', pt).forEach((c, j) => c.onchange = () => { t[j] = +c.checked; S.ticks[k] = t; save(); note(); });
      const note = () => { $('.score', pt).innerHTML = !t.length ? '' : full ? `You earned ${got(m, i)} of ${i.max}${all > i.max ? `. Any ${i.max} of these points give full marks.` : ''}` : 'Tick it if it is in your written answer.'; };
      note(); b.hidden = full; b.textContent = `Open mark ${t.length + 1} of ${all}`;
      if (full && i.tip && !$('.pit', pt)) pt.insertAdjacentHTML('beforeend', `<div class="pit">${i.tip}</div>`); };
    b.onclick = () => { S.ticks[k] = [...T(m, i), 0]; save(); paint(); };
    paint();
  });
}
function mockEssay() {
  reader('Essay', `<p class="ask">${TITLE}</p><p>Discuss this statement. Refer to at least three of these topics: protein synthesis and mutations, population genetics, evolution, the immune system, molecular techniques.</p><p class="note">Plan for 8 minutes, then write for about 40.</p>
  <details><summary>Open the plan when you have finished</summary><div class="sol">${D.essay.mockplan}</div></details>
  <h2>Mark it</h2><p class="note">Written communication counts for the whole paper.</p>${RUB.map(([k, n, max, d]) => `<div class="pt rub"><label for="r-${k}"><b>${n}</b><b><output></output> / ${max}</b></label><span class="note">${d}</span><input type="range" id="r-${k}" min="0" max="${max}" value="${S.rub[k] || 0}"></div>`).join('')}<a class="btn" href="#exam">See my total</a>`);
  RUB.forEach(([k]) => { const r = $('#r-' + k), out = $('output', r.parentNode); out.value = r.value; r.oninput = () => { out.value = r.value; S.rub[k] = +r.value; save(); }; });
}
function essay() {
  const E = D.essay;
  reader('Essay method', `<details open><summary>Plan it in 8 minutes</summary><div class="sol">${E.method}</div></details>
  <details><summary>Links between topics</summary><ul class="res">${E.links.map(([a, b]) => `<li><b class="h">${a}</b>${b}</li>`).join('')}</ul></details>
  <h2>Practise a plan</h2><p class="note">Plan each title on paper first, then open it.</p>${E.plans.map(([t, p]) => `<details><summary>${t}</summary><div class="sol">${p}</div></details>`).join('')}
  <h2>A model essay</h2><details><summary>“Vaccination protects the individual, but its real power lies in protecting the population.”</summary><div class="sol">${E.model}</div></details>`);
}
const list = (h, ps) => `<div class="card"><h4>${h}</h4><ul>${ps.map(p => `<li>${p}</li>`).join('')}</ul></div>`;

// ---- look up
const aa = c => D.n3[D.aa['UCAG'.indexOf(c[0]) * 16 + 'UCAG'.indexOf(c[1]) * 4 + 'UCAG'.indexOf(c[2])]];
function decode(raw, coding) {                  // DNA to mRNA and amino acids; a transcribed strand is typed 3' to 5'
  const s = raw.toUpperCase().replace(/[^A-Z]/g, '');
  if (!s) return null;
  if (/[^ACGT]/.test(s)) return { err: 'Use only the letters A, C, G and T.' };
  const m = coding ? s.replace(/T/g, 'U') : [...s].map(c => ({ A: 'U', T: 'A', G: 'C', C: 'G' })[c]).join('');
  const cod = m.match(/.{1,3}/g), out = [];
  for (const c of cod) { if (c.length < 3) break; out.push(aa(c)); if (out.at(-1) === 'Stop') break; }
  return { m: cod.join(' '), p: out.join(' – '), left: m.length % 3 };
}
function hw(kind, raw) {                        // from one known value to p, q and the three genotypes
  let v = raw.trim().replace(/,/g, '.'), n; const one = v.match(/^1 ?(?:in|\/) ?(\d[\d ]*)$/);
  n = one ? 1 / +one[1].replace(/ /g, '') : v.endsWith('%') ? parse(v) / 100 : parse(v);
  if (!(n >= 0 && n <= 1)) return null;
  const q = kind === 'aa' ? Math.sqrt(n) : kind === 'dom' ? Math.sqrt(1 - n) : kind === 'q' ? n : 1 - n, p = 1 - q;
  return { p, q, AA: p * p, Aa: 2 * p * q, aa: q * q };
}
function lookup() {
  const L = D.look, name = Object.fromEntries(UNITS.map(u => [u.id, u.short]));
  const G = [['Formulas', [...L.formulas.map(([f, u, w]) => `<div class="m">${f}</div><b class="h">${u}</b><small>${w}</small>`), ...L.equations.map(e => `<div class="m" style="font-size:1rem">${e}</div>`)]],
    ['Answer chains', L.chains.map(([h, s]) => `<b class="h">${h}</b><ol>${s.map(x => `<li>${x}</li>`).join('')}</ol>`)],
    ['Easily confused', L.pairs.map(([a, b]) => `<div class="two"><div>${a}</div><div>${b}</div></div>`)],
    ['Numbers worth marks', L.numbers.map(([a, b]) => `<b class="h">${a}</b>${b}`)],
    [`Words, ${L.terms.length} of them`, L.terms.map(([t, us, d]) => `<b class="h">${t}</b>${d} <small>${us.map(u => name[u]).join(', ')}</small>`)]];
  app.innerHTML = `<h1>Look up</h1><input type="search" id="find" placeholder="Search, for example epitope or 2pq" aria-label="Search words, formulas and answers"><div id="fl">${G.map(([h, li]) => `<details class="g"><summary>${h}</summary><ul class="res">${li.map(x => `<li>${x}</li>`).join('')}</ul></details>`).join('')}</div><p class="note" id="none" hidden>Nothing matches. Try one shorter word.</p>
  <div id="tools"><h2>Tools</h2><details><summary>Codon table</summary><div class="sol"><figure style="padding:0">${D.codons}</figure></div></details>
  <details><summary>Read a DNA sequence</summary><div class="sol"><div class="seg" id="strand"><button aria-pressed="true">Transcribed strand</button><button aria-pressed="false">Coding strand</button></div><label for="dna"></label><input type="text" id="dna" autocapitalize="characters" autocomplete="off" spellcheck="false" value="TAC CGG AAT CCG ATT"><div class="out" id="dna-out" aria-live="polite"></div></div></details>
  <details><summary>Hardy–Weinberg calculator</summary><div class="sol"><label for="hw-k">What do you know?</label><select id="hw-k"><option value="aa">Share with the recessive phenotype (q²)</option><option value="dom">Share with the dominant phenotype</option><option value="q">Frequency q of the recessive allele</option><option value="p">Frequency p of the dominant allele</option></select><label for="hw-v">Its value: 0.09, 9 % or 1 in 2500</label><input type="text" id="hw-v" autocomplete="off" value="1 in 2500"><div class="out" id="hw-out" aria-live="polite"></div></div></details></div>`;
  $('#find').oninput = e => {
    const words = e.target.value.toLowerCase().split(/\s+/).filter(Boolean); let any = false;
    $$('.g').forEach(g => { let hit = false;
      $$('.res>li', g).forEach(li => { li.txt ||= li.textContent.toLowerCase(); li.hidden = !words.every(w => li.txt.includes(w)); hit ||= !li.hidden; });
      g.hidden = !hit; g.open = hit && words.length > 0; any ||= hit; });
    $('#tools').hidden = words.length > 0; $('#none').hidden = any;
  };
  let coding = false;
  const dna = () => { const r = decode($('#dna').value, coding); $('label[for=dna]').textContent = coding ? "Type it from 5' to 3'" : "Type it from 3' to 5'";
    $('#dna-out').innerHTML = !r ? 'Type a sequence.' : r.err || `<b>mRNA</b> 5' <span class="mono">${r.m}</span> 3'<br><b>Amino acids</b> ${r.p || 'none yet'}${r.left ? '<br><small class="note">The last bases do not make a full codon.</small>' : ''}`; };
  $$('#strand button').forEach((b, i) => b.onclick = () => { coding = !!i; $$('#strand button').forEach(o => o.setAttribute('aria-pressed', o === b)); dna(); });
  $('#dna').oninput = dna; dna();
  const f = x => +x.toFixed(4), calc = () => { const r = hw($('#hw-k').value, $('#hw-v').value);
    $('#hw-out').innerHTML = r ? `<i>q</i> = ${f(r.q)}, &nbsp;<i>p</i> = ${f(r.p)}<br>AA: <i>p</i>² = ${f(r.AA)}<br>Aa: 2<i>pq</i> = ${f(r.Aa)}, which is ${+(r.Aa * 100).toFixed(2)} % carriers<br>aa: <i>q</i>² = ${f(r.aa)}` : 'Type a value between 0 and 1.'; };
  $('#hw-k').onchange = $('#hw-v').oninput = calc; calc();
}

// ---- routing: one hash per screen, so the phone's back gesture works
function route() {
  const h = location.hash.slice(1) || 'learn', a = h.split('-')[0], b = h.slice(a.length + 1);
  const u = UNITS.find(x => x.id === b), l = LES.find(x => x.id === b), m = D.mock.find(x => x.id === b);
  document.body.classList.toggle('player', (a === 'lesson' && !!l) || a === 'study' || a === 'video');
  if (a === 'unit' && u) unit(u); else if (a === 'videos') videos(); else if (a === 'video' && l?.v) video(l); else if (a === 'lesson' && l) lesson(l); else if (a === 'practise') practise(); else if (a === 'study') study(b === 'missed' || u ? b : '');
  else if (a === 'exam') exam(); else if (a === 'mock' && m) mock(m); else if (a === 'mockessay') mockEssay(); else if (a === 'essay') essay();
  else if (a === 'words') reader('Command words', `<ul class="res">${D.look.words.map(([w, d]) => `<li><b class="h">${w}</b>${d}</li>`).join('')}</ul>`);
  else if (a === 'mistakes') reader('Mistakes that cost marks', D.look.pitfalls.map(([t, p]) => list(t, p)).join(''));
  else if (a === 'lookup') lookup(); else learn();
  const tab = { practise: 'practise', study: 'practise', exam: 'exam', mock: 'exam', mockessay: 'exam', essay: 'exam', words: 'exam', mistakes: 'exam', lookup: 'lookup', videos: 'videos', video: 'videos' }[a] || 'learn';
  $$('#tabs a').forEach(x => x.hash === '#' + tab ? x.setAttribute('aria-current', 'page') : x.removeAttribute('aria-current'));
  scrollTo(0, 0); app.focus({ preventScroll: true });
}
addEventListener('hashchange', route);
route();
sw?.register('sw.js').catch(() => {});
