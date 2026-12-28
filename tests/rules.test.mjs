// اختبار قواعد Firestore على المحاكي — بيشتغل على GitHub Actions (.github/workflows/rules.yml)
import { readFileSync } from "node:fs";
import { test, before, beforeEach, after } from "node:test";
import { initializeTestEnvironment, assertSucceeds as ok, assertFails as no } from "@firebase/rules-unit-testing";
import { doc, getDoc, setDoc, updateDoc, deleteDoc, collection, getDocs, query, orderBy, limit, writeBatch } from "firebase/firestore";

const DAY = 864e5, now = Date.now();
const day = Math.floor(now / DAY), wk = String(Math.floor((day + 5) / 7));
const F = { a: 1, b: 2, n: 27, f: 0, c: 0 };
const CODE = "ABCDEFGH", RID = "ABCDEFGHJKABCDEFGHJK";
let env;
const G = (uid) => env.authenticatedContext(uid, { firebase: { sign_in_provider: "google.com" } }).firestore();
const A = (uid) => env.authenticatedContext(uid, { firebase: { sign_in_provider: "anonymous" } }).firestore();
const seed = (fn) => env.withSecurityRulesDisabled((c) => fn(c.firestore()));

before(async () => { env = await initializeTestEnvironment({ projectId: "demo-dalil", firestore: { rules: readFileSync("firestore.rules", "utf8") } }); });
after(() => env.cleanup());
beforeEach(async () => {
  await env.clearFirestore();
  await seed(async (d) => {
    const kid = (id, p, g, dev) => setDoc(doc(d, "students/" + id), { parentUid: p, name: id, grade: g, devices: dev, createdAt: 1 });
    await kid("s1", "p1", "M1", ["d1"]); await kid("s2", "p2", "M1", ["d2"]); await kid("s3", "p3", "M1", ["d3"]); await kid("young", "p1", "P2", []);
    for (const s of ["s1", "s2"]) await setDoc(doc(d, "social/" + s), { ...F, g: "M1" });
    await setDoc(doc(d, "friendCodes/" + CODE), { sid: "s2", expiresAt: now + DAY });
  });
});
const befriend = (x = true, y = true) => seed(async (d) => { await setDoc(doc(d, "students/s1/friends/s2"), { ok: x, at: 1, code: CODE }); await setDoc(doc(d, "students/s2/friends/s1"), { ok: y, at: 1, code: CODE }); });

