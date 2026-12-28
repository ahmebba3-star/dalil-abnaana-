/* نبض التطبيق: «ابعت مشكلة أو اقتراح» + إحصاءات استخدام مجهولة.
   - مفيش اسم ولا إيميل ولا موقع ولا معرّف إعلاني: الجهاز ليه رقم عشوائي بيتعمل على الموبايل.
   - الإحصاءات: أول مرة كل شاشة اتفتحت + عدد أيام الاستخدام، في ملف واحد لكل جهاز (usage/{رقم}).
   - الرسائل: feedback/{تلقائي}. القراءة من لوحة Firebase بس.
   - على نسخة الويب مفيش قاعدة بيانات: الرسالة بتتبعت بالإيميل، ومفيش إحصاءات. */
(function () {
  "use strict";
  const cap = window.Capacitor;
  const native = !!(cap && cap.isNativePlatform && cap.isNativePlatform());
  const Fs = () => (native && cap.Plugins && cap.Plugins.FirebaseFirestore) || null;
  const LS = (k, v) => { try { if (v === undefined) return localStorage.getItem("dalil:" + k); localStorage.setItem("dalil:" + k, v); } catch (e) { return null; } };
  const today = () => new Date().toISOString().slice(0, 10);
  const SUPPORT = "ahmedebbba@gmail.com";

  function did() {
    let d = LS("did");
    if (!d || d.length < 10) {
      const a = new Uint8Array(12); (window.crypto || {}).getRandomValues ? crypto.getRandomValues(a) : a.forEach((_, i) => (a[i] = Math.random() * 256));
      d = Array.from(a, (b) => "abcdefghijklmnopqrstuvwxyz0123456789"[b % 36]).join("") + Date.now().toString(36).slice(-4);
      LS("did", d);
    }
    return d;
  }
  function os() { const m = navigator.userAgent.match(/Android\s([\d.]+)/); return (m ? "Android " + m[1].split(".")[0] : native ? "native" : "web").slice(0, 30); }
  let ctx = { v: "", lang: "ar", country: "" };
  const info = () => ({ v: String(ctx.v || "").slice(0, 20), lang: String(ctx.lang || "").slice(0, 5), country: String(ctx.country || "").slice(0, 5), os: os(), plat: native ? "android" : "web" });

  /* ---------- الإحصاءات ---------- */
  let seenLocal = {}; try { seenLocal = JSON.parse(LS("seen") || "{}") || {}; } catch (e) {}
  let pending = {}, timer = null, started = false, lastScreen = "";
  function flush(force) {
    timer = null;
    const fs = Fs(); if (!fs) return;
    if (force !== true && !Object.keys(pending).length) return;
    const s = pending; pending = {};
    const data = Object.assign({ last: Date.now(), days: +(LS("days") || 1), s }, info());
    if (!LS("synced")) data.first = +(LS("first") || Date.now());
    fs.setDocument({ reference: "usage/" + did(), data, merge: true })
      .then(() => { LS("synced", "1"); })
      .catch(() => { pending = Object.assign(s, pending); });
  }
  function schedule(ms) { if (!timer) timer = setTimeout(flush, ms); }
  function seen(key) {
    if (!key) return;
    key = String(key).replace(/[^\w:\-]/g, "_").slice(0, 40);
    if (!/^(a_|feedback)/.test(key)) lastScreen = key;
    if (seenLocal[key] || Object.keys(seenLocal).length >= 110) return;
    seenLocal[key] = Date.now(); LS("seen", JSON.stringify(seenLocal));
    pending[key] = seenLocal[key];
    if (started) schedule(4000);
  }
  function start(c) {
    ctx = Object.assign(ctx, c || {});
    if (started) return; started = true;
    if (!LS("first")) LS("first", String(Date.now()));
    const t = today(), newDay = LS("lastDay") !== t;
    if (newDay) { LS("lastDay", t); LS("days", String(+(LS("days") || 0) + 1)); }
    if (!Fs()) return;
    // أول مزامنة بعد ما التطبيق يفتح بشوية، عشان مايبطّأش الفتح
    setTimeout(() => {
      if (!LS("synced")) Object.assign(pending, seenLocal);
      if (!LS("synced") || newDay || Object.keys(pending).length) flush(true);
    }, 3000);
  }
  function update(c) { ctx = Object.assign(ctx, c || {}); }

  /* ---------- الرسالة ---------- */
  const T = {
    ar: {
      title: "ابعت مشكلة أو اقتراح", lead: "رسالتك بتوصل لصاحب التطبيق مباشرة. اكتب اللي حصل بالتفصيل، وفي أنهي صفحة.",
      problem: "🐞 مشكلة", idea: "💡 اقتراح", question: "❓ سؤال",
      msg: "اكتب رسالتك هنا…", contact: "رقم واتساب أو إيميل للرد (اختياري)",
      contactNote: "لو عايز رد، سيب وسيلة تواصل. غير كده الرسالة بتوصل من غير أي بيانات عنك.",
      attach: "هيتبعت معاها تلقائيًا: نسخة التطبيق، ودولتك المختارة، وإصدار أندرويد، وآخر صفحة كنت فيها.",
      send: "إرسال", sending: "جارٍ الإرسال…", done: "وصلت رسالتك، شكرًا! 🙏", short: "اكتب ٣ حروف على الأقل",
      fail: "ماقدرناش نبعت دلوقتي. اتأكد من النت وجرّب تاني، أو ابعتها بالإيميل.", mail: "ابعتها بالإيميل بدلًا من كده"
    },
    en: {
      title: "Report a problem or suggest an idea", lead: "Your message goes straight to the app's developer. Describe what happened and on which page.",
      problem: "🐞 Problem", idea: "💡 Idea", question: "❓ Question",
      msg: "Write your message…", contact: "WhatsApp number or email for a reply (optional)",
      contactNote: "Leave a contact only if you want a reply. Otherwise the message is sent without any details about you.",
      attach: "Sent with it automatically: app version, your chosen country, Android version and the last page you were on.",
      send: "Send", sending: "Sending…", done: "Message sent, thank you! 🙏", short: "Write at least 3 characters",
      fail: "Couldn't send right now. Check your connection and try again, or send it by email.", mail: "Send by email instead"
    }
  };
  const tr = (k) => (T[ctx.lang === "en" ? "en" : "ar"])[k];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  let kind = "problem";
  function sheetHTML() {
    kind = "problem";
    return `<div class="fb-sheet">
      <h3 class="fb-h">${tr("title")}</h3><p class="fb-lead">${tr("lead")}</p>
      <div class="seg three" id="fbKind">${["problem", "idea", "question"].map((k) => `<button type="button" data-fbkind="${k}" aria-pressed="${k === kind}">${tr(k)}</button>`).join("")}</div>
      <textarea class="input fb-msg" id="fbMsg" rows="5" maxlength="2000" placeholder="${esc(tr("msg"))}"></textarea>
      <input class="input" id="fbContact" maxlength="120" placeholder="${esc(tr("contact"))}" autocomplete="off">
      <p class="fb-note">${tr("contactNote")}<br>${tr("attach")}</p>
      <p class="fb-err" id="fbErr" hidden></p>
      <button class="btn block" id="fbSend">${tr("send")}</button>
      <a class="fb-mail" href="#" id="fbMail">${tr("mail")}</a>
    </div>`;
  }
  function mailto(msg, contact) {
    const i = info(), body = `${msg}\n\n— ${kind} · ${i.v} · ${i.country} · ${i.os} · ${lastScreen}${contact ? "\n" + contact : ""}`;
    return `mailto:${SUPPORT}?subject=${encodeURIComponent("دليل أبنائنا بالخارج — " + tr(kind).replace(/^\S+\s/, ""))}&body=${encodeURIComponent(body)}`;
  }
  function mount(root, opts) {
    const $ = (id) => root.querySelector("#" + id);
    const err = (m) => { const e = $("fbErr"); e.textContent = m; e.hidden = !m; };
    const open = (u) => (opts && opts.openExt ? opts.openExt(u) : (location.href = u));
    root.querySelectorAll("[data-fbkind]").forEach((b) => b.addEventListener("click", () => {
      kind = b.dataset.fbkind; root.querySelectorAll("[data-fbkind]").forEach((x) => x.setAttribute("aria-pressed", x === b));
    }));
    $("fbMsg").addEventListener("input", () => err(""));
    $("fbMail").addEventListener("click", (e) => { e.preventDefault(); open(mailto($("fbMsg").value.trim(), $("fbContact").value.trim())); });
    $("fbSend").addEventListener("click", async () => {
      const msg = $("fbMsg").value.trim(), contact = $("fbContact").value.trim().slice(0, 120);
      if (msg.length < 3) { err(tr("short")); $("fbMsg").focus(); return; }
      const fs = Fs();
      if (!fs) { open(mailto(msg, contact)); return; }
      const b = $("fbSend"); b.disabled = true; b.textContent = tr("sending"); err("");
      try {
        await fs.addDocument({ reference: "feedback", data: Object.assign({ kind, msg: msg.slice(0, 2000), contact, screen: lastScreen.slice(0, 60), at: Date.now(), did: did() }, info()) });
        seen("feedback_sent");
        if (opts && opts.done) opts.done(tr("done"));
      } catch (e) {
        b.disabled = false; b.textContent = tr("send"); err(tr("fail"));
      }
    });
  }

  window.Pulse = { start, update, seen, sheetHTML, mount, did };
})();
