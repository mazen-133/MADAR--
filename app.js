// app.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  projectId: "madr-platform"
};

let db = null;
try {
  const fbApp = initializeApp(firebaseConfig);
  db = getFirestore(fbApp);
} catch (e) {
  console.warn("Firestore offline fallback active", e);
}

const ADMIN_EMAIL = "maznanzih529@gmail.com";

// أيقونات SVG مرسومة يدوياً (بدون أي رموز نظام أو إيموجي)
const UI_ICONS = {
  heart: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
  star: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  chevron: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="6 9 12 15 18 9"/></svg>`
};

// جدول مستويات الخبرة الـ 9 حتى 35,000 XP (الحد الأقصى 60)
const XP_TIERS = [
  { level: 1,  title: "كاتب مبتدئ",  xp: 0,     color: "#6b7c77" },
  { level: 4,  title: "كاتب مستمر",  xp: 600,   color: "#2e7d62" },
  { level: 9,  title: "كاتب صاعد",   xp: 1900,  color: "#168a72" },
  { level: 16, title: "كاتب جيد",    xp: 4200,  color: "#1d6fa5" },
  { level: 22, title: "كاتب ممتاز",  xp: 7600,  color: "#4353a3" },
  { level: 28, title: "كاتب مُتقن",  xp: 12200, color: "#723d99" },
  { level: 34, title: "مُقيم الكتب", xp: 18000, color: "#b36b27" },
  { level: 40, title: "منشئ الكتب",  xp: 25200, color: "#c8961e" },
  { level: 60, title: "أسطورة مَدار", xp: 35000, color: "#9e1c34" }
];

// زخارف عربية وهندسية خالصة من صُنع المنصة للنسخ (خالية تماماً من أي رمز ديني مخالف)
const MADAR_SYMBOLS = [
  { symbol: "۞", name: "نجمة الممالك" },
  { symbol: "❖", name: "ختم العرش" },
  { symbol: "◈", name: "جوهرة البوصلة" },
  { symbol: "❧", name: "فاصل الفصول" },
  { symbol: "✧", name: "نجم القدر" },
  { symbol: "✦", name: "شهاب الملحمة" },
  { symbol: "❈", name: "زهرة السلالة" },
  { symbol: "⸻", name: "خط الفصل الملكي" },
  { symbol: "༺༻", name: "قوس العنوان" },
  { symbol: "«»", name: "علامة الاقتباس" }
];

// قاموس الترجمة (عربي / English)
const I18N = {
  ar: {
    introSub: "اصنع عالمك واكتب ملحمتك",
    heroTitle: "اصنع عالمك واكتب ملحمتك",
    heroSubtitle: "منصة بناء العوالم والروايات التفاعلية والخرائط الملحمية",
    genreNotice: "تنبيه: صُممت منصة «مَدار» خصيصاً للروايات الخيالية وعوالم العصور الوسطى والقديمة؛ ولا يُفضّل استخدامها للروايات الرومانسية أو الجرائمية أو القصص المعاصرة.",
    navHome: "الرئيسية",
    navArticles: "المقالات",
    navEncyclopedia: "موسوعة العوالم",
    navLeaderboard: "لائحة المتصدرين",
    navFavorites: "المفضلة",
    navLibrary: "مكتبتي",
    adminPanel: "الإدارة",
    login: "دخول / حساب جديد",
    topBooks: "أعلى الكتب تقييماً",
    exploreMaps: "استكشف الخرائط",
    topCreators: "الحسابات الأكثر متابعين",
    sortBy: "ترتيب حسب:",
    articlesHeading: "المقالات الأدبية والتاريخية",
    encyclopediaHeading: "سجلات العوالم (الشخصيات والأحداث والمدن)"
  },
  en: {
    introSub: "Forge Your World & Write Your Epic",
    heroTitle: "Forge Your World & Write Your Epic",
    heroSubtitle: "Interactive Fantasy Worldbuilding, Epics & Cartography Platform",
    genreNotice: "Notice: Madar is crafted specifically for high fantasy, medieval, and ancient worlds; contemporary, crime, or romance stories are discouraged.",
    navHome: "Home",
    navArticles: "Articles",
    navEncyclopedia: "World Records",
    navLeaderboard: "Leaderboard",
    navFavorites: "Favorites",
    navLibrary: "My Library",
    adminPanel: "Admin",
    login: "Sign In / Sign Up",
    topBooks: "Top Rated Books",
    exploreMaps: "Explore Maps",
    topCreators: "Most Followed Creators",
    sortBy: "Sort by:",
    articlesHeading: "Literary & Historical Articles",
    encyclopediaHeading: "World Records (Characters, Events & Cities)"
  }
};

// 30 سؤالاً وجواباً
const FAQ_DATA = [
  ["ما هي منصة مَدار؟", "منصة عربية متخصصة في بناء العوالم الخيالية والتاريخية وربط الروايات بخرائط تفاعلية وسجلات للشخصيات والمدن والأحداث."],
  ["ما نوع الروايات المناسب للمنصة؟", "الروايات الخيالية (الفانتازيا) وعوالم العصور الوسطى والقديمة والملاحم التاريخية."],
  ["ما الحد الأقصى لإنشاء الأعمال لكل حساب؟", "يحق لكل حساب إنشاء 3 كتب كحد أقصى، و5 مقالات، و3 خرائط تفاعلية."],
  ["هل يمكنني التحايل على نظام الخبرة بحذف كتاب وإعادة إنشائه؟", "لا، النظام يسجل بصمة كل منحة خبرة فلا تتكرر أبداً عند الحذف وإعادة الإنشاء."],
  ["كم نقطة خبرة أحتاج للوصول إلى المستوى 60؟", "تحتاج إلى 35,000 نقطة خبرة للوصول إلى قمة المستوى 60 ولقب (أسطورة مَدار)."],
  ["كيف أكتسب نقاط الخبرة؟", "تحصل على +10 عند نشر كتاب، +5 عند نشر مقال، +15 عند إنشاء خريطة، و+3 كل 15 دقيقة من التواجد الفعلي النشط."],
  ["ماذا يحدث عند وصولي للمستوى 60؟", "يتوقف العداد عند 60، وتحصل على لقب (أسطورة مَدار) ويتغير اسمك المستعار إلى (مؤسس مَدار) مع رسالة تهنئة خاصة، وإذا كنت من أول 3 واصلين تُثبت صورتك في الدوائر الثلاث الدائمة."],
  ["كيف تعمل الدوائر الثلاث في لائحة المتصدرين؟", "تُخلّد أول 3 حسابات تصل للمستوى 60 في ثلاث دوائر ثابتة لا تتغير أبداً، بينما تتنافس بقية الحسابات من المركز 4 إلى 99."],
  ["لماذا لا يظهر اسمي في لائحة المتصدرين؟", "اللائحة تعرض المراكز من 1 إلى 99 فقط؛ ارفع مستواك لتتجاوز حاجز 99+ وتظهر في اللائحة."],
  ["ما هي ميزة الذاكرة الذكية (رجّعني)؟", "تتذكر آخر صفحة كنت تقرأها أو مسودة كنت تكتبها وتعرض لك شريطاً لمدة 30 ثانية يعيدك إليها بنقرة واحدة."],
  ["هل تُحفظ مسوداتي تلقائياً؟", "نعم، يتم حفظ المسودات كل 10 ثوانٍ لحمايتك من فقدان النص."],
  ["كم عدد الأحرف المسموح به في الصفحة الواحدة؟", "500 حرف كحد أقصى لصفحة الكتاب، و1000 حرف للمقال."],
  ["كيف أربط كتابي بخريطة؟", "لا يُنشر أي كتاب إلا بعد ربطه بإحدى خرائطك المكتملة من نافذة إنشاء الكتاب."],
  ["ما الحد الأقصى لعناصر كل خريطة؟", "كل خريطة تستوعب حتى 30 شخصية، و20 حدثاً، و15 مدينة ومعقلاً."],
  ["هل أستطيع استعراض خرائط الكُتّاب الآخرين؟", "نعم، يمكنك فتح أي خريطة منشورة واستكشاف مدنها وأحداثها وشخصياتها وفرزها دون القدرة على تعديلها."],
  ["كيف أمنع حرق أحداث روايتي على القرّاء؟", "من تبويب (التفاصيل) في الخريطة اختر: مفتوح للجميع، أو يفتح بعد إنهاء الكتاب، أو مقفل لمنع الحرق."],
  ["كيف أصدّر خريطتي كصورة؟", "من شريط استوديو الخريطة اضغط (تصدير صورة PNG) وستُحمّل فوراً مع ختم حقوق منصة مَدار بخط الرقعة."],
  ["كيف أقص صورتي الشخصية أو الغلاف أو الخريطة؟", "عند رفع أي صورة ستظهر لك نافذة قص وتحديد المنطقة بدقة قبل الاعتماد."],
  ["لماذا يُمنع استخدام الرموز الخاصة والإيموجيات في اسمي؟", "للحفاظ على فخامة الهوية الأدبية للمنصة؛ وتُسمح الرموز فقط داخل نصوص الكتب والمقالات وعناوين المشاريع."],
  ["من أين أحصل على زخارف مناسبة لكتابي؟", "من أيقونة النجمة في الشريط العلوي ستجد حقيبة زخارف مَدار الجاهزة للنسخ بنقرة واحدة."],
  ["كيف أغيّر التاريخ بين الهجري والميلادي؟", "من أيقونة الإعدادات (الترس) في الشريط العلوي اختر التقويم الهجري أو الميلادي."],
  ["كيف أبدّل ألوان الموقع؟", "زر الشمس في الأعلى يبدّل بين 3 أوضاع: النهاري (أبيض وأخضر)، المظلم (أسود وبيج)، وعالي التباين (أبيض وبيج فقط)."],
  ["كيف أرد على تعليقات القرّاء على كتابي؟", "اضغط زر (رد) أسفل أي تعليق، وسيظهر فوق اسمك وسام (منشئ الكتاب) أو (منشئ المقال)."],
  ["ما فائدة زر المفضلة؟", "يحفظ لك الكتب والمقالات والخرائط في قائمة خاصة بك مقسمة حسب النوع للرجوع السريع."],
  ["كيف أزور صفحة كاتب معين؟", "اضغط على اسم الكاتب في أي بطاقة وستنتقل لصفحته العامة التي تعرض كتبه ومقالاته وخرائطه."],
  ["ما هو وضع الورق في القارئ؟", "يغيّر خلفية القراءة إلى لون الورق الدافئ المريح للعين أثناء القراءة الطويلة."],
  ["كيف أضيف صفحات جديدة لكتابي المنشور؟", "افتح كتابك من القارئ أو من مكتبتي واضغط (+ إضافة صفحة)."],
  ["هل يمكن للزائر غير المسجل القراءة؟", "نعم، التصفح والقراءة متاحان للجميع، أما النشر والتقييم والتعليق والمتابعة فتتطلب تسجيل الدخول."],
  ["كيف أبلّغ عن محتوى مخالف؟", "استخدم زر (إبلاغ) الموجود في بطاقة العمل ليصل فوراً إلى لوحة تحكم الإدارة."],
  ["كيف أتواصل مع إدارة المنصة؟", "من رابط (اتصل بالدعم) في أسفل الصفحة بعد اجتياز التحقق الأمني."]
];

const ICONS_GUIDE = [
  { name: "فرشاة التضاريس", desc: "رسم اليابسة والجبال والأنهار بحرية على لوحة الخريطة." },
  { name: "دلو التعبئة", desc: "ملء المساحات المغلقة والمحيطات بلون موحد بضغطة واحدة." },
  { name: "الحدود السياسية", desc: "رسم خطوط متقطعة دقيقة للفصل بين الممالك والإمبراطوريات." },
  { name: "مدينة كبرى / عاصمة", desc: "تحديد مراكز الحكم والمدن الرئيسية على الخريطة." },
  { name: "قرية / ميناء / قلعة", desc: "تصنيف المستوطنات والموانئ البحرية والحصون الدفاعية." },
  { name: "القادة والجيوش", desc: "تثبيت مواقع المعسكرات وتحركات القادة العسكريين." },
  { name: "الْأَحْداث التاريخية", desc: "توثيق المعارك والتحالفات والتتويج والكوارث بدون إطارات زائدة." },
  { name: "مقياس حجم الأيقونة", desc: "تكبير أو تصغير أي معلم لإبراز أهميته التاريخية للقارئ." }
];

// تنظيف تلقائي لمرة واحدة لإزالة أي بيانات وهمية قديمة من ذاكرة المتصفح
function purgeOldSeedDataOnce() {
  if (!localStorage.getItem("madar_clean_v3")) {
    const keysToClear = [
      "madar_users", "madar_books", "madar_articles", "madar_maps",
      "madar_notifs", "madar_reports", "madar_support",
      "madar_podium_top3", "madar_favorites", "madar_user", "madar_resume_state"
    ];
    keysToClear.forEach(k => localStorage.removeItem(k));
    localStorage.setItem("madar_clean_v3", "1");
  }
}

purgeOldSeedDataOnce();

// الحالة العامة للتطبيق (تبدأ نظيفة 100% بدون أي حسابات أو أعمال وهمية)
const state = {
  lang: localStorage.getItem("madar_lang") || "ar",
  calendar: localStorage.getItem("madar_calendar") || "hijri",
  themeIndex: Number(localStorage.getItem("madar_theme_idx") || 0),
  themes: ["light", "dark-beige", "white-beige"],
  currentUser: JSON.parse(localStorage.getItem("madar_user") || "null"),
  users: JSON.parse(localStorage.getItem("madar_users") || "[]"),
  books: JSON.parse(localStorage.getItem("madar_books") || "[]"),
  articles: JSON.parse(localStorage.getItem("madar_articles") || "[]"),
  maps: JSON.parse(localStorage.getItem("madar_maps") || "[]"),
  notifications: JSON.parse(localStorage.getItem("madar_notifs") || "[]"),
  reports: JSON.parse(localStorage.getItem("madar_reports") || "[]"),
  supportMsgs: JSON.parse(localStorage.getItem("madar_support") || "[]"),
  podiumTop3: JSON.parse(localStorage.getItem("madar_podium_top3") || "[]"),
  favorites: JSON.parse(localStorage.getItem("madar_favorites") || '{"books":[],"articles":[],"maps":[]}'),
  pageHistory: ["home"],
  currentPage: "home",
  homeSubTab: "books",
  homeSortVal: "likes",
  articlesSortVal: "newest",
  encycSubTab: "characters",
  encycFilterVal: "all",
  encycSortVal: "likes",
  searchTypeVal: "all",
  searchSortVal: "newest",
  favSubTab: "books",
  libSubTab: "books",
  profileSubTab: "books",
  viewingUsername: null,
  activeBookId: null,
  activePageIndex: 0,
  readerFontSize: 20,
  activeMapId: null,
  mapReadOnly: false,
  mapTool: "brush",
  mapZoom: 1,
  mapDrawingSnapshot: "",
  mapPins: [],
  mapCharacters: [],
  mapEvents: [],
  mapCities: [],
  mapSpoilerVal: "open",
  adminTargetVal: "all",
  humanVerified: false,
  lastSupportTime: 0,
  animToggle: false
};

function saveAllState() {
  localStorage.setItem("madar_users", JSON.stringify(state.users));
  localStorage.setItem("madar_books", JSON.stringify(state.books));
  localStorage.setItem("madar_articles", JSON.stringify(state.articles));
  localStorage.setItem("madar_maps", JSON.stringify(state.maps));
  localStorage.setItem("madar_notifs", JSON.stringify(state.notifications));
  localStorage.setItem("madar_reports", JSON.stringify(state.reports));
  localStorage.setItem("madar_support", JSON.stringify(state.supportMsgs));
  localStorage.setItem("madar_podium_top3", JSON.stringify(state.podiumTop3));
  localStorage.setItem("madar_favorites", JSON.stringify(state.favorites));
  if (state.currentUser) {
    localStorage.setItem("madar_user", JSON.stringify(state.currentUser));
  }
}

function sanitizePlainText(str) {
  return String(str || "").replace(/[^\p{L}\p{N}\s_.-]/gu, "").trim();
}

function containsSpecialOrEmoji(str) {
  return /[^\p{L}\p{N}\s_.-]/u.test(String(str || ""));
}

function formatDate(ts) {
  const date = new Date(ts || Date.now());
  try {
    if (state.calendar === "hijri") {
      return new Intl.DateTimeFormat("ar-SA-u-ca-islamic", {
        year: "numeric",
        month: "short",
        day: "numeric"
      }).format(date);
    }
    return new Intl.DateTimeFormat(state.lang === "ar" ? "ar-SA" : "en-US", {
      year: "numeric",
      month: "short",
      day: "numeric"
    }).format(date);
  } catch {
    return date.toLocaleDateString();
  }
}

function getRankInfo(xp) {
  const safeXp = Math.min(35000, Math.max(0, Number(xp) || 0));
  let currentTier = XP_TIERS[0];
  let nextTier = XP_TIERS[1];

  for (let i = 0; i < XP_TIERS.length; i++) {
    if (safeXp >= XP_TIERS[i].xp) {
      currentTier = XP_TIERS[i];
      nextTier = XP_TIERS[i + 1] || XP_TIERS[i];
    }
  }

  let exactLevel = 60;
  if (safeXp < 35000) {
    const spanXp = Math.max(1, nextTier.xp - currentTier.xp);
    const spanLvl = Math.max(1, nextTier.level - currentTier.level);
    exactLevel = currentTier.level + Math.floor(((safeXp - currentTier.xp) / spanXp) * spanLvl);
  }

  return {
    level: Math.min(60, exactLevel),
    title: currentTier.title,
    color: currentTier.color,
    tierLevel: currentTier.level,
    xp: safeXp,
    nextXp: nextTier.xp
  };
}

function defaultAvatarSVG(letter = "م") {
  const safeChar = (letter || "م").charAt(0);
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120'><rect width='100%' height='100%' fill='#12453b'/><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' fill='#e6dcc8' font-size='48' font-family='Tajawal'>${safeChar}</text></svg>`;
  return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}