test("القواعد القديمة لسه شغالة: بيانات الطالب لولي أمره وجهازه بس", async () => {
  await ok(getDoc(doc(G("p1"), "students/s1"))); await ok(getDoc(doc(A("d1"), "students/s1")));
  await no(getDoc(doc(G("p2"), "students/s1"))); await no(getDoc(doc(A("d2"), "students/s1")));
  await no(getDocs(collection(A("d2"), "students/s1/results")));
});
test("ولي الأمر بس يفعّل القسم، ومن رابعة وطالع، ومن غير نص حر", async () => {
  await no(setDoc(doc(A("d3"), "social/s3"), { ...F, g: "M1" }));
  await no(setDoc(doc(G("p1"), "social/s3"), { ...F, g: "M1" }));
  await no(setDoc(doc(G("p1"), "social/young"), { ...F, g: "P2" }));
  await no(setDoc(doc(G("p3"), "social/s3"), { ...F, g: "M1", name: "Ahmed" }));
  await no(setDoc(doc(G("p3"), "social/s3"), { ...F, a: "Ahmed", g: "M1" }));
  await ok(setDoc(doc(G("p3"), "social/s3"), { ...F, g: "M1" }));
  await ok(setDoc(doc(A("d1"), "social/s1"), { ...F, a: 5, g: "M1" }));
  await no(setDoc(doc(A("d1"), "social/s2"), { ...F, a: 5, g: "M1" }));
  await no(getDocs(collection(A("d1"), "social")));
  await no(deleteDoc(doc(A("d1"), "social/s1"))); await ok(deleteDoc(doc(G("p1"), "social/s1")));
});
test("كود الصداقة", async () => {
  await ok(getDoc(doc(A("d1"), "friendCodes/" + CODE))); await no(getDocs(collection(A("d1"), "friendCodes")));
  await ok(setDoc(doc(A("d1"), "friendCodes/ABCDEFG2"), { sid: "s1", expiresAt: now + DAY }));
  await no(setDoc(doc(A("d1"), "friendCodes/ABCDEFG3"), { sid: "s2", expiresAt: now + DAY }));
  await no(setDoc(doc(A("d3"), "friendCodes/ABCDEFG4"), { sid: "s3", expiresAt: now + DAY })); // القسم مقفول
  await ok(setDoc(doc(A("d1"), "students/s1/codes/friend"), { code: "ABCDEFG2", exp: now })); await no(getDoc(doc(A("d2"), "students/s1/codes/friend")));
  await no(deleteDoc(doc(A("d1"), "friendCodes/" + CODE))); await ok(deleteDoc(doc(A("d2"), "friendCodes/" + CODE)));
});
test("طلب الصداقة بكود صحيح، والموافقة لولي الأمر بس", async () => {
  const add = (db, x, y, code = CODE, okv = false) => { const b = writeBatch(db); for (const [p, q] of [[x, y], [y, x]]) b.set(doc(db, `students/${p}/friends/${q}`), { ok: okv, at: now, code }); return b.commit(); };
  await no(add(A("d1"), "s1", "s2", "WRONGCDE")); await no(add(A("d1"), "s1", "s2", CODE, true)); await no(add(A("d3"), "s3", "s2")); await no(add(A("d3"), "s1", "s2"));
  await ok(add(A("d1"), "s1", "s2"));
  await no(updateDoc(doc(A("d1"), "students/s1/friends/s2"), { ok: true })); await no(updateDoc(doc(G("p1"), "students/s2/friends/s1"), { ok: true }));
  await ok(updateDoc(doc(G("p1"), "students/s1/friends/s2"), { ok: true })); await ok(updateDoc(doc(G("p2"), "students/s2/friends/s1"), { ok: true }));
  await ok(getDoc(doc(A("d1"), "students/s2/friends/s1"))); await no(getDoc(doc(A("d3"), "students/s2/friends/s1")));
  await ok(getDocs(collection(A("d1"), "students/s1/friends"))); await no(getDocs(collection(A("d1"), "students/s2/friends")));
  await ok(deleteDoc(doc(A("d1"), "students/s2/friends/s1")));
});
test("المتصدرين: 150 نقطة في اليوم بحد أقصى، والجمع لازم يظبط", async () => {
  const p = `board/${wk}/M1/s1`, row = (dp, pts, x = {}) => ({ ...F, d: day, dp, p: pts, ...x }), D = A("d1");
  await no(setDoc(doc(D, p), row(151, 151))); await no(setDoc(doc(D, p), row(20, 900))); await no(setDoc(doc(D, p), row(20, 20, { d: day - 1 }))); await no(setDoc(doc(D, p), row(20, 20, { name: "x" })));
  await no(setDoc(doc(D, `board/${wk}/P4/s1`), row(20, 20))); await no(setDoc(doc(D, `board/${+wk + 1}/M1/s1`), row(20, 20))); await no(setDoc(doc(D, `board/${wk}/M1/s2`), row(20, 20)));
  await ok(setDoc(doc(D, p), row(20, 20))); await ok(setDoc(doc(D, p), row(50, 50))); await no(setDoc(doc(D, p), row(50, 90))); await no(setDoc(doc(D, p), row(10, 10)));
  await seed((d) => setDoc(doc(d, p), row(100, 300, { d: day - 1 }))); await no(setDoc(doc(D, p), row(30, 400))); await ok(setDoc(doc(D, p), row(30, 330)));
  const col = collection(A("d3"), `board/${wk}/M1`);
  await ok(getDocs(query(col, orderBy("p", "desc"), limit(30)))); await no(getDocs(query(col, limit(500)))); await no(getDocs(collection(env.unauthenticatedContext().firestore(), `board/${wk}/M1`)));
  await no(setDoc(doc(A("d3"), `board/${wk}/M1/s3`), row(20, 20)));
});
test("التحديات: للأصدقاء بس، وكل نتيجة مرة واحدة", async () => {
  const p = "pairs/s1/with/s2/duels/x1", d0 = { g: "M1", s: "math", q: ["a", "b", "c", "d", "e"], by: "s1", at: now, ra: null, rb: null };
  await no(setDoc(doc(A("d1"), p), d0)); await befriend(true, false); await no(setDoc(doc(A("d1"), p), d0)); await befriend();
  await no(setDoc(doc(A("d1"), "pairs/s2/with/s1/duels/x1"), d0)); await no(setDoc(doc(A("d1"), p), { ...d0, by: "s2" })); await no(setDoc(doc(A("d1"), p), { ...d0, ra: { sc: 5, t: 1 } })); await no(setDoc(doc(A("d1"), p), { ...d0, q: Array(5).fill("x".repeat(200)) }));
  await ok(setDoc(doc(A("d1"), p), d0));
  await no(updateDoc(doc(A("d1"), p), { rb: { sc: 1, t: 9 } })); await no(updateDoc(doc(A("d1"), p), { ra: { sc: 6, t: 9 } })); await ok(updateDoc(doc(A("d1"), p), { ra: { sc: 4, t: 9 } })); await no(updateDoc(doc(A("d1"), p), { ra: { sc: 5, t: 9 } }));
  await ok(updateDoc(doc(A("d2"), p), { rb: { sc: 3, t: 9 } }));
  await ok(getDocs(query(collection(A("d2"), "pairs/s1/with/s2/duels"), orderBy("at", "desc"), limit(6)))); await no(getDocs(collection(A("d3"), "pairs/s1/with/s2/duels")));
});
test("الغرف: صاحبها وأصدقاؤه بس يدخلوا", async () => {
  const r = { host: "s1", start: now, focus: 25, brk: 5, rounds: 2, exp: now + 36e5 }, m = { ...F, ch: 0, at: now };
  await no(setDoc(doc(A("d2"), "rooms/" + RID), r)); await no(setDoc(doc(A("d1"), "rooms/" + RID), { ...r, title: "hi" })); await no(setDoc(doc(A("d1"), "rooms/" + RID), { ...r, exp: now + DAY }));
  await ok(setDoc(doc(A("d1"), "rooms/" + RID), r)); await no(getDocs(collection(A("d1"), "rooms")));
  await ok(setDoc(doc(A("d1"), `rooms/${RID}/in/s1`), m)); await no(setDoc(doc(A("d2"), `rooms/${RID}/in/s2`), m));
  await befriend(); await ok(updateDoc(doc(A("d1"), "students/s1/friends/s2"), { room: RID })); await no(updateDoc(doc(A("d1"), "students/s1/friends/s2"), { room: "call me 0100" })); await ok(updateDoc(doc(A("d1"), "students/s1/friends/s2"), { room: null }));
  await ok(setDoc(doc(A("d2"), `rooms/${RID}/in/s2`), m)); await ok(updateDoc(doc(A("d2"), `rooms/${RID}/in/s2`), { ch: 3 })); await no(updateDoc(doc(A("d2"), `rooms/${RID}/in/s2`), { ch: "hello" })); await no(setDoc(doc(A("d3"), `rooms/${RID}/in/s3`), m));
  await ok(getDocs(collection(A("d2"), `rooms/${RID}/in`))); await no(deleteDoc(doc(A("d2"), "rooms/" + RID))); await ok(deleteDoc(doc(A("d1"), `rooms/${RID}/in/s2`))); await ok(deleteDoc(doc(A("d1"), "rooms/" + RID)));
});
test("طالب لوحده: من غير اسم، من أولى إعدادي، وبيتحكم في ملفه بس", async () => {
  const D = A("z1"), solo = (x = {}) => ({ parentUid: "z1", grade: "M2", devices: [], createdAt: now, solo: true, ...x });
  await no(setDoc(doc(D, "students/z"), solo({ name: "Ahmed" }))); await no(setDoc(doc(D, "students/z"), solo({ grade: "P6" }))); await no(setDoc(doc(D, "students/z"), solo({ parentUid: "p1" }))); await no(setDoc(doc(D, "students/z"), solo({ solo: false }))); await no(setDoc(doc(D, "students/z"), solo({ devices: ["d1"] })));
  await no(setDoc(doc(D, "students/z"), { parentUid: "z1", name: "x", grade: "M2", devices: [], createdAt: now }));
  await ok(setDoc(doc(D, "students/z"), solo())); await ok(getDoc(doc(D, "students/z"))); await no(getDoc(doc(A("d1"), "students/z")));
  await no(setDoc(doc(D, "social/z"), { ...F, g: "M1" })); await no(setDoc(doc(A("d1"), "social/z"), { ...F, g: "M2" })); await ok(setDoc(doc(D, "social/z"), { ...F, g: "M2" }));
  await ok(updateDoc(doc(D, "students/z"), { grade: "M1" })); await no(updateDoc(doc(D, "students/z"), { grade: "P4" })); await no(updateDoc(doc(D, "students/z"), { name: "x" })); await no(updateDoc(doc(D, "students/z"), { solo: false })); await no(updateDoc(doc(D, "students/z"), { devices: ["d1"] })); await no(updateDoc(doc(A("d1"), "students/z"), { grade: "M2" }));
  await ok(setDoc(doc(D, "social/z"), { ...F, g: "M1" }));
  const b = writeBatch(D); for (const [p, q] of [["z", "s2"], ["s2", "z"]]) b.set(doc(D, `students/${p}/friends/${q}`), { ok: false, at: now, code: CODE }); await ok(b.commit());
  await ok(updateDoc(doc(D, "students/z/friends/s2"), { ok: true })); await no(updateDoc(doc(D, "students/s2/friends/z"), { ok: true })); await no(updateDoc(doc(A("d2"), "students/s2/friends/z"), { ok: true })); await ok(updateDoc(doc(G("p2"), "students/s2/friends/z"), { ok: true }));
  await ok(setDoc(doc(D, "pairs/s2/with/z/duels/x1"), { g: "M1", s: "math", q: ["a", "b", "c", "d", "e"], by: "z", at: now, ra: null, rb: null }));
  await ok(setDoc(doc(D, `board/${wk}/M1/z`), { ...F, d: day, dp: 20, p: 20 })); await no(setDoc(doc(D, "linkCodes/ABCDEFG5"), { sid: "z", parentUid: "z1", expiresAt: now + DAY }));
  await no(deleteDoc(doc(A("d1"), "students/z"))); await no(deleteDoc(doc(A("d1"), "students/s1")));
  await ok(deleteDoc(doc(D, "students/s2/friends/z"))); await ok(deleteDoc(doc(D, "students/z/friends/s2"))); await ok(deleteDoc(doc(D, `board/${wk}/M1/z`))); await ok(deleteDoc(doc(D, "social/z"))); await ok(deleteDoc(doc(D, "students/z")));
});
test("المسح: ولي الأمر يقدر يمسح كل أثر، حتى الحاجات اللي مش موجودة", async () => {
  await befriend(); const P = G("p1");
  await ok(getDocs(query(collection(P, "pairs/s1/with/s2/duels"), limit(50))));
  await ok(deleteDoc(doc(P, "students/s2/friends/s1"))); await ok(deleteDoc(doc(P, "students/s1/friends/s2")));
  await ok(getDoc(doc(P, "students/s1/codes/friend"))); await ok(deleteDoc(doc(P, `board/${+wk - 3}/M1/s1`))); await ok(deleteDoc(doc(P, "social/s1")));
});

