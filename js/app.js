/* AWS Cloud Foundations revision app – vanilla JS, progress kept in localStorage */
(() => {
  "use strict";
  const $app = document.getElementById("app");
  const $back = document.getElementById("back");
  const LKEY = "awsmcq.v2";
  const L = "ABCDEFGH";
  const SEC_PER_Q = 80;

  /* ---------- data index ---------- */
  const Q = {};           // key -> question object
  const TOPIC = {};       // "m.t" -> {m, k, n, html, keys[]}
  let TOTAL = 0, TOPICS = 0;
  MODULES.forEach(m => {
    m.topicMap = {};
    m.topics.forEach(([k, n, html]) => {
      const t = { m: m.id, k, n, html, keys: [] };
      m.topicMap[k] = t; TOPIC[m.id + "." + k] = t; TOPICS++;
    });
    m.keys = m.qs.map((r, i) => {
      const key = m.id + "." + i;
      Q[key] = { key, m: m.id, i, t: r[0], q: r[1], o: r[2], a: Array.isArray(r[3]) ? r[3] : [r[3]], multi: Array.isArray(r[3]), e: r[4] };
      m.topicMap[r[0]].keys.push(key);
      TOTAL++;
      return key;
    });
  });
  const mod = id => MODULES.find(m => m.id === +id);

  /* ---------- state ---------- */
  const fresh = () => ({ a: {}, st: {}, pos: {}, read: {}, mock: null, weak: null, hist: [], last: null });
  let S;
  try { S = Object.assign(fresh(), JSON.parse(localStorage.getItem(LKEY)) || {}); } catch { S = fresh(); }
  const save = () => localStorage.setItem(LKEY, JSON.stringify(S));

  let salt = localStorage.getItem("awsmcq.salt");
  if (!salt) { salt = String(Math.random()).slice(2, 10); localStorage.setItem("awsmcq.salt", salt); }
  const permCache = {};
  function perm(key, n) {
    if (permCache[key]) return permCache[key];
    let h = 2166136261;
    for (const c of key + salt) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
    const rnd = () => { h += 0x6D2B79F5; let t = h; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    const o = [...Array(n).keys()];
    for (let i = n - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; }
    return (permCache[key] = o);
  }
  const shuffle = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const isRight = (q, p) => !!p && p.length === q.a.length && q.a.every(x => p.includes(x));

  /* ---------- progress / weak tracking ---------- */
  function record(key, ok) {
    const s = S.st[key] || (S.st[key] = { c: 0, w: 0, k: 0, l: 0 });
    if (ok) { s.c++; s.k = Math.max(0, s.k - 1); s.l = 1; } else { s.w++; s.k = 2; s.l = 0; }
  }
  // new = never attempted · weak = got wrong & not yet fixed (needs 2 correct in a row) · ok = mastered
  const status = key => { const s = S.st[key]; return !s ? "new" : s.k > 0 ? "weak" : "ok"; };
  function topicStatus(t) {
    if (!t.keys.length) return S.read[t.m + "." + t.k] ? "done" : "new";
    const st = t.keys.map(status);
    if (st.every(x => x === "ok")) return "done";
    if (st.includes("weak")) return "weak";
    return st.some(x => x !== "new") ? "part" : "new";
  }
  function modStats(m) {
    const r = { n: m.keys.length, ok: 0, weak: 0, seen: 0, tDone: 0, tN: m.topics.length };
    m.keys.forEach(k => { const s = status(k); if (s !== "new") r.seen++; if (s === "ok") r.ok++; if (s === "weak") r.weak++; });
    Object.values(m.topicMap).forEach(t => { if (topicStatus(t) === "done") r.tDone++; });
    return r;
  }
  const allStats = () => MODULES.reduce((a, m) => { const s = modStats(m); for (const k in s) a[k] = (a[k] || 0) + s[k]; return a; }, {});
  const weakKeys = () => Object.keys(Q).filter(k => status(k) === "weak");

  /* ---------- runner (one question at a time) ---------- */
  let SESS = null, timerId = null;
  const ansOf = (s, k) => s.kind === "module" ? S.a[k] : s.a[k];
  const setAns = (s, k, v) => { if (s.kind === "module") S.a[k] = v; else s.a[k] = v; };
  const revealed = (s, k) => s.mode === "exam" ? s.done : !!ansOf(s, k);

  function runnerView(s) {
    SESS = s;
    document.body.classList.add("running");
    s.i = Math.max(0, Math.min(s.i || 0, s.items.length - 1));
    const key = s.items[s.i], q = Q[key], m = mod(q.m), t = m.topicMap[q.t];
    const picked = ansOf(s, key) || [];
    const pend = (s.p && s.p[key]) || [];
    const rev = revealed(s, key);
    const order = perm(key, q.o.length);
    const answered = s.items.filter(k => ansOf(s, k)).length;
    const right = s.items.filter(k => revealed(s, k) && isRight(Q[k], ansOf(s, k))).length;
    const wrong = s.items.filter(k => revealed(s, k) && ansOf(s, k) && !isRight(Q[k], ansOf(s, k))).length;

    let opts = "";
    order.forEach((oi, d) => {
      let cls = "";
      if (rev) { if (q.a.includes(oi)) cls = "right"; else if (picked.includes(oi)) cls = "wrong"; }
      else if ((s.mode === "exam" ? picked : pend).includes(oi)) cls = "picked";
      opts += `<button class="opt ${cls}" data-o="${oi}" ${rev ? "disabled" : ""}><span class="k">${L[d]}</span><span class="ot">${esc(q.o[oi])}</span></button>`;
    });
    let fb = "";
    if (rev) {
      const ok = isRight(q, picked);
      const st = status(key);
      fb = `<div class="fb ${ok ? "ok" : "bad"}">
        <div class="fbh">${picked.length ? (ok ? "✓ Correct" : "✗ Incorrect") : "— Not answered"} <span>Answer: ${q.a.map(i => L[order.indexOf(i)]).sort().join(", ")}</span></div>
        <p>${esc(q.e)}</p>
        <div class="fbl"><a href="#/theory/${q.m}/${q.t}">📘 Theory: ${esc(t.n)}</a>${st === "weak" ? `<span class="chip weak">Added to weak list</span>` : ""}
        ${s.kind === "module" ? `<button class="linkbtn" id="retry">↺ Try again</button>` : ""}</div></div>`;
    } else if (q.multi && s.mode === "instant") {
      fb = `<button class="btn primary block" id="check" ${pend.length === q.a.length ? "" : "disabled"}>Check answer (${pend.length}/${q.a.length} selected)</button>`;
    } else if (q.multi) {
      fb = `<p class="hint">Select ${q.a.length} options.</p>`;
    }

    const last = s.i === s.items.length - 1;
    let nextLabel = "Next →";
    if (last) nextLabel = s.kind === "module" ? "Finish ✓" : s.done ? "Results" : s.mode === "exam" ? "Submit test" : "Finish ✓";
    else if (!rev && s.mode === "instant") nextLabel = "Skip →";

    let cells = "";
    s.items.forEach((k, n) => {
      const a = ansOf(s, k);
      let c = a ? (revealed(s, k) ? (isRight(Q[k], a) ? "ok" : "bad") : "ans") : "";
      cells += `<button class="cell ${c} ${n === s.i ? "cur" : ""}" data-go="${n}">${n + 1}</button>`;
    });

    $app.innerHTML = `<div class="run">
      <div class="runbar">
        <a class="x" href="${s.back}" aria-label="Exit">✕</a>
        <div class="rt"><b>${esc(s.title)}</b><small>Q ${s.i + 1} of ${s.items.length} · ${answered} answered${s.mode === "instant" || s.done ? ` · <span class="g">${right}✓</span> <span class="r">${wrong}✗</span>` : ""}</small></div>
        ${s.mode === "exam" && !s.done ? `<span class="timer" id="timer"></span>` : ""}
      </div>
      <div class="prog"><i style="width:${(answered / s.items.length) * 100}%"></i></div>
      <article class="qcard" id="qcard">
        <div class="chips"><a class="chip" href="#/theory/${q.m}/${q.t}">M${q.m} · ${esc(t.n)}</a>${q.multi ? `<span class="chip multi">Choose ${q.a.length}</span>` : ""}${s.weakSet && s.weakSet.includes(key) ? `<span class="chip weak">From your mistakes</span>` : ""}</div>
        <h2 class="qt">${esc(q.q)}</h2>
        <div class="opts">${opts}</div>
        ${fb}
      </article>
      <details class="map"><summary>Question map</summary><div class="cells">${cells}</div>
        ${s.mode === "exam" && !s.done ? `<button class="btn block" id="submit">Submit test now</button>` : ""}</details>
      <div class="navrow"><button class="btn" id="prev" ${s.i === 0 ? "disabled" : ""}>← Prev</button><button class="btn primary" id="next">${nextLabel}</button></div>
    </div>`;

    if (s.kind === "module") { S.pos[q.m] = s.i; S.last = { m: q.m, i: s.i }; }
    save();
    startTimer(s);
    const card = document.getElementById("qcard");
    let x0 = null, y0 = null;
    card.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    card.addEventListener("touchend", e => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
      if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.5) move(dx < 0 ? 1 : -1, true);
    });
  }

  function pick(oi) {
    const s = SESS, key = s.items[s.i], q = Q[key];
    if (revealed(s, key)) return;
    if (s.mode === "exam") {
      let p = (ansOf(s, key) || []).slice();
      if (q.multi) { const at = p.indexOf(oi); if (at >= 0) p.splice(at, 1); else if (p.length < q.a.length) p.push(oi); }
      else p = [oi];
      setAns(s, key, p.length ? p : undefined);
    } else if (q.multi) {
      s.p = s.p || {};
      const p = s.p[key] || (s.p[key] = []);
      const at = p.indexOf(oi); if (at >= 0) p.splice(at, 1); else if (p.length < q.a.length) p.push(oi);
    } else { commit(key, [oi]); }
    rerun();
  }
  function commit(key, p) {
    const s = SESS; setAns(s, key, p); record(key, isRight(Q[key], p));
    if (s.p) delete s.p[key];
  }
  function move(d, swipe) {
    const s = SESS;
    if (d > 0 && s.i === s.items.length - 1) { if (!swipe) finish(); return; }
    s.i = Math.max(0, Math.min(s.items.length - 1, s.i + d));
    rerun(); scrollTo(0, 0);
  }
  function finish() {
    const s = SESS;
    if (s.kind === "module") { save(); return go(`#/m/${mod(Q[s.items[0]].m).id}`); }
    if (s.done) return go(`#/${s.kind}/result`);
    if (s.mode === "exam") {
      const un = s.items.filter(k => !ansOf(s, k)).length;
      if (un && !confirm(`${un} question(s) unanswered. Submit anyway?`)) return;
      s.items.forEach(k => record(k, isRight(Q[k], s.a[k])));
    } else {
      const un = s.items.filter(k => !ansOf(s, k)).length;
      if (un && !confirm(`${un} question(s) skipped. Finish and see results?`)) return;
    }
    gradeAndClose(s);
  }
  function gradeAndClose(s) {
    s.done = true; s.finished = Date.now(); s.i = 0;
    s.score = s.items.filter(k => isRight(Q[k], s.a[k])).length;
    if (s.kind === "mock") S.hist.unshift({ d: s.finished, n: s.items.length, c: s.score, mode: s.mode });
    S.hist = S.hist.slice(0, 20);
    save(); go(`#/${s.kind}/result`);
  }
  function startTimer(s) {
    clearInterval(timerId);
    if (s.mode !== "exam" || s.done || !s.end) return;
    const tick = () => {
      const el = document.getElementById("timer"); const left = Math.max(0, s.end - Date.now());
      if (el) { const mm = Math.floor(left / 60000), ss = Math.floor(left / 1000) % 60; el.textContent = `⏱ ${mm}:${String(ss).padStart(2, "0")}`; el.classList.toggle("low", left < 120000); }
      if (left <= 0) { clearInterval(timerId); alert("Time is up! Submitting your test."); s.items.forEach(k => record(k, isRight(Q[k], s.a[k]))); gradeAndClose(s); }
    };
    tick(); timerId = setInterval(tick, 1000);
  }
  const rerun = () => runnerView(SESS);

  $app.addEventListener("click", e => {
    if (!document.body.classList.contains("running") || !SESS) return;
    const o = e.target.closest(".opt"); if (o && !o.disabled) return pick(+o.dataset.o);
    const c = e.target.closest("[data-go]"); if (c) { SESS.i = +c.dataset.go; rerun(); return scrollTo(0, 0); }
    const id = e.target.closest("button") && e.target.closest("button").id;
    if (id === "check") { const k = SESS.items[SESS.i]; commit(k, SESS.p[k].slice()); rerun(); }
    else if (id === "retry") { delete S.a[SESS.items[SESS.i]]; rerun(); }
    else if (id === "next") move(1);
    else if (id === "prev") move(-1);
    else if (id === "submit") finish();
  });
  document.addEventListener("keydown", e => {
    if (!document.body.classList.contains("running") || !SESS || e.target.matches("input,textarea")) return;
    const k = e.key.toLowerCase();
    const idx = "12345".indexOf(k) >= 0 ? "12345".indexOf(k) : "abcde".indexOf(k);
    if (idx >= 0) { const b = $app.querySelectorAll(".opt")[idx]; if (b && !b.disabled) pick(+b.dataset.o); }
    else if (k === "arrowright" || k === "enter") { const c = document.getElementById("check"); if (k === "enter" && c && !c.disabled) c.click(); else move(1); }
    else if (k === "arrowleft") move(-1);
  });

  /* ---------- views ---------- */
  const pct = (a, b) => b ? Math.round(a / b * 100) : 0;
  const ring = (p, label) => `<div class="ring" style="--p:${p}"><div><b>${p}%</b><small>${label}</small></div></div>`;
  const icon = st => ({ done: "✅", weak: "⚠️", part: "◐", new: "○" }[st]);

  function home() {
    const a = allStats(), wk = weakKeys().length;
    const ready = pct(a.ok, TOTAL);
    let cont = "";
    if (S.last && mod(S.last.m)) cont = `<a class="btn primary block" href="#/m/${S.last.m}/q/${S.last.i + 1}">▶ Continue Module ${S.last.m} · Q${S.last.i + 1}</a>`;
    else cont = `<a class="btn primary block" href="#/m/1/q">▶ Start with Module 1</a>`;
    let h = `<section class="hero">
      <div class="hero-row">${ring(ready, "ready")}
        <div><h1>AWS Cloud Foundations</h1><p>CSE3015 revision · ${MODULES.length} modules · ${TOTAL} MCQs</p>
        <ul class="kv"><li><b>${a.tDone}/${TOPICS}</b> syllabus topics complete</li><li><b>${a.ok}</b> questions mastered</li><li><b>${wk}</b> weak questions to fix</li></ul></div></div>
      ${cont}
    </section>
    <div class="actions">
      <a class="act" href="#/weak"><span>⚠️</span><b>Weak questions</b><small>${wk ? wk + " to fix" : "none yet"}</small></a>
      <a class="act" href="#/mock"><span>⏱️</span><b>Mock test</b><small>${S.hist[0] ? "last: " + pct(S.hist[0].c, S.hist[0].n) + "%" : "mixes in your mistakes"}</small></a>
      <a class="act" href="#/theory"><span>📘</span><b>Theory handbook</b><small>all notes, searchable</small></a>
      <a class="act" href="#/cmp"><span>🔀</span><b>Confusion busters</b><small>similar topics compared</small></a>
    </div>
    <h2>Syllabus</h2><div class="mods">`;
    MODULES.forEach(m => {
      const s = modStats(m);
      const dots = m.topics.map(([k]) => `<i class="d ${topicStatus(m.topicMap[k])}"></i>`).join("");
      h += `<a class="mod" href="#/m/${m.id}"><div class="num">${m.id}</div>
        <div class="body"><div class="t">${esc(m.title)}</div>
        <div class="dots">${dots}</div>
        <div class="bar"><i style="width:${pct(s.ok, s.n)}%"></i><i class="w" style="width:${pct(s.weak, s.n)}%"></i></div>
        <div class="meta">${s.tDone}/${s.tN} topics · ${s.ok}/${s.n} mastered${s.weak ? ` · <span class="r">${s.weak} weak</span>` : ""}</div></div></a>`;
    });
    h += `</div>`;
    if (S.hist.length) {
      h += `<h2>Mock test history</h2><div class="hist">` + S.hist.slice(0, 6).map(x =>
        `<div><b class="${pct(x.c, x.n) >= 70 ? "g" : "r"}">${pct(x.c, x.n)}%</b><small>${x.c}/${x.n} · ${x.mode === "exam" ? "exam" : "practice"} · ${new Date(x.d).toLocaleDateString()}</small></div>`).join("") + `</div>`;
    }
    h += `<footer>Questions are written for this syllabus, partly adapted from public CLF-C02 practice sets (CertSafari, Whizlabs, Educative) and checked against AWS documentation.<br>
      <a href="#/materials">Study material (official PDFs)</a> · <a href="#" id="resetAll">Reset all progress</a></footer>`;
    $app.innerHTML = h;
    document.getElementById("resetAll").onclick = e => { e.preventDefault(); if (confirm("Erase ALL progress, weak list and mock history?")) { S = fresh(); save(); home(); } };
  }

  function moduleView(id) {
    const m = mod(id); if (!m) return go("#/");
    const s = modStats(m);
    const firstOpen = m.keys.findIndex(k => !S.a[k]);
    const resume = S.pos[m.id] != null ? S.pos[m.id] : Math.max(0, firstOpen);
    let h = `<div class="pill">Module ${m.id} of ${MODULES.length}</div><h1>${esc(m.title)}</h1><p class="muted">${esc(m.short)}</p>
      <div class="mhead">${ring(pct(s.ok, s.n), "mastered")}
        <div class="mbtns"><a class="btn primary" href="#/m/${m.id}/q/${resume + 1}">▶ ${s.seen ? "Continue · Q" + (resume + 1) : "Start practice"}</a>
        <a class="btn" href="#/theory/${m.id}">📘 Read theory</a>
        ${s.weak ? `<a class="btn" href="#/weak/run/${m.id}">⚠️ Fix ${s.weak} weak</a>` : ""}</div></div>
      <h2>Syllabus checklist <small class="muted">${s.tDone}/${s.tN} topics</small></h2><div class="topics">`;
    m.topics.forEach(([k, n]) => {
      const t = m.topicMap[k], st = topicStatus(t);
      const ok = t.keys.filter(x => status(x) === "ok").length;
      const firstQ = t.keys.length ? Q[t.keys[0]].i + 1 : 0;
      h += `<div class="trow ${st}"><span class="ti">${icon(st)}</span>
        <a class="tn" href="#/theory/${m.id}/${k}">${esc(n)}${S.read[m.id + "." + k] ? ` <span class="rd">read</span>` : ""}</a>
        ${t.keys.length ? `<a class="tq" href="#/m/${m.id}/q/${firstQ}">${ok}/${t.keys.length} Q</a>` : `<span class="tq muted">theory</span>`}</div>`;
    });
    h += `</div><p class="legend">✅ mastered · ◐ in progress · ⚠️ has weak questions · ○ not started. A question counts as mastered once you answer it correctly. If you get it wrong, you have to get it right twice more.</p>
      <div class="row">${mod(m.id - 1) ? `<a class="btn" href="#/m/${m.id - 1}">← Module ${m.id - 1}</a>` : ""}${mod(m.id + 1) ? `<a class="btn" href="#/m/${m.id + 1}">Module ${m.id + 1} →</a>` : ""}
      <button class="btn ghost-d" id="resetMod">↺ Clear my answers</button></div>`;
    $app.innerHTML = h;
    document.getElementById("resetMod").onclick = () => {
      if (!confirm("Clear the answers you've selected in this module? (Mastery and weak tracking are kept.)")) return;
      m.keys.forEach(k => delete S.a[k]); delete S.pos[m.id]; save(); moduleView(id);
    };
  }

  function moduleRun(id, n) {
    const m = mod(id); if (!m) return go("#/");
    runnerView({ kind: "module", title: `M${m.id} · ${m.title}`, items: m.keys, i: (n ? n - 1 : (S.pos[m.id] || 0)), mode: "instant", back: `#/m/${m.id}`, p: {} });
  }

  /* ---- weak ---- */
  function weakView() {
    const wk = weakKeys();
    let h = `<h1>Weak questions</h1><p class="muted">Questions you got wrong. Each one leaves this list after you answer it correctly twice. They're also mixed into every mock test.</p>`;
    if (!wk.length) { $app.innerHTML = h + `<div class="empty">🎯 Nothing here yet.<br>Practise some modules. Any question you miss will show up here.</div>`; return; }
    h += `<a class="btn primary block" href="#/weak/run">▶ Practise all ${wk.length} weak questions</a><div class="wlist">`;
    MODULES.forEach(m => {
      const ks = wk.filter(k => Q[k].m === m.id); if (!ks.length) return;
      h += `<h2>M${m.id} · ${esc(m.title)} <a class="small" href="#/weak/run/${m.id}">practise ${ks.length} →</a></h2>`;
      ks.forEach(k => {
        const q = Q[k], st = S.st[k];
        h += `<details class="wq"><summary><span>${esc(q.q)}</span><small>✗ ${st.w} · ✓ ${st.c}</small></summary>
          <p class="ans">✔ ${q.a.map(i => esc(q.o[i])).join("<br>✔ ")}</p><p>${esc(q.e)}</p>
          <a href="#/theory/${q.m}/${q.t}">📘 ${esc(TOPIC[q.m + "." + q.t].n)}</a></details>`;
      });
    });
    $app.innerHTML = h + `</div>`;
  }
  function weakRun(mid) {
    let ks = weakKeys(); if (mid) ks = ks.filter(k => Q[k].m === +mid);
    if (!ks.length) return go("#/weak", true);
    const same = S.weak && !S.weak.done && S.weak.mid === (mid || null) && S.weak.items.every(k => Q[k]);
    if (!same) { S.weak = { kind: "weak", mid: mid || null, title: mid ? `Weak questions · M${mid}` : "Weak questions", items: shuffle(ks), a: {}, i: 0, mode: "instant", back: "#/weak", p: {} }; save(); }
    runnerView(S.weak);
  }

  /* ---- mock ---- */
  let mockCfg = { n: 30, mode: "instant", mods: MODULES.map(m => m.id) };
  function mockView() {
    const cur = S.mock;
    let h = `<h1>Mock test</h1><p class="muted">Random questions from the modules you choose. Your <b>weak questions are added first</b> (up to half the test), then questions you haven't seen yet.</p>`;
    if (cur && !cur.done && cur.items.every(k => Q[k])) {
      const ans = cur.items.filter(k => cur.a[k]).length;
      h += `<div class="card"><b>Test in progress</b><p class="muted small">${ans}/${cur.items.length} answered · ${cur.mode === "exam" ? "exam mode" : "practice mode"}</p>
        <div class="row"><a class="btn primary" href="#/mock/run">Resume</a><button class="btn" id="discard">Discard</button></div></div>`;
    }
    const wkSel = weakKeys().filter(k => mockCfg.mods.includes(Q[k].m)).length;
    h += `<div class="card"><b>Number of questions</b><div class="seg" id="segN">${[15, 30, 50, 65].map(n => `<button data-n="${n}" class="${mockCfg.n === n ? "on" : ""}">${n}</button>`).join("")}</div>
      <b>Mode</b><div class="seg" id="segM"><button data-m="instant" class="${mockCfg.mode === "instant" ? "on" : ""}">Practice<br><small>answer shown after each Q</small></button><button data-m="exam" class="${mockCfg.mode === "exam" ? "on" : ""}">Exam<br><small>timed, results at end</small></button></div>
      <b>Modules</b> <a href="#" id="allMods" class="small">all</a> · <a href="#" id="noMods" class="small">none</a>
      <div class="mchips">${MODULES.map(m => `<button data-mod="${m.id}" class="${mockCfg.mods.includes(m.id) ? "on" : ""}" title="${esc(m.title)}">M${m.id}</button>`).join("")}</div>
      <p class="small muted">${wkSel} weak question(s) in your selection${mockCfg.mode === "exam" ? ` · time limit ${Math.round(mockCfg.n * SEC_PER_Q / 60)} min` : ""}.</p>
      <button class="btn primary block" id="startMock" ${mockCfg.mods.length ? "" : "disabled"}>Start mock test</button></div>`;
    $app.innerHTML = h;
    const re = () => mockView();
    $app.querySelectorAll("#segN button").forEach(b => b.onclick = () => { mockCfg.n = +b.dataset.n; re(); });
    $app.querySelectorAll("#segM button").forEach(b => b.onclick = () => { mockCfg.mode = b.dataset.m; re(); });
    $app.querySelectorAll(".mchips button").forEach(b => b.onclick = () => { const id = +b.dataset.mod; const at = mockCfg.mods.indexOf(id); if (at >= 0) mockCfg.mods.splice(at, 1); else mockCfg.mods.push(id); re(); });
    document.getElementById("allMods").onclick = e => { e.preventDefault(); mockCfg.mods = MODULES.map(m => m.id); re(); };
    document.getElementById("noMods").onclick = e => { e.preventDefault(); mockCfg.mods = []; re(); };
    const d = document.getElementById("discard"); if (d) d.onclick = () => { if (confirm("Discard the test in progress?")) { S.mock = null; save(); re(); } };
    document.getElementById("startMock").onclick = () => {
      if (S.mock && !S.mock.done && !confirm("Replace the test in progress?")) return;
      const pool = Object.keys(Q).filter(k => mockCfg.mods.includes(Q[k].m));
      const n = Math.min(mockCfg.n, pool.length);
      const weak = shuffle(pool.filter(k => status(k) === "weak")).slice(0, Math.ceil(n / 2));
      const rest = pool.filter(k => !weak.includes(k));
      const fill = [...shuffle(rest.filter(k => status(k) === "new")), ...shuffle(rest.filter(k => status(k) !== "new"))].slice(0, n - weak.length);
      S.mock = { kind: "mock", title: mockCfg.mode === "exam" ? "Mock exam" : "Mock test", items: shuffle([...weak, ...fill]), weakSet: weak, a: {}, i: 0, mode: mockCfg.mode,
        back: "#/mock", started: Date.now(), end: mockCfg.mode === "exam" ? Date.now() + n * SEC_PER_Q * 1000 : null, p: {} };
      save(); go("#/mock/run");
    };
  }
  function sessRun(kind) {
    const s = S[kind];
    if (!s || !s.items.every(k => Q[k])) return go("#/" + kind, true);
    if (s.mode === "exam" && !s.done && s.end && Date.now() > s.end) { s.items.forEach(k => record(k, isRight(Q[k], s.a[k]))); return gradeAndClose(s); }
    runnerView(s);
  }
  function resultView(kind) {
    const s = S[kind];
    if (!s || !s.done) return go("#/" + kind, true);
    const n = s.items.length, c = s.score, p = pct(c, n);
    const byM = {};
    s.items.forEach(k => { const m = Q[k].m; byM[m] = byM[m] || { n: 0, c: 0 }; byM[m].n++; if (isRight(Q[k], s.a[k])) byM[m].c++; });
    const wrongTopics = {};
    s.items.forEach(k => { if (!isRight(Q[k], s.a[k])) { const t = Q[k].m + "." + Q[k].t; wrongTopics[t] = (wrongTopics[t] || 0) + 1; } });
    const mins = s.finished && s.started ? Math.round((s.finished - s.started) / 60000) : null;
    let h = `<div class="result">${ring(p, "score")}<h1>${p >= 70 ? "Pass 🎉" : "Keep revising"}</h1>
      <p class="muted">${c} / ${n} correct${mins != null ? ` · ${mins} min` : ""} · 70% is the target</p>
      <div class="row center"><a class="btn primary" href="#/${kind}/${kind === "weak" ? "review" : "run"}">🔍 Review answers</a>${kind === "mock" ? `<button class="btn" id="again">↻ New test</button>` : `<a class="btn" href="#/weak">Weak list</a>`}</div></div>
      <h2>By module</h2><div class="bym">`;
    Object.keys(byM).sort((a, b) => a - b).forEach(m => {
      const x = byM[m], pp = pct(x.c, x.n);
      h += `<a href="#/m/${m}"><span>M${m}</span><div class="bar"><i class="${pp >= 70 ? "" : "lo"}" style="width:${pp}%"></i></div><b>${x.c}/${x.n}</b></a>`;
    });
    h += `</div>`;
    const wt = Object.keys(wrongTopics).sort((a, b) => wrongTopics[b] - wrongTopics[a]);
    if (wt.length) {
      h += `<h2>Revise these topics</h2><div class="topics">` + wt.map(t => `<div class="trow weak"><span class="ti">⚠️</span><a class="tn" href="#/theory/${t.replace(".", "/")}">M${TOPIC[t].m} · ${esc(TOPIC[t].n)}</a><span class="tq">${wrongTopics[t]} wrong</span></div>`).join("") + `</div>
        <a class="btn block" href="#/weak/run">⚠️ Practise all weak questions</a>`;
    }
    $app.innerHTML = h;
    const ag = document.getElementById("again"); if (ag) ag.onclick = () => { S.mock = null; save(); go("#/mock"); };
  }

  /* ---- theory ---- */
  const strip = h => h.replace(/<[^>]+>/g, " ").replace(/&[a-z]+;/g, " ").replace(/\s+/g, " ");
  function theoryIndex() {
    let h = `<h1>Theory handbook</h1><p class="muted">Every fact the MCQs test, organised by syllabus topic, plus side-by-side comparisons of topics that are easy to confuse.</p>
      <input id="search" class="search" type="search" placeholder="Search notes… e.g. Glacier, Spot, CAF" autocomplete="off">
      <div id="results"></div><div id="idx">
      <h2>Module notes</h2><div class="mods">`;
    MODULES.forEach(m => {
      const read = m.topics.filter(([k]) => S.read[m.id + "." + k]).length;
      h += `<a class="mod" href="#/theory/${m.id}"><div class="num">${m.id}</div><div class="body"><div class="t">${esc(m.title)}</div>
        <div class="meta">${m.topics.length} topics · ${read} marked read</div></div></a>`;
    });
    h += `</div><h2>🔀 Confusion busters</h2><div class="cmplist">` + COMPARE.map(([k, t]) => `<a href="#/cmp/${k}">${esc(t)}</a>`).join("") + `</div>
      <p><a class="btn block" href="#/materials">📄 Official study material (PDFs)</a></p></div>`;
    $app.innerHTML = h;
    const inp = document.getElementById("search");
    inp.oninput = () => {
      const q = inp.value.trim().toLowerCase();
      document.getElementById("idx").hidden = !!q;
      if (!q) return (document.getElementById("results").innerHTML = "");
      const hits = [];
      MODULES.forEach(m => m.topics.forEach(([k, n, html]) => { const txt = strip(html); const at = (n + " " + txt).toLowerCase().indexOf(q); if (at >= 0) hits.push([`#/theory/${m.id}/${k}`, `M${m.id} · ${n}`, txt, q]); }));
      COMPARE.forEach(([k, t, html]) => { const txt = strip(html); if ((t + " " + txt).toLowerCase().includes(q)) hits.push([`#/cmp/${k}`, `🔀 ${t}`, txt, q]); });
      document.getElementById("results").innerHTML = hits.length ? hits.slice(0, 40).map(([href, t, txt]) => {
        const at = txt.toLowerCase().indexOf(q); const snip = at >= 0 ? "…" + esc(txt.slice(Math.max(0, at - 50), at + 90)) + "…" : "";
        return `<a class="hit" href="${href}"><b>${esc(t)}</b><small>${snip}</small></a>`;
      }).join("") : `<div class="empty">No matches.</div>`;
    };
  }
  function theoryModule(id, topic) {
    const m = mod(id); if (!m) return go("#/theory");
    let h = `<div class="pill">Module ${m.id} notes</div><h1>${esc(m.title)}</h1>
      <div class="toc">${m.topics.map(([k, n]) => `<a href="#/theory/${m.id}/${k}" class="${S.read[m.id + "." + k] ? "rd" : ""}">${esc(n)}</a>`).join("")}</div>`;
    m.topics.forEach(([k, n, html]) => {
      const t = m.topicMap[k], rd = S.read[m.id + "." + k];
      h += `<section class="theory" id="t-${k}"><h3>${esc(n)}</h3>${html}
        <div class="tfoot"><button class="btn sm ${rd ? "on" : ""}" data-read="${k}">${rd ? "✓ Read" : "Mark as read"}</button>
        ${t.keys.length ? `<a class="btn sm primary" href="#/m/${m.id}/q/${Q[t.keys[0]].i + 1}">Practise ${t.keys.length} Q →</a>` : ""}</div></section>`;
    });
    h += `<div class="row">${mod(m.id - 1) ? `<a class="btn" href="#/theory/${m.id - 1}">← M${m.id - 1} notes</a>` : ""}<a class="btn primary" href="#/m/${m.id}/q">Practise module ${m.id}</a>${mod(m.id + 1) ? `<a class="btn" href="#/theory/${m.id + 1}">M${m.id + 1} notes →</a>` : ""}</div>`;
    $app.innerHTML = h;
    $app.querySelectorAll("[data-read]").forEach(b => b.onclick = () => {
      const k = m.id + "." + b.dataset.read; if (S.read[k]) delete S.read[k]; else S.read[k] = 1; save();
      b.classList.toggle("on", !!S.read[k]); b.textContent = S.read[k] ? "✓ Read" : "Mark as read";
    });
    scrollToId(topic && "t-" + topic);
  }
  function cmpView(key) {
    let h = `<h1>🔀 Confusion busters</h1><p class="muted">Side-by-side comparisons of services and terms that sound similar.</p>
      <div class="toc">${COMPARE.map(([k, t]) => `<a href="#/cmp/${k}">${esc(t.split(":")[0].split("(")[0])}</a>`).join("")}</div>`;
    COMPARE.forEach(([k, t, html]) => h += `<section class="theory" id="c-${k}"><h3>${esc(t)}</h3>${html}</section>`);
    $app.innerHTML = h;
    scrollToId(key && "c-" + key);
  }
  // On phones, wide tables (4+ columns) become stacked cards: each row is a card, cells are labelled with their column header
  function cardify(root) {
    root.querySelectorAll(".theory table").forEach(tb => {
      const head = tb.querySelector("tr");
      const ths = head ? [...head.children].filter(c => c.tagName === "TH") : [];
      if (ths.length < 4 || ths.length !== head.children.length) return;
      tb.classList.add("cards");
      const labels = ths.map(th => th.textContent.trim());
      [...tb.querySelectorAll("tr")].slice(1).forEach(tr => [...tr.children].forEach((td, i) => { if (labels[i]) td.setAttribute("data-l", labels[i]); if (i) td.innerHTML = `<span>${td.innerHTML}</span>`; }));
    });
  }
  function scrollToId(id) {
    cardify($app);
    requestAnimationFrame(() => {
      const el = id && document.getElementById(id);
      if (el) { const y = el.getBoundingClientRect().top + scrollY - 108; scrollTo(0, y); el.classList.add("flash"); setTimeout(() => el.classList.remove("flash"), 1400); }
      else scrollTo(0, 0);
    });
  }

  const MATERIALS = [
    ["Overview of Amazon Web Services (whitepaper)", "https://docs.aws.amazon.com/pdfs/whitepapers/latest/aws-overview/aws-overview.pdf", "M1–M5, M8–M11: cloud basics, six advantages, deployment models, global infrastructure, all service categories."],
    ["NIST SP 800-145 – Definition of Cloud Computing", "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-145.pdf", "M1, M3, M4: five essential characteristics, service and deployment models."],
    ["Introduction to AWS Security (Shared Responsibility)", "https://docs.aws.amazon.com/pdfs/whitepapers/latest/introduction-aws-security/introduction-aws-security.pdf", "M2: Shared Responsibility Model."],
    ["An Overview of the AWS Cloud Adoption Framework", "https://docs.aws.amazon.com/pdfs/whitepapers/latest/overview-aws-cloud-adoption-framework/overview-aws-cloud-adoption-framework.pdf", "M3: six perspectives, capabilities, phases."],
    ["AWS Fault Isolation Boundaries (Regions, AZs)", "https://docs.aws.amazon.com/pdfs/whitepapers/latest/aws-fault-isolation-boundaries/aws-fault-isolation-boundaries.pdf", "M5: Regions, AZs, global vs Regional services."],
    ["How AWS Pricing Works", "https://docs.aws.amazon.com/pdfs/whitepapers/latest/how-aws-pricing-works/how-aws-pricing-works.pdf", "M6, M7, M10: EC2 purchase options, S3/EBS pricing."],
    ["Well-Architected – Cost Optimization Pillar", "https://docs.aws.amazon.com/pdfs/wellarchitected/latest/cost-optimization-pillar/wellarchitected-cost-optimization-pillar.pdf", "M7: right-sizing, pricing models."],
    ["Serverless Architectures with AWS Lambda", "https://docs.aws.amazon.com/pdfs/whitepapers/latest/serverless-architectures-lambda/serverless-architectures-lambda.pdf", "M8: serverless and Lambda."],
    ["AWS Storage Services Overview", "https://docs.aws.amazon.com/pdfs/whitepapers/latest/aws-storage-services-overview/aws-storage-services-overview.pdf", "M9–M11: S3, Glacier, EBS, EFS, Storage Gateway."],
    ["AWS Certified Cloud Practitioner exam guide", "https://d1.awsstatic.com/training-and-certification/docs-cloud-practitioner/AWS-Certified-Cloud-Practitioner_Exam-Guide.pdf", "In-scope services list for the certification."],
  ];
  const DOCS = [["EC2 instance types", "https://aws.amazon.com/ec2/instance-types/"], ["EC2 pricing options", "https://aws.amazon.com/ec2/pricing/"], ["Elastic Beanstalk concepts", "https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/concepts.html"], ["EBS volume types", "https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volume-types.html"], ["AWS Backup – how it works", "https://docs.aws.amazon.com/aws-backup/latest/devguide/how-it-works.html"], ["S3 storage classes", "https://aws.amazon.com/s3/storage-classes/"], ["Amazon EFS", "https://aws.amazon.com/efs/"], ["Storage Gateway", "https://aws.amazon.com/storagegateway/"], ["AWS DataSync", "https://aws.amazon.com/datasync/"], ["Global infrastructure", "https://aws.amazon.com/about-aws/global-infrastructure/"]];
  function materialsView() {
    $app.innerHTML = `<h1>Study material</h1><p class="muted">Free official PDFs from AWS and NIST, mapped to the modules.</p>` +
      MATERIALS.map(([t, u, d]) => `<div class="card mat"><a href="${u}" target="_blank" rel="noopener">📄 ${esc(t)}</a><p>${esc(d)}</p></div>`).join("") +
      `<h2>Quick documentation pages</h2>` + DOCS.map(([t, u]) => `<div class="card mat"><a href="${u}" target="_blank" rel="noopener">🔗 ${esc(t)}</a></div>`).join("");
  }

  /* ---------- router ---------- */
  function go(hash, replace) { if (replace) location.replace(hash); else location.hash = hash; }
  function route() {
    clearInterval(timerId);
    document.body.classList.remove("running"); SESS = null;
    const p = (location.hash || "#/").slice(2).split("/").filter(Boolean);
    const r = p[0] || "home";
    let tab = "home";
    if (r === "m" && p[2] === "q") moduleRun(p[1], +p[3] || 0);
    else if (r === "m") moduleView(p[1]);
    else if (r === "theory" && p[1]) { theoryModule(p[1], p[2]); tab = "theory"; }
    else if (r === "theory") { theoryIndex(); tab = "theory"; }
    else if (r === "cmp") { cmpView(p[1]); tab = "theory"; }
    else if (r === "materials") { materialsView(); tab = "theory"; }
    else if (r === "weak" && p[1] === "run") { weakRun(p[2]); tab = "weak"; }
    else if (r === "weak" && p[1] === "result") { resultView("weak"); tab = "weak"; }
    else if (r === "weak" && p[1] === "review") { if (S.weak) runnerView(S.weak); else go("#/weak", true); tab = "weak"; }
    else if (r === "weak") { weakView(); tab = "weak"; }
    else if (r === "mock" && p[1] === "run") { sessRun("mock"); tab = "mock"; }
    else if (r === "mock" && p[1] === "result") { resultView("mock"); tab = "mock"; }
    else if (r === "mock") { mockView(); tab = "mock"; }
    else home();
    $back.hidden = r === "home" || !p.length;
    document.querySelectorAll(".bottom-nav a, .top-nav a").forEach(a => a.classList.toggle("on", a.dataset.r === tab));
    if (r !== "theory" && r !== "cmp") scrollTo(0, 0);
  }
  $back.onclick = () => history.length > 1 ? history.back() : go("#/");
  addEventListener("hashchange", route);
  route();
})();
