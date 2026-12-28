/* ================= رفيق المذاكرة (رحّال) =================
 * الشخصية الرئيسية، خطة الامتحانات الذكية، مؤقت التركيز، طرق المذاكرة، والتحديات اليومية والأسبوعية.
 * كل حاجة هنا بتتحسب وبتتحفظ على الموبايل بس، ومن غير نت.
 * Study companion: mascot, on-device exam planner, focus timer, study methods, challenges.
 */
window.DalilRafiq = function (core) {
  "use strict";
  const { esc, icon, ic, num, store, toast, openSheet, closeSheet } = core;
  const L = (a, e) => (core.ar() ? a : e);
  const DAY = 864e5;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, Math.floor(Number(v)) || 0));

  /* ---------- أيام محلية ---------- */
  const midnight = (ts) => { const d = new Date(ts == null ? Date.now() : ts); d.setHours(0, 0, 0, 0); return d; };
  const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const today = () => iso(midnight());
  const gap = (a, b) => Math.round((midnight(b) - midnight(a)) / DAY); // أيام بين تاريخين
  const weekStart = () => { const d = midnight(); return addDays(d, -((d.getDay() + 1) % 7)); }; // السبت

  /* ---------- الحالة المحفوظة (لكل طالب) ---------- */
  let S = null, SK = "";
  function st() {
    const k = "study:rf:" + core.who();
    if (!S || SK !== k) {
      SK = k;
      S = Object.assign({ ch: 0, col: 0, acc: 0, name: "", met: false, min: 45, off: [], exam: "", stars: 0, streak: 0, best: 0, last: "", cnt: {}, pts: {}, got: {}, rev: {}, plan: null }, store.get(k, {}));
    }
    return S;
  }
  const save = () => store.set(SK, S);
  function trim() { // آخر 45 يوم بس
    const cut = iso(addDays(midnight(), -45));
    ["cnt", "pts", "got"].forEach((k) => Object.keys(S[k]).forEach((d) => { if (d.replace(/^w/, "") < cut) delete S[k][d]; }));
  }

  /* ---------- الشخصيات ---------- */
  const CHARS = [["رحّال", "Rahhal", "هدهد", "Hoopoe"], ["صقّور", "Saqqour", "صقر", "Falcon"], ["مشمش", "Mishmish", "قطة", "Cat"], ["صابر", "Saber", "جمل", "Camel"], ["زيزو", "Zizo", "روبوت", "Robot"], ["سلسبيل", "Salsabeel", "سلحفاة", "Turtle"]];
  const COLS = [["#F0A35E", "#C9743A", "#FFE3C4"], ["#5BA8D6", "#2F74A0", "#D7ECF8"], ["#7CBF72", "#4B8A45", "#DDF1D8"], ["#E88BA8", "#B9587A", "#FBE0E9"], ["#A48BDB", "#7259AE", "#E8E0F8"], ["#E5C04D", "#B08C1E", "#FBF0C9"]];
  const ACCS = [["من غير", "None"], ["نضارة", "Glasses"], ["طاقية تخرّج", "Graduation cap"], ["كوفية", "Scarf"]];
  // رسم الشخصية: mood = happy | wow | sleep
  function draw(ch, col, acc, mood, size) {
    ch = clamp(ch, 0, CHARS.length - 1); acc = clamp(acc, 0, ACCS.length - 1);
    const [m, d, l] = COLS[clamp(col, 0, COLS.length - 1)], K = "#22343A";
    const ear = [
      `<g stroke="${K}" stroke-width="1.5"><path d="M60 34 38 8q-6 12 6 28z" fill="${m}"/><path d="M60 34 52 3q-10 10-4 30z" fill="${m}"/><path d="M60 34 68 3q10 10 4 30z" fill="${m}"/><path d="M60 34 82 8q6 12-6 28z" fill="${m}"/></g><g fill="${K}"><circle cx="40" cy="12" r="3.5"/><circle cx="52" cy="7" r="3.5"/><circle cx="68" cy="7" r="3.5"/><circle cx="80" cy="12" r="3.5"/></g>`,
      `<path d="M34 34Q60 8 86 34L80 42H40z" fill="${d}"/>`,
      `<path d="M32 44 30 14 52 28zM88 44 90 14 68 28z" fill="${m}"/><path d="M35 34 34 21 45 28zM85 34 86 21 75 28z" fill="${l}"/>`,
      `<ellipse cx="34" cy="30" rx="7" ry="10" fill="${d}" transform="rotate(-30 34 30)"/><ellipse cx="86" cy="30" rx="7" ry="10" fill="${d}" transform="rotate(30 86 30)"/><path d="M50 24q10-14 20 0z" fill="${d}"/>`,
      `<path d="M60 26V12" stroke="${d}" stroke-width="4"/><circle cx="60" cy="10" r="5" fill="#E5C04D"/><rect x="24" y="42" width="8" height="18" rx="4" fill="${d}"/><rect x="88" y="42" width="8" height="18" rx="4" fill="${d}"/>`,
      ""][ch];
    const body = ch === 5
      ? `<ellipse cx="60" cy="90" rx="38" ry="24" fill="${d}"/><path d="M38 84l12-10h20l12 10-12 12H50z" fill="${m}" opacity=".7"/>`
      : `<path d="M34 112q-4-38 26-38t26 38z" fill="${m}"/><path d="M44 112q-1-26 16-26t16 26z" fill="${l}"/>${ch < 2 ? `<path d="M35 88q-15 8-11 22 12-1 15-8zM85 88q15 8 11 22-12-1-15-8z" fill="${ch ? d : K}"/>` : ""}`;
    const head = ch === 4 ? `<rect x="31" y="25" width="58" height="52" rx="14" fill="${m}"/><rect x="38" y="35" width="44" height="28" rx="9" fill="${l}"/>`
      : `<circle cx="60" cy="50" r="29" fill="${m}"/>${ch === 3 ? `<ellipse cx="60" cy="62" rx="18" ry="13" fill="${l}"/>` : ch === 1 || ch === 2 ? `<ellipse cx="60" cy="60" rx="20" ry="14" fill="${l}"/>` : ""}`;
    const eyes = mood === "sleep"
      ? `<path d="M43 49q5 5 10 0M67 49q5 5 10 0" stroke="${K}" stroke-width="3" fill="none" stroke-linecap="round"/>`
      : `<g fill="#fff"><circle cx="48" cy="48" r="8"/><circle cx="72" cy="48" r="8"/></g><g fill="${K}"><circle cx="49" cy="49" r="${mood === "wow" ? 5.6 : 4.6}"/><circle cx="71" cy="49" r="${mood === "wow" ? 5.6 : 4.6}"/></g><g fill="#fff"><circle cx="51" cy="47" r="1.7"/><circle cx="73" cy="47" r="1.7"/></g>`;
    const mouth = [
      `<path d="M55 57h10l-3 17q-2 4-4 0z" fill="${K}"/>`,
      `<path d="M52 56q8-6 16 0l-6 12q-3 3-4-1z" fill="#E5A92B"/>`,
      `<path d="M56 57h8l-4 4z" fill="${K}"/><path d="M60 61q-5 7-10 2M60 61q5 7 10 2" stroke="${K}" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M28 58l12 2M28 66l12-1M92 58l-12 2M92 66l-12-1" stroke="${d}" stroke-width="1.6" stroke-linecap="round"/>`,
      `<circle cx="54" cy="60" r="1.8" fill="${d}"/><circle cx="66" cy="60" r="1.8" fill="${d}"/><path d="M52 67q8 6 16 0" stroke="${K}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
      `<rect x="50" y="67" width="20" height="5" rx="2.5" fill="${K}"/>`,
      `<path d="M50 62q10 9 20 0" stroke="${K}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`][ch];
    const wear = [
      "",
      `<g fill="none" stroke="${K}" stroke-width="2.6"><circle cx="48" cy="48" r="11"/><circle cx="72" cy="48" r="11"/><path d="M59 47h2"/></g>`,
      `<path d="M60 10 92 22 60 34 28 22z" fill="#1E3A44"/><path d="M44 28v9q16 8 32 0v-9l-16 6z" fill="#15292F"/><path d="M88 23v15" stroke="#E5C04D" stroke-width="2.6"/><circle cx="88" cy="40" r="3.4" fill="#E5C04D"/>`,
      `<path d="M36 74q24 14 48 0l2 9q-26 14-52 0z" fill="#148F8C"/><path d="M70 82l8 22 9-4-8-21z" fill="#0F6F6D"/>`][acc];
    return `<svg class="rf-svg ${mood || "happy"}" width="${size}" height="${size}" viewBox="0 0 120 116" role="img" aria-label="${esc(L(CHARS[ch][2], CHARS[ch][3]))}">${body}${ear}${head}${eyes}${mouth}${wear}</svg>`;
  }
  const myName = () => st().name || L(CHARS[st().ch][0], CHARS[st().ch][1]);
  const me = (size, mood) => draw(st().ch, st().col, st().acc, mood || "happy", size);

  /* ---------- النقط والعدّادات ---------- */
  const ZERO = { les: 0, mini: 0, right: 0, foc: 0, good: 0, fix: 0, plan: 0 };
  const cntOf = (d) => Object.assign({}, ZERO, st().cnt[d]);
  function weekCnt() {
    const out = Object.assign({ days: 0 }, ZERO), s0 = weekStart();
    for (let i = 0; i < 7; i++) { const c = st().cnt[iso(addDays(s0, i))]; if (c) { out.days++; Object.keys(ZERO).forEach((k) => { out[k] += c[k] || 0; }); } }
    return out;
  }
  const utcDay = () => Math.floor(Date.now() / DAY); // قايمة المتصدرين بتتحسب بيوم موحّد لكل الدول
  function award(n) { const d = today(); st().stars += n; S.pts[d] = (S.pts[d] || 0) + n; const u = utcDay(); if (!S.up || S.up.d !== u) S.up = { d: u, n: 0 }; S.up.n += n; }
  // kind: les | mini | quiz | foc
  function event(kind, x) {
    st(); x = x || {};
    const d = today(), c = S.cnt[d] = cntOf(d);
    if (S.last !== d) { S.streak = S.last === iso(addDays(midnight(), -1)) ? S.streak + 1 : 1; S.last = d; S.best = Math.max(S.best, S.streak); trim(); }
    if (kind === "les") { c.les++; award(10); }
    else if (kind === "mini") { c.mini++; award(5); }
    else if (kind === "foc") { c.foc++; if (c.foc <= 6) award(5); }
    else if (kind === "quiz") {
      c.right += x.score || 0; c.fix += x.fixed || 0;
      const key = "q:" + x.set, seen = S.got[d] = S.got[d] || {};
      if (x.total >= 5 && x.pct >= 70 && !seen["g" + key]) { seen["g" + key] = 1; c.good++; }
      if (!seen[key]) { seen[key] = 1; award(Math.min(20, x.score || 0)); } // نفس الامتحان بيتحسب مرة في اليوم
    }
    const p = curPlan();
    if (p && p.tasks.length && !c.plan && p.tasks.every(isDone)) { c.plan = 1; award(15); }
    claims();
    save();
    if (core.onPoints) core.onPoints();
  }

  /* ---------- التحديات ---------- */
  const CH = {
    les1: ["les", 1, "خلّص درس جديد", "Finish a new lesson", "📖"], les2: ["les", 2, "خلّص درسين جداد", "Finish two new lessons", "📚"],
    right10: ["right", 10, "جاوب 10 أسئلة صح", "Get 10 answers right", "✅"], right20: ["right", 20, "جاوب 20 سؤال صح", "Get 20 answers right", "🎯"],
    good1: ["good", 1, "هات 70% أو أكتر في امتحان", "Score 70% or more in a quiz", "🏅"], foc1: ["foc", 1, "كمّل جلسة تركيز", "Finish a focus session", "⏱️"],
    foc2: ["foc", 2, "كمّل جلستين تركيز", "Finish two focus sessions", "🔥"], fix3: ["fix", 3, "صلّح 3 أخطاء قديمة", "Fix 3 old mistakes", "🔧"],
    mini1: ["mini", 1, "خلّص درس مع ندى أو مريم أو نَحْوِي", "Finish a lesson with Nada, Maryam or Nahwi", "🦊"], plan1: ["plan", 1, "خلّص خطة النهارده كلها", "Finish today's whole plan", "🗓️"]
  };
  const WK = { wd5: ["days", 5, "ذاكر 5 أيام في الأسبوع", "Study on 5 days this week", "📅"], wr60: ["right", 60, "جاوب 60 سؤال صح", "Get 60 answers right", "🧠"], wl6: ["les", 6, "خلّص 6 دروس جداد", "Finish 6 new lessons", "🚀"] };
  const WKY = { wd5: WK.wd5, wm5: ["mini", 5, "خلّص 5 دروس مع ندى أو مريم", "Finish 5 lessons with Nada or Maryam", "🚀"], wr20: ["right", 20, "جاوب 20 سؤال صح", "Get 20 answers right", "🧠"] };
  function hash(t) { let h = 7; for (const c of String(t)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; }
  function daily() {
    const g = core.grade(), young = core.isYoung(g);
    const sets = young ? [["mini1", "les1"], ["right10"], ["foc1", "mini1", "les1"]] : [["les1", "les2", "plan1"], ["right10", "right20", "good1"], ["foc1", "foc2", "mini1"].concat(core.wrongCount(g) >= 3 ? ["fix3"] : [])];
    const h = hash(today() + core.who()), out = [];
    sets.forEach((p, i) => { const free = p.filter((x) => !out.includes(x)); if (free.length) out.push(free[(h >>> (i * 5)) % free.length]); });
    return out;
  }
  const dayList = () => { // التحديات تثبت طول اليوم
    const d = today(), s = st();
    if (!s.dl || s.dl.d !== d || s.dl.g !== core.grade()) { s.dl = { d, g: core.grade(), ids: daily() }; save(); }
    return s.dl.ids.filter((x) => CH[x]);
  };
  const weekList = () => (core.isYoung(core.grade()) ? WKY : WK);
  function claims() {
    const d = today(), c = cntOf(d), seen = S.got[d] = S.got[d] || {}, wk = "w" + iso(weekStart()), sw = S.got[wk] = S.got[wk] || {}, w = weekCnt(), WL = weekList();
    dayList().forEach((id) => { const x = CH[id]; if (!seen[id] && c[x[0]] >= x[1]) { seen[id] = 1; award(10); toast(`${x[4]} ${L("تحدي خلص: ", "Challenge done: ")}${L(x[2], x[3])} +${num(10)}⭐`); } });
    Object.keys(WL).forEach((id) => { const x = WL[id]; if (!sw[id] && w[x[0]] >= x[1]) { sw[id] = 1; award(30); toast(`${x[4]} ${L("تحدي الأسبوع خلص! ", "Weekly challenge done! ")}+${num(30)}⭐`); } });
  }
  function chalRow(x, have, done, gain) {
    const v = Math.min(have, x[1]);
    return `<div class="rf-ch${done ? " on" : ""}"><span class="rf-che">${done ? "✅" : x[4]}</span><span class="grow"><b>${L(x[2], x[3])}</b><span class="rf-bar"><i style="width:${v / x[1] * 100}%"></i></span></span><small>${num(v)}/${num(x[1])}<br>+${num(gain)}⭐</small></div>`;
  }

  /* ================= الخطة الذكية ================= */
  const REVGAP = [1, 3, 7, 16]; // المراجعة المتباعدة
  function examInfo() {
    const ex = core.nextExam();
    const auto = ex && ex.confirmed && ex.date ? ex.date : "";
    const own = st().exam && st().exam >= today() ? st().exam : "";
    const m = ex && /^t([12])/.exec(ex.id || "");
    return { date: own || auto, own: !!own, term: m ? +m[1] : 0, title: ex ? L(ex.title_ar, ex.title_en || ex.title_ar) : "" };
  }
  function revState(id, doneAt) { const r = st().rev[id]; return r ? { n: r[0], at: r[1] } : { n: 0, at: doneAt }; }

  function gather() {
    const g = core.grade(), d = g && core.gradeData(g);
    if (!d) return null;
    const p = core.prog(), ex = examInfo(), young = core.isYoung(g);
    const subs = d.subjects.map((sub) => {
      let all = core.allLessons(sub, ex.term || undefined).filter((l) => (l.body || []).length);
      if (!all.length) all = core.allLessons(sub).filter((l) => (l.body || []).length); // الترم لسه ما نزلوش دروس
      const left = all.filter((l) => !p.lessons[l.id]).map((l) => l.id);
      const res = p.results.filter((r) => r.g === g && r.s === sub.id && r.kind !== "duel").slice(-8);
      const avg = res.length ? res.reduce((a, r) => a + r.pct, 0) / res.length : null;
      const wrong = core.wrongCount(g, sub.id);
      let sets = (sub.sets || []).filter((x) => (x.q || []).length && x.kind !== "past" && (!ex.term || (x.term || 1) === ex.term));
      if (!sets.length) sets = (sub.sets || []).filter((x) => (x.q || []).length);
      // المادة الأضعف والأقل إنجازًا بتاخد وقت أكتر
      const w = 1 + (avg == null ? 0.35 : (100 - avg) / 60) + (all.length ? left.length / all.length : 0) * 0.6 + Math.min(wrong, 15) / 30;
      return { id: sub.id, left, total: all.length, avg, wrong, w, mock: sets.filter((x) => x.kind === "expected").concat(sets.filter((x) => x.kind !== "expected")).map((x) => x.id), prac: sets.filter((x) => x.kind === "review").concat(sets.filter((x) => x.kind !== "review")).map((x) => x.id) };
    }).filter((x) => x.total || x.mock.length);
    const due = [];
    d.subjects.forEach((sub) => core.allLessons(sub).forEach((l) => { const at = p.lessons[l.id]; if (!at) return; const r = revState(l.id, at); if (r.n < REVGAP.length) due.push({ s: sub.id, l: l.id, on: gap(Date.now(), r.at) + REVGAP[r.n] }); }));
    due.sort((a, b) => a.on - b.on);
    return { g, young, ex, subs, due };
  }

  // دالة صافية: نفس المدخلات = نفس الخطة. from = أول يوم يتخطط (0 = النهارده)
  function build(G, from, skip, mins) {
    const s = st(), LES = G.young ? 15 : 20, SET = 15, REV = 5;
    const left = G.ex.date ? gap(Date.now(), G.ex.date + "T12:00:00") : 28; // أيام لحد الامتحان
    const span = Math.max(1, Math.min(45, left));
    const idx = []; for (let i = from; i < span; i++) if (!s.off.includes(addDays(midnight(), i).getDay()) || (i === 0 && span === 1)) idx.push(i);
    const finals = G.ex.date ? new Set(idx.slice(-Math.min(6, Math.max(1, Math.round(idx.length * 0.25))))) : new Set();
    const skipL = new Set((skip || []).map((t) => t.l).filter(Boolean));
    const sub = G.subs.map((x) => ({ id: x.id, w: x.w, wrong: x.wrong, q: x.left.filter((l) => !skipL.has(l)), n0: Math.max(1, x.left.length), used: 0, since: 0, lastDay: -9, mock: x.mock.slice(), prac: x.prac.slice(), mi: 0, pi: 0 }));
    const rev = G.due.filter((r) => !skipL.has(r.l)).map((r) => ({ s: r.s, l: r.l, on: Math.max(from, r.on) }));
    const cap = mins || (G.young ? Math.min(s.min, 45) : s.min);
    const days = [];
    idx.forEach((i) => {
      let m = cap; const tasks = [], cnt = {};
      const put = (t) => { tasks.push(t); m -= t.m; };
      const lastDay = G.ex.date && i === span - 1 && left >= 1;
      rev.sort((a, b) => a.on - b.on);
      const maxRev = finals.has(i) ? 4 : Math.max(1, Math.floor(cap / 25));
      for (let k = 0; k < maxRev && m >= REV; k++) { const j = rev.findIndex((r) => r.on <= i); if (j < 0) break; const r = rev.splice(j, 1)[0]; put({ k: "rev", s: r.s, l: r.l, m: REV }); }
      const rank = (list) => list.sort((a, b) => b.sc - a.sc)[0];
      let guard = 0;
      while (m >= SET && guard++ < 12) {
        if (lastDay && tasks.some((t) => t.k !== "rev")) break; // اليوم الأخير خفيف
        const score = (x) => x.w * (1 / (1 + x.used * 0.5)) * (cnt[x.id] ? 0.25 : 1) * (x.lastDay === i - 1 ? 0.8 : 1);
        if (!finals.has(i)) {
          const pr = sub.find((x) => x.since >= 3 && x.prac.length && !cnt[x.id]);
          if (pr) { put({ k: "set", s: pr.id, set: pr.prac[pr.pi++ % pr.prac.length], m: SET }); pr.since = 0; cnt[pr.id] = 1; continue; }
          const c = m >= LES && rank(sub.filter((x) => x.q.length && (cnt[x.id] || 0) < (cap >= 90 ? 3 : 2)).map((x) => ({ x, sc: score(x) * (0.6 + x.q.length / x.n0) })));
          if (c) { const l = c.x.q.shift(); put({ k: "les", s: c.x.id, l, m: LES }); c.x.used++; c.x.since++; c.x.lastDay = i; cnt[c.x.id] = (cnt[c.x.id] || 0) + 1; rev.push({ s: c.x.id, l, on: i + REVGAP[0] }); continue; }
        }
        const wr = !lastDay && rank(sub.filter((x) => x.wrong >= 3 && !x.wd && !cnt[x.id]).map((x) => ({ x, sc: score(x) })));
        if (wr && m >= 10 && tasks.length) { put({ k: "wrong", s: wr.x.id, m: 10 }); wr.x.wd = true; cnt[wr.x.id] = 1; continue; }
        const mk = rank(sub.filter((x) => x.mock.length && !cnt[x.id]).map((x) => ({ x, sc: score(x) })));
        if (!mk) break;
        put({ k: "set", s: mk.x.id, set: mk.x.mock[mk.x.mi++ % mk.x.mock.length], m: SET }); mk.x.used++; mk.x.lastDay = i; cnt[mk.x.id] = 1;
      }
      if (lastDay) tasks.push({ k: "rest", m: 0 });
      tasks.forEach((t) => { t.id = [t.k, t.s, t.l || t.set || ""].join(":"); });
      days.push({ i, tasks, fin: finals.has(i) });
    });
    const over = sub.reduce((a, x) => a + x.q.length, 0), all = G.subs.reduce((a, x) => a + x.left.length, 0);
    return { days, left, over, all };
  }
  // أقل وقت يومي بيكفي كل الدروس فعلًا (بيتجرّب على الخطة نفسها)، أو 0 لو مش هيلحق حتى بـ4 ساعات
  function needMins(G) { for (let m = Math.ceil((st().min + 1) / 15) * 15; m <= 240; m += 15) if (!build(G, 0, null, m).over) return m; return 0; }

  const sig = () => { const s = st(), e = examInfo(); return [core.grade(), s.min, s.off.join(""), e.date].join("|"); };
  // خطة النهارده بتثبت طول اليوم؛ بكرة بتتحسب من جديد حسب اللي خلص فعلًا
  function curPlan() {
    const s = st(), g = core.grade();
    if (!g || !core.gradeData(g)) return null;
    if (s.plan && s.plan.day === today() && s.plan.sig === sig()) return s.plan;
    const G = gather(); if (!G) return null;
    const b = build(G, 0), t = b.days[0] && b.days[0].i === 0 ? b.days[0].tasks : [];
    s.plan = { day: today(), sig: sig(), at: Date.now(), tasks: t, ticks: {} };
    save();
    return s.plan;
  }
  function isDone(t) {
    const s = st(), p = core.prog(), d0 = midnight().getTime();
    if (s.plan && s.plan.ticks[t.id]) return true;
    if (t.k === "les") return !!p.lessons[t.l];
    if (t.k === "set") return p.results.some((r) => r.set === t.set && r.at >= d0);
    if (t.k === "wrong") return p.results.some((r) => r.set === "mistakes" && r.s === t.s && r.at >= d0);
    return false;
  }
  function taskText(t) {
    const g = core.grade(), sub = t.s && core.subjectOf(g, t.s);
    if (t.k === "rest") return ["🌙", L("مراجعة خفيفة ونوم بدري", "Light review and early sleep"), L("جهّز أدواتك وورق اللجنة من بالليل", "Pack your tools and papers tonight")];
    const sn = sub ? core.N(sub) : "";
    if (t.k === "wrong") return ["🔧", L("راجع أخطاءك", "Review your mistakes"), sn];
    if (t.k === "set") { const x = sub && (sub.sets || []).find((y) => y.id === t.set); return ["📝", x ? core.N(x) : L("تدريب", "Practice"), sn]; }
    const f = sub && core.findLesson(sub, t.l);
    return [t.k === "rev" ? "🔁" : "📖", f ? core.N(f.l) : L("درس", "Lesson"), (t.k === "rev" ? L("مراجعة سريعة · ", "Quick review · ") : "") + sn];
  }
  function taskRow(t, live) {
    const [e, a, b] = taskText(t), done = live && isDone(t), g = core.grade();
    const go = t.k === "les" || t.k === "rev" ? `data-st="lesson" data-g="${esc(g)}" data-s="${esc(t.s)}" data-l="${esc(t.l)}"`
      : t.k === "set" ? `data-st="startSet" data-g="${esc(g)}" data-s="${esc(t.s)}" data-set="${esc(t.set)}"` : t.k === "wrong" ? `data-st="mistakes" data-g="${esc(g)}" data-s="${esc(t.s)}"` : "";
    const inner = `<span class="rf-te">${done ? "✅" : e}</span><span class="grow"><b>${esc(a)}</b><small>${esc(b)}${t.m ? " · " + L(`${num(t.m)} دقيقة`, `${num(t.m)} min`) : ""}</small></span>`;
    return `<div class="rf-task${done ? " on" : ""}">${go ? `<button class="rf-tgo" ${go}>${inner}</button>` : `<div class="rf-tgo">${inner}</div>`}${live && !done && (t.k === "rev" || t.k === "rest") ? `<button class="btn ghost" data-st="rf" data-a="tick" data-id="${esc(t.id)}">${L("تمّ", "Done")}</button>` : ""}</div>`;
  }

  /* ================= كلام الشخصية ================= */
  function speech() {
    const s = st(), h = new Date().getHours(), n = core.name();
    const hi = n ? L(`يا ${n}`, n) : L("يا بطل", "champ");
    if (!s.met) return L(`أهلًا! أنا ${myName()}، رفيقك في المذاكرة. دوس عليّا علشان تختار شكلي واسمي.`, `Hi! I'm ${myName()}, your study buddy. Tap me to pick my look and name.`);
    if (h >= 23 || h < 5) return L(`الوقت اتأخر ${hi}. النوم الكويس بيثبّت اللي ذاكرته. 😴`, `It's late, ${hi}. Good sleep locks in what you studied. 😴`);
    const p = curPlan();
    if (!core.grade()) return L("اختار صفك من تحت، وأنا أعملك خطة على مقاسك.", "Pick your grade below and I'll build a plan for you.");
    if (p && p.tasks.length) {
      const left = p.tasks.filter((t) => !isDone(t));
      if (!left.length) return L(`خلّصت خطة النهارده كلها ${hi}! 🎉 ارتاح أو العب تحدي.`, `Today's plan is done, ${hi}! 🎉 Rest or try a challenge.`);
      if (left.length < p.tasks.length) return L(`شطور ${hi}! باقي ${num(left.length)} من خطة النهارده.`, `Nice work, ${hi}! ${num(left.length)} left in today's plan.`);
      return L(`${h < 12 ? "صباح الخير" : "أهلًا"} ${hi}! نبدأ بـ«${taskText(left[0])[1]}»؟`, `${h < 12 ? "Good morning" : "Hello"}, ${hi}! Start with "${taskText(left[0])[1]}"?`);
    }
    return L(`أهلًا ${hi}! جلسة تركيز صغيرة دلوقتي تفرق كتير.`, `Hello, ${hi}! A short focus session goes a long way.`);
  }
  const mood = () => { const h = new Date().getHours(), p = st().plan; if (h >= 23 || h < 5) return "sleep"; return p && p.day === today() && p.tasks.length && p.tasks.every(isDone) ? "wow" : "happy"; };
  function hero(size) {
    return `<section class="rf-hero"><button class="rf-face" data-st="rf" data-a="edit" aria-label="${esc(L("غيّر شكل ", "Customise ") + myName())}">${me(size, mood())}</button>
      <div class="grow"><b class="rf-name">${esc(myName())}</b><p class="rf-say">${esc(speech())}</p>
      <div class="rf-chips"><span>⭐ ${num(st().stars)}</span><span>🔥 ${L(`${num(st().streak)} ${st().streak === 1 ? "يوم" : st().streak === 2 ? "يومين" : st().streak <= 10 && st().streak > 2 ? "أيام" : "يوم"}`, `${num(st().streak)} day${st().streak === 1 ? "" : "s"}`)}</span></div></div></section>`;
  }
  const TILES = () => [["rfMine", "✅", L("مهامي النهارده", "My tasks"), myDot()], ["rfPlan", "🗓️", L("خطة الامتحانات", "Exam plan")], ["rfFocus", "⏱️", L("تركيز", "Focus")], ["rfChal", "🎯", L("تحديات", "Challenges")],
    ["rfYday", "🔁", L("اتحدّى نفسك امبارح", "Beat yesterday")], ["rfNight", "🌙", L("مراجعة قبل النوم", "Bedtime review"), morningDue()], ["rfWorry", "💭", L("دفتر القلق", "Worry notebook")], ["rfTips", "💡", L("طرق المذاكرة", "How to study")]]
    .concat(core.socialTiles ? core.socialTiles() : []);
  function card() {
    st();
    return `${hero(92)}<div class="rf-tiles">${TILES().map(([v, e, t, dot]) => `<button data-st="rfgo" data-to="${v}"><span>${e}</span><b>${t}</b>${dot ? `<i class="rf-dot" aria-label="${esc(L("جديد", "new"))}"></i>` : ""}</button>`).join("")}</div>`;
  }

  /* ================= الصفحات ================= */
  const needGrade = () => `<div class="st-soon"><p>${L("اختار صفك من صفحة مذاكرتي («ده صفي») علشان أعملك خطة على مقاسك.", "Set your grade on the Study page and I'll build a plan for you.")}</p></div>`;
  const dayName = (i) => (i === 0 ? L("النهارده", "Today") : i === 1 ? L("بكرة", "Tomorrow") : new Intl.DateTimeFormat(core.ar() ? "ar-EG-u-nu-latn" : "en-GB", { weekday: "long", day: "numeric", month: "long" }).format(addDays(midnight(), i)));
  function vPlan() {
    const g = core.grade();
    const top = `<h2 class="page-title">🗓️ ${L("خطة الامتحانات", "Exam plan")}</h2>`;
    if (!g) return top + needGrade();
    const c = core.ensureContent(g);
    if (!c || c.status !== "ok") return top + core.loadingBlock(c);
    const plan = curPlan(), G = gather(), rest = build(G, 1, plan.tasks), all = build(G, 0);
    const done = plan.tasks.filter(isDone).length, s = st(), ex = G.ex, need = all.over ? needMins(G) : 0;
    const left = all.left;
    const head = !ex.date ? L("مفيش ميعاد امتحان مؤكد، فالخطة لأربع أسابيع.", "No confirmed exam date, so this covers four weeks.")
      : left <= 0 ? L("الامتحانات بدأت! ركّز على المراجعة والنماذج.", "Exams have started! Focus on review and mocks.") : L(`باقي ${num(left)} ${left <= 10 && left > 2 ? "أيام" : "يوم"} على ${ex.own ? "امتحانك" : ex.title}.`, `${num(left)} day${left === 1 ? "" : "s"} until ${ex.own ? "your exam" : ex.title}.`);
    const weak = G.subs.filter((x) => x.avg != null && x.avg < 65).sort((a, b) => a.avg - b.avg).slice(0, 2).map((x) => core.N(core.subjectOf(g, x.id)));
    return `${top}
      <p class="lead">${esc(head)}</p>
      <div class="rf-row"><span class="grow">${L(`${num(s.min)} دقيقة في اليوم`, `${num(s.min)} minutes a day`)}${s.off.length ? " · " + L("إجازة: ", "Off: ") + s.off.map(wday).join("، ") : ""}</span><button class="btn ghost" data-st="rf" data-a="setup">${icon("pen")}${L("ظبّط الخطة", "Adjust")}</button></div>
      ${all.over && left > 0 ? `<div class="notice">${L(`الوقت ده مش هيكفي كل الدروس الباقية (${num(all.all)}). بدأت بالأهم.`, `This time won't cover all ${num(all.all)} remaining lessons. I put the most important first.`)}${need && !G.young ? " " + L(`ولو عايز تلحقهم كلهم محتاج حوالي ${num(need)} دقيقة في اليوم.`, `To finish them all you'd need about ${num(need)} minutes a day.`) : ""}</div>` : ""}
      ${weak.length ? `<div class="notice">${L("زوّدت وقت: ", "Extra time for: ")}<b>${esc(weak.join(L("، ", ", ")))}</b> ${L("علشان درجاتها محتاجة شغل.", "because those scores need work.")}</div>` : ""}
      <h2 class="sec">${L("النهارده", "Today")}<span class="small">${num(done)}/${num(plan.tasks.length)}</span></h2>
      ${plan.tasks.length ? `<div class="rf-tasks">${plan.tasks.map((t) => taskRow(t, true)).join("")}</div>` : `<div class="panel"><div class="empty">${s.off.includes(new Date().getDay()) ? L("النهارده إجازتك. استمتع بيها! 🎈", "It's your day off. Enjoy it! 🎈") : L("مفيش مهام النهارده.", "Nothing planned today.")}</div></div>`}
      ${rest.days.length ? `<h2 class="sec">${L("الأيام الجاية", "Coming days")}</h2>${rest.days.map((d, k) => `<details class="rf-day"${k === 0 ? " open" : ""}><summary><b>${esc(dayName(d.i))}</b><small>${d.fin ? L("مراجعة نهائية", "Final review") : L(`${num(d.tasks.length)} مهام`, `${num(d.tasks.length)} tasks`)}</small></summary><div class="rf-tasks">${d.tasks.map((t) => taskRow(t)).join("")}</div></details>`).join("")}` : ""}
      <p class="disclaimer">${L("الخطة بتتحسب على موبايلك من صفك ودرجاتك والدروس الباقية. لو فاتك يوم، بتتعدل لوحدها تاني يوم.", "The plan is worked out on your phone from your grade, scores and remaining lessons. If you miss a day it adjusts itself the next day.")}</p>`;
  }
  const wday = (n) => new Intl.DateTimeFormat(core.ar() ? "ar-EG" : "en-GB", { weekday: "long" }).format(new Date(2026, 10, 1 + n)); // 1 نوفمبر 2026 = الأحد
  function setupSheet() {
    const s = st(), ex = examInfo();
    openSheet(`<h3>${L("ظبّط خطتك", "Adjust your plan")}</h3>
      <div class="field"><label>${L("تقدر تذاكر قد إيه في اليوم؟", "How long can you study a day?")}</label><div class="rf-opts" id="rfMin">${[30, 45, 60, 90, 120, 180].map((m) => `<button data-v="${m}" aria-pressed="${s.min === m}">${L(`${num(m)} دقيقة`, `${num(m)} min`)}</button>`).join("")}</div></div>
      <div class="field"><label>${L("أيام الإجازة", "Days off")}</label><div class="rf-opts" id="rfOff">${[6, 0, 1, 2, 3, 4, 5].map((n) => `<button data-v="${n}" aria-pressed="${s.off.includes(n)}">${wday(n)}</button>`).join("")}</div></div>
      <div class="field"><label for="rfEx">${L("ميعاد أول امتحان (لو مختلف عندك)", "First exam date (if yours is different)")}</label><input id="rfEx" class="input" type="date" min="${today()}" value="${esc(ex.date)}"></div>
      <div class="sheet-actions"><button class="btn ghost" data-close>${L("إلغاء", "Cancel")}</button><button class="btn" id="rfOk">${L("اعمل الخطة", "Build plan")}</button></div>`, (root) => {
      root.querySelectorAll("#rfMin button").forEach((b) => b.addEventListener("click", () => root.querySelectorAll("#rfMin button").forEach((x) => x.setAttribute("aria-pressed", x === b))));
      root.querySelectorAll("#rfOff button").forEach((b) => b.addEventListener("click", () => b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") !== "true")));
      root.querySelector("#rfOk").addEventListener("click", () => {
        const off = [...root.querySelectorAll('#rfOff [aria-pressed="true"]')].map((b) => +b.dataset.v);
        if (off.length > 5) { toast(L("سيب يومين على الأقل للمذاكرة", "Leave at least two study days")); return; }
        const v = root.querySelector("#rfEx").value, auto = core.nextExam();
        s.min = +(root.querySelector('#rfMin [aria-pressed="true"]') || { dataset: { v: 45 } }).dataset.v; s.off = off;
        s.exam = v && !(auto && auto.date === v) ? v : ""; save(); closeSheet(); core.refresh(false);
      });
    });
  }

  /* ---------- التركيز ---------- */
  let foc = store.get("study:rfFocus", null); // { end, len, who, brk }
  const setFoc = (f) => { foc = f; store.set("study:rfFocus", f); };
  const mmss = (ms) => { const t = Math.max(0, Math.ceil(ms / 1000)); return `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`; };
  const dial = (left, total, label) => { const c = 2 * Math.PI * 54; return `<div class="rf-dial"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="54" class="bg"/><circle cx="60" cy="60" r="54" class="fg" stroke-dasharray="${(c * Math.max(0, left) / total).toFixed(1)} ${c.toFixed(1)}"/></svg><div><b dir="ltr">${mmss(left)}</b><small>${label}</small></div></div>`; };
  function vFocus() {
    const head = `<h2 class="page-title">⏱️ ${L("جلسة تركيز", "Focus session")}</h2>`;
    if (foc && foc.end > Date.now()) {
      return `${head}<div class="rf-center">${me(110, foc.brk ? "wow" : "happy")}<div id="rfDial">${dial(foc.end - Date.now(), foc.len * 6e4, foc.brk ? L("استراحة", "Break") : L("ركّز", "Focus"))}</div>
        <p class="lead">${foc.brk ? L("قوم اتحرك واشرب مية.", "Get up, stretch and drink water.") : L("الموبايل بعيد، وحاجة واحدة بس قدامك.", "Phone away, one thing in front of you.")}</p><button class="btn ghost" data-st="rf" data-a="fstop">${L("وقّف", "Stop")}</button></div>`;
    }
    const y = core.isYoung(core.grade());
    return `${head}<p class="lead">${L("ركّز شوية، وخد استراحة قصيرة، وكرر.", "Focus for a bit, take a short break, repeat.")}</p>
      <div class="rf-center">${me(110)}<div class="rf-opts big">${(y ? [10, 15, 20] : [15, 25, 45]).map((m) => `<button data-st="rf" data-a="fgo" data-m="${m}"><b>${num(m)}</b>${L("دقيقة", "min")}</button>`).join("")}</div>
      <button class="btn ghost" data-st="rf" data-a="fbrk">${L("استراحة 5 دقايق", "5-minute break")}</button></div>
      <p class="small" style="text-align:center">${L(`جلسات النهارده: ${num(cntOf(today()).foc)}`, `Sessions today: ${num(cntOf(today()).foc)}`)}</p>`;
  }
  // الجلسة اللي خلصت بتتحسب للطالب اللي بدأها بس، ولو خلصت من أقل من ساعة
  function settleFocus() {
    if (!foc || foc.end > Date.now()) return false;
    const f = foc; setFoc(null);
    if (Date.now() - f.end > 36e5) return true;
    if (f.brk) { toast(L("خلصت الاستراحة. نكمّل؟", "Break's over. Keep going?")); return true; }
    if (f.who === core.who()) { toast(L("برافو! خلّصت جلسة تركيز 🎉", "Well done! Focus session complete 🎉")); event("foc"); try { if (navigator.vibrate) navigator.vibrate([200, 100, 200]); } catch (e) { /* ignore */ } }
    return true;
  }

  /* ---------- طرق المذاكرة ---------- */
  const TIPS = [
    { y: 1, e: "🧸", t: ["ذاكر باللعب", "Learn by playing"], p: ["عشر دقايق كفاية، وبعدها حركة أو لعب.", "Ten minutes is enough, then move or play."], h: [["اقعدوا مع بعض في نفس الميعاد كل يوم.", "Sit together at the same time every day."], ["خلّيه يحكيلك هو اتعلم إيه.", "Let your child tell you what they learned."], ["كافئ المحاولة مش بس الإجابة الصح.", "Praise the effort, not only right answers."]] },
    { y: 1, e: "🔊", t: ["اقرا بصوت عالي", "Read aloud"], p: ["العين والودن مع بعض بيثبّتوا الكلمة.", "Seeing and hearing together makes words stick."], h: [["اسمع الكلمة من التطبيق وكرّرها 3 مرات.", "Hear the word in the app and repeat it 3 times."], ["دوّر على الحرف في حاجات حواليك.", "Find the letter in things around you."]] },
    { e: "🧠", t: ["اختبر نفسك بدل ما تعيد القراية", "Test yourself instead of rereading"], p: ["استرجاع المعلومة من دماغك بيثبّتها أكتر من قرايتها تاني.", "Pulling an answer from memory fixes it better than reading it again."], h: [["اقرا الدرس مرة واحدة بتركيز.", "Read the lesson once, carefully."], ["اقفله واكتب كل اللي فاكره.", "Close it and write all you remember."], ["افتحه وكمّل الناقص بلون تاني.", "Open it and add what you missed in another colour."], ["حل أسئلة الدرس على طول.", "Do the lesson's questions right away."]] },
    { e: "🔁", t: ["المراجعة المتباعدة", "Spaced review"], p: ["راجع الدرس بعد يوم، وبعد 3 أيام، وبعد أسبوع، وبعد أسبوعين.", "Review a lesson after 1 day, 3 days, a week, then two weeks."], h: [["الخطة هنا بتحسب مواعيد المراجعة لوحدها.", "The plan here works out review dates for you."], ["المراجعة 5 دقايق بس، مش مذاكرة من الأول.", "Five minutes only; it isn't studying from scratch."]], go: ["rfPlan", "افتح خطتي", "Open my plan"] },
    { e: "⏱️", t: ["25 دقيقة تركيز و5 راحة", "25 minutes on, 5 off"], p: ["الوقت القصير المحدد بيسهّل البداية ويقلل السرحان.", "A short fixed time makes it easier to start and stay on task."], h: [["اختار مهمة واحدة.", "Pick one task."], ["ابعد الموبايل أو اقفل الإشعارات.", "Put the phone away or mute it."], ["بعد 4 جلسات خد راحة أطول.", "After 4 sessions, take a longer break."]], go: ["rfFocus", "ابدأ جلسة", "Start a session"] },
    { e: "👩‍🏫", t: ["اشرحها لحد", "Teach it to someone"], p: ["لو عرفت تشرحها ببساطة، تبقى فهمتها.", "If you can explain it simply, you understand it."], h: [["اشرح الدرس لأخوك أو لنفسك بصوت عالي.", "Explain the lesson to a sibling or out loud."], ["المكان اللي وقفت عنده هو اللي محتاج مراجعة.", "Wherever you get stuck is what needs review."]] },
    { e: "🗺️", t: ["خريطة ذهنية", "Mind map"], p: ["للدراسات والعلوم والتاريخ: صفحة واحدة للوحدة كلها.", "For social studies, science and history: one page per unit."], h: [["اكتب عنوان الوحدة في النص.", "Put the unit title in the middle."], ["طلّع فرع لكل درس و3 كلمات بس لكل فرع.", "One branch per lesson, three words each."], ["ارسمها تاني من الذاكرة قبل الامتحان.", "Redraw it from memory before the exam."]] },
    { e: "🔀", t: ["نوّع بين المواد", "Mix your subjects"], p: ["مادتين أو تلاتة في اليوم أحسن من مادة واحدة طول اليوم.", "Two or three subjects a day beat one all day."], h: [["ابدأ بالمادة الأصعب وانت فايق.", "Start with the hardest while you're fresh."], ["بدّل بين مادة فهم ومادة حفظ.", "Alternate problem-solving with memorising."]] },
    { e: "🔧", t: ["كراسة الأخطاء", "Mistakes notebook"], p: ["كل غلطة عرفت سببها دي درجة كسبتها.", "Every mistake you understand is a mark gained."], h: [["التطبيق بيحفظ أخطاءك في كل مادة.", "The app keeps your mistakes per subject."], ["اكتب سبب الغلط: فهم، ولا سرعة، ولا نسيان؟", "Note why: understanding, speed or forgetting?"], ["حلّها تاني بعد يومين.", "Solve them again two days later."]] },
    { e: "📝", t: ["جوه لجنة الامتحان", "In the exam room"], p: ["رتّب وقتك قبل ما تبدأ تحل.", "Plan your time before you start."], h: [["اقرا الورقة كلها في أول 5 دقايق.", "Read the whole paper in the first 5 minutes."], ["ابدأ بالسؤال اللي متأكد منه.", "Start with what you're sure of."], ["لو وقفت أكتر من دقيقتين، علّم السؤال وكمّل.", "Stuck over two minutes? Mark it and move on."], ["سيب 10 دقايق للمراجعة.", "Keep 10 minutes to check."]] },
    { e: "🌙", t: ["ليلة الامتحان", "The night before"], p: ["النوم بيثبّت المعلومات، والسهر بيضيّعها.", "Sleep fixes what you learned; staying up loses it."], h: [["راجع الملخصات والأخطاء بس، مفيش دروس جديدة.", "Only summaries and mistakes; nothing new."], ["جهّز الأقلام والورق المطلوب.", "Pack pens and required papers."], ["نام 8 ساعات وافطر الصبح.", "Sleep 8 hours and eat breakfast."]] }
  ];
  function vTips() {
    const y = core.isYoung(core.grade()), list = TIPS.filter((x) => (y ? x.y : !x.y));
    return `<h2 class="page-title">💡 ${L("طرق المذاكرة", "How to study")}</h2><p class="lead">${y ? L("نصايح ليك ولولي أمرك.", "Tips for you and your parent.") : L("طرق مجرّبة، اختار واحدة وجرّبها النهارده.", "Proven methods. Pick one and try it today.")}</p>
      ${list.map((x, k) => `<details class="rf-tip"${k === 0 ? " open" : ""}><summary><span>${x.e}</span><b>${L(...x.t)}</b></summary><p>${L(...x.p)}</p><ol>${x.h.map((h) => `<li>${L(...h)}</li>`).join("")}</ol>${x.go ? `<button class="btn ghost" data-st="rfgo" data-to="${x.go[0]}">${L(x.go[1], x.go[2])}</button>` : ""}</details>`).join("")}`;
  }

  /* ---------- التحديات ---------- */
  function vChal() {
    const d = today(), c = cntOf(d), w = weekCnt(), WL = weekList(), got = st().got[d] || {}, gw = st().got["w" + iso(weekStart())] || {};
    return `<h2 class="page-title">🎯 ${L("التحديات", "Challenges")}</h2>
      <div class="st-kpis"><div><b>${num(st().stars)}</b><small>⭐ ${L("نجوم", "Stars")}</small></div><div><b>${num(st().streak)}</b><small>🔥 ${L("أيام ورا بعض", "Day streak")}</small></div><div><b>${num(st().best)}</b><small>🏆 ${L("أحسن سلسلة", "Best streak")}</small></div></div>
      <h2 class="sec">${L("تحديات النهارده", "Today")}</h2><div class="rf-tasks">${dayList().map((id) => chalRow(CH[id], c[CH[id][0]], got[id], 10)).join("")}</div>
      <h2 class="sec">${L("تحديات الأسبوع", "This week")}</h2><div class="rf-tasks">${Object.keys(WL).map((id) => chalRow(WL[id], w[WL[id][0]], gw[id], 30)).join("")}</div>
      ${core.socialChal ? core.socialChal() : ""}
      <p class="disclaimer">${L("تحديات اليوم بتتجدد كل يوم، وتحديات الأسبوع كل سبت.", "Daily challenges renew every day, weekly ones every Saturday.")}</p>`;
  }

  /* ---------- شكل الشخصية ---------- */
  function editSheet() {
    const s = st(), d = { ch: s.ch, col: s.col, acc: s.acc };
    openSheet(`<div id="rfEd"><h3>${L("رفيقك في المذاكرة", "Your study buddy")}</h3><div id="rfPv" class="rf-center"></div>
      <div class="field"><label for="rfNm">${L("اسمه إيه؟", "What's its name?")}</label><input id="rfNm" class="input" maxlength="16" autocomplete="off" value="${esc(s.name)}"></div>
      <div class="field"><label>${L("الشكل", "Character")}</label><div class="rf-pick" id="rfCh"></div></div>
      <div class="field"><label>${L("اللون", "Colour")}</label><div class="rf-pick" id="rfCol">${COLS.map((c, i) => `<button class="sw" data-k="col" data-v="${i}" style="background:${c[0]}" aria-label="${L("لون", "Colour")} ${num(i + 1)}"></button>`).join("")}</div></div>
      <div class="field"><label>${L("الإكسسوار", "Accessory")}</label><div class="rf-opts" id="rfAcc">${ACCS.map((a, i) => `<button data-k="acc" data-v="${i}">${L(a[0], a[1])}</button>`).join("")}</div></div>
      <div class="sheet-actions"><button class="btn ghost" data-close>${L("إلغاء", "Cancel")}</button><button class="btn" id="rfSave">${L("حفظ", "Save")}</button></div></div>`, (root) => {
      const q = (x) => root.querySelector(x);
      const paint = () => {
        q("#rfPv").innerHTML = draw(d.ch, d.col, d.acc, "happy", 120);
        q("#rfNm").placeholder = L(CHARS[d.ch][0], CHARS[d.ch][1]);
        q("#rfCh").innerHTML = CHARS.map((c, i) => `<button data-k="ch" data-v="${i}" aria-label="${esc(L(c[2], c[3]))}">${draw(i, d.col, 0, "happy", 54)}</button>`).join("");
        root.querySelectorAll("[data-k]").forEach((b) => b.setAttribute("aria-pressed", d[b.dataset.k] === +b.dataset.v));
      };
      q("#rfEd").addEventListener("click", (e) => { const b = e.target.closest("[data-k]"); if (b) { d[b.dataset.k] = +b.dataset.v; paint(); } });
      q("#rfSave").addEventListener("click", () => { Object.assign(s, d, { name: q("#rfNm").value.trim().slice(0, 16), met: true }); save(); closeSheet(); if (core.onLook) core.onLook(); core.refresh(false); });
      paint();
    });
  }

  /* ================= الربط ================= */
  let tick = null;
  /* ================= مهامي النهارده (الطالب بيكتب خطته بنفسه) =================
     كل مهمة تخلص = نجمتين، ولو خلّص كل المهام (2 على الأقل) = 10 نجوم زيادة. النص بيفضل على الموبايل بس. */
  function my() {
    const s = st(), d = today();
    if (!s.my || s.my.d !== d) { if (s.my && s.my.items && s.my.items.length) s.myPrev = { d: s.my.d, n: s.my.items.length, done: s.my.items.filter((x) => x.done).length }; s.my = { d, items: [], bonus: 0 }; save(); }
    return s.my;
  }
  const myDot = () => { const m = st().my; return !m || m.d !== today() || !m.items.length; };
  function vMine() {
    const m = my(), prev = st().myPrev, n = m.items.length, dn = m.items.filter((x) => x.done).length;
    const yd = prev && gap(prev.d, Date.now()) === 1 ? prev : null;
    return `<h2 class="page-title">✅ ${L("مهامي النهارده", "My tasks today")}</h2>
      <p class="lead">${L("اكتب اللي ناوي تعمله النهارده بنفسك، جنب مهام الخطة. كل مهمة تخلّصها = ⭐⭐، ولو خلّصت كلهم = 10 نجوم زيادة.", "Write what you plan to do today, alongside the plan's tasks. Each task done = ⭐⭐, finish them all = 10 bonus stars.")}</p>
      ${yd ? `<div class="notice">${L(`امبارح خلّصت ${num(yd.done)} من ${num(yd.n)}.`, `Yesterday you finished ${yd.done} of ${yd.n}.`)} ${yd.done === yd.n ? "🎉" : L("النهارده فرصة جديدة 💪", "Today is a new chance 💪")}</div>` : ""}
      <div class="rf-myadd"><input class="input" id="rfMyIn" maxlength="80" placeholder="${esc(L("مثلًا: أحل تمارين الدرس التاني رياضيات", "e.g. Solve the maths lesson 2 exercises"))}" ${n >= 10 ? "disabled" : ""}><button class="btn" data-st="rf" data-a="myAdd" ${n >= 10 ? "disabled" : ""}>${L("ضيف", "Add")}</button></div>
      ${n ? `<div class="nh-prog"><div style="width:${dn / n * 100}%"></div></div><p class="small">${L(`${num(dn)} من ${num(n)}`, `${dn} of ${n}`)}${m.bonus ? " · " + L("خدت النجوم الزيادة 🌟", "Bonus earned 🌟") : ""}</p>` : ""}
      <div class="panel rf-mylist">${m.items.map((x) => `<div class="row"><button class="rf-mycheck ${x.done ? "on" : ""}" data-st="rf" data-a="myTick" data-id="${x.id}" aria-pressed="${!!x.done}" aria-label="${esc(L("خلصت", "Done"))}">${x.done ? "✓" : ""}</button><span class="grow ${x.done ? "rf-mydone" : ""}">${esc(x.t)}</span><button class="rf-mydel" data-st="rf" data-a="myDel" data-id="${x.id}" aria-label="${esc(L("امسح", "Delete"))}">✕</button></div>`).join("") || `<p class="small" style="padding:12px 14px;margin:0">${L("لسه مفيش مهام. اكتب أول مهمة فوق.", "No tasks yet. Add your first one above.")}</p>`}</div>`;
  }
  function myClick(a, el) {
    const m = my();
    if (a === "myAdd") {
      const inp = document.getElementById("rfMyIn"), t = (inp && inp.value || "").trim().slice(0, 80);
      if (!t) { if (inp) inp.focus(); return; }
      if (m.items.length >= 10) return;
      m.items.push({ id: Date.now().toString(36), t, done: 0 }); save(); core.refresh(false);
      setTimeout(() => { const i = document.getElementById("rfMyIn"); if (i) i.focus(); }, 50);
    } else if (a === "myTick") {
      const x = m.items.find((y) => y.id === el.dataset.id); if (!x || x.done) return;
      x.done = 1; award(2);
      if (!m.bonus && m.items.length >= 2 && m.items.every((y) => y.done)) { m.bonus = 1; award(10); toast(L("خلّصت كل مهامك! +10 ⭐", "All tasks done! +10 ⭐")); if (core.cheer) core.cheer("tasksAll"); }
      else if (core.cheer) core.cheer("task");
      save(); if (core.onPoints) core.onPoints(); core.refresh(false);
    } else if (a === "myDel") {
      const x = m.items.find((y) => y.id === el.dataset.id); if (!x || x.done) { if (x) toast(L("المهمة اللي خلصت مبتتمسحش", "Done tasks can't be deleted")); return; }
      m.items = m.items.filter((y) => y !== x); save(); core.refresh(false);
    }
  }

  /* ================= اتحدّى نفسك امبارح ================= */
  function vYday() {
    const res = core.prog().results || [], y = iso(addDays(midnight(), -1));
    const mine = res.filter((r) => iso(midnight(r.at)) === y && r.set && r.set !== "mistakes" && r.kind !== "night");
    const seen = new Set(), list = mine.filter((r) => (seen.has(r.set) ? false : seen.add(r.set)));
    return `<h2 class="page-title">🔁 ${L("اتحدّى نفسك امبارح", "Beat yesterday")}</h2>
      <p class="lead">${L("نفس الامتحانات اللي حلّيتها امبارح. حلّها تاني وشوف درجتك ووقتك اتحسّنوا قد إيه. المنافسة هنا مع نفسك بس.", "The same quizzes you took yesterday. Take them again and see how much your score and time improved. You only compete with yourself.")}</p>
      ${list.length ? `<div class="st-sets">${list.map((r) => `<button class="st-set" data-st="startSet" data-g="${esc(r.g)}" data-s="${esc(r.s)}" data-set="${esc(r.set)}"><span class="st-setic">🔁</span><span class="grow"><b>${esc(r.title)}</b><small>${esc(r.subjName)} · ${L("امبارح", "Yesterday")}: ${num(r.pct)}% · ${mmss(r.dur * 1000)}</small></span><span class="end">${ic("play")}</span></button>`).join("")}</div>`
        : `<div class="st-soon"><p>${L("محلّتش امتحانات امبارح. حلّ امتحان النهارده، وبكرة هتلاقيه هنا تتحدّى بيه نفسك.", "You didn't take quizzes yesterday. Take one today and tomorrow it'll be here to beat.")}</p></div>`}`;
  }

  /* ================= مراجعة قبل النوم + سؤالين الصبح ================= */
  function nightPool() {
    const p = core.prog(), d = today(), g = core.grade(); if (!g) return [];
    const doneToday = Object.keys(p.lessons || {}).filter((id) => iso(midnight(p.lessons[id])) === d);
    const all = core.questions(g);
    let pool = all.filter((x) => doneToday.some((l) => String(x.q.id).startsWith(l + "-")));
    if (pool.length < 5) pool = pool.concat(Object.keys(p.wrong || {}).map((k) => all.find((x) => x.q.id === k)).filter(Boolean));
    if (pool.length < 5) pool = pool.concat(core.shuffle(all).slice(0, 10));
    const uniq = []; const ids = new Set(); pool.forEach((x) => { if (!ids.has(x.q.id)) { ids.add(x.q.id); uniq.push(x); } });
    return uniq;
  }
  const morningDue = () => { const m = st().morning; return !!(m && m.d === today() && !m.done); };
  function vNight() {
    const g = core.grade(); if (!g) return needGrade();
    const h = new Date().getHours(), m = st().morning;
    return `<h2 class="page-title">🌙 ${L("مراجعة قبل النوم", "Bedtime review")}</h2>
      <p class="lead">${L("5 دقايق بس: 5 أسئلة هادية من اللي ذاكرته النهارده. ولما تصحى هتلاقي سؤالين صغيرين يتأكدوا إن المعلومة ثبتت.", "Just 5 minutes: 5 calm questions from what you studied today. When you wake up, two small questions check it stuck.")}</p>
      ${morningDue() ? `<button class="st-cont rf-morning" data-st="rf" data-a="morning"><span class="ic">☀️</span><span class="grow"><b>${L("سؤالين الصبح", "Two morning questions")}</b><small>${L("من مراجعة امبارح بالليل", "From last night's review")}</small></span><span class="end">${ic("play")}</span></button>` : ""}
      <button class="btn block" data-st="rf" data-a="night">🌙 ${L("ابدأ مراجعة النهارده", "Start tonight's review")}</button>
      <p class="small">${h < 18 ? L("أحسن وقت ليها قبل النوم بنص ساعة.", "Best done half an hour before bed.") : L("تصبح على خير بعد ما تخلّص 😴", "Good night after you finish 😴")}${m && m.done && m.d === today() ? " · " + L("حلّيت سؤالين الصبح النهارده ✅", "Morning questions done today ✅") : ""}</p>`;
  }
  function startNight() {
    const pool = nightPool(); if (!pool.length) { toast(L("ذاكر درس الأول وبعدين راجع", "Study a lesson first")); return; }
    const qs = core.shuffle(pool).slice(0, 5), rest = pool.filter((x) => !qs.includes(x));
    const pickM = core.shuffle(qs).slice(0, 2).map((x) => x.q.id);
    st().morning = { d: iso(addDays(midnight(), 1)), ids: pickM, done: 0 }; save();
    scheduleMorning();
    core.beginQuiz({ g: core.grade(), s: qs[0].sub, set: "night", kind: "night", title: L("مراجعة قبل النوم", "Bedtime review"), qs: qs.map((x) => x.q), mode: "practice", minutes: 5 });
    void rest;
  }
  function startMorning() {
    const m = st().morning; if (!m) return;
    const all = core.questions(core.grade()), qs = m.ids.map((id) => all.find((x) => x.q.id === id)).filter(Boolean);
    if (!qs.length) { m.done = 1; save(); core.refresh(false); return; }
    m.done = 1; save();
    core.beginQuiz({ g: core.grade(), s: qs[0].sub, set: "night", kind: "night", title: L("سؤالين الصبح", "Morning questions"), qs: qs.map((x) => x.q), mode: "practice", minutes: 3 });
  }
  async function scheduleMorning() {
    const LN = window.Capacitor && Capacitor.Plugins && Capacitor.Plugins.LocalNotifications; if (!LN) return;
    try {
      const p = await LN.checkPermissions(); if (p.display !== "granted") return;
      const at = addDays(midnight(), 1); at.setHours(7, 15, 0, 0);
      await LN.cancel({ notifications: [{ id: 7715 }] }).catch(() => {});
      await LN.schedule({ notifications: [{ id: 7715, title: L("☀️ صباح الخير!", "☀️ Good morning!"), body: L("سؤالين صغيرين من مراجعة امبارح مستنيينك في مذاكرتي.", "Two quick questions from last night's review are waiting in Study."), schedule: { at } }] });
    } catch (e) {}
  }

  /* ================= دفتر القلق =================
     الطالب يكتب اللي مخوّفه (بيفضل على الموبايل بس)، ورحّال يرد بنقط قوته الحقيقية من درجاته ومذاكرته. من غير ذكاء اصطناعي. */
  function strengths() {
    const p = core.prog(), res = (p.results || []).filter((x) => x.kind !== "night"), out = [];
    const by = {}; res.forEach((x) => { if (!x.subjName) return; (by[x.subjName] = by[x.subjName] || []).push(x); });
    Object.keys(by).map((k) => { const l = by[k].slice(-3); return { k, n: l.length, avg: Math.round(l.reduce((a, b) => a + b.pct, 0) / l.length) }; })
      .filter((x) => x.avg >= 60).sort((a, b) => b.avg - a.avg).slice(0, 3)
      .forEach((x) => out.push(L(`إنت جايب متوسط ${num(x.avg)}% في آخر ${num(x.n)} ${x.n === 1 ? "امتحان" : "امتحانات"} ${x.k}.`, `You average ${x.avg}% in your last ${x.n} ${x.k} quiz${x.n === 1 ? "" : "zes"}.`)));
    const ln = Object.keys(p.lessons || {}).length; if (ln) out.push(L(`ذاكرت ${num(ln)} درس لحد دلوقتي. ده مجهود حقيقي.`, `You've studied ${ln} lessons so far. That's real effort.`));
    if (st().best >= 2) out.push(L(`أطول سلسلة مذاكرة ليك ${num(st().best)} يوم ورا بعض.`, `Your longest study streak is ${st().best} days in a row.`));
    const up = res.filter((x, i) => res.slice(0, i).some((y) => y.set === x.set && y.pct < x.pct)).length; if (up) out.push(L(`اتحسّنت في ${num(up)} امتحان لما حلّيته تاني.`, `You improved on ${up} quiz retakes.`));
    return out;
  }
  function vWorry() {
    const w = st().worry || [], sg = strengths();
    return `<h2 class="page-title">💭 ${L("دفتر القلق", "Worry notebook")}</h2>
      <p class="lead">${L("اكتب اللي مخوّفك قبل الامتحان. الكتابة لوحدها بتهدّي، واللي بتكتبه بيفضل على موبايلك بس.", "Write what worries you before the exam. Writing it down helps, and it stays on your phone only.")}</p>
      <textarea class="input" id="rfWorryIn" rows="3" maxlength="300" placeholder="${esc(L("مثلًا: خايف أنسى قوانين الرياضيات", "e.g. I'm afraid I'll forget the maths rules"))}"></textarea>
      <button class="btn block" data-st="rf" data-a="worry" style="margin-top:8px">💭 ${L("اكتبها وخلّيها هنا", "Write it down")}</button>
      ${w.length ? `<div class="rf-worry-reply"><b>${esc(myName())}:</b> ${L("أنا فاهمك، والقلق ده طبيعي قبل أي امتحان. بس بص على الحقيقة:", "I get it, it's normal to worry before exams. But look at the facts:")}
        <ul>${(sg.length ? sg : [L("لسه بتبدأ، وكل درس بتذاكره بيقرّبك. ابدأ بدرس واحد صغير النهارده.", "You're just starting, and every lesson brings you closer. Start with one small lesson today.")]).map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
        <p class="small">${L("جرّب: نَفَس عميق 4 ثواني، واكتم 4، وطلّعه في 6. وكلّم حد بتحبه لو القلق كبير.", "Try: breathe in 4s, hold 4s, out 6s. Talk to someone you love if it feels big.")}</p></div>` : ""}
      ${w.length ? `<h2 class="sec">${L("اللي كتبته", "What you wrote")}</h2><div class="panel">${w.slice().reverse().map((x) => `<div class="row"><span class="grow">${esc(x.t)}<small class="s" style="display:block">${esc(new Date(x.at).toLocaleDateString(core.ar() ? "ar-EG" : "en-GB"))}</small></span><button class="rf-mydel" data-st="rf" data-a="worryDel" data-id="${x.at}">✕</button></div>`).join("")}</div>` : ""}`;
  }

  function view(r) { settleFocus(); return ({ rfPlan: vPlan, rfFocus: vFocus, rfTips: vTips, rfChal: vChal, rfMine: vMine, rfYday: vYday, rfNight: vNight, rfWorry: vWorry }[r.v] || vPlan)(); }
  function mount(root, r) {
    clearInterval(tick); tick = null;
    if (!foc) return;
    tick = setInterval(() => {
      if (foc && foc.end <= Date.now()) { clearInterval(tick); tick = null; settleFocus(); if (r && r.v === "rfFocus") core.refresh(false); return; }
      const el = root && r && r.v === "rfFocus" && root.querySelector("#rfDial");
      if (el && foc) el.innerHTML = dial(foc.end - Date.now(), foc.len * 6e4, foc.brk ? L("استراحة", "Break") : L("ركّز", "Focus"));
    }, 1000);
  }
  function click(el) {
    const a = el.dataset.a, s = st();
    if (a === "myAdd" || a === "myTick" || a === "myDel") return myClick(a, el);
    if (a === "night") return startNight();
    if (a === "worry") { const i = document.getElementById("rfWorryIn"), t = (i && i.value || "").trim().slice(0, 300); if (!t) { if (i) i.focus(); return; } s.worry = (s.worry || []).concat([{ t, at: Date.now() }]).slice(-20); save(); core.refresh(false); return; }
    if (a === "worryDel") { s.worry = (s.worry || []).filter((x) => String(x.at) !== el.dataset.id); save(); core.refresh(false); return; }
    if (a === "morning") return startMorning();
    if (a === "edit") editSheet();
    else if (a === "setup") setupSheet();
    else if (a === "tick") {
      const t = s.plan && s.plan.tasks.find((x) => x.id === el.dataset.id); if (!t || isDone(t)) return;
      s.plan.ticks[t.id] = 1;
      if (t.k === "rev") { const r = revState(t.l, core.prog().lessons[t.l] || Date.now()); s.rev[t.l] = [r.n + 1, Date.now()]; }
      const c = cntOf(today());
      if (!c.plan && s.plan.tasks.every(isDone)) { c.plan = 1; s.cnt[today()] = c; award(15); claims(); toast(L("خلّصت خطة النهارده! 🎉", "Today's plan is done! 🎉")); if (core.onPoints) core.onPoints(); }
      save(); core.refresh(false);
    }
    else if (a === "fgo") { setFoc({ end: Date.now() + el.dataset.m * 6e4, len: +el.dataset.m, who: core.who() }); core.refresh(false); }
    else if (a === "fbrk") { setFoc({ end: Date.now() + 3e5, len: 5, brk: 1, who: core.who() }); core.refresh(false); }
    else if (a === "fstop") { setFoc(null); core.refresh(false); }
  }
  const resetWho = () => { store.set("study:rf:" + core.who(), {}); S = null; };

  return {
    card, view, mount, click, event, draw, dial, me, hero, resetWho,
    look: () => ({ f: st().ch, c: st().col }),
    boardDay: () => ({ d: utcDay(), n: st().up && st().up.d === utcDay() ? st().up.n : 0 }),
    counts: { chars: CHARS.length, cols: COLS.length },
    _test: { gather, build, needMins, st, isDone, curPlan, daily, weekCnt, today }
  };
};
