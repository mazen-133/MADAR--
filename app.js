/* ==========================================================================
   #مَدار (MADAR v3.0) — Fullscreen Reader, Compressed Maps, Clean Placeholders
   ========================================================================== */

const DB_KEYS = {
  LANG: "madar_v3_lang",
  SETTINGS: "madar_v3_settings",
  USERS: "madar_v3_users",
  SESSION: "madar_v3_session",
  WORKS: "madar_v3_works",
  TICKETS: "madar_v3_tickets",
  REPORTS: "madar_v3_reports",
  DEVICE_BAN: "madar_v3_device_ban"
};

let appLang = localStorage.getItem(DB_KEYS.LANG) || "ar";
let sysSettings = JSON.parse(localStorage.getItem(DB_KEYS.SETTINGS) || '{"animatedBg":true,"introAnim":true,"autoSaveMs":180000,"maxZoom":400}');
let sessionUser = JSON.parse(localStorage.getItem(DB_KEYS.SESSION) || "null");

let activeWorld = null;
let studioAutoSaveTimer = null;
let studioTool = "pan";
let cam = { x: 0, y: 0, scale: 1 };
let isDraggingCam = false;
let dragOrigin = { x: 0, y: 0 };
let pinchStartDist = 0;
let pinchStartScale = 1;

let isPainting = false;
let paintMode = "brush";
let paintColor = "#D4AF37";
let paintBrushSize = 5;
let polygonDraft = [];
let mapPinPlacement = null;
let studioUndoStack = [];
let studioRedoStack = [];
let studioYearFilter = 2000;

let draftBook = null;
let draftBookPageIdx = 0;
let pendingDiscardType = null;
let currentFeedTab = "books";
let activeReaderWork = null;
let activeReaderPage = 0;

/* ==========================================================================
   1. الترجمة الشاملة
   ========================================================================== */
const TRANSLATIONS = {
  ar: {
    brandName: "#مَدار",
    skipBtn: "تخطي",
    introTagline: "عالمك الخيالي.. ينبض بالحياة",
    comingSoon: "قريباً...",
    signInBtn: "تسجيل الدخول",
    heroBadge: "منصة بناء العوالم والروايات التفاعلية",
    heroHeadline: "قم ببناء تفاصيل عالمك واجعلها عامة للجميع! يفضل اختيار خريطة أفقية وأن تحتوي على تضاريس وتكون عالية الجودة.",
    createAccountLink: "إنشاء حساب جديد",
    myMapsBtn: "خرائطي وعوالمي",
    createBookBtn: "إنشاء كتاب",
    createArticleBtn: "أنشئ مقالاتك",
    topBooksTab: "أعلى الكتب تقييماً وإعجاباً",
    topArticlesTab: "المقالات السريعة",
    topAuthorsTab: "الحسابات الأكثر متابعين",
    exploreMapsTab: "استكشاف الخرائط",
    sortTop: "الأعلى تقييماً وإعجاباً",
    sortNewest: "الأحدث نشراً",
    easyStartHeading: "كيف تبدأ بأسهل طريقة؟",
    step1Title: "ارفع خريطة عالمك",
    step1Desc: "أنشئ مشروعاً جديداً وارفع صورة خريطتك الأفقية عالية الجودة لتبدأ التخصيص الفوري.",
    step2Title: "أضف الحدود والشخصيات",
    step2Desc: "حدد الممالك، ثبّت المواقع والمعارك، وأنشئ بطاقات شخصياتك بالخيارات التي تناسبك.",
    step3Title: "اكتب كتابك وانشره للقراء",
    step3Desc: "اربط روايتك بخريطتك التفاعلية، فعّل حماية الحرق، وشارك إبداعك لترتقي في رتب الكتّاب.",
    allFaqBtn: "الأسئلة الشائعة والدليل الكامل (30 سؤالاً)",
    supportBtn: "اتصل بالدعم",
    twitterAnnounce: "كل تحديث يعلن عنه هنا 👈"
  },
  en: {
    brandName: "#MADAR",
    skipBtn: "Skip",
    introTagline: "Your Fictional World.. Comes Alive",
    comingSoon: "Soon...",
    signInBtn: "Sign In",
    heroBadge: "Interactive Worldbuilding & Novel Platform",
    heroHeadline: "Build your world's details and make them public for everyone! Choose a horizontal, high-quality topographic map.",
    createAccountLink: "Create New Account",
    myMapsBtn: "My Maps & Worlds",
    createBookBtn: "Create Book",
    createArticleBtn: "Write Quick Article",
    topBooksTab: "Top Rated & Liked Books",
    topArticlesTab: "Quick Articles",
    topAuthorsTab: "Most Followed Authors",
    exploreMapsTab: "Explore Maps",
    sortTop: "Highest Rated & Liked",
    sortNewest: "Newest First",
    easyStartHeading: "How to Start in the Easiest Way?",
    step1Title: "Upload Your World Map",
    step1Desc: "Create a new world project and upload a high-resolution horizontal map to start customizing.",
    step2Title: "Add Borders & Characters",
    step2Desc: "Draw kingdoms, pin locations and battles, and customize character cards with flexible fields.",
    step3Title: "Write & Publish Your Book",
    step3Desc: "Link your novel to your interactive map, enable spoiler protection, and rank up as an author.",
    allFaqBtn: "Complete FAQ Guide (30 Questions)",
    supportBtn: "Contact Support",
    twitterAnnounce: "Every update is announced here 👈"
  }
};

window.toggleAppLanguage = function () {
  appLang = appLang === "ar" ? "en" : "ar";
  localStorage.setItem(DB_KEYS.LANG, appLang);
  applyTranslations();
  renderDiscoverFeed();
};

function applyTranslations() {
  document.documentElement.lang = appLang;
  document.documentElement.dir = appLang === "ar" ? "rtl" : "ltr";
  document.getElementById("lang-switch-btn").textContent = appLang === "ar" ? "English" : "العربية";

  const dict = TRANSLATIONS[appLang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const k = el.getAttribute("data-i18n");
    if (dict[k]) el.textContent = dict[k];
  });
}

/* ==========================================================================
   2. ضغط وفحص الصور التلقائي (يمنع امتلاء الذاكرة ويحمي من المحتوى المخل)
   ========================================================================== */
function getDeviceFingerprint() {
  const raw = [navigator.userAgent, screen.width + "x" + screen.height, navigator.language].join("|");
  let h = 0;
  for (let i = 0; i < raw.length; i++) {
    h = (h << 5) - h + raw.charCodeAt(i);
    h |= 0;
  }
  return "DEV_" + Math.abs(h);
}

function checkDeviceBanStatus() {
  const bans = JSON.parse(localStorage.getItem(DB_KEYS.DEVICE_BAN) || "{}");
  const rec = bans[getDeviceFingerprint()];
  if (!rec) return false;
  if (rec.permanent) {
    alert("هذا الجهاز محظور نهائياً بسبب تكرار المخالفات.");
    return true;
  }
  if (rec.until && Date.now() < rec.until) {
    const d = Math.ceil((rec.until - Date.now()) / (1000 * 60 * 60 * 24));
    alert(`هذا الجهاز محظور مؤقتاً لمدة ${d} يوم.`);
    return true;
  }
  return false;
}

function triggerViolationStrike(reason) {
  const devId = getDeviceFingerprint();
  const bans = JSON.parse(localStorage.getItem(DB_KEYS.DEVICE_BAN) || "{}");
  const rec = bans[devId] || { strikes: 0, until: 0, permanent: false };
  rec.strikes += 1;
  if (rec.strikes === 1) {
    rec.until = Date.now() + 3 * 24 * 60 * 60 * 1000;
    alert(`تم رصد محتوى مخالف (${reason}). تم حظر الجهاز لمدة 3 أيام.`);
  } else if (rec.strikes === 2) {
    rec.until = Date.now() + 7 * 24 * 60 * 60 * 1000;
    alert(`المخالفة الثانية: تم حظر الجهاز لمدة 7 أيام.`);
  } else {
    rec.permanent = true;
    alert(`المخالفة الثالثة: تم حظر الجهاز نهائياً.`);
  }
  bans[devId] = rec;
  localStorage.setItem(DB_KEYS.DEVICE_BAN, JSON.stringify(bans));
  logoutAccount();
}

