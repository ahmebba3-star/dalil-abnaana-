/* ================= الأصدقاء والمتصدرين والتحديات والغرف =================
 * أمان الأطفال الأول:
 * - مفيش شات ولا أي خانة كتابة بتوصل لحد تاني: الاسم المستعار من كلمات جاهزة، والتشجيع عبارات جاهزة.
 * - من 13 سنة (وأولى إعدادي وطالع): الطالب يدخل لوحده ويقبل أصحابه بنفسه، وولي الأمر اختياري.
 * - أصغر من كده (من رابعة ابتدائي): ولي الأمر هو اللي بيفعّل القسم وبيوافق على كل صديق.
 * - مفيش بحث عن طلاب، والصداقة بكود بس.
 * القواعد اللي بتطبّق ده على الخادم في firestore.rules.
 * Friends, leaderboard, friend challenges and study rooms. No free text ever leaves the device.
 */
window.DalilSocial = function (core, db) {
  "use strict";
  const { esc, icon, ic, num, store, toast, openSheet, closeSheet } = core;
  const L = (a, e) => (core.ar() ? a : e);
  const DAY = 864e5, MAXF = 20, CAP = 150;
  const PLAY = "https://play.google.com/store/apps/details?id=com.dalil.egyptiansabroad";

  /* ---------- الاسم المستعار: رقمين من قوايم ثابتة + رقم ---------- */
  const AN = [["الصقر", "Falcon"], ["النمر", "Tiger"], ["الأسد", "Lion"], ["الدلفين", "Dolphin"], ["الحصان", "Horse"], ["الفهد", "Cheetah"], ["الهدهد", "Hoopoe"], ["الغزال", "Gazelle"], ["النسر", "Eagle"], ["الباندا", "Panda"], ["القمر", "Moon"], ["النجم", "Star"], ["البرق", "Lightning"], ["الكوكب", "Planet"], ["الربّان", "Captain"], ["المستكشف", "Explorer"]];
  const AD = [["الذكي", "Clever"], ["السريع", "Swift"], ["الشجاع", "Brave"], ["الهادي", "Calm"], ["النشيط", "Active"], ["اللامع", "Shiny"], ["المجتهد", "Diligent"], ["الذهبي", "Golden"], ["الفضّي", "Silver"], ["المرح", "Cheerful"], ["القوي", "Strong"], ["الصبور", "Patient"], ["المبدع", "Creative"], ["الأزرق", "Blue"], ["الأخضر", "Green"], ["الطيّب", "Kind"]];
  const CHEER = [["أنا هنا 👋", "I'm here 👋"], ["يلا نركّز 💪", "Let's focus 💪"], ["شطور! 👏", "Well done! 👏"], ["كمّل، قرّبنا ⏳", "Keep going ⏳"], ["خلّصت درس ✅", "Finished a lesson ✅"], ["سؤال صعب 🤔", "Tough one 🤔"], ["استراحة 🥤", "Break time 🥤"], ["شكرًا ❤️", "Thanks ❤️"]];
  const idx = (v, n) => Math.max(0, Math.min(n - 1, Math.floor(Number(v)) || 0));
  const alias = (c) => { const a = AN[idx(c.a, AN.length)], b = AD[idx(c.b, AD.length)], n = Math.max(10, Math.min(99, Math.floor(Number(c.n)) || 10)); return L(`${a[0]} ${b[0]} ${num(n)}`, `${b[1]} ${a[1]} ${num(n)}`); };
  const rnd = (n) => Math.floor(Math.random() * n);
  const newAlias = () => ({ a: rnd(AN.length), b: rnd(AD.length), n: 10 + rnd(90) });
  const face = (c, size) => core.raf.draw(c.f, c.c, 0, "happy", size);
  const pub = (c) => ({ a: c.a, b: c.b, n: c.n, f: c.f, c: c.c });
  function rid(len, A) { const b = new Uint8Array(len); crypto.getRandomValues(b); return Array.from(b, (x) => A[x % A.length]).join(""); }
  const AZ = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";

  const utcDay = () => Math.floor(Date.now() / DAY);
  const week = (d) => Math.floor(((d == null ? utcDay() : d) + 5) / 7); // من السبت للجمعة
  const isPerm = (e) => /permission|PERMISSION/.test(String((e && (e.message || e.code)) || e || ""));
  const errText = (e) => (isPerm(e) ? L("العملية اترفضت. اتأكد إن التطبيق متحدّث، وإن القسم متفعّل عندك.", "That was refused. Check the app is up to date and this section is turned on.") : L("في مشكلة في الاتصال، جرّب تاني.", "Connection problem. Try again."));

  /* ---------- مسارات البيانات ---------- */
  const pCard = (s) => "social/" + s, pFr = (s, f) => `students/${s}/friends/${f}`, pRow = (w, g, s) => `board/${w}/${g}/${s}`;
  const pDuels = (x, y) => { const [a, b] = [x, y].sort(); return `pairs/${a}/with/${b}/duels`; };
  const older = (g) => !!g && !core.isYoung(g);

  const dropRows = (sid, g) => Promise.all([0, 1, 2, 3, 4, 5].map((i) => db.del(pRow(week() - i, g, sid))));

  /* ---------- تحميل ---------- */
  const mem = {}; // sid -> { at, loading, card, friends, err }
  const of = (sid) => mem[sid] || {};
  const active = (sid) => ((mem[sid] || {}).friends || []).filter((f) => f.ok && f.their && f.their.ok && f.card);
  async function load(sid, g, force) {
    const c = mem[sid];
    if (!db || !sid || (c && c.loading) || (c && !force && Date.now() - c.at < 3e5)) return;
    const m = mem[sid] = Object.assign({ friends: [] }, c, { loading: true, at: Date.now(), err: null });
    try {
      let card = await db.get(pCard(sid));
      if (card && older(g) && card.g !== g) { const old = card.g; if (core.solo()) { if (!core.soloGradeOk(g)) { m.card = card; m.loading = false; return; } await core.setSoloGrade(sid, g); } card = Object.assign(pub(card), { g }); await db.set(pCard(sid), card); await dropRows(sid, old); }
      m.card = card;
      const list = card ? await db.list(`students/${sid}/friends`, { limit: MAXF + 10 }) : [];
      m.friends = (await Promise.all(list.map(async (f) => {
        const [their, fc] = await Promise.all([db.get(pFr(f.id, sid)).catch(() => null), db.get(pCard(f.id)).catch(() => null)]);
        const row = fc ? await db.get(pRow(week(), fc.g, f.id)).catch(() => null) : null;
        return { id: f.id, ok: f.ok === true, their, card: fc, p: row ? row.p : 0 };
      }))).filter((f) => f.card && f.their);
    } catch (e) { m.err = e; }
    m.loading = false;
    core.rerender();
  }

  /* ---------- تفعيل ولي الأمر ---------- */
  async function turnOn(k) {
    const look = core.raf.look();
    await db.set(pCard(k.id), Object.assign(newAlias(), { f: look.f, c: look.c, g: k.grade }));
    await load(k.id, k.grade, true);
  }
  /* ---------- دخول الطالب لوحده: 13 سنة وطالع ----------
   * الشهر والسنة مش بيتحفظوا ولا بيتبعتوا؛ بنحفظ على الموبايل بس الوقت اللي يكمّل فيه 13. */
  const AGE = 13;
  const okFrom = (y, m) => new Date(y + AGE, m, 1).getTime(); // أول الشهر اللي بعد شهر الميلاد
  const tooYoung = () => openSheet(`<h3>${L("محتاج ولي الأمر", "A parent is needed")}</h3><p class="lead" style="margin:0 0 12px">${L("القسم ده لوحدك من 13 سنة. ولي الأمر يقدر يفعّلهولك من حسابه، وباقي مذاكرتي كله مفتوح ليك دلوقتي.", "You can join on your own from age 13. A parent can turn it on from their account, and the rest of Study is open to you now.")}</p><div class="sheet-actions"><button class="btn" data-close>${L("تمام", "OK")}</button></div>`);
  function startSheet() {
    if (!db) return;
    if (store.get("study:soFrom", 0) > Date.now()) { tooYoung(); return; }
    const g0 = core.grade(), Y = new Date().getFullYear(), opt = (v, t) => `<option value="${esc(v)}">${esc(t)}</option>`, none = `<option value=""></option>`;
    const months = Array.from({ length: 12 }, (_, i) => opt(i + 1, new Date(2024, i, 15).toLocaleDateString(core.ar() ? "ar-EG" : "en", { month: "long" }))).join("");
    openSheet(`<h3>${L("ادخل مع أصحابك", "Join your friends")}</h3>
      <div class="field"><label for="ssM">${L("شهر ميلادك", "Birth month")}</label><select id="ssM" class="input">${none}${months}</select></div>
      <div class="field"><label for="ssY">${L("سنة ميلادك", "Birth year")}</label><select id="ssY" class="input">${none}${Array.from({ length: 40 }, (_, i) => opt(Y - 4 - i, String(Y - 4 - i))).join("")}</select></div>
      ${core.soloGradeOk(g0) ? "" : `<div class="field"><label for="ssG">${L("صفك", "Your grade")}</label><select id="ssG" class="input">${none}${core.grades().map((g) => opt(g.id, core.gradeName(g.id))).join("")}</select></div>`}
      <p class="small">${L("اللي هيظهر لغيرك: اسم مستعار وشكل رفيقك وصفك ونقطك بس. مش بنطلب اسمك ولا إيميلك، وتاريخ ميلادك مش بيتبعت.", "Others see only a nickname, your buddy, grade and points. We don't ask for your name or email, and your birth date is never sent.")}</p>
      <div class="sheet-actions"><button class="btn ghost" data-close>${L("إلغاء", "Cancel")}</button><button class="btn" id="ssGo">${L("ابدأ", "Start")}</button></div>`, (root) => {
      const b = root.querySelector("#ssGo");
      b.addEventListener("click", async () => {
        const val = (id) => { const e = root.querySelector(id); return e ? e.value : ""; }, m = +val("#ssM"), y = +val("#ssY"), g = core.soloGradeOk(g0) ? g0 : val("#ssG");
        if (!m || !y || !g) { toast(L("كمّل البيانات الأول", "Fill in all the fields first")); return; }
        const from = okFrom(y, m); store.set("study:soFrom", from);
        if (from > Date.now()) { tooYoung(); return; }
        b.disabled = true;
        try { await start(g); closeSheet(); core.refresh(true); } catch (e) { b.disabled = false; toast(errText(e)); }
      });
    });
  }
  async function start(g) {
    const sid = core.sid() || await core.startSolo(g);
    await turnOn({ id: sid, grade: g });
    syncPoints();
  }
  async function unfriend(sid, f) {
    const p = pDuels(sid, f);
    const d = await db.list(p, { limit: 50 });
    await Promise.all(d.map((x) => db.del(`${p}/${x.id}`)));
    await Promise.all([db.del(pFr(f, sid)), db.del(pFr(sid, f))]);
  }
  // مسح كل أثر للطالب من القسم الاجتماعي (إيقاف القسم أو حذف الابن)
  async function purge(k, strict) {
    if (!db) return;
    try {
      const list = await db.list(`students/${k.id}/friends`, { limit: 50 });
      for (const f of list) await unfriend(k.id, f.id);
      const c = await db.get(`students/${k.id}/codes/friend`);
      if (c && c.code) { await db.del("friendCodes/" + c.code); await db.del(`students/${k.id}/codes/friend`); }
      const card = await db.get(pCard(k.id)), gs = [...new Set([k.grade, card && card.g].filter(older))];
      await Promise.all(gs.map((g) => dropRows(k.id, g)));
      if (card) await db.del(pCard(k.id));
      delete mem[k.id];
    } catch (e) { if (strict || !isPerm(e)) throw e; } // قواعد قديمة على الخادم = القسم عمره ما اشتغل
  }

  /* ---------- كود الصداقة ---------- */
  async function myCode(sid) {
    const old = await db.get(`students/${sid}/codes/friend`);
    if (old && old.exp > Date.now() + 36e5) return old;
    if (old && old.code) await db.del("friendCodes/" + old.code);
    const code = rid(8, AZ), exp = Date.now() + 2 * DAY;
    await db.set("friendCodes/" + code, { sid, expiresAt: exp });
    await db.set(`students/${sid}/codes/friend`, { code, exp });
    return { code, exp };
  }
  async function addFriend(sid, code) {
    const c = await db.get("friendCodes/" + code).catch(() => null);
    if (!c || !c.sid) throw new Error("bad-code");
    if (c.sid === sid) throw new Error("self");
    if (of(sid).friends.length >= MAXF) throw new Error("full");
    if (await db.get(pFr(sid, c.sid)).catch(() => null)) throw new Error("dup");
    const d = { ok: false, at: Date.now(), code };
    await db.batch([[pFr(sid, c.sid), d], [pFr(c.sid, sid), d]]);
    if (core.solo()) await db.update(pFr(sid, c.sid), { ok: true }); // هو اللي طلب الصداقة
  }

  /* ---------- نقط الأسبوع ---------- */
  let syncT = null;
  function syncPoints() { clearTimeout(syncT); syncT = setTimeout(() => { pushPoints().catch(() => {}); }, 2500); }
  async function pushPoints() {
    const sid = core.sid(), g = core.grade();
    if (!db || !sid || !older(g)) return;
    if (!mem[sid]) await load(sid, g);
    const card = of(sid).card; if (!card) return;
    const b = core.raf.boardDay(), dp = Math.min(CAP, b.n), path = pRow(week(b.d), g, sid);
    if (!dp) return;
    const old = await db.get(path);
    if (old && old.d === b.d && old.dp >= dp) return;
    const p = !old ? dp : old.d === b.d ? old.p + dp - old.dp : old.p + dp;
    await db.set(path, Object.assign(pub(card), { d: b.d, dp, p }));
    board.at = 0;
  }
  const board = { at: 0, key: "", rows: null, err: null, loading: false };
  async function loadBoard(g) {
    const key = week() + g;
    if (board.loading || (board.key === key && Date.now() - board.at < 3e5)) return;
    if (board.key !== key) board.rows = null;
    Object.assign(board, { key, loading: true, err: null, at: Date.now() });
    try { board.rows = await db.list(`board/${week()}/${g}`, { order: ["p", "desc"], limit: 30 }); } catch (e) { board.err = e; }
    board.loading = false; core.rerender();
  }

  /* ---------- الصفحات ---------- */
  const title = (e, a, b) => `<h2 class="page-title">${e} ${L(a, b)}</h2>`;
  // بيرجّع رسالة بدل الصفحة لو القسم مش متاح للطالب ده
  function gate() {
    if (!db) return `<div class="st-soon"><b>${L("القسم ده في تطبيق الأندرويد", "This section is in the Android app")}</b><p>${L("الأصدقاء والمتصدرين والغرف شغالين في التطبيق بس.", "Friends, leaderboard and rooms work only in the app.")}</p><a class="btn" href="${PLAY}" target="_blank" rel="noopener">${L("حمّل التطبيق", "Get the app")}</a></div>`;
    const sid = core.sid(), g = core.grade();
    if (g && !older(g)) return `<div class="st-soon"><p>${L("القسم ده من رابعة ابتدائي وطالع. تحديات رفيقك متاحة ليك دلوقتي!", "This section starts from Primary 4. Your buddy's challenges are open to you now!")}</p><button class="btn" data-st="rfgo" data-to="rfChal">${L("التحديات", "Challenges")}</button></div>`;
    if (!sid && !core.linked() && g && !core.soloGradeOk(g) && older(g)) return `<div class="st-soon"><b>${L("محتاج موافقة ولي الأمر", "A parent's approval is needed")}</b><p>${L("في ابتدائي، ولي الأمر يضيفك في حسابه ويفعّل القسم، وتربط موبايلك بالكود. من أولى إعدادي و13 سنة تقدر تدخل لوحدك.", "In primary, a parent adds you, turns this on and gives you a link code. From Prep 1 and age 13 you can join on your own.")}</p><button class="btn" data-st="studentLink">${L("عندي كود ربط", "I have a link code")}</button> <button class="link-btn" data-st="parent">${L("حساب ولي الأمر", "Parent account")}</button></div>`;
    if (!sid && core.linked()) return `<div class="st-soon"><b>${L("الجهاز اتشال من حساب ولي أمرك", "This device was unlinked")}</b><p>${L("اربطه بكود جديد، أو الغي الربط من إعدادات المذاكرة وادخل لوحدك.", "Link it with a new code, or unlink in Study settings and join on your own.")}</p><button class="btn" data-st="studentLink">${L("اربط بكود", "Link with a code")}</button></div>`;
    if (!sid) return `<div class="st-soon"><b>${L("ادخل مع أصحابك", "Join your friends")}</b><p>${L("لو عندك 13 سنة أو أكتر، ابدأ لوحدك في ثواني: من غير إيميل ولا كود ولا موافقة.", "If you're 13 or older, start on your own in seconds: no email, code or approval.")}</p><button class="btn" data-st="so" data-a="start">${L("ابدأ", "Start")}</button><p class="small" style="margin-top:14px">${L("أصغر من 13؟ ولي الأمر يفعّلهولك من حسابه.", "Under 13? A parent turns it on from their account.")}</p><button class="link-btn" data-st="studentLink">${L("عندي كود ربط", "I have a link code")}</button> <button class="link-btn" data-st="parent">${L("حساب ولي الأمر", "Parent account")}</button></div>`;
    if (core.solo() && !core.soloGradeOk(g)) return `<div class="st-soon"><p>${L("الدخول لوحدك من أولى إعدادي وطالع. راجع صفك في مذاكرتي.", "Joining on your own starts from Prep 1. Check your grade in Study.")}</p></div>`;
    load(sid, g);
    const m = of(sid);
    if (m.err && !m.card) return `<div class="card"><p style="margin:0 0 10px">${esc(errText(m.err))}</p><button class="btn ghost" data-st="so" data-a="reload">${ic("redo")}${L("جرّب تاني", "Try again")}</button></div>`;
    if (m.loading && !m.card) return core.loadingBlock();
    if (!m.card && core.solo()) return `<div class="st-soon"><b>${L("فاضل خطوة", "One step left")}</b><p>${L("ملفك لسه ما اكتملش. اضغط كمّل والنت شغال.", "Your profile isn't finished. Tap Continue while online.")}</p><button class="btn" data-st="so" data-a="finish">${L("كمّل", "Continue")}</button></div>`;
    if (!m.card) return `<div class="st-soon"><b>${L("ولي أمرك لسه ما فعّلش القسم", "Your parent hasn't turned this on yet")}</b><p>${L("اطلب منه يفتح «حساب ولي الأمر»، يدخل على اسمك، ويفعّل «الأصدقاء والمتصدرين».", "Ask them to open “Parent account”, tap your name and turn on “Friends and leaderboard”.")}</p><button class="btn ghost" data-st="so" data-a="reload">${ic("redo")}${L("اتفعّل؟ حدّث", "Done? Refresh")}</button></div>`;
    return "";
  }
  const pageErr = (m) => (m.err ? `<div class="notice">${esc(errText(m.err))} <button class="link-btn" data-st="so" data-a="reload">${L("جرّب تاني", "Try again")}</button></div>` : "");

  function vHome() {
    const head = title("🤝", "الأصدقاء", "Friends"), no = gate(); if (no) return head + no;
    const sid = core.sid(), m = of(sid), on = active(sid), wait = m.friends.filter((f) => !on.includes(f));
    return `${head}
      <section class="rf-hero"><span class="rf-face">${face(m.card, 72)}</span><div class="grow"><small>${L("اسمك قدام أصحابك", "Your name to friends")}</small><b class="rf-name">${esc(alias(m.card))}</b><p class="rf-say">${L("محدش بيشوف اسمك الحقيقي.", "Nobody sees your real name.")}</p><button class="link-btn" data-st="so" data-a="alias">${ic("redo")}${L("اسم تاني", "New name")}</button></div></section>
      ${pageErr(m)}
      <div class="rf-two"><button class="btn" data-st="so" data-a="code">${icon("key")}${L("كود الصداقة بتاعي", "My friend code")}</button><button class="btn ghost" data-st="so" data-a="enter">${icon("plus")}${L("ضيف صديق", "Add a friend")}</button></div>
      <h2 class="sec">${L("أصحابي", "My friends")}<button data-st="so" data-a="reload">${L("حدّث", "Refresh")}</button></h2>
      ${on.length ? `<div class="rf-tasks">${on.map((f) => `<div class="so-fr"><span class="rf-face">${face(f.card, 46)}</span><span class="grow"><b>${esc(alias(f.card))}</b><small>${esc(core.gradeName(f.card.g))} · ${num(f.p)}⭐</small></span>
        ${f.their.room ? `<button class="btn" data-st="so" data-a="join" data-r="${esc(f.their.room)}">${L("ادخل غرفته", "Join room")}</button>` : f.card.g === core.grade() ? `<button class="btn ghost" data-st="so" data-a="duel" data-f="${esc(f.id)}">⚔️ ${L("تحدّاه", "Challenge")}</button>` : ""}
        <button class="icon-btn" data-st="so" data-a="unf" data-f="${esc(f.id)}" aria-label="${esc(L("شيل الصديق", "Remove friend"))}">${icon("x")}</button></div>`).join("")}</div>` : `<div class="panel"><div class="empty">${L("لسه مفيش أصحاب. ابعت كودك لصاحبك، أو اكتب كوده.", "No friends yet. Share your code or enter theirs.")}</div></div>`}
      ${wait.length ? `<h2 class="sec">${L("مستني الموافقة", "Waiting for approval")}</h2><div class="rf-tasks">${wait.map((f) => `<div class="so-fr"><span class="rf-face">${face(f.card, 46)}</span><span class="grow"><b>${esc(alias(f.card))}</b><small>${!f.ok ? (core.solo() ? L("عايز يصاحبك. تعرفه؟", "Wants to be friends. Do you know them?") : L("ولي أمرك لسه ما وافقش", "Your parent hasn't approved yet")) : L("مستني موافقة الطرف التاني", "Waiting for the other side")}</small></span>${!f.ok && core.solo() ? `<button class="btn" data-st="so" data-a="appr" data-f="${esc(f.id)}">${L("اقبل", "Accept")}</button>` : ""}<button class="icon-btn" data-st="so" data-a="unf" data-f="${esc(f.id)}" aria-label="${esc(L("إلغاء", "Cancel"))}">${icon("x")}</button></div>`).join("")}</div>` : ""}
      <p class="disclaimer">${L("ضيف بس أصحابك اللي تعرفهم بجد. مفيش شات هنا.", "Only add friends you really know. There's no chat here.")}</p>${core.solo() ? `<button class="link-btn" data-st="so" data-a="quit">${L("اخرج من القسم وامسح ملفي", "Leave and delete my profile")}</button>` : ""}`;
  }

  function vBoard(r) {
    const head = title("🏆", "المتصدرين", "Leaderboard"), no = gate(); if (no) return head + no;
    const sid = core.sid(), g = core.grade(), fr = r.k === "fr", m = of(sid);
    if (!fr) loadBoard(g);
    const mine = (board.rows || []).find((x) => x.id === sid);
    let rows = board.rows;
    if (fr) { loadBoard(g); rows = active(sid).map((f) => Object.assign({ id: f.id, p: f.p, g: f.card.g }, pub(f.card))).concat([Object.assign({ id: sid, p: mine ? mine.p : m.myP || 0, g }, pub(m.card))]).sort((a, b) => b.p - a.p); }
    const medal = (i) => (i < 3 ? ["🥇", "🥈", "🥉"][i] : num(i + 1));
    return `${head}<p class="lead">${L("نقط الأسبوع ده، وبتبدأ من جديد كل سبت.", "This week's points, starting fresh every Saturday.")}</p>
      <div class="seg"><button data-st="so" data-a="tab" data-k="" aria-pressed="${!fr}">${esc(core.gradeName(g))}</button><button data-st="so" data-a="tab" data-k="fr" aria-pressed="${fr}">${L("أصحابي", "Friends")}</button></div>
      ${!fr && board.err ? `<div class="notice" style="margin-top:12px">${esc(errText(board.err))}</div>` : ""}
      ${rows == null ? (board.err ? "" : core.loadingBlock()) : rows.length ? `<ol class="so-board">${rows.map((x, i) => `<li class="${x.id === sid ? "me" : ""}"><span class="so-n">${medal(i)}</span><span class="rf-face">${face(x, 42)}</span><span class="grow"><b>${esc(alias(x))}${x.id === sid ? ` <small>(${L("أنت", "you")})</small>` : ""}</b>${fr ? `<small>${esc(core.gradeName(x.g))}</small>` : ""}</span><b class="so-p">${num(x.p)}⭐</b></li>`).join("")}</ol>` : `<div class="panel" style="margin-top:12px"><div class="empty">${L("لسه محدش جمع نقط الأسبوع ده. خلّيك الأول!", "No points yet this week. Be the first!")}</div></div>`}
      <p class="disclaimer">${L(`النقط من الدروس والامتحانات والتركيز والتحديات، وبحد أقصى ${num(CAP)} نقطة في اليوم علشان المنافسة تبقى عادلة. الأسماء كلها مستعارة.`, `Points come from lessons, quizzes, focus and challenges, up to ${num(CAP)} a day to keep it fair. All names are nicknames.`)}</p>`;
  }

  /* ---------- تحدي صديق ---------- */
  const duels = {}; // fid -> { at, list }
  let duelRes = null;
  async function loadDuels(force) {
    const sid = core.sid(), g = core.grade();
    await Promise.all(active(sid).filter((f) => f.card.g === g).map(async (f) => {
      const c = duels[f.id]; if (c && !force && Date.now() - c.at < 12e4) return;
      duels[f.id] = { at: Date.now(), list: c ? c.list : null };
      const p = pDuels(sid, f.id);
      try {
        const l = await db.list(p, { order: ["at", "desc"], limit: 6 });
        l.filter((x) => Date.now() - x.at > 14 * DAY).forEach((x) => db.del(`${p}/${x.id}`).catch(() => {}));
        duels[f.id].list = l.filter((x) => Date.now() - x.at <= 14 * DAY).slice(0, 3);
      } catch (e) { duels[f.id].list = duels[f.id].list || []; }
      core.rerender();
    }));
  }
  const side = (sid, fid) => (sid < fid ? ["ra", "rb"] : ["rb", "ra"]);
  const better = (x, y) => (x.sc !== y.sc ? x.sc - y.sc : y.t - x.t);
  function verdict(d, sid, fid) {
    const [a, b] = side(sid, fid), me = d[a], he = d[b];
    if (!me) return null;
    if (!he) return L("مستني صاحبك يلعب", "Waiting for your friend");
    const v = better(me, he);
    return v > 0 ? L("كسبت! 🏆", "You won! 🏆") : v < 0 ? L("صاحبك كسب المرة دي", "Your friend won this time") : L("تعادل 🤝", "It's a tie 🤝");
  }
  function duelRow(f, d) {
    const sid = core.sid(), sub = core.subjectOf(d.g, d.s), [a, b] = side(sid, f.id), v = verdict(d, sid, f.id);
    return `<div class="so-fr"><span class="rf-face">${face(f.card, 42)}</span><span class="grow"><b>${esc(alias(f.card))}</b><small>${esc(sub ? core.N(sub) : "")} · ${num(d.q.length)} ${L("أسئلة", "questions")}${v ? ` · ${v}` : ""}</small>${d[a] ? `<small>${L("أنت", "You")} ${num(d[a].sc)}/${num(d.q.length)}${d[b] ? ` · ${L("صاحبك", "Friend")} ${num(d[b].sc)}/${num(d.q.length)}` : ""}</small>` : ""}</span>${v ? "" : `<button class="btn" data-st="so" data-a="play" data-f="${esc(f.id)}" data-id="${esc(d.id)}">${ic("play")}${L("العب", "Play")}</button>`}</div>`;
  }
  function chalBlock() {
    const sid = core.sid();
    if (!db || !sid || !older(core.grade())) return "";
    load(sid, core.grade());
    if (!of(sid).card) return "";
    loadDuels();
    const fs = active(sid).filter((f) => f.card.g === core.grade()), rows = fs.flatMap((f) => ((duels[f.id] || {}).list || []).map((d) => [f, d])).sort((x, y) => y[1].at - x[1].at).slice(0, 8);
    return `<h2 class="sec">⚔️ ${L("تحديات الأصحاب", "Friend challenges")}<button data-st="rfgo" data-to="soHome">${L("تحدّي جديد", "New challenge")}</button></h2>${rows.length ? `<div class="rf-tasks">${rows.map(([f, d]) => duelRow(f, d)).join("")}</div>` : `<div class="panel"><div class="empty">${L("مفيش تحديات دلوقتي. ادخل على «الأصدقاء» وتحدّى صاحبك في نفس صفك.", "No challenges now. Open Friends and challenge someone in your grade.")}</div></div>`}`;
  }
  function duelSheet(fid) {
    const g = core.grade(), c = core.ensureContent(g);
    if (!c || c.status !== "ok") { toast(L("المحتوى بيتحمّل، جرّب بعد ثواني", "Content is loading, try in a moment")); return; }
    const pool = {}; core.questions(g).forEach((x) => { if (x.q.t !== "fill") (pool[x.sub] = pool[x.sub] || []).push(x.q.id); });
    const subs = Object.keys(pool).filter((k) => pool[k].length >= 8);
    openSheet(`<h3>⚔️ ${L("تحدي 8 أسئلة", "8-question challenge")}</h3><p class="lead" style="margin:0 0 12px">${L("نفس الأسئلة ليكم انتو الاتنين. الأصح يكسب، ولو تعادلتوا الأسرع.", "Same questions for both of you. Most right wins; ties go to the faster.")}</p>
      <div class="rf-opts" id="soSub">${subs.map((k) => `<button data-v="${esc(k)}">${esc(core.N(core.subjectOf(g, k)))}</button>`).join("")}</div><div class="sheet-actions"><button class="btn ghost" data-close>${L("إلغاء", "Cancel")}</button></div>`,
      (root) => root.querySelectorAll("#soSub button").forEach((b) => b.addEventListener("click", async () => {
        root.querySelectorAll("#soSub button").forEach((x) => { x.disabled = true; });
        const s = b.dataset.v, d = { g, s, q: core.shuffle(pool[s]).slice(0, 8), by: core.sid(), at: Date.now(), ra: null, rb: null }, id = rid(20, AZ);
        try { await db.set(`${pDuels(core.sid(), fid)}/${id}`, d); closeSheet(); delete duels[fid]; play(fid, Object.assign({ id }, d)); }
        catch (e) { closeSheet(); toast(errText(e)); }
      })));
  }
  function play(fid, d) {
    const c = core.ensureContent(d.g);
    if (!c || c.status !== "ok") { toast(L("المحتوى بيتحمّل، جرّب بعد ثواني", "Content is loading, try in a moment")); return; }
    const by = {}; core.questions(d.g).forEach((x) => { by[x.q.id] = x.q; });
    const qs = d.q.map((k) => by[k]).filter(Boolean);
    if (qs.length !== d.q.length) { toast(L("حدّث التطبيق أو افتح النت علشان الأسئلة تكون نفسها عندكم", "Update or go online so you both get the same questions")); return; }
    duelRes = null;
    core.beginQuiz({ g: d.g, s: d.s, set: "duel-" + d.id, kind: "duel", title: L("تحدي صاحبك", "Friend challenge"), qs, mode: "exam", minutes: 8, duel: { f: fid, id: d.id, d } });
  }
  async function duelDone(x, r) {
    const sid = core.sid(), [a] = side(sid, x.f), run = { sc: r.score, t: Math.max(1, Math.min(3600, r.dur)) }, path = `${pDuels(sid, x.f)}/${x.id}`;
    duelRes = { id: x.id, f: x.f, d: Object.assign({}, x.d, { [a]: run }), run, saving: true };
    try { await db.update(path, { [a]: run }); const d = await db.get(path); if (d) duelRes.d = d; duelRes.err = null; } catch (e) { duelRes.err = e; }
    duelRes.saving = false; delete duels[x.f]; core.rerender();
  }
  function duelResult(x) {
    if (!duelRes || duelRes.id !== x.id) return "";
    if (duelRes.err) return `<div class="notice">${esc(errText(duelRes.err))} <button class="link-btn" data-st="so" data-a="resend">${L("ابعت النتيجة تاني", "Send again")}</button></div>`;
    return `<div class="so-verdict">⚔️ <b>${verdict(duelRes.d, core.sid(), x.f) || ""}</b></div>`;
  }

  /* ---------- غرف المذاكرة ---------- */
  let room = null; // { id, d, list, off, err }
  const phase = (d) => { // المرحلة الحالية من وقت البداية
    const len = (d.focus + d.brk) * 6e4, t = Date.now() - d.start, i = Math.floor(t / len), in_ = t - i * len;
    if (t < 0) return { k: "focus", left: d.focus * 6e4, total: d.focus * 6e4, i: 0 };
    if (i >= d.rounds) return { k: "end", i: d.rounds };
    return in_ < d.focus * 6e4 ? { k: "focus", left: d.focus * 6e4 - in_, total: d.focus * 6e4, i } : { k: "brk", left: len - in_, total: d.brk * 6e4, i };
  };
  async function enter(id) {
    const sid = core.sid(), card = of(sid).card; if (!card) return;
    leave();
    const R = room = { id, d: null, list: [], off: null, err: null, ph: "", from: Date.now() };
    core.push({ v: "soRoom" });
    try {
      const d = await db.get("rooms/" + id); if (!d) throw new Error("gone");
      await db.set(`rooms/${id}/in/${sid}`, Object.assign(pub(card), { ch: 0, at: Date.now() }));
      if (room !== R) { db.del(`rooms/${id}/in/${sid}`).catch(() => {}); return; }
      R.d = d; R.ph = phase(d).k + phase(d).i;
      const off = await db.listen(`rooms/${id}/in`, (l, e) => { if (room !== R) return; if (l) R.list = l.sort((a, b) => a.at - b.at); else if (e) R.err = e; core.rerender(); });
      if (room !== R) off(); else R.off = off;
    } catch (e) { R.err = e; }
    if (room === R) core.rerender();
  }
  function leave() {
    const R = room; room = null; if (!R) return;
    if (R.off) R.off();
    const sid = core.sid();
    if (R.d && R.d.host === sid) closeRoom(sid, R.id).catch(() => {}); else if (R.d) db.del(`rooms/${R.id}/in/${sid}`).catch(() => {});
  }
  async function closeRoom(sid, id) {
    await Promise.all(active(sid).map((f) => db.update(pFr(sid, f.id), { room: null }).catch(() => {})));
    const l = await db.list(`rooms/${id}/in`, { limit: 30 }).catch(() => []);
    await Promise.all(l.map((x) => db.del(`rooms/${id}/in/${x.id}`).catch(() => {})));
    await db.del("rooms/" + id);
    store.set("study:soRoom", null);
  }
  function openRoomSheet() {
    openSheet(`<h3>🚪 ${L("افتح غرفة مذاكرة", "Open a study room")}</h3><p class="lead" style="margin:0 0 12px">${L("مؤقت واحد ليكم كلكم. أصحابك بس اللي يقدروا يدخلوا.", "One shared timer. Only your friends can join.")}</p>
      <div class="rf-opts" id="soLen">${[[25, 5, 2], [25, 5, 4], [45, 10, 2]].map(([f, b, n], i) => `<button data-v="${f},${b},${n}" aria-pressed="${i === 0}">${L(`${num(n)} × ${num(f)} دقيقة`, `${num(n)} × ${num(f)} min`)}</button>`).join("")}</div>
      <div class="sheet-actions"><button class="btn ghost" data-close>${L("إلغاء", "Cancel")}</button><button class="btn" id="soOpen">${L("افتح وابدأ", "Open and start")}</button></div>`, (root) => {
      const bs = root.querySelectorAll("#soLen button"); bs.forEach((b) => b.addEventListener("click", () => bs.forEach((x) => x.setAttribute("aria-pressed", x === b))));
      root.querySelector("#soOpen").addEventListener("click", async (e) => {
        e.currentTarget.disabled = true;
        const [focus, brk, rounds] = root.querySelector('#soLen [aria-pressed="true"]').dataset.v.split(",").map(Number), sid = core.sid(), id = rid(20, AZ);
        try {
          const old = store.get("study:soRoom", null); if (old && old.sid === sid) await closeRoom(sid, old.id).catch(() => {});
          await db.set("rooms/" + id, { host: sid, start: Date.now(), focus, brk, rounds, exp: Date.now() + (focus + brk) * rounds * 6e4 + 6e5 });
          store.set("study:soRoom", { sid, id });
          await Promise.all(active(sid).map((f) => db.update(pFr(sid, f.id), { room: id }).catch(() => {})));
          closeSheet(); enter(id);
        } catch (er) { closeSheet(); toast(errText(er)); }
      });
    });
  }
  const roomDial = (p) => (p.k === "end" ? `<p class="lead">${L("الجلسة خلصت. برافو عليكم! 🎉", "Session finished. Well done all! 🎉")}</p>` : core.raf.dial(p.left, p.total, p.k === "focus" ? L("ركّزوا", "Focus") : L("استراحة", "Break")));
  function vRoom() {
    const head = title("🚪", "غرف المذاكرة", "Study rooms"), no = gate(); if (no) return head + no;
    const sid = core.sid(), R = room;
    if (!R) {
      const open = active(sid).filter((f) => f.their.room);
      return `${head}<p class="lead">${L("ذاكر مع أصحابك في نفس الوقت، بمؤقت واحد وتشجيع جاهز.", "Study with friends at the same time, with one timer and ready-made cheers.")}</p>
        <button class="btn block" data-st="so" data-a="open">${icon("plus")}${L("افتح غرفة", "Open a room")}</button>
        <h2 class="sec">${L("غرف أصحابي", "Friends' rooms")}<button data-st="so" data-a="reload">${L("حدّث", "Refresh")}</button></h2>
        ${open.length ? `<div class="rf-tasks">${open.map((f) => `<div class="so-fr"><span class="rf-face">${face(f.card, 46)}</span><span class="grow"><b>${esc(alias(f.card))}</b><small>${L("غرفته مفتوحة", "Room is open")}</small></span><button class="btn" data-st="so" data-a="join" data-r="${esc(f.their.room)}">${L("ادخل", "Join")}</button></div>`).join("")}</div>` : `<div class="panel"><div class="empty">${L("مفيش غرف مفتوحة دلوقتي.", "No open rooms right now.")}</div></div>`}`;
    }
    if (R.err) return `${head}<div class="card"><p style="margin:0 0 10px">${L("الغرفة قفلت أو مش قادرين ندخلها.", "The room has closed or can't be opened.")}</p><button class="btn ghost" data-st="so" data-a="out">${L("رجوع", "Back")}</button></div>`;
    if (!R.d) return head + core.loadingBlock();
    const p = phase(R.d);
    return `${head}<div class="rf-center"><div id="soDial">${roomDial(p)}</div><small>${p.k === "end" ? "" : L(`الجولة ${num(p.i + 1)} من ${num(R.d.rounds)}`, `Round ${num(p.i + 1)} of ${num(R.d.rounds)}`)}</small></div>
      <h2 class="sec">${L("في الغرفة", "In the room")}<span class="small">${num(R.list.length)}</span></h2>
      <div class="rf-tasks">${R.list.map((x) => `<div class="so-fr"><span class="rf-face">${face(x, 46)}</span><span class="grow"><b>${esc(alias(x))}${x.id === sid ? ` <small>(${L("أنت", "you")})</small>` : ""}</b><small>${L(...CHEER[idx(x.ch, CHEER.length)])}</small></span></div>`).join("")}</div>
      <h2 class="sec">${L("شجّعهم", "Cheer them on")}</h2><div class="rf-opts">${CHEER.map((c, i) => `<button data-st="so" data-a="cheer" data-i="${i}">${L(...c)}</button>`).join("")}</div>
      <button class="btn ghost block" style="margin-top:16px" data-st="so" data-a="out">${R.d.host === sid ? L("اقفل الغرفة", "Close the room") : L("اخرج من الغرفة", "Leave the room")}</button>`;
  }

  /* ---------- لوحة ولي الأمر في صفحة الابن ---------- */
  function kidPanel(k) {
    if (!db || !older(k.grade)) return "";
    load(k.id, k.grade);
    const m = of(k.id), head = `<h2 class="sec">🤝 ${L("الأصدقاء والمتصدرين", "Friends and leaderboard")}</h2>`;
    if (m.err && !m.card) return `${head}<div class="card"><p style="margin:0">${esc(errText(m.err))}</p></div>`;
    if (m.loading && !m.card) return head + core.loadingBlock();
    if (!m.card) return `${head}<div class="card so-par"><p>${L(`مقفول. لو فعّلته، ${esc(k.name)} يقدر يضيف أصحابه بكود، ويدخل المتصدرين والتحديات وغرف المذاكرة.`, `Off. If you turn it on, ${esc(k.name)} can add friends by code and use the leaderboard, challenges and study rooms.`)}</p>
      <ul><li>${L("الباقيين بيشوفوا اسم مستعار وشكل الشخصية والصف والنقط بس، مش الاسم الحقيقي.", "Others see only a nickname, character, grade and points, never the real name.")}</li><li>${L("مفيش شات ولا كتابة حرة.", "No chat and no free text.")}</li><li>${L("مفيش صديق بيتضاف غير بموافقتك.", "No friend is added without your approval.")}</li></ul>
      <button class="btn" data-st="so" data-a="on" data-sid="${esc(k.id)}">${L("موافق، فعّل القسم", "I agree, turn it on")}</button></div>`;
    return `${head}<div class="card so-par"><p>${L("اسمه المستعار: ", "Nickname: ")}<b>${esc(alias(m.card))}</b></p>
      ${m.friends.length ? m.friends.map((f) => `<div class="so-fr"><span class="rf-face">${face(f.card, 40)}</span><span class="grow"><b>${esc(alias(f.card))}</b><small>${esc(core.gradeName(f.card.g))} · ${!f.ok ? L("مستني موافقتك", "Needs your approval") : f.their.ok ? L("أصحاب", "Friends") : L("مستني الطرف التاني", "Waiting for the other side")}</small></span>${f.ok ? "" : `<button class="btn" data-st="so" data-a="appr" data-sid="${esc(k.id)}" data-f="${esc(f.id)}">${L("وافق", "Approve")}</button>`}<button class="icon-btn" data-st="so" data-a="unf" data-sid="${esc(k.id)}" data-f="${esc(f.id)}" aria-label="${esc(L("شيل الصديق", "Remove friend"))}">${icon("x")}</button></div>`).join("") : `<p class="small">${L("لسه مفيش طلبات صداقة.", "No friend requests yet.")}</p>`}
      <p class="small">${L("قبل ما توافق، اسأل ابنك مين الصديق ده في الحقيقة.", "Before approving, ask your child who this friend really is.")}</p>
      <button class="link-btn" data-st="so" data-a="off" data-sid="${esc(k.id)}">${L("اقفل القسم وامسح بياناته", "Turn off and delete its data")}</button></div>`;
  }

  /* ---------- الأحداث ---------- */
  async function busy(el, run) { if (el.disabled) return; el.disabled = true; try { await run(); } catch (e) { toast(errText(e)); } el.disabled = false; }
  let lastCheer = 0;
  function click(el) {
    const a = el.dataset.a, f = el.dataset.f, sid = el.dataset.sid || core.sid(), kid = el.dataset.sid ? core.kid(el.dataset.sid) : { id: sid, grade: core.grade() };
    if (a === "reload") { board.at = 0; load(sid, core.grade(), true); core.refresh(false); }
    else if (a === "tab") core.replace({ v: "soBoard", k: el.dataset.k });
    else if (a === "start") startSheet();
    else if (a === "finish") busy(el, () => start(core.grade()));
    else if (a === "quit") core.confirm(L("تخرج من القسم؟", "Leave this section?"), L("هيتمسح اسمك المستعار وأصحابك والتحديات ونقط آخر 6 أسابيع. دروسك ودرجاتك مش هتتأثر.", "Your nickname, friends, challenges and the last 6 weeks of points will be deleted. Your lessons and scores stay."), L("امسح ملفي", "Delete my profile"), async () => { leave(); await core.dropSolo(); core.refresh(true); });
    else if (a === "on") busy(el, () => turnOn(kid));
    else if (a === "off") core.confirm(L("تقفل القسم؟", "Turn this off?"), L("هيتمسح الاسم المستعار والأصدقاء والتحديات ونقط آخر 6 أسابيع.", "The nickname, friends, challenges and the last 6 weeks of points will be deleted."), L("اقفل وامسح", "Turn off"), async () => { await purge(kid); await load(kid.id, kid.grade, true); core.refresh(false); });
    else if (a === "appr") busy(el, async () => { await db.update(pFr(sid, f), { ok: true }); await load(sid, kid.grade, true); });
    else if (a === "unf") core.confirm(L("تشيل الصديق؟", "Remove this friend?"), L("هيتشال من عندكم انتو الاتنين، ومعاه التحديات اللي بينكم.", "It will be removed for both of you, along with your challenges."), L("شيل", "Remove"), async () => { await unfriend(sid, f); await load(sid, kid.grade, true); core.refresh(false); });
    else if (a === "alias") busy(el, async () => { const m = of(sid), c = Object.assign({}, m.card, newAlias()); await db.set(pCard(sid), Object.assign(pub(c), { g: c.g })); m.card = c; core.refresh(false); });
    else if (a === "code") busy(el, async () => {
      const c = await myCode(sid);
      openSheet(`<h3>${L("كود الصداقة بتاعك", "Your friend code")}</h3><section class="code-card st-code"><div class="code" dir="ltr">${c.code.split("").map((x) => `<span>${esc(x)}</span>`).join("")}</div><p class="code-hint">${L("ابعته لصاحبك اللي تعرفه بس. شغّال يومين، ولما يكتبه اقبله من صفحة الأصدقاء.", "Send it only to a friend you know. Valid for two days; once they enter it, accept them on the Friends page.")}</p></section><div class="sheet-actions"><button class="btn ghost" data-close>${L("تمام", "OK")}</button><button class="btn" id="soCp">${icon("copy")}${L("انسخ", "Copy")}</button></div>`,
        (root) => root.querySelector("#soCp").addEventListener("click", async () => { try { await navigator.clipboard.writeText(c.code); toast(L("اتنسخ", "Copied")); } catch (e) { toast(c.code); } }));
    });
    else if (a === "enter") openSheet(`<h3>${L("ضيف صديق", "Add a friend")}</h3><div class="field"><label for="soIn">${L("اكتب كود صاحبك", "Enter your friend's code")}</label><input id="soIn" class="input st-codein" dir="ltr" maxlength="8" autocomplete="off" autocapitalize="characters" spellcheck="false"></div><div class="sheet-actions"><button class="btn ghost" data-close>${L("إلغاء", "Cancel")}</button><button class="btn" id="soAdd">${L("ابعت الطلب", "Send request")}</button></div>`, (root) => {
      const i = root.querySelector("#soIn"), b = root.querySelector("#soAdd");
      i.addEventListener("input", () => { i.value = i.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 8); });
      b.addEventListener("click", async () => {
        if (i.value.length !== 8) { i.focus(); return; }
        b.disabled = true;
        try { await addFriend(sid, i.value); closeSheet(); toast(core.solo() ? L("الطلب اتبعت. صاحبك يقبله من عنده.", "Request sent. Your friend needs to accept it.") : L("الطلب اتبعت. مستني موافقة ولي الأمر.", "Request sent. Waiting for your parent's approval.")); await load(sid, core.grade(), true); }
        catch (e) { b.disabled = false; const m = String(e && e.message); toast(m === "bad-code" ? L("الكود غلط أو انتهى", "Wrong or expired code") : m === "self" ? L("ده كودك أنت 😄", "That's your own code 😄") : m === "dup" ? L("ضفته قبل كده", "Already added") : m === "full" ? L(`وصلت لحد ${num(MAXF)} صديق`, `You've reached ${num(MAXF)} friends`) : errText(e)); }
      });
    });
    else if (a === "duel") duelSheet(f);
    else if (a === "play") { const d = ((duels[f] || {}).list || []).find((x) => x.id === el.dataset.id); if (d) play(f, d); }
    else if (a === "resend" && duelRes) duelDone({ f: duelRes.f, id: duelRes.id, d: duelRes.d }, { score: duelRes.run.sc, dur: duelRes.run.t });
    else if (a === "open") openRoomSheet();
    else if (a === "join") enter(el.dataset.r);
    else if (a === "out") { if (!core.back()) leave(); }
    else if (a === "cheer" && room && room.d) {
      if (Date.now() - lastCheer < 4000) { toast(L("استنى ثواني قبل التشجيع التاني", "Wait a few seconds before the next cheer")); return; }
      lastCheer = Date.now(); db.update(`rooms/${room.id}/in/${sid}`, { ch: +el.dataset.i }).catch((e) => toast(errText(e)));
    }
  }

  let tick = null;
  function mount(root, r) {
    clearInterval(tick); tick = null;
    if (!room || !room.d) return;
    tick = setInterval(() => {
      if (!room || !room.d) return;
      const p = phase(room.d), k = p.k + p.i, el = root && r && r.v === "soRoom" && root.querySelector("#soDial");
      if (k !== room.ph) {
        // الجولة بتتحسب لو كان موجود من أولها (بسماح دقيقتين)
        if (room.ph.startsWith("focus")) { const i = +room.ph.slice(5), s0 = room.d.start + i * (room.d.focus + room.d.brk) * 6e4; if (room.from <= s0 + 12e4) core.raf.event("foc"); }
        room.ph = k; core.rerender(); return;
      }
      if (el) el.innerHTML = roomDial(p);
    }, 1000);
  }
  const view = (r) => ({ soHome: vHome, soBoard: vBoard, soRoom: vRoom }[r.v] || vHome)(r);
  function leaveRoute(r) { if (r.v === "soRoom") leave(); }
  const tiles = () => {
    const m = db && core.sid() ? of(core.sid()) : {}, on = m.card ? active(core.sid()) : [];
    return [["soBoard", "🏆", L("المتصدرين", "Leaderboard")], ["soHome", "🤝", L("الأصدقاء", "Friends")], ["soRoom", "🚪", L("غرف المذاكرة", "Study rooms"), on.some((f) => f.their.room)]];
  };
  // غيّر شكل الشخصية = يتغيّر شكله قدام أصحابه
  async function onLook() { const sid = core.sid(), m = of(sid); if (!db || !m.card) return; const k = core.raf.look(), c = Object.assign({}, m.card, { f: k.f, c: k.c }); try { await db.set(pCard(sid), Object.assign(pub(c), { g: c.g })); m.card = c; } catch (e) { /* offline */ } }

  return { view, mount, click, tiles, chalBlock, kidPanel, purge, syncPoints, onLook, duelDone, duelResult, leaveRoute, _test: { alias, phase, pushPoints, load, of } };
};

