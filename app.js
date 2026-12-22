import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  query,
  orderBy,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// ==================== إعدادات Firebase الخاصة بمنصة مَدار ====================
const firebaseConfig = {
  apiKey: "AIzaSyBBT02TxBxAw9IdPtamrlP6WSfe0AauPBw",
  authDomain: "madr-platform.firebaseapp.com",
  projectId: "madr-platform",
  storageBucket: "madr-platform.firebasestorage.app",
  messagingSenderId: "1048933012684",
  appId: "1:1048933012684:web:13cf3489dfb4d19d911e69",
  measurementId: "G-MYGC271LCR"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// البريد المعتمد لصلاحيات الأدمن
const ADMIN_EMAIL = "maznanzih529@gmail.com";
const APP_VERSION_KEY = "madar_whats_new_v2_dismissed";
const SUPPORT_COOLDOWN_MS = 180000; // 3 دقائق تهدئة ضد السبام

// ==================== الحالة العامة للتطبيق ====================
const state = {
  currentUser: JSON.parse(localStorage.getItem("madar_user") || "null"),
  theme: localStorage.getItem("madar_theme") || "light",
  authMode: "login",
  activeFeed: "top-books",
  sortBy: "newest",
  activeLibraryTab: "books",
  creatorType: "book",
  selectedBookMapId: "",
  imagePickerTarget: "avatar",
  activeCommentWorkId: null,
  humanVerified: false,
  studio: {
    mode: "pan",
    subtool: "brush",
    color: "#1b6b5a",
    scale: 1,
    offsetX: 0,
    offsetY: 0,
    isDragging: false,
    startX: 0,
    startY: 0,
    pendingPinCoords: null,
    pins: []
  },
  works: JSON.parse(localStorage.getItem("madar_works") || "null") || [
    {
      id: "book-1",
      type: "book",
      title: "ممالك الدماء: عرش الرماد",
      excerpt: "في قارة لوناريس حيث لا تغيب نذر الحرب، تتقاطع مصائر الممالك الكبرى على حدود الوادي القديم.",
      author: "مازن",
      authorEmail: ADMIN_EMAIL,
      likes: 42,
      likedByMe: false,
      rating: 4.9,
      mapId: "map-1",
      comments: [
        { author: "نواف", text: "بناء العالم والخريطة مترابطان بشكل مذهل!" }
      ]
    },
    {
      id: "article-1",
      type: "article",
      title: "كيف تصمم تضاريس واقعية لعالمك الخيالي؟",
      excerpt: "الأنهار تتبع الجاذبية دائماً من المرتفعات نحو البحار، وتوزيع المدن يرتبط بمصادر المياه وطرق التجارة.",
      author: "مازن",
      authorEmail: ADMIN_EMAIL,
      likes: 29,
      likedByMe: false,
      rating: 4.8,
      comments: []
    },
    {
      id: "map-1",
      type: "map",
      title: "خريطة قارة لوناريس",
      excerpt: "خريطة تضاريسية كاملة تشمل الجبال الشمالية، الأنهار الوسطى، والحدود السياسية.",
      author: "مازن",
      authorEmail: ADMIN_EMAIL,
      likes: 37,
      likedByMe: false,
      rating: 5.0,
      comments: []
    }
  ],
  reservedUsernames: JSON.parse(localStorage.getItem("madar_usernames") || '["مازن", "admin", "madar"]')
};

// ==================== ١. التهيئة عند تحميل الصفحة ====================
window.addEventListener("DOMContentLoaded", () => {
  applyTheme(state.theme);
  runIntroSequence();
  startLogoBrushCycle();
  syncAuthUI();
  renderHomeFeed();
  renderArticlesFeed();
  renderFaqList();
  initMapStudioCanvas();
  checkSupportCooldown();
});

// ==================== ٢. الافتتاحية ونافذة (ما أَضَفْنا؟) ====================
function runIntroSequence() {
  const intro = document.getElementById("intro-overlay");
  setTimeout(() => {
    intro.classList.add("fade-out");
    setTimeout(() => {
      intro.remove();
      if (localStorage.getItem(APP_VERSION_KEY) !== "true") {
        openWhatsNewModal();
      }
    }, 600);
  }, 2400);
}

window.openWhatsNewModal = function () {
  document.getElementById("modal-whats-new").classList.remove("hidden");
};

window.closeWhatsNewModal = function () {
  document.getElementById("modal-whats-new").classList.add("hidden");
};

window.toggleDontShowAgain = function () {
  const box = document.getElementById("chk-dont-show");
  const isChecked = box.classList.toggle("checked");
  if (isChecked) {
    localStorage.setItem(APP_VERSION_KEY, "true");
  } else {
    localStorage.removeItem(APP_VERSION_KEY);
  }
};

// ==================== ٣. حركة الفرشاة على الشعار العلوي كل دقيقتين ====================
function startLogoBrushCycle() {
  const triggerBrush = () => {
    const stage = document.getElementById("logo-brush-stage");
    const word = document.getElementById("brand-word-book");
    if (!stage || !word) return;

    stage.classList.add("animating");
    word.classList.add("erasing");

    setTimeout(() => {
      word.classList.remove("erasing");
    }, 1100);

    setTimeout(() => {
      stage.classList.remove("animating");
    }, 2300);
  };

  setInterval(triggerBrush, 120000); // كل دقيقتين (120,000 مللي ثانية)
}

// ==================== ٤. تبديل الوضع النهاري والليلي ====================
window.toggleTheme = function () {
  state.theme = state.theme === "light" ? "dark" : "light";
  localStorage.setItem("madar_theme", state.theme);
  applyTheme(state.theme);
};

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  document.getElementById("icon-moon").classList.toggle("hidden", theme === "dark");
  document.getElementById("icon-sun").classList.toggle("hidden", theme === "light");
}

