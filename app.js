/* ==========================================================================
   #مَدار (MADAR) — Core Architecture, Bilingual Engine & Map Studio
   ========================================================================== */

let currentLang = localStorage.getItem("madar_lang") || "ar";
let currentUser = JSON.parse(localStorage.getItem("madar_current_user") || "null");
let projects = [];
let activeProject = null;
let autoSaveTimer = null;

// حالة التفاعل على الخريطة
let currentTool = "navigate";
let mapTransform = { x: 0, y: 0, scale: 1 };
let isPanning = false;
let startPan = { x: 0, y: 0 };
let initialPinchDist = 0;
let initialPinchScale = 1;

// الرسم والحدود والتثبيت
let isDrawing = false;
let brushColor = "#D4AF37";
let brushSize = 4;
let drawMode = "brush"; // brush | eraser | bucket
let activePolygonPoints = [];
let pendingPlacement = null; // { kind: 'event' | 'city' | 'character', data: {...} }
let undoStack = [];
let redoStack = [];

// فلترة الزمن والفصول
let filterMaxYear = 2000;
let filterMaxChapter = 50;

// قاموس اللغتين
const i18n = {
  ar: {
    brandName: "#مَدار",
    heroBadge: "منصة الكتّاب وبناة العوالم",
    heroHeadline: "قم ببناء تفاصيل عالمك واجعلها عامة للجميع! يفضل اختيار خريطة أفقية وأن تحتوي على تضاريس وتكون عالية الجودة.",
    signInBtn: "تسجيل الدخول",
    createAccountLink: "إنشاء حساب",
    howToStartBtn: "كيفية البدء؟",
    publicWorldsTitle: "عوالم منشورة للقراء",
    logoutBtn: "خروج",
    dashSubtitle: "أدر عوالمك، خرائطك، شخصياتك، وحروبك في مكان واحد",
    quotaLabel: "المشاريع المستخدمة:",
    backToDash: "المشاريع",
    saveBtn: "حفظ",
    exportImgBtn: "تصدير صورة",
    publishBtn: "نشر للقراء",
    toolNav: "تحريك",
    toolScale: "المقياس",
    toolDraw: "الرسم",
    toolBorders: "الحدود",
    toolChars: "الشخصيات",
    toolEvents: "الأحداث",
    toolCities: "المدن",
    toolSmart: "الزمن والطبقات",
    smartTitle: "أدوات العالم الذكية",
    timelineYear: "السنة الزمنية:",
    spoilerChapter: "وضع القارئ (الفصل):",
    layerBorders: "الحدود السياسية",
    layerCities: "المدن والثقافات",
    layerChars: "الشخصيات",
    layerEvents: "الأحداث والمعارك",
    relGraphBtn: "عرض شجرة العلاقات والتحالفات",
    faqModalTitle: "كيفية البدء؟ — الدليل الشامل لمنصة #مَدار (30 سؤالاً وجواباً)",
    newWorldTitle: "إنشاء عالم جديد",
    projectNameLabel: "اسم المشروع / العالم *",
    uploadMapLabel: "ارفع صورة الخريطة (يفضل أفقية عالية الجودة) *",
    startWorldBtn: "ابدأ عالمك"
  },
  en: {
    brandName: "#MADAR",
    heroBadge: "Worldbuilding Platform for Authors",
    heroHeadline: "Build your world's details and make them public for everyone! It is recommended to choose a horizontal, high-quality topographic map.",
    signInBtn: "Sign In",
    createAccountLink: "Create Account",
    howToStartBtn: "How to Start?",
    publicWorldsTitle: "Published Worlds for Readers",
    logoutBtn: "Logout",
    dashSubtitle: "Manage your worlds, maps, characters, and wars in one place",
    quotaLabel: "Projects Used:",
    backToDash: "Projects",
    saveBtn: "Save",
    exportImgBtn: "Export PNG",
    publishBtn: "Publish",
    toolNav: "Pan",
    toolScale: "Scale",
    toolDraw: "Draw",
    toolBorders: "Borders",
    toolChars: "Characters",
    toolEvents: "Events",
    toolCities: "Cities",
    toolSmart: "Timeline & Layers",
    smartTitle: "Smart World Tools",
    timelineYear: "Timeline Year:",
    spoilerChapter: "Spoiler-Free Chapter:",
    layerBorders: "Political Borders",
    layerCities: "Cities & Cultures",
    layerChars: "Characters",
    layerEvents: "Events & Battles",
    relGraphBtn: "View Relationship & Alliance Web",
    faqModalTitle: "How to Start? — Complete #MADAR Guide (30 Q&As)",
    newWorldTitle: "Create a New World",
    projectNameLabel: "Project / World Name *",
    uploadMapLabel: "Upload Map Image (Horizontal HD recommended) *",
    startWorldBtn: "Start Your World"
  }
};

