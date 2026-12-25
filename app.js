const ADMIN_EMAIL = "maznanzih529@gmail.com";
const FEEDBACK_EMAIL = "maznh7080@gmail.com";

const UI_ICONS = {
  heart: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
  star: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  chevron: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="6 9 12 15 18 9"/></svg>`,
  google: `<svg viewBox="0 0 24 24" width="18" height="18"><path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"/></svg>`
};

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

const WORK_CATEGORIES = [
  { value: "فانتازيا ملحمية", label: "فانتازيا ملحمية" },
  { value: "عصور وسطى", label: "عصور وسطى" },
  { value: "تاريخ قديم", label: "تاريخ قديم" },
  { value: "بناء عوالم وسلالات", label: "بناء عوالم وسلالات" }
];

const I18N = {
  ar: {
    introSub: "اصنع عالمك واكتب ملحمتك",
    heroTitle: "اصنع عالمك واكتب ملحمتك",
    heroSubtitle: "منصة بناء العوالم والروايات التفاعلية والخرائط الملحمية",
    genreNotice: "تنبيه: صُممت منصة «مَدار» خصيصاً لعوالم الفانتازيا الضخمة، الملاحم التاريخية، وعوالم العصور الوسطى والقديمة؛ حيث تُبنى الممالك والسلالات وتُرسم الخرائط الكبرى.",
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
    articlesHeading: "المقالات الأدبية والتاريخية",
    encyclopediaHeading: "سجلات العوالم (الشخصيات والأحداث والمدن)"
  },
  en: {
    introSub: "Forge Your World & Write Your Epic",
    heroTitle: "Forge Your World & Write Your Epic",
    heroSubtitle: "Interactive High Fantasy Worldbuilding, Epics & Cartography Platform",
    genreNotice: "Notice: Madar is crafted specifically for high fantasy worlds, historical epics, and medieval & ancient civilizations.",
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
    articlesHeading: "Literary & Historical Articles",
    encyclopediaHeading: "World Records (Characters, Events & Cities)"
  }
};

const FAQ_DATA = [
  ["ما هي منصة مَدار؟", "منصة عربية متخصصة في بناء عوالم الفانتازيا الضخمة والملاحم التاريخية وعوالم العصور الوسطى والقديمة وربطها بخرائط تفاعلية."],
  ["كيف أستعرض تفاصيل أي كتاب أو مقال قبل القراءة؟", "اضغط على صورة الغلاف أو العنوان أو الوصف في أي بطاقة، وستنتقل لصفحة التفاصيل الكاملة التي تعرض التصنيف والنبذة والتقييم والمفضلة."],
  ["هل يمكن للزائر استكشاف العوالم بدون تسجيل؟", "نعم، يمكن لأي زائر فتح العوالم، استعراض الخرائط، الضغط على المعالم، وقراءة الفصول بحرية، ويُطلب التسجيل فقط عند التفاعل أو الإنشاء."],
  ["ما الحد الأقصى لإنشاء الأعمال لكل حساب؟", "يحق لكل حساب إنشاء 3 كتب كحد أقصى، و5 مقالات، و3 خرائط تفاعلية."],
  ["كيف أكتسب نقاط الخبرة؟", "تُحتسب الخبرة من القراءة وإتمام الكتب (+15 XP) والمقالات (+8 XP) واستكشاف الخرائط (+5 XP) والتواجد النشط (+3 XP كل 15 دقيقة)."],
  ["متى يُفتح نظام التقييم والمراجعات؟", "يُفتح تقييم الأعمال بالنجوم وكتابة المراجعات النقدية عند وصول الحساب إلى المستوى 25 فأعلى لضمان جودة التقييمات."]
];

const ICONS_GUIDE = [
  { name: "تاج العاصمة (♛)", desc: "يدل على المدن الكبرى وعواصم الممالك والإمبراطوريات." },
  { name: "مرساة الميناء (⚓)", desc: "يدل على الموانئ البحرية والثغور التجارية والأساطيل." },
  { name: "برج القلعة (♜)", desc: "يدل على الحصون والقلاع العسكرية على الحدود والجبال." },
  { name: "سيفان متقاطعان (⚔)", desc: "يدل على مواقع المعارك والحروب الكبرى بين الجيوش." },
  { name: "تاج التتويج (♔)", desc: "يدل على مواقع تتويج الملوك وانتقال العروش." },
  { name: "حلقتان متشابكتان (⚭)", desc: "يدل على المصاهرات والزواج السياسي بين السلالات." }
];

function safeReadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}

function safeWriteJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (e) {
    return false;
  }
}

function showToast(msg, isError = false) {
  const box = document.getElementById("toast-container");
  if (!box) return;
  const el = document.createElement("div");
  el.className = "toast-msg" + (isError ? " error" : "");
  el.textContent = msg;
  box.appendChild(el);
  setTimeout(() => {
    el.style.opacity = "0";
    setTimeout(() => el.remove(), 220);
  }, 1700);
}

// تحويل التاريخ الفعلي بين الهجري والميلادي بشكل مضمون على Safari و Chrome
function gregorianToHijriManual(date) {
  const jd = Math.floor((date.getTime() / 86400000) + 2440587.5);
  let l = jd - 1948440 + 10632;
  const n = Math.floor((l - 1) / 10631);
  l = l - 10631 * n + 354;
  const j = (Math.floor((10985 - l) / 5316)) * (Math.floor((50 * l) / 17719)) + (Math.floor(l / 5670)) * (Math.floor((43 * l) / 15238));
  l = l - (Math.floor((30 - j) / 15)) * (Math.floor((17719 * j) / 50)) - (Math.floor(j / 16)) * (Math.floor((15238 * j) / 43)) + 29;
  const month = Math.floor((24 * l) / 709);
  const day = l - Math.floor((709 * month) / 24);
  const year = 30 * n + j - 30;
  const hijriMonths = ["محرم", "صفر", "ربيع الأول", "ربيع الآخر", "جمادى الأولى", "جمادى الآخرة", "رجب", "شعبان", "رمضان", "شوال", "ذو القعدة", "ذو الحجة"];
  return `${day} ${hijriMonths[Math.max(0, Math.min(11, month - 1))]} ${year} هـ`;
}

function formatDate(ts) {
  const date = new Date(ts || Date.now());
  const timeStr = date.toLocaleTimeString("ar-SA", { hour: "2-digit", minute: "2-digit" });
  if (state.calendar === "hijri") {
    return `${gregorianToHijriManual(date)} • ${timeStr}`;
  }
  const gregMonths = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
  return `${date.getDate()} ${gregMonths[date.getMonth()]} ${date.getFullYear()} م • ${timeStr}`;
}

// توليد خريطة تجريبية جديدة تماماً من تأليف المنصة (بدون أي صلة برواية المستخدم)
function generateFreshDemoMapImage() {
  try {
    const c = document.createElement("canvas");
    c.width = 640;
    c.height = 400;
    const ctx = c.getContext("2d");

    ctx.fillStyle = "#e6dcc6";
    ctx.fillRect(0, 0, 640, 400);

    // بحر الزمرد الشرقي
    ctx.fillStyle = "#c3d5d0";
    ctx.beginPath();
    ctx.moveTo(410, 0);
    ctx.quadraticCurveTo(370, 180, 440, 400);
    ctx.lineTo(640, 400);
    ctx.lineTo(640, 0);
    ctx.closePath();
    ctx.fill();

    // قارة أركاديا
    ctx.fillStyle = "#d8cbb0";
    ctx.strokeStyle = "#12453b";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(60, 50);
    ctx.lineTo(350, 45);
    ctx.lineTo(395, 195);
    ctx.lineTo(360, 345);
    ctx.lineTo(80, 330);
    ctx.lineTo(45, 185);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // سلسلة جبال السحاب
    ctx.fillStyle = "#5c492e";
    [[160, 110], [182, 100], [204, 112], [225, 104]].forEach(([mx, my]) => {
      ctx.beginPath();
      ctx.moveTo(mx, my - 12);
      ctx.lineTo(mx + 10, my + 6);
      ctx.lineTo(mx - 10, my + 6);
      ctx.closePath();
      ctx.fill();
    });

    return c.toDataURL("image/jpeg", 0.72);
  } catch (e) {
    return "";
  }
}

function ensureDemoWorldsSeeded() {
  // مسح أي بيانات تجريبية سابقة مرتبطة برواية المستخدم واستبدالها بمحتوى جديد تماماً
  const oldMaps = safeReadJSON("madar_maps", []).filter(m => !m.id.includes("lunaris"));
  const oldBooks = safeReadJSON("madar_books", []).filter(b => !b.id.includes("chronicles"));
  const oldArts = safeReadJSON("madar_articles", []).filter(a => !a.id.includes("worldbuilding"));

  if (localStorage.getItem("madar_demo_v6")) return;

  const demoMapImg = generateFreshDemoMapImage();
  const demoMap = {
    id: "map-demo-arcadia",
    title: "أطلس أركاديا وسواحل بحر الزمرد",
    author: "madar_archive",
    authorNick: "ديوان مَدار الأدبي",
    category: "فانتازيا ملحمية",
    createdAt: Date.now() - 86400000 * 2,
    likes: [],
    ratings: [{ user: "system", stars: 5 }],
    reviews: [],
    comments: [],
    imageData: demoMapImg,
    drawingData: demoMapImg,
    loreGeography: "تقع أركاديا على ضفاف بحر الزمرد، وتفصلها سلسلة جبال السحاب عن سهول القمح في الجنوب.",
    loreAncestors: "تأسست رابطة المدن الحرة على يد الحكيم سامر بن طارق بعد توقيع ميثاق السلم البحري.",
    loreKingdoms: "تضم القارة إمارة الساحل الشرقي ومشيخة الجبال الشمالية، وتجمعهما طرق القوافل التجارية.",
    loreMyths: "تروي الأساطير أن منارة الزمرد القديمة تضيء تلقائياً كلما اقترب أسطول غريب من المضيق.",
    spoilerMode: "open",
    pins: [
      { id: "p-arc-1", type: "city", subType: "عاصمة", name: "حاضرة أركاديا", desc: "عاصمة الرابطة ومقر مجلس الحكماء.", scale: 110, x: 240, y: 170 },
      { id: "p-arc-2", type: "city", subType: "ميناء", name: "ثغر الزمرد", desc: "أكبر ميناء تجاري على الساحل الشرقي.", scale: 105, x: 580, y: 240 },
      { id: "p-arc-3", type: "event", subType: "تحالف", name: "ميثاق السلم البحري", desc: "توقيع معاهدة التجارة بين الإمارات الساحلية.", scale: 110, x: 410, y: 205, partnerA: "إمارة الساحل", partnerB: "مشيخة الجبال", treatyTerms: "حرية الملاحة وتبادل الحبوب" }
    ],
    characters: [
      { id: "ch-arc-1", name: "الحكيم سامر", titleAlias: "حارس المنارة", weaponOrTrait: "البصيرة الفلكية", birthplace: "ثغر الزمرد", status: "حي", age: "54", deathDate: "", killer: "", house: "رابطة المدن الحرة", role: "كبير المستشارين", allies: "بحارة الزمرد", enemies: "قراصنة المضيق", hidden: false, likes: [], comments: [] }
    ],
    events: [
      { id: "p-arc-3", type: "event", subType: "تحالف", name: "ميثاق السلم البحري", desc: "توقيع معاهدة التجارة بين الإمارات الساحلية.", partnerA: "إمارة الساحل", partnerB: "مشيخة الجبال", treatyTerms: "حرية الملاحة وتبادل الحبوب", likes: [], comments: [] }
    ],
    cities: [
      { id: "p-arc-1", type: "city", subType: "عاصمة", name: "حاضرة أركاديا", region: "الوسط", desc: "عاصمة الرابطة ومقر مجلس الحكماء.", likes: [], comments: [] },
      { id: "p-arc-2", type: "city", subType: "ميناء", name: "ثغر الزمرد", region: "الشرق", desc: "أكبر ميناء تجاري على الساحل الشرقي.", likes: [], comments: [] }
    ]
  };

  const demoBook = {
    id: "book-demo-emerald",
    title: "منارة بحر الزمرد: رحلة القوافل",
    author: "madar_archive",
    authorNick: "ديوان مَدار الأدبي",
    category: "فانتازيا ملحمية",
    summary: "رواية تتابع رحلة بحّار شاب يكتشف خريطة مفقودة تقوده عبر جبال السحاب إلى أسرار المنارة القديمة.",
    cover: demoMapImg,
    mapId: "map-demo-arcadia",
    createdAt: Date.now() - 86400000,
    likes: [],
    ratings: [{ user: "system", stars: 5 }],
    reviews: [],
    comments: [],
    pages: [
      {
        chapterTitle: "الفصل الأول: أشرعة الفجر",
        location: "ثغر الزمرد",
        pinX: 580,
        pinY: 240,
        html: "<p>مع أول خيوط الفجر فوق بحر الزمرد، كانت السفن التجارية تستعد لرفع أشرعتها البيضاء نحو المضيق الشرقي. وقف البحّار الشاب عند الرصيف الحجري يتأمل البوصلة النحاسية التي ورثها عن جده.</p>"
      },
      {
        chapterTitle: "الفصل الثاني: ميثاق الحكماء",
        location: "حاضرة أركاديا",
        pinX: 240,
        pinY: 170,
        html: "<p>في قاعة مجلس الحكماء وسط حاضرة أركاديا، نُشرت المخطوطة القديمة على الطاولة الرخامية، لتكشف عن مسار لم يسلكه أحد منذ ثلاثة قرون.</p>"
      }
    ]
  };

  const demoArticle = {
    id: "art-demo-geography",
    title: "كيف تصنع جغرافيا مقنعة لعالمك الخيالي؟",
    author: "madar_archive",
    authorNick: "ديوان مَدار الأدبي",
    category: "بناء عوالم وسلالات",
    summary: "دليل عملي لربط الأنهار والموانئ والسلاسل الجبلية بحركة التجارة ونشوء المدن الكبرى في الروايات.",
    cover: demoMapImg,
    createdAt: Date.now() - 43200000,
    likes: [],
    ratings: [{ user: "system", stars: 5 }],
    reviews: [],
    comments: [],
    content: "تنشأ الحضارات الكبرى دائماً حول مصادر المياه والممرات التجارية الآمنة. عندما ترسم خريطتك في مَدار، ابدأ بتحديد الأنهار والموانئ الطبيعية قبل توزيع القلاع والمدن."
  };

  if (!oldMaps.some(m => m.id === demoMap.id)) oldMaps.push(demoMap);
  if (!oldBooks.some(b => b.id === demoBook.id)) oldBooks.push(demoBook);
  if (!oldArts.some(a => a.id === demoArticle.id)) oldArts.push(demoArticle);

  safeWriteJSON("madar_maps", oldMaps);
  safeWriteJSON("madar_books", oldBooks);
  safeWriteJSON("madar_articles", oldArts);
  try { localStorage.setItem("madar_demo_v6", "1"); } catch (e) {}
}

ensureDemoWorldsSeeded();

const state = {
  lang: localStorage.getItem("madar_lang") || "ar",
  calendar: localStorage.getItem("madar_calendar") || "hijri",
  themeIndex: Number(localStorage.getItem("madar_theme_idx") || 0),
  themes: ["light", "dark-beige", "white-beige"],
  currentUser: safeReadJSON("madar_user", null),
  users: safeReadJSON("madar_users", []),
  books: safeReadJSON("madar_books", []),
  articles: safeReadJSON("madar_articles", []),
  maps: safeReadJSON("madar_maps", []),
  notifications: safeReadJSON("madar_notifs", []),
  reports: safeReadJSON("madar_reports", []),
  supportMsgs: safeReadJSON("madar_support", []),
  podiumTop3: safeReadJSON("madar_podium_top3", []),
  favorites: safeReadJSON("madar_favorites", { books: [], articles: [], maps: [] }),
  pageHistory: ["home"],
  currentPage: "home",
  homeSubTab: "all",
  homeFilterVal: "all",
  homeSortVal: "rating",
  articlesFilterVal: "all",
  articlesSortVal: "newest",
  encycSubTab: "all",
  encycFilterVal: "all",
  encycSortVal: "likes",
  searchTypeVal: "all",
  searchSortVal: "newest",
  favSubTab: "all",
  libSubTab: "all",
  profileSubTab: "all",
  viewingUsername: null,
  activeBookId: null,
  activePageIndex: 0,
  readerFontSize: 20,
  activeArticleId: null,
  activeArtPageIndex: 0,
  artFontSize: 20,
  activeMapId: null,
  mapReadOnly: false,
  mapTool: "brush",
  mapZoom: 1,
  mapDrawingSnapshot: "",
  mapUndoStack: [],
  pendingPinPlacement: null,
  draggingPinId: null,
  mapPins: [],
  mapCharacters: [],
  mapEvents: [],
  mapCities: [],
  mapSpoilerVal: "open",
  adminTargetVal: "all",
  humanVerified: false,
  feedbackVerified: false,
  lastSupportTime: 0,
  animToggle: false
};

function saveAllState() {
  safeWriteJSON("madar_users", state.users);
  safeWriteJSON("madar_books", state.books);
  safeWriteJSON("madar_articles", state.articles);
  safeWriteJSON("madar_maps", state.maps);
  safeWriteJSON("madar_notifs", state.notifications);
  safeWriteJSON("madar_reports", state.reports);
  safeWriteJSON("madar_support", state.supportMsgs);
  safeWriteJSON("madar_podium_top3", state.podiumTop3);
  safeWriteJSON("madar_favorites", state.favorites);
  if (state.currentUser) {
    safeWriteJSON("madar_user", state.currentUser);
  }
}

function sanitizePlainText(str) {
  return String(str || "").replace(/[^\p{L}\p{N}\s_.-]/gu, "").trim();
}

function containsSpecialOrEmoji(str) {
  return /[^\p{L}\p{N}\s_.-]/u.test(String(str || ""));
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
    xp: safeXp
  };
}

function getRatingSummary(item) {
  const list = item.ratings || [];
  if (!list.length) return { avg: 0, count: 0, colorClass: "rate-mid" };
  const sum = list.reduce((acc, r) => acc + Number(r.stars || 0), 0);
  const avg = Number((sum / list.length).toFixed(1));
  let colorClass = "rate-mid";
  if (avg < 2.5) colorClass = "rate-low";
  else if (avg >= 4.0) colorClass = "rate-high";
  return { avg, count: list.length, colorClass };
}