async function processAndCompressImage(file, maxDimension = 1280, quality = 0.78) {
  const badWords = ["nsfw", "porn", "nude", "xxx", "sex", "اباحي", "عاري"];
  if (badWords.some((w) => file.name.toLowerCase().includes(w))) {
    triggerViolationStrike("اسم ملف مخل");
    return null;
  }

  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        // فحص سريع لنسبة البشرة
        const scanC = document.createElement("canvas");
        scanC.width = 48;
        scanC.height = 48;
        const sCtx = scanC.getContext("2d");
        sCtx.drawImage(img, 0, 0, 48, 48);
        const px = sCtx.getImageData(0, 0, 48, 48).data;
        let skin = 0;
        for (let i = 0; i < px.length; i += 4) {
          const r = px[i], g = px[i + 1], b = px[i + 2];
          if (r > 95 && g > 40 && b > 20 && r > g && r > b && Math.abs(r - g) > 15) skin++;
        }
        if (skin / (48 * 48) > 0.74) {
          triggerViolationStrike("محتوى بصري مخل");
          resolve(null);
          return;
        }

        // ضغط أبعاد الصورة للحفاظ على مساحة التخزين وسرعة الأداء
        let w = img.naturalWidth;
        let h = img.naturalHeight;
        if (w > maxDimension || h > maxDimension) {
          if (w > h) {
            h = Math.round((h * maxDimension) / w);
            w = maxDimension;
          } else {
            w = Math.round((w * maxDimension) / h);
            h = maxDimension;
          }
        }
        const c = document.createElement("canvas");
        c.width = w;
        c.height = h;
        c.getContext("2d").drawImage(img, 0, 0, w, h);
        resolve(c.toDataURL("image/jpeg", quality));
      };
      img.onerror = () => resolve(null);
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  });
}

/* ==========================================================================
   3. الخلفية المتحركة، الافتتاحية، والإعدادات
   ========================================================================== */