// 30 سؤالاً وجواباً لقسم "كيفية البدء؟"
const faqData = [
  { q: "1. ما هي منصة #مَدار وكيف تخدم الكتّاب والروائيين؟", a: "منصة تفاعلية تتيح للكتّاب رفع خرائط عوالمهم الخيالية أو التاريخية وإضافة الحدود، الشخصيات، المعارك، والمدن لمشاركتها مع القراء بسهولة." },
  { q: "2. ما هي أفضل مواصفات لصورة الخريطة قبل رفعها؟", a: "يُفضل اختيار صورة أفقية (Landscape) عالية الدقة وتحتوي على تضاريس واضحة (جبال، أنهار، بحار) لتسهيل رسم الحدود وتوزيع المدن." },
  { q: "3. كيف أنشئ حساباً جديداً في المنصة؟", a: "اضغط على (إنشاء حساب) في الواجهة الرئيسية، أدخل بريدك الإلكتروني، كلمة مرور قوية، واسم مستخدم بالحروف العربية أو الإنجليزية والأرقام فقط، ثم وافق على الشروط." },
  { q: "4. لماذا يُرفض اسم المستخدم أحياناً عند التسجيل؟", a: "للحفاظ على أمن وهوية المنصة، يُسمح فقط بالحروف العربية أو الإنجليزية والأرقام، ويُمنع استخدام المسافات أو الرموز الخاصة." },
  { q: "5. كيف أعرف أن كلمة المرور التي اخترتها قوية؟", a: "تظهر أسفل خانة كلمة المرور ثلاث شرطات: حمراء (ضعيفة)، صفراء (متوسطة)، وخضراء (قوية جداً عند دمج الحروف والأرقام والرموز)." },
  { q: "6. كم عدد المشاريع أو العوالم التي يمكنني إنشاؤها؟", a: "يتيح لك الحساب إنشاء وإدارة ما يصل إلى 5 مشاريع (عوالم) مستقلة في نفس الوقت مع عداد يوضح حصتك (مثل 1/5)." },
  { q: "7. كيف أعدل اسم مشروعي أو أحذفه؟", a: "من لوحة المشاريع الرئيسية، ستجد بجانب كل مشروع أيقونة قلم لتعديل الاسم فوراً وأيقونة سلة مهملات لحذفه." },
  { q: "8. كيف أحرك الخريطة وأكبرها على الجوال دون وضع نقاط بالخطأ؟", a: "استخدم إصبعين معاً للتحريك والتكبير (Pinch & Pan)، بينما تُستخدم اللمسة الواحدة بإصبع واحد لتنفيذ الأداة المختارة." },
  { q: "9. كيف يعمل الحفظ التلقائي في الاستوديو؟", a: "يقوم النظام بحفظ جميع تعديلاتك تلقائياً كل 3 دقائق، بالإضافة إلى إمكانية الحفظ اليدوي في أي لحظة." },
  { q: "10. هل يمكنني التراجع عن خطوة رسم قمت بها بالخطأ؟", a: "نعم، يوفر الشريط العلوي في الاستوديو أزرار تراجع (Undo) وإعادة (Redo) فورية." },
  { q: "11. كيف أرسم حدود الممالك والعائلات الحاكمة؟", a: "اختر أداة (الحدود) من القائمة الجانبية، ثم اضغط نقاطاً متتالية حول حدود المملكة، وعند إغلاق المسار ستتمكن من تسمية المملكة واختيار لونها." },
  { q: "12. ما الفرق بين أداة الرسم العادية وأداة الحدود؟", a: "أداة الرسم تمنحك فرشاة ودلو تعبئة لرسم التضاريس والأنهار، أما أداة الحدود فتبني مناطق سياسية تفاعلية تحمل اسم المملكة وحاكمها." },
  { q: "13. كم شخصية يمكنني إضافتها في العالم الواحد؟", a: "يمكنك بناء سجل يضم حتى 30 شخصية في كل عالم، مع صورة وتفاصيل كاملة لكل شخصية." },
  { q: "14. ما هي البيانات التي يمكنني تسجيلها لكل شخصية؟", a: "الاسم، اللقب، العمر، المنصب، العائلة، المملكة، الثقافة، الحالة (حي/متوفى)، فصل الظهور، والسيرة الذاتية، مع إمكانية تثبيتها على الخريطة." },
  { q: "15. كيف أضيف معركة أو حرباً تاريخية على الخريطة؟", a: "اختر أداة (الأحداث) ذات أيقونة السيفين المتقاطعين، اختر (معركة / حرب)، املأ تفاصيل الجيوش والمنتصر والخسائر، ثم اضغط على موقعها في الخريطة لتثبيتها." },
  { q: "16. هل توجد أحداث أخرى غير المعارك؟", a: "نعم، تشمل معاهدات السلام، التحالفات السياسية، الزواج الملكي، والتتويج أو الانقلابات، ولكل حدث حقوله الخاصة." },
  { q: "17. كيف أضيف المدن والقرى والقلاع؟", a: "من أداة (المدن)، أدخل اسم المدينة ونوعها وثقافتها وعملتها، ثم اضغط على موقعها في الخريطة لتثبيتها." },
  { q: "18. ما فائدة مقياس الخريطة (Map Scale)؟", a: "يسمح لك بتحديد كم كيلومتراً يعادل كل 100 بكسل على خريطتك لضبط أبعاد عالمك بدقة." },
  { q: "19. كيف يعمل شريط الزمن التفاعلي (Timeline)؟", a: "من قائمة (الزمن والطبقات)، حرك شريط السنوات لتصفية الأحداث المعروضة على الخريطة حسب الحقبة الزمنية." },
  { q: "20. ما هو وضع القارئ الخالي من الحرق (Spoiler-Free)؟", a: "ميزة تتيح للقارئ تحديد الفصل الذي وصل إليه في الرواية فتختفي الأحداث والشخصيات التي تظهر في الفصول اللاحقة." },
  { q: "21. كيف أخفي بعض الطبقات إذا كثرت التفاصيل على الخريطة؟", a: "افتح (الزمن والطبقات) وأزل علامة الصح عن الطبقة التي تريد إخفاءها مؤقتاً مثل الحدود أو الشخصيات." },
  { q: "22. كيف أعرض شجرة العلاقات بين الشخصيات؟", a: "من قائمة (الزمن والطبقات)، اضغط على (عرض شجرة العلاقات والتحالفات) لرؤية ارتباطات الشخصيات وعائلاتهم." },
  { q: "23. كيف أصدّر خريطتي كصورة لحفظها أو طباعتها؟", a: "اضغط على زر (تصدير صورة) في الشريط العلوي للاستوديو لتحميل نسخة PNG عالية الجودة." },
  { q: "24. كيف أنشر عالمي ليراه القراء في الواجهة الرئيسية؟", a: "اضغط على زر (نشر للقراء) داخل الاستوديو ليظهر عالمك في معرض العوالم العامة." },
  { q: "25. هل يدعم الموقع اللغة الإنجليزية بالكامل؟", a: "نعم، زر تغيير اللغة في أعلى اليسار يحول الواجهة والاتجاه فوراً بين العربية والإنجليزية." },
  { q: "26. أين تُحفظ بياناتي وصوري؟", a: "تُحفظ محلياً في قاعدة بيانات متصفحك (IndexedDB) لضمان السرعة والخصوصية التامة دون الحاجة لرفع ملفاتك لخوادم خارجية." },
  { q: "27. هل تُرد الأموال في حال وجود خدمات مدفوعة مستقبلاً؟", a: "وفقاً لبنود السياسة، جميع المدفوعات والخدمات الرقمية نهائية والأموال لا تُرد ولا تُستبدل." },
  { q: "28. ماذا يحدث إذا مسحت بيانات المتصفح؟", a: "بما أن التخزين محلي لخصوصيتك، مسح بيانات الموقع يحذف المشاريع المحفوظة محلياً، لذا ننصح بتصدير صور خرائطك دورياً." },
  { q: "29. هل أستطيع استخدام #مَدار على الجوال والآيباد والكمبيوتر؟", a: "نعم، التصميم متجاوب بالكامل ويدعم اللمس المزدوج على الهواتف والأجهزة اللوحية." },
  { q: "30. كيف أبدأ الآن بأسرع خطوة؟", a: "أنشئ حسابك مجاناً، اضغط علامة (+) لرفع صورة خريطتك، وابدأ بوضع أول مدينة أو معركة في عالمك!" }
];