/* محوّل قاعدة البيانات على الأندرويد (Firestore) */
window.DalilSocialDb = function (Fs) {
  const snap = (r) => ((r && r.snapshots) || []).filter((d) => d.data).map((d) => Object.assign({}, d.data, { id: d.id }));
  return {
    async get(ref) { const r = await Fs.getDocument({ reference: ref }); return r && r.snapshot && r.snapshot.data ? Object.assign({}, r.snapshot.data, { id: r.snapshot.id }) : null; },
    set: (ref, data) => Fs.setDocument({ reference: ref, data }),
    update: (ref, data) => Fs.updateDocument({ reference: ref, data }),
    del: (ref) => Fs.deleteDocument({ reference: ref }),
    batch: (list) => Fs.writeBatch({ operations: list.map(([reference, data]) => ({ type: "set", reference, data })) }),
    async list(ref, o) {
      const q = [];
      if (o && o.order) q.push({ type: "orderBy", fieldPath: o.order[0], directionStr: o.order[1] });
      if (o && o.limit) q.push({ type: "limit", limit: o.limit });
      return snap(await Fs.getCollection(Object.assign({ reference: ref }, q.length ? { queryConstraints: q } : {})));
    },
    async listen(ref, cb) { const id = await Fs.addCollectionSnapshotListener({ reference: ref }, (ev, err) => (err ? cb(null, err) : cb(snap(ev)))); return () => { Fs.removeSnapshotListener({ callbackId: id }).catch(() => {}); }; }
  };
};
