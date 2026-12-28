/* الصوت في المذاكرة (اقتراحات الطلبة):
   - تحويل الكلام لكتابة (لـ «اشرحه إنت» و«كلّم الإنجليزي بصوتك») عن طريق خدمة التعرّف على الكلام في الموبايل.
   - «ملخصك بصوتك يبقى بودكاست»: تسجيل بتنقية الصوت من الموبايل، ويتحفظ على الجهاز بس.
   مفيش أي صوت بيتبعت لينا. */
(function () {
  "use strict";
  const cap = window.Capacitor, native = !!(cap && cap.isNativePlatform && cap.isNativePlatform());
  const SR = native && cap.Plugins ? cap.Plugins.SpeechRecognition : null;
  const FS = native && cap.Plugins ? cap.Plugins.Filesystem : null;
  const ar = () => document.documentElement.lang !== "en";
  const L = (a, e) => (ar() ? a : e);
  const toast = (t) => { const el = document.getElementById("toast"); if (!el) return; el.textContent = t; el.classList.add("show"); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove("show"), 2600); };

  let okCache = null;
  async function ready() {
    if (!SR) return false;
    try {
      if (okCache === null) { const a = await SR.available(); okCache = !!(a && a.available); }
      if (!okCache) return false;
      let p = await SR.checkPermissions();
      if (p.speechRecognition !== "granted") p = await SR.requestPermissions();
      return p.speechRecognition === "granted";
    } catch (e) { return false; }
  }
  // بيرجع أقرب 3 احتمالات للي اتقال
  async function listen(lang, prompt) {
    if (!(await ready())) { toast(L("المايك مش متاح أو محتاج إذن", "Microphone not available or needs permission")); return []; }
    try {
      const r = await SR.start({ language: lang || "ar-EG", maxResults: 3, prompt: prompt || L("اتكلم دلوقتي…", "Speak now…"), partialResults: false, popup: true });
      return (r && r.matches) || [];
    } catch (e) { return []; }
  }
  async function dictate(input, lang) {
    if (!input) return;
    const m = await listen(lang);
    if (!m.length) return;
    input.value = (input.value ? input.value.trim() + " " : "") + m[0];
    input.dispatchEvent(new Event("input"));
  }
  // تقييم النطق: نسبة الكلمات اللي اتقالت صح من الجملة المطلوبة
  const words = (t) => String(t || "").toLowerCase().replace(/[^a-z0-9'\s]/g, " ").split(/\s+/).filter(Boolean);
  function score(target, heard) {
    const tw = words(target); if (!tw.length) return { pct: 0, miss: [] };
    let best = { pct: 0, miss: tw };
    for (const h of heard) {
      const hw = words(h), pool = hw.slice(), miss = [];
      tw.forEach((w) => { const i = pool.indexOf(w); if (i >= 0) pool.splice(i, 1); else miss.push(w); });
      const pct = Math.round((tw.length - miss.length) / tw.length * 100);
      if (pct > best.pct) best = { pct, miss, heard: h };
    }
    if (!best.heard) best.heard = heard[0] || "";
    return best;
  }

  /* ---------- البودكاست ---------- */
  const dir = "podcasts";
  const fileOf = (id) => `${dir}/${String(id).replace(/[^\w-]/g, "_")}.webm`;
  async function has(id) { if (!FS) return false; try { await FS.stat({ path: fileOf(id), directory: "DATA" }); return true; } catch (e) { return false; } }
  async function play(id) {
    try { const u = await FS.getUri({ path: fileOf(id), directory: "DATA" }); return cap.convertFileSrc(u.uri); } catch (e) { return ""; }
  }
  let rec = null;
  async function startRec() {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: { noiseSuppression: true, echoCancellation: true, autoGainControl: true } });
    const mr = new MediaRecorder(stream, MediaRecorder.isTypeSupported("audio/webm;codecs=opus") ? { mimeType: "audio/webm;codecs=opus", audioBitsPerSecond: 32000 } : undefined);
    const chunks = []; mr.ondataavailable = (e) => e.data && e.data.size && chunks.push(e.data);
    rec = { mr, stream, chunks, at: Date.now() }; mr.start(1000);
  }
  function stopRec() {
    return new Promise((res) => {
      if (!rec) return res(null);
      const r = rec; rec = null;
      r.mr.onstop = () => { r.stream.getTracks().forEach((t) => t.stop()); res(new Blob(r.chunks, { type: "audio/webm" })); };
      r.mr.stop();
    });
  }
  const b64 = (blob) => new Promise((res) => { const f = new FileReader(); f.onload = () => res(String(f.result).split(",")[1]); f.readAsDataURL(blob); });
  function podcast(o, h) { // o: { id, title }, h: { openSheet, closeSheet, esc }
    if (!FS || !navigator.mediaDevices) { toast(L("التسجيل شغال في تطبيق الأندرويد بس", "Recording works in the Android app")); return; }
    const render = async (root) => {
      const exists = await has(o.id), src = exists ? await play(o.id) : "";
      root.querySelector("#pcBody").innerHTML = `${exists ? `<audio controls src="${src}" style="width:100%"></audio><p class="small">${L("ده ملخصك. اسمعه وإنت رايح المدرسة 🎧", "Your summary. Listen on the way to school 🎧")}</p>` : `<p class="small">${L("لسه مسجّلتش ملخص للدرس ده.", "No summary recorded for this lesson yet.")}</p>`}
        <button class="btn block" id="pcRec">${rec ? "⏹️ " + L("وقّف التسجيل واحفظه", "Stop and save") : "🎙️ " + (exists ? L("سجّل من جديد", "Record again") : L("ابدأ التسجيل", "Start recording"))}</button>
        ${exists && !rec ? `<button class="btn ghost block" id="pcDel" style="margin-top:6px">🗑️ ${L("امسح التسجيل", "Delete recording")}</button>` : ""}`;
      root.querySelector("#pcRec").onclick = async () => {
        if (!rec) { try { await startRec(); } catch (e) { toast(L("محتاج إذن المايك", "Microphone permission needed")); return; } render(root); return; }
        const blob = await stopRec(); if (!blob || blob.size < 2000) { render(root); return; }
        try { await FS.writeFile({ path: fileOf(o.id), data: await b64(blob), directory: "DATA", recursive: true }); toast(L("اتحفظ ملخصك 🎧", "Summary saved 🎧")); if (window.Pulse) Pulse.seen("podcast"); } catch (e) { toast(L("ماقدرتش أحفظ", "Couldn't save")); }
        render(root);
      };
      const d = root.querySelector("#pcDel"); if (d) d.onclick = async () => { try { await FS.deleteFile({ path: fileOf(o.id), directory: "DATA" }); } catch (e) {} render(root); };
    };
    h.openSheet(`<h3>🎙️ ${L("ملخصك بصوتك", "Your voice summary")}</h3><p class="lead">${h.esc(o.title || "")}</p>
      <p class="small">${L("اشرح الدرس بصوتك في دقيقتين، والموبايل بينقّي الصوت من الدوشة، ويتحفظ هنا تسمعه في أي وقت. التسجيل بيفضل على موبايلك بس.", "Explain the lesson in two minutes; the phone reduces background noise and saves it here to replay. It stays on your phone only.")}</p>
      <div id="pcBody"></div><button class="btn ghost block" data-close style="margin-top:8px">${L("قفل", "Close")}</button>`, (root) => {
        render(root);
        // لو الصفحة اتقفلت وإحنا بنسجّل: نوقف المايك ونحفظ
        const box = root.querySelector("#pcBody"), iv = setInterval(async () => {
          const sh = document.getElementById("sheet");
          if (box.isConnected && sh && !sh.hidden) return;
          clearInterval(iv);
          if (rec) { const blob = await stopRec(); if (blob && blob.size > 2000) { try { await FS.writeFile({ path: fileOf(o.id), data: await b64(blob), directory: "DATA", recursive: true }); toast(L("اتحفظ ملخصك 🎧", "Summary saved 🎧")); } catch (e) {} } }
        }, 700);
      });
  }
  window.DalilVoice = { available: () => !!SR, listen, dictate, score, podcast, hasPodcast: has };
})();