/* ==========================================================================
   1. الخلفية الكرتوغرافية المتحركة (Animated Topographic Canvas)
   ========================================================================== */
function initTopographicBackground() {
  const canvas = document.getElementById("topo-canvas");
  const ctx = canvas.getContext("2d");
  let time = 0;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener("resize", resize);

  function render() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    time += 0.004;

    // رسم خطوط تضاريس كرتوغرافية متموجة
    const lines = 14;
    for (let i = 0; i < lines; i++) {
      ctx.beginPath();
      ctx.strokeStyle = i % 3 === 0 ? "rgba(212, 175, 55, 0.35)" : "rgba(148, 163, 184, 0.16)";
      ctx.lineWidth = i % 3 === 0 ? 1.4 : 0.9;

      const baseY = (canvas.height / (lines + 1)) * (i + 1);
      for (let x = 0; x <= canvas.width; x += 24) {
        const wave1 = Math.sin(x * 0.003 + time + i * 0.6) * 32;
        const wave2 = Math.cos(x * 0.007 - time * 0.8 + i) * 16;
        const y = baseY + wave1 + wave2;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    // خطوط طول وعرض ملاحية خفيفة
    ctx.strokeStyle = "rgba(212, 175, 55, 0.07)";
    ctx.lineWidth = 1;
    const step = 140;
    for (let gx = (time * 15) % step; gx < canvas.width; gx += step) {
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, canvas.height);
      ctx.stroke();
    }

    requestAnimationFrame(render);
  }
  render();
}

/* ==========================================================================
   2. نظام اللغات والتنقل بين الواجهات
   ========================================================================== */
function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem("madar_lang", lang);
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  const langBtn = document.getElementById("lang-btn");
  if (langBtn) langBtn.textContent = lang === "ar" ? "English" : "العربية";

  const dict = i18n[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });
}

window.toggleLanguage = function () {
  applyLanguage(currentLang === "ar" ? "en" : "ar");
};

function switchView(viewId) {
  document.querySelectorAll(".view-section").forEach((sec) => sec.classList.remove("active"));
  document.getElementById(viewId).classList.add("active");

  const dashTop = document.getElementById("dashboard-top-actions");
  dashTop.style.display = currentUser && viewId === "view-dashboard" ? "flex" : "none";
}

window.goHome = function () {
  if (currentUser) switchView("view-dashboard");
  else switchView("view-landing");
};

/* ==========================================================================
   3. الأسئلة الشائعة (30 سؤالاً وجواباً)
   ========================================================================== */
function buildFaqAccordion() {
  const container = document.getElementById("faq-accordion-list");
  container.innerHTML = faqData
    .map(
      (item, idx) => `
      <div class="faq-item" id="faq-${idx}">
        <button type="button" class="faq-question" onclick="toggleFaqItem(${idx})">
          <span>${item.q}</span>
          <span class="faq-plus">+</span>
        </button>
        <div class="faq-answer">${item.a}</div>
      </div>
    `
    )
    .join("");
}

window.toggleFaqItem = function (idx) {
  document.getElementById(`faq-${idx}`).classList.toggle("open");
};

window.openFaqModal = function () {
  document.getElementById("modal-faq").classList.remove("hidden");
};

window.closeModal = function (id) {
  document.getElementById(id).classList.add("hidden");
};

/* ==========================================================================
   4. التسجيل، قوة كلمة المرور، والبنود القانونية
   ========================================================================== */
let authMode = "login";

window.openAuthModal = function (mode) {
  switchAuthMode(mode);
  document.getElementById("modal-auth").classList.remove("hidden");
};

window.switchAuthMode = function (mode) {
  authMode = mode;
  document.getElementById("tab-login").classList.toggle("active", mode === "login");
  document.getElementById("tab-register").classList.toggle("active", mode === "register");
  document.getElementById("auth-modal-title").textContent = mode === "login" ? "تسجيل الدخول" : "إنشاء حساب جديد";

  const regFields = document.getElementById("register-only-fields");
  const submitBtn = document.getElementById("auth-submit-btn");

  if (mode === "register") {
    regFields.classList.remove("hidden");
    submitBtn.textContent = "إنشاء حساب";
    validateRegisterChecks();
  } else {
    regFields.classList.add("hidden");
    submitBtn.textContent = "تسجيل الدخول";
    submitBtn.disabled = false;
  }
};

window.togglePasswordVisibility = function () {
  const pwd = document.getElementById("auth-password");
  pwd.type = pwd.type === "password" ? "text" : "password";
};

window.checkPasswordStrength = function (val) {
  const b1 = document.getElementById("bar-1");
  const b2 = document.getElementById("bar-2");
  const b3 = document.getElementById("bar-3");
  [b1, b2, b3].forEach((b) => (b.style.backgroundColor = "rgba(255,255,255,0.12)"));

  if (!val) return;
  let score = 0;
  if (val.length >= 6) score++;
  if (val.length >= 10 && /[0-9]/.test(val)) score++;
  if (/[^A-Za-z0-9]/.test(val) && /[A-Z]/.test(val)) score++;

  if (score <= 1) {
    b1.style.backgroundColor = "#EF4444"; // أحمر
  } else if (score === 2) {
    b1.style.backgroundColor = "#F59E0B"; // أصفر
    b2.style.backgroundColor = "#F59E0B";
  } else {
    b1.style.backgroundColor = "#10B981"; // أخضر
    b2.style.backgroundColor = "#10B981";
    b3.style.backgroundColor = "#10B981";
  }
};

window.sanitizeUsername = function (input) {
  // مسموح فقط بالحروف العربية والإنجليزية والأرقام
  const clean = input.value.replace(/[^a-zA-Z0-9\u0621-\u064A]/g, "");
  const hint = document.getElementById("username-hint");
  if (input.value !== clean) {
    hint.classList.remove("hidden");
    input.value = clean;
  } else {
    hint.classList.add("hidden");
  }
};

