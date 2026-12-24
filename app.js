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
    genreNotice: "تنبيه: صُممت منصة «مَدار» حصيصاً لعوالم الفانتازيا الضخمة، الملاحم التاريخية، وعوالم العصور الوسطى والقديمة؛ حيث تُبنى الممالك والسلالات وتُرسم الخرائط الكبرى.",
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
  ["هل يمكن للزائر استكشاف العوالم بدون تسجيل؟", "نعم، يمكن لأي زائر فتح العوالم الجاهزة، استعراض الخرائط، الضغط على الدبابيس، وقراءة الفصول بحرية، ويُطلب التسجيل فقط عند التفاعل أو الإنشاء."],
  ["كيف أشارك رابط ملفي الشخصي في منصة X؟", "ادخل إلى ملفك الشخصي واضغط زر (نسخ رابط الحساب)، وسيُنسخ رابطك النظيف بصيغة #/@username."],
  ["ما الحد الأقصى لإنشاء الأعمال لكل حساب؟", "يحق لكل حساب إنشاء 3 كتب كحد أقصى، و5 مقالات، و3 خرائط تفاعلية."],
  ["كيف أكتسب نقاط الخبرة؟", "تُحتسب الخبرة من القراءة والتفاعل النشط داخل المنصة (+3 XP كل 15 دقيقة من التواجد الفعلي)."],
  ["كيف يعمل نظام التقييم من 5 نجوم والمراجعات؟", "يمكن تقييم الأعمال من 1 إلى 5 نجوم (أحمر للضعيف، أصفر للمتوسط، أخضر للممتاز)، وتُتاح كتابة المراجعات النصية لأصحاب المستوى 25 فأعلى."],
  ["كيف تعمل الدوائر الثلاث في لائحة المتصدرين؟", "تُخلّد أول 3 حسابات تصل للمستوى 60 في ثلاث دوائر ثابتة لا تتغير أبداً، بينما تتنافس بقية الحسابات من المركز 4 إلى 99."],
  ["ما هي ميزة الذاكرة الذكية (رجّعني)؟", "تتذكر آخر صفحة كنت تقرأها أو مسودة كنت تكتبها وتعرض لك شريطاً لمدة 30 ثانية يعيدك إليها بنقرة واحدة."],
  ["كيف أمنع حرق أحداث روايتي على القرّاء؟", "من تبويب (التفاصيل) في الخريطة (لصاحب الخريطة فقط) اختر: مفتوح للجميع، أو يفتح بعد إنهاء الكتاب، أو مقفل لمنع الحرق."]
];

const ICONS_GUIDE = [
  { name: "فرشاة التضاريس", desc: "رسم اليابسة والجبال والأنهار بحرية على لوحة الخريطة." },
  { name: "دلو التعبئة", desc: "ملء المساحات المغلقة والمحيطات بلون موحد بضغطة واحدة." },
  { name: "الحدود السياسية", desc: "رسم خطوط متقطعة دقيقة للفصل بين الممالك والإمبراطوريات." },
  { name: "مدينة كبرى / عاصمة", desc: "تحديد مراكز الحكم والمدن الرئيسية على الخريطة." },
  { name: "القادة والجيوش", desc: "تثبيت مواقع المعسكرات وتحركات القادة العسكريين." },
  { name: "الْأَحْداث التاريخية", desc: "توثيق المعارك والتحالفات والتتويج والسلالات." }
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
    setTimeout(() => el.remove(), 300);
  }, 3000);
}

