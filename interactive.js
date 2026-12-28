/* «عيش الحدث التاريخي» و«المعمل الافتراضي» (اقتراحات الطلبة).
   القصص: الطالب ياخد قرارات ويشوف نتيجتها، وفي الآخر «اللي حصل فعلًا».
   المعمل: تجارب بتتحرك بإيدك (منزلقات) وتشوف النتيجة فورًا. كل حاجة من غير نت. */
(function () {
  "use strict";
  const STORIES = [
    { id: "oct73", e: "🇪🇬", t: "قرار العبور: حرب أكتوبر 1973", g: "الدراسات: الصف الثالث الإعدادي والسادس الابتدائي",
      intro: "إنت ضابط في القيادة المصرية سنة 1973. سيناء محتلة من 1967، وعلى الضفة الشرقية للقناة «خط بارليف»: ساتر ترابي عالي وحصون قوية. المطلوب تخطط للعبور.",
      steps: [
        { q: "أول قرار: نعبر إمتى؟", o: [
          ["في الليل عشان الضلمة تخبّينا", "الليل بيصعّب على الجنود يشوفوا ويركّبوا الكباري، وكمان العدو متوقّع هجوم الفجر أو الليل. 🤔 مش أحسن اختيار."],
          ["الساعة 2 الضهر يوم 6 أكتوبر", "✅ ده اللي حصل فعلًا! التوقيت كان مفاجأة، والشمس كانت في عين العدو اللي على الضفة الشرقية، وكان يوم عيد عندهم (يوم الغفران) وإحنا في رمضان.", 1],
          ["نستنى سنة كمان لحد ما نجهز أكتر", "كل سنة تأخير كانت بتخلي الاحتلال أقوى والخط أحصن. القيادة شافت إن الوقت المناسب جه. ⏳"]
        ] },
        { q: "الساتر الترابي عالي جدًا. هنفتح فيه ثغرات إزاي؟", o: [
          ["بالمتفجرات والقنابل", "المتفجرات كانت هتاخد وقت طويل ومحتاجة كميات ضخمة، وكتير منها كان هيبوظ تحت الرمل. 💥 مش عملي."],
          ["بخراطيم مياه قوية من القناة", "✅ فكرة عبقرية من المهندس باقي زكي يوسف! مضخات مياه بتجرف الرمل، وفتحت ثغرات في الساتر في ساعات قليلة.", 1],
          ["نحفر نفق تحت القناة", "حفر نفق تحت القناة كان هياخد سنين ومستحيل يتخبّى. 🕳️"]
        ] },
        { q: "طيران العدو قوي. هنحمي الجنود اللي عبروا إزاي؟", o: [
          ["بمظلة صواريخ دفاع جوي على الضفة الغربية", "✅ صح! حائط الصواريخ عمل مظلة حمت القوات اللي عبرت، وخسّر طيران العدو كتير في الأيام الأولى.", 1],
          ["الجنود يستخبّوا في الخنادق بس", "الخنادق لوحدها مش كفاية قدام طيران قوي، ومش هتخلي الجنود يتقدموا. 🛡️"],
          ["نستنى الطيران يمشي", "الطيران مش هيمشي لوحده، والوقت هنا مهم جدًا. ⏱️"]
        ] }
      ],
      real: ["يوم 6 أكتوبر 1973 الساعة 2 الضهر بدأ العبور بضربة جوية ومدفعية قوية.", "خراطيم المياه فتحت ثغرات في الساتر الترابي، واتركّبت الكباري، والقوات عبرت القناة.", "خط بارليف اتكسر في ساعات، وحائط الصواريخ حمى القوات.", "النصر ده مهّد للسلام واسترداد سيناء كلها."] },
    { id: "ali", e: "🏛️", t: "محمد علي وبناء مصر الحديثة", g: "الدراسات: الصف الثاني الإعدادي",
      intro: "إنت محمد علي باشا، ووصلت للحكم سنة 1805. مصر محتاجة تبقى دولة قوية وحديثة. هتعمل إيه؟",
      steps: [
        { q: "عشان تحمي مصر، هتبدأ بإيه؟", o: [
          ["جيش حديث من المصريين ومدارس حربية", "✅ ده اللي عمله! بنى جيش نظامي حديث، ومعاه مدارس حربية وأسطول.", 1],
          ["تعتمد على جنود أجانب بس", "الجنود الأجانب ولاؤهم للفلوس، ومحمد علي اتجه لتجنيد المصريين وتدريبهم. ⚔️"],
          ["مش محتاج جيش", "من غير جيش قوي مصر كانت هتبقى مطمع للدول الكبيرة. 🏰"]
        ] },
        { q: "الجيش والمصانع محتاجين ناس متعلمة. هتعمل إيه؟", o: [
          ["تبعت بعثات تتعلم في أوروبا وترجع تعلّم غيرها", "✅ بالظبط! بعث بعثات لفرنسا وغيرها، ومنها رفاعة الطهطاوي اللي رجع وأسس مدرسة الألسن للترجمة.", 1],
          ["تمنع التعليم الجديد", "من غير تعليم حديث مكانش ينفع يبني مصانع ومستشفيات وجيش حديث. 📚"],
          ["تجيب خبرا أجانب بس من غير ما تعلّم المصريين", "اعتمد على خبرا أجانب في الأول، بس الهدف كان إن المصريين يتعلموا ويكمّلوا بنفسهم. 🎓"]
        ] },
        { q: "الزراعة أساس الاقتصاد. هتطوّرها إزاي؟", o: [
          ["ترع وقناطر للري، وزراعة القطن طويل التيلة", "✅ صح! اهتم بالري وشق الترع وبنى القناطر الخيرية، وانتشر القطن طويل التيلة وبقى مصدر دخل كبير.", 1],
          ["تسيب الزراعة زي ما هي", "الري بالحياض كان بيزرع موسم واحد في السنة، والتطوير خلّى الأرض تتزرع أكتر من مرة. 🌾"],
          ["تبطّل زراعة وتعمل مصانع بس", "المصانع نفسها كانت محتاجة خامات من الزراعة زي القطن. 🏭"]
        ] }
      ],
      real: ["محمد علي حكم مصر من 1805 لحد 1848 تقريبًا، وبيتقال عليه مؤسس مصر الحديثة.", "بنى جيش وأسطول حديث ومدارس عليا، وبعث بعثات لأوروبا.", "طوّر الري والزراعة وبنى القناطر الخيرية، ونشر زراعة القطن، وعمل مصانع.", "الدول الكبيرة قلقت من قوته، فاتفقت عليه وحجّمت جيشه بمعاهدة لندن 1840."] },
    { id: "suez56", e: "⚓", t: "تأميم قناة السويس 1956", g: "الدراسات: الصف الثالث الإعدادي",
      intro: "إنت في مصر سنة 1956. البنك الدولي وأمريكا وإنجلترا سحبوا عرض تمويل السد العالي، ومصر محتاجة السد جدًا.",
      steps: [
        { q: "هنجيب فلوس السد منين؟", o: [
          ["نأمّم شركة قناة السويس ودخلها يبقى لمصر", "✅ ده اللي حصل! يوم 26 يوليو 1956 الرئيس جمال عبد الناصر أعلن تأميم الشركة، عشان دخل القناة يساعد في بناء السد.", 1],
          ["نلغي مشروع السد خالص", "السد كان مهم للري والكهربا وحماية مصر من الفيضانات، فالإلغاء ماكانش حل. 💧"],
          ["نستلف بشروط تقيّد قرارنا", "مصر كانت عايزة قرارها يبقى مستقل، ومش عايزة شروط تتحكم فيها. 🔒"]
        ] },
        { q: "إنجلترا وفرنسا وإسرائيل هاجموا مصر (العدوان الثلاثي). هنعمل إيه؟", o: [
          ["نقاوم في بورسعيد ونطلب دعم دولي", "✅ صح! أهالي بورسعيد قاوموا بشجاعة، والعالم وقف مع مصر، والأمم المتحدة وأمريكا والاتحاد السوفيتي ضغطوا عشان الانسحاب.", 1],
          ["نسلّم القناة ونرجع في التأميم", "التراجع كان معناه إن القرار المصري مش مستقل. مصر صمّمت على حقها. 🇪🇬"],
          ["نسيب المدن من غير دفاع", "المقاومة الشعبية في بورسعيد كانت جزء مهم من الصمود. 🛡️"]
        ] }
      ],
      real: ["في 26 يوليو 1956 اتأممت شركة قناة السويس.", "في أكتوبر 1956 حصل العدوان الثلاثي من إنجلترا وفرنسا وإسرائيل.", "الشعب قاوم، والضغط الدولي أجبر القوات على الانسحاب.", "القناة فضلت مصرية، واتبنى السد العالي بعد كده."] }
  ];

  const LABS = [
    { id: "float", e: "🧊", t: "تطفو ولا تغرق؟ (الكثافة)", g: "العلوم: الإعدادي", d: "غيّر كتلة الجسم وحجمه، وشوف هيطفو ولا هيغرق في المية (كثافتها 1 جم/سم³)." },
    { id: "circuit", e: "💡", t: "الدائرة الكهربية", g: "العلوم: الابتدائي والإعدادي", d: "زوّد البطاريات أو اللمبات، وشوف شدة الإضاءة والتيار." },
    { id: "water", e: "🌡️", t: "حالات المادة: المية", g: "العلوم: الابتدائي", d: "غيّر درجة الحرارة، وشوف المية بتبقى ثلج ولا سائل ولا بخار." }
  ];

  let A = null, run = null, lab = { float: { m: 50, v: 80 }, circuit: { b: 1, l: 1, s: "series" }, water: { t: 25 } };
  const n = (x) => A.num(x);
  const dec = (x) => (Math.round(x * 100) / 100).toLocaleString(document.documentElement.lang === "en" ? "en" : "ar-EG", { maximumFractionDigits: 2 });
  const esc = (s) => A.esc(s);

  function vStories() {
    return `<h2 class="page-title">🏛️ عيش الحدث التاريخي</h2>
      <p class="lead">بدل ما تقرا عن الحدث، ادخل القصة وخد القرارات بنفسك، وشوف كل اختيار كان هيعمل إيه. وفي الآخر هتعرف اللي حصل فعلًا.</p>
      ${STORIES.map((s) => `<button class="st-cont" data-st="ix" data-a="story" data-id="${s.id}"><span class="ic">${s.e}</span><span class="grow"><b>${esc(s.t)}</b><small>${esc(s.g)}</small></span><span class="end">▶</span></button>`).join("")}`;
  }
  function vStory(id) {
    const s = STORIES.find((x) => x.id === id); if (!s) return vStories();
    if (!run || run.id !== id) run = { id, k: 0, pick: null, good: 0 };
    const R = run;
    if (R.k >= s.steps.length) {
      return `<h2 class="page-title">${s.e} ${esc(s.t)}</h2>
        <div class="ix-score">🏅 خدت ${n(R.good)} من ${n(s.steps.length)} قرارات زي اللي حصلت فعلًا</div>
        <h2 class="sec">📜 اللي حصل فعلًا</h2><ol class="vs-steps">${s.real.map((x) => `<li>${esc(x)}</li>`).join("")}</ol>
        <button class="btn block" data-st="ix" data-a="again" data-id="${s.id}" style="margin-top:12px">🔄 جرّب قرارات تانية</button>`;
    }
    const st = s.steps[R.k];
    return `<h2 class="page-title">${s.e} ${esc(s.t)}</h2>
      ${R.k === 0 && R.pick === null ? `<div class="ix-intro">${esc(s.intro)}</div>` : ""}
      <div class="nh-prog"><div style="width:${R.k / s.steps.length * 100}%"></div></div>
      <h3 class="ix-q">${n(R.k + 1)}. ${esc(st.q)}</h3>
      <div class="nh-opts">${st.o.map((o, j) => `<button class="nh-opt${R.pick === j ? (o[2] ? " good" : " bad") : R.pick !== null && o[2] ? " good" : ""}" data-st="ix" data-a="pick" data-i="${j}" ${R.pick !== null ? "disabled" : ""}>${esc(o[0])}</button>`).join("")}</div>
      ${R.pick !== null ? `<div class="ix-out ${st.o[R.pick][2] ? "good" : ""}">${esc(st.o[R.pick][1])}</div><button class="btn block" data-st="ix" data-a="next" style="margin-top:10px">${R.k + 1 < s.steps.length ? "القرار اللي بعده ←" : "شوف اللي حصل فعلًا 📜"}</button>` : ""}`;
  }

  function vLabs() {
    return `<h2 class="page-title">🧪 المعمل الافتراضي</h2>
      <p class="lead">جرّب التجربة بإيدك: زوّد وقلّل وشوف النتيجة على طول، بدل ما تحفظها نظري.</p>
      ${LABS.map((l) => `<button class="st-cont" data-st="ix" data-a="lab" data-id="${l.id}"><span class="ic">${l.e}</span><span class="grow"><b>${esc(l.t)}</b><small>${esc(l.g)} · ${esc(l.d)}</small></span><span class="end">▶</span></button>`).join("")}`;
  }
  const slider = (k, f, v, min, max, step, label, unit) => `<label class="ix-sl"><span>${label}: <b id="ixv-${k}-${f}">${n(v)}</b> ${unit}</span><input type="range" min="${min}" max="${max}" step="${step}" value="${v}" data-ixk="${k}" data-ixf="${f}"></label>`;
  function labBody(id) {
    if (id === "float") {
      const { m, v } = lab.float, d = m / v, fl = d < 1, eq = Math.abs(d - 1) < 0.02;
      const y = eq ? 95 : fl ? 40 + Math.round(d * 50) : 150;
      return `<svg viewBox="0 0 300 200" class="ix-svg"><rect x="20" y="60" width="260" height="130" rx="8" fill="#BDE3F5"/><rect x="20" y="60" width="260" height="6" fill="#7CC4E8"/>
        <rect x="${150 - Math.sqrt(v) * 2.2}" y="${y - Math.sqrt(v) * 2.2}" width="${Math.sqrt(v) * 4.4}" height="${Math.sqrt(v) * 4.4}" rx="6" fill="${fl ? "#E0A526" : "#8D6E63"}" stroke="#5D4037" stroke-width="2"/></svg>
        ${slider("float", "m", m, 5, 200, 5, "الكتلة", "جم")}${slider("float", "v", v, 10, 200, 5, "الحجم", "سم³")}
        <div class="ix-res"><b>الكثافة = الكتلة ÷ الحجم = ${n(m)} ÷ ${n(v)} = ${dec(d)} جم/سم³</b><br>${eq ? "⚖️ كثافته قد كثافة المية تقريبًا، فهيفضل معلّق جوه المية." : fl ? "🟡 كثافته أقل من المية، فهو بيطفو." : "🟤 كثافته أكبر من المية، فهو بيغرق."}</div>`;
    }
    if (id === "circuit") {
      const { b, l, s } = lab.circuit, V = b * 1.5, R = s === "series" ? l * 3 : 3 / l, I = V / R, perBulb = s === "series" ? I : I / l, bright = Math.min(1, perBulb / 1.0);
      const bulbs = Array.from({ length: l }, (_, i) => `<g transform="translate(${70 + i * (180 / Math.max(1, l))},40)"><circle r="16" fill="rgba(255,213,79,${0.15 + bright * 0.85})" stroke="#555" stroke-width="2"/>${bright > 0.4 ? `<circle r="${22 + bright * 10}" fill="rgba(255,213,79,${bright * 0.25})"/>` : ""}</g>`).join("");
      return `<svg viewBox="0 0 300 170" class="ix-svg"><rect x="40" y="40" width="220" height="100" fill="none" stroke="#555" stroke-width="3" rx="8"/>${bulbs}
        ${Array.from({ length: b }, (_, i) => `<rect x="${110 + i * 26}" y="128" width="22" height="24" rx="3" fill="#2E7D32"/><text x="${121 + i * 26}" y="144" font-size="10" fill="#fff" text-anchor="middle">+</text>`).join("")}</svg>
        <div class="seg three"><button data-st="ix" data-a="cs" data-v="series" aria-pressed="${s === "series"}">توصيل على التوالي</button><button data-st="ix" data-a="cs" data-v="parallel" aria-pressed="${s === "parallel"}">توصيل على التوازي</button></div>
        ${slider("circuit", "b", b, 1, 4, 1, "عدد البطاريات (1.5 فولت)", "")}${slider("circuit", "l", l, 1, 4, 1, "عدد اللمبات", "")}
        <div class="ix-res"><b>الجهد ${dec(V)} فولت · شدة التيار ${dec(I)} أمبير</b><br>${s === "series" ? "على التوالي: كل ما تزوّد لمبات المقاومة بتزيد والإضاءة بتقل. لو لمبة اتحرقت الباقي بيطفي." : "على التوازي: كل لمبة واخدة جهد البطارية كله فبتنوّر قوي، والبطارية بتخلص أسرع. لو لمبة اتحرقت الباقي بيفضل منوّر."}</div>`;
    }
    const { t } = lab.water, state = t <= 0 ? "ice" : t >= 100 ? "gas" : "liq";
    return `<svg viewBox="0 0 300 180" class="ix-svg"><rect x="90" y="40" width="120" height="120" rx="10" fill="none" stroke="#777" stroke-width="3"/>
      ${state === "ice" ? `<rect x="110" y="80" width="80" height="70" rx="8" fill="#E1F5FE" stroke="#81D4FA" stroke-width="3"/>` : state === "liq" ? `<rect x="93" y="${95 - t / 10}" width="114" height="${62 + t / 10}" fill="#4FC3F7" opacity=".8"/>` : Array.from({ length: 9 }, (_, i) => `<circle cx="${110 + (i % 3) * 40}" cy="${60 + Math.floor(i / 3) * 32}" r="10" fill="#ECEFF1" stroke="#B0BEC5"/>`).join("")}
      <rect x="240" y="30" width="14" height="130" rx="7" fill="#eee" stroke="#999"/><rect x="242" y="${150 - Math.max(0, Math.min(120, (t + 20) * 0.9))}" width="10" height="${Math.max(4, Math.min(120, (t + 20) * 0.9))}" fill="#E53935" rx="5"/></svg>
      ${slider("water", "t", t, -20, 120, 1, "درجة الحرارة", "°م")}
      <div class="ix-res"><b>${state === "ice" ? "🧊 صلب (ثلج)" : state === "liq" ? "💧 سائل" : "♨️ غاز (بخار)"}</b><br>${state === "ice" ? "المية بتتجمد عند صفر درجة مئوية: الجزيئات قريبة من بعض وبتتحرك حركة اهتزازية بس." : state === "liq" ? "بين صفر و100 درجة المية سائلة: الجزيئات بتتحرك بحرية أكتر، وكل ما الحرارة تزيد حركتها تزيد." : "المية بتغلي عند 100 درجة مئوية وبتتحول لبخار: الجزيئات بعيدة عن بعض وبتتحرك بسرعة كبيرة."}</div>`;
  }
  function vLab(id) { const l = LABS.find((x) => x.id === id); if (!l) return vLabs(); return `<h2 class="page-title">${l.e} ${esc(l.t)}</h2><p class="lead">${esc(l.d)}</p><div class="card ix-lab" id="ixLab" data-id="${id}">${labBody(id)}</div>`; }

  function view(r, api) {
    A = api;
    if (r.v === "ixStory") return vStory(r.id);
    if (r.v === "ixLab") return vLab(r.id);
    if (r.v === "ixLabs") return vLabs();
    run = null; return vStories();
  }
  function click(el, api) {
    A = api;
    const a = el.dataset.a;
    if (a === "story") { run = null; api.push({ v: "ixStory", id: el.dataset.id }); }
    else if (a === "lab") api.push({ v: "ixLab", id: el.dataset.id });
    else if (a === "pick" && run && run.pick === null) { run.pick = +el.dataset.i; const s = STORIES.find((x) => x.id === run.id); if (s.steps[run.k].o[run.pick][2]) run.good++; api.refresh(false); }
    else if (a === "next" && run) { run.k++; run.pick = null; if (window.Pulse && run.k >= STORIES.find((x) => x.id === run.id).steps.length) Pulse.seen("story_" + run.id); api.refresh(false); }
    else if (a === "again") { run = null; api.refresh(false); }
    else if (a === "cs") { lab.circuit.s = el.dataset.v; api.refresh(false); }
    return true;
  }
  // المنزلقات بتحدّث النتيجة على طول من غير ما الصفحة كلها تترسم
  function mount(root) {
    const box = root && root.querySelector("#ixLab"); if (!box) return;
    box.addEventListener("input", (e) => {
      const i = e.target.closest("input[type=range]"); if (!i) return;
      lab[i.dataset.ixk][i.dataset.ixf] = +i.value;
      const keep = { k: i.dataset.ixk, f: i.dataset.ixf };
      box.innerHTML = labBody(box.dataset.id);
      const ni = box.querySelector(`input[data-ixk="${keep.k}"][data-ixf="${keep.f}"]`); if (ni) ni.focus();
    });
  }
  window.Interactive = { view, click, mount, stories: STORIES.length, labs: LABS.length };
})();