window.validateRegisterChecks = function () {
  if (authMode !== "register") return;
  const c1 = document.getElementById("check-terms").checked;
  const c2 = document.getElementById("check-refund").checked;
  document.getElementById("auth-submit-btn").disabled = !(c1 && c2);
};

window.handleAuthSubmit = function (e) {
  e.preventDefault();
  const email = document.getElementById("auth-email").value.trim().toLowerCase();
  const password = document.getElementById("auth-password").value;
  const errEl = document.getElementById("auth-error-msg");
  errEl.classList.add("hidden");

  const users = JSON.parse(localStorage.getItem("madar_users") || "{}");

  if (authMode === "register") {
    const username = document.getElementById("auth-username").value.trim();
    if (!username) {
      errEl.textContent = "يرجى إدخال اسم المستخدم.";
      errEl.classList.remove("hidden");
      return;
    }
    if (users[email]) {
      errEl.textContent = "هذا البريد الإلكتروني مسجل مسبقاً.";
      errEl.classList.remove("hidden");
      return;
    }
    users[email] = { email, password, username };
    localStorage.setItem("madar_users", JSON.stringify(users));
    currentUser = users[email];
  } else {
    const found = users[email];
    if (!found || found.password !== password) {
      errEl.textContent = "البريد الإلكتروني أو كلمة المرور غير صحيحة.";
      errEl.classList.remove("hidden");
      return;
    }
    currentUser = found;
  }

  localStorage.setItem("madar_current_user", JSON.stringify(currentUser));
  closeModal("modal-auth");
  loadUserDashboard();
};

window.logoutUser = function () {
  currentUser = null;
  localStorage.removeItem("madar_current_user");
  clearInterval(autoSaveTimer);
  switchView("view-landing");
};

/* ==========================================================================
   5. إدارة المشاريع (الحد الأقصى 5 مشاريع + تعديل + حذف)
   ========================================================================== */
function getUserProjectsKey() {
  return `madar_projects_${currentUser.email}`;
}

function loadUserDashboard() {
  document.getElementById("welcome-user-title").textContent = `مرحباً ${currentUser.username} في #مَدار`;
  projects = JSON.parse(localStorage.getItem(getUserProjectsKey()) || "[]");
  renderProjectsList();
  switchView("view-dashboard");
}

function renderProjectsList() {
  const list = document.getElementById("projects-list");
  document.getElementById("project-quota-counter").textContent = `${projects.length}/5`;

  if (projects.length === 0) {
    list.innerHTML = `<p class="muted-text" style="text-align:center;padding:30px;">لا توجد عوالم بعد. اضغط على علامة (+) في الأعلى لبدء أول عالم لك!</p>`;
    return;
  }

  list.innerHTML = projects
    .map(
      (proj) => `
      <div class="project-cylinder">
        <div class="project-info-click" onclick="openProjectStudio('${proj.id}')">
          <img src="${proj.mapImage}" class="project-thumb" alt="${proj.name}" />
          <div>
            <h4>${proj.name}</h4>
            <small class="muted-text">آخر حفظ: ${proj.updatedAt}</small>
          </div>
        </div>
        <div class="project-actions-icons">
          <button class="icon-circle-btn" onclick="renameProject('${proj.id}')" title="تعديل الاسم">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
            </svg>
          </button>
          <button class="icon-circle-btn" onclick="deleteProject('${proj.id}')" title="حذف المشروع">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#EF4444" stroke-width="2">
              <polyline points="3 6 5 6 21 6"/>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
            </svg>
          </button>
        </div>
      </div>
    `
    )
    .join("");
}

window.openNewProjectModal = function () {
  if (projects.length >= 5) {
    alert("لقد وصلت إلى الحد الأقصى وهو 5 مشاريع (5/5). يرجى حذف مشروع قديم لإنشاء عالم جديد.");
    return;
  }
  document.getElementById("new-project-name").value = "";
  document.getElementById("new-project-map").value = "";
  document.getElementById("new-map-preview").classList.add("hidden");
  document.getElementById("modal-new-project").classList.remove("hidden");
};

window.previewUploadedMap = function (e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    const prev = document.getElementById("new-map-preview");
    prev.src = ev.target.result;
    prev.classList.remove("hidden");
  };
  reader.readAsDataURL(file);
};

window.createNewProject = function (e) {
  e.preventDefault();
  const name = document.getElementById("new-project-name").value.trim();
  const previewSrc = document.getElementById("new-map-preview").src;
  if (!name || !previewSrc) return;

  const newProj = {
    id: "world_" + Date.now(),
    name,
    mapImage: previewSrc,
    updatedAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    scaleKm: 50,
    drawingDataUrl: null,
    borders: [],
    characters: [],
    events: [],
    cities: []
  };

  projects.push(newProj);
  persistProjects();
  closeModal("modal-new-project");
  openProjectStudio(newProj.id);
};

window.renameProject = function (id) {
  const proj = projects.find((p) => p.id === id);
  if (!proj) return;
  const nextName = prompt("أدخل الاسم الجديد للمشروع:", proj.name);
  if (nextName && nextName.trim()) {
    proj.name = nextName.trim();
    persistProjects();
    renderProjectsList();
  }
};

window.deleteProject = function (id) {
  if (!confirm("هل أنت متأكد من حذف هذا العالم نهائياً؟")) return;
  projects = projects.filter((p) => p.id !== id);
  persistProjects();
  renderProjectsList();
};

function persistProjects() {
  localStorage.setItem(getUserProjectsKey(), JSON.stringify(projects));
}

/* ==========================================================================
   6. استوديو الخريطة التفاعلي (اللمس المزدوج، الرسم، الحدود، الشخصيات، الأحداث)
   ========================================================================== */