function generateDemoMapImage() {
  try {
    const c = document.createElement("canvas");
    c.width = 640;
    c.height = 400;
    const ctx = c.getContext("2d");

    ctx.fillStyle = "#e8dec8";
    ctx.fillRect(0, 0, 640, 400);

    ctx.fillStyle = "#cad8d4";
    ctx.beginPath();
    ctx.moveTo(0, 270);
    ctx.quadraticCurveTo(180, 230, 330, 300);
    ctx.quadraticCurveTo(500, 360, 640, 280);
    ctx.lineTo(640, 400);
    ctx.lineTo(0, 400);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#d9ccb2";
    ctx.strokeStyle = "#12453b";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(70, 70);
    ctx.lineTo(270, 55);
    ctx.lineTo(435, 90);
    ctx.lineTo(550, 140);
    ctx.lineTo(505, 245);
    ctx.lineTo(330, 225);
    ctx.lineTo(155, 220);
    ctx.lineTo(75, 155);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.save();
    ctx.setLineDash([10, 6]);
    ctx.strokeStyle = "#8b2635";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(300, 60);
    ctx.lineTo(315, 225);
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = "#5c492e";
    [[200, 110], [220, 102], [240, 112], [390, 135], [410, 128]].forEach(([mx, my]) => {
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
  if (localStorage.getItem("madar_demo_v5")) return;

  const demoMapImg = generateDemoMapImage();
  const demoMap = {
    id: "map-demo-lunaris",
    title: "أطلس قارة لوناريس وممالك العرش القديم",
    author: "madar_official",
    authorNick: "أرشيف مَدار الملحمي",
    category: "فانتازيا ملحمية",
    createdAt: Date.now() - 86400000 * 2,
    likes: [],
    ratings: [{ user: "system", stars: 5 }],
    reviews: [],
    comments: [],
    imageData: demoMapImg,
    drawingData: demoMapImg,
    loreGeography: "تمتد قارة لوناريس من جبال الصقيع الشمالية حتى بحر الرماد الجنوبي، وتفصلها سلسلة جبال الحديد إلى مملكتين متناحرتين.",
    loreAncestors: "تأسست السلالة الأولى على يد الملك المؤسس أوريون الأول الذي وحّد القبائل السبع تحت راية النسر البرونزي.",
    loreKingdoms: "مملكة غيديون في الغرب تشتهر بفرسان الحديد، بينما تسيطر مملكة هيدرون في الشرق على الموانئ والأساطيل.",
    loreMyths: "تقول النبوءة القديمة إن انكسار التاج المزدوج يفتح بوابات الشمال حين يلتقي القمر الأحمر بالبحر.",
    spoilerMode: "open",
    pins: [
      { id: "p-demo-1", type: "city", subType: "عاصمة", name: "قلعة غيديون الكبرى", desc: "عاصمة المملكة الغربية ومقر المجلس الحربي.", scale: 110, x: 300, y: 230 },
      { id: "p-demo-2", type: "city", subType: "ميناء", name: "ميناء هيدرون", desc: "أكبر ثغر بحري في الشرق ومركز التجارة والأساطيل.", scale: 105, x: 700, y: 270 },
      { id: "p-demo-3", type: "event", subType: "معركة", name: "معركة معبر الرماد", desc: "صدام حاسم بين جيشي غيديون وهيدرون عند الجسر الحجري.", scale: 115, x: 485, y: 245, armies: 45000, winner: "مملكة غيديون", hasAllies: "نعم", alliesNames: "عشائر الجبل" }
    ],
    characters: [
      { id: "ch-demo-1", name: "الملك أوريون الأول", status: "متوفى", age: "68", deathDate: "عام 112 للتأسيس", killer: "توفي في فراشه", house: "سلالة غيديون", role: "مؤسس المملكة", allies: "حرس التاج", enemies: "متمردو الجنوب", hidden: false, likes: [], comments: [] },
      { id: "ch-demo-2", name: "القائد داريوس", status: "حي", age: "34", deathDate: "-", killer: "-", house: "بيت هيدرون", role: "قائد الأسطول الشرقي", allies: "أمراء البحر", enemies: "فرسان غيديون", hidden: false, likes: [], comments: [] }
    ],
    events: [
      { id: "p-demo-3", type: "event", subType: "معركة", name: "معركة معبر الرماد", desc: "صدام حاسم بين جيشي غيديون وهيدرون عند الجسر الحجري.", armies: 45000, winner: "مملكة غيديون", hasAllies: "نعم", alliesNames: "عشائر الجبل", likes: [], comments: [] }
    ],
    cities: [
      { id: "p-demo-1", type: "city", subType: "عاصمة", name: "قلعة غيديون الكبرى", region: "الغرب", desc: "عاصمة المملكة الغربية ومقر المجلس الحربي.", likes: [], comments: [] },
      { id: "p-demo-2", type: "city", subType: "ميناء", name: "ميناء هيدرون", region: "الشرق", desc: "أكبر ثغر بحري في الشرق ومركز التجارة والأساطيل.", likes: [], comments: [] }
    ]
  };

  const demoBook = {
    id: "book-demo-chronicles",
    title: "سجلات العرش المنكسر: حرب المملكتين",
    author: "madar_official",
    authorNick: "أرشيف مَدار الملحمي",
    category: "فانتازيا ملحمية",
    summary: "ملحمة تدور رحاها في قارة لوناريس بعد مئة عام من السلام الهش بين مملكة غيديون ومملكة هيدرون، حيث يشتعل الصراع مجدداً عند معبر الرماد.",
    cover: demoMapImg,
    mapId: "map-demo-lunaris",
    createdAt: Date.now() - 86400000,
    likes: [],
    ratings: [{ user: "system", stars: 5 }],
    reviews: [],
    comments: [],
    pages: [
      {
        chapterTitle: "الفصل الأول: طبول معبر الرماد",
        location: "معركة معبر الرماد",
        text: "لم تكن رياح الشمال تحمل المطر هذه الليلة، بل كانت تحمل رائحة الحديد والدخان المتصاعد من معبر الرماد. وقف القائد على أسوار قلعة غيديون يراقب المشاعل البعيدة لأسطول هيدرون وهي تقترب من الضفة الشرقية."
      },
      {
        chapterTitle: "الفصل الثاني: مجلس السلالة",
        location: "قلعة غيديون الكبرى",
        text: "في قاعة العرش الكبرى، اجتمع أمراء البيوت السبعة أمام خريطة لوناريس الحجرية. كانت الخيوط الحمراء التي تحدد حدود المملكتين قد تقطعت، ولم يعد هناك مجال للصلح قبل شروق شمس الغد."
      }
    ]
  };

  const demoArticle = {
    id: "art-demo-worldbuilding",
    title: "أصول بناء السلالات الحاكمة في روايات العصور الوسطى",
    author: "madar_official",
    authorNick: "أرشيف مَدار الملحمي",
    category: "بناء عوالم وسلالات",
    summary: "دراسة أدبية في كيفية صياغة شجرة الملوك، الصراعات الوراثية، وربط الجغرافيا بالقرارات العسكرية في العوالم الخيالية.",
    cover: demoMapImg,
    createdAt: Date.now() - 43200000,
    likes: [],
    ratings: [{ user: "system", stars: 5 }],
    reviews: [],
    comments: [],
    content: "إن قوة أي عالم فانتازي لا تُقاس بحجم خريطته فحسب، بل بعمق تاريخ سلالاته ووضوح الدوافع السياسية لكل مملكة.\n\nحين تضع عاصمة عند مضيق بحري أو جبل حصين، فإنك تخلق سبباً منطقياً للحروب والتحالفات عبر الأجيال."
  };

  const existingMaps = safeReadJSON("madar_maps", []);
  const existingBooks = safeReadJSON("madar_books", []);
  const existingArts = safeReadJSON("madar_articles", []);

  if (!existingMaps.some(m => m.id === demoMap.id)) existingMaps.push(demoMap);
  if (!existingBooks.some(b => b.id === demoBook.id)) existingBooks.push(demoBook);
  if (!existingArts.some(a => a.id === demoArticle.id)) existingArts.push(demoArticle);

  safeWriteJSON("madar_maps", existingMaps);
  safeWriteJSON("madar_books", existingBooks);
  safeWriteJSON("madar_articles", existingArts);
  try { localStorage.setItem("madar_demo_v5", "1"); } catch (e) {}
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
  safeWriteJSON("madar_users", state.users);
  safeWriteJSON("madar_books", state.books);
  safeWriteJSON("madar_articles", state.articles);
  const mapsOk = safeWriteJSON("madar_maps", state.maps);
  if (!mapsOk) {
    showToast("تم الحفظ مع ضغط إضافي للذاكرة المحلية.", false);
  }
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

function formatDate(ts) {
  const date = new Date(ts || Date.now());
  try {
    if (state.calendar === "hijri") {
      return new Intl.DateTimeFormat("ar-SA-u-ca-islamic", { year: "numeric", month: "short", day: "numeric" }).format(date);
    }
    return new Intl.DateTimeFormat(state.lang === "ar" ? "ar-SA" : "en-US", { year: "numeric", month: "short", day: "numeric" }).format(date);
  } catch (e) {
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
  const escaped = String(raw || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  return escaped
    .replace(/^## (.+)$/gm, "<h2>$1</h2>")
    .replace(/^### (.+)$/gm, "<h3>$1</h3>")
    .replace(/^> (.+)$/gm, "<blockquote>$1</blockquote>")
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
}

function defaultAvatarSVG(letter = "م") {
  const safeChar = (letter || "م").charAt(0);
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120'><rect width='100%' height='100%' fill='#12453b'/><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' fill='#e6dcc8' font-size='48' font-family='Tajawal'>${safeChar}</text></svg>`;
  return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}

function awardReaderXP(username, amount) {
  const user = state.users.find(u => u.username === username);
  if (!user || user.xp >= 35000) return;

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
          body: "شكراً لك من القلب على وقتك وتفاعلك الاستثنائي. نبارك لك وصولك إلى قمة مَدار في لائحة المتصدرين!",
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
          body: `تهانينا! بفضل قراءتك وتفاعلك وصلت إلى المستوى ${tier.level} وحصلت على لقب (${tier.title}).`,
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

const app = {
  _initialized: false,
  _xpInterval: null,
  _animInterval: null,
  _draftTimer: null,
  _mapAutoSaveTimer: null,
  _tempCroppedImage: "",
  _resumeData: null,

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

    this.handleHashRouting();
    window.addEventListener("hashchange", () => this.handleHashRouting());

    // إغلاق القوائم المنسدلة أو النافذة المنبثقة عند الضغط خارجها (متوافق مع Safari iOS)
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
      if (!localStorage.getItem("madar_hide_whatsnew_v5")) {
        this.openWhatsNewModal(false);
      }
    }, 1400);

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
    const emailInput = document.getElementById("quick-google-email");
    const email = emailInput?.value.trim().toLowerCase() || "";
    if (!email || !email.includes("@")) {
      showToast("يرجى كتابة بريد Google صحيح أولاً.", true);
      return;
    }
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
    showToast(`أهلاً بك يا ${user.nickname}!`);
  },

  submitLogin() {
    const email = document.getElementById("login-email")?.value.trim().toLowerCase();
    if (!email || !email.includes("@")) return showToast("يرجى إدخال بريد إلكتروني صحيح.", true);
    const found = state.users.find(u => u.email === email);
    if (!found) return showToast("لا يوجد حساب مسجل بهذا البريد. انتقل لإنشاء حساب جديد.", true);
    state.currentUser = found;
    saveAllState();
    this.updateUserUI();
    this.closeModal();
    showToast(`تم تسجيل الدخول بنجاح.`);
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
    if (state.users.some(u => u.email === email)) return showToast("هذا البريد مسجل بالفعل، استخدم تسجيل الدخول.", true);
    if (containsSpecialOrEmoji(rawUser) || containsSpecialOrEmoji(rawNick)) {
      return showToast("يُمنع استخدام الرموز الخاصة أو الإيموجيات في الاسم.", true);
    }
    if (!rawUser || rawUser.length < 4) return showToast("اسم المستخدم يجب ألا يقل عن 4 أحرف.", true);
    if (state.users.some(u => u.username.toLowerCase() === rawUser.toLowerCase())) {
      return showToast("اسم المستخدم مستخدم بالفعل، اختر اسماً آخر.", true);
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
    showToast("تم إنشاء حسابك بنجاح!");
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
    showToast("تم النسخ إلى الحافظة.");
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
                  <div><span class="rank-badge" style="background:${rank.color};">${rank.title} (Lv.${rank.level})</span></div>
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
          <button type="button" class="card-clickable-btn" onclick="app.openWorkDetails('books','${b.id}')">
            <h3 class="card-title">${b.title}</h3>
            <p class="card-excerpt">${b.summary || b.pages[0]?.text || ""}</p>
          </button>
          <div class="card-actions">
            <button type="button" class="btn-primary-sm" onclick="app.openReader('${b.id}')">قراءة (${b.pages.length} ص)</button>
            <span class="rating-badge ${rSum.colorClass}">${rSum.avg} ★</span>
            <button type="button" class="action-chip ${liked ? "active" : ""}" onclick="app.toggleLike('books','${b.id}')">${UI_ICONS.heart} ${b.likes.length}</button>
            <button type="button" class="action-chip ${faved ? "active" : ""}" onclick="app.toggleFavorite('books','${b.id}')">${UI_ICONS.star}</button>
            ${showOwnerControls ? `<button type="button" class="btn-danger-sm" onclick="app.confirmDeleteWork('books','${b.id}')">حذف</button>` : ""}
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
          <button type="button" class="card-clickable-btn" onclick="app.openWorkDetails('articles','${art.id}')">
            <h3 class="card-title">${art.title}</h3>
            <p class="card-excerpt">${art.summary || art.content}</p>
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
          <button type="button" class="card-clickable-btn" onclick="app.openWorkDetails('maps','${m.id}')">
            <h3 class="card-title">${m.title}</h3>
            <p class="card-excerpt">${m.loreGeography || m.lore || "خريطة عالم تفاعلية."}</p>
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
    const canWriteReview = userLevel >= 25;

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

          <p style="line-height:1.9;color:var(--text-main);">${item.summary || item.loreGeography || item.content || ""}</p>

          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding-top:10px;border-top:1px solid var(--border-color);">
            ${startActionBtn}
            <span class="rating-badge ${rSum.colorClass}">${rSum.avg} / 5 ★ (${rSum.count} تقييم)</span>
            <button type="button" class="action-chip ${liked ? "active" : ""}" onclick="app.handleDetailsLike('${kind}','${item.id}')">${UI_ICONS.heart} ${item.likes.length}</button>
            <button type="button" class="action-chip ${faved ? "active" : ""}" onclick="app.handleDetailsFav('${kind}','${item.id}')">${UI_ICONS.star} ${faved ? "في المفضلة" : "أضف للمفضلة"}</button>
            <button type="button" class="action-chip" onclick="app.openReportModal('${kind}','${item.title.replace(/'/g, "")}')">إبلاغ</button>
          </div>

          <div class="form-card" style="margin-top:12px;">
            <h4>قيّم هذا العمل من 5 نجوم</h4>
            <div class="star-picker">
              ${[1, 2, 3, 4, 5].map(num => `
                <button type="button" class="star-pick-btn ${myPrevRating >= num ? "active" : ""}" onclick="app.rateWork('${kind}','${item.id}',${num})">${num}★</button>
              `).join("")}
            </div>

            <div style="margin-top:8px;">
              <strong>المراجعات النقدية (حصرية لأصحاب المستوى 25 فأعلى):</strong>
              ${canWriteReview ? `
                <div style="display:flex;gap:8px;margin-top:8px;">
                  <input type="text" id="work-review-input" placeholder="اكتب مراجعتك الأدبية المفصلة..." style="flex:1;" />
                  <button type="button" class="btn-primary-sm" onclick="app.submitWorkReview('${kind}','${item.id}')">نشر المراجعة</button>
                </div>
              ` : `
                <p style="font-size:0.84rem;color:var(--text-muted);margin-top:4px;">كتابة المراجعات متاحة حصرياً عند وصولك للمستوى 25 (مستواك الحالي: ${userLevel}).</p>
              `}
            </div>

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
    const item = (state[kind] || []).find(x => x.id === id);
    if (!item) return;
    item.ratings = item.ratings || [];
    const existing = item.ratings.find(r => r.user === state.currentUser.username);
    if (existing) existing.stars = stars;
    else item.ratings.push({ user: state.currentUser.username, stars });
    saveAllState();
    showToast(`تم تسجيل تقييمك (${stars} نجوم).`);
    this.openWorkDetails(kind, id);
  },

  submitWorkReview(kind, id) {
    if (!this.requireAuth()) return;
    const lvl = getRankInfo(state.currentUser.xp).level;
    if (lvl < 25) return showToast("كتابة المراجعات حصرية لأصحاب المستوى 25 فأعلى.", true);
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
    showToast("تم نشر مراجعتك.");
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
    for (let i = 0; i < fullText.length; i += 500) {
      chunks.push(fullText.slice(i, i + 500));
    }
    if (chunks.length === 0) chunks.push("");
    art._pages = chunks;

    state.activeArtPageIndex = Math.max(0, Math.min(pageIdx, chunks.length - 1));
    this.navigate("article-reader");
    this.renderArticleReaderPage();
    this.renderCommentsBox("articles", art.id, "article-comments-section", "منشئ المقال");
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

  renderFormattingToolbar(textareaId) {
    return `
      <div class="editor-format-toolbar">
        <button type="button" class="fmt-btn" onclick="app.insertFormatTag('${textareaId}', '## ', '')">عنوان رئيسي</button>
        <button type="button" class="fmt-btn" onclick="app.insertFormatTag('${textareaId}', '### ', '')">عنوان فرعي</button>
        <button type="button" class="fmt-btn" onclick="app.insertFormatTag('${textareaId}', '**', '**')">خط عريض</button>
        <button type="button" class="fmt-btn" onclick="app.insertFormatTag('${textareaId}', '> ', '')">اقتباس</button>
        <button type="button" class="fmt-btn" onclick="app.insertFormatTag('${textareaId}', '«', '»')">تنصيص «»</button>
      </div>
    `;
  },

  insertFormatTag(textareaId, prefix, suffix) {
    const ta = document.getElementById(textareaId);
    if (!ta) return;
    const start = ta.selectionStart;
    const end = ta.selectionEnd;
    const selected = ta.value.substring(start, end) || "نص";
    ta.value = ta.value.substring(0, start) + prefix + selected + suffix + ta.value.substring(end);
    ta.focus();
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
              sub: c.status, desc: `المملكة: ${c.house || "-"} • المنصب: ${c.role || "-"}`, likes: c.likes || []
            });
          }
        });
      }
      if (state.encycSubTab === "all" || state.encycSubTab === "events") {
        (m.events || []).forEach(e => {
          if (state.encycFilterVal === "all" || e.subType === state.encycFilterVal) {
            items.push({
              kind: "events", mapId: m.id, mapTitle: m.title, id: e.id, name: e.name,
              sub: e.subType, desc: `الجيوش: ${e.armies || 0} • المنتصر: ${e.winner || "-"}`, likes: e.likes || []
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
            <div class="card-top-meta"><span>عالم: ${it.mapTitle}</span><span>${it.sub}</span></div>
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

    const detailsHTML = kind === "characters"
      ? `<p><strong>الحالة:</strong> ${item.status} | <strong>العمر:</strong> ${item.age || "-"} | <strong>الوفاة:</strong> ${item.deathDate || "-"} | <strong>القاتل:</strong> ${item.killer || "-"}</p>
         <p><strong>العائلة/المملكة:</strong> ${item.house || "-"} | <strong>المنصب:</strong> ${item.role || "-"}</p>
         <p><strong>الحلفاء:</strong> ${item.allies || "-"} | <strong>الأعداء:</strong> ${item.enemies || "-"}</p>`
      : kind === "events"
      ? `<p><strong>النوع:</strong> ${item.subType} | <strong>الجيوش:</strong> ${item.armies || 0} | <strong>المنتصر:</strong> ${item.winner || "-"}</p>
         <p><strong>الحلفاء:</strong> ${item.hasAllies === "نعم" ? item.alliesNames : "لا يوجد"}</p>
         <p>${item.desc || ""}</p>`
      : `<p><strong>التصنيف:</strong> ${item.subType}</p><p>${item.desc || ""}</p>`;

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
        <div class="lb-row ${isMe ? "highlight-me" : ""}">
          <div style="display:flex;align-items:center;gap:10px;">
            <strong>#${rankNum}</strong>
            <button type="button" class="author-link-btn" onclick="app.openCreatorProfile('${u.username}')">${u.nickname}</button>
            <span class="rank-badge" style="background:${r.color};">${r.title}</span>
          </div>
          <span>المستوى ${r.level} (${u.xp} XP)</span>
        </div>
      `;
    }).join("") || `<div class="empty-state">لا يوجد متنافسون في اللائحة بعد. ابدأ القراءة والتفاعل لتتصدر!</div>`;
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
      showToast("تمت الإزالة من المفضلة.");
    } else {
      arr.push(id);
      showToast("تمت الإضافة إلى المفضلة ★");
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
        <button type="button" class="btn-primary" ${bCount >= 3 ? "disabled" : ""} onclick="app.openCreateBookModal()">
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

  openCreateBookModal() {
    const u = state.currentUser;
    if (state.books.filter(b => b.author === u.username).length >= 3) {
      return showToast("وصلت للحد الأقصى المسموح به للكتب (3 كتب).", true);
    }
    const myMaps = state.maps.filter(m => m.author === u.username);
    if (myMaps.length === 0) {
      return showToast("يجب أن تنشئ خريطة أولاً لربط كتابك بها قبل النشر.", true);
    }

    const draft = safeReadJSON("madar_draft_book", {});
    this._selectedBookMapId = myMaps[0].id;
    this._selectedBookCat = WORK_CATEGORIES[0].value;

    this.openModal(`
      <h2>إنشاء كتاب جديد</h2>
      <div class="form-card" style="margin-top:10px;">
        <input type="text" id="new-book-title" placeholder="عنوان الكتاب" value="${draft.title || ""}" />
        <label>التصنيف الأدبي:</label>
        <div id="new-book-cat-dropdown" class="custom-select-wrap" style="width:100%;"></div>
        <textarea id="new-book-summary" rows="2" placeholder="نبذة مختصرة عن الرواية وعالمها..."></textarea>
        <label>غلاف / صورة رمزية للكتاب:</label>
        <input type="file" accept="image/*" onchange="app.handleImageCropUpload(event, 'bookCover')" />
        <label>الخريطة المرتبطة بالكتاب (إلزامي):</label>
        <div id="new-book-map-dropdown" class="custom-select-wrap" style="width:100%;"></div>

        <label style="display:flex;align-items:center;gap:6px;cursor:pointer;">
          <input type="checkbox" id="toggle-chapter-p1" onchange="document.getElementById('new-book-ch1').classList.toggle('hidden', !this.checked)" />
          <span>إضافة عنوان فصل لهذه الصفحة (اختياري)</span>
        </label>
        <input type="text" id="new-book-ch1" class="hidden" placeholder="مثال: الفصل الأول: عرش الرماد" />

        <input type="text" id="new-book-loc" placeholder="موقع أحداث الصفحة الأولى على الخريطة" />
        ${this.renderFormattingToolbar("new-book-page1")}
        <textarea id="new-book-page1" rows="5" maxlength="500" placeholder="نص الصفحة الأولى (500 حرف كحد أقصى)...">${draft.page1 || ""}</textarea>
        <button type="button" class="btn-primary" onclick="app.publishBook()">نشر الكتاب</button>
      </div>
    `);

    this.renderCustomDropdown("new-book-cat-dropdown", WORK_CATEGORIES, this._selectedBookCat, val => { this._selectedBookCat = val; });
    this.renderCustomDropdown("new-book-map-dropdown", myMaps.map(m => ({ value: m.id, label: m.title })), this._selectedBookMapId, val => { this._selectedBookMapId = val; });

    clearInterval(this._draftTimer);
    this._draftTimer = setInterval(() => {
      const t = document.getElementById("new-book-title")?.value || "";
      const p = document.getElementById("new-book-page1")?.value || "";
      if (t || p) {
        safeWriteJSON("madar_draft_book", { title: t, page1: p });
        safeWriteJSON("madar_resume_state", { type: "draft_book", title: t || "مسودة كتاب غير منشورة" });
      }
    }, 10000);
  },

  publishBook() {
    const u = state.currentUser;
    if (state.books.filter(b => b.author === u.username).length >= 3) return;
    const title = document.getElementById("new-book-title").value.trim();
    const summary = document.getElementById("new-book-summary").value.trim();
    const mapId = this._selectedBookMapId;
    const location = document.getElementById("new-book-loc").value.trim();
    const chEnabled = document.getElementById("toggle-chapter-p1").checked;
    const chapterTitle = chEnabled ? document.getElementById("new-book-ch1").value.trim() : "";
    const page1 = document.getElementById("new-book-page1").value.trim();

    if (!title || !page1) return showToast("يرجى إكمال عنوان الكتاب ونص الصفحة الأولى.", true);

    state.books.unshift({
      id: "book-" + Date.now(),
      title,
      author: u.username,
      authorNick: u.nickname,
      category: this._selectedBookCat,
      summary,
      cover: this._tempCroppedImage || "",
      mapId,
      createdAt: Date.now(),
      likes: [],
      ratings: [],
      reviews: [],
      comments: [],
      pages: [{ chapterTitle, text: page1.slice(0, 500), location }]
    });

    this._tempCroppedImage = "";
    try {
      localStorage.removeItem("madar_draft_book");
      localStorage.removeItem("madar_resume_state");
    } catch (e) {}
    clearInterval(this._draftTimer);
    saveAllState();
    this.closeModal();
    this.renderLibrary();
    showToast("تم نشر الكتاب بنجاح!");
  },

  openCreateArticleModal() {
    const u = state.currentUser;
    if (state.articles.filter(a => a.author === u.username).length >= 5) {
      return showToast("وصلت للحد الأقصى المسموح به للمقالات (5 مقالات).", true);
    }
    const draft = safeReadJSON("madar_draft_art", {});
    this._selectedArtCat = WORK_CATEGORIES[2].value;

    this.openModal(`
      <h2>كتابة مقال جديد</h2>
      <div class="form-card" style="margin-top:10px;">
        <input type="text" id="new-art-title" placeholder="عنوان المقال" value="${draft.title || ""}" />
        <label>التصنيف:</label>
        <div id="new-art-cat-dropdown" class="custom-select-wrap" style="width:100%;"></div>
        <textarea id="new-art-summary" rows="2" placeholder="نبذة مختصرة عن المقال..."></textarea>
        <label>صورة رمزية للمقال:</label>
        <input type="file" accept="image/*" onchange="app.handleImageCropUpload(event, 'artCover')" />
        ${this.renderFormattingToolbar("new-art-content")}
        <textarea id="new-art-content" rows="6" maxlength="1000" placeholder="نص المقال (1000 حرف كحد أقصى)...">${draft.content || ""}</textarea>
        <button type="button" class="btn-primary" onclick="app.publishArticle()">نشر المقال</button>
      </div>
    `);

    this.renderCustomDropdown("new-art-cat-dropdown", WORK_CATEGORIES, this._selectedArtCat, val => { this._selectedArtCat = val; });

    clearInterval(this._draftTimer);
    this._draftTimer = setInterval(() => {
      const t = document.getElementById("new-art-title")?.value || "";
      const c = document.getElementById("new-art-content")?.value || "";
      if (t || c) {
        safeWriteJSON("madar_draft_art", { title: t, content: c });
        safeWriteJSON("madar_resume_state", { type: "draft_article", title: t || "مسودة مقال غير منشورة" });
      }
    }, 10000);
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
      content: content.slice(0, 1000)
    });

    this._tempCroppedImage = "";
    try {
      localStorage.removeItem("madar_draft_art");
      localStorage.removeItem("madar_resume_state");
    } catch (e) {}
    clearInterval(this._draftTimer);
    saveAllState();
    this.closeModal();
    this.renderLibrary();
    showToast("تم نشر المقال بنجاح!");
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
    showToast("تم حذف العمل.");
  },

  handleImageCropUpload(event, targetType) {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = e => {
      const img = new Image();
      img.onload = () => {
        this.openModal(`
          <h3>تحديد وقص الصورة بدقة</h3>
          <p style="font-size:0.84rem;color:var(--text-muted);text-align:center;">اسحب الصورة بإصبعك داخل الإطار وحدد مستوى التقريب:</p>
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
          // ضغط الصورة بصيغة JPEG لتفادي امتلاء ذاكرة Safari
          const croppedData = cCanvas.toDataURL("image/jpeg", 0.72);
          if (targetType === "avatar" && state.currentUser) {
            state.currentUser.avatar = croppedData;
            const u = state.users.find(x => x.username === state.currentUser.username);
            if (u) u.avatar = croppedData;
            saveAllState();
            this.updateUserUI();
            this.closeModal();
            this.openCreatorProfile(state.currentUser.username);
            showToast("تم تحديث الصورة الشخصية.");
          } else if (targetType === "cover" && state.currentUser) {
            state.currentUser.cover = croppedData;
            const u = state.users.find(x => x.username === state.currentUser.username);
            if (u) u.cover = croppedData;
            saveAllState();
            this.closeModal();
            this.openCreatorProfile(state.currentUser.username);
            showToast("تم تحديث صورة الغلاف.");
          } else if (targetType === "map") {
            const mCanvas = document.getElementById("world-map-canvas");
            const mCtx = mCanvas.getContext("2d");
            const finalImg = new Image();
            finalImg.onload = () => {
              mCtx.drawImage(finalImg, 0, 0, mCanvas.width, mCanvas.height);
              state.mapDrawingSnapshot = mCanvas.toDataURL("image/jpeg", 0.72);
              this.redrawPinsOnCanvas();
            };
            finalImg.src = croppedData;
            this.closeModal();
            showToast("تم إدراج الصورة في الخريطة.");
          } else {
            this._tempCroppedImage = croppedData;
            this.closeModal();
            showToast("تم اعتماد الغلاف بنجاح.");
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

    document.getElementById("prof-level-label").textContent = `المستوى ${rank.level} / 60`;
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
        <label>تغيير الصورة الشخصية (مع أداة القص البصرية):</label>
        <input type="file" accept="image/*" onchange="app.handleImageCropUpload(event, 'avatar')" />
        <label>تغيير صورة الغلاف (مع أداة القص البصرية):</label>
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
    if (containsSpecialOrEmoji(nick)) return showToast("يُمنع استخدام الرموز الخاصة والإيموجيات.", true);
    if (getRankInfo(u.xp).level < 60 && nick) u.nickname = nick;
    u.bio = bio;
    state.currentUser = { ...u };
    saveAllState();
    this.updateUserUI();
    this.closeModal();
    this.openCreatorProfile(u.username);
    showToast("تم حفظ التعديلات.");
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
      showToast("تم إلغاء المتابعة.");
    } else {
      target.followers.push(me);
      showToast(`أنت تتابع ${target.nickname} الآن.`);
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

    const addPageBtn = document.getElementById("reader-add-page-btn");
    if (state.currentUser && state.currentUser.username === book.author) addPageBtn.classList.remove("hidden");
    else addPageBtn.classList.add("hidden");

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
    document.getElementById("reader-content").innerHTML = renderFormattedText(pageObj.text || "");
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

  openEventLocationModal() {
    const book = state.books.find(b => b.id === state.activeBookId);
    if (!book) return;
    const map = state.maps.find(m => m.id === book.mapId);
    const pageObj = book.pages[state.activePageIndex];
    const locName = (pageObj?.location || "").trim();

    if (!map) return this.openModal(`<h3>موقع الأحداث</h3><p>لم يتم العثور على خريطة مرتبطة بهذا الكتاب.</p>`);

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
        <label style="display:flex;align-items:center;gap:6px;cursor:pointer;">
          <input type="checkbox" id="toggle-new-chapter" onchange="document.getElementById('add-page-chapter').classList.toggle('hidden', !this.checked)" />
          <span>بدء فصل جديد وإضافة عنوان (اختياري)</span>
        </label>
        <input type="text" id="add-page-chapter" class="hidden" placeholder="مثال: الفصل الثاني: حصار الشمال" />
        <input type="text" id="add-page-loc" placeholder="موقع الأحداث على الخريطة" />
        ${this.renderFormattingToolbar("add-page-text")}
        <textarea id="add-page-text" rows="6" maxlength="500" placeholder="اكتب نص الصفحة (500 حرف كحد أقصى)..."></textarea>
        <button type="button" class="btn-primary" onclick="app.confirmAddPage()">إضافة الصفحة</button>
      </div>
    `);
  },

  confirmAddPage() {
    const book = state.books.find(b => b.id === state.activeBookId);
    const text = document.getElementById("add-page-text").value.trim();
    const location = document.getElementById("add-page-loc").value.trim();
    const chOn = document.getElementById("toggle-new-chapter").checked;
    const chapterTitle = chOn ? document.getElementById("add-page-chapter").value.trim() : "";
    if (!book || !text) return;
    book.pages.push({ chapterTitle, text: text.slice(0, 500), location });
    saveAllState();
    this.closeModal();
    this.openReader(book.id, book.pages.length - 1);
    showToast("تمت إضافة الصفحة.");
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
      ${(map.characters || []).filter(c => !c.hidden).map(c => `<div class="comment-item"><strong>${c.name}</strong> - ${c.role} (${c.house})</div>`).join("")}
    `);
  },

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

    ["map-lore-geography", "map-lore-ancestors", "map-lore-kingdoms", "map-lore-myths"].forEach(id => {
      document.getElementById(id).disabled = state.mapReadOnly;
    });
    document.getElementById("map-lore-geography").value = existing?.loreGeography || "";
    document.getElementById("map-lore-ancestors").value = existing?.loreAncestors || "";
    document.getElementById("map-lore-kingdoms").value = existing?.loreKingdoms || "";
    document.getElementById("map-lore-myths").value = existing?.loreMyths || "";

    state.mapSpoilerVal = existing?.spoilerMode || "open";
    const ownerSpoilerBox = document.getElementById("map-spoiler-owner-box");
    const readonlySpoilerBadge = document.getElementById("map-spoiler-readonly-badge");

    if (state.mapReadOnly) {
      ownerSpoilerBox.classList.add("hidden");
      readonlySpoilerBadge.classList.remove("hidden");
      const labelMap = {
        open: "حالة الحرق: مفتوح لجميع القرّاء (يحدده صاحب الخريطة فقط)",
        after_finish: "حالة الحرق: يفتح بعد إنهاء القارئ للكتاب (يحدده صاحب الخريطة فقط)",
        locked: "حالة الحرق: مقفل لمنع الحرق (يحدده صاحب الخريطة فقط)"
      };
      readonlySpoilerBadge.textContent = labelMap[state.mapSpoilerVal] || labelMap.open;
    } else {
      ownerSpoilerBox.classList.remove("hidden");
      readonlySpoilerBadge.classList.add("hidden");
      this.renderCustomDropdown("map-spoiler-dropdown", [
        { value: "open", label: "مفتوح لجميع القرّاء" },
        { value: "after_finish", label: "يفتح بعد إنهاء القارئ للكتاب" },
        { value: "locked", label: "مقفل لمنع الحرق" }
      ], state.mapSpoilerVal, val => { state.mapSpoilerVal = val; });
    }

    state.mapDrawingSnapshot = existing?.drawingData || existing?.imageData || "";
    this.initMapCanvas();
    this.refreshMapSubLists();

    clearInterval(this._mapAutoSaveTimer);
    if (!state.mapReadOnly && existing && state.currentUser) {
      this._mapAutoSaveTimer = setInterval(() => {
        if (state.currentPage === "map-studio" && !state.mapReadOnly) {
          this.saveMap(true);
          const badge = document.getElementById("map-autosave-badge");
          badge.classList.remove("hidden");
          setTimeout(() => badge.classList.add("hidden"), 2500);
        }
      }, 15000);
    }

    if (existing) this.renderCommentsBox("maps", existing.id, "map-comments-section", "صاحب الخريطة");
    else document.getElementById("map-comments-section").innerHTML = "";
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

    const getX = cx => ((cx - canvas.getBoundingClientRect().left) / canvas.getBoundingClientRect().width) * canvas.width;
    const getY = cy => ((cy - canvas.getBoundingClientRect().top) / canvas.getBoundingClientRect().height) * canvas.height;
    let drawing = false;

    const handleStart = (cx, cy) => {
      const x = getX(cx), y = getY(cy);
      const hit = state.mapPins.find(p => Math.hypot(p.x - x, p.y - y) < 26);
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
        state.mapDrawingSnapshot = canvas.toDataURL("image/jpeg", 0.72);
        this.redrawPinsOnCanvas();
        return;
      }

      drawing = true;
      ctx.beginPath();
      ctx.moveTo(x, y);
    };

    const handleMove = (cx, cy) => {
      if (!drawing || state.mapReadOnly) return;
      const x = getX(cx), y = getY(cy);
      const size = Number(document.getElementById("map-brush-size").value);
      const color = document.getElementById("map-color-picker").value;

      ctx.lineWidth = size;
      ctx.lineCap = "round";
      if (state.mapTool === "eraser") { ctx.strokeStyle = "#f5efe0"; ctx.setLineDash([]); }
      else if (state.mapTool === "border") { ctx.strokeStyle = color; ctx.setLineDash([12, 8]); }
      else { ctx.strokeStyle = color; ctx.setLineDash([]); }
      ctx.lineTo(x, y);
      ctx.stroke();
    };

    const handleEnd = () => {
      if (drawing) {
        drawing = false;
        ctx.setLineDash([]);
        state.mapDrawingSnapshot = canvas.toDataURL("image/jpeg", 0.72);
      }
    };

    canvas.onmousedown = e => handleStart(e.clientX, e.clientY);
    canvas.onmousemove = e => handleMove(e.clientX, e.clientY);
    canvas.onmouseup = handleEnd;
    canvas.ontouchstart = e => { if (state.mapTool !== "pan") e.preventDefault(); if (e.touches[0]) handleStart(e.touches[0].clientX, e.touches[0].clientY); };
    canvas.ontouchmove = e => { if (state.mapTool !== "pan") e.preventDefault(); if (e.touches[0]) handleMove(e.touches[0].clientX, e.touches[0].clientY); };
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
    if (type === "event" && state.mapEvents.length >= 20) return showToast("الحد الأقصى للأحداث 20 حدثاً.", true);
    if (type === "city" && state.mapCities.length >= 15) return showToast("الحد الأقصى للمدن 15 مدينة.", true);

    const subOpts = type === "city"
      ? [{ value: "عاصمة", label: "مدينة كبرى / عاصمة" }, { value: "قرية", label: "قرية" }, { value: "ميناء", label: "ميناء" }, { value: "مخيم عسكري", label: "مخيم عسكري" }, { value: "قلعة", label: "قلعة وحصن" }]
      : type === "event"
      ? [{ value: "معركة", label: "معركة" }, { value: "تحالف", label: "تحالف" }, { value: "زواج سياسي", label: "زواج سياسي" }, { value: "تتويج", label: "تتويج" }, { value: "كارثة", label: "كارثة / سقوط" }]
      : [{ value: "قائد عسكري", label: "تحرك قائد عسكري" }, { value: "معسكر", label: "معسكر جيش" }];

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

    this.renderCustomDropdown("pin-subtype-dropdown", subOpts, this._pinSubTypeVal, val => { this._pinSubTypeVal = val; });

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
    if (!name) return showToast("يرجى كتابة الاسم.", true);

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
    showToast("تم تثبيت المعلم على الخريطة.");
  },

  openCharacterForm() {
    if (state.mapReadOnly) return;
    if (state.mapCharacters.length >= 30) return showToast("الحد الأقصى للشخصيات في الخريطة 30 شخصية.", true);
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
    if (!name) return showToast("يرجى كتابة اسم الشخصية.", true);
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
    showToast("تمت إضافة الشخصية.");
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
    if (kind === "characters") state.mapCharacters = state.mapCharacters.filter(c => c.id !== id);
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

    const dataUrl = out.toDataURL("image/png");
    this.openModal(`
      <h3>تم تجهيز صورة الخريطة</h3>
      <img src="${dataUrl}" alt="خريطة مَدار" style="width:100%;border-radius:12px;margin:10px 0;border:1px solid var(--border-color);" />
      <a href="${dataUrl}" download="madar-map-${Date.now()}.png" class="btn-primary" style="width:100%;text-decoration:none;">تحميل الصورة إلى جهازك</a>
    `);
  },

  saveMap(isSilentAutoSave = false) {
    if (!this.requireAuth()) return;
    const u = state.currentUser;
    const title = document.getElementById("map-title-input").value.trim() || "خريطة عالم جديد";
    const imageData = document.getElementById("world-map-canvas").toDataURL("image/jpeg", 0.72);
    const loreGeography = document.getElementById("map-lore-geography").value.trim();
    const loreAncestors = document.getElementById("map-lore-ancestors").value.trim();
    const loreKingdoms = document.getElementById("map-lore-kingdoms").value.trim();
    const loreMyths = document.getElementById("map-lore-myths").value.trim();
    const spoilerMode = state.mapSpoilerVal;

    if (state.activeMapId) {
      const m = state.maps.find(x => x.id === state.activeMapId);
      if (m && m.author === u.username) {
        m.title = title;
        m.imageData = imageData;
        m.drawingData = state.mapDrawingSnapshot;
        m.loreGeography = loreGeography;
        m.loreAncestors = loreAncestors;
        m.loreKingdoms = loreKingdoms;
        m.loreMyths = loreMyths;
        m.spoilerMode = spoilerMode;
        m.pins = state.mapPins;
        m.characters = state.mapCharacters;
        m.events = state.mapEvents;
        m.cities = state.mapCities;
      }
    } else if (!isSilentAutoSave) {
      if (state.maps.filter(m => m.author === u.username).length >= 3) {
        return showToast("وصلت للحد الأقصى المسموح به للخرائط (3 خرائط).", true);
      }
      state.maps.unshift({
        id: "map-" + Date.now(),
        title,
        author: u.username,
        authorNick: u.nickname,
        category: "بناء عوالم وسلالات",
        createdAt: Date.now(),
        likes: [],
        ratings: [],
        reviews: [],
        comments: [],
        imageData,
        drawingData: state.mapDrawingSnapshot,
        loreGeography,
        loreAncestors,
        loreKingdoms,
        loreMyths,
        spoilerMode,
        pins: state.mapPins,
        characters: state.mapCharacters,
        events: state.mapEvents,
        cities: state.mapCities
      });
    }

    saveAllState();
    if (!isSilentAutoSave) {
      this.navigate("library");
      showToast("تم حفظ الخريطة بنجاح!");
    }
  },

  performGlobalSearch() {
    const q = (document.getElementById("global-search-input")?.value || "").trim().toLowerCase();
    const typeF = state.searchTypeVal;
    const sortF = state.searchSortVal;
    const grid = document.getElementById("search-results-grid");

    if (!q) {
      grid.innerHTML = `<div class="empty-state">اكتب اسم العنوان في مربع البحث أعلاه للوصول السريع.</div>`;
      return;
    }

    let results = [];
    if (typeF === "all" || typeF === "books") {
      state.books.filter(b => b.title.toLowerCase().includes(q))
        .forEach(b => results.push({ title: b.title, likes: b.likes.length, date: b.createdAt, html: this.renderBookCard(b) }));
    }
    if (typeF === "all" || typeF === "articles") {
      state.articles.filter(a => a.title.toLowerCase().includes(q))
        .forEach(a => results.push({ title: a.title, likes: a.likes.length, date: a.createdAt, html: this.renderArticleCard(a) }));
    }
    if (typeF === "all" || typeF === "maps") {
      state.maps.filter(m => m.title.toLowerCase().includes(q))
        .forEach(m => results.push({ title: m.title, likes: m.likes.length, date: m.createdAt, html: this.renderMapCard(m) }));
    }
    state.maps.forEach(m => {
      if (typeF === "all" || typeF === "characters") {
        (m.characters || []).filter(c => !c.hidden && c.name.toLowerCase().includes(q))
          .forEach(c => results.push({
            title: c.name, likes: (c.likes || []).length, date: m.createdAt,
            html: `<div class="work-card"><div class="card-body"><span style="font-size:0.8rem;color:var(--accent);">شخصية في ${m.title}</span><h3>${c.name}</h3><p>${c.role || ""}</p></div></div>`
          }));
      }
      if (typeF === "all" || typeF === "events") {
        (m.events || []).filter(e => e.name.toLowerCase().includes(q))
          .forEach(e => results.push({
            title: e.name, likes: (e.likes || []).length, date: m.createdAt,
            html: `<div class="work-card"><div class="card-body"><span style="font-size:0.8rem;color:var(--accent);">حدث في ${m.title}</span><h3>${e.name}</h3><p>${e.desc || ""}</p></div></div>`
          }));
      }
      if (typeF === "all" || typeF === "cities") {
        (m.cities || []).filter(ct => ct.name.toLowerCase().includes(q))
          .forEach(ct => results.push({
            title: ct.name, likes: (ct.likes || []).length, date: m.createdAt,
            html: `<div class="work-card"><div class="card-body"><span style="font-size:0.8rem;color:var(--accent);">مدينة في ${m.title}</span><h3>${ct.name}</h3><p>${ct.desc || ""}</p></div></div>`
          }));
      }
    });

    results.sort((a, b) => {
      if (sortF === "likes") return b.likes - a.likes;
      if (sortF === "alpha") return a.title.localeCompare(b.title, "ar");
      return b.date - a.date;
    });

    grid.innerHTML = results.map(r => r.html).join("") || `<div class="empty-state">لا توجد نتائج مطابقة لهذا العنوان.</div>`;
  },

  selectHowToDemo(stepIdx, btnEl) {
    if (btnEl) {
      document.querySelectorAll("#howto-tabs .pill-tab").forEach(b => b.classList.remove("active"));
      btnEl.classList.add("active");
    }
    const stage = document.getElementById("howto-stage");
    if (!stage) return;

    const demos = [
      `
        <span class="mock-step-badge">الخطوة ١ من ٤ • إنشاء حساب كاتب</span>
        <h3>سجّل دخولك خلال ثوانٍ واختر اسمك الفريد</h3>
        <p style="font-size:0.9rem;color:var(--text-muted);">اضغط على زر «دخول / حساب جديد» في الأعلى، ثم أدخل بريدك واختر اسم المستخدم الخاص بك.</p>
        <div class="mock-ui-frame">
          <div style="display:flex;flex-direction:column;gap:8px;max-width:340px;">
            <div style="padding:8px 12px;border:1px solid var(--border-color);border-radius:8px;background:var(--bg-main);">writer@madar.world</div>
            <div style="padding:8px 12px;border:1px solid var(--border-color);border-radius:8px;background:var(--bg-main);">@lord_orion</div>
            <button type="button" class="btn-primary-sm" onclick="app.openAuthModal('register')">جرّب إنشاء حسابك الآن</button>
          </div>
        </div>
      `,
      `
        <span class="mock-step-badge">الخطوة ٢ من ٤ • رسم خريطة العالم</span>
        <h3>ابنِ خريطة قاراتك وثبّت المدن والجيوش</h3>
        <p style="font-size:0.9rem;color:var(--text-muted);">من تبويب «مكتبتي» اضغط على زر «+ إنشاء جديد» ثم اختر رسم خريطة عالم، واستخدم الفرشاة والدبابيس.</p>
        <div class="mock-ui-frame">
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
            <span class="tool-btn active">فرشاة</span>
            <span class="tool-btn">الحدود</span>
            <span class="tool-btn">+ مدينة</span>
            <span class="tool-btn">+ قادة وجيوش</span>
            <span class="tool-btn">+ حدث</span>
          </div>
          <button type="button" class="btn-primary-sm" onclick="app.openMapStudio('map-demo-lunaris')">استعرض خريطة تجريبية حية</button>
        </div>
      `,
      `
        <span class="mock-step-badge">الخطوة ٣ من ٤ • نشر كتاب وربطه</span>
        <h3>اربط روايتك بخريطتك واكتب فصولك</h3>
        <p style="font-size:0.9rem;color:var(--text-muted);">اختر الخريطة المرتبطة بكتابك، وحدد موقع الأحداث في كل صفحة مع تنسيق العناوين والاقتباسات.</p>
        <div class="mock-ui-frame">
          <div style="padding:10px;border-radius:8px;background:var(--bg-main);border:1px solid var(--border-color);margin-bottom:8px;">
            <strong>الخريطة المرتبطة:</strong> أطلس قارة لوناريس<br/>
            <strong>موقع أحداث الصفحة:</strong> معركة معبر الرماد
          </div>
          <button type="button" class="btn-primary-sm" onclick="app.openReader('book-demo-chronicles')">افتح كتاباً تجريبياً في القارئ</button>
        </div>
      `,
      `
        <span class="mock-step-badge">الخطوة ٤ من ٤ • تتبع موقع الأحداث</span>
        <h3>اعرف أين تقع أحداث الصفحة بنقرة واحدة</h3>
        <p style="font-size:0.9rem;color:var(--text-muted);">أثناء قراءتك لأي كتاب، اضغط على زر «موقع الأحداث» في شريط القارئ العلوي لتظهر لك الخريطة المصغرة ونقطة الحدث النابضة.</p>
        <div class="mock-ui-frame">
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            <span class="btn-sm">موقع الأحداث</span>
            <span class="btn-primary-sm">معلومات العالم</span>
          </div>
        </div>
      `
    ];
    stage.innerHTML = demos[stepIdx] || demos[0];
  },

  openFeedbackModal() {
    this.openModal(`
      <h2>اقترح ميزة أو بلّغ عن مشكلة</h2>
      <p style="font-size:0.88rem;color:var(--text-muted);margin:6px 0 12px;">تصل رسالتك مباشرة إلى لوحة الإدارة وإلى بريد المؤسس (${FEEDBACK_EMAIL}).</p>
      <div class="form-card">
        <input type="text" id="fb-title" placeholder="عنوان الاقتراح أو المشكلة..." />
        <textarea id="fb-body" rows="4" placeholder="اشرح فكرتك أو المشكلة بالتفصيل..."></textarea>
        <button type="button" class="btn-primary" onclick="app.submitFeedback()">إرسال الآن</button>
      </div>
    `);
  },

  submitFeedback() {
    const title = document.getElementById("fb-title")?.value.trim();
    const body = document.getElementById("fb-body")?.value.trim();
    if (!title || !body) return showToast("يرجى كتابة العنوان والتفاصيل.", true);

    const sender = state.currentUser ? `${state.currentUser.nickname} (@${state.currentUser.username})` : "زائر";
    const email = state.currentUser?.email || "غير مسجل";

    state.supportMsgs.unshift({
      id: "fb-" + Date.now(),
      name: sender,
      email,
      subject: "[اقتراح/ملاحظة] " + title,
      message: body,
      createdAt: Date.now()
    });
    saveAllState();

    this.closeModal();
    showToast("تم إرسال رسالتك إلى الإدارة بنجاح!");
  },

  openReportModal(kind, title) {
    if (!this.requireAuth()) return;
    this.openModal(`
      <h3>إبلاغ عن محتوى</h3>
      <p style="font-size:0.88rem;color:var(--text-muted);margin:6px 0 10px;">العمل المُبلّغ عنه: <strong>${title}</strong></p>
      <div class="form-card">
        <textarea id="report-reason-input" rows="3" placeholder="اذكر سبب الإبلاغ بوضوح..."></textarea>
        <button type="button" class="btn-danger-sm" onclick="app.submitReportModal('${kind}','${title}')">إرسال البلاغ للإدارة</button>
      </div>
    `);
  },

  submitReportModal(kind, title) {
    const reason = document.getElementById("report-reason-input")?.value.trim();
    if (!reason) return showToast("يرجى كتابة سبب الإبلاغ.", true);
    state.reports.unshift({
      id: "rep-" + Date.now(),
      reporter: state.currentUser.username,
      kind,
      title,
      reason,
      createdAt: Date.now()
    });
    saveAllState();
    this.closeModal();
    showToast("تم إرسال بلاغك إلى الإدارة.");
  },

  submitSupportForm(e) {
    e.preventDefault();
    if (document.getElementById("support-honeypot").value) return;
    const now = Date.now();
    if (now - state.lastSupportTime < 30000) return showToast("يرجى الانتظار 30 ثانية قبل إرسال رسالة أخرى.", true);

    state.supportMsgs.unshift({
      id: "sup-" + now,
      name: document.getElementById("support-name").value.trim(),
      email: document.getElementById("support-email").value.trim(),
      subject: document.getElementById("support-subject").value.trim(),
      message: document.getElementById("support-message").value.trim(),
      createdAt: now
    });
    state.lastSupportTime = now;
    saveAllState();
    e.target.reset();
    showToast("تم إرسال رسالتك إلى فريق الدعم بنجاح.");
  },

  renderAdminPanel() {
    if (!state.currentUser || state.currentUser.email !== ADMIN_EMAIL) {
      this.navigate("home");
      return;
    }

    document.getElementById("admin-support-list").innerHTML = state.supportMsgs.map(s => `
      <div class="comment-item">
        <div style="display:flex;justify-content:space-between;font-size:0.8rem;color:var(--accent);">
          <strong>${s.name} (${s.email})</strong>
          <span>${formatDate(s.createdAt)}</span>
        </div>
        <div><strong>${s.subject}</strong></div>
        <p>${s.message}</p>
      </div>
    `).join("") || `<p style="font-size:0.86rem;color:var(--text-muted);">لا توجد اقتراحات أو رسائل دعم واردة بعد.</p>`;

    document.getElementById("admin-reports-list").innerHTML = state.reports.map(r => `
      <div class="comment-item">
        <strong>بلاغ ضد (${r.kind}): ${r.title}</strong> - من @${r.reporter}
        <p>${r.reason}</p>
      </div>
    `).join("") || `<p style="font-size:0.86rem;color:var(--text-muted);">لا توجد بلاغات واردة حالياً.</p>`;
  },

  sendAdminBroadcast() {
    if (!state.currentUser || state.currentUser.email !== ADMIN_EMAIL) return;
    const to = state.adminTargetVal || "all";
    const title = document.getElementById("admin-broadcast-title").value.trim();
    const body = document.getElementById("admin-broadcast-body").value.trim();
    if (!title || !body) return showToast("أكمل عنوان ونص الرسالة الإدارية.", true);

    state.notifications.unshift({
      id: "adm-" + Date.now(),
      to,
      from: "إدارة مَدار",
      title,
      body,
      readBy: [],
      createdAt: Date.now()
    });
    saveAllState();
    document.getElementById("admin-broadcast-title").value = "";
    document.getElementById("admin-broadcast-body").value = "";
    this.updateUserUI();
    showToast("تم إرسال الرسالة الإدارية بنجاح.");
  },

  checkSmartResume() {
    const saved = safeReadJSON("madar_resume_state", null);
    if (!saved) return;
    this._resumeData = saved;

    const banner = document.getElementById("resume-banner");
    const textEl = document.getElementById("resume-text");
    const bar = document.getElementById("resume-timer-bar");
    if (!banner || !textEl || !bar) return;

    textEl.textContent = saved.type === "read"
      ? `كنت تقرأ «${saved.bookTitle}» (الصفحة ${saved.pageIndex + 1})`
      : `لديك مسودة محفوظة: ${saved.title}`;

    banner.classList.remove("hidden");
    let sec = 30;
    const t = setInterval(() => {
      sec--;
      bar.style.width = `${(sec / 30) * 100}%`;
      if (sec <= 0) {
        clearInterval(t);
        this.dismissResume();
      }
    }, 1000);
  },

  executeResume() {
    const d = this._resumeData;
    this.dismissResume();
    if (!d) return;
    if (d.type === "read") this.openReader(d.bookId, d.pageIndex);
    else if (d.type === "draft_book") this.openCreateBookModal();
    else if (d.type === "draft_article") this.openCreateArticleModal();
  },

  dismissResume() {
    document.getElementById("resume-banner")?.classList.add("hidden");
  },

  openWhatsNewModal(forceShow) {
    if (!forceShow && localStorage.getItem("madar_hide_whatsnew_v5")) return;
    this.openModal(`
      <h2>ما أَضَفْنا في تحديث مَدار</h2>
      <ul style="margin:12px 18px;line-height:1.9;">
        <li>تحسين كامل لاستجابة اللمس والأزرار في متصفح Safari على الآيفون.</li>
        <li>ضغط تلقائي للصور وتحصين التخزين المحلي لمنع توقف الحفظ.</li>
        <li>نوافذ داخلية أنيقة بدلاً من نوافذ المتصفح المنبثقة المحظورة.</li>
        <li>دعم كامل للخرائط التفاعلية، القارئ، الموسوعة، ولائحة المتصدرين.</li>
      </ul>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:14px;">
        <label style="font-size:0.86rem;cursor:pointer;"><input type="checkbox" id="dont-show-whatsnew" /> عدم العرض مرة أخرى</label>
        <button type="button" class="btn-primary-sm" onclick="app.closeWhatsNew()">فهمت</button>
      </div>
    `);
  },

  closeWhatsNew() {
    if (document.getElementById("dont-show-whatsnew")?.checked) {
      try { localStorage.setItem("madar_hide_whatsnew_v5", "1"); } catch (e) {}
    }
    this.closeModal();
  },

  renderGuidesAndFAQ() {
    document.getElementById("icons-guide-grid").innerHTML = ICONS_GUIDE.map(ic => `
      <div class="work-card"><div class="card-body"><h3>${ic.name}</h3><p>${ic.desc}</p></div></div>
    `).join("");

    document.getElementById("faq-list").innerHTML = FAQ_DATA.map(([q, a]) => `
      <details class="faq-item"><summary>${q}</summary><p>${a}</p></details>
    `).join("");
  },

  openModal(htmlContent) {
    const box = document.getElementById("app-modal-box");
    const backdrop = document.getElementById("app-modal");
    if (!box || !backdrop) return;
    box.innerHTML = htmlContent;
    backdrop.classList.remove("hidden");
  },

  closeModal() {
    const backdrop = document.getElementById("app-modal");
    if (backdrop) backdrop.classList.add("hidden");
  }
};

window.app = app;
document.addEventListener("DOMContentLoaded", () => app.init());