function renderFormattedText(raw) {
  const str = String(raw || "");
  if (/<(p|div|h2|h3|blockquote|strong|b|br)\b/i.test(str)) {
    return str;
  }
  const escaped = str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  return escaped
    .replace(/^## (.+)$/gm, "<h2>$1</h2>")
    .replace(/^### (.+)$/gm, "<h3>$1</h3>")
    .replace(/^> (.+)$/gm, "<blockquote>$1</blockquote>")
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
}

function stripHtmlTags(html) {
  const tmp = document.createElement("div");
  tmp.innerHTML = html || "";
  return tmp.textContent || tmp.innerText || "";
}

function defaultAvatarSVG(letter = "م") {
  const safeChar = (letter || "م").charAt(0);
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120'><rect width='100%' height='100%' fill='#12453b'/><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' fill='#e6dcc8' font-size='48' font-family='Tajawal'>${safeChar}</text></svg>`;
  return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}

function awardReaderXP(username, amount, onceKey = null) {
  const user = state.users.find(u => u.username === username);
  if (!user || user.xp >= 35000) return;

  if (onceKey) {
    user.earnedKeys = user.earnedKeys || [];
    if (user.earnedKeys.includes(onceKey)) return;
    user.earnedKeys.push(onceKey);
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
          id: "n-" + Date.now() + "-60",
          to: user.username,
          from: "مؤسس الموقع",
          title: "تهانينا العظيمة! لقد بلغت المستوى 60 (أسطورة مَدار)",
          body: "نبارك لك وصولك إلى قمة مَدار في لائحة المتصدرين!",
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
          body: `تهانينا! وصلت إلى المستوى ${tier.level} وحصلت على لقب (${tier.title}).`,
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

window.onFeedbackTurnstileSuccess = function (token) {
  state.feedbackVerified = Boolean(token);
};

// دالة رسم الأيقونات الهندسية والرموز الخاصة الواضحة على الخريطة
function drawCustomMapSymbol(ctx, p) {
  const sub = p.subType || p.type;
  ctx.fillStyle = "#12453b";
  ctx.strokeStyle = "#12453b";
  ctx.lineWidth = 2.4;

  // دائرة خلفية دافئة لوضوح الرمز فوق أي لون
  ctx.save();
  ctx.fillStyle = "rgba(255, 252, 245, 0.92)";
  ctx.beginPath();
  ctx.arc(0, 0, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#12453b";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();

  ctx.fillStyle = "#12453b";
  ctx.strokeStyle = "#12453b";
  ctx.font = "bold 18px serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  if (sub === "عاصمة") {
    ctx.fillText("♛", 0, 1);
  } else if (sub === "ميناء") {
    ctx.fillText("⚓", 0, 1);
  } else if (sub === "قلعة") {
    ctx.fillText("♜", 0, 1);
  } else if (sub === "مخيم عسكري") {
    // رسم خيمة هندسية واضحة
    ctx.beginPath();
    ctx.moveTo(0, -10);
    ctx.lineTo(10, 8);
    ctx.lineTo(-10, 8);
    ctx.closePath();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, -10);
    ctx.lineTo(0, 8);
    ctx.stroke();
  } else if (sub === "قرية") {
    // رسم بيتين متجاورين
    ctx.strokeRect(-8, -2, 7, 8);
    ctx.strokeRect(1, -2, 7, 8);
    ctx.beginPath();
    ctx.moveTo(-9, -2); ctx.lineTo(-4.5, -8); ctx.lineTo(0, -2);
    ctx.moveTo(0, -2); ctx.lineTo(4.5, -8); ctx.lineTo(9, -2);
    ctx.stroke();
  } else if (sub === "معركة") {
    ctx.fillStyle = "#8b1e2b";
    ctx.fillText("⚔", 0, 1);
  } else if (sub === "تتويج") {
    ctx.fillStyle = "#b58119";
    ctx.fillText("♔", 0, 1);
  } else if (sub === "زواج سياسي") {
    // حلقتان متشابكتان
    ctx.strokeStyle = "#8b1e2b";
    ctx.beginPath(); ctx.arc(-4, 0, 5, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(4, 0, 5, 0, Math.PI * 2); ctx.stroke();
  } else if (sub === "تحالف") {
    // درع هندسي
    ctx.beginPath();
    ctx.moveTo(-7, -8); ctx.lineTo(7, -8); ctx.lineTo(7, 1);
    ctx.quadraticCurveTo(0, 10, 0, 10);
    ctx.quadraticCurveTo(0, 10, -7, 1);
    ctx.closePath();
    ctx.stroke();
  } else if (sub === "كارثة") {
    ctx.fillStyle = "#8b1e2b";
    ctx.fillText("❖", 0, 1);
  } else if (p.type === "army") {
    ctx.fillText("⚑", 0, 1);
  } else {
    ctx.fillText("◈", 0, 1);
  }
}

const app = {
  _initialized: false,
  _xpInterval: null,
  _animInterval: null,
  _tempCroppedImage: "",
  _resumeData: null,
  _bookDraft: null,
  _editorPageIdx: 0,
  _editingExistingBookId: null,
  _miniMapZoom: 1,

  init() {
    if (this._initialized) return;
    this._initialized = true;

    this.applyTheme();
    this.applyLanguage();
    this.updateUserUI();
    this.initAllCustomDropdowns();
    this.renderHomeContent();
    this.selectHowToDemo(0);
    this.renderGuidesAndFAQ();
    this.checkSmartResume();
    this.startLogoAnimationsSafe();
    this.setupVisualEditorBehavior();

    this.handleHashRouting();
    window.addEventListener("hashchange", () => this.handleHashRouting());

    document.addEventListener("click", e => {
      if (!e.target.closest(".custom-select-wrap")) {
        document.querySelectorAll(".custom-select-menu").forEach(m => m.classList.remove("open"));
      }
      const modalBackdrop = document.getElementById("app-modal");
      if (modalBackdrop && !modalBackdrop.classList.contains("hidden") && e.target === modalBackdrop) {
        this.closeModal();
      }
    });

    setTimeout(() => {
      const intro = document.getElementById("intro-overlay");
      if (intro) intro.classList.add("fade-out");
      if (!localStorage.getItem("madar_hide_whatsnew_v6")) {
        this.openWhatsNewModal(false);
      }
    }, 1300);

    // مكافأة التواجد الفعلي (+3 XP كل 15 دقيقة)
    let activeSeconds = 0;
    let lastTick = Date.now();
    clearInterval(this._xpInterval);
    this._xpInterval = setInterval(() => {
      const now = Date.now();
      const delta = (now - lastTick) / 1000;
      lastTick = now;
      if (!document.hidden && delta >= 0.8 && delta <= 2.5 && state.currentUser) {
        activeSeconds += 1;
        if (activeSeconds >= 900) {
          activeSeconds = 0;
          awardReaderXP(state.currentUser.username, 3);
        }
      }
    }, 1000);
  },

  startLogoAnimationsSafe() {
    const logoEl = document.getElementById("brand-logo");
    const inkEl = document.getElementById("ink-spill-layer");
    const canvas = document.getElementById("flying-book-canvas");
    if (!logoEl || !inkEl || !canvas) return;
    const ctx = canvas.getContext("2d");

    clearInterval(this._animInterval);
    this._animInterval = setInterval(() => {
      state.animToggle = !state.animToggle;
      if (state.animToggle) {
        logoEl.classList.remove("ink-emerge");
        logoEl.classList.add("ink-erased");
        inkEl.classList.remove("spilling");
        void inkEl.offsetWidth;
        inkEl.classList.add("spilling");
        setTimeout(() => {
          logoEl.classList.remove("ink-erased");
          logoEl.classList.add("ink-emerge");
        }, 1600);
      } else {
        const interval = 1000 / 24;
        let frame = 0;
        const accentColor = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#12453b";
        const timer = setInterval(() => {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          frame++;
          if (frame > 144) {
            clearInterval(timer);
            return;
          }
          let x = 100, y = 22, wingAngle = 0.25, alpha = 1;
          if (frame <= 36) {
            const t = frame / 36;
            x = 195 - t * 95;
            y = 8 + Math.sin(t * Math.PI * 3) * 6 + t * 14;
            wingAngle = Math.sin(frame * 0.7) * 0.45;
          } else if (frame > 84) {
            const t = (frame - 84) / 60;
            x = 100 + Math.sin(t * Math.PI * 5) * 18;
            y = 22 + t * 55;
            alpha = Math.max(0, 1 - t);
          }
          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.translate(x, y);
          ctx.strokeStyle = accentColor;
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
          ctx.restore();
        }, interval);
      }
    }, 30000);
  },

  handleHashRouting() {
    const hash = decodeURIComponent(window.location.hash || "");
    if (hash.startsWith("#/@")) {
      const uname = hash.slice(3).trim();
      if (uname && state.users.some(u => u.username === uname)) {
        this.openCreatorProfile(uname);
      }
    }
  },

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
          <button type="button" class="custom-select-option ${o.value === selectedObj.value ? "selected" : ""}" data-val="${o.value}">
            ${o.label}
          </button>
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
    this.renderHomeFiltersAndSort();

    this.renderCustomDropdown("articles-filter-dropdown", [
      { value: "all", label: "جميع التصنيفات" },
      ...WORK_CATEGORIES
    ], state.articlesFilterVal, val => {
      state.articlesFilterVal = val;
      this.renderArticles();
    });

    this.renderCustomDropdown("articles-sort-dropdown", [
      { value: "newest", label: "الأحدث نشراً" },
      { value: "rating", label: "الأعلى تقييماً" },
      { value: "likes", label: "الأكثر إعجاباً" }
    ], state.articlesSortVal, val => {
      state.articlesSortVal = val;
      this.renderArticles();
    });

    this.renderCustomDropdown("search-type-dropdown", [
      { value: "all", label: "الكل" },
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
      { value: "likes", label: "الأكثر إعجاباً" },
      { value: "alpha", label: "أبجدياً" }
    ], state.searchSortVal, val => {
      state.searchSortVal = val;
      this.performGlobalSearch();
    });

    this.renderCustomDropdown("admin-target-dropdown", [
      { value: "all", label: "إرسال للجميع" },
      ...XP_TIERS.map(t => ({ value: String(t.level), label: `المستوى ${t.level} (${t.title})` }))
    ], state.adminTargetVal, val => {
      state.adminTargetVal = val;
    });
  },

  renderHomeFiltersAndSort() {
    let filterOpts = [{ value: "all", label: "جميع التصنيفات" }, ...WORK_CATEGORIES];
    let sortOpts = [];

    if (state.homeSubTab === "all" || state.homeSubTab === "books") {
      sortOpts = [
        { value: "rating", label: "الأعلى تقييماً" },
        { value: "likes", label: "الأكثر إعجاباً" },
        { value: "newest", label: "الأحدث نشراً" }
      ];
    } else if (state.homeSubTab === "maps") {
      sortOpts = [
        { value: "elements", label: "الأغنى بالمدن والأحداث" },
        { value: "rating", label: "الأعلى تقييماً" },
        { value: "newest", label: "الأحدث رسماً" }
      ];
    } else {
      filterOpts = [
        { value: "all", label: "جميع الرتب" },
        { value: "legend", label: "أساطير مَدار (Lv.60)" },
        { value: "reviewer", label: "مُقيّمو الكتب (Lv.25+)" }
      ];
      sortOpts = [
        { value: "followers", label: "الأكثر متابعين" },
        { value: "xp", label: "الأعلى مستوى وخبرة" }
      ];
    }

    state.homeFilterVal = filterOpts[0].value;
    state.homeSortVal = sortOpts[0].value;

    this.renderCustomDropdown("home-filter-dropdown", filterOpts, state.homeFilterVal, val => {
      state.homeFilterVal = val;
      this.renderHomeContent();
    });
    this.renderCustomDropdown("home-sort-dropdown", sortOpts, state.homeSortVal, val => {
      state.homeSortVal = val;
      this.renderHomeContent();
    });
  },

  navigate(pageId, pushHistory = true) {
    document.querySelectorAll(".custom-select-menu").forEach(m => m.classList.remove("open"));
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
    window.scrollTo({ top: 0, behavior: "smooth" });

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
    try { localStorage.setItem("madar_theme_idx", state.themeIndex); } catch (e) {}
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

      if (freshUser.email === ADMIN_EMAIL) adminBtn.classList.remove("hidden");
      else adminBtn.classList.add("hidden");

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
    if (!state.currentUser) this.openAuthModal("login");
    else this.openCreatorProfile(state.currentUser.username);
  },

  openAuthModal(mode = "login") {
    this.openModal(`
      <div class="auth-switch-tabs">
        <button type="button" class="pill-tab ${mode === "login" ? "active" : ""}" onclick="app.openAuthModal('login')">تسجيل الدخول</button>
        <button type="button" class="pill-tab ${mode === "register" ? "active" : ""}" onclick="app.openAuthModal('register')">إنشاء حساب جديد</button>
      </div>
      <div class="form-card" style="margin-bottom:12px;">
        <div style="display:flex;align-items:center;gap:8px;font-weight:700;">
          ${UI_ICONS.google}
          <span>الدخول السريع عبر Google</span>
        </div>
        <div style="display:flex;gap:8px;">
          <input type="email" id="quick-google-email" placeholder="أدخل بريد Google الخاص بك..." style="flex:1;" />
          <button type="button" class="btn-primary-sm" onclick="app.quickGoogleSignIn()">متابعة</button>
        </div>
      </div>
      ${mode === "login" ? `
        <div class="form-card">
          <h3>الدخول بالبريد الإلكتروني</h3>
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

  quickGoogleSignIn() {
    const email = document.getElementById("quick-google-email")?.value.trim().toLowerCase() || "";
    if (!email || !email.includes("@")) return showToast("يرجى إدخال بريد إلكتروني صحيح.", true);
    let user = state.users.find(u => u.email === email);
    if (!user) {
      const base = sanitizePlainText(email.split("@")[0]).toLowerCase() || "writer";
      const uname = state.users.some(u => u.username === base) ? `${base}_${Math.floor(100 + Math.random() * 899)}` : base;
      user = {
        username: uname,
        nickname: base,
        email,
        bio: "كاتب وباني عوالم في منصة مَدار.",
        avatar: "",
        cover: "",
        xp: 0,
        followers: [],
        grantedMilestones: [1]
      };
      state.users.push(user);
    }
    state.currentUser = user;
    saveAllState();
    this.updateUserUI();
    this.closeModal();
    showToast(`مرحباً بك يا ${user.nickname}.`);
  },

  submitLogin() {
    const email = document.getElementById("login-email")?.value.trim().toLowerCase();
    if (!email || !email.includes("@")) return showToast("يرجى إدخال بريد إلكتروني صحيح.", true);
    const found = state.users.find(u => u.email === email);
    if (!found) return showToast("لا يوجد حساب مسجل بهذا البريد.", true);
    state.currentUser = found;
    saveAllState();
    this.updateUserUI();
    this.closeModal();
    showToast("تم تسجيل الدخول بنجاح.");
  },

  suggestUsernames() {
    const email = document.getElementById("reg-email")?.value || "";
    const base = sanitizePlainText(email.split("@")[0]).toLowerCase() || "writer";
    const box = document.getElementById("username-suggestions");
    if (!box) return;
    const suggestions = [`${base}_mdr`, `${base}_epic`, `${base}2026`, `lord_${base}`];
    box.innerHTML = suggestions.map(s => `<button type="button" class="btn-sm" onclick="document.getElementById('reg-username').value='${s}'">${s}</button>`).join("");
  },

  submitRegister() {
    const email = document.getElementById("reg-email")?.value.trim().toLowerCase();
    const rawUser = document.getElementById("reg-username")?.value.trim();
    const rawNick = document.getElementById("reg-nickname")?.value.trim();

    if (!email || !email.includes("@")) return showToast("يرجى إدخال بريد إلكتروني صحيح.", true);
    if (state.users.some(u => u.email === email)) return showToast("هذا البريد مسجل بالفعل.", true);
    if (containsSpecialOrEmoji(rawUser) || containsSpecialOrEmoji(rawNick)) {
      return showToast("يُمنع استخدام الرموز الخاصة في الاسم.", true);
    }
    if (!rawUser || rawUser.length < 4) return showToast("اسم المستخدم يجب ألا يقل عن 4 أحرف.", true);
    if (state.users.some(u => u.username.toLowerCase() === rawUser.toLowerCase())) {
      return showToast("اسم المستخدم مستخدم بالفعل.", true);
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
      grantedMilestones: [1]
    };

    state.users.push(newUser);
    state.currentUser = newUser;
    saveAllState();
    this.updateUserUI();
    this.closeModal();
    showToast("تم إنشاء الحساب بنجاح.");
  },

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
      try { localStorage.setItem("madar_lang", val); } catch (e) {}
      this.applyLanguage();
      this.renderHomeFiltersAndSort();
      this.renderHomeContent();
    });

    this.renderCustomDropdown("settings-cal-dropdown", [
      { value: "hijri", label: "التقويم الهجري" },
      { value: "gregorian", label: "التقويم الميلادي" }
    ], state.calendar, val => {
      state.calendar = val;
      try { localStorage.setItem("madar_calendar", val); } catch (e) {}
      this.renderHomeContent();
      this.renderArticles();
      this.renderLibrary();
      showToast(val === "hijri" ? "تم التبديل إلى التقويم الهجري." : "تم التبديل إلى التقويم الميلادي.");
    });
  },

  logout() {
    state.currentUser = null;
    try { localStorage.removeItem("madar_user"); } catch (e) {}
    this.updateUserUI();
    this.closeModal();
    this.navigate("home");
    showToast("تم تسجيل الخروج.");
  },

  openSymbolsModal() {
    const items = MADAR_SYMBOLS.map(s => `
      <div class="work-card" style="padding:10px;text-align:center;">
        <div style="font-size:1.8rem;color:var(--accent);">${s.symbol}</div>
        <div style="font-size:0.82rem;margin:4px 0;">${s.name}</div>
        <button type="button" class="btn-primary-sm" onclick="app.copyTextSafe('${s.symbol}', this)">نسخ الرمز</button>
      </div>
    `).join("");

    this.openModal(`
      <h2>زخارف مَدار الخاصة</h2>
      <p style="font-size:0.88rem;color:var(--text-muted);margin:6px 0 12px;">انسخ أي زخرفة لتزيين فصول روايتك وعناوين مشاريعك:</p>
      <div class="cards-grid" style="grid-template-columns:repeat(auto-fill,minmax(120px,1fr));">${items}</div>
    `);
  },

  copyTextSafe(text, btnEl) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    if (btnEl) btnEl.textContent = "تم النسخ ✓";
    showToast("تم النسخ.");
  },

  openNotificationsModal() {
    if (!this.requireAuth()) return;
    const uname = state.currentUser.username;
    const myTier = String(getRankInfo(state.currentUser.xp).tierLevel);
    const mine = state.notifications.filter(n => n.to === uname || n.to === "all" || n.to === myTier);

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

  switchHomeTab(sub) {
    state.homeSubTab = sub;
    document.querySelectorAll("#home-subtabs .pill-tab").forEach(b => b.classList.toggle("active", b.dataset.sub === sub));
    this.renderHomeFiltersAndSort();
    this.renderHomeContent();
  },

  renderHomeContent() {
    const grid = document.getElementById("home-grid");
    const filter = state.homeFilterVal;
    const sort = state.homeSortVal;
    if (!grid) return;

    if (state.homeSubTab === "all") {
      let combined = [
        ...state.books.map(b => ({ kind: "books", item: b, rating: getRatingSummary(b).avg, likes: b.likes.length, date: b.createdAt })),
        ...state.articles.map(a => ({ kind: "articles", item: a, rating: getRatingSummary(a).avg, likes: a.likes.length, date: a.createdAt })),
        ...state.maps.map(m => ({ kind: "maps", item: m, rating: getRatingSummary(m).avg, likes: m.likes.length, date: m.createdAt }))
      ];
      if (filter !== "all") combined = combined.filter(x => x.item.category === filter);
      combined.sort((a, b) => {
        if (sort === "rating") return b.rating - a.rating;
        if (sort === "likes") return b.likes - a.likes;
        return b.date - a.date;
      });
      grid.innerHTML = combined.map(x => {
        if (x.kind === "books") return this.renderBookCard(x.item);
        if (x.kind === "articles") return this.renderArticleCard(x.item);
        return this.renderMapCard(x.item);
      }).join("") || `<div class="empty-state">لا توجد أعمال مطابقة للتصفية الحالية.</div>`;
    } else if (state.homeSubTab === "books") {
      let list = [...state.books];
      if (filter !== "all") list = list.filter(b => b.category === filter);
      list.sort((a, b) => {
        if (sort === "rating") return getRatingSummary(b).avg - getRatingSummary(a).avg;
        if (sort === "likes") return b.likes.length - a.likes.length;
        return b.createdAt - a.createdAt;
      });
      grid.innerHTML = list.map(b => this.renderBookCard(b)).join("") || `<div class="empty-state">لا توجد كتب في هذا التصنيف.</div>`;
    } else if (state.homeSubTab === "maps") {
      let list = [...state.maps];
      if (filter !== "all") list = list.filter(m => m.category === filter);
      list.sort((a, b) => {
        const cA = (a.cities?.length || 0) + (a.events?.length || 0) + (a.characters?.length || 0);
        const cB = (b.cities?.length || 0) + (b.events?.length || 0) + (b.characters?.length || 0);
        if (sort === "elements") return cB - cA;
        if (sort === "rating") return getRatingSummary(b).avg - getRatingSummary(a).avg;
        return b.createdAt - a.createdAt;
      });
      grid.innerHTML = list.map(m => this.renderMapCard(m)).join("") || `<div class="empty-state">لا توجد خرائط في هذا التصنيف.</div>`;
    } else {
      let list = [...state.users];
      if (filter === "legend") list = list.filter(u => getRankInfo(u.xp).level >= 60);
      if (filter === "reviewer") list = list.filter(u => getRankInfo(u.xp).level >= 25);
      list.sort((a, b) => sort === "followers" ? (b.followers?.length || 0) - (a.followers?.length || 0) : b.xp - a.xp);
      grid.innerHTML = list.map(u => {
        const rank = getRankInfo(u.xp);
        const isFollowing = state.currentUser && u.followers?.includes(state.currentUser.username);
        return `
          <div class="work-card">
            <div class="card-body">
              <div style="display:flex;align-items:center;gap:10px;">
                <img src="${u.avatar || defaultAvatarSVG(u.nickname)}" class="nav-avatar" style="width:48px;height:48px;" />
                <div>
                  <button type="button" class="author-link-btn" onclick="app.openCreatorProfile('${u.username}')">${u.nickname}</button>
                  <div><span class="rank-badge" style="background:${rank.color};">${rank.title} (المستوى ${rank.level})</span></div>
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
      }).join("") || `<div class="empty-state">لا توجد حسابات مسجلة مطابقة للتصفية بعد.</div>`;
    }
  },

  renderBookCard(b, showOwnerControls = false) {
    const liked = state.currentUser && b.likes.includes(state.currentUser.username);
    const faved = (state.favorites.books || []).includes(b.id);
    const coverImg = b.cover || defaultAvatarSVG(b.title);
    const rSum = getRatingSummary(b);
    const firstSnippet = b.summary || stripHtmlTags(b.pages[0]?.html || b.pages[0]?.text || "");

    return `
      <div class="work-card">
        <button type="button" class="card-clickable-btn" onclick="app.openWorkDetails('books','${b.id}')">
          <img src="${coverImg}" alt="${b.title}" class="card-cover-img" />
        </button>
        <div class="card-body">
          <div class="card-top-meta">
            <button type="button" class="author-link-btn" onclick="app.openCreatorProfile('${b.author}')">${b.authorNick}</button>
            <span class="category-pill">${b.category || "فانتازيا ملحمية"}</span>
          </div>
          <div class="card-date-badge">${formatDate(b.createdAt)}</div>
          <button type="button" class="card-clickable-btn" onclick="app.openWorkDetails('books','${b.id}')">
            <h3 class="card-title">${b.title}</h3>
            <p class="card-excerpt">${firstSnippet}</p>
          </button>
          <div class="card-actions">
            <button type="button" class="btn-primary-sm" onclick="app.openReader('${b.id}')">قراءة (${b.pages.length} ص)</button>
            <span class="rating-badge ${rSum.colorClass}">${rSum.avg} ★</span>
            <button type="button" class="action-chip ${liked ? "active" : ""}" onclick="app.toggleLike('books','${b.id}')">${UI_ICONS.heart} ${b.likes.length}</button>
            <button type="button" class="action-chip ${faved ? "active" : ""}" onclick="app.toggleFavorite('books','${b.id}')">${UI_ICONS.star}</button>
            ${showOwnerControls ? `
              <button type="button" class="btn-sm" onclick="app.openEditBookMetaModal('${b.id}')">تعديل</button>
              <button type="button" class="btn-danger-sm" onclick="app.confirmDeleteWork('books','${b.id}')">حذف</button>
            ` : ""}
          </div>
        </div>
      </div>
    `;
  },

  renderArticleCard(art, showOwnerControls = false) {
    const liked = state.currentUser && art.likes.includes(state.currentUser.username);
    const faved = (state.favorites.articles || []).includes(art.id);
    const coverImg = art.cover || defaultAvatarSVG("م");
    const rSum = getRatingSummary(art);

    return `
      <div class="work-card">
        <button type="button" class="card-clickable-btn" onclick="app.openWorkDetails('articles','${art.id}')">
          <img src="${coverImg}" alt="${art.title}" class="card-cover-img" />
        </button>
        <div class="card-body">
          <div class="card-top-meta">
            <button type="button" class="author-link-btn" onclick="app.openCreatorProfile('${art.author}')">${art.authorNick}</button>
            <span class="category-pill">${art.category || "تاريخ قديم"}</span>
          </div>
          <div class="card-date-badge">${formatDate(art.createdAt)}</div>
          <button type="button" class="card-clickable-btn" onclick="app.openWorkDetails('articles','${art.id}')">
            <h3 class="card-title">${art.title}</h3>
            <p class="card-excerpt">${art.summary || stripHtmlTags(art.content)}</p>
          </button>
          <div class="card-actions">
            <button type="button" class="btn-primary-sm" onclick="app.openArticleFullPage('${art.id}')">قراءة المقال</button>
            <span class="rating-badge ${rSum.colorClass}">${rSum.avg} ★</span>
            <button type="button" class="action-chip ${liked ? "active" : ""}" onclick="app.toggleLike('articles','${art.id}')">${UI_ICONS.heart} ${art.likes.length}</button>
            <button type="button" class="action-chip ${faved ? "active" : ""}" onclick="app.toggleFavorite('articles','${art.id}')">${UI_ICONS.star}</button>
            ${showOwnerControls ? `<button type="button" class="btn-danger-sm" onclick="app.confirmDeleteWork('articles','${art.id}')">حذف</button>` : ""}
          </div>
        </div>
      </div>
    `;
  },

  renderMapCard(m, showOwnerControls = false) {
    const liked = state.currentUser && m.likes.includes(state.currentUser.username);
    const faved = (state.favorites.maps || []).includes(m.id);
    const coverImg = m.imageData || defaultAvatarSVG("خ");
    const rSum = getRatingSummary(m);

    return `
      <div class="work-card">
        <button type="button" class="card-clickable-btn" onclick="app.openWorkDetails('maps','${m.id}')">
          <img src="${coverImg}" alt="${m.title}" class="card-cover-img" />
        </button>
        <div class="card-body">
          <div class="card-top-meta">
            <button type="button" class="author-link-btn" onclick="app.openCreatorProfile('${m.author}')">${m.authorNick}</button>
            <span class="category-pill">${m.category || "بناء عوالم وسلالات"}</span>
          </div>
          <div class="card-date-badge">${formatDate(m.createdAt)}</div>
          <button type="button" class="card-clickable-btn" onclick="app.openWorkDetails('maps','${m.id}')">
            <h3 class="card-title">${m.title}</h3>
            <p class="card-excerpt">${m.loreGeography || "خريطة عالم تفاعلية."}</p>
          </button>
          <div class="card-actions">
            <button type="button" class="btn-primary-sm" onclick="app.openMapStudio('${m.id}')">استعراض الخريطة</button>
            <span class="rating-badge ${rSum.colorClass}">${rSum.avg} ★</span>
            <button type="button" class="action-chip ${liked ? "active" : ""}" onclick="app.toggleLike('maps','${m.id}')">${UI_ICONS.heart} ${m.likes.length}</button>
            <button type="button" class="action-chip ${faved ? "active" : ""}" onclick="app.toggleFavorite('maps','${m.id}')">${UI_ICONS.star}</button>
            ${showOwnerControls ? `<button type="button" class="btn-danger-sm" onclick="app.confirmDeleteWork('maps','${m.id}')">حذف</button>` : ""}
          </div>
        </div>
      </div>
    `;
  },

  openWorkDetails(kind, id) {
    const item = (state[kind] || []).find(x => x.id === id);
    if (!item) return;
    this.navigate("work-details");

    const liked = state.currentUser && item.likes.includes(state.currentUser.username);
    const faved = (state.favorites[kind] || []).includes(item.id);
    const rSum = getRatingSummary(item);
    const userLevel = state.currentUser ? getRankInfo(state.currentUser.xp).level : 0;
    const canRateAndReview = userLevel >= 25;

    const myPrevRating = state.currentUser
      ? (item.ratings || []).find(r => r.user === state.currentUser.username)?.stars || 0
      : 0;

    const startActionBtn = kind === "books"
      ? `<button type="button" class="btn-primary" onclick="app.openReader('${item.id}')">ابدأ القراءة (${item.pages.length} صفحات)</button>`
      : kind === "articles"
      ? `<button type="button" class="btn-primary" onclick="app.openArticleFullPage('${item.id}')">قراءة المقال كاملاً</button>`
      : `<button type="button" class="btn-primary" onclick="app.openMapStudio('${item.id}')">فتح الخريطة التفاعلية</button>`;

    const box = document.getElementById("work-details-container");
    box.innerHTML = `
      <div class="details-hero-card">
        <img src="${item.cover || item.imageData || defaultAvatarSVG(item.title)}" alt="${item.title}" class="details-banner" />
        <div class="details-content">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <span class="category-pill">التصنيف: ${item.category || "فانتازيا ملحمية"}</span>
            <span style="font-size:0.85rem;color:var(--text-muted);">${formatDate(item.createdAt)}</span>
          </div>

          <h1 style="font-family:'Amiri',serif;font-size:1.85rem;">${item.title}</h1>
          <div>
            <span>بقلم: </span>
            <button type="button" class="author-link-btn" onclick="app.openCreatorProfile('${item.author}')">${item.authorNick}</button>
          </div>

          <p style="line-height:1.9;color:var(--text-main);">${item.summary || item.loreGeography || stripHtmlTags(item.content) || ""}</p>

          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding-top:10px;border-top:1px solid var(--border-color);">
            ${startActionBtn}
            <span class="rating-badge ${rSum.colorClass}">${rSum.avg} / 5 ★ (${rSum.count} تقييم)</span>
            <button type="button" class="action-chip ${liked ? "active" : ""}" onclick="app.handleDetailsLike('${kind}','${item.id}')">${UI_ICONS.heart} ${item.likes.length}</button>
            <button type="button" class="action-chip ${faved ? "active" : ""}" onclick="app.handleDetailsFav('${kind}','${item.id}')">${UI_ICONS.star} ${faved ? "في المفضلة" : "أضف للمفضلة"}</button>
            <button type="button" class="action-chip" onclick="app.openReportModal('${kind}','${item.title.replace(/'/g, "")}')">إبلاغ</button>
          </div>

          <div class="form-card" style="margin-top:12px;">
            <h4>التقييمات والمراجعات النقدية</h4>
            ${canRateAndReview ? `
              <p style="font-size:0.85rem;color:var(--text-muted);">اختر تقييمك من 5 نجوم:</p>
              <div class="star-picker">
                ${[1, 2, 3, 4, 5].map(num => `
                  <button type="button" class="star-pick-btn ${myPrevRating >= num ? "active" : ""}" onclick="app.rateWork('${kind}','${item.id}',${num})">${num}★</button>
                `).join("")}
              </div>
              <div style="display:flex;gap:8px;margin-top:8px;">
                <input type="text" id="work-review-input" placeholder="اكتب مراجعتك الأدبية المفصلة..." style="flex:1;" />
                <button type="button" class="btn-primary-sm" onclick="app.submitWorkReview('${kind}','${item.id}')">نشر المراجعة</button>
              </div>
            ` : `
              <p style="font-size:0.86rem;color:var(--text-muted);padding:8px;border-radius:8px;background:var(--bg-main);">
                تقييم الأعمال بالنجوم وكتابة المراجعات متاح حصرياً عند وصولك إلى المستوى 25 (مستواك الحالي: ${userLevel}).
              </p>
            `}

            <div style="margin-top:8px;">
              ${(item.reviews || []).map(rev => `
                <div class="comment-item">
                  <strong>${rev.authorNick}</strong> <span class="creator-tag">مُقيّم Lv.${rev.level}</span>
                  <p>${rev.text}</p>
                </div>
              `).join("") || `<p style="font-size:0.85rem;color:var(--text-muted);">لا توجد مراجعات نقدية بعد.</p>`}
            </div>
          </div>
        </div>
      </div>
    `;
  },

  handleDetailsLike(kind, id) {
    if (!this.requireAuth()) return;
    this.toggleLike(kind, id);
    this.openWorkDetails(kind, id);
  },

  handleDetailsFav(kind, id) {
    if (!this.requireAuth()) return;
    this.toggleFavorite(kind, id);
    this.openWorkDetails(kind, id);
  },

  rateWork(kind, id, stars) {
    if (!this.requireAuth()) return;
    const lvl = getRankInfo(state.currentUser.xp).level;
    if (lvl < 25) return showToast("التقييم متاح لأصحاب المستوى 25 فأعلى.", true);

    const item = (state[kind] || []).find(x => x.id === id);
    if (!item) return;
    item.ratings = item.ratings || [];
    const existing = item.ratings.find(r => r.user === state.currentUser.username);
    if (existing) existing.stars = stars;
    else item.ratings.push({ user: state.currentUser.username, stars });
    saveAllState();
    showToast(`تم تسجيل التقييم (${stars} نجوم).`);
    this.openWorkDetails(kind, id);
  },

  submitWorkReview(kind, id) {
    if (!this.requireAuth()) return;
    const lvl = getRankInfo(state.currentUser.xp).level;
    if (lvl < 25) return showToast("المراجعات متاحة للمستوى 25 فأعلى.", true);
    const text = document.getElementById("work-review-input")?.value.trim();
    if (!text) return;
    const item = (state[kind] || []).find(x => x.id === id);
    item.reviews = item.reviews || [];
    item.reviews.unshift({
      author: state.currentUser.username,
      authorNick: state.currentUser.nickname,
      level: lvl,
      text
    });
    saveAllState();
    showToast("تم نشر المراجعة.");
    this.openWorkDetails(kind, id);
  },

  renderArticles() {
    const grid = document.getElementById("articles-grid");
    let list = [...state.articles];
    if (state.articlesFilterVal !== "all") {
      list = list.filter(a => a.category === state.articlesFilterVal);
    }
    list.sort((a, b) => {
      if (state.articlesSortVal === "rating") return getRatingSummary(b).avg - getRatingSummary(a).avg;
      if (state.articlesSortVal === "likes") return b.likes.length - a.likes.length;
      return b.createdAt - a.createdAt;
    });
    grid.innerHTML = list.map(art => this.renderArticleCard(art)).join("") || `<div class="empty-state">لا توجد مقالات في هذا التصنيف.</div>`;
  },

  openArticleFullPage(artId, pageIdx = 0) {
    const art = state.articles.find(a => a.id === artId);
    if (!art) return;
    state.activeArticleId = artId;

    const chunks = [];
    const fullText = art.content || "";
    for (let i = 0; i < fullText.length; i += 1400) {
      chunks.push(fullText.slice(i, i + 1400));
    }
    if (chunks.length === 0) chunks.push("");
    art._pages = chunks;

    state.activeArtPageIndex = Math.max(0, Math.min(pageIdx, chunks.length - 1));
    this.navigate("article-reader");
    this.renderArticleReaderPage();
    this.renderCommentsBox("articles", art.id, "article-comments-section", "منشئ المقال");

    if (state.currentUser) {
      awardReaderXP(state.currentUser.username, 8, `read_art_${art.id}`);
    }
  },

  renderArticleReaderPage() {
    const art = state.articles.find(a => a.id === state.activeArticleId);
    if (!art) return;
    const pages = art._pages || [art.content];
    const total = pages.length;
    const idx = state.activeArtPageIndex;
    const pct = Math.round(((idx + 1) / total) * 100);

    document.getElementById("art-reader-title").textContent = art.title;
    document.getElementById("art-reader-indicator").textContent = `الصفحة ${idx + 1} من ${total} (${pct}%)`;
    document.getElementById("art-reader-progress").style.width = `${pct}%`;

    const paper = document.getElementById("article-reader-paper");
    paper.style.fontSize = state.artFontSize + "px";
    document.getElementById("art-reader-content").innerHTML = renderFormattedText(pages[idx] || "");
  },

  turnArticlePage(delta) {
    const art = state.articles.find(a => a.id === state.activeArticleId);
    if (!art) return;
    const total = (art._pages || [art.content]).length;
    state.activeArtPageIndex = Math.max(0, Math.min(total - 1, state.activeArtPageIndex + delta));
    this.renderArticleReaderPage();
  },

  changeArticleFont(delta) {
    state.artFontSize = Math.max(15, Math.min(30, state.artFontSize + delta));
    this.renderArticleReaderPage();
  },

  // إعداد المحرر البصري المباشر بحيث يعود للنص العادي تلقائياً عند النزول لسطر جديد (Enter)
  setupVisualEditorBehavior() {
    const editor = document.getElementById("visual-page-editor");
    if (!editor) return;

    editor.addEventListener("keydown", e => {
      if (e.key === "Enter") {
        setTimeout(() => {
          try {
            document.execCommand("formatBlock", false, "p");
            if (document.queryCommandState("bold")) {
              document.execCommand("bold", false, null);
            }
          } catch (err) {}
          this.syncCurrentEditorPage();
        }, 10);
      }
    });

    editor.addEventListener("input", () => {
      this.syncCurrentEditorPage();
    });
  },

  applyVisualFormat(fmt) {
    const editor = document.getElementById("visual-page-editor");
    if (!editor) return;
    editor.focus();
    try {
      if (fmt === "h2") document.execCommand("formatBlock", false, "h2");
      else if (fmt === "h3") document.execCommand("formatBlock", false, "h3");
      else if (fmt === "quote") document.execCommand("formatBlock", false, "blockquote");
      else if (fmt === "bold") document.execCommand("bold", false, null);
      else document.execCommand("formatBlock", false, "p");
    } catch (e) {}
    this.syncCurrentEditorPage();
  },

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

    let filterOpts = [{ value: "all", label: "الكل" }];
    if (state.encycSubTab === "characters") {
      filterOpts = [{ value: "all", label: "جميع الحالات" }, { value: "حي", label: "أحياء" }, { value: "متوفى", label: "متوفون" }, { value: "مجهول", label: "مجهولو المصير" }];
    } else if (state.encycSubTab === "events") {
      filterOpts = [{ value: "all", label: "جميع الأحداث" }, { value: "معركة", label: "معركة" }, { value: "تحالف", label: "تحالف" }, { value: "زواج سياسي", label: "زواج سياسي" }, { value: "تتويج", label: "تتويج" }, { value: "كارثة", label: "كارثة / سقوط" }];
    } else if (state.encycSubTab === "cities") {
      filterOpts = [{ value: "all", label: "جميع المدن" }, { value: "عاصمة", label: "عاصمة" }, { value: "قرية", label: "قرية" }, { value: "ميناء", label: "ميناء" }, { value: "مخيم عسكري", label: "مخيم عسكري" }, { value: "قلعة", label: "قلعة وحصن" }];
    }

    const sortOpts = [
      { value: "likes", label: "الأكثر إعجاباً" },
      { value: "alpha", label: "أبجدياً" }
    ];
    state.encycSortVal = "likes";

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
    let items = [];

    state.maps.forEach(m => {
      if (state.encycSubTab === "all" || state.encycSubTab === "characters") {
        (m.characters || []).filter(c => !c.hidden).forEach(c => {
          if (state.encycFilterVal === "all" || c.status === state.encycFilterVal) {
            items.push({
              kind: "characters", mapId: m.id, mapTitle: m.title, id: c.id, name: c.name,
              sub: c.status, desc: `${c.titleAlias ? `اللقب: ${c.titleAlias} • ` : ""}الانتماء: ${c.house || "-"} • المنصب: ${c.role || "-"}`, likes: c.likes || []
            });
          }
        });
      }
      if (state.encycSubTab === "all" || state.encycSubTab === "events") {
        (m.events || []).forEach(e => {
          if (state.encycFilterVal === "all" || e.subType === state.encycFilterVal) {
            const summary = e.subType === "زواج سياسي"
              ? `الطرفان: ${e.partnerA || "-"} و ${e.partnerB || "-"}`
              : e.subType === "تتويج"
              ? `المتوَّج: ${e.crownedPerson || "-"} • التاج: ${e.crownTitle || "-"}`
              : `الجيوش: ${e.armies || 0} • المنتصر: ${e.winner || "-"}`;
            items.push({
              kind: "events", mapId: m.id, mapTitle: m.title, id: e.id, name: e.name,
              sub: e.subType, desc: summary, likes: e.likes || []
            });
          }
        });
      }
      if (state.encycSubTab === "all" || state.encycSubTab === "cities") {
        (m.cities || []).forEach(ct => {
          if (state.encycFilterVal === "all" || ct.subType === state.encycFilterVal) {
            items.push({
              kind: "cities", mapId: m.id, mapTitle: m.title, id: ct.id, name: ct.name,
              sub: ct.subType, desc: ct.desc || "", likes: ct.likes || []
            });
          }
        });
      }
    });

    items.sort((a, b) => state.encycSortVal === "likes" ? b.likes.length - a.likes.length : a.name.localeCompare(b.name, "ar"));

    grid.innerHTML = items.map(it => {
      const isLiked = uname && it.likes.includes(uname);
      return `
        <div class="work-card">
          <div class="card-body">
            <div class="card-top-meta"><span>عالم: ${it.mapTitle}</span><span class="category-pill">${it.sub}</span></div>
            <h3 class="card-title">${it.name}</h3>
            <p class="card-excerpt">${it.desc}</p>
            <div class="card-actions">
              <button type="button" class="action-chip ${isLiked ? "active" : ""}" onclick="app.toggleEncycLike('${it.mapId}','${it.kind}','${it.id}')">${UI_ICONS.heart} ${it.likes.length}</button>
              <button type="button" class="btn-sm" onclick="app.openEncycDetails('${it.mapId}','${it.kind}','${it.id}')">التفاصيل والتعليقات</button>
            </div>
          </div>
        </div>
      `;
    }).join("") || `<div class="empty-state">لا توجد سجلات مطابقة حالياً.</div>`;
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

    let detailsHTML = "";
    if (kind === "characters") {
      detailsHTML = `
        <p><strong>الحالة:</strong> ${item.status} ${item.age ? `| <strong>العمر:</strong> ${item.age}` : ""}</p>
        ${item.titleAlias ? `<p><strong>اللقب:</strong> ${item.titleAlias}</p>` : ""}
        ${item.birthplace ? `<p><strong>مكان الميلاد:</strong> ${item.birthplace}</p>` : ""}
        ${item.weaponOrTrait ? `<p><strong>السلاح أو الميزة:</strong> ${item.weaponOrTrait}</p>` : ""}
        ${item.status === "متوفى" ? `<p><strong>تاريخ الوفاة:</strong> ${item.deathDate || "-"} | <strong>القاتل (إن وُجد):</strong> ${item.killer || "-"}</p>` : ""}
        ${item.house ? `<p><strong>العائلة أو المملكة:</strong> ${item.house}</p>` : ""}
        ${item.role ? `<p><strong>المنصب:</strong> ${item.role}</p>` : ""}
        ${item.allies ? `<p><strong>الحلفاء:</strong> ${item.allies}</p>` : ""}
        ${item.enemies ? `<p><strong>الأعداء:</strong> ${item.enemies}</p>` : ""}
      `;
    } else if (kind === "events") {
      if (item.subType === "زواج سياسي") {
        detailsHTML = `<p><strong>النوع:</strong> زواج سياسي</p><p><strong>الطرفان / السلالتان:</strong> ${item.partnerA || "-"} و ${item.partnerB || "-"}</p><p><strong>هدف المصاهرة:</strong> ${item.treatyTerms || "-"}</p><p>${item.desc || ""}</p>`;
      } else if (item.subType === "تتويج") {
        detailsHTML = `<p><strong>النوع:</strong> تتويج ملكي</p><p><strong>الشخصية المتوَّجة:</strong> ${item.crownedPerson || "-"} | <strong>التاج / المملكة:</strong> ${item.crownTitle || "-"}</p><p>${item.desc || ""}</p>`;
      } else if (item.subType === "تحالف") {
        detailsHTML = `<p><strong>النوع:</strong> تحالف</p><p><strong>أطراف التحالف:</strong> ${item.partnerA || "-"} و ${item.partnerB || "-"}</p><p><strong>بنود التحالف:</strong> ${item.treatyTerms || "-"}</p><p>${item.desc || ""}</p>`;
      } else {
        detailsHTML = `<p><strong>النوع:</strong> ${item.subType} | <strong>الجيوش:</strong> ${item.armies || 0} | <strong>المنتصر:</strong> ${item.winner || "-"}</p><p>${item.desc || ""}</p>`;
      }
    } else {
      detailsHTML = `<p><strong>التصنيف:</strong> ${item.subType}</p><p>${item.desc || ""}</p>`;
    }

    this.openModal(`
      <h2>${item.name}</h2>
      <div style="margin:10px 0;line-height:1.8;">${detailsHTML}</div>
      <hr style="margin:12px 0;border-color:var(--border-color);" />
      <h4>التعليقات (${item.comments.length})</h4>
      <div style="margin:8px 0;">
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

  renderLeaderboard() {
    const podiumBox = document.getElementById("podium-circles");
    const listBox = document.getElementById("leaderboard-list");

    podiumBox.innerHTML = [0, 1, 2].map(idx => {
      const uname = state.podiumTop3[idx];
      const u = state.users.find(x => x.username === uname);
      return `
        <div class="podium-circle-card">
          <div class="podium-avatar-ring ${idx === 0 ? "rank-1" : ""}">
            ${u ? `<img src="${u.avatar || defaultAvatarSVG(u.nickname)}" alt="${u.nickname}" />` : `<span>#${idx + 1}</span>`}
          </div>
          <strong>${u ? u.nickname : "مقعد شاغر"}</strong>
          <span style="font-size:0.8rem;color:var(--gold);">${u ? "أسطورة مَدار (المستوى 60)" : "بانتظار أول الواصلين"}</span>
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
        <div class="lb-row ${isMe ? "highlight-me" : ""}">
          <div style="display:flex;align-items:center;gap:10px;">
            <strong>#${rankNum}</strong>
            <button type="button" class="author-link-btn" onclick="app.openCreatorProfile('${u.username}')">${u.nickname}</button>
            <span class="rank-badge" style="background:${r.color};">${r.title}</span>
          </div>
          <span>المستوى ${r.level} (${u.xp} XP)</span>
        </div>
      `;
    }).join("") || `<div class="empty-state">لا يوجد متنافسون في اللائحة بعد. ابدأ القراءة والتفاعل لتتصدر.</div>`;
  },

  switchFavTab(tab) {
    state.favSubTab = tab;
    document.querySelectorAll("[data-fav]").forEach(b => b.classList.toggle("active", b.dataset.fav === tab));
    this.renderFavorites();
  },

  renderFavorites() {
    const grid = document.getElementById("favorites-grid");
    const fBooks = state.books.filter(b => (state.favorites.books || []).includes(b.id));
    const fArts = state.articles.filter(a => (state.favorites.articles || []).includes(a.id));
    const fMaps = state.maps.filter(m => (state.favorites.maps || []).includes(m.id));

    if (state.favSubTab === "all") {
      const all = [
        ...fBooks.map(b => this.renderBookCard(b)),
        ...fArts.map(a => this.renderArticleCard(a)),
        ...fMaps.map(m => this.renderMapCard(m))
      ];
      grid.innerHTML = all.join("") || `<div class="empty-state">قائمة المفضلة فارغة حالياً.</div>`;
    } else if (state.favSubTab === "books") {
      grid.innerHTML = fBooks.map(b => this.renderBookCard(b)).join("") || `<div class="empty-state">لا توجد كتب في المفضلة.</div>`;
    } else if (state.favSubTab === "articles") {
      grid.innerHTML = fArts.map(a => this.renderArticleCard(a)).join("") || `<div class="empty-state">لا توجد مقالات في المفضلة.</div>`;
    } else {
      grid.innerHTML = fMaps.map(m => this.renderMapCard(m)).join("") || `<div class="empty-state">لا توجد خرائط في المفضلة.</div>`;
    }
  },

  toggleFavorite(kind, id) {
    if (!this.requireAuth()) return;
    state.favorites[kind] = state.favorites[kind] || [];
    const arr = state.favorites[kind];
    const idx = arr.indexOf(id);
    if (idx >= 0) {
      arr.splice(idx, 1);
      showToast("أُزيل من المفضلة.");
    } else {
      arr.push(id);
      showToast("أُضيف إلى المفضلة.");
    }
    saveAllState();
    if (state.currentPage === "home") this.renderHomeContent();
    if (state.currentPage === "articles") this.renderArticles();
    if (state.currentPage === "favorites") this.renderFavorites();
  },

  switchLibraryTab(tab) {
    state.libSubTab = tab;
    document.querySelectorAll("[data-lib]").forEach(b => b.classList.toggle("active", b.dataset.lib === tab));
    this.renderLibrary();
  },

  renderLibrary() {
    if (!state.currentUser) {
      document.getElementById("library-grid").innerHTML = `<div class="empty-state">يرجى تسجيل الدخول لإدارة مكتبتك وأعمالك.</div>`;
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
    // عرض المستوى الحالي فقط بدون سقف 60 /
    document.getElementById("lib-level-text").textContent = `المستوى ${r.level}`;
    document.getElementById("lib-xp-fill").style.width = `${Math.min(100, (u.xp / 35000) * 100)}%`;
    document.getElementById("lib-xp-current").textContent = `${u.xp} XP`;
    document.getElementById("lib-limits-summary").textContent = `الكتب: ${myBooks.length}/3 • المقالات: ${myArticles.length}/5 • الخرائط: ${myMaps.length}/3`;

    const grid = document.getElementById("library-grid");
    if (state.libSubTab === "all") {
      const all = [
        ...myBooks.map(b => this.renderBookCard(b, true)),
        ...myArticles.map(a => this.renderArticleCard(a, true)),
        ...myMaps.map(m => this.renderMapCard(m, true))
      ];
      grid.innerHTML = all.join("") || `<div class="empty-state">لم تنشر أي عمل بعد. اضغط على «+ إنشاء جديد» للبدء.</div>`;
    } else if (state.libSubTab === "books") {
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
        <button type="button" class="btn-primary" ${bCount >= 3 ? "disabled" : ""} onclick="app.openCreateBookSetupModal()">
          إنشاء كتاب جديد (${bCount}/3)
        </button>
        <button type="button" class="btn-primary" ${aCount >= 5 ? "disabled" : ""} onclick="app.openCreateArticleModal()">
          كتابة مقال جديد (${aCount}/5)
        </button>
        <button type="button" class="btn-primary" ${mCount >= 3 ? "disabled" : ""} onclick="app.closeModal();app.openMapStudio(null)">
          رسم خريطة عالم جديدة (${mCount}/3)
        </button>
      </div>
    `);
  },

  // الخطوة ١ من إنشاء الكتاب: إدخال البيانات الأساسية ثم الانتقال لمحرر الصفحات
  openCreateBookSetupModal() {
    const u = state.currentUser;
    if (state.books.filter(b => b.author === u.username).length >= 3) {
      return showToast("بلغت الحد الأقصى للكتب (3 كتب).", true);
    }
    const myMaps = state.maps.filter(m => m.author === u.username);
    const mapOptions = [
      { value: "", label: "بدون خريطة حالياً (يمكن الربط لاحقاً)" },
      ...myMaps.map(m => ({ value: m.id, label: m.title }))
    ];

    this._selectedBookMapId = myMaps[0]?.id || "";
    this._selectedBookCat = WORK_CATEGORIES[0].value;
    this._tempCroppedImage = "";

    this.openModal(`
      <h2>بيانات الكتاب الجديد</h2>
      <div class="form-card" style="margin-top:10px;">
        <input type="text" id="setup-book-title" placeholder="عنوان الكتاب (مطلوب)" />
        <label>التصنيف الأدبي:</label>
        <div id="setup-book-cat-dropdown" class="custom-select-wrap" style="width:100%;"></div>
        <textarea id="setup-book-summary" rows="3" placeholder="نبذة مختصرة عن الكتاب وعالمه..."></textarea>
        <label>غلاف / صورة رمزية للكتاب:</label>
        <input type="file" accept="image/*" onchange="app.handleImageCropUpload(event, 'bookCover')" />
        <label>الخريطة المرتبطة بالكتاب:</label>
        <div id="setup-book-map-dropdown" class="custom-select-wrap" style="width:100%;"></div>
        <button type="button" class="btn-primary" onclick="app.startBookPagesEditor()">ابدأ كتابة الصفحات</button>
      </div>
    `);

    this.renderCustomDropdown("setup-book-cat-dropdown", WORK_CATEGORIES, this._selectedBookCat, val => { this._selectedBookCat = val; });
    this.renderCustomDropdown("setup-book-map-dropdown", mapOptions, this._selectedBookMapId, val => { this._selectedBookMapId = val; });
  },

  startBookPagesEditor() {
    const title = document.getElementById("setup-book-title")?.value.trim();
    if (!title) return showToast("يرجى إدخال عنوان الكتاب أولاً.", true);

    const summary = document.getElementById("setup-book-summary")?.value.trim() || "";
    this._editingExistingBookId = null;
    this._bookDraft = {
      title,
      category: this._selectedBookCat,
      summary,
      cover: this._tempCroppedImage || "",
      mapId: this._selectedBookMapId || "",
      pages: [{ chapterTitle: "", location: "", pinX: null, pinY: null, html: "" }]
    };
    this._editorPageIdx = 0;

    this.closeModal();
    this.navigate("book-editor");
    this.renderBookEditorPage();
  },

  openBookEditorForExisting() {
    const book = state.books.find(b => b.id === state.activeBookId);
    if (!book || !state.currentUser || book.author !== state.currentUser.username) return;

    this._editingExistingBookId = book.id;
    this._bookDraft = {
      title: book.title,
      category: book.category,
      summary: book.summary,
      cover: book.cover,
      mapId: book.mapId,
      pages: JSON.parse(JSON.stringify(book.pages)).map(p => ({
        chapterTitle: p.chapterTitle || "",
        location: p.location || "",
        pinX: p.pinX ?? null,
        pinY: p.pinY ?? null,
        html: p.html || renderFormattedText(p.text || "")
      }))
    };
    this._editorPageIdx = state.activePageIndex || 0;
    this.navigate("book-editor");
    this.renderBookEditorPage();
  },

  openEditBookMetaModal(bookId) {
    const book = state.books.find(b => b.id === bookId);
    if (!book) return;
    const myMaps = state.maps.filter(m => m.author === state.currentUser.username);
    const mapOptions = [
      { value: "", label: "بدون خريطة" },
      ...myMaps.map(m => ({ value: m.id, label: m.title }))
    ];
    this._selectedBookMapId = book.mapId || "";
    this._selectedBookCat = book.category || WORK_CATEGORIES[0].value;
    this._tempCroppedImage = book.cover || "";

    this.openModal(`
      <h2>تعديل الكتاب</h2>
      <div class="form-card" style="margin-top:10px;">
        <input type="text" id="edit-book-title" value="${book.title}" placeholder="عنوان الكتاب" />
        <div id="edit-book-cat-dropdown" class="custom-select-wrap" style="width:100%;"></div>
        <textarea id="edit-book-summary" rows="3" placeholder="النبذة...">${book.summary || ""}</textarea>
        <label>تغيير الغلاف:</label>
        <input type="file" accept="image/*" onchange="app.handleImageCropUpload(event, 'bookCover')" />
        <label>الخريطة المرتبطة:</label>
        <div id="edit-book-map-dropdown" class="custom-select-wrap" style="width:100%;"></div>
        <div style="display:flex;gap:8px;">
          <button type="button" class="btn-primary" style="flex:1;" onclick="app.saveBookMetaEdits('${book.id}')">حفظ البيانات</button>
          <button type="button" class="btn-outline" onclick="app.closeModal();app.activeBookId='${book.id}';app.openBookEditorForExisting()">تحرير الصفحات</button>
        </div>
      </div>
    `);

    this.renderCustomDropdown("edit-book-cat-dropdown", WORK_CATEGORIES, this._selectedBookCat, val => { this._selectedBookCat = val; });
    this.renderCustomDropdown("edit-book-map-dropdown", mapOptions, this._selectedBookMapId, val => { this._selectedBookMapId = val; });
  },

  saveBookMetaEdits(bookId) {
    const book = state.books.find(b => b.id === bookId);
    if (!book) return;
    const title = document.getElementById("edit-book-title")?.value.trim();
    if (!title) return showToast("العنوان مطلوب.", true);
    book.title = title;
    book.category = this._selectedBookCat;
    book.summary = document.getElementById("edit-book-summary")?.value.trim() || "";
    book.mapId = this._selectedBookMapId;
    if (this._tempCroppedImage) book.cover = this._tempCroppedImage;
    saveAllState();
    this.closeModal();
    this.renderLibrary();
    showToast("تم تحديث بيانات الكتاب.");
  },

  renderBookEditorPage() {
    if (!this._bookDraft) return;
    document.getElementById("editor-book-heading").textContent = this._bookDraft.title;

    const pillsBox = document.getElementById("editor-pages-pills");
    pillsBox.innerHTML = this._bookDraft.pages.map((p, i) => `
      <button type="button" class="pill-tab ${i === this._editorPageIdx ? "active" : ""}" onclick="app.switchEditorPage(${i})">
        الصفحة ${i + 1}
      </button>
    `).join("");

    const page = this._bookDraft.pages[this._editorPageIdx];
    const chToggle = document.getElementById("editor-chapter-toggle");
    const chInput = document.getElementById("editor-chapter-input");
    chToggle.checked = Boolean(page.chapterTitle);
    chInput.classList.toggle("hidden", !page.chapterTitle);
    chInput.value = page.chapterTitle || "";

    document.getElementById("editor-location-display").value = page.location || "";
    const pickBtn = document.getElementById("btn-pick-location-on-map");
    pickBtn.disabled = !this._bookDraft.mapId;
    pickBtn.title = this._bookDraft.mapId ? "اضغط لتحديد موقع الصفحة على الخريطة" : "اربط الكتاب بخريطة أولاً";

    const editor = document.getElementById("visual-page-editor");
    editor.innerHTML = page.html || "";
    const plainLen = stripHtmlTags(page.html).length;
    document.getElementById("editor-char-counter").textContent = `${plainLen} / 1800 حرف`;
    document.getElementById("btn-delete-editor-page").disabled = this._bookDraft.pages.length <= 1;
  },

  toggleEditorChapterInput(checked) {
    const chInput = document.getElementById("editor-chapter-input");
    chInput.classList.toggle("hidden", !checked);
    if (!checked) chInput.value = "";
    this.syncCurrentEditorPage();
  },

  syncCurrentEditorPage() {
    if (!this._bookDraft) return;
    const page = this._bookDraft.pages[this._editorPageIdx];
    if (!page) return;
    const chOn = document.getElementById("editor-chapter-toggle")?.checked;
    page.chapterTitle = chOn ? (document.getElementById("editor-chapter-input")?.value.trim() || "") : "";
    const editor = document.getElementById("visual-page-editor");
    if (editor) {
      page.html = editor.innerHTML;
      const plainLen = stripHtmlTags(page.html).length;
      document.getElementById("editor-char-counter").textContent = `${plainLen} / 1800 حرف`;
    }
    safeWriteJSON("madar_resume_state", { type: "draft_book", title: this._bookDraft.title });
  },

  switchEditorPage(idx) {
    this.syncCurrentEditorPage();
    this._editorPageIdx = idx;
    this.renderBookEditorPage();
  },

  addEditorPage() {
    this.syncCurrentEditorPage();
    this._bookDraft.pages.push({ chapterTitle: "", location: "", pinX: null, pinY: null, html: "" });
    this._editorPageIdx = this._bookDraft.pages.length - 1;
    this.renderBookEditorPage();
  },

  deleteEditorPage() {
    if (this._bookDraft.pages.length <= 1) return;
    this._bookDraft.pages.splice(this._editorPageIdx, 1);
    this._editorPageIdx = Math.max(0, this._editorPageIdx - 1);
    this.renderBookEditorPage();
  },

  clearEditorPageLocation() {
    const page = this._bookDraft?.pages[this._editorPageIdx];
    if (!page) return;
    page.location = "";
    page.pinX = null;
    page.pinY = null;
    this.renderBookEditorPage();
  },

  // نافذة تفاعلية للكاتب لتحديد موقع أحداث الصفحة مباشرة على خريطته
  openInteractiveLocationPicker() {
    const map = state.maps.find(m => m.id === this._bookDraft?.mapId);
    if (!map) return showToast("اربط الكتاب بخريطة أولاً.", true);

    const existingPinsHTML = (map.pins || []).map(p => {
      const px = Math.min(92, Math.max(8, (p.x / 1000) * 100));
      const py = Math.min(90, Math.max(10, (p.y / 620) * 100));
      return `<button type="button" class="interactive-pin-dot" style="left:${px}%;top:${py}%;" onclick="app.selectExistingPinForPage('${p.name.replace(/'/g, "")}', ${p.x}, ${p.y})">${p.name}</button>`;
    }).join("");

    this.openModal(`
      <h3>تحديد موقع أحداث الصفحة ${this._editorPageIdx + 1}</h3>
      <p style="font-size:0.85rem;color:var(--text-muted);margin:6px 0;">اضغط على أي معلم موجود على الخريطة أو المس أي نقطة لتحديد موقع الحدث:</p>
      <div class="interactive-mini-map-wrap" id="picker-map-wrap">
        <div class="interactive-mini-stage" id="picker-map-stage">
          ${map.imageData ? `<img src="${map.imageData}" alt="${map.title}" />` : ""}
          ${existingPinsHTML}
        </div>
      </div>
      <div style="display:flex;gap:8px;margin-top:8px;">
        <input type="text" id="custom-spot-name" placeholder="اسم الموقع المختار..." style="flex:1;" />
        <button type="button" class="btn-primary-sm" onclick="app.confirmCustomSpotForPage()">اعتماد الموقع</button>
      </div>
    `);

    const stage = document.getElementById("picker-map-stage");
    this._pickedCoord = { x: 500, y: 310 };
    stage.onclick = e => {
      if (e.target.closest(".interactive-pin-dot")) return;
      const rect = stage.getBoundingClientRect();
      const relX = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const relY = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
      this._pickedCoord = { x: Math.round(relX * 1000), y: Math.round(relY * 620) };

      stage.querySelectorAll(".active-target").forEach(el => el.remove());
      const dot = document.createElement("span");
      dot.className = "interactive-pin-dot active-target";
      dot.style.left = `${relX * 100}%`;
      dot.style.top = `${relY * 100}%`;
      dot.textContent = "الموقع المختار";
      stage.appendChild(dot);
    };
  },

  selectExistingPinForPage(name, x, y) {
    const page = this._bookDraft?.pages[this._editorPageIdx];
    if (!page) return;
    page.location = name;
    page.pinX = x;
    page.pinY = y;
    this.closeModal();
    this.renderBookEditorPage();
    showToast(`تم ربط الصفحة بموقع: ${name}`);
  },

  confirmCustomSpotForPage() {
    const name = document.getElementById("custom-spot-name")?.value.trim();
    if (!name) return showToast("يرجى كتابة اسم للموقع.", true);
    const page = this._bookDraft?.pages[this._editorPageIdx];
    if (!page) return;
    page.location = name;
    page.pinX = this._pickedCoord?.x || 500;
    page.pinY = this._pickedCoord?.y || 310;
    this.closeModal();
    this.renderBookEditorPage();
    showToast(`تم اعتماد الموقع: ${name}`);
  },

  finalizePublishBook() {
    this.syncCurrentEditorPage();
    const u = state.currentUser;
    if (!u || !this._bookDraft) return;

    const validPages = this._bookDraft.pages.filter(p => stripHtmlTags(p.html).trim().length > 0);
    if (validPages.length === 0) return showToast("اكتب نص صفحة واحدة على الأقل قبل النشر.", true);

    if (this._editingExistingBookId) {
      const existing = state.books.find(b => b.id === this._editingExistingBookId);
      if (existing) existing.pages = validPages;
      saveAllState();
      this._bookDraft = null;
      this.openReader(existing.id, 0);
      showToast("تم حفظ التعديلات.");
      return;
    }

    if (state.books.filter(b => b.author === u.username).length >= 3) {
      return showToast("بلغت الحد الأقصى للكتب (3 كتب).", true);
    }

    state.books.unshift({
      id: "book-" + Date.now(),
      title: this._bookDraft.title,
      author: u.username,
      authorNick: u.nickname,
      category: this._bookDraft.category,
      summary: this._bookDraft.summary,
      cover: this._bookDraft.cover,
      mapId: this._bookDraft.mapId,
      createdAt: Date.now(),
      likes: [],
      ratings: [],
      reviews: [],
      comments: [],
      pages: validPages
    });

    if (this._bookDraft.mapId) {
      awardReaderXP(u.username, 25, `pub_book_map_${Date.now()}`);
    }

    this._bookDraft = null;
    try { localStorage.removeItem("madar_resume_state"); } catch (e) {}
    saveAllState();
    this.navigate("library");
    showToast("تم نشر الكتاب بنجاح.");
  },

  openCreateArticleModal() {
    const u = state.currentUser;
    if (state.articles.filter(a => a.author === u.username).length >= 5) {
      return showToast("بلغت الحد الأقصى للمقالات (5 مقالات).", true);
    }
    this._selectedArtCat = WORK_CATEGORIES[2].value;
    this._tempCroppedImage = "";

    this.openModal(`
      <h2>كتابة مقال جديد</h2>
      <div class="form-card" style="margin-top:10px;">
        <input type="text" id="new-art-title" placeholder="عنوان المقال" />
        <label>التصنيف:</label>
        <div id="new-art-cat-dropdown" class="custom-select-wrap" style="width:100%;"></div>
        <textarea id="new-art-summary" rows="2" placeholder="نبذة مختصرة عن المقال..."></textarea>
        <label>صورة رمزية للمقال:</label>
        <input type="file" accept="image/*" onchange="app.handleImageCropUpload(event, 'artCover')" />
        <textarea id="new-art-content" rows="7" maxlength="2500" placeholder="نص المقال..."></textarea>
        <button type="button" class="btn-primary" onclick="app.publishArticle()">نشر المقال</button>
      </div>
    `);

    this.renderCustomDropdown("new-art-cat-dropdown", WORK_CATEGORIES, this._selectedArtCat, val => { this._selectedArtCat = val; });
  },

  publishArticle() {
    const u = state.currentUser;
    if (state.articles.filter(a => a.author === u.username).length >= 5) return;
    const title = document.getElementById("new-art-title").value.trim();
    const summary = document.getElementById("new-art-summary").value.trim();
    const content = document.getElementById("new-art-content").value.trim();
    if (!title || !content) return showToast("يرجى إكمال عنوان المقال ومحتواه.", true);

    state.articles.unshift({
      id: "art-" + Date.now(),
      title,
      author: u.username,
      authorNick: u.nickname,
      category: this._selectedArtCat,
      summary,
      cover: this._tempCroppedImage || "",
      createdAt: Date.now(),
      likes: [],
      ratings: [],
      reviews: [],
      comments: [],
      content
    });

    this._tempCroppedImage = "";
    saveAllState();
    this.closeModal();
    this.renderLibrary();
    showToast("تم نشر المقال.");
  },

  confirmDeleteWork(kind, id) {
    this.openModal(`
      <h3>تأكيد الحذف</h3>
      <p style="margin:12px 0;">هل أنت متأكد من رغبتك في حذف هذا العمل نهائياً؟</p>
      <div style="display:flex;gap:10px;justify-content:flex-end;">
        <button type="button" class="btn-sm" onclick="app.closeModal()">إلغاء</button>
        <button type="button" class="btn-danger-sm" onclick="app.deleteWork('${kind}','${id}')">نعم، احذف العمل</button>
      </div>
    `);
  },

  deleteWork(kind, id) {
    state[kind] = (state[kind] || []).filter(x => x.id !== id);
    saveAllState();
    this.closeModal();
    this.renderLibrary();
    showToast("تم الحذف.");
  },

  handleImageCropUpload(event, targetType) {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = e => {
      const img = new Image();
      img.onload = () => {
        this.openModal(`
          <h3>تحديد وقص الصورة</h3>
          <div class="cropper-stage" id="cropper-stage">
            <canvas id="crop-preview-canvas" width="300" height="200"></canvas>
            <div class="cropper-grid-overlay"></div>
          </div>
          <div style="display:flex;align-items:center;gap:10px;justify-content:center;margin:8px 0;">
            <span>تقريب:</span>
            <input type="range" id="crop-zoom" min="100" max="260" value="100" style="width:160px;" />
            <strong id="crop-zoom-val">100%</strong>
          </div>
          <button type="button" class="btn-primary" id="confirm-crop-btn" style="width:100%;margin-top:8px;">اعتماد القص</button>
        `);

        const cCanvas = document.getElementById("crop-preview-canvas");
        const cCtx = cCanvas.getContext("2d");
        const stage = document.getElementById("cropper-stage");
        let panX = 0, panY = 0, zoom = 1;
        let dragging = false, startX = 0, startY = 0;

        const drawCrop = () => {
          cCtx.clearRect(0, 0, cCanvas.width, cCanvas.height);
          const baseScale = Math.max(cCanvas.width / img.width, cCanvas.height / img.height);
          const drawW = img.width * baseScale * zoom;
          const drawH = img.height * baseScale * zoom;
          const dx = (cCanvas.width - drawW) / 2 + panX;
          const dy = (cCanvas.height - drawH) / 2 + panY;
          cCtx.drawImage(img, dx, dy, drawW, drawH);
        };

        drawCrop();

        document.getElementById("crop-zoom").oninput = ev => {
          zoom = Number(ev.target.value) / 100;
          document.getElementById("crop-zoom-val").textContent = ev.target.value + "%";
          drawCrop();
        };

        const startDrag = (cx, cy) => { dragging = true; startX = cx - panX; startY = cy - panY; };
        const moveDrag = (cx, cy) => { if (!dragging) return; panX = cx - startX; panY = cy - startY; drawCrop(); };
        const endDrag = () => { dragging = false; };

        stage.addEventListener("mousedown", ev => startDrag(ev.clientX, ev.clientY));
        stage.addEventListener("mousemove", ev => moveDrag(ev.clientX, ev.clientY));
        stage.addEventListener("mouseup", endDrag);
        stage.addEventListener("mouseleave", endDrag);
        stage.addEventListener("touchstart", ev => { ev.preventDefault(); startDrag(ev.touches[0].clientX, ev.touches[0].clientY); }, { passive: false });
        stage.addEventListener("touchmove", ev => { ev.preventDefault(); moveDrag(ev.touches[0].clientX, ev.touches[0].clientY); }, { passive: false });
        stage.addEventListener("touchend", endDrag);

        document.getElementById("confirm-crop-btn").onclick = () => {
          const croppedData = cCanvas.toDataURL("image/jpeg", 0.72);
          if (targetType === "avatar" && state.currentUser) {
            state.currentUser.avatar = croppedData;
            const u = state.users.find(x => x.username === state.currentUser.username);
            if (u) u.avatar = croppedData;
            saveAllState();
            this.updateUserUI();
            this.closeModal();
            this.openCreatorProfile(state.currentUser.username);
            showToast("تم التحديث.");
          } else if (targetType === "cover" && state.currentUser) {
            state.currentUser.cover = croppedData;
            const u = state.users.find(x => x.username === state.currentUser.username);
            if (u) u.cover = croppedData;
            saveAllState();
            this.closeModal();
            this.openCreatorProfile(state.currentUser.username);
            showToast("تم التحديث.");
          } else if (targetType === "map") {
            const mCanvas = document.getElementById("world-map-canvas");
            const mCtx = mCanvas.getContext("2d");
            const finalImg = new Image();
            finalImg.onload = () => {
              state.mapUndoStack.push(mCanvas.toDataURL("image/jpeg", 0.72));
              mCtx.drawImage(finalImg, 0, 0, mCanvas.width, mCanvas.height);
              state.mapDrawingSnapshot = mCanvas.toDataURL("image/jpeg", 0.72);
              this.redrawPinsOnCanvas();
            };
            finalImg.src = croppedData;
            this.closeModal();
            showToast("تم إدراج الصورة.");
          } else {
            this._tempCroppedImage = croppedData;
            this.closeModal();
            showToast("تم اعتماد الغلاف.");
          }
        };
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  },

  openCreatorProfile(username) {
    const user = state.users.find(u => u.username === username);
    if (!user) return;
    state.viewingUsername = username;
    try { window.history.replaceState(null, "", `#/@${username}`); } catch (e) {}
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

    document.getElementById("prof-level-label").textContent = `المستوى ${rank.level}`;
    document.getElementById("prof-xp-label").textContent = `${user.xp} XP`;
    document.getElementById("prof-xp-fill").style.width = `${Math.min(100, (user.xp / 35000) * 100)}%`;
    document.getElementById("profile-bio-display").textContent = user.bio || "";

    const uBooks = state.books.filter(b => b.author === username);
    const uArts = state.articles.filter(a => a.author === username);
    const uMaps = state.maps.filter(m => m.author === username);

    document.getElementById("stat-followers").textContent = user.followers?.length || 0;
    document.getElementById("stat-books").textContent = uBooks.length;
    document.getElementById("stat-articles").textContent = uArts.length;
    document.getElementById("stat-maps").textContent = uMaps.length;

    const actionsBox = document.getElementById("profile-actions-group");
    const shareUrl = `${window.location.origin}${window.location.pathname}#/@${username}`;
    const shareBtn = `<button type="button" class="btn-sm" onclick="app.copyTextSafe('${shareUrl}', this)">نسخ رابط الحساب</button>`;

    if (state.currentUser && state.currentUser.username === username) {
      actionsBox.innerHTML = `${shareBtn}<button type="button" class="btn-primary-sm" onclick="app.openEditProfileModal()">تعديل الملف والغلاف</button>`;
    } else {
      const isF = state.currentUser && user.followers?.includes(state.currentUser.username);
      actionsBox.innerHTML = `${shareBtn}<button type="button" class="btn-primary-sm" onclick="app.toggleFollow('${username}')">${isF ? "متابَع" : "+ متابعة"}</button>`;
    }

    this.switchProfileTab("all");
  },

  switchProfileTab(tab) {
    state.profileSubTab = tab;
    document.querySelectorAll("[data-prof]").forEach(b => b.classList.toggle("active", b.dataset.prof === tab));
    const uname = state.viewingUsername;
    const grid = document.getElementById("profile-works-grid");
    const uBooks = state.books.filter(b => b.author === uname);
    const uArts = state.articles.filter(a => a.author === uname);
    const uMaps = state.maps.filter(m => m.author === uname);

    if (tab === "all") {
      const all = [...uBooks.map(b => this.renderBookCard(b)), ...uArts.map(a => this.renderArticleCard(a)), ...uMaps.map(m => this.renderMapCard(m))];
      grid.innerHTML = all.join("") || `<div class="empty-state">لا توجد أعمال منشورة.</div>`;
    } else if (tab === "books") {
      grid.innerHTML = uBooks.map(b => this.renderBookCard(b)).join("") || `<div class="empty-state">لا توجد كتب منشورة.</div>`;
    } else if (tab === "articles") {
      grid.innerHTML = uArts.map(a => this.renderArticleCard(a)).join("") || `<div class="empty-state">لا توجد مقالات منشورة.</div>`;
    } else {
      grid.innerHTML = uMaps.map(m => this.renderMapCard(m)).join("") || `<div class="empty-state">لا توجد خرائط منشورة.</div>`;
    }
  },

  openEditProfileModal() {
    const u = state.currentUser;
    if (!u) return;
    this.openModal(`
      <h2>تعديل الملف الشخصي</h2>
      <div class="form-card" style="margin-top:10px;">
        <label>الاسم المستعار:</label>
        <input type="text" id="edit-nick" value="${u.nickname}" ${getRankInfo(u.xp).level >= 60 ? "disabled" : ""} />
        <label>النبذة التعريفية:</label>
        <textarea id="edit-bio" rows="3">${u.bio || ""}</textarea>
        <label>تغيير الصورة الشخصية:</label>
        <input type="file" accept="image/*" onchange="app.handleImageCropUpload(event, 'avatar')" />
        <label>تغيير صورة الغلاف:</label>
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
    if (containsSpecialOrEmoji(nick)) return showToast("يُمنع استخدام الرموز الخاصة.", true);
    if (getRankInfo(u.xp).level < 60 && nick) u.nickname = nick;
    u.bio = bio;
    state.currentUser = { ...u };
    saveAllState();
    this.updateUserUI();
    this.closeModal();
    this.openCreatorProfile(u.username);
    showToast("تم الحفظ.");
  },

  toggleLike(kind, id) {
    if (!this.requireAuth()) return;
    const item = (state[kind] || []).find(x => x.id === id);
    if (!item) return;
    const uname = state.currentUser.username;
    const idx = item.likes.indexOf(uname);
    if (idx >= 0) item.likes.splice(idx, 1);
    else {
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
    if (state.currentPage === "home") this.renderHomeContent();
    if (state.currentPage === "articles") this.renderArticles();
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
      showToast("أُلغيت المتابعة.");
    } else {
      target.followers.push(me);
      showToast(`تتابع ${target.nickname} الآن.`);
    }
    saveAllState();
    this.renderHomeContent();
    if (state.currentPage === "profile") this.openCreatorProfile(targetUsername);
  },

  renderCommentsBox(kind, itemId, containerId, ownerBadgeLabel) {
    const item = (state[kind] || []).find(x => x.id === itemId);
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
              <button type="button" class="btn-sm" style="margin-top:4px;font-size:0.75rem;" onclick="app.openReplyModal('${kind}','${itemId}','${c.id}','${containerId}','${ownerBadgeLabel}')">رد</button>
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
    const item = (state[kind] || []).find(x => x.id === itemId);
    item.comments.push({
      id: "c-" + Date.now(),
      author: state.currentUser.username,
      authorNick: state.currentUser.nickname,
      text,
      replies: []
    });
    if (text.length >= 15) {
      awardReaderXP(state.currentUser.username, 2, `cmt_${itemId}_${item.comments.length}`);
    }
    saveAllState();
    this.renderCommentsBox(kind, itemId, containerId, ownerBadgeLabel);
  },

  openReplyModal(kind, itemId, commentId, containerId, ownerBadgeLabel) {
    if (!this.requireAuth()) return;
    this.openModal(`
      <h3>إضافة رد</h3>
      <div class="form-card" style="margin-top:10px;">
        <textarea id="reply-modal-text" rows="3" placeholder="اكتب ردك هنا..."></textarea>
        <button type="button" class="btn-primary" onclick="app.submitReplyModal('${kind}','${itemId}','${commentId}','${containerId}','${ownerBadgeLabel}')">إرسال الرد</button>
      </div>
    `);
  },

  submitReplyModal(kind, itemId, commentId, containerId, ownerBadgeLabel) {
    const replyText = document.getElementById("reply-modal-text")?.value.trim();
    if (!replyText) return;
    const item = (state[kind] || []).find(x => x.id === itemId);
    const comment = item?.comments.find(c => c.id === commentId);
    if (!comment) return;
    comment.replies = comment.replies || [];
    comment.replies.push({ author: state.currentUser.username, authorNick: state.currentUser.nickname, text: replyText });
    saveAllState();
    this.closeModal();
    this.renderCommentsBox(kind, itemId, containerId, ownerBadgeLabel);
  },

  openReader(bookId, pageIdx = 0) {
    const book = state.books.find(b => b.id === bookId);
    if (!book) return;
    state.activeBookId = bookId;
    state.activePageIndex = Math.max(0, Math.min(pageIdx, book.pages.length - 1));
    this.navigate("reader");

    safeWriteJSON("madar_resume_state", {
      type: "read",
      bookId: book.id,
      bookTitle: book.title,
      pageIndex: state.activePageIndex
    });

    const editBtn = document.getElementById("reader-edit-book-btn");
    if (state.currentUser && state.currentUser.username === book.author) editBtn.classList.remove("hidden");
    else editBtn.classList.add("hidden");

    // بناء قائمة الفصول (الفهرس)
    const tocOpts = book.pages.map((p, i) => ({
      value: String(i),
      label: p.chapterTitle ? `${i + 1}. ${p.chapterTitle}` : `الصفحة ${i + 1}`
    }));
    this.renderCustomDropdown("reader-toc-dropdown", tocOpts, String(state.activePageIndex), val => {
      state.activePageIndex = Number(val);
      this.renderReaderPage();
    });

    this.renderReaderPage();
    this.renderCommentsBox("books", book.id, "reader-comments-section", "منشئ الكتاب");
  },

  renderReaderPage() {
    const book = state.books.find(b => b.id === state.activeBookId);
    if (!book) return;
    const total = book.pages.length;
    const idx = state.activePageIndex;
    const pct = Math.round(((idx + 1) / total) * 100);
    const pageObj = book.pages[idx] || {};

    document.getElementById("reader-book-title").textContent = book.title;
    document.getElementById("reader-page-indicator").textContent = `الصفحة ${idx + 1} من ${total} (${pct}%)`;
    document.getElementById("reader-progress-bar").style.width = `${pct}%`;

    const chHead = document.getElementById("reader-chapter-heading");
    if (pageObj.chapterTitle) {
      chHead.textContent = pageObj.chapterTitle;
      chHead.classList.remove("hidden");
    } else {
      chHead.classList.add("hidden");
    }

    const paper = document.getElementById("reader-paper");
    paper.style.fontSize = state.readerFontSize + "px";
    document.getElementById("reader-content").innerHTML = pageObj.html || renderFormattedText(pageObj.text || "");

    if (idx === total - 1 && state.currentUser) {
      awardReaderXP(state.currentUser.username, 15, `finish_book_${book.id}`);
    }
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

  // نافذة موقع الأحداث التفاعلية القابلة للتكبير والضغط على المعالم
  openEventLocationModal() {
    const book = state.books.find(b => b.id === state.activeBookId);
    if (!book) return;
    const map = state.maps.find(m => m.id === book.mapId);
    const pageObj = book.pages[state.activePageIndex] || {};
    const locName = (pageObj.location || "").trim();

    if (!map) return this.openModal(`<h3>موقع الأحداث</h3><p>لم يتم ربط خريطة بهذا الكتاب بعد.</p>`);

    const matchedPin = (map.pins || []).find(p => locName && p.name.includes(locName));
    const targetX = pageObj.pinX ?? matchedPin?.x ?? 500;
    const targetY = pageObj.pinY ?? matchedPin?.y ?? 310;
    const px = Math.min(92, Math.max(8, (targetX / 1000) * 100));
    const py = Math.min(90, Math.max(10, (targetY / 620) * 100));

    this._miniMapZoom = 1;
    const otherPinsHTML = (map.pins || []).map(p => {
      const xPct = Math.min(92, Math.max(8, (p.x / 1000) * 100));
      const yPct = Math.min(90, Math.max(10, (p.y / 620) * 100));
      return `<button type="button" class="interactive-pin-dot" style="left:${xPct}%;top:${yPct}%;" onclick="document.getElementById('mini-pin-info').textContent='${p.name}: ${(p.desc || "").replace(/'/g, "")}'">${p.name}</button>`;
    }).join("");

    this.openModal(`
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
        <h3>موقع أحداث الصفحة ${state.activePageIndex + 1}</h3>
        <div style="display:flex;gap:4px;">
          <button type="button" class="btn-sm" onclick="app.zoomMiniMap(0.2)">+</button>
          <button type="button" class="btn-sm" onclick="app.zoomMiniMap(-0.2)">-</button>
        </div>
      </div>
      <div class="interactive-mini-map-wrap">
        <div class="interactive-mini-stage" id="reader-mini-stage">
          ${map.imageData ? `<img src="${map.imageData}" alt="${map.title}" />` : ""}
          ${otherPinsHTML}
          ${locName ? `<span class="interactive-pin-dot active-target" style="left:${px}%;top:${py}%;">${locName}</span>` : ""}
        </div>
      </div>
      <div class="form-card">
        <strong>الموقع المحدد: ${locName || "لم يحدد الكاتب موقعاً لهذه الصفحة"}</strong>
        <p id="mini-pin-info" style="font-size:0.88rem;color:var(--text-muted);">${matchedPin?.desc || "اسحب الخريطة للتنقل أو اضغط على أي معلم لعرض نبذته."}</p>
        <button type="button" class="btn-primary-sm" onclick="app.closeModal();app.openMapStudio('${map.id}')">فتح خريطة «${map.title}» بالكامل</button>
      </div>
    `);
  },

  zoomMiniMap(delta) {
    this._miniMapZoom = Math.max(0.7, Math.min(2.2, this._miniMapZoom + delta));
    const st = document.getElementById("reader-mini-stage");
    if (st) st.style.transform = `scale(${this._miniMapZoom})`;
  },

  openWorldLoreModal() {
    const book = state.books.find(b => b.id === state.activeBookId);
    const map = state.maps.find(m => m.id === book?.mapId);
    if (!map) return showToast("لا توجد بيانات عالم مرتبطة.", true);

    const finished = state.activePageIndex >= book.pages.length - 1;
    if (map.spoilerMode === "locked") {
      return this.openModal(`<h3>معلومات العالم مقفلة</h3><p>قام الكاتب بقفل موسوعة العالم لمنع حرق الأحداث.</p>`);
    }
    if (map.spoilerMode === "after_finish" && !finished) {
      return this.openModal(`<h3>حماية من الحرق</h3><p>تفتح معلومات هذا العالم تلقائياً بعد وصولك للصفحة الأخيرة من الكتاب.</p>`);
    }

    this.openModal(`
      <h2>معلومات عالم: ${map.title}</h2>
      <div class="form-card" style="margin:8px 0;">
        <strong>تاريخ القارات والأقاليم:</strong><p>${map.loreGeography || "-"}</p>
        <strong>السلالات والأجداد:</strong><p>${map.loreAncestors || "-"}</p>
        <strong>الأعراق والممالك:</strong><p>${map.loreKingdoms || "-"}</p>
        <strong>القوانين والأساطير:</strong><p>${map.loreMyths || "-"}</p>
      </div>
      <h4>الشخصيات (${(map.characters || []).filter(c => !c.hidden).length})</h4>
      ${(map.characters || []).filter(c => !c.hidden).map(c => `<div class="comment-item"><strong>${c.name}</strong> - ${c.role || "-"} (${c.house || "-"})</div>`).join("")}
    `);
  },

  // استوديو الخريطة التفاعلي
  openMapStudio(mapId) {
    state.activeMapId = mapId;
    state.pendingPinPlacement = null;
    document.getElementById("map-placement-banner").classList.add("hidden");
    this.navigate("map-studio");

    const existing = state.maps.find(m => m.id === mapId);
    const isOwner = !existing || (state.currentUser && existing.author === state.currentUser.username);
    state.mapReadOnly = !isOwner;

    if (existing && state.currentUser && !isOwner) {
      awardReaderXP(state.currentUser.username, 5, `visit_map_${existing.id}`);
    }

    document.getElementById("map-title-input").value = existing ? existing.title : "";
    document.getElementById("map-title-input").disabled = state.mapReadOnly;
    document.getElementById("save-map-btn").classList.toggle("hidden", state.mapReadOnly);
    document.getElementById("map-draw-toolbar").classList.toggle("hidden", state.mapReadOnly);
    document.getElementById("map-reader-zoombar").classList.toggle("hidden", !state.mapReadOnly);
    document.getElementById("map-bottom-toolbar").classList.toggle("hidden", state.mapReadOnly);
    document.getElementById("add-char-btn").classList.toggle("hidden", state.mapReadOnly);
    document.getElementById("add-event-btn").classList.toggle("hidden", state.mapReadOnly);
    document.getElementById("add-city-btn").classList.toggle("hidden", state.mapReadOnly);

    state.mapPins = existing ? JSON.parse(JSON.stringify(existing.pins || [])) : [];
    state.mapCharacters = existing ? JSON.parse(JSON.stringify(existing.characters || [])) : [];
    state.mapEvents = existing ? JSON.parse(JSON.stringify(existing.events || [])) : [];
    state.mapCities = existing ? JSON.parse(JSON.stringify(existing.cities || [])) : [];

    const geoEl = document.getElementById("map-lore-geography");
    const ancEl = document.getElementById("map-lore-ancestors");
    const kinEl = document.getElementById("map-lore-kingdoms");
    const mythEl = document.getElementById("map-lore-myths");

    geoEl.value = existing?.loreGeography || "";
    ancEl.value = existing?.loreAncestors || "";
    kinEl.value = existing?.loreKingdoms || "";
    mythEl.value = existing?.loreMyths || "";
    [geoEl, ancEl, kinEl, mythEl].forEach(el => { el.disabled = state.mapReadOnly; });

    state.mapSpoilerVal = existing?.spoilerMode || "open";
    const ownerSpoilerBox = document.getElementById("map-spoiler-owner-box");
    const readonlySpoilerBadge = document.getElementById("map-spoiler-readonly-badge");
    const spoilerLabels = {
      open: "مفتوحة للجميع",
      after_finish: "تُفتح بعد إتمام الكتاب",
      locked: "مقفلة لمنع الحرق"
    };

    if (state.mapReadOnly) {
      ownerSpoilerBox.classList.add("hidden");
      readonlySpoilerBadge.classList.remove("hidden");
      readonlySpoilerBadge.textContent = `حالة الحماية: ${spoilerLabels[state.mapSpoilerVal]}`;
    } else {
      ownerSpoilerBox.classList.remove("hidden");
      readonlySpoilerBadge.classList.add("hidden");
      this.renderCustomDropdown("map-spoiler-dropdown", [
        { value: "open", label: "مفتوحة للجميع" },
        { value: "after_finish", label: "تُفتح بعد إتمام الكتاب" },
        { value: "locked", label: "مقفلة لمنع الحرق" }
      ], state.mapSpoilerVal, val => { state.mapSpoilerVal = val; });
    }

    const canvas = document.getElementById("world-map-canvas");
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#f5efe0";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    if (existing?.drawingData || existing?.imageData) {
      const img = new Image();
      img.onload = () => {
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        state.mapDrawingSnapshot = canvas.toDataURL("image/jpeg", 0.72);
        state.mapUndoStack = [state.mapDrawingSnapshot];
        this.redrawPinsOnCanvas();
      };
      img.src = existing.drawingData || existing.imageData;
    } else {
      state.mapDrawingSnapshot = canvas.toDataURL("image/jpeg", 0.72);
      state.mapUndoStack = [state.mapDrawingSnapshot];
      this.redrawPinsOnCanvas();
    }

    this.setupCanvasEvents();
    this.updateMapListsUI();
    if (existing) {
      this.renderCommentsBox("maps", existing.id, "map-comments-section", "منشئ الخريطة");
    } else {
      document.getElementById("map-comments-section").innerHTML = "";
    }
  },

  switchMapPanel(sec) {
    document.querySelectorAll(".map-sec-btn").forEach(b => b.classList.toggle("active", b.dataset.msec === sec));
    document.querySelectorAll(".map-panel").forEach(p => p.classList.toggle("active", p.id === "map-panel-" + sec));
  },

  setMapTool(tool) {
    state.mapTool = tool;
    document.querySelectorAll(".tool-btn[data-tool]").forEach(b => b.classList.toggle("active", b.dataset.tool === tool));
    const canvas = document.getElementById("world-map-canvas");
    if (canvas) {
      canvas.style.cursor = tool === "pan" ? "grab" : "crosshair";
    }
  },

  zoomMap(delta) {
    state.mapZoom = Math.max(0.6, Math.min(2.2, state.mapZoom + delta));
    const canvas = document.getElementById("world-map-canvas");
    if (canvas) canvas.style.transform = `scale(${state.mapZoom})`;
  },

  resetMapZoom() {
    state.mapZoom = 1;
    const canvas = document.getElementById("world-map-canvas");
    if (canvas) canvas.style.transform = "scale(1)";
  },

  undoMapStroke() {
    if (state.mapReadOnly || state.mapUndoStack.length <= 1) return;
    state.mapUndoStack.pop();
    const prevSnap = state.mapUndoStack[state.mapUndoStack.length - 1];
    state.mapDrawingSnapshot = prevSnap;
    this.redrawPinsOnCanvas();
    showToast("تم التراجع عن آخر خطوة.");
  },

  setupCanvasEvents() {
    const canvas = document.getElementById("world-map-canvas");
    const viewport = document.getElementById("canvas-viewport");
    const ctx = canvas.getContext("2d");
    let isDrawing = false;
    let isPanning = false;
    let panStartX = 0, panStartY = 0, scrollLeftStart = 0, scrollTopStart = 0;

    const getPos = e => {
      const rect = canvas.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      return {
        x: ((clientX - rect.left) / rect.width) * canvas.width,
        y: ((clientY - rect.top) / rect.height) * canvas.height,
        rawX: clientX,
        rawY: clientY
      };
    };

    const start = e => {
      const pos = getPos(e);

      // ١. وضع التثبيت اليدوي لمعلم جديد على الخريطة
      if (!state.mapReadOnly && state.pendingPinPlacement) {
        e.preventDefault();
        const newPin = {
          ...state.pendingPinPlacement,
          x: Math.round(pos.x),
          y: Math.round(pos.y)
        };
        state.mapPins.push(newPin);
        if (newPin.type === "city") state.mapCities.push({ ...newPin, likes: [], comments: [] });
        if (newPin.type === "event") state.mapEvents.push({ ...newPin, likes: [], comments: [] });

        state.pendingPinPlacement = null;
        document.getElementById("map-placement-banner").classList.add("hidden");
        this.redrawPinsOnCanvas();
        this.updateMapListsUI();
        showToast(`تم تثبيت «${newPin.name}» على الخريطة.`);
        return;
      }

      // ٢. التحقق من الضغط على دبوس موجود (لسحبه أو عرض تفاصيله)
      const hit = state.mapPins.find(p => Math.hypot(p.x - pos.x, p.y - pos.y) < 26);
      if (hit) {
        e.preventDefault();
        if (!state.mapReadOnly && state.mapTool === "pan") {
          state.draggingPinId = hit.id;
          return;
        }
        this.openModal(`
          <h3>${hit.name}</h3>
          <p style="margin:6px 0;"><span class="category-pill">${hit.subType || hit.type}</span></p>
          <p style="line-height:1.8;">${hit.desc || "معلم مسجل على خريطة العالم."}</p>
          ${!state.mapReadOnly ? `
            <div style="display:flex;gap:8px;margin-top:12px;">
              <button type="button" class="btn-sm" onclick="app.relocateExistingPin('${hit.id}')">تغيير موقعه على الخريطة</button>
              <button type="button" class="btn-danger-sm" onclick="app.removePin('${hit.id}')">حذف المعلم</button>
            </div>
          ` : ""}
        `);
        return;
      }

      // ٣. تحريك الخريطة بالسحب (للقارئ دائماً، وللكاتب عند اختيار أداة سحب)
      if (state.mapReadOnly || state.mapTool === "pan") {
        isPanning = true;
        panStartX = pos.rawX;
        panStartY = pos.rawY;
        scrollLeftStart = viewport.scrollLeft;
        scrollTopStart = viewport.scrollTop;
        return;
      }

      // ٤. الرسم على الخريطة
      e.preventDefault();
      if (state.mapTool === "fill") {
        ctx.fillStyle = document.getElementById("map-color-picker").value;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        state.mapDrawingSnapshot = canvas.toDataURL("image/jpeg", 0.72);
        state.mapUndoStack.push(state.mapDrawingSnapshot);
        this.redrawPinsOnCanvas();
        return;
      }

      isDrawing = true;
      ctx.beginPath();
      ctx.moveTo(pos.x, pos.y);
    };

    const move = e => {
      const pos = getPos(e);

      if (state.draggingPinId) {
        e.preventDefault();
        const pin = state.mapPins.find(p => p.id === state.draggingPinId);
        if (pin) {
          pin.x = Math.round(pos.x);
          pin.y = Math.round(pos.y);
          this.redrawPinsOnCanvas();
        }
        return;
      }

      if (isPanning) {
        e.preventDefault();
        const dx = pos.rawX - panStartX;
        const dy = pos.rawY - panStartY;
        viewport.scrollLeft = scrollLeftStart - dx;
        viewport.scrollTop = scrollTopStart - dy;
        return;
      }

      if (!isDrawing || state.mapReadOnly) return;
      e.preventDefault();
      const size = Number(document.getElementById("map-brush-size").value);
      const color = document.getElementById("map-color-picker").value;

      ctx.lineWidth = size;
      ctx.lineCap = "round";
      ctx.strokeStyle = state.mapTool === "eraser" ? "#f5efe0" : color;
      ctx.setLineDash(state.mapTool === "border" ? [12, 8] : []);
      ctx.lineTo(pos.x, pos.y);
      ctx.stroke();
    };

    const end = () => {
      if (state.draggingPinId) {
        state.draggingPinId = null;
        showToast("تم تحديث موقع المعلم.");
      }
      isPanning = false;
      if (isDrawing) {
        isDrawing = false;
        ctx.setLineDash([]);
        state.mapDrawingSnapshot = canvas.toDataURL("image/jpeg", 0.72);
        state.mapUndoStack.push(state.mapDrawingSnapshot);
        this.redrawPinsOnCanvas();
      }
    };

    canvas.onmousedown = start;
    canvas.onmousemove = move;
    canvas.onmouseup = end;
    canvas.onmouseleave = end;
    canvas.ontouchstart = start;
    canvas.ontouchmove = move;
    canvas.ontouchend = end;
  },

  relocateExistingPin(pinId) {
    const pin = state.mapPins.find(p => p.id === pinId);
    if (!pin) return;
    this.closeModal();
    this.switchMapPanel("canvas");
    state.mapPins = state.mapPins.filter(p => p.id !== pinId);
    state.pendingPinPlacement = pin;
    document.getElementById("map-placement-text").textContent = `اضغط على المكان الجديد لتثبيت «${pin.name}»`;
    document.getElementById("map-placement-banner").classList.remove("hidden");
    this.redrawPinsOnCanvas();
  },

  cancelPinPlacement() {
    state.pendingPinPlacement = null;
    document.getElementById("map-placement-banner").classList.add("hidden");
  },

  redrawPinsOnCanvas() {
    const canvas = document.getElementById("world-map-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const drawAllPins = () => {
      state.mapPins.forEach(p => {
        const s = (p.scale || 100) / 100;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.scale(s, s);
        drawCustomMapSymbol(ctx, p);
        ctx.font = "bold 13px Tajawal";
        ctx.fillStyle = "#102a24";
        ctx.textAlign = "center";
        ctx.fillText(p.name, 0, 27);
        ctx.restore();
      });
    };

    if (state.mapDrawingSnapshot) {
      const img = new Image();
      img.onload = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        drawAllPins();
      };
      img.src = state.mapDrawingSnapshot;
    } else {
      drawAllPins();
    }
  },

  removePin(pinId) {
    state.mapPins = state.mapPins.filter(p => p.id !== pinId);
    state.mapCities = state.mapCities.filter(c => c.id !== pinId);
    state.mapEvents = state.mapEvents.filter(e => e.id !== pinId);
    this.closeModal();
    this.redrawPinsOnCanvas();
    this.updateMapListsUI();
  },

  // نافذة إضافة معلم على الخريطة مع حقول ديناميكية حسب نوع الحدث أو المدينة
  openPinCreator(kind) {
    if (state.mapReadOnly) return;
    if (kind === "city" && state.mapCities.length >= 15) return showToast("الحد الأقصى للمدن 15.", true);
    if (kind === "event" && state.mapEvents.length >= 25) return showToast("الحد الأقصى للأحداث 25.", true);

    const subOptions = kind === "city"
      ? [{ value: "عاصمة", label: "عاصمة (♛)" }, { value: "قرية", label: "قرية" }, { value: "ميناء", label: "ميناء (⚓)" }, { value: "مخيم عسكري", label: "مخيم عسكري" }, { value: "قلعة", label: "قلعة وحصن (♜)" }]
      : kind === "event"
      ? [{ value: "معركة", label: "معركة (⚔)" }, { value: "تتويج", label: "تتويج ملكي (♔)" }, { value: "زواج سياسي", label: "زواج سياسي (⚭)" }, { value: "تحالف", label: "تحالف وميثاق" }, { value: "كارثة", label: "كارثة / سقوط (❖)" }]
      : [{ value: "قائد", label: "قائد وجيش (⚑)" }];

    this._selectedPinSubType = subOptions[0].value;

    this.openModal(`
      <h3>إضافة معلم جديد على الخريطة</h3>
      <div class="form-card" style="margin-top:10px;">
        <div id="pin-subtype-dropdown" class="custom-select-wrap" style="width:100%;"></div>
        <input type="text" id="pin-name" placeholder="اسم المعلم أو الحدث (مطلوب)..." />
        <div id="pin-dynamic-fields"></div>
        <textarea id="pin-desc" rows="3" placeholder="التفاصيل والوصف التاريخي..."></textarea>
        <button type="button" class="btn-primary" onclick="app.preparePinPlacement('${kind}')">التالي: تحديد المكان على الخريطة</button>
      </div>
    `);

    this.renderPinDynamicFields(kind, this._selectedPinSubType);

    this.renderCustomDropdown("pin-subtype-dropdown", subOptions, this._selectedPinSubType, val => {
      this._selectedPinSubType = val;
      this.renderPinDynamicFields(kind, val);
    });
  },

  renderPinDynamicFields(kind, subType) {
    const box = document.getElementById("pin-dynamic-fields");
    if (!box) return;

    if (kind === "city") {
      box.innerHTML = `<input type="text" id="pin-region" placeholder="الإقليم أو المملكة التي تتبع لها..." style="width:100%;" />`;
      return;
    }
    if (kind !== "event") {
      box.innerHTML = "";
      return;
    }

    if (subType === "زواج سياسي") {
      box.innerHTML = `
        <div style="display:flex;flex-direction:column;gap:8px;">
          <input type="text" id="ev-partner-a" placeholder="الطرف الأول / السلالة الأولى..." />
          <input type="text" id="ev-partner-b" placeholder="الطرف الثاني / السلالة الثانية..." />
          <input type="text" id="ev-treaty-terms" placeholder="هدف المصاهرة أو التحالف الناتج..." />
        </div>
      `;
    } else if (subType === "تتويج") {
      box.innerHTML = `
        <div style="display:flex;flex-direction:column;gap:8px;">
          <input type="text" id="ev-crowned-person" placeholder="اسم الملك أو الحاكم المتوَّج..." />
          <input type="text" id="ev-crown-title" placeholder="اسم التاج أو المملكة..." />
        </div>
      `;
    } else if (subType === "تحالف") {
      box.innerHTML = `
        <div style="display:flex;flex-direction:column;gap:8px;">
          <input type="text" id="ev-partner-a" placeholder="أطراف التحالف..." />
          <input type="text" id="ev-treaty-terms" placeholder="أبرز بنود الميثاق..." />
        </div>
      `;
    } else if (subType === "كارثة") {
      box.innerHTML = `
        <div style="display:flex;flex-direction:column;gap:8px;">
          <input type="text" id="ev-treaty-terms" placeholder="حجم الخسائر أو الأثر على المنطقة..." />
        </div>
      `;
    } else {
      // معركة
      box.innerHTML = `
        <div style="display:flex;flex-direction:column;gap:8px;">
          <input type="number" id="ev-armies" placeholder="عدد الجيوش المشاركة" />
          <input type="text" id="ev-winner" placeholder="الطرف المنتصر" />
        </div>
      `;
    }
  },

  preparePinPlacement(kind) {
    const name = document.getElementById("pin-name").value.trim();
    if (!name) return showToast("يرجى إدخال اسم المعلم.", true);

    const desc = document.getElementById("pin-desc").value.trim();
    const scale = Number(document.getElementById("map-icon-scale")?.value || 100);
    const id = "pin-" + Date.now();

    const pinData = {
      id,
      type: kind,
      subType: this._selectedPinSubType,
      name,
      desc,
      scale,
      region: document.getElementById("pin-region")?.value.trim() || "",
      armies: document.getElementById("ev-armies")?.value || "",
      winner: document.getElementById("ev-winner")?.value.trim() || "",
      partnerA: document.getElementById("ev-partner-a")?.value.trim() || "",
      partnerB: document.getElementById("ev-partner-b")?.value.trim() || "",
      treatyTerms: document.getElementById("ev-treaty-terms")?.value.trim() || "",
      crownedPerson: document.getElementById("ev-crowned-person")?.value.trim() || "",
      crownTitle: document.getElementById("ev-crown-title")?.value.trim() || ""
    };

    state.pendingPinPlacement = pinData;
    this.closeModal();
    this.switchMapPanel("canvas");

    const banner = document.getElementById("map-placement-banner");
    document.getElementById("map-placement-text").textContent = `اضغط على المكان المطلوب في الخريطة لتثبيت «${name}»`;
    banner.classList.remove("hidden");
  },

  // نموذج إضافة شخصية باللغة الفصحى مع إخفاء الحقول غير المهمة تلقائياً
  openCharacterForm() {
    if (state.mapReadOnly) return;
    if (state.mapCharacters.length >= 30) return showToast("الحد الأقصى للشخصيات 30.", true);
    this._selectedCharStatus = "حي";

    this.openModal(`
      <h3>إضافة شخصية جديدة للسجل</h3>
      <div class="form-card" style="margin-top:10px;">
        <input type="text" id="ch-name" placeholder="اسم الشخصية (مطلوب)" />
        <input type="text" id="ch-title-alias" placeholder="اللقب أو الكنية (مثال: حارس الثغر)" />
        <div id="char-status-dropdown" class="custom-select-wrap" style="width:100%;"></div>
        <input type="text" id="ch-house" placeholder="العائلة أو المملكة التي تنتمي إليها" />
        <input type="text" id="ch-role" placeholder="منصب الشخصية أو دورها" />

        <div id="ch-death-fields" class="hidden" style="display:flex;flex-direction:column;gap:8px;">
          <input type="text" id="ch-death-date" placeholder="تاريخ الوفاة" />
          <input type="text" id="ch-killer" placeholder="القاتل (إن وُجد)" />
        </div>

        <button type="button" class="btn-sm" id="toggle-extra-char-btn" onclick="app.toggleExtraCharFields()">+ إظهار التفاصيل الإضافية (العمر، السلاح، الحلفاء...)</button>
        <div id="ch-extra-fields" class="hidden" style="display:flex;flex-direction:column;gap:8px;">
          <input type="text" id="ch-age" placeholder="العمر" />
          <input type="text" id="ch-birthplace" placeholder="مكان الميلاد" />
          <input type="text" id="ch-weapon" placeholder="السلاح المميز أو القدرة" />
          <input type="text" id="ch-allies" placeholder="حلفاء الشخصية" />
          <input type="text" id="ch-enemies" placeholder="أعداء الشخصية" />
        </div>

        <label style="display:flex;align-items:center;gap:8px;">
          <input type="checkbox" id="ch-hidden" />
          <span>إخفاء الشخصية عن القرّاء مؤقتاً</span>
        </label>
        <button type="button" class="btn-primary" onclick="app.saveCharacter()">حفظ الشخصية</button>
      </div>
    `);

    this.renderCustomDropdown("char-status-dropdown", [
      { value: "حي", label: "الحالة: حي" },
      { value: "متوفى", label: "الحالة: متوفى" },
      { value: "مجهول", label: "الحالة: مجهول المصير" }
    ], this._selectedCharStatus, val => {
      this._selectedCharStatus = val;
      const deathBox = document.getElementById("ch-death-fields");
      if (deathBox) deathBox.classList.toggle("hidden", val !== "متوفى");
    });
  },

  toggleExtraCharFields() {
    const box = document.getElementById("ch-extra-fields");
    const btn = document.getElementById("toggle-extra-char-btn");
    if (!box || !btn) return;
    const isHidden = box.classList.toggle("hidden");
    btn.textContent = isHidden ? "+ إظهار التفاصيل الإضافية (العمر، السلاح، الحلفاء...)" : "- إخفاء التفاصيل الإضافية";
  },

  saveCharacter() {
    const name = document.getElementById("ch-name").value.trim();
    if (!name) return showToast("يرجى إدخال اسم الشخصية.", true);
    state.mapCharacters.push({
      id: "ch-" + Date.now(),
      name,
      titleAlias: document.getElementById("ch-title-alias")?.value.trim() || "",
      status: this._selectedCharStatus,
      age: document.getElementById("ch-age")?.value.trim() || "",
      birthplace: document.getElementById("ch-birthplace")?.value.trim() || "",
      weaponOrTrait: document.getElementById("ch-weapon")?.value.trim() || "",
      deathDate: document.getElementById("ch-death-date")?.value.trim() || "",
      killer: document.getElementById("ch-killer")?.value.trim() || "",
      house: document.getElementById("ch-house")?.value.trim() || "",
      role: document.getElementById("ch-role")?.value.trim() || "",
      allies: document.getElementById("ch-allies")?.value.trim() || "",
      enemies: document.getElementById("ch-enemies")?.value.trim() || "",
      hidden: Boolean(document.getElementById("ch-hidden")?.checked),
      likes: [],
      comments: []
    });
    this.closeModal();
    this.updateMapListsUI();
    showToast("تمت إضافة الشخصية.");
  },

  updateMapListsUI() {
    const visibleChars = state.mapReadOnly ? state.mapCharacters.filter(c => !c.hidden) : state.mapCharacters;

    // إخفاء السقف (/30 و /25 و /15) عن القارئ وإظهاره للكاتب فقط
    document.getElementById("tab-map-chars").textContent = state.mapReadOnly
      ? `الشخصيات (${visibleChars.length})`
      : `الشخصيات (${state.mapCharacters.length}/30)`;
    document.getElementById("tab-map-events").textContent = state.mapReadOnly
      ? `الْأَحْداث (${state.mapEvents.length})`
      : `الْأَحْداث (${state.mapEvents.length}/25)`;
    document.getElementById("tab-map-cities").textContent = state.mapReadOnly
      ? `المدن (${state.mapCities.length})`
      : `المدن (${state.mapCities.length}/15)`;

    document.getElementById("map-characters-list").innerHTML = visibleChars.map(c => `
      <div class="work-card">
        <div class="card-body">
          <h4>${c.name} ${c.titleAlias ? `<small>(${c.titleAlias})</small>` : ""} <span class="category-pill">${c.status}</span></h4>
          <p>${c.house || "-"} • ${c.role || "-"}</p>
          ${c.status === "متوفى" && c.killer ? `<p style="font-size:0.84rem;color:var(--text-muted);">القاتل: ${c.killer}</p>` : ""}
          ${!state.mapReadOnly ? `<button type="button" class="btn-danger-sm" onclick="app.deleteMapChar('${c.id}')">حذف</button>` : ""}
        </div>
      </div>
    `).join("") || `<div class="empty-state">لا توجد شخصيات مسجلة.</div>`;

    document.getElementById("map-events-list").innerHTML = state.mapEvents.map(e => `
      <div class="work-card">
        <div class="card-body">
          <h4>${e.name} <span class="category-pill">${e.subType}</span></h4>
          <p>${e.desc || ""}</p>
        </div>
      </div>
    `).join("") || `<div class="empty-state">لا توجد أحداث مسجلة.</div>`;

    document.getElementById("map-cities-list").innerHTML = state.mapCities.map(ct => `
      <div class="work-card">
        <div class="card-body">
          <h4>${ct.name} <span class="category-pill">${ct.subType}</span></h4>
          <p>${ct.desc || ""}</p>
        </div>
      </div>
    `).join("") || `<div class="empty-state">لا توجد مدن مسجلة.</div>`;
  },

  deleteMapChar(id) {
    state.mapCharacters = state.mapCharacters.filter(c => c.id !== id);
    this.updateMapListsUI();
  },

  saveMap() {
    if (!this.requireAuth()) return;
    const u = state.currentUser;
    const title = document.getElementById("map-title-input").value.trim() || "خريطة بلا عنوان";
    const canvas = document.getElementById("world-map-canvas");
    const finalImgData = canvas.toDataURL("image/jpeg", 0.72);

    const loreGeo = document.getElementById("map-lore-geography").value.trim();
    const loreAnc = document.getElementById("map-lore-ancestors").value.trim();
    const loreKin = document.getElementById("map-lore-kingdoms").value.trim();
    const loreMyth = document.getElementById("map-lore-myths").value.trim();

    if (state.activeMapId) {
      const m = state.maps.find(x => x.id === state.activeMapId);
      if (m) {
        m.title = title;
        m.imageData = finalImgData;
        m.drawingData = state.mapDrawingSnapshot || finalImgData;
        m.pins = state.mapPins;
        m.characters = state.mapCharacters;
        m.events = state.mapEvents;
        m.cities = state.mapCities;
        m.loreGeography = loreGeo;
        m.loreAncestors = loreAnc;
        m.loreKingdoms = loreKin;
        m.loreMyths = loreMyth;
        m.spoilerMode = state.mapSpoilerVal;
      }
    } else {
      if (state.maps.filter(m => m.author === u.username).length >= 3) {
        return showToast("بلغت الحد الأقصى للخرائط (3 خرائط).", true);
      }
      const newId = "map-" + Date.now();
      state.activeMapId = newId;
      state.maps.unshift({
        id: newId,
        title,
        author: u.username,
        authorNick: u.nickname,
        category: "بناء عوالم وسلالات",
        createdAt: Date.now(),
        likes: [],
        ratings: [],
        reviews: [],
        comments: [],
        imageData: finalImgData,
        drawingData: state.mapDrawingSnapshot || finalImgData,
        pins: state.mapPins,
        characters: state.mapCharacters,
        events: state.mapEvents,
        cities: state.mapCities,
        loreGeography: loreGeo,
        loreAncestors: loreAnc,
        loreKingdoms: loreKin,
        loreMyths: loreMyth,
        spoilerMode: state.mapSpoilerVal
      });
    }

    if (!saveAllState()) {
      return showToast("ذاكرة المتصفح ممتلئة.", true);
    }
    showToast("تم حفظ الخريطة.");
  },

  exportMapPNG() {
    const canvas = document.getElementById("world-map-canvas");
    const link = document.createElement("a");
    link.download = (document.getElementById("map-title-input").value.trim() || "madar-map") + ".png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  },

  performGlobalSearch() {
    const q = document.getElementById("global-search-input")?.value.trim().toLowerCase() || "";
    const type = state.searchTypeVal;
    const sort = state.searchSortVal;
    const grid = document.getElementById("search-results-grid");
    if (!q) {
      grid.innerHTML = `<div class="empty-state">اكتب عنوان الكتاب أو المقال أو اسم الشخصية أو المدينة للبحث...</div>`;
      return;
    }

    let results = [];
    if (type === "all" || type === "books") {
      state.books.filter(b => b.title.toLowerCase().includes(q)).forEach(b => results.push({ kind: "books", title: b.title, likes: b.likes.length, date: b.createdAt, html: this.renderBookCard(b) }));
    }
    if (type === "all" || type === "articles") {
      state.articles.filter(a => a.title.toLowerCase().includes(q)).forEach(a => results.push({ kind: "articles", title: a.title, likes: a.likes.length, date: a.createdAt, html: this.renderArticleCard(a) }));
    }
    if (type === "all" || type === "maps") {
      state.maps.filter(m => m.title.toLowerCase().includes(q)).forEach(m => results.push({ kind: "maps", title: m.title, likes: m.likes.length, date: m.createdAt, html: this.renderMapCard(m) }));
    }
    state.maps.forEach(m => {
      if (type === "all" || type === "characters") {
        (m.characters || []).filter(c => !c.hidden && c.name.toLowerCase().includes(q)).forEach(c => {
          results.push({
            kind: "characters", title: c.name, likes: (c.likes || []).length, date: m.createdAt,
            html: `<div class="work-card"><div class="card-body"><div class="card-top-meta"><span>شخصية في: ${m.title}</span><span class="category-pill">${c.status}</span></div><h3>${c.name}</h3><p>${c.role || "-"}</p><button type="button" class="btn-sm" onclick="app.openEncycDetails('${m.id}','characters','${c.id}')">عرض السجل</button></div></div>`
          });
        });
      }
      if (type === "all" || type === "events") {
        (m.events || []).filter(e => e.name.toLowerCase().includes(q)).forEach(e => {
          results.push({
            kind: "events", title: e.name, likes: (e.likes || []).length, date: m.createdAt,
            html: `<div class="work-card"><div class="card-body"><div class="card-top-meta"><span>حدث في: ${m.title}</span><span class="category-pill">${e.subType}</span></div><h3>${e.name}</h3><button type="button" class="btn-sm" onclick="app.openEncycDetails('${m.id}','events','${e.id}')">عرض السجل</button></div></div>`
          });
        });
      }
      if (type === "all" || type === "cities") {
        (m.cities || []).filter(ct => ct.name.toLowerCase().includes(q)).forEach(ct => {
          results.push({
            kind: "cities", title: ct.name, likes: (ct.likes || []).length, date: m.createdAt,
            html: `<div class="work-card"><div class="card-body"><div class="card-top-meta"><span>مدينة في: ${m.title}</span><span class="category-pill">${ct.subType}</span></div><h3>${ct.name}</h3><button type="button" class="btn-sm" onclick="app.openEncycDetails('${m.id}','cities','${ct.id}')">عرض السجل</button></div></div>`
          });
        });
      }
    });

    results.sort((a, b) => {
      if (sort === "likes") return b.likes - a.likes;
      if (sort === "alpha") return a.title.localeCompare(b.title, "ar");
      return b.date - a.date;
    });

    grid.innerHTML = results.map(r => r.html).join("") || `<div class="empty-state">لا توجد نتائج مطابقة لعبارة «${q}».</div>`;
  },

  selectHowToDemo(stepIdx, btnEl = null) {
    if (btnEl) {
      document.querySelectorAll("#howto-tabs .pill-tab").forEach(b => b.classList.remove("active"));
      btnEl.classList.add("active");
    }
    const stage = document.getElementById("howto-stage");
    if (!stage) return;

    const demos = [
      `
        <span class="mock-step-badge">الخطوة الأولى: إنشاء حساب كاتب</span>
        <h4>سجّل دخولك خلال ثوانٍ واحصل على مكتبتك الخاصة</h4>
        <div class="mock-ui-frame">
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;">
            <div><strong>دخول سريع عبر Google أو البريد</strong><p style="font-size:0.85rem;color:var(--text-muted);">ابدأ برتبة «كاتب مبتدئ (المستوى 1)» وارتقِ بقراءتك وتفاعلك.</p></div>
            <button type="button" class="btn-primary-sm" onclick="app.openAuthModal('register')">جرّب التسجيل الآن</button>
          </div>
        </div>
      `,
      `
        <span class="mock-step-badge">الخطوة الثانية: رسم خريطة عالمك</span>
        <h4>ارسم القارات وثبّت المدن والأحداث بالضغط المباشر على الخريطة</h4>
        <div class="mock-ui-frame">
          <p style="font-size:0.88rem;">اختر نوع المعلم (عاصمة، ميناء، معركة، زواج سياسي) ثم اضغط على النقطة المطلوبة في الخريطة لتثبيته وتعديل مكانه في أي وقت.</p>
          <button type="button" class="btn-primary-sm" style="margin-top:8px;" onclick="app.openMapStudio(null)">افتح استوديو الخريطة</button>
        </div>
      `,
      `
        <span class="mock-step-badge">الخطوة الثالثة: كتابة الصفحات بالتنسيق المباشر</span>
        <h4>نسّق عناوينك واقتباساتك بضغطة زر دون رموز معقدة</h4>
        <div class="mock-ui-frame">
          <p style="font-size:0.88rem;">أنشئ الكتاب أولاً، ثم انتقل لمساحة الصفحات لتكتب بحرية وتضيف صفحات جديدة وتنشر روايتك.</p>
          <button type="button" class="btn-primary-sm" style="margin-top:8px;" onclick="app.navigate('library')">اذهب إلى مكتبتي</button>
        </div>
      `,
      `
        <span class="mock-step-badge">الخطوة الرابعة: تتبع موقع الأحداث تفاعلياً</span>
        <h4>اربط كل صفحة بنقطتها الحقيقية على خريطة العالم</h4>
        <div class="mock-ui-frame">
          <p style="font-size:0.88rem;">أثناء القراءة، يضغط القارئ على زر «موقع الأحداث» لتظهر له الخريطة التفاعلية مكبّرة عند موقع الفصل.</p>
          <button type="button" class="btn-primary-sm" style="margin-top:8px;" onclick="app.openReader('book-demo-emerald', 0)">جرّب القارئ التفاعلي</button>
        </div>
      `
    ];

    stage.innerHTML = demos[stepIdx] || demos[0];
  },

  // نافذة الاقتراحات مع تحقق الروبوت وإرسال مباشر إلى maznh7080@gmail.com
  openFeedbackModal() {
    state.feedbackVerified = false;
    this.openModal(`
      <h2>اقترح ميزة أو بلّغ عن مشكلة</h2>
      <p style="font-size:0.88rem;color:var(--text-muted);margin:6px 0 12px;">تُرسل رسالتك إلى لوحة الإدارة وإلى بريد المؤسس (${FEEDBACK_EMAIL}).</p>
      <div class="form-card">
        <input type="text" id="fb-title" placeholder="عنوان الاقتراح أو المشكلة..." />
        <textarea id="fb-body" rows="4" placeholder="اشرح فكرتك أو المشكلة بالتفصيل..."></textarea>
        <div id="fb-turnstile-box"></div>
        <button type="button" class="btn-primary" onclick="app.submitFeedbackModal()">إرسال الآن</button>
      </div>
    `);

    const tsBox = document.getElementById("fb-turnstile-box");
    if (window.turnstile && tsBox) {
      try {
        window.turnstile.render(tsBox, {
          sitekey: "0x4AAAAAAG8lpsJKNxDt7980",
          callback: window.onFeedbackTurnstileSuccess
        });
      } catch (e) {}
    } else if (tsBox) {
      tsBox.innerHTML = `
        <label style="display:flex;align-items:center;gap:8px;padding:8px;border:1px solid var(--border-color);border-radius:10px;cursor:pointer;">
          <input type="checkbox" onchange="state.feedbackVerified = this.checked" />
          <span>أؤكد أنني لست برنامج روبوت</span>
        </label>
      `;
    }
  },

  submitFeedbackModal() {
    if (!state.feedbackVerified) return showToast("يرجى إتمام التحقق من أنك لست روبوت أولاً.", true);
    const title = document.getElementById("fb-title")?.value.trim();
    const body = document.getElementById("fb-body")?.value.trim();
    if (!title || !body) return showToast("يرجى كتابة العنوان والتفاصيل.", true);

    const sender = state.currentUser ? `${state.currentUser.nickname} (@${state.currentUser.username})` : "زائر";
    state.supportMsgs.unshift({
      id: "fb-" + Date.now(),
      name: sender,
      email: state.currentUser?.email || "زائر",
      subject: "[اقتراح/بلاغ] " + title,
      message: body,
      createdAt: Date.now()
    });
    saveAllState();

    // فتح إرسال البريد الإلكتروني الفعلي للمؤسس بالإضافة لحفظه في الإدارة
    const mailtoUrl = `mailto:${FEEDBACK_EMAIL}?subject=${encodeURIComponent("[مَدار] " + title)}&body=${encodeURIComponent(`المرسل: ${sender}\n\n${body}`)}`;
    const link = document.createElement("a");
    link.href = mailtoUrl;
    link.click();

    this.closeModal();
    showToast("تم تسجيل رسالتك وتجهيز الإرسال للبريد.");
  },

  openReportModal(kind, title) {
    if (!this.requireAuth()) return;
    this._selectedReportReason = "محتوى مخالف";
    this.openModal(`
      <h3>إبلاغ عن: ${title}</h3>
      <div class="form-card" style="margin-top:10px;">
        <div id="report-reason-dropdown" class="custom-select-wrap" style="width:100%;"></div>
        <textarea id="report-details" rows="3" placeholder="تفاصيل إضافية..."></textarea>
        <button type="button" class="btn-danger-sm" onclick="app.submitReport('${kind}','${title}')">إرسال البلاغ للإدارة</button>
      </div>
    `);

    this.renderCustomDropdown("report-reason-dropdown", [
      { value: "محتوى مخالف", label: "محتوى مخالف لشروط المنصة" },
      { value: "انتحال وسرقة", label: "انتحال ملكية فكرية أو سرقة خريطة" },
      { value: "ألفاظ مسيئة", label: "ألفاظ مسيئة أو سب" }
    ], this._selectedReportReason, val => { this._selectedReportReason = val; });
  },

  submitReport(kind, title) {
    state.reports.unshift({
      id: "rep-" + Date.now(),
      reporter: state.currentUser.username,
      kind,
      title,
      reason: this._selectedReportReason,
      details: document.getElementById("report-details").value.trim(),
      createdAt: Date.now()
    });
    saveAllState();
    this.closeModal();
    showToast("تم رفع البلاغ للإدارة.");
  },

  renderAdminPanel() {
    if (!state.currentUser || state.currentUser.email !== ADMIN_EMAIL) {
      this.navigate("home");
      return;
    }
    const supList = document.getElementById("admin-support-list");
    supList.innerHTML = state.supportMsgs.map(s => `
      <div class="comment-item">
        <strong>${s.name} (${s.email}) - ${s.subject}</strong>
        <p>${s.message}</p>
      </div>
    `).join("") || "<p>لا توجد رسائل دعم حالياً.</p>";

    const repList = document.getElementById("admin-reports-list");
    repList.innerHTML = state.reports.map(r => `
      <div class="comment-item">
        <strong>بلاغ على: ${r.title} (${r.reason})</strong>
        <p>المُبلّغ: @${r.reporter} — ${r.details}</p>
      </div>
    `).join("") || "<p>لا توجد بلاغات واردة حالياً.</p>";
  },

  sendAdminBroadcast() {
    const title = document.getElementById("admin-broadcast-title").value.trim();
    const body = document.getElementById("admin-broadcast-body").value.trim();
    if (!title || !body) return showToast("أكمل عنوان ونص الرسالة.", true);

    state.notifications.unshift({
      id: "adm-" + Date.now(),
      to: state.adminTargetVal,
      from: "مؤسس مَدار",
      title,
      body,
      readBy: [],
      createdAt: Date.now()
    });
    saveAllState();
    document.getElementById("admin-broadcast-title").value = "";
    document.getElementById("admin-broadcast-body").value = "";
    showToast("تم إرسال الإشعار.");
  },

  submitSupportForm(e) {
    e.preventDefault();
    if (document.getElementById("support-honeypot").value) return;
    if (!state.humanVerified) return showToast("يرجى إتمام التحقق الأمني أولاً.", true);
    if (Date.now() - state.lastSupportTime < 60000) return showToast("يرجى الانتظار دقيقة قبل الإرسال مجدداً.", true);

    const name = document.getElementById("support-name").value.trim();
    const email = document.getElementById("support-email").value.trim();
    const subject = document.getElementById("support-subject").value.trim();
    const message = document.getElementById("support-message").value.trim();

    state.lastSupportTime = Date.now();
    state.supportMsgs.unshift({ id: "sup-" + Date.now(), name, email, subject, message, createdAt: Date.now() });
    saveAllState();
    e.target.reset();
    showToast("تم إرسال رسالتك إلى فريق الدعم.");
  },

  checkSmartResume() {
    const saved = safeReadJSON("madar_resume_state", null);
    if (!saved) return;
    this._resumeData = saved;
    const banner = document.getElementById("resume-banner");
    const txt = document.getElementById("resume-text");
    const bar = document.getElementById("resume-timer-bar");

    if (saved.type === "read") {
      txt.textContent = `كنت تقرأ «${saved.bookTitle}» (الصفحة ${saved.pageIndex + 1})`;
    } else if (saved.type === "draft_book") {
      txt.textContent = `لديك مسودة كتاب غير منشورة: «${saved.title}»`;
    } else {
      return;
    }

    banner.classList.remove("hidden");
    let left = 10;
    const t = setInterval(() => {
      left--;
      bar.style.width = `${left * 10}%`;
      if (left <= 0) {
        clearInterval(t);
        banner.classList.add("hidden");
      }
    }, 1000);
  },

  executeResume() {
    const saved = this._resumeData;
    document.getElementById("resume-banner").classList.add("hidden");
    if (!saved) return;
    if (saved.type === "read") this.openReader(saved.bookId, saved.pageIndex);
    else if (saved.type === "draft_book" && this._bookDraft) {
      this.navigate("book-editor");
      this.renderBookEditorPage();
    }
  },

  dismissResume() {
    document.getElementById("resume-banner").classList.add("hidden");
  },

  openWhatsNewModal(manual = false) {
    this.openModal(`
      <h2 style="font-family:'Amiri',serif;color:var(--accent);">ما أَضَفْنا في التحديث الجديد؟</h2>
      <ul style="margin:12px 0;padding-inline-start:18px;line-height:1.9;">
        <li><strong>تثبيت المعالم بالضغط المباشر:</strong> اختر الحدث أو المدينة ثم اضغط على مكانها في الخريطة لتثبيتها وتحريكها بحرية.</li>
        <li><strong>أيقونات فيكتور خاصة وحقول ذكية:</strong> رموز واضحة للمعارك والتتويج والزواج السياسي، مع حقول مخصصة لكل حدث.</li>
        <li><strong>محرر صفحات مباشر وفهرس فصول:</strong> اكتب ونسّق فصولك بضغطة زر مع إمكانية إضافة وحذف الصفحات وتحديد موقع كل صفحة على الخريطة.</li>
        <li><strong>التقويم الهجري والميلادي وتواريخ النشر:</strong> عرض وقت النشر الكامل على جميع البطاقات والتبديل الفوري بين التقويمين.</li>
      </ul>
      ${!manual ? `
        <label style="display:flex;align-items:center;gap:8px;margin:10px 0;">
          <input type="checkbox" id="dont-show-whatsnew" />
          <span>لا تُظهر هذه النافذة مجدداً</span>
        </label>
      ` : ""}
      <button type="button" class="btn-primary" onclick="app.closeWhatsNewModal()">ابدأ الاستكشاف</button>
    `);
  },

  closeWhatsNewModal() {
    const chk = document.getElementById("dont-show-whatsnew");
    if (chk && chk.checked) {
      try { localStorage.setItem("madar_hide_whatsnew_v6", "1"); } catch (e) {}
    }
    this.closeModal();
  },

  renderGuidesAndFAQ() {
    document.getElementById("icons-guide-grid").innerHTML = ICONS_GUIDE.map(ic => `
      <div class="work-card"><div class="card-body"><h4>${ic.name}</h4><p>${ic.desc}</p></div></div>
    `).join("");

    document.getElementById("faq-list").innerHTML = FAQ_DATA.map(([q, a]) => `
      <details class="faq-item"><summary>${q}</summary><p>${a}</p></details>
    `).join("");
  },

  openModal(html) {
    document.getElementById("app-modal-box").innerHTML = html;
    document.getElementById("app-modal").classList.remove("hidden");
  },

  closeModal() {
    document.getElementById("app-modal").classList.add("hidden");
  }
};

document.addEventListener("DOMContentLoaded", () => {
  app.init();
});
if (document.readyState === "complete" || document.readyState === "interactive") {
  app.init();
}