window.openProjectStudio = function (id) {
  activeProject = projects.find((p) => p.id === id);
  if (!activeProject) return;

  document.getElementById("studio-project-name").textContent = activeProject.name;
  const baseImg = document.getElementById("base-map-img");
  baseImg.src = activeProject.mapImage;

  baseImg.onload = () => {
    const drawCanvas = document.getElementById("draw-layer");
    const bordersSvg = document.getElementById("borders-layer");
    drawCanvas.width = baseImg.naturalWidth;
    drawCanvas.height = baseImg.naturalHeight;
    bordersSvg.setAttribute("viewBox", `0 0 ${baseImg.naturalWidth} ${baseImg.naturalHeight}`);

    const ctx = drawCanvas.getContext("2d");
    ctx.clearRect(0, 0, drawCanvas.width, drawCanvas.height);
    if (activeProject.drawingDataUrl) {
      const savedImg = new Image();
      savedImg.onload = () => ctx.drawImage(savedImg, 0, 0);
      savedImg.src = activeProject.drawingDataUrl;
    }

    // توسيط الخريطة
    const vp = document.getElementById("map-viewport");
    const fitScale = Math.min(vp.clientWidth / baseImg.naturalWidth, vp.clientHeight / baseImg.naturalHeight, 1);
    mapTransform = { x: 20, y: 20, scale: fitScale || 0.6 };
    applyMapTransform();

    renderAllBorders();
    renderAllPins();
  };

  switchView("view-studio");

  // تفعيل الحفظ التلقائي كل 3 دقائق (180,000 مللي ثانية)
  clearInterval(autoSaveTimer);
  autoSaveTimer = setInterval(() => {
    manualSaveProject(true);
  }, 180000);
};

window.exitStudio = function () {
  manualSaveProject(true);
  clearInterval(autoSaveTimer);
  loadUserDashboard();
};

function applyMapTransform() {
  const layer = document.getElementById("map-transform-layer");
  layer.style.transform = `translate(${mapTransform.x}px, ${mapTransform.y}px) scale(${mapTransform.scale})`;
}

// تحويل إحداثيات الشاشة إلى إحداثيات الخريطة الحقيقية
function screenToMapCoords(clientX, clientY) {
  const vp = document.getElementById("map-viewport").getBoundingClientRect();
  return {
    x: (clientX - vp.left - mapTransform.x) / mapTransform.scale,
    y: (clientY - vp.top - mapTransform.y) / mapTransform.scale
  };
}

// تهيئة محرك اللمس المزدوج (إصبعين للتحريك والتكبير، إصبع واحد للتنفيذ)
function initMapGestures() {
  const vp = document.getElementById("map-viewport");
  const drawCanvas = document.getElementById("draw-layer");
  const ctx = drawCanvas.getContext("2d");

  vp.addEventListener("touchstart", (e) => {
    if (e.touches.length >= 2) {
      // إصبعان: تحريك وتكبير فقط بدون وضع أي نقطة
      isPanning = true;
      isDrawing = false;
      const t1 = e.touches[0];
      const t2 = e.touches[1];
      initialPinchDist = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
      initialPinchScale = mapTransform.scale;
      startPan = {
        x: (t1.clientX + t2.clientX) / 2 - mapTransform.x,
        y: (t1.clientY + t2.clientY) / 2 - mapTransform.y
      };
    } else if (e.touches.length === 1) {
      handleSingleTapOrStart(e.touches[0].clientX, e.touches[0].clientY, ctx);
    }
  }, { passive: false });

  vp.addEventListener("touchmove", (e) => {
    e.preventDefault();
    if (e.touches.length >= 2 && isPanning) {
      const t1 = e.touches[0];
      const t2 = e.touches[1];
      const dist = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
      const midX = (t1.clientX + t2.clientX) / 2;
      const midY = (t1.clientY + t2.clientY) / 2;

      mapTransform.scale = Math.min(3, Math.max(0.25, initialPinchScale * (dist / initialPinchDist)));
      mapTransform.x = midX - startPan.x;
      mapTransform.y = midY - startPan.y;
      applyMapTransform();
    } else if (e.touches.length === 1 && isDrawing && currentTool === "draw") {
      const pt = screenToMapCoords(e.touches[0].clientX, e.touches[0].clientY);
      ctx.lineTo(pt.x, pt.y);
      ctx.stroke();
    }
  }, { passive: false });

  vp.addEventListener("touchend", () => {
    if (isDrawing) {
      isDrawing = false;
      saveCanvasSnapshot();
    }
    isPanning = false;
  });

  // دعم الماوس للكمبيوتر
  vp.addEventListener("mousedown", (e) => {
    if (e.button === 1 || currentTool === "navigate") {
      isPanning = true;
      startPan = { x: e.clientX - mapTransform.x, y: e.clientY - mapTransform.y };
    } else {
      handleSingleTapOrStart(e.clientX, e.clientY, ctx);
    }
  });

  vp.addEventListener("mousemove", (e) => {
    if (isPanning) {
      mapTransform.x = e.clientX - startPan.x;
      mapTransform.y = e.clientY - startPan.y;
      applyMapTransform();
    } else if (isDrawing && currentTool === "draw") {
      const pt = screenToMapCoords(e.clientX, e.clientY);
      ctx.lineTo(pt.x, pt.y);
      ctx.stroke();
    }
  });

  window.addEventListener("mouseup", () => {
    if (isDrawing) {
      isDrawing = false;
      saveCanvasSnapshot();
    }
    isPanning = false;
  });

  vp.addEventListener("wheel", (e) => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 1.1 : 0.9;
    mapTransform.scale = Math.min(3, Math.max(0.25, mapTransform.scale * delta));
    applyMapTransform();
  }, { passive: false });
}

function handleSingleTapOrStart(clientX, clientY, ctx) {
  const pt = screenToMapCoords(clientX, clientY);

  // 1. إذا كان هناك حدث أو مدينة أو شخصية بانتظار التثبيت
  if (pendingPlacement) {
    const item = { ...pendingPlacement.data, x: pt.x, y: pt.y, id: "pin_" + Date.now() };
    if (pendingPlacement.kind === "event") activeProject.events.push(item);
    if (pendingPlacement.kind === "city") activeProject.cities.push(item);
    if (pendingPlacement.kind === "character") {
      const charObj = activeProject.characters.find((c) => c.id === pendingPlacement.data.id);
      if (charObj) { charObj.x = pt.x; charObj.y = pt.y; }
    }
    cancelPlacement();
    renderAllPins();
    manualSaveProject(true);
    return;
  }

  // 2. أداة رسم الحدود التفاعلية (تحديد من هنا إلى هنا)
  if (currentTool === "borders") {
    activePolygonPoints.push(pt);
    renderAllBorders();
    return;
  }

  // 3. أدوات الرسم (الفرشاة، الممحاة، الدلو)
  if (currentTool === "draw") {
    if (drawMode === "bucket") {
      ctx.fillStyle = brushColor;
      ctx.globalAlpha = 0.35;
      ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
      ctx.globalAlpha = 1;
      saveCanvasSnapshot();
      return;
    }
    isDrawing = true;
    ctx.beginPath();
    ctx.moveTo(pt.x, pt.y);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = brushSize;
    if (drawMode === "eraser") {
      ctx.globalCompositeOperation = "destination-out";
    } else {
      ctx.globalCompositeOperation = "source-over";
      ctx.strokeStyle = brushColor;
    }
  }
}

