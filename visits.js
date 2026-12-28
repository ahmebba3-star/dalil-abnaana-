/* الزيارات العائلية واستقدام العائلة — للمقيمين في السعودية.
   المصادر: صفحة خدمة «تأشيرة زيارة عائلية» بوزارة الخارجية، ومنصة «تأشيرة السعودية» (visa.mofa.gov.sa)،
   وتوضيحات المديرية العامة للجوازات (أبشر). آخر مراجعة: 28 ديسمبر 2026.
   الأرقام اللي مش منشورة رسميًا متعلّمة إنها «استرشادية». */
(function () {
  "use strict";
  const REVIEWED = "2026-12-28";
  const LINKS = {
    visa: "https://visa.mofa.gov.sa/",
    mofa: "https://www.mofa.gov.sa/",
    absher: "https://www.absher.sa/",
    jawazat: "https://www.moi.gov.sa/",
    tawakkalna: "https://ta.sdaia.gov.sa/"
  };
  const C = {
    ar: {
      title: "الزيارات العائلية واستقدام العائلة",
      lead: "دليل مبسّط للمقيم المصري في السعودية: إزاي تجيب أهلك زيارة، أو تستقدم مراتك وأولادك على إقامتك، وبكام.",
      onlySA: "القسم ده متاح دلوقتي للمقيمين في السعودية بس. لو حابب دولتك تتضاف، ابعتلنا من «ابعت مشكلة أو اقتراح».",
      pick: [["visit", "🧳 زيارة عائلية"], ["recruit", "🏠 استقدام العائلة"], ["cost", "🧮 احسب التكلفة"]],
      compare: {
        h: "الفرق بينهم في سطرين",
        rows: [
          ["زيارة عائلية", "أهلك ييجوا فترة محددة (لحد 180 يوم بالتمديد) ويرجعوا. مش بيدخلوا على إقامتك، ومفيش رسوم مرافقين."],
          ["استقدام العائلة", "مراتك وأولادك يعيشوا معاك على إقامتك. محتاج مهنة وراتب مناسبين، وفيه رسوم مرافقين شهرية."]
        ]
      },
      visit: {
        who: { h: "مين يقدر يطلب؟", items: [
          "مقيم معاه **إقامة عمل** سارية (صاحب إقامة «مرافق» مايقدرش يطلب).",
          "الزوار من **الدرجة الأولى**: الزوجة أو الزوج، الأبناء، الأب والأم، وأبو وأم الزوج أو الزوجة.",
          "بعض المهن ممكن ماتكونش مسموح لها، والمنصة بتقولك أول ما تبدأ الطلب."
        ] },
        types: { h: "أنواع التأشيرة ومدتها", rows: [
          ["مفردة", "صالحة 90 يوم، والإقامة لحد 90 يوم"],
          ["متعددة", "صالحة سنة، والإقامة لحد 90 يوم في كل دخول"]
        ], note: "اتنشرت أخبار عن إيقاف «المتعددة» مؤقتًا، والجوازات نفت إلغاء الزيارة العائلية. شوف الأنواع المتاحة لحظة التقديم على المنصة." },
        fees: { h: "الرسوم", rows: [
          ["رسوم الخدمة في صفحة وزارة الخارجية", "379 ريال"],
          ["منها رسم التأشيرة", "300 ريال (80 دولار)"],
          ["رسوم خدمات رقمية", "10.5 دولار للتأشيرة + 10.5 للتأمين"],
          ["التأمين الطبي للزائر", "حسب شركة التأمين وسن الزائر"],
          ["تمديد الزيارة (كل مرة)", "100 ريال من أبشر"]
        ] },
        docs: { h: "الأوراق", items: [
          "جواز سفر الزائر ساري **6 شهور على الأقل**.",
          "مستند موثّق يثبت صلة القرابة (عقد الزواج أو شهادة الميلاد).",
          "إقامتك (رقم الإقامة) وبياناتك على أبشر."
        ] },
        steps: { h: "الخطوات", items: [
          "ادخل **منصة تأشيرة السعودية** (visa.mofa.gov.sa) بالنفاذ الوطني الموحد.",
          "اختار «خدمات المواطنين والمقيمين» ← «طلب زيارة عائلية».",
          "اكتب بيانات الزائر **زي الجواز بالظبط**، وارفع المستندات.",
          "ادفع الرسوم واختار التأمين الطبي. المعالجة من دقيقة لـ 3 أيام عمل.",
          "لما الطلب يتقبل، الزائر يكمّل إجراءات التأشيرة في مصر حسب اللي المنصة تطلبه (زي البصمة في مركز التأشيرات).",
          "بعد ما يوصل، لو محتاج يطوّل: **مدّد من أبشر** قبل ما الزيارة تخلص."
        ] },
        ext: { h: "التمديد", items: [
          "من حسابك في **أبشر أفراد**، والزائر لازم يكون **جوه المملكة**.",
          "قبل الانتهاء بـ **7 أيام أو أقل**، أو لحد **3 أيام بعد** الانتهاء (بعدها غرامة تأخير).",
          "تأمين طبي يغطي مدة التمديد، وجواز ساري، ومفيش مخالفات مرورية مش مدفوعة.",
          "أقصى مدة للزيارة كلها بالتمديدات **180 يوم** من تاريخ الدخول."
        ] },
        dont: { h: "خلي بالك", items: [
          "تأشيرة الزيارة **مش تصريح عمل** ولا تصريح **حج**.",
          "الجوازات قالت إن **زيارة الزوجة ماتتحولش لإقامة**. التحويل متاح بس لـ **الأبناء تحت 18 سنة** لو الأب والأم الاتنين معاهم إقامة، وحسب الضوابط.",
          "متصدقش حسابات بتقول إنها تحوّل الزيارة لإقامة بفلوس. المعلومة الصح من الجوازات وأبشر بس."
        ] }
      },
      recruit: {
        who: { h: "مين يقدر يستقدم؟", items: [
          "مقيم معاه **إقامة عمل** سارية (يُفضّل تكون فاضل فيها 90 يوم على الأقل).",
          "**المهنة** اللي في إقامتك لازم تكون مسموح لها بالاستقدام. أغلب المهن الإدارية والفنية والطبية والهندسية والتعليمية مسموح، والمهن العمالية غالبًا لأ.",
          "**الراتب** المسجّل لازم يوصل للحد المطلوب. الرقم مش منشور رسميًا (أدلة كتير بتقول حوالي 3,500–4,000 ريال)، والمرجع هو اللي يظهر لك في أبشر.",
          "مفيش مخالفات مسجّلة عليك."
        ] },
        family: { h: "مين ينفع يتستقدم؟", items: [
          "الزوجة.",
          "الأبناء الذكور تحت 18 سنة، والبنات غير المتزوجات.",
          "الأب والأم: حالات خاصة وبشروط أصعب، ومش مضمونة لكل المهن."
        ] },
        docs: { h: "الأوراق (للمصريين)", items: [
          "جوازات سفر الأسرة سارية.",
          "**عقد الزواج** و**شهادات ميلاد الأولاد** (مميكنة)، موثّقة من **الخارجية المصرية** ثم **السفارة/القنصلية السعودية** في مصر.",
          "صورة إقامتك وجوازك، وخطاب من جهة العمل لو اتطلب.",
          "كشف طبي للأسرة في مركز معتمد قبل التأشيرة."
        ] },
        steps: { h: "الخطوات", items: [
          "اتأكد من أهليتك (المهنة والراتب) من **أبشر**.",
          "قدّم طلب **تأشيرة استقدام عائلي** إلكترونيًا (من أبشر/منصة التأشيرات حسب اللي يظهر لك)، وادفع رسم التأشيرة.",
          "وثّق الأوراق في مصر واعمل الكشف الطبي، وكمّل إجراءات التأشيرة في مركز التأشيرات.",
          "بعد وصول الأسرة: **ضيفهم على إقامتك** واستخرج لهم هوية مقيم من أبشر خلال المهلة، وادفع رسوم المرافقين والتأمين.",
          "سجّل الأولاد في المدرسة، ولو هيمتحنوا مع «أبنائنا في الخارج» تابع التسجيل من قسم الامتحانات."
        ] },
        fees: { h: "التكاليف المعتادة", rows: [
          ["تأشيرة الاستقدام العائلي", "2,000 ريال لكل فرد (منشور في أدلة كتير)"],
          ["رسوم المرافقين", "400 ريال شهريًا لكل تابع، بتتدفع مقدمًا مع الإقامة"],
          ["إصدار/تجديد هوية التابع", "حسب أبشر"],
          ["التأمين الطبي للأسرة", "حسب الشركة والفئة"]
        ], note: "رسوم المرافقين 400 ريال ثابتة من 2020. أي كلام عن إلغائها اتأكد منه من أبشر قبل ما تصدّقه." }
      },
      cost: {
        h: "احسب رسوم المرافقين", n: "عدد التابعين", m: "عدد الشهور", out: "الإجمالي", per: "شهريًا",
        visit: "تكلفة زيارة عائلية تقريبًا", visitors: "عدد الزوار", visitOut: "رسوم الخدمة (من غير التأمين)",
        note: "الحساب استرشادي. المبلغ الدقيق بيظهر لك في أبشر وقت السداد."
      },
      links: { h: "روابط رسمية", items: [["visa", "منصة تأشيرة السعودية — وزارة الخارجية", "visa.mofa.gov.sa"], ["absher", "أبشر — الجوازات", "absher.sa"], ["mofa", "وزارة الخارجية السعودية", "mofa.gov.sa"]] },
      news: "أخبار الزيارات والإقامة",
      noNews: "مفيش أخبار جديدة في القسم ده دلوقتي.",
      reviewed: "آخر مراجعة للمعلومات",
      disclaimer: "المعلومات دي للمساعدة ومش بديل عن المصدر الرسمي. الشروط والرسوم بتتغير، فاتأكد دايمًا من منصة التأشيرات وأبشر قبل ما تقدّم."
    },
    en: {
      title: "Family visits & bringing your family",
      lead: "A simple guide for Egyptian residents in Saudi Arabia: how to bring relatives on a visit, or bring your wife and children on your iqama, and what it costs.",
      onlySA: "This section is currently available for residents of Saudi Arabia only. Want your country added? Tell us from \"Report a problem or suggest an idea\".",
      pick: [["visit", "🧳 Family visit"], ["recruit", "🏠 Family residence"], ["cost", "🧮 Cost calculator"]],
      compare: { h: "The difference in two lines", rows: [
        ["Family visit", "Relatives come for a limited time (up to 180 days with extensions) and go back. They are not on your iqama and there is no dependent fee."],
        ["Family residence", "Your wife and children live with you on your iqama. Needs an eligible profession and salary, plus a monthly dependent fee."]
      ] },
      visit: {
        who: { h: "Who can apply?", items: ["A resident with a valid **work iqama** (dependent iqama holders cannot apply).", "Visitors must be **first-degree** relatives: spouse, children, parents and parents-in-law.", "Some professions may not be eligible; the platform tells you when you start."] },
        types: { h: "Visa types", rows: [["Single entry", "Valid 90 days, stay up to 90 days"], ["Multiple entry", "Valid 1 year, up to 90 days per entry"]], note: "There were reports of a temporary suspension of multiple-entry visas, and Jawazat denied that family visits were cancelled. Check the types offered on the platform when you apply." },
        fees: { h: "Fees", rows: [["Service fee on the MOFA page", "SAR 379"], ["Of which visa fee", "SAR 300 ($80)"], ["Digital service fees", "$10.50 visa + $10.50 insurance"], ["Visitor's medical insurance", "Depends on insurer and age"], ["Each extension", "SAR 100 via Absher"]] },
        docs: { h: "Documents", items: ["Visitor's passport valid for **at least 6 months**.", "A certified document proving the relationship (marriage or birth certificate).", "Your iqama number and Absher details."] },
        steps: { h: "Steps", items: ["Open the **Saudi Visa platform** (visa.mofa.gov.sa) with National Single Sign-On.", "Choose \"Citizen & resident services\" → \"Family visit request\".", "Enter the visitor's details **exactly as in the passport** and upload documents.", "Pay the fee and choose medical insurance. Processing takes a minute to 3 working days.", "Once approved, the visitor completes the visa steps in Egypt as the platform requires (such as biometrics at the visa centre).", "After arrival, to stay longer: **extend via Absher** before the visit ends."] },
        ext: { h: "Extensions", items: ["From your **Absher Individuals** account, with the visitor **inside the Kingdom**.", "From **7 days or less** before expiry up to **3 days after** (then a late fine applies).", "Insurance covering the extension, a valid passport and no unpaid traffic fines.", "The whole visit, with extensions, can't exceed **180 days** from entry."] },
        dont: { h: "Keep in mind", items: ["A visit visa is **not a work permit** and **not a Hajj permit**.", "Jawazat says a **wife's visit can't be converted to residency**. Conversion is possible only for **children under 18** when both parents hold iqamas, subject to the rules.", "Ignore accounts that offer to convert visits to residency for money. Rely on Jawazat and Absher only."] }
      },
      recruit: {
        who: { h: "Who can bring family?", items: ["A resident with a valid **work iqama** (ideally 90+ days left).", "Your iqama **profession** must allow it. Most administrative, technical, medical, engineering and teaching jobs do; labour jobs usually don't.", "Your registered **salary** must meet the threshold. It isn't published officially (many guides say about SAR 3,500–4,000); Absher shows the official answer.", "No recorded violations."] },
        family: { h: "Who can come?", items: ["Your wife.", "Sons under 18 and unmarried daughters.", "Parents: special cases with stricter conditions, not guaranteed for every profession."] },
        docs: { h: "Documents (for Egyptians)", items: ["Valid passports for the family.", "**Marriage contract** and the children's **computerised birth certificates**, certified by the **Egyptian MFA** then the **Saudi embassy/consulate** in Egypt.", "Copies of your iqama and passport, and an employer letter if requested.", "Medical exam for the family at an approved centre."] },
        steps: { h: "Steps", items: ["Check your eligibility (profession and salary) on **Absher**.", "Apply online for a **family visa** (via Absher/the visa platform, as shown to you) and pay the visa fee.", "Certify documents in Egypt, do the medical exam and complete the visa at the visa centre.", "When the family arrives: **add them to your iqama**, issue their resident IDs on Absher within the deadline, and pay the dependent fee and insurance.", "Register the children at school; for the \"Our Children Abroad\" exams, follow registration in the Exams section."] },
        fees: { h: "Typical costs", rows: [["Family visa", "SAR 2,000 per person (widely reported)"], ["Dependent fee", "SAR 400/month per dependent, paid upfront with the iqama"], ["Dependent ID issue/renewal", "As shown on Absher"], ["Family medical insurance", "Depends on insurer and class"]], note: "The SAR 400 dependent fee has been unchanged since 2020. Verify any news of it being cancelled on Absher first." }
      },
      cost: { h: "Dependent fee calculator", n: "Dependents", m: "Months", out: "Total", per: "per month", visit: "Approximate family visit cost", visitors: "Visitors", visitOut: "Service fees (excluding insurance)", note: "Indicative only. The exact amount appears on Absher at payment." },
      links: { h: "Official links", items: [["visa", "Saudi Visa platform — MOFA", "visa.mofa.gov.sa"], ["absher", "Absher — Jawazat", "absher.sa"], ["mofa", "Saudi Ministry of Foreign Affairs", "mofa.gov.sa"]] },
      news: "Visits & residency news", noNews: "No new news in this section right now.",
      reviewed: "Information last reviewed",
      disclaimer: "This is guidance, not a substitute for the official source. Rules and fees change, so always check the visa platform and Absher before applying."
    }
  };

  let tab = "visit", deps = 2, months = 12, visitors = 1;
  const md = (s) => s.replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
  function view(h) {
    const ar = h.lang === "ar", T = C[ar ? "ar" : "en"], esc = h.esc;
    const list = (b) => `<h2 class="sec">${b.h}</h2><ul class="bullets vs-list">${b.items.map((x) => `<li>${md(esc(x))}</li>`).join("")}</ul>`;
    const steps = (b) => `<h2 class="sec">${b.h}</h2><ol class="vs-steps">${b.items.map((x) => `<li>${md(esc(x))}</li>`).join("")}</ol>`;
    const table = (b) => `<h2 class="sec">${b.h}</h2><div class="panel vs-table">${b.rows.map((r) => `<div class="vs-row"><span>${esc(r[0])}</span><b>${esc(r[1])}</b></div>`).join("")}</div>${b.note ? `<p class="small vs-note">ℹ️ ${esc(b.note)}</p>` : ""}`;
    if (h.country !== "SA") return `<h2 class="page-title">${T.title}</h2><div class="notice">${T.onlySA}</div>`;
    let body = "";
    if (tab === "visit") { const v = T.visit; body = list(v.who) + table(v.types) + table(v.fees) + list(v.docs) + steps(v.steps) + list(v.ext) + list(v.dont); }
    else if (tab === "recruit") { const r = T.recruit; body = list(r.who) + list(r.family) + list(r.docs) + steps(r.steps) + table(r.fees); }
    else {
      const c = T.cost, n = (x) => h.num(x);
      body = `<h2 class="sec">${c.h}</h2><div class="card vs-calc">
          <div class="vs-calc-row"><label>${c.n}</label>${stepper("deps", deps, n)}</div>
          <div class="vs-calc-row"><label>${c.m}</label>${stepper("months", months, n)}</div>
          <div class="vs-total"><span>${c.out}</span><b>${n(400 * deps * months)} ${ar ? "ريال" : "SAR"}</b><small>${n(400 * deps)} ${ar ? "ريال" : "SAR"} ${c.per}</small></div></div>
        <h2 class="sec">${c.visit}</h2><div class="card vs-calc">
          <div class="vs-calc-row"><label>${c.visitors}</label>${stepper("visitors", visitors, n)}</div>
          <div class="vs-total"><span>${c.visitOut}</span><b>${n(379 * visitors)} ${ar ? "ريال" : "SAR"}</b></div></div>
        <p class="small vs-note">ℹ️ ${c.note}</p>`;
    }
    const news = (h.news || []).filter((x) => x.cat === "family").slice(0, 6);
    return `<h2 class="page-title">${T.title}</h2><p class="lead">${T.lead}</p>
      <div class="panel vs-compare">${T.compare.rows.map((r) => `<div class="vs-row"><b>${esc(r[0])}</b><span>${esc(r[1])}</span></div>`).join("")}</div>
      <div class="chips vs-tabs" role="group">${T.pick.map(([k, l]) => `<button class="chip" data-vs="${k}" aria-pressed="${tab === k}">${l}</button>`).join("")}</div>
      ${body}
      <h2 class="sec">${T.links.h}</h2><div class="panel">${T.links.items.map(([k, t, d]) => `<a class="row" href="#" data-ext="${LINKS[k]}"><span class="ic">${h.icon("globe")}</span><span class="grow"><span class="t">${esc(t)}</span><span class="s" dir="ltr">${d}</span></span><span class="end">${h.icon("ext")}</span></a>`).join("")}</div>
      <h2 class="sec">${T.news}${news.length ? `<button data-vsnews="1">${ar ? "كل الأخبار" : "All news"}</button>` : ""}</h2>
      ${news.length ? news.map(h.newsCard).join("") : `<p class="small">${T.noNews}</p>`}
      <p class="disclaimer">${T.disclaimer}<br>${T.reviewed}: ${esc(h.fmtDate(REVIEWED))}</p>`;
  }
  const stepper = (k, v, n) => `<div class="vs-step"><button data-vsstep="${k}" data-d="-1" aria-label="-">−</button><b>${n(v)}</b><button data-vsstep="${k}" data-d="1" aria-label="+">+</button></div>`;
  function click(el) {
    if (el.dataset.vs) { tab = el.dataset.vs; return true; }
    if (el.dataset.vsstep) {
      const d = +el.dataset.d;
      if (el.dataset.vsstep === "deps") deps = Math.min(15, Math.max(1, deps + d));
      if (el.dataset.vsstep === "months") months = Math.min(24, Math.max(1, months + d));
      if (el.dataset.vsstep === "visitors") visitors = Math.min(10, Math.max(1, visitors + d));
      return true;
    }
    return false;
  }
  window.Visits = { view, click };
})();
