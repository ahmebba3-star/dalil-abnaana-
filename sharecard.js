/* صورة للمشاركة: خبر أو عدّاد الامتحان أو شهادة امتحان تجريبي، بشكل التطبيق وتحتها رابط التحميل.
   الصورة بتتعمل على الموبايل (canvas) ومفيش أي حاجة بتترفع. */
(function () {
  "use strict";
  const LINK = "https://ahmebba3-star.github.io/dalil/share";
  const LINK_SHORT = "ahmebba3-star.github.io/dalil/share";
  const W = 1080, H = 1350, PAD = 84;
  const C = { nile: "#0B3C49", nile2: "#145A6E", faience: "#148F8C", gold: "#E0A526", paper: "#F6F3EC", ink: "#14213D" };
  const F = (w, s) => `${w} ${s}px Alexandria, "Segoe UI", Tahoma, sans-serif`;

  function wrap(ctx, text, maxW, maxLines) {
    const words = String(text || "").split(/\s+/).filter(Boolean), lines = [];
    let cur = "";
    for (const w of words) {
      const t = cur ? cur + " " + w : w;
      if (ctx.measureText(t).width <= maxW || !cur) cur = t;
      else { lines.push(cur); cur = w; if (lines.length === maxLines) break; }
    }
    if (lines.length < maxLines && cur) lines.push(cur);
    if (lines.length === maxLines && words.join(" ").length > lines.join(" ").length + 1) lines[maxLines - 1] = lines[maxLines - 1].replace(/\s*\S+$/, "") + " …";
    return lines;
  }
  function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
  const loadImg = (src) => new Promise((res) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = src; });

  async function draw(o) {
    const ar = o.lang !== "en";
    try { await Promise.all(["400", "700", "800"].map((w) => document.fonts.load(F(w, 40), "عربي"))); } catch (e) {}
    const cv = document.createElement("canvas"); cv.width = W; cv.height = H;
    const ctx = cv.getContext("2d");
    ctx.direction = ar ? "rtl" : "ltr"; ctx.textAlign = ar ? "right" : "left"; ctx.textBaseline = "alphabetic";
    const X = ar ? W - PAD : PAD, inner = W - PAD * 2;
    // الخلفية
    const g = ctx.createLinearGradient(0, 0, W, H); g.addColorStop(0, C.nile); g.addColorStop(1, C.nile2);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    const glow = ctx.createRadialGradient(W * 0.85, H * 0.15, 10, W * 0.85, H * 0.15, 520);
    glow.addColorStop(0, "rgba(224,165,38,.35)"); glow.addColorStop(1, "rgba(224,165,38,0)");
    ctx.fillStyle = glow; ctx.fillRect(0, 0, W, H);
    // الشعار والاسم
    const logo = await loadImg(o.icon || "icon.png");
    const lx = ar ? W - PAD - 96 : PAD;
    if (logo) { ctx.save(); rr(ctx, lx, PAD, 96, 96, 24); ctx.clip(); ctx.drawImage(logo, lx, PAD, 96, 96); ctx.restore(); }
    ctx.fillStyle = "#fff"; ctx.font = F(800, 44);
    const nx = ar ? lx - 28 : lx + 96 + 28;
    ctx.fillText(ar ? "دليل أبنائنا بالخارج" : "Our Children Abroad", nx, PAD + 54);
    ctx.fillStyle = "rgba(255,255,255,.7)"; ctx.font = F(400, 28);
    ctx.fillText(ar ? "للمصريين في الخارج" : "For Egyptians abroad", nx, PAD + 100);

    let y = PAD + 200;
    // الشارة
    if (o.badge) {
      ctx.font = F(700, 30); const bw = ctx.measureText(o.badge).width + 48;
      ctx.fillStyle = C.gold; rr(ctx, ar ? X - bw : X, y - 44, bw, 60, 30); ctx.fill();
      ctx.fillStyle = "#1D1600"; ctx.fillText(o.badge, ar ? X - 24 : X + 24, y - 3);
      y += 70;
    }
    // العنوان
    ctx.fillStyle = "#fff"; ctx.font = F(800, o.big ? 58 : 64);
    const tl = wrap(ctx, o.title, inner, o.big ? 3 : 5);
    tl.forEach((l) => { ctx.fillText(l, X, y + 40); y += o.big ? 80 : 88; });
    y += 30;
    // العدّاد أو الأرقام الكبيرة
    if (o.big && o.big.length) {
      const n = o.big.length, gap = 28, cw = (inner - gap * (n - 1)) / n, ch = 230;
      o.big.forEach((b, i) => {
        const k = ar ? n - 1 - i : i, x = PAD + k * (cw + gap);
        ctx.fillStyle = "rgba(255,255,255,.1)"; rr(ctx, x, y, cw, ch, 32); ctx.fill();
        ctx.textAlign = "center"; ctx.fillStyle = C.gold; ctx.font = F(800, 110); ctx.fillText(b.n, x + cw / 2, y + 140);
        ctx.fillStyle = "rgba(255,255,255,.8)"; ctx.font = F(400, 32); ctx.fillText(b.u, x + cw / 2, y + 195);
        ctx.textAlign = ar ? "right" : "left";
      });
      y += ch + 50;
    }
    // نص إضافي
    if (o.sub) {
      ctx.fillStyle = "rgba(255,255,255,.85)"; ctx.font = F(400, 36);
      const room = Math.max(1, Math.floor((H - 300 - y) / 58));
      const sl = wrap(ctx, o.sub, inner, Math.min(o.big ? 3 : 7, room));
      sl.forEach((l) => { ctx.fillText(l, X, y + 30); y += 58; });
    }
    // التذييل
    const fy = H - 250;
    ctx.fillStyle = C.paper; rr(ctx, PAD, fy, inner, 170, 36); ctx.fill();
    ctx.fillStyle = C.ink; ctx.font = F(800, 38);
    ctx.fillText(ar ? "حمّل التطبيق مجانًا من Google Play" : "Get the free app on Google Play", ar ? W - PAD - 40 : PAD + 40, fy + 72);
    ctx.fillStyle = C.faience; ctx.font = F(700, 30); ctx.direction = "ltr"; ctx.textAlign = ar ? "right" : "left";
    ctx.fillText(LINK_SHORT, ar ? W - PAD - 40 : PAD + 40, fy + 126);
    return cv;
  }

  async function share(o, helpers) {
    const ar = o.lang !== "en";
    const text = (o.text || o.title) + "\n\n" + (ar ? "📲 تطبيق «دليل أبنائنا بالخارج» مجاني:" : "📲 Free app «Our Children Abroad»:") + " " + LINK;
    let cv;
    try { cv = await draw(o); } catch (e) { return helpers.shareText(text); }
    const dataUrl = cv.toDataURL("image/png"), b64 = dataUrl.split(",")[1];
    const name = "dalil-" + (o.kind || "share") + "-" + Date.now().toString(36) + ".png";
    const P = window.Capacitor && window.Capacitor.Plugins;
    if (P && P.Filesystem && P.Share && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform()) {
      try {
        const w = await P.Filesystem.writeFile({ path: name, data: b64, directory: "CACHE" });
        await P.Share.share({ text, files: [w.uri], dialogTitle: ar ? "ابعته للجروب" : "Share it" });
        return true;
      } catch (e) { if (/cancel/i.test(String(e && e.message))) return true; }
    }
    try {
      const blob = await (await fetch(dataUrl)).blob();
      const file = new File([blob], name, { type: "image/png" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ text, files: [file] }); return true; }
    } catch (e) { if (e && e.name === "AbortError") return true; }
    // الويب من غير مشاركة ملفات: تنزيل الصورة ونسخ النص
    const a = document.createElement("a"); a.href = dataUrl; a.download = name; document.body.appendChild(a); a.click(); a.remove();
    helpers.copyText(text);
    return true;
  }
  window.ShareCard = { share, draw, LINK };
})();