// ==================== ٥. التنقل والقوائم المنبثقة ====================
window.navigateTo = function (viewName) {
  document.querySelectorAll(".page-section").forEach((sec) => sec.classList.add("hidden"));
  document.querySelectorAll(".nav-pill").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.nav === viewName);
  });

  const targetId = viewName === "map-studio" ? "view-map-studio" : `view-${viewName}`;
  const targetEl = document.getElementById(targetId);
  if (targetEl) targetEl.classList.remove("hidden");

  if (viewName === "library") renderLibraryView();
  if (viewName === "admin") loadAdminMessages();
  closeAllPopovers();
};

window.toggleCreateMenu = function () {
  document.getElementById("create-popover").classList.toggle("hidden");
};

window.toggleSearchDrawer = function () {
  const drawer = document.getElementById("search-drawer");
  drawer.classList.toggle("hidden");
  if (!drawer.classList.contains("hidden")) {
    document.getElementById("global-search-input").focus();
  }
};

window.toggleCustomSelect = function (menuId) {
  document.getElementById(menuId).classList.toggle("hidden");
};

function closeAllPopovers() {
  document.querySelectorAll(".custom-popover, .custom-select-menu").forEach((el) => el.classList.add("hidden"));
}

window.closeModal = function (id) {
  document.getElementById(id).classList.add("hidden");
};

// نظام التنبيهات المخصص (بديل alert البدائي)
window.showToast = function (message) {
  const container = document.getElementById("madar-toast-container");
  const toast = document.createElement("div");
  toast.className = "madar-toast";
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = "0";
    setTimeout(() => toast.remove(), 300);
  }, 3400);
};