// نظام منح الخبرة الصارم ومنع التلاعب
function awardXP(username, amount, sourceKey = null) {
  const user = state.users.find(u => u.username === username);
  if (!user || user.xp >= 35000) return;

  if (sourceKey) {
    user.xpHistory = user.xpHistory || { books: 0, articles: 0, maps: 0 };
    const maxMap = { books: 3, articles: 5, maps: 3 };
    if (user.xpHistory[sourceKey] >= maxMap[sourceKey]) return;
    user.xpHistory[sourceKey] += 1;
  }

  user.xp = Math.min(35000, user.xp + amount);
  const newRank = getRankInfo(user.xp);
  user.grantedMilestones = user.grantedMilestones || [1];

  for (const tier of XP_TIERS) {
    if (newRank.level >= tier.level && !user.grantedMilestones.includes(tier.level)) {
      user.grantedMilestones.push(tier.level);

      if (tier.level === 60) {
        user.nickname = "مؤسس مَدار";
        if (state.podiumTop3.length < 3 && !state.podiumTop3.includes(user.username)) {
          state.podiumTop3.push(user.username);
        }
        state.notifications.unshift({
          id: "n-" + Date.now() + "-" + tier.level,
          to: user.username,
          from: "مؤسس الموقع",
          title: "تهانينا العظيمة! لقد بلغت المستوى 60 (أسطورة مَدار)",
          body: "شكراً لك من القلب على وقتك وإبداعك الاستثنائي في بناء العوالم. نبارك لك وصولك إلى قمة مَدار، لقد أصبحت الآن واحداً من الكبار في لائحة المتصدرين! اطلع على اسمك الآن في اللائحة.",
          actionPage: "leaderboard",
          readBy: [],
          createdAt: Date.now()
        });
      } else {
        state.notifications.unshift({
          id: "n-" + Date.now() + "-" + tier.level,
          to: user.username,
          from: "إدارة مَدار",
          title: `ترقية مستحقة إلى لقب: ${tier.title}`,
          body: `تهانينا! بفضل استمرارك وتفاعلك وصلت إلى المستوى ${tier.level} وحصلت على لقب (${tier.title}). واصل بناء عالمك!`,
          actionPage: "library",
          readBy: [],
          createdAt: Date.now()
        });
      }
    }
  }

  if (state.currentUser && state.currentUser.username === user.username) {
    state.currentUser = { ...user };
  }
  saveAllState();
  app.updateUserUI();
}

window.onTurnstileSuccess = function (token) {
  state.humanVerified = Boolean(token);
};

// التناوب كل 30 ثانية بين دلو الحبر والكتاب الطائر (24FPS)
function startLogoAnimations() {
  const logoEl = document.getElementById("brand-logo");
  const inkEl = document.getElementById("ink-spill-layer");
  const canvas = document.getElementById("flying-book-canvas");
  if (!logoEl || !inkEl || !canvas) return;
  const ctx = canvas.getContext("2d");

  function runInkSpillCycle() {
    logoEl.classList.remove("ink-emerge");
    logoEl.classList.add("ink-erased");
    inkEl.classList.remove("spilling");
    void inkEl.offsetWidth;
    inkEl.classList.add("spilling");

    setTimeout(() => {
      logoEl.classList.remove("ink-erased");
      logoEl.classList.add("ink-emerge");
    }, 1600);
  }

  function runFlyingBook24FPS() {
    const fps = 24;
    const interval = 1000 / fps;
    let frame = 0;
    const totalFrames = 144;
    const accentColor = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#12453b";

    const timer = setInterval(() => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      frame++;

      let x = 180;
      let y = 12;
      let wingAngle = 0;
      let alpha = 1;

      if (frame <= 36) {
        const t = frame / 36;
        x = 195 - t * 95;
        y = 8 + Math.sin(t * Math.PI * 3) * 6 + t * 14;
        wingAngle = Math.sin(frame * 0.7) * 0.45;
      } else if (frame <= 84) {
        x = 100;
        y = 22;
        wingAngle = 0.25;
      } else if (frame <= totalFrames) {
        const t = (frame - 84) / 60;
        x = 100 + Math.sin(t * Math.PI * 5) * 18;
        y = 22 + t * 55;
        wingAngle = 0.35 + Math.sin(t * Math.PI * 4) * 0.2;
        alpha = Math.max(0, 1 - t);
      } else {
        clearInterval(timer);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        return;
      }

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(x, y);
      ctx.strokeStyle = accentColor;
      ctx.fillStyle = accentColor;
      ctx.lineWidth = 2;

      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(-14, -8 - wingAngle * 14, -26, -2 - wingAngle * 10);
      ctx.lineTo(-24, 12);
      ctx.quadraticCurveTo(-12, 8, 0, 14);
      ctx.quadraticCurveTo(12, 8, 24, 12);
      ctx.lineTo(26, -2 - wingAngle * 10);
      ctx.quadraticCurveTo(14, -8 - wingAngle * 14, 0, 0);
      ctx.stroke();

      if (frame < 40 && frame % 4 === 0) {
        ctx.fillRect(12 + (frame % 15), -6 - (frame % 10), 4, 3);
      }
      ctx.restore();
    }, interval);
  }

  setInterval(() => {
    state.animToggle = !state.animToggle;
    if (state.animToggle) {
      runInkSpillCycle();
    } else {
      runFlyingBook24FPS();
    }
  }, 30000);
}

