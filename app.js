/* AWS MCQ revision – app logic (no frameworks, works offline once loaded) */
(() => {
  const $app = document.getElementById("app");
  const $back = document.getElementById("back");
  const LS = "awsmcq.v1", LSM = "awsmcq.mock.v1";
  const MOCK_SIZE = 30;
  const L = "ABCDEFGH";

  const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch { return d; } };
  const save = (k, v) => localStorage.setItem(k, JSON.stringify(v));
  let store = load(LS, { a: {} });          // module answers  { "m-i": [picked] }
  let mock = load(LSM, null);               // { items:["m-i"], a:{} }
  const pending = {};                       // multi-select selections not yet checked

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const mod = id => MODULES.find(m => m.id === +id);
  const getQ = key => { const [m, i] = key.split("-").map(Number); return mod(m).qs[i]; };
  const ans = q => Array.isArray(q.a) ? q.a : [q.a];
  const isMulti = q => Array.isArray(q.a);
  const correct = (q, p) => { const a = ans(q); return p.length === a.length && a.every(x => p.includes(x)); };
  const total = MODULES.reduce((n, m) => n + m.qs.length, 0);

  // Stable per-device option shuffle so the correct answer isn't always in the same position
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

  function modStats(m) {
    let done = 0, ok = 0;
    m.qs.forEach((q, i) => { const p = store.a[m.id + "-" + i]; if (p) { done++; if (correct(q, p)) ok++; } });
    return { done, ok, n: m.qs.length };
  }
  function allStats() {
    return MODULES.reduce((s, m) => { const t = modStats(m); s.done += t.done; s.ok += t.ok; return s; }, { done: 0, ok: 0 });
  }

  /* ---------- question card ---------- */
  function card(key, num, scope) {
    const q = getQ(key);
    const answers = scope === "mock" ? mock.a : store.a;
    const picked = answers[key];
    const pend = pending[scope + key] || [];
    const multi = isMulti(q);
    const a = ans(q);
    let h = `<div class="q" id="q_${scope}_${key}" data-key="${key}" data-scope="${scope}">
      <div class="qn"><span>Q${num}${scope !== "m" ? ` · Module ${key.split("-")[0]}` : ""}</span>${multi ? `<span class="multi-tag">Choose ${a.length}</span>` : ""}</div>
      <div class="qt">${esc(q.q)}</div>`;
    const order = perm(key, q.o.length);
    order.forEach((i, d) => {
      let cls = "";
      if (picked) { if (a.includes(i)) cls = "right"; else if (picked.includes(i)) cls = "wrong"; }
      else if (pend.includes(i)) cls = "picked";
      h += `<button class="opt ${cls}" data-i="${i}" ${picked ? "disabled" : ""}><span class="k">${L[d]}</span><span>${esc(q.o[i])}</span></button>`;
    });
    if (!picked && multi) {
      h += `<button class="btn primary block check" ${pend.length === a.length ? "" : "disabled"}>Check answer (${pend.length}/${a.length} selected)</button>`;
    }
    if (picked) {
      const ok = correct(q, picked);
      h += `<div class="exp"><b class="${ok ? "ok" : "bad"}">${ok ? "✓ Correct" : "✗ Incorrect"}</b> — answer: <b>${a.map(i => L[order.indexOf(i)]).sort().join(", ")}</b><br>${esc(q.e)}</div>`;
    }
    return h + "</div>";
  }

  function refreshCard(el) {
    const { key, scope } = el.dataset;
    const num = el.querySelector(".qn span").textContent.match(/Q(\d+)/)[1];
    el.outerHTML = card(key, num, scope);
    updateHead();
  }

  $app.addEventListener("click", e => {
    const qEl = e.target.closest(".q");
    if (!qEl) return;
    const { key, scope } = qEl.dataset;
    const q = getQ(key);
    const answers = scope === "mock" ? mock.a : store.a;
    if (answers[key]) return;
    const opt = e.target.closest(".opt");
    const commit = picked => {
      answers[key] = picked;
      if (scope === "mock") save(LSM, mock); else save(LS, store);
      delete pending[scope + key];
    };
    if (opt) {
      const i = +opt.dataset.i;
      if (!isMulti(q)) commit([i]);
      else {
        const p = pending[scope + key] || (pending[scope + key] = []);
        const at = p.indexOf(i);
        if (at >= 0) p.splice(at, 1); else if (p.length < q.a.length) p.push(i);
      }
      refreshCard(qEl);
    } else if (e.target.closest(".check")) {
      commit([...pending[scope + key]]);
      refreshCard(qEl);
    }
  });

  /* ---------- views ---------- */
  let updateHead = () => {};

  function home() {
    const s = allStats();
    const pct = s.done ? Math.round(s.ok / s.done * 100) : 0;
    let h = `<section class="hero">
      <h1>AWS Cloud Foundations – MCQ Revision</h1>
      <p>CSE3015 · ${MODULES.length} modules · ${total} questions with explanations & theory notes. Progress is saved on this device.</p>
      <div class="stats">
        <div class="stat"><b>${s.done}/${total}</b><small>answered</small></div>
        <div class="stat"><b>${s.ok}</b><small>correct</small></div>
        <div class="stat"><b>${pct}%</b><small>accuracy</small></div>
      </div>
      <div class="row">
        <a class="btn primary" href="#/mock">Start mock test (${MOCK_SIZE} Q)</a>
        <a class="btn ghost" href="#/review">Review mistakes</a>
      </div>
    </section>
    <h2>Modules</h2><div class="mods">`;
    MODULES.forEach(m => {
      const t = modStats(m);
      h += `<a class="mod" href="#/m/${m.id}">
        <div class="num">${m.id}</div>
        <div class="body"><div class="t">${esc(m.title)}</div><div class="s">${esc(m.short)}</div>
        <div class="bar"><i style="width:${t.done / t.n * 100}%"></i></div>
        <div class="meta">${t.n} questions · ${t.done ? `${t.ok}/${t.done} correct` : "not started"}</div></div></a>`;
    });
    h += `</div><footer>Questions written for this syllabus and adapted from public CLF-C02 practice sets (CertSafari, Whizlabs, Educative) and AWS documentation.<br>
      <a href="#" id="resetAll">Reset all progress</a></footer>`;
    $app.innerHTML = h;
    document.getElementById("resetAll").onclick = e => {
      e.preventDefault();
      if (confirm("Clear all saved answers?")) { store = { a: {} }; save(LS, store); home(); }
    };
  }

  function moduleView(id, tab) {
    const m = mod(id);
    if (!m) return go("#/");
    tab = tab || "quiz";
    let h = `<div class="pill">Module ${m.id} of ${MODULES.length}</div><h1>${esc(m.title)}</h1>
      <div class="tabs"><button data-t="theory" class="${tab === "theory" ? "on" : ""}">📘 Theory</button><button data-t="quiz" class="${tab === "quiz" ? "on" : ""}">✅ Quiz (${m.qs.length})</button></div>`;
    if (tab === "theory") {
      h += `<article class="theory">${m.theory}</article>
        <div class="row"><a class="btn primary block" href="#/m/${m.id}/quiz">Practice ${m.qs.length} questions →</a></div>`;
    } else {
      h += `<div class="qhead"><span id="qcount"></span><div class="bar"><i id="qbar"></i></div></div>`;
      m.qs.forEach((q, i) => h += card(m.id + "-" + i, i + 1, "m"));
      h += `<div id="modResult"></div><div class="row">
        <button class="btn" id="resetMod">↺ Reset module</button>
        <a class="btn" href="#/m/${m.id}/theory">📘 Theory</a>
        ${mod(m.id + 1) ? `<a class="btn primary" href="#/m/${m.id + 1}">Next module →</a>` : `<a class="btn primary" href="#/mock">Take mock test →</a>`}</div>`;
    }
    $app.innerHTML = h;
    $app.querySelectorAll(".tabs button").forEach(b => b.onclick = () => go(`#/m/${m.id}/${b.dataset.t}`, true));
    if (tab === "quiz") {
      updateHead = () => {
        const t = modStats(m);
        document.getElementById("qcount").textContent = `${t.done}/${t.n} answered · ${t.ok} correct`;
        document.getElementById("qbar").style.width = (t.done / t.n * 100) + "%";
        document.getElementById("modResult").innerHTML = t.done === t.n
          ? `<div class="result"><div class="big">${Math.round(t.ok / t.n * 100)}%</div>You scored ${t.ok} / ${t.n} in this module.</div>` : "";
      };
      updateHead();
      document.getElementById("resetMod").onclick = () => {
        m.qs.forEach((q, i) => delete store.a[m.id + "-" + i]); save(LS, store); moduleView(id, "quiz"); scrollTo(0, 0);
      };
    } else updateHead = () => {};
  }

  function newMock() {
    const keys = [];
    MODULES.forEach(m => m.qs.forEach((q, i) => keys.push(m.id + "-" + i)));
    for (let i = keys.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [keys[i], keys[j]] = [keys[j], keys[i]]; }
    mock = { items: keys.slice(0, MOCK_SIZE), a: {} };
    save(LSM, mock);
  }

  function mockView() {
    if (!mock || !mock.items || mock.items.some(k => { try { return !getQ(k); } catch { return true; } })) newMock();
    let h = `<h1>Mock test</h1><p class="muted small">${MOCK_SIZE} random questions from all ${MODULES.length} modules – like a mini CLF-C02. Pass mark: 70%.</p>
      <div class="qhead"><span id="qcount"></span><div class="bar"><i id="qbar"></i></div></div><div id="mockTop"></div>`;
    mock.items.forEach((k, n) => h += card(k, n + 1, "mock"));
    h += `<div id="mockResult"></div><div class="row"><button class="btn primary block" id="newMock">↻ New mock test</button></div>`;
    $app.innerHTML = h;
    updateHead = () => {
      const done = mock.items.filter(k => mock.a[k]).length;
      const ok = mock.items.filter(k => mock.a[k] && correct(getQ(k), mock.a[k])).length;
      document.getElementById("qcount").textContent = `${done}/${mock.items.length} answered · ${ok} correct`;
      document.getElementById("qbar").style.width = (done / mock.items.length * 100) + "%";
      let r = "";
      if (done === mock.items.length) {
        const pct = Math.round(ok / mock.items.length * 100);
        const weak = {};
        mock.items.forEach(k => { if (!correct(getQ(k), mock.a[k])) { const m = k.split("-")[0]; weak[m] = (weak[m] || 0) + 1; } });
        const w = Object.keys(weak).sort((a, b) => weak[b] - weak[a]).map(m => `<a href="#/m/${m}/theory">M${m}</a> (${weak[m]})`).join(", ");
        r = `<div class="result"><div class="big" style="color:var(--${pct >= 70 ? "ok" : "bad"})">${pct}%</div>
          ${ok} / ${mock.items.length} correct – <b>${pct >= 70 ? "PASS 🎉" : "Keep revising"}</b>${w ? `<p class="small muted">Revise: ${w}</p>` : ""}</div>`;
      }
      document.getElementById("mockResult").innerHTML = r;
      document.getElementById("mockTop").innerHTML = r;
    };
    updateHead();
    document.getElementById("newMock").onclick = () => { newMock(); mockView(); scrollTo(0, 0); };
  }

  function reviewView() {
    const wrong = [];
    MODULES.forEach(m => m.qs.forEach((q, i) => { const k = m.id + "-" + i, p = store.a[k]; if (p && !correct(q, p)) wrong.push(k); }));
    let h = `<h1>Review mistakes</h1><p class="muted small">Questions you answered incorrectly in the module quizzes. Tap “Retry” to clear one and answer it again.</p>`;
    if (!wrong.length) h += `<div class="empty">🎯 No mistakes yet.<br>Answer some module questions first.</div>`;
    wrong.forEach((k, n) => h += card(k, n + 1, "r").replace(/<\/div>$/, `<button class="btn retry" data-k="${k}" style="margin-top:8px">↺ Retry</button></div>`));
    if (wrong.length) h += `<div class="row"><button class="btn block" id="retryAll">↺ Retry all ${wrong.length}</button></div>`;
    $app.innerHTML = h;
    $app.querySelectorAll(".retry").forEach(b => b.onclick = () => {
      const k = b.dataset.k; delete store.a[k]; save(LS, store);
      const el = b.closest(".q"); el.outerHTML = card(k, el.querySelector(".qn span").textContent.match(/Q(\d+)/)[1], "r");
    });
    const ra = document.getElementById("retryAll");
    if (ra) ra.onclick = () => { wrong.forEach(k => delete store.a[k]); save(LS, store); go("#/m/" + wrong[0].split("-")[0]); };
    updateHead = () => {};
  }

  const MATERIALS = [
    ["Overview of Amazon Web Services (whitepaper)", "https://docs.aws.amazon.com/pdfs/whitepapers/latest/aws-overview/aws-overview.pdf", "M1–M5, M8–M11: what cloud is, six advantages, deployment models, global infrastructure, every service category."],
    ["NIST SP 800-145 – Definition of Cloud Computing", "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-145.pdf", "M1, M3, M4: five essential characteristics, IaaS/PaaS/SaaS, deployment models (3 pages)."],
    ["AWS Certified Cloud Practitioner (CLF-C02) exam guide", "https://d1.awsstatic.com/training-and-certification/docs-cloud-practitioner/AWS-Certified-Cloud-Practitioner_Exam-Guide.pdf", "M1: exam domains, weightings, in-scope services."],
    ["Introduction to AWS Security (Shared Responsibility)", "https://docs.aws.amazon.com/pdfs/whitepapers/latest/introduction-aws-security/introduction-aws-security.pdf", "M2: Shared Responsibility Model and security services."],
    ["An Overview of the AWS Cloud Adoption Framework", "https://docs.aws.amazon.com/pdfs/whitepapers/latest/overview-aws-cloud-adoption-framework/overview-aws-cloud-adoption-framework.pdf", "M3: six perspectives, capabilities, transformation phases."],
    ["AWS Fault Isolation Boundaries (Regions, AZs)", "https://docs.aws.amazon.com/pdfs/whitepapers/latest/aws-fault-isolation-boundaries/aws-fault-isolation-boundaries.pdf", "M5: how Regions, AZs and global services are isolated."],
    ["How AWS Pricing Works", "https://docs.aws.amazon.com/pdfs/whitepapers/latest/how-aws-pricing-works/how-aws-pricing-works.pdf", "M6, M7, M10: EC2 purchase options, S3/EBS pricing."],
    ["Well-Architected – Cost Optimization Pillar", "https://docs.aws.amazon.com/pdfs/wellarchitected/latest/cost-optimization-pillar/wellarchitected-cost-optimization-pillar.pdf", "M7: right-sizing and choosing pricing models."],
    ["Serverless Architectures with AWS Lambda", "https://docs.aws.amazon.com/pdfs/whitepapers/latest/serverless-architectures-lambda/serverless-architectures-lambda.pdf", "M8: serverless concepts and Lambda."],
    ["Security Overview of AWS Lambda", "https://docs.aws.amazon.com/pdfs/whitepapers/latest/security-overview-aws-lambda/security-overview-aws-lambda.pdf", "M8: how Lambda works under the hood."],
    ["AWS Storage Services Overview", "https://docs.aws.amazon.com/pdfs/whitepapers/latest/aws-storage-services-overview/aws-storage-services-overview.pdf", "M9–M11: S3, Glacier, EBS, EFS, Storage Gateway."],
  ];
  const DOCS = [
    ["EC2 instance types", "https://aws.amazon.com/ec2/instance-types/"],
    ["EC2 pricing options", "https://aws.amazon.com/ec2/pricing/"],
    ["Elastic Beanstalk concepts", "https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/concepts.html"],
    ["EBS volume types", "https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volume-types.html"],
    ["AWS Backup – how it works", "https://docs.aws.amazon.com/aws-backup/latest/devguide/how-it-works.html"],
    ["S3 storage classes", "https://aws.amazon.com/s3/storage-classes/"],
    ["Storage Gateway", "https://aws.amazon.com/storagegateway/"],
    ["AWS DataSync", "https://aws.amazon.com/datasync/"],
    ["Global infrastructure", "https://aws.amazon.com/about-aws/global-infrastructure/"],
  ];
  function materialsView() {
    let h = `<h1>Study material</h1><p class="muted small">Free official PDFs from AWS and NIST, mapped to the syllabus modules.</p>`;
    MATERIALS.forEach(([t, u, d]) => h += `<div class="mat"><a href="${u}" target="_blank" rel="noopener">📄 ${esc(t)}</a><p>${esc(d)}</p></div>`);
    h += `<h2>Quick docs pages</h2>`;
    DOCS.forEach(([t, u]) => h += `<div class="mat"><a href="${u}" target="_blank" rel="noopener">🔗 ${esc(t)}</a></div>`);
    $app.innerHTML = h;
    updateHead = () => {};
  }

  /* ---------- router ---------- */
  function go(hash, replace) { if (replace) location.replace(hash); else location.hash = hash; }
  function route() {
    const p = (location.hash || "#/").slice(2).split("/");
    let r = p[0] || "home";
    if (r === "m") moduleView(p[1], p[2]);
    else if (r === "mock") mockView();
    else if (r === "review") reviewView();
    else if (r === "materials") materialsView();
    else { r = "home"; home(); }
    $back.hidden = r === "home";
    document.querySelectorAll(".bottom-nav a").forEach(a => a.classList.toggle("on", a.dataset.r === (r === "m" ? "home" : r)));
    if (!route.keepScroll) scrollTo(0, 0);
    route.keepScroll = false;
  }
  $back.onclick = () => go("#/");
  addEventListener("hashchange", route);
  route();
})();
