// بيبعت إشعار FCM للأخبار الجديدة اللي عليها push (أو لخبر واحد يدوي عن طريق ONLY_ID).
const fs = require("fs");
const admin = require("firebase-admin");
const [oldF, newF] = process.argv.slice(2);
const oldIds = new Set((JSON.parse(fs.readFileSync(oldF, "utf8")).news || []).map((n) => n.id));
const news = JSON.parse(fs.readFileSync(newF, "utf8")).news || [];
const only = (process.env.ONLY_ID || "").trim();
const items = only ? news.filter((n) => n.id === only) : news.filter((n) => n.push && !oldIds.has(n.id));
if (!items.length) { console.log("No new alerts."); process.exit(0); }
admin.initializeApp({ credential: admin.credential.cert(JSON.parse(process.env.SA)) });
const cut = (s, n) => { s = String(s || "").replace(/\s+/g, " ").trim(); return s.length > n ? s.slice(0, n - 1).replace(/\s+\S*$/, "") + "…" : s; };
(async () => {
  for (const n of items.slice(0, 3)) {
    const country = typeof n.push === "string" ? n.push.toLowerCase() : "";
    for (const lang of ["ar", "en"]) {
      const cond = `'n_${lang}' in topics` + (country ? ` && 'c_${country}' in topics` : "");
      const msg = {
        condition: cond,
        notification: { title: cut(n["title_" + lang] || n.title_ar, 110), body: cut(n["body_" + lang] || n.body_ar, 160) },
        data: { news: n.id },
        android: { priority: "high", notification: { channelId: "news", icon: "ic_stat_notify", color: "#0B3C49" } }
      };
      try { const id = await admin.messaging().send(msg); console.log("sent", n.id, lang, cond, id); }
      catch (e) { console.error("failed", n.id, lang, e.message); process.exitCode = 1; }
    }
  }
})();
