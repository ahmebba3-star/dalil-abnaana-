/* قلم الكتابة على الدروس (اقتراح الطلبة): قلم، وماركر شفاف، وأستيكة، وتراجع.
   الرسم بيتحفظ على الموبايل بس لكل درس، كخطوط (مش صورة) عشان يفضل واضح مع أي حجم شاشة. */
(function () {
  "use strict";
  const KEY = (id) => "dalil:study:ink:" + id;
  const COLORS = [["#1f2937", "pen"], ["#1565C0", "pen"], ["#C62828", "pen"], ["#FFD54F", "hl"], ["#80DEEA", "hl"]];
  const load = (id) => { try { return JSON.parse(localStorage.getItem(KEY(id)) || "[]") || []; } catch (e) { return []; } };
  const save = (id, strokes) => { try { if (strokes.length) localStorage.setItem(KEY(id), JSON.stringify(strokes).slice(0, 400000)); else localStorage.removeItem(KEY(id)); } catch (e) {} };

  function bar(ar, on) {
    return `<div class="ink-bar${on ? " on" : ""}" role="toolbar">
      <button class="ink-toggle" data-ink="toggle" aria-pressed="${on}">✏️ ${on ? (ar ? "خلّصت كتابة" : "Done") : (ar ? "اكتب على الدرس" : "Write on lesson")}</button>
      <span class="ink-tools">${COLORS.map(([c, k], i) => `<button data-ink="color" data-i="${i}" class="ink-sw ${k}" style="--c:${c}" aria-label="${k === "hl" ? (ar ? "ماركر" : "Highlighter") : (ar ? "قلم" : "Pen")}"></button>`).join("")}
        <button data-ink="erase" aria-label="${ar ? "أستيكة" : "Eraser"}">🧽</button><button data-ink="undo" aria-label="${ar ? "تراجع" : "Undo"}">↩️</button><button data-ink="clear" aria-label="${ar ? "امسح الكل" : "Clear"}">🗑️</button></span>
    </div>`;
  }
  let st = null; // { id, wrap, cv, ctx, strokes, cur, tool, on }
  function draw() {
    if (!st) return;
    const { cv, ctx, wrap } = st, w = wrap.clientWidth, h = wrap.scrollHeight, dpr = window.devicePixelRatio || 1;
    if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); cv.style.width = w + "px"; cv.style.height = h + "px"; }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, w, h);
    for (const s of st.strokes.concat(st.cur ? [st.cur] : [])) {
      if (s.p.length < 2) continue;
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = s.k === "hl" ? 0.35 : 1; ctx.strokeStyle = s.c; ctx.lineWidth = (s.k === "hl" ? 0.035 : 0.006) * w;
      ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.beginPath();
      s.p.forEach(([x, y], i) => (i ? ctx.lineTo(x * w, y * w) : ctx.moveTo(x * w, y * w)));
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }
  function mount(root, id, ar) {
    const wrap = root && root.querySelector(".ink-wrap"), cv = wrap && wrap.querySelector(".ink-cv");
    if (!wrap || !cv) { st = null; return; }
    const keepOn = st && st.id === id && st.on;
    st = { id, wrap, cv, ctx: cv.getContext("2d"), strokes: load(id), cur: null, tool: (st && st.tool) || 0, on: !!keepOn, erase: false };
    const barEl = root.querySelector(".ink-bar");
    const setOn = (v) => { st.on = v; wrap.classList.toggle("inking", v); if (barEl) { barEl.outerHTML = bar(ar, v); bind(); } };
    const pos = (e) => { const r = cv.getBoundingClientRect(), w = wrap.clientWidth; return [(e.clientX - r.left) / w, (e.clientY - r.top) / w]; };
    cv.onpointerdown = (e) => {
      if (!st.on) return; e.preventDefault(); cv.setPointerCapture(e.pointerId);
      if (st.erase) { eraseAt(pos(e)); return; }
      const [c, k] = COLORS[st.tool]; st.cur = { c, k, p: [pos(e)] };
    };
    cv.onpointermove = (e) => {
      if (!st.on) return;
      if (st.erase && e.buttons) { eraseAt(pos(e)); return; }
      if (!st.cur) return; const p = pos(e), l = st.cur.p[st.cur.p.length - 1];
      if (Math.hypot(p[0] - l[0], p[1] - l[1]) > 0.002) { st.cur.p.push([+p[0].toFixed(4), +p[1].toFixed(4)]); draw(); }
    };
    cv.onpointerup = cv.onpointercancel = () => { if (st.cur) { if (st.cur.p.length > 1) st.strokes.push(st.cur); st.cur = null; save(st.id, st.strokes); draw(); } };
    function eraseAt([x, y]) { const n = st.strokes.length; st.strokes = st.strokes.filter((s) => !s.p.some(([a, b]) => Math.hypot(a - x, b - y) < 0.025)); if (st.strokes.length !== n) { save(st.id, st.strokes); draw(); } }
    function bind() {
      const b = root.querySelector(".ink-bar"); if (!b) return;
      b.querySelectorAll("[data-ink]").forEach((btn) => btn.addEventListener("click", () => {
        const a = btn.dataset.ink;
        if (a === "toggle") setOn(!st.on);
        else if (a === "color") { st.tool = +btn.dataset.i; st.erase = false; mark(); }
        else if (a === "erase") { st.erase = !st.erase; mark(); }
        else if (a === "undo") { st.strokes.pop(); save(st.id, st.strokes); draw(); }
        else if (a === "clear") { if (!st.strokes.length || confirm(ar ? "تمسح كل الكتابة على الدرس ده؟" : "Clear all writing on this lesson?")) { st.strokes = []; save(st.id, st.strokes); draw(); } }
      }));
      mark();
    }
    function mark() { const b = root.querySelector(".ink-bar"); if (!b) return; b.querySelectorAll("[data-ink=color]").forEach((x) => x.setAttribute("aria-pressed", !st.erase && +x.dataset.i === st.tool)); const e = b.querySelector("[data-ink=erase]"); if (e) e.setAttribute("aria-pressed", st.erase); }
    wrap.classList.toggle("inking", st.on);
    bind(); draw();
    setTimeout(draw, 300); // بعد ما الصور والخطوط تحمّل
    if (window.ResizeObserver) { const ro = new ResizeObserver(() => draw()); ro.observe(wrap); st.ro = ro; }
  }
  const html = (inner, ar, id) => `${bar(ar, !!(st && st.id === id && st.on))}<div class="ink-wrap">${inner}<canvas class="ink-cv" aria-hidden="true"></canvas></div>`;
  const has = (id) => load(id).length > 0;
  window.Ink = { html, mount, has };
})();