/* ==========================================================================
   7. إدارة الأدوات (الرسم، الحدود، الشخصيات، الأحداث، المدن)
   ========================================================================== */
window.selectTool = function (tool) {
  currentTool = tool;
  document.querySelectorAll(".tool-item").forEach((b) => b.classList.toggle("active", b.dataset.tool === tool));
  const sub = document.getElementById("sub-toolbar");

  if (tool === "draw") {
    sub.classList.remove("hidden");
    sub.innerHTML = `
      <button class="pill-btn gold-outline" onclick="drawMode='brush'">فرشاة</button>
      <button class="pill-btn gold-outline" onclick="drawMode='bucket'">دلو تعبئة</button>
      <button class="pill-btn gold-outline" onclick="drawMode='eraser'">ممحاة</button>
      <input type="color" value="${brushColor}" onchange="brushColor=this.value" />
      <input type="range" min="2" max="24" value="${brushSize}" oninput="brushSize=this.value" style="width:80px" />
    `;
  } else if (tool === "borders") {
    sub.classList.remove("hidden");
    sub.innerHTML = `
      <span style="font-size:0.8rem">اضغط نقاط الحدود على الخريطة ثم:</span>
      <button class="pill-btn gold-fill-sm" onclick="finishPolygonBorder()">إغلاق وتسمية الحدود</button>
      <button class="pill-btn ghost-btn" onclick="cancelCurrentPolygon()">إلغاء</button>
    `;
  } else {
    sub.classList.add("hidden");
  }
};

window.finishPolygonBorder = function () {
  if (activePolygonPoints.length < 3) {
    alert("يرجى تحديد 3 نقاط على الأقل لرسم حدود المملكة.");
    return;
  }
  document.getElementById("modal-border-info").classList.remove("hidden");
};

window.cancelCurrentPolygon = function () {
  activePolygonPoints = [];
  closeModal("modal-border-info");
  renderAllBorders();
};

window.saveCompletedBorder = function () {
  const name = document.getElementById("border-name").value.trim() || "مملكة جديدة";
  const ruler = document.getElementById("border-ruler").value.trim() || "غير محدد";
  const color = document.getElementById("border-color").value;

  activeProject.borders.push({
    id: "border_" + Date.now(),
    name,
    ruler,
    color,
    points: [...activePolygonPoints]
  });
  activePolygonPoints = [];
  closeModal("modal-border-info");
  renderAllBorders();
  manualSaveProject(true);
};

function renderAllBorders() {
  const svg = document.getElementById("borders-layer");
  let html = activeProject.borders
    .map((b) => {
      const pts = b.points.map((p) => `${p.x},${p.y}`).join(" ");
      const cx = b.points.reduce((s, p) => s + p.x, 0) / b.points.length;
      const cy = b.points.reduce((s, p) => s + p.y, 0) / b.points.length;
      return `
        <polygon points="${pts}" fill="${b.color}" fill-opacity="0.24" stroke="${b.color}" stroke-width="3" />
        <text x="${cx}" y="${cy}" fill="#F3E5AB" font-size="18" font-weight="bold" text-anchor="middle">${b.name}</text>
      `;
    })
    .join("");

  if (activePolygonPoints.length > 0) {
    const pts = activePolygonPoints.map((p) => `${p.x},${p.y}`).join(" ");
    html += `<polyline points="${pts}" fill="none" stroke="#D4AF37" stroke-width="3" stroke-dasharray="6 4" />`;
  }
  svg.innerHTML = html;
}

// الشخصيات (حتى 30 شخصية)
window.openCharactersModal = function () {
  renderCharactersList();
  document.getElementById("modal-characters").classList.remove("hidden");
};

window.showCharacterForm = function () {
  if (activeProject.characters.length >= 30) {
    alert("الحد الأقصى المسموح به هو 30 شخصية في العالم الواحد.");
    return;
  }
  document.getElementById("character-form").classList.remove("hidden");
};

window.hideCharacterForm = function () {
  document.getElementById("character-form").classList.add("hidden");
};

window.saveCharacter = function (e) {
  e.preventDefault();
  const charObj = {
    id: "char_" + Date.now(),
    name: document.getElementById("char-name").value.trim(),
    title: document.getElementById("char-title").value.trim(),
    age: document.getElementById("char-age").value.trim(),
    role: document.getElementById("char-role").value.trim(),
    house: document.getElementById("char-house").value.trim(),
    kingdom: document.getElementById("char-kingdom").value.trim(),
    culture: document.getElementById("char-culture").value.trim(),
    status: document.getElementById("char-status").value,
    chapter: Number(document.getElementById("char-chapter").value) || 1,
    bio: document.getElementById("char-bio").value.trim(),
    x: null,
    y: null
  };

  activeProject.characters.push(charObj);
  hideCharacterForm();
  renderCharactersList();
  manualSaveProject(true);
};

function renderCharactersList() {
  document.getElementById("char-count-badge").textContent = `${activeProject.characters.length}/30`;
  const grid = document.getElementById("characters-list-grid");
  if (activeProject.characters.length === 0) {
    grid.innerHTML = `<p class="muted-text">القائمة فارغة حالياً. اضغط (+) لإضافة أول شخصية.</p>`;
    return;
  }
  grid.innerHTML = activeProject.characters
    .map(
      (c) => `
      <div class="char-card">
        <strong>${c.name}</strong>
        <small class="muted-text">${c.role || ""} • ${c.house || ""}</small>
        <small>الحالة: ${c.status} | الفصل: ${c.chapter}</small>
        <button class="pill-btn gold-outline" onclick="pinCharacterOnMap('${c.id}')">تثبيت على الخريطة</button>
      </div>
    `
    )
    .join("");
}