/* ---------- رأي المستخدمين وإحصاءات الاستخدام ---------- */
const U = () => env.unauthenticatedContext().firestore();
test("رسالة رأي: أي حد يبعت، ومحدش يقرا أو يعدّل", async () => {
  const fb = { kind: "problem", msg: "الصفحة مش بتفتح", at: now, contact: "", screen: "home", did: "abcdefghij12", v: "1.4.1", lang: "ar", country: "SA", os: "Android 14", plat: "android" };
  await ok(setDoc(doc(U(), "feedback/f1"), fb));
  await ok(setDoc(doc(G("p1"), "feedback/f2"), { kind: "idea", msg: "فكرة حلوة", at: now }));
  await no(setDoc(doc(U(), "feedback/f3"), { ...fb, kind: "spam" }));
  await no(setDoc(doc(U(), "feedback/f4"), { ...fb, msg: "x".repeat(2001) }));
  await no(setDoc(doc(U(), "feedback/f5"), { ...fb, email: "a@b.c" }));
  await no(setDoc(doc(U(), "feedback/f6"), { ...fb, v: 5 }));
  await no(getDoc(doc(U(), "feedback/f1"))); await no(getDoc(doc(G("p1"), "feedback/f1")));
  await no(updateDoc(doc(U(), "feedback/f1"), { msg: "تعديل" })); await no(deleteDoc(doc(U(), "feedback/f1")));
});
test("إحصاءات الاستخدام: ملف لكل جهاز، حقول محددة بس، ومحدش يقرا", async () => {
  const u = { first: now, last: now, days: 1, v: "1.4.1", lang: "ar", country: "SA", os: "Android 14", plat: "android", s: { home: now } };
  await ok(setDoc(doc(U(), "usage/abcdefghij12"), u));
  await ok(setDoc(doc(U(), "usage/abcdefghij12"), { last: now + 1, days: 2, s: { study: now } }, { merge: true }));
  await no(setDoc(doc(U(), "usage/short"), u));
  await no(setDoc(doc(U(), "usage/abcdefghij13"), { ...u, name: "Ahmed" }));
  await no(setDoc(doc(U(), "usage/abcdefghij14"), { ...u, s: "home" }));
  await no(getDoc(doc(U(), "usage/abcdefghij12"))); await no(getDocs(collection(U(), "usage")));
  await no(deleteDoc(doc(U(), "usage/abcdefghij12")));
});

test("ولي الأمر يضيف أبناء لحد سادسة ابتدائي بس، والقدامى من إعدادي يفضلوا شغالين", async () => {
  const k = (g) => ({ parentUid: "p9", name: "سارة", grade: g, devices: [], createdAt: now });
  await ok(setDoc(doc(G("p9"), "students/k1"), k("P3")));
  await ok(setDoc(doc(G("p9"), "students/k2"), k("P6")));
  await no(setDoc(doc(G("p9"), "students/k3"), k("M1")));
  await no(setDoc(doc(G("p9"), "students/k4"), k("S2G")));
  await no(updateDoc(doc(G("p9"), "students/k2"), { grade: "M1" }));
  await ok(updateDoc(doc(G("p9"), "students/k2"), { grade: "P5" }));
  await ok(updateDoc(doc(G("p1"), "students/s1"), { name: "اسم جديد" })); // ابن قديم في إعدادي
});