function initBackgroundCanvas() {
  const canvas = document.getElementById("madar-bg-canvas");
  const ctx = canvas.getContext("2d");
  let t = 0;
  function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
  resize();
  window.addEventListener("resize", resize);

  function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (sysSettings.animatedBg) {
      t += 0.005;
      for (let i = 0; i < 12; i++) {
        ctx.beginPath();
        ctx.strokeStyle = i % 3 === 0 ? "rgba(212, 175, 55, 0.32)" : "rgba(148, 163, 184, 0.14)";
        ctx.lineWidth = 1.2;
        const baseY = (canvas.height / 13) * (i + 1);
        for (let x = 0; x <= canvas.width; x += 26) {
          const y = baseY + Math.sin(x * 0.003 + t + i * 0.6) * 28;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    }
    requestAnimationFrame(loop);
  }
  loop();
}

function handleIntroSequence() {
  const ov = document.getElementById("madar-intro-overlay");
  if (!sysSettings.introAnim) { ov.classList.add("hidden"); return; }
  setTimeout(() => ov.classList.add("fade-out"), 3500);
}

window.skipIntroAnimation = function () {
  document.getElementById("madar-intro-overlay").classList.add("fade-out");
};

window.openSettingsModal = function () {
  document.getElementById("set-animated-bg").checked = sysSettings.animatedBg;
  document.getElementById("set-intro-anim").checked = sysSettings.introAnim;
  document.getElementById("set-autosave-interval").value = String(sysSettings.autoSaveMs);
  document.getElementById("set-max-zoom").value = sysSettings.maxZoom;
  document.getElementById("set-max-zoom-val").textContent = sysSettings.maxZoom + "%";
  document.getElementById("modal-settings").classList.remove("hidden");
};

window.saveSystemSettings = function () {
  sysSettings.animatedBg = document.getElementById("set-animated-bg").checked;
  sysSettings.introAnim = document.getElementById("set-intro-anim").checked;
  sysSettings.autoSaveMs = Number(document.getElementById("set-autosave-interval").value);
  sysSettings.maxZoom = Number(document.getElementById("set-max-zoom").value);
  localStorage.setItem(DB_KEYS.SETTINGS, JSON.stringify(sysSettings));
};

/* ==========================================================================
   4. نظام الخبرة والرتب (1 إلى 36)
   ========================================================================== */
function calculateLevelFromXP(xp) {
  let level = 1, required = 50, remaining = xp;
  while (remaining >= required && level < 36) {
    remaining -= required;
    level++;
    required = Math.round(50 * Math.pow(level, 1.45));
  }
  if (level >= 36) return { level: 36, current: 12500, nextReq: 12500 };
  return { level, current: Math.round(remaining), nextReq: required };
}

function getRankMetadata(level) {
  if (level >= 36) return { title: "كاتبٍ المفضل", color: "#F3E5AB", bg: "rgba(212,175,55,0.28)" };
  if (level >= 27) return { title: "الأقلام تكتب", color: "#FB7185", bg: "rgba(225,29,72,0.22)" };
  if (level >= 20) return { title: "رهيب بالكتابة", color: "#FB923C", bg: "rgba(249,115,22,0.22)" };
  if (level >= 14) return { title: "كاتب جيد", color: "#C084FC", bg: "rgba(168,85,247,0.22)" };
  if (level >= 9)  return { title: "كاتب متفاعل", color: "#38BDF8", bg: "rgba(56,189,248,0.22)" };
  if (level >= 4)  return { title: "كاتب صاعد", color: "#34D399", bg: "rgba(16,185,129,0.22)" };
  return { title: "كاتب مبتدئ", color: "#94A3B8", bg: "rgba(148,163,184,0.18)" };
}

function awardUserXP(amount) {
  if (!sessionUser) return;
  sessionUser.xp = (sessionUser.xp || 0) + amount;
  persistSessionUser();
}

function persistSessionUser() {
  const users = JSON.parse(localStorage.getItem(DB_KEYS.USERS) || "{}");
  users[sessionUser.email] = sessionUser;
  try {
    localStorage.setItem(DB_KEYS.USERS, JSON.stringify(users));
    localStorage.setItem(DB_KEYS.SESSION, JSON.stringify(sessionUser));
  } catch (err) {
    alert("مساحة تخزين المتصفح ممتلئة. يرجى حذف خريطة أو صورة قديمة لإتاحة مساحة.");
  }
}

/* ==========================================================================
   5. الحسابات، الملف الشخصي، وصندوق الرسائل (مع تصفير الإشعار عند الفتح)
   ========================================================================== */
let currentAuthMode = "login";

function switchPageView(id) {
  document.querySelectorAll(".page-view").forEach((v) => v.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

window.navigateHome = function () {
  clearInterval(studioAutoSaveTimer);
  switchPageView("view-home");
  renderDiscoverFeed();
};

window.openAuthScreen = function (mode) {
  if (checkDeviceBanStatus()) return;
  setAuthTab(mode);
  switchPageView("view-auth");
};

window.setAuthTab = function (mode) {
  currentAuthMode = mode;
  document.getElementById("auth-tab-login").classList.toggle("active", mode === "login");
  document.getElementById("auth-tab-register").classList.toggle("active", mode === "register");
  document.getElementById("auth-screen-title").textContent = mode === "login" ? "تسجيل الدخول" : "إنشاء حساب جديد";
  document.getElementById("reg-extra-fields").classList.toggle("hidden", mode === "login");
  document.getElementById("auth-btn-submit").disabled = mode === "register";
};

window.togglePwdView = function () {
  const inp = document.getElementById("input-password");
  inp.type = inp.type === "password" ? "text" : "password";
};

window.evaluatePasswordStrength = function (v) {
  const bars = [document.getElementById("pbar-1"), document.getElementById("pbar-2"), document.getElementById("pbar-3")];
  bars.forEach((b) => (b.style.background = "rgba(255,255,255,0.12)"));
  if (!v) return;
  let s = 0;
  if (v.length >= 6) s++;
  if (v.length >= 9 && /\d/.test(v)) s++;
  if (/[A-Z]/.test(v) && /[^a-zA-Z0-9]/.test(v)) s++;
  if (s <= 1) bars[0].style.background = "#EF4444";
  else if (s === 2) { bars[0].style.background = "#F59E0B"; bars[1].style.background = "#F59E0B"; }
  else bars.forEach((b) => (b.style.background = "#10B981"));
};

window.filterUsernameInput = function (el) {
  el.value = el.value.replace(/[^a-zA-Z0-9\u0621-\u064A]/g, "");
};

window.checkRegReady = function () {
  const ok = document.getElementById("chk-legal-1").checked && document.getElementById("chk-legal-2").checked;
  document.getElementById("auth-btn-submit").disabled = !ok;
};

window.submitAuthForm = function (e) {
  e.preventDefault();
  if (checkDeviceBanStatus()) return;

  const email = document.getElementById("input-email").value.trim().toLowerCase();
  const password = document.getElementById("input-password").value;
  const err = document.getElementById("auth-err");
  err.classList.add("hidden");

  const users = JSON.parse(localStorage.getItem(DB_KEYS.USERS) || "{}");

  if (currentAuthMode === "register") {
    const username = document.getElementById("input-username").value.trim();
    const nickname = document.getElementById("input-nickname").value.trim() || username;
    if (!username) { err.textContent = "يرجى كتابة اسم اليوزر."; err.classList.remove("hidden"); return; }
    if (users[email]) { err.textContent = "البريد الإلكتروني مستخدم بالفعل."; err.classList.remove("hidden"); return; }

    users[email] = {
      email, password, username, nickname,
      lastUsernameChange: 0, xp: 0, followers: [], avatar: "", banner: "",
      unreadCount: 1,
      messages: [{ from: "إدارة #مَدار", text: "أهلاً بك في منصة #مَدار! ابدأ برفع خريطتك وكتابة أولى رواياتك.", date: "اليوم" }],
      projects: [], dailyBookDate: "", dailyArticleDate: ""
    };
    localStorage.setItem(DB_KEYS.USERS, JSON.stringify(users));
    sessionUser = users[email];
  } else {
    if (!users[email] || users[email].password !== password) {
      err.textContent = "بيانات الدخول غير صحيحة."; err.classList.remove("hidden"); return;
    }
    sessionUser = users[email];
  }

  localStorage.setItem(DB_KEYS.SESSION, JSON.stringify(sessionUser));
  syncSessionUI();
  navigateHome();
};

function syncSessionUI() {
  const loggedIn = Boolean(sessionUser);
  document.getElementById("header-login-btn").classList.toggle("hidden", loggedIn);
  document.getElementById("guest-cta-stack").classList.toggle("hidden", loggedIn);
  document.getElementById("profile-top-btn").classList.toggle("hidden", !loggedIn);
  document.getElementById("inbox-btn").classList.toggle("hidden", !loggedIn);
  document.getElementById("creator-quick-bar").classList.toggle("hidden", !loggedIn);

  if (loggedIn) {
    document.getElementById("header-user-name").textContent = sessionUser.nickname;
    const unread = sessionUser.unreadCount || 0;
    const badge = document.getElementById("inbox-badge");
    badge.textContent = unread;
    badge.classList.toggle("hidden", unread === 0);
  }
}

window.openInboxScreen = function () {
  if (!sessionUser) return;
  // تصفير الإشعارات بمجرد فتح صندوق الرسائل
  sessionUser.unreadCount = 0;
  persistSessionUser();
  syncSessionUI();

  const list = document.getElementById("inbox-messages-list");
  const msgs = sessionUser.messages || [];
  list.innerHTML = msgs.length
    ? msgs.map((m) => `<div class="step-card" style="margin-bottom:10px;"><strong>${m.from}</strong> <small class="muted-text">(${m.date})</small><p style="margin-top:6px;">${m.text}</p></div>`).join("")
    : `<p class="muted-text">لا توجد رسائل حالياً.</p>`;
  switchPageView("view-inbox");
};

window.openProfileScreen = function () {
  if (!sessionUser) return;
  const info = calculateLevelFromXP(sessionUser.xp || 0);
  const rank = getRankMetadata(info.level);

  document.getElementById("prof-display-nickname").textContent = sessionUser.nickname;
  document.getElementById("prof-display-username").textContent = "@" + sessionUser.username;
  const badge = document.getElementById("prof-rank-badge");
  badge.textContent = `${rank.title} (المستوى ${info.level})`;
  badge.style.color = rank.color;
  badge.style.background = rank.bg;

  document.getElementById("prof-followers-count").textContent = (sessionUser.followers || []).length;
  document.getElementById("prof-xp-text").textContent = `${info.current} / ${info.nextReq} XP`;
  document.getElementById("prof-xp-fill").style.width = Math.min(100, (info.current / info.nextReq) * 100) + "%";

  document.getElementById("edit-nickname").value = sessionUser.nickname;
  document.getElementById("edit-username").value = sessionUser.username;
  document.getElementById("edit-email").value = sessionUser.email;
  if (sessionUser.banner) document.getElementById("profile-banner-preview").style.backgroundImage = `url(${sessionUser.banner})`;
  if (sessionUser.avatar) document.getElementById("profile-avatar-img").src = sessionUser.avatar;

  switchPageView("view-profile");
};

window.handleProfileImageUpload = async function (e, kind) {
  const file = e.target.files[0];
  if (!file) return;
  const safe = await processAndCompressImage(file, 900, 0.8);
  if (!safe) return;
  if (kind === "avatar") { sessionUser.avatar = safe; document.getElementById("profile-avatar-img").src = safe; }
  else { sessionUser.banner = safe; document.getElementById("profile-banner-preview").style.backgroundImage = `url(${safe})`; }
};

window.saveProfileChanges = function (e) {
  e.preventDefault();
  const newUsername = document.getElementById("edit-username").value.trim();
  if (newUsername && newUsername !== sessionUser.username) {
    if (Date.now() - (sessionUser.lastUsernameChange || 0) < 30 * 24 * 60 * 60 * 1000) {
      alert("يمكنك تغيير اسم اليوزر مرة واحدة فقط كل 30 يوماً.");
      return;
    }
    sessionUser.username = newUsername;
    sessionUser.lastUsernameChange = Date.now();
  }
  sessionUser.nickname = document.getElementById("edit-nickname").value.trim() || sessionUser.nickname;
  const newPwd = document.getElementById("edit-password").value;
  if (newPwd) sessionUser.password = newPwd;
  persistSessionUser();
  syncSessionUI();
  alert("تم حفظ تعديلات الملف الشخصي بنجاح!");
};

window.logoutAccount = function () {
  sessionUser = null;
  localStorage.removeItem(DB_KEYS.SESSION);
  syncSessionUI();
  navigateHome();
};

/* ==========================================================================
   6. إدارة الخرائط والمشاريع (مصلحة 100% مع ضغط الصور)
   ========================================================================== */
window.openDashboardView = function () {
  if (!sessionUser) return openAuthScreen("login");
  switchPageView("view-dashboard");
  renderUserProjects();
};

function renderUserProjects() {
  const list = document.getElementById("user-projects-list");
  const projs = sessionUser.projects || [];
  document.getElementById("projects-quota").textContent = `${projs.length}/5`;

  if (projs.length === 0) {
    list.innerHTML = `<p class="muted-text" style="text-align:center;padding:24px;">لا توجد خرائط بعد. اضغط (+ خريطة جديدة) للبدء.</p>`;
    return;
  }

  list.innerHTML = projs
    .map(
      (p) => `
      <div class="project-row-pill">
        <div style="display:flex;align-items:center;gap:12px;cursor:pointer;flex:1;" onclick="enterWorldStudio('${p.id}')">
          <img src="${p.mapImage}" style="width:46px;height:46px;border-radius:50%;object-fit:cover;border:2px solid #D4AF37;" />
          <div>
            <strong>${p.name}</strong>
            <small class="muted-text" style="display:block;">آخر حفظ: ${p.updatedAt}</small>
          </div>
        </div>
        <div style="display:flex;gap:8px;">
          <button type="button" class="pill-btn gold-outline" onclick="renameWorldProject('${p.id}')">تعديل الاسم</button>
          <button type="button" class="pill-btn ghost-btn" style="color:#EF4444;" onclick="deleteWorldProject('${p.id}')">حذف</button>
        </div>
      </div>
    `
    )
    .join("");
}

window.openNewMapScreen = function () {
  if ((sessionUser.projects || []).length >= 5) {
    alert("الحد الأقصى هو 5 مشاريع (5/5). احذف مشروعاً قديماً أولاً.");
    return;
  }
  document.getElementById("new-world-name").value = "";
  document.getElementById("new-world-file").value = "";
  document.getElementById("new-world-preview").classList.add("hidden");
  switchPageView("view-new-map");
};

window.previewNewWorldFile = async function (e) {
  const file = e.target.files[0];
  if (!file) return;
  const compressed = await processAndCompressImage(file, 1400, 0.8);
  if (!compressed) return;
  const prev = document.getElementById("new-world-preview");
  prev.src = compressed;
  prev.classList.remove("hidden");
};

window.createWorldProject = async function (e) {
  e.preventDefault();
  const name = document.getElementById("new-world-name").value.trim();
  const fileInput = document.getElementById("new-world-file");
  if (!name || !fileInput.files[0]) {
    alert("يرجى إدخال اسم العالم واختيار صورة الخريطة.");
    return;
  }

  const btn = document.getElementById("btn-submit-new-map");
  btn.disabled = true;
  btn.textContent = "جاري تجهيز الخريطة...";

  const mapDataUrl = await processAndCompressImage(fileInput.files[0], 1400, 0.8);
  btn.disabled = false;
  btn.textContent = "ابدأ عالمك";

  if (!mapDataUrl) return;

  const newWorld = {
    id: "w_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
    name,
    mapImage: mapDataUrl,
    updatedAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    drawingUrl: null,
    borders: [],
    characters: [],
    events: [],
    cities: []
  };

  sessionUser.projects = sessionUser.projects || [];
  sessionUser.projects.push(newWorld);
  persistSessionUser();
  enterWorldStudio(newWorld.id);
};

window.renameWorldProject = function (id) {
  const w = sessionUser.projects.find((x) => x.id === id);
  if (!w) return;
  const next = prompt("الاسم الجديد للعالم:", w.name);
  if (next && next.trim()) {
    w.name = next.trim();
    persistSessionUser();
    renderUserProjects();
  }
};

window.deleteWorldProject = function (id) {
  if (!confirm("هل تريد حذف هذه الخريطة؟")) return;
  sessionUser.projects = sessionUser.projects.filter((x) => x.id !== id);
  persistSessionUser();
  renderUserProjects();
};

/* ==========================================================================
   7. استوديو الخريطة التفاعلي
   ========================================================================== */
window.enterWorldStudio = function (id) {
  activeWorld = sessionUser.projects.find((x) => x.id === id);
  if (!activeWorld) return;

  document.getElementById("studio-world-title").textContent = activeWorld.name;
  const img = document.getElementById("studio-base-img");
  img.src = activeWorld.mapImage;

  img.onload = () => {
    const canvas = document.getElementById("studio-draw-canvas");
    const svg = document.getElementById("studio-borders-svg");
    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;
    svg.setAttribute("viewBox", `0 0 ${img.naturalWidth} ${img.naturalHeight}`);

    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (activeWorld.drawingUrl) {
      const saved = new Image();
      saved.onload = () => ctx.drawImage(saved, 0, 0);
      saved.src = activeWorld.drawingUrl;
    }

    const vp = document.getElementById("studio-viewport");
    const s = Math.min(vp.clientWidth / img.naturalWidth, vp.clientHeight / img.naturalHeight, 1) || 0.7;
    cam = { x: 16, y: 16, scale: s };
    updateCameraTransform();
    drawBordersLayer();
    drawPinsLayer();
  };

  switchPageView("view-studio");
  clearInterval(studioAutoSaveTimer);
  if (sysSettings.autoSaveMs > 0) {
    studioAutoSaveTimer = setInterval(() => saveActiveProject(true), sysSettings.autoSaveMs);
  }
};

window.exitStudio = function () {
  saveActiveProject(true);
  openDashboardView();
};

function updateCameraTransform() {
  document.getElementById("studio-canvas-stage").style.transform = `translate3d(${cam.x}px, ${cam.y}px, 0) scale(${cam.scale})`;
}

function toMapCoordinates(clientX, clientY) {
  const rect = document.getElementById("studio-viewport").getBoundingClientRect();
  return { x: (clientX - rect.left - cam.x) / cam.scale, y: (clientY - rect.top - cam.y) / cam.scale };
}

function setupSmoothStudioGestures() {
  const vp = document.getElementById("studio-viewport");
  const canvas = document.getElementById("studio-draw-canvas");
  const ctx = canvas.getContext("2d");
  const maxScale = () => (sysSettings.maxZoom || 400) / 100;

  vp.addEventListener("touchstart", (e) => {
    if (e.touches.length >= 2) {
      isDraggingCam = true;
      isPainting = false;
      const [a, b] = e.touches;
      pinchStartDist = Math.hypot(b.clientX - a.clientX, b.clientY - a.clientY);
      pinchStartScale = cam.scale;
      dragOrigin = { x: (a.clientX + b.clientX) / 2 - cam.x, y: (a.clientY + b.clientY) / 2 - cam.y };
    } else if (e.touches.length === 1) {
      if (studioTool === "pan" && !mapPinPlacement) {
        isDraggingCam = true;
        dragOrigin = { x: e.touches[0].clientX - cam.x, y: e.touches[0].clientY - cam.y };
      } else {
        onMapTapAction(e.touches[0].clientX, e.touches[0].clientY, ctx);
      }
    }
  }, { passive: false });

  vp.addEventListener("touchmove", (e) => {
    e.preventDefault();
    if (e.touches.length >= 2 && isDraggingCam) {
      const [a, b] = e.touches;
      const dist = Math.hypot(b.clientX - a.clientX, b.clientY - a.clientY);
      const midX = (a.clientX + b.clientX) / 2;
      const midY = (a.clientY + b.clientY) / 2;
      cam.scale = Math.min(maxScale(), Math.max(0.2, pinchStartScale * (dist / pinchStartDist)));
      cam.x = midX - dragOrigin.x;
      cam.y = midY - dragOrigin.y;
      requestAnimationFrame(updateCameraTransform);
    } else if (e.touches.length === 1) {
      if (isDraggingCam && studioTool === "pan") {
        cam.x = e.touches[0].clientX - dragOrigin.x;
        cam.y = e.touches[0].clientY - dragOrigin.y;
        requestAnimationFrame(updateCameraTransform);
      } else if (isPainting && studioTool === "draw") {
        const pt = toMapCoordinates(e.touches[0].clientX, e.touches[0].clientY);
        ctx.lineTo(pt.x, pt.y);
        ctx.stroke();
      }
    }
  }, { passive: false });

  vp.addEventListener("touchend", () => {
    if (isPainting) { isPainting = false; pushUndoState(); }
    isDraggingCam = false;
  });

  vp.addEventListener("mousedown", (e) => {
    if (studioTool === "pan" && !mapPinPlacement) {
      isDraggingCam = true;
      dragOrigin = { x: e.clientX - cam.x, y: e.clientY - cam.y };
    } else {
      onMapTapAction(e.clientX, e.clientY, ctx);
    }
  });

  vp.addEventListener("mousemove", (e) => {
    if (isDraggingCam) {
      cam.x = e.clientX - dragOrigin.x;
      cam.y = e.clientY - dragOrigin.y;
      requestAnimationFrame(updateCameraTransform);
    } else if (isPainting && studioTool === "draw") {
      const pt = toMapCoordinates(e.clientX, e.clientY);
      ctx.lineTo(pt.x, pt.y);
      ctx.stroke();
    }
  });

  window.addEventListener("mouseup", () => {
    if (isPainting) { isPainting = false; pushUndoState(); }
    isDraggingCam = false;
  });

  vp.addEventListener("wheel", (e) => {
    e.preventDefault();
    cam.scale = Math.min(maxScale(), Math.max(0.2, cam.scale * (e.deltaY < 0 ? 1.12 : 0.88)));
    requestAnimationFrame(updateCameraTransform);
  }, { passive: false });
}

function onMapTapAction(clientX, clientY, ctx) {
  const pt = toMapCoordinates(clientX, clientY);
  if (mapPinPlacement) {
    const item = { ...mapPinPlacement.data, x: pt.x, y: pt.y, id: "p_" + Date.now() };
    if (mapPinPlacement.kind === "event") activeWorld.events.push(item);
    if (mapPinPlacement.kind === "city") activeWorld.cities.push(item);
    if (mapPinPlacement.kind === "char") {
      const ch = activeWorld.characters.find((c) => c.id === mapPinPlacement.data.id);
      if (ch) { ch.x = pt.x; ch.y = pt.y; }
    }
    cancelMapPlacement();
    drawPinsLayer();
    saveActiveProject(true);
    return;
  }
  if (studioTool === "borders") {
    polygonDraft.push(pt);
    drawBordersLayer();
    return;
  }
  if (studioTool === "draw") {
    if (paintMode === "bucket") {
      ctx.fillStyle = paintColor;
      ctx.globalAlpha = 0.3;
      ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
      ctx.globalAlpha = 1;
      pushUndoState();
      return;
    }
    isPainting = true;
    ctx.beginPath();
    ctx.moveTo(pt.x, pt.y);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = paintBrushSize;
    ctx.globalCompositeOperation = paintMode === "eraser" ? "destination-out" : "source-over";
    ctx.strokeStyle = paintColor;
  }
}

window.activateStudioTool = function (tool) {
  studioTool = tool;
  document.querySelectorAll(".dock-btn").forEach((b) => b.classList.toggle("active", b.dataset.tool === tool));
  const sub = document.getElementById("floating-sub-panel");
  if (tool === "draw") {
    sub.classList.remove("hidden");
    sub.innerHTML = `
      <button type="button" class="draw-tool-pill ${paintMode === "brush" ? "active" : ""}" onclick="setPaintMode('brush', this)">فرشاة</button>
      <button type="button" class="draw-tool-pill ${paintMode === "bucket" ? "active" : ""}" onclick="setPaintMode('bucket', this)">دلو</button>
      <button type="button" class="draw-tool-pill ${paintMode === "eraser" ? "active" : ""}" onclick="setPaintMode('eraser', this)">ممحاة</button>
      <input type="color" value="${paintColor}" onchange="paintColor=this.value" style="width:28px;height:28px;border:none;background:none;" />
      <input type="range" min="2" max="28" value="${paintBrushSize}" oninput="paintBrushSize=this.value" style="width:75px;" />
    `;
  } else if (tool === "borders") {
    sub.classList.remove("hidden");
    sub.innerHTML = `
      <span style="font-size:0.75rem;color:#F3E5AB;">حدد نقاط الحدود ثم:</span>
      <button type="button" class="draw-tool-pill active" onclick="openSaveBorderModal()">إغلاق وتسمية</button>
      <button type="button" class="draw-tool-pill" onclick="cancelPolygonDraft()">إلغاء</button>
    `;
  } else {
    sub.classList.add("hidden");
  }
};

window.setPaintMode = function (mode, btn) {
  paintMode = mode;
  document.querySelectorAll(".draw-tool-pill").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
};

window.openSaveBorderModal = function () {
  if (polygonDraft.length < 3) return alert("حدد 3 نقاط على الأقل لرسم الحدود.");
  document.getElementById("modal-border-save").classList.remove("hidden");
};

window.cancelPolygonDraft = function () {
  polygonDraft = [];
  closeModal("modal-border-save");
  drawBordersLayer();
};

window.confirmSaveBorder = function () {
  const name = document.getElementById("bdr-name").value.trim() || "إقليم";
  const ruler = document.getElementById("bdr-ruler").value.trim();
  const color = document.getElementById("bdr-color").value;
  activeWorld.borders.push({ id: "b_" + Date.now(), name, ruler, color, points: [...polygonDraft] });
  polygonDraft = [];
  closeModal("modal-border-save");
  drawBordersLayer();
  saveActiveProject(true);
};

function drawBordersLayer() {
  const svg = document.getElementById("studio-borders-svg");
  let out = activeWorld.borders
    .map((b) => {
      const pts = b.points.map((p) => `${p.x},${p.y}`).join(" ");
      const cx = b.points.reduce((s, p) => s + p.x, 0) / b.points.length;
      const cy = b.points.reduce((s, p) => s + p.y, 0) / b.points.length;
      return `<polygon points="${pts}" fill="${b.color}" fill-opacity="0.24" stroke="${b.color}" stroke-width="3" />
              <text x="${cx}" y="${cy}" text-anchor="middle" class="border-label-svg">${b.name}</text>`;
    })
    .join("");
  if (polygonDraft.length) {
    const pts = polygonDraft.map((p) => `${p.x},${p.y}`).join(" ");
    out += `<polyline points="${pts}" fill="none" stroke="#F3E5AB" stroke-width="3" stroke-dasharray="6 4" />`;
  }
  svg.innerHTML = out;
}

window.toggleFieldInput = function (inputId, enabled) {
  const el = document.getElementById(inputId);
  el.disabled = !enabled;
  if (!enabled) el.value = "";
};

window.openCharactersStudioModal = function () {
  renderStudioCharacters();
  document.getElementById("modal-characters-studio").classList.remove("hidden");
};

window.addStudioCharacter = async function (e) {
  e.preventDefault();
  if (activeWorld.characters.length >= 30) return alert("الحد الأقصى 30 شخصية.");
  const file = document.getElementById("ch-img").files[0];
  let avatar = "";
  if (file) {
    const res = await processAndCompressImage(file, 400, 0.75);
    if (!res) return;
    avatar = res;
  }
  activeWorld.characters.push({
    id: "c_" + Date.now(),
    name: document.getElementById("ch-name").value.trim(),
    title: document.getElementById("ch-title").value.trim(),
    house: document.getElementById("ch-house").value.trim(),
    culture: document.getElementById("ch-culture").value.trim(),
    status: document.getElementById("ch-status").value,
    bio: document.getElementById("ch-bio").value.trim(),
    avatar, x: null, y: null
  });
  e.target.reset();
  renderStudioCharacters();
  saveActiveProject(true);
};

function renderStudioCharacters() {
  document.getElementById("studio-char-counter").textContent = `${activeWorld.characters.length}/30`;
  document.getElementById("studio-chars-grid").innerHTML = activeWorld.characters
    .map((c) => `<div class="step-card" style="margin-top:10px;"><strong>${c.name}</strong> <small class="muted-text">${c.title || ""}</small><button type="button" class="pill-btn gold-outline" style="margin-top:6px;" onclick="pinCharToMap('${c.id}')">تثبيت على الخريطة</button></div>`)
    .join("");
}

window.pinCharToMap = function (id) {
  const c = activeWorld.characters.find((x) => x.id === id);
  if (!c) return;
  closeModal("modal-characters-studio");
  beginMapPlacement("char", c, `اضغط على الخريطة لتثبيت (${c.name})`);
};

window.openEventsStudioModal = function () { document.getElementById("modal-events-studio").classList.remove("hidden"); };
window.prepareStudioEvent = function (e) {
  e.preventDefault();
  const data = { kind: document.getElementById("ev-kind").value, name: document.getElementById("ev-title").value.trim(), year: Number(document.getElementById("ev-yr").value) || 1000, details: document.getElementById("ev-parties").value.trim() };
  closeModal("modal-events-studio");
  beginMapPlacement("event", data, `اضغط على الخريطة لتثبيت الحدث (${data.name})`);
};

window.openCitiesStudioModal = function () { document.getElementById("modal-cities-studio").classList.remove("hidden"); };
window.prepareStudioCity = function (e) {
  e.preventDefault();
  const data = { name: document.getElementById("loc-name").value.trim(), category: document.getElementById("loc-category").value, desc: document.getElementById("loc-desc").value.trim() };
  closeModal("modal-cities-studio");
  beginMapPlacement("city", data, `اضغط على الخريطة لتثبيت الموقع (${data.name})`);
};

function beginMapPlacement(kind, data, text) {
  mapPinPlacement = { kind, data };
  document.getElementById("placement-toast-text").textContent = text;
  document.getElementById("studio-placement-bar").classList.remove("hidden");
}

window.cancelMapPlacement = function () {
  mapPinPlacement = null;
  document.getElementById("studio-placement-bar").classList.add("hidden");
};

function drawPinsLayer() {
  const box = document.getElementById("studio-pins-container");
  let html = "";
  activeWorld.events.forEach((ev) => {
    if (ev.year > studioYearFilter) return;
    html += `<div class="map-pin-node layer-events" style="left:${ev.x}px;top:${ev.y}px"><svg viewBox="0 0 24 24" width="24" height="24" fill="#E11D48" stroke="#F3E5AB" stroke-width="1.6"><circle cx="12" cy="12" r="10"/></svg><span class="pin-tag">${ev.name}</span></div>`;
  });
  activeWorld.cities.forEach((c) => {
    html += `<div class="map-pin-node layer-cities" style="left:${c.x}px;top:${c.y}px"><svg viewBox="0 0 24 24" width="24" height="24" fill="#38BDF8" stroke="#090B10" stroke-width="1.6"><path d="M3 21h18M5 21V7l7-4 7 4v14"/></svg><span class="pin-tag">${c.name} (${c.category})</span></div>`;
  });
  activeWorld.characters.forEach((ch) => {
    if (ch.x === null) return;
    html += `<div class="map-pin-node layer-chars" style="left:${ch.x}px;top:${ch.y}px"><svg viewBox="0 0 24 24" width="24" height="24" fill="#D4AF37" stroke="#090B10" stroke-width="1.6"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 4-6 8-6s8 2 8 6"/></svg><span class="pin-tag">${ch.name}</span></div>`;
  });
  box.innerHTML = html;
}

window.toggleSmartLayersPopover = function () { document.getElementById("smart-layers-popover").classList.toggle("hidden"); };
window.updateTimelineFilter = function (y) { studioYearFilter = Number(y); document.getElementById("lbl-year").textContent = y; drawPinsLayer(); };
window.updateLabelsScale = function (pct) { document.getElementById("lbl-font-scale").textContent = pct + "%"; document.documentElement.style.setProperty("--label-scale", Number(pct) / 100); };
window.toggleMapLayer = function (name, show) {
  if (name === "borders") document.getElementById("studio-borders-svg").style.display = show ? "block" : "none";
  else document.querySelectorAll(`.layer-${name}`).forEach((el) => (el.style.display = show ? "flex" : "none"));
};

function pushUndoState() {
  const c = document.getElementById("studio-draw-canvas");
  studioUndoStack.push(c.toDataURL());
  if (studioUndoStack.length > 12) studioUndoStack.shift();
}

window.studioUndo = function () {
  if (!studioUndoStack.length) return;
  const c = document.getElementById("studio-draw-canvas");
  studioRedoStack.push(c.toDataURL());
  const img = new Image();
  img.onload = () => { const ctx = c.getContext("2d"); ctx.clearRect(0, 0, c.width, c.height); ctx.drawImage(img, 0, 0); };
  img.src = studioUndoStack.pop();
};

window.studioRedo = function () {
  if (!studioRedoStack.length) return;
  const c = document.getElementById("studio-draw-canvas");
  studioUndoStack.push(c.toDataURL());
  const img = new Image();
  img.onload = () => { const ctx = c.getContext("2d"); ctx.clearRect(0, 0, c.width, c.height); ctx.drawImage(img, 0, 0); };
  img.src = studioRedoStack.pop();
};

window.saveActiveProject = function (silent = false) {
  if (!activeWorld) return;
  activeWorld.drawingUrl = document.getElementById("studio-draw-canvas").toDataURL("image/png");
  activeWorld.updatedAt = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  persistSessionUser();
  document.getElementById("autosave-status").textContent = `تم الحفظ • ${activeWorld.updatedAt}`;
  if (!silent) alert("تم حفظ الخريطة بنجاح!");
};

window.exportMapImage = function () {
  const base = document.getElementById("studio-base-img");
  const draw = document.getElementById("studio-draw-canvas");
  const out = document.createElement("canvas");
  out.width = base.naturalWidth;
  out.height = base.naturalHeight;
  const ctx = out.getContext("2d");
  ctx.drawImage(base, 0, 0);
  ctx.drawImage(draw, 0, 0);
  const a = document.createElement("a");
  a.download = `${activeWorld.name}.png`;
  a.href = out.toDataURL("image/png");
  a.click();
};

window.publishMapToCommunity = function () {
  saveActiveProject(true);
  const works = JSON.parse(localStorage.getItem(DB_KEYS.WORKS) || "[]");
  const idx = works.findIndex((w) => w.id === activeWorld.id);
  const entry = {
    id: activeWorld.id, type: "maps", title: activeWorld.name,
    authorEmail: sessionUser.email, authorName: sessionUser.nickname, authorUsername: sessionUser.username,
    cover: activeWorld.mapImage, likes: idx >= 0 ? works[idx].likes : [], comments: idx >= 0 ? works[idx].comments : [], createdAt: Date.now()
  };
  if (idx >= 0) works[idx] = entry;
  else works.unshift(entry);
  localStorage.setItem(DB_KEYS.WORKS, JSON.stringify(works));
  alert("تم نشر خريطتك بنجاح للقراء في الصفحة الرئيسية!");
};

/* ==========================================================================
   8. نظام إنشاء الكتب (مع حذف الصفحة، تأكيد الإلغاء، وإصلاح النشر)
   ========================================================================== */
window.startCreateBookFlow = function () {
  if (!sessionUser) return openAuthScreen("login");
  const works = JSON.parse(localStorage.getItem(DB_KEYS.WORKS) || "[]");
  const myBooks = works.filter((w) => w.type === "books" && w.authorEmail === sessionUser.email);

  if (myBooks.length >= 2) return alert("الحد الأقصى للحساب هو كتابان فقط (2/2).");
  if (sessionUser.dailyBookDate === new Date().toDateString()) return alert("يمكنك نشر كتاب واحد فقط في اليوم.");
  if (!sessionUser.projects || sessionUser.projects.length === 0) {
    alert("يجب إنشاء خريطة لعالمك أولاً قبل إنشاء كتاب!");
    return openDashboardView();
  }

  const sel = document.getElementById("select-map-for-book");
  sel.innerHTML = sessionUser.projects.map((p) => `<option value="${p.id}">${p.name}</option>`).join("");
  document.getElementById("modal-book-precheck").classList.remove("hidden");
};

window.confirmBookMapAndOpenEditor = function () {
  const mapId = document.getElementById("select-map-for-book").value;
  const world = sessionUser.projects.find((p) => p.id === mapId);
  closeModal("modal-book-precheck");

  draftBook = { mapId: world.id, mapName: world.name, mapCover: world.mapImage, title: "", pages: [{ text: "", image: "" }] };
  draftBookPageIdx = 0;
  document.getElementById("book-title-input").value = "";
  document.getElementById("book-linked-map-badge").textContent = `الخريطة: ${world.name}`;
  renderBookEditorPage();
  switchPageView("view-book-editor");
};

function renderBookEditorPage() {
  const pg = draftBook.pages[draftBookPageIdx];
  document.getElementById("book-page-indicator").textContent = `صفحة ${draftBookPageIdx + 1} من ${draftBook.pages.length} (الحد الأقصى 50)`;
  document.getElementById("book-page-textarea").value = pg.text;

  const imgEl = document.getElementById("book-page-image-preview");
  if (pg.image) { imgEl.src = pg.image; imgEl.classList.remove("hidden"); }
  else imgEl.classList.add("hidden");

  syncCurrentBookPage();
}

window.syncCurrentBookPage = function () {
  draftBook.pages[draftBookPageIdx].text = document.getElementById("book-page-textarea").value;
  const words = draftBook.pages.reduce((s, p) => s + p.text.trim().split(/\s+/).filter(Boolean).length, 0);
  document.getElementById("book-read-time").textContent = `مدة القراءة: ${Math.max(1, Math.ceil(words / 180))} دقيقة`;
};

window.attachImageToBookPage = async function (e) {
  const file = e.target.files[0];
  if (!file) return;
  const safe = await processAndCompressImage(file, 900, 0.75);
  if (!safe) return;
  draftBook.pages[draftBookPageIdx].image = safe;
  renderBookEditorPage();
};

window.addNewBookPage = function () {
  if (draftBook.pages.length >= 50) return alert("الحد الأقصى هو 50 صفحة.");
  draftBook.pages.push({ text: "", image: "" });
  draftBookPageIdx = draftBook.pages.length - 1;
  renderBookEditorPage();
};

window.deleteCurrentBookPage = function () {
  if (draftBook.pages.length <= 1) {
    alert("لا يمكن حذف الصفحة الوحيدة في الكتاب. يمكنك مسح نصها أو إلغاء الكتاب.");
    return;
  }
  draftBook.pages.splice(draftBookPageIdx, 1);
  if (draftBookPageIdx >= draftBook.pages.length) draftBookPageIdx = draftBook.pages.length - 1;
  renderBookEditorPage();
};

window.prevBookPage = function () {
  if (draftBookPageIdx > 0) { draftBookPageIdx--; renderBookEditorPage(); }
};

// تأكيد الإلغاء والخروج للكتب والمقالات
window.confirmCancelCreation = function (kind) {
  pendingDiscardType = kind;
  document.getElementById("modal-confirm-exit").classList.remove("hidden");
};

window.executeDiscardCreation = function () {
  closeModal("modal-confirm-exit");
  if (pendingDiscardType === "book") draftBook = null;
  navigateHome();
};

window.openFinishBookScreen = function () {
  const title = document.getElementById("book-title-input").value.trim();
  if (!title) return alert("يرجى كتابة عنوان الكتاب أولاً.");
  draftBook.title = title;
  switchPageView("view-finish-book");
};

window.toggleFinishCard = function (checkboxId, cardEl) {
  const cb = document.getElementById(checkboxId);
  cb.checked = !cb.checked;
  const badge = document.getElementById("badge-" + checkboxId);
  badge.textContent = cb.checked ? "مفعّل" : "معطّل";
  badge.classList.toggle("on", cb.checked);
  badge.classList.toggle("off", !cb.checked);

  if (checkboxId === "bk-opt-hide-map") {
    document.getElementById("bk-unlock-page-wrap").classList.toggle("hidden", !cb.checked);
  }
};

window.publishCompletedBook = function () {
  try {
    const works = JSON.parse(localStorage.getItem(DB_KEYS.WORKS) || "[]");
    const words = draftBook.pages.reduce((s, p) => s + p.text.trim().split(/\s+/).filter(Boolean).length, 0);
    const readMins = Math.max(1, Math.ceil(words / 180));

    works.unshift({
      id: "bk_" + Date.now(),
      type: "books",
      title: draftBook.title,
      authorEmail: sessionUser.email,
      authorName: sessionUser.nickname,
      authorUsername: sessionUser.username,
      cover: draftBook.mapCover,
      pages: draftBook.pages,
      readMins,
      spoilerShield: document.getElementById("bk-opt-spoiler").checked,
      hideMapUntilPage: document.getElementById("bk-opt-hide-map").checked ? Number(document.getElementById("bk-unlock-page").value) : 0,
      allowComments: document.getElementById("bk-opt-comments").checked,
      likes: [],
      comments: [],
      createdAt: Date.now()
    });

    localStorage.setItem(DB_KEYS.WORKS, JSON.stringify(works));
    sessionUser.dailyBookDate = new Date().toDateString();
    awardUserXP(25);
    draftBook = null;
    alert("تم نشر كتابك بنجاح وحصلت على +25 نقطة خبرة!");
    navigateHome();
  } catch (err) {
    alert("حدث خطأ أثناء الحفظ بسبب كبر حجم الصور المرفقة. جرب تقليل عدد الصور في الصفحات.");
  }
};

// المقالات السريعة
window.openQuickArticleScreen = function () {
  if (!sessionUser) return openAuthScreen("login");
  const works = JSON.parse(localStorage.getItem(DB_KEYS.WORKS) || "[]");
  const myArts = works.filter((w) => w.type === "articles" && w.authorEmail === sessionUser.email);
  if (myArts.length >= 6) return alert("وصلت إلى الحد الأقصى للحساب وهو 6 مقالات (6/6).");
  if (sessionUser.dailyArticleDate === new Date().toDateString()) return alert("يمكنك نشر مقال واحد فقط في اليوم.");

  document.getElementById("art-title").value = "";
  document.getElementById("art-body").value = "";
  document.getElementById("art-image").value = "";
  switchPageView("view-quick-article");
};

window.publishQuickArticle = async function (e) {
  e.preventDefault();
  const title = document.getElementById("art-title").value.trim();
  const body = document.getElementById("art-body").value.trim();
  const file = document.getElementById("art-image").files[0];
  let cover = "";
  if (file) {
    const safe = await processAndCompressImage(file, 900, 0.78);
    if (!safe) return;
    cover = safe;
  }

  const works = JSON.parse(localStorage.getItem(DB_KEYS.WORKS) || "[]");
  works.unshift({
    id: "art_" + Date.now(), type: "articles", title,
    authorEmail: sessionUser.email, authorName: sessionUser.nickname, authorUsername: sessionUser.username,
    cover, pages: [{ text: body, image: cover }], readMins: Math.max(1, Math.ceil(body.split(/\s+/).length / 180)),
    allowComments: true, likes: [], comments: [], createdAt: Date.now()
  });

  localStorage.setItem(DB_KEYS.WORKS, JSON.stringify(works));
  sessionUser.dailyArticleDate = new Date().toDateString();
  awardUserXP(1.5);
  alert("تم نشر مقالك السريع (+1.5 XP)!");
  navigateHome();
};

/* ==========================================================================
   9. التفاعل، القراءة بملء الشاشة، والتعليقات المستقلة
   ========================================================================== */
function requireLoggedInGuard() {
  if (!sessionUser) {
    alert("يجب أن تكون مسجل دخول للتفاعل مع المحتوى!");
    return false;
  }
  return true;
}

window.switchDiscoverFeed = function (feed, btn) {
  currentFeedTab = feed;
  document.querySelectorAll(".rank-tab").forEach((t) => t.classList.remove("active"));
  btn.classList.add("active");
  renderDiscoverFeed();
};

window.renderDiscoverFeed = function () {
  const grid = document.getElementById("discover-grid");
  const q = (document.getElementById("discover-search")?.value || "").trim().toLowerCase();
  const sort = document.getElementById("discover-sort")?.value || "top";

  if (currentFeedTab === "authors") {
    const users = Object.values(JSON.parse(localStorage.getItem(DB_KEYS.USERS) || "{}"));
    const filtered = users
      .filter((u) => u.nickname.toLowerCase().includes(q) || u.username.toLowerCase().includes(q))
      .sort((a, b) => (b.followers?.length || 0) - (a.followers?.length || 0));

    grid.innerHTML = filtered.length
      ? filtered
          .map((u) => {
            const lvl = calculateLevelFromXP(u.xp || 0).level;
            const rk = getRankMetadata(lvl);
            const isFollowing = sessionUser && (u.followers || []).includes(sessionUser.email);
            return `
              <div class="work-card">
                <div>
                  <strong>${u.nickname}</strong> <small class="muted-text">@${u.username}</small>
                  <div class="rank-badge" style="color:${rk.color};background:${rk.bg}">${rk.title} • Lv.${lvl}</div>
                </div>
                <div class="work-actions-row">
                  <span>المتابعون: <strong>${(u.followers || []).length}</strong></span>
                  <button type="button" class="pill-btn gold-outline" onclick="toggleFollowAuthor('${u.email}')">${isFollowing ? "متابَع ✓" : "+ متابعة"}</button>
                </div>
              </div>
            `;
          })
          .join("")
      : `<p class="muted-text">لا يوجد كتّاب مسجلون بعد.</p>`;
    return;
  }

  const works = JSON.parse(localStorage.getItem(DB_KEYS.WORKS) || "[]");
  let list = works.filter((w) => w.type === currentFeedTab && (w.title.toLowerCase().includes(q) || w.authorName.toLowerCase().includes(q)));

  if (sort === "top") list.sort((a, b) => (b.likes?.length || 0) - (a.likes?.length || 0));
  else list.sort((a, b) => b.createdAt - a.createdAt);

  grid.innerHTML = list.length
    ? list
        .map((w) => {
          const liked = sessionUser && (w.likes || []).includes(sessionUser.email);
          return `
            <div class="work-card">
              ${w.cover ? `<img src="${w.cover}" class="work-cover" alt="${w.title}" />` : ""}
              <div>
                <h4>${w.title}</h4>
                <small class="muted-text">بواسطة: ${w.authorName} ${w.readMins ? `• ${w.readMins} د قراءة` : ""}</small>
              </div>
              <div class="work-actions-row">
                <button type="button" class="pill-btn gold-fill-sm" onclick="openWorkFullScreen('${w.id}')">تصفح</button>
                <button type="button" class="pill-btn ghost-btn" onclick="toggleLikeWork('${w.id}')">♥ ${(w.likes || []).length} ${liked ? "✓" : ""}</button>
                <button type="button" class="pill-btn ghost-btn" onclick="openReportModal('${w.id}')">إبلاغ</button>
              </div>
            </div>
          `;
        })
        .join("")
    : `<p class="muted-text">لا توجد منشورات في هذا القسم حالياً.</p>`;
};

window.toggleLikeWork = function (id) {
  if (!requireLoggedInGuard()) return;
  const works = JSON.parse(localStorage.getItem(DB_KEYS.WORKS) || "[]");
  const w = works.find((x) => x.id === id);
  if (!w) return;
  w.likes = w.likes || [];
  const idx = w.likes.indexOf(sessionUser.email);
  if (idx >= 0) w.likes.splice(idx, 1);
  else w.likes.push(sessionUser.email);
  localStorage.setItem(DB_KEYS.WORKS, JSON.stringify(works));
  renderDiscoverFeed();
};

window.toggleFollowAuthor = function (authorEmail) {
  if (!requireLoggedInGuard()) return;
  if (authorEmail === sessionUser.email) return alert("لا يمكنك متابعة حسابك الشخصي.");
  const users = JSON.parse(localStorage.getItem(DB_KEYS.USERS) || "{}");
  const target = users[authorEmail];
  if (!target) return;
  target.followers = target.followers || [];
  const idx = target.followers.indexOf(sessionUser.email);
  if (idx >= 0) target.followers.splice(idx, 1);
  else target.followers.push(sessionUser.email);
  localStorage.setItem(DB_KEYS.USERS, JSON.stringify(users));
  renderDiscoverFeed();
};

window.openWorkFullScreen = function (id) {
  const works = JSON.parse(localStorage.getItem(DB_KEYS.WORKS) || "[]");
  activeReaderWork = works.find((x) => x.id === id);
  if (!activeReaderWork) return;
  activeReaderPage = 0;

  document.getElementById("reader-title").textContent = activeReaderWork.title;
  document.getElementById("reader-author-bar").innerHTML = `
    <div>
      <strong>${activeReaderWork.authorName}</strong> <small class="muted-text">(@${activeReaderWork.authorUsername})</small>
    </div>
    <button type="button" class="pill-btn gold-outline" onclick="toggleFollowAuthor('${activeReaderWork.authorEmail}')">+ متابعة الكاتب</button>
  `;

  document.getElementById("reader-comments-section").classList.toggle("hidden", activeReaderWork.allowComments === false);
  renderReaderPageBody();
  renderReaderComments();
  switchPageView("view-reader");
};

function renderReaderPageBody() {
  const area = document.getElementById("reader-content-area");
  const pag = document.getElementById("reader-pagination");

  if (activeReaderWork.type === "maps") {
    pag.classList.add("hidden");
    area.innerHTML = `<img src="${activeReaderWork.cover}" style="width:100%;border-radius:14px;" />`;
    return;
  }

  const pages = activeReaderWork.pages || [];
  const pg = pages[activeReaderPage] || { text: "" };
  pag.classList.toggle("hidden", pages.length <= 1);
  document.getElementById("reader-page-num").textContent = `صفحة ${activeReaderPage + 1} من ${pages.length}`;

  let mapNotice = "";
  if (activeReaderWork.hideMapUntilPage && activeReaderPage + 1 < activeReaderWork.hideMapUntilPage) {
    mapNotice = `<p class="pill-badge" style="margin-bottom:12px;">الخريطة التفاعلية مخفية لمنع الحرق حتى الصفحة ${activeReaderWork.hideMapUntilPage}</p>`;
  } else if (activeReaderWork.cover) {
    mapNotice = `<img src="${activeReaderWork.cover}" style="width:100%;max-height:220px;object-fit:cover;border-radius:14px;margin-bottom:14px;" />`;
  }

  area.innerHTML = `
    ${mapNotice}
    ${pg.image ? `<img src="${pg.image}" style="width:100%;max-height:260px;object-fit:contain;border-radius:14px;margin-bottom:14px;" />` : ""}
    <div style="white-space:pre-wrap;">${pg.text}</div>
  `;
}

window.readerNextPage = function () {
  if (activeReaderPage < (activeReaderWork.pages?.length || 1) - 1) { activeReaderPage++; renderReaderPageBody(); }
};

window.readerPrevPage = function () {
  if (activeReaderPage > 0) { activeReaderPage--; renderReaderPageBody(); }
};

function renderReaderComments() {
  const list = document.getElementById("reader-comments-list");
  const cmts = activeReaderWork.comments || [];
  document.getElementById("comments-count-pill").textContent = `${cmts.length} تعليق`;
  list.innerHTML = cmts.length
    ? cmts.map((c) => `<div class="comment-bubble-card"><strong style="color:#F3E5AB;">${c.user}</strong><p style="margin-top:4px;font-size:0.9rem;">${c.text}</p></div>`).join("")
    : `<p class="muted-text">لا توجد تعليقات بعد. كن أول من يشارك رأيه!</p>`;
}

window.submitWorkComment = function () {
  if (!requireLoggedInGuard()) return;
  const txt = document.getElementById("new-comment-input").value.trim();
  if (!txt) return;
  const works = JSON.parse(localStorage.getItem(DB_KEYS.WORKS) || "[]");
  const w = works.find((x) => x.id === activeReaderWork.id);
  w.comments = w.comments || [];
  w.comments.unshift({ user: sessionUser.nickname, text: txt });
  localStorage.setItem(DB_KEYS.WORKS, JSON.stringify(works));
  activeReaderWork = w;
  document.getElementById("new-comment-input").value = "";
  renderReaderComments();
};

/* ==========================================================================
   10. الدعم الفني، الإبلاغ، والـ 30 سؤالاً
   ========================================================================== */
window.openSupportModal = function () { document.getElementById("modal-support").classList.remove("hidden"); };

window.submitSupportTicket = function (e) {
  e.preventDefault();
  const tickets = JSON.parse(localStorage.getItem(DB_KEYS.TICKETS) || "[]");
  tickets.push({ alias: document.getElementById("sup-alias").value.trim(), msg: document.getElementById("sup-msg").value.trim(), date: new Date().toLocaleString() });
  localStorage.setItem(DB_KEYS.TICKETS, JSON.stringify(tickets));
  closeModal("modal-support");
  alert("تم إرسال تذكرتك إلى فريق الدعم بنجاح!");
};

window.openReportModal = function (targetId) {
  if (!requireLoggedInGuard()) return;
  document.getElementById("modal-report").dataset.target = targetId || "";
  document.getElementById("modal-report").classList.remove("hidden");
};

window.submitUserReport = function (e) {
  e.preventDefault();
  const reports = JSON.parse(localStorage.getItem(DB_KEYS.REPORTS) || "[]");
  reports.push({ targetId: document.getElementById("modal-report").dataset.target, reason: document.getElementById("rep-reason").value, notes: document.getElementById("rep-notes").value.trim(), date: new Date().toLocaleString() });
  localStorage.setItem(DB_KEYS.REPORTS, JSON.stringify(reports));
  closeModal("modal-report");
  alert("تم استلام بلاغك وسيتم مراجعته فوراً.");
};

window.openFaqModal = function () {
  const qs = Array.from({ length: 30 }, (_, i) => ({
    q: `${i + 1}. كيف أستخدم أدوات منصة #مَدار لبناء عالمي ونشر كتابي؟`,
    a: `أنشئ حساباً مجانياً، ارفع خريطتك الأفقية، أضف الحدود والشخصيات والمواقع بالخيارات المرنة، ثم اربط الخريطة بكتابك من زر (إنشاء كتاب) وانشره للقراء لترتقي في رتب الخبرة حتى المستوى 36.`
  }));
  document.getElementById("faq-list-box").innerHTML = qs
    .map((item, idx) => `<div class="faq-item-pill" id="faq-p-${idx}"><button type="button" class="faq-q-btn" onclick="document.getElementById('faq-p-${idx}').classList.toggle('open')"><span>${item.q}</span><span>+</span></button><div class="faq-a-box">${item.a}</div></div>`)
    .join("");
  document.getElementById("modal-faq").classList.remove("hidden");
};

window.closeModal = function (id) { document.getElementById(id).classList.add("hidden"); };

document.addEventListener("DOMContentLoaded", () => {
  checkDeviceBanStatus();
  initBackgroundCanvas();
  handleIntroSequence();
  setupSmoothStudioGestures();
  applyTranslations();
  syncSessionUI();
  renderDiscoverFeed();
});