// ==================== ٦. الحسابات، أسماء المستخدمين، والملف الشخصي ====================
function getDefaultAvatar(name) {
  const initial = (name || "م").charAt(0);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120"><rect width="120" height="120" fill="#12453b"/><text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" font-family="Amiri, serif" font-size="54">${initial}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

window.openAuthModal = function (mode = "login") {
  state.authMode = mode;
  updateAuthModalUI();
  document.getElementById("modal-auth").classList.remove("hidden");
};

window.toggleAuthMode = function () {
  state.authMode = state.authMode === "login" ? "register" : "login";
  updateAuthModalUI();
};

function updateAuthModalUI() {
  const isReg = state.authMode === "register";
  document.getElementById("auth-modal-title").textContent = isReg ? "إنشاء حساب جديد في مَدار" : "تسجيل الدخول إلى مَدار";
  document.getElementById("register-only-fields").classList.toggle("hidden", !isReg);
  document.getElementById("auth-submit-btn").textContent = isReg ? "إنشاء الحساب" : "دخول";
  document.getElementById("auth-switch-text").textContent = isReg ? "لديك حساب بالفعل؟" : "ليس لديك حساب بعد؟";
  document.getElementById("auth-switch-btn").textContent = isReg ? "تسجيل الدخول" : "إنشاء حساب جديد";
}

// اقتراح 4 أسماء مستخدمين تلقائياً من البريد الإلكتروني
window.generateUsernameSuggestions = function (email) {
  if (state.authMode !== "register" || !email.includes("@")) return;
  const base = email.split("@")[0].replace(/[^a-zA-Z0-9_\u0600-\u06FF]/g, "");
  if (base.length < 2) return;

  const paddedBase = base.length < 4 ? `${base}_mdr` : base;
  const candidates = [
    paddedBase,
    `${paddedBase}_كاتب`,
    `${paddedBase}_26`,
    `عالم_${paddedBase}`
  ];

  const list = document.getElementById("username-suggestions-list");
  list.innerHTML = candidates
    .map((name) => `<button type="button" class="suggestion-chip" onclick="applySuggestedUsername('${name}')">${name}</button>`)
    .join("");
  document.getElementById("username-suggestions-wrap").classList.remove("hidden");
};

window.applySuggestedUsername = function (name) {
  const input = document.getElementById("auth-username");
  input.value = name;
  validateUsernameAvailability(name);
};

window.validateUsernameAvailability = function (val) {
  const hint = document.getElementById("username-validation-msg");
  const clean = val.trim();
  if (clean.length < 4) {
    hint.textContent = "يجب ألا يقل اسم المستخدم عن ٤ أحرف.";
    hint.style.color = "var(--danger-color)";
    return false;
  }
  if (state.reservedUsernames.includes(clean.toLowerCase())) {
    hint.textContent = "اسم المستخدم هذا مأخوذ مسبقاً، اختر اسماً آخر.";
    hint.style.color = "var(--danger-color)";
    return false;
  }
  hint.textContent = "اسم المستخدم متاح.";
  hint.style.color = "var(--emerald-primary)";
  return true;
};

window.handleAuthSubmit = function (e) {
  e.preventDefault();
  const email = document.getElementById("auth-email").value.trim().toLowerCase();
  if (state.authMode === "register") {
    const username = document.getElementById("auth-username").value.trim();
    if (!validateUsernameAvailability(username)) {
      showToast("يرجى اختيار اسم مستخدم متاح لا يقل عن ٤ أحرف.");
      return;
    }
    state.reservedUsernames.push(username.toLowerCase());
    localStorage.setItem("madar_usernames", JSON.stringify(state.reservedUsernames));
    state.currentUser = {
      email,
      username,
      bio: "",
      avatar: getDefaultAvatar(username),
      banner: ""
    };
  } else {
    const fallbackName = email === ADMIN_EMAIL ? "مازن" : email.split("@")[0];
    state.currentUser = {
      email,
      username: fallbackName,
      bio: "",
      avatar: getDefaultAvatar(fallbackName),
      banner: ""
    };
  }

  localStorage.setItem("madar_user", JSON.stringify(state.currentUser));
  syncAuthUI();
  closeModal("modal-auth");
  showToast(`مرحباً بك في مَدار، ${state.currentUser.username}`);
};

function syncAuthUI() {
  const loginBtn = document.getElementById("btn-header-login");
  const avatarBtn = document.getElementById("btn-header-avatar");
  const adminBtn = document.getElementById("btn-admin-panel");

  if (state.currentUser) {
    loginBtn.classList.add("hidden");
    avatarBtn.classList.remove("hidden");
    document.getElementById("header-avatar-img").src = state.currentUser.avatar;
    adminBtn.classList.toggle("hidden", state.currentUser.email !== ADMIN_EMAIL);
  } else {
    loginBtn.classList.remove("hidden");
    avatarBtn.classList.add("hidden");
    adminBtn.classList.add("hidden");
  }
}

window.openProfileModal = function () {
  if (!state.currentUser) return;
  document.getElementById("profile-modal-avatar-img").src = state.currentUser.avatar;
  document.getElementById("profile-edit-username").value = state.currentUser.username;
  document.getElementById("profile-edit-bio").value = state.currentUser.bio || "";
  if (state.currentUser.banner) {
    document.getElementById("profile-banner-preview").style.backgroundImage = `url(${state.currentUser.banner})`;
  }
  document.getElementById("modal-profile").classList.remove("hidden");
};

window.validateProfileUsername = function (val) {
  const hint = document.getElementById("profile-username-hint");
  const clean = val.trim();
  if (clean.length < 4) {
    hint.textContent = "الحد الأدنى لاسم المستخدم ٤ أحرف.";
    hint.style.color = "var(--danger-color)";
    return false;
  }
  if (clean.toLowerCase() !== state.currentUser.username.toLowerCase() && state.reservedUsernames.includes(clean.toLowerCase())) {
    hint.textContent = "اسم المستخدم مأخوذ بالفعل.";
    hint.style.color = "var(--danger-color)";
    return false;
  }
  hint.textContent = "متاح للتحديث.";
  hint.style.color = "var(--emerald-primary)";
  return true;
};

window.saveProfileChanges = function () {
  const newName = document.getElementById("profile-edit-username").value.trim();
  if (!validateProfileUsername(newName)) {
    showToast("تأكد من أن اسم المستخدم ٤ أحرف على الأقل وغير مأخوذ.");
    return;
  }
  state.currentUser.username = newName;
  state.currentUser.bio = document.getElementById("profile-edit-bio").value.trim();
  localStorage.setItem("madar_user", JSON.stringify(state.currentUser));
  syncAuthUI();
  closeModal("modal-profile");
  showToast("تم حفظ بيانات الملف الشخصي بنجاح.");
};

window.logoutUser = function () {
  state.currentUser = null;
  localStorage.removeItem("madar_user");
  syncAuthUI();
  closeModal("modal-profile");
  navigateTo("home");
  showToast("تم تسجيل الخروج.");
};

// منتقي الصور المخصص (بديل اختيار ملف البدائي)
window.openCustomImagePicker = function (target) {
  state.imagePickerTarget = target;
  const presets = ["#12453b", "#1e3a5f", "#4a2c2a", "#2d3a3a"].map((color, idx) => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><rect width="200" height="200" fill="${color}"/><circle cx="100" cy="100" r="45" fill="none" stroke="#ffffff" stroke-width="4"/></svg>`;
    return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
  });

  document.getElementById("preset-images-grid").innerHTML = presets
    .map((src) => `<button type="button" class="preset-thumb-btn" onclick="applyPickedImage('${src}')"><img src="${src}" alt="رمز" /></button>`)
    .join("");
  document.getElementById("modal-image-picker").classList.remove("hidden");
};

window.handleCustomImageFile = function (event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => applyPickedImage(e.target.result);
  reader.readAsDataURL(file);
};

window.applyPickedImage = function (dataUrl) {
  if (state.imagePickerTarget === "avatar" && state.currentUser) {
    state.currentUser.avatar = dataUrl;
    document.getElementById("profile-modal-avatar-img").src = dataUrl;
    document.getElementById("header-avatar-img").src = dataUrl;
    localStorage.setItem("madar_user", JSON.stringify(state.currentUser));
  } else if (state.imagePickerTarget === "banner" && state.currentUser) {
    state.currentUser.banner = dataUrl;
    document.getElementById("profile-banner-preview").style.backgroundImage = `url(${dataUrl})`;
    localStorage.setItem("madar_user", JSON.stringify(state.currentUser));
  } else if (state.imagePickerTarget === "map-bg") {
    const img = new Image();
    img.onload = () => {
      const ctx = document.getElementById("map-base-canvas").getContext("2d");
      ctx.clearRect(0, 0, 1200, 800);
      ctx.drawImage(img, 0, 0, 1200, 800);
      showToast("تم تحميل صورة الخريطة داخل الاستوديو.");
    };
    img.src = dataUrl;
  }
  closeModal("modal-image-picker");
};

// ==================== ٧. عرض البطاقات، الإعجابات، والتعليقات المباشرة ====================
window.switchFeedCategory = function (category, btnEl) {
  state.activeFeed = category;
  document.querySelectorAll(".orbit-tab").forEach((b) => b.classList.remove("active"));
  btnEl.classList.add("active");

  const titles = {
    "top-books": "أعلى الكتب تقييماً",
    "explore-maps": "استكشاف الخرائط",
    "top-creators": "الحسابات الأكثر متابعين"
  };
  document.getElementById("feed-section-heading").textContent = titles[category];
  renderHomeFeed();
};

window.selectSortOption = function (sortKey, labelText, optEl) {
  state.sortBy = sortKey;
  document.getElementById("sort-current-label").textContent = labelText;
  document.querySelectorAll("#sort-options .custom-select-option").forEach((o) => o.classList.remove("selected"));
  optEl.classList.add("selected");
  closeAllPopovers();
  renderHomeFeed();
};

function renderWorkCardHTML(item) {
  const typeLabels = { book: "كتاب تفاعلي", article: "مقال", map: "خريطة" };
  return `
    <article class="work-card">
      <div>
        <span class="work-card-badge">${typeLabels[item.type] || "عمل"}</span>
        <h3 class="work-card-title">${item.title}</h3>
        <p class="work-card-excerpt">${item.excerpt}</p>
      </div>
      <div class="work-card-footer">
        <span class="author-chip">بواسطة: ${item.author}</span>
        <div class="social-actions-pair">
          <button type="button" class="social-action-btn ${item.likedByMe ? "liked" : ""}" onclick="toggleWorkLike('${item.id}')" title="إعجاب">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="${item.likedByMe ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
            <span>${item.likes}</span>
          </button>
          <button type="button" class="social-action-btn" onclick="openCommentsModal('${item.id}')" title="التعليقات">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
            </svg>
            <span>${item.comments.length}</span>
          </button>
        </div>
      </div>
    </article>
  `;
}

function renderHomeFeed(searchQuery = "") {
  const grid = document.getElementById("home-feed-grid");
  if (state.activeFeed === "top-creators") {
    grid.innerHTML = `
      <article class="work-card">
        <span class="work-card-badge">كاتب وباني عوالم</span>
        <h3 class="work-card-title">مازن</h3>
        <p class="work-card-excerpt">مؤسس منصة مَدار ومؤلف سلسلة ممالك الدماء وقارة لوناريس.</p>
        <div class="work-card-footer"><span class="author-chip">١,٢٤٠ متابع</span></div>
      </article>
    `;
    return;
  }

  const targetType = state.activeFeed === "explore-maps" ? "map" : "book";
  let items = state.works.filter((w) => w.type === targetType);
  if (searchQuery) {
    items = items.filter((w) => w.title.includes(searchQuery) || w.excerpt.includes(searchQuery) || w.author.includes(searchQuery));
  }
  if (state.sortBy === "rating") {
    items = [...items].sort((a, b) => b.likes - a.likes);
  }
  grid.innerHTML = items.length ? items.map(renderWorkCardHTML).join("") : `<p class="section-sub">لا توجد عناصر مطابقة حالياً.</p>`;
}

function renderArticlesFeed() {
  const articles = state.works.filter((w) => w.type === "article");
  document.getElementById("articles-feed-grid").innerHTML = articles.map(renderWorkCardHTML).join("");
}

window.handleGlobalSearch = function (q) {
  renderHomeFeed(q.trim());
};

window.toggleWorkLike = function (id) {
  const item = state.works.find((w) => w.id === id);
  if (!item) return;
  item.likedByMe = !item.likedByMe;
  item.likes += item.likedByMe ? 1 : -1;
  localStorage.setItem("madar_works", JSON.stringify(state.works));
  renderHomeFeed();
  renderArticlesFeed();
};

window.openCommentsModal = function (workId) {
  state.activeCommentWorkId = workId;
  const item = state.works.find((w) => w.id === workId);
  if (!item) return;
  document.getElementById("comments-modal-title").textContent = `التعليقات: ${item.title}`;
  renderCommentsThread(item);
  document.getElementById("modal-comments").classList.remove("hidden");
};

function renderCommentsThread(item) {
  const box = document.getElementById("comments-list-box");
  if (!item.comments.length) {
    box.innerHTML = `<p class="section-sub">لا توجد تعليقات بعد. كن أول من يعلق!</p>`;
    return;
  }
  box.innerHTML = item.comments
    .map((c) => `<div class="disclaimer-callout"><strong>${c.author}:</strong> ${c.text}</div>`)
    .join("");
}

window.submitNewComment = function () {
  const input = document.getElementById("new-comment-input");
  const text = input.value.trim();
  if (!text) return;
  const item = state.works.find((w) => w.id === state.activeCommentWorkId);
  if (!item) return;
  const author = state.currentUser ? state.currentUser.username : "زائر";
  item.comments.push({ author, text });
  input.value = "";
  localStorage.setItem("madar_works", JSON.stringify(state.works));
  renderCommentsThread(item);
  renderHomeFeed();
  renderArticlesFeed();
};

// ==================== ٨. مكتبتي والإنشاء (500 حرف للكتاب / 1000 للمقال) ====================
window.switchLibraryTab = function (tab, btn) {
  state.activeLibraryTab = tab;
  document.querySelectorAll(".lib-tab").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  renderLibraryView();
};

function renderLibraryView() {
  const guestWall = document.getElementById("library-guest-wall");
  const authView = document.getElementById("library-authenticated-view");
  if (!state.currentUser) {
    guestWall.classList.remove("hidden");
    authView.classList.add("hidden");
    return;
  }
  guestWall.classList.add("hidden");
  authView.classList.remove("hidden");

  const typeMap = { books: "book", articles: "article", maps: "map" };
  const myItems = state.works.filter((w) => w.type === typeMap[state.activeLibraryTab]);
  document.getElementById("library-items-grid").innerHTML = myItems.length
    ? myItems.map(renderWorkCardHTML).join("")
    : `<p class="section-sub">لا توجد أعمال في هذا القسم بعد.</p>`;
}

window.openCreator = function (type) {
  closeAllPopovers();
  if (type === "map") {
    navigateTo("map-studio");
    return;
  }

  state.creatorType = type;
  const isBook = type === "book";
  const maxChars = isBook ? 500 : 1000;

  document.getElementById("creator-modal-title").textContent = isBook ? "أَنْشِئْ كِتاباً" : "أَنْشِئْ مَقالاً";
  document.getElementById("creator-book-extra").classList.toggle("hidden", !isBook);
  document.getElementById("publish-disclaimer-box").classList.toggle("hidden", !isBook);
  document.getElementById("creator-content-label").textContent = isBook ? "نص الصفحة (الحد الأقصى ٥٠٠ حرف)" : "نص المقال (الحد الأقصى ١٠٠٠ حرف)";

  const textarea = document.getElementById("creator-content");
  textarea.value = "";
  textarea.maxLength = maxChars;
  updateCreatorCharCount("");

  if (isBook) {
    const maps = state.works.filter((w) => w.type === "map");
    document.getElementById("book-map-options").innerHTML = maps
      .map((m) => `<button type="button" class="custom-select-option" onclick="selectMapForBook('${m.id}', '${m.title}')">${m.title}</button>`)
      .join("");
  }

  document.getElementById("modal-creator").classList.remove("hidden");
};

window.selectMapForBook = function (id, title) {
  state.selectedBookMapId = id;
  document.getElementById("selected-book-map-label").textContent = title;
  closeAllPopovers();
};

window.updateCreatorCharCount = function (val) {
  const max = state.creatorType === "book" ? 500 : 1000;
  document.getElementById("creator-char-counter").textContent = `${val.length} / ${max}`;
};

window.publishCreatedWork = function () {
  const title = document.getElementById("creator-title").value.trim();
  const content = document.getElementById("creator-content").value.trim();
  if (!title || !content) {
    showToast("يرجى كتابة العنوان والمحتوى قبل النشر.");
    return;
  }
  if (state.creatorType === "book" && !state.selectedBookMapId) {
    showToast("يشترط لنشر الكتاب اختيار خريطة مكتملة أولاً.");
    return;
  }

  const newWork = {
    id: `${state.creatorType}-${Date.now()}`,
    type: state.creatorType,
    title,
    excerpt: content,
    author: state.currentUser ? state.currentUser.username : "كاتب في مَدار",
    authorEmail: state.currentUser ? state.currentUser.email : "",
    likes: 0,
    likedByMe: false,
    rating: 5.0,
    mapId: state.selectedBookMapId,
    comments: []
  };

  state.works.unshift(newWork);
  localStorage.setItem("madar_works", JSON.stringify(state.works));
  closeModal("modal-creator");
  renderHomeFeed();
  renderArticlesFeed();
  showToast("تم نشر عملك بنجاح في منصة مَدار.");
};

// ==================== ٩. استوديو الخريطة (إصلاح التحريك المعكوس + المدن والْأَحْداث) ====================
function initMapStudioCanvas() {
  const baseCanvas = document.getElementById("map-base-canvas");
  const drawCanvas = document.getElementById("map-draw-canvas");
  const viewport = document.getElementById("map-viewport");
  if (!baseCanvas || !viewport) return;

  const bCtx = baseCanvas.getContext("2d");
  bCtx.fillStyle = "#dce8e3";
  bCtx.fillRect(0, 0, 1200, 800);
  bCtx.strokeStyle = "#b8cec6";
  bCtx.lineWidth = 2;
  for (let x = 0; x < 1200; x += 80) {
    bCtx.beginPath();
    bCtx.moveTo(x, 0);
    bCtx.lineTo(x, 800);
    bCtx.stroke();
  }
  for (let y = 0; y < 800; y += 80) {
    bCtx.beginPath();
    bCtx.moveTo(0, y);
    bCtx.lineTo(1200, y);
    bCtx.stroke();
  }

  const dCtx = drawCanvas.getContext("2d");
  dCtx.lineCap = "round";
  dCtx.lineJoin = "round";

  const getLocalCoords = (clientX, clientY) => {
    const rect = viewport.getBoundingClientRect();
    return {
      x: (clientX - rect.left - state.studio.offsetX) / state.studio.scale,
      y: (clientY - rect.top - state.studio.offsetY) / state.studio.scale
    };
  };

  viewport.addEventListener("pointerdown", (e) => {
    const mode = state.studio.mode;
    if (mode === "pan") {
      state.studio.isDragging = true;
      state.studio.startX = e.clientX - state.studio.offsetX;
      state.studio.startY = e.clientY - state.studio.offsetY;
    } else if (mode === "draw" || mode === "borders") {
      state.studio.isDragging = true;
      const pt = getLocalCoords(e.clientX, e.clientY);
      dCtx.beginPath();
      dCtx.moveTo(pt.x, pt.y);
      dCtx.strokeStyle = state.studio.subtool === "eraser" ? "#dce8e3" : state.studio.color;
      dCtx.lineWidth = Number(document.getElementById("brush-size-range").value);
    } else if (["cities", "characters", "events"].includes(mode)) {
      state.studio.pendingPinCoords = getLocalCoords(e.clientX, e.clientY);
      const titles = { cities: "إضافة مدينة", characters: "تثبيت شخصية", events: "توثيق حدث تاريخي" };
      document.getElementById("pin-modal-title").textContent = titles[mode];
      document.getElementById("modal-map-pin").classList.remove("hidden");
    }
  });

  viewport.addEventListener("pointermove", (e) => {
    if (!state.studio.isDragging) return;
    if (state.studio.mode === "pan") {
      // تحريك مباشر متطابق مع اتجاه الإصبع/المؤشر بدون انعكاس
      state.studio.offsetX = e.clientX - state.studio.startX;
      state.studio.offsetY = e.clientY - state.studio.startY;
      applyMapTransform();
    } else if (state.studio.mode === "draw" || state.studio.mode === "borders") {
      const pt = getLocalCoords(e.clientX, e.clientY);
      dCtx.lineTo(pt.x, pt.y);
      dCtx.stroke();
    }
  });

  window.addEventListener("pointerup", () => {
    state.studio.isDragging = false;
  });
}

function applyMapTransform() {
  const layer = document.getElementById("map-transform-layer");
  layer.style.transform = `translate(${state.studio.offsetX}px, ${state.studio.offsetY}px) scale(${state.studio.scale})`;
  document.getElementById("zoom-level-text").textContent = `${Math.round(state.studio.scale * 100)}%`;
}

window.adjustMapZoom = function (delta) {
  const viewport = document.getElementById("map-viewport");
  const rect = viewport.getBoundingClientRect();
  const centerX = rect.width / 2;
  const centerY = rect.height / 2;

  const oldScale = state.studio.scale;
  const newScale = Math.min(3, Math.max(0.4, oldScale + delta));

  // الحفاظ على نقطة المنتصف عند التكبير والتصغير
  state.studio.offsetX = centerX - (centerX - state.studio.offsetX) * (newScale / oldScale);
  state.studio.offsetY = centerY - (centerY - state.studio.offsetY) * (newScale / oldScale);
  state.studio.scale = newScale;
  applyMapTransform();
};

window.resetMapTransform = function () {
  state.studio.scale = 1;
  state.studio.offsetX = 0;
  state.studio.offsetY = 0;
  applyMapTransform();
};

window.setStudioMode = function (mode, btn) {
  state.studio.mode = mode;
  document.querySelectorAll(".dock-tool-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
};

window.setDrawSubtool = function (sub, btn) {
  state.studio.subtool = sub;
  document.querySelectorAll(".subtool-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
};

window.updateBrushColor = function (hex) {
  state.studio.color = hex;
  document.getElementById("brush-color-preview").style.background = hex;
};

window.confirmAddMapPin = function () {
  const name = document.getElementById("pin-name-input").value.trim();
  const year = document.getElementById("pin-year-input").value.trim();
  if (!name || !state.studio.pendingPinCoords) return;

  const pin = {
    x: state.studio.pendingPinCoords.x,
    y: state.studio.pendingPinCoords.y,
    label: year ? `${name} (${year})` : name
  };
  state.studio.pins.push(pin);

  const layer = document.getElementById("map-pins-layer");
  const marker = document.createElement("div");
  marker.className = "map-pin-marker";
  marker.style.left = `${pin.x}px`;
  marker.style.top = `${pin.y}px`;
  marker.textContent = pin.label;
  layer.appendChild(marker);

  document.getElementById("pin-name-input").value = "";
  document.getElementById("pin-year-input").value = "";
  document.getElementById("pin-desc-input").value = "";
  closeModal("modal-map-pin");
  showToast(`تم تثبيت "${pin.label}" على الخريطة.`);
};

window.saveCurrentMap = function () {
  const title = document.getElementById("map-project-title").value.trim() || "خريطة جديدة";
  state.works.unshift({
    id: `map-${Date.now()}`,
    type: "map",
    title,
    excerpt: `خريطة تفاعلية تضم ${state.studio.pins.length} معالم ومواقع مثبتة.`,
    author: state.currentUser ? state.currentUser.username : "كاتب في مَدار",
    likes: 0,
    likedByMe: false,
    rating: 5.0,
    comments: []
  });
  localStorage.setItem("madar_works", JSON.stringify(state.works));
  showToast("تم حفظ الخريطة وإضافتها إلى مكتبتك.");
};

// ==================== ١٠. ٣٠ سؤالاً وجواباً حول تقنيات منصة مَدار ====================
function renderFaqList() {
  const faqs = [
    { q: "١. ما هي منصة مَدار؟", a: "مَدار هي منصة عربية متخصصة في بناء العوالم الخيالية وربط الروايات والكتب التفاعلية بالخرائط والشخصيات والْأَحْداث." },
    { q: "٢. كيف تعمل تقنية الخبرة في المنصة؟", a: "تكسب نقاط الخبرة تلقائياً عند نشر الكتب المكتملة، رسم الخرائط، توثيق الْأَحْداث، وتفاعل القرّاء مع أعمالك." },
    { q: "٣. ما فائدة رفع مستوى الخبرة للكاتب؟", a: "تمنحك مستويات الخبرة شارات توثيق وتقديراً أعلى في قوائم الكُتّاب المميزين وتزيد من ظهور أعمالك." },
    { q: "٤. كيف تعمل تقنية الْأَحْداث على الخريطة؟", a: "تتيح لك أداة الْأَحْداث تثبيت المعارك، المعاهدات، والتتويجات في إحداثياتها الجغرافية الدقيقة مع ربطها بالسنة التاريخية." },
    { q: "٥. كيف أستخدم تقنية الشخصيات؟", a: "يمكنك تحديد مواقع تواجد الشخصيات على الخريطة وربط بطاقاتهم التعريفية بفصول الرواية." },
    { q: "٦. كيف أرسم حدود الممالك والأقاليم؟", a: "من الشريط السفلي في الاستوديو اختر أداة الحدود واستخدم الفرشاة لتحديد نطاق كل مملكة بلون مميز." },
    { q: "٧. ما الفرق بين أداة السحب وأداة الرسم؟", a: "أداة السحب (قلم الريشة الطويلة) مخصصة لتحريك الخريطة واستعراضها، بينما أداة الرسم تفعل الفرشاة والدلو والممحاة." },
    { q: "٨. كيف أضيف المدن والقلاع إلى خريطتي؟", a: "اضغط على زر المدن في الشريط السفلي ثم انقر على الموقع المطلوب في الخريطة لإدخال اسم المدينة وتفاصيلها." },
    { q: "٩. لماذا يشترط الموقع وجود خريطة مكتملة لنشر الكتاب؟", a: "لأن جوهر منصة مَدار هو التجربة التفاعلية التي تربط النص الروائي بالمعالم الجغرافية للعالم." },
    { q: "١٠. ما هو الحد الأقصى لعدد الأحرف في صفحة الكتاب؟", a: "الحد الأقصى هو ٥٠٠ حرف لكل صفحة لضمان قراءة مريحة وسريعة على جميع الشاشات." },
    { q: "١١. ما هو الحد الأقصى لعدد الأحرف في المقالات؟", a: "يسمح قسم المقالات بكتابة نصوص تصل إلى ١٠٠٠ حرف للمقال الواحد." },
    { q: "١٢. كيف أصل إلى كتبي ومقالاتي وخرائطي لتعديلها؟", a: "بعد تسجيل الدخول، ادخل إلى قسم مكتبتي في الشريط العلوي وستجد أعمالك مقسمة إلى ثلاثة أقسام قابلة للتعديل." },
    { q: "١٣. كيف أغير صورتي الشخصية أو البانر؟", a: "اضغط على صورتك أعلى اليسار لفتح إعدادات الملف الشخصي، ثم اضغط مباشرة على الصورة أو البانر لاختيار صورة جديدة." },
    { q: "١٤. ما شروط اختيار اسم المستخدم؟", a: "يجب ألا يقل اسم المستخدم عن ٤ أحرف وأن يكون فريداً غير مستخدم من قِبل عضو آخر." },
    { q: "١٥. كيف يعمل نظام اقتراح أسماء المستخدمين؟", a: "عند كتابة بريدك الإلكتروني أثناء التسجيل، يولد النظام تلقائياً ٤ أسماء مستخدمين مقترحة ومشتقة من بريدك." },
    { q: "١٦. كيف أبدل بين الوضع النهاري والوضع المظلم؟", a: "اضغط على أيقونة الهلال/الشمس في الشريط العلوي للتحول فوراً بين الأبيض النقي والأسود الزمردي." },
    { q: "١٧. أين أجد زر إنشاء كتاب أو مقال أو خريطة؟", a: "اضغط على علامة الزائد (+) في الشريط العلوي لتظهر لك خيارات الإنشاء الثلاثة مباشرة." },
    { q: "١٨. كيف أعلق على كتاب أو خريطة؟", a: "اضغط على أيقونة التعليق الموجودة بجانب زر الإعجاب أسفل أي بطاقة عمل لفتح التعليقات فوراً." },
    { q: "١٩. هل يمكنني تكبير الخريطة دون تحرك أدوات الرسم؟", a: "نعم، شريط أدوات الرسم مثبت أعلى الاستوديو ولا يتأثر بتحريك أو تقريب مساحة الخريطة." },
    { q: "٢٠. كيف أرفع صورة خريطة جاهزة صممتها مسبقاً؟", a: "داخل استوديو الخريطة، اضغط على زر رفع خريطة في الشريط السفلي واختر الصورة من جهازك." },
    { q: "٢١. كيف أبحث عن كاتب أو رواية محددة؟", a: "اضغط على أيقونة البحث في الشريط العلوي واكتب اسم الكتاب أو الكاتب أو الخريطة." },
    { q: "٢٢. ما هي الفلاتر الثلاثة في الصفحة الرئيسية؟", a: "تتيح لك التنقل السريع بين أعلى الكتب تقييماً، استكشاف الخرائط، والحسابات الأكثر متابعين." },
    { q: "٢٣. كيف أرتب الكتب حسب الأعلى تقييماً أو الأحدث؟", a: "استخدم قائمة الفرز أعلى شبكة الكتب لاختيار العرض حسب الأحدث نشراً أو الأعلى تقييماً وإعجاباً." },
    { q: "٢٤. هل تحمي المنصة حقوق ملكيتي الفكرية؟", a: "نعم، حقوق أعمالك محفوظة لك بالكامل، مع توضيح إخلاء المسؤولية عن أي نسخ خارج نطاق الموقع." },
    { q: "٢٥. كيف أتواصل مع إدارة المنصة؟", a: "انتقل إلى صفحة اتصل بالدعم في أسفل الموقع، أكمل التحقق البشري، وأرسل رسالتك مباشرة للإدارة." },
    { q: "٢٦. لماذا توجد فترة تهدئة بعد إرسال رسالة للدعم؟", a: "لحماية المنصة من الرسائل الآلية المزعجة وضمان وصول استفسارات المستخدمين الحقيقيين بوضوح." },
    { q: "٢٧. ما هي نافذة (ما أَضَفْنا؟)؟", a: "هي نافذة تعريفية تظهر عند إطلاق تحديث جديد للمنصة لإطلاعك على الميزات المضافة، ويمكنك إخفاؤها لاحقاً." },
    { q: "٢٨. هل يعمل الموقع بسلاسة على الجوال؟", a: "نعم، تم تصميم جميع القوائم وأدوات الاستوديو لتتجاوب بدقة مع شاشات الهواتف الذكية." },
    { q: "٢٩. كيف أعيد توسيط الخريطة إذا ضعت أثناء التكبير؟", a: "اضغط على زر توسيط في شريط الاستوديو العلوي لإعادة الخريطة إلى حجمها وموضعها الأصلي فوراً." },
    { q: "٣٠. هل ستتوفر ميزات اشتراك أو مزايا إضافية مستقبلاً؟", a: "نعمل باستمرار على تطوير أدوات بناء العوالم وإضافة مزايا متقدمة للكُتّاب في التحديثات القادمة." }
  ];

  document.getElementById("faq-accordion-list").innerHTML = faqs
    .map(
      (item, idx) => `
      <div class="faq-item">
        <button type="button" class="faq-question-btn" onclick="toggleFaqItem(${idx})">
          <span>${item.q}</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
        </button>
        <div id="faq-ans-${idx}" class="faq-answer-panel hidden">${item.a}</div>
      </div>
    `
    )
    .join("");
}

window.toggleFaqItem = function (idx) {
  document.getElementById(`faq-ans-${idx}`).classList.toggle("hidden");
};

// ==================== ١١. الدعم الفني (التحقق البشري + فترة التهدئة + Firebase) ====================
window.handleFeatherSlide = function (val) {
  const fill = document.getElementById("feather-fill");
  const badge = document.getElementById("verify-status-badge");
  fill.style.width = `${val}%`;
  if (Number(val) >= 92) {
    state.humanVerified = true;
    badge.textContent = "تم التحقق";
    badge.classList.add("verified");
  } else {
    state.humanVerified = false;
    badge.textContent = "غير مكتمل";
    badge.classList.remove("verified");
  }
};

window.submitSupportMessage = async function (e) {
  e.preventDefault();

  // 1. فحص مصيدة الروبوتات
  if (document.getElementById("support-honeypot").value !== "") return;

  // 2. فحص التحقق البشري
  if (!state.humanVerified) {
    showToast("يرجى سحب الريشة إلى المحبرة للتأكيد أنك لست روبوتاً.");
    return;
  }

  // 3. فحص فترة التهدئة ضد السبام
  const lastSent = Number(localStorage.getItem("madar_support_last_sent") || 0);
  if (Date.now() - lastSent < SUPPORT_COOLDOWN_MS) {
    showToast("يرجى الانتظار حتى انتهاء فترة التهدئة قبل إرسال رسالة أخرى.");
    return;
  }

  const btn = document.getElementById("btn-submit-support");
  btn.disabled = true;
  btn.textContent = "جارٍ الإرسال...";

  try {
    await addDoc(collection(db, "support_messages"), {
      name: document.getElementById("support-sender-name").value.trim(),
      email: document.getElementById("support-sender-email").value.trim(),
      subject: document.getElementById("support-subject").value.trim(),
      message: document.getElementById("support-body").value.trim(),
      createdAt: serverTimestamp()
    });

    localStorage.setItem("madar_support_last_sent", String(Date.now()));
    document.getElementById("support-form").reset();
    state.humanVerified = false;
    handleFeatherSlide(0);
    checkSupportCooldown();
    showToast("تم إرسال رسالتك بنجاح إلى إدارة منصة مَدار.");
  } catch (err) {
    btn.disabled = false;
    btn.textContent = "إرسال الرسالة إلى الإدارة";
    showToast("تعذر الإرسال حالياً، تأكد من اتصالك بالإنترنت.");
  }
};

function checkSupportCooldown() {
  const btn = document.getElementById("btn-submit-support");
  const msg = document.getElementById("support-cooldown-msg");
  if (!btn || !msg) return;

  const timer = setInterval(() => {
    const lastSent = Number(localStorage.getItem("madar_support_last_sent") || 0);
    const remaining = SUPPORT_COOLDOWN_MS - (Date.now() - lastSent);
    if (remaining > 0) {
      btn.disabled = true;
      msg.classList.remove("hidden");
      const secs = Math.ceil(remaining / 1000);
      msg.textContent = `حماية من السبام: يمكنك إرسال رسالة جديدة بعد ${secs} ثانية.`;
    } else {
      btn.disabled = false;
      btn.textContent = "إرسال الرسالة إلى الإدارة";
      msg.classList.add("hidden");
      clearInterval(timer);
    }
  }, 1000);
}

// ==================== ١٢. لوحة تحكم الأدمن (قراءة الرسائل من Firebase) ====================
window.loadAdminMessages = async function () {
  if (!state.currentUser || state.currentUser.email !== ADMIN_EMAIL) {
    showToast("هذه الصفحة مخصصة لإدارة المنصة فقط.");
    navigateTo("home");
    return;
  }

  const container = document.getElementById("admin-messages-container");
  container.innerHTML = `<p class="section-sub">جارٍ جلب الرسائل من السحابة...</p>`;

  try {
    const q = query(collection(db, "support_messages"), orderBy("createdAt", "desc"));
    const snapshot = await getDocs(q);
    if (snapshot.empty) {
      container.innerHTML = `<p class="section-sub">لا توجد رسائل دعم واردة حتى الآن.</p>`;
      return;
    }

    container.innerHTML = snapshot.docs
      .map((doc) => {
        const d = doc.data();
        return `
          <div class="admin-msg-card">
            <div class="modal-header-row">
              <strong>${d.subject || "بدون عنوان"}</strong>
              <span class="work-card-badge">${d.email || ""}</span>
            </div>
            <p class="section-sub">المرسل: ${d.name || "غير محدد"}</p>
            <p style="margin-top:8px;">${d.message || ""}</p>
          </div>
        `;
      })
      .join("");
  } catch (err) {
    container.innerHTML = `<p class="section-sub">حدث خطأ أثناء تحميل الرسائل من Firebase.</p>`;
  }
};