window.pinCharacterOnMap = function (charId) {
  const c = activeProject.characters.find((x) => x.id === charId);
  if (!c) return;
  closeModal("modal-characters");
  startPlacement("character", c, `اضغط بإصبع واحد على الخريطة لتثبيت موقع الشخصية (${c.name})`);
};

// الأحداث التاريخية (معارك، سلام، تحالف، زواج، تتويج)
let selectedEventType = "battle";

window.openEventsModal = function () {
  renderDynamicEventFields("battle");
  document.getElementById("modal-events").classList.remove("hidden");
};

window.selectEventType = function (type, btn) {
  selectedEventType = type;
  document.querySelectorAll(".ev-type-pill").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  renderDynamicEventFields(type);
};

function renderDynamicEventFields(type) {
  const box = document.getElementById("dynamic-event-fields");
  const common = `
    <div class="field-group"><label>اسم الحدث *</label><input type="text" id="ev-name" required /></div>
    <div class="field-group"><label>السنة الزمنية</label><input type="number" id="ev-year" value="1000" /></div>
    <div class="field-group"><label>فصل الظهور (لمنع الحرق)</label><input type="number" id="ev-chapter" value="1" min="1" /></div>
  `;

  if (type === "battle") {
    box.innerHTML = common + `
      <div class="field-group"><label>الممالك المشاركة</label><input type="text" id="ev-kingdoms" placeholder="مملكة الشمال ضد الجنوب" /></div>
      <div class="field-group"><label>الجيوش والقادة</label><input type="text" id="ev-armies" /></div>
      <div class="field-group"><label>عدد القوات لكل طرف</label><input type="text" id="ev-forces" placeholder="25,000 ضد 18,000" /></div>
      <div class="field-group"><label>الطرف المنتصر</label><input type="text" id="ev-winner" /></div>
      <div class="field-group"><label>عدد القتلى والخسائر</label><input type="text" id="ev-casualties" /></div>
      <div class="field-group"><label>سبب الحرب ونتائجها</label><textarea id="ev-details" rows="2"></textarea></div>
    `;
  } else {
    box.innerHTML = common + `
      <div class="field-group"><label>الأطراف / العائلات المشاركة</label><input type="text" id="ev-kingdoms" /></div>
      <div class="field-group"><label>شروط وتفاصيل الحدث</label><textarea id="ev-details" rows="3"></textarea></div>
    `;
  }
}

window.prepareEventPlacement = function (e) {
  e.preventDefault();
  const data = {
    type: selectedEventType,
    name: document.getElementById("ev-name").value.trim(),
    year: Number(document.getElementById("ev-year").value) || 1000,
    chapter: Number(document.getElementById("ev-chapter").value) || 1,
    kingdoms: document.getElementById("ev-kingdoms")?.value || "",
    armies: document.getElementById("ev-armies")?.value || "",
    forces: document.getElementById("ev-forces")?.value || "",
    winner: document.getElementById("ev-winner")?.value || "",
    casualties: document.getElementById("ev-casualties")?.value || "",
    details: document.getElementById("ev-details")?.value || ""
  };
  closeModal("modal-events");
  startPlacement("event", data, "اضغط بإصبع واحد على موقع الحدث في الخريطة لتثبيته (استخدم إصبعين للتحريك والتكبير)");
};

// المدن والقرى
window.openCityModal = function () {
  document.getElementById("modal-city").classList.remove("hidden");
};

window.prepareCityPlacement = function (e) {
  e.preventDefault();
  const data = {
    name: document.getElementById("city-name").value.trim(),
    cityType: document.getElementById("city-type").value,
    culture: document.getElementById("city-culture").value.trim(),
    details: document.getElementById("city-desc").value.trim()
  };
  closeModal("modal-city");
  startPlacement("city", data, "اضغط بإصبع واحد على الخريطة لتثبيت موقع المدينة");
};

function startPlacement(kind, data, msg) {
  pendingPlacement = { kind, data };
  document.getElementById("placement-msg").textContent = msg;
  document.getElementById("placement-banner").classList.remove("hidden");
}

window.cancelPlacement = function () {
  pendingPlacement = null;
  document.getElementById("placement-banner").classList.add("hidden");
};

// رسم جميع الدبابيس على الخريطة
function renderAllPins() {
  const layer = document.getElementById("pins-layer");
  let html = "";

  // الأحداث (أيقونة السيفين المتقاطعين)
  activeProject.events.forEach((ev) => {
    if (ev.year > filterMaxYear || ev.chapter > filterMaxChapter) return;
    html += `
      <div class="map-pin layer-events" style="left:${ev.x}px; top:${ev.y}px" onclick='showPinDetails("حدث: ${ev.name}", ${JSON.stringify(ev).replace(/'/g, "&apos;")})'>
        <svg viewBox="0 0 24 24" width="28" height="28" fill="#E11D48" stroke="#F3E5AB" stroke-width="1.6">
          <circle cx="12" cy="12" r="11" fill="#090B10"/>
          <path d="M14.5 17.5L5 8V5h3l9.5 9.5M9.5 17.5L19 8V5h-3L6.5 14.5"/>
        </svg>
        <span class="pin-label">${ev.name}</span>
      </div>
    `;
  });

  // المدن
  activeProject.cities.forEach((c) => {
    html += `
      <div class="map-pin layer-cities" style="left:${c.x}px; top:${c.y}px" onclick='showPinDetails("مدينة: ${c.name}", ${JSON.stringify(c).replace(/'/g, "&apos;")})'>
        <svg viewBox="0 0 24 24" width="26" height="26" fill="#38BDF8" stroke="#090B10" stroke-width="1.5">
          <path d="M3 21h18M5 21V7l4-2v16M15 21V5l4 2v14M9 21v-8h6v8"/>
        </svg>
        <span class="pin-label">${c.name}</span>
      </div>
    `;
  });

  // الشخصيات المثبتة
  activeProject.characters.forEach((ch) => {
    if (ch.x === null || ch.chapter > filterMaxChapter) return;
    html += `
      <div class="map-pin layer-chars" style="left:${ch.x}px; top:${ch.y}px" onclick='showPinDetails("شخصية: ${ch.name}", ${JSON.stringify(ch).replace(/'/g, "&apos;")})'>
        <svg viewBox="0 0 24 24" width="26" height="26" fill="#D4AF37" stroke="#090B10" stroke-width="1.5">
          <circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 4-6 8-6s8 2 8 6"/>
        </svg>
        <span class="pin-label">${ch.name}</span>
      </div>
    `;
  });

  layer.innerHTML = html;
}

