/* مساعد المذاكرة بالذكاء الاصطناعي (من أولى إعدادي وطالع) — اقتراحات الطلبة:
   اسأل عن الدرس، اشرحه لجدتك، حوّله لقصة، اشرحه إنت وأنا أصحّح، صوّر صفحة واسأل عليها.
   الأسئلة بتروح لخادم المساعد (Cloudflare + Gemini) بتسجيل دخول مجهول، ومفيش حاجة بتتحفظ عندنا. */
window.DalilStudyAI = function (ctx) {
  "use strict";
  const { esc, toast, openSheet, closeSheet } = ctx;
  const ar = () => ctx.ar();
  const L = (a, e) => (ar() ? a : e);
  const WORKER = String((window.APP_CONFIG && APP_CONFIG.ASSISTANT_URL) || "").replace(/\/+$/, "");
  const cap = window.Capacitor, native = !!(cap && cap.isNativePlatform && cap.isNativePlatform());
  const Auth = native && cap.Plugins ? cap.Plugins.FirebaseAuthentication : null;
  const enabled = () => !!(WORKER && WORKER.indexOf("__") !== 0 && Auth);
  const MODESF = () => ({
    ask: ["❓", L("اسأل عن الدرس", "Ask about the lesson"), L("مثلًا: الجزء ده بييجي إزاي في الامتحان؟", "e.g. How does this part come in the exam?")],
    simple: ["👵", L("اشرحه لجدتك", "Explain it simply"), ""],
    story: ["📖", L("حوّله لقصة", "Turn it into a story"), ""],
    explain: ["🎤", L("اشرحه إنت وأنا أصحّح", "You explain, I check"), L("اشرح الدرس بكلامك كأنك المدرّس…", "Explain the lesson in your own words as if you were the teacher…")],
    photo: ["📷", L("صوّر صفحة واسأل", "Snap a page & ask"), L("مثلًا: اشرحلي الجزء ده، أو اعملي أسئلة عليه", "e.g. Explain this part, or make questions on it")]
  });
  const md = (t) => esc(t).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/^#{1,3}\s*(.+)$/gm, "<b>$1</b>").replace(/^\s*[-*]\s+/gm, "• ").replace(/\n/g, "<br>");

  async function token() {
    let u = null;
    try { const r = await Auth.getCurrentUser(); u = r && r.user; } catch (e) {}
    if (!u) await Auth.signInAnonymously();
    const t = await Auth.getIdToken({ forceRefresh: false });
    return (t && t.token) || "";
  }
  async function call(body) {
    const tok = await token();
    const ctrl = new AbortController(), tm = setTimeout(() => ctrl.abort(), 60000);
    let res;
    try { res = await fetch(WORKER + "/study", { method: "POST", headers: { "Content-Type": "application/json", Authorization: "Bearer " + tok }, body: JSON.stringify(body), signal: ctrl.signal }); }
    catch (e) { throw new Error("network"); } finally { clearTimeout(tm); }
    let d = {}; try { d = await res.json(); } catch (e) {}
    if (!res.ok) throw new Error(d.error || "http-" + res.status);
    return d;
  }
  const errText = (e) => ({
    "daily-limit": L("خلصت أسئلة النهارده (15 سؤال). كمّل بكرة 🌙", "You've used today's 15 questions. Come back tomorrow 🌙"),
    "busy-today": L("المساعد عليه ضغط النهارده. جرّب بكرة.", "The assistant is busy today. Try tomorrow."),
    "assistant-busy": L("المساعد مشغول دلوقتي. جرّب بعد دقيقة.", "The assistant is busy. Try in a minute."),
    network: L("مفيش إنترنت أو الاتصال ضعيف.", "No internet or a weak connection."),
    "image-too-big": L("الصورة كبيرة. صوّر الصفحة تاني أقرب شوية.", "The photo is too big. Try again closer.")
  }[e && e.message] || L("حصلت مشكلة. جرّب تاني.", "Something went wrong. Try again."));

  async function shrink(file) {
    const url = URL.createObjectURL(file);
    try {
      const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = url; });
      const k = Math.min(1, 1280 / Math.max(img.width, img.height)), cv = document.createElement("canvas");
      cv.width = Math.round(img.width * k); cv.height = Math.round(img.height * k);
      cv.getContext("2d").drawImage(img, 0, 0, cv.width, cv.height);
      return cv.toDataURL("image/jpeg", 0.78).split(",")[1];
    } finally { URL.revokeObjectURL(url); }
  }

  // o: { mode, g, gradeName, subject, title, text }
  function open(o) {
    if (!enabled()) { toast(L("مساعد المذاكرة شغال في تطبيق الأندرويد بس", "The study assistant works in the Android app")); return; }
    const MODES = MODESF(), m = MODES[o.mode] || MODES.ask, log = [];
    let busy = false, image = "";
    const needsText = o.mode === "ask" || o.mode === "explain" || o.mode === "photo";
    openSheet(`<div class="sai">
      <h3>${m[0]} ${esc(m[1])}</h3>
      <p class="small">${o.title ? esc(L("الدرس: ", "Lesson: ") + o.title) + " · " : ""}${L("الإجابات من الذكاء الاصطناعي وممكن تغلط، والمرجع هو الكتاب.", "Answers come from AI and may be wrong; your textbook is the reference.")}</p>
      <div class="sai-log" id="saiLog"></div>
      ${o.mode === "story" ? `<input class="input" id="saiNames" maxlength="60" placeholder="${esc(L("أسماء أبطال القصة (اختياري): مثلًا سارة وعمر", "Story heroes' names (optional)"))}">` : ""}
      ${o.mode === "photo" ? `<label class="btn ghost block sai-pick">📷 ${L("صوّر الصفحة أو اختار صورة", "Take or choose a photo")}<input type="file" accept="image/*" capture="environment" id="saiImg" hidden></label><img id="saiPrev" class="sai-prev" alt="" hidden>` : ""}
      ${needsText ? `<div class="sai-in"><textarea class="input" id="saiMsg" rows="${o.mode === "explain" ? 5 : 2}" maxlength="${o.mode === "explain" ? 2500 : 600}" placeholder="${esc(m[2])}"></textarea>${window.DalilVoice && DalilVoice.available() ? `<button class="btn ghost sai-mic" id="saiMic" aria-label="${esc(L("اتكلم", "Speak"))}">🎤</button>` : ""}</div>` : ""}
      <button class="btn block" id="saiGo">${o.mode === "simple" ? "👵 " + L("اشرحهولي", "Explain it") : o.mode === "story" ? "📖 " + L("احكيلي القصة", "Tell me the story") : o.mode === "explain" ? "✅ " + L("صحّحلي", "Check me") : L("ابعت", "Send")}</button>
      <p class="small sai-left" id="saiLeft"></p>
      <button class="btn ghost block" data-close>${L("قفل", "Close")}</button></div>`, (root) => {
      const $ = (id) => root.querySelector("#" + id);
      const paint = () => { $("saiLog").innerHTML = log.map((x) => `<div class="sai-b ${x.role}">${x.role === "user" ? esc(x.text) : md(x.text)}</div>`).join("") + (busy ? `<div class="sai-b assistant sai-wait">${L("رحّال بيفكّر…", "Thinking…")}</div>` : ""); };
      if ($("saiImg")) $("saiImg").addEventListener("change", async (e) => {
        const f = e.target.files && e.target.files[0]; if (!f) return;
        try { image = await shrink(f); const p = $("saiPrev"); p.src = "data:image/jpeg;base64," + image; p.hidden = false; } catch (er) { toast(L("ماقدرتش أفتح الصورة", "Couldn't open the photo")); }
      });
      if ($("saiMic")) $("saiMic").addEventListener("click", () => DalilVoice.dictate($("saiMsg"), ar() ? "ar-EG" : "en-US"));
      $("saiGo").addEventListener("click", async () => {
        if (busy) return;
        const msg = $("saiMsg") ? $("saiMsg").value.trim() : "";
        if ((o.mode === "ask" || o.mode === "explain") && msg.length < 2) { $("saiMsg").focus(); return; }
        if (o.mode === "photo" && !image) { toast(L("صوّر الصفحة الأول", "Take a photo first")); return; }
        log.push({ role: "user", text: msg || m[0] + " " + m[1] });
        busy = true; paint();
        try {
          const d = await call({ mode: o.mode, message: msg, lang: ar() ? "ar" : "en", grade: o.gradeName, subject: o.subject, lesson: { title: o.title || "", text: String(o.text || "").slice(0, 7000) },
            names: $("saiNames") ? $("saiNames").value.split(/[,،و]| و /).map((x) => x.trim()).filter(Boolean) : [], image: o.mode === "photo" ? image : "",
            history: log.slice(0, -1).slice(-6).map((x) => ({ role: x.role, text: x.text })) });
          log.push({ role: "assistant", text: d.answer || "" });
          $("saiLeft").textContent = d.remaining != null ? L(`باقي لك النهارده ${d.remaining} سؤال`, `${d.remaining} questions left today`) : "";
          if ($("saiMsg")) $("saiMsg").value = "";
          if (window.Pulse) Pulse.seen("ai_" + o.mode);
        } catch (e) { log.push({ role: "assistant", text: "⚠️ " + errText(e) }); }
        busy = false; paint();
        const lg = $("saiLog"); lg.scrollTop = lg.scrollHeight;
      });
      paint();
    });
  }
  function bar(o) {
    if (!enabled()) return "";
    const MODES = MODESF();
    return `<div class="sai-bar"><b>🤖 ${L("مساعد المذاكرة", "Study assistant")}</b><div class="sai-chips">${["ask", "simple", "story", "explain", "photo"].map((k) => `<button class="chip" data-st="ai" data-m="${k}" data-g="${esc(o.g)}" data-s="${esc(o.s)}" data-l="${esc(o.l || "")}">${MODES[k][0]} ${esc(MODES[k][1])}</button>`).join("")}</div></div>`;
  }
  return { open, bar, enabled };
};