// كائن التطبيق الرئيسي
const app = {
  _draftTimer: null,
  _tempCroppedImage: "",
  _resumeData: null,

  init() {
    this.applyTheme();
    this.applyLanguage();
    this.updateUserUI();
    this.initAllCustomDropdowns();
    this.renderHomeContent();
    this.renderGuidesAndFAQ();
    this.checkSmartResume();
    startLogoAnimations();

    // إغلاق القوائم المنسدلة المخصصة عند الضغط خارجها
    document.addEventListener("click", e => {
      if (!e.target.closest(".custom-select-wrap")) {
        document.querySelectorAll(".custom-select-menu").forEach(m => m.classList.remove("open"));
      }
    });

    setTimeout(() => {
      const intro = document.getElementById("intro-overlay");
      if (intro) intro.classList.add("fade-out");
    }, 1500);

    // نظام كسب +3 نقاط خبرة كل 15 دقيقة من التواجد الفعلي النشط
    let activeSeconds = 0;
    let lastTick = Date.now();
    setInterval(() => {
      const now = Date.now();
      const delta = (now - lastTick) / 1000;
      lastTick = now;
      if (!document.hidden && delta >= 0.8 && delta <= 2.5 && state.currentUser) {
        activeSeconds += 1;
        if (activeSeconds >= 900) {
          activeSeconds = 0;
          awardXP(state.currentUser.username, 3);
        }
      }
    }, 1000);
  },

  // بناء القوائم المنسدلة المخصصة 100% (بديل قوائم آبل الافتراضية)
  renderCustomDropdown(containerId, options, currentVal, onSelect) {
    const container = document.getElementById(containerId);
    if (!container) return;
    const selectedObj = options.find(o => o.value === currentVal) || options[0];

    container.innerHTML = `
      <button type="button" class="custom-select-trigger">
        <span>${selectedObj.label}</span>
        ${UI_ICONS.chevron}
      </button>
      <div class="custom-select-menu">
        ${options.map(o => `
          <div class="custom-select-option ${o.value === selectedObj.value ? "selected" : ""}" data-val="${o.value}">
            ${o.label}
          </div>
        `).join("")}
      </div>
    `;

    const trigger = container.querySelector(".custom-select-trigger");
    const menu = container.querySelector(".custom-select-menu");
    trigger.onclick = e => {
      e.stopPropagation();
      const wasOpen = menu.classList.contains("open");
      document.querySelectorAll(".custom-select-menu").forEach(m => m.classList.remove("open"));
      if (!wasOpen) menu.classList.add("open");
    };

    container.querySelectorAll(".custom-select-option").forEach(opt => {
      opt.onclick = e => {
        e.stopPropagation();
        const val = opt.dataset.val;
        menu.classList.remove("open");
        onSelect(val);
        this.renderCustomDropdown(containerId, options, val, onSelect);
      };
    });
  },

  initAllCustomDropdowns() {
    this.renderHomeSortDropdown();

    this.renderCustomDropdown("articles-sort-dropdown", [
      { value: "newest", label: "الأحدث نشراً" },
      { value: "likes", label: "الأكثر إعجاباً" },
      { value: "comments", label: "الأكثر نقاشاً" },
      { value: "oldest", label: "الأقدم نشراً" }
    ], state.articlesSortVal, val => {
      state.articlesSortVal = val;
      this.renderArticles();
    });

    this.renderCustomDropdown("search-type-dropdown", [
      { value: "all", label: "جميع الأقسام" },
      { value: "books", label: "الكتب" },
      { value: "articles", label: "المقالات" },
      { value: "maps", label: "الخرائط" },
      { value: "characters", label: "الشخصيات" },
      { value: "events", label: "الْأَحْداث" },
      { value: "cities", label: "المدن" }
    ], state.searchTypeVal, val => {
      state.searchTypeVal = val;
      this.performGlobalSearch();
    });

    this.renderCustomDropdown("search-sort-dropdown", [
      { value: "newest", label: "الأحدث" },
      { value: "likes", label: "الأكثر تفاعلاً" },
      { value: "alpha", label: "أبجدياً" }
    ], state.searchSortVal, val => {
      state.searchSortVal = val;
      this.performGlobalSearch();
    });

    this.renderCustomDropdown("map-spoiler-dropdown", [
      { value: "open", label: "مفتوح لجميع القرّاء" },
      { value: "after_finish", label: "يفتح بعد إنهاء القارئ للكتاب" },
      { value: "locked", label: "مقفل لمنع الحرق" }
    ], state.mapSpoilerVal, val => {
      state.mapSpoilerVal = val;
    });

    this.renderCustomDropdown("admin-target-dropdown", [
      { value: "all", label: "إرسال للجميع" },
      { value: "1", label: "المستوى 1 (كاتب مبتدئ)" },
      { value: "4", label: "المستوى 4 (كاتب مستمر)" },
      { value: "9", label: "المستوى 9 (كاتب صاعد)" },
      { value: "16", label: "المستوى 16 (كاتب جيد)" },
      { value: "22", label: "المستوى 22 (كاتب ممتاز)" },
      { value: "28", label: "المستوى 28 (كاتب مُتقن)" },
      { value: "34", label: "المستوى 34 (مُقيم الكتب)" },
      { value: "40", label: "المستوى 40 (منشئ الكتب)" },
      { value: "60", label: "المستوى 60 (أسطورة مَدار)" }
    ], state.adminTargetVal, val => {
      state.adminTargetVal = val;
    });
  },

  renderHomeSortDropdown() {
    let opts = [];
    if (state.homeSubTab === "books") {
      opts = [
        { value: "likes", label: "الأعلى تقييماً وإعجاباً" },
        { value: "pages", label: "الأكثر صفحات وفصولاً" },
        { value: "comments", label: "الأكثر نقاشاً" },
        { value: "newest", label: "الأحدث نشراً" }
      ];
    } else if (state.homeSubTab === "maps") {
      opts = [
        { value: "elements", label: "الأغنى بالمدن والأحداث" },
        { value: "likes", label: "الأكثر إعجاباً" },
        { value: "newest", label: "الأحدث رسماً" }
      ];
    } else {
      opts = [
        { value: "followers", label: "الأكثر متابعين" },
        { value: "xp", label: "الأعلى مستوى وخبرة" },
        { value: "works", label: "الأغزر إنتاجاً" }
      ];
    }
    state.homeSortVal = opts[0].value;
    this.renderCustomDropdown("home-sort-dropdown", opts, state.homeSortVal, val => {
      state.homeSortVal = val;
      this.renderHomeContent();
    });
  },

  navigate(pageId, pushHistory = true) {
    document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
    const target = document.getElementById("page-" + pageId);
    if (target) target.classList.add("active");

    document.querySelectorAll(".nav-tab").forEach(t => {
      t.classList.toggle("active", t.dataset.page === pageId);
    });

    if (pushHistory && state.currentPage !== pageId) {
      state.pageHistory.push(pageId);
    }
    state.currentPage = pageId;

    if (pageId === "home") this.renderHomeContent();
    if (pageId === "articles") this.renderArticles();
    if (pageId === "encyclopedia") this.renderEncyclopedia();
    if (pageId === "leaderboard") this.renderLeaderboard();
    if (pageId === "favorites") this.renderFavorites();
    if (pageId === "library") this.renderLibrary();
    if (pageId === "admin") this.renderAdminPanel();
  },

  goBack() {
    if (state.pageHistory.length > 1) {
      state.pageHistory.pop();
      const prev = state.pageHistory[state.pageHistory.length - 1];
      this.navigate(prev, false);
    } else {
      this.navigate("home", false);
    }
  },

  cycleTheme() {
    state.themeIndex = (state.themeIndex + 1) % state.themes.length;
    localStorage.setItem("madar_theme_idx", state.themeIndex);
    this.applyTheme();
  },

  applyTheme() {
    document.documentElement.setAttribute("data-theme", state.themes[state.themeIndex]);
  },

  applyLanguage() {
    const dict = I18N[state.lang] || I18N.ar;
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.dataset.i18n;
      if (dict[key]) el.textContent = dict[key];
    });
  },

  requireAuth() {
    if (!state.currentUser) {
      this.openAuthModal("register");
      return false;
    }
    return true;
  },

  updateUserUI() {
    const navName = document.getElementById("nav-username");
    const navAvatar = document.getElementById("nav-avatar");
    const adminBtn = document.getElementById("admin-nav-btn");
    const notifBadge = document.getElementById("notif-badge");

    if (state.currentUser) {
      const freshUser = state.users.find(u => u.username === state.currentUser.username) || state.currentUser;
      state.currentUser = freshUser;
      const displayName = freshUser.nickname || freshUser.username || "كاتب";
      navName.textContent = displayName;
      navAvatar.src = freshUser.avatar || defaultAvatarSVG(displayName);
      navAvatar.classList.remove("hidden");

      if (freshUser.email === ADMIN_EMAIL) {
        adminBtn.classList.remove("hidden");
      } else {
        adminBtn.classList.add("hidden");
      }

      const myTier = String(getRankInfo(freshUser.xp).tierLevel);
      const unread = state.notifications.filter(n => {
        const isForMe = n.to === freshUser.username || n.to === "all" || n.to === myTier;
        const alreadyRead = Array.isArray(n.readBy) && n.readBy.includes(freshUser.username);
        return isForMe && !alreadyRead;
      }).length;

      if (unread > 0) {
        notifBadge.textContent = unread;
        notifBadge.classList.remove("hidden");
      } else {
        notifBadge.classList.add("hidden");
      }
    } else {
      navName.textContent = I18N[state.lang].login;
      navAvatar.classList.add("hidden");
      adminBtn.classList.add("hidden");
      notifBadge.classList.add("hidden");
    }
  },

  handleUserNavClick() {
    if (!state.currentUser) {
      this.openAuthModal("login");
    } else {
      this.openCreatorProfile(state.currentUser.username);
    }
  },

  // نافذة مفصولة بوضوح بين (تسجيل الدخول) و (إنشاء حساب جديد)
  openAuthModal(mode = "login") {
    this.openModal(`
      <div class="auth-switch-tabs">
        <button type="button" class="pill-tab ${mode === "login" ? "active" : ""}" onclick="app.openAuthModal('login')">تسجيل الدخول</button>
        <button type="button" class="pill-tab ${mode === "register" ? "active" : ""}" onclick="app.openAuthModal('register')">إنشاء حساب جديد</button>
      </div>
      ${mode === "login" ? `
        <div class="form-card">
          <h3>مرحباً بعودتك إلى مَدار</h3>
          <input type="email" id="login-email" placeholder="البريد الإلكتروني المسجل" />
          <button type="button" class="btn-primary" onclick="app.submitLogin()">دخول إلى حسابي</button>
        </div>
      ` : `
        <div class="form-card">
          <h3>إنشاء حساب كاتب جديد</h3>
          <input type="email" id="reg-email" placeholder="البريد الإلكتروني" oninput="app.suggestUsernames()" />
          <input type="text" id="reg-username" placeholder="اسم المستخدم الفريد (4 أحرف على الأقل بدون رموز)" />
          <div id="username-suggestions" style="display:flex;gap:6px;flex-wrap:wrap;"></div>
          <input type="text" id="reg-nickname" placeholder="الاسم المستعار (يظهر للقرّاء)" />
          <button type="button" class="btn-primary" onclick="app.submitRegister()">إنشاء الحساب</button>
        </div>
      `}
    `);
  },

  submitLogin() {
    const email = document.getElementById("login-email")?.value.trim().toLowerCase();
    if (!email || !email.includes("@")) return alert("يرجى إدخال بريد إلكتروني صحيح.");
    const found = state.users.find(u => u.email === email);
    if (!found) {
      return alert("لا يوجد حساب مسجل بهذا البريد. انتقل إلى تبويب (إنشاء حساب جديد).");
    }
    state.currentUser = found;
    saveAllState();
    this.updateUserUI();
    this.closeModal();
  },

  suggestUsernames() {
    const email = document.getElementById("reg-email")?.value || "";
    const base = sanitizePlainText(email.split("@")[0]).toLowerCase() || "writer";
    const box = document.getElementById("username-suggestions");
    if (!box) return;
    const suggestions = [`${base}_mdr`, `${base}_epic`, `${base}2026`, `lord_${base}`];
    box.innerHTML = suggestions
      .map(s => `<button type="button" class="btn-sm" onclick="document.getElementById('reg-username').value='${s}'">${s}</button>`)
      .join("");
  },

  submitRegister() {
    const email = document.getElementById("reg-email")?.value.trim().toLowerCase();
    const rawUser = document.getElementById("reg-username")?.value.trim();
    const rawNick = document.getElementById("reg-nickname")?.value.trim();

    if (!email || !email.includes("@")) return alert("يرجى إدخال بريد إلكتروني صحيح.");
    if (state.users.some(u => u.email === email)) {
      return alert("هذا البريد مسجل بالفعل، استخدم تبويب (تسجيل الدخول).");
    }
    if (containsSpecialOrEmoji(rawUser) || containsSpecialOrEmoji(rawNick)) {
      return alert("يُمنع استخدام الرموز الخاصة أو الإيموجيات في اسم المستخدم والاسم المستعار.");
    }
    if (!rawUser || rawUser.length < 4) {
      return alert("اسم المستخدم يجب ألا يقل عن 4 أحرف.");
    }
    if (state.users.some(u => u.username.toLowerCase() === rawUser.toLowerCase())) {
      return alert("اسم المستخدم مستخدم بالفعل، اختر اسماً آخر.");
    }

    const newUser = {
      username: rawUser,
      nickname: rawNick || rawUser,
      email,
      bio: "كاتب وباني عوالم في منصة مَدار.",
      avatar: "",
      cover: "",
      xp: 0,
      followers: [],
      grantedMilestones: [1],
      xpHistory: { books: 0, articles: 0, maps: 0 }
    };

    state.users.push(newUser);
    state.currentUser = newUser;
    saveAllState();
    this.updateUserUI();
    this.closeModal();
  },

  // الإعدادات (بدون تكرار زر تبديل المظهر الموجود في الأعلى)
  openSettingsModal() {
    this.openModal(`
      <h2>إعدادات المنصة</h2>
      <div class="form-card" style="margin-top:12px;">
        <label>لغة الواجهة:</label>
        <div id="settings-lang-dropdown" class="custom-select-wrap" style="width:100%;"></div>

        <label>نظام عرض التواريخ وأوقات النشر:</label>
        <div id="settings-cal-dropdown" class="custom-select-wrap" style="width:100%;"></div>

        ${state.currentUser ? `<button type="button" class="btn-danger-sm" style="margin-top:8px;" onclick="app.logout()">تسجيل الخروج</button>` : ""}
      </div>
    `);

    this.renderCustomDropdown("settings-lang-dropdown", [
      { value: "ar", label: "العربية" },
      { value: "en", label: "English" }
    ], state.lang, val => {
      state.lang = val;
      localStorage.setItem("madar_lang", val);
      this.applyLanguage();
      this.renderHomeSortDropdown();
      this.renderHomeContent();
    });

    this.renderCustomDropdown("settings-cal-dropdown", [
      { value: "hijri", label: "التقويم الهجري" },
      { value: "gregorian", label: "التقويم الميلادي" }
    ], state.calendar, val => {
      state.calendar = val;
      localStorage.setItem("madar_calendar", val);
      this.renderHomeContent();
      this.renderArticles();
    });
  },

  logout() {
    state.currentUser = null;
    localStorage.removeItem("madar_user");
    this.updateUserUI();
    this.closeModal();
    this.navigate("home");
  },

  // حقيبة الزخارف الخاصة النظيفة للنسخ
  openSymbolsModal() {
    const items = MADAR_SYMBOLS.map(s => `
      <div class="work-card" style="padding:10px;text-align:center;">
        <div style="font-size:1.8rem;color:var(--accent);">${s.symbol}</div>
        <div style="font-size:0.82rem;margin:4px 0;">${s.name}</div>
        <button type="button" class="btn-primary-sm" onclick="navigator.clipboard.writeText('${s.symbol}');this.textContent='تم النسخ'">نسخ الرمز</button>
      </div>
    `).join("");

    this.openModal(`
      <h2>زخارف مَدار الخاصة</h2>
      <p style="font-size:0.88rem;color:var(--text-muted);margin:6px 0 12px;">انسخ أي زخرفة لتزيين فصول روايتك وعناوين مشاريعك:</p>
      <div class="cards-grid" style="grid-template-columns:repeat(auto-fill,minmax(120px,1fr));">${items}</div>
    `);
  },

  // صندوق الإشعارات والرسائل
  openNotificationsModal() {
    if (!this.requireAuth()) return;
    const uname = state.currentUser.username;
    const myTier = String(getRankInfo(state.currentUser.xp).tierLevel);

    const mine = state.notifications.filter(
      n => n.to === uname || n.to === "all" || n.to === myTier
    );

    mine.forEach(n => {
      n.readBy = Array.isArray(n.readBy) ? n.readBy : [];
      if (!n.readBy.includes(uname)) n.readBy.push(uname);
    });
    saveAllState();
    this.updateUserUI();

    const listHTML = mine.length
      ? mine.map(n => `
        <div class="form-card" style="margin-bottom:10px;">
          <div style="display:flex;justify-content:space-between;font-size:0.82rem;color:var(--accent);">
            <strong>من: ${n.from}</strong>
            <span>${formatDate(n.createdAt)}</span>
          </div>
          <h4>${n.title}</h4>
          <p style="font-size:0.92rem;">${n.body}</p>
          ${n.actionPage ? `<button type="button" class="btn-primary-sm" onclick="app.closeModal();app.navigate('${n.actionPage}')">انتقال الآن</button>` : ""}
        </div>
      `).join("")
      : `<p>لا توجد إشعارات جديدة حالياً.</p>`;

    this.openModal(`<h2>الإشعارات والرسائل</h2><div style="margin-top:12px;">${listHTML}</div>`);
  },

  // الرئيسية
  switchHomeTab(sub) {
    state.homeSubTab = sub;
    document.querySelectorAll("#home-subtabs .pill-tab").forEach(b => {
      b.classList.toggle("active", b.dataset.sub === sub);
    });
    this.renderHomeSortDropdown();
    this.renderHomeContent();
  },

  renderHomeContent() {
    const grid = document.getElementById("home-grid");
    const sort = state.homeSortVal;
    if (!grid) return;

    if (state.homeSubTab === "books") {
      const list = [...state.books].sort((a, b) => {
        if (sort === "likes") return b.likes.length - a.likes.length;
        if (sort === "pages") return b.pages.length - a.pages.length;
        if (sort === "comments") return b.comments.length - a.comments.length;
        return b.createdAt - a.createdAt;
      });
      grid.innerHTML = list.length
        ? list.map(b => this.renderBookCard(b)).join("")
        : `<div class="empty-state">لا توجد كتب منشورة حتى الآن. كن أول من يبني عالمه من قسم «مكتبتي».</div>`;
    } else if (state.homeSubTab === "maps") {
      const list = [...state.maps].sort((a, b) => {
        const countA = (a.cities?.length || 0) + (a.events?.length || 0) + (a.characters?.length || 0);
        const countB = (b.cities?.length || 0) + (b.events?.length || 0) + (b.characters?.length || 0);
        if (sort === "elements") return countB - countA;
        if (sort === "likes") return b.likes.length - a.likes.length;
        return b.createdAt - a.createdAt;
      });
      grid.innerHTML = list.length
        ? list.map(m => this.renderMapCard(m)).join("")
        : `<div class="empty-state">لا توجد خرائط منشورة حتى الآن. ارسم خريطتك الأولى من قسم «مكتبتي».</div>`;
    } else {
      const list = [...state.users].sort((a, b) => {
        if (sort === "followers") return (b.followers?.length || 0) - (a.followers?.length || 0);
        if (sort === "xp") return b.xp - a.xp;
        const worksA = state.books.filter(x => x.author === a.username).length + state.articles.filter(x => x.author === a.username).length;
        const worksB = state.books.filter(x => x.author === b.username).length + state.articles.filter(x => x.author === b.username).length;
        return worksB - worksA;
      });
      grid.innerHTML = list.length
        ? list.map(u => {
          const rank = getRankInfo(u.xp);
          const isFollowing = state.currentUser && u.followers?.includes(state.currentUser.username);
          return `
            <div class="work-card">
              <div class="card-body">
                <div style="display:flex;align-items:center;gap:10px;">
                  <img src="${u.avatar || defaultAvatarSVG(u.nickname)}" class="nav-avatar" style="width:48px;height:48px;" />
                  <div>
                    <div class="author-link" onclick="app.openCreatorProfile('${u.username}')">${u.nickname}</div>
                    <span class="rank-badge" style="background:${rank.color};">${rank.title} (Lv.${rank.level})</span>
                  </div>
                </div>
                <p class="card-excerpt">${u.bio || ""}</p>
                <div class="card-actions">
                  <span>${u.followers?.length || 0} متابع</span>
                  <button type="button" class="action-chip ${isFollowing ? "active" : ""}" onclick="app.toggleFollow('${u.username}')">
                    ${isFollowing ? "متابَع" : "+ متابعة"}
                  </button>
                </div>
              </div>
            </div>
          `;
        }).join("")
        : `<div class="empty-state">لا توجد حسابات مسجلة بعد.</div>`;
    }
  },

  renderBookCard(b, showOwnerControls = false) {
    const liked = state.currentUser && b.likes.includes(state.currentUser.username);
    const faved = state.favorites.books.includes(b.id);
    const coverImg = b.cover || defaultAvatarSVG(b.title);

    return `
      <div class="work-card">
        <img src="${coverImg}" alt="${b.title}" class="card-cover-img" />
        <div class="card-body">
          <div class="card-top-meta">
            <span class="author-link" onclick="app.openCreatorProfile('${b.author}')">${b.authorNick}</span>
            <span>${formatDate(b.createdAt)}</span>
          </div>
          <h3 class="card-title">${b.title}</h3>
          <p class="card-excerpt">${b.pages[0]?.text || ""}</p>
          <div class="card-actions">
            <button type="button" class="btn-primary-sm" onclick="app.openReader('${b.id}')">قراءة (${b.pages.length} ص)</button>
            <button type="button" class="action-chip ${liked ? "active" : ""}" onclick="app.toggleLike('books','${b.id}')">${UI_ICONS.heart} ${b.likes.length}</button>
            <button type="button" class="action-chip ${faved ? "active" : ""}" onclick="app.toggleFavorite('books','${b.id}')" title="المفضلة">${UI_ICONS.star}</button>
            <button type="button" class="action-chip" onclick="app.reportWork('كتاب', '${b.title}')">إبلاغ</button>
            ${showOwnerControls ? `<button type="button" class="btn-danger-sm" onclick="app.deleteWork('books','${b.id}')">حذف</button>` : ""}
          </div>
        </div>
      </div>
    `;
  },

  renderMapCard(m, showOwnerControls = false) {
    const liked = state.currentUser && m.likes.includes(state.currentUser.username);
    const faved = state.favorites.maps.includes(m.id);
    const coverImg = m.imageData || defaultAvatarSVG("خ");

    return `
      <div class="work-card">
        <img src="${coverImg}" alt="${m.title}" class="card-cover-img" />
        <div class="card-body">
          <div class="card-top-meta">
            <span class="author-link" onclick="app.openCreatorProfile('${m.author}')">${m.authorNick}</span>
            <span>${formatDate(m.createdAt)}</span>
          </div>
          <h3 class="card-title">${m.title}</h3>
          <p class="card-excerpt">${m.lore || "خريطة عالم تفاعلية."}</p>
          <div class="card-actions">
            <button type="button" class="btn-primary-sm" onclick="app.openMapStudio('${m.id}')">استعراض الخريطة</button>
            <button type="button" class="action-chip ${liked ? "active" : ""}" onclick="app.toggleLike('maps','${m.id}')">${UI_ICONS.heart} ${m.likes.length}</button>
            <button type="button" class="action-chip ${faved ? "active" : ""}" onclick="app.toggleFavorite('maps','${m.id}')" title="المفضلة">${UI_ICONS.star}</button>
            <button type="button" class="action-chip" onclick="app.reportWork('خريطة', '${m.title}')">إبلاغ</button>
            ${showOwnerControls ? `<button type="button" class="btn-danger-sm" onclick="app.deleteWork('maps','${m.id}')">حذف</button>` : ""}
          </div>
        </div>
      </div>
    `;
  },

  renderArticles() {
    const grid = document.getElementById("articles-grid");
    const sort = state.articlesSortVal;
    const list = [...state.articles].sort((a, b) => {
      if (sort === "likes") return b.likes.length - a.likes.length;
      if (sort === "comments") return b.comments.length - a.comments.length;
      if (sort === "oldest") return a.createdAt - b.createdAt;
      return b.createdAt - a.createdAt;
    });

    grid.innerHTML = list.length
      ? list.map(art => this.renderArticleCard(art)).join("")
      : `<div class="empty-state">لا توجد مقالات منشورة حتى الآن.</div>`;
  },

  renderArticleCard(art, showOwnerControls = false) {
    const liked = state.currentUser && art.likes.includes(state.currentUser.username);
    const faved = state.favorites.articles.includes(art.id);
    const coverImg = art.cover || defaultAvatarSVG("م");

    return `
      <div class="work-card">
        <img src="${coverImg}" alt="${art.title}" class="card-cover-img" />
        <div class="card-body">
          <div class="card-top-meta">
            <span class="author-link" onclick="app.openCreatorProfile('${art.author}')">${art.authorNick}</span>
            <span>${formatDate(art.createdAt)}</span>
          </div>
          <h3 class="card-title">${art.title}</h3>
          <p class="card-excerpt">${art.content}</p>
          <div class="card-actions">
            <button type="button" class="btn-primary-sm" onclick="app.openArticleReader('${art.id}')">قراءة المقال</button>
            <button type="button" class="action-chip ${liked ? "active" : ""}" onclick="app.toggleLike('articles','${art.id}')">${UI_ICONS.heart} ${art.likes.length}</button>
            <button type="button" class="action-chip ${faved ? "active" : ""}" onclick="app.toggleFavorite('articles','${art.id}')" title="المفضلة">${UI_ICONS.star}</button>
            <button type="button" class="action-chip" onclick="app.reportWork('مقال', '${art.title}')">إبلاغ</button>
            ${showOwnerControls ? `<button type="button" class="btn-danger-sm" onclick="app.deleteWork('articles','${art.id}')">حذف</button>` : ""}
          </div>
        </div>
      </div>
    `;
  },

  openArticleReader(artId) {
    const art = state.articles.find(a => a.id === artId);
    if (!art) return;
    this.openModal(`
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <button type="button" class="btn-back" onclick="app.closeModal()">رجوع</button>
        <span style="font-size:0.84rem;color:var(--text-muted);">${formatDate(art.createdAt)}</span>
      </div>
      <div class="card-top-meta">
        <span class="author-link" onclick="app.closeModal();app.openCreatorProfile('${art.author}')">${art.authorNick}</span>
      </div>
      <h2 style="font-family:'Amiri',serif;margin:8px 0;">${art.title}</h2>
      <p style="line-height:1.95;white-space:pre-line;margin-bottom:16px;">${art.content}</p>
      <div id="modal-art-comments"></div>
    `);
    this.renderCommentsBox("articles", art.id, "modal-art-comments", "منشئ المقال");
  },

  // موسوعة العوالم المستقلة بقوائم تصفية وفرز مخصصة
  switchEncycTab(tab) {
    state.encycSubTab = tab;
    state.encycFilterVal = "all";
    document.querySelectorAll("[data-encyc]").forEach(b => b.classList.toggle("active", b.dataset.encyc === tab));
    this.renderEncyclopedia();
  },

  renderEncyclopedia() {
    const filterBar = document.getElementById("encyc-filter-bar");
    filterBar.innerHTML = `
      <div id="encyc-filter-dropdown" class="custom-select-wrap"></div>
      <div id="encyc-sort-dropdown" class="custom-select-wrap"></div>
    `;

    let filterOpts = [];
    let sortOpts = [];

    if (state.encycSubTab === "characters") {
      filterOpts = [
        { value: "all", label: "جميع الحالات" },
        { value: "حي", label: "أحياء" },
        { value: "متوفى", label: "متوفون" },
        { value: "مجهول", label: "مجهولو المصير" }
      ];
      sortOpts = [
        { value: "likes", label: "الأكثر إعجاباً" },
        { value: "alpha", label: "أبجدياً" }
      ];
    } else if (state.encycSubTab === "events") {
      filterOpts = [
        { value: "all", label: "جميع أنواع الأحداث" },
        { value: "معركة", label: "معركة" },
        { value: "تحالف", label: "تحالف" },
        { value: "زواج سياسي", label: "زواج سياسي" },
        { value: "تتويج", label: "تتويج" },
        { value: "كارثة", label: "كارثة / سقوط" }
      ];
      sortOpts = [
        { value: "armies", label: "الأكثر جيوشاً" },
        { value: "allies", label: "الأكثر حلفاء" },
        { value: "likes", label: "الأكثر إعجاباً" }
      ];
    } else {
      filterOpts = [
        { value: "all", label: "جميع أنواع المدن" },
        { value: "عاصمة", label: "عاصمة" },
        { value: "قرية", label: "قرية" },
        { value: "ميناء", label: "ميناء" },
        { value: "مخيم عسكري", label: "مخيم عسكري" },
        { value: "قلعة", label: "قلعة وحصن" }
      ];
      sortOpts = [
        { value: "likes", label: "الأكثر إعجاباً" },
        { value: "alpha", label: "أبجدياً" }
      ];
    }

    state.encycSortVal = sortOpts[0].value;
    this.renderCustomDropdown("encyc-filter-dropdown", filterOpts, state.encycFilterVal, val => {
      state.encycFilterVal = val;
      this.renderEncyclopediaList();
    });
    this.renderCustomDropdown("encyc-sort-dropdown", sortOpts, state.encycSortVal, val => {
      state.encycSortVal = val;
      this.renderEncyclopediaList();
    });

    this.renderEncyclopediaList();
  },

  renderEncyclopediaList() {
    const grid = document.getElementById("encyclopedia-grid");
    const uname = state.currentUser?.username;

    if (state.encycSubTab === "characters") {
      let allChars = [];
      state.maps.forEach(m => {
        (m.characters || []).filter(c => !c.hidden).forEach(c => allChars.push({ ...c, mapId: m.id, mapTitle: m.title }));
      });
      if (state.encycFilterVal !== "all") allChars = allChars.filter(c => c.status === state.encycFilterVal);
      allChars.sort((a, b) => state.encycSortVal === "likes" ? (b.likes?.length || 0) - (a.likes?.length || 0) : a.name.localeCompare(b.name, "ar"));

      grid.innerHTML = allChars.map(c => {
        const isLiked = uname && c.likes?.includes(uname);
        return `
          <div class="work-card">
            <div class="card-body">
              <div class="card-top-meta"><span>عالم: ${c.mapTitle}</span><span>${c.status}</span></div>
              <h3 class="card-title">${c.name} (${c.role || "شخصية"})</h3>
              <p class="card-excerpt">العائلة/المملكة: ${c.house || "-"} • العمر: ${c.age || "-"} • الحلفاء: ${c.allies || "-"}</p>
              <div class="card-actions">
                <button type="button" class="action-chip ${isLiked ? "active" : ""}" onclick="app.toggleEncycLike('${c.mapId}','characters','${c.id}')">${UI_ICONS.heart} ${c.likes?.length || 0}</button>
                <button type="button" class="btn-sm" onclick="app.openEncycDetails('${c.mapId}','characters','${c.id}')">التفاصيل والتعليقات</button>
              </div>
            </div>
          </div>
        `;
      }).join("") || `<div class="empty-state">لا توجد شخصيات مسجلة في العوالم حتى الآن.</div>`;
    } else if (state.encycSubTab === "events") {
      let allEvents = [];
      state.maps.forEach(m => {
        (m.events || []).forEach(e => allEvents.push({ ...e, mapId: m.id, mapTitle: m.title }));
      });
      if (state.encycFilterVal !== "all") allEvents = allEvents.filter(e => e.subType === state.encycFilterVal);
      allEvents.sort((a, b) => {
        if (state.encycSortVal === "armies") return (Number(b.armies) || 0) - (Number(a.armies) || 0);
        if (state.encycSortVal === "allies") return (b.hasAllies === "نعم" ? 1 : 0) - (a.hasAllies === "نعم" ? 1 : 0);
        return (b.likes?.length || 0) - (a.likes?.length || 0);
      });

      grid.innerHTML = allEvents.map(e => {
        const isLiked = uname && e.likes?.includes(uname);
        return `
          <div class="work-card">
            <div class="card-body">
              <div class="card-top-meta"><span>عالم: ${e.mapTitle}</span><span>${e.subType}</span></div>
              <h3 class="card-title">${e.name}</h3>
              <p class="card-excerpt">الجيوش: ${e.armies || 0} • المنتصر: ${e.winner || "-"} • الحلفاء: ${e.hasAllies === "نعم" ? e.alliesNames : "لا يوجد"}</p>
              <div class="card-actions">
                <button type="button" class="action-chip ${isLiked ? "active" : ""}" onclick="app.toggleEncycLike('${e.mapId}','events','${e.id}')">${UI_ICONS.heart} ${e.likes?.length || 0}</button>
                <button type="button" class="btn-sm" onclick="app.openEncycDetails('${e.mapId}','events','${e.id}')">التفاصيل والتعليقات</button>
              </div>
            </div>
          </div>
        `;
      }).join("") || `<div class="empty-state">لا توجد أحداث مسجلة في العوالم حتى الآن.</div>`;
    } else {
      let allCities = [];
      state.maps.forEach(m => {
        (m.cities || []).forEach(ct => allCities.push({ ...ct, mapId: m.id, mapTitle: m.title }));
      });
      if (state.encycFilterVal !== "all") allCities = allCities.filter(ct => ct.subType === state.encycFilterVal);
      allCities.sort((a, b) => state.encycSortVal === "likes" ? (b.likes?.length || 0) - (a.likes?.length || 0) : a.name.localeCompare(b.name, "ar"));

      grid.innerHTML = allCities.map(ct => {
        const isLiked = uname && ct.likes?.includes(uname);
        return `
          <div class="work-card">
            <div class="card-body">
              <div class="card-top-meta"><span>عالم: ${ct.mapTitle}</span><span>${ct.subType}</span></div>
              <h3 class="card-title">${ct.name}</h3>
              <p class="card-excerpt">${ct.desc || ""}</p>
              <div class="card-actions">
                <button type="button" class="action-chip ${isLiked ? "active" : ""}" onclick="app.toggleEncycLike('${ct.mapId}','cities','${ct.id}')">${UI_ICONS.heart} ${ct.likes?.length || 0}</button>
                <button type="button" class="btn-sm" onclick="app.openEncycDetails('${ct.mapId}','cities','${ct.id}')">التفاصيل والتعليقات</button>
              </div>
            </div>
          </div>
        `;
      }).join("") || `<div class="empty-state">لا توجد مدن مسجلة في العوالم حتى الآن.</div>`;
    }
  },

  toggleEncycLike(mapId, kind, itemId) {
    if (!this.requireAuth()) return;
    const map = state.maps.find(m => m.id === mapId);
    const item = map?.[kind]?.find(i => i.id === itemId);
    if (!item) return;
    item.likes = item.likes || [];
    const idx = item.likes.indexOf(state.currentUser.username);
    if (idx >= 0) item.likes.splice(idx, 1);
    else item.likes.push(state.currentUser.username);
    saveAllState();
    this.renderEncyclopediaList();
  },

  openEncycDetails(mapId, kind, itemId) {
    const map = state.maps.find(m => m.id === mapId);
    const item = map?.[kind]?.find(i => i.id === itemId);
    if (!item) return;
    item.comments = item.comments || [];

    const detailsHTML = kind === "characters"
      ? `<p><strong>الحالة:</strong> ${item.status} | <strong>العمر:</strong> ${item.age || "-"} | <strong>الوفاة:</strong> ${item.deathDate || "-"} | <strong>القاتل:</strong> ${item.killer || "-"}</p>
         <p><strong>العائلة/المملكة:</strong> ${item.house || "-"} | <strong>المنصب:</strong> ${item.role || "-"}</p>
         <p><strong>الحلفاء:</strong> ${item.allies || "-"} | <strong>الأعداء:</strong> ${item.enemies || "-"}</p>`
      : kind === "events"
      ? `<p><strong>النوع:</strong> ${item.subType} | <strong>حجم الجيوش:</strong> ${item.armies || 0} | <strong>المنتصر:</strong> ${item.winner || "-"}</p>
         <p><strong>الحلفاء:</strong> ${item.hasAllies === "نعم" ? item.alliesNames : "لا يوجد"}</p>
         <p>${item.desc || ""}</p>`
      : `<p><strong>التصنيف:</strong> ${item.subType} | <strong>الإقليم:</strong> ${item.region || "-"}</p><p>${item.desc || ""}</p>`;

    this.openModal(`
      <h2>${item.name}</h2>
      <div style="margin:10px 0;line-height:1.8;">${detailsHTML}</div>
      <hr style="margin:12px 0;border-color:var(--border-color);" />
      <h4>التعليقات (${item.comments.length})</h4>
      <div id="encyc-comments-list" style="margin:8px 0;">
        ${item.comments.map(c => `<div class="comment-item"><strong>${c.authorNick}:</strong> ${c.text}</div>`).join("")}
      </div>
      <div style="display:flex;gap:8px;margin-top:8px;">
        <input type="text" id="encyc-comment-input" placeholder="أضف تعليقك..." style="flex:1;" />
        <button type="button" class="btn-primary-sm" onclick="app.addEncycComment('${mapId}','${kind}','${itemId}')">إرسال</button>
      </div>
    `);
  },

  addEncycComment(mapId, kind, itemId) {
    if (!this.requireAuth()) return;
    const text = document.getElementById("encyc-comment-input")?.value.trim();
    if (!text) return;
    const map = state.maps.find(m => m.id === mapId);
    const item = map?.[kind]?.find(i => i.id === itemId);
    if (!item) return;
    item.comments = item.comments || [];
    item.comments.push({ author: state.currentUser.username, authorNick: state.currentUser.nickname, text });
    saveAllState();
    this.openEncycDetails(mapId, kind, itemId);
  },

  // لائحة المتصدرين: 3 دوائر ثابتة شاغرة حتى يصلها 3 أعضاء حقيقيين للمستوى 60 + قائمة من 4 إلى 99
  renderLeaderboard() {
    const podiumBox = document.getElementById("podium-circles");
    const listBox = document.getElementById("leaderboard-list");

    const slots = [0, 1, 2];
    podiumBox.innerHTML = slots.map(idx => {
      const uname = state.podiumTop3[idx];
      const u = state.users.find(x => x.username === uname);
      return `
        <div class="podium-circle-card">
          <div class="podium-avatar-ring ${idx === 0 ? "rank-1" : ""}">
            ${u ? `<img src="${u.avatar || defaultAvatarSVG(u.nickname)}" alt="${u.nickname}" />` : `<span>#${idx + 1}</span>`}
          </div>
          <strong>${u ? u.nickname : "مقعد شاغر"}</strong>
          <span style="font-size:0.8rem;color:var(--gold);">${u ? "أسطورة مَدار (Lv.60)" : "بانتظار أول الواصلين"}</span>
        </div>
      `;
    }).join("");

    const remaining = [...state.users]
      .filter(u => !state.podiumTop3.includes(u.username))
      .sort((a, b) => b.xp - a.xp)
      .slice(0, 96);

    listBox.innerHTML = remaining.map((u, i) => {
      const rankNum = i + 4;
      const r = getRankInfo(u.xp);
      const isMe = state.currentUser && state.currentUser.username === u.username;
      return `
        <div class="lb-row ${isMe ? "highlight-me" : ""}" id="lb-user-${u.username}">
          <div style="display:flex;align-items:center;gap:10px;">
            <strong>#${rankNum}</strong>
            <span class="author-link" onclick="app.openCreatorProfile('${u.username}')">${u.nickname}</span>
            <span class="rank-badge" style="background:${r.color};">${r.title}</span>
          </div>
          <span>المستوى ${r.level} (${u.xp} XP)</span>
        </div>
      `;
    }).join("") || `<div class="empty-state">لا يوجد متنافسون في اللائحة بعد. ابدأ النشر والتفاعل لتتصدر!</div>`;
  },

  // المفضلة الخاصة
  switchFavTab(tab) {
    state.favSubTab = tab;
    document.querySelectorAll("[data-fav]").forEach(b => b.classList.toggle("active", b.dataset.fav === tab));
    this.renderFavorites();
  },

  renderFavorites() {
    const grid = document.getElementById("favorites-grid");
    if (state.favSubTab === "books") {
      const list = state.books.filter(b => state.favorites.books.includes(b.id));
      grid.innerHTML = list.map(b => this.renderBookCard(b)).join("") || `<div class="empty-state">لا توجد كتب في المفضلة.</div>`;
    } else if (state.favSubTab === "articles") {
      const list = state.articles.filter(a => state.favorites.articles.includes(a.id));
      grid.innerHTML = list.map(a => this.renderArticleCard(a)).join("") || `<div class="empty-state">لا توجد مقالات في المفضلة.</div>`;
    } else {
      const list = state.maps.filter(m => state.favorites.maps.includes(m.id));
      grid.innerHTML = list.map(m => this.renderMapCard(m)).join("") || `<div class="empty-state">لا توجد خرائط في المفضلة.</div>`;
    }
  },

  toggleFavorite(kind, id) {
    if (!this.requireAuth()) return;
    const arr = state.favorites[kind];
    const idx = arr.indexOf(id);
    if (idx >= 0) arr.splice(idx, 1);
    else arr.push(id);
    saveAllState();
    this.renderHomeContent();
    this.renderArticles();
    this.renderFavorites();
  },

  // مكتبتي
  switchLibraryTab(tab) {
    state.libSubTab = tab;
    document.querySelectorAll("[data-lib]").forEach(b => b.classList.toggle("active", b.dataset.lib === tab));
    this.renderLibrary();
  },

  renderLibrary() {
    if (!state.currentUser) {
      document.getElementById("library-grid").innerHTML = `<div class="empty-state">يرجى تسجيل الدخول أو إنشاء حساب لإدارة مكتبتك وأعمالك.</div>`;
      return;
    }
    const u = state.currentUser;
    const r = getRankInfo(u.xp);
    const myBooks = state.books.filter(b => b.author === u.username);
    const myArticles = state.articles.filter(a => a.author === u.username);
    const myMaps = state.maps.filter(m => m.author === u.username);

    const badge = document.getElementById("lib-rank-badge");
    badge.textContent = r.title;
    badge.style.background = r.color;
    document.getElementById("lib-level-text").textContent = `المستوى ${r.level} / 60`;
    document.getElementById("lib-xp-fill").style.width = `${Math.min(100, (u.xp / 35000) * 100)}%`;
    document.getElementById("lib-xp-current").textContent = `${u.xp} XP`;
    document.getElementById("lib-limits-summary").textContent = `الكتب: ${myBooks.length}/3 • المقالات: ${myArticles.length}/5 • الخرائط: ${myMaps.length}/3`;

    const grid = document.getElementById("library-grid");
    if (state.libSubTab === "books") {
      grid.innerHTML = myBooks.map(b => this.renderBookCard(b, true)).join("") || `<div class="empty-state">لم تنشر أي كتاب بعد.</div>`;
    } else if (state.libSubTab === "articles") {
      grid.innerHTML = myArticles.map(a => this.renderArticleCard(a, true)).join("") || `<div class="empty-state">لم تنشر أي مقال بعد.</div>`;
    } else {
      grid.innerHTML = myMaps.map(m => this.renderMapCard(m, true)).join("") || `<div class="empty-state">لم تنشئ أي خريطة بعد.</div>`;
    }
  },

  openCreateMenuModal() {
    if (!this.requireAuth()) return;
    const u = state.currentUser;
    const bCount = state.books.filter(b => b.author === u.username).length;
    const aCount = state.articles.filter(a => a.author === u.username).length;
    const mCount = state.maps.filter(m => m.author === u.username).length;

    this.openModal(`
      <h2>ماذا تريد أن تنشئ اليوم؟</h2>
      <div class="form-card" style="margin-top:12px;">
        <button type="button" class="btn-primary" ${bCount >= 3 ? "disabled" : ""} onclick="app.openCreateBookModal()">
          إنشاء كتاب جديد (${bCount}/3) — [+10 XP]
        </button>
        <button type="button" class="btn-primary" ${aCount >= 5 ? "disabled" : ""} onclick="app.openCreateArticleModal()">
          كتابة مقال جديد (${aCount}/5) — [+5 XP]
        </button>
        <button type="button" class="btn-primary" ${mCount >= 3 ? "disabled" : ""} onclick="app.closeModal();app.openMapStudio(null)">
          رسم خريطة عالم جديدة (${mCount}/3) — [+15 XP]
        </button>
      </div>
    `);
  },

  openCreateBookModal() {
    const u = state.currentUser;
    if (state.books.filter(b => b.author === u.username).length >= 3) {
      return alert("وصلت للحد الأقصى المسموح به للكتب (3 كتب لكل حساب).");
    }
    const myMaps = state.maps.filter(m => m.author === u.username);
    if (myMaps.length === 0) {
      return alert("يجب أن تنشئ خريطة أولاً لربط كتابك بها قبل النشر.");
    }

    const draft = JSON.parse(localStorage.getItem("madar_draft_book") || "{}");
    this._selectedBookMapId = myMaps[0].id;

    this.openModal(`
      <h2>إنشاء كتاب جديد</h2>
      <div class="form-card" style="margin-top:10px;">
        <input type="text" id="new-book-title" placeholder="عنوان الكتاب" value="${draft.title || ""}" />
        <label>غلاف / صورة رمزية للكتاب:</label>
        <input type="file" accept="image/*" onchange="app.handleImageCropUpload(event, 'bookCover')" />
        <label>الخريطة المرتبطة بالكتاب (إلزامي):</label>
        <div id="new-book-map-dropdown" class="custom-select-wrap" style="width:100%;"></div>
        <input type="text" id="new-book-loc" placeholder="موقع أحداث الصفحة الأولى على الخريطة (مثال: قلعة الشمال)" />
        <textarea id="new-book-page1" rows="5" maxlength="500" placeholder="نص الصفحة الأولى (500 حرف كحد أقصى)...">${draft.page1 || ""}</textarea>
        <button type="button" class="btn-primary" onclick="app.publishBook()">نشر الكتاب</button>
      </div>
    `);

    this.renderCustomDropdown(
      "new-book-map-dropdown",
      myMaps.map(m => ({ value: m.id, label: m.title })),
      this._selectedBookMapId,
      val => { this._selectedBookMapId = val; }
    );

    clearInterval(this._draftTimer);
    this._draftTimer = setInterval(() => {
      const t = document.getElementById("new-book-title")?.value || "";
      const p = document.getElementById("new-book-page1")?.value || "";
      if (t || p) {
        localStorage.setItem("madar_draft_book", JSON.stringify({ title: t, page1: p }));
        localStorage.setItem("madar_resume_state", JSON.stringify({
          type: "draft_book",
          title: t || "مسودة كتاب غير منشورة"
        }));
      }
    }, 10000);
  },

  publishBook() {
    const u = state.currentUser;
    if (state.books.filter(b => b.author === u.username).length >= 3) return;
    const title = document.getElementById("new-book-title").value.trim();
    const mapId = this._selectedBookMapId;
    const location = document.getElementById("new-book-loc").value.trim();
    const page1 = document.getElementById("new-book-page1").value.trim();

    if (!title || !page1) return alert("يرجى إكمال عنوان الكتاب ونص الصفحة الأولى.");

    const newBook = {
      id: "book-" + Date.now(),
      title,
      author: u.username,
      authorNick: u.nickname,
      cover: this._tempCroppedImage || "",
      mapId,
      createdAt: Date.now(),
      likes: [],
      comments: [],
      pages: [{ text: page1.slice(0, 500), location }]
    };

    state.books.unshift(newBook);
    this._tempCroppedImage = "";
    localStorage.removeItem("madar_draft_book");
    localStorage.removeItem("madar_resume_state");
    clearInterval(this._draftTimer);
    awardXP(u.username, 10, "books");
    saveAllState();
    this.closeModal();
    this.renderLibrary();
  },

  openCreateArticleModal() {
    const u = state.currentUser;
    if (state.articles.filter(a => a.author === u.username).length >= 5) {
      return alert("وصلت للحد الأقصى المسموح به للمقالات (5 مقالات لكل حساب).");
    }
    const draft = JSON.parse(localStorage.getItem("madar_draft_art") || "{}");

    this.openModal(`
      <h2>كتابة مقال جديد</h2>
      <div class="form-card" style="margin-top:10px;">
        <input type="text" id="new-art-title" placeholder="عنوان المقال" value="${draft.title || ""}" />
        <label>صورة رمزية للمقال:</label>
        <input type="file" accept="image/*" onchange="app.handleImageCropUpload(event, 'artCover')" />
        <textarea id="new-art-content" rows="6" maxlength="1000" placeholder="نص المقال (1000 حرف كحد أقصى)...">${draft.content || ""}</textarea>
        <button type="button" class="btn-primary" onclick="app.publishArticle()">نشر المقال</button>
      </div>
    `);

    clearInterval(this._draftTimer);
    this._draftTimer = setInterval(() => {
      const t = document.getElementById("new-art-title")?.value || "";
      const c = document.getElementById("new-art-content")?.value || "";
      if (t || c) {
        localStorage.setItem("madar_draft_art", JSON.stringify({ title: t, content: c }));
        localStorage.setItem("madar_resume_state", JSON.stringify({
          type: "draft_article",
          title: t || "مسودة مقال غير منشورة"
        }));
      }
    }, 10000);
  },

  publishArticle() {
    const u = state.currentUser;
    if (state.articles.filter(a => a.author === u.username).length >= 5) return;
    const title = document.getElementById("new-art-title").value.trim();
    const content = document.getElementById("new-art-content").value.trim();
    if (!title || !content) return alert("يرجى إكمال عنوان المقال ومحتواه.");

    state.articles.unshift({
      id: "art-" + Date.now(),
      title,
      author: u.username,
      authorNick: u.nickname,
      cover: this._tempCroppedImage || "",
      createdAt: Date.now(),
      likes: [],
      comments: [],
      content: content.slice(0, 1000)
    });

    this._tempCroppedImage = "";
    localStorage.removeItem("madar_draft_art");
    localStorage.removeItem("madar_resume_state");
    clearInterval(this._draftTimer);
    awardXP(u.username, 5, "articles");
    saveAllState();
    this.closeModal();
    this.renderLibrary();
  },

  deleteWork(kind, id) {
    if (!confirm("هل أنت متأكد من حذف هذا العمل؟ (ملاحظة: نقاط الخبرة المكتسبة لا تتكرر عند إعادة الإنشاء)")) return;
    state[kind] = state[kind].filter(x => x.id !== id);
    saveAllState();
    this.renderLibrary();
  },

  // أداة القص (Crop) للغلاف والصورة الشخصية والخريطة والأعمال
  handleImageCropUpload(event, targetType) {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = e => {
      const img = new Image();
      img.onload = () => {
        this.openModal(`
          <h3>تحديد وقص المنطقة المطلوبة</h3>
          <div style="margin:10px 0;text-align:center;">
            <canvas id="crop-preview-canvas" width="360" height="220" style="border:1px solid var(--border-color);max-width:100%;"></canvas>
          </div>
          <label>إزاحة أفقية: <input type="range" id="crop-x" min="0" max="100" value="50" /></label>
          <label>إزاحة عمودية: <input type="range" id="crop-y" min="0" max="100" value="50" /></label>
          <label>تقريب: <input type="range" id="crop-zoom" min="100" max="220" value="100" /></label>
          <button type="button" class="btn-primary" id="confirm-crop-btn" style="margin-top:10px;">اعتماد القص</button>
        `);

        const cCanvas = document.getElementById("crop-preview-canvas");
        const cCtx = cCanvas.getContext("2d");
        const drawCrop = () => {
          const zx = Number(document.getElementById("crop-zoom").value) / 100;
          const ox = Number(document.getElementById("crop-x").value) / 100;
          const oy = Number(document.getElementById("crop-y").value) / 100;
          const sw = img.width / zx;
          const sh = img.height / zx;
          const sx = (img.width - sw) * ox;
          const sy = (img.height - sh) * oy;
          cCtx.clearRect(0, 0, cCanvas.width, cCanvas.height);
          cCtx.drawImage(img, sx, sy, sw, sh, 0, 0, cCanvas.width, cCanvas.height);
        };
        drawCrop();
        ["crop-x", "crop-y", "crop-zoom"].forEach(id => document.getElementById(id).oninput = drawCrop);

        document.getElementById("confirm-crop-btn").onclick = () => {
          const croppedData = cCanvas.toDataURL("image/png");
          if (targetType === "avatar" && state.currentUser) {
            state.currentUser.avatar = croppedData;
            const u = state.users.find(x => x.username === state.currentUser.username);
            if (u) u.avatar = croppedData;
            saveAllState();
            this.updateUserUI();
            this.closeModal();
            this.openCreatorProfile(state.currentUser.username);
          } else if (targetType === "cover" && state.currentUser) {
            state.currentUser.cover = croppedData;
            const u = state.users.find(x => x.username === state.currentUser.username);
            if (u) u.cover = croppedData;
            saveAllState();
            this.closeModal();
            this.openCreatorProfile(state.currentUser.username);
          } else if (targetType === "map") {
            const mCanvas = document.getElementById("world-map-canvas");
            const mCtx = mCanvas.getContext("2d");
            const finalImg = new Image();
            finalImg.onload = () => {
              mCtx.drawImage(finalImg, 0, 0, mCanvas.width, mCanvas.height);
              state.mapDrawingSnapshot = mCanvas.toDataURL("image/png");
              this.redrawPinsOnCanvas();
            };
            finalImg.src = croppedData;
            this.closeModal();
          } else {
            this._tempCroppedImage = croppedData;
            this.closeModal();
          }
        };
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  },

  // صفحة الكاتب الشخصية العامة (3 أقسام: كتب، مقالات، خرائط)
  openCreatorProfile(username) {
    const user = state.users.find(u => u.username === username);
    if (!user) return;
    state.viewingUsername = username;
    this.navigate("profile");

    const rank = getRankInfo(user.xp);
    const coverEl = document.getElementById("profile-cover-display");
    coverEl.style.backgroundImage = user.cover ? `url(${user.cover})` : "";

    const nick = user.nickname || user.username;
    document.getElementById("profile-avatar-display").src = user.avatar || defaultAvatarSVG(nick);
    document.getElementById("profile-nickname-display").textContent = nick;
    document.getElementById("profile-username-display").textContent = "@" + user.username;
    const rBadge = document.getElementById("profile-rank-display");
    rBadge.textContent = `${rank.title} (المستوى ${rank.level})`;
    rBadge.style.background = rank.color;
    document.getElementById("profile-bio-display").textContent = user.bio || "";

    const uBooks = state.books.filter(b => b.author === username);
    const uArts = state.articles.filter(a => a.author === username);
    const uMaps = state.maps.filter(m => m.author === username);

    document.getElementById("stat-followers").textContent = user.followers?.length || 0;
    document.getElementById("stat-books").textContent = uBooks.length;
    document.getElementById("stat-articles").textContent = uArts.length;
    document.getElementById("stat-maps").textContent = uMaps.length;

    const actionsBox = document.getElementById("profile-actions-group");
    if (state.currentUser && state.currentUser.username === username) {
      actionsBox.innerHTML = `<button type="button" class="btn-primary-sm" onclick="app.openEditProfileModal()">تعديل الملف والغلاف</button>`;
    } else {
      const isF = state.currentUser && user.followers?.includes(state.currentUser.username);
      actionsBox.innerHTML = `<button type="button" class="btn-primary-sm" onclick="app.toggleFollow('${username}')">${isF ? "متابَع" : "+ متابعة"}</button>`;
    }

    this.switchProfileTab("books");
  },

  switchProfileTab(tab) {
    state.profileSubTab = tab;
    document.querySelectorAll("[data-prof]").forEach(b => b.classList.toggle("active", b.dataset.prof === tab));
    const uname = state.viewingUsername;
    const grid = document.getElementById("profile-works-grid");
    if (tab === "books") {
      grid.innerHTML = state.books.filter(b => b.author === uname).map(b => this.renderBookCard(b)).join("") || `<div class="empty-state">لا توجد كتب منشورة.</div>`;
    } else if (tab === "articles") {
      grid.innerHTML = state.articles.filter(a => a.author === uname).map(a => this.renderArticleCard(a)).join("") || `<div class="empty-state">لا توجد مقالات منشورة.</div>`;
    } else {
      grid.innerHTML = state.maps.filter(m => m.author === uname).map(m => this.renderMapCard(m)).join("") || `<div class="empty-state">لا توجد خرائط منشورة.</div>`;
    }
  },

  openEditProfileModal() {
    const u = state.currentUser;
    if (!u) return;
    this.openModal(`
      <h2>تعديل الملف الشخصي</h2>
      <div class="form-card" style="margin-top:10px;">
        <label>الاسم المستعار (يُثبّت تلقائياً عند المستوى 60):</label>
        <input type="text" id="edit-nick" value="${u.nickname}" ${getRankInfo(u.xp).level >= 60 ? "disabled" : ""} />
        <label>النبذة التعريفية:</label>
        <textarea id="edit-bio" rows="3">${u.bio || ""}</textarea>
        <label>تغيير الصورة الشخصية (مع أداة القص):</label>
        <input type="file" accept="image/*" onchange="app.handleImageCropUpload(event, 'avatar')" />
        <label>تغيير صورة الغلاف (مع أداة القص):</label>
        <input type="file" accept="image/*" onchange="app.handleImageCropUpload(event, 'cover')" />
        <button type="button" class="btn-primary" onclick="app.saveProfileEdits()">حفظ التعديلات</button>
      </div>
    `);
  },

  saveProfileEdits() {
    const u = state.users.find(x => x.username === state.currentUser.username);
    if (!u) return;
    const nick = document.getElementById("edit-nick").value.trim();
    const bio = document.getElementById("edit-bio").value.trim();
    if (containsSpecialOrEmoji(nick)) return alert("يُمنع استخدام الرموز الخاصة والإيموجيات في الاسم المستعار.");
    if (getRankInfo(u.xp).level < 60 && nick) u.nickname = nick;
    u.bio = bio;
    state.currentUser = { ...u };
    saveAllState();
    this.updateUserUI();
    this.closeModal();
    this.openCreatorProfile(u.username);
  },

  // التفاعلات
  toggleLike(kind, id) {
    if (!this.requireAuth()) return;
    const item = state[kind].find(x => x.id === id);
    if (!item) return;
    const uname = state.currentUser.username;
    const idx = item.likes.indexOf(uname);
    if (idx >= 0) {
      item.likes.splice(idx, 1);
    } else {
      item.likes.push(uname);
      if (item.author !== uname) {
        state.notifications.unshift({
          id: "n-" + Date.now(),
          to: item.author,
          from: state.currentUser.nickname,
          title: "إعجاب جديد بعملك",
          body: `أُعجب ${state.currentUser.nickname} بـ «${item.title}».`,
          readBy: [],
          createdAt: Date.now()
        });
      }
    }
    saveAllState();
    this.renderHomeContent();
    this.renderArticles();
  },

  toggleFollow(targetUsername) {
    if (!this.requireAuth()) return;
    const me = state.currentUser.username;
    if (me === targetUsername) return;
    const target = state.users.find(u => u.username === targetUsername);
    if (!target) return;
    target.followers = target.followers || [];
    const idx = target.followers.indexOf(me);
    if (idx >= 0) {
      target.followers.splice(idx, 1);
    } else {
      target.followers.push(me);
      state.notifications.unshift({
        id: "n-" + Date.now(),
        to: targetUsername,
        from: state.currentUser.nickname,
        title: "متابع جديد لحسابك",
        body: `بدأ ${state.currentUser.nickname} بمتابعة أعمالك في مَدار.`,
        readBy: [],
        createdAt: Date.now()
      });
    }
    saveAllState();
    this.renderHomeContent();
    if (state.currentPage === "profile") this.openCreatorProfile(targetUsername);
  },

  renderCommentsBox(kind, itemId, containerId, ownerBadgeLabel) {
    const item = state[kind].find(x => x.id === itemId);
    const box = document.getElementById(containerId);
    if (!item || !box) return;

    box.innerHTML = `
      <h3>التعليقات والنقاش (${item.comments.length})</h3>
      <div style="display:flex;gap:8px;margin:10px 0;">
        <input type="text" id="new-comment-${itemId}" placeholder="اكتب تعليقك..." style="flex:1;" />
        <button type="button" class="btn-primary-sm" onclick="app.postComment('${kind}','${itemId}','${containerId}','${ownerBadgeLabel}')">نشر</button>
      </div>
      <div>
        ${item.comments.map(c => {
          const isOwner = c.author === item.author;
          return `
            <div class="comment-item">
              <div>
                <strong>${c.authorNick}</strong>
                ${isOwner ? `<span class="creator-tag">${ownerBadgeLabel}</span>` : ""}
              </div>
              <p>${c.text}</p>
              <button type="button" class="btn-sm" style="margin-top:4px;font-size:0.75rem;" onclick="app.promptReply('${kind}','${itemId}','${c.id}','${containerId}','${ownerBadgeLabel}')">رد</button>
              <div class="reply-list">
                ${(c.replies || []).map(rep => `
                  <div style="margin-top:6px;">
                    <strong>${rep.authorNick}</strong>
                    ${rep.author === item.author ? `<span class="creator-tag">${ownerBadgeLabel}</span>` : ""}
                    <p>${rep.text}</p>
                  </div>
                `).join("")}
              </div>
            </div>
          `;
        }).join("")}
      </div>
    `;
  },

  postComment(kind, itemId, containerId, ownerBadgeLabel) {
    if (!this.requireAuth()) return;
    const input = document.getElementById("new-comment-" + itemId);
    const text = input?.value.trim();
    if (!text) return;
    const item = state[kind].find(x => x.id === itemId);
    item.comments.push({
      id: "c-" + Date.now(),
      author: state.currentUser.username,
      authorNick: state.currentUser.nickname,
      text,
      replies: []
    });
    if (item.author !== state.currentUser.username) {
      state.notifications.unshift({
        id: "n-" + Date.now(),
        to: item.author,
        from: state.currentUser.nickname,
        title: "تعليق جديد",
        body: `علّق ${state.currentUser.nickname} على «${item.title}»: ${text}`,
        readBy: [],
        createdAt: Date.now()
      });
    }
    saveAllState();
    this.renderCommentsBox(kind, itemId, containerId, ownerBadgeLabel);
  },

  promptReply(kind, itemId, commentId, containerId, ownerBadgeLabel) {
    if (!this.requireAuth()) return;
    const replyText = prompt("اكتب ردك:");
    if (!replyText || !replyText.trim()) return;
    const item = state[kind].find(x => x.id === itemId);
    const comment = item.comments.find(c => c.id === commentId);
    if (!comment) return;
    comment.replies = comment.replies || [];
    comment.replies.push({
      author: state.currentUser.username,
      authorNick: state.currentUser.nickname,
      text: replyText.trim()
    });
    saveAllState();
    this.renderCommentsBox(kind, itemId, containerId, ownerBadgeLabel);
  },

  // قارئ الكتب التفاعلي + نافذة «موقع الأحداث» المطورة
  openReader(bookId, pageIdx = 0) {
    const book = state.books.find(b => b.id === bookId);
    if (!book) return;
    state.activeBookId = bookId;
    state.activePageIndex = Math.max(0, Math.min(pageIdx, book.pages.length - 1));
    this.navigate("reader");

    localStorage.setItem("madar_resume_state", JSON.stringify({
      type: "read",
      bookId: book.id,
      bookTitle: book.title,
      pageIndex: state.activePageIndex
    }));

    const addPageBtn = document.getElementById("reader-add-page-btn");
    if (state.currentUser && state.currentUser.username === book.author) {
      addPageBtn.classList.remove("hidden");
    } else {
      addPageBtn.classList.add("hidden");
    }

    this.renderReaderPage();
    this.renderCommentsBox("books", book.id, "reader-comments-section", "منشئ الكتاب");
  },

  renderReaderPage() {
    const book = state.books.find(b => b.id === state.activeBookId);
    if (!book) return;
    const total = book.pages.length;
    const idx = state.activePageIndex;
    const pct = Math.round(((idx + 1) / total) * 100);

    document.getElementById("reader-book-title").textContent = book.title;
    document.getElementById("reader-page-indicator").textContent = `الصفحة ${idx + 1} من ${total} (${pct}%)`;
    document.getElementById("reader-progress-bar").style.width = `${pct}%`;

    const paper = document.getElementById("reader-paper");
    paper.style.fontSize = state.readerFontSize + "px";
    document.getElementById("reader-content").textContent = book.pages[idx]?.text || "";
  },

  turnPage(delta) {
    const book = state.books.find(b => b.id === state.activeBookId);
    if (!book) return;
    state.activePageIndex = Math.max(0, Math.min(book.pages.length - 1, state.activePageIndex + delta));
    this.renderReaderPage();
  },

  changeReaderFont(delta) {
    state.readerFontSize = Math.max(15, Math.min(30, state.readerFontSize + delta));
    this.renderReaderPage();
  },

  toggleSepiaMode() {
    document.getElementById("reader-paper").classList.toggle("sepia-mode");
  },

  // نافذة موقع الأحداث المطورة (خريطة مصغرة بمؤشر نابض + تفاصيل الموقع + انتقال للخريطة الكاملة)
  openEventLocationModal() {
    const book = state.books.find(b => b.id === state.activeBookId);
    if (!book) return;
    const map = state.maps.find(m => m.id === book.mapId);
    const pageObj = book.pages[state.activePageIndex];
    const locName = (pageObj?.location || "").trim();

    if (!map) {
      return this.openModal(`<h3>موقع الأحداث</h3><p>لم يتم العثور على خريطة مرتبطة بهذا الكتاب.</p>`);
    }

    const matchedPin = (map.pins || []).find(p => locName && p.name.includes(locName));
    const px = matchedPin ? Math.min(90, Math.max(10, (matchedPin.x / 1000) * 100)) : 50;
    const py = matchedPin ? Math.min(85, Math.max(15, (matchedPin.y / 620) * 100)) : 50;

    this.openModal(`
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <h3>موقع أحداث الصفحة ${state.activePageIndex + 1}</h3>
        <span style="font-size:0.84rem;color:var(--accent);font-weight:700;">${map.title}</span>
      </div>
      <div class="mini-map-viewer">
        ${map.imageData ? `<img src="${map.imageData}" alt="${map.title}" />` : ""}
        ${locName ? `<span class="pulse-beacon" style="left:${px}%;top:${py}%;" title="${locName}"></span>` : ""}
      </div>
      <div class="form-card">
        <strong>الموقع المذكور: ${locName || "لم يحدد الكاتب موقعاً خاصاً لهذه الصفحة"}</strong>
        ${matchedPin ? `<p style="font-size:0.9rem;">${matchedPin.desc || ""}</p>` : ""}
        <button type="button" class="btn-primary-sm" onclick="app.closeModal();app.openMapStudio('${map.id}')">استكشاف الخريطة الكاملة</button>
      </div>
    `);
  },

  openAddPageModal() {
    this.openModal(`
      <h2>إضافة صفحة جديدة للكتاب</h2>
      <div class="form-card" style="margin-top:10px;">
        <input type="text" id="add-page-loc" placeholder="موقع الأحداث على الخريطة" />
        <textarea id="add-page-text" rows="6" maxlength="500" placeholder="اكتب نص الصفحة (500 حرف كحد أقصى)..."></textarea>
        <button type="button" class="btn-primary" onclick="app.confirmAddPage()">إضافة الصفحة</button>
      </div>
    `);
  },

  confirmAddPage() {
    const book = state.books.find(b => b.id === state.activeBookId);
    const text = document.getElementById("add-page-text").value.trim();
    const location = document.getElementById("add-page-loc").value.trim();
    if (!book || !text) return;
    book.pages.push({ text: text.slice(0, 500), location });
    saveAllState();
    this.closeModal();
    this.openReader(book.id, book.pages.length - 1);
  },

  openWorldLoreModal() {
    const book = state.books.find(b => b.id === state.activeBookId);
    const map = state.maps.find(m => m.id === book?.mapId);
    if (!map) return alert("لا توجد بيانات عالم مرتبطة.");

    const finished = state.activePageIndex >= book.pages.length - 1;
    if (map.spoilerMode === "locked") {
      return this.openModal(`<h3>معلومات العالم مقفلة</h3><p>قام الكاتب بقفل موسوعة العالم لمنع حرق الأحداث.</p>`);
    }
    if (map.spoilerMode === "after_finish" && !finished) {
      return this.openModal(`<h3>حماية من الحرق</h3><p>تفتح معلومات هذا العالم تلقائياً بعد وصولك للصفحة الأخيرة من الكتاب.</p>`);
    }

    this.openModal(`
      <h2>معلومات عالم: ${map.title}</h2>
      <p style="margin:8px 0;">${map.lore || ""}</p>
      <h4>الشخصيات (${(map.characters || []).filter(c => !c.hidden).length})</h4>
      ${(map.characters || []).filter(c => !c.hidden).map(c => `<div class="comment-item"><strong>${c.name}</strong> - ${c.role} (${c.house})</div>`).join("")}
      <h4 style="margin-top:10px;">المدن (${(map.cities || []).length})</h4>
      ${(map.cities || []).map(ct => `<div class="comment-item"><strong>${ct.name}</strong> (${ct.subType})</div>`).join("")}
      <h4 style="margin-top:10px;">الْأَحْداث (${(map.events || []).length})</h4>
      ${(map.events || []).map(e => `<div class="comment-item"><strong>${e.name}</strong> (${e.subType}) - المنتصر: ${e.winner || "-"}</div>`).join("")}
    `);
  },

  // استوديو الخريطة المتكامل (دعم كامل للمس الجوال + فصل طبقة الرسم عن المعالم)
  openMapStudio(mapId) {
    state.activeMapId = mapId;
    this.navigate("map-studio");
    const existing = state.maps.find(m => m.id === mapId);
    const isOwner = !existing || (state.currentUser && existing.author === state.currentUser.username);
    state.mapReadOnly = !isOwner;

    document.getElementById("map-title-input").value = existing ? existing.title : "";
    document.getElementById("map-title-input").disabled = state.mapReadOnly;
    document.getElementById("save-map-btn").classList.toggle("hidden", state.mapReadOnly);
    document.getElementById("map-draw-toolbar").classList.toggle("hidden", state.mapReadOnly);
    document.getElementById("map-bottom-toolbar").classList.toggle("hidden", state.mapReadOnly);
    document.getElementById("add-char-btn").classList.toggle("hidden", state.mapReadOnly);
    document.getElementById("add-event-btn").classList.toggle("hidden", state.mapReadOnly);
    document.getElementById("add-city-btn").classList.toggle("hidden", state.mapReadOnly);

    state.mapPins = existing ? JSON.parse(JSON.stringify(existing.pins || [])) : [];
    state.mapCharacters = existing ? JSON.parse(JSON.stringify(existing.characters || [])) : [];
    state.mapEvents = existing ? JSON.parse(JSON.stringify(existing.events || [])) : [];
    state.mapCities = existing ? JSON.parse(JSON.stringify(existing.cities || [])) : [];

    document.getElementById("map-lore-text").value = existing?.lore || "";
    document.getElementById("map-lore-text").disabled = state.mapReadOnly;
    state.mapSpoilerVal = existing?.spoilerMode || "open";

    this.renderCustomDropdown("map-spoiler-dropdown", [
      { value: "open", label: "مفتوح لجميع القرّاء" },
      { value: "after_finish", label: "يفتح بعد إنهاء القارئ للكتاب" },
      { value: "locked", label: "مقفل لمنع الحرق" }
    ], state.mapSpoilerVal, val => {
      if (!state.mapReadOnly) state.mapSpoilerVal = val;
    });

    state.mapDrawingSnapshot = existing?.drawingData || existing?.imageData || "";
    this.initMapCanvas();
    this.refreshMapSubLists();

    if (existing) {
      this.renderCommentsBox("maps", existing.id, "map-comments-section", "صاحب الخريطة");
    } else {
      document.getElementById("map-comments-section").innerHTML = "";
    }
  },

  redrawPinsOnCanvas() {
    const canvas = document.getElementById("world-map-canvas");
    const ctx = canvas.getContext("2d");
    state.mapPins.forEach(p => {
      const s = (p.scale || 100) / 100;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.scale(s, s);
      ctx.fillStyle = "#12453b";
      ctx.strokeStyle = "#12453b";
      ctx.lineWidth = 2.4;

      if (p.type === "event") {
        ctx.beginPath();
        ctx.moveTo(-10, -10);
        ctx.lineTo(10, 10);
        ctx.moveTo(10, -10);
        ctx.lineTo(-10, 10);
        ctx.stroke();
      } else if (p.type === "army") {
        ctx.beginPath();
        ctx.moveTo(0, -12);
        ctx.lineTo(10, 10);
        ctx.lineTo(-10, 10);
        ctx.closePath();
        ctx.fill();
      } else {
        ctx.fillRect(-8, -8, 16, 16);
      }

      ctx.font = "bold 13px Tajawal";
      ctx.textAlign = "center";
      ctx.fillText(p.name, 0, 24);
      ctx.restore();
    });
  },

  initMapCanvas() {
    const canvas = document.getElementById("world-map-canvas");
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#f5efe0";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    if (state.mapDrawingSnapshot) {
      const img = new Image();
      img.onload = () => {
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        this.redrawPinsOnCanvas();
      };
      img.src = state.mapDrawingSnapshot;
    } else {
      this.redrawPinsOnCanvas();
    }

    const getCanvasCoords = clientX => {
      const rect = canvas.getBoundingClientRect();
      return ((clientX - rect.left) / rect.width) * canvas.width;
    };
    const getCanvasCoordsY = clientY => {
      const rect = canvas.getBoundingClientRect();
      return ((clientY - rect.top) / rect.height) * canvas.height;
    };

    let drawing = false;

    const handleStart = (clientX, clientY) => {
      const x = getCanvasCoords(clientX);
      const y = getCanvasCoordsY(clientY);

      const hit = state.mapPins.find(p => Math.hypot(p.x - x, p.y - y) < 24);
      if (hit) {
        this.openModal(`
          <h3>${hit.name} (${hit.subType || hit.type})</h3>
          <p style="margin:8px 0;">${hit.desc || "لا يوجد وصف إضافي."}</p>
          ${hit.armies ? `<p><strong>الجيوش:</strong> ${hit.armies} | <strong>المنتصر:</strong> ${hit.winner || "-"}</p>` : ""}
          ${hit.hasAllies === "نعم" ? `<p><strong>الحلفاء:</strong> ${hit.alliesNames}</p>` : ""}
          ${!state.mapReadOnly ? `<button type="button" class="btn-danger-sm" style="margin-top:10px;" onclick="app.deleteMapPin('${hit.id}')">حذف هذا المعلم</button>` : ""}
        `);
        return;
      }

      if (state.mapReadOnly || state.mapTool === "pan") return;

      if (state.mapTool === "fill") {
        ctx.fillStyle = document.getElementById("map-color-picker").value;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        state.mapDrawingSnapshot = canvas.toDataURL("image/png");
        this.redrawPinsOnCanvas();
        return;
      }

      drawing = true;
      ctx.beginPath();
      ctx.moveTo(x, y);
    };

    const handleMove = (clientX, clientY) => {
      if (!drawing || state.mapReadOnly) return;
      const x = getCanvasCoords(clientX);
      const y = getCanvasCoordsY(clientY);
      const size = Number(document.getElementById("map-brush-size").value);
      const color = document.getElementById("map-color-picker").value;

      ctx.lineWidth = size;
      ctx.lineCap = "round";
      if (state.mapTool === "eraser") {
        ctx.strokeStyle = "#f5efe0";
        ctx.setLineDash([]);
      } else if (state.mapTool === "border") {
        ctx.strokeStyle = color;
        ctx.setLineDash([12, 8]);
      } else {
        ctx.strokeStyle = color;
        ctx.setLineDash([]);
      }
      ctx.lineTo(x, y);
      ctx.stroke();
    };

    const handleEnd = () => {
      if (drawing) {
        drawing = false;
        ctx.setLineDash([]);
        state.mapDrawingSnapshot = canvas.toDataURL("image/png");
      }
    };

    canvas.onmousedown = e => handleStart(e.clientX, e.clientY);
    canvas.onmousemove = e => handleMove(e.clientX, e.clientY);
    canvas.onmouseup = handleEnd;

    canvas.ontouchstart = e => {
      if (state.mapTool !== "pan") e.preventDefault();
      const t = e.touches[0];
      if (t) handleStart(t.clientX, t.clientY);
    };
    canvas.ontouchmove = e => {
      if (state.mapTool !== "pan") e.preventDefault();
      const t = e.touches[0];
      if (t) handleMove(t.clientX, t.clientY);
    };
    canvas.ontouchend = handleEnd;
  },

  deleteMapPin(pinId) {
    state.mapPins = state.mapPins.filter(p => p.id !== pinId);
    state.mapEvents = state.mapEvents.filter(e => e.id !== pinId);
    state.mapCities = state.mapCities.filter(c => c.id !== pinId);
    this.closeModal();
    this.initMapCanvas();
    this.refreshMapSubLists();
  },

  setMapTool(tool) {
    state.mapTool = tool;
    document.querySelectorAll(".tool-btn[data-tool]").forEach(b => b.classList.toggle("active", b.dataset.tool === tool));
  },

  zoomMap(delta) {
    state.mapZoom = Math.max(0.5, Math.min(2, state.mapZoom + delta));
    document.getElementById("world-map-canvas").style.transform = `scale(${state.mapZoom})`;
  },

  resetMapZoom() {
    state.mapZoom = 1;
    document.getElementById("world-map-canvas").style.transform = "scale(1)";
  },

  switchMapPanel(panel) {
    document.querySelectorAll(".map-sec-btn").forEach(b => b.classList.toggle("active", b.dataset.msec === panel));
    document.querySelectorAll(".map-panel").forEach(p => p.classList.toggle("active", p.id === "map-panel-" + panel));
  },

  openPinCreator(type) {
    if (state.mapReadOnly) return;
    if (type === "event" && state.mapEvents.length >= 20) return alert("الحد الأقصى للأحداث 20 حدثاً.");
    if (type === "city" && state.mapCities.length >= 15) return alert("الحد الأقصى للمدن 15 مدينة.");

    const subOpts = type === "city"
      ? [
          { value: "عاصمة", label: "مدينة كبرى / عاصمة" },
          { value: "قرية", label: "قرية" },
          { value: "ميناء", label: "ميناء" },
          { value: "مخيم عسكري", label: "مخيم عسكري" },
          { value: "قلعة", label: "قلعة وحصن" }
        ]
      : type === "event"
      ? [
          { value: "معركة", label: "معركة" },
          { value: "تحالف", label: "تحالف" },
          { value: "زواج سياسي", label: "زواج سياسي" },
          { value: "تتويج", label: "تتويج" },
          { value: "كارثة", label: "كارثة / سقوط" }
        ]
      : [
          { value: "قائد عسكري", label: "تحرك قائد عسكري" },
          { value: "معسكر", label: "معسكر جيش" }
        ];

    this._pinSubTypeVal = subOpts[0].value;
    this._pinHasAlliesVal = "لا";

    const eventExtra = type === "event" ? `
      <input type="number" id="pin-armies" placeholder="عدد الجيوش المشاركة" />
      <input type="text" id="pin-winner" placeholder="الطرف المنتصر" />
      <label>هل كان هناك حلفاء؟</label>
      <div id="pin-allies-dropdown" class="custom-select-wrap" style="width:100%;"></div>
      <input type="text" id="pin-allies-box" class="hidden" placeholder="اذكر أسماء الحلفاء..." />
    ` : "";

    this.openModal(`
      <h3>إضافة معلم جديد على الخريطة</h3>
      <div class="form-card" style="margin-top:10px;">
        <div id="pin-subtype-dropdown" class="custom-select-wrap" style="width:100%;"></div>
        <input type="text" id="pin-name" placeholder="الاسم..." />
        ${eventExtra}
        <textarea id="pin-desc" rows="3" placeholder="التفاصيل التاريخية..."></textarea>
        <button type="button" class="btn-primary" onclick="app.confirmPinCreation('${type}')">تثبيت على الخريطة</button>
      </div>
    `);

    this.renderCustomDropdown("pin-subtype-dropdown", subOpts, this._pinSubTypeVal, val => {
      this._pinSubTypeVal = val;
    });

    if (type === "event") {
      this.renderCustomDropdown("pin-allies-dropdown", [
        { value: "لا", label: "لا يوجد حلفاء" },
        { value: "نعم", label: "نعم، يوجد حلفاء" }
      ], "لا", val => {
        this._pinHasAlliesVal = val;
        document.getElementById("pin-allies-box").classList.toggle("hidden", val !== "نعم");
      });
    }
  },

  confirmPinCreation(type) {
    const subType = this._pinSubTypeVal;
    const name = document.getElementById("pin-name").value.trim();
    const desc = document.getElementById("pin-desc").value.trim();
    const scale = Number(document.getElementById("map-icon-scale")?.value || 100);
    if (!name) return alert("يرجى كتابة الاسم.");

    const pin = {
      id: "p-" + Date.now(),
      type,
      subType,
      name,
      desc,
      scale,
      x: 180 + Math.random() * 540,
      y: 140 + Math.random() * 340
    };

    if (type === "event") {
      pin.armies = Number(document.getElementById("pin-armies")?.value || 0);
      pin.winner = document.getElementById("pin-winner")?.value.trim() || "-";
      pin.hasAllies = this._pinHasAlliesVal || "لا";
      pin.alliesNames = document.getElementById("pin-allies-box")?.value.trim() || "";
      state.mapEvents.push({ ...pin, likes: [], comments: [] });
    } else if (type === "city") {
      state.mapCities.push({ ...pin, region: "إقليم رئيسي", likes: [], comments: [] });
    }

    state.mapPins.push(pin);
    this.closeModal();
    this.initMapCanvas();
    this.refreshMapSubLists();
  },

  openCharacterForm() {
    if (state.mapReadOnly) return;
    if (state.mapCharacters.length >= 30) return alert("الحد الأقصى للشخصيات في الخريطة الواحدة هو 30 شخصية.");
    this._charStatusVal = "حي";

    this.openModal(`
      <h3>إضافة شخصية جديدة للسجل</h3>
      <div class="form-card" style="margin-top:10px;">
        <input type="text" id="ch-name" placeholder="اسم الشخصية" />
        <div id="ch-status-dropdown" class="custom-select-wrap" style="width:100%;"></div>
        <input type="text" id="ch-age" placeholder="العمر" />
        <input type="text" id="ch-death" placeholder="تاريخ الوفاة (إن وجد)" />
        <input type="text" id="ch-killer" placeholder="من قتله / ذبحه (إن وجد)" />
        <input type="text" id="ch-house" placeholder="العائلة أو المملكة التي ينتمي إليها" />
        <input type="text" id="ch-role" placeholder="منصب الشخصية" />
        <input type="text" id="ch-allies" placeholder="حلفاء الشخصية" />
        <input type="text" id="ch-enemies" placeholder="أعداء الشخصية" />
        <label><input type="checkbox" id="ch-hidden" /> إخفاء الشخصية عن القرّاء مؤقتاً</label>
        <button type="button" class="btn-primary" onclick="app.saveCharacterForm()">حفظ الشخصية</button>
      </div>
    `);

    this.renderCustomDropdown("ch-status-dropdown", [
      { value: "حي", label: "حي" },
      { value: "متوفى", label: "متوفى" },
      { value: "مجهول", label: "مجهول المصير" }
    ], "حي", val => { this._charStatusVal = val; });
  },

  saveCharacterForm() {
    const name = document.getElementById("ch-name").value.trim();
    if (!name) return alert("يرجى كتابة اسم الشخصية.");
    state.mapCharacters.push({
      id: "ch-" + Date.now(),
      name,
      status: this._charStatusVal,
      age: document.getElementById("ch-age").value.trim(),
      deathDate: document.getElementById("ch-death").value.trim(),
      killer: document.getElementById("ch-killer").value.trim(),
      house: document.getElementById("ch-house").value.trim(),
      role: document.getElementById("ch-role").value.trim(),
      allies: document.getElementById("ch-allies").value.trim(),
      enemies: document.getElementById("ch-enemies").value.trim(),
      hidden: document.getElementById("ch-hidden").checked,
      likes: [],
      comments: []
    });
    this.closeModal();
    this.refreshMapSubLists();
  },

  refreshMapSubLists() {
    document.getElementById("count-chars").textContent = state.mapCharacters.length;
    document.getElementById("count-events").textContent = state.mapEvents.length;
    document.getElementById("count-cities").textContent = state.mapCities.length;

    const visibleChars = state.mapReadOnly ? state.mapCharacters.filter(c => !c.hidden) : state.mapCharacters;
    document.getElementById("map-characters-list").innerHTML = visibleChars.map(c => `
      <div class="work-card"><div class="card-body">
        <h4>${c.name} (${c.role || "-"})</h4>
        <p style="font-size:0.86rem;">الحالة: ${c.status} | المملكة: ${c.house || "-"} | الحلفاء: ${c.allies || "-"}</p>
        ${!state.mapReadOnly ? `<button type="button" class="btn-danger-sm" onclick="app.deleteMapSubItem('characters','${c.id}')">حذف</button>` : ""}
      </div></div>
    `).join("") || `<div class="empty-state">لا توجد شخصيات مضافة بعد.</div>`;

    document.getElementById("map-events-list").innerHTML = state.mapEvents.map(e => `
      <div class="work-card"><div class="card-body">
        <h4>${e.name} (${e.subType})</h4>
        <p style="font-size:0.86rem;">الجيوش: ${e.armies || 0} | المنتصر: ${e.winner || "-"}</p>
        ${!state.mapReadOnly ? `<button type="button" class="btn-danger-sm" onclick="app.deleteMapPin('${e.id}')">حذف</button>` : ""}
      </div></div>
    `).join("") || `<div class="empty-state">لا توجد أحداث مضافة بعد.</div>`;

    document.getElementById("map-cities-list").innerHTML = state.mapCities.map(ct => `
      <div class="work-card"><div class="card-body">
        <h4>${ct.name} (${ct.subType})</h4>
        <p style="font-size:0.86rem;">${ct.desc || ""}</p>
        ${!state.mapReadOnly ? `<button type="button" class="btn-danger-sm" onclick="app.deleteMapPin('${ct.id}')">حذف</button>` : ""}
      </div></div>
    `).join("") || `<div class="empty-state">لا توجد مدن مضافة بعد.</div>`;
  },

  deleteMapSubItem(kind, id) {
    if (kind === "characters") {
      state.mapCharacters = state.mapCharacters.filter(c => c.id !== id);
    }
    this.refreshMapSubLists();
  },

  exportMapPNG() {
    const srcCanvas = document.getElementById("world-map-canvas");
    const out = document.createElement("canvas");
    out.width = srcCanvas.width;
    out.height = srcCanvas.height;
    const ctx = out.getContext("2d");
    ctx.drawImage(srcCanvas, 0, 0);

    ctx.save();
    ctx.fillStyle = "rgba(18, 69, 59, 0.88)";
    ctx.font = "bold 28px 'Aref Ruqaa', serif";
    ctx.textAlign = "left";
    ctx.fillText("منصة مَدار", 24, out.height - 22);
    ctx.restore();

    const link = document.createElement("a");
    link.download = `madar-map-${Date.now()}.png`;
    link.href = out.toDataURL("image/png");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  },

  saveMap() {
    if (!this.requireAuth()) return;
    const u = state.currentUser;
    const title = document.getElementById("map-title-input").value.trim() || "خريطة عالم جديد";
    const imageData = document.getElementById("world-map-canvas").toDataURL("image/png");
    const lore = document.getElementById("map-lore-text").value.trim();
    const spoilerMode = state.mapSpoilerVal;

    if (state.activeMapId) {
      const m = state.maps.find(x => x.id === state.activeMapId);
      if (m && m.author === u.username) {
        m.title = title;
        m.imageData = imageData;
        m.drawingData = state.mapDrawingSnapshot;
        m.lore = lore;
        m.spoilerMode = spoilerMode;
        m.pins = state.mapPins;
        m.characters = state.mapCharacters;
        m.events = state.mapEvents;
        m.cities = state.mapCities;
      }
    } else {
      if (state.maps.filter(m => m.author === u.username).length >= 3) {
        return alert("وصلت للحد الأقصى المسموح به للخرائط (3 خرائط لكل حساب).");
      }
      state.maps.unshift({
        id: "map-" + Date.now(),
        title,
        author: u.username,
        authorNick: u.nickname,
        createdAt: Date.now(),
        likes: [],
        comments: [],
        imageData,
        drawingData: state.mapDrawingSnapshot,
        lore,
        spoilerMode,
        pins: state.mapPins,
        characters: state.mapCharacters,
        events: state.mapEvents,
        cities: state.mapCities
      });
      awardXP(u.username, 15, "maps");
    }

    saveAllState();
    this.navigate("library");
  },

  // البحث الشامل
  performGlobalSearch() {
    const q = (document.getElementById("global-search-input")?.value || "").trim().toLowerCase();
    const typeF = state.searchTypeVal;
    const sortF = state.searchSortVal;
    const grid = document.getElementById("search-results-grid");

    let results = [];
    if (typeF === "all" || typeF === "books") {
      state.books.filter(b => b.title.toLowerCase().includes(q) || b.authorNick.toLowerCase().includes(q))
        .forEach(b => results.push({ title: b.title, likes: b.likes.length, date: b.createdAt, html: this.renderBookCard(b) }));
    }
    if (typeF === "all" || typeF === "articles") {
      state.articles.filter(a => a.title.toLowerCase().includes(q) || a.content.toLowerCase().includes(q))
        .forEach(a => results.push({ title: a.title, likes: a.likes.length, date: a.createdAt, html: this.renderArticleCard(a) }));
    }
    if (typeF === "all" || typeF === "maps") {
      state.maps.filter(m => m.title.toLowerCase().includes(q) || (m.lore || "").toLowerCase().includes(q))
        .forEach(m => results.push({ title: m.title, likes: m.likes.length, date: m.createdAt, html: this.renderMapCard(m) }));
    }
    if (typeF === "all" || typeF === "characters") {
      state.maps.forEach(m => (m.characters || []).filter(c => !c.hidden && c.name.toLowerCase().includes(q)).forEach(c => {
        results.push({
          title: c.name, likes: c.likes?.length || 0, date: m.createdAt,
          html: `<div class="work-card"><div class="card-body"><span class="card-top-meta">شخصية • ${m.title}</span><h3>${c.name}</h3><p>${c.role || ""}</p></div></div>`
        });
      }));
    }
    if (typeF === "all" || typeF === "events") {
      state.maps.forEach(m => (m.events || []).filter(e => e.name.toLowerCase().includes(q)).forEach(e => {
        results.push({
          title: e.name, likes: e.likes?.length || 0, date: m.createdAt,
          html: `<div class="work-card"><div class="card-body"><span class="card-top-meta">حدث • ${m.title}</span><h3>${e.name}</h3><p>${e.subType}</p></div></div>`
        });
      }));
    }
    if (typeF === "all" || typeF === "cities") {
      state.maps.forEach(m => (m.cities || []).filter(ct => ct.name.toLowerCase().includes(q)).forEach(ct => {
        results.push({
          title: ct.name, likes: ct.likes?.length || 0, date: m.createdAt,
          html: `<div class="work-card"><div class="card-body"><span class="card-top-meta">مدينة • ${m.title}</span><h3>${ct.name}</h3><p>${ct.subType}</p></div></div>`
        });
      }));
    }

    results.sort((a, b) => {
      if (sortF === "likes") return b.likes - a.likes;
      if (sortF === "alpha") return a.title.localeCompare(b.title, "ar");
      return b.date - a.date;
    });

    grid.innerHTML = results.map(r => r.html).join("") || `<div class="empty-state">لا توجد نتائج مطابقة لبحثك.</div>`;
  },

  // الذاكرة الذكية «رجّعني»
  checkSmartResume() {
    const raw = localStorage.getItem("madar_resume_state");
    if (!raw) return;
    const data = JSON.parse(raw);
    this._resumeData = data;
    const banner = document.getElementById("resume-banner");
    const textEl = document.getElementById("resume-text");
    const bar = document.getElementById("resume-timer-bar");

    if (data.type === "read") {
      textEl.textContent = `كنت تقرأ «${data.bookTitle}» — الصفحة ${data.pageIndex + 1}`;
    } else if (data.type === "draft_book") {
      textEl.textContent = `لديك مسودة كتاب غير منشورة: «${data.title}»`;
    } else if (data.type === "draft_article") {
      textEl.textContent = `لديك مسودة مقال غير منشورة: «${data.title}»`;
    }
    banner.classList.remove("hidden");

    let sec = 30;
    const timer = setInterval(() => {
      sec--;
      bar.style.width = `${(sec / 30) * 100}%`;
      if (sec <= 0) {
        clearInterval(timer);
        this.dismissResume();
      }
    }, 1000);
  },

  executeResume() {
    if (this._resumeData?.type === "read" && this._resumeData?.bookId) {
      this.openReader(this._resumeData.bookId, this._resumeData.pageIndex);
    } else if (this._resumeData?.type === "draft_book") {
      this.openCreateBookModal();
    } else if (this._resumeData?.type === "draft_article") {
      this.openCreateArticleModal();
    }
    this.dismissResume();
  },

  dismissResume() {
    document.getElementById("resume-banner").classList.add("hidden");
  },

  reportWork(type, title) {
    if (!this.requireAuth()) return;
    const reason = prompt(`اكتب سبب الإبلاغ عن (${type}: ${title}):`);
    if (!reason || !reason.trim()) return;
    state.reports.unshift({
      id: "rep-" + Date.now(),
      reporter: state.currentUser.username,
      type,
      title,
      reason: reason.trim(),
      createdAt: Date.now()
    });
    saveAllState();
    alert("تم إرسال البلاغ للإدارة بنجاح.");
  },

  async submitSupportForm(e) {
    e.preventDefault();
    if (document.getElementById("support-honeypot").value) return;
    if (Date.now() - state.lastSupportTime < 180000) {
      return alert("يرجى الانتظار 3 دقائق قبل إرسال رسالة دعم جديدة.");
    }
    if (!state.humanVerified) {
      return alert("يرجى إتمام مربع التحقق (أنا لست روبوت) أولاً.");
    }

    const msgObj = {
      name: document.getElementById("support-name").value.trim(),
      email: document.getElementById("support-email").value.trim(),
      subject: document.getElementById("support-subject").value.trim(),
      message: document.getElementById("support-message").value.trim(),
      createdAt: Date.now()
    };

    state.supportMsgs.unshift(msgObj);
    state.lastSupportTime = Date.now();
    saveAllState();

    if (db) {
      try {
        await addDoc(collection(db, "support_messages"), { ...msgObj, createdAt: serverTimestamp() });
      } catch (err) {
        console.warn("Saved locally", err);
      }
    }

    e.target.reset();
    alert("تم إرسال رسالتك إلى فريق دعم مَدار بنجاح.");
  },

  sendAdminBroadcast() {
    if (!state.currentUser || state.currentUser.email !== ADMIN_EMAIL) return;
    const target = state.adminTargetVal;
    const title = document.getElementById("admin-broadcast-title").value.trim();
    const body = document.getElementById("admin-broadcast-body").value.trim();
    if (!title || !body) return alert("يرجى كتابة عنوان ونص الرسالة.");

    state.notifications.unshift({
      id: "n-" + Date.now(),
      to: target,
      from: "إدارة مَدار",
      title,
      body,
      readBy: [],
      createdAt: Date.now()
    });
    saveAllState();
    document.getElementById("admin-broadcast-title").value = "";
    document.getElementById("admin-broadcast-body").value = "";
    alert("تم إرسال الإشعار بنجاح.");
  },

  renderAdminPanel() {
    if (!state.currentUser || state.currentUser.email !== ADMIN_EMAIL) return;
    document.getElementById("admin-support-list").innerHTML = state.supportMsgs.map(s => `
      <div class="comment-item">
        <strong>${s.subject}</strong> (${s.name} - ${s.email})
        <p>${s.message}</p>
      </div>
    `).join("") || "<p>لا توجد رسائل دعم.</p>";

    document.getElementById("admin-reports-list").innerHTML = state.reports.map(r => `
      <div class="comment-item">
        <strong>بلاغ على ${r.type}: ${r.title}</strong> (من: ${r.reporter})
        <p>${r.reason}</p>
      </div>
    `).join("") || "<p>لا توجد بلاغات.</p>";
  },

  renderGuidesAndFAQ() {
    document.getElementById("icons-guide-grid").innerHTML = ICONS_GUIDE.map(i => `
      <div class="work-card"><div class="card-body"><h3>${i.name}</h3><p>${i.desc}</p></div></div>
    `).join("");

    document.getElementById("faq-list").innerHTML = FAQ_DATA.map(([q, a]) => `
      <details class="faq-item"><summary>${q}</summary><p>${a}</p></details>
    `).join("");
  },

  openWhatsNewModal() {
    this.openModal(`
      <h2>ما أَضَفْنا في التحديث الجديد؟</h2>
      <ul style="margin:12px 18px;line-height:1.9;">
        <li>نظام الخبرة التصاعدي حتى المستوى 60 (35,000 XP) مع 9 ألقاب ملونة ولائحة المتصدرين والدوائر الثلاث الدائمة.</li>
        <li>شعار «مَدار» بخط الرقعة مع تناوب حركتي دلو الحبر والكتاب الطائر (24FPS).</li>
        <li>نافذة «موقع الأحداث» المصغرة داخل القارئ بمؤشر نابض يحدد موقع الصفحة على الخريطة.</li>
        <li>قوائم فرز وتصفية مخصصة بالكامل، وأداة قص الصور، ودعم الرسم باللمس على الجوال.</li>
      </ul>
    `);
  },

  openModal(html) {
    document.getElementById("app-modal-box").innerHTML = html;
    document.getElementById("app-modal").classList.remove("hidden");
  },

  closeModal() {
    clearInterval(this._draftTimer);
    document.getElementById("app-modal").classList.add("hidden");
  }
};

window.app = app;
document.addEventListener("DOMContentLoaded", () => app.init());