window.showPinDetails = function (title, obj) {
  document.getElementById("pin-detail-title").textContent = title;
  const entries = Object.entries(obj)
    .filter(([k, v]) => v && !["id", "x", "y"].includes(k))
    .map(([k, v]) => `<p style="margin-bottom:6px"><strong>${k}:</strong> ${v}</p>`)
    .join("");
  document.getElementById("pin-detail-body").innerHTML = entries;
  document.getElementById("modal-pin-details").classList.remove("hidden");
};

/* ==========================================================================
   8. المزايا الذكية (الزمن، منع الحرق، الطبقات، الحفظ والتصدير)
   ========================================================================== */
window.toggleSmartDrawer = function () {
  document.getElementById("smart-drawer").classList.toggle("hidden");
};

window.filterByTimeline = function (yr) {
  filterMaxYear = Number(yr);
  document.getElementById("timeline-year-val").textContent = yr;
  renderAllPins();
};

window.filterByChapter = function (ch) {
  filterMaxChapter = Number(ch);
  document.getElementById("spoiler-chap-val").textContent = ch == 50 ? "الكل" : `حتى الفصل ${ch}`;
  renderAllPins();
};

window.toggleLayer = function (layerName, visible) {
  if (layerName === "borders") {
    document.getElementById("borders-layer").style.display = visible ? "block" : "none";
  } else {
    document.querySelectorAll(`.layer-${layerName}`).forEach((el) => {
      el.style.display = visible ? "flex" : "none";
    });
  }
};

window.openRelationshipGraph = function () {
  const list = activeProject.characters
    .map((c) => `<li><strong>${c.name}</strong> — العائلة: ${c.house || "غير محدد"} | المملكة: ${c.kingdom || "غير محدد"}</li>`)
    .join("");
  document.getElementById("pin-detail-title").textContent = "شجرة العائلات والولاءات";
  document.getElementById("pin-detail-body").innerHTML = list ? `<ul style="padding-inline-start:18px">${list}</ul>` : "<p>أضف شخصيات أولاً لعرض روابطهم.</p>";
  document.getElementById("modal-pin-details").classList.remove("hidden");
};

window.openScaleModal = function () {
  document.getElementById("modal-scale").classList.remove("hidden");
};

window.setManualZoom = function (val) {
  mapTransform.scale = Number(val) / 100;
  applyMapTransform();
};

window.saveScaleSettings = function () {
  activeProject.scaleKm = Number(document.getElementById("scale-km-input").value) || 50;
  closeModal("modal-scale");
  manualSaveProject(true);
};

// التراجع والإعادة
function saveCanvasSnapshot() {
  const canvas = document.getElementById("draw-layer");
  undoStack.push(canvas.toDataURL());
  if (undoStack.length > 15) undoStack.shift();
}

window.undoAction = function () {
  if (undoStack.length === 0) return;
  const canvas = document.getElementById("draw-layer");
  redoStack.push(canvas.toDataURL());
  const prev = undoStack.pop();
  const img = new Image();
  img.onload = () => {
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0);
  };
  img.src = prev;
};

window.redoAction = function () {
  if (redoStack.length === 0) return;
  const canvas = document.getElementById("draw-layer");
  undoStack.push(canvas.toDataURL());
  const next = redoStack.pop();
  const img = new Image();
  img.onload = () => {
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0);
  };
  img.src = next;
};

// الحفظ اليدوي والتلقائي
window.manualSaveProject = function (silent = false) {
  if (!activeProject) return;
  const canvas = document.getElementById("draw-layer");
  activeProject.drawingDataUrl = canvas.toDataURL();
  activeProject.updatedAt = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  persistProjects();

  const ind = document.getElementById("autosave-text");
  if (ind) ind.textContent = `تم الحفظ • ${activeProject.updatedAt}`;
  if (!silent) alert("تم حفظ جميع تفاصيل العالم بنجاح!");
};

// تصدير الخريطة كصورة PNG
window.exportMapPNG = function () {
  const baseImg = document.getElementById("base-map-img");
  const drawCanvas = document.getElementById("draw-layer");
  const out = document.createElement("canvas");
  out.width = baseImg.naturalWidth;
  out.height = baseImg.naturalHeight;
  const ctx = out.getContext("2d");
  ctx.drawImage(baseImg, 0, 0);
  ctx.drawImage(drawCanvas, 0, 0);

  const link = document.createElement("a");
  link.download = `${activeProject.name}-madar.png`;
  link.href = out.toDataURL("image/png");
  link.click();
};

// النشر في معرض الأعمال داخل الموقع
window.publishToShowcase = function () {
  manualSaveProject(true);
  const showcase = JSON.parse(localStorage.getItem("madar_public_showcase") || "[]");
  const filtered = showcase.filter((item) => item.id !== activeProject.id);
  filtered.unshift({
    id: activeProject.id,
    name: activeProject.name,
    author: currentUser.username,
    mapImage: activeProject.mapImage
  });
  localStorage.setItem("madar_public_showcase", JSON.stringify(filtered.slice(0, 12)));
  renderPublicShowcase();
  alert("تم نشر عالمك بنجاح في معرض القراء بالصفحة الرئيسية!");
};

function renderPublicShowcase() {
  const box = document.getElementById("public-worlds-list");
  const showcase = JSON.parse(localStorage.getItem("madar_public_showcase") || "[]");
  if (showcase.length === 0) {
    box.innerHTML = `<p class="muted-text" style="font-size:0.85rem">كن أول كاتب ينشر عالمه التفاعلي هنا!</p>`;
    return;
  }
  box.innerHTML = showcase
    .map(
      (w) => `
      <div class="public-world-card">
        <img src="${w.mapImage}" style="width:100%;height:95px;object-fit:cover;border-radius:8px;margin-bottom:6px" />
        <strong style="display:block;font-size:0.9rem">${w.name}</strong>
        <small class="muted-text">بواسطة: ${w.author}</small>
      </div>
    `
    )
    .join("");
}

/* ==========================================================================
   التهيئة عند تحميل الصفحة
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  initTopographicBackground();
  buildFaqAccordion();
  initMapGestures();
  renderPublicShowcase();
  applyLanguage(currentLang);

  if (currentUser) {
    loadUserDashboard();
  } else {
    switchView("view-landing");
  }
});
